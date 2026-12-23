"""The eye: two eight-layer networks, one per dabba, that watch 14 moments of a tracked hand and say which stroke it was,
where the finger landed, which fingers hit, how arched the hand was, whether it lifted, and exactly when it touched.
  python3 eye_net.py data OUT.npz PLAYERS SEED     virtual players, seen through a tracker that errs like the real one
  python3 eye_net.py film IN.json OUT.npz          filmed players, seen by the real tracker
  python3 eye_net.py train d|b STEPS OUT.pt        python3 eye_net.py export D.pt B.pt OUT.bin """
import numpy as np, sys, json, os, time, glob, struct
import players as pl, eyes
from eyes import NT, NF
D_K, B_K = pl.D_KIND, pl.B_KIND
def label(side, st):
    """name by what really happened, not by what was meant. attrs: index spot, middle spot, stays, all fingers, arch, touch time"""
    if st['kind'] == 'still': return 0, [0] * 6
    stay = st['dw'] > .09; a = [st['ri'], st['rm'], float(stay), float(st['flat']), st['arch'], st.get('skew', 0.)]
    if side == 'b': return (1 if st['arch'] > .9 else 2), a
    if st['flat'] and st['rm'] < .58: return 4, a
    r = st['ri']; return (1 if r >= .74 else 2 if r >= .39 else 4 if stay else 3), a
Q = None
def noise_model():
    global Q
    if Q is None: z = np.load(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'tracker_noise.npz')); Q = {k: z[k] for k in z.files}
    return Q
def watch(P, r, side, K, ts):
    """what the tracker would report for this hand: picture points and angles, with its steady and its random mistakes"""
    M = noise_model(); w3 = P.h[side].fk(P.track(K, ts)); im = P.see(w3)[:, :, :2]; ar = P.ar; size = np.hypot((im[:, 0, 0] - im[:, 9, 0]) * ar, im[:, 0, 1] - im[:, 9, 1]).mean(); n = len(ts); g = P.quality
    off = M['mean'] + r.standard_normal(M['rank']) @ M['basis'] * g; J = M['jit'][r.integers(0, len(M['jit']), n)].copy(); s = r.integers(0, max(1, len(M['jit']) - n)); 
    if r.random() < .7: J = M['jit'][s:s + n] if len(M['jit']) - s >= n else J # keep its real wobble over time
    e = (off.reshape(1, 21, 2) + J * g) * size; im = im + e / [ar, 1]; A = np.stack([eyes.bend(w3, *a) for a in eyes.ARCH], -1); A = M['a0'] + A * M['a1'] + r.normal(size=6) * M['as'] * g + r.normal(size=(n, 6)) * M['aj'] * g; return im, A
def feats_for(P, side, im, A, flip): L = np.zeros((len(im), 21, 3)); L[:, :, :2] = im; o = np.array([0., -.12]) if P.off[side] is None else np.asarray(P.off[side]); q = np.asarray(P.ring[side]); p = ((L[:, eyes.PTS, :2] - q[:2]) / q[2:] - o) * [flip, 1]; return np.concatenate([np.clip(p.reshape(len(L), -1), -3, 3), A - .5], -1).astype('f')
def make(out, n, seed):
    r = np.random.default_rng(seed); X, Y, A, G, S = [], [], [], [], []; t0 = time.time()
    for k in range(n):
        P = pl.Player(r); P.quality = np.exp(r.normal() * .35); ev = pl.plan(r, 46, wrong=r.choice([.0, .25, .4])); T, o, end = P.session(ev, gap=r.uniform(.45, .9)); ts = np.arange(r.uniform(0, .05), end, 1 / P.fps); ts = ts + r.normal(size=len(ts)) * .003; jit = r.normal(size=len(T)) * .006
        for si, side in enumerate('db'):
            keys, info = o[side]; im, a = watch(P, r, side, keys, ts); F = feats_for(P, side, im, a, 1); keep = np.ones(len(ts), bool); lost = r.uniform(0, .1) if r.random() < .7 else r.uniform(.1, .45); i = 0
            while i < len(ts): # the tracker drops the hand for a few frames now and then
                if r.random() < lost * .3: m = r.integers(1, 6); keep[i:i + m] = False; i += m
                i += 1
            t, Fk = ts[keep], F[keep]
            for q, (tt, st) in enumerate(zip(T, info)): c, at = label(side, st); at[5] = at[5] - P.lag - jit[q]; X.append(eyes.window(t, Fk, tt + P.lag + jit[q])); Y.append(c); A.append(at); G.append(k); S.append(si)
        if (k + 1) % 500 == 0: print(k + 1, f'{time.time() - t0:.0f}s', flush=True)
    np.savez(out, X=np.stack(X).astype(np.float16), y=np.array(Y, np.int8), a=np.array(A, np.float32), g=np.array(G, np.int32), s=np.array(S, np.int8)); print(out, len(Y))
