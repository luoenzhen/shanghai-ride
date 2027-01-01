// Shanghai's named buildings, each put together from its real outline and from what photographs show: storeys, window shapes, columns,
// cornices, gables, domes, towers. tools/heritage.py supplies the outlines; src/heritage_list.js says what each one looks like.
import * as T from 'three';
import { lit } from './shading.js';
import { LITE, BASE, V, drop } from './util.js';
import { LIST, SIGNS } from './heritage_list.js';
const PI = Math.PI;
/** middle of an outline */ const mid = P => { let A = 0, x = 0, y = 0; P.forEach((p, i) => { const q = P[(i + 1) % P.length], k = p[0] * q[1] - q[0] * p[1]; A += k; x += (p[0] + q[0]) * k; y += (p[1] + q[1]) * k; }); return [x / 3 / A, y / 3 / A]; };
const FR = /* glsl */`
varying vec3 hC; varying vec4 hG; flat varying float hK; varying vec3 hN; uniform highp sampler2DArray tWC; uniform sampler2D tSg; float hR=.8,hM=0.; vec3 hE=vec3(0.);
void heritage(inout vec3 col){
  vec3 wn=normalize(hN),wt=normalize(vec3(wn.z,0.,-wn.x)+vec3(1e-5,0.,0.)); vec2 uv=abs(wn.y)>.7?gWP.xz:vec2(dot(gWP,wt),gWP.y); float px=max(length(fwidth(uv)),1e-4); int k=int(hK+.5); vec3 c=hC*hC; float dirt=fbm(gWP.xz*.55+gWP.y*.7),drip=vn(vec2(uv.x*2.4,uv.y*.16)); float near=1.-smoothstep(.03,.12,px); if(k==0||k==6)c*=vec3(.72,.715,.70);else if(k==3)c*=.76;
  float age=(.80+.34*dirt)*(1.-.20*smoothstep(.5,.95,drip));
  if(k==0||k==6){ float rh=k==6?.62:.48,bw=k==6?1.35:1.05; float r=floor(uv.y/rh); vec2 f=vec2(fract(uv.x/bw+.5*mod(r,2.)),fract(uv.y/rh)); float jw=k==6?.055:.010; vec2 e=min(f,1.-f)*vec2(bw,rh); float j=1.-smoothstep(jw*.5,jw*.5+px,k==6?min(e.y,e.x+.02):min(e.x,e.y)); float tone=.92+.16*h21(vec2(floor(uv.x/bw+.5*mod(r,2.)),r)); float fade=1.-smoothstep(.05,.3,px); col=c*age*mix(1.,tone,fade)*mix(.80,1.22,texture(tWC,vec3(uv/2.6,3.)).g*1.25)*(1.-j*fade*(k==6?.62:.38)); hR=.86; }
  else if(k==1){ vec3 t=texture(tWC,vec3(uv/1.05,0.)).rgb; t=mix(t,vec3(dot(t,vec3(.35,.45,.2))),.38); col=c*t*1.95*(.78+.38*dirt); hR=.88; }
  else if(k==2){ vec2 q=hG.xy; float h=hG.w,ty=floor(hG.z*255.+.5); vec2 n=ty<.5?vec2(2.,3.):ty<1.5?vec2(3.,2.):ty<2.5?vec2(2.,4.):ty<3.5?vec2(4.,1.):ty<4.5?vec2(2.,5.):ty<5.5?vec2(1.,1.):vec2(4.,3.); vec2 w=fwidth(q)+1e-4; vec2 g=abs(fract(q*n+.5)-.5)/n; vec2 b=1.-smoothstep(vec2(.014),vec2(.014)+w,g); float ed=1.-step(.03,min(min(q.x,1.-q.x),min(q.y,1.-q.y))); float m=max(max(b.x,b.y),ed)*(1.-smoothstep(.08,.35,max(w.x,w.y))*.7); vec3 fr=ty>2.5&&ty<3.5?vec3(.05,.05,.05):mix(vec3(.06,.055,.05),vec3(.42,.40,.36),step(.72,h21(vec2(floor(gWP.x/70.),floor(gWP.z/70.)))));
    float cu=step(.45,fract(h*7.3))*step(abs(q.x-.5),.5)*smoothstep(0.,.03,abs(q.x-.5)-.12-.3*fract(h*13.1)); float on=step(fract(h*31.7),ty>2.5&&ty<3.5?.9:.42)*uNight; vec3 lamp=mix(vec3(1.,.68,.38),vec3(1.,.88,.70),fract(h*53.)); vec3 rv=normalize(gWP-cameraPosition); float deep=.5+.5*fract(h*19.); col=mix(mix(c,vec3(.30,.27,.22),cu*.7),fr,m); hE+=(1.-m)*(lamp*on*(.25+.55*deep)*(1.-.45*cu)*(.55+.6*q.y)+uBounce*.02*cu+uHaze*.012); if(ty>2.5&&ty<3.5)hE+=(1.-m)*vec3(1.,.85,.62)*(.10+.5*uNight)*(.5+.5*vn(vec2(uv.x*3.,uv.y*2.))); hR=mix(.05,.5,max(m,cu*.5)); }
  else if(k==3){ col=c*age*(.9+.2*texture(tWC,vec3(uv/3.,2.)).g); hR=.82; }
  else if(k==4){ col=c*texture(tWC,vec3(uv/2.0,8.)).rgb*4.6*(.75+.45*dirt); hR=.62; }
  else if(k==5){ float s=.5+.5*sin(uv.x*13.); col=c*(.70+.45*dirt)*(.9+.1*s*near)*(1.-.25*drip); hR=.55; hM=.25; }
  else if(k==7){ col=c*(.85+.3*vn(uv*40.)); hR=.12; }
  else if(k==8){ col=c; hR=.28; hM=1.; }
  else if(k==9){ float id=floor(hG.z*255.+.5); vec4 t=texture2D(tSg,vec2(hG.x,(id+1.-hG.y)/SGN)); if(id<.5){vec2 q=hG.xy-.5;if(dot(q,q)>.25)discard;} else if(t.a<.45)discard; col=t.rgb*.75; hE+=t.rgb*(id<.5?uNight*1.1:.12+1.9*uNight); hR=.5; }
  else if(k==10){ vec3 t=texture(tWC,vec3(uv/2.2,9.)).rgb; t=mix(t,vec3(dot(t,vec3(.35,.45,.2))),.25); col=c*t*2.3*(.72+.5*dirt); hR=.75; }
  else if(k==11){ vec2 cs=vec2(1.6,3.9); vec2 f=fract(uv/cs),w=vec2(px)/cs; float m=max(1.-smoothstep(.03,.03+w.x*1.5,min(f.x,1.-f.x)),1.-smoothstep(.07,.07+w.y*1.5,min(f.y,1.-f.y)))*(1.-smoothstep(.5,1.6,px)*.8); vec2 id=floor(uv/cs); col=mix(c*.45,c*.8+.05,m); hR=mix(.05,.35,m); hM=.15; hE+=(1.-m)*mix(vec3(1.,.78,.5),vec3(.8,.92,1.),h21(id))*step(h21(id+3.),.36)*uNight*.45; }
  else if(k==12){ float r=fract(uv.x/.34); col=c*(.55+.75*abs(sin(r*3.1416)))*(.8+.35*dirt); hR=.35; }
  if(k!=2&&k!=9&&k!=11) hE+=col*vec3(1.,.62,.28)*uNight*hG.w*FLOOD;
}`;
/** Words on roofs and the clock faces, one row each. */
function signs() { const cv = document.createElement('canvas'), n = SIGNS.length + 1, c = (cv.width = 512, cv.height = 128 * n, cv.getContext('2d')); { const x = c; x.save(); x.scale(2, .5); x.translate(0, 0); x.fillStyle = '#f1e7cf'; x.fillRect(0, 0, 256, 256); x.strokeStyle = x.fillStyle = '#1b1610'; x.lineWidth = 6; x.beginPath(); x.arc(128, 128, 118, 0, 7); x.stroke(); for (let i = 0; i < 12; i++) { x.save(); x.translate(128, 128); x.rotate(i * PI / 6); x.fillRect(-4, -110, 8, 26); x.restore(); } const D = new Date(), h = (D.getUTCHours() + 8) % 12, mi = D.getUTCMinutes(); for (const [a, l, w] of [[(h + mi / 60) * PI / 6, 62, 13], [mi * PI / 30, 96, 9]]) { x.save(); x.translate(128, 128); x.rotate(a); x.fillRect(-w / 2, -l, w, l + 12); x.restore(); } x.restore(); }
  SIGNS.forEach(([t, col, asp, font], i) => { c.save(); c.translate(256, 128 * (i + 1) + 64); c.scale(512 / (128 * asp), 1); c.fillStyle = col; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `${font || 900} 104px "PingFang SC","Microsoft YaHei","Noto Sans SC","Noto Sans CJK SC",sans-serif`; c.lineWidth = 3; c.fillText(t, 0, 6, 128 * asp - 8); c.restore(); }); const t = new T.CanvasTexture(cv); t.flipY = false; t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; }
