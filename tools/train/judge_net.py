"""The verdict: takes what the trained ear and eyes made of whole coaching sessions and learns when to say yes, what was
really played, and what went wrong. Same 47 numbers as src/judge.js.
  python3 judge_net.py facts EAR.pt D.pt B.pt JOINT.npz OUT.npz    run the ear and eyes over the sessions
  python3 judge_net.py train OUT.pt TRAIN.npz...                   python3 judge_net.py export IN.pt OUT.bin """
import numpy as np, sys, json, struct, torch, torch.nn as nn, torch.nn.functional as F
import ear_net as ea, eye_net as en, joint, template
FAULTS = ['none', 'drum', 'one', 'extra', 'flam', 'in', 'out', 'late', 'lift', 'flat', 'arch', 'allfingers', 'noise']; W = ['na', 'tin', 'tun', 'te', 'ghe', 'ka', 'dha', 'dhin']; FN = 47
ND, NB = np.array([1, 2, 3, 4, 0, 0, 1, 2]), np.array([0, 0, 0, 0, 1, 2, 1, 1])  # which stroke each name needs from each hand
def why(want, f, did):
    """turns 'played another bol' into the thing to fix"""
    if f != 'bol': return f
    if did < 0: return 'drum'
    if did == want: return 'none' # a bad try at another bol that came out as the right one
    a, b = (ND[want], NB[want]), (ND[did], NB[did]); two = lambda q: q[0] > 0 and q[1] > 0
    if two(a) and not two(b): return 'one' if (b[0] == a[0] or b[1] == a[1] or True) else 'drum'
    if two(b) and not two(a): return 'extra'
    if (a[0] > 0) != (b[0] > 0) or (a[1] > 0) != (b[1] > 0): return 'drum'
    if a[0] != b[0]:
        x, y = a[0], b[0]; return {(1, 2): 'in', (1, 3): 'in', (1, 4): 'in', (2, 1): 'out', (2, 3): 'in', (2, 4): 'in', (3, 1): 'out', (3, 2): 'out', (3, 4): 'late', (4, 3): 'lift', (4, 1): 'out', (4, 2): 'out'}[x, y]
    return {(1, 2): 'late', (2, 1): 'lift'}[a[1], b[1]]
lg = lambda p: np.clip(np.log(np.maximum(p, 1e-9)), -8, 0)
def vec(want, pe, noise, near, d, b, eye, dist, spread):
    """want: index or -1. pe: n x 8. d, b: (p, a, n). dist, spread: how far this hit is from your usual, and how much your usual varies"""
    n = len(want); one = np.zeros((n, 8)); one[want >= 0, want[want >= 0]] = 1; X = [one, lg(pe) / 4 + 1, np.clip(np.log(np.maximum(1e-6, noise) / np.maximum(1e-6, 1 - noise)), -6, 6)[:, None] / 3, np.minimum(near, 60)[:, None] / 30]
    for (p, a, c) in (d, b): X.append(np.concatenate([lg(p) / 4 + 1, a[:, :1] / 2, a[:, 1:2] / 2, np.clip(a[:, 2:4], -5, 5) / 3, a[:, 4:5] / 1.5, a[:, 5:6], np.minimum(c, 5)[:, None] / 5], 1) * eye)
    o = pe.copy(); w = np.maximum(want, 0); o[np.arange(n), w] = 0; g = (want >= 0).astype(float); le = np.clip(lg(pe[np.arange(n), w]) - lg(o.max(1)), -8, 8) / 4 * g; ld, lb = [(lg(q[0][np.arange(n), N_[w]]) / 4 + 1) * g * eye for q, N_ in ((d, ND), (b, NB))]; dw, sw = dist[np.arange(n), w], spread[np.arange(n), w]; own = np.stack([np.minimum(dw, 90) / 30, np.minimum(sw, 60) / 30, np.clip(np.log((dw + 2) / (sw + 2)), -3, 3)], 1) * g[:, None]; return np.concatenate(X + [np.full((n, 1), float(eye)), le[:, None], ld[:, None], lb[:, None], own], 1).astype('f')
