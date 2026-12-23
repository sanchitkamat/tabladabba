"""Virtual dabba pairs for training the ear. Physics for the heads, plus what makes real recordings messy:
uneven tape, players with habits, tub knock, rooms, phone mics, background noise, the last stroke still ringing.
  python3 kits.py OUT.npz N_KITS SEED [train|test|lid|balloon|tabla] """
import numpy as np, ctypes, os, sys, json
from scipy.linalg import eigh
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '..'))
LIB = ctypes.CDLL(os.environ.get('SYNTH', '/tmp/w/synth.so')); F = ctypes.c_float; PF = np.ctypeslib.ndpointer(np.float32, flags='C')
LIB.hit.argtypes = [PF, ctypes.c_int, F, ctypes.c_int, PF, PF, PF, PF, F, F, F, F, F]; LIB.burst.argtypes = [PF, ctypes.c_int, F, F, F, F, F, F, ctypes.c_uint32]
SR, N, HIT = 48000, 10240, 1920                       # 213 ms buffer, strike at 40 ms
RHO, C = 1.18, 346.
BOLS = ['na', 'tin', 'tun', 'te', 'ghe', 'ka']; ALL = BOLS + ['dha', 'dhin', 'other']
_g = None
def base():
    global _g
    if _g is None:
        p = '/tmp/w/grid.npz'
        if not os.path.exists(p): import head_test as h; x, y, d, k2, ph = h.grid(1.0); np.savez(p, x=x, y=y, h=d, k2=k2, ph=ph)
        z = np.load(p); _g = [z['x'], z['y'], float(z['h']), z['k2'], z['ph']]
    return _g
def disc(x, y, r, th, w): return np.exp(-(((x - r * np.cos(th)) ** 2 + (y - r * np.sin(th)) ** 2) / (w * w)) ** 2)
class Head:
    """one drum: material, size, patch, hole. modes() gives frequency, loss, shapes and how loudly each mode reaches the mic"""
    def __init__(s, a, V, T, sig, D, eta, patch, pr, off, hole, rng):
        s.__dict__.update(a=a, V=V, T=T, sig=sig, D=D, eta=eta, patch=patch, pr=pr, off=off, hole=hole); x, y, h, k2, ph = base(); s.x, s.y, s.A = x, y, (h * a) ** 2; s.k2, s.ph = k2 / a ** 2, ph / a
        n = len(s.k2); R = rng.normal(size=(n, n)); s.un = (R + R.T) / 2 * rng.uniform(.005, .05); s.el = np.radians(rng.uniform(25, 75)); s.az = rng.uniform(0, 2 * np.pi); s.d = rng.uniform(.18, .6); s.hg = rng.uniform(.2, .9)
    def modes(s, press=None, dT=1.):
        x, y, ph, A, k2 = s.x, s.y, s.ph, s.A, s.k2; n = len(k2); k = np.sqrt(k2); pm = s.patch * ((x ** 2 + (y + s.off) ** 2) < s.pr ** 2)
        M = np.diag(s.sig + 2 * RHO / k * .85) + (ph * (pm * A)[:, None]).T @ ph; Ks = (s.T * dT) * k2 + s.D * k2 ** 2; r = np.sqrt(Ks); K = np.diag(Ks) + s.un * np.outer(r, r)
        if press is not None: K = K + (ph * (press * A)[:, None]).T @ ph
        Q = ph.sum(0) * A; sp = RHO * C * C / s.V; K = K + sp * np.outer(Q, Q)
        if s.hole:
            S = np.pi * s.hole ** 2; mh = RHO * S * (.0006 + 1.6 * s.hole); M = np.block([[M, np.zeros((n, 1))], [np.zeros((1, n)), np.array([[mh]])]]); K = np.block([[K, (sp * Q * S)[:, None]], [(sp * Q * S)[None], np.array([[sp * S * S]])]]); Q = np.r_[Q, S]
        w2, U = eigh(K, M); om = np.sqrt(np.maximum(w2, 1)); f = om / 2 / np.pi; q = Q @ U; Uh = U[:n]; share = np.einsum('ij,i,ij->j', Uh, Ks, Uh) / np.maximum(w2, 1)
        g = .5 * (s.eta * om * np.clip(share, 0, 1) + RHO * om ** 2 * q ** 2 / (4 * np.pi * C) + (8 if not s.hole else 14))
        mic = s.d * np.array([np.cos(s.el) * np.cos(s.az), np.cos(s.el) * np.sin(s.az), np.sin(s.el)]); R = np.sqrt((x * s.a - mic[0]) ** 2 + (y * s.a - mic[1]) ** 2 + mic[2] ** 2); shp = ph @ Uh; k0 = om / C
        P = np.empty(len(f), complex)
        for j in range(len(f)): P[j] = (shp[:, j] * np.exp(1j * k0[j] * R) / R).sum() * A
        if s.hole: P = P + U[n] * np.pi * s.hole ** 2 * s.hg / (s.d + .08) * np.exp(1j * k0 * (s.d + .1))
        return dict(f=f, g=g, om=om, shp=shp, rad=np.abs(P) * np.where(P.real >= 0, 1, -1))
