// Turns tracked hands into tabla facts: which hand moved, where the finger landed, how arched it was.
const TIP = { index: 8, middle: 12, ring: 16 }, med = a => [...a].sort((x, y) => x - y)[a.length >> 1], clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const bend = (w, a, b, c) => { let d = 0, u = 0, v = 0; for (let i = 0; i < 3; i++) { const p = w[a][i] - w[b][i], q = w[c][i] - w[b][i]; d += p * q; u += p * p; v += q * q; } return 180 - Math.acos(clamp(d / Math.sqrt(u * v || 1), -1, 1)) * 180 / Math.PI; };
export const DRUM = { na: 'd', tin: 'd', tun: 'd', te: 'd', ghe: 'b', ka: 'b' }, NEED = { na: ['na'], tin: ['tin'], tun: ['tun'], te: ['te'], ghe: ['ghe'], ka: ['ka'], dha: ['na', 'ghe'], dhin: ['tin', 'ghe'] };
// distance from the middle of the head: 0 = centre, 1 = rim. index / middle fingertip, and knuckle arch in degrees
const LOOK = { na: { i: [.84, .17], m: [.98, .17] }, tin: { i: [.6, .15], m: [.8, .17] }, tun: { i: [.1, .13], m: [.34, .16] }, te: { i: [.34, .2], m: [.24, .13] }, ghe: { a: [60, 10] }, ka: { a: [30, 9] } };

export class Eye {
  constructor(aspect = 4 / 3) { this.ar = aspect; this.F = []; this.ring = { d: { cx: .3, cy: .5, rx: .17, ry: .15 }, b: { cx: .7, cy: .5, rx: .24, ry: .2 } }; this.off = { d: null, b: null }; this.mine = {}; }
  disc(id, p) { const r = this.ring[id]; return [(p[0] - r.cx) / r.rx, (p[1] - r.cy) / r.ry]; }
  near(h, id) { return Math.min(...[8, 12, 16, 0].map(i => Math.hypot(...this.disc(id, h.l[i])))); }
  add(t, hands) { this.F.push({ t, h: hands }); while (this.F.length > 90) this.F.shift(); }
  hand(f, id) { const o = id === 'd' ? 'b' : 'd'; return f.h.filter(h => this.near(h, id) <= this.near(h, o) && this.near(h, id) < 1.9).sort((a, b) => this.near(a, id) - this.near(b, id))[0]; }
  // index finger resting on the black circle -> parallax for this camera angle
  centre(id, t0, t1) { const L = this.F.filter(f => f.t >= t0 && f.t <= t1).map(f => this.hand(f, id)).filter(Boolean).map(h => this.disc(id, h.l[8])); if (L.length < 5) return null; const o = [med(L.map(q => q[0])), med(L.map(q => q[1]))], sp = med(L.map(q => Math.hypot(q[0] - o[0], q[1] - o[1]))); return { o, sp, n: L.length }; }
  // what the camera saw around time t
  at(t, id) {
    // contact is where the fingertips are lowest in the picture, a moment either side of the sound
    const C = this.F.filter(f => f.t > t - .075 && f.t < t + .135).map(f => ({ t: f.t, h: this.hand(f, id) })).filter(f => f.h); if (!C.length) return null; const low = f => f.h.l[8][1] + f.h.l[12][1] + f.h.l[16][1], k = C.reduce((a, f) => low(f) > low(a) ? f : a), W = C.filter(f => Math.abs(f.t - k.t) < .04).map(f => f.h), sharp = C.length >= 4, o = this.off[id] || (id === 'd' ? [0, -.12] : [0, -.1]);
    const r = i => { const L = W.map(h => this.disc(id, h.l[i])); return Math.hypot(med(L.map(q => q[0])) - o[0], med(L.map(q => q[1])) - o[1]); }, h0 = k.h, size = Math.hypot((h0.l[0][0] - h0.l[9][0]) * this.ar, h0.l[0][1] - h0.l[9][1]) || .1;
    const P = this.F.filter(f => f.t > t - .24 && f.t < t + .06).map(f => this.hand(f, id)).filter(Boolean); let mv = 0; for (const h of P) for (const i of [8, 12]) for (const g of [h0]) mv = Math.max(mv, Math.hypot((h.l[i][0] - g.l[i][0]) * this.ar, h.l[i][1] - g.l[i][1]) / size);
    return { i: r(8), m: r(12), a: med(W.map(h => (bend(h.w, 0, 9, 10) + bend(h.w, 0, 13, 14)) / 2)), mv, right: med(W.map(h => (h.lab === 'Right' ? 1 : 0) * 2 - 1)) * med(W.map(h => h.sc)), n: C.length, sharp };
  }
  fit(bol, s) { if (!s) return 0; let e = 0; const trust = s.sharp ? 1 : .25; for (const k in LOOK[bol]) { let [m, sd] = LOOK[bol][k]; const u = this.mine[bol]?.[k]; if (u != null) m = (m + 2 * u) / 3; e -= Math.min(9, ((s[k] - m) / sd) ** 2); } return e / 2 * trust; }
  learn(bol, s) { if (!s?.sharp) return; const L = (this.raw ||= {})[bol] ||= []; L.push(s); this.mine[bol] = {}; for (const k in LOOK[bol]) { const v = med(L.slice(-6).map(q => q[k])), [m, sd] = LOOK[bol][k]; this.mine[bol][k] = clamp(v, m - sd * 1.2, m + sd * 1.2); } }
}

