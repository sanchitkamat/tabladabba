// A tiny neural-network runner. Reads weights trained by tools/train and does the sums in plain JavaScript.
// File: length of header, JSON header { layers, extra }, then one byte per weight and four per bias.
export async function loadNet(url) {
  const r = await fetch(url); if (!r.ok) throw new Error(url + ' ' + r.status); return readNet(await r.arrayBuffer());
}
export function readNet(buf) {
  const dv = new DataView(buf), n = dv.getUint32(0, true), h = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n))); let o = 4 + n;
  const f32 = k => { const a = new Float32Array(buf.slice(o, o + k * 4)); o += k * 4; return a; }, i8 = k => { const a = new Int8Array(buf, o, k); o += k; return a; };
  const weights = (rows, cols) => { const s = f32(rows), q = i8(rows * cols), w = new Float32Array(rows * cols); for (let r = 0, k = 0; r < rows; r++) for (let c = 0; c < cols; c++, k++) w[k] = q[k] * s[r]; return w; };
  for (const l of h.layers) { l.w = weights(l.o, l.t === 'dense' ? l.i : l.i * l.kh * l.kw); l.b = f32(l.o); }
  for (const k in h.extra) { const [rows, cols] = h.extra[k]; h.extra[k] = f32(rows * cols); } return h;
}
// 3x3 (or 1xk) convolution over C x H x W, zero edges, any stride, optional skip connection, then max(0, x)
function conv(x, C, H, W, L) {
  const { o, kh, kw, sh, sw, w, b } = L, ph = kh >> 1, pw = kw >> 1, H2 = H + 2 * ph, W2 = W + 2 * pw, h = Math.ceil(H / sh), v = Math.ceil(W / sw), y = new Float32Array(o * h * v), P = new Float32Array(C * H2 * W2), ks = kh * kw;
  for (let c = 0; c < C; c++) for (let r = 0; r < H; r++) P.set(x.subarray((c * H + r) * W, (c * H + r + 1) * W), (c * H2 + r + ph) * W2 + pw);
  for (let q = 0; q < o; q++) {
    const at = q * h * v;
    for (let c = 0; c < C; c++) {
      const k = (q * C + c) * ks, base = c * H2 * W2;
      if (kh === 3) { const a0 = w[k], a1 = w[k + 1], a2 = w[k + 2], b0 = w[k + 3], b1 = w[k + 4], b2 = w[k + 5], c0 = w[k + 6], c1 = w[k + 7], c2 = w[k + 8]; for (let r = 0; r < h; r++) { let i = base + r * sh * W2, j = i + W2, m = j + W2, t = at + r * v; for (let e = 0; e < v; e++, i += sw, j += sw, m += sw, t++) y[t] += a0 * P[i] + a1 * P[i + 1] + a2 * P[i + 2] + b0 * P[j] + b1 * P[j + 1] + b2 * P[j + 2] + c0 * P[m] + c1 * P[m + 1] + c2 * P[m + 2]; } }
      else for (let e = 0; e < v; e++) { let s = 0; for (let z = 0; z < kw; z++) s += w[k + z] * P[base + e * sw + z]; y[at + e] += s; }
    }
    for (let t = at, z = at + h * v, e = b[q]; t < z; t++) { y[t] += e; if (L.res) y[t] += x[t]; if (y[t] < 0) y[t] = 0; }
  }
  return [y, o, h, v];
}
function dense(x, L) { const { i, o, w, b } = L, y = new Float32Array(o); for (let q = 0; q < o; q++) { let s = b[q]; const k = q * i; for (let j = 0; j < i; j++) s += w[k + j] * x[j]; y[q] = L.res ? s + x[q] : s; if (L.relu && y[q] < 0) y[q] = 0; } return y; }
// x: Float32Array of C x H x W numbers
export function run(net, x, C, H, W) { for (const L of net.layers) if (L.t === 'conv') [x, C, H, W] = conv(x, C, H, W, L); else x = dense(x, L); return x; }
