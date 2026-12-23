import { Stage } from './scene.js';
import { Sound } from './synth.js';
import { Mic } from './mic.js';
import { Transport, Judge, sideOf } from './play.js';
import { BOLS, TAALS, canon, label, strokes, parse } from './bols.js';
import { LESSONS } from './lessons.js';

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], perf = () => performance.now() / 1000, clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ic = n => `<svg class="ic" aria-hidden="true"><use href="#i-${n}"/></svg>`, calm = matchMedia('(prefers-reduced-motion:reduce)').matches, small = matchMedia('(max-width:860px)');
const store = (() => { let d = {}; try { d = JSON.parse(localStorage.getItem('tabladabba') || '{}'); } catch { } d.stars ||= {}; return { d, save() { try { localStorage.setItem('tabladabba', JSON.stringify(d)); } catch { } } }; })();
const sound = new Sound(), tp = new Transport(sound), mic = new Mic(sound); sound.kit = store.d.kit || 'dabba';
let stage = null, act = {}, slots = {}, room = null, holdSilent = 0;

const KEYS = { f: 'ghe', d: 'ka', j: 'na', k: 'tin', l: 'te', ';': 'tun' }, KEYS_L = { j: 'ghe', k: 'ka', f: 'na', d: 'tin', s: 'te', a: 'tun' };
const keymap = () => store.d.lefty ? KEYS_L : KEYS, keyOf = st => Object.entries(keymap()).find(e => e[1] === st)?.[0].toUpperCase();
// lesson text is written for right-handers
const say = s => store.d.lefty ? s.replace(/\b(left|right)\b/gi, w => { const o = w.toLowerCase() === 'left' ? 'right' : 'left'; return w[0] < 'a' ? o[0].toUpperCase() + o.slice(1) : o; }) : s;

/* ---------- tokens ---------- */
function tok(sy, cls = '') {
  if (!sy) return `<i class="tok rest ${cls}">·</i>`; const s = strokes(sy), d = s.some(x => sideOf(x) === 'd'), b = s.some(x => sideOf(x) === 'b'), x = s.length === 1 && (s[0] === 'te' || s[0] === 'ka'), n = label(sy);
  return `<i class="tok ${s[0] === 'clap' ? 'd' : ''} ${d ? 'd' : ''} ${b ? 'b' : ''} ${x ? 'x' : ''} ${cls}" data-n="${n}"><span>${n}</span></i>`;
}
const beatsHtml = (beats, vib, marks) => { let i = 0; return (vib || [beats.length]).map((n, v) => `<span class="vib">${marks ? `<span class="mk">${{ X: 'Sam', 0: 'Wave' }[marks[v]] || 'Clap ' + marks[v]}</span>` : ''}${beats.slice(i, i += n).map((b, k) => b.map(s => tok(s, 'k' + (i - n + k))).join('')).join('')}</span>`).join(''); };
function wheel(key) {
  const T = TAALS[key], bs = parse(T.bols).beats, n = bs.length, R = 118, r = n > 10 ? 19 : 25; let o = '', k = 0;
  T.vib.forEach((v, vi) => { const a0 = (k - .5) / n * 6.2832, a1 = (k + v - .5) / n * 6.2832, P = (a, q) => `${(Math.sin(a) * q).toFixed(1)} ${(-Math.cos(a) * q).toFixed(1)}`; const m = T.marks[vi], am = (a0 + a1) / 2; o += `<path d="M${P(a0 + .05, 82)}A82 82 0 ${a1 - a0 > 3.15 ? 1 : 0} 1 ${P(a1 - .05, 82)}" fill="none" stroke="${m === '0' ? '#bfe6a4' : '#f6b51e'}" stroke-width="5" stroke-linecap="round" ${m === '0' ? 'stroke-dasharray="2 10"' : ''}/><text x="${Math.sin(am) * 56}" y="${-Math.cos(am) * 56 + 5}" fill="${m === '0' ? '#bfe6a4' : '#f6b51e'}" font-size="15" font-weight="650" text-anchor="middle">${m === '0' ? 'wave' : 'clap'}</text>`; k += v; });
  bs.forEach((b, i) => { const a = i / n * 6.2832, x = Math.sin(a) * R, y = -Math.cos(a) * R, s = strokes(b[0]), d = s.some(q => sideOf(q) === 'd'), l = s.some(q => sideOf(q) === 'b'); o += `<g class="wn k${i}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><circle r="${r}" fill="${l && !d ? '#d5174f' : '#fff'}"/>${l && d ? `<path d="M0 ${-r}A${r} ${r} 0 0 ${store.d.lefty ? 1 : 0} 0 ${r}Z" fill="#d5174f"/>` : ''}<rect x="${-r * .86}" y="-9" width="${r * 1.72}" height="18" rx="9" fill="#0b231b"/><text y="5" fill="#fff" font-size="13" font-weight="700" text-anchor="middle">${label(b[0])}</text></g>`; });
  return `<svg class="wheel" viewBox="-150 -150 300 300" role="img" aria-label="${T.name}: ${T.bols}"><circle r="${R}" fill="none" stroke="#ffffff2e" stroke-width="2"/>${o}<text y="6" fill="#fff" text-anchor="middle" font-size="24" font-weight="750">${T.name}</text></svg>`;
}
const mark = (root, k) => { $$('.now', root).forEach(e => e.classList.remove('now')); if (k != null) $$('.k' + k, root).forEach(e => { e.classList.add('now'); if (e.tagName === 'g' && !calm) e.animate([{ scale: 1 }, { scale: 1.3 }, { scale: 1 }], { duration: 260, easing: 'ease-out' }); }); };

