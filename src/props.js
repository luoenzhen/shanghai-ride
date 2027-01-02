import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { lit, G } from './shading.js';
import { BASE } from './util.js';
import { addSolid, binSolid } from './ground.js';
const binStyle = (x, z) => { const h = Math.sin(Math.floor(x / 380) * 12.9 + Math.floor(z / 380) * 78.2) * 43758.5; return Math.floor((h - Math.floor(h)) * 3); }; // each neighbourhood buys one model
const M = new T.Matrix4(), Q = new T.Quaternion(), Y = new T.Vector3(0, 1, 0), P = new T.Vector3(), S = new T.Vector3();
/** A set of instanced meshes that share one list of transforms. */
export class Pool {
  constructor(scene, parts, cap, cast = true, tint = false) { this.cap = cap; this.n = 0; this.ms = parts.map(([g, m]) => { const q = new T.InstancedMesh(g, m, cap); q.frustumCulled = false; q.castShadow = cast; q.receiveShadow = true; q.instanceMatrix.setUsage(T.DynamicDrawUsage); q.count = 0; q.layers.set(1); q.userData.lod = 0; q.onBeforeShadow = (r, o, c, sc) => { const w = sc.right; if ((w < 20 && q.userData.lod > 0) || (w < 100 && q.userData.lod > 1) || (w > 100 && q.userData.near)) q.count = 0; }; q.onAfterShadow = () => { q.count = this.n; }; if (tint) { q.instanceColor = new T.InstancedBufferAttribute(new Float32Array(cap * 3).fill(1), 3); } scene.add(q); return q; }); this.a = this.ms[0].instanceMatrix.array; }
  begin() { this.n = 0; }
  add(x, y, z, r, s) { if (this.n >= this.cap) return -1; const c = Math.cos(r) * s, d = Math.sin(r) * s, a = this.a, o = this.n * 16; a[o] = c; a[o + 1] = 0; a[o + 2] = -d; a[o + 3] = 0; a[o + 4] = 0; a[o + 5] = s; a[o + 6] = 0; a[o + 7] = 0; a[o + 8] = d; a[o + 9] = 0; a[o + 10] = c; a[o + 11] = 0; a[o + 12] = x; a[o + 13] = y; a[o + 14] = z; a[o + 15] = 1; return this.n++; }
  mat(m) { if (this.n >= this.cap) return -1; m.toArray(this.a, this.n * 16); return this.n++; }
  end() { this.ms.forEach((q, i) => { if (i) q.instanceMatrix.array.set(this.a.subarray(0, this.n * 16)); q.count = this.n; q.visible = this.n > 0; q.instanceMatrix.clearUpdateRanges(); q.instanceMatrix.addUpdateRange(0, this.n * 16); q.instanceMatrix.needsUpdate = true; if (q.instanceColor) q.instanceColor.needsUpdate = true; }); }
}
/** Flatten a glTF node into [geometry, material] pairs in the game's orientation. */
export function partsOf(root, name) { const o = root.getObjectByName(name), by = new Map(); if (!o) { console.warn('missing', name); return []; } o.updateWorldMatrix(true, true); const inv = o.matrixWorld.clone().invert(); o.traverse(c => { if (!c.isMesh) return; const g = c.geometry.clone().applyMatrix4(new T.Matrix4().multiplyMatrices(inv, c.matrixWorld)); by.set(c.material, [...(by.get(c.material) || []), g]); }); return [...by].map(([m, g]) => [g.length > 1 ? mergeGeometries(g) : g[0], m]); }
const SWAY = /* glsl */`
vec2 wL=(uWind.xy*mat2(instanceMatrix[0].xz,instanceMatrix[2].xz))/max(dot(instanceMatrix[1],instanceMatrix[1]),1e-4)*.077; float gS=uWind.z*uWind.z;
vec3 ip=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz; float sw=uTime*1.3+ip.x*.13+ip.z*.17; float hh=max(position.y-2.5,0.)*.0045;
transformed.xz+=vec2(sin(sw)+.4*sin(sw*2.7),cos(sw*.8))*hh*1.6*(1.+gS*2.6)+wL*hh*gS*(5.2+2.6*sin(uTime*2.1+ip.x*.3+ip.z*.2)+1.3*sin(uTime*5.3+ip.x)+.5*sin(uTime*9.+position.y*1.7)); transformed+=vec3(sin(uTime*3.1+position.x*2.7+ip.x),sin(uTime*2.6+position.z*2.3),cos(uTime*3.4+position.y*2.9))*LEAFAMP*(1.+gS*3.4);`;
/** Full height and reach of the crown, metres. */ const TALL = { plane: [19, 11.5], camphor: [13.5, 8.8], ginkgo: [17, 5], zelkova: [15, 8.6], goldenrain: [10.5, 6.9], redwood: [17, 4.7], willow: [8.8, 6.2], bamboo: [8.6, 2.6], osmanthus: [6.5, 3.4], palm: [8.6, 2], maple: [5.5, 4.4], pine: [16, 4.6] };
/** Grow this visit's trees in a worker; resolves to { species: [lod][variant] = parts } and { shrub: [variant] }. */
export async function loadTrees(tex, V, many) {
  const wk = new Worker(BASE + 'treeworker.js?v=' + V), res = await new Promise((r, j) => { wk.onmessage = e => r(e.data); wk.onerror = j; wk.postMessage({ seed: Math.random(), variants: { any: many ? 4 : 3, plane: many ? 7 : 4 } }); }); wk.terminate();
  const bark = lit(new T.MeshStandardMaterial({ map: tex.bark, roughness: .9 }), s => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uTime;uniform vec4 uWind;attribute float bk;varying float vY;varying float vBk;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvY=position.y;vBk=bk;' + SWAY.replace('LEAFAMP', '0.'));
    // plane trees shed their bark in pale plates, other trees are darker and ridged, bamboo is green and jointed; municipal crews whitewash the base
    s.fragmentShader = s.fragmentShader.replace('#include <lights_pars_begin>', '#include <lights_pars_begin>\nvarying float vY;varying float vBk;').replace('#include <map_fragment>', `#include <map_fragment>
      if(vBk>1.5){float jn=fract(vY*3.1+gWP.x*2.);diffuseColor.rgb=mix(vec3(.20,.28,.09),vec3(.34,.36,.14),vn(gWP.xz*9.))*(1.-.5*smoothstep(.93,.97,jn));}
      else{float pl=smoothstep(.46,.56,fbm(vec2(gWP.x*3.+gWP.z*3.,gWP.y*1.6)));diffuseColor.rgb=mix(diffuseColor.rgb*vec3(1.0,.98,.9),vec3(.60,.58,.46),pl*.55*(1.-vBk));float rd=vn(vec2(vMapUv.x*46.,vMapUv.y*5.));diffuseColor.rgb*=mix(vec3(1.),vec3(.52,.46,.40)*(.55+.9*rd),vBk);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.68,.67,.63),(1.-smoothstep(1.12,1.18,vY+.05*vn(gWP.xz*20.)))*.72);}`);
  }, 'bark');
  const leaf = lit(new T.MeshStandardMaterial({ map: tex.leafCards, roughness: .62, side: T.DoubleSide, alphaTest: .34, alphaToCoverage: true }), s => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uTime;uniform vec4 uWind;attribute vec2 depth_;varying float vD;varying float vTn;varying float vTa;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvD=depth_.x;vTa=depth_.y;' + SWAY.replace('LEAFAMP', '.028') + 'vTn=fract(sin(dot(ip.xz,vec2(12.9898,78.233)))*43758.5);');
    s.fragmentShader = s.fragmentShader.replace('#include <lights_pars_begin>', '#include <lights_pars_begin>\nvarying float vD;varying float vTn;varying float vTa;')
      .replace('#include <map_fragment>', `#include <map_fragment>\ndiffuseColor.rgb*=mix(vec3(1.),mix(vec3(1.25,1.05,.55),vec3(.80,1.02,.84),vTn),.85*vTa)*(.86+.28*fract(vTn*7.3))*(.95+1.05*vD);`)
      .replace('#include <normal_fragment_maps>', 'normal=normalize((viewMatrix*vec4(normalize((vec4(vNormal,0.)*viewMatrix).xyz),0.)).xyz);if(!gl_FrontFacing)normal=normalize(vNormal);')
      .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>\nreflectedLight.indirectDiffuse*=.30+.75*vD;reflectedLight.indirectSpecular*=.16;\n#if NUM_DIR_LIGHTS > 0\n{vec3 vv=normalize(gWP-cameraPosition);float tr=pow(max(dot(vv,uSun),0.),3.)*.9+.22;reflectedLight.directDiffuse+=directLight.color*mix(.45,1.,sh)*diffuseColor.rgb*vec3(1.15,1.12,.50)*tr*(.25+.75*vD)*.20;}\n#endif`);
  }, 'leaf2');
  const geo = (g, w) => { const q = new T.BufferGeometry(); q.setAttribute('position', new T.BufferAttribute(g.p, 3)); q.setAttribute('normal', new T.BufferAttribute(g.n, 4, true)); q.setAttribute('uv', new T.BufferAttribute(g.u, 2)); w ? q.setAttribute('bk', new T.BufferAttribute(g.b, 1)) : q.setAttribute('depth_', new T.BufferAttribute(g.d, 2)); q.setIndex(new T.BufferAttribute(g.i, 1)); return q; };
  const trees = {}, shrubs = {}; for (const k in res.T) trees[k] = [0, 1, 2].map(l => res.T[k].map(t => [...(t.lods[l].wood.i.length ? [[geo(t.lods[l].wood, 1), bark]] : []), [geo(t.lods[l].leaf), leaf]])); for (const k in res.B) shrubs[k] = res.B[k].map(b => [[geo(b.leaf), leaf]]); return { trees, shrubs };
}
const SP = ['plane', 'camphor', 'ginkgo', 'zelkova', 'goldenrain', 'redwood', 'willow', 'bamboo', 'osmanthus', 'palm', 'maple', 'pine'], SH = ['round', 'hedge', 'azalea', 'photinia', 'fern'];
const hs = (a, b, c = 0) => { const s = Math.sin(a * 12.9898 + b * 78.233 + c * 37.719) * 43758.5453; return s - Math.floor(s); };
/** One species per street, as the city plants them: planes through the old French Concession, a mix elsewhere. */
function streetTree(name, x, z) { const h = hs(name, 3.7), old = x < -500 && x > -4700 && z > 150 && z < 3600; return old ? h < .80 ? 0 : h < .90 ? 1 : 2 : h < .34 ? 0 : h < .58 ? 1 : h < .74 ? 2 : h < .86 ? 3 : h < .95 ? 4 : 5; }
/** Places everything the bake put on the pavement around the player, with distance LOD. */
export class Props {
  constructor(scene, trees, props, street, graph, q) {
    this.g = graph; this.malls = graph.ways.filter(w => w.c === 11);
    this.pools = { tree: {} }; const mk = (n, cap, cast) => new Pool(scene, partsOf(props, n), cap, cast);
    for (const k of SP) this.pools.tree[k] = trees.trees[k].map((L, lod) => L.map(p => { const P_ = new Pool(scene, p, [24, 90, 600][lod], true); P_.ms.forEach(m => m.userData.lod = lod); return P_; }));
    this.pools.bush = Object.fromEntries(SH.map(k => [k, trees.shrubs[k].map(p => { const P_ = new Pool(scene, p, 420, true); P_.ms.forEach(m => { m.userData.near = 1; }); return P_; })]));
    Object.assign(this.pools, { lamp: mk('lamp', 700, true), signal: mk('signal', 160, true), rail: mk('rail', 900, true), bike: mk('sharebike', 260, true), bin: ['bin_a', 'bin_b', 'bin_c'].map(n => new Pool(scene, partsOf(street, n), 40, true)), ubox: mk('ubox', 40, true), wall: mk('fence', 900, true) });
    // the mast reaches from the right-hand kerb over the road; every pole carries its own place in the cycle
    this.sig = new T.InstancedBufferAttribute(new Float32Array(160), 1); for (const m of this.pools.signal.ms) { const g = m.geometry, I = g.index.array; g.scale(1, 1, -1); for (let i = 0; i < I.length; i += 3) { const t = I[i + 1]; I[i + 1] = I[i + 2]; I[i + 2] = t; } if (m.material.name.startsWith('sig')) { const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const hi = p.getY(i) > 4.6, y0 = hi ? 6.2 : 3, z0 = hi ? -4.6 : 0, s = hi ? 1.5 : 1.25; p.setXYZ(i, p.getX(i) < -.2 ? p.getX(i) - .03 : p.getX(i), y0 + (p.getY(i) - y0) * s, z0 + (p.getZ(i) - z0) * s); } } g.setAttribute('sigOff', this.sig); }
    for (const n of ['rail', 'bike', 'ubox', 'wall']) this.pools[n].ms.forEach(m => m.userData.near = 1); this.pools.bin.forEach(b => b.ms.forEach(m => m.userData.near = 1)); this.pools.lamp.ms.forEach(m => { if (m.material.name === 'lampglass') { m.layers.enable(0); m.castShadow = false; } }); this.pools.signal.ms.forEach(m => m.layers.enable(0)); this.lamps = []; this.last = [1e9, 0, 0]; this.q = q;
  }
  /** Sorting bins beside every fourth street lamp and along pedestrian streets, wherever there is clear pavement. */
  addBins(gr, t) {
    t.bins = 1; const a = t.props, out = [], free = (x, z) => { for (const [u, v] of [[0, 0], [.6, 0], [-.6, 0], [0, .6], [0, -.6]]) { const k = gr.kindAt(x + u, z + v); if (k < 1 || k > 5) return false; } for (let i = 0; i < a.length; i += 5) if (Math.abs(a[i] - x) < 1.35 && Math.abs(a[i + 1] - z) < 1.35) return false; return out.every(o => Math.hypot(o[0] - x, o[1] - z) > 25) && !this.wall?.(x, z); };
    for (let i = 0; i < a.length; i += 5) if (a[i + 2] === 2 && Math.abs(Math.round(a[i] * 7 + a[i + 1] * 13)) % 4 === 0) { const r = a[i + 3], c = Math.cos(r), s = -Math.sin(r); for (const g of [1.7, -1.7]) { const x = a[i] - s * g - c * .35, z = a[i + 1] + c * g - s * .35; if (free(x, z)) { out.push([x, z, 7, r + Math.PI / 2, 1]); break; } } }
    const m = gr.meta, X0 = m.x0 + t.i * m.ts, Z1 = -(m.y0 + t.j * m.ts), g = this.g; for (const w of this.malls) { let acc = 20; for (let k = 0; k < w.n.length - 1; k++) { const p = w.n[k], q = w.n[k + 1], dx = g.X[q] - g.X[p], dz = g.Z[q] - g.Z[p], L = Math.hypot(dx, dz) || 1; for (; acc < L; acc += 42) { const sd = (acc | 0) % 2 ? 1 : -1, o = sd * Math.max(1.6, Math.min(5, w.w / 2 - 2.2)), x = g.X[p] + dx / L * acc + dz / L * o, z = g.Z[p] + dz / L * acc - dx / L * o; if (x > X0 && x < X0 + m.ts && z < Z1 && z > Z1 - m.ts && free(x, z)) out.push([x, z, 7, Math.atan2(-dz, dx), 1]); } acc -= L; } }
    if (!out.length) return; const n = new Float32Array(a.length + out.length * 5); n.set(a); out.forEach((o, i) => { n.set(o, a.length + i * 5); addSolid(t.hash, binSolid(o[0], o[1], o[3])); }); t.props = n;
  }
  /** Decide once per tile what grows where. */
  plant(gr, t) {
    const a = t.props, n = a.length / 5, sp = t.sp = new Uint8Array(n); for (let i = 0; i < n; i++) { const ty = a[i * 5 + 2], x = a[i * 5], z = a[i * 5 + 1]; if (ty === 0) { const s = this.g.nearest(x, z, w => w.c >= 2 && w.c <= 9, 1); sp[i] = streetTree(s ? s.w.nm : 0, x, z); } else if (ty === 1) {
      const gx = Math.floor(x / 26), gz = Math.floor(z / 26), h = hs(gx, gz) < .72 ? hs(gx, gz, 5) : hs(x, z), wet = [[9, 0], [-9, 0], [0, 9], [0, -9]].some(([u, v]) => gr.kindAt(x + u, z + v) === 255); sp[i] = wet && hs(x, z, 2) < .6 ? 6 : h < .24 ? 1 : h < .36 ? 2 : h < .47 ? 5 : h < .57 ? 8 : h < .65 ? 10 : h < .73 ? 3 : h < .80 ? 7 : h < .86 ? 9 : h < .93 ? 11 : 0; }
      if (ty < 2 && gr.beside) { const [H, R] = TALL[SP[sp[i]]], q = gr.beside(x, z, R * a[i * 5 + 4]); if (q && q[1] - 1.2 < H * a[i * 5 + 4]) a[i * 5 + 4] = Math.max(.32, Math.min(a[i * 5 + 4], Math.max((q[1] - 1.2) / H, q[0] / R))); } }
  }
  /** A tree of its own: turned, stretched and leaning a little differently from the next one. */
  grow(p, x, y, z, sc) { if (p.n >= p.cap) return; const h1 = hs(x, z, 1), h2 = hs(x, z, 2), h3 = hs(x, z, 3), h4 = hs(x, z, 4), r = h1 * 6.283, w = sc * (.84 + .34 * h2), h = sc * (.84 + .32 * h3), c = Math.cos(r), d = Math.sin(r), q = w * (.92 + .16 * h4), a = p.a, o = p.n++ * 16; a[o] = c * w; a[o + 1] = 0; a[o + 2] = -d * w; a[o + 3] = 0; a[o + 4] = (h2 - .5) * .07 * h; a[o + 5] = h; a[o + 6] = (h4 - .5) * .07 * h; a[o + 7] = 0; a[o + 8] = d * q; a[o + 9] = 0; a[o + 10] = c * q; a[o + 11] = 0; a[o + 12] = x; a[o + 13] = y; a[o + 14] = z; a[o + 15] = 1; }
  shrub(x, y, z, sc, k = hs(x, z, 6)) { const n = k < .3 ? 'round' : k < .5 ? 'hedge' : k < .68 ? 'azalea' : k < .82 ? 'photinia' : 'fern'; this.grow(this.pools.bush[n][hs(z, x) < .5 ? 0 : 1], x, y, z, sc); }
  update(ground, x, z, yaw, decks, force) {
    const L = this.last; if (!force && !ground.dirty && Math.hypot(x - L[0], z - L[1]) < 7 && Math.abs(Math.sin((yaw - L[2]) / 2)) < .09) return false; ground.dirty = false; this.last = [x, z, yaw];
    const p = this.pools, q = this.q, fx = Math.sin(yaw), fz = Math.cos(yaw), all = [p.lamp, p.signal, p.rail, p.bike, ...p.bin, p.ubox, p.wall, ...Object.values(p.bush).flat(), ...SP.flatMap(k => p.tree[k].flat())]; all.forEach(k => k.begin()); this.lamps.length = 0; 
    const R2 = q.treeFar ** 2, a0 = q.tree0 ** 2, a1 = q.tree1 ** 2;
    for (const t of ground.tiles.values()) { const td = ground.dist(t.i, t.j, x, z); if (!t.props || td > q.treeFar) continue; if (!t.bins && t.raw && td < 140) this.addBins(ground, t); if (!t.sp || t.sp.length !== t.props.length / 5) this.plant(ground, t); const a = t.props; for (let i = 0; i < a.length; i += 5) {
      const dx = a[i] - x, dz = a[i + 1] - z, d2 = dx * dx + dz * dz; if (d2 > R2) continue; const ty = a[i + 2], r = a[i + 3], s = a[i + 4], f = dx * fx + dz * fz, vis = d2 < 3600 || f > Math.sqrt(d2) * .52; 
      if (ty === 2) { if (d2 < 48400) this.lamps.push(a[i], 0, a[i + 1], r + Math.PI / 2); if (vis && d2 < 250000) p.lamp.add(a[i], .13, a[i + 1], r + Math.PI / 2, 1); continue; }
      if (!vis) continue;
      if (ty < 2) { if (this.clear && d2 < 40000 && this.clear(a[i], a[i + 1])) continue; const L_ = p.tree[SP[t.sp[i / 5]]][d2 < a0 ? 0 : d2 < a1 ? 1 : 2]; this.grow(L_[Math.floor(hs(a[i + 1], a[i]) * L_.length)], a[i], .05, a[i + 1], s * (ty ? .92 : .90)); if (ty && d2 < 3000) { const n = hs(a[i], a[i + 1], 8) * 4 | 0; for (let k = 0; k < n; k++) { const an = hs(a[i], k, 9) * 6.283, q = 1.1 + hs(k, a[i + 1], 9) * 2.6, X = a[i] + Math.cos(an) * q, Z = a[i + 1] + Math.sin(an) * q; if (ground.kindAt(X, Z) === 2) this.shrub(X, .05, Z, .7 + .5 * hs(X, Z)); } } }
      else if (ty === 3) { if (d2 < 90000) { const k = p.signal.add(a[i], .13, a[i + 1], r, Math.min(1, ((ground.above?.(a[i], a[i + 1]) ?? 99) - 1.6) / 6.9)); if (k >= 0) this.sig.array[k] = s; } }
      else if (ty === 4) { if (d2 < 32400) p.rail.add(a[i], 0, a[i + 1], r + Math.PI / 2, 1); }
      else if (ty === 5) { if (d2 < 62500) { p.wall.add(a[i], .13, a[i + 1], r + Math.PI / 2, 1); } }
      else if (ty === 6) { if (d2 < 12100) p.bike.add(a[i], .13, a[i + 1], r + Math.PI / 2, 1); }
      else if (ty === 7) { if (d2 < 14400) p.bin[binStyle(a[i], a[i + 1])].add(a[i], .13, a[i + 1], r, 1); }
      else if (ty === 9) { if (d2 < 14400) p.ubox.add(a[i], .13, a[i + 1], r, 1.25); }
      else if (ty === 11) { if (d2 < 22500) this.shrub(a[i], .13, a[i + 1], s, [.35, .4, .1, .55, .75][hs(Math.floor(a[i] / 45), Math.floor(a[i + 1] / 45)) * 5 | 0]); }
      else if (ty === 8) { if (d2 < 40000) this.shrub(a[i], .08, a[i + 1], s * .95); } } }
    for (const l of decks.lamps) { const d2 = (l[0] - x) ** 2 + (l[2] - z) ** 2; if (d2 < 48400) this.lamps.push(l[0], l[1], l[2], l[3]); if (d2 < 250000) p.lamp.add(l[0], l[4], l[2], l[3], 1); }
    all.forEach(k => k.end()); this.sig.needsUpdate = true; return true;
  }
}
/** Top-down light map: every lamp, shop front and headlight near the player is splatted into one texture. */
export class LocalLight {
  constructor() {
    this.size = 320; this.rt = new T.WebGLRenderTarget(640, 640, { type: T.HalfFloatType, depthBuffer: false, magFilter: T.LinearFilter, minFilter: T.LinearFilter }); this.cam = new T.OrthographicCamera(-160, 160, 160, -160, -10, 10); this.scene = new T.Scene(); const g = new T.InstancedBufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); this.N = 1400;
    this.a = new T.InstancedBufferAttribute(new Float32Array(this.N * 4), 4); this.c = new T.InstancedBufferAttribute(new Float32Array(this.N * 4), 4); g.setAttribute('a', this.a); g.setAttribute('c', this.c); this.g = g;
    const m = new T.ShaderMaterial({ depthTest: false, depthWrite: false, transparent: true, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneFactor, side: T.DoubleSide, vertexShader: `attribute vec4 a,c;varying vec2 p;varying vec4 vc;uniform vec2 o;uniform float s;void main(){p=position.xy;vc=c;float e=c.a<0.?1.:1.;vec2 d=vec2(sin(a.w),cos(a.w));vec2 q=position.xy*(c.a>1.5?vec2(4.2,13.):c.a>.5?vec2(a.z*.55+3.,7.):vec2(a.z));vec2 w=a.xy+vec2(d.y,-d.x)*q.x+d*(c.a>1.5?q.y+12.:c.a>.5?q.y+5.:q.y);vec2 u=(w-o)*s*2.;gl_Position=vec4(u.x,u.y,0.,1.);}`, fragmentShader: `varying vec2 p;varying vec4 vc;void main(){float f;if(vc.a>1.5){float y=p.y*.5+.5;f=exp(-pow(p.x/(.22+.75*y),2.)*2.2)*smoothstep(0.,.12,y)*pow(1.-y,1.3)*1.6;}else if(vc.a>.5){float y=p.y*.5+.5;f=smoothstep(1.,.6,abs(p.x))*exp(-y*4.2)*(1.-y);}else{float r=dot(p,p);f=pow(max(1.-r,0.),2.)/(1.+r*5.);}gl_FragColor=vec4(vc.rgb*f,1.);}`, uniforms: { o: { value: new T.Vector2() }, s: { value: 1 / this.size } } }); this.m = m; const q = new T.Mesh(g, m); q.frustumCulled = false; this.scene.add(q); G.tLocal.value = this.rt.texture;
  }
  render(r, x, z, fill) { const s = 320 / 640; x = Math.round(x / s) * s; z = Math.round(z / s) * s; this.n = 0; fill((px, pz, rad, ang, cr, cg, cb, k) => { if (this.n >= this.N) return; const i = this.n++ * 4; this.a.array[i] = px; this.a.array[i + 1] = pz; this.a.array[i + 2] = rad; this.a.array[i + 3] = ang; this.c.array[i] = cr; this.c.array[i + 1] = cg; this.c.array[i + 2] = cb; this.c.array[i + 3] = k; }); this.g.instanceCount = this.n; this.a.needsUpdate = this.c.needsUpdate = true; this.m.uniforms.o.value.set(x, z); G.uLocal.value.set(x, z, 1 / this.size, 0); const t = r.getRenderTarget(); r.setRenderTarget(this.rt); r.setClearColor(0, 1); r.clear(); r.render(this.scene, this.cam); r.setRenderTarget(t); }
}

