"""What the eye network looks at: one hand around one dabba, 14 moments from 230 ms before the sound to 160 ms after.
Same sums as src/eye.js. Every number is relative to the ring on that dabba, so the camera's place matters less."""
import numpy as np
NT, T0, DT = 14, -.23, .03; NF = 30; PTS = [8, 12, 16, 20, 4, 6, 10, 5, 9, 17, 0]; ARCH = [(0, 5, 6), (0, 9, 10), (0, 13, 14), (5, 6, 8), (9, 10, 12), (13, 14, 16)]
def bend(w, a, b, c):
    p, q = w[..., a, :] - w[..., b, :], w[..., c, :] - w[..., b, :]; return np.pi - np.arccos(np.clip((p * q).sum(-1) / np.sqrt((p * p).sum(-1) * (q * q).sum(-1) + 1e-12), -1, 1))
def frames(L, W, ring, off, ar, flip):
    """L: n x 21 x 3 picture points, W: n x 21 x 3 world points -> n x (NF-2) numbers"""
    o = np.array([0., -.12]) if off is None else np.asarray(off); r = np.asarray(ring); p = (L[:, PTS, :2] - r[:2]) / r[2:] - o; p = p * [flip, 1]; size = np.hypot((L[:, 0, 0] - L[:, 9, 0]) * ar, L[:, 0, 1] - L[:, 9, 1]) / (r[3] * 2 + 1e-6)
    A = np.stack([bend(W, *a) for a in ARCH], -1); return np.concatenate([np.clip(p.reshape(len(L), -1), -3, 3), A - .5], -1)
def near(l, ring): r = np.asarray(ring); return np.hypot((l[[8, 12, 16, 0], 0] - r[0]) / r[2], (l[[8, 12, 16, 0], 1] - r[1]) / r[3]).min()
def window(t, X, at):
    """t: times this hand was seen, X: its numbers. -> 14 x 30: values joined up in time, how stale each is, and whether it was seen"""
    g = at + T0 + DT * np.arange(NT); O = np.zeros((NT, NF), np.float32)
    if len(t) == 0: O[:, -2] = 1; return O
    j = np.searchsorted(t, g); a, b = np.clip(j - 1, 0, len(t) - 1), np.clip(j, 0, len(t) - 1); u = np.where(t[b] > t[a], (g - t[a]) / np.maximum(t[b] - t[a], 1e-6), 0.); u = np.clip(u, 0, 1)[:, None]; O[:, :NF - 2] = X[a] * (1 - u) + X[b] * u; gap = np.minimum(np.abs(g - t[a]), np.abs(g - t[b])); O[:, -2] = np.clip(gap / .08, 0, 1); O[:, -1] = np.clip((t[b] - t[a]) / .1, 0, 1); O[gap > .2, :NF - 2] = 0; return O
def split(F, ring):
    """which tracked hand belongs to which dabba, frame by frame"""
    out = {'d': [], 'b': []}
    for k, hs in enumerate(F):
        for s, o in (('d', 'b'), ('b', 'd')):
            c = [(near(h[0], ring[s]), i) for i, h in enumerate(hs) if near(h[0], ring[s]) <= near(h[0], ring[o]) and near(h[0], ring[s]) < 1.9]
            if c: out[s].append((k, min(c)[1]))
    return out
