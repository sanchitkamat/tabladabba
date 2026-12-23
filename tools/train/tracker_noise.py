"""Measures how the real hand tracker errs on filmed players, and saves it for eye_net.py.
  python3 tracker_noise.py FILM.json [...]"""
import sys, json, os, numpy as np, eyes, players as pl
J, B, Ad, Bt = [], [], [], []
for f in sys.argv[1:]:
    for P in json.load(open(f)):
        ar = P['ar']
        for s in 'db':
            tr = np.array(P['truth'][s])[:, :, :2] * [ar, 1]; E, k_, A, At = [], [], [], []
            for k, hs in enumerate(P['F']):
                if not hs: continue
                L = [np.array(h['l'])[:, :2] * [ar, 1] - tr[k] for h in hs]; i = int(np.argmin([np.hypot(*l.T).mean() for l in L])); sz = np.hypot(*(tr[k][0] - tr[k][9]))
                if np.hypot(*L[i].T).mean() < .7 * sz: E.append(L[i] / sz); k_.append(k); A.append([eyes.bend(np.array(hs[i]['w']), *a) for a in eyes.ARCH])
            if len(E) < .5 * len(P['F']): continue
            E = np.array(E); b = np.median(E, 0); B.append(b.ravel()); J.append(E - b); Ad.append(np.array(A)); Bt.append((s, k_, P))
B = np.array(B); m = B.mean(0); U, S, V = np.linalg.svd(B - m, full_matrices=False); r = min(10, len(S)); basis = (S[:r, None] * V[:r]) / np.sqrt(len(B)); res = np.sqrt(((B - m - (B - m) @ V[:r].T @ V[:r]) ** 2).mean()); print('hands', len(B), 'steady offset size', np.abs(B).mean().round(3), 'left over', res.round(4))
# finger angles: tracked against true (true ones are rebuilt from the session's own skeleton when it was saved)
a0, a1, as_, aj = np.zeros(6), np.ones(6), np.full(6, .1), np.full(6, .06)
if all('angles' in P for _, _, P in Bt):
    X = [np.array(P['angles'][s])[k] for s, k, P in Bt]
    for i in range(6): x, y = np.concatenate([v[:, i] for v in X]), np.concatenate([v[:, i] for v in Ad]); a1[i], a0[i] = np.polyfit(x, y, 1); rs = [v[:, i] - (a0[i] + a1[i] * u[:, i]) for v, u in zip(Ad, X)]; as_[i] = np.std([np.median(q) for q in rs]); aj[i] = np.median([np.median(np.abs(q - np.median(q))) for q in rs]) * 1.5; print(['index knuckle', 'middle knuckle', 'ring knuckle', 'index curl', 'middle curl', 'ring curl'][i], 'tracked = %.2f + %.2f x true, per player %.2f, wobble %.2f rad' % (a0[i], a1[i], as_[i], aj[i]))
jit = np.concatenate(J).astype('f'); print('frames of wobble', len(jit), 'median', np.median(np.abs(jit)).round(3), '95th', np.quantile(np.abs(jit), .95).round(3))
np.savez(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'tracker_noise.npz'), mean=m, basis=basis, rank=r, jit=jit.astype(np.float16), a0=a0, a1=a1, **{'as': as_, 'aj': aj})
