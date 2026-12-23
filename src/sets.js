// Practice sets for Guru mode.
export const PAIRS = [
  ['na', 'tin', 'On the rim, or just inside it'], ['tin', 'tun', 'Outside the black circle, or in the middle of it'], ['tun', 'te', 'Lift off, or stay down'], ['ghe', 'ka', 'Arched and bouncing, or flat and still'],
  ['na', 'dha', 'One hand, or both'], ['ghe', 'dhin', 'Left alone, or with a soft Tin'], ['te', 'ka', 'Closed on the right, closed on the left'], ['dha', 'dhin', 'Both hands, sharp or soft'],
];
export const WORDS = [
  ['te te', 'Two different fingers, both stay down'], ['ghe na', 'Left, then right'], ['na na tin', 'Rim, rim, then come in'], ['ka te', 'Closed left, closed right'], ['dha te te', 'The first word of most tabla'],
  ['tun na ka te', 'Middle, rim, then two closed ones'], ['dha ge na ti', 'Half of Keherwa'], ['te re ki te', 'The famous one, very slowly'], ['dha dha dhin na', 'Both hands three times, then let go of the left'], ['dha te te dha te te dha dha tun na', 'The Teental kaida, first line'],
];
export const ECHO = [
  { n: 'Two strokes', len: 2, of: ['na', 'ghe'] }, { n: 'Three strokes', len: 3, of: ['na', 'ghe', 'te', 'ka'] }, { n: 'Four strokes', len: 4, of: ['na', 'ghe', 'te', 'ka', 'dha'] }, { n: 'Six strokes', len: 6, of: ['na', 'tin', 'tun', 'te', 'ghe', 'ka', 'dha', 'dhin'] },
];
export const TIMED = [
  ['na - ghe -', 'Alternate hands', 60], ['na na ghe -', 'Two and one', 64], ['dha - te te', 'Dha, then two closed', 60], ['dha ge na ti na ka dhin na', 'Keherwa', 66], ['dha dhin na dha tin na', 'Dadra', 72], ['tin tin na dhin na dhin na', 'Rupak', 66], ['dha dhin dhin dha dha dhin dhin dha dha tin tin na na dhin dhin dha', 'Teental', 70],
];
const pick = a => a[Math.floor(Math.random() * a.length)];
// a shuffled run where neither stroke comes up more than three times in a row
export function mixed(a, n) { const o = []; while (o.length < n) { const c = pick(a), k = o.slice(-3); if (k.length === 3 && k.every(x => x === c)) continue; o.push(c); } for (const x of a) if (!o.includes(x)) o[Math.floor(Math.random() * n)] = x; return o; }
export function phrase(l) { let p; do p = Array.from({ length: l.len }, () => pick(l.of)); while (new Set(p).size < 2); const gaps = p.map((_, i) => i && l.len > 2 && Math.random() < .3 ? .5 : 1); return { p, gaps }; }
// what you get wrong most, from the running notes on every bol. n counts fade, so old trouble is forgiven
export function note(led, bol, r) { const q = led[bol] ||= { n: 0, ok: 0, f: {} }; q.n = q.n * .94 + 1; q.ok = q.ok * .94 + (r.ok === true ? 1 : r.ok ? .5 : 0); for (const k in q.f) q.f[k] *= .94; if (r.ok !== true && r.fault) q.f[r.fault] = (q.f[r.fault] || 0) + 1; }
export function weak(led) { return Object.entries(led || {}).filter(([, q]) => q.n >= 4).map(([b, q]) => ({ b, p: q.ok / q.n, f: Object.entries(q.f).sort((a, z) => z[1] - a[1])[0]?.[0] })).filter(q => q.p < .9).sort((a, z) => a.p - z.p).slice(0, 3); }
