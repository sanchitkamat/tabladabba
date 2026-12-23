// Every sound on the site is computed here. No samples.
// render(bol, kit, sr) -> Float32Array. Runs in the browser and in node (for the video soundtracks).
const TAU = Math.PI * 2;
function rng(seed) { let s = seed; return () => ((s = (s * 16807) % 2147483647) / 2147483647) * 2 - 1; }

// modes: [ratio, amp, decaySeconds]
const KITS = {
  tabla: {
    dF: 311, bF: 82,
    na: { m: [[1, .10, .10], [2, .75, .24], [3, .95, .2], [4.02, .34, .12], [5.03, .2, .12]], n: .55, nd: .006, hp: .75 },
    tin: { m: [[1, .22, .2], [2, .85, .34], [3, .32, .2], [4.02, .1, .12]], n: .16, nd: .005, hp: .6 },
    tun: { m: [[1, 1, .42], [2, .26, .24], [3, .1, .12]], n: .12, nd: .006, hp: .5, bend: .025 },
    te: { m: [[1.4, .5, .028], [2.6, .45, .02], [4.3, .3, .014]], n: .8, nd: .016, hp: .35 },
    ghe: { m: [[1, 1, .36], [2.0, .42, .26], [3.02, .42, .22], [4.05, .5, .17], [5.1, .46, .13], [6.2, .34, .1], [8.3, .22, .06]], n: .3, nd: .009, hp: .25, glide: [.82, 1.22, .13] },
    ka: { m: [[2.1, .6, .04], [3.7, .4, .025], [6.1, .25, .016]], n: .9, nd: .02, hp: .15 },
  },
  // Partials from the simulated winning build (tools/head_test.py): taped heads, 25 mm hole in the big one.
  dabba: {
    dF: 1, bF: 1,
    na: { m: [[875.0,1.0,0.005],[1817.3,0.225,0.003],[502.5,0.111,0.016],[1324.9,0.094,0.004],[1831.9,0.019,0.004]], n: .35, nd: .004, hp: .7 },
    tin: { m: [[875.0,1.0,0.005],[502.5,0.694,0.016],[1817.3,0.157,0.003],[1324.9,0.027,0.004]], n: .12, nd: .004, hp: .5 },
    tun: { m: [[502.5,1.0,0.016],[875.0,0.672,0.005],[1324.9,0.192,0.004],[1817.3,0.022,0.003]], n: .1, nd: .005, hp: .3 },
    te: { m: [[480,.5,.009],[870,.4,.006],[1500,.2,.004]], n: .7, nd: .009, hp: .35 },
    ghe: { m: [[701.1,1.1,0.011],[423.8,0.557,0.033],[133.7,1.656,0.044],[469.8,0.308,0.029],[1420.8,0.042,0.009],[789.6,0.055,0.018],[619.1,0.053,0.024],[1020.9,0.017,0.011],[954.4,0.015,0.015],[267,0.55,0.034],[401,0.42,0.026]], n: .14, nd: .006, hp: .15 },
    ka: { m: [[150,.6,.012],[430,.5,.008],[820,.25,.005]], n: .7, nd: .013, hp: .12 },
  },
};
// The same finger hit on four different heads, from the same model.
export const HEADS = {"tape0":[[686.6,1.0,0.0066],[450.9,0.609,0.0149],[998.4,0.548,0.0063],[402.9,0.32,0.0182],[817.5,0.206,0.0083],[619.0,0.108,0.0109],[1020.2,0.081,0.0058],[789.5,0.061,0.0086],[1177.5,0.03,0.0059]],"balloon":[[548.9,1.0,0.0095],[698.3,0.378,0.0084],[181.6,0.271,0.031],[220.1,0.27,0.0272],[704.2,0.236,0.0085],[707.7,0.211,0.0081],[349.2,0.188,0.017],[505.6,0.136,0.012],[668.6,0.132,0.0058]],"lid":[[361.2,1.0,0.0137],[154.1,0.115,0.0211],[497.1,0.049,0.0069],[717.3,0.025,0.0048],[226.2,0.018,0.0263],[1383.7,0.016,0.0025]],"glove":[[822.6,1.0,0.0017],[491.9,0.227,0.0118],[171.3,0.182,0.0299],[139.3,0.095,0.0348],[323.9,0.086,0.0175],[493.0,0.068,0.0118],[506.5,0.051,0.0116],[276.4,0.027,0.0198],[219.0,0.018,0.0242]],"tape":[[469.8,1.0,0.0134],[701.1,0.982,0.0055],[998.9,0.602,0.0061],[133.7,0.479,0.0444],[817.6,0.258,0.0081],[423.8,0.149,0.0154],[619.1,0.112,0.0106],[789.6,0.079,0.0084],[1020.9,0.073,0.0055]]};
export function renderHead(id, sr = 44100) {
  const m = HEADS[id], N = sr * .7 | 0, o = new Float32Array(N); for (let i = 0; i < N; i++) { const t = i / sr; for (const [f, a, d] of m) o[i] += a * Math.sin(TAU * f * t) * Math.exp(-t / d); o[i] *= Math.min(1, t / .0006) * Math.min(1, (N - i) / 900); }
  let e = 0; for (let i = 0; i < 4410; i++) e += o[i] * o[i]; const g = .16 / Math.sqrt(e / 4410); let pk = 0; for (let i = 0; i < N; i++) { o[i] = Math.tanh(o[i] * g); pk = Math.max(pk, Math.abs(o[i])); } return o;
}
const BASS = { ghe: 1, ka: 1 };

