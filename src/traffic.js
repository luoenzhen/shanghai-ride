import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { Pool, partsOf } from './props.js';
import { lit } from './shading.js';
import { clamp, damp, lerp, wrap } from './util.js';
import { phase } from './city.js';
import { depth, over, blocker, along, playerBodies } from './collide.js';
const STEP = 1.5, STEPS = 32;
// half length, half width, wheelbase; then for drawing: body shape, texture sheet, wheel style, wheel radius, half track, front and rear axle
const V = (g, tex, hl, hw, f, r, rad, tr, wh, o = {}) => ({ g, tex, hl, hw, wb: f + r, f, r, rad, tr, wh, ...o });
export const KIND = {
  sedan: V('sedan', 'sedan', 2.40, .98, 1.38, 1.36, .32, .815, 0), taxi: V('sedan', 'taxi', 2.40, .98, 1.38, 1.36, .32, .815, 1, { roof: ['taxi', 1.475, -.35] }), police: V('sedan', 'police', 2.40, .98, 1.38, 1.36, .32, .815, 1, { roof: ['bar', 1.475, -.35], siren: 'b' }),
  ev: V('ev', 'ev', 2.44, 1.0, 1.45, 1.47, .345, .855, 2), mini: V('mini', 'mini', 1.50, .82, .97, .97, .265, .645, 1), suv: V('suv', 'suv', 2.36, 1.0, 1.36, 1.36, .365, .84, 0), mpv: V('mpv', 'mpv', 2.60, 1.02, 1.53, 1.50, .35, .855, 0),
  van: V('van', 'van', 2.36, .94, 1.38, 1.35, .31, .765, 3), courier: V('van', 'courier', 2.36, .94, 1.38, 1.35, .31, .765, 3), ambulance: V('van', 'ambulance', 2.36, .94, 1.38, 1.35, .31, .765, 3, { roof: ['bar', 1.95, .55], siren: 'b' }),
  truck: V('truck', 'truck', 3.02, 1.12, 2.12, 1.72, .37, .88, 3, { max: 11, slow: 1 }), washer: V('washer', 'washer', 3.06, 1.12, 2.12, 1.72, .37, .88, 3, { max: 4.2, slow: 1 }), fire: V('fire', 'fire', 3.98, 1.30, 2.75, 2.05, .48, 1.08, 3, { max: 13, slow: 1, roof: ['bar2', 2.75, 2.75], siren: 'r' }),
  bus: V('bus', 'bus', 5.92, 1.32, 3.35, 2.75, .48, 1.12, 3, { slow: 1 }), bus_g: V('bus', 'bus_g', 5.92, 1.32, 3.35, 2.75, .48, 1.12, 3, { slow: 1 }), bus_r: V('bus', 'bus_r', 5.92, 1.32, 3.35, 2.75, .48, 1.12, 3, { slow: 1 }), trike: V('trike', 'trike', 1.56, .62, 1.34, .92, .24, .50, 3, { max: 6.5 }) };
