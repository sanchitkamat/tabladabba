"""The second opinion: no training at all, only your own hits. Averages each stroke's colour over the smack, the ring and the
tail, and measures how far a new hit is from each, in units of how much your hits vary. Same sums as Templates in src/ear.js."""
import numpy as np
G = [(1, 6), (6, 12), (12, 20)]
def vec(P, fl):
    p = 10 ** (np.asarray(P, float) / 10); f = 10 ** (np.asarray(fl, float) / 10) * 1.5; W = np.stack([p[..., a:b].mean(-1) for a, b in G], -2); W = np.maximum(W, f); W = W[..., 0::2] + W[..., 1::2]; tot = W[..., 0, :].sum(-1)[..., None, None] + 1e-15; V = np.log10(W / tot + np.array([3e-4, 1e-4, 1e-4])[:, None]) * np.array([1, .8, .8])[:, None]; return V.reshape(*V.shape[:-2], -1)
def blend(a, b, db): return 10 * np.log10(10 ** ((a + db / 2) / 10) + 10 ** ((b - db / 2) / 10))
MIX = [(i % 4, (i * 2 + i // 2) % 4, [-3, 0, 3, 0][i]) for i in range(4)]
def scores(SV, w, fl, Q, k=6.):
    """SV 6 x 4 x 32 x 22 taught hits, w which are real, Q hits. -> n x 8 log chances, or None if too little was taught"""
    ex = [[SV[c, i] for i in range(4) if w[c, i] > 0] for c in range(6)]
    if sum(len(e) >= 2 for e in ex) < 4: return None
    al = ex + [[blend(ex[a][i % len(ex[a])], ex[4][j % len(ex[4])], d) for i, j, d in MIX] if ex[a] and ex[4] else [] for a in (0, 1)]; V = [vec(np.array(e), fl) if e else None for e in al]; va = n = 0
    for v in V[:6]:
        if v is not None: va = va + ((v - v.mean(0)) ** 2).sum(0); n += len(v) - 1
    sd = va / max(1, n) * .7 + .035; q = vec(Q, fl); L = np.full((len(Q), 8), -1e3)
    for c, v in enumerate(V):
        if v is not None: L[:, c] = -np.minimum(12, (q - v.mean(0)) ** 2 / sd).sum(-1) / k
    L = L - np.logaddexp.reduce(L, 1)[:, None]; return np.maximum(L, -12)
