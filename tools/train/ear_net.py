"""The ear: a network that learns how to learn drums. It is shown thousands of virtual kits, four hits of each stroke,
and must name the rest. What it keeps is a way of comparing sounds that works on kits it has never heard.
  python3 ear_net.py ARCH STEPS OUT.pt [SEED]      ARCH: res10 slim10 deep14 small frames mlp, add +feat to adapt the set
  python3 ear_net.py export IN.pt OUT.bin """
import numpy as np, sys, time, glob, json, os, struct, torch, torch.nn as nn, torch.nn.functional as F
B, T, D, NC = 32, 22, 48, 9; torch.set_num_threads(int(os.environ.get('TH', 2)))
def look(V, Fl):
    """dB patch + room noise -> two pictures: shape of the sound, and how far it stands above the room"""
    ref = V.amax((-1, -2), keepdim=True); return torch.stack([((V - ref) / 30 + 1).clamp(-1, 1), ((V - Fl[..., None] - 3) / 15).clamp(0, 2) - 1], -3)
PLAN = dict(res10=[(24, 1, 1), (24, 1, 1), (36, 2, 2), (36, 1, 1), (36, 1, 1), (48, 2, 2), (48, 1, 1), (48, 1, 1)], slim10=[(12, 1, 1), (16, 1, 2), (24, 2, 1), (24, 1, 1), (24, 1, 1), (36, 2, 2), (36, 1, 1), (36, 1, 1)], small=[(12, 1, 1), (20, 2, 2), (20, 1, 1), (28, 2, 2), (28, 1, 1)],
            deep14=[(16, 1, 1), (16, 1, 1), (24, 1, 2), (24, 1, 1), (32, 2, 1), (32, 1, 1), (32, 1, 1), (32, 1, 1), (40, 2, 2), (40, 1, 1), (40, 1, 1), (40, 1, 1)])
class Block(nn.Module):
    def __init__(s, i, o, sh, sw): super().__init__(); s.c = nn.Conv2d(i, o, 3, (sh, sw), 1, bias=False); s.n = nn.BatchNorm2d(o); s.res = i == o and sh == sw == 1
    def forward(s, x): y = s.n(s.c(x)); return F.relu(y + x if s.res else y)
class Frames(nn.Module):
    """small transformer over the 22 moments"""
    def __init__(s, W=72): super().__init__(); s.i = nn.Linear(2 * B, W); s.pos = nn.Parameter(torch.randn(T, W) * .02); s.t = nn.TransformerEncoder(nn.TransformerEncoderLayer(W, 4, 144, .0, batch_first=True, norm_first=True), 4, enable_nested_tensor=False); s.o = nn.Sequential(nn.LayerNorm(2 * W), nn.Linear(2 * W, D))
    def forward(s, x): z = s.t(s.i(x.flatten(1, 2).transpose(1, 2)) + s.pos); return s.o(torch.cat([z.mean(1), z[:, :4].mean(1)], -1))
class Mlp(nn.Module):
    def __init__(s): super().__init__(); s.n = nn.Sequential(nn.Linear(2 * B * 5, 160), nn.BatchNorm1d(160), nn.ReLU(), nn.Linear(160, 96), nn.BatchNorm1d(96), nn.ReLU(), nn.Linear(96, D))
    def forward(s, x): e = [0, 3, 6, 10, 15, 22]; return s.n(torch.cat([x[..., a:b].mean(-1) for a, b in zip(e, e[1:])], -1).flatten(1))
