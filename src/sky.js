import * as T from 'three';
import { G, COMMON } from './shading.js';
import { buf, LITE } from './util.js';
export const MODES = {
  day: { sun: [.90, .335, .27], sunCol: [1., .775, .54], sunI: 11.5, env: .95, haze: [.62, .60, .62], hazeSun: [1.35, .74, .33], fog: [.00016, 230, .9, .00001], bounce: [1.25, 1.25, 1.32], glow: [0, 0, 0], exposure: 1.0, wet: 0, skyGain: 1.0, u: .60718 },
  night: { sun: [-.3, .8, .5], sunCol: [.4, .5, .8], sunI: .0, env: .066, haze: [.034, .036, .052], hazeSun: [0, 0, 0], fog: [.00045, 150, .9, .00001], bounce: [.050, .042, .038], glow: [.42, .27, .13], exposure: 1.28, wet: 1, skyGain: .032, u: .59 },
};
// a rainy day under full cloud, and a bright day with a hard wind
MODES.rain = { sun: [.3, .85, .25], sunCol: [0, 0, 0], sunI: 0, env: .80, haze: [.46, .50, .55], hazeSun: [0, 0, 0], fog: [.00075, 120, .9, .00005], bounce: [.40, .43, .47], glow: [0, 0, 0], exposure: 1.0, wet: 1, skyGain: .62, u: .59, src: 'night', nt: .12, floor: .35 };
// the sun comes out over streets that are still wet
MODES.clear = { ...MODES.day, sun: [.90, .42, .27], sunCol: [1., .80, .60], sunI: 11.0, env: .90, haze: [.60, .62, .68], hazeSun: [1.25, .74, .38], fog: [.00022, 200, .9, .00001], wet: .42, src: 'day', nt: 0 };
MODES.wind = { sun: [.62, .82, .30], sunCol: [1., .93, .82], sunI: 9.5, env: .62, haze: [.50, .61, .76], hazeSun: [.42, .38, .30], fog: [.00010, 260, .9, 0], bounce: [1.0, 1.02, 1.08], glow: [0, 0, 0], exposure: 1.0, wet: 0, skyGain: 1.0, u: .59497, nt: 0 };
export async function loadSkies(renderer, tex) {
  const out = {}, KS = ['day', 'clear', 'rain', 'wind', 'night'], raw = {}; for (const k of KS) { const f = MODES[k].src || k; raw[f] ||= await buf(`assets/env_${f}.bin`); }
  const make = k => {
    const m = MODES[k], h = new Uint16Array(raw[m.src || k]), W = 256, H = 128, sd = new T.Vector3(...m.sun).normalize(), want = Math.atan2(sd.z, sd.x) / (2 * Math.PI) + .5, shift = k !== 'night' && k !== 'rain' ? m.u - want : 0, a = new Uint16Array(W * H * 4), h2f = T.DataUtils.fromHalfFloat, f2h = T.DataUtils.toHalfFloat;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const s = (((x + Math.round(shift * W)) % W + W) % W + y * W) * 3, d = (x + (H - 1 - y) * W) * 4, el = 1 - y / H * 2; const c = [h2f(h[s]), h2f(h[s + 1]), h2f(h[s + 2])]; for (let i = 0; i < 3; i++) { let v = Math.min(c[i], 30); if (k === 'night') v = v * [.55, .62, .95][i] * .55 + Math.exp(-Math.abs(el) * 7) * [3.4, 2.1, 1.15][i] * (.55 + .45 * Math.sin(x * .4) * Math.sin(x * .13 + 2)); else if (el < -.02) v = [.55, .46, .38][i] * .9 * (m.floor ?? 1); a[d + i] = f2h(v); } a[d + 3] = f2h(1); }
    const t = new T.DataTexture(a, W, H, T.RGBAFormat, T.HalfFloatType); t.mapping = T.EquirectangularReflectionMapping; t.minFilter = t.magFilter = T.LinearFilter; t.needsUpdate = true; const g = new T.PMREMGenerator(renderer); out[k] = { envT: g.fromEquirectangular(t).texture, sky: tex['sky_' + (m.src || k)], shift, ...m, sunV: sd }; g.dispose(); t.dispose();
  };
  if (!LITE) KS.forEach(make);
  const mat = new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, depthTest: true, uniforms: { ...G, tSky: { value: null }, uShift: { value: 0 }, uGain: { value: 1 } }, vertexShader: 'varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}',
    fragmentShader: 'varying vec3 d;uniform sampler2D tSky;uniform float uShift,uGain;' + COMMON + `void main(){vec3 r=normalize(d);float el=asin(clamp(r.y,-1.,1.));el-=mix(mix(.22,.075,uNight),0.,smoothstep(0.,1.3,el));float v=.5-el/3.14159265;float u=atan(r.z,r.x)/6.2831853+.5+uShift;vec2 uv=vec2(u,1.-v/.54);uv.y=max(uv.y,.004);vec2 gx=dFdx(uv),gy=dFdy(uv);if(abs(gx.x)>.5)gx.x-=sign(gx.x);if(abs(gy.x)>.5)gy.x-=sign(gy.x);vec3 e=textureGrad(tSky,uv,gx,gy).rgb;e*=e;vec3 c=e/(1.004-e)*uGain;
    if(uNight<.5){float l=dot(c,vec3(.3,.5,.2));c=max(mix(vec3(l),c,mix(1.55,.75,uWet)),0.)*vec3(.94,1.,1.08);c*=mix(.72,1.12,smoothstep(.25,1.1,l));}
    if(uNight>.5){c*=vec3(.75,.80,1.15);c+=vec3(.085,.052,.034)*exp(-max(r.y,0.)*5.5)*(.7+.6*fbm(r.xz*3.+uTime*.01));c+=vec3(.03,.02,.026)*exp(-max(r.y,0.)*1.6)*(.5+fbm(r.xz/max(r.y+.25,.1)*1.3+uTime*.006));}
    else{float m=max(dot(r,uSun),0.);c+=uSunCol*(smoothstep(.99962,.99978,m)*60.+pow(m,900.)*1.6);}
    float hz=exp(-max(r.y,0.)*mix(8.,13.,uNight));float m2=max(dot(r,uSun),0.);c=mix(c,uHaze+uHazeSun*(pow(m2,5.)*.45+pow(m2,40.)*.9),hz*.92);gl_FragColor=vec4(c,1.);}` });
  const dome = new T.Mesh(new T.SphereGeometry(1, 48, 32), mat); dome.frustumCulled = false; dome.renderOrder = 10; out.dome = dome;
  out.apply = (k, scene, sunLights, renderer) => { if (!out[k]) { for (const o of KS) if (out[o]) { out[o].envT.dispose(); delete out[o]; } make(k); } const m = out[k]; G.uNight.value = m.nt ?? (k === 'night' ? 1 : 0); G.uWet.value = m.wet; G.uSun.value.copy(m.sunV); G.uSunCol.value.setRGB(...m.sunCol); G.uHaze.value.setRGB(...m.haze); G.uHazeSun.value.setRGB(...m.hazeSun); G.uFog.value.set(...m.fog); G.uBounce.value.setRGB(...m.bounce); G.uGlow.value.setRGB(...m.glow); mat.uniforms.tSky.value = m.sky; mat.uniforms.uShift.value = m.shift; mat.uniforms.uGain.value = m.skyGain; scene.environment = m.envT; scene.environmentIntensity = m.env_ ?? MODES[k].env; sunLights.forEach(l => { l.color.setRGB(...m.sunCol); l.intensity = m.sunI; l.castShadow = m.sunI > 0; }); return m; };
  return out;
}
/** Three nested, texel-snapped shadow cascades that follow the camera focus. */
export class Cascades {
  constructor(scene, sizes, res) { this.sizes = sizes; this.lights = sizes.map((s, i) => { const l = new T.DirectionalLight(0xffffff, 1); l.castShadow = true; l.shadow.mapSize.set(res, res); const c = l.shadow.camera; c.left = c.bottom = -s; c.right = c.top = s; c.near = 1; c.far = 2600; c.updateProjectionMatrix(); l.shadow.bias = [-.00008, -.00011, -.0005][i]; l.shadow.normalBias = [.012, .05, .22][i]; l.shadow.radius = [2.4, 1.5, 1.1][i]; l.shadow.autoUpdate = false; scene.add(l, l.target); return l; }); this.f = 0; this.last = sizes.map(() => new T.Vector3(1e9)); }
  update(focus, fwd, sun, force) {
    const z = sun.clone(), x = new T.Vector3(0, 1, 0).cross(z).normalize(), y = z.clone().cross(x); this.f++;
    this.lights.forEach((l, i) => { const s = this.sizes[i], due = force || (LITE ? this.f % [2, 4, 12][i] === [1, 2, 4][i] : i === 0) || !LITE && (i === 1 ? this.f % 2 === 0 : this.f % 9 === 0); if (!due) return; const c = focus.clone().addScaledVector(fwd, s * [.55, .62, .6][i]), t = 2 * s / l.shadow.mapSize.x, a = Math.round(c.dot(x) / t) * t, b = Math.round(c.dot(y) / t) * t, d = c.dot(z); const p = x.clone().multiplyScalar(a).addScaledVector(y, b).addScaledVector(z, d); if (!force && i === 2 && p.distanceTo(this.last[i]) < 6) return; this.last[i].copy(p); l.target.position.copy(p); l.position.copy(p).addScaledVector(z, 1500); l.updateMatrixWorld(); l.target.updateMatrixWorld(); l.shadow.needsUpdate = true; });
  }
}