export class Heritage {
  constructor(scene, data, wc) {
    this.scene = scene; this.L = []; const sg = signs(); this.mat = lit(new T.MeshStandardMaterial({ roughness: .8 }), s => { Object.assign(s.uniforms, { tWC: { value: wc }, tSg: { value: sg } });
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 hc;attribute vec4 hg;varying vec3 hC;varying vec4 hG;flat varying float hK;varying vec3 hN;').replace('#include <begin_vertex>', '#include <begin_vertex>\nhC=hc.rgb/255.;hK=hc.a;hG=hg/255.;hN=normal;');
      s.fragmentShader = s.fragmentShader.replace('#include <lights_pars_begin>', '#include <lights_pars_begin>\n#define SGN ' + (SIGNS.length + 1).toFixed(1) + '\n#define FLOOD 1.1\n' + FR).replace('#include <map_fragment>', 'heritage(diffuseColor.rgb);totalEmissiveRadiance+=hE;').replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(hR,hR*.7,uWet*step(.3,hR));').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=hM;'); }, 'heritage');
    for (const k in LIST) { const d = data[k]; if (!d) continue; const c = mid(d.P), r = Math.max(...d.P.map(p => Math.hypot(p[0] - c[0], p[1] - c[1]))); this.L.push({ k, d, x: c[0], z: -c[1], r }); }
    this.by = new Map(this.L.map(e => [e.k, e])); this.w = new Worker(BASE + 'heritageworker.js?v=' + V); this.w.onmessage = e => this.got(e.data); this.busy = 0; this.all = new Promise(r => { this.done = r; }); this.left = this.L.length; for (const e of this.L) this.w.postMessage({ k: e.k, d: e.d, near: 0 });
  }
  got({ k, near, r }) {
    const e = this.by.get(k); if (near) { this.busy = 0; e.ask = 0; } else if (!--this.left) this.done(); if (!r) { if (near) e.bad = 1; return; } const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(r.p, 3)); g.setAttribute('normal', new T.BufferAttribute(r.n, 4, true)); g.setAttribute('hc', new T.BufferAttribute(r.c, 4)); g.setAttribute('hg', new T.BufferAttribute(r.g, 4)); g.setIndex(new T.BufferAttribute(r.i, 1)); g.computeBoundingSphere(); drop(g);
    const m = new T.Mesh(g, this.mat); m.castShadow = m.receiveShadow = true; m.matrixAutoUpdate = false; if (near) { m.layers.set(1); m.layers.enable(0); m.visible = false; } this.scene.add(m); if (near) e.n = m; else e.f = m;
  }
  /** Full carving close by, the plain shape further out. */
  update(x, z) { const R = LITE ? 60 : 150; let best = null, bd = 1e9; for (const e of this.L) { const d = Math.hypot(e.x - x, e.z - z) - e.r; if (d < R && !e.n && !e.bad && d < bd) { bd = d; best = e; } if (e.n && e.f) { const on = d < R + 25; if (d > R + 140) { this.scene.remove(e.n); e.n.geometry.dispose(); e.n = null; e.f.visible = true; } else { e.n.visible = on; e.f.visible = !on; } } } if (best && !this.busy) { this.busy = 1; this.w.postMessage({ k: best.k, d: best.d, near: 1 }); } return !!best; }
}
