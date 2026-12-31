// Advertising: backlit boxes on the pavement, shelters at the real bus stops, lamp-post banners, notice boards and big screens above the shops.
import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { Pool } from './props.js';
import { lit, G } from './shading.js';
import { addSolid } from './ground.js';
const h = (a, b, c = 0) => { const s = Math.sin(a * 91.7 + b * 263.3 + c * 47.9) * 43758.5453; return s - Math.floor(s); };
const H_ = 4320, port = i => [i % 4 / 4, Math.floor(i / 4) * 576 / H_, .25, 576 / H_], land = i => [i % 2 / 2, (2304 + Math.floor(i / 2) * 384) / H_, .5, 384 / H_], flag = i => [i / 8, 3840 / H_, .125, 480 / H_];
const GLOW = 1.05, NS = 20, SW = 512, SH = 104;
const box = (w, a, d, x, y, z) => new T.BoxGeometry(w, a, d).translate(x, y, z), cyl = (r, a, x, y, z) => new T.CylinderGeometry(r, r, a, 12).translate(x, y, z);
export class Ads {
  constructor(scene, tex, graph, q, w, shops) { this.port = port;
    Object.assign(this, { g: graph, q, w, shops, list: [], todo: [], sd: new Map(), ss: Array(NS).fill(null), t: 0 }); tex.flipY = false; tex.anisotropy = 8; tex.needsUpdate = true;
    // every printed face in the city shares one mesh; some light boxes and all screens change picture every few seconds
    this.face = (map, cap, key) => { const g = new T.PlaneGeometry(1, 1), cell = new T.InstancedBufferAttribute(new Float32Array(cap * 4), 4), alt = new T.InstancedBufferAttribute(new Float32Array(cap * 4), 4); for (const a of [cell, alt]) a.setUsage(T.DynamicDrawUsage); g.setAttribute('cell', cell); g.setAttribute('alt', alt);
      const m = lit(new T.MeshStandardMaterial({ roughness: .40, color: 0xffffff }), s => { s.uniforms.tAd = { value: map }; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 cell,alt;varying vec4 vC,vA;varying vec2 vP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvC=cell;vA=alt;vP=vec2(uv.x,1.-uv.y);');
        s.fragmentShader = s.fragmentShader.replace('#include <lights_pars_begin>', '#include <lights_pars_begin>\nuniform sampler2D tAd;varying vec4 vC,vA;varying vec2 vP;').replace('#include <map_fragment>', `vec2 pq=vP;vec2 b0=vC.xy;vec2 gx=dFdx(vP)*vC.zw,gy=dFdy(vP)*vC.zw;float gap=1.;if(vA.w>0.){float T=9.+4.*fract(vA.w*7.3),c=mod(uTime+vA.w*37.,2.*T),s=c<T?smoothstep(T-.9,T,c):1.+smoothstep(2.*T-.9,2.*T,c);pq.y+=s;float n=floor(pq.y);gap=smoothstep(.0,.006,abs(pq.y-1.))*smoothstep(.0,.006,abs(pq.y-2.));if(mod(n,2.)>.5)b0=vA.xy;pq.y-=n;}pq=clamp(pq,.004,.996);diffuseColor.rgb*=textureGrad(tAd,b0+pq*vC.zw,gx,gy).rgb*gap;`).replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=diffuseColor.rgb*vA.z*(.10+.90*uNight);'); }, key); const P = new Pool(scene, [[g, m]], cap, false); P.ms.forEach(x => x.layers.enable(0)); return { P, cell, alt }; };
    this.F = this.face(tex, 460, 'adface');
    const dk = lit(new T.MeshStandardMaterial({ color: 0x2b2e31, roughness: .42, metalness: .6 }), null, 'adk'), st = lit(new T.MeshStandardMaterial({ color: 0x9a9da0, roughness: .35, metalness: .8 }), null, 'ads'), gl = lit(new T.MeshStandardMaterial({ color: 0x9fb4b4, roughness: .05, transparent: true, opacity: .16, depthWrite: false, side: T.DoubleSide }), null, 'adg'), wd = lit(new T.MeshStandardMaterial({ color: 0x5a3a22, roughness: .6 }), null, 'adw');
    const mk = (parts, cap) => { const p = new Pool(scene, parts, cap, true); p.ms.forEach(m => { m.userData.near = 1; m.layers.enable(0); }); return p; };
    this.B = {
      box: mk([[mergeGeometries([box(1.34, 2.06, .20, 0, 1.40, 0), box(1.02, .40, .13, 0, .20, 0), box(1.26, .05, .34, 0, .025, 0), box(1.38, .05, .25, 0, 2.45, 0)]), dk]], 26),
      board: mk([[mergeGeometries([box(2.62, 1.36, .10, 0, 1.52, 0), ...[-1.22, 1.22].map(x => box(.09, 2.3, .13, x, 1.15, 0)), box(2.9, .07, .56, 0, 2.34, 0), box(2.7, .10, .34, 0, 2.28, 0)]), wd]], 8),
      arm: mk([[mergeGeometries([box(1.46, .028, .028, 0, .78, 0), box(1.46, .028, .028, 0, -.78, 0), cyl(.105, .10, 0, .78, 0), cyl(.105, .10, 0, -.78, 0)]), st]], 70), panel: mk([[new T.BoxGeometry(1, 1, .96), dk]], 34)
    };
    this.tried = new Set(); this.M = new T.Matrix4(); this.R = new T.Matrix4(); this.v = new T.Vector3();
  }
  /** Open pavement at a point in an object's own axes (a along its width, b in front of it)? */
  free(x, z, yaw, a, b, r) { const S = Math.sin(yaw), C = Math.cos(yaw), X = x + S * b + C * a, Z = z + C * b - S * a, G = this.w.ground, k = G.kindAt(X, Z); if (k < 1 || k > 5 || k === 2) return false; let bad = false; const hit = () => { bad = true; }; this.w.walls(X, Z, r + .2, hit); G.solids(X, Z, r, hit); return !bad; }
  solid(x, z, yaw, a, l, r) { const S = Math.sin(yaw), C = Math.cos(yaw); addSolid(this.w.ground.extra, [x + C * a, z - S * a, C * l, -S * l, r]); }
  near(x, z, r, ty) { return this.list.some(e => (!ty || e.ty === ty) && Math.abs(e.x - x) < r && Math.hypot(e.x - x, e.z - z) < r); }
  way(w, k, l, mall) { const step = mall ? 38 : 75; for (let i = 0; i < Math.max(1, Math.round(l / step)); i++) for (const sd of [1, -1]) { const r = h(w.id, k + i * 5, sd); if (r < (mall ? .8 : w.c <= 6 ? .5 : .22)) this.todo.push({ w, k, sd, mall, ty: !mall && w.c >= 8 ? 'board' : 'box', s: (i + .2 + .6 * h(k, i, w.id)) * l / Math.max(1, Math.round(l / step)), r }); } }
  place(j) {
    const { w, k, sd, mall, ty } = j, g = this.g, a = w.n[k], b = w.n[k + 1], dx = g.X[b] - g.X[a], dz = g.Z[b] - g.Z[a], L = Math.hypot(dx, dz) || 1, ux = dx / L, uz = dz / L, hw = ty === 'box' ? .56 : 1.22;
    for (const ds of [0, 2.5, -2.5, 5, -5, 8]) { const s = j.s + ds; if (s < 5 || s > L - 5) continue; for (const o of mall ? [w.w / 2 + 3, w.w / 2 + 1.8, w.w / 2 + .6, w.w / 2 - .6] : ty === 'box' ? [w.w / 2 + 1.1, w.w / 2 + 1.5] : [w.w / 2 + .75, w.w / 2 + 1.2, w.w / 2 + 2.2]) { const x = g.X[a] + ux * s - uz * o * sd, z = g.Z[a] + uz * s + ux * o * sd, yaw = ty === 'box' ? Math.atan2(ux, uz) + (h(w.id, k, 3) - .5) * .06 : Math.atan2(uz * sd, -ux * sd); if (this.near(x, z, 17)) continue; let ok = true; for (const q of [-hw, 0, hw]) ok &&= this.free(x, z, yaw, q, 0, .28); if (ok && ty === 'box') { for (const q of [.95, 1.35]) ok &&= this.free(x, z, yaw, (mall ? 0 : -sd) * (hw + q), 0, .22); } else if (ok) for (const q of [-1, 0, 1]) ok &&= this.free(x, z, yaw, q, -.95, .2); if (!ok) continue; this.solid(x, z, yaw, 0, hw - .08, .17); const n = Math.floor(h(x, z) * 16), e = { ty, x, z, y: .13, yaw, F: [] }, f = (i, c, X, Y, Z, W, H, r, al) => e.F.push({ c, x: X, y: Y, z: Z, w: W, h: H, r, al }); if (ty === 'box') { const roll = h(z, x) < .45 ? .05 + h(x, z, 2) * .9 : 0; f(0, port(n), 0, 1.40, .104, 1.18, 1.77, 0, roll ? [port((n + 5) % 16), roll] : 0); f(0, port((n + 7) % 16), 0, 1.40, -.104, 1.18, 1.77, Math.PI, roll ? [port((n + 11) % 16), roll] : 0); } else { const S = [12, 13, 15, 8, 14, 10, 11, 9]; for (const r of [0, Math.PI]) for (let i = 0; i < 3; i++) f(0, port(S[(n + i * 3 + (r ? 1 : 0)) % 8]), (i - 1) * .82 * (r ? -1 : 1), 1.52, r ? -.054 : .054, .76, 1.14, r, 0); e.dim = 1; } this.list.push(e); return; } }
  }
  /** Screens and hoardings on tall shop buildings. */
  facade(s) {
    this.sd.set(s.i, 0); if (s.H < s.y + 7.5 || s.w < 5) return; const g = this.g, m = g.nearest(s.x, s.z, w => w.c >= 2 && w.c <= 11 && w.c !== 10, 1); if (!m || m.d > 32) return; const mall = m.w.c === 11, r = s.k % 100; if (r >= (mall ? 58 : m.w.c <= 4 ? 16 : m.w.c === 6 ? 9 : 3)) return; const top = s.H - s.y - 1.6, tall = (s.k >>> 7) % 5 < 2; let W, H; if (tall) { W = Math.min(s.w - 1.6, 4.6, top / 1.5); H = W * 1.5; } else { W = Math.min(s.w - 1.2, mall ? 11 : 8, top * 2); H = W / 2; } if (W < 2.6) return;
    const o = -.45, y = s.y + 1.0 + H / 2 + (top - H > 3 ? (s.k >>> 4) % 3 * .9 : 0), x = s.x + Math.cos(s.yaw) * o + Math.sin(s.yaw) * .52, z = s.z - Math.sin(s.yaw) * o + Math.cos(s.yaw) * .52; if (this.list.some(e => e.ty === 'panel' && Math.abs(e.x - x) < 14 && Math.abs(e.z - z) < 14 && Math.hypot(e.x - x, e.z - z) < (e.W + W) / 2 + .8)) return;
    const n = s.k >>> 9, c = tall ? port : land, N = tall ? 12 : 8, led = mall || s.k % 3 === 0; this.list.push({ ty: 'panel', x, z, y, yaw: s.yaw, W, H, led, F: [{ c: c(n % N), x: 0, y: 0, z: .486, w: W - .16, h: H - .16, r: 0, al: led ? [c((n + 3) % N), .05 + (s.k % 97) / 103] : 0 }] });
  }
  update(dt, p, busy) {
    const G = this.w.ground; for (let i = 0; i < (this.boot ? 1 : 60) && this.todo.length && (!busy || !this.boot); i++) this.place(this.todo.shift()); this.t -= dt; if (this.t > 0 && this.boot) return; this.t = .6; this.boot = 1;
    const S = this.shops, sx = Math.floor(p.x / 60), sz = Math.floor(p.z / 60); for (let i = -4; i <= 4; i++) for (let j = -4; j <= 4; j++) for (const s of S.grid.get((sx + i) + '_' + (sz + j)) || []) if (!this.sd.has(s.i)) this.facade(s);
  }
  put(P, x, y, z, yaw, w, a, c, al, glow) { this.M.makeRotationY(yaw).scale(this.v.set(w, a, 1)).setPosition(x, y, z); const n = P.P.mat(this.M); if (n < 0) return; P.cell.array.set(c, n * 4); P.alt.array.set(al ? [al[0][0], al[0][1], glow, al[1]] : [0, 0, glow, 0], n * 4); }
  draw(cam, lamps) {
    const { F, B } = this, all = [F.P, ...Object.values(B)]; all.forEach(q => q.begin()); this.on = []; const L = []; for (const e of this.list) { const d = Math.hypot(e.x - cam.x, e.z - cam.z); if (d < (e.ty === 'panel' ? 330 : 150)) L.push([d, e]); } L.sort((a, b) => a[0] - b[0]);
    for (const [d, e] of L) { const S = Math.sin(e.yaw), C = Math.cos(e.yaw), P = B[e.ty]; let n; if (e.ty === 'panel') { this.M.makeRotationY(e.yaw).scale(this.v.set(e.W, e.H, 1)).setPosition(e.x, e.y, e.z); n = P.mat(this.M); } else n = P.add(e.x, e.y, e.z, e.yaw, 1); if (n < 0) continue; if (d < 120) this.on.push(e); const g = e.dim ? .25 : e.led ? 2.3 : GLOW; for (const f of e.F) this.put(F, e.x + S * f.z + C * f.x, e.y + f.y, e.z + C * f.z - S * f.x, e.yaw + f.r, f.w, f.h, f.c, f.al, g); }
    // banners hang in pairs from the lamp posts of whole blocks, one design per block
    for (let i = 0; i < lamps.length; i += 4) { const x = lamps[i], y0 = lamps[i + 1], z = lamps[i + 2], d = Math.hypot(x - cam.x, z - cam.z); if (d > 110 || y0 > .5) continue; const bx = Math.floor(x / 260), bz = Math.floor(z / 260), r = h(bx, bz, 1); if (r > .5) continue; const a = lamps[i + 3], S = Math.sin(a), C = Math.cos(a), yaw = a - Math.PI / 2; if (B.arm.add(x, 4.05, z, yaw, 1) < 0) break; const k = Math.floor(h(bx, bz, 7) * 8); for (const s of [1, -1]) for (const f of [0, Math.PI]) { const Y = yaw + f + s * Math.sin(G.uTime.value * (2.6 + 2 * G.uWind.value.z) + x + s) * .30 * G.uWind.value.z; this.put(F, x + S * .42 * s + Math.sin(Y) * .006, 4.05, z + C * .42 * s + Math.cos(Y) * .006, Y, .60, 1.50, flag((k + (s > 0 ? 0 : 3)) % 8), 0, .22); } }
    this.guest?.draw(cam); all.forEach(q => q.end()); F.cell.needsUpdate = F.alt.needsUpdate = true;
  }
}