@torch.no_grad()
def sense(ear, nd, nb, z, i, noteach=False):
    """runs one session through the ear and both eyes, teaching them with its first 24 hits"""
    P, fl, te, want, ok = z['P'][i].astype('f'), z['floor'][i].astype('f'), z['teach'][i] == 1, z['want'][i], z['ok'][i]; SV, w = np.zeros((6, 4, 32, 22), 'f') - 90, np.zeros((6, 4), 'f'); c = [0] * 6
    for j in np.where(te & ok)[0]: k = want[j]; SV[k, c[k]] = P[j]; w[k, c[k]] = 1; c[k] += 1
    if noteach: w *= 0
    t = lambda v: torch.from_numpy(v); Zs, Ws = protos_in(ear, t(SV)[None], t(fl)[None], t(w)[None]); own = sum((w.sum(1) >= 2)) >= 4; k0 = 1e-6 if own else float(ear.k0.exp()); m = (((Zs * Ws[..., None]).sum(-2) + k0 * ear.prior) / (Ws.sum(-1, keepdim=True) + k0))[0]; zq = ear.embed(ea.look(t(P), t(fl).expand(len(P), 32)))[None]; full, _ = ear.logits(zq, m[None]); full = full[0].double(); noise = torch.sigmoid(full[:, 8] - torch.logsumexp(full[:, :8], 1)).numpy(); l = full[:, :8]
    if own: l = l - .7 * ((zq[0] @ ear.head.T + ear.hb)[:, :8] + ear.cb).double() + .5 * t(template.scores(SV, w, fl, P, 9.)) # your own hits count for more than what it expects
    pe = torch.softmax(l, 1).numpy(); dist = ((zq[0][:, None] - m[None]) ** 2).sum(-1).numpy(); q = ((Zs[0] - m[:, None]) ** 2).sum(-1) * Ws[0]; n_ = Ws[0].sum(1); spread = torch.where(n_ > 1, q.sum(1) / n_.clamp(min=1), torch.tensor(10.)).numpy(); out = [pe, noise, dist.min(1), dist, np.repeat(spread[None], len(P), 0)]
    for net, key, N_ in ((nd, 'Wd', ND), (nb, 'Wb', NB)):
        X = z[key][i].astype('f'); e, a = net.embed(t(X)); C = net.C; Z, ww = torch.zeros(C, 8, en.ED), torch.zeros(C, 8); cn = [0] * C; nn_ = z['N' + key[1]][i]
        for j in np.where(te)[0]:
            k = N_[want[j]]
            if k and nn_[j] >= 2 and not noteach: Z[k, cn[k]] = e[j]; ww[k, cn[k]] = 1; cn[k] += 1
        out.append((torch.softmax(net.logits(e, net.protos(Z, ww)).double(), 1).numpy(), a.numpy(), nn_))
    return out
def protos_in(m, SV, SF, sw):
    mx = lambda a, b: torch.stack([ea.blend(SV[:, a, i], SV[:, b, j], db) for i, j, db in ea.MIX], 1)[:, None]; A = torch.cat([SV, mx(0, 4), mx(1, 4)], 1); z = m.embed(ea.look(A, SF[:, None, None].expand(A.shape[:-1])).flatten(0, 2)).view(len(SV), 8, 4, ea.D); wc = lambda a, b: torch.stack([sw[:, a, i] * sw[:, b, j] for i, j, _ in ea.MIX], 1)[:, None]; return z, torch.cat([sw, wc(0, 4), wc(1, 4)], 1)
def facts(ear, nd, nb, src, out):
    z = np.load(src); z = {k: z[k] for k in z.files}; ear, nd, nb = ea.load(ear), en.load(nd), en.load(nb); K = {k: [] for k in ('want', 'did', 'clean', 'fault', 'sess', 'pe', 'noise', 'near', 'dist', 'spread', 'pd', 'ad', 'nd', 'pb', 'ab', 'nb', 'taught')}
    for i in range(len(z['P'])):
        q = (z['teach'][i] == 0) & z['ok'][i]
        for nt in ((False, True) if 'j_tr' in src else (False,)):
            pe, no, ne, di, sp, d, b = sense(ear, nd, nb, z, i, nt); w, did = z['want'][i][q], z['did'][i][q]; fa = [FAULTS.index(why(a, joint.FAULTS[f], g)) for a, f, g in zip(w, z['fault'][i][q], did)]
            for k, v in dict(want=w, did=did, clean=(z['clean'][i][q] == 1) | (np.array(fa) == 0), fault=fa, sess=np.full(q.sum(), i), pe=pe[q], noise=no[q], near=ne[q], dist=di[q], spread=sp[q], pd=d[0][q], ad=d[1][q], nd=d[2][q], pb=b[0][q], ab=b[1][q], nb=b[2][q], taught=np.full(q.sum(), not nt)).items(): K[k].append(np.asarray(v))
    np.savez(out, **{k: np.concatenate(v) for k, v in K.items()}); print(out, sum(len(v) for v in K['want']))
class Judge(nn.Module):
    def __init__(s): super().__init__(); s.a, s.b, s.c = nn.Linear(FN, 64), nn.Linear(64, 40), nn.Linear(40, 1 + 13 + 8)
    def forward(s, x): return s.c(F.relu(s.b(F.relu(s.a(x)))))
