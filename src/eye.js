// The eye. Two eight-layer networks, one per dabba, watch 14 moments of a tracked hand around each sound and say
// which stroke it was, where the finger landed, which fingers hit, how arched the hand was, whether it lifted, and when it touched.
import { readNet, run } from './net.js';
const NT = 14, T0 = -.23, DT = .03, NF = 30, ED = 24, PTS = [8, 12, 16, 20, 4, 6, 10, 5, 9, 17, 0], ARCH = [[0, 5, 6], [0, 9, 10], [0, 13, 14], [5, 6, 8], [9, 10, 12], [13, 14, 16]];
export const KIND = { d: ['still', 'na', 'tin', 'tun', 'te'], b: ['still', 'ghe', 'ka'] }, DRUM = { na: 'd', tin: 'd', tun: 'd', te: 'd', ghe: 'b', ka: 'b' };
export const NEED = { na: ['na'], tin: ['tin'], tun: ['tun'], te: ['te'], ghe: ['ghe'], ka: ['ka'], dha: ['na', 'ghe'], dhin: ['tin', 'ghe'] };
const med = a => [...a].sort((x, y) => x - y)[a.length >> 1], clamp = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, OFF = [0, -.12];
const bend = (w, a, b, c) => { let d = 0, u = 0, v = 0; for (let i = 0; i < 3; i++) { const p = w[a][i] - w[b][i], q = w[c][i] - w[b][i]; d += p * q; u += p * p; v += q * q; } return Math.PI - Math.acos(clamp(d / Math.sqrt(u * v + 1e-12), -1, 1)); };
let nets = null;
export async function loadEye(url = 'assets/eye.bin') { if (nets) return nets; const r = await fetch(url); if (!r.ok) throw new Error(url + ' ' + r.status); return setEyes(await r.arrayBuffer()); }
export function setEyes(buf) { const v = new DataView(buf), a = v.getUint32(0, true); return nets = { d: readNet(buf.slice(4, 4 + a)), b: readNet(buf.slice(8 + a)) }; }

