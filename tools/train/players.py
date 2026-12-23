"""Virtual players for training the eye: different hands, habits, dabbas, phones and camera spots, playing strokes right and wrong.
Moves the site's own hand skeleton, projects the 21 points a tracker would report, and keeps the truth about every stroke."""
import numpy as np, json, struct, os
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'); _b = open(os.path.join(ROOT, 'assets/hand.bin'), 'rb').read(); RIG = json.loads(_b[4:4 + struct.unpack('<I', _b[:4])[0]])
J0, TIPS, TR = np.array(RIG['joints']), np.array(RIG['tips']), np.array(RIG['tipR'])
D_KIND = ['still', 'na', 'tin', 'tun', 'te']; B_KIND = ['still', 'ghe', 'ka']
CURL = dict(na=[.2, .12, .02, .3, .42, .34, .3, .4], tin=[.24, .16, .04, .3, .42, .34, .3, .4], te=[-.3, .15, .12, .1, .14, .1, .14, .1], te2=[.18, .14, -.18, .2, -.12, .2, -.1, .2], tun=[.26, .2, -.05, .35, -.02, .35, .0, .35], ghe=[.5, .55, .62, .6, .62, .6, .55, .55], ka=[.08, .06, .08, .06, .08, .06, .08, .06])
ROT = dict(na=[-.1, .3], tin=[-.1, .3], te=[-.04, .32], te2=[-.06, .3], tun=[-.1, .3], ghe=[.36, .22], ka=[-.02, .22]); FING = dict(na=0, tin=0, te=1, te2=0, tun=0, ghe=1, ka=1)
def rx(a): c, s, o, z = np.cos(a), np.sin(a), np.ones_like(a), np.zeros_like(a); return np.stack([np.stack([o, z, z], -1), np.stack([z, c, -s], -1), np.stack([z, s, c], -1)], -2)
def ry(a): c, s, o, z = np.cos(a), np.sin(a), np.ones_like(a), np.zeros_like(a); return np.stack([np.stack([c, z, s], -1), np.stack([z, o, z], -1), np.stack([-s, z, c], -1)], -2)
def rz(a): c, s, o, z = np.cos(a), np.sin(a), np.ones_like(a), np.zeros_like(a); return np.stack([np.stack([c, -s, z], -1), np.stack([s, c, z], -1), np.stack([z, z, o], -1)], -2)
class Hand:
    def __init__(s, sgn, scale=.9, bone=None):
        s.sgn, s.sc = sgn, scale; L = J0.copy(); T = TIPS.copy(); bone = np.ones(16 + 5) if bone is None else bone # length of each link, relative to the site's hand
        off = [J0[0]] + [J0[i] - (J0[0] if (i - 1) % 3 == 0 else J0[i - 1]) for i in range(1, 16)]; s.off = np.array([o * bone[i] for i, o in enumerate(off)]) * [sgn, 1, 1]; s.tip = np.array([(TIPS[f] - J0[3 + f * 3]) * bone[16 + f] for f in range(5)]) * [sgn, 1, 1]; s.wr = np.array([0, 0, .06]) * [sgn, 1, 1]
    def fk(s, q):
        """q: frames x 15 -> 21 points in tracker order"""
        q = np.atleast_2d(q); M = ry(q[:, 4]) @ rx(q[:, 3]) @ rz(q[:, 5]); o = q[:, :3]; P = np.zeros((len(q), 21, 3)); g = lambda R, p, v: p + s.sc * (R @ v); P[:, 0] = g(M, o, s.wr)
        for f in range(4):
            a, b = q[:, 6 + f * 2], q[:, 7 + f * 2]; p = g(M, o, s.off[1 + f * 3]); R = M @ rx(-a); p2 = p + s.sc * (R @ s.off[2 + f * 3]); R2 = R @ rx(-b); p3 = p2 + s.sc * (R2 @ s.off[3 + f * 3]); R3 = R2 @ rx(-b * .6); P[:, 5 + f * 4], P[:, 6 + f * 4], P[:, 7 + f * 4], P[:, 8 + f * 4] = p, p2, p3, p3 + s.sc * (R3 @ s.tip[f])
        R = M @ rx(-q[:, 14] * .4) @ rz(-q[:, 14] * .6 * s.sgn); p = g(M, o, s.off[13]); p2 = p + s.sc * (R @ s.off[14]); p3 = p2 + s.sc * (R @ s.off[15]); P[:, 1], P[:, 2], P[:, 3], P[:, 4] = p, p2, p3, p3 + s.sc * (R @ s.tip[4]); return P
    def land(s, D, f, r, th, rot, curl, thumb):
        """pose whose fingertip f rests on the head at radius r (1 = rim), direction th"""
        q = np.array([0, 0, 0, rot[0], rot[1] * s.sgn, rot[2] * s.sgn, *curl, thumb], float); t = s.fk(q)[0, 8 + f * 4]; q[0] = D['x'] + r * np.cos(th) * D['R'] - t[0]; q[1] = D['H'] + .13 + TR[f] * .74 * s.sc / .9 - t[1]; q[2] = D['z'] + r * np.sin(th) * D['R'] - t[2]; return q