def film(src, out):
    X, Y, A, G, S, M = [], [], [], [], [], []
    for k, P in enumerate(json.load(open(src))):
        F = [[(np.array(h['l'], 'f'), np.array(h['w'], 'f')) for h in f] for f in P['F']]; ts = np.array(P['ts']); ring = P['ring']; own = eyes.split(F, ring)
        for si, side in enumerate('db'):
            ix = own[side]; L = np.array([F[a][b][0] for a, b in ix]).reshape(-1, 21, 3); W = np.array([F[a][b][1] for a, b in ix]).reshape(-1, 21, 3); f = eyes.frames(L, W, ring[side], P['off'][side], P['ar'], 1) if len(ix) else np.zeros((0, NF - 2)); t = ts[[a for a, _ in ix]] if ix else np.zeros(0)
            for q, (tt, st) in enumerate(zip(P['T'], P[side])): c, at = label(side, st); at[5] -= P['lag']; X.append(eyes.window(t, f, tt + P['lag'])); Y.append(c); A.append(at); G.append(k); S.append(si); M.append((st.get('wrong') or '') + ':' + st['kind'])
    np.savez(out, X=np.stack(X).astype(np.float16), y=np.array(Y, np.int8), a=np.array(A, np.float32), g=np.array(G, np.int32), s=np.array(S, np.int8), m=np.array(M)); print(out, len(Y))