/* ---------- playing ---------- */
const toStage = t => perf() + (t - sound.heard);
function strike(sts, src, ev) {
  // score from when the finger landed, not from when a busy phone got round to telling us
  const lag = ev?.timeStamp ? clamp((performance.now() - ev.timeStamp) / 1000, 0, .4) : 0;
  sound.unlock(); holdSilent = perf() + 7;
  sts = sts.map(s => s === 'te' && src === 'tap' && act.wantTun?.() ? 'tun' : s);
  for (const s of sts) sound.hit(s); navigator.vibrate?.(8);
  const both = sts.length > 1, sy = both ? (sts.includes('tin') ? 'dhin' : 'dha') : sts[0]; stage?.cue(sy, perf(), { soon: true, hands: true, glyph: !act.quiet });
  const t = sound.heard - lag; for (const s of sts) { $$(`.pad[data-st="${s}"]`).forEach(bump); act.hit?.({ side: sideOf(s), st: s, t, src }); }
  if (both) $$(`.pad[data-st="${sts.join('+')}"]`).forEach(bump);
}
const bump = e => { e.classList.add('hit'); clearTimeout(e._b); e._b = setTimeout(() => e.classList.remove('hit'), 130); };
function pads(sys) {
  const seen = new Set(), L = sys.filter(s => { const k = strokes(s).join('+'); if (!k || seen.has(k)) return false; seen.add(k); return true; });
  $('#pads').innerHTML = L.map(s => { const st = strokes(s), b = BOLS[canon(s)]; return `<button type="button" class="pad ${st[0] === 'clap' ? 'wide' : ''}" data-st="${st.join('+')}"><b>${label(s)}</b><span class="deva" lang="hi">${b.deva}</span><small>${st[0] === 'clap' ? 'space' : st.map(keyOf).reverse().join(' + ')}</small></button>`; }).join('');
}
const cue = (sy, t, o) => stage?.cue(sy, toStage(t), o);
function demo(beats, bpm, { loops = 1, root, onEnd, click = false } = {}) {
  tp.start({ beats, bpm, loops, click, onEnd: () => { mark(root); onEnd?.(); }, onNote: n => cue(n.sy, n.t), onBeat: b => later(b.t, () => mark(root, b.k)) });
}
const timers = new Set(); function later(t, f) { const id = setTimeout(() => { timers.delete(id); f(); }, Math.max(0, (t - sound.heard) * 1000)); timers.add(id); }
function hush() { tp.stop(); timers.forEach(clearTimeout); timers.clear(); stage?.clear(); }

/* ---------- lesson room ---------- */
function setRoom(on, cls = '') {
  hush(); act = {}; $('#room').hidden = !on; document.body.classList.toggle('in-room', on); $('#room').className = cls; $('#lane').hidden = true; call(''); stage?.zone([]); if (stage) stage.only = null; if (!on) sound.drone(false);
}
const call = (t, num) => { const c = $('#call'); c.textContent = t; c.classList.remove('go'); c.classList.toggle('num', !!num); if (t) { void c.offsetWidth; c.classList.add('go'); } };
const hands = (on, only) => { if (stage) { stage.p.hand.to = on ? 1 : 0; stage.only = only || null; } };
function openLesson(id, i = 0) {
  const L = LESSONS.find(l => l.id === id) || LESSONS[0]; room = { L, i }; setRoom(true); $('#rtitle').textContent = L.title; $('#handsbtn').hidden = false; document.title = `${L.title} | TablaDabba`; store.d.last = L.id; store.save(); step();
}
function dots() { const { L, i } = room; $('#rdots').innerHTML = L.steps.map((_, k) => `<i class="${k < i ? 'y' : k === i ? 'c' : ''}"></i>`).join(''); }
const paras = p => p.map(x => `<p>${say(x)}</p>`).join('');
function step() {
  hush(); const { L, i } = room, s = L.steps[i]; act = {}; $('#lane').hidden = true; call(''); stage?.build('play'); stage?.zone([]); if (stage) stage.only = null; dots(); if (!s) return finish();
  const P = $('#panel'); P.scrollTop = 0; const next = () => { room.i++; step(); };
  $('#room').classList.toggle('reading', s.t === 'read'); if (s.t === 'read') { hands(false); P.innerHTML = `<h2>${say(s.h)}</h2>${paras(s.p)}${wheel(s.wheel)}<div class="row"><button class="btn sm" id="nx">Makes sense</button><button class="btn sm ghost" id="ag">${ic('play')}Hear it</button></div>`; pads([]); $('#ag').onclick = () => { hands(true); demo(parse(TAALS[s.wheel].bols).beats, 100, { loops: 2, root: P }); }; }
  if (s.t === 'watch') {
    hands(true); const beats = s.pat ? parse(s.pat).beats : [[s.demo], [null], [s.demo], [null], [s.demo]], uniq = [...new Set(beats.flat().filter(Boolean))];
    P.innerHTML = `<h2>${say(s.h)}</h2>${s.pat ? `<div class="theka"><span class="vib">${beatsHtml(beats).replace(/<\/?span class="vib">/g, '')}</span></div>` : ''}${paras(s.p)}${s.demo ? `<p>Say it like ${BOLS[s.demo].say}.</p>` : ''}<div class="row"><button class="btn sm" id="nx">${L.steps[i + 1] ? 'My turn' : 'Finish'}</button><button class="btn sm ghost" id="ag">${ic('play')}Show me again</button></div>`;
    pads(uniq); const go = () => { hush(); hands(true, s.demo && strokes(s.demo).length === 1 ? sideOf(strokes(s.demo)[0]) : 0); if (s.demo) stage?.zone(strokes(s.demo)); demo(beats, s.pat ? s.bpm : 74, { loops: s.pat ? 3 : 1, root: P }); }; $('#ag').onclick = go; setTimeout(() => room?.L === L && room.i === i && act.id === s && go(), 450); act.id = s;
  }
  if (s.t === 'try') {
    hands(false); const want = strokes(s.bol); let n = 0, last = {}, wait; P.innerHTML = `<h2>${say(s.h)}</h2>${paras(s.p)}<div class="count" role="img" aria-label="Good hits">${'<i></i>'.repeat(s.n)}</div><p class="tip" id="tip" aria-live="polite"></p><div class="row"><button class="btn sm ghost" id="nx">Skip</button></div>`;
    pads(want.length > 1 ? [s.bol, ...want] : [s.bol]); $$('.pad').forEach(p => p.classList.toggle('want', p.dataset.st === want.join('+'))); stage?.zone(s.any ? (s.any === 'd' ? ['na', 'tin'] : ['ghe', 'ka']) : want);
    const tip = t => $('#tip').textContent = say(t), good = () => { if (n >= s.n) return; $$('.count i')[n++].classList.add('y'); tip(n === s.n ? 'That’s it.' : ['Yes.', 'Good.', 'Clean.', 'Again.'][n % 4]); if (n === s.n) { $('#nx').className = 'btn sm'; $('#nx').textContent = 'Next'; act.hit = null; setTimeout(() => room?.L === L && room.i === i && next(), 1100); } };
    act = { id: s, wantTun: () => want.includes('tun'), hit: h => {
      if (want.length === 1) { const ok = s.any ? h.side === s.any : h.st ? h.st === want[0] : h.side === sideOf(want[0]); return ok ? good() : tip(s.any || !h.st || h.side !== sideOf(want[0]) ? `That’s the ${h.side === 'd' ? 'small' : 'big'} one. Try the ${h.side === 'd' ? 'big' : 'small'} dabba.` : wrong(h.st, want[0])); }
      last[h.side] = h; clearTimeout(wait); const { d, b } = last; if (d && b && Math.abs(d.t - b.t) < .1) { last = {}; const okd = !d.st || want.includes(d.st), okb = !b.st || want.includes(b.st); return okd && okb ? good() : tip(wrong(okd ? b.st : d.st, okd ? 'ghe' : want[0])); }
      wait = setTimeout(() => { tip(d && b ? 'Close. Hit them at the same moment.' : `Only the ${h.side === 'd' ? 'right' : 'left'} hand came through. Both together.`); last = {}; }, 420);
    } };
  }
  if (s.t === 'play') practice(s, next);
  const nx = $('#nx'); if (nx) nx.onclick = next;
}
const wrong = (got, want) => ({ 'tin>na': 'That was Tin. Move out to the rim.', 'te>na': 'That was Te. Move out to the rim.', 'na>tin': 'That was Na. Come in from the rim a little.', 'te>tin': 'That was Te. Stay off the black circle.', 'na>te': 'That was Na. Land on the black circle.', 'tin>te': 'That was Tin. Land on the black circle.', 'ka>ghe': 'That was Ka. Stay off the black circle and bounce.', 'ghe>ka': 'That was Ghe. Go flat on the black circle.' }[got + '>' + want] || `That was ${BOLS[got].n}. You want ${BOLS[want].n}.`);