export const SHEETS = ['ev', 'sedan', 'taxi', 'police', 'mini', 'suv', 'mpv', 'van', 'courier', 'ambulance', 'truck', 'washer', 'fire', 'bus', 'bus_g', 'bus_r', 'trike'];
// how often each kind turns up: [kind, share]
const MIX = [['sedan', 17], ['ev', 19], ['suv', 16], ['taxi', 12], ['mpv', 7], ['mini', 6], ['van', 3], ['courier', 3], ['trike', 4], ['truck', 3], ['bus', 3.5], ['bus_g', 3], ['bus_r', 2.5], ['police', 2], ['washer', 1], ['ambulance', .8], ['fire', .7]], SUM = MIX.reduce((a, m) => a + m[1], 0);
const COL = [[.78, .78, .77], [.78, .78, .77], [.74, .75, .76], [.015, .015, .018], [.02, .02, .024], [.03, .032, .036], [.28, .30, .32], [.46, .47, .49], [.05, .11, .24], [.28, .02, .025], [.12, .19, .16], [.42, .50, .56], [.36, .30, .22]], SMALL = [[.62, .78, .72], [.80, .52, .56], [.86, .80, .56], [.55, .70, .82], [.78, .78, .77], [.40, .56, .42]], CAB = [[.86, .56, .03], [.02, .42, .40], [.05, .22, .46], [.78, .78, .77], [.40, .03, .04], [.10, .42, .18]], TRIKE = [[.62, .05, .05], [.03, .20, .46], [.10, .36, .16], [.80, .50, .05]];
export class Traffic {
  constructor(scene, src, tex, graph, q) {
    this.g = graph; this.q = q; this.cars = []; this.all = []; this.uid = 0; this.lead_ = new Map(); this.r = Math.random; this.pools = {}; this.t = 0; this.K = KIND;
    const mat = this.mat = lit(new T.MeshPhysicalMaterial({ color: 0xffffff, roughness: .4, metalness: 0, clearcoat: 1, clearcoatRoughness: .04 }), s => {
      s.uniforms.tVc = { value: tex[0] }; s.uniforms.tVm = { value: tex[1] };
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float part;attribute vec4 st;attribute vec2 uv2_;varying vec4 vSt;varying vec3 vO;varying vec2 vU;varying float vPart;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvO=position;vSt=st;vU=uv2_;vPart=part;');
      s.fragmentShader = s.fragmentShader.replace('#include <lights_pars_begin>', '#include <lights_pars_begin>\nuniform highp sampler2DArray tVc,tVm;varying vec4 vSt;varying vec3 vO;varying vec2 vU;varying float vPart;vec3 vM=vec3(0.),vK=vec3(0.);float vDirt=0.;')
        .replace('#include <color_fragment>', `vec3 tint=vColor.rgb;int pt=int(vPart+.5); if(pt==0){float ly=vSt.w;vec4 cc=texture(tVc,vec3(vU,ly));vM=texture(tVm,vec3(vU.x,vU.y*.5,ly)).rgb;vK=texture(tVm,vec3(vU.x,.5+vU.y*.5,ly)).rgb;diffuseColor.rgb=mix(cc.rgb,cc.rgb*tint,vM.r);}
          else diffuseColor.rgb=pt==1?vec3(.012):pt==2?vec3(.016):pt==3?vec3(.40,.41,.43):pt==4?vec3(.30):vec3(.42,.43,.45);
          vDirt=(1.-smoothstep(.18,.75,vO.y))*(.35+.65*vn(vO.xz*3.+vO.y*2.))*fract(vSt.z*7.13)*(1.-vM.g);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.17,.155,.135),vDirt*.42);`)
        .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=pt==0?mix(mix(.55,.34,vM.r),.05,vM.g):pt==1?.88:pt==2?.7:.32; if(pt==0)roughnessFactor=mix(roughnessFactor,.18,vK.b); roughnessFactor=mix(roughnessFactor,.8,vDirt*.6);')
        .replace('#include <metalnessmap_fragment>', 'float metalnessFactor=pt==0?max(vK.b*.9,vM.r*.25*step(tint.r+tint.g+tint.b,2.2)):pt==3||pt==5?.85:0.;')
        .replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\nmaterial.clearcoat*=pt==0?mix(.25,1.,max(max(vM.r,vM.g),vM.b))*(1.-vDirt*.7):pt==4?1.:0.;')
        .replace('#include <emissivemap_fragment>', `{float bl=step(fract(uTime*1.45),.52);float sd=vSt.y>1.5?1.:step(.5,abs(vSt.y))*step(0.,vO.x*vSt.y); totalEmissiveRadiance+=vM.b*diffuseColor.rgb*vec3(1.,.95,.84)*(.35+(vO.z>0.?9.:2.)*uNight)+vK.r*vec3(1.,.02,.012)*(.05+1.3*uNight+3.2*vSt.x)+vK.g*vec3(1.,.36,.02)*(3.4*bl*sd)+vM.g*vec3(.020,.017,.012)*uNight;
          if(pt==4){float L=step(0.,vO.x),f=fract(uTime*2.1),a=step(f,.5)*step(.35,fract(f*6.)),b=step(.5,f)*step(.35,fract(f*6.)); vec3 cb=vSt.w<-2.5?vec3(1.,.42,.03):vSt.w<-1.5?vec3(1.,.03,.02):L>.5?vec3(.05,.16,1.):vec3(1.,.03,.02); if(vSt.w<-.5){diffuseColor.rgb=cb*.35;totalEmissiveRadiance+=cb*(.10+vSt.x*7.*mix(b,a,L));} else {diffuseColor.rgb=vec3(.75,.74,.68);totalEmissiveRadiance+=vec3(1.,.86,.55)*(.12+1.6*uNight);} } }`); }, 'vehicle');
    const PART = { rubber: 1, vdark: 2, rim: 3, beacon: 4, taxilamp: 4, alu: 5 }, geo = n => { const gs = partsOf(src, n).map(([g, m]) => { const k = m.name.startsWith('v_') ? 0 : PART[m.name] ?? 2, c = g.attributes.position.count, h = new T.BufferGeometry(); h.setAttribute('position', g.attributes.position); h.setAttribute('normal', g.attributes.normal); h.setAttribute('uv2_', k || !g.attributes.uv ? new T.BufferAttribute(new Float32Array(c * 2), 2) : g.attributes.uv); h.setAttribute('part', new T.BufferAttribute(new Float32Array(c).fill(k), 1)); h.setIndex(g.index); return h; }); return gs.length > 1 ? mergeGeometries(gs) : gs[0]; };
    const mk = (n, cap, lod) => { const g = geo(n), a = new T.InstancedBufferAttribute(new Float32Array(cap * 4), 4); a.setUsage(T.DynamicDrawUsage); g.setAttribute('st', a); const p = new Pool(scene, [[g, mat]], cap, true, true); p.st = a; p.ms.forEach(m => { m.layers.enable(0); if (lod) m.userData.lod = 1; }); return p; };
    for (const n of new Set(Object.values(KIND).map(k => k.g))) this.pools[n] = [mk(n, 24, 0), mk(n + '_lo', 90, 0)]; this.wheels = ['twin', 'five', 'aero', 'steel'].map(n => { const p = mk('wheel_' + n, 160, 0); p.ms.forEach(m => m.userData.near = 1); return p; }); this.bar = mk('lightbar', 24, 0); this.cab = mk('taxisign', 60, 0); this.flat = [...Object.values(this.pools).flat(), ...this.wheels, this.bar, this.cab]; this.M = new T.Matrix4(); this.N = new T.Matrix4(); this.e = new T.Euler();
  }
  kind(u = this.r()) { let r = u * SUM; for (const m of MIX) if ((r -= m[1]) <= 0) return m[0]; return 'sedan'; }
  paint(k, u = this.r()) { const R = l => l[u * l.length | 0]; return k === 'taxi' ? R(CAB) : k === 'mini' ? R(SMALL) : k === 'trike' ? R(TRIKE) : k === 'fire' ? [.46, .012, .014] : k === 'bus' ? R([[.72, .76, .77], [.08, .28, .50], [.10, .40, .38]]) : k === 'truck' ? R([[.80, .80, .79], [.05, .16, .42], [.80, .80, .79]]) : ['police', 'ambulance', 'van', 'courier', 'washer', 'bus_g', 'bus_r'].includes(k) ? [.80, .80, .79] : R(COL); }
  put(pool, m, col, a, b, c, d) { const i = pool.mat(m); if (i < 0) return -1; pool.ms[0].instanceColor.array.set(col, i * 3); pool.st.array.set([a, b, c, d], i * 4); return i; }
  /** Draw one vehicle: body, turning and steering wheels, lamp on the roof. */
  draw(c, cam, near = 42) {
    const K = KIND[c.type], d = Math.hypot(c.x - cam.x, c.z - cam.z), M = this.M, N = this.N, hi = d < near, y = c.y + (c.y > .3 ? .02 : 0), ly = c.ly ??= SHEETS.indexOf(K.tex), sd = c.id * .137 % 1, br = c.brk ? 1 : 0; this.e.set(c.nod || 0, c.yaw, c.tip || 0, 'YXZ'); M.makeRotationFromEuler(this.e).setPosition(c.x, y, c.z);
    let n = this.put(this.pools[K.g][hi ? 0 : 1], M, c.col, br, c.blink || 0, sd, ly); if (n < 0 && hi) { this.put(this.pools[K.g][1], M, c.col, br, c.blink || 0, sd, ly); return; }
    if (hi) { const R = K.rad, s = R / .33, W = this.wheels[K.wh]; for (const [z, st] of [[K.f, c.st || 0], [-K.r, 0]]) for (const g of [1, -1]) { if (K.g === 'trike' && z > 0) continue; this.e.set((c.roll || 0) / R * g, st * 1 + (g < 0 ? Math.PI : 0), 0, 'YXZ'); N.makeRotationFromEuler(this.e).scale((this.v_ ||= new T.Vector3()).setScalar(s)).setPosition(g * (K.tr - (K.wh === 3 ? .04 : .065)), R, z); this.put(W, N.premultiply(M), c.col, 0, 0, sd, 0); } }
    if (K.roof && d < 150) { const [t, h, z] = K.roof; N.makeTranslation(0, h, z); if (t === 'bar2') N.scale(new T.Vector3(1.5, 1.1, 1.2)); N.premultiply(M); this.put(t === 'taxi' ? this.cab : this.bar, N, c.col, c.siren ? 1 : 0, 0, 0, t === 'taxi' ? 0 : K.siren === 'r' ? -2 : -1); }
  }
  /** Can this kind of vehicle use this street? */
  ok(w, t) { return w.c <= 8 && w.w >= 5 && (t.hw < 1.1 || (w.c <= 6 && !this.g.parked(w) && w.w >= (w.one ? 5 : 7.4))); }
  spawn(px, pz, min) {
    const g = this.g; for (let tr = 0; tr < 12; tr++) {
      const a = this.r() * 6.283, d = min + this.r() * (this.boot ? 60 : 215), s = g.nearest(px + Math.cos(a) * d, pz + Math.sin(a) * d, w => w.c <= 8, 1, this.r() < .2 ? 9 : 0); if (!s || s.d > 40 || s.w.w < 5.5) continue; if (s.w.c === 8 && this.r() < .55) continue;
      const K = this.kind(), t = KIND[K]; if (!this.ok(s.w, t)) continue; const dir = s.w.one || this.r() < .5 ? 1 : -1, c = { type: K, ...t, w: s.w, a: s.w.n[dir > 0 ? s.k : s.k + 1], b: s.w.n[dir > 0 ? s.k + 1 : s.k], lane: this.r(), path: [], s: 0, sh: 0, shT: 0, v: 5, x: 0, z: 0, y: s.h, yaw: 0, wait: 0, free: 0, col: this.paint(K), sam: new Float32Array(STEPS * 4), n: 0, id: ++this.uid, siren: t.siren && this.r() < .7 }; c.cruise = Math.min(t.max || 99, ({ 0: 17, 1: 11, 2: 13.5, 4: 12 }[s.w.c] || 8.5) * (.8 + this.r() * .35) * (c.siren ? 1.25 : 1));
      const dx = g.X[c.b] - g.X[c.a], dz = g.Z[c.b] - g.Z[c.a], L = Math.hypot(dx, dz) || 1, o = this.off(c, s.w); c.x = s.x - dz / L * o; c.z = s.z + dx / L * o; c.yaw = Math.atan2(dx, dz); if (Math.hypot(c.x - px, c.z - pz) < min * .8 || (this.seen && this.boot && this.seen(c.x, c.z))) continue;
      const S = dx / L, C = dz / L; if (this.all.some(o => over(c, c.x, c.z, S, C, o, 1.6) > 0)) continue; c.path.push({ x: c.x, z: c.z, h: s.h, w: s.w }); while (c.path.length < 6 && !c.end) this.extend(c); if (c.end) continue; this.cars.push(c); this.all.push(c); return c;
    }
  }
  /** Metres right of the middle of the street for this driver's lane. */
  off(c, w, a = c.a) { const pk = this.g.parked(w); if (pk) { const W = w.w - 2.15, i = w.n.indexOf(a), fwd = w.one || (i >= 0 && w.n[i + 1] === c.b) ? 1 : -1; return (w.one ? (W > 5.6 ? (c.lane < .5 ? -W / 4 : W / 4) : 0) : c.hw + .14) - 1.075 * pk * fwd; } const bike = w.c === 2 || w.c === 4 ? 2.6 : .4, inner = w.one ? w.w - bike - .6 : w.w / 2 - bike - .3, n = Math.max(1, Math.round(inner / 3.3)), l = Math.min(n - 1, Math.floor((c.hw > 1.1 ? Math.max(c.lane, .67) : c.lane) * n)), lw = inner / n; return w.one ? -(w.w / 2 - .3 - lw * (l + .5)) : Math.max(c.hw + .14, lw * (l + .5) + .1); }
  /** Does this street lead on somewhere, or does it stop short? */
  leads(from, to, n, big) { if (!n) return true; const key = from + ',' + to + ',' + n + big; let v = this.lead_.get(key); if (v !== undefined) return v; v = false; const g = this.g, ya = Math.atan2(g.X[to] - g.X[from], g.Z[to] - g.Z[from]), t = { hw: big ? 1.3 : 1 }; for (const [wi, k] of g.adj[to]) { const w = g.ways[wi]; if (!this.ok(w, t)) continue; for (const q of [k + 1, k - 1]) { if (v || q < 0 || q >= w.n.length || (w.one && q < k) || w.n[q] === from || g.broken(wi, Math.min(k, q))) continue; const m = w.n[q]; if (Math.abs(wrap(Math.atan2(g.X[m] - g.X[to], g.Z[m] - g.Z[to]) - ya)) > (big ? 1.75 : 2.1)) continue; if (this.leads(to, m, n - 1, big)) v = true; } } this.lead_.set(key, v); return v; }
  pick(c, from, to, w0) {
    const g = this.g, ya = Math.atan2(g.X[to] - g.X[from], g.Z[to] - g.Z[from]), o = []; for (const [wi, k] of g.adj[to]) { const w = g.ways[wi]; if (!this.ok(w, c)) continue; for (const q of [k + 1, k - 1]) { if (q < 0 || q >= w.n.length || (w.one && q < k) || w.n[q] === from || g.broken(wi, Math.min(k, q))) continue; const m = w.n[q], a = Math.abs(wrap(Math.atan2(g.X[m] - g.X[to], g.Z[m] - g.Z[to]) - ya)); if (a > (c.hw > 1.1 ? 1.75 : 2.1)) continue; const dead = !this.leads(to, m, 7, c.hw > 1.1 ? 1 : 0); o.push([w, m, (w === w0 ? 4 : 1) * (a < .4 ? 3 : 1) * (w.c <= 6 ? 1.6 : .7) * (dead ? 1e-4 : 1)]); } }
    if (!o.length) return null; let r = this.r() * o.reduce((a, x) => a + x[2], 0); for (const x of o) if ((r -= x[2]) <= 0) return x; return o[0];
  }
  /** The next corner of the line a driver follows: where this lane meets the lane of the street after. */
  extend(c) {
    const g = this.g, n = this.pick(c, c.a, c.b, c.w), dx = g.X[c.b] - g.X[c.a], dz = g.Z[c.b] - g.Z[c.a], L = Math.hypot(dx, dz) || 1, ux = dx / L, uz = dz / L, o = this.off(c, c.w), x = g.X[c.b], z = g.Z[c.b], sig = g.signal(c.b) && g.adj[c.b].length > 1, many = g.adj[c.b].length > 2; if (!n) { c.path.push({ x: x - uz * o, z: z + ux * o, h: g.H[c.b], w: c.w }); c.end = 1; return; }
    const ex = g.X[n[1]] - x, ez = g.Z[n[1]] - z, E = Math.hypot(ex, ez) || 1, vx = ex / E, vz = ez / E, p = this.off({ ...c, a: c.b, b: n[1] }, n[0], c.b), D = ux * vz - uz * vx, bend = Math.abs(Math.atan2(D, ux * vx + uz * vz)); let X, Z;
    if (Math.abs(D) < .3) { const k = (o + p) / 2, nx = -(uz + vz), nz = ux + vx, q = Math.hypot(nx, nz) || 1; X = x + nx / q * k; Z = z + nz / q * k; } else { const ax = x - uz * o, az = z + ux * o, bx = x - vz * p, bz = z + vx * p, t = clamp(((bx - ax) * vz - (bz - az) * vx) / D, -14, 14); X = ax + ux * t; Z = az + uz * t; }
    c.path.push({ x: X, z: Z, h: g.H[c.b], w: c.w, sig, many, bend }); c.a = c.b; c.b = n[1]; c.w = n[0];
  }
  /** Where the car will be every STEP metres ahead: x, z and heading, along its lane plus any swerve. */
  look(c, want) {
    const P = c.path, S = c.sam, fx = Math.sin(c.yaw), fz = Math.cos(c.yaw); S[0] = c.x; S[1] = c.z; S[2] = fx; S[3] = fz; let k = 0, d = c.s, L = Math.hypot(P[1].x - P[0].x, P[1].z - P[0].z) || .01, n = 1, ux = (P[1].x - P[0].x) / L, uz = (P[1].z - P[0].z) / L; const N = Math.min(STEPS, Math.ceil(want / STEP) + 1);
    // what is left of the car's own error from the line fades over the first metres
    const lx = P[0].x + ux * c.s + uz * c.sh, lz = P[0].z + uz * c.s - ux * c.sh, ex = c.x - lx, ez = c.z - lz;
    for (; n < N; n++) { d += STEP; while (d > L) { if (k + 2 >= P.length) { d = L; break; } d -= L; k++; L = Math.hypot(P[k + 1].x - P[k].x, P[k + 1].z - P[k].z) || .01; ux = (P[k + 1].x - P[k].x) / L; uz = (P[k + 1].z - P[k].z) / L; } const f = Math.max(0, 1 - n * STEP / 7), o = n * 4, s = c.sh + (c.shT - c.sh) * Math.min(1, n * STEP / 9); S[o] = P[k].x + ux * d + uz * s + ex * f; S[o + 1] = P[k].z + uz * d - ux * s + ez * f; }
    for (let i = 1; i < n; i++) { const a = (i - 1) * 4, b = Math.min(n - 1, i + 1) * 4, x = S[b] - S[a], z = S[b + 1] - S[a + 1], q = Math.hypot(x, z); if (q > .1) { S[i * 4 + 2] = x / q; S[i * 4 + 3] = z / q; } else { S[i * 4 + 2] = S[a + 2]; S[i * 4 + 3] = S[a + 3]; } } c.n = n;
  }
  /** Room to pull out by `need` metres past something slow: nobody beside, ahead or coming the other way. */
  clear(c, need, dist, skip) {
    const w = c.path[1].w, o = this.off(c, w), lim = w.one ? w.w / 2 + o - c.hw - .2 : Math.max(0, w.w / 2 + o - c.hw - .3); if (need > lim || c.path[1].bend > .5 && Math.hypot(c.path[1].x - c.x, c.path[1].z - c.z) < dist + 8) return false; const fx = Math.sin(c.yaw), fz = Math.cos(c.yaw), cross = !w.one && need > o - c.hw; if (cross && w.c <= 4) return false; const lo = Math.max(.2, need - c.sh - c.hw - .3), hi = need - c.sh + c.hw + .4;
    for (const b of this.all) { if (b === c || b === skip || Math.abs(b.y - c.y) > 2) continue; const ax = b.x - c.x, az = b.z - c.z, f = ax * fx + az * fz; if (f < -14 || f > dist + 60) continue; const l = ax * fz - az * fx, dc = Math.abs(Math.sin(b.yaw) * fx + Math.cos(b.yaw) * fz), bw = b.hw * dc + b.hl * (1 - dc), va = along(b, fx, fz); if (l + bw < lo || l - bw > hi) continue; if (f > -c.hl - b.hl - 2 - Math.max(0, va - c.v) * 2 && f < dist + 9 + (cross && va < -.5 ? 14 - va * 4 : 0)) return false; }
    return true;
  }
  update(dt, p, cam, time) {
    const want = this.q.cars, g = this.g; this.t += dt; const me = this.me = playerBodies(p), all = this.all = [...this.cars, ...(this.bikes || []), ...me, ...(this.fixed?.(p.x, p.z) || [])]; if (this.cars.length < want) for (let i = 0; i < (this.boot ? 1 : 110) && this.cars.length < want; i++) this.spawn(p.x, p.z, this.boot ? 150 : 26); this.boot = 1;
    for (let i = this.cars.length - 1; i >= 0; i--) {
      const c = this.cars[i], P = c.path, d = Math.hypot(c.x - p.x, c.z - p.z), gone = () => { this.cars.splice(i, 1); const k = all.indexOf(c); if (k >= 0) all.splice(k, 1); }; if (d > 420 || ((c.wait > 14 || c.lost) && d > 35 && !this.seen?.(c.x, c.z)) || (c.wait > 40 && d > 90)) { gone(); continue; } if (!dt) continue;
      while (P.length < 7 && !c.end) this.extend(c); let A = P[0], B = P[1]; if (!B) { gone(); continue; } let L = Math.hypot(B.x - A.x, B.z - A.z) || .01; const ux = (B.x - A.x) / L, uz = (B.z - A.z) / L, dev = (c.x - A.x) * ux + (c.z - A.z) * uz; if (ux * Math.sin(c.yaw) + uz * Math.cos(c.yaw) > .75) c.s += clamp(dev - c.s, -c.v * dt, c.v * dt) * .5;
      const fx = Math.sin(c.yaw), fz = Math.cos(c.yaw), far = d > 190; let lim = c.cruise, slow = null, sd = 0; c.why = null; this.look(c, far ? 22 : 12 + c.v * 2.4); const S = c.sam;
      // bends: slow enough to hold the lane
      for (let k = 1, q = L - c.s; k < P.length && q < 45; k++) { if (P[k].bend > .22) lim = Math.min(lim, Math.sqrt((c.slow ? 9 : 17) / Math.max(.45, P[k].bend) + Math.max(0, q - 4 - c.hl) * 4)); if (P[k + 1]) q += Math.hypot(P[k + 1].x - P[k].x, P[k + 1].z - P[k].z); }
      // everything solid along the way
      const reach = c.n * STEP + c.hl + 7; for (const b of all) {
        if (b === c) continue; const ax = b.x - c.x, az = b.z - c.z; if (Math.abs(ax) > reach || Math.abs(az) > reach || Math.abs(b.y - c.y) > 2.2) continue; if (ax * fx + az * fz < -c.hl - b.hl - 1) continue; const bS = Math.sin(b.yaw), bC = Math.cos(b.yaw), face = bS * fx + bC * fz, pad = b.path && b.hl > 1.2 ? face < -.7 ? .08 : .2 : .38; let hit = -1;
        for (let k = 1; k < c.n; k++) { const o = k * 4; if (depth(S[o], S[o + 1], S[o + 2], S[o + 3], c.hl, c.hw + pad, b.x, b.z, bS, bC, b.hl, b.hw)) { hit = k; break; } }
        if (hit >= 0) { const gap = hit * STEP - STEP - (b.hl > 1.2 ? 1.1 : 1.3), o = hit * 4, va = Math.max(0, along(b, S[o + 2], S[o + 3])), l = gap < .25 ? 0 : Math.min(c.cruise, va + gap * .6); if (l < lim) { lim = l; c.why = b; } if (va < c.cruise - 2.5 && (!slow || hit < sd)) { slow = b; sd = hit; } continue; }
        // paths that will cross: whoever is nearer the crossing goes first
        if (b.sam && b.v > .4 && c.wait < 7 && !far && face < .8) for (let k = 1; k < c.n; k++) { const t = k * STEP / Math.max(c.v, 3), j = Math.round(t * b.v / STEP); if (j >= b.n) break; const o = k * 4, q = j * 4; if (!depth(S[o], S[o + 1], S[o + 2], S[o + 3], c.hl + .5, c.hw + .15, b.sam[q], b.sam[q + 1], b.sam[q + 2], b.sam[q + 3], b.hl + .5, b.hw + .15)) continue; const mine = k * STEP, their = j * STEP; if (their < mine - 1.5 || (their < mine + 1.5 && b.id < c.id)) lim = Math.min(lim, Math.max(0, (mine - 4 - c.hl) * .55)); break; }
        else if (b.v > .6 && !b.sam && face < .75 && c.wait < 9) for (let k = 1; k < c.n; k++) { const t = k * STEP / Math.max(c.v, 3); if (t > 3) break; const o = k * 4; if (depth(S[o], S[o + 1], S[o + 2], S[o + 3], c.hl, c.hw + .5, b.x + bS * b.v * t, b.z + bC * b.v * t, bS, bC, b.hl + .5, b.hw)) { lim = Math.min(lim, Math.max(0, (k * STEP - 3) * .6)); break; } }
      }
      if (c.wh === 3 && c.hl > 5) { // pull up at the stops along the kerb
        if (c.dwell > 0) { c.dwell -= dt; lim = 0; } else for (const e of this.stops || []) { if (c.done === e.o.i) continue; const dx = e.x - c.x, dz = e.z - c.z, f = dx * fx + dz * fz, s = -dx * fz + dz * fx; if (f > -2 && f < 30 && s > 0 && s < 9.5) { const gap = f - 1; if (gap < .8 && c.v < 1.6) { c.dwell = 7 + this.r() * 6; c.done = e.o.i; } else lim = Math.min(lim, Math.max(.9, gap * .42)); break; } } }
      // pull out round something slow or standing, and back in once past it
      if (slow && !c.shT && c.wait < 30) { const o = sd * 4, bx = slow.x - S[o], bz = slow.z - S[o + 1], l = bx * S[o + 3] - bz * S[o + 2], q = Math.abs(Math.sin(slow.yaw) * S[o + 2] + Math.cos(slow.yaw) * S[o + 3]), need = l + slow.hw * q + slow.hl * Math.sqrt(1 - q * q) * (q < .99 ? 1 : 0) + c.hw + .5; if (need > .1 && !(slow.sam && slow.wait < 5 && !slow.dwell) && this.clear(c, need, sd * STEP + slow.hl, slow)) { c.shT = need; c.round = slow; } }
      if (c.shT) { const b = c.round, f = (b.x - c.x) * fx + (b.z - c.z) * fz, dd = Math.hypot(b.x - c.x, b.z - c.z); if (dd > 60 || f < -c.hl - b.hl - .8 || (b.v > c.cruise - 1)) { const lx = fz, lz = -fx; if (!all.some(o => { if (o === c) return false; const ax = o.x - c.x, az = o.z - c.z, f = ax * fx + az * fz, l = ax * lx + az * lz; return Math.abs(o.y - c.y) < 2 && Math.abs(f) < c.hl + o.hl + 1 && l < 0 && l > -c.shT - c.hw - o.hw - .2; })) c.shT = 0; } }
      c.sh += clamp(c.shT - c.sh, -.24 * c.v * dt, .30 * c.v * dt);
      c.blink = c.shT ? 1 : B.bend > .5 && L - c.s < 26 ? Math.sign((P[2].x - B.x) * uz - (P[2].z - B.z) * ux) : 0; c.nod = damp(c.nod || 0, clamp((lim < c.v ? Math.min(4, (c.v - lim) * 3) : 0) * .006 * Math.min(1, c.v), 0, .022), 5, dt);
      // lights: hold at the line, once past it keep going until the junction is behind
      c.free = Math.max(0, c.free - c.v * dt); if (!c.free) for (let k = 1, q = L - c.s; k < P.length && q < 42; k++) { if (P[k].sig) { const st = phase(c.yaw, time), sp = q - 9.5 - c.hl; if (sp < -2.5) { c.free = 34; break; } if (st > 0 && !c.siren && !(st === 1 && sp < c.v * .7)) { lim = Math.min(lim, Math.max(0, sp * .6)); c.red = 1; } else c.red = 0; break; } if (P[k + 1]) q += Math.hypot(P[k + 1].x - P[k].x, P[k + 1].z - P[k].z); }
      if (B.many && L - c.s < 14) lim = Math.min(lim, 7); if (c.end && P.length <= 2 && L - c.s < 12) { lim = Math.min(lim, Math.max(0, L - c.s - 1)); if (L - c.s < 1.5) c.lost = 1; }
      const a = lim < c.v ? -Math.min(8, (c.v - lim) * 3) : Math.min(c.slow ? 1.2 : 2.0, (lim - c.v) * .9); c.v = Math.max(0, c.v + a * dt); if (c.v < .05 && lim < .05) c.v = 0; c.brk = a < -.7 || c.v < .3; c.wait = c.v < .25 && !c.dwell && !(c.red && lim < .3 && !slow) ? c.wait + dt : c.v > .8 ? 0 : c.wait;
      // nose to nose with somebody: back up a little and try again
      if (c.wait > 5 + (c.id % 7) && c.why && !c.rev && c.why.v < .3 && (this.t - (c.revT || -99)) > 14 && Math.cos(c.why.yaw - c.yaw) < .6) { c.rev = 3.2; c.revT = this.t; } if (c.rev) { c.rev = Math.max(0, c.rev - dt); const v = 1.3 * Math.min(1, c.rev), nx = c.x - fx * v * dt, nz = c.z - fz * v * dt; if (!blocker(c, nx, nz, c.yaw, all, .25)) { c.x = nx; c.z = nz; c.s = Math.max(0, c.s - v * dt); } else c.rev = 0; c.v = 0; c.st = 0; if (!c.rev) c.shT = 0; }
      // steer the front wheels towards a point ahead on the line; the rear axle follows
      if (c.v > 0) {
        const ld = Math.min(c.hl > 4 ? 8 : c.hl > 2.8 ? 5.5 : 4.2, 99) + c.v * .42, i0 = Math.min(c.n - 1, ld / STEP), i1 = Math.floor(i0), i2 = Math.min(c.n - 1, i1 + 1), t = i0 - i1, tx = lerp(S[i1 * 4], S[i2 * 4], t), tz = lerp(S[i1 * 4 + 1], S[i2 * 4 + 1], t), h = c.wb / 2, rx = c.x - fx * h, rz = c.z - fz * h, D = Math.hypot(tx - rx, tz - rz) || 1, e = wrap(Math.atan2(tx - rx, tz - rz) - c.yaw), st = clamp(Math.atan(2 * c.wb * Math.sin(e) / D), -.72, .72); c.st = damp(c.st || 0, st, 9, dt); const yaw = wrap(c.yaw + c.v * Math.tan(c.st) / c.wb * dt), nx = rx + fx * c.v * dt + Math.sin(yaw) * h, nz = rz + fz * c.v * dt + Math.cos(yaw) * h;
        const b = blocker(c, nx, nz, yaw, all); if (b) { c.v = 0; c.brk = 1; c.wait += dt; c.why = b; } else { c.x = nx; c.z = nz; c.yaw = yaw; c.s += c.v * dt; c.roll = (c.roll || 0) + c.v * dt; }
      }
      while (c.s >= L && P.length > 2) { c.s -= L; P.shift(); L = Math.hypot(P[1].x - P[0].x, P[1].z - P[0].z) || .01; } A = P[0]; B = P[1]; c.y = lerp(c.y, lerp(A.h, B.h, clamp(c.s / L, 0, 1)), 1 - Math.exp(-dt * Math.max(2.2, c.v * .55))); const off = Math.abs((c.x - A.x) * (B.z - A.z) / L - (c.z - A.z) * (B.x - A.x) / L - c.sh); c.lost = c.lost || off > 7;
    }
    for (const q of this.flat) q.begin(); this.lights = [];
    for (const c of this.cars) { const d = Math.hypot(c.x - cam.x, c.z - cam.z); this.draw(c, cam); if (c.y < 1.5 && d < 170) this.lights.push(c); } for (const c of this.still?.(p.x, p.z) || []) this.draw(c, cam, 34);
    for (const q of this.flat) { q.end(); q.st.needsUpdate = true; }
  }
}
