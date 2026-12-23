"""What the network looks at: 32 log bands (16 low with a long window, 16 high with a short one) x 22 moments, 6 ms apart."""
import numpy as np
NB, NT, PRE, HOP = 16, 22, .010, .006
def bank(sr, M, lo, hi):
    c = np.exp(np.linspace(np.log(lo), np.log(hi), NB + 2)); f = np.arange(M // 2 + 1) * sr / M; W = np.zeros((NB, len(f)))
    for b in range(NB): a, m, z = c[b], c[b + 1], c[b + 2]; W[b] = np.clip(np.minimum((np.log(np.maximum(f, 1)) - np.log(a)) / np.log(m / a), (np.log(z) - np.log(np.maximum(f, 1))) / np.log(z / m)), 0, None); W[b] *= 1 if W[b].sum() > 0 else 0
    return W
_c = {}
def setup(sr):
    if sr not in _c:
        big = 2 if sr > 50000 else 1; nl, ns, ml, ms = round(.0427 * sr), round(.0107 * sr), 4096 * big, 1024 * big; hw = lambda n: .5 - .5 * np.cos(2 * np.pi * (np.arange(n) + .5) / n)
        _c[sr] = (nl, ns, ml, ms, hw(nl), hw(ns), bank(sr, ml, 48, 1050), bank(sr, ms, 900, 15000))
    return _c[sr]
def patch(X, sr):
    """X: hits x samples, starting 10 ms before the onset. returns hits x 32 x 22, dB"""
    nl, ns, ml, ms, wl, ws, Bl, Bs = setup(sr); X = np.asarray(X, np.float64); out = np.zeros((len(X), 2 * NB, NT)); pad = nl; Z = np.pad(X, ((0, 0), (pad, pad)))
    for k in range(NT):
        c = round((PRE - .006 + k * HOP) * sr)
        for n, m, w, B, o in ((nl, ml, wl, Bl, 0), (ns, ms, ws, Bs, NB)):
            s = c - n // 2 + pad; S = np.abs(np.fft.rfft(Z[:, s:s + n] * w, m)) ** 2 / (w ** 2).sum() / m; out[:, o:o + NB, k] = S @ B.T
    return 10 * np.log10(out + 1e-11)
def floor(X, sr):
    p = 10 ** (patch(X, sr)[:, :, 4:18] / 10); return 10 * np.log10(p.mean(2))