function practice(s, next) {
  const P = $('#panel'), { beats } = parse(s.pat), T = s.taal && TAALS[s.taal], vib = room.L.taal && TAALS[room.L.taal].bols === s.pat ? TAALS[room.L.taal].vib : null; let bpm = s.bpm; hands(false);
  const intro = () => {
    P.innerHTML = `<h2>${say(s.h)}</h2>${paras(s.p)}${s.clap ? '' : `<div class="theka">${beatsHtml(beats, vib || chunks(beats.length))}</div>`}<label class="sl"><span>Speed <b id="bv">${bpm}</b></span><input type="range" id="bpm" min="40" max="140" step="2" value="${bpm}" aria-label="Speed in beats per minute"></label><div class="row"><button class="btn sm" id="go">${ic('play')}Start</button><button class="btn sm ghost" id="nx">Skip</button>${s.clap ? '' : `<button class="btn sm ghost" id="ag">Hear it</button>`}</div>`;
    pads(beats.flat().filter(Boolean)); $('#bpm').oninput = e => { bpm = +e.target.value; $('#bv').textContent = bpm; }; $('#go').onclick = run; $('#nx').onclick = next; $('#ag') && ($('#ag').onclick = () => { hush(); hands(true); demo(beats, bpm, { root: P }); }); act = { id: s };
  };
  const run = () => {
    hush(); hands(handsOn); const count = beats.length === 3 || beats.length === 6 ? 3 : 4, lane = $('#lane'), live = mic.on && !s.clap;
    tp.start({ beats, bpm, loops: s.loops, countIn: count, click: !live, sound: false, onBeat: b => { if (b.i < 0) later(b.t, () => call(String(count + b.i + 1), true)); else later(b.t, () => { if (b.i === 0) call(''); mark(P, b.k); }); }, onNote: n => { if (handsOn) cue(n.sy, n.t, { glyph: false }); }, onEnd: done });
    const d = 60 / bpm, notes = [], N = beats.length * s.loops; let khali = -1; if (T) khali = T.vib.slice(0, T.marks.indexOf('0')).reduce((a, x) => a + x, 0);
    lane.hidden = false; lane.innerHTML = '<div class="goal"></div>'; const goal = $('.goal', lane), start = tp.start0 + count * d;
    const items = []; for (let i = 0; i < N; i++) { const b = beats[i % beats.length], k = i % beats.length; b.forEach((sy, j) => { const t = start + (i + j / b.length) * d, el = document.createElement('div'); el.innerHTML = tok(sy); const e = el.firstChild; if (!sy && T) { e.innerHTML = k === khali ? '<span>Wave</span>' : k + 1; if (k === khali) e.classList.add('wave'); } lane.append(e); const it = { sy, t, d, el: e }; items.push(it); if (sy) notes.push(it); }); }
    const J = new Judge(notes, { loose: s.loose, auto: live });
    act = { id: s, items, quiet: true, wantTun: () => J.near('d', sound.heard)?.need.includes('tun'),
      hit: h => { if (h.t < start - .3) return; { const r = h.src === 'mic' ? J.heard(h.side, h.t) : J.hit(h.side, h.st, h.t); if (!r) return; bump2(goal); if (r.full) { r.x.el.classList.add(r.right ? 'ok' : 'half'); r.x.done = true; } if (!r.right) call(h.st ? `${BOLS[h.st].n}? ${BOLS[r.want].n}` : 'Other dabba'); else if (r.full) call(live ? 'Got it' : Math.abs(r.dt) < .07 ? 'Spot on' : r.dt < 0 ? 'Early' : 'Late'); } },
      frame: () => { const W = lane.clientWidth, gx = W * .22, gap = (small.matches ? 74 : 104) / d, h = sound.heard; let zn = []; for (const it of items) { const x = gx + (it.t - h) * gap; if (x > -80 && x < W + 80) { it.el.style.transform = `translate(${x}px,0)`; it.el.style.visibility = ''; } else it.el.style.visibility = 'hidden'; if (it.sy && !it.done && !it.missed) { if (h > it.t + J.win + (J.auto ? J.off + .1 : 0)) { it.missed = true; it.el.classList.add('miss'); } else if (!zn.length && it.t - h < d * .8) zn = strokes(it.sy); } } const key = zn.join('+'); if (key !== act.zk) { act.zk = key; stage?.zone(zn); $$('.pad').forEach(p => p.classList.toggle('want', p.dataset.st === key)); } } };
    function done() {
      const r = J.score(); stage?.zone([]); $$('.pad.want').forEach(p => p.classList.remove('want')); lane.hidden = true; mark(P); room.best = Math.max(room.best || 0, r.stars); (room.scores ||= {})[room.i] = Math.max(room.scores?.[room.i] || 0, r.stars); if (r.stars > 1) stage?.pop();
      const lean = !live && Math.abs(r.lean) > .035 ? (r.lean < 0 ? 'You’re rushing a little. Breathe and wait for the ring.' : 'You’re a little behind. Start moving before the ring.') : '', head = ['Rough one. Slow it down.', 'You’ve got the shape of it.', 'Solid.', 'That was tight.'][r.stars];
      P.innerHTML = `<h2>${head}</h2><div class="res" role="img" aria-label="${r.stars} of 3 stars">${[1, 2, 3].map(k => `<svg class="ic ${k <= r.stars ? '' : 'n'}"><use href="#i-star"/></svg>`).join('')}</div><p><b>${r.on} of ${r.of}</b> on the beat${r.wrong ? `, ${r.wrong} in the wrong spot` : ''}.</p><p class="tip">${lean || (r.stars < 2 ? 'Drop the speed by ten and go again.' : r.stars === 3 ? 'Try it a bit faster, or move on.' : '')}</p><div class="row"><button class="btn sm ${r.stars ? '' : 'ghost'}" id="nx">${r.stars ? 'Next' : 'Move on anyway'}</button><button class="btn sm ${r.stars ? 'ghost' : ''}" id="slow">Slower</button><button class="btn sm ghost" id="again">Again</button></div>`;
      act = { id: s }; $('#nx').onclick = next; $('#again').onclick = run; $('#slow').onclick = () => { bpm = Math.max(40, bpm - 10); run(); };
    }
    P.innerHTML = `<h2>${say(s.h)}</h2>${s.clap ? paras(s.p) : `<div class="theka">${beatsHtml(beats, vib || chunks(beats.length))}</div>`}<p>${live ? 'Listening. The click stops after the count so I can hear you.' : small.matches ? '' : s.clap ? '' : `Hit each lid as it reaches the ring.`}</p><div class="row"><button class="btn sm ghost" id="st">${ic('stop')}Stop</button></div>`; $('#st').onclick = () => { hush(); lane.hidden = true; call(''); stage?.zone([]); intro(); };
  };
  intro();
}
const bump2 = e => { e.classList.add('bump'); setTimeout(() => e.classList.remove('bump'), 90); };
const chunks = n => n % 4 === 0 ? Array(n / 4).fill(4) : n % 3 === 0 ? Array(n / 3).fill(3) : [n];
function finish() {
  const P = $('#panel'), plays = room.L.steps.map((s, i) => s.t === 'play' ? i : -1).filter(i => i >= 0);
  if (!room.scores) { const L = room.L, nx = LESSONS[LESSONS.indexOf(L) + 1]; hands(false); pads([]); act = { free: 1 }; P.innerHTML = `<h2 id="fin">You skipped the playing</h2><p>Reading about it won’t train your hands. Try one round, even a messy one, and this lesson gets its stars.</p><div class="row"><button class="btn sm" id="redo">Play one round</button>${nx ? `<a class="btn sm ghost" href="#/lesson/${nx.id}">Next lesson</a>` : ''}<a class="btn sm ghost" href="#lessons">Menu</a></div>`; $('#redo').onclick = () => { room.i = plays[plays.length - 1]; step(); }; return; }
  const { L } = room, sc = Object.values(room.scores || {}), st = Math.max(1, sc.length ? Math.round(sc.reduce((a, b) => a + b, 0) / sc.length) : 1), k = LESSONS.indexOf(L), nx = LESSONS[k + 1]; store.d.stars[L.id] = Math.max(store.d.stars[L.id] || 0, st); store.save(); menu();
  hands(true); stage?.pop(); pads([]); const b = parse('dha tete dha tete dha').beats; setTimeout(() => room && !tp.playing && $('#fin') && demo(b, 150), 500);
  P.innerHTML = `<h2 id="fin">${nx ? 'Lesson done' : 'You finished the menu'}</h2><div class="res" role="img" aria-label="${st} of 3 stars">${[1, 2, 3].map(q => `<svg class="ic ${q <= st ? '' : 'n'}"><use href="#i-star"/></svg>`).join('')}</div>${nx ? `<p>Next up is <b>${nx.title}</b>. ${say(nx.line)}</p>` : '<p>That’s three taals and a kaida on two takeaway tubs. Now go and find a teacher and a real pair.</p>'}<div class="row">${nx ? `<a class="btn sm" href="#/lesson/${nx.id}">Next lesson</a>` : `<a class="btn sm" href="#/riyaaz">Go practise</a>`}${L.taal ? `<a class="btn sm ghost" href="#/riyaaz/${L.taal}">Loop ${TAALS[L.taal].name}</a>` : ''}<a class="btn sm ghost" href="#lessons">Menu</a></div>`; act = { free: 1 };
}
let handsOn = false;

