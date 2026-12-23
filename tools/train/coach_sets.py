"""Moments in a coaching session. One truth per moment (what each hand did) makes both the sound and the picture.
want = the bol the learner was asked for; clean = it was played properly; fault = what went wrong."""
import numpy as np, players as pl
WANT = ['na', 'tin', 'tun', 'te', 'ghe', 'ka', 'dha', 'dhin']; NEED = dict(na=('na', None), tin=('tin', None), tun=('tun', None), te=('te', None), ghe=(None, 'ghe'), ka=(None, 'ka'), dha=('na', 'ghe'), dhin=('tin', 'ghe'))
FAULT = dict(na=['in', 'late', 'allfingers'], tin=['out', 'in', 'late'], tun=['out', 'late'], te=['lift', 'out'], ghe=['flat', 'late'], ka=['lift', 'arch'])
def events(r, n, teach=4, wrong=.42):
    """teaching hits first (clean), then n graded moments"""
    ev = []; f = lambda k: None if k is None else str(k)
    for k in ['na', 'tin', 'tun', 'te', 'ghe', 'ka']:
        for i in range(teach): d, b = NEED[k]; ev.append(dict(want=k, teach=1, clean=1, fault=None, ev=(('te2' if k == 'te' and i % 2 else d), None, b, None)))
    for _ in range(n):
        w = str(r.choice(WANT)); d, b = NEED[w]; e = dict(want=w, teach=0, clean=1, fault=None, skew=0.)
        if w == 'te' and r.random() < .35: d = 'te2'
        dw = bw = None
        if r.random() < wrong:
            e['clean'] = 0; two = d and b; u = r.random()
            if u < .28: # a different bol altogether
                o = str(r.choice([x for x in WANT if x != w])); d, b = NEED[o]; e['fault'] = 'bol:' + o
            elif two and u < .5: # only one hand came down
                e['fault'] = 'one'; 
                if r.random() < .5: d = None
                else: b = None
            elif two and u < .62: e['fault'] = 'flam'; e['skew'] = float(r.uniform(.05, .12) * r.choice([-1, 1]))
            else:
                side = 'd' if d and (not b or r.random() < .6) else 'b'; k = d if side == 'd' else b; q = str(r.choice(FAULT['te' if k == 'te2' else k])); e['fault'] = q
                if side == 'd': dw = q
                else: bw = q
        e['ev'] = (f(d), dw, f(b), bw); ev.append(e)
    return ev
def session(P, E, gap=.75):
    """times and truth for both hands; a flam moves one hand away from the other"""
    T, o, end = P.session([e['ev'] for e in E], gap); r = P.r
    for side in 'db':
        K, info = o[side]; j = np.array([k[0] for k in K]); new = []
        for (t, q, z) in K:
            i = int(np.argmin(np.abs(np.array(T) - t))) if len(T) else 0; s = E[i].get('skew', 0.); new.append((t + (s if s > 0 and side == 'b' else -s if s < 0 and side == 'd' else 0.), q, z))
        new.sort(key=lambda k: k[0]); o[side] = (new, info)
        for i, st in enumerate(info): st['skew'] = float(abs(E[i].get('skew', 0.)) if st['kind'] != 'still' and ((E[i].get('skew', 0.) > 0) == (side == 'b')) and E[i].get('skew', 0.) else 0.)
    return T, o, end
def to_sound(kit, d, b):
    """what those hands would sound like on this pair"""
    out = []; n = kit.r.normal
    for st in (d, b):
        if st['kind'] == 'still': continue
        k = 'te' if st['kind'] == 'te2' else st['kind']; q = kit.spec(k); w = st.get('wrong')
        if k in ('na', 'tin', 'tun'):
            r = st['ri']; q['r'] = min(.97, abs(r)); same = {'na': r > .74, 'tin': .39 < r <= .74, 'tun': r <= .39}[k] # the player's own habit still colours it
            if same: q['r'] = float(np.clip(.6 * kit.P[k]['r'] + .4 * r + n() * .03, 0, .97))
            if w == 'allfingers': q['w'] = .22; q['v'] *= 1.2
            q['late'] = st['dw'] if st['dw'] > .09 else 0
        elif k == 'te': q['r'] = min(.95, st['rm']); q['lift'] = st['dw'] if st['dw'] <= .09 else 0; 
        elif k == 'ghe':
            q['late'] = st['dw'] if st['dw'] > .09 else 0
            if w == 'flat': q['w'] = .3; q['r'] = float(kit.r.uniform(.2, .55)); q['c'] *= .8; q['v'] *= 1.1
        else: q['r'] = min(.6, st['rm']); q['lift'] = st['dw'] if st['dw'] <= .09 else 0; q['pw'] = q['pw'] * (.55 if w == 'arch' else 1)
        if st['kind'] == 'te2': q['pw'] *= .6
        out.append((k, q, st.get('skew', 0.)))
    return ('ev', out)
