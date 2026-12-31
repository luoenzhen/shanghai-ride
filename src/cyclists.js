// Everyone else on two wheels: bicycles and electric bikes in the cycle lane, delivery riders, helmets, rain capes.
import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { Pool } from './props.js';
import { lit } from './shading.js';
import { clamp, lerp, wrap } from './util.js';
import { phase } from './city.js';
const BIKE = [[.02, .20, .50], [.74, .46, .02], [.02, .44, .38], [.035, .035, .04], [.50, .50, .50], [.32, .03, .03], [.05, .10, .07], [.55, .50, .40]];
const EBIKE = [[.72, .72, .70], [.03, .03, .035], [.30, .33, .36], [.42, .02, .02], [.02, .16, .40], [.55, .50, .36], [.24, .45, .42], [.62, .30, .30]];
const HELMET = [[.62, .62, .60], [.03, .03, .035], [.40, .02, .02], [.55, .30, .32], [.05, .15, .35], [.30, .32, .34]];
const CAPE = [[.03, .10, .32], [.42, .05, .22], [.05, .28, .22], [.50, .40, .04], [.28, .29, .31], [.30, .10, .36]];
const BOX = { y: [.80, .50, .03], b: [.02, .22, .56], k: [.05, .05, .055] };
const half = h => { const s = h & 0x8000 ? -1 : 1, e = h >> 10 & 31, f = h & 1023; return s * (e ? 2 ** (e - 15) * (1 + f / 1024) : f / 1024 * 2 ** -14); };
const clean = n => n.replace(/\.\d+$/, '');
/** Geometry of several nodes, merged by material name and expressed relative to `at`. */
export function nodesOf(root, names, at = [0, 0, 0], mat) {
  root.updateWorldMatrix(true, true); const inv = root.matrixWorld.clone().invert(), by = new Map(), off = new T.Matrix4().makeTranslation(-at[0], -at[1], -at[2]);
  for (const n of names) root.getObjectByName(n)?.traverse(c => { if (!c.isMesh) return; const g = c.geometry.clone().applyMatrix4(new T.Matrix4().multiplyMatrices(inv, c.matrixWorld).premultiply(off)); for (const k in g.attributes) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k); if (!g.attributes.uv) g.setAttribute('uv', new T.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2)); const k = clean(c.material.name); by.set(k, [...(by.get(k) || []), g]); mat.src[k] ||= c.material; });
  return [...by].map(([k, g]) => [g.length > 1 ? mergeGeometries(g.map(x => x.index ? x : (x.setIndex([...Array(x.attributes.position.count).keys()]), x))) : g[0], mat(k)]);
}
const GLOW = { taillight: 'vec3(6.,.12,.06)*(.12+uNight)', headlight: 'vec3(6.,5.6,4.6)*(.05+uNight)', screen: 'vec3(.10,.42,.50)*(.5+uNight)', reflector: 'vec3(.9,.25,.02)*uNight*.4', cbulb: 'vec3(1.,.62,.28)*(.35+9.*uNight)', cartsign: 'diffuseColor.rgb*uNight*.55', cember: 'vec3(1.,.18,.02)*(.5+1.2*uNight)*(.8+.2*sin(uTime*5.))' };
export function materials() {
  const M = {}, get = k => M[k] ||= (() => { const s = get.src[k], tint = ['paint', 'helmet', 'dbox', 'poncho'].includes(k); if (k === 'visor') return lit(new T.MeshStandardMaterial({ color: 0x07090a, roughness: .06, side: T.DoubleSide }), null, 'vz'); if (k === 'cglass') return lit(new T.MeshStandardMaterial({ color: 0x9fb4b4, roughness: .05, transparent: true, opacity: .16, depthWrite: false }), null, 'cgl');
    const m = tint ? k === 'poncho' ? new T.MeshPhysicalMaterial({ roughness: .38, side: T.DoubleSide, clearcoat: .4, clearcoatRoughness: .3 }) : new T.MeshPhysicalMaterial({ roughness: k === 'dbox' ? .7 : .3, clearcoat: k === 'dbox' ? 0 : 1, clearcoatRoughness: .08 }) : s.clone(); m.name = k; if (m.map) m.map.anisotropy = 8; if (['ccream', 'sage', 'cred', 'cyel', 'cblue', 'cgreen', 'cdark', 'cartsign', 'crepe'].includes(k)) m.side = T.DoubleSide; const e = GLOW[k]; return lit(m, e && (q => { q.fragmentShader = q.fragmentShader.replace('#include <emissivemap_fragment>', `totalEmissiveRadiance+=${e};`); }), 'cy' + k + (m.map ? 'm' : '')); })(); get.src = {}; return get;
}
const SPEC = { bike: { R: .345, f: [0, .345, .62], r: [0, .345, -.45], c: [0, .285, 0] }, ebike: { R: .232, f: [0, .232, .68], r: [0, .232, -.56] } };
export class Cyclists {
  constructor(scene, bikes, extra, graph, q, w, mat) {
    Object.assign(this, { g: graph, q, w, list: [], t: 0 }); const mk = (root, names, cap, at, tint = true) => { const p = new Pool(scene, nodesOf(root, names, at, mat), cap, true, tint); p.ms.forEach(m => { m.userData.near = 1; m.layers.enable(0); }); return p; };
    const [b, e] = bikes, [n0, n1] = q.cyc > 12 ? [10, 34] : [4, 16]; this.P = { bike: [mk(b, ['bike_frame', 'bike_steer'], n0), mk(extra, ['bike_lo'], n1)], ebike: [mk(e, ['bike_frame', 'bike_steer'], n0), mk(extra, ['ebike_lo'], n1)] };
    this.W = { bike: mk(b, ['wheel_front'], n0 * 2, SPEC.bike.f), ebike: mk(e, ['wheel_front'], n0 * 2, SPEC.ebike.f) }; this.crank = mk(b, ['crank'], n0, SPEC.bike.c); this.pedal = mk(b, ['pedal_a'], n0 * 2, [-.118, .115, 0]);
    this.hel = mk(extra, ['helmet'], 40); this.box = mk(extra, ['dbox'], 20); this.lab = { y: mk(extra, ['dlabel_y'], 12), b: mk(extra, ['dlabel_b'], 12) }; this.capes = new Map(); nodesOf(extra, ['poncho'], [0, 0, 0], mat); this.scene = scene; this.mat = mat; this.all = [...this.P.bike, ...this.P.ebike, this.W.bike, this.W.ebike, this.crank, this.pedal, this.hel, this.box, this.lab.y, this.lab.b];
    this.M = new T.Matrix4(); this.A = new T.Matrix4(); this.B = new T.Matrix4(); this.e = new T.Euler(); this.v = new T.Vector3(); this.heads = new Map();
  }
  reset() { this.list.length = 0; this.boot = 0; }
  static ok(w) { return w.c >= 2 && w.c <= 13 && w.c !== 11 && w.c !== 12 && w.c !== 10 && w.w >= 3; }
  /** Metres from the middle of the street to this rider's line, always on the right-hand side. */
  off(c, w) { return w.c <= 4 ? Math.max(1.2, w.w / 2 - .55 - c.of * 1.35) : Math.max(.5, w.w / 2 - .5 - c.of * .25); }
  pick(from, to, w0) {
    const g = this.g, ya = Math.atan2(g.X[to] - g.X[from], g.Z[to] - g.Z[from]), o = []; for (const [wi, k] of g.adj[to]) { const w = g.ways[wi]; if (!Cyclists.ok(w)) continue; for (const q of [k + 1, k - 1]) { if (q < 0 || q >= w.n.length || (w.one && q < k) || w.n[q] === from) continue; const m = w.n[q], a = Math.abs(wrap(Math.atan2(g.X[m] - g.X[to], g.Z[m] - g.Z[to]) - ya)); if (a > 2.2) continue; o.push([w, m, (w === w0 ? 5 : 1) * (a < .4 ? 3 : 1) * (w.c === 9 ? .25 : 1)]); } }
    if (!o.length) return null; let r = Math.random() * o.reduce((a, x) => a + x[2], 0); for (const x of o) if ((r -= x[2]) <= 0) return x; return o[0];
  }
  /** Add the next corner to a rider's path: where the two kerb-side lines meet, so left turns are made in two stages. */
  extend(c) {
    const g = this.g, n = this.pick(c.a, c.b, c.w); const dx = g.X[c.b] - g.X[c.a], dz = g.Z[c.b] - g.Z[c.a], L = Math.hypot(dx, dz) || 1, ux = dx / L, uz = dz / L, o = this.off(c, c.w), x = g.X[c.b], z = g.Z[c.b], sig = g.signal(c.b) && g.adj[c.b].length > 1; if (!n) { c.path.push({ x: x - uz * o, z: z + ux * o, h: g.H[c.b], w: c.w, end: 1 }); c.end = 1; return; }
    const ex = g.X[n[1]] - x, ez = g.Z[n[1]] - z, E = Math.hypot(ex, ez) || 1, vx = ex / E, vz = ez / E, p = this.off(c, n[0]), D = ux * vz - uz * vx; let X, Z; // right of travel (ux,uz) is (-uz,ux)
    if (Math.abs(D) < .3) { const k = (o + p) / 2, nx = -(uz + vz), nz = ux + vx, q = Math.hypot(nx, nz) || 1; X = x + nx / q * k; Z = z + nz / q * k; } else { const ax = x - uz * o, az = z + ux * o, bx = x - vz * p, bz = z + vx * p, t = clamp(((bx - ax) * vz - (bz - az) * vx) / D, -14, 14); X = ax + ux * t; Z = az + uz * t; }
    c.path.push({ x: X, z: Z, h: g.H[c.b], w: c.w, sig, right: D > .5, turn: Math.abs(D) > .5 }); c.a = c.b; c.b = n[1]; c.w = n[0];
  }
  spawn(p, min, max) {
    const g = this.g; for (let tr = 0; tr < 10; tr++) {
      const a = Math.random() * 6.283, d = min + Math.random() * (max - min), s = g.nearest(p.x + Math.cos(a) * d, p.z + Math.sin(a) * d, Cyclists.ok, 1); if (!s || s.d > 40 || s.h > .3) continue; const w = s.w, dir = w.one || Math.random() < .5 ? 1 : -1, r = Math.random(), type = r < .42 ? 'bike' : 'ebike', del = type === 'ebike' && Math.random() < .36 ? Math.random() < .6 ? 'y' : 'b' : null, P = this.peds, R = l => l[Math.random() * l.length | 0]; if (w.c === 9 && Math.random() < .6) continue;
      const men = Math.random() < (del ? .92 : .5), id = type === 'bike' && Math.random() < .14 && P.ix.has(12) ? 12 : R(men ? P.men : P.women), c = { type, id, kind: P.ix.get(id), del, w, of: Math.random(), a: w.n[dir > 0 ? s.k : s.k + 1], b: w.n[dir > 0 ? s.k + 1 : s.k], path: [], sc: 1 + Math.random() * .03, ph: Math.random(), wa: 0, v: 3, yaw: 0, lean: 0, sh: 0, hl: type === 'bike' ? .85 : .80, hw: .30, cruise: type === 'bike' ? id === 12 ? 2.9 : 3.4 + Math.random() * 1.9 : (del ? 6.2 : 5.2) + Math.random() * 1.2, top: del ? del === 'y' ? 12 : 13 : Math.random() * 12 | 0, col: R(type === 'bike' ? Math.random() < .55 ? BIKE.slice(0, 3) : BIKE : EBIKE), hat: type === 'ebike' ? Math.random() < .96 : Math.random() < .12, hc: del ? BOX[del] : R(HELMET), cape: Math.random() < (type === 'ebike' ? .72 : .5) ? R(CAPE) : null, box: del ? BOX[del] : type === 'ebike' && Math.random() < .12 ? BOX.k : null, stop: 10.5 + Math.random() * 3, wait: 0, free: 0, pedal: 1 };
      const dx = g.X[c.b] - g.X[c.a], dz = g.Z[c.b] - g.Z[c.a], L = Math.hypot(dx, dz) || 1, o = this.off(c, w); c.x = s.x - dz / L * o; c.z = s.z + dx / L * o; c.y = s.h; c.yaw = Math.atan2(dx, dz); if (this.w.ground.kindAt(c.x, c.z) > 0 && w.c < 9) continue; if (Math.hypot(c.x - p.x, c.z - p.z) < min * .8 || this.list.some(q => Math.hypot(q.x - c.x, q.z - c.z) < 3) || this.cars?.some(q => Math.hypot(q.x - c.x, q.z - c.z) < q.hl + 1.6)) continue;
      c.path.push({ x: c.x, z: c.z, h: s.h, w }); while (c.path.length < 5 && !c.end) this.extend(c); c.s = 0; c.v = c.cruise * .8; this.list.push(c); return c;
    }
  }
  update(dt, p, cam, time, night) {
    const want = this.q.cyc * (night ? .75 : 1); if (this.list.length < want) for (let i = 0; i < (this.boot ? 1 : 60); i++) if (this.list.length < want) this.spawn(p, this.boot ? 75 : 9, this.boot ? 170 : 130); this.boot = 1; this.night = night;
    for (let i = this.list.length - 1; i >= 0; i--) {
      const c = this.list[i], P = c.path, fx = Math.sin(c.yaw), fz = Math.cos(c.yaw); let dp = Math.hypot(c.x - p.x, c.z - p.z); if (dp > 210 || (c.lost > 2 && dp > 30)) { this.list.splice(i, 1); continue; } if (!dt) continue;
      // keep the path topped up and find where along it we are
      while (P.length < 5 && !c.end) this.extend(c); let A = P[0], B = P[1]; if (!B) { this.list.splice(i, 1); continue; } let L = Math.hypot(B.x - A.x, B.z - A.z) || .01; const ux = (B.x - A.x) / L, uz = (B.z - A.z) / L, along = (c.x - A.x) * ux + (c.z - A.z) * uz, turn = Math.abs(wrap(Math.atan2(ux, uz) - c.yaw)); if (turn < .7) c.s += clamp(along - c.s, -c.v * dt, c.v * dt) * .5;
      let lim = c.cruise, busy = false; const see = (x, z, hl, v, m, lim0 = .5) => { const ax = x - c.x, az = z - c.z, f = ax * fx + az * fz; if (f < .1 || f > 13) return 0; const s = ax * fz - az * fx; if (Math.abs(s) > m) return 0; const gap = f - hl - c.hl - lim0; lim = Math.min(lim, gap < .1 ? 0 : Math.min(c.cruise, v + gap * .8)); return s || .01; };
      let slow = null; for (const o of this.list) if (o !== c && Math.abs(o.x - c.x) < 14 && Math.abs(o.z - c.z) < 14) { const dy = Math.abs(wrap(o.yaw - c.yaw)); if (dy < 1.3) { if (see(o.x, o.z, o.hl, o.v * Math.cos(dy), .62) && o.v < c.cruise - .5) slow = o; } else if (dy < 2.3) see(o.x, o.z, .5, 0, .7); }
      if (c.wait < 6) for (const o of this.cars || []) if (Math.abs(o.x - c.x) < 16 && Math.abs(o.z - c.z) < 16 && Math.abs(o.y - c.y) < 2) { const dy = Math.abs(wrap(o.yaw - c.yaw)); see(o.x, o.z, dy < .6 || dy > 2.5 ? o.hl : o.hw + .6, dy < 1.2 ? o.v : 0, (dy < .6 || dy > 2.5 ? o.hw : o.hl * .8) + .42); }
      if (Math.abs(p.y - c.y) < 2 && see(p.x, p.z, .85, Math.max(0, p.v * Math.cos(wrap(p.yaw - c.yaw))), .75)) { slow ||= p; if (Math.abs(p.v) < c.cruise - 1.2 && dp < 7) busy = true; }
      // pass someone slower on the left when there is room
      const room = c.w && B.w.w >= 6 && lim > 0, lx = fz, lz = -fx; let sh = 0; if (slow && room) { const clear = ![...(this.cars || []), ...this.list, p].some(o => { if (o === c || o === slow) return false; const ax = o.x - c.x, az = o.z - c.z, f = ax * fx + az * fz, s = ax * lx + az * lz, h = o.hl || .9; return f > -h - 7 && f < h + 9 && s > .25 && s < 1.75 + (o.hw || .3); }); if (clear) { sh = 1.15; c.pass = 1.4; } } c.pass = Math.max(0, (c.pass || 0) - dt); if (c.pass) { sh = 1.15; if (c.sh > .6) lim = Math.max(lim, Math.min(c.cruise, (slow?.v || 0) + 1.8)); } c.sh += clamp(sh - c.sh, -.9 * dt, 1.1 * dt);
      // lights
      let rem = L - c.s; c.free = Math.max(0, c.free - c.v * dt); if (!c.free) for (let k = 1, d = rem; k < P.length && d < 30; k++) { const q = P[k]; if (q.sig && !(q.right && q.turn)) { const st = phase(c.yaw, time), sp = d - c.stop; if (d < c.stop - 3.5) { c.free = 32; break; } if (st > 0 && !(st === 1 && sp < 1.5)) lim = Math.min(lim, Math.max(0, sp * .7)); break; } if (P[k + 1]) d += Math.hypot(P[k + 1].x - q.x, P[k + 1].z - q.z); else break; }
      let look = 1.3 + c.v * .32, k = 0, d = c.s + look; while (k + 2 < P.length) { const l = Math.hypot(P[k + 1].x - P[k].x, P[k + 1].z - P[k].z); if (d <= l) break; d -= l; k++; } const U = P[k], V = P[k + 1], l = Math.hypot(V.x - U.x, V.z - U.z) || .01, t = Math.min(1, d / l), vx = (V.x - U.x) / l, vz = (V.z - U.z) / l, tx = lerp(U.x, V.x, t) + vz * c.sh, tz = lerp(U.z, V.z, t) - vx * c.sh;
      const err = wrap(Math.atan2(tx - c.x, tz - c.z) - c.yaw); lim = Math.min(lim, c.cruise * clamp(1.25 - Math.abs(err) * 1.1, .28, 1)); const a = lim < c.v ? Math.max(-4.5, (lim - c.v) * 2.8) : Math.min(c.type === 'bike' ? .9 : 1.5, (lim - c.v) * 1.2); c.v = Math.max(0, c.v + a * dt); if (c.v < .06 && lim < .1) c.v = 0; c.wait = c.v < .3 ? c.wait + dt : c.wait > 6 && c.wait < 9 ? c.wait + dt : 0;
      const w = clamp(err * 2.6, -1.9, 1.9) * clamp(c.v / 1.6, 0, 1); c.yaw = wrap(c.yaw + w * dt); c.lean = lerp(c.lean, clamp(-w * c.v / 9.8, -.32, .32), 1 - Math.exp(-6 * dt)); c.steer = w; c.x += Math.sin(c.yaw) * c.v * dt; c.z += Math.cos(c.yaw) * c.v * dt; for (const o of this.cars || []) { const ax = c.x - o.x, az = c.z - o.z; if (Math.abs(ax) > 8 || Math.abs(az) > 8 || Math.abs(o.y - c.y) > 2) continue; const S = Math.sin(o.yaw), C = Math.cos(o.yaw), f = ax * S + az * C, l = ax * C - az * S, of = o.hl + .5 - Math.abs(f), ol = o.hw + .34 - Math.abs(l); if (of > 0 && ol > 0) { const q = Math.min(ol, 2.2 * dt), g_ = Math.min(of, 2.5 * dt); if (ol < of) { c.x += C * Math.sign(l) * q; c.z -= S * Math.sign(l) * q; } else { c.x += S * Math.sign(f) * g_; c.z += C * Math.sign(f) * g_; c.v *= .9; } } } // squeeze past, never through
      c.s += c.v * dt; c.wa += c.v * dt / SPEC[c.type].R; if (c.v > .4) { c.pt = (c.pt || 0) - dt; if (c.pt < 0) { c.pedal = Math.random() < .8 ? 1 : 0; c.pt = c.pedal ? 4 + Math.random() * 9 : 1 + Math.random() * 2; } if (c.pedal && a > -1) c.ph += c.v * dt / 4.6; }
      while (c.s >= L && P.length > 2) { c.s -= L; P.shift(); L = Math.hypot(P[1].x - P[0].x, P[1].z - P[0].z) || .01; } if (c.s >= L && P[1].end) { c.lost = 9; c.v = 0; } A = P[0]; B = P[1]; const u = clamp(c.s / L, 0, 1); c.y = lerp(A.h, B.h, u); c.dev = Math.abs((c.x - A.x) * (B.z - A.z) / L - (c.z - A.z) * (B.x - A.x) / L); c.lost = c.lost === 9 ? 9 : c.dev > 4.5 ? (c.lost || 0) + dt : 0;
      if (busy && this.ring && time - (this.rang || -99) > 9) { this.rang = time; this.ring(c.type, clamp(1 - dp / 9, .15, .8)); }
    }
  }
  /** Where the helmet sits for this person, clip and moment. */
  head(D, clip, ph, out) { const b = D.ex[7], N = D.N, f = ((ph % 1) + 1) % 1 * N, i = Math.floor(f), t = f - i, k = D.id * 10000 + clip * 100, row = r => { let v = this.heads.get(k + r); if (!v) { v = new Float32Array(12); const o = ((clip * N + r) * D.nb * 3 + b * 3) * 4; for (let q = 0; q < 12; q++) v[q] = half(D.m[o + q]); this.heads.set(k + r, v); } return v; }, A = row(i % N), B = row((i + 1) % N), m = q => A[q] + (B[q] - A[q]) * t; return out.set(m(0), m(1), m(2), m(3), m(4), m(5), m(6), m(7), m(8), m(9), m(10), m(11), 0, 0, 0, 1); }
  /** A rain cape cut for one person on one vehicle: collar at their neck, over the shoulders, over both hands, level hem. */
  cape(c, D, clip) {
    const key = c.kind + c.type; let p = this.capes.get(key); if (p) return p; const e = D.ex, k = c.type === 'bike' ? e[6] : 1, [hy, hz] = c.type === 'bike' ? [1.083 * k, .413 * k] : [1.036, .376]; this.head(D, clip, 0, this.B); const N = new T.Vector3(e[0], e[1] - .155 * e[4] / .1, e[2] - .045).applyMatrix4(this.B), y = N.y, z = N.z, bz = c.type === 'bike' ? -.40 * k : -.42;
    // each ring: half width, front height, front reach, back height, back reach
    const R = [[.078, y + .012, z + .082, y + .022, z - .082], [.115, y - .02, z + .115, y - .012, z - .11], [.225, y - .05, z + .17, y - .05, z - .16], [.285, y - .10, z + .235, y - .13, z - .20], [.36, Math.max(hy + .15, (y + hy) / 2 + .02), z + .36, y - .28, Math.min(z - .24, bz + .10)], [.425, hy + .105, hz + .14, y - .42, bz - .02], [.44, hy + .02, hz + .19, y - .53, bz - .07], [.45, .74, hz + .22, .76, bz - .10], [.455, .58, hz + .22, .62, bz - .12]], n = 48, P = [], I = [];
    R.forEach(([a, fy, fz, by, bz_], k) => { const q = k / 8; for (let i = 0; i < n; i++) { const t = i / n * 6.28318, S = Math.sin(t), m = (S + 1) / 2, w = 1 + .05 * q * q * Math.sin(t * 9 + k * .4) + .025 * q * Math.sin(t * 17); P.push(Math.cos(t) * a * w, by + (fy - by) * (k > 2 && k < 7 ? m * m * (3 - 2 * m) : m), (fz + bz_) / 2 + S * (fz - bz_) / 2 * w); if (k < 8) { const l = (i + 1) % n, o = k * n; I.push(o + i, o + l, o + n + l, o + i, o + n + l, o + n + i); } } });
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); if (g.attributes.normal.getY(2 * n) < 0) { const a = g.attributes.normal.array; for (let i = 0; i < a.length; i++) a[i] = -a[i]; for (let i = 0; i < I.length; i += 3) [I[i], I[i + 1]] = [I[i + 1], I[i]]; g.setIndex(I); } p = new Pool(this.scene, [[g, this.mat('poncho')]], 6, true, true); p.ms.forEach(m => { m.userData.near = 1; m.layers.enable(0); }); this.capes.set(key, p); p.begin(); return p;
  }
  draw(peds, cam) {
    for (const p of this.capes.values()) p.begin();
    for (const p of this.all) p.begin(); const M = this.M, A = this.A, B = this.B, near = this.q.pedLod * .9 + 4, tint = (p, i, c) => { if (i >= 0) for (const m of p.ms) if (['paint', 'helmet', 'dbox', 'poncho'].includes(m.material.name)) m.instanceColor.array.set(c, i * 3); }; this.lights = [];
    for (const c of this.list) {
      const d = Math.hypot(c.x - cam.x, c.z - cam.z); if (d > 190 || d < .9) continue; const D = peds.D[c.kind], S = SPEC[c.type], kb = c.type === 'bike' ? D.ex[6] : 1, s = c.sc * kb; this.e.set(0, c.yaw, c.lean, 'YXZ'); M.makeRotationFromEuler(this.e).setPosition(c.x, c.y + (c.y > .3 ? .02 : 0), c.z); let n = -1; const X = A.copy(M).scale(this.v.set(s, s, s));
      if (d < near) { n = this.P[c.type][0].mat(X); tint(this.P[c.type][0], n, c.col); if (n >= 0) { for (const h of [S.f, S.r]) { B.makeRotationX(c.wa).setPosition(...h).premultiply(X); this.W[c.type].mat(B); } if (c.type === 'bike') { const t = c.ph * 6.28318, C = Math.cos(t), Q = Math.sin(t); B.makeRotationX(t).setPosition(...S.c).premultiply(X); this.crank.mat(B); for (const g of [1, -1]) { B.makeTranslation(.118 * g, .285 + g * C * .17, g * Q * .17).premultiply(X); this.pedal.mat(B); } } } } if (n < 0) { n = this.P[c.type][1].mat(X); tint(this.P[c.type][1], n, c.col); }
      if (c.box) { B.copy(M).scale(this.v.setScalar(1)); if (c.type === 'ebike') { tint(this.box, this.box.mat(B), c.box); if (c.del) this.lab[c.del].mat(B); } }
      const H = A.copy(M).scale(this.v.setScalar(c.sc)), clip = c.type === 'bike' ? 8 : 9; peds.body(c.kind, H, c.ph, clip, c.top, d);
      if (c.hat) { this.head(D, clip, c.ph, B).premultiply(H); const e = D.ex; B.multiply(new T.Matrix4().makeTranslation(e[0], e[1], e[2])).scale(this.v.set(e[3], e[5], e[4])); tint(this.hel, this.hel.mat(B), c.hc); }
      if (this.night && c.cape) { const p = this.cape(c, D, clip); tint(p, p.mat(H), c.cape); }
      if (d < 130 && c.y < 1.5) this.lights.push(c);
    }
    for (const p of [...this.all, ...this.capes.values()]) p.end();
  }
}