class Player:
    def __init__(s, r, view=None, easy=False):
        s.r = r; u, n = r.uniform, r.normal; k = 0 if easy else 1; s.lefty = u() < .1 * k; sc = u(.8, 1.18); b = np.ones(21); F = 1 + n(size=5) * .06
        for f in range(4): b[[2 + f * 3, 3 + f * 3, 16 + f]] = F[f] * (1 + n() * .05)
        b[1:13:3] = 1 + n() * .05; b[13:16] = 1 + n() * .06; b[20] = F[4]; s.sc, s.bone = sc, b
        a, c = u(.8, 1.14), u(.82, 1.14); Rd, Rb = .78 * a, 1.12 * c; g = u(.12, .75); s.d = dict(R=Rd, H=u(.72, 1.35), x=g / 2 + Rd, z=u(-.25, .25)); s.b = dict(R=Rb, H=u(.75, 1.4), x=-(g / 2 + Rb), z=u(-.25, .25)); s.h = dict(d=Hand(1, .9 * sc, b), b=Hand(-1, .9 * sc, b))
        # habits: where each stroke usually lands and how the hand is held
        A = -np.pi / 2; s.H = {}
        for k_, lo, hi, dth in (('na', .8, 1.0, .75), ('tin', .5, .68, .75), ('tun', 0, .16, 3), ('te', .05, .26, 1.2), ('te2', 0, .22, 1.5), ('ghe', .6, .84, .35), ('ka', .25, .55, .4)):
            s.H[k_] = dict(r=u(lo, hi), th=A + u(-dth, dth), rot=[ROT[k_][0] + n() * .09, ROT[k_][1] + n() * .16, n() * .1], curl=np.array(CURL[k_]) + np.tile(n(size=2) * .07, 4) + n(size=8) * .05)
        s.th = u(-.3, .5); s.up = dict(y=u(.07, .4), p=u(.02, .42), m=u(.05, .6)); s.upb = dict(y=u(.08, .4), p=u(.02, .32), m=u(.02, .4)); s.spd = u(.05, .17); s.op = u(.02, .055); s.cl = u(.16, .4); s.jit = u(.5, 1.6); s.te2 = u() < .6; s.stage(view, easy)
    def stage(s, view, easy):
        """where the phone stands, how well the rings were placed, how the picture lags the sound"""
        r, u, n = s.r, s.r.uniform, s.r.normal; behind = view is None and not easy and u() < .1; az = (0 if behind else np.pi) + n() * .28; el = np.clip(u(.42, 1.25), .3, 1.4); s.ar = r.choice([4 / 3, 3 / 4, 16 / 9], p=[.5, .35, .15]); fov = np.radians(u(38, 78)); W = s.d['x'] + s.d['R'] - s.b['x'] + s.b['R'] + u(.3, 2.2)
        if view is not None: az, el, fov, s.ar = view
        f = .5 / np.tan(fov / 2); s.fx = f if s.ar >= 1 else f / s.ar; dist = max(W * s.fx + 1.3, 3.6); at = np.array([(s.d['x'] + s.d['R'] + s.b['x'] - s.b['R']) / 2 + n() * .15, 1.0 + n() * .12, n() * .2 + .15]); s.pos = at + dist * np.array([np.sin(az) * np.cos(el), np.sin(el), np.cos(az) * np.cos(el)]); fz = (at - s.pos) / dist; rx_ = np.cross(fz, [0, 1, 0]); rx_ /= np.linalg.norm(rx_); up = np.cross(rx_, fz); ro = n() * .06; s.R = np.stack([rx_ * np.cos(ro) + up * np.sin(ro), up * np.cos(ro) - rx_ * np.sin(ro), fz]); s.at, s.dist, s.roll, s.az, s.el, s.fov = at, dist, ro, az, el, fov
        s.fps = r.choice([30, 30, 24, 20, 15, 12, 9]) if not easy else 30; s.lag = u(-.05, .06) if not easy else 0; s.ring = {k: s.rim(k, 1 + n() * .035, n() * .04, n() * .04) for k in 'db'}; s.off = {}
        for k in 'db': # touched the middle with the index finger, or skipped that step
            if u() < .25: s.off[k] = None
            else: q = s.h[k].land(getattr(s, k), 0, abs(n() * .07), u(0, 6.28), [-.1 + n() * .1, .3 + n() * .1, 0], np.array(CURL['tun']) + n(size=8) * .1, .1); s.off[k] = s.disc(k, s.see(s.h[k].fk(q))[0, 8:9])[0]
    def see(s, P):
        """world points -> picture (0..1) and depth"""
        c = (P - s.pos) @ s.R.T; z = np.maximum(c[..., 2], .3); return np.stack([.5 + s.fx * c[..., 0] / z, .5 - s.fx * s.ar * c[..., 1] / z, z], -1)
    def rim(s, k, m=1., dx=0., dy=0.):
        D = getattr(s, k); a = np.linspace(0, 2 * np.pi, 48, False); p = s.see(np.stack([D['x'] + np.cos(a) * D['R'] * 1.04, np.full(48, D['H'] + .04), D['z'] + np.sin(a) * D['R'] * 1.04], -1))[:, :2]; lo, hi = p.min(0), p.max(0); c, h = (lo + hi) / 2, (hi - lo) / 2; return np.array([c[0] + dx * h[0], c[1] + dy * h[1], h[0] * m, h[1] * m])
    def disc(s, k, p): g = s.ring[k]; return (p[..., :2] - g[:2]) / g[2:]
    def stroke(s, side, kind, wrong=None):
        """contact pose, raised pose, rest pose and timing. returns keys relative to the hit and the truth"""
        r, u, n = s.r, s.r.uniform, s.r.normal; h, D = s.h[side], getattr(s, side); k = kind; H = s.H[k]; j = s.jit; rad = abs(H['r'] + n() * .035 * j); th = H['th'] + n() * .1 * j; curl = H['curl'] + n(size=8) * .035 * j; rot = np.array(H['rot']) + n(size=3) * .03 * j; closed = k in ('te', 'te2', 'ka'); dw = (s.cl if closed else s.op) * np.exp(n() * .2)
        if wrong == 'in': rad = u(.12, .5) if k == 'na' else u(.0, .28)
        elif wrong == 'out': rad = {'tin': u(.84, 1.02), 'tun': u(.45, .95), 'te': u(.6, .95), 'te2': u(.55, .95), 'ghe': u(.95, 1.1)}[k]
        elif wrong == 'flat': rot[0] = ROT['ka'][0] + n() * .06; curl = np.array(CURL['ka']) + n(size=8) * .05
        elif wrong == 'arch': rot[0] = ROT['ghe'][0] * u(.7, 1.1); curl = np.array(CURL['ghe']) * u(.8, 1.1) + n(size=8) * .05
        elif wrong == 'allfingers': curl = np.array(CURL['te']) + n(size=8) * .05 # slaps with every finger
        elif wrong == 'late': dw = u(.13, .4)
        elif wrong == 'lift': dw = u(.015, .05)
        q = h.land(D, FING[k], rad, th, rot, curl, s.th + n() * .05); U = s.up if side == 'd' else s.upb; v = np.exp(n() * .3); up = q.copy(); up[1] += U['y'] * v; up[3] += U['p'] * v; up[6:14:2] -= U['m'] * np.array([1, .5, .3, .3]) * v if side == 'd' else U['m'] * v; rest = q.copy(); rest[1] += u(.03, .3); rest[3] += u(0, .2); rest[[0, 2]] += n(size=2) * .08; a = s.spd * np.exp(n() * .25); P = h.fk(q)[0]
        tr = lambda i: float(np.hypot(P[i, 0] - D['x'], P[i, 2] - D['z']) / D['R']); flat = bool(side == 'd' and max(P[12, 1], P[16, 1]) < P[8, 1] - .1 * s.sc) # the other fingers come down too
        return dict(keys=[(-a - u(.06, .16), up, 0), (-a * .1 - a * .9, up, 0), (0, q, 1), (dw, q, 0), (dw + u(.09, .2), rest, 0)], kind=k, wrong=wrong, ri=tr(8), rm=tr(12), dw=dw, flat=flat, arch=float(curl[2] + curl[3] * 1.6 + rot[0] * .5))
    def hover(s, side): k = s.r.choice(['na', 'tin', 'tun', 'te'] if side == 'd' else ['ghe', 'ka']); st = s.stroke(side, k); return st['keys'][-1][1]
    def session(s, ev, gap=.75, t0=.7):
        """ev: list of (dkind, dwrong, bkind, bwrong), None = that hand waits. returns pose tracks and the truth"""
        r = s.r; out = {}; T = t0; times = []
        for e in ev: times.append(T); T += gap * r.uniform(.85, 1.2)
        for side, i in (('d', 0), ('b', 2)):
            K = [(-1., s.hover(side), 0)]; info = []; skew = r.normal() * .006
            for t, e in zip(times, ev):
                if e[i] is None:
                    info.append(dict(kind='still', wrong=None))
                    if r.random() < .3: K.append((t + r.uniform(-.2, .1), K[-1][1] + np.r_[r.normal(size=3) * .05, r.normal(size=12) * .04], 0)) # fidgets
                    continue
                st = s.stroke(side, e[i], e[i + 1]); d = r.normal() * .008 + skew if e[0] and e[2] else 0; first = max(t + d + st['keys'][0][0], K[-1][0] + .02)
                for a, q, z in st['keys']: K.append((max(t + d + a, first, K[-1][0] + .004), q, z))
                st.pop('keys'); info.append(st)
            out[side] = (K, info)
        return times, out, T
    def track(s, K, t):
        """pose at each time, with a little breathing and tremor"""
        tk = np.array([k[0] for k in K]); Q = np.stack([k[1] for k in K]); z = np.array([k[2] for k in K]); i = np.clip(np.searchsorted(tk, t, 'right') - 1, 0, len(K) - 1); j = np.minimum(i + 1, len(K) - 1); u = np.clip((t - tk[i]) / np.maximum(1e-3, tk[j] - tk[i]), 0, 1); e = np.where(z[j] == 1, u ** 2.2, u * u * (3 - 2 * u))[:, None]; return Q[i] + (Q[j] - Q[i]) * e
def plan(r, n, wrong=.25, still=.18):
    """random mix of strokes for both hands"""
    W = dict(na=['in', 'late', 'allfingers'], tin=['out', 'in', 'late'], tun=['out', 'late'], te=['lift', 'out'], te2=['lift', 'out'], ghe=['flat', 'late', 'out'], ka=['lift', 'arch']); ev = []
    for _ in range(n):
        d = None if r.random() < still else r.choice(['na', 'tin', 'tun', 'te', 'te2'], p=[.24, .24, .2, .2, .12]); b = None if r.random() < still and d is not None else r.choice(['ghe', 'ka']); f = lambda k: None if k is None or r.random() > wrong or k not in W else str(r.choice([w for w in W[k] if not (k == 'ghe' and w == 'out')])); ev.append((None if d is None else str(d), f(d), None if b is None else str(b), f(b)))
    return ev