/* ---------- riyaaz ---------- */
const own = { text: store.d.own || 'dha ge na ti na ka dhin na' };
function openRiyaaz(key = 'keherwa', text) {
  room = null; setRoom(true, 'riy'); $('#rtitle').textContent = 'Practice'; $('#rdots').innerHTML = ''; $('#handsbtn').hidden = true; document.title = 'Practice | TablaDabba'; stage?.build('play'); hands(true); act = { free: 1 };
  if (text) { own.text = text; key = 'own'; } if (key !== 'own' && !TAALS[key]) key = 'keherwa'; let bpm = store.d.bpm || 90, beats = [], click = false; const P = $('#panel'), T = TAALS[key];
  P.innerHTML = `<div class="tabs">${Object.entries(TAALS).map(([k, t]) => `<a class="chip" href="#/riyaaz/${k}" style="text-decoration:none" ${k === key ? 'aria-current="page" aria-pressed="true"' : ''}>${t.name}</a>`).join('')}<a class="chip" style="text-decoration:none" href="#/riyaaz/own" ${key === 'own' ? 'aria-current="page" aria-pressed="true"' : ''}>Type your own</a></div>
   ${T ? `<p>${T.note}</p>${wheel(key)}` : `<label class="sl" for="own"><span>Your bols</span></label><textarea id="own" spellcheck="false" autocapitalize="off" autocomplete="off">${own.text.replace(/</g, '&lt;')}</textarea><p>One word is one beat. Join bols to go faster, like <b>tete</b>. A dash is a rest.</p>`}
   <div class="row"><button class="btn sm" id="go">${ic('play')}<span>Play</span></button>${T ? '' : '<button class="btn sm ghost" id="share">Copy link</button>'}</div>
   <label class="sl"><span>Speed <b id="bv">${bpm}</b></span><input type="range" id="bpm" min="40" max="260" step="2" value="${bpm}" aria-label="Speed in beats per minute"></label>
   <div class="theka" id="th"></div><p class="tip" id="tip" aria-live="polite"></p>
   <div class="tabs"><button class="chip" id="drone" aria-pressed="${!!sound.dr}">Tanpura</button><button class="chip" id="clk" aria-pressed="false">Click</button><button class="chip" id="drums" aria-pressed="true">Dabbas</button></div>`;
  pads(['ghe', 'ka', 'na', 'tin', 'te', 'tun', 'dha', 'dhin']);
  const read = () => { const r = parse(T ? T.bols : own.text); beats = r.beats; $('#th').innerHTML = T ? '' : beatsHtml(beats, chunks2(beats.length)); $('#tip').textContent = r.bad.length ? `I don’t know “${r.bad[0]}”. Try dha, dhin, na, tin, tun, te, ghe or ka.` : beats.length ? '' : 'Type a few bols, like dha dhin na.'; $('#go').disabled = !beats.length; if (tp.playing) { if (beats.length) tp.beats = beats; else stop(); } }; read();
  let drums = true; const go = $('#go'), stop = () => { hush(); mark(P); go.innerHTML = `${ic('play')}<span>Play</span>`; }, start = () => { go.innerHTML = `${ic('stop')}<span>Stop</span>`; tp.start({ beats, bpm, click, sound: drums, onNote: n => cue(n.sy, n.t, { glyph: bpm < 170 }), onBeat: b => later(b.t, () => mark(P, b.k)) }); };
  go.onclick = () => tp.playing ? stop() : start(); act.toggle = go.onclick;
  $('#bpm').oninput = e => { bpm = +e.target.value; $('#bv').textContent = bpm; tp.bpm = bpm; store.d.bpm = bpm; store.save(); };
  const tg = (id, f) => $(id).onclick = e => { const v = e.currentTarget.getAttribute('aria-pressed') !== 'true'; e.currentTarget.setAttribute('aria-pressed', v); f(v); };
  tg('#drone', v => { sound.unlock(); sound.drone(v); }); tg('#clk', v => tp.click = click = v); tg('#drums', v => { tp.sound = drums = v; });
  if (!T) { $('#own').oninput = e => { own.text = store.d.own = e.target.value; store.save(); read(); }; $('#share').onclick = async e => { const u = `${location.origin}${location.pathname}#/riyaaz/own/${encodeURIComponent(own.text.trim())}`, b = e.currentTarget; try { await navigator.clipboard.writeText(u); b.textContent = 'Copied'; } catch { history.replaceState(null, '', u); b.textContent = 'Link is in the address bar'; } setTimeout(() => b.textContent = 'Copy link', 2200); }; }
}
const chunks2 = n => { const o = []; while (n > 0) { o.push(Math.min(4, n)); n -= 4; } return o; };

