import { strokes, canon } from './bols.js';
// Loops a list of beats. Schedules sound and tells the caller about every beat a little ahead of time.
export class Transport {
  constructor(sound) { this.s = sound; this.playing = false; }
  start({ beats, bpm, click = false, sound = true, loops = Infinity, countIn = 0, onNote, onBeat, onEnd, vol = 1 }) {
    this.stop(); this.s.unlock(); Object.assign(this, { beats, bpm, click, sound, loops, onNote, onBeat, onEnd, vol }); this.i = -countIn; this.t = this.start0 = this.s.now + .3; this.playing = true; this.ended = false; this.tick(); this.id = setInterval(() => this.tick(), 30);
  }
  tick() {
    const total = this.beats.length * this.loops, ahead = document.hidden ? 1.6 : .42;
    while (this.playing && this.t < this.s.now + ahead) {
      if (this.i >= total) { if (!this.ended) { this.ended = true; const w = (this.t - this.s.now + .25) * 1000; this.endId = setTimeout(() => { this.stop(true); this.onEnd?.(); }, w); } return; }
      const d = 60 / this.bpm, i = this.i, n = this.beats.length, k = ((i % n) + n) % n;
      if (i < 0) { this.s.hit('clickHi', this.t, .8); this.onBeat?.({ i, k: null, t: this.t, d }); }
      else {
        if (this.click) this.s.hit(k === 0 ? 'clickHi' : 'click', this.t, k === 0 ? .5 : .3);
        this.beats[k].forEach((sy, j, a) => { if (!sy) return; const t = this.t + d * j / a.length; if (this.sound) for (const st of strokes(sy)) this.s.hit(st, t, this.vol * (k === 0 ? 1 : .86)); this.onNote?.({ sy, t, k, j, i, d }); });
        this.onBeat?.({ i, k, t: this.t, d });
      }
      this.t += d; this.i++;
    }
  }
  stop(natural) { if (!this.playing) return; this.playing = false; clearInterval(this.id); clearTimeout(this.endId); if (!natural) this.s.stopAll(); }
}
// Matches what the person played against what was expected.
export class Judge {
  constructor(notes, { loose = false, auto = false } = {}) { this.n = notes.map(x => ({ ...x, need: strokes(x.sy), got: {} })); this.loose = loose; this.auto = auto; this.off = 0; this.diffs = []; this.extra = 0; this.win = Math.min(.2, (notes[0]?.d || 1) * .42); }
  near(side, t) { let b = null, bd = 9; for (const x of this.n) { if (x.got[side] || !x.need.some(s => sideOf(s) === side)) continue; const d = Math.abs(t - x.t); if (d < bd) { bd = d; b = x; } } return b && bd <= this.winOf(b) * (this.auto && !this.diffs.length ? 1.6 : 1) ? b : null; }
  winOf(x) { return Math.min(.2, x.d * .46); }
  hit(side, st, t) {
    t -= this.off; const x = this.near(side, t); if (!x) { this.extra++; return null; } const want = x.need.find(s => sideOf(s) === side), dt = t - x.t, right = !st || this.loose || st === want; x.got[side] = { dt, right }; this.diffs.push(dt);
    if (this.auto && x.need.length === Object.keys(x.got).length) { const m = [...this.diffs].slice(-7).sort((a, b) => a - b); this.off += m[m.length >> 1] * .5; this.off = Math.max(-.1, Math.min(.3, this.off)); this.diffs = this.diffs.map(d => d * .5); }
    return { x, dt, right, want, full: x.need.every(s => x.got[sideOf(s)]) };
  }
  // microphone hits: timing first. Small-for-big is half marks, but a Dha heard as one drum still counts.
  // said: when the ear has been taught, what it thinks the stroke was. then the bol itself has to be right, not only the dabba.
  heard(side, t, said) {
    const T = t - this.off; let x = null, bd = this.win * (this.diffs.length ? 1 : 1.6); for (const n of this.n) { if (Object.keys(n.got).length) continue; const d = Math.abs(T - n.t); if (d < bd) { bd = d; x = n; } } if (!x) { this.extra++; return null; }
    const need = x.need.map(sideOf), nm = canon(x.sy), as = { ta: 'na' }[nm] || nm, ok = said ? said.best === as || (said.p[as] ?? 0) > .3 : side === 'any' || side === 'both' || need.includes(side); let r; for (const n of need) r = this.hit(n, null, t); for (const n of need) x.got[n].right = ok; return { ...r, x, right: ok, full: true, want: x.need[0] };
  }
  score() { let s = 0, on = 0; for (const x of this.n) { const g = x.need.map(q => x.got[sideOf(q)]), v = g.reduce((a, q) => a + (q ? (q.right ? 1 : .5) : 0), 0) / g.length; s += v; if (v === 1) on++; } const p = Math.max(0, s / this.n.length - Math.max(0, this.extra - this.n.length * .15) / this.n.length * .5), m = [...this.diffs].sort((a, b) => a - b); return { p, on, of: this.n.length, lean: m.length > 5 ? m[m.length >> 1] : 0, stars: p >= .88 ? 3 : p >= .7 ? 2 : p >= .45 ? 1 : 0, wrong: this.n.filter(x => Object.values(x.got).some(g => !g.right)).length }; }
}
export const sideOf = st => st === 'ghe' || st === 'ka' ? 'b' : st === 'clap' ? 'c' : 'd';
export { canon };