export function render(bol, kit = 'tabla', sr = 44100) {
  if (bol === 'click' || bol === 'clickHi') {
    const f = bol === 'clickHi' ? 1760 : 1175, o = new Float32Array(sr * .06 | 0);
    for (let i = 0; i < o.length; i++) { const t = i / sr; o[i] = Math.sin(TAU * f * t) * Math.exp(-t / .012) * .4; }
    return o;
  }
  if (bol === 'clap') {
    const r = rng(77), o = new Float32Array(sr * .22 | 0); let lp = 0, bp = 0;
    for (let i = 0; i < o.length; i++) {
      const t = i / sr; let e = 0;
      for (const d of [0, .011, .021]) if (t >= d) e += Math.exp(-(t - d) / (d === .021 ? .04 : .004));
      const n = r(); lp += .42 * (n - lp); bp += .1 * (lp - bp); o[i] = (lp - bp) * e * .75;
    }
    return o;
  }
  const K = KITS[kit], v = K[bol], f0 = BASS[bol] ? K.bF : K.dF;
  const long = Math.max(...v.m.map(m => m[2])), N = Math.min(sr * 2.4, sr * (long * 6 + .05)) | 0;
  const o = new Float32Array(N), r = rng(bol.length * 991 + bol.charCodeAt(0) * 13), ph = v.m.map((_, i) => i * .7);
  let hpS = 0, lp = 0;
  for (let i = 0; i < N; i++) {
    const t = i / sr; let g = 1;
    if (v.glide) { const [a, b, tt] = v.glide; g = a + (b - a) * (1 - Math.exp(-t / tt)); g -= (b - 1) * (1 - Math.exp(-t / (tt * 3))); }
    if (v.bend) g = 1 + v.bend * Math.exp(-t / .03);
    let s = 0;
    for (let k = 0; k < v.m.length; k++) {
      const [ra, am, de] = v.m[k]; ph[k] += TAU * f0 * ra * g / sr;
      s += Math.sin(ph[k]) * am * Math.exp(-t / de);
    }
    const n = r(); lp += .5 * (n - lp); hpS += .12 * (lp - hpS);
    s += ((lp - hpS) * v.hp + hpS * (1 - v.hp) * 2.2) * v.n * Math.exp(-t / v.nd) * 1.6;
    o[i] = s * Math.min(1, t / .0009);
  }
  let pk = 0; for (const x of o) pk = Math.max(pk, Math.abs(x));
  const vol = { na: .72, tin: .55, tun: .62, te: .5, ghe: .95, ka: .6 }[bol] / pk;
  const fade = sr * .02;
  for (let i = 0; i < N; i++) o[i] = Math.tanh(o[i] * vol * 1.15) * Math.min(1, (N - i) / fade);
  return o;
}

// Tanpura-like drone, Karplus-Strong with a buzzing bridge. Loops cleanly.
export function renderDrone(sr = 44100, sa = 155.56) {
  const beat = 1.05, N = sr * beat * 4 | 0, o = new Float32Array(N), notes = [sa * .75, sa, sa, sa / 2], r = rng(5);
  notes.forEach((f, k) => {
    const P = sr / f, L = Math.floor(P), fr = P - L, d = new Float32Array(L + 1); let p = 0;
    for (let i = 0; i <= L; i++) d[i] = r() * .5;
    for (let j = 0; j < 3; j++) for (let i = 1; i <= L; i++) d[i] = (d[i] + d[i - 1]) * .5;
    const st = k * beat * sr | 0; let prev = 0;
    for (let i = 0; i < N * 2; i++) {
      const a = d[p], b = d[(p + 1) % (L + 1)], x = a * (1 - fr) + b * fr;
      const y = (x + prev) * .5 * .9988; prev = x; d[p] = y; p = (p + 1) % (L + 1);
      const buzz = Math.tanh(x * 6) * .22 + x * .8;
      o[(st + i) % N] += buzz * Math.min(1, i / (sr * .02)) * Math.min(1, (N * 2 - i) / (sr * .5));
    }
  });
  let pk = 0; for (const x of o) pk = Math.max(pk, Math.abs(x)); for (let i = 0; i < N; i++) o[i] *= .5 / pk;
  return o;
}