MIX = [(i % 4, (i * 2 + i // 2) % 4, [-3, 0, 3, 0][i]) for i in range(4)]
blend = lambda a, b, db: 10 * torch.log10(10 ** ((a + db / 2) / 10) + 10 ** ((b - db / 2) / 10))
class Ear(nn.Module):
    def __init__(s, arch):
        super().__init__(); s.arch = arch; a, *more = arch.split('+'); s.feat = 'feat' in more
        if a in PLAN:
            L, i, h, w = [], 2, B, T
            for o, sh, sw in PLAN[a]: L.append(Block(i, o, sh, sw)); i = o; h, w = -(-h // sh), -(-w // sw)
            s.net = nn.Sequential(*L); s.d0 = nn.Linear(i * h * w, 72, bias=False); s.n0 = nn.BatchNorm1d(72); s.d1 = nn.Linear(72, D)
        else: s.net = Frames() if a == 'frames' else Mlp(); s.d0 = None
        s.prior = nn.Parameter(torch.randn(8, D) * .3); s.head = nn.Parameter(torch.zeros(NC, D)); s.hb = nn.Parameter(torch.zeros(NC)); s.k0 = nn.Parameter(torch.tensor(0.)); s.s = nn.Parameter(torch.tensor(-2.5)); s.ot = nn.Parameter(torch.tensor([-1., .05])); s.cb = nn.Parameter(torch.zeros(8))
        if s.feat: s.fe = nn.Parameter(torch.randn(8, D) * .1); s.fq = nn.Linear(D, 3 * D, bias=False); s.fo = nn.Linear(D, D, bias=False); nn.init.zeros_(s.fo.weight)
    def embed(s, x):
        with torch.autocast('cpu', torch.bfloat16, enabled=s.training): z = s.net(x.contiguous(memory_format=torch.channels_last) if s.d0 is not None else x)
        z = z.float(); return z if s.d0 is None else s.d1(F.relu(s.n0(s.d0(z.contiguous(memory_format=torch.contiguous_format).flatten(1)))))
    def protos(s, Z, w):
        """Z: kits x 8 x shots x D, w: shot weights. mixes what it was taught with what it already expects"""
        k0 = s.k0.exp(); n = w.sum(-1, keepdim=True); m = ((Z * w[..., None]).sum(-2) + k0 * s.prior) / (n + k0)
        if s.feat: q, k, v = s.fq(m + s.fe).chunk(3, -1); m = m + s.fo(torch.softmax(q @ k.transpose(-1, -2) / 7, -1) @ v)
        return m
    def logits(s, z, m, known=None):
        d = ((z[..., None, :] - m[..., None, :, :]) ** 2).sum(-1); g = z @ s.head.T + s.hb; l = g[..., :8] + s.cb - s.s.exp() * d; o = g[..., 8:] + s.ot[0] + s.ot[1] * d.amin(-1, keepdim=True)
        if known is not None: l = l.masked_fill(~known[..., None, :], -1e3)
        return torch.cat([l, o], -1), g
    def forward(s, SV, SF, sw, QV, known=None):
        """SV kits x 6 x 4 x B x T, QV kits x q x B x T"""
        K = len(SV); mx = lambda a, b: torch.stack([blend(SV[:, a, i], SV[:, b, j], db) for i, j, db in MIX], 1)[:, None]; A = torch.cat([SV, mx(0, 4), mx(1, 4)], 1); xs = look(A, SF[:, None, None].expand(A.shape[:-1])).flatten(0, 2); xq = look(QV, SF[:, None].expand(QV.shape[:-1])).flatten(0, 1); z = s.embed(torch.cat([xs, xq])); zs, zq = z[:len(xs)].view(K, 8, 4, D), z[len(xs):].view(K, -1, D)
        wc = lambda a, b: torch.stack([sw[:, a, i] * sw[:, b, j] for i, j, _ in MIX], 1)[:, None]; m = s.protos(zs, torch.cat([sw, wc(0, 4), wc(1, 4)], 1)); return (*s.logits(zq, m, known), zq)
class Data:
    def __init__(s, files):
        P, Fl, y, k, o = [], [], [], [], 0
        for f in files: z = np.load(f); P.append(z['P']); Fl.append(z['floor']); y.append(z['y']); k.append(z['kit'] + o); o += len(z['floor'])
        s.P, s.F, s.y, k = np.concatenate(P), np.concatenate(Fl).astype('f'), np.concatenate(y), np.concatenate(k); s.n = o; cut = np.searchsorted(k, np.arange(o + 1)); s.ix = [[cut[q] + np.where(s.y[cut[q]:cut[q + 1]] == c)[0] for c in range(NC)] for q in range(o)]
    def batch(s, r, K=10, S=4, Q=36):
        SI, QI, qy = np.zeros((K, 6, S), int), np.zeros((K, Q), int), np.zeros((K, Q), int); kits = r.integers(0, s.n, K); sw = np.ones((K, 6, S), 'f')
        for a, q in enumerate(kits):
            pool = []
            for c in range(NC):
                i = r.permutation(s.ix[q][c])
                if c < 6: SI[a, c] = i[:S]; i = i[S:]
                pool += [(j, c) for j in i]
            e = r.permutation(len(pool)); e = e[np.arange(Q) % len(e)]; QI[a] = [pool[j][0] for j in e]; qy[a] = [pool[j][1] for j in e]
            if r.random() < .5: # beginners fluff some of the teaching hits
                for _ in range(r.integers(1, 4)): SI[a, r.integers(6), r.integers(S)] = SI[a, r.integers(6), r.integers(S)]
            u = r.random()
            if u < .12: sw[a] = 0 # and some skip the teaching
            elif u < .4: sw[a] = r.random((6, S)) < .6
        SV, QV, SF = s.P[SI].astype('f'), s.P[QI].astype('f'), s.F[kits].copy(); t = np.arange(B)
        for a in range(K): # another phone, another room
            e = sum(r.normal() * 3 / (h + 1) * np.cos(np.pi * h * (t + .5) / B + r.uniform(0, 6)) for h in range(4)).astype('f'); SV[a] += e[:, None]; QV[a] += e[:, None]; SF[a] += e
            if r.random() < .4: SF[a] += (r.uniform(0, 22) + r.normal() * .3 * (t - 16)).astype('f'); add = lambda V: 10 * np.log10(10 ** (V / 10) + 10 ** (SF[a][:, None] / 10) * r.standard_gamma(2.5, V.shape, dtype='f') * .4).astype('f'); SV[a], QV[a] = add(SV[a]), add(QV[a])
        return [torch.from_numpy(v) for v in (SV, SF, sw, QV, qy)]
class Exam:
    """a fixed teach/test split of raw audio, the same one the old recogniser sits"""
    def __init__(s, name, limit=999):
        import feats; J = json.load(open(f'/tmp/w/ev/{name}.json')); A = np.fromfile(f'/tmp/w/ev/{name}.i16', '<i2').reshape(-1, J['n']); s.name, s.k = name, []; ks = J['kits'][:limit]; top = max(max([K['room']] + [i for _, i in K['teach'] + K['test']]) for K in ks) + 1; c = f'/tmp/w/ev/{name}.npy'
        if os.path.exists(c): P = np.load(c)
        else: P = np.concatenate([feats.patch(A[i:i + 2000] / 32768., 48000) for i in range(0, len(A), 2000)]).astype(np.float16); np.save(c, P)
        P = s.P = P[:top].astype('f')
        for K in ks:
            SV, w, n = np.zeros((6, 4, B, T), 'f') - 90, np.zeros((6, 4), 'f'), [0] * 6
            for c, i in K['teach']:
                if n[c] < 4: SV[c, n[c]] = P[i]; w[c, n[c]] = 1; n[c] += 1
            fl = 10 * np.log10((10 ** (P[K['room']][:, 4:18] / 10)).mean(1)); has = w.sum(1) > 0; s.k.append((SV, fl.astype('f'), w, np.array([i for _, i in K['test']]), np.array([c for c, _ in K['test']]), np.r_[has, has[0] & has[4], has[1] & has[4]]))
    @torch.no_grad()
    def run(s, nets, zero=False):
        nets = nets if isinstance(nets, list) else [nets]; [n.eval() for n in nets]; ok = n = fr = nf = tot = 0; per, L = [], []; cf = {}
        for SV, fl, w, ix, y, kn in s.k:
            t = [torch.from_numpy(v)[None] for v in (SV, fl, w * (0 if zero else 1), s.P[ix], kn)]; l = sum(torch.log_softmax(m(*t)[0], -1) for m in nets)[0].numpy() / len(nets); L.append((l, y)); v = y < 8; g = l[:, :8].argmax(1); ok += (g[v] == y[v]).sum(); n += v.sum(); per.append((g[v] == y[v]).mean()); rej = l.argmax(1) == 8; fr += rej[v].sum(); nf += (~rej[~v]).sum(); tot += (~v).sum()
            for a, b in zip(y[v], g[v]):
                if a != b: cf[a, b] = cf.get((a, b), 0) + 1
        per = np.sort(per); return dict(acc=100 * ok / n, worst=100 * per[len(per) // 10], lost=100 * fr / n, fooled=100 * nf / max(1, tot) if tot else None, L=L, cf=cf)
N_ = ['na', 'tin', 'tun', 'te', 'ghe', 'ka', 'dha', 'dhin']
def line(e, r, cf=False): return f"{e.name:8s} {r['acc']:5.1f}%  worst tenth {r['worst']:3.0f}%  real hits refused {r['lost']:4.1f}%" + (f"  noises let through {r['fooled']:4.1f}%" if r['fooled'] is not None else '') + ('  ' + ', '.join(f'{N_[a]}>{N_[b]} {v}' for (a, b), v in sorted(r['cf'].items(), key=lambda q: -q[1])[:6]) if cf else '')
def load(p): z = torch.load(p, weights_only=True); m = Ear(z['arch']); m.load_state_dict(z['w']); m.eval(); return m
def export(src, dst):
    """folds batch norm into the weights, squeezes them to one byte each"""
    m = load(src); hdr, body = [], b''
    def put(w, b, **k):
        nonlocal body; w = w.reshape(len(w), -1); sc = np.maximum(np.abs(w).max(1), 1e-9) / 127; body += sc.astype('<f4').tobytes() + np.round(w / sc[:, None]).astype(np.int8).tobytes() + b.astype('<f4').tobytes(); hdr.append(k)
    f = lambda t: t.detach().numpy().astype(np.float64)
    for q in m.net: g = f(q.n.weight) / np.sqrt(f(q.n.running_var) + q.n.eps); put(f(q.c.weight) * g[:, None, None, None], f(q.n.bias) - f(q.n.running_mean) * g, t='conv', i=q.c.in_channels, o=q.c.out_channels, kh=3, kw=3, sh=q.c.stride[0], sw=q.c.stride[1], res=int(q.res))
    g = f(m.n0.weight) / np.sqrt(f(m.n0.running_var) + m.n0.eps); put(f(m.d0.weight) * g[:, None], f(m.n0.bias) - f(m.n0.running_mean) * g, t='dense', i=m.d0.in_features, o=72, relu=1); put(f(m.d1.weight), f(m.d1.bias), t='dense', i=72, o=D)
    ex = dict(prior=f(m.prior), head=f(m.head), hb=f(m.hb)[None], cb=f(m.cb)[None], k0=np.exp(f(m.k0))[None, None], s=np.exp(f(m.s))[None, None], ot=f(m.ot)[None], temp=np.array([[float(os.environ.get('EAR_TEMP', 1))]])); body += b''.join(v.astype('<f4').tobytes() for v in ex.values()); h = json.dumps(dict(layers=hdr, extra={k: list(v.shape) for k, v in ex.items()})).encode(); h += b' ' * (-(len(h) + 4) % 4); open(dst, 'wb').write(struct.pack('<I', len(h)) + h + body); print(dst, len(h) + len(body) + 4, 'bytes,', len(hdr), 'layers')
if __name__ == '__main__':
    if sys.argv[1] == 'export': export(*sys.argv[2:4]); sys.exit()
    EV = int(os.environ.get('EV', 500)); arch, steps, out = sys.argv[1], int(sys.argv[2]), sys.argv[3]; seed = int(sys.argv[4]) if len(sys.argv) > 4 else 0; torch.manual_seed(seed); r = np.random.default_rng(seed); data = Data(sorted(glob.glob('/tmp/w/tr_*.npz'))); m = Ear(arch).to(memory_format=torch.channels_last); ema = Ear(arch); ema.load_state_dict(m.state_dict()); print(arch, 'kits', data.n, 'hits', len(data.y), 'weights', sum(p.numel() for p in m.parameters()), flush=True)
    dec = [p for p in m.parameters() if p.ndim > 1]; opt = torch.optim.AdamW([dict(params=dec, weight_decay=3e-3), dict(params=[p for p in m.parameters() if p.ndim <= 1], weight_decay=0)], 2.5e-3); lr = lambda i: min(1, i / min(250, steps / 5)) * (.01 + .99 * .5 * (1 + np.cos(np.pi * i / steps))); sch = torch.optim.lr_scheduler.LambdaLR(opt, lr)
    from concurrent.futures import ThreadPoolExecutor; ex = ThreadPoolExecutor(1); nxt = ex.submit(data.batch, r); t0 = time.time(); run = []; exams = [Exam(n, l) for n, l in (('te_mix', 40), ('mmiron', 20), ('dirt', 20))]
    for i in range(1, steps + 1):
        SV, SF, sw, QV, y = nxt.result(); nxt = ex.submit(data.batch, r); m.train(); l, g, z = m(SV, SF, sw, QV); w = torch.where(y == 8, .8, 1.); ce = lambda l: (F.cross_entropy(l.flatten(0, 1), y.flatten(), reduction='none', label_smoothing=.03) * w.flatten()).mean(); loss = ce(l) + .3 * ce(g) + 1e-4 * (z ** 2).mean(); opt.zero_grad(); loss.backward(); nn.utils.clip_grad_norm_(m.parameters(), 2.); opt.step(); sch.step(); run.append(float(loss))
        with torch.no_grad():
            a = min(.997, i / (i + 20))
            for p, q in zip(ema.parameters(), m.parameters()): p.mul_(a).add_(q, alpha=1 - a)
            for p, q in zip(ema.buffers(), m.buffers()): p.copy_(q)
        if i % EV == 0 or i == steps: print(i, f'{np.mean(run):.3f}', f'{time.time() - t0:.0f}s', *[f"| {e.name} {q['acc']:.1f}" + (f" let {q['fooled']:.0f} lost {q['lost']:.1f}" if q['fooled'] is not None else '') for e in exams for q in [e.run(ema)]], flush=True); run = []; torch.save(dict(arch=arch, w=ema.state_dict()), out)