// one hit + both senses -> a name, a confidence, and what to fix
export function judge({ ear, eye, P, t, want, allow }) {
  const sd = eye ? { d: eye.at(t, 'd'), b: eye.at(t, 'b') } : { d: null, b: null }, bols = (allow || Object.keys(NEED)).filter(b => !ear || !P || ear.cls === null || ear.cls[b] || !ear.taught.length), au = ear?.taught.length >= 5 && P ? ear.name(P, bols) : null, sc = {};
  const moved = s => s ? clamp((s.mv - .1) / .16) : null; // 0 still .. 1 clearly swung
  for (const b of bols) { let v = au ? Math.max(-6, Math.log(au.p[b] ?? 1e-6)) : 0; for (const p of NEED[b]) v += eye ? eye.fit(p, sd[DRUM[p]]) * .8 / NEED[b].length : 0; for (const id of ['d', 'b']) { const m = moved(sd[id]); if (m == null) continue; const uses = NEED[b].some(p => DRUM[p] === id); v += uses ? -2.2 * (1 - m) : -1.6 * m * (id === 'd' || NEED[b].length === 1 ? 1 : 1); } sc[b] = v; }
  const top = Math.max(...Object.values(sc)); let z = 0; const p = {}; for (const b in sc) z += p[b] = Math.exp(sc[b] - top); for (const b in p) p[b] /= z; const got = Object.keys(p).reduce((a, b) => p[b] > p[a] ? b : a, bols[0]);
  const out = { got, conf: p[got], p, heard: au?.best || null, heardP: au?.p || null, saw: sd, checks: [] }; if (!want) return out;
  // right if it's the best answer, or a close second
  out.ok = got === want || (p[want] > .3 && p[want] > p[got] * .55); const C = out.checks, T = (k, ok, tip, w) => C.push({ k, ok, tip, w });
  if (au) { const same = au.best === want || au.p[want] > .22, dry = b => /te|ka/.test(b); T('Sound', same, same ? '' : soundTip(want, au.best), !same && dry(au.best) !== dry(want) && au.p[want] < .1 ? 4.5 : 2); }
  for (const b of NEED[want]) { const id = DRUM[b], s = sd[id], both = NEED[want].length > 1; if (!eye) continue; if (!s) { T(id === 'd' ? 'Small dabba' : 'Big dabba', null, 'I lost sight of that hand. Keep it inside the picture.', 0); continue; }
    if (both && moved(s) < .25) { T(id === 'd' ? 'Small dabba' : 'Big dabba', false, id === 'd' ? 'Only the left hand played. Bring the right hand down at the same moment.' : 'Only the right hand played. Bring the left hand down at the same moment.', 5); continue; }
    if (!s.sharp) { T(id === 'd' ? 'Spot' : 'Hand shape', null, '', 0); continue; }
    if (id === 'd') { const k = b === 'te' ? 'm' : 'i', v = s[k], lo = { na: .58, tin: .3, tun: 0, te: 0 }[b], hi = { na: 1.35, tin: .86, tun: .34, te: .48 }[b], slack = au && au.best === want ? .1 : 0, ok = v >= lo - slack && v <= hi + slack; T('Spot', ok, ok ? '' : { na: 'You hit too far in. Move your index finger out to the rim.', tin: v < lo ? 'You’re on the black circle. Slide out a little.' : 'You’re on the rim, so it sounds like Na. Come in a little.', tun: 'Land in the middle of the black circle.', te: 'Move in, so your last three fingers land on the black circle.' }[b], 4); }
    else { const ok = b === 'ghe' ? s.a > 45 : s.a < 47; T('Hand shape', ok, ok ? '' : b === 'ghe' ? 'Your hand is flat. Arch it and strike with the fingertips.' : 'Your fingers are arched. Drop the whole hand flat.', 3); } }
  const bad = C.filter(c => c.ok === false).sort((a, b) => b.w - a.w); out.tip = bad[0]?.tip || ''; if (!out.ok && !bad.length) out.tip = soundTip(want, got); if (out.ok && bad.some(c => c.w >= 3)) out.ok = 'almost'; return out;
}
function soundTip(want, got) {
  if (want === got) return ''; const open = { na: 1, tin: 1, tun: 1, ghe: 1, dha: 1, dhin: 1 }, w = NEED[want], g = NEED[got] || [];
  if (w.length > 1 && g.length < 2) return DRUM[g[0]] === 'b' ? 'I only heard the big dabba. Play the small one with it.' : 'I only heard the small dabba. Play the big one with it.'; if (w.length < 2 && g.length > 1) return 'I heard both dabbas. Only one hand plays this one.';
  if (DRUM[w[0]] !== DRUM[g[0]]) return `Wrong dabba. ${DRUM[w[0]] === 'd' ? 'Play the small one.' : 'Play the big one.'}`; if (open[want] && !open[got]) return 'It didn’t ring. Lift your finger the instant it lands.'; if (!open[want] && open[got]) return 'It rang. Leave your fingers down after they land.';
  return { 'na>tin': 'Too soft or too far in. Snap the rim.', 'na>tun': 'Too far in. Move out to the rim.', 'tin>na': 'Too sharp. Come in from the rim and touch it gently.', 'tin>tun': 'Too close to the middle. Slide out a little.', 'tun>tin': 'Aim for the dead centre.', 'tun>na': 'That was the rim. Aim for the dead centre.', 'dha>dhin': 'The right hand sounded like Tin. Snap the rim harder.', 'dhin>dha': 'The right hand sounded like Na. Make it softer, away from the rim.' }[want + '>' + got] || 'Listen to the example once more.';
}
