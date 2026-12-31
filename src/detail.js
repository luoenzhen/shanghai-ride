// Streams the 3D facade parts around the rider: full detail close by, the big shapes further out.
import * as T from 'three';
import { lit } from './shading.js';
const CELL = 48;
export class Detail {
  constructor(scene, worker, wc, ql) {
    this.w = worker; this.scene = scene; this.cells = new Map(); this.busy = 0; [this.r0, this.r1] = [[26, 80], [44, 130], [62, 190], [84, 260]][ql]; this.max = ql > 1 ? 3 : 2;
    this.mat = lit(new T.MeshStandardMaterial({ roughness: .8, side: T.DoubleSide }), s => {
      s.uniforms.tWC = { value: wc };
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 col;varying vec3 vCo;varying float vK;varying vec2 vU;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvCo=col.rgb*col.rgb;vK=floor(col.a*255.+.5);vU=uv;');
      s.fragmentShader = s.fragmentShader.replace('#include <lights_pars_begin>', '#include <lights_pars_begin>\nvarying vec3 vCo;varying float vK;varying vec2 vU;uniform highp sampler2DArray tWC;float dR;float dM;')
        .replace('#include <map_fragment>', /* glsl */`
        { int k=int(vK+.5); if(k!=4&&opened(gWP,.6))discard; vec3 c=vCo; float px=length(fwidth(vU)); dR=.82; dM=0.; float dirt=fbm(gWP.xz*.7+gWP.y*.9);
          if(k==0){ c*=.74+.42*dirt; }
          else if(k==1){ dR=.06; }
          else if(k==2){ float b=step(fract(vU.x/.115),.26)+step(vU.y,.05)+step(.5,1.-abs(vU.y-.78)/.03); if(px>.045)b=step(h21(floor(gl_FragCoord.xy)),.34); if(b<.5)discard; dR=.45; }
          else if(k==7){ float b=step(fract(vU.x/.13),.17)+step(fract(vU.y/.36),.07); if(px>.05)b=step(h21(floor(gl_FragCoord.xy)),.26); if(b<.5)discard; dR=.35; dM=.5; }
          else if(k==8){ vec2 q=(vU-vec2(.25,.23))/.21; float r=length(q); c=r<1.?mix(vec3(.05),vec3(.42),step(.62,fract(r*5.))*(1.-smoothstep(.01,.03,px))+.25*smoothstep(.01,.03,px)):vec3(.60); dR=.5; }
          else if(k==3){ dR=.42; dM=.35; c*=.85+.3*dirt; }
          else if(k==4){ if(vU.x>1.01||vU.y>1.01)c=mix(c,vec3(.62,.59,.52),step(.5,fract(vU.x/.52))*step(.25,c.r+c.g+c.b)); c*=.82+.3*sin(vU.x*23.+vU.y*3.)*.3; dR=.95; }
          else if(k==5){ c=vCo.g>.5?texture(tWC,vec3(vU/2.4,8.)).rgb*1.5:texture(tWC,vec3(vU/2.4,9.)).rgb*vec3(.72,.78,.80); }
          else if(k==6){ c*=mix(.62,1.32,texture(tWC,vec3(vec2(vU.x,vU.y)/2.6,3.)).g*1.35)*(.82+.32*dirt); dR=.88; }
          diffuseColor.rgb=c; }`)
        .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(dR,dR*.7,uWet*step(.3,dR));').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=dM;');
    }, 'relief');
    this.dm = new T.MeshDepthMaterial({ side: T.DoubleSide }); this.dm.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 col;').replace('#include <begin_vertex>', '#include <begin_vertex>\n{float k=floor(col.a*255.+.5);if(k==2.||k==7.||k==8.)transformed=vec3(0.,-90.,0.);}'); }; this.dm.customProgramCacheKey = () => 'reliefd';
  }
  got({ cell: [i, j], lod, r }) {
    this.busy--; const k = i + '_' + j, c = this.cells.get(k); if (!c || c.want !== lod) { if (c) c.ask = -1; return; } if (c.m) { this.scene.remove(c.m); c.m.geometry.dispose(); c.m = null; } c.have = lod; c.ask = -1; if (!r) return;
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(r.p, 3)); g.setAttribute('normal', new T.BufferAttribute(r.n, 4, true)); g.setAttribute('col', new T.BufferAttribute(r.c, 4, true)); g.setAttribute('uv', new T.BufferAttribute(r.u, 2)); g.setIndex(new T.BufferAttribute(r.i, 1)); g.computeBoundingSphere();
    const m = c.m = new T.Mesh(g, this.mat); m.castShadow = m.receiveShadow = true; m.customDepthMaterial = this.dm; m.matrixAutoUpdate = false; m.layers.set(1); if (lod === 0) m.layers.enable(0); const n = r.i.length; m.onBeforeShadow = (R, o, C, sc) => { if (sc.right > (lod ? 100 : 100)) g.setDrawRange(0, 0); }; m.onAfterShadow = () => g.setDrawRange(0, n); this.scene.add(m);
  }
  update(x, z) {
    if (this.busy >= this.max) return; const R = Math.ceil(this.r1 / CELL), ci = Math.floor(x / CELL), cj = Math.floor(z / CELL), L = []; if (this.key === ci + '_' + cj + '_' + Math.round(x / 8) + '_' + Math.round(z / 8) && !this.pend) return; this.key = ci + '_' + cj + '_' + Math.round(x / 8) + '_' + Math.round(z / 8); this.pend = false;
    for (let i = ci - R; i <= ci + R; i++) for (let j = cj - R; j <= cj + R; j++) { const d = Math.hypot(Math.max(i * CELL - x, 0, x - (i + 1) * CELL), Math.max(j * CELL - z, 0, z - (j + 1) * CELL)); if (d > this.r1) continue; const k = i + '_' + j; let c = this.cells.get(k); const want = d < this.r0 ? 0 : c && c.want === 0 && d < this.r0 + 18 ? 0 : 1; if (!c) this.cells.set(k, c = { i, j, have: -1, ask: -1 }); c.want = want; if (c.have !== want && c.ask !== want) L.push([d, c]); }
    for (const [k, c] of this.cells) { const d = Math.hypot((c.i + .5) * CELL - x, (c.j + .5) * CELL - z); if (d > this.r1 + 90) { if (c.m) { this.scene.remove(c.m); c.m.geometry.dispose(); } this.cells.delete(k); } }
    L.sort((a, b) => a[0] - b[0]); for (const [, c] of L) { if (this.busy >= this.max) { this.pend = true; break; } this.busy++; c.ask = c.want; this.w.postMessage({ cell: [c.i, c.j], lod: c.want }); }
  }
  get idle() { return !this.busy && !this.pend; }
}