export class Eye {
  constructor(aspect = 4 / 3) { this.ar = aspect; this.F = []; this.ring = { d: { cx: .3, cy: .5, rx: .17, ry: .13 }, b: { cx: .7, cy: .5, rx: .24, ry: .18 } }; this.off = { d: null, b: null }; this.flip = 1; this.lag = 0; this.z = { d: {}, b: {} }; this.m = null; }
  disc(id, p) { const r = this.ring[id]; return [(p[0] - r.cx) / r.rx, (p[1] - r.cy) / r.ry]; }
  near(h, id) { return Math.min(...[8, 12, 16, 0].map(i => Math.hypot(...this.disc(id, h.l[i])))); }
  add(t, hands) { this.F.push({ t, h: hands }); while (this.F.length > 120) this.F.shift(); }
  hand(f, id) { const o = id === 'd' ? 'b' : 'd'; let b = null, m = 1.9; for (const h of f.h) { const n = this.near(h, id); if (n < m && n <= this.near(h, o)) { m = n; b = h; } } return b; }
  // how steeply the camera looks down at the drumheads, in degrees
  tilt() { const f = id => this.ring[id].ry / (this.ring[id].rx * this.ar); return Math.asin(clamp((f('d') + f('b')) / 2, .05, 1)) * 180 / Math.PI; }
  // index finger resting on the black circle -> how this camera angle shifts a fingertip
  centre(id, t0, t1) { const L = this.F.filter(f => f.t >= t0 && f.t <= t1).map(f => this.hand(f, id)).filter(Boolean).map(h => this.disc(id, h.l[8])); if (L.length < 5) return null; const o = [med(L.map(q => q[0])), med(L.map(q => q[1]))], sp = med(L.map(q => Math.hypot(q[0] - o[0], q[1] - o[1]))); return { o, sp, n: L.length }; }
  nums(h, id) { const o = this.off[id] || OFF, v = new Float32Array(NF - 2); PTS.forEach((p, i) => { const q = this.disc(id, h.l[p]); v[i * 2] = clamp((q[0] - o[0]) * this.flip, -3, 3); v[i * 2 + 1] = clamp(q[1] - o[1], -3, 3); }); ARCH.forEach((a, i) => { v[22 + i] = bend(h.w, ...a) - .5; }); return v; }
  // 14 moments x 30 numbers, joined up in time, with how stale each one is
  window(t, id) {
    const at = t + this.lag, S = []; for (const f of this.F) { if (f.t < at - .6 || f.t > at + .5) continue; const h = this.hand(f, id); if (h) S.push([f.t, this.nums(h, id)]); } const x = new Float32Array(NT * NF); let near = 0; for (const s of S) if (Math.abs(s[0] - at) < .08) near++;
    for (let k = 0; k < NT; k++) { const row = q => q * NT + k; if (!S.length) { x[row(NF - 2)] = 1; continue; } const g = at + T0 + DT * k; let j = S.findIndex(s => s[0] >= g); if (j < 0) j = S.length; const a = S[clamp(j - 1, 0, S.length - 1)], b = S[clamp(j, 0, S.length - 1)], u = b[0] > a[0] ? clamp((g - a[0]) / Math.max(1e-6, b[0] - a[0])) : 0, gap = Math.min(Math.abs(g - a[0]), Math.abs(g - b[0])); if (gap <= .2) for (let q = 0; q < NF - 2; q++) x[row(q)] = a[1][q] * (1 - u) + b[1][q] * u; x[row(NF - 2)] = clamp(gap / .08); x[row(NF - 1)] = clamp((b[0] - a[0]) / .1); }
    return { x, n: near, seen: S.length };
  }
  look(t, id) { const w = this.window(t, id), y = run(nets[id], w.x, NF, 1, NT); return { z: y.slice(0, ED), a: y.slice(ED), n: w.n, seen: w.seen }; }
  learn(bol, t) { const id = DRUM[bol], s = this.look(t, id); if (s.n < 2) return; const L = this.z[id][bol] ||= []; L.push(s); if (L.length > 8) L.shift(); this.m = null; const T = Object.values(this.z).flatMap(o => Object.values(o).flat()).filter(q => q.n >= 2).map(q => q.a[5] / 10); if (T.length >= 8 && !this.lagged) { this.lag = clamp(this.lag + med(T), -.12, .12); this.lagged = true; } }
  build() { this.m = {}; for (const id of ['d', 'b']) { const X = nets[id].extra, k0 = X.k0[0]; this.m[id] = KIND[id].map((b, c) => { const L = this.z[id][b] || [], s = new Float32Array(ED); for (const q of L) for (let i = 0; i < ED; i++) s[i] += q.z[i]; for (let i = 0; i < ED; i++) s[i] = (s[i] + k0 * X.prior[c * ED + i]) / (L.length + k0); return s; }); } }
  // what the camera saw one hand do around the sound at time t
  at(t, id) {
    if (!this.m) this.build(); const s = this.look(t, id), X = nets[id].extra, L = KIND[id].map((_, c) => { let g = X.hb[c], d = 0; const m = this.m[id][c]; for (let i = 0; i < ED; i++) { g += X.head[c * ED + i] * s.z[i]; d += (s.z[i] - m[i]) ** 2; } return g - X.s[0] * d; }), top = Math.max(...L), e = L.map(v => Math.exp(v - top)), sum = e.reduce((a, v) => a + v, 0);
    return { p: Object.fromEntries(KIND[id].map((b, i) => [b, e[i] / sum])), l: L, ri: s.a[0] / 2, rm: s.a[1] / 2, stay: s.a[2], flat: s.a[3], arch: s.a[4], touch: s.a[5] / 10, a: s.a, n: s.n, seen: s.seen };
  }
  save() { const r = v => Array.from(v, q => +q.toFixed(3)); return { ring: this.ring, off: this.off, lag: this.lag, lagged: this.lagged, z: Object.fromEntries(Object.entries(this.z).map(([id, o]) => [id, Object.fromEntries(Object.entries(o).map(([b, L]) => [b, L.map(q => ({ z: r(q.z), a: r(q.a), n: q.n }))]))])) }; }
  restore(s) { this.ring = s.ring; this.off = s.off; this.lag = s.lag || 0; this.lagged = s.lagged; this.z = s.z || { d: {}, b: {} }; this.m = null; }
}
