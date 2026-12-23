// The verdict. A last small network weighs what the ear and the eye each made of a hit against the bol you were asked for,
// says whether it was right, what you played instead, and what went wrong. Trained by tools/train/judge_net.py.
import { loadNet, run } from './net.js';
import { NAMES } from './ear.js';
import { NEED, DRUM, KIND } from './eye.js';
export const FAULTS = ['none', 'drum', 'one', 'extra', 'flam', 'in', 'out', 'late', 'lift', 'flat', 'arch', 'allfingers', 'noise'];
export const LAMPS = ['Sound', 'Dabba', 'Hands', 'Together', 'Spot', 'Fingers', 'Shape', 'Lift', 'Loudness', 'Timing'];
const LAMP = { drum: 'Dabba', one: 'Hands', extra: 'Hands', flam: 'Together', in: 'Spot', out: 'Spot', late: 'Lift', lift: 'Lift', flat: 'Shape', arch: 'Shape', allfingers: 'Fingers' };
let net = null; export async function loadJudge(url = 'assets/judge.bin') { return net ||= await loadNet(url); } export const setJudge = n => net = n;
const cl = (v, a, b) => v < a ? a : v > b ? b : v, lg = p => cl(Math.log(Math.max(p, 1e-9)), -8, 0), two = b => NEED[b].length > 1;
// 47 numbers: what was asked, what the ear thinks, what the eye saw of each hand, how they agree, and how far this is from your usual
export function facts(want, h, d, b) {
  const x = new Float32Array(47); let k = 0; for (const n of NAMES) x[k++] = n === want ? 1 : 0; for (const n of NAMES) x[k++] = lg(h.p[n] ?? 0) / 4 + 1; x[k++] = cl(Math.log(Math.max(1e-6, h.noise) / Math.max(1e-6, 1 - h.noise)), -6, 6) / 3; x[k++] = Math.min(h.near, 60) / 30;
  for (const [s, id] of [[d, 'd'], [b, 'b']]) { if (!s) { k += KIND[id].length + 7; continue; } for (const n of KIND[id]) x[k++] = lg(s.p[n]) / 4 + 1; x[k++] = s.a[0] / 2; x[k++] = s.a[1] / 2; x[k++] = cl(s.a[2], -5, 5) / 3; x[k++] = cl(s.a[3], -5, 5) / 3; x[k++] = s.a[4] / 1.5; x[k++] = s.a[5]; x[k++] = Math.min(s.n, 5) / 5; }
  x[k++] = d ? 1 : 0; if (want) { let o = 0; for (const n of NAMES) if (n !== want) o = Math.max(o, h.p[n] ?? 0); x[k++] = cl(lg(h.p[want] ?? 0) - lg(o), -8, 8) / 4; if (d) { x[k++] = lg(d.p[NEED[want].find(q => DRUM[q] === 'd') || 'still']) / 4 + 1; x[k++] = lg(b.p[NEED[want].find(q => DRUM[q] === 'b') || 'still']) / 4 + 1; } else k += 2; const u = h.dist[want], v = h.spread[want]; x[k++] = Math.min(u, 90) / 30; x[k++] = Math.min(v, 60) / 30; x[k++] = cl(Math.log((u + 2) / (v + 2)), -3, 3); } return x;
}
const soft = a => { const t = Math.max(...a), e = Array.from(a, v => Math.exp(v - t)), s = e.reduce((p, v) => p + v, 0); return e.map(v => v / s); };
// lv: loudness against how you usually play, in dB. dt: seconds early (-) or late (+), only when playing in time
export function verdict({ ear, eye, P, t, want, lv = null, dt = null }) {
  const h = ear.name(P), d = eye ? eye.at(t, 'd') : null, b = eye ? eye.at(t, 'b') : null, y = run(net, facts(want, h, d, b), 1, 1, 1), cut = net.extra.cut, nm = soft(y.slice(14)), f = soft(y.slice(1, 14)), okp = 1 / (1 + Math.exp(-y[0]));
  const p = Object.fromEntries(NAMES.map((n, i) => [n, nm[i]])), got = NAMES[nm.indexOf(Math.max(...nm))], still = d && d.p.still > .5 && b.p.still > .5, out = { got, conf: p[got], p, okp, h, d, b, noise: h.noise > (eye ? .5 : .8) && (still || !eye), f: Object.fromEntries(FAULTS.map((n, i) => [n, f[i]])), lamps: {}, lv, dt };
  if (!want) return out; const c = eye ? 0 : 2; out.ok = okp > cut[c] ? true : okp > cut[c + 1] ? 'almost' : false;
  let fault = FAULTS.slice(1, 12).reduce((a, n) => out.f[n] > out.f[a] ? n : a, 'drum'); if (out.ok === true) fault = null; out.fault = fault; out.tip = fault ? tip(want, fault, got) : '';
  const L = out.lamps, both = two(want), left = NEED[want].some(q => DRUM[q] === 'b'), right = NEED[want].some(q => DRUM[q] === 'd'), bad = {}; for (const n in LAMP) bad[LAMP[n]] = (bad[LAMP[n]] || 0) + out.f[n];
  const on = { Sound: 1, Dabba: 1, Hands: 1, Together: both && eye, Spot: right && eye, Fingers: right && want !== 'te' && eye, Shape: left && eye, Lift: 1, Loudness: lv != null, Timing: dt != null };
  for (const k of LAMPS) L[k] = !on[k] ? null : k === 'Sound' ? out.ok === true || (h.p[want] ?? 0) > .25 : k === 'Loudness' ? Math.abs(lv) < 11 : k === 'Timing' ? Math.abs(dt) < .09 : !(out.ok !== true && (bad[k] > .3 || LAMP[fault] === k));
  if (out.ok === true && L.Loudness === false) out.tip = lv < 0 ? 'Right, but shy. Let the hand drop a bit further.' : 'Right, but you don’t need to hit that hard.';
  if (out.ok === true && L.Timing === false) { out.ok = 'almost'; out.fault = 'time'; out.tip = dt < 0 ? 'Right stroke, a little early.' : 'Right stroke, a little late.'; }
  return out;
}
export function tip(w, f, got) {
  const r = w === 'dha' ? 'na' : w === 'dhin' ? 'tin' : w, n = w[0].toUpperCase() + w.slice(1), gb = got && NEED[got].length === 1 && DRUM[NEED[got][0]] === 'b', T = {
    drum: DRUM[NEED[w][0]] === 'd' ? 'That was the big dabba. Play the small one.' : 'That was the small dabba. Play the big one.',
    one: gb ? 'Only the left hand played. Bring the right one down with it.' : 'Only the right hand played. Bring the left one down with it.',
    extra: `Both dabbas sounded. Only the ${DRUM[NEED[w][0]] === 'd' ? 'right' : 'left'} hand plays ${n}.`, flam: 'That was two hits, one after the other. Drop both hands at the same moment.',
    in: r === 'na' ? 'Too far in. Move your index finger out to the rim.' : 'That’s the black circle. Slide your index finger out a little.', out: r === 'tin' ? 'That’s the rim, so it rang like Na. Come in a little.' : r === 'tun' ? 'Too far out. Aim for the middle of the black circle.' : r === 'na' ? 'You caught the edge of the tub. Come in a little.' : 'Move in, onto the black circle.',
    late: w === 'ghe' ? 'The hand stayed down and choked it. Bounce straight off.' : 'Your finger stayed down and choked the ring. Lift it the instant it lands.', lift: 'It rang. Leave your fingers down after they land.', flat: 'Your left hand is flat. Arch it and strike with the fingertips.', arch: 'Your left hand is arched. Drop the whole hand flat.', allfingers: 'All your fingers hit. Only the index plays this one.',
  }; return T[f] || 'Listen to the example once more.';
}
