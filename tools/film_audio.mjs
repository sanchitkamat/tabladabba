// node film_audio.mjs NAME out.wav : lays the synth over the same hit list the picture uses
import { FILMS } from './film.js'; import { render, renderDrone, renderHead } from '../src/synth.js'; import { strokes } from '../src/bols.js'; import fs from 'fs';
const [, , name, out] = process.argv, F = FILMS[name](), sr = 44100, N = F.dur * sr | 0, L = new Float32Array(N), R = new Float32Array(N);
const add = (b, t, g, pan) => { const o = t * sr | 0; for (let i = 0; i < b.length && o + i < N; i++) { L[o + i] += b[i] * g * (1 - Math.max(0, pan)); R[o + i] += b[i] * g * (1 + Math.min(0, pan)); } };
for (const h of F.hits) if (h.head) add(renderHead(h.head, sr), h.t, .9, 0); else for (const s of strokes(h.sy)) add(render(s, F.kit || 'tabla', sr), h.t, h.ghost ? .5 : .8, s === 'ghe' || s === 'ka' ? -.25 : .25);
// short room
for (const [ms, g] of [[23, .12], [41, .09], [67, .06], [97, .035]]) { const d = ms * sr / 1000 | 0; for (const [a, b] of [[L, R], [R, L]]) { const c = a.slice(); for (let i = d; i < N; i++) b[i] += c[i - d] * g; } }
const dr = renderDrone(sr); for (let i = 0; i < N; i++) { const t = i / sr, e = Math.min(1, t / 1.5, (F.dur - t) / 1.5), v = dr[i % dr.length] * (F.drone ? .26 : .17) * e; L[i] += v; R[i] += v; }
let pk = 0; for (let i = 0; i < N; i++) pk = Math.max(pk, Math.abs(L[i]), Math.abs(R[i])); const g = .89 / pk, b = Buffer.alloc(44 + N * 4); b.write('RIFF', 0); b.writeUInt32LE(36 + N * 4, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(2, 22); b.writeUInt32LE(sr, 24); b.writeUInt32LE(sr * 4, 28); b.writeUInt16LE(4, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N; i++) { b.writeInt16LE(L[i] * g * 32767 | 0, 44 + i * 4); b.writeInt16LE(R[i] * g * 32767 | 0, 46 + i * 4); } fs.writeFileSync(out, b); console.log(name, F.dur);
