// Guru mode: the camera watches your fingers, the mic hears the stroke, and together they coach you.
import { FilesetResolver, HandLandmarker } from '@mediapipe/tasks-vision';
import { Ear, listen } from './ear.js';
import { Eye, judge, NEED, DRUM } from './eye.js';
import { BOLS, TAALS, canon, label, parse, strokes } from './bols.js';
const TEACH = ['na', 'tin', 'tun', 'te', 'ghe', 'ka'], BONES = [[0, 1, 2, 3, 4], [0, 5, 6, 7, 8], [5, 9, 10, 11, 12], [9, 13, 14, 15, 16], [13, 17, 18, 19, 20], [0, 17]];
let tracker = null, engine = 'GPU';
async function loadTracker(force) {
  if (tracker && !force) return tracker; const files = await FilesetResolver.forVisionTasks('assets/vision'), make = d => HandLandmarker.createFromOptions(files, { baseOptions: { modelAssetPath: 'assets/vision/hand_landmarker.task', delegate: d }, runningMode: 'VIDEO', numHands: 2, minHandDetectionConfidence: .45, minHandPresenceConfidence: .45, minTrackingConfidence: .45 });
  if (force) { const t = await make(force); tracker?.close(); engine = force; return tracker = t; }
  try { tracker = await make('GPU'); } catch { tracker = await make('CPU'); engine = 'CPU'; } return tracker;
}
export function openGuru(K) {
  const { $, $$, ic, say, sound, mic, store, stage, hush, demo, hands, tok, dlgSafe } = K, P = $('#panel'), cam = $('#cam'), v = $('#camv'), o = $('#camo'), g = o.getContext('2d'), perf = () => performance.now() / 1000;
  let alive = true, facing = store.d.face || 'user', stream = null, eye = null, ear = Ear.load(store.d.ear), mode = 'start', drag = null, last = null, flash = null, seen = 0, mute = 0, fps = 0, want = null, lastT = -1, cost = 0, runs = 0, swapping = false; const thumbs = [], lefty = !!store.d.lefty;
  const G = { get eye() { return eye; }, get ear() { return ear; }, get mode() { return mode; }, get want() { return want; }, get fps() { return fps; }, get cost() { return cost; }, get engine() { return engine; }, log: [], onhit: null, feedHands: null };
  cam.hidden = false; $('#lane').hidden = true;
  const mirror = () => facing === 'user';
  // mirrored drums for left-handers: swap which drum id each ring belongs to
  const box = () => { const W = o.clientWidth, H = o.clientHeight, vw = v.videoWidth || 4, vh = v.videoHeight || 3, s = Math.max(W / vw, H / vh); return { W, H, s, x: (W - vw * s) / 2, y: (H - vh * s) / 2, vw, vh }; };
  const toS = (p, b) => { let x = b.x + p[0] * b.vw * b.s; if (mirror()) x = b.W - x; return [x, b.y + p[1] * b.vh * b.s]; }, toV = (x, y, b) => { if (mirror()) x = b.W - x; return [(x - b.x) / b.s / b.vw, (y - b.y) / b.s / b.vh]; };
  const panel = (h, body, row = '') => { $('#room').classList.toggle('fitting', mode === 'fit' || mode === 'touch'); P.innerHTML = `<h2>${h}</h2>${body}${row ? `<div class="row">${row}</div>` : ''}`; P.scrollTop = 0; };
  const btn = (id, t, ghost) => `<button class="btn sm ${ghost ? 'ghost' : ''}" id="${id}">${t}</button>`;

  /* ---- 1. start ---- */
  function start(msg) {
    mode = 'start'; hands(true); panel('Let the guru watch', `${msg ? `<p class="tip">${msg}</p>` : `<p>Your camera follows your fingers and the mic hears each stroke. I’ll tell you which bol you really played and what to fix.</p>`}<ol class="how"><li>Sit at your dabbas. Lean the phone on something in front of them, a bit higher than your hands.</li><li>Both dabbas and both hands should be in the picture, with light on your hands.</li><li>Volume low, so I hear you and not the speaker.</li></ol><p class="small">Nothing is recorded or uploaded. It all runs on this device. First time needs an 18 MB download.</p>`, btn('gcam', 'Use camera and mic') + btn('gsnd', 'Sound only', 1));
    $('#gcam').onclick = () => boot(true); $('#gsnd').onclick = () => boot(false);
  }
  async function boot(useCam) {
    panel('Getting ready', '<p id="ld">Waiting for permission…</p>'); sound.unlock();
    try { await mic.start(); } catch { return alive && start('The microphone is blocked. Allow it in your browser’s site settings, then try again.'); }
    if (!alive) return mic.stop();
    if (useCam) {
      try { await openCam(); } catch { return alive && start('The camera is blocked or busy. Allow it in site settings, or go with sound only.'); }
      $('#ld') && ($('#ld').textContent = 'Loading the hand tracker. The first time takes a little while.'); try { await loadTracker(); } catch (e) { console.info('tracker', e); closeCam(); return alive && start('The hand tracker couldn’t load on this browser. Sound only still works.'); }
      if (!alive) return; eye = new Eye((v.videoWidth || 4) / (v.videoHeight || 3)); const s = store.d.eye?.[facing]; if (s) { eye.ring = s.ring; eye.off = s.off; eye.mine = s.mine || {}; } else if (lefty) [eye.ring.d.cx, eye.ring.b.cx] = [.7, .3]; if (!mirror() && !s) [eye.ring.d.cx, eye.ring.b.cx] = [eye.ring.b.cx, eye.ring.d.cx];
      loop(); fit();
    } else { cam.classList.add('off'); ear.taught.length >= 5 ? ready() : teach(); }
    mic.coach = hit;
  }
  async function openCam() { closeCam(); stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: facing, width: { ideal: 640 }, height: { ideal: 480 }, frameRate: { ideal: 30, max: 60 } } }); v.srcObject = stream; cam.classList.remove('off'); cam.classList.toggle('mir', mirror()); await v.play(); }
  function closeCam() { stream?.getTracks().forEach(t => t.stop()); stream = null; v.srcObject = null; }

  /* ---- frames ---- */
  function loop() {
    if (!alive || !stream) return; const next = () => v.requestVideoFrameCallback ? v.requestVideoFrameCallback(tick) : requestAnimationFrame(() => tick(0, null)); let n0 = perf();
    const tick = (now, meta) => {
      if (!alive || !stream) return; next(); if (v.readyState < 2) return; const t = meta?.captureTime ? meta.captureTime / 1000 : perf() - .045, id = Math.max(lastT + 1, Math.round(performance.now())); lastT = id; let H = [];
      if (swapping) return; const c0 = perf(); if (G.feedHands) H = G.feedHands(t); else try { const r = tracker.detectForVideo(v, id); H = r.landmarks.map((l, i) => ({ lab: r.handedness[i][0].categoryName, sc: r.handedness[i][0].score, l: l.map(p => [p.x, p.y, p.z]), w: r.worldLandmarks[i].map(p => [p.x, p.y, p.z]) })); } catch { }
      cost = runs++ ? cost * .85 + (perf() - c0) * .15 : 0; if (runs === 14 && cost > .075 && engine === 'GPU') { swapping = true; loadTracker('CPU').catch(() => { }).finally(() => { swapping = false; }); }
      eye.add(t, H); seen = seen * .9 + H.length * .1; const n = perf(); fps = fps * .92 + .08 / Math.max(.001, n - n0); n0 = n;
      const c = thumbs.length < 12 ? document.createElement('canvas') : thumbs.shift().c; if (c.width !== 400) { c.width = 400; c.height = Math.round(400 / eye.ar); } c.getContext('2d').drawImage(v, 0, 0, c.width, c.height); thumbs.push({ t, c, H }); draw(H);
    }; next();
  }
  function skeleton(x, H, f, w) { for (const h of H) { x.lineCap = x.lineJoin = 'round'; for (const [c, q] of [['#0b231bcc', w * 2.1], ['#ffffff', w]]) { x.strokeStyle = c; x.lineWidth = q; for (const b of BONES) { x.beginPath(); b.forEach((i, k) => { const p = f(h.l[i]); k ? x.lineTo(...p) : x.moveTo(...p); }); x.stroke(); } } for (const i of [8, 12, 16]) { const p = f(h.l[i]); x.beginPath(); x.arc(p[0], p[1], w * 2, 0, 7); x.fillStyle = '#f6b51e'; x.fill(); } } }
  const ell = (x, id, k, b) => { const r = eye.ring[id], of = eye.off[id] || [0, 0], c = toS([r.cx + (k < 1 ? of[0] * r.rx * 0 : 0), r.cy], b); x.beginPath(); x.ellipse(c[0], c[1], r.rx * b.vw * b.s * k, r.ry * b.vh * b.s * k, 0, 0, 7); return c; };
  function draw(H) {
    const b = box(), D = Math.min(2, devicePixelRatio || 1); if (o.width !== Math.round(b.W * D)) { o.width = Math.round(b.W * D); o.height = Math.round(b.H * D); } g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, b.W, b.H); const need = want ? NEED[want].map(p => p) : [];
    for (const id of ['d', 'b']) {
      const col = id === 'd' ? '#ffffff' : '#ff5d8d', p = need.find(q => DRUM[q] === id); if (p && mode === 'play' || mode === 'teach' && p) { g.fillStyle = '#f6b51e66'; if (p === 'na') { ell(g, id, 1.05, b); const c = toS([eye.ring.d.cx, eye.ring.d.cy], b), r = eye.ring.d; g.moveTo(c[0] + r.rx * b.vw * b.s * .72, c[1]); g.ellipse(c[0], c[1], r.rx * b.vw * b.s * .72, r.ry * b.vh * b.s * .72, 0, 0, 7); g.fill('evenodd'); } else if (p === 'tin') { ell(g, id, .76, b); const c = toS([eye.ring.d.cx, eye.ring.d.cy], b), r = eye.ring.d; g.moveTo(c[0] + r.rx * b.vw * b.s * .4, c[1]); g.ellipse(c[0], c[1], r.rx * b.vw * b.s * .4, r.ry * b.vh * b.s * .4, 0, 0, 7); g.fill('evenodd'); } else { ell(g, id, p === 'ghe' ? 1 : p === 'ka' ? .7 : .4, b); g.fill(); } }
      g.lineWidth = mode === 'fit' ? 4 : 2.5; g.strokeStyle = '#0b231b99'; ell(g, id, 1, b); g.stroke(); g.strokeStyle = col; g.lineWidth -= 1.2; ell(g, id, 1, b); g.stroke(); if (mode !== 'fit') { g.setLineDash([4, 6]); ell(g, id, .4, b); g.stroke(); g.setLineDash([]); }
      if (mode === 'fit') { const c = ell(g, id, 1, b), r = eye.ring[id]; g.font = '700 17px Anek'; g.textAlign = 'center'; g.fillStyle = '#0b231bcc'; const tx = id === 'd' ? 'Small' : 'Big'; g.beginPath(); g.roundRect(c[0] - 34, c[1] - 15, 68, 30, 15); g.fill(); g.fillStyle = '#fff'; g.fillText(tx, c[0], c[1] + 6); for (const q of grips(id, b)) { g.beginPath(); g.arc(q[0], q[1], 11, 0, 7); g.fillStyle = '#f6b51e'; g.fill(); g.strokeStyle = '#0b231b'; g.lineWidth = 2; g.stroke(); } }
    }
    if (mode === 'touch') for (const id of ['d', 'b']) { const c = toS([eye.ring[id].cx, eye.ring[id].cy], b), pu = 12 + Math.sin(perf() * 5) * 4; g.beginPath(); g.arc(c[0], c[1], pu, 0, 7); g.fillStyle = '#f6b51e'; g.fill(); }
    skeleton(g, H, p => toS(p, b), 3); if (flash && perf() - flash.t < .5) { g.strokeStyle = flash.c; g.globalAlpha = 1 - (perf() - flash.t) * 2; g.lineWidth = 10; for (const id of flash.ids) { ell(g, id, 1.08 + (perf() - flash.t) * .4, b); g.stroke(); } g.globalAlpha = 1; }
  }

  /* ---- 2. fit the rings ---- */
  const grips = (id, b) => { const r = eye.ring[id], c = toS([r.cx, r.cy], b); return [[c[0] + r.rx * b.vw * b.s, c[1]], [c[0], c[1] + r.ry * b.vh * b.s]]; };
  function fit() {
    mode = 'fit'; want = null; hands(true); panel('Put the rings on your dabbas', `<p>Drag each ring onto a dabba’s head. Pull the yellow dots until the ring sits on the rim.</p>`, btn('gfit', 'They fit') + btn('gflip', facing === 'user' ? 'Use back camera' : 'Use front camera', 1));
    $('#gfit').onclick = touch; $('#gflip').onclick = async () => { facing = facing === 'user' ? 'environment' : 'user'; store.d.face = facing; store.save(); try { await openCam(); eye.ar = v.videoWidth / v.videoHeight; const s = store.d.eye?.[facing]; if (s) eye.ring = s.ring; else [eye.ring.d.cx, eye.ring.b.cx] = [eye.ring.b.cx, eye.ring.d.cx]; } catch { facing = facing === 'user' ? 'environment' : 'user'; await openCam().catch(() => { }); } loop(); fit(); };
  }
  o.onpointerdown = e => { if (mode !== 'fit') return; const b = box(), r = o.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; let bd = 34; drag = null; for (const id of ['d', 'b']) grips(id, b).forEach((q, k) => { const d = Math.hypot(q[0] - x, q[1] - y); if (d < bd) { bd = d; drag = { id, k }; } }); if (!drag) { const p = toV(x, y, b); let m = 1.25; for (const id of ['d', 'b']) { const d = Math.hypot(...eye.disc(id, p)); if (d < m) { m = d; drag = { id, k: -1, dx: p[0] - eye.ring[id].cx, dy: p[1] - eye.ring[id].cy }; } } } if (drag) { o.setPointerCapture(e.pointerId); e.preventDefault(); } };
  o.onpointermove = e => { if (!drag) return; const b = box(), r = o.getBoundingClientRect(), p = toV(e.clientX - r.left, e.clientY - r.top, b), q = eye.ring[drag.id], c = (x, a, z) => Math.min(z, Math.max(a, x)); if (drag.k < 0) { q.cx = c(p[0] - drag.dx, .02, .98); q.cy = c(p[1] - drag.dy, .02, .98); } else if (drag.k === 0) q.rx = c(Math.abs(p[0] - q.cx), .05, .48); else q.ry = c(Math.abs(p[1] - q.cy), .03, .48); };
  o.onpointerup = o.onpointercancel = () => drag = null;
  const keep = () => { if (!eye) return; (store.d.eye ||= {})[facing] = { ring: eye.ring, off: eye.off, mine: eye.mine }; store.save(); };

  /* ---- 3. touch the centres ---- */
  function touch() {
    mode = 'touch'; keep(); panel('Touch the middle of each', `<p>Rest your <b>left index finger</b> on the big dabba’s black circle and your <b>right index finger</b> on the small one. Hold still.</p><div class="count" role="img" aria-label="Centres found"><i id="cb"></i><i id="cd"></i></div><p class="tip" id="tip" aria-live="polite">Looking for your hands…</p>`.replace(/left index|right index/g, m => say(m)), btn('gsk', 'Skip', 1)); $('#gsk').onclick = go; const got = {}; let t0 = perf();
    const poll = () => { if (!alive || mode !== 'touch') return; const n = perf(); for (const id of ['d', 'b']) { if (got[id]) continue; const c = eye.centre(id, n - 1.1, n); if (c && c.n >= 5 && c.sp < .05 && Math.hypot(...c.o) < .75) { got[id] = 1; eye.off[id] = c.o; $(id === 'd' ? '#cd' : '#cb').classList.add('y'); } } const k = Object.keys(got).length; $('#tip').textContent = k === 2 ? 'Got both.' : k ? 'One down. Now the other.' : seen < .5 ? 'I can’t see your hands yet. More light, or move the phone back.' : 'Hold still on the black circles.'; if (k === 2) { keep(); return setTimeout(() => mode === 'touch' && go(), 700); } setTimeout(poll, 120); }; setTimeout(poll, 700);
    function go() { ear.taught.length >= 5 ? ready() : teach(); }
  }

  /* ---- 4. teach it your dabbas ---- */
  function teach() {
    mode = 'teach'; ear = new Ear(); if (eye) { eye.mine = {}; eye.raw = {}; } let i = 0, n = 0; panel('Quiet for a second', '<p>I’m listening to the room first.</p>'); mic.room = null; setTimeout(() => { if (!alive || mode !== 'teach') return; if (mic.room) ear.floor = listen(mic.room, mic.sr); step(); }, 1100);
    const step = () => { want = TEACH[i]; n = 0; const b = BOLS[want]; panel(`Play ${b.n}, four times`, `<div class="bolrow"><span class="deva" lang="hi">${b.deva}</span><p>${say(b.how)} Copy the hand, about one hit a second.</p></div><div class="count">${'<i></i>'.repeat(4)}</div><p class="tip" id="tip" aria-live="polite">${i + 1} of ${TEACH.length}</p>`, btn('gdemo', `${ic('play')}Show me`, 1) + (i ? btn('gback', 'Redo last', 1) : '')); $('#gdemo').onclick = () => show(want); $('#gback') && ($('#gback').onclick = () => { i--; ear.ex[TEACH[i]] = []; step(); }); show(want); };
    G.onhit = h => { const e = eye && { d: eye.at(h.t, 'd'), b: eye.at(h.t, 'b') }, id = DRUM[want], tip = t => $('#tip').textContent = say(t); if (e) { const me = e[id], ot = e[id === 'd' ? 'b' : 'd']; if (ot && ot.mv > .3 && (!me || me.mv < .12)) return tip(id === 'd' ? 'That was the big dabba. Play the small one.' : 'That was the small dabba. Play the big one.'); if (me?.sharp && eye.off[id]) { if (want === 'na' && me.i < .5) return tip('Too far in. Na lives on the rim.'); if (want === 'tin' && me.i < .28) return tip('That’s the black circle. Tin is just outside it.'); if (want === 'tin' && me.i > .76) return tip('That’s the rim, so it’s Na. Come in a little for Tin.'); if (want === 'tun' && me.i > .5) return tip('Aim for the middle of the black circle.'); if (want === 'te' && me.m > .75) return tip('Move in. Fingers land on the black circle.'); if (want === 'ka' && me.a > 60) return tip('Flatter. Drop the whole hand.'); } eye.learn(want, me); }
      ear.add(want, h.P); $$('.count i')[n++]?.classList.add('y'); ping('#f6b51e', [id]); tip(['Good.', 'Again.', 'One more.', 'Got it.'][Math.min(3, n - 1)]); if (n >= 4) { i++; const last_ = i >= TEACH.length; mute = perf() + .7; setTimeout(() => { if (!alive || mode !== 'teach') return; if (last_) { ear.build(); store.d.ear = ear.save(); keep(); store.save(); ready(true); } else step(); }, 750); } };
  }
  function show(b) { mute = perf() + 2.2; const k = want, m = mode, e = $('#tip'); if (e && m === 'teach') { e.textContent = 'Watch first…'; setTimeout(() => { if (alive && want === k && mode === m && $('#tip')?.textContent === 'Watch first…') $('#tip').textContent = `Now you. ${TEACH.indexOf(k) + 1} of ${TEACH.length}`; }, 2200); } hands(true, NEED[b].length === 1 ? DRUM[NEED[b][0]] : 0); demo([[b], [null], [b]], 100, {}); }
  const ping = (c, ids) => flash = { t: perf(), c, ids };

  /* ---- 5. coaching ---- */
  function ready(fresh) {
    mode = 'menu'; want = null; G.onhit = null; mic.min = null; panel(fresh ? 'I know your dabbas now' : 'What shall we work on?', `<div class="opts"><button class="opt big" data-m="drill"><b>One bol at a time</b><span>Ten hits each, with a fix after every one</span></button><button class="opt big" data-m="taal"><b>A whole taal</b><span>I wait until each stroke is right</span></button><button class="opt big" data-m="free"><b>Just name it</b><span>Play anything, I’ll call it out</span></button></div>`, (eye ? btn('gre', 'Move the rings', 1) : '') + btn('gte', 'Teach me again', 1));
    $$('[data-m]').forEach(x => x.onclick = () => ({ drill: pick, taal: pickT, free })[x.dataset.m]()); $('#gre') && ($('#gre').onclick = fit); $('#gte').onclick = teach;
  }
  function pick() { mode = 'menu'; panel('Which bol?', `<div class="book">${['na', 'tin', 'tun', 'te', 'ghe', 'ka', 'dha', 'dhin'].map(k => { const s = store.d.gscore?.[k]; return `<button class="word" data-k="${k}">${tok(k)}<span><b>${BOLS[k].n} <span class="deva" lang="hi">${BOLS[k].deva}</span></b><span>${s != null ? `Last time ${s} of 10 clean` : say(BOLS[k].how)}</span></span></button>`; }).join('')}</div>`, btn('gb', 'Back', 1)); $$('.word').forEach(w => w.onclick = () => drill(w.dataset.k)); $('#gb').onclick = () => ready(); }
  function pickT() { mode = 'menu'; panel('Which taal?', `<div class="opts">${Object.entries(TAALS).map(([k, t]) => `<button class="opt big" data-t="${k}"><b>${t.name}</b><span>${t.bols.split(' ').length} beats</span></button>`).join('')}</div>`, btn('gb', 'Back', 1)); $$('[data-t]').forEach(w => w.onclick = () => taal(w.dataset.t)); $('#gb').onclick = () => ready(); }
  const card = () => `<div class="verdict" id="vd" aria-live="polite"><div class="vt"><b id="vb">Ready</b><span id="vs">Play when you like.</span></div><div class="checks" id="vc"></div><canvas id="vf" width="256" height="192" hidden></canvas></div>`;
  function paint(r, h) {
    const vd = $('#vd'); if (!vd) return; const st = !want ? 'ok' : r.ok === true ? 'ok' : r.ok === 'almost' ? 'half' : 'no'; vd.className = `verdict ${st}`; $('#vb').textContent = want ? (st === 'ok' ? `${label(want)}. Yes.` : st === 'half' ? `${label(want)}, nearly` : r.got === want ? 'Not quite' : `That was ${label(r.got)}`) : label(r.got); $('#vs').textContent = say(want ? r.tip || (st === 'ok' ? ['Clean.', 'Same again.', 'That’s the one.'][G.log.length % 3] : 'Watch the hand and try again.') : r.conf < .5 ? `Not sure. Maybe ${label(Object.keys(r.p).sort((a, b) => r.p[b] - r.p[a])[1])}.` : eye ? 'Heard it and saw it.' : 'Heard it.');
    $('#vc').innerHTML = r.checks.map(c => `<span class="${c.ok == null ? 'na' : c.ok ? 'y' : 'n'}"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${c.ok == null ? '<path d="M6 12h12"/>' : c.ok ? '<path d="M5 12.500l4.500 4.500L19 7.500"/>' : '<path d="M7 7l10 10M17 7L7 17"/>'}</svg>${c.k}<em class="sr">${c.ok == null ? 'not seen' : c.ok ? 'good' : 'fix'}</em></span>`).join('');
    if (h?.fr) { const f = $('#vf'), x = f.getContext('2d'), ids = [...new Set((want ? NEED[want] : NEED[r.got]).map(p => DRUM[p]))], R = ids.map(i => eye.ring[i]), z = [Math.min(...R.map(q => q.cx - q.rx)), Math.max(...R.map(q => q.cx + q.rx)), Math.min(...R.map(q => q.cy - q.ry * 1.7)), Math.max(...R.map(q => q.cy + q.ry * 1.2))], cx = (z[0] + z[1]) / 2, cy = (z[2] + z[3]) / 2, w = Math.min(1, Math.max(z[1] - z[0], (z[3] - z[2])) * 1.08), ox = Math.min(1 - w, Math.max(0, cx - w / 2)), oy = Math.min(1 - w, Math.max(0, cy - w / 2)); f.hidden = false; f.height = Math.round(f.width / eye.ar); x.save(); if (mirror()) { x.translate(f.width, 0); x.scale(-1, 1); } x.drawImage(h.fr.c, ox * h.fr.c.width, oy * h.fr.c.height, w * h.fr.c.width, w * h.fr.c.height, 0, 0, f.width, f.height); skeleton(x, h.fr.H, p => [(p[0] - ox) / w * f.width, (p[1] - oy) / w * f.height], 2.4); x.restore(); }
    ping(st === 'ok' ? '#bfe6a4' : st === 'half' ? '#f6b51e' : '#ff5d5d', want ? NEED[want].map(p => DRUM[p]) : NEED[r.got].map(p => DRUM[p]));
  }
  function drill(b) {
    mode = 'play'; want = b; const R = []; G.log = R; panel(`${BOLS[b].n} <span class="deva" lang="hi">${BOLS[b].deva}</span>`, `<p>${say(BOLS[b].how)}</p>${card()}<div class="count ten">${'<i></i>'.repeat(10)}</div>`, btn('gdemo', `${ic('play')}Show me`, 1) + btn('gb', 'Another bol', 1)); $('#gdemo').onclick = () => show(b); $('#gb').onclick = pick; show(b);
    G.onhit = h => { if (R.length >= 10) return; const r = run(h, b); R.push(r); const d = $$('.count i')[R.length - 1]; d.classList.add(r.ok === true ? 'y' : r.ok ? 'h' : 'x'); paint(r, h); if (R.length === 10) setTimeout(() => alive && mode === 'play' && report(b, R), 1300); };
  }
  function report(b, R) {
    mode = 'menu'; const good = R.filter(r => r.ok === true).length, t = {}; R.forEach(r => r.ok !== true && r.tip && (t[r.tip] = (t[r.tip] || 0) + 1)); const top = Object.entries(t).sort((a, z) => z[1] - a[1])[0]; (store.d.gscore ||= {})[b] = good; K.practised(); store.save(); if (good >= 8) stage()?.pop(); const nx = ['na', 'tin', 'tun', 'te', 'ghe', 'ka', 'dha', 'dhin'], n = nx[nx.indexOf(b) + 1];
    panel(`${good} of 10 clean`, top ? `<p><b>Fix this first.</b> ${say(top[0])}</p><p>It came up ${top[1] === 1 ? 'once' : top[1] + ' times'}.</p>` : `<p>${good === 10 ? 'Every single one. Your hand knows this stroke now.' : 'Nothing major to fix.'}</p>`, btn('gag', 'Ten more', good >= 8) + (n && good >= 6 ? btn('gnx', `Try ${BOLS[n].n}`, good < 8) : '') + btn('gb', 'Pick a bol', 1)); $('#gag').onclick = () => drill(b); $('#gnx') && ($('#gnx').onclick = () => drill(n)); $('#gb').onclick = pick;
  }
  function taal(k) {
    const T = TAALS[k], all = parse(T.bols).beats.flat(), base = { ta: 'na', ti: 'te', ge: 'ghe', kat: 'ka', re: 'te', ki: 'ka', tu: 'tun' }; let i = 0, tries = 0, slips = 0; mode = 'play'; panel(T.name, `<div class="toks flow">${all.map((s, z) => tok(s, 'k' + z)).join('')}</div>${card()}`, btn('gb', 'Another taal', 1)); $('#gb').onclick = pickT; const R = G.log = [];
    const at = () => { want = base[all[i]] || canon(all[i]); K.mark(P, i); }; at();
    G.onhit = h => { if (i >= all.length) return; const r = run(h, want); R.push(r); paint(r, h); if (r.ok) { if (r.ok !== true) slips++; i++; tries = 0; } else { slips++; if (++tries >= 4) { tries = 0; i++; $('#vs').textContent = say('Moving on. Drill this one on its own later. ') + $('#vs').textContent; } } if (i < all.length) at(); else { K.mark(P); K.practised(); if (!slips) stage()?.pop(); mode = 'menu'; want = null; const c = $('#vb'); setTimeout(() => { if (!alive || mode !== 'menu') return; panel(slips ? `${T.name}, with ${slips} fix${slips > 1 ? 'es' : ''}` : `${T.name}, clean`, `<p>${slips ? 'Go round once more and see if you can halve that.' : 'Every stroke right. Now play it in time.'}</p>`, btn('gag', 'Go again') + `<a class="btn sm ghost" href="#/riyaaz/${k}">Play in time</a>` + btn('gb', 'Another taal', 1)); $('#gag').onclick = () => taal(k); $('#gb').onclick = pickT; }, 1200); } };
  }
  function free() { mode = 'play'; want = null; const R = G.log = []; panel('Play anything', `${card()}<div class="toks flow said" id="said"></div>`, btn('gb', 'Back', 1)); $('#gb').onclick = () => ready(); G.onhit = h => { const r = run(h, null); R.push(r); paint(r, h); const s = $('#said'); s.insertAdjacentHTML('beforeend', tok(r.got)); while (s.children.length > 24) s.firstChild.remove(); }; }
  const run = (h, w) => judge({ ear, eye, P: h.P, t: h.t, want: w });

  /* ---- a hit arrives from the mic ---- */
  function hit({ t, x, room }) {
    if (!alive) return; const at = perf() - (sound.ctx.currentTime - t) - .012; if (at < mute || !G.onhit) return; const P_ = listen(x, mic.sr);
    // wait for the camera to catch up with the ear
    const go = n => { if (!alive || !G.onhit) return; const lf = eye?.F[eye.F.length - 1]; if (eye && n < 9 && (!lf || lf.t < at + .12)) return setTimeout(go, 50, n + 1); const fr = thumbs.length ? thumbs.reduce((a, b) => Math.abs(b.t - at - .02) < Math.abs(a.t - at - .02) ? b : a) : null; let snap = null; if (fr) { const c = document.createElement('canvas'); c.width = fr.c.width; c.height = fr.c.height; c.getContext('2d').drawImage(fr.c, 0, 0); snap = { c, H: fr.H }; } G.onhit({ t: at, P: P_, fr: snap }); }; go(0);
  }
  G.close = () => { alive = false; mic.coach = null; closeCam(); cam.hidden = true; o.onpointerdown = o.onpointermove = o.onpointerup = null; if (!mic.cal) mic.stop(); };
  start(); return G;
}