/* ---------- mic setup ---------- */
const dlg = $('#micdlg'); let micRun = 0;
function micUI() { $$('[data-mic]').forEach(b => { if (b.id === 'micbtn') { b.setAttribute('aria-pressed', mic.on && !!mic.cal); b.setAttribute('aria-label', mic.on ? 'Stop listening to real dabbas' : 'Use real dabbas'); } else $('span', b).textContent = mic.on ? 'Stop listening' : 'Set up listening'; }); }
function micOpen() {
  if (mic.on) { mic.stop(); micUI(); return; } hush(); const run = ++micRun, set = (h, b, r) => { $('#mdh').textContent = h; $('#mdb').innerHTML = b; $('#mdr').innerHTML = r; $$('[data-x]', dlg).forEach(x => x.onclick = () => dlg.close()); }; dlg.showModal(); const close = '<button class="btn sm ghost" data-x>Cancel</button>';
  set('Let the page hear you', '<p>Your browser will ask for the microphone. Sound is checked on this device and never uploaded.</p><p>Find a quiet spot and put the phone close to both dabbas.</p>', `<button class="btn sm" id="mok">Turn on the mic</button>${close}`);
  $('#mok').onclick = async () => {
    try { await mic.start(); } catch (e) { set('No microphone yet', `<p>${e.message === 'nomic' ? 'This browser can’t use a microphone here. Try Chrome or Safari.' : 'The microphone is blocked or missing. Allow it in your browser’s site settings, then try again.'}</p><p>You can still play every lesson by tapping the screen or using keys.</p>`, '<button class="btn sm" data-x>OK</button>'); return; }
    if (run !== micRun || !dlg.open) { mic.stop(); return; } mic.cal = null; mic.min = 0;
    const ask = async (name, how) => { set(`Hit the ${name} dabba four times`, `<p>${how}</p><div class="count">${'<i></i>'.repeat(4)}</div><div class="meter"><i></i></div>`, close); const m = $('.meter i', dlg), id = setInterval(() => m.style.scale = `${clamp(mic.level * 6)} 1`, 40); const r = await mic.learn(4, n => $$('.count i', dlg)[n - 1]?.classList.add('y')); clearInterval(id); await new Promise(q => setTimeout(q, 500)); return r; };
    const d = await ask('small', 'Play Na, about one hit a second. Leave the big one alone.'), b = await ask('big', 'Play Ghe, the bouncy one.'); if (run !== micRun) return; const sep = mic.setCal(d, b); mic.blind = sep < .22;
    mic.onhit = h => { if (tp.playing && tp.sound) return; const sides = mic.blind ? ['any'] : h.side === 'both' ? ['d', 'b'] : [h.side], t = h.t - (sound.now - sound.heard) - .012; stage?.cue(mic.blind || sides[1] ? 'dha' : sides[0] === 'd' ? 'na' : 'ghe', perf(), { soon: true, glyph: false }); if (act.items) act.hit({ side: mic.blind ? 'any' : h.side, st: null, t, src: 'mic' }); else for (const s of sides) act.hit?.({ side: s, st: null, t, src: 'mic' }); };
    micUI(); set(mic.blind ? 'I can hear you, just about' : 'Got it', mic.blind ? '<p>Your two dabbas sound very alike, so I’ll score your timing only. A looser balloon or a bigger dabba will help.</p>' : '<p>I can tell them apart. Play along in any lesson and I’ll score your timing.</p>', `<button class="btn sm" id="mgo">${room ? 'Back to the lesson' : 'Start a lesson'}</button>`); $('#mgo').onclick = () => { dlg.close(); if (!room) location.hash = `#/lesson/${nextLesson().id}`; };
  };
}
dlg.addEventListener('close', () => { micRun++; if (mic.on && !mic.cal) mic.stop(); micUI(); });

