// Dogs on leads: a trotting gait in the vertex shader, and fur drawn as thin shells close to the camera.
import * as T from 'three';
import { Pool } from './props.js';
import { lit, G } from './shading.js';
import { buf, clamp, damp, lerp, wrap } from './util.js';
export const loadDogs = () => buf('assets/dogs.bin', true);
// breed, coat tint, how common
const WHO = [['poodle', [1, 1, 1], 5], ['poodle', [3.3, 6.6, 13], 3], ['poodle', [2.2, 3.1, 4.6], 2], ['corgi', [1, 1, 1], 4], ['shiba', [1, 1, 1], 3], ['golden', [1, 1, 1], 3], ['golden', [1.5, 1.9, 2.6], 1], ['collie', [1, 1, 1], 2]], SUM = WHO.reduce((a, w) => a + w[2], 0);
const LEAD = [[.42, .03, .03], [.03, .10, .32], [.02, .02, .025], [.55, .30, .03], [.05, .30, .24]];
export class Dogs {
  constructor(scene, b, q) {
    const d = new DataView(b), n = d.getUint32(0, true), H = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n))); let o = 4 + n; this.B = {}; this.q = q;
    for (const h of H) {
      const mat = lit(new T.MeshStandardMaterial({ roughness: .78, alphaTest: .5, alphaToCoverage: true }), s => {
        const L = h.legs; s.uniforms.uF = { value: new T.Vector4(...L[0]) }; s.uniforms.uB = { value: new T.Vector4(...L[1]) }; s.uniforms.uTl = { value: new T.Vector4(...h.tail, h.fl, h.curly) }; s.uniforms.uNk = { value: new T.Vector4(...h.neck) };
        s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
          attribute vec4 col;attribute vec4 gait;attribute vec4 anim;uniform float uTime;uniform vec4 uF,uB,uTl,uNk,uWind;varying vec4 vCl;varying vec3 vP;varying float vL;vec3 dP,dN;
          void rx(inout vec3 p,inout vec3 n,vec2 c,float a){float s=sin(a),k=cos(a);p.yz-=c;p.yz=vec2(p.y*k-p.z*s,p.y*s+p.z*k)+c;n.yz=vec2(n.y*k-n.z*s,n.y*s+n.z*k);}
          void ry(inout vec3 p,inout vec3 n,vec2 c,float a){float s=sin(a),k=cos(a);p.xz-=c;p.xz=vec2(p.x*k+p.z*s,-p.x*s+p.z*k)+c;n.xz=vec2(n.x*k+n.z*s,-n.x*s+n.z*k);}`)
          .replace('void main() {', `void main() {
          dP=position;dN=normalize(normal);vP=dP;vCl=col;vL=anim.y; float fl=uTl.z*col.a;dP+=dN*fl*anim.y;dP.y-=fl*.42*anim.y*anim.y; dP.x+=sin(vP.y*90.+anim.x*6.28)*.0012*anim.y;
          float ph=anim.x*6.28318+gait.x*63.5*3.14159,am=anim.z; vec4 L=vP.z>0.?uF:uB; float sw=sin(ph),k=max(0.,sin(ph+(vP.z>0.?1.45:1.15)));
          if(gait.y>.004){rx(dP,dN,L.zw,(vP.z>0.?-1.:.85)*k*k*.95*am*gait.z);rx(dP,dN,L.xy,(-sw*.46+(vP.z>0.?.04:-.03))*am*gait.y);}
          if(gait.w>.004)ry(dP,dN,vec2(0.,uTl.y),sin(uTime*(9.+anim.w*5.)+anim.w*40.)*.62*gait.w);
          if(gait.w<-.004){float w=-gait.w;rx(dP,dN,vec2(uNk.w+.06,uNk.z),(.05*sin(ph*2.)*am+.10*sin(uTime*.7+anim.w*50.))*w);ry(dP,dN,vec2(0.,uNk.z),.42*sin(uTime*.55+anim.w*70.)*w);}
          dP.y+=abs(sin(ph))*.018*am*uF.x*(1.-gait.y*.6);`).replace('#include <beginnormal_vertex>', 'vec3 objectNormal=dN;').replace('#include <begin_vertex>', 'vec3 transformed=dP;');
        s.fragmentShader = s.fragmentShader.replace('#include <lights_pars_begin>', '#include <lights_pars_begin>\nvarying vec4 vCl;varying vec3 vP;varying float vL;uniform vec4 uTl;')
          .replace('#include <color_fragment>', `vec3 bc=vCl.rgb*vCl.rgb*vColor.rgb; float pale=smoothstep(.45,.75,dot(bc,vec3(.333)));bc=min(bc,vec3(.86,.83,.78)); vec3 q=vP*(uTl.w>.5?190.:330.);if(uTl.w>.5)q+=vec3(sin(vP.y*160.+vL*5.),cos(vP.z*170.+vL*4.),sin(vP.x*150.-vL*5.))*.9;else q.y+=vL*.8; vec3 c=floor(q),f=fract(q)-.5;float r=h21(c.xy+c.z*17.3),r2=h21(c.yz+c.x*9.1);
            if(vL>.001)diffuseColor.a=step(length(f.xy+vec2(r-.5,r2-.5)*.3)+abs(f.z)*.3,.62*(1.-vL*.86))*step(vL*.95,.35+.65*r);
            bc*=vCl.a>.02?(.42+.62*vL)*(.80+.40*r2)+(1.-smoothstep(0.,.25,uTl.z*vCl.a*20.))*.45:1.; diffuseColor.rgb=bc;`)
          .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=vCl.a<.004?.12:.80;')
          .replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\nreflectedLight.indirectDiffuse*=.62+.38*vL;reflectedLight.indirectSpecular*=vCl.a<.004?1.:.25;');
      }, 'dog'); const lods = [];
      h.lods.forEach(([nv, ni], l) => {
        const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(Float32Array.from(new Int16Array(b.slice(o, o += nv * 8)), v => v / 20000), 4)); g.setAttribute('normal', new T.BufferAttribute(new Int8Array(b.slice(o, o += nv * 4)), 4, true)); g.setAttribute('col', new T.BufferAttribute(new Uint8Array(b.slice(o, o += nv * 4)), 4, true)); g.setAttribute('gait', new T.BufferAttribute(new Int8Array(b.slice(o, o += nv * 4)), 4, true)); g.setIndex(new T.BufferAttribute(new Uint32Array(b.slice(o, o += ni * 4)), 1));
        const cap = l ? 60 : 90, a = new T.InstancedBufferAttribute(new Float32Array(cap * 4), 4); a.setUsage(T.DynamicDrawUsage); g.setAttribute('anim', a); const P = new Pool(scene, [[g, mat]], cap, true, true); P.ms[0].userData.near = 1; P.ms[0].layers.enable(0); lods.push({ P, a });
      }); this.B[h.name] = { ...h, lods, hip: h.legs[0][0] };
    }
    this.lead = new Pool(scene, [[new T.CylinderGeometry(.0045, .0045, 1, 5, 1, true), lit(new T.MeshStandardMaterial({ roughness: .7 }))]], 420, true, true); this.lead.ms[0].userData.near = 1; this.col = new Pool(scene, [[new T.TorusGeometry(1, .11, 6, 18), lit(new T.MeshStandardMaterial({ roughness: .5 }))]], 60, false, true); this.M = new T.Matrix4(); this.a = new T.Vector3(); this.b = new T.Vector3(); this.u = new T.Vector3(); this.v = new T.Vector3(); this.w = new T.Vector3();
  }
  pick() { let r = Math.random() * SUM, w = WHO[0]; for (w of WHO) if ((r -= w[2]) <= 0) break; const B = this.B[w[0]]; return { breed: w[0], tint: w[1], sc: .93 + Math.random() * .16, ph: Math.random(), seed: Math.random(), am: 0, side: .30 + Math.random() * .25, fwd: .45 + Math.random() * .5, lead: LEAD[Math.random() * LEAD.length | 0], y: .13, hl: B.L * .55, hw: .13, v: 0 }; }
  /** Trot along beside the owner, drifting towards trees and corners, never off the pavement. */
  walk(e, dt, w, time) {
    const c = e.dog, s = Math.sin(e.yaw), k = Math.cos(e.yaw), f = c.fwd + .35 * Math.sin(time * .31 + c.seed * 40), l = -c.side + .22 * Math.sin(time * .43 + c.seed * 90); if (c.x === undefined || Math.hypot(c.x - e.x, c.z - e.z) > 3.5) { c.x = e.x + s * f + k * l; c.z = e.z + k * f - s * l; c.yaw = e.yaw; if (w.ground.kindAt(c.x, c.z) <= 0) { c.x = e.x; c.z = e.z; } }
    if (!dt) return; const tx = e.x + s * f + k * l, tz = e.z + k * f - s * l, dx = tx - c.x, dz = tz - c.z, d = Math.hypot(dx, dz), v = Math.min(2.4, (e.mv || 0) + (d - .05) * 1.3); c.v = damp(c.v, d < .06 ? 0 : Math.max(0, v), 5, dt); const want = d > .12 ? Math.atan2(dx, dz) : e.yaw; if (c.v > .05) c.yaw = wrap(c.yaw + clamp(wrap(want - c.yaw) * 5, -3.2, 3.2) * dt);
    let nx = c.x + Math.sin(c.yaw) * c.v * dt, nz = c.z + Math.cos(c.yaw) * c.v * dt; const push = (px, pz, q) => { nx += px * q; nz += pz * q; }; w.walls(nx, nz, .30, push); w.ground.solids(nx, nz, .16, push); const S = Math.sin(c.yaw), C = Math.cos(c.yaw); if (w.ground.kindAt(nx, nz) > 0 && w.ground.kindAt(nx + S * c.hl, nz + C * c.hl) > 0 && !w.cross(c.x, c.z, nx, nz)) { c.x = nx; c.z = nz; } else { c.v *= .5; c.yaw = wrap(c.yaw + wrap(Math.atan2(e.x - c.x, e.z - c.z) - c.yaw) * Math.min(1, dt * 4)); if (Math.hypot(e.x - c.x, e.z - c.z) > .3) { const a = c.x + (e.x - c.x) * dt * 1.2, b = c.z + (e.z - c.z) * dt * 1.2; if (w.ground.kindAt(a, b) > 0) { c.x = a; c.z = b; } } }
    c.ph = (c.ph + c.v * dt / (this.B[c.breed].hip * c.sc * 2.1)) % 1; c.am = damp(c.am, clamp(c.v * 2.2, 0, 1), 6, dt);
  }
  begin() { for (const k in this.B) this.B[k].lods.forEach(l => l.P.begin()); this.lead.begin(); this.col.begin(); }
  end() { for (const k in this.B) this.B[k].lods.forEach(l => { l.P.end(); l.a.needsUpdate = true; }); this.lead.end(); this.col.end(); }
  draw(e, cam) {
    const c = e.dog; if (c.x === undefined) return; const d = Math.hypot(c.x - cam.x, c.z - cam.z), B = this.B[c.breed], near = this.q.pedLod > 8 ? 1 : .6, n = d < 6 * near ? 11 : d < 12 * near ? 7 : d < 20 * near ? 4 : 1; if (d < .7) return; let L = B.lods[d < 20 * near ? 0 : 1]; if (L.P.n + n > L.P.cap) L = B.lods[1];
    for (let i = 0; i < n; i++) { const k = L.P.add(c.x, c.y, c.z, c.yaw, c.sc); if (k < 0) break; L.a.array.set([c.ph, n > 1 ? i / (n - 1) : 0, c.am, c.seed], k * 4); L.P.ms[0].instanceColor.array.set(c.tint, k * 3); }
    if (d > 45) return; const S = Math.sin(c.yaw), C = Math.cos(c.yaw), [hy, hz, hr] = B.collar, s = c.sc; this.b.set(c.x + S * hz * s, c.y + hy * s + .02, c.z + C * hz * s); if (d < 20) { this.M.makeRotationFromEuler(this.eu ||= new T.Euler()).identity(); const q = hr * s * 1.02; this.eu.set(-1.15, c.yaw, 0, 'YXZ'); this.M.makeRotationFromEuler(this.eu).scale(this.v.set(q * .92, q, q)).setPosition(this.b.x, this.b.y, this.b.z); const k = this.col.mat(this.M); if (k >= 0) this.col.ms[0].instanceColor.array.set(c.lead, k * 3); this.b.y += hr * s * .75; }
    // the lead: from the owner's hand, sagging a little, to the collar
    const es = Math.sin(e.yaw), ec = Math.cos(e.yaw), X = -.225 * e.sc, Z = .27 * e.sc; this.a.set(e.x + ec * X + es * Z, .13 + (.87 + .012 * Math.sin(e.ph * 12.57)) * e.sc, e.z - es * X + ec * Z); const D = this.a.distanceTo(this.b), sag = clamp(1.45 - D, .02, .5) * .55, N = d < 14 ? 7 : 3, pt = (t, o) => { o.lerpVectors(this.a, this.b, t); o.y = Math.max(.16, o.y - sag * 4 * t * (1 - t)); return o; }; pt(0, this.u); for (let i = 1; i <= N; i++) { pt(i / N, this.v); this.tube(this.u, this.v, c.lead); this.u.copy(this.v); }
  }
  tube(a, b, col) { const y = this.w.subVectors(b, a), l = y.length(); if (l < 1e-4) return; y.divideScalar(l); const x = new T.Vector3(1, 0, 0); if (Math.abs(y.x) > .9) x.set(0, 0, 1); const z = new T.Vector3().crossVectors(x, y).normalize(); x.crossVectors(y, z); this.M.makeBasis(x, y.multiplyScalar(l), z).setPosition((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2); const k = this.lead.mat(this.M); if (k >= 0) this.lead.ms[0].instanceColor.array.set(col, k * 3); }
}
