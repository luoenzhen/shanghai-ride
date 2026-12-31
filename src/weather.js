// Weather that everything shares: a gusting wind and rain that falls through it.
import * as T from 'three';
import { G, COMMON } from './shading.js';
import { clamp } from './util.js';
export const WX = { clear: { v: 1.6, g: .5, rain: 0 }, day: { v: 1.2, g: .5, rain: 0 }, rain: { v: 3.4, g: .45, rain: 1 }, wind: { v: 9.5, g: .62, rain: 0 }, night: { v: 2.2, g: .4, rain: 1 } };
export class Weather {
  constructor(scene, ql) {
    this.v = [0, 0]; this.speed = 0; this.gust = 0; this.mode = WX.day; const n = this.n = [2500, 7000, 13000, 20000][ql], g = new T.InstancedBufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([-.5, 0, 0, .5, 0, 0, .5, 1, 0, -.5, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); const s = new Float32Array(n * 4); for (let i = 0; i < s.length; i++) s[i] = Math.random(); g.setAttribute('seed', new T.InstancedBufferAttribute(s, 4)); g.instanceCount = n;
    this.fall = new T.Vector3(); this.cv = new T.Vector3(); this.last = null;
    const m = new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, uniforms: { ...G, uFall: { value: this.fall }, uCV: { value: this.cv }, uPx: { value: .0012 } },
      vertexShader: `attribute vec4 seed;uniform vec3 uFall,uCV;uniform float uPx;varying vec2 vU;varying vec3 vL;varying float vA;${COMMON}
        void main(){vec3 B=vec3(34.,20.,34.);vec3 vel=vec3(uWind.x*.85,-7.6-2.6*seed.w,uWind.y*.85);vec3 p=seed.xyz*B+uFall*(.75+.25*seed.w)+vec3(0.,-uTime*(7.6+2.6*seed.w),0.);vec3 c=cameraPosition+vec3(0.,3.,0.);p=mod(p-c+B*.5,B)-B*.5+c;
        vec3 rel=vel-uCV;vec3 tail=p-rel*(.040+.026*seed.w);vec3 to=p-cameraPosition;float d=length(to);vec3 side=normalize(cross(rel,to))*max(.0034,d*uPx);vec3 q=mix(p,tail,position.y)+side*position.x;
        vec3 amb=mix(uHaze*1.35+.12,vec3(.045,.05,.065),step(.5,uNight));vL=amb+localLight(p,vec3(0.,1.,0.))*.42*step(.5,uNight);vU=vec2(position.x*2.,position.y);vA=(.20+.24*fract(seed.w*7.))*smoothstep(.7,2.2,d)*(1.-smoothstep(12.,17.,d))*step(.02,p.y);gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}`,
      fragmentShader: 'varying vec2 vU;varying vec3 vL;varying float vA;void main(){float a=vA*(1.-vU.x*vU.x)*smoothstep(0.,.25,vU.y)*smoothstep(1.,.5,vU.y);gl_FragColor=vec4(vL*1.25,a);}' });
    this.mesh = new T.Mesh(g, m); this.mesh.frustumCulled = false; this.mesh.renderOrder = 20; this.mesh.layers.set(1); this.mesh.visible = false; scene.add(this.mesh); this.m = m;
  }
  set(k) { this.mode = WX[k] || WX.day; this.mesh.visible = !!this.mode.rain; }
  /** Slow swells with sharper gusts on top; the direction wanders a little. */
  update(dt, t, cam, h) {
    const M = this.mode, a = .55 + .35 * Math.sin(t * .037) + .16 * Math.sin(t * .21), s = .5 + .5 * Math.sin(t * .47 + 1.3 * Math.sin(t * .19)), f = .5 + .5 * Math.sin(t * 1.9 + 2 * Math.sin(t * .61)); this.gust = s * s * .75 + s * f * .25; this.speed = M.v * (1 - M.g * .6 + M.g * 1.7 * this.gust); this.v[0] = Math.cos(a) * this.speed; this.v[1] = Math.sin(a) * this.speed;
    G.uWind.value.set(this.v[0], this.v[1], clamp(this.speed / 13, 0, 1.3), M.v > 6 ? 1 : 0); if (!M.rain) return; this.fall.x += this.v[0] * .85 * dt; this.fall.z += this.v[1] * .85 * dt; for (const k of ['x', 'z']) this.fall[k] %= 34 * 4;
    if (this.last && dt > 0) { this.cv.lerp(new T.Vector3().subVectors(cam.position, this.last).divideScalar(dt).clampLength(0, 14), .25); this.last.copy(cam.position); } else this.last = cam.position.clone(); this.m.uniforms.uPx.value = Math.tan(cam.fov * Math.PI / 360) / h * 2.2;
  }
}
