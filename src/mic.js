// Listens to real dabbas. Finds each hit, then decides small / big / both by comparing its colour to four examples of each.
const N = 2048, BANDS = [50, 90, 140, 210, 320, 480, 720, 1100, 1700, 2600, 4000, 7000];
function spectrum(x, sr) {
  const re = new Float32Array(N), im = new Float32Array(N); for (let i = 0; i < N; i++) re[i] = (x[i] || 0) * (.5 - .5 * Math.cos(2 * Math.PI * Math.min(i + N / 4, N - 1) / (N - 1)));
  for (let i = 1, j = 0; i < N; i++) { let b = N >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) { [re[i], re[j]] = [re[j], re[i]]; } }
  for (let l = 2; l <= N; l <<= 1) { const a = -2 * Math.PI / l, wr = Math.cos(a), wi = Math.sin(a); for (let i = 0; i < N; i += l) { let cr = 1, ci = 0; for (let j = 0; j < l / 2; j++) { const p = i + j, q = p + l / 2, tr = re[q] * cr - im[q] * ci, ti = re[q] * ci + im[q] * cr; re[q] = re[p] - tr; im[q] = im[p] - ti; re[p] += tr; im[p] += ti; const n = cr * wr - ci * wi; ci = cr * wi + ci * wr; cr = n; } } }
  const o = []; for (let b = 0; b < BANDS.length - 1; b++) { let e = 0; const a = Math.max(1, Math.round(BANDS[b] * N / sr)), z = Math.max(a + 1, Math.round(BANDS[b + 1] * N / sr)); for (let k = a; k < z; k++) e += re[k] * re[k] + im[k] * im[k]; o.push(Math.sqrt(e)); }
  return o;
}
const norm = v => { const s = Math.hypot(...v) || 1; return v.map(x => x / s); }, dist = (a, b) => Math.hypot(...a.map((x, i) => x - b[i])), mean = l => l[0].map((_, i) => l.reduce((s, v) => s + v[i], 0) / l.length);

export class Mic {
  constructor(sound) { this.s = sound; this.on = false; this.cal = null; this.level = 0; }
  async start() {
    if (this.on) return; if (!navigator.mediaDevices?.getUserMedia) throw new Error('nomic');
    this.stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
    const c = this.s.unlock(); this.sr = c.sampleRate; this.src = c.createMediaStreamSource(this.stream);
    const code = `registerProcessor('tap',class extends AudioWorkletProcessor{constructor(){super();this.b=new Float32Array(512);this.n=0}process(i){const x=i[0][0];if(x){this.b.set(x,this.n);this.n+=x.length;if(this.n>=512){this.port.postMessage({t:currentTime+x.length/sampleRate,x:this.b.slice()});this.n=0}}return true}})`;
    const url = URL.createObjectURL(new Blob([code], { type: 'application/javascript' })); await c.audioWorklet.addModule(url); URL.revokeObjectURL(url);
    this.node = new AudioWorkletNode(c, 'tap'); this.node.port.onmessage = e => this.feed(e.data.x, e.data.t); this.src.connect(this.node); const mute = c.createGain(); mute.gain.value = 0; this.node.connect(mute); mute.connect(c.destination);
    this.buf = []; this.slow = 1e-4; this.last = -1; this.pend = null; this.on = true;
  }
  stop() { this.on = false; this.stream?.getTracks().forEach(t => t.stop()); try { this.src.disconnect(); this.node.disconnect(); } catch { } }
  feed(x, tEnd) {
    const H = 64, sr = this.sr;
    for (let o = 0; o < x.length; o += H) {
      let e = 0; for (let i = o; i < o + H; i++) e += x[i] * x[i]; e = Math.sqrt(e / H); const t = tEnd - (x.length - o) / sr; this.level = Math.max(e, this.level * .97);
      if (this.pend) { this.pend.x.push(...x.subarray(o, o + H)); this.pend.pk = Math.max(this.pend.pk, e); if (this.pend.x.length >= N * .75) { const p = this.pend; this.pend = null; this.emit(p); } }
      else if (e > (this.min || .012) && e > this.slow * 3.5 && t - this.last > .085) { this.last = t; this.pend = { t, x: [...x.subarray(o, o + H)], pk: e }; }
      this.slow += (e - this.slow) * (e > this.slow ? .02 : .06);
    }
  }
  emit(p) {
    const raw = spectrum(p.x, this.sr), v = norm(raw); let side = null;
    if (this.cal) { const { d, b } = this.cal, both = norm(d.map((x, i) => x + b[i])), r = [['d', dist(v, d)], ['b', dist(v, b)], ['both', dist(v, both) * 1.05]].sort((a, z) => a[1] - z[1]); side = r[0][0]; }
    this.onhit?.({ t: p.t, side, v, pk: p.pk });
  }
  // collect n hits, then resolve with their average colour
  learn(n, tick) { return new Promise(res => { const l = [], pk = []; this.onhit = h => { l.push(h.v); pk.push(h.pk); tick(l.length); if (l.length >= n) { this.onhit = null; res({ v: norm(mean(l)), pk: Math.min(...pk) }); } }; }); }
  setCal(d, b) { this.cal = { d: d.v, b: b.v }; this.min = Math.max(.006, Math.min(d.pk, b.pk) * .3); this.sep = dist(d.v, b.v); return this.sep; }
}