export class Sound {
  constructor() { this.ctx = null; this.kit = 'tabla'; this.buf = {}; this.live = new Set(); }
  unlock() {
    if (!this.ctx) {
      const C = window.AudioContext || window.webkitAudioContext; this.ctx = new C({ latencyHint: 'interactive' });
      const c = this.ctx; this.out = c.createGain(); this.out.gain.value = .9;
      const cp = this.cp = c.createDynamicsCompressor(); cp.threshold.value = -10; cp.ratio.value = 4; cp.attack.value = .002; cp.release.value = .12;
      // small room
      const ir = c.createBuffer(2, c.sampleRate * .5 | 0, c.sampleRate), r = rng(31);
      for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); for (let i = 0; i < d.length; i++) d[i] = r() * Math.exp(-i / c.sampleRate / .09) * .5; }
      const cv = c.createConvolver(); cv.buffer = ir; const wet = c.createGain(); wet.gain.value = .13;
      this.out.connect(cp); this.out.connect(cv); cv.connect(wet); wet.connect(cp); cp.connect(c.destination);
      for (const k of ['tabla', 'dabba']) for (const b of ['na', 'tin', 'tun', 'te', 'ghe', 'ka']) this.buf[k + b] = this.toBuf(render(b, k, c.sampleRate));
      for (const b of ['click', 'clickHi', 'clap']) this.buf[b] = this.toBuf(render(b, '', c.sampleRate));
    }
    if (this.ctx.state !== 'running') this.ctx.resume();
    return this.ctx;
  }
  toBuf(a) { const b = this.ctx.createBuffer(1, a.length, this.ctx.sampleRate); b.copyToChannel(a, 0); return b; }
  get now() { return this.ctx ? this.ctx.currentTime : 0; }
  // time the ear hears "now"
  get heard() { return this.now - (this.ctx?.outputLatency || this.ctx?.baseLatency || 0); }
  hit(stroke, when = 0, vol = 1) {
    if (!this.ctx) return; const c = this.ctx, s = c.createBufferSource(); s.buffer = this.buf[this.kit + stroke] || this.buf[stroke]; if (!s.buffer) return;
    const g = c.createGain(); g.gain.value = vol; s.connect(g);
    if (c.createStereoPanner) { const p = c.createStereoPanner(); p.pan.value = BASS[stroke] ? -.22 : (stroke.startsWith('cl') ? 0 : .22); g.connect(p); p.connect(this.out); } else g.connect(this.out);
    if (stroke === 'ghe') this.lastGhe = s; s.start(Math.max(when, c.currentTime)); this.live.add(s); s.onended = () => this.live.delete(s);
  }
  // wrist pressure on the bayan, 0 to 1
  bend(k, glide = .05) { const s = this.lastGhe; if (s && this.ctx) s.playbackRate.setTargetAtTime(1 + .62 * k, this.ctx.currentTime, glide); }
  head(id) { this.unlock(); const k = 'head_' + id; this.buf[k] ||= this.toBuf(renderHead(id, this.ctx.sampleRate)); [0, .38, .76, .95].forEach((d, i) => this.hit(k, this.now + .05 + d, i === 2 ? .7 : 1)); }
  stopAll() { for (const s of this.live) { try { s.stop(); } catch { } } this.live.clear(); }
  drone(on) {
    if (!this.ctx) return;
    if (on && !this.dr) {
      this.droneBuf ||= this.toBuf(renderDrone(this.ctx.sampleRate));
      const s = this.ctx.createBufferSource(); s.buffer = this.droneBuf; s.loop = true; const g = this.ctx.createGain(); g.gain.value = 0;
      g.gain.linearRampToValueAtTime(.26, this.ctx.currentTime + 1); s.connect(g); g.connect(this.out); s.start(); this.dr = { s, g };
    } else if (!on && this.dr) { const { s, g } = this.dr; g.gain.setTargetAtTime(0, this.ctx.currentTime, .15); s.stop(this.ctx.currentTime + 1); this.dr = null; }
  }
}