import torch, torch.nn as nn, torch.nn.functional as Fn
ED, NA = 24, 6
class Net(nn.Module):
    def __init__(s, side):
        super().__init__(); s.side = side; C = len(D_K if side == 'd' else B_K); s.C = C; cv = lambda i, o, k, st=1: nn.Conv1d(i, o, k, st, k // 2, bias=False)
        s.c = nn.ModuleList([cv(NF, 40, 1), cv(40, 40, 1), cv(40, 48, 3), cv(48, 48, 3), cv(48, 64, 3, 2), cv(64, 64, 3)]); s.n = nn.ModuleList([nn.BatchNorm1d(k) for k in (40, 40, 48, 48, 64, 64)]); s.d0 = nn.Linear(64 * 7, 64, bias=False); s.n0 = nn.BatchNorm1d(64); s.d1 = nn.Linear(64, ED + NA)
        s.prior = nn.Parameter(torch.randn(C, ED) * .3); s.head = nn.Parameter(torch.zeros(C, ED)); s.hb = nn.Parameter(torch.zeros(C)); s.k0 = nn.Parameter(torch.tensor(0.5)); s.s = nn.Parameter(torch.tensor(-2.5))
    def embed(s, x):
        x = x.transpose(1, 2)
        for i, (c, n) in enumerate(zip(s.c, s.n)): y = n(c(x)); x = Fn.relu(y + x if i in (1, 3, 5) else y)
        z = s.d1(Fn.relu(s.n0(s.d0(x.flatten(1))))); return z[:, :ED], z[:, ED:]
    def logits(s, z, m): return z @ s.head.T + s.hb - s.s.exp() * ((z[..., None, :] - m[..., None, :, :]) ** 2).sum(-1)
    def protos(s, Z, w): k0 = s.k0.exp(); n = w.sum(-1, keepdim=True); return ((Z * w[..., None]).sum(-2) + k0 * s.prior) / (n + k0)
class Set:
    def __init__(s, files, side):
        X, y, a, g, o, M = [], [], [], [], 0, []
        for f in files: z = np.load(f); q = z['s'] == (side == 'b'); X.append(z['X'][q]); y.append(z['y'][q]); a.append(z['a'][q]); g.append(z['g'][q] + o); o += z['g'].max() + 1; M.append(z['m'][q] if 'm' in z.files else np.full(q.sum(), ''))
        s.X, s.y, s.a, s.g, s.m, s.n = np.concatenate(X), np.concatenate(y).astype(int), np.concatenate(a), np.concatenate(g), np.concatenate(M), o; s.C = 5 if side == 'd' else 3; cut = np.searchsorted(s.g, np.arange(o + 1)); s.ix = [[cut[k] + np.where(s.y[cut[k]:cut[k + 1]] == c)[0] for c in range(s.C)] for k in range(o)]; s.cut = cut
    def batch(s, r, K=20, S=4, Qn=32):
        SI, w, QI = np.zeros((K, s.C, S), int), np.zeros((K, s.C, S), 'f'), np.zeros((K, Qn), int)
        for a, k in enumerate(r.integers(0, s.n, K)):
            used = set(); teach = r.random() > .15
            for c in range(1, s.C):
                i = r.permutation(s.ix[k][c])[:S] if teach else []
                if len(i) and len(s.ix[k][c]) > len(i): SI[a, c, :len(i)] = i; w[a, c, :len(i)] = 1; used |= set(i)
                elif len(i): SI[a, c] = i[0]
            rest = np.array([i for i in range(s.cut[k], s.cut[k + 1]) if i not in used]); QI[a] = r.permutation(rest)[np.arange(Qn) % len(rest)]
        t = lambda v: torch.from_numpy(np.asarray(v)); return t(s.X[SI].astype('f')), t(w), t(s.X[QI].astype('f')), t(s.y[QI]), t(s.a[QI])
def losses(m, SX, w, QX, y, a):
    K, C, S = SX.shape[:3]; z, at = m.embed(torch.cat([SX.flatten(0, 2), QX.flatten(0, 1)])); n = K * C * S; pr = m.protos(z[:n].view(K, C, S, ED), w); l = m.logits(z[n:].view(K, -1, ED), pr); q = at[n:].view(K, -1, NA); hit = (y > 0).float(); g = z[n:].view(K, -1, ED) @ m.head.T + m.hb
    ce = Fn.cross_entropy(l.flatten(0, 1), y.flatten(), label_smoothing=.03) + .3 * Fn.cross_entropy(g.flatten(0, 1), y.flatten()); hub = lambda i, sc: (Fn.smooth_l1_loss(q[..., i], a[..., i] * sc, reduction='none', beta=.3) * hit).sum() / hit.sum(); bce = lambda i: (Fn.binary_cross_entropy_with_logits(q[..., i], a[..., i], reduction='none') * hit).sum() / hit.sum(); return ce + 1.5 * hub(0, 2) + hub(1, 2) + .5 * bce(2) + .5 * bce(3) + hub(4, 1) + 1.5 * hub(5, 10) + 1e-4 * (z ** 2).mean()
@torch.no_grad()
def exam(m, S, seed=5, teach=True):
    """each filmed player teaches up to four clean hits a stroke, then is tested on the rest"""
    m.eval(); r = np.random.default_rng(seed); ok = n = 0; cf = {}; er = [[], [], []]; bi = [[], []]
    for k in range(S.n):
        SX, w, used = np.zeros((1, S.C, 4, NT, NF), 'f'), np.zeros((1, S.C, 4), 'f'), []
        for c in range(1, S.C):
            i = [j for j in r.permutation(S.ix[k][c]) if not S.m[j] or S.m[j].startswith(':')][:4]; i = i[:max(0, min(len(i), len(S.ix[k][c]) - 1))] if teach else []
            for q, j in enumerate(i): SX[0, c, q] = S.X[j]; w[0, c, q] = 1; used.append(j)
        rest = [j for j in range(S.cut[k], S.cut[k + 1]) if j not in used]; z, _ = m.embed(torch.from_numpy(SX).flatten(0, 2)); pr = m.protos(z.view(1, S.C, 4, ED), torch.from_numpy(w)); zq, at = m.embed(torch.from_numpy(S.X[rest].astype('f'))); g = m.logits(zq[None], pr)[0].argmax(1).numpy(); y = S.y[rest]; ok += (g == y).sum(); n += len(y); at = at.numpy(); a = S.a[rest]; h = y > 0; er[0] += list(np.abs(at[h, 0] / 2 - a[h, 0])); er[1] += list(np.abs(at[h, 4] - a[h, 4])); er[2] += list(np.abs(at[h, 5] / 10 - a[h, 5])); bi[0] += list((at[h, 2] > 0) == (a[h, 2] > .5)); bi[1] += list((at[h, 3] > 0) == (a[h, 3] > .5))
        for a_, b_ in zip(y, g):
            if a_ != b_: cf[a_, b_] = cf.get((a_, b_), 0) + 1
    K = D_K if m.side == 'd' else B_K; return dict(acc=100 * ok / n, n=n, spot=np.median(er[0]), arch=np.median(er[1]), touch=np.median(er[2]) * 1000, stay=100 * np.mean(bi[0]), flat=100 * np.mean(bi[1]), cf=', '.join(f'{K[a]}>{K[b]} {v}' for (a, b), v in sorted(cf.items(), key=lambda q: -q[1])[:6]))
say = lambda q: f"{q['acc']:.1f}% of {q['n']}, spot off by {q['spot']:.2f}, touch time {q['touch']:.0f} ms, stay/lift {q['stay']:.0f}%, fingers {q['flat']:.0f}%, arch {q['arch']:.2f}"
def load(p): z = torch.load(p, weights_only=True); m = Net(z['side']); m.load_state_dict(z['w']); m.eval(); return m
def export(d, b, dst):
    out = b''
    for p in (d, b):
        m = load(p); hdr, body = [], b''; f = lambda t: t.detach().numpy().astype(np.float64)
        def put(w, bi, **k):
            nonlocal body; w = w.reshape(len(w), -1); sc = np.maximum(np.abs(w).max(1), 1e-9) / 127; body += sc.astype('<f4').tobytes() + np.round(w / sc[:, None]).astype(np.int8).tobytes() + bi.astype('<f4').tobytes(); hdr.append(k)
        for i, (c, n) in enumerate(zip(m.c, m.n)): g = f(n.weight) / np.sqrt(f(n.running_var) + n.eps); put(f(c.weight) * g[:, None, None], f(n.bias) - f(n.running_mean) * g, t='conv', i=c.in_channels, o=c.out_channels, kh=1, kw=c.kernel_size[0], sh=1, sw=c.stride[0], res=int(i in (1, 3, 5)))
        g = f(m.n0.weight) / np.sqrt(f(m.n0.running_var) + m.n0.eps); put(f(m.d0.weight) * g[:, None], f(m.n0.bias) - f(m.n0.running_mean) * g, t='dense', i=448, o=64, relu=1); put(f(m.d1.weight), f(m.d1.bias), t='dense', i=64, o=ED + NA)
        ex = dict(prior=f(m.prior), head=f(m.head), hb=f(m.hb)[None], k0=np.exp(f(m.k0))[None, None], s=np.exp(f(m.s))[None, None]); body += b''.join(v.astype('<f4').tobytes() for v in ex.values()); h = json.dumps(dict(layers=hdr, extra={k: list(v.shape) for k, v in ex.items()})).encode(); h += b' ' * (-(len(h) + 4) % 4); one = struct.pack('<I', len(h)) + h + body; one += b'\0' * (-len(one) % 4); out += struct.pack('<I', len(one)) + one
    open(dst, 'wb').write(out); print(dst, len(out), 'bytes')
if __name__ == '__main__':
    k = sys.argv[1]
    if k == 'data': make(sys.argv[2], int(sys.argv[3]), int(sys.argv[4]))
    elif k == 'film': film(*sys.argv[2:4])
    elif k == 'export': export(*sys.argv[2:5])
    else:
        torch.set_num_threads(int(os.environ.get('TH', 2))); side, steps, out = sys.argv[2], int(sys.argv[3]), sys.argv[4]; torch.manual_seed(0); r = np.random.default_rng(0); S = Set(sorted(glob.glob('/tmp/w/e_tr*.npz')), side); T = [Set([f], side) for f in os.environ.get('FILMS', '/tmp/w/e_fit.npz').split(',')]; m, ema = Net(side), Net(side); ema.load_state_dict(m.state_dict()); print('players', S.n, 'strokes', len(S.y), 'weights', sum(p.numel() for p in m.parameters()), flush=True)
        opt = torch.optim.AdamW(m.parameters(), 3e-3, weight_decay=2e-3); sch = torch.optim.lr_scheduler.LambdaLR(opt, lambda i: min(1, i / 200) * (.01 + .99 * .5 * (1 + np.cos(np.pi * i / steps)))); run = []; t0 = time.time()
        for i in range(1, steps + 1):
            m.train(); l = losses(m, *S.batch(r)); opt.zero_grad(); l.backward(); nn.utils.clip_grad_norm_(m.parameters(), 2.); opt.step(); sch.step(); run.append(l.item())
            with torch.no_grad():
                a = min(.997, i / (i + 20))
                for p, q in zip(ema.parameters(), m.parameters()): p.mul_(a).add_(q, alpha=1 - a)
                for p, q in zip(ema.buffers(), m.buffers()): p.copy_(q)
            if i % int(os.environ.get('EV', 1000)) == 0 or i == steps: print(i, f'{np.mean(run):.3f} {time.time() - t0:.0f}s', *['| ' + say(exam(ema, t)) for t in T], flush=True); run = []; torch.save(dict(side=side, w=ema.state_dict()), out)
        for t in T: print(exam(ema, t)['cf'])
