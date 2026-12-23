// The ear. A fourteen-layer network turns each hit into 48 numbers. Four hits of each stroke on YOUR dabbas show it
// where your Na, Tin or Ghe sits among those numbers, and every later hit gets the name of the closest one.
import { loadNet, run } from './net.js';
export const NB = 16, NT = 22, PRE = .010, HOP = .006, N = NB * 2 * NT, SING = ['na', 'tin', 'tun', 'te', 'ghe', 'ka'], NAMES = [...SING, 'dha', 'dhin'];
const hann = n => Float32Array.from({ length: n }, (_, i) => .5 - .5 * Math.cos(2 * Math.PI * (i + .5) / n)), sq = w => w.reduce((s, v) => s + v * v, 0);
function bank(sr, M, lo, hi) { // triangles, evenly spaced to the ear
  const c = Array.from({ length: NB + 2 }, (_, i) => Math.log(lo) + (Math.log(hi) - Math.log(lo)) * i / (NB + 1)), out = [];
  for (let b = 0; b < NB; b++) { const [a, m, z] = [c[b], c[b + 1], c[b + 2]], W = []; let from = -1; for (let k = 1; k <= M / 2; k++) { const f = Math.log(Math.max(1, k * sr / M)), v = Math.min((f - a) / (m - a), (z - f) / (z - m)); if (v > 0) { if (from < 0) from = k; W.push(v); } else if (from >= 0) break; } out.push({ from: Math.max(0, from), W }); } return out;
}
class FFT { constructor(M) { this.M = M; this.c = new Float64Array(M / 2); this.s = new Float64Array(M / 2); for (let i = 0; i < M / 2; i++) { this.c[i] = Math.cos(2 * Math.PI * i / M); this.s[i] = -Math.sin(2 * Math.PI * i / M); } this.r = new Uint32Array(M); for (let i = 1, j = 0; i < M; i++) { let b = M >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; this.r[i] = j; } this.re = new Float64Array(M); this.im = new Float64Array(M); }
  go() { const { M, c, s, re, im } = this; for (let l = 2; l <= M; l <<= 1) { const h = l >> 1, st = M / l; for (let i = 0; i < M; i += l) for (let j = 0, k = 0; j < h; j++, k += st) { const p = i + j, q = p + h, tr = re[q] * c[k] - im[q] * s[k], ti = re[q] * s[k] + im[q] * c[k]; re[q] = re[p] - tr; im[q] = im[p] - ti; re[p] += tr; im[p] += ti; } } } }
