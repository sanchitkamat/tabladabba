"""Whole coaching sessions: one virtual player on one virtual pair, heard by the mic and seen by the camera at once.
  python3 joint.py make OUT.npz SESSIONS SEED [train|test]     python3 joint.py film FILM.json OUT.npz SEED """
import numpy as np, sys, json, time
import kits, feats, players as pl, eyes, eye_net as en, coach_sets as cs
FAULTS = ['none', 'bol', 'one', 'flam', 'in', 'out', 'late', 'lift', 'flat', 'arch', 'allfingers', 'noise']
def true_name(d, b):
    """what the two hands really played, as one of the eight names (or -1 for an odd pair)"""
    k = {(1, 0): 0, (2, 0): 1, (3, 0): 2, (4, 0): 3, (0, 1): 4, (0, 2): 5, (1, 1): 6, (2, 1): 7}; return k.get((d, b), -1)
def sound(r, E, o, noise, clips, mode):
    """records the session on a random pair. redraws the pair if it is too quiet to hear"""
    while True:
        kit = kits.Kit(r, mode); kit.setup(); plan = []
        for i, e in enumerate(E): plan.append(('other', None) if e.get('noise') else cs.to_sound(kit, o['d'][1][i], o['b'][1][i]))
        try: Y, room = kit.hits(plan, noise, clips)
        except np.linalg.LinAlgError: continue
        c = [kits.cut(y) for y in Y]; ok = np.array([480 <= v and v + 6720 <= kits.N for v in c]); t = np.array([bool(e['teach']) for e in E])
        if ok[t].mean() > .95 and ok[~t].mean() > .85: break
    X = np.stack([Y[i][c[i] - 480:c[i] + 6720] if ok[i] else np.zeros(7200, 'f') for i in range(len(E))]); return feats.patch(X, 48000).astype(np.float16), feats.floor(room[None, :7200], 48000)[0], ok, np.array(c) - kits.HIT, X, room[:7200]
def pack(out, S):
    k = {n: np.array([s[n] for s in S], object if n == 'dummy' else None) for n in S[0]}; np.savez(out, **k); print(out, len(S), 'sessions', S[0]['P'].shape)
def row(E, o, ok): 
    dl = [en.label('d', s) for s in o['d'][1]]; bl = [en.label('b', s) for s in o['b'][1]]; return dict(want=np.array([cs.WANT.index(e['want']) for e in E]), teach=np.array([e['teach'] for e in E]), clean=np.array([e['clean'] for e in E]), fault=np.array([FAULTS.index('noise' if e.get('noise') else 'none' if e['clean'] else e['fault'].split(':')[0]) for e in E]), did=np.array([true_name(a[0], b[0]) for a, b in zip(dl, bl)]), dy=np.array([a[0] for a in dl]), by=np.array([a[0] for a in bl]), da=np.array([a[1] for a in dl], 'f'), ba=np.array([a[1] for a in bl], 'f'), ok=ok)
if __name__ == '__main__':
    z = np.load('/tmp/w/noise_%s.npz' % ('train' if len(sys.argv) > 5 and sys.argv[5] == 'train' else 'test'), allow_pickle=True); noise, clips = list(z['amb']), list(z['clips']); S = []; t0 = time.time()
    if sys.argv[1] == 'make':
        n, r, mode = int(sys.argv[3]), np.random.default_rng(int(sys.argv[4])), sys.argv[5]
        while len(S) < n:
            E = cs.events(r, 40); 
            for e in E[24:]:
                if r.random() < .1: e.update(noise=1, clean=0, fault='noise', ev=(None, None, None, None), skew=0.)
            P = pl.Player(r); P.quality = np.exp(r.normal() * .35); T, o, end = cs.session(P, E, r.uniform(.5, .9)); Pt, fl, ok, shift, _, _ = sound(r, E, o, noise, clips, mode); ts = np.arange(r.uniform(0, .05), end, 1 / P.fps); ts = ts + r.normal(size=len(ts)) * .003; W = []; at = np.array(T) + shift / 48000 + P.lag + r.normal(size=len(T)) * .004; C = []
            lostp = r.uniform(0, .08) if r.random() < .75 else r.uniform(.08, .4)
            for side in 'db':
                keys, info = o[side]; im, a = en.watch(P, r, side, keys, ts); F = en.feats_for(P, side, im, a, 1); keep = np.ones(len(ts), bool); i = 0
                while i < len(ts):
                    if r.random() < lostp * .3: m = r.integers(1, 6); keep[i:i + m] = False; i += m
                    i += 1
                W.append(np.stack([eyes.window(ts[keep], F[keep], v) for v in at])); C.append([(np.abs(ts[keep] - v) < .08).sum() for v in at])
            S.append(dict(P=Pt, floor=fl, Wd=W[0].astype(np.float16), Wb=W[1].astype(np.float16), Nd=np.array(C[0]), Nb=np.array(C[1]), fps=P.fps, **row(E, o, ok)))
            if len(S) % 100 == 0: print(len(S), f'{time.time() - t0:.0f}s', flush=True)
        pack(sys.argv[2], S)
    else:
        r = np.random.default_rng(int(sys.argv[4])); AU = []
        for P in json.load(open(sys.argv[2])):
            E = P['ev']; o = {k: (None, P[k]) for k in 'db'}; Pt, fl, ok, shift, X, room = sound(r, E, o, noise, clips, 'test'); F = [[(np.array(h['l'], 'f'), np.array(h['w'], 'f')) for h in f] for f in P['F']]; ts = np.array(P['ts']); own = eyes.split(F, P['ring']); W = []; at = np.array(P['T']) + shift / 48000 + P['lag']; C = []
            for side in 'db': ix = own[side]; L = np.array([F[a][b][0] for a, b in ix]).reshape(-1, 21, 3); Wo = np.array([F[a][b][1] for a, b in ix]).reshape(-1, 21, 3); f = eyes.frames(L, Wo, P['ring'][side], P['off'][side], P['ar'], 1) if len(ix) else np.zeros((0, 28)); t = ts[[a for a, _ in ix]] if ix else np.zeros(0); W.append(np.stack([eyes.window(t, f, v) for v in at])); C.append([(np.abs(t - v) < .08).sum() for v in at])
            S.append(dict(P=Pt, floor=fl, Wd=W[0].astype(np.float16), Wb=W[1].astype(np.float16), Nd=np.array(C[0]), Nb=np.array(C[1]), fps=P['fps'], at=at, **row(E, o, ok))); AU.append(np.concatenate([X, room[None]]))
        pack(sys.argv[3], S); np.clip(np.stack(AU) * 32767, -32767, 32767).astype('<i2').tofile(sys.argv[3].replace('.npz', '.i16')); json.dump([dict(P, at=s['at'].tolist(), ok=s['ok'].tolist(), clean=s['clean'].tolist(), want=s['want'].tolist(), teach=s['teach'].tolist(), did=s['did'].tolist(), fault=s['fault'].tolist(), truth=None, angles=None) for P, s in zip(json.load(open(sys.argv[2])), S)], open(sys.argv[3].replace('.npz', '.json'), 'w'))