/* ---------- home ---------- */
const nextLesson = () => LESSONS.find(l => !store.d.stars[l.id]) || LESSONS[0];
const LID = { hello: 'dha', na: 'na', 'ghe-ka': 'ghe', dha: 'dha', 'tin-te': 'te', taal: 'na', dadra: 'dhin', keherwa: 'ka', teental: 'dha', kaida: 'te' };
function lidSvg(id) { const s = strokes(LID[id]), d = s.some(x => sideOf(x) === 'd'), b = s.some(x => sideOf(x) === 'b'); return `<svg class="lid" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" fill="${b && !d ? '#d5174f' : '#fff'}" stroke="#0b231b" stroke-width="2"/>${b && d ? '<path d="M24 3A21 21 0 0 0 24 45Z" fill="#d5174f"/>' : ''}<circle cx="24" cy="24" r="17.5" fill="none" stroke="#0b231b" stroke-opacity=".3" stroke-width="1.5"/><circle cx="24" cy="24" r="8.500" fill="#14181a"/></svg>`; }
function menu() {
  const g = {}; LESSONS.forEach(l => (g[l.menu] ||= []).push(l));
  $('#menulist').innerHTML = Object.entries(g).map(([m, ls]) => `<div class="course"><h3>${m}</h3><div>${ls.map(l => { const s = store.d.stars[l.id]; return `<a class="dish" href="#/lesson/${l.id}">${lidSvg(l.id)}<span><b>${l.title}</b><span class="l">${say(l.line)}</span></span><span class="heat" role="img" aria-label="Heat ${l.heat} of 3">${[1, 2, 3].map(k => `<i class="${k <= l.heat ? 'y' : ''}">${ic('chilli')}</i>`).join('')}</span><span class="m">${s ? `<span class="stars" role="img" aria-label="${s} of 3 stars">${[1, 2, 3].map(k => `<svg class="ic ${k <= s ? '' : 'n'}"><use href="#i-star"/></svg>`).join('')}</span>` : l.mins + ' min'}</span></a>`; }).join('')}</div></div>`).join('');
  const n = Object.keys(store.d.stars).length, nx = nextLesson(); if (n) { $('#progress').innerHTML = n >= LESSONS.length ? 'All ten done. Come back for more stars.' : `${n} of ${LESSONS.length} done. Next: <a href="#/lesson/${nx.id}">${nx.title}</a>.`; const c = $('#cta'); c.href = `#/lesson/${nx.id}`; c.textContent = n >= LESSONS.length ? 'Play again' : `Continue: ${nx.title}`; }
}
function taalList() {
  $('#taallist').innerHTML = Object.entries(TAALS).map(([k, t]) => `<a class="taal" href="#/riyaaz/${k}"><span><b>${t.name}</b><span>${parse(t.bols).beats.length} beats</span></span><span class="toks">${beatsHtml(parse(t.bols).beats, t.vib)}</span><p>${t.note}</p></a>`).join('') + `<a class="taal" href="#/riyaaz/own"><span><b>Type your own</b><span>Text in, tabla out</span></span><span class="toks">${beatsHtml(parse('dha tete dha tete dha dha tun na').beats, [8])}</span><p>Write bols, hear them, send the link to a friend.</p></a>`;
  $('#legend').innerHTML = [['na', 'Small dabba'], ['ghe', 'Big dabba'], ['dha', 'Both together'], ['te', 'Closed, no ring']].map(([s, n]) => `<div>${tok(s).replace(/<span>.*?<\/span>/, '').replace(/data-n="\w+"/, 'data-n=""').replace('d b', 'd b')}${n}</div>`).join('');
}
const VIDS = ['build', 'bols', 'groove'];
$('#reel').onclick = e => { const b = e.target.closest('button'); if (!b) return; $$('#reel button').forEach(x => x.setAttribute('aria-pressed', x === b)); const v = $('#vid'); v.poster = `assets/video/${b.dataset.v}.jpg`; v.src = `assets/video/${b.dataset.v}.mp4`; v.play().catch(() => { }); };
$('#vid').addEventListener('play', () => stopHear());
let hearing = false; const hearBtn = $('#hear'); function stopHear() { if (hearing) { hearing = false; hush(); hearBtn.innerHTML = `${ic('play')}<span>Hear it play</span>`; holdSilent = perf() + 2; } }
hearBtn.onclick = () => { if (hearing) return stopHear(); hush(); hearing = true; hearBtn.innerHTML = `${ic('stop')}<span>Stop</span>`; tp.start({ beats: parse('dha ge na ti na ka dhin na dha ge nana ti na ka dhin tete').beats, bpm: 168, onNote: n => cue(n.sy, n.t) }); };
let silentT = 0, silentI = 0; const GR = parse('dha ge na ti na ka dhin na').beats;
function silent(now) { if (calm || hearing || tp.playing || now < holdSilent || document.hidden) { silentT = 0; return; } if (!silentT) { silentT = now + .8; silentI = 0; } while (silentT < now + .5) { stage.cue(GR[silentI % 8][0], silentT, { vel: .8 }); silentT += .52; silentI++; } }