def rows(z, eye, free=None): w = z['want'].copy(); w = w if free is None else np.where(free, -1, w); return torch.from_numpy(vec(w, z['pe'], z['noise'], z['near'], (z['pd'], z['ad'], z['nd']), (z['pb'], z['ab'], z['nb']), eye, z['dist'], z['spread']))
def report(m, z, cut):
    """how a learner would feel it: good strokes accepted, mistakes caught, right name, right reason"""
    out = {}
    for eye in (1, 0):
        with torch.no_grad(): y = m(rows(z, eye)).numpy(); f = m(rows(z, eye, np.ones(len(z['want']), bool))).numpy()
        ok = 1 / (1 + np.exp(-y[:, 0])); real = z['fault'] != 12; c = (z['clean'] == 1) & real; b = (z['clean'] == 0) & real; T1, T2 = cut[0 if eye else 2], cut[1 if eye else 3]; named = real & (z['did'] >= 0); ft = y[:, 2:13].argmax(1) + 1; s = dict(good_yes=100 * (ok[c] > T1).mean(), good_no=100 * (ok[c] <= T2).mean(), caught=100 * (ok[b] <= T1).mean(), hard_no=100 * (ok[b] <= T2).mean(), named=100 * (y[named, 14:].argmax(1) == z['did'][named]).mean(), named_free=100 * (f[named, 14:].argmax(1) == z['did'][named]).mean(), reason=100 * (ft[b] == z['fault'][b]).mean()); out['camera and mic' if eye else 'mic only'] = s
    return out
def show(r): return '\n'.join(f"   {k:15s} good strokes: yes {s['good_yes']:.1f}%, wrongly refused {s['good_no']:.1f}% | mistakes caught {s['caught']:.1f}% (flat no {s['hard_no']:.1f}%) | named right {s['named']:.1f}%, free play {s['named_free']:.1f}% | right reason {s['reason']:.1f}%" for k, s in r.items())
def load(p): q = torch.load(p, weights_only=True); m = Judge(); m.load_state_dict(q['w']); m.eval(); return m, q['cut']
def export(src, dst):
    m, cut = load(src); hdr, body = [], b''; f = lambda t: t.detach().numpy().astype(np.float64)
    for l, r in ((m.a, 1), (m.b, 1), (m.c, 0)): w = f(l.weight); sc = np.maximum(np.abs(w).max(1), 1e-9) / 127; body += sc.astype('<f4').tobytes() + np.round(w / sc[:, None]).astype(np.int8).tobytes() + f(l.bias).astype('<f4').tobytes(); hdr.append(dict(t='dense', i=l.in_features, o=l.out_features, relu=r))
    body += np.array(cut, '<f4').tobytes(); h = json.dumps(dict(layers=hdr, extra=dict(cut=[1, 4]))).encode(); h += b' ' * (-(len(h) + 4) % 4); open(dst, 'wb').write(struct.pack('<I', len(h)) + h + body); print(dst, len(h) + len(body) + 4, 'bytes')
if __name__ == '__main__':
    k = sys.argv[1]
    if k == 'facts': facts(*sys.argv[2:7])
    elif k == 'export': export(*sys.argv[2:4])
    else:
        torch.manual_seed(0); r = np.random.default_rng(0); L = [np.load(f) for f in sys.argv[3:]]; z = {k: np.concatenate([q[k] for q in L]) for k in L[0].files}; n = len(z['want']); hold = z['sess'] % 10 == 0; tr = np.where(~hold)[0]; te = {k: v[hold & z['taught']] for k, v in z.items()}; m = Judge(); opt = torch.optim.AdamW(m.parameters(), 3e-3, weight_decay=1e-2); steps = 9000; sch = torch.optim.lr_scheduler.LambdaLR(opt, lambda i: min(1, i / 200) * .5 * (1 + np.cos(np.pi * i / steps))); fr = r.random(n) < .3; views = [(rows(z, e, None), rows(z, e, np.ones(n, bool))) for e in (1, 0)]; cl, fa, did = (torch.from_numpy(z[q].astype(int)) for q in ('clean', 'fault', 'did'))
        for i in range(steps):
            j = torch.from_numpy(r.choice(tr, 512)); e = int(r.random() < .35); free = r.random() < .3; x = views[e][int(free)][j]; x = x + torch.randn_like(x) * .03 * (x != 0); y = m(x); l = 0
            if not free: w = torch.where(cl[j] == 1, 1.6, 1.); l = l + (F.binary_cross_entropy_with_logits(y[:, 0], cl[j].float() * .97 + .015, reduction='none') * w).mean() + .7 * F.cross_entropy(y[:, 1:14], fa[j], label_smoothing=.03)
            q = did[j] >= 0; l = l + .6 * F.cross_entropy(y[q][:, 14:], did[j][q], label_smoothing=.02); opt.zero_grad(); l.backward(); opt.step(); sch.step()
        m.eval(); cut = []
        for e in (1, 0): # two cut points: a clean yes, and a flat no
            with torch.no_grad(): ok = torch.sigmoid(m(rows(te, e))[:, 0]).numpy(); g = ok[(te['clean'] == 1)]; cut += [float(np.quantile(g, .10)), float(np.quantile(g, .04))]
        print('cuts', np.round(cut, 3)); print(show(report(m, te, cut))); torch.save(dict(w=m.state_dict(), cut=cut), sys.argv[2])
