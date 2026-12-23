import * as T from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { BOLS, canon } from './bols.js';

const S = { R: .78, H: 1.0, x: 1.06 }, B = { R: 1.12, H: 1.08, x: -1.12 };
const RB = .8;                       // base radius / top radius
const SY = { d: .4, b: .36, off: .2 }; // black circle radius (x R) and how far it sits off centre on the big one
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ease = x => x * x * (3 - 2 * x), easeIn = x => x * x * x;

// What each build step looks like. Values are spring targets.
const P0 = { gravy: 0, lidS: 2, lidB: 2, hole: 1, bal: 1, band: 1, sy: 1, tow: 1, hand: 1 };
const POSES = {
  full:   { ...P0, gravy: 1 },
  play:   P0,
  save:   { ...P0, gravy: 1, lidS: 1, lidB: 1, hole: 0, bal: 0, band: 0, sy: 0, tow: 0, hand: 0 },
  wash:   { ...P0, lidS: 1, lidB: 1, hole: 0, bal: 0, band: 0, sy: 0, tow: 0, hand: 0 },
  hole:   { ...P0, bal: 0, band: 0, sy: 0, tow: 0, hand: 0 },
  tape:   { ...P0, sy: 0, tow: 0, hand: 0 },
  circle: { ...P0, tow: 0, hand: 0 },
  towel:  { ...P0, hand: 0 },
};

function canvasTex(w, h, draw, rep) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4;
  if (rep) { t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(...rep); } return t;
}
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

// Thin plastic: see-through face on, milky at grazing angles, highlights always show.
function plastic(color, a0, a1, o = {}) {
  const m = new T.MeshPhysicalMaterial({ color, roughness: .2, clearcoat: 1, clearcoatRoughness: .12, transparent: true, depthWrite: false, envMapIntensity: 1.1, ...o });
  m.onBeforeCompile = s => {
    s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', `
      float fr = pow(1. - abs(dot(normalize(vViewPosition), normal)), 2.2);
      float hl = dot(reflectedLight.directSpecular + reflectedLight.indirectSpecular, vec3(.33));
      diffuseColor.a = clamp(mix(${a0.toFixed(3)}, ${a1.toFixed(3)}, fr) + max(0., hl - .42) * .9, 0., 1.) * opacity;
      #include <opaque_fragment>`);
  }; return m;
}
// flat disc as a polar grid so it can ripple
function polar(R, rings = 12, segs = 44) {
  const p = [0, 0, 0], uv = [.5, .5], ix = [];
  for (let i = 1; i <= rings; i++) for (let j = 0; j < segs; j++) {
    const a = j / segs * Math.PI * 2, r = R * i / rings; p.push(Math.cos(a) * r, 0, Math.sin(a) * r); uv.push(.5 + .5 * Math.cos(a) * i / rings, .5 + .5 * Math.sin(a) * i / rings);
  }
  for (let j = 0; j < segs; j++) ix.push(0, 1 + (j + 1) % segs, 1 + j);
  for (let i = 0; i < rings - 1; i++) for (let j = 0; j < segs; j++) {
    const a = 1 + i * segs + j, b = 1 + i * segs + (j + 1) % segs, c = a + segs, d = b + segs; ix.push(a, b, c, b, d, c);
  }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); return g;
}
const lathe = (pts, n = 72) => new T.LatheGeometry(pts.map(([x, y]) => new T.Vector2(x, y)), n);