def head(kind, small, rng):
    u = rng.uniform; a = u(.046, .064) if small else u(.062, .088); V = np.pi * a * a * (u(.035, .075) if small else u(.055, .1)); hole = 0.; D = 0.; e = lambda lo, hi: np.exp(u(np.log(lo), np.log(hi)))
    if kind == 'tape': l = u(2, 7); T = l * e(60, 280); sig = .046 * l * u(.9, 1.2); D = .0006 * (l / 4) ** 3 * u(.5, 2); eta = e(.025, .085); hole = 0 if (u() < .8 if small else u() < .25) else u(.007, .022)
    elif kind == 'lid': T = e(3, 90); sig = u(.38, .75); D = .0295 * e(.5, 3); eta = e(.05, .16); hole = 0 if u() < .5 else u(.007, .02)
    elif kind == 'balloon': h = u(.0002, .0005); la = u(1.15, 1.9); T = .4225e6 * h * (1 - la ** -6); sig = 930 * h / la ** 2; eta = e(.03, .09); hole = 0 if u() < .5 else u(.007, .02)
    else: h = u(.00008, .00018); la = u(1.15, 1.6); T = .4225e6 * h * (1 - la ** -6); sig = 930 * h / la ** 2; eta = e(.03, .09); hole = 0 if u() < .4 else u(.007, .02)
    return Head(a, V, T, sig, D, eta, 0 if u() < .08 else e(.03, .3), u(.28, .44), u(0, .06) if small else u(.08, .3), hole, rng)
class Tabla:
    """a real pair, roughly: harmonic right drum, gliding left drum"""
    def __init__(s, rng): u = rng.uniform; s.f0 = u(230, 440); s.b0 = u(66, 140); s.d = u(.25, 1.4); s.e = u(.2, 1.3); s.n = 1 + rng.normal(size=9) * .012; s.bn = np.array([1, 1.95, 2.55, 3.1, 4.0, 5.2]) * (1 + rng.normal(size=6) * .04); s.t = u(-2, 2)
    def hit(s, b, rng, p):
        u = rng.uniform
        if b in ('ghe', 'ka'): f = s.b0 * s.bn; a = np.array([1, .3, .22, .12, .06, .03]) * np.exp(rng.normal(size=6) * .3); g = 6.9 / s.e / 1.4 * np.array([1, 1.6, 2, 2.6, 3.4, 4.5])
        else:
            f = s.f0 * np.arange(1, 10) * s.n; f[0] *= 1.0; r = np.arange(9); A = {'na': [.12, .8, 1, .8, .5, .3, .2, .12, .08], 'tin': [.12, 1, .6, .3, .14, .07, .04, .02, .01], 'tun': [1, .12, .08, .04, .02, .01, .01, 0, 0], 'te': [.8, .7, .6, .5, .4, .3, .2, .15, .1]}[b]; a = np.array(A) * np.exp(rng.normal(size=9) * .35) * np.exp(-r * .12 * s.t); g = 6.9 / s.d / 1.4 * (1 + r * .35)
            if b in ('na', 'tin'): a[0] *= p['rest']
        return f, g, a
