// Films three short lessons with the same 3D stage the site uses. Every frame is code.
import { Stage } from '../src/scene.js';
import { renderHead } from '../src/synth.js';
import { BOLS, strokes, parse, label } from '../src/bols.js';
const W = 1280, H = 720, FPS = 30, GREEN = '#0f3d2e', HALDI = '#f6b51e', INK = '#0b231b', RANI = '#d5174f', DEEP = '#0a2b21';
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), eo = x => 1 - Math.pow(1 - clamp(x), 4), io = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const font = (px, w = 760, st = 'expanded') => `${w} ${st} ${px}px Anek`;
function wrap(x, t, w) { const o = []; let l = ''; for (const s of t.split(' ')) { const n = l ? l + ' ' + s : s; if (x.measureText(n).width > w && l) { o.push(l); l = s; } else l = n; } o.push(l); return o; }
// text that rises line by line out of a mask, then leaves the same way
function rise(x, lines, X, Y, lh, t, out, color, f, stag = .09) { x.font = f; x.fillStyle = color; lines.forEach((l, i) => { const a = eo((t - i * stag) / .7), b = out == null ? 0 : eo((t - out - i * .04) / .45); if (a <= 0 || b >= 1) return; x.save(); x.beginPath(); x.rect(X - 20, Y + i * lh - lh * .86, W, lh * 1.16); x.clip(); x.fillText(l, X, Y + i * lh + lh * (1 - a) * 1.15 - lh * b * 1.2); x.restore(); }); }
function token(x, sy, X, Y, r, on) { const s = strokes(sy), b = s.includes('ghe') || s.includes('ka'), d = s.some(q => q !== 'ghe' && q !== 'ka'), cl = s.length === 1 && (s[0] === 'te' || s[0] === 'ka'); x.save(); x.translate(X, Y); x.scale(on, on); x.beginPath(); x.arc(0, 0, r, 0, 7); x.fillStyle = b && !d ? RANI : '#fff'; x.fill(); if (b && d) { x.beginPath(); x.arc(0, 0, r, Math.PI / 2, Math.PI * 1.5); x.fillStyle = RANI; x.fill(); } if (cl) { x.beginPath(); x.arc(0, 0, r * .74, 0, 7); x.fillStyle = '#14181a'; x.fill(); } x.font = font(r * .62, 700, 'normal'); x.textAlign = 'center'; const n = label(sy); if (b && d) { const w = x.measureText(n).width + r * .4; x.fillStyle = INK; x.beginPath(); x.roundRect(-w / 2, -r * .4, w, r * .8, r * .4); x.fill(); } x.fillStyle = (d && !b && !cl) ? INK : '#fff'; x.fillText(n, 0, r * .22); x.restore(); }