const kits = {};
const kit = sr => kits[sr] ||= (() => { const g = sr > 50000 ? 2 : 1, mk = (d, M, lo, hi) => { const n = Math.round(d * sr), w = hann(n); return { n, w, M: M * g, f: new FFT(M * g), B: bank(sr, M * g, lo, hi), k: 1 / sq(w) / (M * g) }; }; return [mk(.0427, 4096, 48, 1050), mk(.0107, 1024, 900, 15000)]; })();
// x starts 10 ms before the hit. 32 bands x 22 moments, in dB: a long window for the low half, a short one for the high half
export function listen(x, sr) {
  const o = new Float32Array(N); for (let t = 0; t < NT; t++) { const c = Math.round((PRE - .006 + t * HOP) * sr); kit(sr).forEach(({ n, w, M, f, B, k }, h) => { const s = c - (n >> 1); f.re.fill(0); f.im.fill(0); for (let i = 0; i < n; i++) f.re[f.r[i]] = (x[s + i] || 0) * w[i]; f.go(); B.forEach(({ from, W }, b) => { let e = 0; for (let i = 0; i < W.length; i++) { const q = from + i; e += W[i] * (f.re[q] * f.re[q] + f.im[q] * f.im[q]); } o[(h * NB + b) * NT + t] = 10 * Math.log10(e * k + 1e-11); }); }); } return o;
}
// what the room sounds like when nobody plays
export function room(x, sr) { const P = listen(x, sr), o = new Float32Array(NB * 2); for (let b = 0; b < NB * 2; b++) { let s = 0; for (let t = 4; t < 18; t++) s += 10 ** (P[b * NT + t] / 10); o[b] = 10 * Math.log10(s / 14); } return o; }
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, blend = (a, b, d) => a.map((v, i) => 10 * Math.log10(10 ** ((v + d / 2) / 10) + 10 ** ((b[i] - d / 2) / 10)));
const MIX = [0, 1, 2, 3].map(i => [i % 4, (i * 2 + (i >> 1)) % 4, [-3, 0, 3, 0][i]]);
// The second opinion: no training, only your own hits. How far is this one from each stroke's usual smack, ring and tail,
// counted in how much your hits vary? It keeps the network honest on drums unlike the ones it practised on.
const SPAN = [[1, 6], [6, 12], [12, 20]], lin = v => 10 ** (v / 10);
function colour(P, floor) { const W = []; let tot = 1e-15; SPAN.forEach(([a, z], g) => { for (let b = 0; b < NB * 2; b += 2) { let e = 0; for (const c of [b, b + 1]) { let s = 0; for (let t = a; t < z; t++) s += lin(P[c * NT + t]); e += Math.max(s / (z - a), floor ? lin(floor[c]) * 1.5 : 0); } W.push(e); if (!g) tot += e; } }); return W.map((e, i) => Math.log10(e / tot + (i < NB ? 3e-4 : 1e-4)) * (i < NB ? 1 : .8)); }
class Templates {
  constructor(ex, bl, floor) { this.floor = floor; this.m = {}; const D = NB * 3, va = new Array(D).fill(0); let n = 0; for (const b of NAMES) { const L = (SING.includes(b) ? ex[b] : bl[b]) || []; if (!L.length) continue; const V = L.map(P => colour(P, floor)), m = va.map((_, i) => V.reduce((s, v) => s + v[i], 0) / V.length); this.m[b] = m; if (SING.includes(b)) { n += V.length - 1; for (const v of V) v.forEach((q, i) => va[i] += (q - m[i]) ** 2); } } this.sd = va.map(v => v / Math.max(1, n) * .7 + .035); }
  score(P) { const q = colour(P, this.floor), L = {}; for (const b of NAMES) { const m = this.m[b]; if (!m) { L[b] = -1e3; continue; } let d = 0; for (let i = 0; i < q.length; i++) d += Math.min(12, (q[i] - m[i]) ** 2 / this.sd[i]); L[b] = -d / 9; } const t = Math.max(...Object.values(L)), z = t + Math.log(Object.values(L).reduce((s, v) => s + Math.exp(v - t), 0)); for (const b in L) L[b] = Math.max(-12, L[b] - z); return L; }
}
let brain = null; export async function loadEar(url = 'assets/ear.bin') { return brain ||= await loadNet(url); } export const setBrain = b => brain = b;
export class Ear {
  constructor() { this.ex = {}; this.more = {}; this.lv = {}; this.floor = null; this.m = null; }
  add(bol, P) { (this.ex[bol] ||= []).push(P); this.m = this.bl = null; }
  // a hit it was sure about while you played: remember the last four of each, so it follows your dabbas as the tape settles
  grow(bol, P) { const L = this.more[bol] ||= []; L.push(P); if (L.length > 4) L.shift(); this.m = null; }
  get taught() { return SING.filter(b => (this.ex[b] || []).length >= 2); }
  see(P) { let ref = -1e9; for (const v of P) if (v > ref) ref = v; const x = new Float32Array(N * 2); for (let b = 0; b < NB * 2; b++) for (let t = 0; t < NT; t++) { const i = b * NT + t, v = P[i]; x[i] = clamp((v - ref) / 30 + 1, -1, 1); x[N + i] = clamp((v - (this.floor ? this.floor[b] : -100) - 3) / 15, 0, 2) - 1; } return run(brain, x, 2, NB * 2, NT); }
  build() { // where each stroke lives, mixing what it was taught with what it already expects
    const X = brain.extra, D = X.prior.length / 8, own = this.taught.length >= 4, k0 = own ? 1e-6 : X.k0[0], mk = (p, q) => { const A = this.ex[p] || [], G = this.ex[q] || []; return A.length && G.length ? MIX.map(([i, j, d]) => blend(A[i % A.length], G[j % G.length], d)) : []; }; this.bl ||= { dha: mk('na', 'ghe'), dhin: mk('tin', 'ghe') }; this.tm = own ? new Templates(this.ex, this.bl, this.floor) : null; this.sp = {}; this.m = NAMES.map((b, c) => { const L = [...(this.ex[b] || []), ...(this.bl[b] || []), ...(this.more[b] || [])]; const s = new Float32Array(D); L.forEach(P => { P.z ||= this.see(P); for (let i = 0; i < D; i++) s[i] += P.z[i]; }); for (let i = 0; i < D; i++) s[i] = (s[i] + k0 * X.prior[c * D + i]) / (L.length + k0); let v = 0; for (const P of L) for (let i = 0; i < D; i++) v += (P.z[i] - s[i]) ** 2; this.sp[b] = L.length > 1 ? v / L.length : 10; return s; });
  }
  // -> best name, chances for every name, and how likely it wasn't a dabba at all
  name(P, allow) {
    if (!this.m) this.build(); const z = this.see(P), X = brain.extra, D = z.length, L = {}, F = {}, two = this.tm?.score(P); let near = 1e9; const g = c => { let s = X.hb[c]; for (let i = 0; i < D; i++) s += X.head[c * D + i] * z[i]; return s; };
    const dist = {}; NAMES.forEach((b, c) => { let d = 0; const m = this.m[c]; for (let i = 0; i < D; i++) d += (z[i] - m[i]) ** 2; near = Math.min(near, d); dist[b] = d; const h = g(c) + X.cb[c]; F[b] = h - X.s[0] * d; if (!allow || allow.includes(b)) L[b] = two ? .3 * h - X.s[0] * d + .5 * two[b] : F[b]; });
    const ft = Math.max(...Object.values(F)), all = ft + Math.log(Object.values(F).reduce((s, v) => s + Math.exp(v - ft), 0)), noise = 1 / (1 + Math.exp(all - g(8) - X.ot[0] - X.ot[1] * near));
    const top = Math.max(...Object.values(L)); let s = 0; const p = {}; for (const b in L) s += p[b] = Math.exp(L[b] - top); for (const b in p) p[b] /= s; const best = Object.keys(p).reduce((a, b) => p[b] > p[a] ? b : a); return { best, p, noise, z, near, dist, spread: this.sp };
  }
  save() { const r = P => btoa(String.fromCharCode(...Uint8Array.from(P, v => clamp(Math.round(v * 2 + 240), 0, 255)))); const all = o => Object.fromEntries(Object.entries(o).map(([b, l]) => [b, l.slice(-8).map(r)])); return { v: 2, ex: all(this.ex), more: all(this.more), lv: Object.fromEntries(Object.entries(this.lv).map(([b, l]) => [b, l.map(v => +v.toFixed(1))])), floor: this.floor && r(this.floor) }; }
  static load(o) { const e = new Ear(), u = s => Float32Array.from(atob(s), c => (c.charCodeAt(0) - 240) / 2); if (o?.v === 2) { for (const b in o.ex) e.ex[b] = o.ex[b].map(u); for (const b in o.more || {}) e.more[b] = o.more[b].map(u); e.lv = o.lv || {}; e.floor = o.floor ? u(o.floor) : null; } return e; }
}
