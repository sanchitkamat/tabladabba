// Every sound on the site is computed here. No samples.
// render(bol, kit, sr) -> Float32Array. Runs in the browser and in node (for the video soundtracks).
const TAU = Math.PI * 2;
function rng(seed) { let s = seed; return () => ((s = (s * 16807) % 2147483647) / 2147483647) * 2 - 1; }

// modes: [ratio, amp, decaySeconds]
const KITS = {
  tabla: {
    dF: 311, bF: 82,
    na: { m: [[1, .10, .10], [2, .75, .42], [3, .95, .36], [4.02, .34, .2], [5.03, .2, .12]], n: .55, nd: .006, hp: .75 },
    tin: { m: [[1, .22, .3], [2, .85, .62], [3, .32, .34], [4.02, .1, .2]], n: .16, nd: .005, hp: .6 },
    tun: { m: [[1, 1, .85], [2, .2, .4], [3, .07, .2]], n: .12, nd: .006, hp: .5, bend: .025 },
    te: { m: [[1.4, .5, .028], [2.6, .45, .02], [4.3, .3, .014]], n: .8, nd: .016, hp: .35 },
    ghe: { m: [[1, 1, .62], [2.0, .28, .3], [3.02, .1, .14]], n: .22, nd: .008, hp: .2, glide: [.82, 1.22, .13] },
    ka: { m: [[2.1, .6, .04], [3.7, .4, .025], [6.1, .25, .016]], n: .9, nd: .02, hp: .15 },
  },
  dabba: { // thin plastic: short, hollow, a little out of tune
    dF: 361.7, bF: 97.5,
    na: { m: [[1, .28, .07], [1.72, .8, .13], [2.61, .7, .1], [3.9, .4, .06], [5.6, .2, .03]], n: .6, nd: .007, hp: .7 },
    tin: { m: [[1, .5, .13], [1.72, .7, .17], [2.61, .22, .08]], n: .2, nd: .006, hp: .5 },
    tun: { m: [[1, 1, .22], [1.72, .25, .1], [2.61, .06, .05]], n: .14, nd: .007, hp: .3, bend: .05 },
    te: { m: [[1.2, .5, .022], [2.4, .4, .016], [4.1, .3, .01]], n: .8, nd: .012, hp: .35 },
    ghe: { m: [[1, 1, .3], [1.6, .32, .14], [2.3, .16, .08]], n: .2, nd: .007, hp: .15, glide: [.78, 1.3, .1] },
    ka: { m: [[1.9, .7, .04], [3.1, .4, .024], [5.2, .25, .014]], n: .8, nd: .016, hp: .15 },
  },
};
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
      const cp = c.createDynamicsCompressor(); cp.threshold.value = -10; cp.ratio.value = 4; cp.attack.value = .002; cp.release.value = .12;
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
    s.start(Math.max(when, c.currentTime)); this.live.add(s); s.onended = () => this.live.delete(s);
  }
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
