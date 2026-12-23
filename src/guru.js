// Guru mode: the camera watches your fingers, the mic hears the stroke, and together they coach you.
import { FilesetResolver, HandLandmarker } from '@mediapipe/tasks-vision';
import { Ear, listen, room, loadEar } from './ear.js';
import { Eye, loadEye, NEED, DRUM } from './eye.js';
import { verdict, loadJudge, tip as tipFor, LAMPS } from './judge.js';
import { PAIRS, WORDS, ECHO, TIMED, mixed, phrase, note, weak } from './sets.js';
import { BOLS, TAALS, canon, label, parse } from './bols.js';
const TEACH = ['na', 'tin', 'tun', 'te', 'ghe', 'ka'], EIGHT = [...TEACH, 'dha', 'dhin'], BONES = [[0, 1, 2, 3, 4], [0, 5, 6, 7, 8], [5, 9, 10, 11, 12], [9, 13, 14, 15, 16], [13, 17, 18, 19, 20], [0, 17]], base = { ta: 'na', ti: 'te', ge: 'ghe', kat: 'ka', re: 'te', ki: 'ka', tu: 'tun' }, bolOf = s => base[s] || canon(s), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
let tracker = null, engine = 'GPU';
async function loadTracker(force) {
  if (tracker && !force) return tracker; const files = await FilesetResolver.forVisionTasks('assets/vision'), make = d => HandLandmarker.createFromOptions(files, { baseOptions: { modelAssetPath: 'assets/vision/hand_landmarker.task', delegate: d }, runningMode: 'VIDEO', numHands: 2, minHandDetectionConfidence: .45, minHandPresenceConfidence: .45, minTrackingConfidence: .45 });
  if (force) { const t = await make(force); tracker?.close(); engine = force; return tracker = t; }
  try { tracker = await make('GPU'); } catch { tracker = await make('CPU'); engine = 'CPU'; } return tracker;
}
export function openGuru(K) {
  const { $, $$, ic, say, sound, mic, store, stage, demo, hands, tok } = K, P = $('#panel'), cam = $('#cam'), v = $('#camv'), o = $('#camo'), g = o.getContext('2d'), perf = () => performance.now() / 1000, wait = (f, ms) => setTimeout(() => alive && f(), ms);
  let alive = true, facing = store.d.face || 'user', stream = null, eye = null, ear = Ear.load(store.d.ear), mode = 'start', drag = null, flash = null, seen = 0, mute = 0, fps = 0, want = null, lastT = -1, cost = 0, runs = 0, swapping = false, beat = null, turn = 0; const thumbs = [], pool = [], lefty = !!store.d.lefty;
  const G = { get eye() { return eye; }, get ear() { return ear; }, get mode() { return mode; }, get want() { return want; }, get fps() { return fps; }, get cost() { return cost; }, get engine() { return engine; }, get beat() { return beat; }, log: [], onhit: null, feedHands: null };
  cam.hidden = false; $('#lane').hidden = true;
  const mirror = () => facing === 'user', tell = (id, t) => { const e = $(id); if (e) e.innerHTML = say(t); };
  const box = () => { const W = o.clientWidth, H = o.clientHeight, vw = v.videoWidth || 4, vh = v.videoHeight || 3, s = Math.max(W / vw, H / vh); return { W, H, s, x: (W - vw * s) / 2, y: (H - vh * s) / 2, vw, vh }; };
  const toS = (p, b) => { let x = b.x + p[0] * b.vw * b.s; if (mirror()) x = b.W - x; return [x, b.y + p[1] * b.vh * b.s]; }, toV = (x, y, b) => { if (mirror()) x = b.W - x; return [(x - b.x) / b.s / b.vw, (y - b.y) / b.s / b.vh]; };
  // every new panel ends whatever the last one was doing
  const panel = (h, body, row = '') => { turn++; stopReplay(); beat = null; $('#room').classList.toggle('fitting', mode === 'fit' || mode === 'touch'); P.innerHTML = `<h2>${h}</h2>${body}${row ? `<div class="row">${row}</div>` : ''}`; P.scrollTop = 0; };
  const btn = (id, t, ghost) => `<button class="btn sm ${ghost ? 'ghost' : ''}" id="${id}">${t}</button>`, on = (id, f) => { const e = $(id); if (e) e.onclick = f; };
  const deva = b => `<span class="deva" lang="hi">${BOLS[b].deva}</span>`;

  /* ---- 1. start ---- */
  function start(msg) {
    mode = 'start'; hands(true); panel('Let the guru watch', `${msg ? `<p class="tip">${msg}</p>` : `<p>Your camera follows your fingers and the mic hears each stroke. I’ll tell you which bol you really played and what to fix.</p>`}<ol class="how"><li>Sit at your dabbas. Prop the phone up in front of them, about a forearm away.</li><li>Raise it so it looks <b>down</b> at the drumheads. If you can see the whole black circle on both, it’s high enough.</li><li>Light on your hands, volume low.</li></ol><p class="small">Nothing is recorded or uploaded. It all runs on this device. First time needs an 18 MB download.</p>`, btn('gcam', 'Use camera and mic') + btn('gsnd', 'Sound only', 1));
    on('#gcam', () => boot(true)); on('#gsnd', () => boot(false));
  }
  async function boot(useCam) {
    panel('Getting ready', '<p id="ld">Waiting for permission…</p>'); sound.unlock();
    try { await mic.start(); } catch { return alive && start('The microphone is blocked. Allow it in your browser’s site settings, then try again.'); }
    if (!alive) return mic.stop();
    try { await Promise.all([loadEar(), loadJudge()]); } catch { return alive && start('Part of the guru didn’t download. Check your connection and try again.'); }
    if (useCam) {
      try { await openCam(); } catch { return alive && start('The camera is blocked or busy. Allow it in site settings, or go with sound only.'); }
      tell('#ld', 'Loading the hand tracker. The first time takes a little while.'); try { await Promise.all([loadTracker(), loadEye()]); } catch (e) { console.info('tracker', e); closeCam(); return alive && start('The hand tracker couldn’t load on this browser. Sound only still works.'); }
      if (!alive) return; eye = new Eye((v.videoWidth || 4) / (v.videoHeight || 3)); eye.flip = lefty ? -1 : 1; const s = store.d.eye?.[facing]; if (s?.ring) eye.restore(s); else if (lefty) [eye.ring.d.cx, eye.ring.b.cx] = [.7, .3];
      loop(); fit();
    } else { cam.classList.add('off'); ear.taught.length >= 5 ? ready() : teach(); }
    if (alive) mic.coach = hit;
  }
  async function openCam() { closeCam(); stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: facing, width: { ideal: 640 }, height: { ideal: 480 }, frameRate: { ideal: 30, max: 60 } } }); v.srcObject = stream; cam.classList.remove('off'); cam.classList.toggle('mir', mirror()); await v.play(); }
  function closeCam() { stream?.getTracks().forEach(t => t.stop()); stream = null; v.srcObject = null; }

  /* ---- frames ---- */
  function loop() {
    if (!alive || !stream) return; const next = () => v.requestVideoFrameCallback ? v.requestVideoFrameCallback(tick) : requestAnimationFrame(() => tick(0, null)); let n0 = perf();
    const tick = (now, meta) => {
      if (!alive || !stream) return; next(); if (v.readyState < 2) return; const t = meta?.captureTime ? meta.captureTime / 1000 : perf() - .045, id = Math.max(lastT + 1, Math.round(performance.now())); lastT = id; let H = [];
      if (swapping) return; const c0 = perf(); if (G.feedHands) H = G.feedHands(t); else try { const r = tracker.detectForVideo(v, id); H = r.landmarks.map((l, i) => ({ l: l.map(p => [p.x, p.y, p.z]), w: r.worldLandmarks[i].map(p => [p.x, p.y, p.z]) })); } catch { }
      cost = runs++ ? cost * .85 + (perf() - c0) * .15 : 0; if (runs === 14 && cost > .075 && engine === 'GPU') { swapping = true; loadTracker('CPU').catch(() => { }).finally(() => { swapping = false; }); }
      eye.add(t, H); seen = seen * .9 + H.length * .1; const n = perf(); fps = fps * .92 + .08 / Math.max(.001, n - n0); n0 = n;
      const c = thumbs.length < 18 ? document.createElement('canvas') : thumbs.shift().c, w = eye.ar >= 1 ? 340 : 255; if (c.width !== w) { c.width = w; c.height = Math.round(w / eye.ar); } c.getContext('2d').drawImage(v, 0, 0, c.width, c.height); thumbs.push({ t, c, H }); draw(H);
    }; next();
  }
  function skeleton(x, H, f, w) { for (const h of H) { x.lineCap = x.lineJoin = 'round'; for (const [c, q] of [['#0b231bcc', w * 2.1], ['#ffffff', w]]) { x.strokeStyle = c; x.lineWidth = q; for (const b of BONES) { x.beginPath(); b.forEach((i, k) => { const p = f(h.l[i]); k ? x.lineTo(...p) : x.moveTo(...p); }); x.stroke(); } } for (const i of [8, 12, 16]) { const p = f(h.l[i]); x.beginPath(); x.arc(p[0], p[1], w * 2, 0, 7); x.fillStyle = '#f6b51e'; x.fill(); } } }
  const ell = (x, id, k, b) => { const r = eye.ring[id], c = toS([r.cx, r.cy], b); x.beginPath(); x.ellipse(c[0], c[1], r.rx * b.vw * b.s * k, r.ry * b.vh * b.s * k, 0, 0, 7); return c; };
  const band = (id, a, z, b) => { const c = ell(g, id, z, b), r = eye.ring[id]; if (a) { g.moveTo(c[0] + r.rx * b.vw * b.s * a, c[1]); g.ellipse(c[0], c[1], r.rx * b.vw * b.s * a, r.ry * b.vh * b.s * a, 0, 0, 7); } g.fill('evenodd'); };
  function draw(H) {
    const b = box(), D = Math.min(2, devicePixelRatio || 1); if (o.width !== Math.round(b.W * D)) { o.width = Math.round(b.W * D); o.height = Math.round(b.H * D); } g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, b.W, b.H); const need = want ? NEED[want] : [];
    for (const id of ['d', 'b']) {
      const p = need.find(q => DRUM[q] === id); if (p && (mode === 'play' && !beat || mode === 'teach')) { g.fillStyle = '#f6b51e66'; p === 'na' ? band(id, .72, 1.05, b) : p === 'tin' ? band(id, .4, .76, b) : band(id, 0, p === 'ghe' ? 1 : p === 'ka' ? .7 : .4, b); }
      g.lineWidth = mode === 'fit' ? 4 : 2.5; g.strokeStyle = '#0b231b99'; ell(g, id, 1, b); g.stroke(); g.strokeStyle = id === 'd' ? '#ffffff' : '#ff5d8d'; g.lineWidth -= 1.2; ell(g, id, 1, b); g.stroke(); if (mode !== 'fit') { g.setLineDash([4, 6]); ell(g, id, .4, b); g.stroke(); g.setLineDash([]); }
      if (mode === 'fit') { const c = ell(g, id, 1, b); g.font = '700 17px Anek'; g.textAlign = 'center'; g.fillStyle = '#0b231bcc'; g.beginPath(); g.roundRect(c[0] - 34, c[1] - 15, 68, 30, 15); g.fill(); g.fillStyle = '#fff'; g.fillText(id === 'd' ? 'Small' : 'Big', c[0], c[1] + 6); for (const q of grips(id, b)) { g.beginPath(); g.arc(q[0], q[1], 11, 0, 7); g.fillStyle = '#f6b51e'; g.fill(); g.strokeStyle = '#0b231b'; g.lineWidth = 2; g.stroke(); } }
    }
    // playing in time: a ring closes in on the dabba and touches it on the beat
    if (beat) for (const it of beat.items) { const u = it.t - perf(); if (it.r || u < -.12 || u > beat.lead) continue; for (const q of NEED[it.b]) { const id = DRUM[q]; g.globalAlpha = Math.min(1, (beat.lead - u) / beat.lead * 1.6); g.lineWidth = u < .04 ? 9 : 5; g.strokeStyle = /te|ka/.test(q) ? '#bfe6a4' : '#f6b51e'; const c = ell(g, id, 1 + Math.max(0, u) / beat.lead * 1.5, b); g.stroke(); if (it === beat.next) { g.font = '700 26px Anek'; g.textAlign = 'center'; g.lineWidth = 6; g.strokeStyle = '#0b231bcc'; g.strokeText(BOLS[q].n, c[0], c[1] + 9); g.fillStyle = '#fff'; g.fillText(BOLS[q].n, c[0], c[1] + 9); } } g.globalAlpha = 1; }
    if (mode === 'touch') for (const id of ['d', 'b']) { const c = toS([eye.ring[id].cx, eye.ring[id].cy], b); g.beginPath(); g.arc(c[0], c[1], 12 + Math.sin(perf() * 5) * 4, 0, 7); g.fillStyle = '#f6b51e'; g.fill(); }
    skeleton(g, H, p => toS(p, b), 3); if (flash && perf() - flash.t < .5) { g.strokeStyle = flash.c; g.globalAlpha = 1 - (perf() - flash.t) * 2; g.lineWidth = 10; for (const id of flash.ids) { ell(g, id, 1.08 + (perf() - flash.t) * .4, b); g.stroke(); } g.globalAlpha = 1; }
  }

  /* ---- 2. fit the rings ---- */
  const grips = (id, b) => { const r = eye.ring[id], c = toS([r.cx, r.cy], b); return [[c[0] + r.rx * b.vw * b.s, c[1]], [c[0], c[1] + r.ry * b.vh * b.s]]; };
  const angle = () => { const a = Math.round(eye.tilt()); return a < 34 ? `<b>Too low.</b> Raise the phone until it looks down at the heads, then fit the rings again.` : a > 78 ? 'Straight above works, but lower it a little and I’ll see your fingers lift.' : 'Good camera height.'; };
  function fit() {
    mode = 'fit'; want = null; hands(true); panel('Put the rings on your dabbas', `<p>Drag each ring onto a dabba’s head. Pull the yellow dots until the ring sits on the rim.</p><p class="tip" id="tip" aria-live="polite">${angle()}</p>`, btn('gfit', 'They fit') + btn('gflip', facing === 'user' ? 'Use back camera' : 'Use front camera', 1));
    on('#gfit', touch); on('#gflip', async () => { const old = facing; facing = facing === 'user' ? 'environment' : 'user'; try { await openCam(); store.d.face = facing; store.save(); eye.ar = v.videoWidth / v.videoHeight; const s = store.d.eye?.[facing]; if (s?.ring) eye.restore(s); } catch { facing = old; await openCam().catch(() => { }); } loop(); fit(); });
  }
  o.onpointerdown = e => { if (mode !== 'fit') return; const b = box(), r = o.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; let bd = 34; drag = null; for (const id of ['d', 'b']) grips(id, b).forEach((q, k) => { const d = Math.hypot(q[0] - x, q[1] - y); if (d < bd) { bd = d; drag = { id, k }; } }); if (!drag) { const p = toV(x, y, b); let m = 1.25; for (const id of ['d', 'b']) { const d = Math.hypot(...eye.disc(id, p)); if (d < m) { m = d; drag = { id, k: -1, dx: p[0] - eye.ring[id].cx, dy: p[1] - eye.ring[id].cy }; } } } if (drag) { o.setPointerCapture(e.pointerId); e.preventDefault(); } };
  o.onpointermove = e => { if (!drag) return; const b = box(), r = o.getBoundingClientRect(), p = toV(e.clientX - r.left, e.clientY - r.top, b), q = eye.ring[drag.id], c = (x, a, z) => Math.min(z, Math.max(a, x)); if (drag.k < 0) { q.cx = c(p[0] - drag.dx, .02, .98); q.cy = c(p[1] - drag.dy, .02, .98); } else if (drag.k === 0) q.rx = c(Math.abs(p[0] - q.cx), .05, .48); else q.ry = c(Math.abs(p[1] - q.cy), .03, .48); if (drag.k >= 0) tell('#tip', angle()); };
  o.onpointerup = o.onpointercancel = () => drag = null;
  const keep = () => { if (eye) (store.d.eye ||= {})[facing] = eye.save(); store.d.ear = ear.save(); store.save(); };

  /* ---- 3. touch the centres ---- */
  function touch() {
    mode = 'touch'; keep(); panel('Touch the middle of each', `<p>Rest your <b>${say('left')} index finger</b> on the big dabba’s black circle and your <b>${say('right')} index finger</b> on the small one. Hold still.</p><div class="count" role="img" aria-label="Centres found"><i id="cb"></i><i id="cd"></i></div><p class="tip" id="tip" aria-live="polite">Looking for your hands…</p>`, btn('gsk', 'Skip', 1)); on('#gsk', go); const got = {}, me = turn;
    const poll = () => { if (!alive || turn !== me) return; const n = perf(); for (const id of ['d', 'b']) { if (got[id]) continue; const c = eye.centre(id, n - 1.1, n); if (c && c.n >= 5 && c.sp < .05 && Math.hypot(...c.o) < .8) { got[id] = 1; eye.off[id] = c.o; $(id === 'd' ? '#cd' : '#cb').classList.add('y'); } } const k = Object.keys(got).length; $('#tip').textContent = k === 2 ? 'Got both.' : k ? 'One down. Now the other.' : seen < .5 ? 'I can’t see your hands yet. More light, or move the phone back a bit.' : 'Hold still on the black circles.'; if (k === 2) { keep(); return wait(() => turn === me && go(), 700); } setTimeout(poll, 120); }; setTimeout(poll, 700);
    function go() { ear.taught.length >= 5 ? ready() : teach(); }
  }

  /* ---- 4. teach it your dabbas ---- */
  function teach() {
    mode = 'teach'; want = null; ear = new Ear(); if (eye) { eye.z = { d: {}, b: {} }; eye.m = null; eye.lagged = false; } let i = 0, n = 0; panel('Quiet for a second', '<p>I’m listening to the room first.</p>'); mic.room = null; const me = turn; wait(() => { if (turn !== me) return; if (mic.room) ear.floor = room(mic.room, mic.sr); step(); }, 1100);
    const step = () => { want = TEACH[i]; n = 0; const b = BOLS[want]; panel(`Play ${b.n}, four times`, `<div class="bolrow">${deva(want)}<p>${say(b.how)} Copy the hand, about one hit a second.</p></div><div class="count">${'<i></i>'.repeat(4)}</div><p class="tip" id="tip" aria-live="polite">${i + 1} of ${TEACH.length}</p>`, btn('gdemo', `${ic('play')}Show me`, 1) + (i ? btn('gback', 'Redo last', 1) : eye ? btn('gskip', 'Skip this', 1) : '')); on('#gdemo', () => show(want)); on('#gback', () => { i--; ear.ex[TEACH[i]] = []; step(); }); on('#gskip', () => { const f = ear.floor; ear = new Ear(); ear.floor = f; ready('skip'); }); show(want); };
    G.onhit = h => {
      if (!want) return; const id = DRUM[want], tip = t => tell('#tip', t); if (eye) { const me = eye.at(h.t, id), ot = eye.at(h.t, id === 'd' ? 'b' : 'd'); if (me.p.still > .7 && ot.p.still < .3) return tip(id === 'd' ? 'That was the big dabba. Play the small one.' : 'That was the small dabba. Play the big one.'); if (me.n >= 3) { if (want === 'na' && me.ri < .55) return tip('Too far in. Na lives on the rim.'); if (want === 'tin' && me.ri < .3) return tip('That’s the black circle. Tin is just outside it.'); if (want === 'tin' && me.ri > .84) return tip('That’s the rim, so it’s Na. Come in a little for Tin.'); if (want === 'tun' && me.ri > .55) return tip('Aim for the middle of the black circle.'); if (want === 'te' && me.rm > .75) return tip('Move in. Fingers land on the black circle.'); } eye.learn(want, h.t); }
      ear.add(want, h.P); $$('.count i')[n++]?.classList.add('y'); ping('#f6b51e', [id]); tip(['Good.', 'Again.', 'One more.', 'Got it.'][Math.min(3, n - 1)]); loud(want, h.lv);
      if (n >= 4) { i++; mute = perf() + .7; const me = turn; wait(() => { if (turn !== me) return; if (i >= TEACH.length) { ear.build(); keep(); ready('fresh'); } else step(); }, 750); }
    };
  }
  const loud = (b, lv) => { const q = ear.lv[b] ||= []; q.push(lv); if (q.length > 12) q.shift(); }, usual = b => { const q = NEED[b].flatMap(s => ear.lv[s] || []); return q.length > 2 ? [...q].sort((x, y) => x - y)[q.length >> 1] : null; };
  function show(b) { mute = perf() + 2.2; const me = turn, e = $('#tip'), m = mode; if (e && m === 'teach') { e.textContent = 'Watch first…'; wait(() => { if (turn === me && $('#tip')?.textContent === 'Watch first…') $('#tip').textContent = `Now you. ${TEACH.indexOf(b) + 1} of ${TEACH.length}`; }, 2200); } hands(true, NEED[b].length === 1 ? DRUM[NEED[b][0]] : 0); demo([[b], [null], [b]], 100, {}); }
  const ping = (c, ids) => flash = { t: perf(), c, ids };

  /* ---- 5. the menu of sets ---- */
  const opt = (k, b, s, x = '') => `<button class="opt big ${x}" data-m="${k}"><b>${b}</b><span>${s}</span></button>`, list = (h, rows, back) => { mode = 'menu'; want = null; G.onhit = null; panel(h, `<div class="opts">${rows}</div>`, btn('gb', 'Back', 1)); on('#gb', back); };
  function ready(how) {
    mode = 'menu'; want = null; G.onhit = null; mic.min = null; const w = weak(store.d.gl); panel(how === 'fresh' ? 'I know your dabbas now' : how === 'skip' ? 'I’ll go by your hands' : 'What shall we work on?', `<div class="opts">${w.length ? opt('weak', 'Your weak spots', w.map(q => BOLS[q.b].n).join(', ') + ', mixed up', 'hot') : ''}${opt('drill', 'One bol at a time', 'Ten hits each, with a fix after every one')}${opt('pairs', 'Tell two apart', 'Na or Tin? Ghe or Ka? Shuffled')}${opt('words', 'Words', 'Short phrases. I wait for each stroke')}${opt('echo', 'Copy me', 'I play a phrase, you play it back')}${opt('timed', 'Keep time', 'Hit as the ring lands on the dabba')}${opt('taal', 'A whole taal', 'I wait until each stroke is right')}${opt('free', 'Just name it', 'Play anything, I’ll call it out')}</div>`, (eye ? btn('gre', 'Move the rings', 1) : '') + btn('gte', 'Teach me again', 1));
    $$('[data-m]').forEach(x => x.onclick = () => ({ weak: weakSet, drill: pick, pairs, words, echo, timed, taal: pickT, free })[x.dataset.m]()); on('#gre', fit); on('#gte', teach);
  }
  const past = k => { const h = store.d.gh?.[k]; return h?.length ? `<i class="past" role="img" aria-label="Last scores ${h.join(', ')} of 10">${h.map(s => `<i style="height:${Math.max(8, s * 10)}%"></i>`).join('')}</i>` : ''; };
  function pick() { mode = 'menu'; want = null; G.onhit = null; panel('Which bol?', `<div class="book">${EIGHT.map(k => `<button class="word" data-k="${k}">${tok(k)}<span><b>${BOLS[k].n} ${deva(k)}</b><span>${say(BOLS[k].how)}</span></span>${past(k)}</button>`).join('')}</div>`, btn('gb', 'Back', 1)); $$('.word').forEach(w => w.onclick = () => drill(w.dataset.k)); on('#gb', () => ready()); }
  function pairs() { list('Which two?', PAIRS.map(([a, b, s], i) => opt(i, `${BOLS[a].n} or ${BOLS[b].n}`, s)).join(''), () => ready()); $$('[data-m]').forEach(x => x.onclick = () => { const [a, b] = PAIRS[x.dataset.m]; shuffled(`${BOLS[a].n} or ${BOLS[b].n}`, mixed([a, b], 12), pairs); }); }
  function words() { list('Which word?', WORDS.map(([w, s], i) => opt(i, w[0].toUpperCase() + w.slice(1), s)).join(''), () => ready()); $$('[data-m]').forEach(x => x.onclick = () => { const w = WORDS[x.dataset.m][0], one = parse(w).beats.flat(); line(w[0].toUpperCase() + w.slice(1), one, one.length > 6 ? 2 : 4, words); }); }
  function pickT() { list('Which taal?', Object.entries(TAALS).map(([k, t]) => opt(k, t.name, `${t.bols.split(' ').length} beats`)).join(''), () => ready()); $$('[data-m]').forEach(x => x.onclick = () => { const t = TAALS[x.dataset.m]; line(t.name, parse(t.bols).beats.flat(), 1, pickT, x.dataset.m); }); }
  const weakSet = () => { const w = weak(store.d.gl); w.length ? shuffled('Your weak spots', mixed(w.length > 1 ? w.map(q => q.b) : [...new Set([w[0].b, 'na', 'ghe'])], 12), () => ready(), w) : ready(); };

  /* ---- the verdict card ---- */
  const card = () => `<div class="verdict" id="vd"><div class="vt" aria-live="polite"><b id="vb">Ready</b><span id="vs">Play when you like.</span></div><canvas id="vf" width="256" height="192" hidden></canvas><div class="lamps" id="vl" aria-hidden="true">${LAMPS.map(k => `<span data-k="${k}">${k}</span>`).join('')}</div></div>`;
  let rep = 0; function stopReplay() { clearInterval(rep); rep = 0; }
  // your hit again, slowly, pausing where the fingers land
  function replay(h, ids) {
    stopReplay(); const f = $('#vf'); if (!f || !h.clip?.length) return; const x = f.getContext('2d'), R = ids.map(i => eye.ring[i]), z = [Math.min(...R.map(q => q.cx - q.rx)), Math.max(...R.map(q => q.cx + q.rx)), Math.min(...R.map(q => q.cy - q.ry * 1.9)), Math.max(...R.map(q => q.cy + q.ry * 1.3))], w = Math.min(1, Math.max(z[1] - z[0], z[3] - z[2]) * 1.08), ox = Math.min(1 - w, Math.max(0, (z[0] + z[1] - w) / 2)), oy = Math.min(1 - w, Math.max(0, (z[2] + z[3] - w) / 2)); f.hidden = false; f.height = Math.round(f.width / eye.ar);
    const at = h.t + eye.lag, C = h.clip, k0 = C.reduce((a, c, i) => Math.abs(c.t - at - .01) < Math.abs(C[a].t - at - .01) ? i : a, 0); let i = k0, hold = 9;
    const paintOne = () => { const fr = C[i]; x.save(); if (mirror()) { x.translate(f.width, 0); x.scale(-1, 1); } x.drawImage(fr.c, ox * fr.c.width, oy * fr.c.height, w * fr.c.width, w * fr.c.height, 0, 0, f.width, f.height); skeleton(x, fr.H, p => [(p[0] - ox) / w * f.width, (p[1] - oy) / w * f.height], 2.4); x.restore(); if (i === k0) { x.strokeStyle = '#f6b51e'; x.lineWidth = 6; x.strokeRect(3, 3, f.width - 6, f.height - 6); } };
    paintOne(); if (calm) return; rep = setInterval(() => { if (!f.isConnected) return stopReplay(); if (hold-- > 0) return; i = (i + 1) % C.length; hold = i === k0 ? 8 : i === C.length - 1 ? 3 : 0; paintOne(); }, 120);
  }
  function paint(r, h) {
    const vd = $('#vd'); if (!vd) return; const st = !r.want ? 'ok' : r.ok === true ? 'ok' : r.ok === 'almost' ? 'half' : 'no'; vd.className = `verdict ${st}`; const mine = r.got === r.want;
    $('#vb').textContent = r.want ? (st === 'ok' ? `${label(r.want)}. Yes.` : st === 'half' ? `${label(r.want)}, nearly` : mine ? 'Not quite' : `That was ${label(r.got)}`) : label(r.got); tell('#vs', r.want ? r.tip || (st === 'ok' ? ['Clean.', 'Same again.', 'That’s the one.'][G.log.length % 3] : 'Watch the hand and try again.') : r.conf < .5 ? `Not sure. Maybe ${label(Object.keys(r.p).sort((a, b) => r.p[b] - r.p[a])[1])}.` : eye ? 'Heard it and saw it.' : 'Heard it.');
    $$('#vl span').forEach(s => { const q = r.lamps[s.dataset.k]; s.className = q == null ? '' : q ? 'y' : 'n'; }); const ids = [...new Set(NEED[r.want || r.got].map(p => DRUM[p]))]; if (eye) replay(h, ids); ping(st === 'ok' ? '#bfe6a4' : st === 'half' ? '#f6b51e' : '#ff5d5d', ids);
  }
  // one hit, judged. returns null for a noise that wasn't a dabba
  function run(h, w, dt = null) {
    const u = w && usual(w), r = verdict({ ear, eye, P: h.P, t: h.t, want: w, lv: u == null ? null : h.lv - u, dt }); r.want = w;
    if (r.noise) { const s = $('#vs'); if (s) s.textContent = 'Heard something, but it wasn’t your dabbas.'; return null; }
    if (w) { note(store.d.gl ||= {}, w, r); if (r.ok === true && r.okp > .85 && (r.h.p[w] ?? 0) > .5) { ear.grow(w, h.P); if (NEED[w].length === 1) loud(w, h.lv); } } return r;
  }

  /* ---- sets where every hit counts ---- */
  function drill(b) { shuffled(`${BOLS[b].n} ${deva(b)}`, Array(10).fill(b), pick, null, b); }
  function shuffled(title, seq, back, hints, one) {
    mode = 'play'; want = seq[0]; const R = G.log = [], hint = hints && Object.fromEntries(hints.filter(q => q.f && q.f !== 'time').map(q => [q.b, tipFor(q.b, q.f)]));
    panel(title, `${one ? `<p>${say(BOLS[one].how)}</p>` : `<div class="call2" aria-live="assertive"><span id="nb"></span></div>`}${card()}<div class="count ten">${'<i></i>'.repeat(seq.length)}</div>`, btn('gdemo', `${ic('play')}Show me`, 1) + btn('gb', one ? 'Another bol' : 'Back', 1)); on('#gdemo', () => show(want)); on('#gb', back); const me = turn;
    const next = () => { want = seq[R.length]; const e = $('#nb'); if (e) { e.innerHTML = `${tok(want)}<b>${BOLS[want].n}</b><span>${say(hint?.[want] || BOLS[want].how)}</span>`; } }; next(); if (one) show(one);
    G.onhit = h => { if (R.length >= seq.length) return; const r = run(h, want); if (!r) return; R.push(r); $$('.count i')[R.length - 1].classList.add(r.ok === true ? 'y' : r.ok ? 'h' : 'x'); paint(r, h); if (R.length < seq.length) next(); else wait(() => turn === me && report(title, R, () => one ? drill(one) : shuffled(title, mixed([...new Set(seq)], seq.length), back, hints), back, one), 1700); };
  }
  /* ---- phrases and taals: it waits for you ---- */
  function line(title, one, loops, back, taal) {
    const all = Array.from({ length: loops }, () => one).flat(); let i = 0, tries = 0; mode = 'play'; const R = G.log = []; panel(title, `<div class="toks flow">${one.map((s, z) => tok(s, 'k' + z)).join('')}</div>${card()}${loops > 1 ? `<div class="count ten">${'<i></i>'.repeat(loops)}</div>` : ''}`, btn('gdemo', `${ic('play')}Play it to me`, 1) + btn('gb', 'Back', 1)); on('#gb', back); on('#gdemo', () => { mute = perf() + one.length * 60 / 84 + .9; hands(true); demo(one.map(s => [s]), 84, {}); }); const me = turn;
    const at = () => { want = bolOf(all[i]); K.mark(P, i % one.length); }; at();
    G.onhit = h => { if (i >= all.length) return; const r = run(h, want); if (!r) return; R.push(r); paint(r, h); if (r.ok || ++tries >= 4) { if (!r.ok) $('#vs').textContent = say('Moving on. Drill this one on its own later. ') + $('#vs').textContent; tries = 0; i++; if (loops > 1 && i % one.length === 0) $$('.count i')[i / one.length - 1].classList.add('y'); } if (i < all.length) at(); else { K.mark(P); wait(() => turn === me && report(title, R, () => line(title, one, loops, back, taal), back, null, taal), 1500); } };
  }
  /* ---- in time ---- */
  function timed() {
    list('Keep time with…', TIMED.map(([, n, b], i) => opt(i, n, `${b} beats a minute`)).join(''), () => ready()); $$('[data-m]').forEach(x => x.onclick = () => { const [p, n, b] = TIMED[x.dataset.m]; beatSet(n, p, b, 1); });
  }
  function beatSet(title, pat, bpm, sp) {
    const beats = parse(pat).beats, d = 60 / (bpm * sp), loops = beats.length > 10 ? 2 : beats.length > 5 ? 3 : 5, flat = beats.flatMap((b, k) => b.map((s, j) => ({ s, at: k + j / b.length }))); mode = 'play'; want = null; const R = G.log = [], lean = [];
    panel(title, `<div class="toks flow">${flat.map((q, z) => tok(q.s, 'k' + z)).join('')}</div>${card()}`, btn('gslow', 'Slower', 1) + btn('gfast', 'Faster', 1) + btn('gb', 'Back', 1)); on('#gb', timed); on('#gslow', () => beatSet(title, pat, bpm, Math.max(.6, sp - .15))); on('#gfast', () => beatSet(title, pat, bpm, Math.min(1.8, sp + .15))); const me = turn;
    const t0 = perf() + 1.2, c0 = sound.now + 1.2, items = []; for (let i = 0; i < 4; i++) sound.hit(i ? 'click' : 'clickHi', c0 + i * d, .7); mute = t0 + 3.5 * d; for (let l = 0; l < loops; l++) flat.forEach((q, z) => { if (q.s) items.push({ b: bolOf(q.s), t: t0 + (4 + l * beats.length + q.at) * d, z, l }); });
    beat = { items, lead: Math.min(1.1, d * 1.4), next: items[0] }; $('#vb').textContent = 'Four clicks, then you'; $('#vs').textContent = eye ? 'Hit as the ring touches the dabba.' : 'Hit on the beat. The clicks stop after four.'; if (stage() && !eye) items.forEach(it => stage().cue(it.b, it.t));
    const tick = () => { if (!alive || turn !== me) return; const n = perf(); beat.next = items.find(it => !it.r && it.t > n - .1) || null; want = beat.next?.b || null; if (beat.next) K.mark(P, beat.next.z); for (const it of items) if (!it.r && !it.miss && n > it.t + .75) { it.miss = 1; } if (n > items[items.length - 1].t + 1.1) { K.mark(P); const miss = items.filter(it => !it.r).length; return report(title, R, () => beatSet(title, pat, bpm, sp), timed, null, null, { miss, of: items.length, lean: lean.length > 3 ? med(lean) : 0, faster: () => beatSet(title, pat, bpm, Math.min(1.8, sp + .15)) }); } setTimeout(tick, 40); }; tick();
    G.onhit = h => { let it = null, m = Math.min(.3, d * .48); const off = lean.length > 3 ? med(lean.slice(-9)) : 0; for (const q of items) { if (q.r) continue; const e = Math.abs(h.t - q.t - off); if (e < m) { m = e; it = q; } } if (!it) return; const raw = h.t - it.t, r = run(h, it.b, raw - off); if (!r) return; it.r = r; lean.push(raw); R.push(r); paint(r, h); };
  }
  const med = a => [...a].sort((x, y) => x - y)[a.length >> 1];
  /* ---- call and answer ---- */
  function echo() { list('How long a phrase?', ECHO.map((l, i) => opt(i, l.n, l.of.map(b => BOLS[b].n).join(', '))).join(''), () => ready()); $$('[data-m]').forEach(x => x.onclick = () => answer(ECHO[x.dataset.m])); }
  function answer(l) {
    let k = 0; const R = G.log = [], N = 5; mode = 'play'; panel('Copy me', `<div class="toks flow" id="said"></div>${card()}<div class="count ten">${'<i></i>'.repeat(N)}</div>`, btn('gdemo', `${ic('play')}Again`, 1) + btn('gb', 'Back', 1)); on('#gb', echo); const me = turn; let ph, T = [], got = [];
    const playIt = () => { const beats = []; ph.p.forEach((b, i) => { if (ph.gaps[i] === .5 && beats.length) beats[beats.length - 1].push(b); else beats.push([b]); }); const len = beats.length * 60 / 76; mute = perf() + len + .5; want = null; $('#vd').className = 'verdict'; $('#vb').textContent = 'Listen'; $('#vs').textContent = 'My turn.'; hands(true); demo(beats, 76, {}); const kk = k; wait(() => { if (turn !== me || kk !== k || got.length) return; want = ph.p[0]; $('#vb').textContent = 'Your turn'; $('#vs').textContent = `${ph.p.length} strokes, same rhythm.`; }, (len + .45) * 1000); };
    const round = () => { ph = phrase(l); got = []; T = []; $('#said').innerHTML = ph.p.map((_, i) => `<span class="tok blank k${i}" data-n=""></span>`).join(''); playIt(); }; on('#gdemo', () => { got = []; T = []; playIt(); }); round();
    G.onhit = h => { if (got.length >= ph.p.length) return; const i = got.length, r = run(h, ph.p[i]); if (!r) return; got.push(r); R.push(r); T.push(h.t); const e = $(`#said .k${i}`); if (e) e.outerHTML = tok(ph.p[i], `k${i} ${r.ok ? 'good' : 'bad'}`); paint(r, h); want = ph.p[i + 1] || null;
      if (got.length === ph.p.length) { const g0 = T.slice(1).map((t, j) => t - T[j]), w0 = ph.p.slice(1).map((_, j) => ph.gaps[j + 1]), s = g0.reduce((a, v) => a + v, 0) / (w0.reduce((a, v) => a + v, 0) || 1), even = g0.every((v, j) => Math.abs(v / s - w0[j]) < .28), good = got.every(q => q.ok) && even; $$('.count i')[k].classList.add(good ? 'y' : got.every(q => q.ok) ? 'h' : 'x'); k++; const miss = got.filter(q => !q.ok).length; wait(() => { if (turn !== me) return; if (!miss) $('#vs').textContent = even ? 'Same strokes, same rhythm.' : 'Right strokes. The gaps between them were uneven.'; }, 500); wait(() => turn === me && (k >= N ? report('Copy me', R, () => answer(l), echo) : round()), 2300); } };
  }
  /* ---- free play ---- */
  function free() { mode = 'play'; want = null; const R = G.log = []; panel('Play anything', `${card()}<div class="toks flow said" id="said"></div>`, btn('gb', 'Back', 1)); on('#gb', () => ready()); G.onhit = h => { const r = run(h, null); if (!r) return; R.push(r); paint(r, h); const s = $('#said'); s.insertAdjacentHTML('beforeend', tok(r.got)); while (s.children.length > 24) s.firstChild.remove(); }; }

  /* ---- 6. the report: one thing to fix, then the ten lamps added up ---- */
  function report(title, R, again, back, one, taal, tm) {
    mode = 'menu'; want = null; G.onhit = null; const n = R.length + (R.length && tm ? tm.miss : 0), good = R.filter(r => r.ok === true).length, t = {}; R.forEach(r => r.ok !== true && r.tip && (t[r.tip] = (t[r.tip] || 0) + 1)); const top = Object.entries(t).sort((a, z) => z[1] - a[1])[0], share = n ? good / n : 0; K.practised(); keep(); if (share >= .8 && n > 5) stage()?.pop();
    if (one) { const h = (store.d.gh ||= {})[one] ||= []; h.push(good); if (h.length > 6) h.shift(); (store.d.gscore ||= {})[one] = good; store.save(); } const nx = one && EIGHT[EIGHT.indexOf(one) + 1];
    const bars = LAMPS.map(k => { const q = R.map(r => r.lamps[k]).filter(x => x != null); return q.length ? { k, p: q.filter(Boolean).length / q.length } : null; }).filter(Boolean), ln = tm && Math.abs(tm.lean) > .06 ? `Everything landed about ${Math.round(Math.abs(tm.lean) * 1000)} ms ${tm.lean < 0 ? 'early' : 'late'}. ${tm.lean < 0 ? 'Wait for the ring.' : 'Start the hand moving sooner.'}` : '';
    panel(n ? `${good} of ${n} clean` : 'I didn’t hear any strokes', `${top ? `<p><b>Fix this first.</b> ${say(top[0])}</p><p>It came up ${top[1] === 1 ? 'once' : top[1] + ' times'}.</p>` : n ? `<p>${share === 1 ? 'Every single one. Your hand knows this now.' : 'Nothing major to fix.'}</p>` : '<p>Play closer to the phone, or hit a little harder.</p>'}${ln ? `<p>${ln}</p>` : ''}${tm?.miss ? `<p>${tm.miss} of ${tm.of} strokes went by unplayed.</p>` : ''}<ul class="bars">${bars.map(b => `<li class="${b.p < .75 ? 'low' : ''}"><span>${b.k}</span><i style="--p:${b.p}"></i><b>${Math.round(b.p * 100)}%</b></li>`).join('')}</ul>`, btn('gag', 'Go again', share >= .8) + (tm && share >= .75 ? btn('gup', 'Faster', 0) : '') + (nx && good >= 6 ? btn('gnx', `Try ${BOLS[nx].n}`, good < 8) : '') + (taal && share >= .8 ? `<a class="btn sm ghost" href="#/riyaaz/${taal}">Play in time</a>` : '') + btn('gb', 'Another set', 1)); on('#gag', again); on('#gup', tm?.faster); on('#gnx', () => drill(nx)); on('#gb', back);
  }

  /* ---- a hit arrives from the mic ---- */
  function hit({ t, x, lv }) {
    if (!alive) return; const at = perf() - (sound.ctx.currentTime - t) - .012; if (at < mute || !G.onhit) return; const P_ = listen(x, mic.sr), me = turn;
    // wait for the camera to catch up with the ear
    const go = n => { if (!alive || !G.onhit || turn !== me) return; const lf = eye?.F[eye.F.length - 1], till = at + (eye?.lag || 0) + .165; if (eye && n < 11 && (!lf || lf.t < till)) return setTimeout(go, 40, n + 1); const clip = thumbs.filter(f => f.t > at + eye.lag - .3 && f.t < at + eye.lag + .22).map((f, i) => { const c = pool[i] ||= document.createElement('canvas'); if (c.width !== f.c.width || c.height !== f.c.height) { c.width = f.c.width; c.height = f.c.height; } c.getContext('2d').drawImage(f.c, 0, 0); return { c, t: f.t, H: f.H }; }); G.onhit({ t: at, P: P_, lv, clip }); };
    if (eye) go(0); else G.onhit({ t: at, P: P_, lv });
  }
  G.go = { drill, line, beatSet, answer, free, ready, pairs, words, timed, echo, shuffled };
  G.close = () => { alive = false; turn++; stopReplay(); mic.coach = null; closeCam(); cam.hidden = true; o.onpointerdown = o.onpointermove = o.onpointerup = null; if (!mic.cal) mic.stop(); };
  start(); return G;
}