/* ---------- input ---------- */
document.addEventListener('pointerdown', e => {
  const p = e.target.closest?.('.pad'); if (p) { e.preventDefault(); return strike(p.dataset.st.split('+'), 'pad', e); }
  const s = e.target.closest?.('.slot'); if (s && stage) { const st = stage.pick(e.clientX, e.clientY); if (st) { if (s.dataset.slot === 'room') e.preventDefault(); strike([st], 'tap', e); } }
});
$('#pads').addEventListener('click', e => { const p = e.target.closest('.pad'); if (p && e.detail === 0) strike(p.dataset.st.split('+'), 'pad'); });
document.addEventListener('touchmove', e => { if (e.target.closest?.('[data-slot=room],.pad')) e.preventDefault(); }, { passive: false });
addEventListener('keydown', e => {
  if (e.repeat || e.metaKey || e.ctrlKey || e.altKey || dlg.open || /TEXTAREA|SELECT/.test(e.target.tagName)) return; const k = e.key.toLowerCase(), st = keymap()[k];
  if (st) { strike([st], 'key', e); return; }
  if (k === ' ' && room && $('.pad[data-st=clap]')) { e.preventDefault(); strike(['clap'], 'key', e); } else if (k === ' ' && act.toggle && !/BUTTON|A|INPUT/.test(e.target.tagName)) { e.preventDefault(); act.toggle(); }
});
$('#kit').onclick = () => { sound.kit = store.d.kit = sound.kit === 'dabba' ? 'tabla' : 'dabba'; store.save(); kitUI(); sound.unlock(); if (!tp.playing) { sound.hit('na'); sound.hit('ghe'); stage?.cue('dha', perf(), { soon: true }); } }; const kitUI = () => { $('#kit').textContent = sound.kit === 'dabba' ? 'Dabba sound' : 'Tabla sound'; };
$('#handsbtn').onclick = e => { handsOn = !handsOn; e.currentTarget.setAttribute('aria-pressed', handsOn); hands(handsOn); };
$$('[data-mic]').forEach(b => b.onclick = micOpen);
const lefty = $('#lefty'); lefty.checked = !!store.d.lefty; const applyLefty = () => { if (stage) stage.lefty = !!store.d.lefty; document.body.classList.toggle('lefty', !!store.d.lefty); }; lefty.onchange = () => { store.d.lefty = lefty.checked; store.save(); applyLefty(); menu(); };

