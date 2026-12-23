// Learns what each stroke sounds like on YOUR dabbas, then names every hit.
const M = 4096, B1 = [60, 100, 150, 220, 320, 460, 660, 950, 1350, 1900, 2700, 4000, 6000, 9000];
function power(x, from, len, sr) {
  const re = new Float32Array(M), im = new Float32Array(M), n = Math.min(len, M); for (let i = 0; i < n; i++) re[i] = (x[from + i] || 0) * (.5 - .5 * Math.cos(2 * Math.PI * Math.min(n - 1, i + n * .12) / (n - 1)));
  for (let i = 1, j = 0; i < M; i++) { let b = M >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) { const t = re[i]; re[i] = re[j]; re[j] = t; } }
  for (let l = 2; l <= M; l <<= 1) { const a = -2 * Math.PI / l, wr = Math.cos(a), wi = Math.sin(a); for (let i = 0; i < M; i += l) { let cr = 1, ci = 0; for (let j = 0; j < l / 2; j++) { const p = i + j, q = p + l / 2, tr = re[q] * cr - im[q] * ci, ti = re[q] * ci + im[q] * cr; re[q] = re[p] - tr; im[q] = im[p] - ti; re[p] += tr; im[p] += ti; const c = cr * wr - ci * wi; ci = cr * wi + ci * wr; cr = c; } } }
  const o = new Array(B1.length - 1).fill(0); for (let b = 0; b < o.length; b++) { const a = Math.max(1, Math.round(B1[b] * M / sr)), z = Math.max(a + 1, Math.round(B1[b + 1] * M / sr)); for (let k = a; k < z; k++) o[b] += re[k] * re[k] + im[k] * im[k]; } return o;
}
// three looks at one hit: the smack, the ring, the tail
export function listen(x, sr) { const w = s => Math.round(s * sr); return [power(x, 0, w(.032), sr), power(x, w(.03), w(.04), sr), power(x, w(.07), w(.06), sr)]; }
const mix = (a, b, g = 1) => a.map((p, i) => p.map((v, k) => v + g * b[i][k]));
function vec(P, floor) { // log bands, level removed, quiet parts flattened to the room noise
  const tot = P[0].reduce((s, v) => s + v, 0) + 1e-12, o = []; P.forEach((p, i) => p.forEach(v => o.push(Math.log10(Math.max(v, floor ? floor[i][o.length % p.length] * 1.5 : 0) / tot + (i ? 1e-4 : 3e-4)) * (i === 0 ? 1 : .8)))); return o;
}
const PARTS = { na: ['na'], tin: ['tin'], tun: ['tun'], te: ['te'], ghe: ['ghe'], ka: ['ka'], dha: ['na', 'ghe'], dhin: ['tin', 'ghe'] };
export class Ear {
  constructor() { this.ex = {}; this.cls = null; this.floor = null; }
  add(bol, P) { (this.ex[bol] ||= []).push(P); this.cls = null; }
  get taught() { return ['na', 'tin', 'te', 'ghe', 'ka'].filter(b => (this.ex[b] || []).length >= 3); }
  build() {
    const C = {}, ex = this.ex; for (const b in PARTS) { const pr = PARTS[b]; if (!pr.every(p => ex[p]?.length)) continue; const L = pr.length === 1 ? ex[b] : ex[pr[0]].flatMap((x, i) => ex[pr[1]].map((y, j) => mix(x, y, [.5, 1, 2][(i + j) % 3]))); if (pr.length > 1 && ex[b]) L.push(...ex[b], ...ex[b]); const V = L.map(p => vec(p, this.floor)); C[b] = { n: V.length, m: V[0].map((_, i) => V.reduce((s, v) => s + v[i], 0) / V.length), V }; }
    const D = Object.values(C)[0]?.m.length || 0, va = new Array(D).fill(0); let n = 0; for (const b in C) { if (PARTS[b].length > 1) continue; const c = C[b]; for (const v of c.V) { n++; v.forEach((q, i) => va[i] += (q - c.m[i]) ** 2); } } const k = Object.keys(C).length; this.sd = va.map(v => v / Math.max(1, n - k) * .7 + .035); this.cls = C;
  }
  // -> { best, p: {bol: 0..1}, side }
  name(P, allow) {
    if (!this.cls) this.build(); const v = vec(P, this.floor), L = {}; for (const b in this.cls) { if (allow && !allow.includes(b)) continue; const m = this.cls[b].m; let d = 0; for (let i = 0; i < v.length; i++) d += Math.min(12, (v[i] - m[i]) ** 2 / this.sd[i]); L[b] = -d / 5; }
    const top = Math.max(...Object.values(L)); let s = 0; for (const b in L) s += L[b] = Math.exp(Math.max(-30, L[b] - top)); for (const b in L) L[b] /= s; const best = Object.keys(L).reduce((a, b) => L[b] > L[a] ? b : a, Object.keys(L)[0]); return { best, p: L };
  }
  save() { const r = P => P.map(p => p.map(v => +v.toPrecision(3))); return { ex: Object.fromEntries(Object.entries(this.ex).map(([b, l]) => [b, l.slice(-8).map(r)])), floor: this.floor && r(this.floor) }; }
  static load(o) { const e = new Ear(); if (o?.ex) { e.ex = o.ex; e.floor = o.floor || null; } return e; }
}
