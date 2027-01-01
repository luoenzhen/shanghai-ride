import * as T from 'three';
import { lit, G } from './shading.js';
import { buf, rng, clamp } from './util.js';
// kinds: 0 asphalt 1 sidewalk 2 grass 3 block paving 4 pedestrian street 5 sports court 7 concrete 8 kerb stone
const FS = /* glsl */`
precision highp sampler2DArray; uniform sampler2DArray tGC,tGN; flat varying float vK; varying vec3 vW; vec3 gN=vec3(0.,0.,1.); float gR=.9;
void smp(float l,vec2 uv,float s,out vec3 c,out vec3 n){ c=texture(tGC,vec3(uv/s,l)).rgb; n=texture(tGN,vec3(uv/s,l)).rgb; }
void surf(out vec3 c){
  vec2 p=vW.xz; vec3 a,b,n,m; float k=floor(vK+.5); float big=fbm(p*.045),mid=fbm(p*.31+40.); float pud=0.; float dist=length(vViewPosition);
  if(k<.5){ smp(0.,p,2.6,a,n); smp(1.,p*mat2(.83,.56,-.56,.83),5.1,b,m); float t=smoothstep(.35,.65,big+.25*(mid-.5)); c=mix(a,b,.25+.5*t)*(.78+.45*mid); n=mix(n,m,.4); c*=.92; 
    float patch_=step(.80,vn(floor(p*mat2(.96,.28,-.28,.96)/vec2(3.4,9.))*3.7)); c=mix(c,c*.72,patch_*.7); float crack=smoothstep(.028,.0,abs(vn(p*.55+vn(p*2.)*1.1)-.5))*smoothstep(.55,.75,big); c*=1.-.45*crack; c*=1.-.25*smoothstep(.62,.8,fbm(p*.9+9.));
    vec2 g=floor(p/27.); vec2 mc=(g+.25+.5*h22(g+3.))*27.; float md=length(p-mc); if(md<.42&&dist<90.){ vec2 q=abs(fract((p-mc)*9.)-.5); float pat=smoothstep(.12,.2,min(q.x,q.y)); c=mix(vec3(.13,.12,.11),vec3(.24,.22,.2),pat)*(1.-.6*smoothstep(.36,.38,md)*(1.-smoothstep(.40,.42,md))); n=vec3(.5,.5,.55); }
    pud=smoothstep(.50,.62,fbm(p*.16+3.)+.10*mid); }
  else if(k<1.5){ smp(2.,p,2.2,a,n); smp(3.,p,2.4,b,m); float d=step(.5,vn(floor(p/190.)+.5)); c=mix(a,b,d); n=mix(n,m,d); c*=.72+.5*mid; pud=smoothstep(.56,.66,fbm(p*.2+8.)); }
  else if(k<2.5){ smp(4.,p,2.3,a,n); smp(4.,p*mat2(.6,.8,-.8,.6),5.7,b,m); c=mix(a,b,.4+.3*mid)*(.65+.7*big); c=mix(c,vec3(.10,.085,.05),smoothstep(.62,.85,mid)*.6); }
  else if(k<3.5){ smp(5.,p,2.4,a,n); smp(7.,p,3.6,b,m); float d=smoothstep(.45,.55,vn(floor(p/70.)+.3)); c=mix(b,a*vec3(.85,.9,.9),d); n=mix(m,n,d); c*=.62+.55*mid; pud=smoothstep(.55,.66,fbm(p*.2+1.)); }
  else if(k<4.5){ smp(6.,p,2.4,a,n); float t=step(.5,fract(p.x/9.6+p.y/14.)); c=a*mix(vec3(1.),vec3(.62,.58,.56),t*.7)*(.8+.35*mid); n.z*=.8; pud=smoothstep(.54,.64,fbm(p*.2+8.)); }
  else if(k<5.5){ c=mix(vec3(.10,.24,.17),vec3(.36,.12,.08),step(.5,vn(floor(p/60.))))*(.8+.4*mid); n=vec3(.5,.5,.85); }
  else if(k<7.5){ vec2 q=abs(vWN2.y)>.5?p:vec2(p.x+p.y,vW.y); smp(7.,q,4.,a,n); c=a*vec3(1.12,1.10,1.05)*(.7+.45*fbm(vec2((p.x+p.y)*.5,vW.y*.12)))*(.85+.3*mid); n=mix(vec3(.5,.5,.85),n,.6); }
  else { c=vec3(.40,.39,.375)*(.75+.45*mid)*(1.-.4*smoothstep(.035,.0,abs(fract((p.x+p.y)*.75)-.5)*.6)); n=vec3(.5,.5,.8); }
  c*=k<.5?1.75:k<2.5&&k>1.5?1.25:1.5; float fade=1./(1.+dist*dist*.0009); gN=vec3((n.rg*2.-1.)*(k<.5?.75:.9)*fade,1.); gR=mix(.92,n.b,fade); float flat_=smoothstep(.6,.95,abs(vWN2.y));
  if(uWet>0.&&k<1.9||uWet>0.&&k>2.5){ float w=sqrt(uWet); c*=mix(1.,.50,w); float por=k<.5?.27:.24; gR=mix(gR,por*(.75+.5*mid),w*.93); gN.xy*=mix(1.,.55,w); float pu=pud*w*flat_; gR=mix(gR,.025,pu); vec2 rip=vec2(0.); if(dist<28.){ vec2 c0=floor(p*2.6); vec2 o=h22(c0+floor(uTime*1.3+h21(c0)*7.)); float ph=fract(uTime*1.3+h21(c0)*7.); vec2 d=fract(p*2.6)-(.25+.5*o); float r=length(d); rip=normalize(d+1e-4)*sin((r-ph*.5)*42.)*exp(-abs(r-ph*.5)*17.)*(1.-ph)*.30*(1.-dist/28.); } gN.xy=mix(gN.xy,rip,pu); gN.xy+=rip*.15*w*flat_; c*=1.-.25*pu; gWetMirror=w*flat_*step(vW.y,.4)*step(-.5,vW.y); }
}`;
export function groundMaterial(gc, gn) {
  const m = new T.MeshStandardMaterial({ side: T.DoubleSide });
  return lit(m, s => {
    Object.assign(s.uniforms, { tGC: { value: gc }, tGN: { value: gn } });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float kind;flat varying float vK;varying vec3 vW;varying vec3 vWN2;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvK=kind;vW=(modelMatrix*vec4(position,1.)).xyz;vWN2=normal;');
    s.fragmentShader = s.fragmentShader.replace('#include <lights_pars_begin>', '#include <lights_pars_begin>\nvarying vec3 vWN2;\n' + FS)
      .replace('#include <map_fragment>', 'vec3 gc;surf(gc);diffuseColor.rgb=gc;').replace('#include <roughnessmap_fragment>', 'float roughnessFactor=gR;')
      .replace('#include <normal_fragment_maps>', '{vec3 wn=normalize(vWN2);if(dot(wn,gWP-cameraPosition)>0.)wn=-wn;vec3 t=abs(wn.y)>.5?vec3(1.,0.,0.):normalize(vec3(wn.z,0.,-wn.x));vec3 b=cross(t,wn)*sign(wn.y+.001);normal=normalize((viewMatrix*vec4(t*gN.x+b*gN.y+wn*gN.z,0.)).xyz);}');
  }, 'ground');
}
export function markMaterial() {
  const m = new T.MeshStandardMaterial({ roughness: .7, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, side: T.DoubleSide });
  return lit(m, s => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float kind;flat varying float vK;varying vec3 vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvK=kind;vW=(modelMatrix*vec4(position,1.)).xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <lights_pars_begin>', '#include <lights_pars_begin>\nflat varying float vK;varying vec3 vW;')
      .replace('#include <map_fragment>', 'float wr=fbm(vW.xz*1.7)+.35*(vn(vW.xz*19.)-.5);if(wr>.66)discard;diffuseColor.rgb=mix(vec3(.66,.655,.63),vec3(.70,.43,.07),vK)*(.72+.35*fbm(vW.xz*.6))*mix(1.,.72,uWet);')
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(.65,.2,uWet);gWetMirror=uWet*.8*step(vW.y,.4);');
  }, 'mark');
}
export function waterMaterial() {
  const m = new T.MeshStandardMaterial({ roughness: .06, color: 0x20261f });
  return lit(m, s => {
    s.fragmentShader = s.fragmentShader.replace('#include <map_fragment>', 'vec2 wp=gWP.xz;float wd=length(vViewPosition);diffuseColor.rgb=mix(vec3(.060,.062,.045),vec3(.035,.05,.055),uNight);').replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(.05,.20,smoothstep(20.,900.,wd));gWetMirror=1.;')
      .replace('#include <normal_fragment_maps>', '{vec2 e=vec2(.18,0.);float t=uTime;\n#define WV(q) (vn((q)*.55+vec2(t*.5,t*.22))*.55+vn((q)*1.35-vec2(t*.35,-t*.6))*.28+vn((q)*3.1+vec2(-t*.9,t*.7))*.13+vn((q)*.09+t*.08)*1.6)\nfloat h=WV(wp);vec2 g=vec2(WV(wp+e.xy)-h,WV(wp+e.yx)-h)/e.x;g*=.17/(1.+wd*.006);normal=normalize((viewMatrix*vec4(-g.x,1.,-g.y,0.)).xyz);}');
  }, 'water');
}
const KY = k => k === 0 ? 0 : .13;
const HC = 4; export function addSolid(H, it) { const ex = Math.abs(it[2]) + it[4] + 1, ez = Math.abs(it[3]) + it[4] + 1; for (let i = Math.floor((it[0] - ex) / HC); i <= Math.floor((it[0] + ex) / HC); i++) for (let j = Math.floor((it[1] - ez) / HC); j <= Math.floor((it[1] + ez) / HC); j++) { const k = i * 100003 + j, l = H.get(k); l ? l.push(it) : H.set(k, [it]); } }
export const binSolid = (x, z, r) => [x, z, Math.cos(r) * .32, -Math.sin(r) * .32, .23];
export class Ground {
  extra = new Map();
  /** Push a circle out of every pole, tree, fence, railing and pillar it touches. */
  solids(x, z, r, push) { const k = Math.floor(x / HC) * 100003 + Math.floor(z / HC), [i, j] = this.key(x, z); for (const H of [this.tiles.get(i + '_' + j)?.hash, this.extra, x - this.meta.x0 - i * 400 < 3 ? this.tiles.get((i - 1) + '_' + j)?.hash : null, x - this.meta.x0 - i * 400 > 397 ? this.tiles.get((i + 1) + '_' + j)?.hash : null, -z - this.meta.y0 - j * 400 < 3 ? this.tiles.get(i + '_' + (j - 1))?.hash : null, -z - this.meta.y0 - j * 400 > 397 ? this.tiles.get(i + '_' + (j + 1))?.hash : null]) { const l = H?.get(k); if (l) for (const s of l) { const L2 = s[2] * s[2] + s[3] * s[3], t = L2 ? clamp(((x - s[0]) * s[2] + (z - s[1]) * s[3]) / L2, -1, 1) : 0, dx = x - s[0] - s[2] * t, dz = z - s[1] - s[3] * t, R = r + s[4], d2 = dx * dx + dz * dz; if (d2 < R * R) { const d = Math.sqrt(d2) || .001; push(dx / d, dz / d, R - d); } } } }
  constructor(scene, meta, mat, mark) { Object.assign(this, { scene, meta, mat, mark }); this.tiles = new Map(); this.queue = []; this.R = 1150; this.near = 2; this.group = new T.Group(); scene.add(this.group); }
  key(x, z) { return [Math.floor((x - this.meta.x0) / this.meta.ts), Math.floor((-z - this.meta.y0) / this.meta.ts)]; }
  update(x, z) {
    const m = this.meta, [ci, cj] = this.key(x, z), n = Math.ceil(this.R / m.ts);
    for (let i = ci - n; i <= ci + n; i++) for (let j = cj - n; j <= cj + n; j++) { if (i < 0 || j < 0 || i >= m.nx || j >= m.ny) continue; const k = i + '_' + j; if (this.tiles.has(k)) continue; const d = this.dist(i, j, x, z); if (d < this.R) { this.tiles.set(k, { i, j, state: 0 }); this.queue.push(k); } }
    for (const [k, t] of this.tiles) if (this.dist(t.i, t.j, x, z) > this.R + 260) { this.drop(t); this.tiles.delete(k); }
    this.queue = this.queue.filter(k => this.tiles.has(k)).sort((a, b) => { const A = this.tiles.get(a), B = this.tiles.get(b); return this.dist(A.i, A.j, x, z) - this.dist(B.i, B.j, x, z); });
    while (this.queue.length && (this.loading | 0) < 5) { const k = this.queue.shift(); this.load(this.tiles.get(k)); }
  }
  dist(i, j, x, z) { const m = this.meta, X = m.x0 + i * m.ts, Y = m.y0 + j * m.ts, y = -z; return Math.hypot(Math.max(X - x, 0, x - X - m.ts), Math.max(Y - y, 0, y - Y - m.ts)); }
  drop(t) { for (const q of t.meshes || []) { this.group.remove(q); q.geometry.dispose(); } }
  pending(x, z, r) { for (const t of this.tiles.values()) if (t.state < 2 && this.dist(t.i, t.j, x, z) < r) return true; return false; }
  async load(t) { this.loading = (this.loading | 0) + 1; try { const b = await buf(`data/t/${t.i}_${t.j}.bin`, true); if (this.tiles.get(t.i + '_' + t.j) === t) this.build(t, b); } catch (e) { console.warn('tile', e); t.state = 2; } this.loading--; }
  build(t, b) {
    const m = this.meta, d = new DataView(b), [nv, ni, ns, nm, np] = [0, 4, 8, 12, 16].map(o => d.getUint32(o, true)); let o = 20; const ox = m.x0 + t.i * m.ts, oz = -(m.y0 + t.j * m.ts), S = m.ts / 65535;
    const V = new Uint16Array(b, o, nv * 2); o += nv * 4; const I = new Uint32Array(b, o, ni); o += ni * 4; const K = new Uint8Array(b, o, nv); o += nv + (4 - nv % 4) % 4;
    const P = [], N = [], Q = [], X = []; for (let i = 0; i < nv; i++) { P.push(V[i * 2] * S, KY(K[i]), -V[i * 2 + 1] * S); N.push(0, 1, 0); Q.push(K[i]); } for (let i = 0; i < ni; i++) X.push(I[i]);
    const quad = (a, b_, c, e, n, k) => { const q = P.length / 3; P.push(...a, ...b_, ...c, ...e); for (let i = 0; i < 4; i++) { N.push(...n); Q.push(k); } X.push(q, q + 1, q + 2, q, q + 2, q + 3); };
    const rails = [];
    for (let i = 0; i < ns; i++, o += 12) {
      const ax = d.getUint16(o, true) * S, az = -d.getUint16(o + 2, true) * S, bx = d.getUint16(o + 4, true) * S, bz = -d.getUint16(o + 6, true) * S, wt = d.getUint32(o + 8, true), L = Math.hypot(bx - ax, bz - az); if (L < .01) continue;
      const nx = (bz - az) / L, nz = -(bx - ax) / L; // points to the low side
      if (!wt) { quad([ax, -.02, az], [bx, -.02, bz], [bx, .135, bz], [ax, .135, az], [nx, 0, nz], 8); quad([ax, .135, az], [bx, .135, bz], [bx - nx * .16, .135, bz - nz * .16], [ax - nx * .16, .135, az - nz * .16], [0, 1, 0], 8); }
      else { const T_ = .34, h = 1.0; quad([ax, -3.2, az], [bx, -3.2, bz], [bx, h, bz], [ax, h, az], [nx, 0, nz], 7); const ix = -nx * T_, iz = -nz * T_; quad([ax + ix, .1, az + iz], [bx + ix, .1, bz + iz], [bx + ix, h, bz + iz], [ax + ix, h, az + iz], [-nx, 0, -nz], 7); quad([ax, h, az], [bx, h, bz], [bx + ix, h, bz + iz], [ax + ix, h, az + iz], [0, 1, 0], 7); rails.push(ax + ox, az + oz, bx + ox, bz + oz); }
    }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setAttribute('kind', new T.Float32BufferAttribute(Q, 1)); g.setIndex(X); g.computeBoundingSphere();
    const mesh = new T.Mesh(g, this.mat); mesh.position.set(ox, 0, oz); mesh.receiveShadow = true; mesh.layers.set(1); mesh.matrixAutoUpdate = false; mesh.updateMatrix(); t.meshes = [mesh];
    if (nm) { const p = new Float32Array(nm * 12), n = new Float32Array(nm * 12), k = new Float32Array(nm * 4), x = new Uint32Array(nm * 6); for (let i = 0; i < nm; i++, o += 36) { for (let q = 0; q < 4; q++) { p[i * 12 + q * 3] = d.getInt32(o + q * 8, true) / 100; p[i * 12 + q * 3 + 1] = .006; p[i * 12 + q * 3 + 2] = -d.getInt32(o + q * 8 + 4, true) / 100; n[i * 12 + q * 3 + 1] = 1; k[i * 4 + q] = d.getUint32(o + 32, true); } x.set([0, 1, 2, 0, 2, 3].map(v => v + i * 4), i * 6); }
      const h = new T.BufferGeometry(); h.setAttribute('position', new T.BufferAttribute(p, 3)); h.setAttribute('normal', new T.BufferAttribute(n, 3)); h.setAttribute('kind', new T.BufferAttribute(k, 1)); h.setIndex(new T.BufferAttribute(x, 1)); const q = new T.Mesh(h, this.mark); q.position.set(ox, 0, oz); q.receiveShadow = true; q.layers.set(1); q.matrixAutoUpdate = false; q.updateMatrix(); t.meshes.push(q); }
    const pr = t.props = new Float32Array(np * 5); for (let i = 0; i < np; i++, o += 8) { const ty = d.getUint8(o + 4); pr[i * 5] = ox + d.getUint16(o, true) * S; pr[i * 5 + 1] = oz - d.getUint16(o + 2, true) * S; pr[i * 5 + 2] = ty; pr[i * 5 + 3] = d.getUint8(o + 5) / 255 * Math.PI * 2; pr[i * 5 + 4] = ty === 3 ? d.getUint8(o + 7) / 4 : d.getUint8(o + 6) / 150; }
    // everything solid on this tile goes into a 4 m hash so the rider and pedestrians share one collision test
    // street lamps and signal masts that would poke through a deck overhead: the lamps go, the masts get shorter
    if (this.above) for (let i = 0; i < pr.length; i += 5) if (pr[i + 2] < 2) { if (this.above(pr[i], pr[i + 1]) < 24) pr[i + 2] = 99; } else if (pr[i + 2] === 2 || pr[i + 2] === 3) { const h = this.above(pr[i], pr[i + 1]); if (pr[i + 2] === 2 ? h < 9.6 : h < 3) pr[i + 2] = 99; }
    const HS = t.hash = new Map(); for (let i = 0; i < pr.length; i += 5) { const [x, z, ty, r, s] = pr.subarray(i, i + 5), c = Math.cos(r), n = -Math.sin(r); const it = ty === 5 ? [x, z, c * 2, n * 2, .15] : ty === 4 ? [x, z, c, n, .05] : ty === 7 ? binSolid(x, z, r) : ty === 0 || ty === 1 ? [x, z, 0, 0, .23 * s] : ty === 2 ? [x, z, 0, 0, .13] : ty === 3 ? [x, z, 0, 0, .13] : ty === 6 ? [x, z, Math.sin(r + Math.PI / 2) * .55, Math.cos(r + Math.PI / 2) * .55, .12] : ty === 9 ? [x, z, 0, 0, .36] : null; if (it) addSolid(HS, it); }
    // the flood wall along the water is solid, except where a bridge goes over it
    for (let i = 0; i < rails.length; i += 4) { const [ax, az, bx, bz] = rails.slice(i, i + 4), L = Math.hypot(bx - ax, bz - az), n = Math.ceil(L / 3), ux = (bx - ax) / L, uz = (bz - az) / L, nx = uz, nz = -ux; for (let k = 0; k < n; k++) { const s0 = L * (k + .5) / n, x = ax + ux * s0 - nx * .17, z = az + uz * s0 - nz * .17; if (!this.over?.(x, z)) addSolid(HS, [x, z, ux * L / n / 2, uz * L / n / 2, .18]); } }
    t.raw = { V: V.slice(), I: I.slice(), K: K.slice() }; t.meshes.forEach(q => this.group.add(q)); t.state = 2; this.dirty = true;
  }
  /** Surface kind under a point: 255 water, or the ground kinds above. Rasterised once per tile. */
  kindAt(x, z) {
    const [i, j] = this.key(x, z), t = this.tiles.get(i + '_' + j); if (!t || !t.raw) return -1; const m = this.meta;
    if (!t.mask) { const S = 800, c = new OffscreenCanvas(S, S), g = c.getContext('2d', { willReadFrequently: true }); g.fillStyle = '#ff0000'; g.fillRect(0, 0, S, S); const { V, I, K } = t.raw; const f = S / 65535; const by = {}; for (let k = 0; k < I.length; k += 3) (by[K[I[k]]] ||= []).push(k); for (const kd in by) { g.fillStyle = g.strokeStyle = `rgb(${kd * 20},0,0)`; g.lineWidth = .7; g.beginPath(); for (const k of by[kd]) { const [a, b, e] = [I[k], I[k + 1], I[k + 2]]; g.moveTo(V[a * 2] * f, V[a * 2 + 1] * f); g.lineTo(V[b * 2] * f, V[b * 2 + 1] * f); g.lineTo(V[e * 2] * f, V[e * 2 + 1] * f); g.closePath(); } g.fill(); g.stroke(); } const im = g.getImageData(0, 0, S, S).data; t.mask = new Uint8Array(S * S); for (let k = 0; k < S * S; k++) t.mask[k] = im[k * 4]; c.width = 1; }
    const u = Math.min(799, Math.floor((x - m.x0 - i * m.ts) / m.ts * 800)), v = Math.min(799, Math.floor((-z - m.y0 - j * m.ts) / m.ts * 800)), r = t.mask[u + v * 800]; return r > 200 ? 255 : Math.min(8, Math.round(r / 20));
  }
}
/** Bridges, ramps and elevated expressways. */
export function buildDecks(b, meta, mat, mark, scene) {
  const d = new DataView(b), n = d.getUint32(0, true), nc = d.getUint32(4, true); let o = 8; const S = [];
  for (let k = 0; k < n; k++) { const c = d.getUint16(o, true), w = d.getUint16(o + 2, true) / 100, cl = d.getUint8(o + 4), fl = d.getUint8(o + 5), e0 = d.getUint8(o + 6), e1 = d.getUint8(o + 7); o += 8; const p = []; for (let i = 0; i < c; i++, o += 10) p.push([d.getInt32(o, true) / 100 + meta.x0, d.getUint16(o + 8, true) / 100, -(d.getInt32(o + 4, true) / 100 + meta.y0)]); S.push({ p, w, cl, fl, e0, e1 }); }
  const CS = 24, grid = new Map(), segs = [];
  S.forEach((s, si) => { for (let i = 0; i < s.p.length - 1; i++) { const a = s.p[i], q = s.p[i + 1], id = segs.length; segs.push([a[0], a[2], a[1], q[0], q[2], q[1], s.w / 2, si, s.cl]); const m = s.w / 2 + 1; for (let x = Math.floor((Math.min(a[0], q[0]) - m) / CS); x <= Math.floor((Math.max(a[0], q[0]) + m) / CS); x++) for (let z = Math.floor((Math.min(a[2], q[2]) - m) / CS); z <= Math.floor((Math.max(a[2], q[2]) + m) / CS); z++) { const k = x + '_' + z; let l = grid.get(k); if (!l) grid.set(k, l = []); l.push(id); } } });
  /** All decks above a point: [height, strip, distance to edge, push x, push z]. */
  const query = (x, z, cb) => { const l = grid.get(Math.floor(x / CS) + '_' + Math.floor(z / CS)); if (l) for (const id of l) { const [ax, az, ah, bx, bz, bh, hw, si, cl] = segs[id], dx = bx - ax, dz = bz - az, L2 = dx * dx + dz * dz || 1; let t = ((x - ax) * dx + (z - az) * dz) / L2; if (t < -.6 / Math.sqrt(L2) || t > 1 + .6 / Math.sqrt(L2)) continue; t = clamp(t, 0, 1); const px = x - ax - dx * t, pz = z - az - dz * t, D = Math.hypot(px, pz); if (D <= hw + .01) cb(ah + (bh - ah) * t, si, hw - D, -px / (D || 1), -pz / (D || 1), cl, (bh - ah) / Math.sqrt(L2), dx, dz); } };
  const chunks = new Map(), get = (x, z) => { const k = Math.floor(x / 800) + '_' + Math.floor(z / 800); let c = chunks.get(k); if (!c) chunks.set(k, c = { P: [], N: [], K: [], X: [], MP: [], MK: [], MX: [] }); return c; };
  const quad = (c, a, b_, e, f, kd) => { const u = [b_[0] - a[0], b_[1] - a[1], b_[2] - a[2]], v = [f[0] - a[0], f[1] - a[1], f[2] - a[2]]; let N = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; const l = Math.hypot(...N) || 1; N = N.map(q => q / l); const i = c.P.length / 3; c.P.push(...a, ...b_, ...e, ...f); for (let k = 0; k < 4; k++) { c.N.push(...N); c.K.push(kd); } c.X.push(i, i + 1, i + 2, i, i + 2, i + 3); };
  const lampsOut = [];
  S.forEach((s, si) => {
    const p = s.p, hw = s.w / 2, big = s.cl <= 5, foot = s.cl > 10, off = p.map((q, i) => { const a = p[Math.max(0, i - 1)], b_ = p[Math.min(p.length - 1, i + 1)]; let dx = b_[0] - a[0], dz = b_[2] - a[2], l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l; const e = i === 0 ? s.e0 : i === p.length - 1 ? s.e1 : 255; if (e !== 255) { const an = e / 250 * Math.PI; let ex = Math.cos(an), ez = -Math.sin(an); if (ex * dx + ez * dz < 0) { ex = -ex; ez = -ez; } const cs = Math.max(.6, ex * dx + ez * dz); return [-ez / cs, ex / cs]; } return [-dz, dx]; });
    let run = 0; for (let i = 0; i < p.length - 1; i++) {
      const a = p[i], b_ = p[i + 1], oa = off[i], ob = off[i + 1], c = get(a[0], a[2]), at = (q, of, r, y) => [q[0] + of[0] * r, q[1] + y, q[2] + of[1] * r], L = Math.hypot(b_[0] - a[0], b_[2] - a[2]); if (L < .05) continue;
      const lo = Math.min(a[1], b_[1]), up = .02, th = lo < 2.2 ? null : big ? 1.5 : .55, kd = foot ? 1 : 0;
      quad(c, at(a, oa, -hw, up), at(a, oa, hw, up), at(b_, ob, hw, up), at(b_, ob, -hw, up), kd);
      const y = (q, v) => th === null ? -q[1] - .2 : v; const bw = big && th ? .42 : 1;
      for (const sd of [-1, 1]) {
        quad(c, at(a, oa, sd * hw, up), at(b_, ob, sd * hw, up), at(b_, ob, sd * hw, y(b_, -.45)), at(a, oa, sd * hw, y(a, -.45)), 7);
        if (th) quad(c, at(a, oa, sd * hw, -.45), at(b_, ob, sd * hw, -.45), at(b_, ob, sd * hw * bw, -th), at(a, oa, sd * hw * bw, -th), 7);
        const mx = (a[0] + b_[0]) / 2 + (oa[0] + ob[0]) / 2 * sd * (hw + .5), mz = (a[2] + b_[2]) / 2 + (oa[1] + ob[1]) / 2 * sd * (hw + .5), mh = (a[1] + b_[1]) / 2; let open = mh < .5; query(mx, mz, (h, sj) => { if (sj !== si && Math.abs(h - mh) < 1.4) open = true; });
        if (!open) { const h = big ? .92 : 1.1, t = big ? .24 : .09, r0 = sd * hw, r1 = sd * (hw - t); quad(c, at(a, oa, r0, up), at(b_, ob, r0, up), at(b_, ob, r0, h), at(a, oa, r0, h), 7); quad(c, at(b_, ob, r1, up), at(a, oa, r1, up), at(a, oa, r1, h), at(b_, ob, r1, h), 7); quad(c, at(a, oa, r0, h), at(b_, ob, r0, h), at(b_, ob, r1, h), at(a, oa, r1, h), 8); }
      }
      if (th) quad(c, at(a, oa, hw * bw, -th), at(a, oa, -hw * bw, -th), at(b_, ob, -hw * bw, -th), at(b_, ob, hw * bw, -th), 7);
      if (!foot && s.w > 6) { const n_ = Math.max(1, Math.round((s.w - 1.4) / 3.4)), one = s.fl & 4; for (let q = 0; q <= n_; q++) { const r = -hw + .7 + (s.w - 1.4) * q / n_, edge = q === 0 || q === n_, mid = !one && n_ % 2 === 0 && q === n_ / 2; if (!edge && !mid && i % 2) continue; const w = .075, f = edge || mid ? 1 : .45, e = [b_[0] + (a[0] - b_[0]) * (1 - f), b_[1] + (a[1] - b_[1]) * (1 - f), b_[2] + (a[2] - b_[2]) * (1 - f)]; const j = c.MP.length / 3; for (const [z, of, rr] of [[a, oa, r - w], [a, oa, r + w], [e, ob, r + w], [e, ob, r - w]]) { c.MP.push(z[0] + of[0] * rr, z[1] + .032, z[2] + of[1] * rr); c.MK.push(mid ? 1 : 0); } c.MX.push(j, j + 1, j + 2, j, j + 2, j + 3); } }
      run += L; if (big && run > 32 && lo > 3) for (const sd of [1, -1]) { // on top of a parapet: never where another carriageway joins, nor under a higher deck
        const r = sd * (hw - .12), x = a[0] + oa[0] * r, z = a[2] + oa[1] * r; let ok = true; for (const q of [-.5, 0, .7, 1.6]) query(x + oa[0] * sd * q, z + oa[1] * sd * q, (h, sj, e) => { if (sj !== si && h > a[1] - 1.6 && h < a[1] + 11) ok = false; }); if (!ok) continue; run = 0; lampsOut.push([x, a[1], z, Math.atan2(-oa[0] * sd, -oa[1] * sd), a[1] + .92]); break; }
    }
  });
  const colG = [new T.BoxGeometry(1, 1, 1)], cm = new T.InstancedMesh(colG[0], lit(new T.MeshStandardMaterial({ color: 0x8d8a84, roughness: .88 }), s => { s.fragmentShader = s.fragmentShader.replace('#include <map_fragment>', 'diffuseColor.rgb*=.7+.5*fbm(vec2(gWP.x+gWP.z,gWP.y*.25)*.8);'); }, 'col'), nc * 2); const M = new T.Matrix4(), q = new T.Quaternion(), Y = new T.Vector3(0, 1, 0), cols = []; let ci = 0;
  for (let i = 0; i < nc; i++, o += 16) { const x = d.getInt32(o, true) / 100 + meta.x0, z = -(d.getInt32(o + 4, true) / 100 + meta.y0), h = d.getUint16(o + 8, true) / 100, an = d.getInt16(o + 10, true) / 10000, w = d.getUint8(o + 12) / 8, side = d.getUint8(o + 13); q.setFromAxisAngle(Y, an); const r = side ? 1.3 : 1.9; M.compose(new T.Vector3(x, (h - 1.4) / 2, z), q, new T.Vector3(r * .8, h - 1.4, r)); cm.setMatrixAt(ci++, M); M.compose(new T.Vector3(x, h - 2.0, z), q, side ? new T.Vector3(1.2, 1, 1.9) : new T.Vector3(1.7, 1.15, w * .62)); cm.setMatrixAt(ci++, M); cols.push([x, z, r * .55]); }
  cm.count = ci; cm.castShadow = cm.receiveShadow = true; cm.frustumCulled = false; scene.add(cm);
  for (const c of chunks.values()) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(c.P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(c.N, 3)); g.setAttribute('kind', new T.Float32BufferAttribute(c.K, 1)); g.setIndex(c.X); const m = new T.Mesh(g, mat); m.castShadow = m.receiveShadow = true; scene.add(m); if (c.MP.length) { const h = new T.BufferGeometry(); h.setAttribute('position', new T.Float32BufferAttribute(c.MP, 3)); h.setAttribute('normal', new T.Float32BufferAttribute(c.MP.map((_, i) => i % 3 === 1 ? 1 : 0), 3)); h.setAttribute('kind', new T.Float32BufferAttribute(c.MK, 1)); h.setIndex(c.MX); const k = new T.Mesh(h, mark); k.receiveShadow = true; k.layers.set(1); scene.add(k); } }
  return { query, cols, strips: S, lamps: lampsOut };
}