/* ---------- routes ---------- */
let was = null, scrollY0 = 0;
function route() {
  const h = decodeURI(location.hash), m = h.match(/^#\/(lesson|riyaaz)\/?([\w-]*)\/?(.*)$/); if (!was || was === 'home') scrollY0 = scrollY; stopHear();
  if (m) { was = m[1]; if (m[1] === 'lesson') openLesson(m[2]); else { let tx = m[3]; try { tx = decodeURIComponent(tx); } catch { } openRiyaaz(m[2] || undefined, tx.slice(0, 600)); } scrollTo(0, 0); return; }
  const back = was && was !== 'home'; was = 'home'; room = null; setRoom(false); document.title = 'TablaDabba: learn tabla on takeaway dabbas'; holdSilent = 0; view.snap = true;
  if (back) { const id = h.slice(1); const el = id && !id.startsWith('/') && document.getElementById(id); document.documentElement.style.scrollBehavior = 'auto'; el ? el.scrollIntoView() : scrollTo(0, h === '#/' ? 0 : scrollY0); document.documentElement.style.scrollBehavior = ''; }
}
addEventListener('hashchange', route);

/* ---------- frame ---------- */
const cv = $('#stage'), bg = $('#bg'), view = { snap: true }; let dpr = Math.min(devicePixelRatio || 1, small.matches ? 2 : 1.75), last = 0, slow = 0, size = '';
$$('[data-slot]').forEach(s => slots[s.dataset.slot] = s); const stepsEl = $$('.step'), buildEl = $('.build');
const rect = el => { const r = el.getBoundingClientRect(), W = cv.clientWidth, H = cv.clientHeight; return { cx: (r.left + r.width / 2) / W, cy: (r.top + r.height / 2) / H, cw: r.width / W, ch: r.height / H }; }, mix = (a, b, m) => a + (b - a) * m, ez = x => x * x * (3 - 2 * x);
const GREEN = [15, 61, 46], HALDI = [246, 181, 30];
function frame(ms) {
  requestAnimationFrame(frame); const now = ms / 1000, dt = now - last; last = now; if (document.hidden) return; act.frame?.(); scope(now); if (!stage) return;
  const W = cv.clientWidth, H = cv.clientHeight, key = W + 'x' + H + '@' + dpr; if (key !== size) { size = key; stage.size(W, H, dpr); }
  let vis = true, r, look;
  if (was === 'home') {
    const by = buildEl.getBoundingClientRect(), m = ez(clamp(1 - by.top / H)), a = rect(slots.hero), b = rect(slots.build); r = {}; for (const k in a) r[k] = mix(a[k], b[k], m); vis = by.bottom > 0;
    const c = GREEN.map((v, i) => Math.round(mix(v, HALDI[i], m))); const cs = `rgb(${c})`; if (bg._c !== cs) bg.style.background = bg._c = cs;
    let on = null, best = 1e9; for (const s of stepsEl) { const q = s.getBoundingClientRect(), d = Math.abs(q.top + q.height / 2 - H / 2); if (d < best) { best = d; on = s; } } const inB = m > .45; for (const s of stepsEl) s.classList.toggle('on', s === on && inB); stage.build(inB ? on.dataset.build : 'full');
    const st = inB ? on.dataset.build : '', wide = r.cw * W / (r.ch * H) > 1; if (!inB) { look = { az: Math.sin(now * .25) * .08, el: .6, W: 5.0, Hh: 3.5, y: .82 }; silent(now); } else look = { az: { save: -.25, wash: .2, lid: .42, balloon: -.36, circle: 0, towel: .25, play: 0 }[st] + Math.sin(now * .3) * .05, el: { circle: .95, play: .8 }[st] || .56, W: 5.5, Hh: 4.0, y: st === 'save' || st === 'wash' ? 1.0 : .85 };
  } else { r = rect(slots.room); const cs = 'rgb(15,61,46)'; if (bg._c !== cs) bg.style.background = bg._c = cs; look = { az: 0, el: .92, W: small.matches ? 5.15 : 4.75, Hh: 3.5, y: .92 }; }
  if (view.snap) { stage.look({ ...r, ...look }, true); view.snap = false; } else { Object.assign(stage.view, r); stage.look({ ...r, ...look }); }
  if (cv.style.visibility !== (vis ? '' : 'hidden')) cv.style.visibility = vis ? '' : 'hidden'; if (!vis) return;
  stage.update(perf(), dt); stage.render(); slow = slow * .95 + dt * .05; if (slow > .034 && dpr > .75 && now > 3) { dpr = Math.max(.75, dpr * .8); slow = .016; }
}
// two decaying waves: the big dabba is slow and wide, the small one quick and tight
const sc = $('#scope'), sx = sc.getContext('2d'); function scope(now) {
  if (was !== 'home') return; const r = sc.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return; const D = Math.min(2, devicePixelRatio), w = sc.width = r.width * D, h = sc.height = r.height * D, u = calm ? .25 : (now % 2.4), lv = mic.on ? clamp(mic.level * 8) : 1; sx.lineJoin = 'round'; sx.lineWidth = 5 * D;
  [['#ffd0dd', .3, 7, 2.6, u], ['#fff', .72, 24, 6, (u + 1.2) % 2.4]].forEach(([c, y, f, dec, q]) => { sx.strokeStyle = c; sx.beginPath(); for (let i = 0; i <= 260; i++) { const p = i / 260, a = p < q * 1.6 ? Math.exp(-p * dec) * Math.exp(-Math.max(0, q - .5) * 1.8) : 0; const Y = h * y + Math.sin(p * f * 6.283 - now * 0) * a * h * .2 * lv; i ? sx.lineTo(p * w, Y) : sx.moveTo(0, Y); } sx.stroke(); });
  sx.fillStyle = '#fff'; sx.font = `650 ${15 * D}px Anek`; sx.fillText('Big dabba', 0, h * .08); sx.fillText('Small dabba', 0, h * .52);
}

(async () => {
  menu(); taalList(); kitUI(); micUI(); was = null; const deep = /^#\//.test(location.hash) && location.hash !== '#/'; if (!deep) was = 'home'; $('#herohint').textContent = matchMedia('(hover:hover)').matches ? 'Click the dabbas, or press F and J.' : 'Tap the dabbas. They work.';
  requestAnimationFrame(frame);
  try { await document.fonts.load('700 20px "Anek Devanagari"', 'धा').catch(() => { }); const s = new Stage(cv); s.build('full', true); s.p.hand.x = 0; await s.loadHands('assets/hand.bin'); stage = s; applyLefty(); } catch (e) { console.info('3D is off:', e.message); document.body.classList.add('no3d'); $('#herohint').textContent = 'Your browser can’t draw the 3D dabbas, but every lesson still works with the buttons and keys.'; }
  if (deep) route(); holdSilent = perf() + 1.2; document.body.dataset.ready = 1;
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => { });
})();
if (/[?&]test/.test(location.search)) window.__td = { sound, tp, mic, get stage() { return stage; }, get act() { return act; }, get room() { return room; }, strike, Judge, parse, LESSONS, TAALS };
