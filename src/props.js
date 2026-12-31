import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { lit, G } from './shading.js';
import { buf, json } from './util.js';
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
vec3 ip=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz; float sw=uTime*1.3+ip.x*.13+ip.z*.17; float hh=max(position.y-2.5,0.)*.0045;
transformed.xz+=vec2(sin(sw)+.4*sin(sw*2.7),cos(sw*.8))*hh*1.6; transformed+=vec3(sin(uTime*3.1+position.x*2.7+ip.x),sin(uTime*2.6+position.z*2.3),cos(uTime*3.4+position.y*2.9))*LEAFAMP;`;
export async function loadTrees(tex) {
  const [b, meta] = await Promise.all([buf('assets/trees.bin', true), json('assets/trees.json')]);
  const bark = lit(new T.MeshStandardMaterial({ map: tex.bark, roughness: .9 }), s => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uTime;varying float vY;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvY=position.y;' + SWAY.replace('LEAFAMP', '0.'));
    // plane trees shed their bark in pale plates; municipal crews whitewash the base
    s.fragmentShader = s.fragmentShader.replace('#include <lights_pars_begin>', '#include <lights_pars_begin>\nvarying float vY;').replace('#include <map_fragment>', '#include <map_fragment>\nfloat pl=smoothstep(.46,.56,fbm(vec2(gWP.x*3.+gWP.z*3.,gWP.y*1.6)));diffuseColor.rgb=mix(diffuseColor.rgb*vec3(1.0,.98,.9),vec3(.60,.58,.46),pl*.55);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.68,.67,.63),(1.-smoothstep(1.12,1.18,vY+.05*vn(gWP.xz*20.)))*.72);');
  }, 'bark');
  const leafM = (map, k) => { const m = new T.MeshStandardMaterial({ map, roughness: .62, side: T.DoubleSide, alphaTest: .34, alphaToCoverage: true }); return lit(m, s => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uTime;attribute float depth_;varying float vD;varying float vTn;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvD=depth_;' + SWAY.replace('LEAFAMP', '.028') + 'vTn=fract(sin(dot(ip.xz,vec2(12.9898,78.233)))*43758.5);');
    s.fragmentShader = s.fragmentShader.replace('#include <lights_pars_begin>', '#include <lights_pars_begin>\nvarying float vD;varying float vTn;')
      .replace('#include <map_fragment>', `#include <map_fragment>\ndiffuseColor.rgb*=mix(vec3(1.),mix(vec3(1.25,1.05,.55),vec3(.85,1.02,.85),vTn),.8)*(.95+1.05*vD);`)
      .replace('#include <normal_fragment_maps>', 'normal=normalize((viewMatrix*vec4(normalize((vec4(vNormal,0.)*viewMatrix).xyz),0.)).xyz);if(!gl_FrontFacing)normal=normalize(vNormal);')
      .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>\nreflectedLight.indirectDiffuse*=.30+.75*vD;\n#if NUM_DIR_LIGHTS > 0\n{vec3 vv=normalize(gWP-cameraPosition);float tr=pow(max(dot(vv,uSun),0.),3.)*.9+.22;reflectedLight.directDiffuse+=directLight.color*diffuseColor.rgb*vec3(1.15,1.2,.45)*tr*(.25+.75*vD)*.55;}\n#endif`);
  }, 'leaf' + k); };
  const mats = { plane: leafM(tex.leafPlane, 'p'), park: leafM(tex.leafCamphor, 'c') }, out = { plane: [[], [], []], park: [[], [], []] };
  const mk = (e, leaf) => { const g = new T.BufferGeometry(), n = new Int8Array(b, e.n, e.nv * 4); g.setAttribute('position', new T.BufferAttribute(new Float32Array(b, e.p, e.nv * 3), 3)); const nn = new Int8Array(e.nv * 4); nn.set(n); g.setAttribute('normal', new T.BufferAttribute(nn, 4, true)); g.setAttribute('uv', new T.BufferAttribute(new Float32Array(b, e.u, e.nv * 2), 2)); if (leaf) { const d = new Float32Array(e.nv); for (let i = 0; i < e.nv; i++) d[i] = n[i * 4 + 3] / 127; g.setAttribute('depth_', new T.BufferAttribute(d, 1)); } g.setIndex(new T.BufferAttribute(new Uint32Array(b, e.i, e.ni), 1)); return g; };
  for (const m of meta) out[m.k][m.lod][m.v] = [[mk(m.b, false), bark], [mk(m.l, true), mats[m.k]]];
  return out;
}
/** Places everything the bake put on the pavement around the player, with distance LOD. */
export class Props {
  constructor(scene, trees, props, q) {
    this.pools = { tree: {} }; const mk = (n, cap, cast) => new Pool(scene, partsOf(props, n), cap, cast);
    for (const k of ['plane', 'park']) this.pools.tree[k] = trees[k].map((L, lod) => L.map(p => { const P_ = new Pool(scene, p, [60, 260, 1500][lod], true); P_.ms.forEach(m => m.userData.lod = lod); return P_; }));
    Object.assign(this.pools, { lamp: mk('lamp', 700, true), signal: mk('signal', 160, true), rail: mk('rail', 900, true), bike: mk('sharebike', 260, true), bin: mk('bin', 40, true), ubox: mk('ubox', 40, true), wall: mk('fence', 900, true), bush: new Pool(scene, [trees.park[2][0][1]], 700, true) });
    for (const n of ['rail', 'bike', 'bin', 'ubox', 'wall']) this.pools[n].ms.forEach(m => m.userData.near = 1); this.pools.lamp.ms.forEach(m => { if (m.material.name === 'lampglass') { m.layers.enable(0); m.castShadow = false; } }); this.pools.signal.ms.forEach(m => m.layers.enable(0)); this.lamps = []; this.last = [1e9, 0, 0]; this.q = q;
  }
  update(ground, x, z, yaw, decks, force) {
    const L = this.last; if (!force && !ground.dirty && Math.hypot(x - L[0], z - L[1]) < 7 && Math.abs(Math.sin((yaw - L[2]) / 2)) < .09) return false; ground.dirty = false; this.last = [x, z, yaw];
    const p = this.pools, q = this.q, fx = Math.sin(yaw), fz = Math.cos(yaw), all = [p.lamp, p.signal, p.rail, p.bike, p.bin, p.ubox, p.bush, p.wall, ...['plane', 'park'].flatMap(k => p.tree[k].flat())]; all.forEach(k => k.begin()); this.lamps.length = 0; this.solid = [];
    const R2 = q.treeFar ** 2, a0 = q.tree0 ** 2, a1 = q.tree1 ** 2;
    for (const t of ground.tiles.values()) { if (!t.props || ground.dist(t.i, t.j, x, z) > q.treeFar) continue; const a = t.props; for (let i = 0; i < a.length; i += 5) {
      const dx = a[i] - x, dz = a[i + 1] - z, d2 = dx * dx + dz * dz; if (d2 > R2) continue; const ty = a[i + 2], r = a[i + 3], s = a[i + 4], f = dx * fx + dz * fz, vis = d2 < 3600 || f > Math.sqrt(d2) * .52; 
      if (ty === 2) { if (d2 < 48400) this.lamps.push(a[i], 0, a[i + 1], r + Math.PI / 2); if (vis && d2 < 250000) p.lamp.add(a[i], .13, a[i + 1], r + Math.PI / 2, 1); if (d2 < 400) this.solid.push(a[i], a[i + 1], .16); continue; }
      if (!vis) continue;
      if (ty < 2) { const k = ty ? 'park' : 'plane', v = Math.floor(r * 7.3) % 3, lod = d2 < a0 ? 0 : d2 < a1 ? 1 : 2; p.tree[k][lod][v].add(a[i], .05, a[i + 1], r * 3.1, s * (ty ? .86 : .82)); if (d2 < 400) this.solid.push(a[i], a[i + 1], .24 * s); }
      else if (ty === 3) { if (d2 < 90000) p.signal.add(a[i], .13, a[i + 1], r, 1); if (d2 < 400) this.solid.push(a[i], a[i + 1], .15); }
      else if (ty === 4) { if (d2 < 32400) p.rail.add(a[i], 0, a[i + 1], r + Math.PI / 2, 1); if (d2 < 225) { const c = Math.cos(r), n = -Math.sin(r); for (const o of [-.7, 0, .7]) this.solid.push(a[i] + c * o, a[i + 1] + n * o, .32); } }
      else if (ty === 5) { if (d2 < 62500) { p.wall.add(a[i], .13, a[i + 1], r + Math.PI / 2, 1); } if (d2 < 400) { const c = Math.cos(r), n = -Math.sin(r); for (const o of [-1.6, -.8, 0, .8, 1.6]) this.solid.push(a[i] + c * o, a[i + 1] + n * o, .38); } }
      else if (ty === 6) { if (d2 < 12100) p.bike.add(a[i], .13, a[i + 1], r + Math.PI / 2, 1); if (d2 < 100) this.solid.push(a[i], a[i + 1], .3); }
      else if (ty === 7) { if (d2 < 14400) p.bin.add(a[i], .13, a[i + 1], r, 1); if (d2 < 100) this.solid.push(a[i], a[i + 1], .5); }
      else if (ty === 9) { if (d2 < 14400) p.ubox.add(a[i], .13, a[i + 1], r, 1.25); if (d2 < 100) this.solid.push(a[i], a[i + 1], .45); }
      else if (ty === 8) { if (d2 < 40000) p.bush.add(a[i], -.75 * s, a[i + 1], r, s * .19); } } }
    for (const l of decks.lamps) { const d2 = (l[0] - x) ** 2 + (l[2] - z) ** 2; if (d2 < 48400) this.lamps.push(l[0], l[1], l[2], l[3]); if (d2 < 250000) p.lamp.add(l[0], l[1], l[2], l[3], 1); }
    all.forEach(k => k.end()); this.signs && this.signs.update(x, z, fx, fz); return true;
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

/** Vertical shop signs that stick out over the pavement. */
export class Signs {
  constructor(scene, tex, shops) {
    const g = new T.BoxGeometry(.17, 3.1, .82); g.translate(0, 0, .72); const n = g.attributes.normal, u = g.attributes.uv; for (let i = 0; i < u.count; i++) if (Math.abs(n.getX(i)) < .5) u.setXY(i, .04, .02);
    const m = lit(new T.MeshStandardMaterial({ map: tex, roughness: .4 }), s => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float cell;varying float vC;').replace('#include <uv_vertex>', '#include <uv_vertex>\nvMapUv=vec2((floor(cell)+uv.x)/32.,1.-uv.y);vC=fract(cell);'); s.fragmentShader = s.fragmentShader.replace('#include <lights_pars_begin>', '#include <lights_pars_begin>\nvarying float vC;').replace('#include <emissivemap_fragment>', 'float fl=vC>.93?step(.25,h21(vec2(floor(uTime*9.),vC))):1.;totalEmissiveRadiance+=diffuseColor.rgb*uNight*(1.1+vC*1.6)*fl*3.;'); }, 'vs');
    this.P = new Pool(scene, [[g, m]], 420, true); this.P.ms[0].layers.enable(0); this.P.ms[0].userData.near = 1; this.c = new T.InstancedBufferAttribute(new Float32Array(420), 1); g.setAttribute('cell', this.c); this.grid = new Map(); const h = a => { a = Math.sin(a * 127.1 + 311.7) * 43758.5; return a - Math.floor(a); };
    for (let i = 0; i < shops.length; i += 6) { const [x, z, nx, nz, L, sd] = shops.subarray(i, i + 6), k = Math.floor(L / 7.5), busy = x > -1500 && x < 1300 && z > -1700 && z < 700 ? .62 : .26; for (let j = 0; j < k; j++) { const r = h(x * 1.3 + z * .7 + j * 9.1); if (r > busy) continue; const o = ((j + .5) / k - .5) * L, X = x - nz * o, Z = z + nx * o, c = Math.floor(X / 60) + '_' + Math.floor(Z / 60); let l = this.grid.get(c); if (!l) this.grid.set(c, l = []); l.push([X, 5.3 + h(r * 77) * 1.7, Z, Math.atan2(nx, nz), Math.floor(h(r * 31) * 32) + h(r * 57) * .98, .8 + h(r * 13) * .45]); } }
  }
  update(x, z, fx, fz) { this.P.begin(); const cx = Math.floor(x / 60), cz = Math.floor(z / 60); for (let r = 0; r <= 4; r++) for (let i = -r; i <= r; i++) for (let j = -r; j <= r; j++) { if (Math.max(Math.abs(i), Math.abs(j)) !== r) continue; const l = this.grid.get((cx + i) + '_' + (cz + j)); if (l) for (const s of l) { const dx = s[0] - x, dz = s[2] - z, d = Math.hypot(dx, dz); if (d > 40 && dx * fx + dz * fz < d * .45) continue; const n = this.P.add(s[0], s[1], s[2], s[3], s[5]); if (n >= 0) this.c.array[n] = s[4]; } } this.P.end(); this.c.needsUpdate = true; }
}