class Kit:
    def __init__(s, rng, mode='train'):
        s.r = rng; u = rng.uniform; pick = lambda: rng.choice(['tape', 'lid', 'glove', 'balloon'], p=[.66, .13, .12, .09]); s.real = mode == 'tabla' or (mode == 'train' and u() < .12)
        k = {'lid': ('lid', 'lid'), 'balloon': ('balloon', 'balloon')}.get(mode) or ((lambda q: (q, q if u() < .75 else pick()))(pick())); s.kind = 'tabla' if s.real else k[0] + '/' + k[1]
        if s.real: s.T = Tabla(rng)
        else: s.d, s.b = head(k[0], True, rng), head(k[1], False, rng)
        # the player's habits
        P = s.P = {'na': dict(r=u(.76, .95), c=u(.0006, .002)), 'tin': dict(r=u(.48, .7), c=u(.0013, .0034)), 'tun': dict(r=u(0, .2), c=u(.0018, .0042)), 'te': dict(r=u(0, .32), c=u(.0011, .0036), w=u(.24, .44), rho=np.exp(u(np.log(900), np.log(9000)))), 'ghe': dict(r=u(.45, .85), c=u(.003, .0078)), 'ka': dict(r=u(0, .42), c=u(.0013, .0042), w=u(.45, .85), rho=np.exp(u(np.log(500), np.log(7000))))}
        s.rest = 0 if u() < .35 else np.exp(u(np.log(2e3), np.log(6e4))); s.rr = u(.42, .66); s.jit = u(.4, 1.5); s.th = u(0, 6.28); s.gl = 0 if u() < .4 else u(-.05, .28); s.gt = u(.02, .12); s.sp = {b: u(.04, .1) if b in ('na', 'tin', 'tun', 'ghe') else 0 for b in BOLS}
        s.nz = {b: np.exp(u(np.log(lo), np.log(hi))) for b, lo, hi in (('na', .08, .8), ('tin', .03, .3), ('tun', .03, .3), ('te', .3, 2.2), ('ghe', .05, .5), ('ka', .3, 2.2))}; s.nc = {b: (u(120, 900), np.exp(u(np.log(1500), np.log(12000)))) for b in BOLS}
        s.bal = {b: 10 ** (u(-5, 5) / 20) for b in BOLS}; s.bal2 = 10 ** (u(-8, 6) / 20); s.wn = rng.integers(3, 8); s.wall = [(np.exp(u(np.log(160), np.log(3200), s.wn)), u(4, 26, s.wn), rng.normal(size=s.wn) * u(.02, .35)) for _ in 'db']; s.fl = (u(45, 130), u(2, 7), 0 if u() < .4 else u(.02, .3)); s.tf = u(0, .5)
        s.cache = {}; s.room()
    def room(s):
        r, u = s.r, s.r.uniform; n = N; h = np.zeros(n); h[0] = 1; wet = 0 if u() < .15 else np.exp(u(np.log(.05), np.log(.9))); rt = np.exp(u(np.log(.1), np.log(.9)))
        for _ in range(r.integers(3, 12)): d = u(.0015, .045); h[int(d * SR)] += r.choice([-1, 1]) * wet * u(.2, .9) * np.exp(-d / .03)
        t = np.arange(n) / SR; ta = r.normal(size=n) * np.exp(-6.9 * t / rt); ta[:int(.006 * SR)] = 0; h += ta * wet * .06; f = np.fft.rfftfreq(2 * n, 1 / SR) + 1e-3
        hp, o = np.exp(u(np.log(35), np.log(260))), r.integers(1, 4); lp, q = np.exp(u(np.log(4500), np.log(20000))), r.integers(1, 4); m = 1 / np.sqrt(1 + (hp / f) ** (2 * o)) / np.sqrt(1 + (f / lp) ** (2 * q))
        for _ in range(4): m = m * 10 ** (u(-7, 7) / 20 * np.exp(-(np.log2(f / np.exp(u(np.log(120), np.log(9000)))) / u(.25, 1.1)) ** 2))
        s.H = np.fft.rfft(h, 2 * n) * m * np.exp(1j * 0); s.m = m
    def modal(s, b, q):
        """frequencies, losses, amplitudes and the extra damping while a hand stays down"""
        u = s.r.uniform
        if s.real: f, g, a = s.T.hit(b, s.r, dict(rest=.05 if s.rest else .6)); a = a * q['v']; gs = np.full(len(f), u(90, 320)) if b in ('te', 'ka') or q['late'] > 0 else np.zeros(len(f)); a, gs = (a * np.exp(-gs * q['lift']), gs * 0) if q.get('lift') else (a, gs); return f, g, a * 2.2, gs
        small = b in ('na', 'tin', 'tun', 'te'); D = s.d if small else s.b; x, y = D.x, D.y; key = b
        if key not in s.cache:
            press = None
            if b == 'ghe' and u() < .7: press = disc(x, y, u(.5, .8), np.pi / 2, u(.14, .3)) * np.exp(u(np.log(2e4), np.log(2e6)))
            s.cache[key] = D.modes(press)
        m = s.cache[key]; th = q['th'] if small else -np.pi / 2 + q['dth']; w = np.exp(-(((x - q['r'] * np.cos(th)) ** 2 + (y - q['r'] * np.sin(th)) ** 2) / (2 * q['w'] ** 2))); w /= w.sum(); dr = w @ m['shp']; W = m['om'] * q['c']; den = 1 - (W / np.pi) ** 2; sh = np.abs(np.cos(W / 2) / np.where(np.abs(den) < .02, .02, den)); sh = np.minimum(sh, 1)
        amp = dr * m['rad'] * m['om'] * sh; amp = amp / (np.sqrt((amp ** 2).sum()) + 1e-9) * q['v']; gs = np.zeros(len(amp)); g = m['g'].copy(); damp = lambda c, rho: np.minimum(.5 * rho * np.einsum('ij,i,ij->j', m['shp'], c * D.A, m['shp']), 700)
        if b in ('te', 'ka'): gs = damp(disc(x, y, q['r'], th, q['pw']), q['rho'])
        elif b in ('na', 'tin') and s.rest: g = g + damp(disc(x, y, s.rr, s.th + 1.6, .1), s.rest * q['rk'])
        if b not in ('te', 'ka') and q['late'] > 0: gs = damp(disc(x, y, q['r'], th, .14 if b != 'ghe' else .3), 4e4) # finger left on too long
        if q.get('lift') and b in ('te', 'ka'): amp = amp * np.exp(-gs * q['lift']); gs = gs * 0 # lifted when it should stay
        return m['f'], g, amp, gs
    def spec(s, b, wild=1.):
        """how this player plays this stroke, this time"""
        u, n = s.r.uniform, s.r.normal; j = s.jit * wild; p = s.P[b]; r = abs(p['r'] + n() * .035 * j); return dict(r=min(r, .97), th=s.th + n() * .12, dth=n() * .15, c=p['c'] * np.exp(n() * .16 * j), v=10 ** (n() * 2.6 * j / 20) * s.bal[b] * (1 if b in ('na', 'tin', 'tun', 'te') else s.bal2), w=s.sp[b] or .5 * p['w'], pw=p.get('w', .3) * np.exp(n() * .12), rho=p.get('rho', 0) * np.exp(n() * .3), rk=np.exp(n() * .5), late=0)
    def put(s, o, b, t0, q=None, g=1.):
        q = q or s.spec(b); f, ga, a, gs = s.modal(b, q); u = s.r.uniform; c = lambda v: np.ascontiguousarray(v, np.float32); gl = 0.
        if b == 'ghe' and s.gl: gl = s.gl * u(.5, 1.3)
        ts = q['late'] if q['late'] > 0 else 0; LIB.hit(o, N, SR, len(f), c(f), c(ga), c(a * g), c(gs), ts, gl, s.gt, max(.0003, q['c'] * .45), t0)
        lo, hi = s.nc[b]; LIB.burst(o, N, SR, t0, float(g * q['v'] * s.nz[b] * np.exp(s.r.normal() * .3)), float(u(.0015, .009) * (2 if b in ('te', 'ka') else 1)), lo, hi, int(s.r.integers(1, 2 ** 31)))
        k = 0 if b in ('na', 'tin', 'tun', 'te') else 1; wf, wq, wa = s.wall[k]; wa = wa * g * q['v'] * (.3 + q['r']); LIB.hit(o, N, SR, s.wn, c(wf), c(np.pi * wf / wq), c(wa), c(wa * 0), 0, 0., .1, .0005, t0)
        ff, fq, fa = s.fl; LIB.hit(o, N, SR, 1, c([ff]), c([np.pi * ff / fq]), c([fa * g * q['v']]), c([0]), 0, 0., .1, .003, t0)
    def hits(s, plan, noise, clips):
        """plan: list of (bol, spec or None). returns the audio the phone would record, strike 40 ms in, plus the room noise"""
        r, u = s.r, s.r.uniform; X = np.zeros((len(plan), N), np.float32)
        for i, (b, q) in enumerate(plan):
            o = X[i]; at = -HIT / SR
            if b == 'other':
                k = u()
                if k < .62 and len(clips): c = clips[r.integers(len(clips))]; m = min(len(c), N - HIT + 480); o[HIT - 480:HIT - 480 + m] = c[:m] * 10 ** (u(-10, 8) / 20)
                else: # knuckles on a table, a tub's side, a click
                    w = r.integers(2, 7); f = np.exp(u(np.log(90), np.log(4500), w)).astype(np.float32); LIB.hit(o, N, SR, w, f, (np.pi * f / u(1.5, 22, w)).astype(np.float32), (r.normal(size=w) * .6).astype(np.float32), np.zeros(w, np.float32), 0, 0., .1, u(.0002, .002), at); LIB.burst(o, N, SR, at, float(np.exp(u(np.log(.05), np.log(2)))), u(.001, .02), u(60, 900), u(1500, 14000), int(r.integers(1, 2 ** 31)))
            elif b == 'ev': # a real moment: whatever each hand actually did
                for st, sp, dt in q: s.put(o, st, at - dt, sp)
            elif b in ('dha', 'dhin'): d = r.normal() * .006; s.put(o, 'na' if b == 'dha' else 'tin', at, g=10 ** (r.normal() * 1.5 / 20)); s.put(o, 'ghe', at - max(-.018, min(.018, d)))
            else: s.put(o, b, at, q)
            if s.tf > u() and b != 'other': # something still ringing from before
                p = BOLS[r.integers(6)]; s.put(o, p, u(.09, .7), g=1.)
        L = 2 * N; Y = np.fft.irfft(np.fft.rfft(X, L) * s.H, L)[:, :N]; ref = np.median(np.abs(Y[:, HIT:HIT + 2400]).max(1)) + 1e-9; Y = Y / ref
        lv = 10 ** (s.lv / 20); nz = np.empty((len(plan) + 1, N), np.float32); amb = noise[r.integers(len(noise))] if len(noise) else None
        for i in range(len(nz)):
            z = np.fft.irfft(np.fft.rfft(r.normal(size=N)) * (1 / np.sqrt(np.fft.rfftfreq(N, 1 / SR) + 30)) ** s.col, N); z = z / (z.std() + 1e-9)
            if amb is not None and s.am: k = r.integers(0, max(1, len(amb) - N)); w = amb[k:k + N]; w = w / (w.std() + 1e-6) if w.std() > 1e-4 else z; z = z * .4 + w * .9
            nz[i] = z
        Z = np.fft.irfft(np.fft.rfft(nz, L) * s.m, L)[:, :N]; Z = Z / (Z.std() + 1e-9) * lv; Y = Y + Z[:-1]; Y = Y * s.gain
        if s.clip: Y = np.tanh(Y / s.clip) * s.clip
        return Y.astype(np.float32), (Z[-1] * s.gain).astype(np.float32)
    def setup(s): u = s.r.uniform; s.lv = u(-62, -24); s.col = u(0, 2.2); s.am = u() < .55; s.gain = 10 ** (u(-26, -3) / 20); s.clip = 0 if u() < .85 else s.gain * u(.5, 1.2)
