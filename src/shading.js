// Global lighting model: patches three.js shader chunks so every material shares the same
// cascaded sun shadows, street-canyon ambient, height haze, night light map and wet reflections.
import * as T from 'three';
const C = T.ShaderChunk;
export const G = {
  uTime: { value: 0 }, uNight: { value: 0 }, uWet: { value: 0 }, uWind: { value: new T.Vector4() }, uSun: { value: new T.Vector3(1, .2, 0) }, uSunCol: { value: new T.Color() },
  uFog: { value: new T.Vector4(.00022, 160, .9, 0) }, uHaze: { value: new T.Color() }, uHazeSun: { value: new T.Color() }, uBounce: { value: new T.Color() }, uGlow: { value: new T.Color() },
  tVis: { value: null }, uVis: { value: new T.Vector4() }, tLocal: { value: null }, uLocal: { value: new T.Vector4(0, 0, 1 / 320, 0) },
  tCards: { value: null }, uRoomN: { value: 0 }, uRoomA: { value: [0, 1, 2, 3].map(() => new T.Vector4(0, 0, 0, 1)) }, uRoomB: { value: [0, 1, 2, 3].map(() => new T.Vector4(-1, 0, 0, 0)) },
  tRefl: { value: null }, uRefl: { value: new T.Vector4(0, 1, 1, 0) },
};
export const COMMON = /* glsl */`
uniform float uTime,uNight,uWet; uniform vec3 uSun,uSunCol,uHaze,uHazeSun,uBounce,uGlow; uniform vec4 uFog,uVis,uLocal,uRefl,uWind;
uniform sampler2D tVis,tLocal,tRefl; uniform float uRoomN; uniform vec4 uRoomA[4],uRoomB[4];
// shops whose front is opened up: inside() says a point is in the room, opened() that it is part of the wall taken away
float inside(vec3 p){if(uRoomN<.5)return 0.;for(int i=0;i<4;i++){vec4 b=uRoomB[i];if(b.x<0.)continue;vec2 d=p.xz-uRoomA[i].xy;float z=d.x*uRoomA[i].z+d.y*uRoomA[i].w,x=d.x*uRoomA[i].w-d.y*uRoomA[i].z;if(abs(x)<b.x+.06&&z<-.03&&z>-b.z-.1&&p.y<b.w+.05)return 1.;}return 0.;}
bool opened(vec3 p,float m){if(uRoomN<.5)return false;for(int i=0;i<4;i++){vec4 b=uRoomB[i];if(b.x<0.)continue;vec2 d=p.xz-uRoomA[i].xy;float z=d.x*uRoomA[i].z+d.y*uRoomA[i].w,x=d.x*uRoomA[i].w-d.y*uRoomA[i].z;if(abs(x)<b.x&&abs(z)<m&&p.y<b.y)return true;}return false;}
float h11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec2 h22(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return vn(p)*.5+vn(p*2.03+17.)*.27+vn(p*4.1+5.)*.15+vn(p*8.3)*.08;}
float skyVis(vec3 wp,vec3 n){
  vec3 s=texture2D(tVis,(wp.xz+n.xz*5.-uVis.xy)*uVis.zw).rgb; float roof=max(s.b*102.*1.25,22.);
  float v=mix(s.r,s.g,clamp(wp.y/15.,0.,1.)); return mix(v,1.,clamp((wp.y-15.)/(roof-15.),0.,1.));
}
vec3 localLight(vec3 wp,vec3 n){
  vec2 q=(wp.xz+n.xz*1.8-uLocal.xy)*uLocal.z+.5; vec2 e=smoothstep(vec2(0.),vec2(.12),q)*smoothstep(vec2(1.),vec2(.88),q);
  float up=clamp(wp.y-.6,0.,60.); float f=e.x*e.y;
  vec3 near=texture2D(tLocal,q).rgb*exp(-up/6.5)*(.72+.28*n.y); return mix(uGlow*exp(-up/11.),near+uGlow*.5*exp(-up/14.),f);
}
vec3 haze(vec3 c,vec3 wp){
  vec3 v=wp-cameraPosition; float d=length(v); vec3 r=v/max(d,1e-3); float H=uFog.y,k=r.y*d/H; float s=abs(k)<.001?d:d*(1.-exp(-k))/k;
  float o=uFog.x*exp(-max(cameraPosition.y,0.)/H)*s+uFog.w*d; float t=exp(-o); float m=max(dot(r,uSun),0.);
  vec3 a=uHaze+uHazeSun*(pow(m,5.)*.45+pow(m,40.)*.9); return mix(a,c,t);
}
`;
C.fog_pars_vertex = ''; C.fog_vertex = '';
C.fog_pars_fragment = COMMON + `
vec3 gWP; float gVis=1.; float gWetMirror=0.; vec3 gLocalN; float gSunMul=1.; float gLocalMul=1.;
float inBox(vec3 c,float m){vec2 q=abs(c.xy-.5);return 1.-smoothstep(.5-m,.5-m*.35,max(q.x,q.y));}
`;
C.fog_fragment = 'gl_FragColor.rgb=haze(gl_FragColor.rgb,gWP);';
// world position is available from the very start of the fragment program
C.clipping_planes_fragment = '\n#ifdef STANDARD\ngWP=cameraPosition+(-vViewPosition)*mat3(viewMatrix);\n#endif\n';
const dir = /#if \( NUM_DIR_LIGHTS > 0 \) && defined\( RE_Direct \)[\s\S]*?#pragma unroll_loop_end\s*#endif/;
if (!dir.test(C.lights_fragment_begin)) console.error('light chunk changed');
C.lights_fragment_begin = C.lights_fragment_begin.replace(dir, /* glsl */`
vec3 gWN=normalize(geometryNormal*mat3(viewMatrix));
gVis=skyVis(gWP,gWN);
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
  DirectionalLight directionalLight=directionalLights[0]; getDirectionalLightInfo(directionalLight,directLight);
  float sh=smoothstep(.42,.80,gVis);
  #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS >= 3
  if(dot(gWN,uSun)>-.35){
    #define SH(i) getShadow(directionalShadowMap[i],directionalLightShadows[i].shadowMapSize,1.,directionalLightShadows[i].shadowBias,directionalLightShadows[i].shadowRadius,vDirectionalShadowCoord[i])
    float a=inBox(vDirectionalShadowCoord[0].xyz,.08),b=inBox(vDirectionalShadowCoord[1].xyz,.08),c=inBox(vDirectionalShadowCoord[2].xyz,.10);
    if(a>=1.) sh=SH(0); else { float r=sh; if(b<1.&&c>0.) r=mix(sh,SH(2),c); if(b>0.) r=mix(r,SH(1),b); if(a>0.) r=mix(r,SH(0),a); sh=r; }
  }
  #endif
  if(uWind.w>.5){vec2 cq=(gWP.xz-uSun.xz*(gWP.y/max(uSun.y,.2)))*.0052-uTime*vec2(.052,.030);sh*=mix(.30,1.,smoothstep(.34,.60,vn(cq)*.68+vn(cq*2.7+7.)*.32));} // clouds racing over the street
  directLight.color*=sh*gSunMul; RE_Direct(directLight,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);
#endif`);
C.lights_fragment_maps = C.lights_fragment_maps + /* glsl */`
#if defined( RE_IndirectDiffuse )
  irradiance=irradiance*gVis+uBounce*(1.-gVis)*(1.1-.35*gWN.y);
  float rm=inside(gWP); irradiance=irradiance*(1.-rm*.55)+localLight(gWP,gWN)*gLocalMul*(1.-rm)+rm*vec3(1.,.83,.62)*mix(1.55,1.9,uNight)*(.72+.28*gWN.y);
#endif
#if defined( RE_IndirectSpecular )
  { vec3 rd=reflect(-geometryViewDir,geometryNormal)*mat3(viewMatrix); float hz=sqrt(max(1.-gVis,0.))*.9;   // below the roofline the reflection sees buildings, not sky
    float see=smoothstep(hz-.12-material.roughness*.5,hz+.12+material.roughness*.5,rd.y+.02); float dn=smoothstep(-.4,.15,rd.y);
    vec3 st=uBounce*.42*mix(.45,1.,dn)+localLight(gWP+vec3(rd.x,0.,rd.z)*6.,rd)*.22; if(material.roughness<.25){vec2 q=vec2(atan(rd.x,rd.z)*17.,(rd.y*22.+gWP.y*.05)); float b=h11(floor(q.x/5.)+3.); st*=(.55+.6*b)*mix(1.,.62,step(.32,fract(q.x))*step(.38,fract(q.y))*step(0.,rd.y));} radiance=mix(st,radiance,see);
    #ifdef USE_CLEARCOAT
    clearcoatRadiance=mix(st,clearcoatRadiance,see);
    #endif
    gWetMirror*=uRefl.x; if(gWetMirror>0.){
      vec2 uv=gl_FragCoord.xy*uRefl.yz; float dist=length(vViewPosition); vec2 off=geometryNormal.xy*vec2(.05,.10)*min(1.,6./dist+.12)*1.4;
      float sp=.006+material.roughness*.13; vec3 acc=vec3(0.); float ws=0.; float j=h21(gl_FragCoord.xy+fract(uTime)*61.);
      for(int i=0;i<7;i++){float t=(float(i)+j)/7.*2.-1.; float w=exp(-t*t*2.); vec2 q=vec2(1.-uv.x,uv.y); acc+=textureLod(tRefl,clamp(q+off*vec2(1.,1.)+vec2((h11(float(i)+j)-.5)*sp*.35,t*sp),.002,.998),1.+material.roughness*4.).rgb*w; ws+=w;}
      radiance=mix(radiance,acc/ws,gWetMirror);
    }
  }
#endif`;
const all = new Set();
/** Attach the shared uniforms to a material, with an optional extra shader edit. */
export function lit(m, edit, key = '') {
  all.add(m); m.fog = true;
  m.onBeforeCompile = s => { Object.assign(s.uniforms, G); edit && edit(s); };
  m.customProgramCacheKey = () => key; return m;
}
export const refreshMaterials = () => all.forEach(m => m.needsUpdate = true);
export function litTree(o, f) { o.traverse(c => { if (c.isMesh) { const L = Array.isArray(c.material) ? c.material : [c.material]; L.forEach(m => { if (!all.has(m)) { lit(m); f && f(m); } }); } }); return o; }