const LOOK = { az: 0, el: .62, W: 5.4, Hh: 3.9, y: .85 }, R = { cx: .69, cy: .53, cw: .58, ch: .9 }, FULL = { cx: .5, cy: .52, cw: .94, ch: .96 };
function buildFilm() {
  const S = [ // start, pose, title, text, camera
    [3.2, 'save', 'Two dabbas, saved', 'One small, about 500 ml. One big, about a litre. Round ones ring best.', { az: -.28 }],
    [9, 'wash', 'Wash and dry', 'Hot water, soap, then dry them properly. Tape won’t grip a greasy rim.', { az: .24 }],
    [14.4, 'hole', 'Hole in the big one', 'Low on the side, as wide as a ₹10 coin. It lets the air out, and the bass with it.', { az: .55, el: .42 }],
    [20.6, 'tape', 'Tape both mouths', 'Pull each strip tight, overlap by half, then go across the other way. Four layers.', { az: -.18, el: .66 }],
    [28.4, 'circle', 'Black circles', 'Three layers of black tape. Centred on the small one, off-centre on the big one.', { az: 0, el: 1.0 }],
    [34, 'towel', 'Towel rings', 'Roll two tea towels into rings and sit the dabbas in them. Keep the hole uncovered.', { az: .3, el: .5 }]];
  const hits = [{ sy: 'dha', t: .5 }, { sy: 'dha', t: 1.1 }, { sy: 'na', t: 1.4 }, { sy: 'dha', t: 1.7 }], g = parse('dha ge na ti na ka dhin na dha ge na ti na ka dhin tete dha ge na ti na ka dhin na dha - - -').beats; let t = 41; g.forEach(b => { b.forEach((s, j) => s && hits.push({ sy: s, t: t + j / b.length * .29 })); t += .29; });
  for (let i = 0; i < 6; i++) hits.push({ sy: 'te', t: 21.35 + i * .53, ghost: 1 }); hits.push({ sy: 'ghe', t: 26.4, ghost: 1 }, { sy: 'ghe', t: 27.1, ghost: 1 }, { sy: 'tun', t: 31, ghost: 1 }, { sy: 'ghe', t: 31.5, ghost: 1 });
  return { dur: 53.5, kit: 'dabba', hits, frame(T, st, x) {
    const s = [...S].reverse().find(q => T >= q[0]), m = io((T - 2.6) / .9), end = io((T - 39.2) / .9); let bg = T < 39.2 ? mixc(GREEN, HALDI, m) : mixc(HALDI, GREEN, end);
    st.build(T < 2.7 ? 'full' : T >= 39.2 ? 'play' : s ? s[1] : 'save'); const L = { ...LOOK, ...(s && T < 39.2 ? s[4] : { el: .72 }) }; L.az += Math.sin(T * .5) * .05; if (T >= 39.2) L.W = 4.9; st.look({ ...L, ...(T >= 39.2 && T < 49.8 ? FULL : R) }, T === 0);
    return { bg, over() { if (s && T < 39.2) { const u = T - s[0] - .25, next = S[S.indexOf(s) + 1], out = (next ? next[0] : 39.2) - s[0] - .75; x.font = font(56); const ls = wrap(x, s[2], 400); rise(x, ls, 64, 300 - (ls.length - 1) * 30, 60, u, out, INK, font(56)); x.font = font(27, 560, 'normal'); rise(x, wrap(x, s[3], 380), 64, 300 + (ls.length - 1) * 30 + 58, 37, u - .25, out, INK, font(27, 560, 'normal'), .05); const k = S.indexOf(s); for (let i = 0; i < 6; i++) { x.beginPath(); x.roundRect(64 + i * 46, 640, 38, 7, 4); x.fillStyle = INK; x.globalAlpha = i <= k ? 1 : .22; x.fill(); } x.globalAlpha = 1; }
      if (T >= 50) { rise(x, ['Your turn.'], 64, 330, 80, T - 50, null, '#fff', font(74)); rise(x, ['Lesson one takes two minutes.'], 64, 390, 40, T - 50.25, null, '#dcebe2', font(28, 520, 'normal')); } if (T < 2.4) rise(x, ['Don’t bin', 'that dabba.'], 64, 350, 74, T - .2, 1.7, '#fff', font(66)); } };
  } };
}
const mixc = (a, b, m) => { const p = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), A = p(a), B = p(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * m))})`; };
function bolsFilm() {
  const L = [['na', 'Index finger snaps on the rim. Lift at once so it rings.', 'Right hand'], ['tin', 'Same finger, softer, a little further in.', 'Right hand'], ['tun', 'Index finger in the middle, straight off. Open and round.', 'Right hand'], ['te', 'Fingers flat on the black circle. They stay, so it doesn’t ring.', 'Right hand'], ['ghe', 'Arched fingertips bounce past the circle. Let the bass bloom.', 'Left hand'], ['ka', 'Whole hand flat. It stays. Dry slap, no ring.', 'Left hand'], ['dha', 'Na and Ghe at the same moment. One sound.', 'Both hands']], D = 6, hits = [];
  L.forEach(([b], i) => [1.4, 2.7, 3.8, 4.6].forEach(q => hits.push({ sy: b, t: 2.2 + i * D + q }))); const e = 2.2 + 7 * D; 'na tin tun te ghe ka dha'.split(' ').forEach((b, i) => hits.push({ sy: b, t: e + .9 + i * .56 })); hits.push({ sy: 'dha', t: e + 5.2 });
  return { dur: e + 7, hits, frame(T, st, x) {
    const i = Math.floor((T - 2.2) / D), c = L[i], u = T - 2.2 - i * D, sd = c && T > 2.2 ? strokes(c[0]) : []; st.build('play'); const right = c && c[2][0] === 'R', left = c && c[2][0] === 'L'; st.only = right ? 'd' : left ? 'b' : null; st.zone(u > .5 && u < D - .5 ? sd : []);
    st.look(c && T > 2.2 ? { az: right ? .5 : left ? -.42 : 0, el: .74, W: right || left ? 4.6 : 4.9, Hh: 3.6, y: .95, ...R } : { ...LOOK, el: .8, W: 4.8, ...(T < 2.2 ? R : FULL), ...(T > 3 ? { cy: .44, ch: .82 } : {}) }, T === 0);
    return { bg: GREEN, over() { if (T < 2.4) rise(x, ['Seven', 'strokes'], 64, 340, 84, T - .1, 1.75, '#fff', font(76)); if (c && T > 2.2) { const o = D - .6, a = eo((u - .15) / .8) * (1 - eo((u - o) / .4)); x.save(); x.globalAlpha = a; x.font = '700 210px "Anek Devanagari"'; x.fillStyle = sd.length > 1 ? HALDI : left ? '#ff7da1' : '#fff'; x.fillText(BOLS[c[0]].deva, 58, (c[0] === 'tun' ? 244 : 300) + (1 - a) * 26); x.restore(); rise(x, [BOLS[c[0]].n], 64, 400, 84, u - .25, o, '#fff', font(78)); x.font = font(27, 480, 'normal'); rise(x, [c[2]], 64, 446, 36, u - .35, o, HALDI, font(27, 640, 'normal')); x.font = font(27, 480, 'normal'); rise(x, wrap(x, c[1], 375), 64, 492, 36, u - .45, o, '#dcebe2', font(27, 480, 'normal'), .05); }
      if (T > e) { x.globalAlpha = eo((T - e) / .6); x.fillStyle = '#061c15'; x.beginPath(); x.roundRect(206, 588, 868, 124, 62); x.fill(); x.globalAlpha = 1; 'na tin tun te ghe ka dha'.split(' ').forEach((b, k) => { const h = e + .9 + k * .56, q = T - h; token(x, b, 640 + (k - 3) * 118, 650, 44, eo((T - e - k * .06) / .6) * (1 + .3 * Math.exp(-Math.max(0, q) * 7) * (q > 0))); }); } } };
  } };
}
function grooveFilm() {
  const P = parse('dha ge na ti na ka dhin na').beats.map(b => b[0]), hits = [], segs = [[3, 8, .78, 'Slowly. Say it as you play.'], [10.2, 16, .5, 'Now at walking pace.'], [19, 40, .3, 'And this is the groove you know.']], beats = [];
  segs.forEach(([t, n, d], s) => { for (let i = 0; i < n; i++) { beats.push({ t: t + i * d, k: i % 8, s, d }); hits.push({ sy: P[i % 8], t: t + i * d, ng: s === 2 }); } }); hits.push({ sy: 'dha', t: 31, last: 1 });
  return { dur: 34.5, hits, drone: 1, frame(T, st, x) {
    st.build('play'); st.zone([]); st.look({ az: Math.sin(T * .35) * .22, el: T < 19 ? .86 : .7, W: 4.9, Hh: 3.7, y: .98, ...(T < 2.5 || T > 31.8 ? R : { cx: .5, cy: .46, cw: .9, ch: .86 }) }, T === 0); const cur = [...beats].reverse().find(b => b.t <= T), sg = [...segs].reverse().find(s => T >= s[0] - .6), si = segs.indexOf(sg);
    return { bg: T > 18.6 ? mixc(GREEN, '#8f1238', io((T - 18.6) / .7) * (1 - io((T - 31) / 1.2))) : GREEN, over() {
      if (T < 2.6) { rise(x, ['Keherwa'], 64, 350, 90, T - .1, 1.9, '#fff', font(78)); rise(x, ['Eight beats. Your first groove.'], 64, 402, 40, T - .3, 1.8, HALDI, font(27, 600, 'normal')); }
      if (T > 2.4 && T < 32) { const a = eo((T - 2.4) / .6) * (1 - eo((T - 31.6) / .4)); x.globalAlpha = a; x.fillStyle = '#061c15'; x.beginPath(); x.roundRect(130, 566, 1020, 132, 66); x.fill(); x.globalAlpha = 1; } if (T > 2.4 && T < 32) P.forEach((b, k) => { const on = cur && cur.k === k && T < 31.2 ? Math.exp(-(T - cur.t) * 6) : 0, X = 640 + (k - 3.5) * 112 + (k > 3 ? 14 : -14), a = eo((T - 2.4 - k * .05) / .6) * (1 - eo((T - 31.6) / .4)); if (on > .02) { x.beginPath(); x.arc(X, 632, 58, 0, 7); x.fillStyle = `rgba(246,181,30,${on * .9})`; x.fill(); } token(x, b, X, 632, 43, a * (1 + .2 * on)); });
      if (sg && T > 2.4) { x.font = font(34, 640, 'normal'); const nxt = segs[si + 1]; rise(x, [sg[3]], 64, 84, 46, T - sg[0] + .6, (nxt ? nxt[0] - .6 : 31.4) - sg[0] + .1, '#fff', font(34, 680, 'normal')); }
      if (T > 32) { rise(x, ['Now', 'loop it.'], 64, 320, 78, T - 32.1, null, '#fff', font(72)); rise(x, ['Ten minutes a day beats', 'an hour on Sunday.'], 64, 450, 38, T - 32.4, null, '#dcebe2', font(27, 520, 'normal')); } } };
  } };
}
const TBOL = 'dha dhin dhin dha dha dhin dhin dha dha tin tin ta ta dhin dhin dha'.split(' ');
function teentalFilm() {
  const hits = [], beats = [], add = (t, d, n) => { for (let i = 0; i < n; i++) { beats.push({ t: t + i * d, k: i % 16, d }); hits.push({ sy: TBOL[i % 16], t: t + i * d }); } }; add(3.4, .56, 16); add(3.4 + 16 * .56, .34, 32); const end = 3.4 + 16 * .56 + 32 * .34; hits.push({ sy: 'dha', t: end });
  return { dur: end + 4.2, hits, drone: 1, frame(T, st, x) {
    st.build('play'); st.zone([]); const cur = [...beats].reverse().find(b => b.t <= T), k = cur?.k ?? 0, row = k >> 2; st.look({ az: Math.sin(T * .3) * .15, el: .84, W: 5.0, Hh: 3.6, y: .92, cx: .73, cy: .5, cw: .52, ch: .92 }, T === 0); const kh = cur && T < end && row === 2 ? 1 : 0; this.m = (this.m || 0) + (kh - (this.m || 0)) * .12;
    return { bg: mixc(GREEN, '#123f55', this.m), over() {
      if (T < 3) { rise(x, ['Teental'], 64, 350, 90, T - .1, 2.2, '#fff', font(88)); rise(x, ['Sixteen beats, drawn as a circle.'], 64, 402, 40, T - .3, 2.1, HALDI, font(28, 600, 'normal')); }
      const a = eo((T - 2.7) / .7); if (a <= 0) return; const cx = 330, cy = 360, R = 250; x.save(); x.globalAlpha = a; ['clap', 'clap', 'wave', 'clap'].forEach((m, v) => { const s = (v * 4 - .4) / 16 * 6.2832 - Math.PI / 2, e = (v * 4 + 3.4) / 16 * 6.2832 - Math.PI / 2, on = cur && T < end + .4 && row === v; x.beginPath(); x.arc(cx, cy, R - 62, s, e); x.lineWidth = on ? 13 : 7; x.lineCap = 'round'; x.strokeStyle = m === 'wave' ? '#bfe6a4' : HALDI; x.globalAlpha = a * (on ? 1 : .4); if (m === 'wave') x.setLineDash([2, 18]); x.stroke(); x.setLineDash([]); });
      x.globalAlpha = a; x.textAlign = 'center'; const hit = cur ? Math.exp(-(T - cur.t) * 5) : 0; x.fillStyle = '#fff'; x.font = font(cur && T < end + .4 ? 92 : 60, 780); x.fillText(cur && T < end + .4 ? String(k + 1) : '16', cx, cy + 22); const first = cur && k % 4 === 0 && T < end + .4; x.font = font(34, 700, 'normal'); x.fillStyle = row === 2 ? '#bfe6a4' : HALDI; if (cur && T < end + .4 && k % 4 === 0) x.fillText(row === 2 ? 'wave' : row === 0 && k === 0 ? 'sam' : 'clap', cx, cy + 66); 
      TBOL.forEach((b, i) => { const an = i / 16 * 6.2832 - Math.PI / 2, on = cur && k === i && T < end + .1 ? hit : (T >= end && i === 0 ? Math.exp(-(T - end) * 2) : 0); x.textAlign = 'center'; token(x, b, cx + Math.cos(an) * R, cy + Math.sin(an) * R, 34, eo((T - 2.8 - i * .04) / .6) * (1 + .38 * on)); }); x.restore();
      if (T > end + .5) { x.textAlign = 'left'; rise(x, ['Home on sam.'], 700, 672, 56, T - end - .5, null, '#fff', font(44)); } } };
  } };
}
function terekiteFilm() {
  const P = ['te', 're', 'ki', 'te'], hits = [], seq = [], run = (t, d, n, dha) => { for (let r = 0; r < n; r++) { P.forEach((p, i) => { hits.push({ sy: p, t: t + i * d, ng: d < .9 }); seq.push({ t: t + i * d, k: i }); }); t += 4 * d; if (dha) { hits.push({ sy: 'dha', t, ng: 1 }); seq.push({ t, k: 4 }); t += 4 * d; } } return t; };
  const a = run(3.6, .95, 2), b = run(a + 1.1, .42, 4), c = run(b + 1.1, .2, 4, 1), z = run(c + .7, .125, 6, 1), lab = [[3, 'One stroke at a time.'], [a + .5, 'Say it while you play it.'], [b + .5, 'Four to a beat, then land on Dha.'], [c + .2, 'Clean first. Fast comes by itself.']], cap = ['Three fingers', 'Index finger', 'Flat left hand', 'Three fingers'];
  return { dur: z + 2.6, hits, frame(T, st, x) {
    st.build('play'); const cur = [...seq].reverse().find(q => q.t <= T), slow = T < a; st.zone(slow && cur && T - cur.t < .8 && T > 3.5 ? strokes(P[cur.k] || 'te') : []); st.look({ az: Math.sin(T * .3) * .12, el: .9, W: 4.8, Hh: 3.6, y: .98, ...(T < 2.8 || T > z ? R : { cx: .5, cy: .45, cw: .9, ch: .84 }) }, T === 0);
    return { bg: T > c ? mixc(GREEN, '#8f1238', io((T - c) / .8) * (1 - io((T - z) / .8))) : GREEN, over() {
      if (T < 2.7) { rise(x, ['Te Re', 'Ki Te'], 64, 320, 88, T - .1, 2, '#fff', font(84)); rise(x, ['Tabla’s drum roll.'], 64, 462, 40, T - .35, 1.8, HALDI, font(30, 600, 'normal')); }
      if (T > 2.7 && T < z + .1) { const al = eo((T - 2.7) / .6); x.globalAlpha = al; x.fillStyle = '#061c15'; x.beginPath(); x.roundRect(250, 556, 780, 146, 73); x.fill(); x.globalAlpha = 1; [...P, 'dha'].forEach((p, i) => { const on = cur && cur.k === i ? Math.exp(-(T - cur.t) * 7) : 0, X = 640 + (i - 2) * 148, dim = i === 4 && T < b ? .3 : 1; x.globalAlpha = al * dim; if (on > .03) { x.beginPath(); x.arc(X, 630, 62, 0, 7); x.fillStyle = `rgba(246,181,30,${on * .9})`; x.fill(); } token(x, p, X, 630, 47, 1 + .16 * on); x.globalAlpha = 1; }); }
      if (slow && cur && T > 3.5) { x.textAlign = 'center'; x.font = font(38, 720, 'normal'); x.fillStyle = HALDI; x.fillText(cap[cur.k], 640, 74); x.textAlign = 'left'; } else lab.forEach(([t, s], i) => { const nx = lab[i + 1]; if (i && T > t) rise(x, [s], 64, 80, 46, T - t, (nx ? nx[0] : z) - t - .1, '#fff', font(34, 680, 'normal')); });
      if (T > z + .2) rise(x, ['Now', 'you.'], 64, 330, 88, T - z - .2, null, '#fff', font(82)); } };
  } };
}
function headsFilm() {
  const L = [['balloon', 'Balloon', 517, 230, 560, 'Works, but every build lands somewhere else.', '0.07 s'], ['lid', 'Its own lid', 359, 345, 371, 'Dead easy. No bass, and it’s quiet.', '0.09 s'], ['glove', 'Latex glove + hole', 172, 154, 253, 'Real bass, but it tears easily and the note wanders.', '0.19 s'], ['tape', 'Tape + hole', 138, 130, 144, 'Lowest, longest, and the same every time.', '0.27 s']], D = 6.6, S0 = 3, hits = [], wav = {};
  L.forEach(([id], i) => { wav[id] = renderHead(id, 11025); [1.5, 2.3, 3.1, 3.5, 4.4].forEach(q => hits.push({ sy: 'ghe', head: id, t: S0 + i * D + q })); }); const e = S0 + 4 * D; L.forEach(([id], i) => hits.push({ sy: 'ghe', head: id, t: e + 1.2 + i * .95 })); hits.push({ sy: 'ghe', head: 'tape', t: e + 5.6 }, { sy: 'ghe', head: 'tape', t: e + 6 }, { sy: 'ghe', head: 'tape', t: e + 6.4 });
  const px = f => Math.log2(f / 100) / 3;
  return { dur: e + 9, hits, frame(T, st, x) {
    const i = Math.floor((T - S0) / D), c = T >= S0 && T < e ? L[i] : null, u = T - S0 - i * D, k = T >= e ? Math.floor((T - e - 1) / .95) : -1; st.build('play'); st.only = 'b'; st.zone([]); st.dress(c ? c[0] : T < S0 ? 'balloon' : L[clamp(k, 0, 3)][0]); st.p.hole.to = st.p.hole.x = st.dk === 'tape' || st.dk === 'glove' ? 1 : 0;
    st.look({ az: -.42 + Math.sin(T * .35) * .1, el: .66, W: 4.7, Hh: 3.6, y: .85, ...R, ...(T >= e ? { cx: .76, cw: .46 } : {}) }, T === 0);
    return { bg: T >= e ? mixc(HALDI, GREEN, io((T - e) / .8)) : T < S0 - .6 ? GREEN : mixc(GREEN, HALDI, io((T - S0 + .6) / .8)), over() {
      if (T < S0) { rise(x, ['Balloon', 'or tape?'], 64, 330, 84, T - .1, 2.1, '#fff', font(80)); rise(x, ['Same dabba. Same hit. Simulated.'], 64, 470, 40, T - .3, 2, HALDI, font(27, 600, 'normal')); }
      if (c) { const o = D - .55; x.font = font(50); const ls = wrap(x, c[1], 430); rise(x, ls, 64, 190, 56, u - .15, o, INK, font(50)); const y = 190 + (ls.length - 1) * 56; rise(x, [`${c[2]} Hz`], 64, y + 96, 84, u - 1.5, o, '#8a0f36', font(76)); rise(x, [`rings for ${c[6]}`], 64, y + 138, 38, u - 1.7, o, INK, font(27, 640, 'normal')); x.font = font(26, 520, 'normal'); rise(x, wrap(x, c[5], 400), 64, y + 196, 36, u - 2.4, o, INK, font(26, 520, 'normal'), .05);
        const h = [1.5, 2.3, 3.1, 3.5, 4.4].filter(q => q <= u).pop(), w = wav[c[0]]; x.strokeStyle = INK; x.lineWidth = 3.5; x.lineJoin = 'round'; x.beginPath(); for (let q = 0; q <= 420; q++) { const n = q / 420 * .32, s = h != null && n < (u - h) * 1.0 ? w[n * 11025 | 0] : 0; x.lineTo(64 + q, 610 + s * 70); } x.globalAlpha = eo((u - .3) / .5) * (1 - eo((u - o) / .4)); x.stroke(); x.globalAlpha = 1; }
      if (T >= e) { const v = eo((T - e - .3) / .7); x.globalAlpha = v; L.forEach(([id, n, m, l, hh], q) => { const Y = 190 + q * 92, X0 = 64, Wd = 500, on = k === q || (T > e + 5.2 && q === 3); x.textAlign = 'left'; x.globalAlpha = v * (T > e + 5.2 && q < 3 ? .45 : 1); x.fillStyle = on ? HALDI : '#fff'; x.font = font(28, 700, 'normal'); x.fillText(n, X0, Y); x.fillStyle = '#ffffff33'; x.fillRect(X0, Y + 34, Wd, 3); x.fillStyle = q === 3 ? '#ff5d8d' : '#9cc3af'; x.fillRect(X0 + px(l) * Wd, Y + 18, Math.max(8, (px(hh) - px(l)) * Wd), 18); x.fillStyle = '#fff'; x.fillRect(X0 + px(m) * Wd - 2, Y + 12, 4, 26); x.font = font(22, 600, 'normal'); x.fillText(`${m} Hz`, X0 + Wd + 18, Y + 38); }); x.globalAlpha = 1; if (T > e + 5.3) rise(x, ['Tape wins.'], 64, 640, 70, T - e - 5.3, null, '#fff', font(62)); } } };
  } };
}
export const FILMS = { build: buildFilm, heads: headsFilm, bols: bolsFilm, groove: grooveFilm, teental: teentalFilm, terekite: terekiteFilm };
if (typeof window !== 'undefined') (async () => {
  await Promise.all([document.fonts.load(font(40)), document.fonts.load(font(40, 520, 'normal')), document.fonts.load('700 20px "Anek Devanagari"', 'धा')]);
  const gl = document.createElement('canvas'), out = document.createElement('canvas'); out.width = W; out.height = H; const x = out.getContext('2d'); const st = new Stage(gl, { film: true }); await st.loadHands('assets/hand.bin'); st.size(W, H, 1);
  let F, n, cued;
  window.open_ = name => { F = FILMS[name](); n = 0; st.fx.forEach(f => f.o && st.world.remove(f.o)); st.fx = []; st.hits = []; st.solvePoses(); for (const s of ['d', 'b']) { st.hands[s].lastTe = 0; st.hands[s].vis = 1; } st.only = null; st.dress('tape'); st.p.hole.to = st.p.hole.x = 1; cued = [...F.hits].sort((a, b) => a.t - b.t); st.build(name === 'build' ? 'full' : 'play', true); return F.dur; };
  const adv = T => { while (cued.length && cued[0].t < T + .5) { const h = cued.shift(); st.cue(h.sy, h.t, { hands: !h.ghost, glyph: !h.ghost && !h.ng }); } const r = F.frame(T, st, x); st.update(T, 1 / FPS); return r; };
  // step to frame k; draw only when asked
  window.go = (k, draw) => { let r; while (n <= k) { r = adv(n / FPS); n++; } if (!draw) return null; st.render(); x.textAlign = 'left'; x.fillStyle = r.bg; x.fillRect(0, 0, W, H); x.drawImage(gl, 0, 0); r.over(); return out.toDataURL('image/jpeg', .92); };
  window.ready = 1;
})().catch(e => { window.err = e.stack; });