def cut(y):
    """same onset rule as the page: first 64-sample block that jumps over the background. returns start index or -1"""
    H = 64; e = np.sqrt((y[:N // H * H].reshape(-1, H) ** 2).mean(1)); slow = max(e[2:26].mean(), 1e-4); th = max(.012, 3.5 * slow); k = np.where(e[24:60] > th)[0]; return -1 if not len(k) else (24 + k[0]) * H
if __name__ == '__main__':
    import feats, time
    out, nk, seed, mode = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), sys.argv[4] if len(sys.argv) > 4 else 'train'; raw = len(sys.argv) > 5; z = np.load('/tmp/w/noise_%s.npz' % ('train' if mode == 'train' else 'test'), allow_pickle=True); noise, clips = list(z['amb']), list(z['clips']); rng = np.random.default_rng(seed); per = 14 if mode == 'train' else 16
    FT, FL, LB, KI, AU, kinds = [], [], [], [], [], []; t0 = time.time(); k = 0; fail = 0
    while k < nk:
        try:
            kit = Kit(rng, mode); kit.setup(); plan = [(b, None) for b in BOLS for _ in range(per)] + [(b, None) for b in ('dha', 'dhin') for _ in range(per - 4)] + [('other', None)] * per; Y, room = kit.hits(plan, noise, clips); idx = [cut(y) for y in Y]
        except np.linalg.LinAlgError: continue
        lab = np.array([ALL.index(b) for b, _ in plan]); good = [i for i in range(len(plan)) if idx[i] >= 480 and idx[i] + 7200 <= N]; cnt = [sum(lab[i] == c for i in good) for c in range(8)]
        if min(cnt) < 9: fail += 1; continue # a kit so quiet the page would never hear it
        X = np.stack([Y[i][idx[i] - 480:idx[i] + 6720] for i in good]); FT.append(feats.patch(X, SR)); FL.append(feats.floor(room[None, :7200], SR)[0]); LB.append(lab[good]); KI.append(np.full(len(good), k)); kinds.append(kit.kind)
        if raw: AU.append(np.clip(X * 32767, -32767, 32767).astype(np.int16)); AU.append(np.clip(room[None, :7200] * 32767, -32767, 32767).astype(np.int16))
        k += 1
        if k % 50 == 0: print(k, f'{time.time() - t0:.0f}s', 'quiet kits skipped', fail, flush=True)
    np.savez(out, P=np.concatenate(FT).astype(np.float16), floor=np.stack(FL).astype(np.float16), y=np.concatenate(LB).astype(np.int8), kit=np.concatenate(KI).astype(np.int32), kinds=np.array(kinds), **({'audio': np.concatenate(AU)} if raw else {})); print('saved', out, len(np.concatenate(LB)))