export class Stage {
  constructor(canvas, { film = false } = {}) {
    this.canvas = canvas; this.film = film; this.now = 0; this.hits = []; this.fx = []; this.lefty = false; this.zones = {};
    const r = this.r = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: film, powerPreference: 'high-performance' });
    r.outputColorSpace = T.SRGBColorSpace; r.toneMapping = T.NeutralToneMapping; r.toneMappingExposure = .82; r.shadowMap.enabled = true; r.shadowMap.type = T.PCFShadowMap; r.setClearColor(0, 0);
    this.scene = new T.Scene(); const pm = new T.PMREMGenerator(r); this.scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture; this.scene.environmentIntensity = .55;
    this.cam = new T.PerspectiveCamera(26, 1, .1, 80);
    const key = new T.DirectionalLight('#fff1dc', 2.5); key.position.set(-3.6, 6.5, 2.6); key.castShadow = true; key.shadow.mapSize.set(1536, 1536); key.shadow.radius = 7; key.shadow.bias = -.0006; key.shadow.normalBias = .02;
    Object.assign(key.shadow.camera, { left: -3.6, right: 3.6, top: 3.6, bottom: -3.6, far: 16 });
    const rim = new T.DirectionalLight('#cfe9ff', 1.2); rim.position.set(4, 3, -5); this.scene.add(key, rim);
    const fl = new T.Mesh(new T.PlaneGeometry(40, 40), new T.ShadowMaterial({ opacity: .3, color: '#04120c' })); fl.rotation.x = -Math.PI / 2; fl.receiveShadow = true; this.scene.add(fl); this.floor = fl;
    this.world = new T.Group(); this.scene.add(this.world);
    this.p = {}; for (const k in POSES.full) this.p[k] = { x: POSES.full[k], v: 0, to: POSES.full[k] };
    this.d = this.makeDrum('d', S); this.b = this.makeDrum('b', B);
    this.view = { az: 0, el: .86, W: 4.9, Hh: 3.1, y: .75, cx: 0, cy: 0, cw: 1, ch: 1, set: false }; this.viewTo = { ...this.view };
    this.ray = new T.Raycaster(); this.hands = null; this.glyphs = {};
  }
  async loadHands(url) {
    const buf = await (await fetch(url)).arrayBuffer(), dv = new DataView(buf), hl = dv.getUint32(0, true), h = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, hl))); let o = 4 + hl;
    const take = (C, n, b) => { const a = new C(buf.slice(o, o + n * b)); o += n * b; return a; };
    const pos = take(Float32Array, h.v * 3, 4), idx = take(Uint32Array, h.f * 3, 4), nor = take(Int8Array, h.v * 4, 1), si = take(Uint8Array, h.v * 4, 1), sw = take(Uint8Array, h.v * 4, 1), col = take(Uint8Array, h.v * 4, 1);
    this.hands = { d: this.makeHand(h, pos, idx, nor, si, sw, col, 1), b: this.makeHand(h, pos, idx, nor, si, sw, col, -1) };
    this.solvePoses();
  }
  makeDrum(id, D) {
    const g = new T.Group(); g.position.x = D.x; this.world.add(g); const o = { id, D, g }, { R, H } = D, big = id === 'b';
    const wall = [[0, .015], [R * RB - .05, .015], [R * RB, .05], [R * .955, H * .8], [R * .975, H * .81], [R * .965, H * .86], [R * .985, H * .87], [R, H * .97], [R * 1.055, H * .972], [R * 1.055, H]];
    const tg = lathe(wall); const mk = side => { const m = new T.Mesh(tg, plastic('#f6fbff', .2, .92, { side })); return m; };
    const bk = mk(T.BackSide), fr = mk(T.FrontSide); bk.renderOrder = 1; fr.renderOrder = 4; fr.castShadow = true; g.add(bk, fr);
    // gravy
    const gt = canvasTex(256, 256, (c, w, h) => {
      c.fillStyle = big ? '#d9541e' : '#3f7d2a'; c.fillRect(0, 0, w, h);
      for (let i = 0; i < 90; i++) { c.fillStyle = big ? ['#f07a2b55', '#b93c1055', '#ffb35a44'][i % 3] : ['#5fa03a55', '#2c611c66', '#8cc05544'][i % 3]; c.beginPath(); c.arc(rnd() * w, rnd() * h, 4 + rnd() * 26, 0, 7); c.fill(); }
      if (big) { c.strokeStyle = '#fff3dc'; c.lineCap = 'round'; for (let k = 0; k < 2; k++) { c.lineWidth = 6 - k * 2; c.beginPath(); for (let a = 0; a < 15; a += .1) { const q = 14 + a * 5.4, X = w / 2 + Math.cos(a + k * 2.6) * q, Y = h / 2 + Math.sin(a + k * 2.6) * q; a ? c.lineTo(X, Y) : c.moveTo(X, Y); } c.stroke(); } }
      for (let i = 0; i < 26; i++) { c.fillStyle = big ? '#2f7a33' : '#cfe8a0'; c.save(); c.translate(rnd() * w, rnd() * h); c.rotate(rnd() * 6); c.fillRect(0, 0, 3 + rnd() * 5, 2 + rnd() * 3); c.restore(); }
    });
    const gm = new T.MeshPhysicalMaterial({ map: gt, roughness: .28, clearcoat: .8, clearcoatRoughness: .2 }), gs = new T.MeshPhysicalMaterial({ color: big ? '#cf4c18' : '#3b7527', roughness: .4, clearcoat: .5 });
    o.surf = new T.Mesh(polar(1), gm); o.side = new T.Mesh(new T.CylinderGeometry(1, 1, 1, 56, 1, true), gs); o.surf.renderOrder = o.side.renderOrder = 2; g.add(o.side, o.surf);
    if (!big) { o.cubes = [[.28, .1, .4], [-.2, .25, 1.2], [-.02, -.3, 2]].map(([x, z, ry]) => { const m = new T.Mesh(new T.BoxGeometry(.2, .16, .2, 1, 1, 1), new T.MeshPhysicalMaterial({ color: '#fdf3dd', roughness: .6 })); m.userData = { x, z, ry }; m.renderOrder = 2; g.add(m); return m; }); }
    o.foam = Array.from({ length: 22 }, () => { const m = new T.Mesh(this.bubG ||= new T.SphereGeometry(1, 16, 12), this.bubM ||= new T.MeshPhysicalMaterial({ color: '#fff', roughness: .1, clearcoat: 1, transparent: true, opacity: .8 })); m.userData = { a: rnd() * 6.283, r: Math.sqrt(rnd()) * .78, s: .05 + rnd() * .11, h: rnd() }; m.renderOrder = 3; g.add(m); return m; });
    // lid
    const L = new T.Group(); L.position.y = H; g.add(L); o.lid = L;
    const lp = [[R * 1.09, -.1], [R * 1.1, .02], [R * 1.075, .05], [R * 1.02, .05], [R * .985, .012], [R * .95, .012], [R * .93, .03], [R * .9, .03]];
    const lm = plastic('#ffffff', .46, .97, { side: T.DoubleSide, roughness: .3 }); const ls = new T.Mesh(lathe(lp), lm); ls.renderOrder = 5; ls.castShadow = true; o.lidTop = new T.Mesh(polar(R * .9), lm); o.lidTop.position.y = .03; o.lidTop.renderOrder = 5; L.add(ls, o.lidTop);
    o.lidMat = lm; o.top = .035;
    { // packing-tape head: strips land one by one, then the finished head takes over
      const bal = o.bal = new T.Group(); bal.position.y = H; g.add(bal); const base = big ? '#d5174f' : '#f4f7f5', edge = big ? '#7d0a2e' : '#9fb3aa';
      const tx = canvasTex(512, 512, (c, w, h) => { c.fillStyle = base; c.fillRect(0, 0, w, h); for (let k = 0; k < 2; k++) for (let i = -3; i < 4; i++) { c.save(); c.translate(w / 2, h / 2); c.rotate(k * Math.PI / 2 + .12 * (k ? 1 : -1)); const y = i * 82; c.fillStyle = big ? (k ? '#e42a62' : '#c81148') : (k ? '#ffffff' : '#e6eeea'); c.globalAlpha = .5; c.fillRect(-w, y - 50, w * 2, 100); c.globalAlpha = .55; c.fillStyle = edge; c.fillRect(-w, y - 50, w * 2, 2); c.fillStyle = '#fff'; c.globalAlpha = .4; c.fillRect(-w, y - 47, w * 2, 2); c.restore(); } });
      const bm = o.balMat = new T.MeshPhysicalMaterial({ map: tx, roughness: .3, clearcoat: .8, clearcoatRoughness: .22, side: T.DoubleSide, transparent: true }), sm = o.skMat = new T.MeshPhysicalMaterial({ color: base, roughness: .3, clearcoat: .8, clearcoatRoughness: .22, side: T.DoubleSide, transparent: true });
      o.headA = big ? 1 : .8; o.mem = new T.Mesh(polar(R * 1.03, 14, 52), bm); o.mem.position.y = .035; o.mem.receiveShadow = true; o.mem.renderOrder = 5;
      const sk = new T.Mesh(lathe([[R * 1.03, .035], [R * 1.066, .02], [R * 1.074, -.03], [R * 1.045, -.08], [R * 1.012, -.13], [R * 1.0, -.24]], 96), sm); sk.renderOrder = 5; sk.castShadow = true; bal.add(o.mem, sk);
      const wp = [[R * 1.082, .012], [R * 1.088, -.004], [R * 1.088, -.05], [R * 1.06, -.075]]; o.wrap = new T.Mesh(lathe(wp, 96), new T.MeshPhysicalMaterial({ color: big ? '#f6b51e' : '#1f8a5b', roughness: .4, clearcoat: .5, side: T.DoubleSide })); o.wrap.renderOrder = 6; o.wrap.castShadow = true; g.add(o.wrap);
      o.strips = []; for (let i = 0; i < 6; i++) { const k = i % 2, off = [0, 0, -.62, -.62, .62, .62][i] * R, hw = .36 * R, rr = R * 1.07, sh = new T.Shape(), pts = []; for (let q = 0; q <= 10; q++) { const v = off - hw + 2 * hw * q / 10; pts.push([Math.sqrt(Math.max(0, rr * rr - v * v)), v]); } sh.moveTo(-pts[0][0], pts[0][1]); pts.forEach(p => sh.lineTo(p[0], p[1])); [...pts].reverse().forEach(p => sh.lineTo(-p[0], p[1])); const m = new T.Mesh(new T.ShapeGeometry(sh, 4), new T.MeshPhysicalMaterial({ color: big ? (k ? '#e42a62' : '#cf1550') : (k ? '#ffffff' : '#e2ece7'), roughness: .28, clearcoat: .9, side: T.DoubleSide, transparent: true, opacity: .86 })); m.rotation.set(-Math.PI / 2, 0, k * Math.PI / 2 + .12 * (k ? 1 : -1)); m.renderOrder = 5; m.castShadow = true; g.add(m); o.strips.push(m); }
      if (big) { // vent hole, low on the side
        const ho = o.hole = new T.Group(), an = .42, y = H * .41, rr = R * (RB + (.955 - RB) * .41 / .8) + .012; const d = new T.Mesh(new T.CircleGeometry(.15, 40), new T.MeshBasicMaterial({ color: '#0b1a15' })), rg = new T.Mesh(new T.TorusGeometry(.155, .014, 10, 48), new T.MeshPhysicalMaterial({ color: '#fff', roughness: .3 })); ho.add(d, rg); ho.position.set(Math.sin(an) * rr, y, Math.cos(an) * rr); ho.rotation.order = 'YXZ'; ho.rotation.set(.19, an, 0); d.renderOrder = rg.renderOrder = 6; g.add(ho); }
    }
    // black tape circle
    const sh = new T.Shape(), sr = R * (big ? SY.b : SY.d); for (let i = 0; i <= 64; i++) { const a = i / 64 * 6.2832, q = sr * (1 + .012 * Math.sin(a * 7) + .008 * Math.sin(a * 13)); i ? sh.lineTo(Math.cos(a) * q, Math.sin(a) * q) : sh.moveTo(Math.cos(a) * q, Math.sin(a) * q); }
    o.sy = new T.Mesh(new T.ExtrudeGeometry(sh, { depth: .012, bevelEnabled: true, bevelSize: .008, bevelThickness: .006, bevelSegments: 2 }), new T.MeshPhysicalMaterial({ color: '#16181a', roughness: .42, clearcoat: .35, clearcoatRoughness: .4 }));
    o.sy.rotation.x = -Math.PI / 2; o.sy.renderOrder = 6; o.sy.receiveShadow = true; g.add(o.sy); o.syZ = big ? -R * SY.off : 0;
    // rolled tea towel
    const st = canvasTex(64, 128, (c, w, h) => { c.fillStyle = big ? '#f6b51e' : '#fbfaf3'; c.fillRect(0, 0, w, h); c.fillStyle = big ? '#fff6df' : '#d5174f'; c.fillRect(0, 0, w, 40); c.fillStyle = big ? '#c2360f' : '#f6b51e'; c.fillRect(0, 48, w, 7); c.globalAlpha = .1; c.fillStyle = '#000'; for (let y = 0; y < h; y += 3) c.fillRect(0, y, w, 1); }, [1, 1]);
    const tr = R * RB + .1, tgm = new T.TorusGeometry(tr, .17, 22, 110), tu = tgm.attributes.uv, tp = tgm.attributes.position;
    for (let i = 0; i < tu.count; i++) { const u = tu.getX(i), v = tu.getY(i); tu.setXY(i, v, u * 13 + v * 1); const a = u * 6.2832, k = 1 + .035 * Math.sin(a * 13 + v * 6.283) + .02 * Math.sin(a * 5); const cx = Math.cos(a) * tr, cy = Math.sin(a) * tr; tp.setXYZ(i, cx + (tp.getX(i) - cx) * k, cy + (tp.getY(i) - cy) * k, tp.getZ(i) * k * .9); }
    tgm.computeVertexNormals(); o.tow = new T.Mesh(tgm, new T.MeshStandardMaterial({ map: st, roughness: .95 })); o.tow.rotation.x = -Math.PI / 2; o.tow.position.set(D.x, .15, 0); o.tow.castShadow = o.tow.receiveShadow = true; this.world.add(o.tow);
    // where-to-hit overlays
    const zmat = () => new T.MeshBasicMaterial({ toneMapped: false, color: '#ffc21f', transparent: true, opacity: 0, depthWrite: false, side: T.DoubleSide, polygonOffset: true, polygonOffsetFactor: -4 });
    const zone = (name, geo, z = 0) => { const m = new T.Mesh(geo, zmat()); m.rotation.x = -Math.PI / 2; m.position.set(0, H + .066, z); m.renderOrder = 7; g.add(m); this.zones[name] = { m, on: 0, x: 0 }; };
    if (big) { const s = new T.Shape(); s.absarc(0, 0, R, 0, Math.PI * 2); const ho = new T.Path(); ho.absarc(0, R * SY.off, R * SY.b * 1.03, 0, Math.PI * 2, true); s.holes.push(ho); zone('ghe', new T.ShapeGeometry(s, 48)); zone('ka', new T.CircleGeometry(R * SY.b * .98, 48), o.syZ); }
    else { zone('na', new T.RingGeometry(R * .8, R * 1.04, 64)); zone('tin', new T.RingGeometry(R * .43, R * .78, 64)); zone('te', new T.CircleGeometry(R * .39, 48)); zone('tun', new T.CircleGeometry(R * .39, 48)); }
    // invisible tap targets
    const inv = new T.MeshBasicMaterial({ visible: false, side: T.DoubleSide }); const pk = new T.Mesh(new T.CircleGeometry(R * 1.12, 40), inv), ps = new T.Mesh(new T.CylinderGeometry(R * 1.1, R * .95, H + .3, 28, 1, true), inv);
    pk.rotation.x = -Math.PI / 2; pk.position.y = H + .05; ps.position.y = H / 2 - .1; pk.userData = { drum: id, top: 1 }; ps.userData = { drum: id }; g.add(pk, ps); o.picks = [pk, ps];
    return o;
  }
  makeHand(h, pos, idx, nor, si, sw, col, sgn) {
    const P = pos.slice(), I = idx.slice(), N = nor.slice(); if (sgn < 0) { for (let i = 0; i < h.v; i++) { P[i * 3] *= -1; N[i * 4] *= -1; } for (let i = 0; i < I.length; i += 3) { const t = I[i]; I[i] = I[i + 1]; I[i + 1] = t; } }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setAttribute('normal', new T.BufferAttribute(N, 4, true)); g.setIndex(new T.BufferAttribute(I, 1));
    const nn = new Float32Array(h.v * 3); for (let i = 0; i < h.v; i++) for (let k = 0; k < 3; k++) nn[i * 3 + k] = N[i * 4 + k] / 127; g.setAttribute('normal', new T.BufferAttribute(nn, 3));
    g.setAttribute('skinIndex', new T.BufferAttribute(si, 4)); g.setAttribute('skinWeight', new T.BufferAttribute(sw, 4, true));
    const cc = new Float32Array(h.v * 3), tc = new T.Color(); for (let i = 0; i < h.v; i++) { tc.setRGB(col[i * 4] / 255, col[i * 4 + 1] / 255, col[i * 4 + 2] / 255, T.SRGBColorSpace); tc.toArray(cc, i * 3); } g.setAttribute('color', new T.BufferAttribute(cc, 3));
    const J = h.joints.map(j => new T.Vector3(j[0] * sgn, j[1], j[2])), bones = J.map(() => new T.Bone());
    J.forEach((j, i) => { if (!i) return; const par = (i - 1) % 3 === 0 ? 0 : i - 1; bones[i].position.copy(j).sub(J[par]); bones[par].add(bones[i]); });
    const mat = new T.MeshPhysicalMaterial({ vertexColors: true, roughness: .55, sheen: .4, sheenRoughness: .5, sheenColor: new T.Color('#ffb48a') });
    const m = new T.SkinnedMesh(g, mat); m.add(bones[0]); m.bind(new T.Skeleton(bones)); m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false; m.renderOrder = 8;
    const root = new T.Group(); root.rotation.order = 'YXZ'; root.scale.setScalar(.9); root.add(m);
    const kada = new T.Mesh(new T.TorusGeometry(.232, .026, 12, 60), new T.MeshPhysicalMaterial({ color: '#e9eef0', metalness: 1, roughness: .16, envMapIntensity: 1.8 })); kada.scale.y = .8; kada.position.z = .3; kada.rotation.x = .12; kada.castShadow = true; kada.renderOrder = 8;
    const cuffG = lathe([[.2, -.02], [.25, -.03], [.275, .0], [.285, .06], [.29, .3], [.32, .9], [.37, 2.0], [.43, 3.8]], 48); const cm = new T.MeshStandardMaterial({ color: sgn > 0 ? '#f4f1e6' : '#f4f1e6', roughness: .9, side: T.DoubleSide }); const cuff = new T.Mesh(cuffG, cm); cuff.rotation.x = Math.PI / 2; cuff.position.z = .5; cuff.scale.set(1, 1, .84); cuff.castShadow = true; cuff.renderOrder = 8; root.add(kada, cuff);
    this.world.add(root);
    return { root, bones, mats: [mat, kada.material, cm], tips: h.tips.map(t => new T.Vector3(t[0] * sgn, t[1], t[2])), J, tipR: h.tipR, sgn, keys: [], cur: null, vis: 1 };
  }
  // pose vector: x y z | pitch yaw roll | 4 fingers x (mcp, rest) | thumb
  setHand(h, q) {
    h.root.position.set(q[0], q[1], q[2]); h.root.rotation.set(q[3], q[4], q[5]);
    for (let f = 0; f < 4; f++) { const a = q[6 + f * 2], b = q[7 + f * 2]; h.bones[1 + f * 3].rotation.x = -a; h.bones[2 + f * 3].rotation.x = -b; h.bones[3 + f * 3].rotation.x = -b * .6; }
    h.bones[13].rotation.set(-q[14] * .4, 0, -q[14] * .6 * h.sgn); h.cur = q;
  }
  solvePoses() {
    const tip = new T.Vector3();
    const solve = (h, D, f, tx, tz, rot, curls, th = .1) => {
      const q = [0, 0, 0, rot[0], rot[1] * h.sgn, (rot[2] || 0) * h.sgn, ...curls, th]; this.setHand(h, q); h.root.updateMatrixWorld(true);
      tip.copy(h.tips[f]).sub(h.J[3 + f * 3]); h.bones[3 + f * 3].localToWorld(tip); h.root.parent.worldToLocal(tip);
      const y = D.H + .06 + .07 + h.tipR[f] * .74; q[0] = D.x + tx * D.R * h.sgn - tip.x; q[1] = y - tip.y; q[2] = tz * D.R - tip.z; return q;
    };
    const { d, b } = this.hands, P = this.poses = {};
    P.na = solve(d, S, 0, -.28, -.86, [-.1, .3], [.2, .12, .02, .3, .42, .34, .3, .4]);
    P.tin = solve(d, S, 0, -.2, -.56, [-.1, .3], [.24, .16, .04, .3, .42, .34, .3, .4]);
    P.te = solve(d, S, 1, -.05, -.18, [-.04, .32], [-.3, .15, .12, .1, .14, .1, .14, .1]);
    P.te2 = solve(d, S, 0, -.05, -.12, [-.06, .3], [.18, .14, -.18, .2, -.12, .2, -.1, .2]);
    P.tun = solve(d, S, 0, .0, -.05, [-.1, .3], [.26, .2, -.05, .35, -.02, .35, .0, .35]);
    P.ghe = solve(b, B, 1, .05, -.76, [.36, .22], [.5, .55, .62, .6, .62, .6, .55, .55]);
    P.ka = solve(b, B, 1, .05, -.42, [-.02, .22], [.08, .06, .08, .06, .08, .06, .08, .06], -.1);
    for (const k of Object.keys(P)) {
      const q = P[k], u = q.slice(), r = q.slice(), arch = k === 'ghe';
      u[1] += arch ? .26 : .3; u[3] += arch ? .2 : .32; for (let f = 0; f < 4; f++) u[6 + f * 2] -= .16; if (arch) u[2] += .04;
      r[1] += .1; r[3] += .1; P[k + 'U'] = u; P[k + 'R'] = r;
    }
    for (const s of ['d', 'b']) { const h = this.hands[s]; h.home = P[s === 'd' ? 'naR' : 'gheR']; h.keys = [{ t: -9, q: h.home }]; this.setHand(h, h.home); }
  }
  // ---- control
  build(name, now) { for (const k in this.p) { this.p[k].to = POSES[name][k]; if (now) { this.p[k].x = this.p[k].to; this.p[k].v = 0; } } }
  look(v, now) { Object.assign(this.viewTo, v); if (now || !this.view.set) { Object.assign(this.view, this.viewTo); this.view.set = true; } }
  // film only: dress the big drum as another head
  dress(k) { if (this.dk === k) return; this.dk = k; const b = this.b, m = b.balMat, s = b.skMat; this.tx ||= m.map; m.map = k === 'tape' ? this.tx : null; const c = { tape: '#ffffff', balloon: '#e0203f', glove: '#ead9b8', lid: '#f4f8f6' }[k]; m.color.set(c); s.color.set(k === 'tape' ? '#d5174f' : c); m.roughness = s.roughness = k === 'glove' ? .7 : k === 'balloon' ? .18 : .3; b.headA = k === 'lid' ? .72 : 1; m.needsUpdate = true; b.hole.scale.setScalar(k === 'tape' || k === 'glove' ? 1 : .001); this.p.hole.to = this.p.hole.x = k === 'tape' || k === 'glove' ? 1 : 0; }
  pop() { this.jump = this.now; }
  zone(names = []) { for (const k in this.zones) this.zones[k].on = names.includes(k) ? 1 : 0; }
  // schedule a stroke at stage time t. soon=true means the person just played it.
  cue(syl, t, { vel = 1, soon = false, hands = true, glyph = true } = {}) {
    const c = canon(syl), bol = BOLS[c]; if (!bol || c === 'clap') return;
    for (const side of ['d', 'b']) {
      const st = bol[side]; if (!st) continue; this.hits.push({ t, side, st, vel, done: false });
      const h = this.hands?.[side]; if (!h || !hands) continue; let q = st; if (st === 'te' && h.lastTe && t - h.lastTe < 1.4) { q = 'te2'; h.lastTe = 0; } else if (st === 'te') h.lastTe = t;
      const P = this.poses, K = h.keys, prev = K[K.length - 1], closed = st === 'te' || st === 'ka';
      if (soon) { h.keys = [{ t: this.now, q: h.cur.slice() }, { t: t + .05, q: P[q], e: 1 }]; }
      else {
        while (K.length > 1 && K[K.length - 1].t > t - .1 && K[K.length - 1].tail) K.pop();
        const last = K[K.length - 1], gap = t - Math.max(last.t, this.now), a = clamp(gap * .6, .05, .26);
        if (gap > .5) K.push({ t: t - a - .22, q: last.q }); K.push({ t: t - a * .42, q: P[q + 'U'] }); K.push({ t, q: P[q], e: 1 });
      }
      h.keys.push({ t: t + (closed ? .2 : .035) + (soon ? .05 : 0), q: P[q], tail: 1 }, { t: t + (closed ? .42 : .2) + (soon ? .05 : 0), q: P[q + 'R'], tail: 1 });
    }
    if (glyph) this.fx.push({ kind: 'glyph', c, t, side: bol.d ? (bol.b ? 'm' : 'd') : 'b' });
  }
  clear() { this.hits = this.hits.filter(h => h.t <= this.now); this.fx = this.fx.filter(f => f.t <= this.now); for (const s in this.hands || {}) { const h = this.hands[s]; h.keys = [{ t: this.now, q: h.cur.slice() }, { t: this.now + .35, q: h.home }]; } }
  pick(x, y) {
    const r = this.canvas.getBoundingClientRect(), m = new T.Vector2((x - r.left) / r.width * 2 - 1, 1 - (y - r.top) / r.height * 2); this.ray.setFromCamera(m, this.cam);
    const hit = this.ray.intersectObjects([...this.d.picks, ...this.b.picks], false)[0]; if (!hit) return null;
    const { drum, top } = hit.object.userData; if (!top) return drum === 'd' ? 'na' : 'ghe';
    const o = this[drum], p = o.g.worldToLocal(hit.point.clone()); if (drum === 'b') return Math.hypot(p.x, p.z - o.syZ) < B.R * SY.b ? 'ka' : 'ghe';
    const q = Math.hypot(p.x, p.z) / S.R; return q < SY.d ? 'te' : q < .78 ? 'tin' : 'na';
  }
  glyph(c) {
    if (this.glyphs[c]) return this.glyphs[c]; const t = canvasTex(256, 256, (x, w, h) => { x.font = '700 150px "Anek Devanagari", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#fff'; x.shadowColor = '#0006'; x.shadowBlur = 14; x.shadowOffsetY = 5; x.fillText(BOLS[c].deva, w / 2, h / 2 + 8); });
    return this.glyphs[c] = t;
  }
  size(w, h, dpr = 1) { this.w = w; this.h = h; this.r.setPixelRatio(dpr); this.r.setSize(w, h, false); }
  // ---- frame
  update(now, dt) {
    this.now = now; dt = Math.min(dt, .05); const p = this.p;
    for (const k in p) { const s = p[k], slow = k === 'bal' || k === 'band', soft = k === 'gravy' || k === 'hand', K = slow && s.to > s.x ? 7 : soft ? 14 : 70, C = slow && s.to > s.x ? 5.4 : soft ? 7.4 : 12.5, n = Math.max(1, Math.ceil(dt / .012)); for (let i = 0; i < n; i++) { s.v += ((s.to - s.x) * K - s.v * C) * dt / n; s.x += s.v * dt / n; } }
    const V = this.view, vt = this.viewTo, k = 1 - Math.exp(-dt * 4.2); for (const q in vt) if (typeof vt[q] === 'number') V[q] += (vt[q] - V[q]) * k;
    const lift = p.tow.x * .07;
    for (const o of [this.d, this.b]) {
      const { R, H } = o.D, big = o.id === 'b', act = this.hits.filter(h => h.side === o.id && h.t <= now && now - h.t < 2.2); { const u = now - (this.jump ?? -9) - (big ? 0 : .09); o.g.position.y = lift + (u > 0 && u < .9 ? Math.abs(Math.sin(u * 7)) * .42 * Math.exp(-u * 3.2) : 0); } o.tow.visible = p.tow.x > .02;
      const ts = clamp(p.tow.x, 0, 1.2); o.tow.scale.setScalar(1 + (1 - ts) * .9); o.tow.position.x = o.D.x + (1 - ts) * (big ? -2.6 : 2.6); o.tow.position.y = .15 + Math.max(0, 1 - ts) * .3;
      // lids
      const lx = big ? p.lidB.x : p.lidS.x, up = Math.min(lx, 1), away = Math.max(0, lx - 1); o.lid.position.set((big ? -1 : 1) * (up * .5 + away * 3), H + up * .85 + away * 1.2, -up * .35 - away * 1.5); o.lid.rotation.set(up * .5, 0, (big ? 1 : -1) * up * .38); o.lid.visible = away < .96; o.lidMat.opacity = 1 - clamp(away * 1.3);
      const wob = this.wave(act, now); o.lid.position.y += wob.j * .02;
      this.ripple(o.lidTop, act, now, R * .9, .018, 9);
      const bx = p.bal.x, late = big ? 0 : .25, done = clamp((bx - .9) * 14); // strips fall during the first nine tenths
      o.bal.visible = done > .01; o.balMat.opacity = done * o.headA; o.skMat.opacity = done * o.headA; this.ripple(o.mem, act, now, R * 1.03, .03, 7);
      o.strips.forEach((m, i) => { const q = ease(clamp(bx * 7.2 - i * .85 - late)); m.visible = q > .01 && done < .99; m.position.y = H + .04 + i * .004 + (1 - q) * 1.5; m.material.opacity = .86 * Math.min(1, q * 2); });
      { const q = clamp(p.band.x * 1.9 - .9); o.wrap.visible = q > .02; o.wrap.position.y = H + (1 - q) * 1.4; const k = 1 + (1 - q) * .2; o.wrap.scale.set(k, 1, k); } if (o.hole) { const q = clamp(p.hole.x, 0, 1.3); o.hole.visible = q > .02; o.hole.scale.setScalar(Math.max(.01, q)); }
      const sx = Math.min(1, p.sy.x); o.sy.visible = sx > .02; o.sy.position.set(0, H + .043 + (1 - sx) * 1.1 + wob.a * (big ? .034 : .03), o.syZ); o.sy.rotation.z = (1 - sx) * 2.4;
      // gravy
      const L = clamp(p.gravy.x) * H * .6, rad = R * (RB + (.955 - RB) * (L / (H * .8))) - .03; o.surf.visible = o.side.visible = L > .02; o.surf.position.y = .04 + L; o.surf.scale.set(rad, 1, rad); this.ripple(o.surf, act, now, 1, .075, 11, now); const pa = o.side.geometry.attributes.position, rb = R * RB - .03; for (let i = 0; i < pa.count; i++) { const topv = pa.getY(i) > 0 || (i < pa.count / 2); const a = (i % 57) / 56 * 6.2832; pa.setXYZ(i, Math.sin(a) * (i < 57 ? rad : rb), i < 57 ? L + .04 : .04, Math.cos(a) * (i < 57 ? rad : rb)); } pa.needsUpdate = true;
      { const gx = clamp(p.gravy.x), f = p.gravy.to < .5 && p.lidS.to === 1 ? clamp(gx * (1 - gx) * 5.5) : 0; for (const m of o.foam) { m.visible = f > .02; if (!m.visible) continue; const u = m.userData, k = u.s * f * (R / .9); m.scale.setScalar(k); m.position.set(Math.cos(u.a) * u.r * R * .85, .1 + L + (1 - gx) * u.h * H * .75, Math.sin(u.a) * u.r * R * .85); } }
      if (o.cubes) o.cubes.forEach((c, i) => { const u = c.userData; c.visible = L > .1; c.position.set(u.x * rad / .7, .06 + L + Math.sin(now * 1.1 + i * 2) * .008 + wob.j * .09 * Math.cos(i * 2), u.z * rad / .7); c.rotation.set(Math.sin(now + i) * .04 + wob.j * .3, u.ry + Math.sin(now * .3 + i) * .1, .1 + wob.j * .2 * (i - 1)); });
    }
    for (const h of this.hits) if (!h.done && h.t <= now) { h.done = true; this.fx.push({ kind: 'ring', side: h.side, st: h.st, t: h.t }); this.onHit?.(h); }
    this.hits = this.hits.filter(h => now - h.t < 2.4);
    for (const kz in this.zones) { const z = this.zones[kz]; z.x += (z.on - z.x) * Math.min(1, dt * 9); z.m.material.opacity = z.x * (.62 + .2 * Math.sin(now * 5)); z.m.visible = z.x > .01; }
    // hands
    if (this.hands) for (const s of ['d', 'b']) {
      const h = this.hands[s], K = h.keys; while (K.length > 1 && K[1].t <= now) K.shift(); const a = K[0], b = K[1]; let q;
      if (!b) { if (now - a.t > 2.4 && a.q !== h.home) { K.push({ t: now + .5, q: h.home }); a.t = now; } q = a.q; } else { const u = clamp((now - a.t) / Math.max(.001, b.t - a.t)), e = b.e ? easeIn(u) : ease(u); q = a.q.map((v, i) => v + (b.q[i] - v) * e); }
      h.vis += ((this.only && this.only !== s ? 0 : 1) - h.vis) * Math.min(1, dt * 6); const vis = clamp(p.hand.x) * ease(clamp(h.vis)), g = q.slice(); if (vis < 1) { const w = 1 - vis; g[0] += w * 1.6 * (s === 'd' ? 1 : -1); g[1] += w * 1.1; g[2] += w * 4.6; } const br = Math.sin(now * 1.5 + (s === 'd' ? 0 : 1.4)) * .008; g[1] += b ? 0 : br + .008; if (s === 'b' && this.press) { g[1] -= this.press * .1; g[3] += this.press * .12; } this.setHand(h, g); h.cur = q; h.root.visible = vis > .02;
    }
    this.updateFx(now); this.camera();
  }
  wave(act, now) { let j = 0, a = 0; for (const h of act) { const u = now - h.t; j += h.vel * Math.exp(-u * 9) * Math.cos(u * 60); a += h.vel * Math.exp(-u * 7); } return { j, a: Math.min(a, 1.6) }; }
  ripple(m, act, now, R, amp, kf, idle) {
    if (!act.length && !idle && !m.userData.live) return; const p = m.geometry.attributes.position; m.userData.live = act.length > 0;
    for (let i = 0; i < p.count; i++) { const r = Math.hypot(p.getX(i), p.getZ(i)) / R; let y = idle ? Math.sin(p.getX(i) * 5 + now * 1.3) * Math.cos(p.getZ(i) * 4 + now) * .008 : 0; for (const h of act) { const u = now - h.t; y += amp * h.vel * Math.exp(-u * (idle ? 2.6 : 7)) * Math.cos(kf * r - u * (idle ? 17 : 44)) * (1 - r * r * .92); } p.setY(i, y); }
    p.needsUpdate = true; m.geometry.computeVertexNormals();
  }
  updateFx(now) {
    this.fx = this.fx.filter(f => { if (now - f.t > 1.1) { if (f.o) { this.world.remove(f.o); f.o.material.dispose(); } return false; } return true; });
    for (const f of this.fx) {
      const u = (now - f.t) / 1.1; if (u < 0) continue; const D = f.side === 'b' ? B : S;
      if (!f.o) {
        if (f.kind === 'glyph') { f.o = new T.Sprite(new T.SpriteMaterial({ toneMapped: false, map: this.glyph(f.c), transparent: true, depthTest: false })); f.o.renderOrder = 20; }
        else { f.o = new T.Mesh(this.ringG ||= new T.RingGeometry(.965, 1, 84), new T.MeshBasicMaterial({ color: f.side === 'b' ? '#ff86a8' : '#fff', transparent: true, depthWrite: false, side: T.DoubleSide })); f.o.rotation.x = -Math.PI / 2; f.o.renderOrder = 7; }
        this.world.add(f.o);
      }
      const e = 1 - Math.pow(1 - u, 3);
      if (f.kind === 'glyph') { const x = f.side === 'm' ? -.05 : D.x + (f.side === 'b' ? -.1 : .1); f.o.position.set(x, 1.5 + e * .5, -1.0 - e * .1); const s = (.85 + .25 * e) * (this.lefty ? 1 : 1); f.o.scale.set(s, s, 1); f.o.material.opacity = (1 - u * u) * .95; }
      else { const open = f.st !== 'te' && f.st !== 'ka', s = D.R * (1.08 + e * (open ? .62 : .22)); f.o.position.set(D.x, .32 + D.H * .4, 0); f.o.scale.set(s, s, 1); f.o.material.opacity = (1 - u) * (open ? .55 : .3); }
    }
  }
  camera() {
    const V = this.view, W = this.w, H = this.h, tan = Math.tan(this.cam.fov * Math.PI / 360), dist = Math.max(H * V.W / (2 * tan * V.cw * W), V.Hh / (2 * tan * V.ch));
    this.world.scale.x = this.lefty ? -1 : 1; const c = this.cam; c.aspect = W / H; c.position.set(Math.sin(V.az) * Math.cos(V.el) * dist, V.y + Math.sin(V.el) * dist, Math.cos(V.az) * Math.cos(V.el) * dist); c.lookAt(0, V.y, 0); c.far = dist + 30; c.setViewOffset(W, H, W * (.5 - V.cx), H * (.5 - V.cy), W, H);
  }
  render() { const r = this.r; if (this.clip) { r.setScissorTest(false); r.clear(); r.setScissor(...this.clip); r.setScissorTest(true); } else r.setScissorTest(false); r.render(this.scene, this.cam); }
}
