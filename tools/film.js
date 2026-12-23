// Films three short lessons with the same 3D stage the site uses. Every frame is code.
import { Stage } from '../src/scene.js';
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
    [3.2, 'save', 'Two dabbas, saved', 'One small, about 500 ml. One big, about a litre. Keep the lids.', { az: -.28 }],
    [9, 'wash', 'Wash and dry', 'Hot water, soap, then dry them properly. Grease stops tape sticking.', { az: .24 }],
    [14.4, 'lid', 'Snap the small lid on', 'All the way round until it clicks. That’s your high drum, the dayan.', { az: .5, el: .5 }],
    [20, 'balloon', 'Balloon on the big one', 'Cut the neck off, stretch it over, lock it with two rubber bands. That’s your bass, the bayan.', { az: -.5, el: .52 }],
    [27, 'circle', 'Black circles', 'Three layers of tape. Centred on the small one, off-centre on the balloon.', { az: 0, el: 1.0 }],
    [32.8, 'towel', 'Towel rings', 'Roll two tea towels into rings and sit the dabbas in them. They stop sliding and ring longer.', { az: .3, el: .5 }]];
  const hits = [{ sy: 'dha', t: .5 }, { sy: 'dha', t: 1.1 }, { sy: 'na', t: 1.4 }, { sy: 'dha', t: 1.7 }], g = parse('dha ge na ti na ka dhin na dha ge na ti na ka dhin tete dha ge na ti na ka dhin na dha - - -').beats; let t = 40; g.forEach(b => { b.forEach((s, j) => s && hits.push({ sy: s, t: t + j / b.length * .29 })); t += .29; });
  hits.push({ sy: 'na', t: 16.1, ghost: 1 }, { sy: 'ghe', t: 23.6, ghost: 1 }, { sy: 'tun', t: 30, ghost: 1 }, { sy: 'ghe', t: 30.45, ghost: 1 });
  return { dur: 52.5, hits, frame(T, st, x) {
    const s = [...S].reverse().find(q => T >= q[0]), m = io((T - 2.6) / .9), end = io((T - 38.2) / .9); let bg = T < 38.2 ? mixc(GREEN, HALDI, m) : mixc(HALDI, GREEN, end);
    st.build(T < 2.7 ? 'full' : T >= 38.2 ? 'play' : s ? s[1] : 'save'); const L = { ...LOOK, ...(s && T < 38.2 ? s[4] : { el: .72 }) }; L.az += Math.sin(T * .5) * .05; if (T >= 38.2) L.W = 4.9; st.look({ ...L, ...(T >= 38.2 && T < 48.8 ? FULL : R) }, T === 0);
    return { bg, over() { if (s && T < 38.2) { const u = T - s[0] - .25, next = S[S.indexOf(s) + 1], out = (next ? next[0] : 38.2) - s[0] - .75; x.font = font(56); const ls = wrap(x, s[2], 400); rise(x, ls, 64, 300 - (ls.length - 1) * 30, 60, u, out, INK, font(56)); x.font = font(27, 560, 'normal'); rise(x, wrap(x, s[3], 380), 64, 300 + (ls.length - 1) * 30 + 58, 37, u - .25, out, INK, font(27, 560, 'normal'), .05); const k = S.indexOf(s); for (let i = 0; i < 6; i++) { x.beginPath(); x.roundRect(64 + i * 46, 640, 38, 7, 4); x.fillStyle = INK; x.globalAlpha = i <= k ? 1 : .22; x.fill(); } x.globalAlpha = 1; }
      if (T >= 49) { rise(x, ['Your turn.'], 64, 330, 80, T - 49, null, '#fff', font(74)); rise(x, ['Lesson one takes two minutes.'], 64, 390, 40, T - 49.25, null, '#dcebe2', font(28, 520, 'normal')); } if (T < 2.4) rise(x, ['Don’t bin', 'that dabba.'], 64, 350, 74, T - .2, 1.7, '#fff', font(66)); } };
  } };
}
const mixc = (a, b, m) => { const p = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), A = p(a), B = p(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * m))})`; };
function bolsFilm() {
  const L = [['na', 'Index finger snaps on the rim. Lift at once so it rings.', 'Right hand'], ['tin', 'Same finger, softer, a little further in.', 'Right hand'], ['te', 'Fingers flat on the black circle. They stay, so it doesn’t ring.', 'Right hand'], ['ghe', 'Arched fingertips bounce past the circle. Let the bass bloom.', 'Left hand'], ['ka', 'Whole hand flat. It stays. Dry slap, no ring.', 'Left hand'], ['dha', 'Na and Ghe at the same moment. One sound.', 'Both hands']], D = 6.4, hits = [];
  L.forEach(([b], i) => [1.5, 2.9, 4.1, 5.0].forEach(q => hits.push({ sy: b, t: 2.2 + i * D + q }))); const e = 2.2 + 6 * D; 'na tin te ghe ka dha'.split(' ').forEach((b, i) => hits.push({ sy: b, t: e + .9 + i * .62 })); hits.push({ sy: 'dha', t: e + 5 });
  return { dur: e + 7, hits, frame(T, st, x) {
    const i = Math.floor((T - 2.2) / D), c = L[i], u = T - 2.2 - i * D, sd = c && T > 2.2 ? strokes(c[0]) : []; st.build('play'); const right = c && c[2][0] === 'R', left = c && c[2][0] === 'L'; st.only = right ? 'd' : left ? 'b' : null; st.zone(u > .5 && u < D - .5 ? sd : []);
    st.look(c && T > 2.2 ? { az: right ? .5 : left ? -.42 : 0, el: .74, W: right || left ? 4.6 : 4.9, Hh: 3.6, y: .95, ...R } : { ...LOOK, el: .8, W: 4.8, ...(T < 2.2 ? R : FULL), ...(T > 3 ? { cy: .44, ch: .82 } : {}) }, T === 0);
    return { bg: GREEN, over() { if (T < 2.4) rise(x, ['Six', 'strokes'], 64, 340, 84, T - .1, 1.75, '#fff', font(76)); if (c && T > 2.2) { const o = D - .6, a = eo((u - .15) / .8) * (1 - eo((u - o) / .4)); x.save(); x.globalAlpha = a; x.font = '700 210px "Anek Devanagari"'; x.fillStyle = sd.length > 1 ? HALDI : left ? '#ff7da1' : '#fff'; x.fillText(BOLS[c[0]].deva, 58, 300 + (1 - a) * 26); x.restore(); rise(x, [BOLS[c[0]].n], 64, 400, 84, u - .25, o, '#fff', font(78)); x.font = font(27, 480, 'normal'); rise(x, [c[2]], 64, 446, 36, u - .35, o, HALDI, font(27, 640, 'normal')); x.font = font(27, 480, 'normal'); rise(x, wrap(x, c[1], 375), 64, 492, 36, u - .45, o, '#dcebe2', font(27, 480, 'normal'), .05); }
      if (T > e) { x.globalAlpha = eo((T - e) / .6); x.fillStyle = '#061c15'; x.beginPath(); x.roundRect(265, 588, 750, 124, 62); x.fill(); x.globalAlpha = 1; 'na tin te ghe ka dha'.split(' ').forEach((b, k) => { const h = e + .9 + k * .62, q = T - h; token(x, b, 640 + (k - 2.5) * 118, 650, 44, eo((T - e - k * .06) / .6) * (1 + .3 * Math.exp(-Math.max(0, q) * 7) * (q > 0))); }); } } };
  } };
}
function grooveFilm() {
  const P = parse('dha ge na ti na ka dhin na').beats.map(b => b[0]), hits = [], segs = [[3, 8, .78, 'Slowly. Say it as you play.'], [10.2, 16, .5, 'Now at walking pace.'], [19, 40, .3, 'And this is the groove you know.']], beats = [];
  segs.forEach(([t, n, d], s) => { for (let i = 0; i < n; i++) { beats.push({ t: t + i * d, k: i % 8, s, d }); hits.push({ sy: P[i % 8], t: t + i * d }); } }); hits.push({ sy: 'dha', t: 31, last: 1 });
  return { dur: 34.5, hits, drone: 1, frame(T, st, x) {
    st.build('play'); st.zone([]); st.look({ az: Math.sin(T * .35) * .22, el: T < 19 ? .86 : .7, W: 4.9, Hh: 3.7, y: .98, ...(T < 2.5 || T > 31.8 ? R : { cx: .5, cy: .46, cw: .9, ch: .86 }) }, T === 0); const cur = [...beats].reverse().find(b => b.t <= T), sg = [...segs].reverse().find(s => T >= s[0] - .6), si = segs.indexOf(sg);
    return { bg: T > 18.6 ? mixc(GREEN, '#8f1238', io((T - 18.6) / .7) * (1 - io((T - 31) / 1.2))) : GREEN, over() {
      if (T < 2.6) { rise(x, ['Keherwa'], 64, 350, 90, T - .1, 1.9, '#fff', font(78)); rise(x, ['Eight beats. Your first groove.'], 64, 402, 40, T - .3, 1.8, HALDI, font(27, 600, 'normal')); }
      if (T > 2.4 && T < 32) { const a = eo((T - 2.4) / .6) * (1 - eo((T - 31.6) / .4)); x.globalAlpha = a; x.fillStyle = '#061c15'; x.beginPath(); x.roundRect(130, 566, 1020, 132, 66); x.fill(); x.globalAlpha = 1; } if (T > 2.4 && T < 32) P.forEach((b, k) => { const on = cur && cur.k === k && T < 31.2 ? Math.exp(-(T - cur.t) * 6) : 0, X = 640 + (k - 3.5) * 112 + (k > 3 ? 14 : -14), a = eo((T - 2.4 - k * .05) / .6) * (1 - eo((T - 31.6) / .4)); if (on > .02) { x.beginPath(); x.arc(X, 632, 58, 0, 7); x.fillStyle = `rgba(246,181,30,${on * .9})`; x.fill(); } token(x, b, X, 632, 43, a * (1 + .2 * on)); });
      if (sg && T > 2.4) { x.font = font(34, 640, 'normal'); const nxt = segs[si + 1]; rise(x, [sg[3]], 64, 84, 46, T - sg[0] + .6, (nxt ? nxt[0] - .6 : 31.4) - sg[0] + .1, '#fff', font(34, 680, 'normal')); }
      if (T > 32) { rise(x, ['Now', 'loop it.'], 64, 320, 78, T - 32.1, null, '#fff', font(72)); rise(x, ['Ten minutes a day beats', 'an hour on Sunday.'], 64, 450, 38, T - 32.4, null, '#dcebe2', font(27, 520, 'normal')); } } };
  } };
}
export const FILMS = { build: buildFilm, bols: bolsFilm, groove: grooveFilm };
if (typeof window !== 'undefined') (async () => {
  await Promise.all([document.fonts.load(font(40)), document.fonts.load(font(40, 520, 'normal')), document.fonts.load('700 20px "Anek Devanagari"', 'धा')]);
  const gl = document.createElement('canvas'), out = document.createElement('canvas'); out.width = W; out.height = H; const x = out.getContext('2d'); const st = new Stage(gl, { film: true }); await st.loadHands('assets/hand.bin'); st.size(W, H, 1);
  let F, n, cued;
  window.open_ = name => { F = FILMS[name](); n = 0; st.fx.forEach(f => f.o && st.world.remove(f.o)); st.fx = []; st.hits = []; st.solvePoses(); for (const s of ['d', 'b']) st.hands[s].lastTe = 0; cued = [...F.hits].sort((a, b) => a.t - b.t); st.build(name === 'build' ? 'full' : 'play', true); return F.dur; };
  const adv = T => { while (cued.length && cued[0].t < T + .5) { const h = cued.shift(); st.cue(h.sy, h.t, { hands: !h.ghost, glyph: !h.ghost }); } const r = F.frame(T, st, x); st.update(T, 1 / FPS); return r; };
  // step to frame k; draw only when asked
  window.go = (k, draw) => { let r; while (n <= k) { r = adv(n / FPS); n++; } if (!draw) return null; st.render(); x.textAlign = 'left'; x.fillStyle = r.bg; x.fillRect(0, 0, W, H); x.drawImage(gl, 0, 0); r.over(); return out.toDataURL('image/jpeg', .92); };
  window.ready = 1;
})().catch(e => { window.err = e.stack; });
