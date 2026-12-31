// Plane-tree leaves: drifts on the pavement, leaves coming down on the wind, and a swirl behind the wheels.
import * as T from 'three';
import { lit, G } from './shading.js';
import { clamp } from './util.js';
const rng = s => () => (s = (s * 16807) % 2147483647) / 2147483647, E = new T.Euler(), QN = new T.Quaternion(), M4 = new T.Matrix4(), P3 = new T.Vector3(), S3 = new T.Vector3();
export class Leaves {
  constructor(scene, tex, ql) {
    this.q = ql; this.cache = new Map(); this.at = [1e9, 0]; this.wind = [0, 0]; this.trees = []; const [cap, per, air] = [[2000, 90, 90], [8000, 420, 240], [18000, 800, 420], [26000, 1000, 620]][ql]; this.per = per;
    const card = (n, curl) => { const g = new T.PlaneGeometry(1, 1, n, n).rotateX(-Math.PI / 2), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); p.setY(i, curl * (x * x * .75 + z * z * .45 + x * z * .25)); } g.computeVertexNormals(); return g; };
    const mat = lit(new T.MeshStandardMaterial({ map: tex, roughness: .72, side: T.DoubleSide, alphaTest: .42 }), s => {
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 leaf;varying vec3 vLf;').replace('#include <uv_vertex>', '#include <uv_vertex>\nvMapUv=(uv*.97+.015+vec2(mod(leaf.x,2.),floor(leaf.x*.5)))*vec2(.5,.25);vLf=leaf.yzw;').replace('#include <begin_vertex>', 'float fd=1.-smoothstep(30.,42.,distance(instanceMatrix[3].xz,cameraPosition.xz));vec3 transformed=position*fd;');
      s.fragmentShader = s.fragmentShader.replace('#include <lights_pars_begin>', '#include <lights_pars_begin>\nvarying vec3 vLf;').replace('#include <map_fragment>', '#include <map_fragment>\ndiffuseColor.rgb*=vLf*mix(1.,.62,uWet);').replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(roughness,.34,uWet);')
        .replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\n#if NUM_DIR_LIGHTS > 0\nreflectedLight.directDiffuse+=directLight.color*diffuseColor.rgb*.22*max(0.,dot(normalize(gWP-cameraPosition),uSun));\n#endif');
    }, 'fleaf');
    const mk = (g, n) => { const a = new T.InstancedBufferAttribute(new Float32Array(n * 4), 4); g.setAttribute('leaf', a); const m = new T.InstancedMesh(g, mat, n); m.frustumCulled = false; m.receiveShadow = true; m.layers.set(1); m.count = 0; m.instanceMatrix.setUsage(T.DynamicDrawUsage); a.setUsage(T.DynamicDrawUsage); scene.add(m); return { m, a, n }; };
    this.g = mk(card(ql > 1 ? 2 : 1, .55), cap); this.f = mk(card(2, .7), air); this.L = [...Array(air)].map(() => ({ on: 0, t: Math.random() * 4 }));
    for (let i = 0; i < air; i++) this.tint(this.f.a.array, i, Math.random);
  }
  tint(a, i, r, sp = 0) { const k = sp === 2 ? 4 + (r() * 2 | 0) : sp === 3 || sp === 4 ? 6 : sp === 10 ? 7 : r() * 4 | 0, b = .72 + r() * .5; a[i * 4] = k; a[i * 4 + 1] = b * (1 + r() * .12); a[i * 4 + 2] = b * (.86 + r() * .22); a[i * 4 + 3] = b * (.7 + r() * .4); }
  floor(gr, x, z) { const k = gr.kindAt(x, z); return k < 0 || k === 255 || k === 6 ? -1 : k === 0 ? .014 : .143; }
  /** Leaves lying around one tree, laid out once and kept. */
  drift(gr, x, z, s, sp = 0) {
    const key = x + '_' + z; let c = this.cache.get(key); if (c) return c; const r = rng(1 + Math.abs(Math.round(x * 131 + z * 977)) % 2147483000), b0 = Math.sin(Math.floor(x / 70) * 41.3 + Math.floor(z / 70) * 17.7) * .5 + .5, n = Math.round(this.per * (sp === 2 ? 1.5 : sp === 0 ? 1 : sp === 3 || sp === 10 ? .6 : .12) * (.5 + .5 * r() + 1.6 * b0 * b0)), m = [], l = []; r(); const wx = Math.cos(r() * 6.28) * .9, wz = Math.sin(r() * 6.28) * .9;
    for (let i = 0; i < n; i++) { const a = r() * 6.283, d = Math.pow(r(), .7) * 7 * s, X = x + Math.cos(a) * d + wx, Z = z + Math.sin(a) * d + wz, y = this.floor(gr, X, Z); if (y < 0 || (y < .1 && r() < .55)) continue; const sc = .12 + r() * .085; E.set((r() - .5) * .34, r() * 6.283, (r() - .5) * .34); M4.compose(P3.set(X, y + .006 + r() * .014, Z), QN.setFromEuler(E), S3.setScalar(sc)); m.push(...M4.elements); const o = [0, 0, 0, 0]; this.tint(o, 0, r, sp); l.push(...o); }
    c = [new Float32Array(m), new Float32Array(l)]; this.cache.set(key, c); if (this.cache.size > 900) this.cache.clear(); return c;
  }
  lay(gr, x, z, piles) {
    const { m, a, n } = this.g, near = []; for (const t of gr.tiles.values()) if (t.props && t.raw && t.sp && gr.dist(t.i, t.j, x, z) < 50) for (let i = 0; i < t.props.length; i += 5) if (t.props[i + 2] === 0 || (t.props[i + 2] === 1 && [2, 3, 10].includes(t.sp[i / 5]))) { const d = Math.hypot(t.props[i] - x, t.props[i + 1] - z); if (d < 47) near.push([d, t.props[i], t.props[i + 1], t.props[i + 4], t.sp[i / 5]]); }
    near.sort((p, q) => p[0] - q[0]); this.trees = near; let k = 0; const put = c => { const q = Math.min(n - k, c[1].length / 4); m.instanceMatrix.array.set(c[0].subarray(0, q * 16), k * 16); a.array.set(c[1].subarray(0, q * 4), k * 4); k += q; };
    for (const p of piles) { const key = 'pile' + p.id; let c = this.cache.get(key); if (!c) { const r = rng(77 + p.id), M_ = [], L_ = []; for (let i = 0; i < 150 + this.per * .5; i++) { const d = Math.sqrt(r()) * .62, b = r() * 6.283; E.set((r() - .5) * 1.6, r() * 6.283, (r() - .5) * 1.6); M4.compose(P3.set(p.x + Math.cos(b) * d, .15 + Math.max(0, .20 * (1 - d / .55)) * (.3 + .7 * r()), p.z + Math.sin(b) * d), QN.setFromEuler(E), S3.setScalar(.12 + r() * .06)); M_.push(...M4.elements); const o = [0, 0, 0, 0]; this.tint(o, 0, r); L_.push(...o); } this.cache.set(key, c = [new Float32Array(M_), new Float32Array(L_)]); } put(c); }
    for (const t of near) { if (k >= n) break; put(this.drift(gr, t[1], t[2], t[3], t[4])); } m.count = k; m.visible = k > 0; m.instanceMatrix.needsUpdate = a.needsUpdate = true;
  }
  update(dt, gr, b, cam, time, piles) {
    const key = piles.length + (piles[0]?.id || 0); if (Math.hypot(cam.x - this.at[0], cam.z - this.at[1]) > 5 || key !== this.pk || time - (this.lt || -9) > 3) { this.at = [cam.x, cam.z]; this.pk = key; this.lt = time; this.lay(gr, cam.x, cam.z, piles); }
    const gust = .5 + .5 * Math.sin(time * .31) * Math.sin(time * .13 + 1), wa = time * .021 + .8; const W_ = G.uWind.value; this.wind = W_.w > .5 ? [W_.x * .62, W_.y * .62] : [Math.cos(wa) * (.25 + gust), Math.sin(wa) * (.25 + gust)]; this.live = W_.w > .5 ? this.L.length : this.L.length * .4 | 0; const rain = G.uWet?.value > .5, T_ = this.trees.filter(t => t[0] < 34), v = Math.abs(b.v), arr = this.f.m.instanceMatrix.array; let n = 0, kicks = v > 2.5 && T_.some(t => Math.hypot(t[1] - b.x, t[2] - b.z) < 5.5) ? dt * v * 2.2 : 0;
    let li = 0; for (const e of this.L) { if (li++ >= this.live) { e.on = 0; continue; }
      if (!e.on) {
        e.t -= dt; if (e.t > 0 || !T_.length) continue; e.i ??= Math.random(); e.sp = .75 + Math.random() * .55; e.ph = Math.random() * 6.28; e.fr = 1.6 + Math.random() * 1.6; e.s = .12 + Math.random() * .06; e.ry = Math.random() * 6.28; e.vy = 0; e.vx = e.vz = 0; e.on = 1; e.age = 0;
        if (kicks > 0 && Math.random() < kicks) { kicks -= 1; const s = Math.sin(b.yaw), c = Math.cos(b.yaw), o = (Math.random() - .5) * .9; e.x = b.x - s * .6 + c * o; e.z = b.z - c * .6 - s * o; e.y = this.floor(gr, e.x, e.z); if (e.y < 0) { e.on = 0; continue; } e.y += .03; e.vy = 1 + Math.random() * .09 * v + Math.random(); e.vx = s * v * .28 + c * o * 1.6; e.vz = c * v * .28 - s * o * 1.6; }
        else { if (rain && Math.random() < .5) { e.on = 0; e.t = 3; continue; } const t = T_[Math.random() * Math.min(T_.length, 22) | 0], a = Math.random() * 6.28, d = Math.sqrt(Math.random()) * 3.4 * t[3]; e.x = t[1] + Math.cos(a) * d; e.z = t[2] + Math.sin(a) * d; e.y = 4.2 + Math.random() * 4; e.k = e.k || [0, 0, 0, 0]; this.tint(e.k, 0, Math.random, t[4]); if (W_.w > .5) { if (Math.random() < .55) { const r_ = 4 + Math.random() * 20, q = Math.random() * 6.28; e.x = b.x + Math.cos(q) * r_ - this.wind[0] * 1.2; e.z = b.z + Math.sin(q) * r_ - this.wind[1] * 1.2; const fl = this.floor(gr, e.x, e.z); if (fl < 0) { e.on = 0; e.t = .1; continue; } e.y = fl + .05 + Math.random() * .6; e.vy = .6 + Math.random() * 1.8; } else e.y += Math.random() * 3; e.vx = this.wind[0]; e.vz = this.wind[1]; } }
      }
      e.age += dt; if (e.on === 1) {
        this.floorAt(gr, e); e.vy += (-(rain ? 1.9 : 1) * e.sp - e.vy) * Math.min(1, dt * 2.4); e.ph += dt * e.fr * 2.1; const sw = Math.cos(e.ph) * .75; e.vx += (this.wind[0] + sw * Math.cos(e.ry) - e.vx) * Math.min(1, dt * 1.8); e.vz += (this.wind[1] + sw * Math.sin(e.ry) - e.vz) * Math.min(1, dt * 1.8); e.x += e.vx * dt; e.z += e.vz * dt; e.y += e.vy * dt; e.ry += dt * (.5 + e.sp * Math.sin(e.ph * .5)); if (e.y <= e.fl + .02 && e.vy < 0) { if (e.fl < 0) { e.on = 0; e.t = Math.random(); continue; } e.y = e.fl + .012; e.on = 2; e.rest = 5 + Math.random() * 9; if (W_.w > .5) e.rest = .15 + Math.random() * 1.1; e.hops = (e.hops || 0) + 1; }
        E.set(Math.sin(e.ph) * .95, e.ry, Math.cos(e.ph * .83) * .7);
      } else { const dx = e.x - b.x, dz = e.z - b.z; if (v > 2.5 && dx * dx + dz * dz < 1.1) { e.on = 1; e.vy = 1 + Math.random() * 1.2; e.vx = Math.sin(b.yaw) * v * .3; e.vz = Math.cos(b.yaw) * v * .3; } e.rest -= dt; if (e.rest < 0 && W_.w > .5 && e.hops < 7 && dx * dx + dz * dz < 900) { e.on = 1; e.vy = .7 + Math.random() * 2.1 * W_.z; e.vx = this.wind[0] * .8; e.vz = this.wind[1] * .8; e.ry += Math.random(); } else if (e.rest < 0) { e.hops = 0; e.on = 0; e.t = Math.random() * (rain ? 4 : W_.w > .5 ? .4 : 1.5); continue; } E.set(.06, e.ry, .05); }
      const s = e.s * Math.min(1, e.age * 4) * (e.on === 2 && W_.w < .5 ? clamp(e.rest * 1.5, 0, 1) : 1); M4.compose(P3.set(e.x, e.y, e.z), QN.setFromEuler(E), S3.setScalar(s)); e.k ||= (this.tint(e.k = [0, 0, 0, 0], 0, Math.random), e.k); this.f.a.array.set(e.k, n * 4); M4.toArray(arr, n++ * 16);
    }
    this.f.m.count = n; this.f.m.visible = n > 0; this.f.m.instanceMatrix.needsUpdate = this.f.a.needsUpdate = true;
  }
  floorAt(gr, e) { if (e.y < 1.2 || e.fl === undefined) e.fl = this.floor(gr, e.x, e.z); }
}
