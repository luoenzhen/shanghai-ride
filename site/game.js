var jp=0,Ku=1,Qp=2;var Mr=1,tm=2,Ma=3,Ki=0,bn=1,ae=2,br=0,ba=1,Eo=2,Ju=3,ju=4,vc=5;var wr=100,em=101,nm=102,im=103,sm=104,rm=200,Ro=201,am=202,om=203,Qu=204,tf=205,lm=206,cm=207,hm=208,um=209,fm=210,dm=211,pm=212,mm=213,gm=214,Zl=0,Kl=1,Jl=2,sa=3,jl=4,Ql=5,tc=6,ec=7,ef=0,xm=1,vm=2,fi=0,nf=1,sf=2,rf=3,af=4,of=5,lf=6,cf=7,zu="attached",ym="detached",hf=300,Es=301,$s=302,Sr=303,Co=304,Ei=1e3,Gn=1001,ra=1002,Ge=1003,wa=1004;var Po=1005;var Oe=1006,yc=1007;var mn=1008;var $n=1009,uf=1010,ff=1011,Sa=1012,_c=1013,ii=1014,_n=1015,rn=1016,Mc=1017,bc=1018,Tr=1020,df=35902,pf=35899,mf=1021,gf=1022,hn=1023,qi=1026,Ji=1027,wc=1028,Sc=1029,Zs=1030,Tc=1031;var Ac=1033,Io=33776,Lo=33777,No=33778,Do=33779,Ec=35840,Rc=35841,Cc=35842,Pc=35843,Ic=36196,Lc=37492,Nc=37496,Dc=37488,Uc=37489,Uo=37490,Fc=37491,Oc=37808,zc=37809,Bc=37810,kc=37811,Gc=37812,Vc=37813,Hc=37814,Wc=37815,qc=37816,Xc=37817,Yc=37818,$c=37819,Zc=37820,Kc=37821,Jc=36492,jc=36494,Qc=36495,th=36283,eh=36284,Fo=36285,nh=36286;var dr=2300,pr=2301,Yl=2302,Bu=2303,ku=2400,Gu=2401,Vu=2402,_m=2500;var xf=0,Oo=1,Ta=2,Mm=3200;var ih=0,bm=1,di="",Ae="srgb",Vn="srgb-linear",so="linear",Ee="srgb";var $l=7680;var wm=519,Sm=512,Tm=513,Am=514,vf=515,Em=516,Rm=517,yf=518,_f=519,Mf=35044,ji=35048;var bf="300 es",li=2e3,aa=2001;function Sg(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}var Tg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Tg.Float16Array=Float16Array);function Ag(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function oa(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Cm(){let r=oa("canvas");return r.style.display="block",r}var cp={},la=null;function ro(...r){let t="THREE."+r.shift();la?la("log",t,...r):console.log(t,...r)}function Pm(r){let t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=r[1];e&&e.isStackTrace?r[0]+=" "+e.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function kt(...r){r=Pm(r);let t="THREE."+r.shift();if(la)la("warn",t,...r);else{let e=r[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...r)}}function Jt(...r){r=Pm(r);let t="THREE."+r.shift();if(la)la("error",t,...r);else{let e=r[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...r)}}function ci(...r){let t=r.join(" ");t in cp||(cp[t]=!0,kt(...r))}function Im(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var Lm={[Zl]:Zl,[Jl]:tc,[jl]:jl,[sa]:Ql,[Kl]:Kl,[tc]:Jl,[ec]:ec,[Ql]:sa},Xi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,t);t.target=null}}},Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hp=1234567,no=Math.PI/180,mr=180/Math.PI;function Qi(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Tn[r&255]+Tn[r>>8&255]+Tn[r>>16&255]+Tn[r>>24&255]+"-"+Tn[t&255]+Tn[t>>8&255]+"-"+Tn[t>>16&15|64]+Tn[t>>24&255]+"-"+Tn[e&63|128]+Tn[e>>8&255]+"-"+Tn[e>>16&255]+Tn[e>>24&255]+Tn[n&255]+Tn[n>>8&255]+Tn[n>>16&255]+Tn[n>>24&255]).toLowerCase()}function fe(r,t,e){return Math.max(t,Math.min(e,r))}function wf(r,t){return(r%t+t)%t}function Eg(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function Rg(r,t,e){return r!==t?(e-r)/(t-r):0}function io(r,t,e){return(1-e)*r+e*t}function Cg(r,t,e,n){return io(r,t,1-Math.exp(-e*n))}function Pg(r,t=1){return t-Math.abs(wf(r,t*2)-t)}function Ig(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function Lg(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function Ng(r,t){return r+Math.floor(Math.random()*(t-r+1))}function Dg(r,t){return r+Math.random()*(t-r)}function Ug(r){return r*(.5-Math.random())}function Fg(r){r!==void 0&&(hp=r);let t=hp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Og(r){return r*no}function zg(r){return r*mr}function Bg(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function kg(r){return Math.pow(2,Math.ceil(Math.log2(r)))}function zo(r){return Math.pow(2,Math.floor(Math.log2(r)))}function Gg(r,t,e,n,i){let s=Math.cos,a=Math.sin,l=s(e/2),o=a(e/2),h=s((t+n)/2),c=a((t+n)/2),f=s((t-n)/2),u=a((t-n)/2),d=s((n-t)/2),p=a((n-t)/2);switch(i){case"XYX":r.set(l*c,o*f,o*u,l*h);break;case"YZY":r.set(o*u,l*c,o*f,l*h);break;case"ZXZ":r.set(o*f,o*u,l*c,l*h);break;case"XZX":r.set(l*c,o*p,o*d,l*h);break;case"YXY":r.set(o*d,l*c,o*p,l*h);break;case"ZYZ":r.set(o*p,o*d,l*c,l*h);break;default:kt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function sh(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Sf(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=sh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/e,-1)}function Tf(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=sh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*e)}var rh={DEG2RAD:no,RAD2DEG:mr,generateUUID:Qi,clamp:fe,euclideanModulo:wf,mapLinear:Eg,inverseLerp:Rg,lerp:io,damp:Cg,pingpong:Pg,smoothstep:Ig,smootherstep:Lg,randInt:Ng,randFloat:Dg,randFloatSpread:Ug,seededRandom:Fg,degToRad:Og,radToDeg:zg,isPowerOfTwo:Bg,ceilPowerOfTwo:kg,floorPowerOfTwo:zo,setQuaternionFromProperEuler:Gg,normalize:Tf,denormalize:Sf},Ht=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*i+t.x,this.y=s*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},de=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,a,l){let o=n[i+0],h=n[i+1],c=n[i+2],f=n[i+3],u=s[a+0],d=s[a+1],p=s[a+2],x=s[a+3];if(f!==x||o!==u||h!==d||c!==p){let m=o*u+h*d+c*p+f*x;m<0&&(u=-u,d=-d,p=-p,x=-x,m=-m);let g=1-l;if(m<.9995){let v=Math.acos(m),_=Math.sin(v);g=Math.sin(g*v)/_,l=Math.sin(l*v)/_,o=o*g+u*l,h=h*g+d*l,c=c*g+p*l,f=f*g+x*l}else{o=o*g+u*l,h=h*g+d*l,c=c*g+p*l,f=f*g+x*l;let v=1/Math.sqrt(o*o+h*h+c*c+f*f);o*=v,h*=v,c*=v,f*=v}}t[e]=o,t[e+1]=h,t[e+2]=c,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,s,a){let l=n[i],o=n[i+1],h=n[i+2],c=n[i+3],f=s[a],u=s[a+1],d=s[a+2],p=s[a+3];return t[e]=l*p+c*f+o*d-h*u,t[e+1]=o*p+c*u+h*f-l*d,t[e+2]=h*p+c*d+l*u-o*f,t[e+3]=c*p-l*f-o*u-h*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,a=t._order,l=Math.cos,o=Math.sin,h=l(n/2),c=l(i/2),f=l(s/2),u=o(n/2),d=o(i/2),p=o(s/2);switch(a){case"XYZ":this._x=u*c*f+h*d*p,this._y=h*d*f-u*c*p,this._z=h*c*p+u*d*f,this._w=h*c*f-u*d*p;break;case"YXZ":this._x=u*c*f+h*d*p,this._y=h*d*f-u*c*p,this._z=h*c*p-u*d*f,this._w=h*c*f+u*d*p;break;case"ZXY":this._x=u*c*f-h*d*p,this._y=h*d*f+u*c*p,this._z=h*c*p+u*d*f,this._w=h*c*f-u*d*p;break;case"ZYX":this._x=u*c*f-h*d*p,this._y=h*d*f+u*c*p,this._z=h*c*p-u*d*f,this._w=h*c*f+u*d*p;break;case"YZX":this._x=u*c*f+h*d*p,this._y=h*d*f+u*c*p,this._z=h*c*p-u*d*f,this._w=h*c*f-u*d*p;break;case"XZY":this._x=u*c*f-h*d*p,this._y=h*d*f-u*c*p,this._z=h*c*p+u*d*f,this._w=h*c*f+u*d*p;break;default:kt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],a=e[1],l=e[5],o=e[9],h=e[2],c=e[6],f=e[10],u=n+l+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(c-o)*d,this._y=(s-h)*d,this._z=(a-i)*d}else if(n>l&&n>f){let d=2*Math.sqrt(1+n-l-f);this._w=(c-o)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(s+h)/d}else if(l>f){let d=2*Math.sqrt(1+l-n-f);this._w=(s-h)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(o+c)/d}else{let d=2*Math.sqrt(1+f-n-l);this._w=(a-i)/d,this._x=(s+h)/d,this._y=(o+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,a=t._w,l=e._x,o=e._y,h=e._z,c=e._w;return this._x=n*c+a*l+i*h-s*o,this._y=i*c+a*o+s*l-n*h,this._z=s*c+a*h+n*o-i*l,this._w=a*c-n*l-i*o-s*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,s=t._z,a=t._w,l=this.dot(t);l<0&&(n=-n,i=-i,s=-s,a=-a,l=-l);let o=1-e;if(l<.9995){let h=Math.acos(l),c=Math.sin(h);o=Math.sin(o*h)/c,e=Math.sin(e*h)/c,this._x=this._x*o+n*e,this._y=this._y*o+i*e,this._z=this._z*o+s*e,this._w=this._w*o+a*e,this._onChangeCallback()}else this._x=this._x*o+n*e,this._y=this._y*o+i*e,this._z=this._z*o+s*e,this._w=this._w*o+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(up.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(up.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,a=t.y,l=t.z,o=t.w,h=2*(a*i-l*n),c=2*(l*e-s*i),f=2*(s*n-a*e);return this.x=e+o*h+a*f-l*c,this.y=n+o*c+l*h-s*f,this.z=i+o*f+s*c-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,a=e.x,l=e.y,o=e.z;return this.x=i*o-s*l,this.y=s*a-n*o,this.z=n*l-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return fu.copy(this).projectOnVector(t),this.sub(fu)}reflect(t){return this.sub(fu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fu=new k,up=new de,te=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,s,a,l,o,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,l,o,h)}set(t,e,n,i,s,a,l,o,h){let c=this.elements;return c[0]=t,c[1]=i,c[2]=l,c[3]=e,c[4]=s,c[5]=o,c[6]=n,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,a=n[0],l=n[3],o=n[6],h=n[1],c=n[4],f=n[7],u=n[2],d=n[5],p=n[8],x=i[0],m=i[3],g=i[6],v=i[1],_=i[4],M=i[7],w=i[2],b=i[5],y=i[8];return s[0]=a*x+l*v+o*w,s[3]=a*m+l*_+o*b,s[6]=a*g+l*M+o*y,s[1]=h*x+c*v+f*w,s[4]=h*m+c*_+f*b,s[7]=h*g+c*M+f*y,s[2]=u*x+d*v+p*w,s[5]=u*m+d*_+p*b,s[8]=u*g+d*M+p*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],l=t[5],o=t[6],h=t[7],c=t[8];return e*a*c-e*l*h-n*s*c+n*l*o+i*s*h-i*a*o}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],l=t[5],o=t[6],h=t[7],c=t[8],f=c*a-l*h,u=l*o-c*s,d=h*s-a*o,p=e*f+n*u+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=f*x,t[1]=(i*h-c*n)*x,t[2]=(l*n-i*a)*x,t[3]=u*x,t[4]=(c*e-i*o)*x,t[5]=(i*s-l*e)*x,t[6]=d*x,t[7]=(n*o-h*e)*x,t[8]=(a*e-n*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,a,l){let o=Math.cos(s),h=Math.sin(s);return this.set(n*o,n*h,-n*(o*a+h*l)+a+t,-i*h,i*o,-i*(-h*a+o*l)+l+e,0,0,1),this}scale(t,e){return ci("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(du.makeScale(t,e)),this}rotate(t){return ci("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(du.makeRotation(-t)),this}translate(t,e){return ci("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(du.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},du=new te,fp=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dp=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vg(){let r={enabled:!0,workingColorSpace:Vn,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Ee&&(i.r=_s(i.r),i.g=_s(i.g),i.b=_s(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ee&&(i.r=ia(i.r),i.g=ia(i.g),i.b=ia(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===di?so:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Vn]:{primaries:t,whitePoint:n,transfer:so,toXYZ:fp,fromXYZ:dp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ae},outputColorSpaceConfig:{drawingBufferColorSpace:Ae}},[Ae]:{primaries:t,whitePoint:n,transfer:Ee,toXYZ:fp,fromXYZ:dp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ae}}}),r}var ue=Vg();function _s(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ia(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Hr,nc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Hr===void 0&&(Hr=oa("canvas")),Hr.width=t.width,Hr.height=t.height;let i=Hr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Hr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=oa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=_s(s[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(_s(e[n]/255)*255):e[n]=_s(e[n]);return{data:e,width:t.width,height:t.height}}else return kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Hg=0,ca=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Hg++}),this.uuid=Qi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,l=i.length;a<l;a++)i[a].isDataTexture?s.push(pu(i[a].image)):s.push(pu(i[a]))}else s=pu(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function pu(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?nc.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(kt("Texture: Unable to serialize Texture."),{})}var Wg=0,mu=new k,sn=class r extends Xi{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=Gn,i=Gn,s=Oe,a=mn,l=hn,o=$n,h=r.DEFAULT_ANISOTROPY,c=di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wg++}),this.uuid=Qi(),this.name="",this.source=new ca(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=h,this.format=l,this.internalFormat=null,this.type=o,this.offset=new Ht(0,0),this.repeat=new Ht(1,1),this.center=new Ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(mu).x}get height(){return this.source.getSize(mu).y}get depth(){return this.source.getSize(mu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){kt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==hf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ei:t.x=t.x-Math.floor(t.x);break;case Gn:t.x=t.x<0?0:1;break;case ra:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ei:t.y=t.y-Math.floor(t.y);break;case Gn:t.y=t.y<0?0:1;break;case ra:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=hf;sn.DEFAULT_ANISOTROPY=1;var pe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=fe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,o=t.elements,h=o[0],c=o[4],f=o[8],u=o[1],d=o[5],p=o[9],x=o[2],m=o[6],g=o[10];if(Math.abs(c-u)<.01&&Math.abs(f-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(c+u)<.1&&Math.abs(f+x)<.1&&Math.abs(p+m)<.1&&Math.abs(h+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(h+1)/2,M=(d+1)/2,w=(g+1)/2,b=(c+u)/4,y=(f+x)/4,S=(p+m)/4;return _>M&&_>w?_<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(_),i=b/n,s=y/n):M>w?M<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(M),n=b/i,s=S/i):w<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(w),n=y/s,i=S/s),this.set(n,i,s,e),this}let v=Math.sqrt((m-p)*(m-p)+(f-x)*(f-x)+(u-c)*(u-c));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(f-x)/v,this.z=(u-c)/v,this.w=Math.acos((h+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this.w=fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this.w=fe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ic=class extends Xi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Oe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new sn({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Oe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++){let l=this.textures[s],o=l.images?l.images[0]:l.image;o.width=t,o.height=e,o.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new ca(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},je=class extends ic{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},gr=class extends sn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var sc=class extends sn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Rt=class r{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,s,a,l,o,h,c,f,u,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,l,o,h,c,f,u,d,p,x,m)}set(t,e,n,i,s,a,l,o,h,c,f,u,d,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=s,g[5]=a,g[9]=l,g[13]=o,g[2]=h,g[6]=c,g[10]=f,g[14]=u,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Wr.setFromMatrixColumn(t,0).length(),s=1/Wr.setFromMatrixColumn(t,1).length(),a=1/Wr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,a=Math.cos(n),l=Math.sin(n),o=Math.cos(i),h=Math.sin(i),c=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){let u=a*c,d=a*f,p=l*c,x=l*f;e[0]=o*c,e[4]=-o*f,e[8]=h,e[1]=d+p*h,e[5]=u-x*h,e[9]=-l*o,e[2]=x-u*h,e[6]=p+d*h,e[10]=a*o}else if(t.order==="YXZ"){let u=o*c,d=o*f,p=h*c,x=h*f;e[0]=u+x*l,e[4]=p*l-d,e[8]=a*h,e[1]=a*f,e[5]=a*c,e[9]=-l,e[2]=d*l-p,e[6]=x+u*l,e[10]=a*o}else if(t.order==="ZXY"){let u=o*c,d=o*f,p=h*c,x=h*f;e[0]=u-x*l,e[4]=-a*f,e[8]=p+d*l,e[1]=d+p*l,e[5]=a*c,e[9]=x-u*l,e[2]=-a*h,e[6]=l,e[10]=a*o}else if(t.order==="ZYX"){let u=a*c,d=a*f,p=l*c,x=l*f;e[0]=o*c,e[4]=p*h-d,e[8]=u*h+x,e[1]=o*f,e[5]=x*h+u,e[9]=d*h-p,e[2]=-h,e[6]=l*o,e[10]=a*o}else if(t.order==="YZX"){let u=a*o,d=a*h,p=l*o,x=l*h;e[0]=o*c,e[4]=x-u*f,e[8]=p*f+d,e[1]=f,e[5]=a*c,e[9]=-l*c,e[2]=-h*c,e[6]=d*f+p,e[10]=u-x*f}else if(t.order==="XZY"){let u=a*o,d=a*h,p=l*o,x=l*h;e[0]=o*c,e[4]=-f,e[8]=h*c,e[1]=u*f+x,e[5]=a*c,e[9]=d*f-p,e[2]=p*f-d,e[6]=l*c,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(qg,t,Xg)}lookAt(t,e,n){let i=this.elements;return Qn.subVectors(t,e),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),ks.crossVectors(n,Qn),ks.lengthSq()===0&&(Math.abs(n.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),ks.crossVectors(n,Qn)),ks.normalize(),xl.crossVectors(Qn,ks),i[0]=ks.x,i[4]=xl.x,i[8]=Qn.x,i[1]=ks.y,i[5]=xl.y,i[9]=Qn.y,i[2]=ks.z,i[6]=xl.z,i[10]=Qn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,a=n[0],l=n[4],o=n[8],h=n[12],c=n[1],f=n[5],u=n[9],d=n[13],p=n[2],x=n[6],m=n[10],g=n[14],v=n[3],_=n[7],M=n[11],w=n[15],b=i[0],y=i[4],S=i[8],I=i[12],R=i[1],U=i[5],O=i[9],T=i[13],P=i[2],N=i[6],E=i[10],C=i[14],A=i[3],F=i[7],z=i[11],V=i[15];return s[0]=a*b+l*R+o*P+h*A,s[4]=a*y+l*U+o*N+h*F,s[8]=a*S+l*O+o*E+h*z,s[12]=a*I+l*T+o*C+h*V,s[1]=c*b+f*R+u*P+d*A,s[5]=c*y+f*U+u*N+d*F,s[9]=c*S+f*O+u*E+d*z,s[13]=c*I+f*T+u*C+d*V,s[2]=p*b+x*R+m*P+g*A,s[6]=p*y+x*U+m*N+g*F,s[10]=p*S+x*O+m*E+g*z,s[14]=p*I+x*T+m*C+g*V,s[3]=v*b+_*R+M*P+w*A,s[7]=v*y+_*U+M*N+w*F,s[11]=v*S+_*O+M*E+w*z,s[15]=v*I+_*T+M*C+w*V,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],a=t[1],l=t[5],o=t[9],h=t[13],c=t[2],f=t[6],u=t[10],d=t[14],p=t[3],x=t[7],m=t[11],g=t[15],v=o*d-h*u,_=l*d-h*f,M=l*u-o*f,w=a*d-h*c,b=a*u-o*c,y=a*f-l*c;return e*(x*v-m*_+g*M)-n*(p*v-m*w+g*b)+i*(p*_-x*w+g*y)-s*(p*M-x*b+m*y)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],a=t[5],l=t[9],o=t[2],h=t[6],c=t[10];return e*(a*c-l*h)-n*(s*c-l*o)+i*(s*h-a*o)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],l=t[5],o=t[6],h=t[7],c=t[8],f=t[9],u=t[10],d=t[11],p=t[12],x=t[13],m=t[14],g=t[15],v=e*l-n*a,_=e*o-i*a,M=e*h-s*a,w=n*o-i*l,b=n*h-s*l,y=i*h-s*o,S=c*x-f*p,I=c*m-u*p,R=c*g-d*p,U=f*m-u*x,O=f*g-d*x,T=u*g-d*m,P=v*T-_*O+M*U+w*R-b*I+y*S;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/P;return t[0]=(l*T-o*O+h*U)*N,t[1]=(i*O-n*T-s*U)*N,t[2]=(x*y-m*b+g*w)*N,t[3]=(u*b-f*y-d*w)*N,t[4]=(o*R-a*T-h*I)*N,t[5]=(e*T-i*R+s*I)*N,t[6]=(m*M-p*y-g*_)*N,t[7]=(c*y-u*M+d*_)*N,t[8]=(a*O-l*R+h*S)*N,t[9]=(n*R-e*O-s*S)*N,t[10]=(p*b-x*M+g*v)*N,t[11]=(f*M-c*b-d*v)*N,t[12]=(l*I-a*U-o*S)*N,t[13]=(e*U-n*I+i*S)*N,t[14]=(x*_-p*w-m*v)*N,t[15]=(c*w-f*_+u*v)*N,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,a=t.x,l=t.y,o=t.z,h=s*a,c=s*l;return this.set(h*a+n,h*l-i*o,h*o+i*l,0,h*l+i*o,c*l+n,c*o-i*a,0,h*o-i*l,c*o+i*a,s*o*o+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,a){return this.set(1,n,s,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,a=e._y,l=e._z,o=e._w,h=s+s,c=a+a,f=l+l,u=s*h,d=s*c,p=s*f,x=a*c,m=a*f,g=l*f,v=o*h,_=o*c,M=o*f,w=n.x,b=n.y,y=n.z;return i[0]=(1-(x+g))*w,i[1]=(d+M)*w,i[2]=(p-_)*w,i[3]=0,i[4]=(d-M)*b,i[5]=(1-(u+g))*b,i[6]=(m+v)*b,i[7]=0,i[8]=(p+_)*y,i[9]=(m-v)*y,i[10]=(1-(u+x))*y,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let a=Wr.set(i[0],i[1],i[2]).length(),l=Wr.set(i[4],i[5],i[6]).length(),o=Wr.set(i[8],i[9],i[10]).length();s<0&&(a=-a),bi.copy(this);let h=1/a,c=1/l,f=1/o;return bi.elements[0]*=h,bi.elements[1]*=h,bi.elements[2]*=h,bi.elements[4]*=c,bi.elements[5]*=c,bi.elements[6]*=c,bi.elements[8]*=f,bi.elements[9]*=f,bi.elements[10]*=f,e.setFromRotationMatrix(bi),n.x=a,n.y=l,n.z=o,this}makePerspective(t,e,n,i,s,a,l=li,o=!1){let h=this.elements,c=2*s/(e-t),f=2*s/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i),p,x;if(o)p=s/(a-s),x=a*s/(a-s);else if(l===li)p=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(l===aa)p=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return h[0]=c,h[4]=0,h[8]=u,h[12]=0,h[1]=0,h[5]=f,h[9]=d,h[13]=0,h[2]=0,h[6]=0,h[10]=p,h[14]=x,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,i,s,a,l=li,o=!1){let h=this.elements,c=2/(e-t),f=2/(n-i),u=-(e+t)/(e-t),d=-(n+i)/(n-i),p,x;if(o)p=1/(a-s),x=a/(a-s);else if(l===li)p=-2/(a-s),x=-(a+s)/(a-s);else if(l===aa)p=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return h[0]=c,h[4]=0,h[8]=0,h[12]=u,h[1]=0,h[5]=f,h[9]=0,h[13]=d,h[2]=0,h[6]=0,h[10]=p,h[14]=x,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Wr=new k,bi=new Rt,qg=new k(0,0,0),Xg=new k(1,1,1),ks=new k,xl=new k,Qn=new k,pp=new Rt,mp=new de,Hn=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],a=i[4],l=i[8],o=i[1],h=i[5],c=i[9],f=i[2],u=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(l,d),this._z=Math.atan2(o,h)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(fe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(o,s));break;case"ZYX":this._y=Math.asin(-fe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(o,s)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(l,d));break;case"XZY":this._z=Math.asin(-fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(l,s)):(this._x=Math.atan2(-c,d),this._y=0);break;default:kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return pp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pp,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mp.setFromEuler(this),this.setFromQuaternion(mp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hn.DEFAULT_ORDER="XYZ";var ao=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Yg=0,gp=new k,qr=new de,ds=new Rt,vl=new k,Xa=new k,$g=new k,Zg=new de,xp=new k(1,0,0),vp=new k(0,1,0),yp=new k(0,0,1),_p={type:"added"},Kg={type:"removed"},Xr={type:"childadded",child:null},gu={type:"childremoved",child:null},xu=!0,vu=!0,Qe=class r extends Xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yg++}),this.uuid=Qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new k,e=new Hn,n=new de,i=new k(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Rt},normalMatrix:{value:new te}}),this.matrix=new Rt,this.matrixWorld=new Rt,this.matrixAutoUpdate=xu,this.matrixWorldAutoUpdate=vu,this.matrixWorldNeedsUpdate=!1,this.layers=new ao,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return qr.setFromAxisAngle(t,e),this.quaternion.multiply(qr),this}rotateOnWorldAxis(t,e){return qr.setFromAxisAngle(t,e),this.quaternion.premultiply(qr),this}rotateX(t){return this.rotateOnAxis(xp,t)}rotateY(t){return this.rotateOnAxis(vp,t)}rotateZ(t){return this.rotateOnAxis(yp,t)}translateOnAxis(t,e){return gp.copy(t).applyQuaternion(this.quaternion),this.position.add(gp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xp,t)}translateY(t){return this.translateOnAxis(vp,t)}translateZ(t){return this.translateOnAxis(yp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ds.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?vl.copy(t):vl.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Xa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ds.lookAt(Xa,vl,this.up):ds.lookAt(vl,Xa,this.up),this.quaternion.setFromRotationMatrix(ds),i&&(ds.extractRotation(i.matrixWorld),qr.setFromRotationMatrix(ds),this.quaternion.premultiply(qr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_p),Xr.child=t,this.dispatchEvent(Xr),Xr.child=null):Jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Kg),gu.child=t,this.dispatchEvent(gu),gu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ds.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ds.multiply(t.parent.matrixWorld)),t.applyMatrix4(ds),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_p),Xr.child=t,this.dispatchEvent(Xr),Xr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xa,t,$g),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xa,Zg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let a=0,l=s.length;a<l;a++)s[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(l=>({...l})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(t)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let h=0,c=o.length;h<c;h++){let f=o[h];s(t.shapes,f)}else s(t.shapes,o)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,h=this.material.length;o<h;o++)l.push(s(t.materials,this.material[o]));i.material=l}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let l=0;l<this.children.length;l++)i.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];i.animations.push(s(t.animations,o))}}if(e){let l=a(t.geometries),o=a(t.materials),h=a(t.textures),c=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),p=a(t.nodes);l.length>0&&(n.geometries=l),o.length>0&&(n.materials=o),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(l){let o=[];for(let h in l){let c=l[h];delete c.metadata,o.push(c)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),xu}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),xu=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),vu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),vu=t}};Qe.DEFAULT_UP=new k(0,1,0);var Je=class extends Qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Jg={type:"move"},ha=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,a=null,l=this._targetRay,o=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(h,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let c=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],u=c.position.distanceTo(f.position),d=.02,p=.005;h.inputState.pinching&&u>d+p?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&u<=d-p&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else o!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(l.matrix.fromArray(i.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,i.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(i.linearVelocity)):l.hasLinearVelocity=!1,i.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(i.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Jg)))}return l!==null&&(l.visible=i!==null),o!==null&&(o.visible=s!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Je;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Nm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},lr={h:0,s:0,l:0};function yu(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var Ut=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ae){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ue.workingColorSpace){if(t=wf(t,1),e=fe(e,0,1),n=fe(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=yu(a,s,t+1/3),this.g=yu(a,s,t),this.b=yu(a,s,t-1/3)}return ue.colorSpaceToWorking(this,i),this}setStyle(t,e=Ae){function n(s){s!==void 0&&parseFloat(s)<1&&kt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=i[1],l=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:kt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ae){let n=Nm[t.toLowerCase()];return n!==void 0?this.setHex(n,e):kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_s(t.r),this.g=_s(t.g),this.b=_s(t.b),this}copyLinearToSRGB(t){return this.r=ia(t.r),this.g=ia(t.g),this.b=ia(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ae){return ue.workingToColorSpace(An.copy(this),t),Math.round(fe(An.r*255,0,255))*65536+Math.round(fe(An.g*255,0,255))*256+Math.round(fe(An.b*255,0,255))}getHexString(t=Ae){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(An.copy(this),e);let n=An.r,i=An.g,s=An.b,a=Math.max(n,i,s),l=Math.min(n,i,s),o,h,c=(l+a)/2;if(l===a)o=0,h=0;else{let f=a-l;switch(h=c<=.5?f/(a+l):f/(2-a-l),a){case n:o=(i-s)/f+(i<s?6:0);break;case i:o=(s-n)/f+2;break;case s:o=(n-i)/f+4;break}o/=6}return t.h=o,t.s=h,t.l=c,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(An.copy(this),e),t.r=An.r,t.g=An.g,t.b=An.b,t}getStyle(t=Ae){ue.workingToColorSpace(An.copy(this),t);let e=An.r,n=An.g,i=An.b;return t!==Ae?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(wi),this.setHSL(wi.h+t,wi.s+e,wi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(wi),t.getHSL(lr),wi.s===0&&(wi.h=lr.h),lr.s===0&&(lr.h=wi.h);let n=io(wi.h,lr.h,e),i=io(wi.s,lr.s,e),s=io(wi.l,lr.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},An=new Ut;Ut.NAMES=Nm;var oo=class r{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ut(t),this.near=e,this.far=n}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ms=class extends Qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Si=new k,ps=new k,_u=new k,ms=new k,Yr=new k,$r=new k,Mp=new k,Mu=new k,bu=new k,wu=new k,Su=new pe,Tu=new pe,Au=new pe,lo=class r{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Si.subVectors(t,e),i.cross(Si);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Si.subVectors(i,e),ps.subVectors(n,e),_u.subVectors(t,e);let a=Si.dot(Si),l=Si.dot(ps),o=Si.dot(_u),h=ps.dot(ps),c=ps.dot(_u),f=a*h-l*l;if(f===0)return s.set(0,0,0),null;let u=1/f,d=(h*o-l*c)*u,p=(a*c-l*o)*u;return s.set(1-d-p,p,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ms)===null?!1:ms.x>=0&&ms.y>=0&&ms.x+ms.y<=1}static getInterpolation(t,e,n,i,s,a,l,o){return this.getBarycoord(t,e,n,i,ms)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(s,ms.x),o.addScaledVector(a,ms.y),o.addScaledVector(l,ms.z),o)}static getInterpolatedAttribute(t,e,n,i,s,a){return Su.setScalar(0),Tu.setScalar(0),Au.setScalar(0),Su.fromBufferAttribute(t,e),Tu.fromBufferAttribute(t,n),Au.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Su,s.x),a.addScaledVector(Tu,s.y),a.addScaledVector(Au,s.z),a}static isFrontFacing(t,e,n,i){return Si.subVectors(n,e),ps.subVectors(t,e),Si.cross(ps).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Si.subVectors(this.c,this.b),ps.subVectors(this.a,this.b),Si.cross(ps).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,a,l;Yr.subVectors(i,n),$r.subVectors(s,n),Mu.subVectors(t,n);let o=Yr.dot(Mu),h=$r.dot(Mu);if(o<=0&&h<=0)return e.copy(n);bu.subVectors(t,i);let c=Yr.dot(bu),f=$r.dot(bu);if(c>=0&&f<=c)return e.copy(i);let u=o*f-c*h;if(u<=0&&o>=0&&c<=0&&o-c>0)return a=o/(o-c),e.copy(n).addScaledVector(Yr,a);wu.subVectors(t,s);let d=Yr.dot(wu),p=$r.dot(wu);if(p>=0&&d<=p)return e.copy(s);let x=d*h-o*p;if(x<=0&&h>=0&&p<=0)return l=h/(h-p),e.copy(n).addScaledVector($r,l);let m=c*p-d*f;if(m<=0&&f-c>=0&&d-p>=0)return Mp.subVectors(s,i),l=(f-c)/(f-c+(d-p)),e.copy(i).addScaledVector(Mp,l);let g=1/(m+x+u);return a=x*g,l=u*g,e.copy(n).addScaledVector(Yr,a).addScaledVector($r,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ei=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ti.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ti.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ti.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=s.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,Ti):Ti.fromBufferAttribute(s,a),Ti.applyMatrix4(t.matrixWorld),this.expandByPoint(Ti);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),yl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),yl.copy(n.boundingBox)),yl.applyMatrix4(t.matrixWorld),this.union(yl)}let i=t.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ti),Ti.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ya),_l.subVectors(this.max,Ya),Zr.subVectors(t.a,Ya),Kr.subVectors(t.b,Ya),Jr.subVectors(t.c,Ya),!Eu(jg,Zr,Kr,Jr,_l)))return!1;Gs.subVectors(Kr,Zr),Vs.subVectors(Jr,Kr),cr.subVectors(Zr,Jr);let e=[0,-Gs.z,Gs.y,0,-Vs.z,Vs.y,0,-cr.z,cr.y,Gs.z,0,-Gs.x,Vs.z,0,-Vs.x,cr.z,0,-cr.x,-Gs.y,Gs.x,0,-Vs.y,Vs.x,0,-cr.y,cr.x,0];return Eu(e,Zr,Kr,Jr,_l)?(Ml.crossVectors(Gs,Vs),e=[Ml.x,Ml.y,Ml.z],Eu(e,Zr,Kr,Jr,_l)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ti).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ti).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},gs=[new k,new k,new k,new k,new k,new k,new k,new k],Ti=new k,yl=new ei,Zr=new k,Kr=new k,Jr=new k,Gs=new k,Vs=new k,cr=new k,Ya=new k,_l=new k,Ml=new k,hr=new k,jg=[1,0,0,0,1,0,0,0,1];function Eu(r,t,e,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){hr.fromArray(r,s);let l=i.x*Math.abs(hr.x)+i.y*Math.abs(hr.y)+i.z*Math.abs(hr.z),o=t.dot(hr),h=e.dot(hr),c=n.dot(hr);if(Math.max(-Math.max(o,h,c),Math.min(o,h,c))>l)return!1}return!0}var on=new k,bl=new Ht,Qg=0,Yt=class extends Xi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Mf,this.updateRanges=[],this.gpuType=_n,this.version=0,this._normalizationScale=t!==void 0?sh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)bl.fromBufferAttribute(this,e),bl.applyMatrix3(t),this.setXY(e,bl.x,bl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix3(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix4(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyNormalMatrix(t),this.setXYZ(e,on.x,on.y,on.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.transformDirection(t),this.setXYZ(e,on.x,on.y,on.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Sf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Tf(t,this.array)}};var ua=class extends Yt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var fa=class extends Yt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Vt=class extends Yt{constructor(t,e,n){super(new Float32Array(t),e,n)}},tx=new ei,$a=new k,Ru=new k,qn=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):tx.setFromPoints(t).getCenter(n);let i=0;for(let s=0,a=t.length;s<a;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$a.subVectors(t,this.center);let e=$a.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector($a,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ru.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($a.copy(t.center).add(Ru)),this.expandByPoint($a.copy(t.center).sub(Ru))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ex=0,oi=new Rt,Cu=new Qe,jr=new k,ti=new ei,Za=new ei,Vi=new k,wl=new k,Sl=new k,re=class r extends Xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ex++}),this.uuid=Qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Sg(t)?fa:ua)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new te().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return oi.makeRotationFromQuaternion(t),this.applyMatrix4(oi),this}rotateX(t){return oi.makeRotationX(t),this.applyMatrix4(oi),this}rotateY(t){return oi.makeRotationY(t),this.applyMatrix4(oi),this}rotateZ(t){return oi.makeRotationZ(t),this.applyMatrix4(oi),this}translate(t,e,n){return oi.makeTranslation(t,e,n),this.applyMatrix4(oi),this}scale(t,e,n){return oi.makeScale(t,e,n),this.applyMatrix4(oi),this}lookAt(t){return Cu.lookAt(t),Cu.updateMatrix(),this.applyMatrix4(Cu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(jr).negate(),this.translate(jr.x,jr.y,jr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Vt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];ti.setFromBufferAttribute(s),this.morphTargetsRelative?(wl.addVectors(this.boundingBox.min,ti.min),Sl.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(wl),this.boundingBox.expandByPoint(Sl)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(ti.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let l=e[s];Za.setFromBufferAttribute(l),this.morphTargetsRelative?(wl.addVectors(ti.min,Za.min),Sl.addVectors(ti.max,Za.max),ti.expandByPoint(wl),ti.expandByPoint(Sl)):(ti.expandByPoint(Za.min),ti.expandByPoint(Za.max))}ti.getCenter(n);let i=0;for(let s=0,a=t.count;s<a;s++)Vi.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Vi));if(e)for(let s=0,a=e.length;s<a;s++){let l=e[s],o=this.morphTargetsRelative;for(let h=0,c=l.count;h<c;h++)Vi.fromBufferAttribute(l,h),o&&(jr.fromBufferAttribute(t,h),Vi.add(jr)),i=Math.max(i,n.distanceToSquared(Vi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Yt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],o=[],h=new Uint8Array(n.count);for(let I=0;I<n.count;I++)l[I]=new k,o[I]=new k;let c=new k,f=new k,u=new k,d=new Ht,p=new Ht,x=new Ht,m=new k,g=new k;function v(I,R,U){h[I]=h[R]=h[U]=1,c.fromBufferAttribute(n,I),f.fromBufferAttribute(n,R),u.fromBufferAttribute(n,U),d.fromBufferAttribute(s,I),p.fromBufferAttribute(s,R),x.fromBufferAttribute(s,U),f.sub(c),u.sub(c),p.sub(d),x.sub(d);let O=1/(p.x*x.y-x.x*p.y);isFinite(O)&&(m.copy(f).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(O),g.copy(u).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(O),l[I].add(m),l[R].add(m),l[U].add(m),o[I].add(g),o[R].add(g),o[U].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let I=0,R=_.length;I<R;++I){let U=_[I],O=U.start,T=U.count;for(let P=O,N=Math.min(t.count,O+T);P<N;P+=3)v(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let M=new k,w=new k,b=new k,y=new k;function S(I){b.fromBufferAttribute(i,I),y.copy(b);let R=l[I];M.copy(R),M.sub(b.multiplyScalar(b.dot(R))).normalize(),M.lengthSq()===0&&(Math.abs(y.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(y,M).normalize()),w.crossVectors(y,R);let O=w.dot(o[I])<0?-1:1;a.setXYZW(I,M.x,M.y,M.z,O)}for(let I=0,R=n.count;I<R;++I)h[I]&&S(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Yt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let i=new k,s=new k,a=new k,l=new k,o=new k,h=new k,c=new k,f=new k;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);i.fromBufferAttribute(e,p),s.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),c.subVectors(a,s),f.subVectors(i,s),c.cross(f),l.fromBufferAttribute(n,p),o.fromBufferAttribute(n,x),h.fromBufferAttribute(n,m),l.add(c),o.add(c),h.add(c),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(m,h.x,h.y,h.z)}else for(let u=0,d=e.count;u<d;u+=3)i.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),c.subVectors(a,s),f.subVectors(i,s),c.cross(f),n.setXYZ(u+0,c.x,c.y,c.z),n.setXYZ(u+1,c.x,c.y,c.z),n.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Vi.fromBufferAttribute(t,e),Vi.normalize(),t.setXYZ(e,Vi.x,Vi.y,Vi.z)}toNonIndexed(){function t(l,o){let h=l.array,c=l.itemSize,f=l.normalized,u=new h.constructor(o.length*c),d=0,p=0;for(let x=0,m=o.length;x<m;x++){l.isInterleavedBufferAttribute?d=o[x]*l.data.stride+l.offset:d=o[x]*c;for(let g=0;g<c;g++)u[p++]=h[d++]}return new Yt(u,c,f)}if(this.index===null)return kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let l in i){let o=i[l],h=t(o,n);e.setAttribute(l,h)}let s=this.morphAttributes;for(let l in s){let o=[],h=s[l];for(let c=0,f=h.length;c<f;c++){let u=h[c],d=t(u,n);o.push(d)}e.morphAttributes[l]=o}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let h=a[l];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let h in o)o[h]!==void 0&&(t[h]=o[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let o in n){let h=n[o];t.data.attributes[o]=h.toJSON(t.data)}let i={},s=!1;for(let o in this.morphAttributes){let h=this.morphAttributes[o],c=[];for(let f=0,u=h.length;f<u;f++){let d=h[f];c.push(d.toJSON(t.data))}c.length>0&&(i[o]=c,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let h in i){let c=i[h];this.setAttribute(h,c.clone(e))}let s=t.morphAttributes;for(let h in s){let c=[],f=s[h];for(let u=0,d=f.length;u<d;u++)c.push(f[u].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,c=a.length;h<c;h++){let f=a[h];this.addGroup(f.start,f.count,f.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=t.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ri=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Mf,this.updateRanges=[],this.version=0,this.uuid=Qi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=bp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=bp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function bp(r){return r.buffer._uuid===void 0&&(r.buffer._uuid=Qi()),r.byteOffset===0&&r.byteLength===r.buffer.byteLength?r.buffer._uuid:r.buffer._uuid+":"+r.byteOffset+":"+r.byteLength}var kn=new k,ni=class r{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?sh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)kn.fromBufferAttribute(this,e),kn.applyMatrix4(t),this.setXYZ(e,kn.x,kn.y,kn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)kn.fromBufferAttribute(this,e),kn.applyNormalMatrix(t),this.setXYZ(e,kn.x,kn.y,kn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)kn.fromBufferAttribute(this,e),kn.transformDirection(t),this.setXYZ(e,kn.x,kn.y,kn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){ro("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new Yt(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new r(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ro("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Sf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Tf(t,this.data.array)}},Pu=new k,nx=new k,ix=new te,Ai=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Pu.subVectors(n,e).cross(nx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Pu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ix.getNormalMatrix(t),i=this.coplanarPoint(Pu).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},sx=0,Xn=class extends Xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sx++}),this.uuid=Qi(),this.name="",this.type="Material",this.blending=ba,this.side=Ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qu,this.blendDst=tf,this.blendEquation=wr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=sa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$l,this.stencilZFail=$l,this.stencilZPass=$l,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){kt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let a=[];for(let l in s){let o=s[l];delete o.metadata,a.push(o)}return a}if(e){let s=i(t.textures),a=i(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ut().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ai().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ht().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ht().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var xs=new k,Iu=new k,Tl=new k,Al=new k,xr=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=xs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xs.copy(this.origin).addScaledVector(this.direction,e),xs.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Iu.copy(t).add(e).multiplyScalar(.5),Tl.copy(e).sub(t).normalize(),Al.copy(this.origin).sub(Iu);let s=t.distanceTo(e)*.5,a=-this.direction.dot(Tl),l=Al.dot(this.direction),o=-Al.dot(Tl),h=Al.lengthSq(),c=Math.abs(1-a*a),f,u,d,p;if(c>0)if(f=a*o-l,u=a*l-o,p=s*c,f>=0)if(u>=-p)if(u<=p){let x=1/c;f*=x,u*=x,d=f*(f+a*u+2*l)+u*(a*f+u+2*o)+h}else u=s,f=Math.max(0,-(a*u+l)),d=-f*f+u*(u+2*o)+h;else u=-s,f=Math.max(0,-(a*u+l)),d=-f*f+u*(u+2*o)+h;else u<=-p?(f=Math.max(0,-(-a*s+l)),u=f>0?-s:Math.min(Math.max(-s,-o),s),d=-f*f+u*(u+2*o)+h):u<=p?(f=0,u=Math.min(Math.max(-s,-o),s),d=u*(u+2*o)+h):(f=Math.max(0,-(a*s+l)),u=f>0?s:Math.min(Math.max(-s,-o),s),d=-f*f+u*(u+2*o)+h);else u=a>0?-s:s,f=Math.max(0,-(a*u+l)),d=-f*f+u*(u+2*o)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(Iu).addScaledVector(Tl,u),d}intersectSphere(t,e){if(t.radius<0)return null;xs.subVectors(t.center,this.origin);let n=xs.dot(this.direction),i=xs.dot(xs)-n*n,s=t.radius*t.radius;if(i>s)return null;let a=Math.sqrt(s-i),l=n-a,o=n+a;return o<0?null:l<0?this.at(o,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,a,l,o,h=1/this.direction.x,c=1/this.direction.y,f=1/this.direction.z,u=this.origin;return h>=0?(n=(t.min.x-u.x)*h,i=(t.max.x-u.x)*h):(n=(t.max.x-u.x)*h,i=(t.min.x-u.x)*h),c>=0?(s=(t.min.y-u.y)*c,a=(t.max.y-u.y)*c):(s=(t.max.y-u.y)*c,a=(t.min.y-u.y)*c),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),f>=0?(l=(t.min.z-u.z)*f,o=(t.max.z-u.z)*f):(l=(t.max.z-u.z)*f,o=(t.min.z-u.z)*f),n>o||l>i)||((l>n||n!==n)&&(n=l),(o<i||i!==i)&&(i=o),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,xs)!==null}intersectTriangle(t,e,n,i,s){let a=this.origin,l=this.direction,o=l.x,h=l.y,c=l.z,f=t.x-a.x,u=t.y-a.y,d=t.z-a.z,p=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=n.x-a.x,v=n.y-a.y,_=n.z-a.z,M=Math.abs(o),w=Math.abs(h),b=Math.abs(c),y,S,I,R,U,O,T,P,N,E,C,A;if(M>=w&&M>=b?(I=o,O=f,N=p,A=g,o>=0?(y=h,S=c,R=u,U=d,T=x,P=m,E=v,C=_):(y=c,S=h,R=d,U=u,T=m,P=x,E=_,C=v)):w>=b?(I=h,O=u,N=x,A=v,h>=0?(y=c,S=o,R=d,U=f,T=m,P=p,E=_,C=g):(y=o,S=c,R=f,U=d,T=p,P=m,E=g,C=_)):(I=c,O=d,N=m,A=_,c>=0?(y=o,S=h,R=f,U=u,T=p,P=x,E=g,C=v):(y=h,S=o,R=u,U=f,T=x,P=p,E=v,C=g)),I===0)return null;let F=y/I,z=S/I,V=1/I,X=R-F*O,K=U-z*O,W=T-F*N,j=P-z*N,rt=E-F*A,ut=C-z*A,ht=rt*j-ut*W,Ct=X*ut-K*rt,gt=W*K-j*X;if(i){if(ht<0||Ct<0||gt<0)return null}else if((ht<0||Ct<0||gt<0)&&(ht>0||Ct>0||gt>0))return null;let at=ht+Ct+gt;if(at===0)return null;let Gt=V*(ht*O+Ct*N+gt*A);return(at>0?Gt<0:Gt>0)?null:this.at(Gt/at,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Yi=class extends Xn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=ef,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},wp=new Rt,ur=new xr,El=new qn,Sp=new k,Rl=new k,Cl=new k,Pl=new k,Tp=new k,Ap=new k,Ep=new k,Il=new Ht,Ll=new Ht,Nl=new Ht,Lu=new pe,Dl=new pe,Rp=new k,Ul=new k,ne=class extends Qe{constructor(t=new re,e=new Yi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let l=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,s=i.attributes[t],a=i.morphAttributes[t],l=i.morphTargetsRelative;n.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(a&&o){Dl.setScalar(0);for(let h=0,c=a.length;h<c;h++){let f=o[h];f!==0&&(Lu.fromBufferAttribute(a[h],e),l?Dl.addScaledVector(Lu,f):Dl.addScaledVector(Lu.sub(n),f))}n.add(Dl)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),El.copy(n.boundingSphere),El.applyMatrix4(s),ur.copy(t.ray).recast(t.near),!(El.containsPoint(ur.origin)===!1&&(ur.intersectSphere(El,Sp)===null||ur.origin.distanceToSquared(Sp)>(t.far-t.near)**2))&&(wp.copy(s).invert(),ur.copy(t.ray).applyMatrix4(wp),!(n.boundingBox!==null&&ur.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ur)))}_computeIntersections(t,e,n){let i,s=this.geometry,a=this.material,l=s.index,o=s.attributes.position,h=s.attributes.uv,c=s.attributes.uv1,f=s.attributes.normal,u=s.groups,d=s.drawRange;if(l!==null)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=a[m.materialIndex],v=Math.max(m.start,d.start),_=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=v,w=_;M<w;M+=3){let b=l.getX(M),y=l.getX(M+1),S=l.getX(M+2);i=Fl(this,g,t,n,h,c,f,b,y,S),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let v=l.getX(m),_=l.getX(m+1),M=l.getX(m+2);i=Fl(this,a,t,n,h,c,f,v,_,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(o!==void 0)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=a[m.materialIndex],v=Math.max(m.start,d.start),_=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let M=v,w=_;M<w;M+=3){let b=M,y=M+1,S=M+2;i=Fl(this,g,t,n,h,c,f,b,y,S),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let v=m,_=m+1,M=m+2;i=Fl(this,a,t,n,h,c,f,v,_,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function rx(r,t,e,n,i,s,a,l){let o;if(t.side===bn?o=n.intersectTriangle(a,s,i,!0,l):o=n.intersectTriangle(i,s,a,t.side===Ki,l),o===null)return null;Ul.copy(l),Ul.applyMatrix4(r.matrixWorld);let h=e.ray.origin.distanceTo(Ul);return h<e.near||h>e.far?null:{distance:h,point:Ul.clone(),object:r}}function Fl(r,t,e,n,i,s,a,l,o,h){r.getVertexAttribute("position",l,Rl),r.getVertexAttribute("position",o,Cl),r.getVertexAttribute("position",h,Pl);let c=rx(r,t,e,n,Rl,Cl,Pl,Rp);if(c){let f=new k;lo.getBarycoord(Rp,Rl,Cl,Pl,f),i&&(r.getVertexAttribute("uv",l,Il),r.getVertexAttribute("uv",o,Ll),r.getVertexAttribute("uv",h,Nl),c.uv=new Ht().addScaledVector(Il,f.x).addScaledVector(Ll,f.y).addScaledVector(Nl,f.z)),s&&(r.getVertexAttribute("uv1",l,Il),r.getVertexAttribute("uv1",o,Ll),r.getVertexAttribute("uv1",h,Nl),c.uv1=new Ht().addScaledVector(Il,f.x).addScaledVector(Ll,f.y).addScaledVector(Nl,f.z)),a&&(r.getVertexAttribute("normal",l,Tp),r.getVertexAttribute("normal",o,Ap),r.getVertexAttribute("normal",h,Ep),c.normal=new k().addScaledVector(Tp,f.x).addScaledVector(Ap,f.y).addScaledVector(Ep,f.z),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let u={a:l,b:o,c:h,normal:new k,materialIndex:0};lo.getNormal(Rl,Cl,Pl,u.normal),c.face=u,c.barycoord=f}return c}var Ka=new pe,Cp=new pe,Pp=new pe,Ip=new pe,Ja=new pe,Ol=new k,Nu=new qn,Lp=new Rt,Du=new xr,co=class extends ne{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=zu,this.bindMatrix=new Rt,this.bindMatrixInverse=new Rt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ei),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ol),this.boundingBox.expandByPoint(Ol)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new qn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ol),this.boundingSphere.expandByPoint(Ol)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Nu.copy(this.boundingSphere),Nu.applyMatrix4(i),t.ray.intersectsSphere(Nu)!==!1&&(Lp.copy(i).invert(),Du.copy(t.ray).applyMatrix4(Lp),!(this.boundingBox!==null&&Du.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Du)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(Ja.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,Ja),n.x=Ja.x,n.y=Ja.y,n.z=Ja.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new pe,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===zu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ym?this.bindMatrixInverse.copy(this.bindMatrix).invert():kt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;Cp.fromBufferAttribute(i.attributes.skinIndex,t),Pp.fromBufferAttribute(i.attributes.skinWeight,t),e.isVector4?(Ka.copy(e),e.set(0,0,0,0)):(Ka.set(e.x,e.y,e.z,1),e.set(0,0,0)),Ka.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let a=Pp.getComponent(s);if(a!==0){let l=Cp.getComponent(s);Ip.copy(Ka).applyMatrix4(n.boneInverses[l]).applyMatrix4(n.bones[l].matrixWorld),e.addScaledVector(Ip,a)}}return e.isVector4&&(e.w=Ka.w),e.applyMatrix4(this.bindMatrixInverse)}},da=class extends Qe{constructor(){super(),this.isBone=!0,this.type="Bone"}},hi=class extends sn{constructor(t=null,e=1,n=1,i,s,a,l,o,h=Ge,c=Ge,f,u){super(null,a,l,o,h,c,i,s,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Np=new Rt,ax=new Rt,ho=class r{constructor(t=[],e=[]){this.uuid=Qi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){kt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Rt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Rt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=t.length;s<a;s++){let l=t[s]?t[s].matrixWorld:ax;Np.multiplyMatrices(l,e[s]),Np.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new hi(e,t,t,hn,_n);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let s=t.bones[n],a=e[s];a===void 0&&(kt("Skeleton: No bone found with UUID:",s),a=new da),this.bones.push(a),this.boneInverses.push(new Rt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,s=e.length;i<s;i++){let a=e[i];t.bones.push(a.uuid);let l=n[i];t.boneInverses.push(l.toArray())}return t}},Ke=class extends Yt{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Qr=new Rt,Dp=new Rt,zl=[],Up=new ei,ox=new Rt,ja=new ne,Qa=new qn,Ci=class extends ne{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ke(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,ox)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ei),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Qr),Up.copy(t.boundingBox).applyMatrix4(Qr),this.boundingBox.union(Up)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new qn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Qr),Qa.copy(t.boundingSphere).applyMatrix4(Qr),this.boundingSphere.union(Qa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let l=0;l<n.length;l++)n[l]=i[a+l]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(ja.geometry=this.geometry,ja.material=this.material,ja.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qa.copy(this.boundingSphere),Qa.applyMatrix4(n),t.ray.intersectsSphere(Qa)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Qr),Dp.multiplyMatrices(n,Qr),ja.matrixWorld=Dp,ja.raycast(t,zl);for(let a=0,l=zl.length;a<l;a++){let o=zl[a];o.instanceId=s,o.object=this,e.push(o)}zl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ke(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new hi(new Float32Array(i*this.count),i,this.count,wc,_n));let s=this.morphTexture.source.data.data,a=0;for(let h=0;h<n.length;h++)a+=n[h];let l=this.geometry.morphTargetsRelative?1:1-a,o=i*t;return s[o]=l,s.set(n,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},fr=new qn,lx=new Ht(.5,.5),Bl=new k,qs=class{constructor(t=new Ai,e=new Ai,n=new Ai,i=new Ai,s=new Ai,a=new Ai){this.planes=[t,e,n,i,s,a]}set(t,e,n,i,s,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(i),l[4].copy(s),l[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=li,n=!1){let i=this.planes,s=t.elements,a=s[0],l=s[1],o=s[2],h=s[3],c=s[4],f=s[5],u=s[6],d=s[7],p=s[8],x=s[9],m=s[10],g=s[11],v=s[12],_=s[13],M=s[14],w=s[15];if(i[0].setComponents(h-a,d-c,g-p,w-v).normalize(),i[1].setComponents(h+a,d+c,g+p,w+v).normalize(),i[2].setComponents(h+l,d+f,g+x,w+_).normalize(),i[3].setComponents(h-l,d-f,g-x,w-_).normalize(),n)i[4].setComponents(o,u,m,M).normalize(),i[5].setComponents(h-o,d-u,g-m,w-M).normalize();else if(i[4].setComponents(h-o,d-u,g-m,w-M).normalize(),e===li)i[5].setComponents(h+o,d+u,g+m,w+M).normalize();else if(e===aa)i[5].setComponents(o,u,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),fr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),fr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(fr)}intersectsSprite(t){fr.center.set(0,0,0);let e=lx.distanceTo(t.center);return fr.radius=.7071067811865476+e,fr.applyMatrix4(t.matrixWorld),this.intersectsSphere(fr)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Bl.x=i.normal.x>0?t.max.x:t.min.x,Bl.y=i.normal.y>0?t.max.y:t.min.y,Bl.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Bl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Fp=new Rt,rc=class r{constructor(){this.coordinateSystem=li,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let s=e[i];Fp.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0&&(n[i]=new qs),n[i].setFromProjectionMatrix(Fp,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new qs),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new r().copy(this)}};var pa=class extends Xn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ut(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ac=new k,oc=new k,Op=new Rt,to=new xr,kl=new qn,Uu=new k,zp=new k,vr=class extends Qe{constructor(t=new re,e=new pa){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)ac.fromBufferAttribute(e,i-1),oc.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=ac.distanceTo(oc);t.setAttribute("lineDistance",new Vt(n,1))}else kt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),kl.copy(n.boundingSphere),kl.applyMatrix4(i),kl.radius+=s,t.ray.intersectsSphere(kl)===!1)return;Op.copy(i).invert(),to.copy(t.ray).applyMatrix4(Op);let l=s/i.getMaxScaleOnAxis(),o=l*l,h=this.isLineSegments?2:1,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let x=d,m=p-1;x<m;x+=h){let g=c.getX(x),v=c.getX(x+1),_=Gl(this,t,to,o,g,v,x);_&&e.push(_)}if(this.isLineLoop){let x=c.getX(p-1),m=c.getX(d),g=Gl(this,t,to,o,x,m,p-1);g&&e.push(g)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=d,m=p-1;x<m;x+=h){let g=Gl(this,t,to,o,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=Gl(this,t,to,o,p-1,d,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let l=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}};function Gl(r,t,e,n,i,s,a){let l=r.geometry.attributes.position;if(ac.fromBufferAttribute(l,i),oc.fromBufferAttribute(l,s),e.distanceSqToSegment(ac,oc,Uu,zp)>n)return;Uu.applyMatrix4(r.matrixWorld);let h=t.ray.origin.distanceTo(Uu);if(!(h<t.near||h>t.far))return{distance:h,point:zp.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}var Bp=new k,kp=new k,uo=class extends vr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)Bp.fromBufferAttribute(e,i),kp.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Bp.distanceTo(kp);t.setAttribute("lineDistance",new Vt(n,1))}else kt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},fo=class extends vr{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},ma=class extends Xn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Gp=new Rt,Hu=new xr,Vl=new qn,Hl=new k,po=class extends Qe{constructor(t=new re,e=new ma){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vl.copy(n.boundingSphere),Vl.applyMatrix4(i),Vl.radius+=s,t.ray.intersectsSphere(Vl)===!1)return;Gp.copy(i).invert(),Hu.copy(t.ray).applyMatrix4(Gp);let l=s/i.getMaxScaleOnAxis(),o=l*l,h=n.index,f=n.attributes.position;if(h!==null){let u=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let p=u,x=d;p<x;p++){let m=h.getX(p);Hl.fromBufferAttribute(f,m),Vp(Hl,m,o,i,t,e,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let p=u,x=d;p<x;p++)Hl.fromBufferAttribute(f,p),Vp(Hl,p,o,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let l=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}};function Vp(r,t,e,n,i,s,a){let l=Hu.distanceSqToPoint(r);if(l<e){let o=new k;Hu.closestPointToPoint(r,o),o.applyMatrix4(n);let h=i.ray.origin.distanceTo(o);if(h<i.near||h>i.far)return;s.push({distance:h,distanceToRay:Math.sqrt(l),point:o,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var mo=class extends sn{constructor(t=[],e=Es,n,i,s,a,l,o,h,c){super(t,e,n,i,s,a,l,o,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Pi=class extends sn{constructor(t,e,n,i,s,a,l,o,h){super(t,e,n,i,s,a,l,o,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ii=class extends sn{constructor(t,e,n=ii,i,s,a,l=Ge,o=Ge,h,c=qi,f=1){if(c!==qi&&c!==Ji)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,i,s,a,l,o,c,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ca(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},go=class extends Ii{constructor(t,e=ii,n=Es,i,s,a=Ge,l=Ge,o,h=qi){let c={width:t,height:t,depth:1},f=[c,c,c,c,c,c];super(t,t,e,n,i,s,a,l,o,h),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},xo=class extends sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},He=class r extends re{constructor(t=1,e=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let l=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let o=[],h=[],c=[],f=[],u=0,d=0;p("z","y","x",-1,-1,n,e,t,a,s,0),p("z","y","x",1,-1,n,e,-t,a,s,1),p("x","z","y",1,1,t,n,e,i,a,2),p("x","z","y",1,-1,t,n,-e,i,a,3),p("x","y","z",1,-1,t,e,n,i,s,4),p("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new Vt(h,3)),this.setAttribute("normal",new Vt(c,3)),this.setAttribute("uv",new Vt(f,2));function p(x,m,g,v,_,M,w,b,y,S,I){let R=M/y,U=w/S,O=M/2,T=w/2,P=b/2,N=y+1,E=S+1,C=0,A=0,F=new k;for(let z=0;z<E;z++){let V=z*U-T;for(let X=0;X<N;X++){let K=X*R-O;F[x]=K*v,F[m]=V*_,F[g]=P,h.push(F.x,F.y,F.z),F[x]=0,F[m]=0,F[g]=b>0?1:-1,c.push(F.x,F.y,F.z),f.push(X/y),f.push(1-z/S),C+=1}}for(let z=0;z<S;z++)for(let V=0;V<y;V++){let X=u+V+N*z,K=u+V+N*(z+1),W=u+(V+1)+N*(z+1),j=u+(V+1)+N*z;o.push(X,K,j),o.push(K,W,j),A+=6}l.addGroup(d,A,I),d+=A,u+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var vo=class r extends re{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let s=[],a=[],l=[],o=[],h=new k,c=new Ht;a.push(0,0,0),l.push(0,0,1),o.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*i;h.x=t*Math.cos(d),h.y=t*Math.sin(d),a.push(h.x,h.y,h.z),l.push(0,0,1),c.x=(a[u]/t+1)/2,c.y=(a[u+1]/t+1)/2,o.push(c.x,c.y)}for(let f=1;f<=e;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new Vt(a,3)),this.setAttribute("normal",new Vt(l,3)),this.setAttribute("uv",new Vt(o,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.segments,t.thetaStart,t.thetaLength)}},$t=class r extends re{constructor(t=1,e=1,n=1,i=32,s=1,a=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:l,thetaLength:o};let h=this;i=Math.floor(i),s=Math.floor(s);let c=[],f=[],u=[],d=[],p=0,x=[],m=n/2,g=0;v(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(c),this.setAttribute("position",new Vt(f,3)),this.setAttribute("normal",new Vt(u,3)),this.setAttribute("uv",new Vt(d,2));function v(){let M=new k,w=new k,b=0,y=(e-t)/n;for(let S=0;S<=s;S++){let I=[],R=S/s,U=R*(e-t)+t;for(let O=0;O<=i;O++){let T=O/i,P=T*o+l,N=Math.sin(P),E=Math.cos(P);w.x=U*N,w.y=-R*n+m,w.z=U*E,f.push(w.x,w.y,w.z),M.set(N,y,E).normalize(),u.push(M.x,M.y,M.z),d.push(T,1-R),I.push(p++)}x.push(I)}for(let S=0;S<i;S++)for(let I=0;I<s;I++){let R=x[I][S],U=x[I+1][S],O=x[I+1][S+1],T=x[I][S+1];(t>0||I!==0)&&(c.push(R,U,T),b+=3),(e>0||I!==s-1)&&(c.push(U,O,T),b+=3)}h.addGroup(g,b,0),g+=b}function _(M){let w=p,b=new Ht,y=new k,S=0,I=M===!0?t:e,R=M===!0?1:-1;for(let O=1;O<=i;O++)f.push(0,m*R,0),u.push(0,R,0),d.push(.5,.5),p++;let U=p;for(let O=0;O<=i;O++){let P=O/i*o+l,N=Math.cos(P),E=Math.sin(P);y.x=I*E,y.y=m*R,y.z=I*N,f.push(y.x,y.y,y.z),u.push(0,R,0),b.x=N*.5+.5,b.y=E*.5*R+.5,d.push(b.x,b.y),p++}for(let O=0;O<i;O++){let T=w+O,P=U+O;M===!0?c.push(P,P+1,T):c.push(P+1,P,T),S+=3}h.addGroup(g,S,M===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Li=class r extends $t{constructor(t=1,e=1,n=32,i=1,s=!1,a=0,l=Math.PI*2){super(0,t,e,n,i,s,a,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:l}}static fromJSON(t){return new r(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ln=class r extends re{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,a=e/2,l=Math.floor(n),o=Math.floor(i),h=l+1,c=o+1,f=t/l,u=e/o,d=[],p=[],x=[],m=[];for(let g=0;g<c;g++){let v=g*u-a;for(let _=0;_<h;_++){let M=_*f-s;p.push(M,-v,0),x.push(0,0,1),m.push(_/l),m.push(1-g/o)}}for(let g=0;g<o;g++)for(let v=0;v<l;v++){let _=v+h*g,M=v+h*(g+1),w=v+1+h*(g+1),b=v+1+h*g;d.push(_,M,b),d.push(M,w,b)}this.setIndex(d),this.setAttribute("position",new Vt(p,3)),this.setAttribute("normal",new Vt(x,3)),this.setAttribute("uv",new Vt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}};var ui=class r extends re{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let o=Math.min(a+l,Math.PI),h=0,c=[],f=new k,u=new k,d=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let v=[],_=g/n,M=a+_*l,w=t*Math.cos(M),b=Math.sqrt(t*t-w*w),y=0;g===0&&a===0?y=.5/e:g===n&&o===Math.PI&&(y=-.5/e);for(let S=0;S<=e;S++){let I=S/e,R=i+I*s;f.x=-b*Math.cos(R),f.y=w,f.z=b*Math.sin(R),p.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),m.push(I+y,1-_),v.push(h++)}c.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let _=c[g][v+1],M=c[g][v],w=c[g+1][v],b=c[g+1][v+1];(g!==0||a>0)&&d.push(_,M,b),(g!==n-1||o<Math.PI)&&d.push(M,w,b)}this.setIndex(d),this.setAttribute("position",new Vt(p,3)),this.setAttribute("normal",new Vt(x,3)),this.setAttribute("uv",new Vt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var yo=class r extends re{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s,thetaStart:a,thetaLength:l},n=Math.floor(n),i=Math.floor(i);let o=[],h=[],c=[],f=[],u=new k,d=new k,p=new k;for(let x=0;x<=n;x++){let m=a+x/n*l;for(let g=0;g<=i;g++){let v=g/i*s;d.x=(t+e*Math.cos(m))*Math.cos(v),d.y=(t+e*Math.cos(m))*Math.sin(v),d.z=e*Math.sin(m),h.push(d.x,d.y,d.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),p.subVectors(d,u).normalize(),c.push(p.x,p.y,p.z),f.push(g/i),f.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=i;m++){let g=(i+1)*x+m-1,v=(i+1)*(x-1)+m-1,_=(i+1)*(x-1)+m,M=(i+1)*x+m;o.push(g,v,M),o.push(v,_,M)}this.setIndex(o),this.setAttribute("position",new Vt(h,3)),this.setAttribute("normal",new Vt(c,3)),this.setAttribute("uv",new Vt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Ar(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];if(Hp(i))i.isRenderTargetTexture?(kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Hp(i[0])){let s=[];for(let a=0,l=i.length;a<l;a++)s[a]=i[a].clone();t[e][n]=s}else t[e][n]=i.slice();else t[e][n]=i}}return t}function En(r){let t={};for(let e=0;e<r.length;e++){let n=Ar(r[e]);for(let i in n)t[i]=n[i]}return t}function Hp(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function cx(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Af(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}var Dm={clone:Ar,merge:En},hx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ux=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,cn=class extends Xn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hx,this.fragmentShader=ux,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ar(t.uniforms),this.uniformsGroups=cx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Ut().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ht().fromArray(i.value);break;case"v3":this.uniforms[n].value=new k().fromArray(i.value);break;case"v4":this.uniforms[n].value=new pe().fromArray(i.value);break;case"m3":this.uniforms[n].value=new te().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Rt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},lc=class extends cn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Wt=class extends Xn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ih,this.normalScale=new Ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ze=class extends Wt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ht(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ut(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ut(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ut(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return fe(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return ci('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){ci('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Xs=class extends Xn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},cc=class extends Xn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ws(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function eo(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}function fx(r){function t(i,s){return r[i]-r[s]}let e=r.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function Wp(r,t,e){let n=r.length,i=new r.constructor(n);for(let s=0,a=0;a!==n;++s){let l=e[s]*t;for(let o=0;o!==t;++o)i[a++]=r[l+o]}return i}function dx(r,t,e,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(t.push(s.time),e.push(...a)),s=r[i++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(t.push(s.time),a.toArray(e,e.length)),s=r[i++];while(s!==void 0);else do a=s[n],a!==void 0&&(t.push(s.time),e.push(a)),s=r[i++];while(s!==void 0)}var $i=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];t:{e:{let a;n:{i:if(!(t<i)){for(let l=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(s=i,i=e[++n],t<i)break e}a=e.length;break n}if(!(t>=s)){let l=e[1];t<l&&(n=2,s=l);for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=e[--n-1],t>=s)break e}a=n,n=0;break n}break t}for(;n<a;){let l=n+a>>>1;t<e[l]?a=l:n=l+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let a=0;a!==i;++a)e[a]=n[s+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},hc=class extends $i{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ku,endingEnd:ku}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,a=t+1,l=i[s],o=i[a];if(l===void 0)switch(this.getSettings_().endingStart){case Gu:s=t,l=2*e-n;break;case Vu:s=i.length-2,l=e+i[s]-i[s+1];break;default:s=t,l=n}if(o===void 0)switch(this.getSettings_().endingEnd){case Gu:a=t,o=2*n-e;break;case Vu:a=1,o=n+i[1]-i[0];break;default:a=t-1,o=e}let h=(n-e)*.5,c=this.valueSize;this._weightPrev=h/(e-l),this._weightNext=h/(o-n),this._offsetPrev=s*c,this._offsetNext=a*c}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,h=o-l,c=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-e)/(i-e),x=p*p,m=x*p,g=-u*m+2*u*x-u*p,v=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*p+1,_=(-1-d)*m+(1.5+d)*x+.5*p,M=d*m-d*x;for(let w=0;w!==l;++w)s[w]=g*a[c+w]+v*a[h+w]+_*a[o+w]+M*a[f+w];return s}},uc=class extends $i{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,h=o-l,c=(n-e)/(i-e),f=1-c;for(let u=0;u!==l;++u)s[u]=a[h+u]*f+a[o+u]*c;return s}},fc=class extends $i{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},dc=class extends $i{interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,h=o-l,c=this.inTangents,f=this.outTangents;if(!c||!f){let p=(n-e)/(i-e),x=1-p;for(let m=0;m!==l;++m)s[m]=a[h+m]*x+a[o+m]*p;return s}let u=l*2,d=t-1;for(let p=0;p!==l;++p){let x=a[h+p],m=a[o+p],g=d*u+p*2,v=f[g],_=f[g+1],M=t*u+p*2,w=c[M],b=c[M+1],y=mx(n,e,v,w,i);s[p]=Um(y,x,_,b,m)}return s}};function Um(r,t,e,n,i){let s=1-r;return s*s*s*t+3*s*s*r*e+3*s*r*r*n+r*r*r*i}function px(r,t,e,n,i){let s=1-r;return 3*s*s*(e-t)+6*s*r*(n-e)+3*r*r*(i-n)}function mx(r,t,e,n,i){let s=(r-t)/(i-t);for(let a=0;a<8;a++){let l=Um(s,t,e,n,i)-r;if(Math.abs(l)<1e-10)break;let o=px(s,t,e,n,i);if(Math.abs(o)<1e-10)break;s=Math.max(0,Math.min(1,s-l/o))}return s}var Yn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ws(e,this.TimeBufferType),this.values=Ws(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ws(t.times,Array),values:Ws(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),eo(t.settings)&&(n.settings={inTangents:Ws(t.settings.inTangents,Array),outTangents:Ws(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new fc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new uc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new hc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new dc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case dr:e=this.InterpolantFactoryMethodDiscrete;break;case pr:e=this.InterpolantFactoryMethodLinear;break;case Yl:e=this.InterpolantFactoryMethodSmooth;break;case Bu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return kt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return dr;case this.InterpolantFactoryMethodLinear:return pr;case this.InterpolantFactoryMethodSmooth:return Yl;case this.InterpolantFactoryMethodBezier:return Bu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;eo(this.settings)&&(qp(this.settings.inTangents,t),qp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;eo(this.settings)&&(Xp(this.settings.inTangents,t),Xp(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<t;)++s;for(;a!==-1&&n[a]>e;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let l=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(Jt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==s;l++){let o=n[l];if(typeof o=="number"&&isNaN(o)){Jt("KeyframeTrack: Time is not a valid number.",this,l,o),t=!1;break}if(a!==null&&a>o){Jt("KeyframeTrack: Out of order keys.",this,l,o,a),t=!1;break}a=o}if(i!==void 0&&Ag(i))for(let l=0,o=i.length;l!==o;++l){let h=i[l];if(isNaN(h)){Jt("KeyframeTrack: Value is not a valid number.",this,l,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Yl,s=t.length-1,a=1;for(let l=1;l<s;++l){let o=!1,h=t[l],c=t[l+1];if(h!==c&&(l!==1||h!==t[0]))if(i)o=!0;else{let f=l*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){let x=e[f+p];if(x!==e[u+p]||x!==e[d+p]){o=!0;break}}}if(o){if(l!==a){t[a]=t[l];let f=l*n,u=a*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++a}}if(s>0){t[a]=t[s];for(let l=s*n,o=a*n,h=0;h!==n;++h)e[o+h]=e[l+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,eo(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function qp(r,t){for(let e=0,n=r.length;e!==n;e+=2)r[e]+=t}function Xp(r,t){for(let e=0,n=r.length;e!==n;e+=2)r[e]*=t}Yn.prototype.ValueTypeName="";Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=pr;var bs=class extends Yn{constructor(t,e,n){super(t,e,n)}};bs.prototype.ValueTypeName="bool";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=dr;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var _o=class extends Yn{constructor(t,e,n,i){super(t,e,n,i)}};_o.prototype.ValueTypeName="color";var ws=class extends Yn{constructor(t,e,n,i){super(t,e,n,i)}};ws.prototype.ValueTypeName="number";var pc=class extends $i{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(n-e)/(i-e),h=t*l;for(let c=h+l;h!==c;h+=4)de.slerpFlat(s,0,a,h-l,a,h,o);return s}},Ss=class extends Yn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new pc(this.times,this.values,this.getValueSize(),t)}};Ss.prototype.ValueTypeName="quaternion";Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Ts=class extends Yn{constructor(t,e,n){super(t,e,n)}};Ts.prototype.ValueTypeName="string";Ts.prototype.ValueBufferType=Array;Ts.prototype.DefaultInterpolation=dr;Ts.prototype.InterpolantFactoryMethodLinear=void 0;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Ys=class extends Yn{constructor(t,e,n,i){super(t,e,n,i)}};Ys.prototype.ValueTypeName="vector";var Mo=class{constructor(t="",e=-1,n=[],i=_m){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=Qi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,i=1/(t.fps||1);for(let a=0,l=n.length;a!==l;++a)e.push(xx(n[a]).scale(i));let s=new this(t.name,t.duration,e,t.blendMode);return s.uuid=t.uuid,s.userData=JSON.parse(t.userData||"{}"),s}static toJSON(t){let e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let s=0,a=n.length;s!==a;++s)e.push(Yn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(t,e,n,i){let s=e.length,a=[];for(let l=0;l<s;l++){let o=[],h=[];o.push((l+s-1)%s,l,(l+1)%s),h.push(0,1,0);let c=fx(o);o=Wp(o,1,c),h=Wp(h,1,c),!i&&o[0]===0&&(o.push(s),h.push(h[0])),a.push(new ws(".morphTargetInfluences["+e[l].name+"]",o,h).scale(1/n))}return new this(t,-1,a)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let l=0,o=t.length;l<o;l++){let h=t[l],c=h.name.match(s);if(c&&c.length>1){let f=c[1],u=i[f];u||(i[f]=u=[]),u.push(h)}}let a=[];for(let l in i)a.push(this.CreateFromMorphTargetSequence(l,i[l],e,n));return a}resetDuration(){let t=this.tracks,e=0;for(let n=0,i=t.length;n!==i;++n){let s=this.tracks[n];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function gx(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ws;case"vector":case"vector2":case"vector3":case"vector4":return Ys;case"color":return _o;case"quaternion":return Ss;case"bool":case"boolean":return bs;case"string":return Ts}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function xx(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=gx(r.type);if(r.times===void 0){let n=[],i=[];dx(r.keys,n,i,"value"),r.times=n,r.values=i}let e;return t.parse!==void 0?e=t.parse(r):e=new t(r.name,r.times,r.values,r.interpolation),eo(r.settings)&&(e.settings={inTangents:Ws(r.settings.inTangents,Float32Array),outTangents:Ws(r.settings.outTangents,Float32Array)}),e}var Wi={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(Yp(r)||(this.files[r]=t))},get:function(r){if(this.enabled!==!1&&!Yp(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};function Yp(r){try{let t=r.slice(r.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var mc=class{constructor(t,e,n){let i=this,s=!1,a=0,l=0,o,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){l++,s===!1&&i.onStart!==void 0&&i.onStart(c,a,l),s=!0},this.itemEnd=function(c){a++,i.onProgress!==void 0&&i.onProgress(c,a,l),a===l&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),o?o(c):c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,f){return h.push(c,f),this},this.removeHandler=function(c){let f=h.indexOf(c);return f!==-1&&h.splice(f,2),this},this.getHandler=function(c){for(let f=0,u=h.length;f<u;f+=2){let d=h[f],p=h[f+1];if(d.global&&(d.lastIndex=0),d.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Fm=new mc,Zi=class{constructor(t){this.manager=t!==void 0?t:Fm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Zi.DEFAULT_MATERIAL_NAME="__DEFAULT";var vs={},Wu=class extends Error{constructor(t,e){super(t),this.response=e}},ga=class extends Zi{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=Wi.get(`file:${t}`);if(s!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0);return}if(vs[t]!==void 0){vs[t].push({onLoad:e,onProgress:n,onError:i});return}vs[t]=[],vs[t].push({onLoad:e,onProgress:n,onError:i});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),l=this.mimeType,o=this.responseType;fetch(a).then(h=>{if(h.status===200||h.status===0){if(h.status===0&&kt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||h.body===void 0||h.body.getReader===void 0)return h;let c=vs[t],f=h.body.getReader(),u=h.headers.get("X-File-Size")||h.headers.get("Content-Length"),d=u?parseInt(u):0,p=d!==0,x=0,m=new ReadableStream({start(g){v();function v(){f.read().then(({done:_,value:M})=>{if(_)g.close();else{x+=M.byteLength;let w=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:d});for(let b=0,y=c.length;b<y;b++){let S=c[b];S.onProgress&&S.onProgress(w)}g.enqueue(M),v()}},_=>{g.error(_)})}}});return new Response(m)}else throw new Wu(`fetch for "${h.url}" responded with ${h.status}: ${h.statusText}`,h)}).then(h=>{switch(o){case"arraybuffer":return h.arrayBuffer();case"blob":return h.blob();case"document":return h.text().then(c=>new DOMParser().parseFromString(c,l));case"json":return h.json();default:if(l==="")return h.text();{let f=/charset="?([^;"\s]*)"?/i.exec(l),u=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(u);return h.arrayBuffer().then(p=>d.decode(p))}}}).then(h=>{Wi.add(`file:${t}`,h);let c=vs[t];delete vs[t];for(let f=0,u=c.length;f<u;f++){let d=c[f];d.onLoad&&d.onLoad(h)}}).catch(h=>{let c=vs[t];if(c===void 0)throw this.manager.itemError(t),h;delete vs[t];for(let f=0,u=c.length;f<u;f++){let d=c[f];d.onError&&d.onError(h)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ta=new WeakMap,gc=class extends Zi{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,a=Wi.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(a),s.manager.itemEnd(t)},0);else{let f=ta.get(a);f===void 0&&(f=[],ta.set(a,f)),f.push({onLoad:e,onError:i})}return a}let l=oa("img");function o(){c(),e&&e(this);let f=ta.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}ta.delete(this),s.manager.itemEnd(t)}function h(f){c(),i&&i(f),Wi.remove(`image:${t}`);let u=ta.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onError&&p.onError(f)}ta.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function c(){l.removeEventListener("load",o,!1),l.removeEventListener("error",h,!1)}return l.addEventListener("load",o,!1),l.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),Wi.add(`image:${t}`,l),s.manager.itemStart(t),l.fetchPriority=this.priority,l.src=t,l}};var bo=class extends Zi{constructor(t){super(t)}load(t,e,n,i){let s=new sn,a=new gc(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(l){s.image=l,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}},xa=class extends Qe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Fu=new Rt,$p=new k,Zp=new k,va=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ht(512,512),this.mapType=$n,this.map=null,this.mapPass=null,this.matrix=new Rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qs,this._frameExtents=new Ht(1,1),this._viewportCount=1,this._viewports=[new pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;$p.setFromMatrixPosition(t.matrixWorld),e.position.copy($p),Zp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Zp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Fu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Fu,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,a=i?i.z/s.x:1,l=i?i.w/s.y:1,o=i?i.x/s.x:0,h=i?i.y/s.y:0;t.coordinateSystem===aa||t.reversedDepth?e.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+h,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+h,0,0,.5,.5,0,0,0,1),e.multiply(Fu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Wl=new k,ql=new de,Hi=new k,wo=class extends Qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Rt,this.projectionMatrix=new Rt,this.projectionMatrixInverse=new Rt,this.coordinateSystem=li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Wl,ql,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wl,ql,Hi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Wl,ql,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wl,ql,Hi.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Hs=new k,Kp=new Ht,Jp=new Ht,nn=class extends wo{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=mr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(no*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return mr*2*Math.atan(Math.tan(no*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Hs.x,Hs.y).multiplyScalar(-t/Hs.z),Hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hs.x,Hs.y).multiplyScalar(-t/Hs.z)}getViewSize(t,e){return this.getViewBounds(t,Kp,Jp),e.subVectors(Jp,Kp)}setViewOffset(t,e,n,i,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(no*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,h=a.fullHeight;s+=a.offsetX*i/o,e-=a.offsetY*n/h,i*=a.width/o,n*=a.height/h}let l=this.filmOffset;l!==0&&(s+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},qu=class extends va{constructor(){super(new nn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=mr*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||e.far;(n!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},So=class extends xa{constructor(t,e,n=0,i=Math.PI/3,s=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.target=new Qe,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new qu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},Xu=class extends va{constructor(){super(new nn(90,1,.5,500)),this.isPointLightShadow=!0}},To=class extends xa{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Xu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ni=class extends wo{constructor(t=-1,e=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,a=n+t,l=i+e,o=i-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,a=s+h*this.view.width,l-=c*this.view.offsetY,o=l-c*this.view.height}this.projectionMatrix.makeOrthographic(s,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Yu=class extends va{constructor(){super(new Ni(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},yr=class extends xa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.target=new Qe,this.shadow=new Yu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var As=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},_r=class extends re{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ou=new WeakMap,Ao=class extends Zi{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&kt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&kt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,a=Wi.get(`image-bitmap:${t}`);if(a!==void 0){if(s.manager.itemStart(t),a.then){a.then(h=>{Ou.has(a)===!0?(i&&i(Ou.get(a)),s.manager.itemError(t),s.manager.itemEnd(t)):(e&&e(h),s.manager.itemEnd(t))});return}setTimeout(function(){e&&e(a),s.manager.itemEnd(t)},0);return}let l={};l.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",l.headers=this.requestHeader,l.priority=this.priority,l.cache=this.cache,l.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let o=fetch(t,l).then(function(h){return h.blob()}).then(function(h){return createImageBitmap(h,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(h){return Wi.add(`image-bitmap:${t}`,h),e&&e(h),s.manager.itemEnd(t),h}).catch(function(h){i&&i(h),Ou.set(o,h),Wi.remove(`image-bitmap:${t}`),s.manager.itemError(t),s.manager.itemEnd(t)});Wi.add(`image-bitmap:${t}`,o),s.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ea=-90,na=1,ya=class extends Qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new nn(ea,na,t,e);i.layers=this.layers,this.add(i);let s=new nn(ea,na,t,e);s.layers=this.layers,this.add(s);let a=new nn(ea,na,t,e);a.layers=this.layers,this.add(a);let l=new nn(ea,na,t,e);l.layers=this.layers,this.add(l);let o=new nn(ea,na,t,e);o.layers=this.layers,this.add(o);let h=new nn(ea,na,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,a,l,o]=e;for(let h of e)this.remove(h);if(t===li)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===aa)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,l,o,h,c]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(f,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},xc=class extends nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ef="\\[\\]\\.:\\/",vx=new RegExp("["+Ef+"]","g"),Rf="[^"+Ef+"]",yx="[^"+Ef.replace("\\.","")+"]",_x=/((?:WC+[\/:])*)/.source.replace("WC",Rf),Mx=/(WCOD+)?/.source.replace("WCOD",yx),bx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rf),wx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rf),Sx=new RegExp("^"+_x+Mx+bx+wx+"$"),Tx=["material","materials","bones","map"],Xl=["__proto__","constructor","prototype"],$u=class{constructor(t,e,n){let i=n||Fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Fe=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(vx,"")}static parseTrackName(t){let e=Sx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Tx.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let a=0;a<s.length;a++){let l=s[a];if(l.name===e||l.uuid===e)return l;let o=n(l.children);if(o)return o}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Xl.includes(n)||Xl.includes(e.objectIndex)||Xl.includes(i)||Xl.includes(s)){Jt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){Jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[i];if(a===void 0){let h=e.nodeName;Jt("PropertyBinding: Trying to update property for track: "+h+"."+i+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}if(a[s]===void 0){Jt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Fe.Composite=$u;Fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Fe.prototype.GetterByBindingType=[Fe.prototype._getValue_direct,Fe.prototype._getValue_array,Fe.prototype._getValue_arrayElement,Fe.prototype._getValue_toArray];Fe.prototype.SetterByBindingTypeAndVersioning=[[Fe.prototype._setValue_direct,Fe.prototype._setValue_direct_setNeedsUpdate,Fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_array,Fe.prototype._setValue_array_setNeedsUpdate,Fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_arrayElement,Fe.prototype._setValue_arrayElement_setNeedsUpdate,Fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_fromArray,Fe.prototype._setValue_fromArray_setNeedsUpdate,Fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wb=new Float32Array(1);var Zu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}};var ys=Ax();function Ax(){let r=new ArrayBuffer(4),t=new Float32Array(r),e=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let o=0;o<256;++o){let h=o-127;h<-27?(n[o]=0,n[o|256]=32768,i[o]=24,i[o|256]=24):h<-14?(n[o]=1024>>-h-14,n[o|256]=1024>>-h-14|32768,i[o]=-h-1,i[o|256]=-h-1):h<=15?(n[o]=h+15<<10,n[o|256]=h+15<<10|32768,i[o]=13,i[o|256]=13):h<128?(n[o]=31744,n[o|256]=64512,i[o]=24,i[o|256]=24):(n[o]=31744,n[o|256]=64512,i[o]=13,i[o|256]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),l=new Uint32Array(64);for(let o=1;o<1024;++o){let h=o<<13,c=0;for(;(h&8388608)===0;)h<<=1,c-=8388608;h&=-8388609,c+=947912704,s[o]=h|c}for(let o=1024;o<2048;++o)s[o]=939524096+(o-1024<<13);for(let o=1;o<31;++o)a[o]=o<<23;a[31]=1199570944,a[32]=2147483648;for(let o=33;o<63;++o)a[o]=2147483648+(o-32<<23);a[63]=3347054592;for(let o=1;o<64;++o)o!==32&&(l[o]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:a,offsetTable:l}}function Ex(r){Math.abs(r)>65504&&kt("DataUtils.toHalfFloat(): Value out of range."),r=fe(r,-65504,65504),ys.floatView[0]=r;let t=ys.uint32View[0],e=t>>23&511;return ys.baseTable[e]+((t&8388607)>>ys.shiftTable[e])}function Rx(r){let t=r>>10;return ys.uint32View[0]=ys.mantissaTable[ys.offsetTable[t]+(r&1023)]+ys.exponentTable[t],ys.floatView[0]}var _a=class{static toHalfFloat(t){return Ex(t)}static fromHalfFloat(t){return Rx(t)}};function Cf(r,t,e,n){let i=Cx(n);switch(e){case mf:return r*t;case wc:return r*t/i.components*i.byteLength;case Sc:return r*t/i.components*i.byteLength;case Zs:return r*t*2/i.components*i.byteLength;case Tc:return r*t*2/i.components*i.byteLength;case gf:return r*t*3/i.components*i.byteLength;case hn:return r*t*4/i.components*i.byteLength;case Ac:return r*t*4/i.components*i.byteLength;case Io:case Lo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case No:case Do:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Rc:case Pc:return Math.max(r,16)*Math.max(t,8)/4;case Ec:case Cc:return Math.max(r,8)*Math.max(t,8)/2;case Ic:case Lc:case Dc:case Uc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Nc:case Uo:case Fc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Oc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case zc:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Bc:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case kc:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Gc:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Vc:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Hc:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Wc:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case qc:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Xc:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Yc:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case $c:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Zc:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Kc:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Jc:case jc:case Qc:return Math.ceil(r/4)*Math.ceil(t/4)*16;case th:case eh:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Fo:case nh:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Cx(r){switch(r){case $n:case uf:return{byteLength:1,components:1};case Sa:case ff:case rn:return{byteLength:2,components:1};case Mc:case bc:return{byteLength:2,components:4};case ii:case _c:case _n:return{byteLength:4,components:1};case df:case pf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function s0(){let r=null,t=!1,e=null,n=null;function i(s,a){n=r.requestAnimationFrame(i),e(s,a)}return{start:function(){t!==!0&&e!==null&&r!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Ix(r){let t=new WeakMap;function e(o,h){let c=o.array,f=o.usage,u=c.byteLength,d=r.createBuffer();r.bindBuffer(h,d),r.bufferData(h,c,f),o.onUploadCallback();let p;if(c instanceof Float32Array)p=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=r.HALF_FLOAT;else if(c instanceof Uint16Array)p=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=r.SHORT;else if(c instanceof Uint32Array)p=r.UNSIGNED_INT;else if(c instanceof Int32Array)p=r.INT;else if(c instanceof Int8Array)p=r.BYTE;else if(c instanceof Uint8Array)p=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,h,c){let f=h.array,u=h.updateRanges;if(r.bindBuffer(c,o),u.length===0)r.bufferSubData(c,0,f);else{u.sort(i);let d=0;for(let p=1;p<u.length;p++){let x=u[d],m=u[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++d,u[d]=m)}u.length=d+1;for(let p=0,x=u.length;p<x;p++){let m=u[p];r.bufferSubData(c,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}h.clearUpdateRanges()}h.onUploadCallback()}function i(o,h){return o.start-h.start}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let h=t.get(o);h&&(r.deleteBuffer(h.buffer),t.delete(o))}function l(o,h){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,h));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,h),c.version=o.version}}return{get:s,remove:a,update:l}}var Lx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nx=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Dx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ux=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ox=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zx=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Bx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kx=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Gx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wx=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,qx=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Xx=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Yx=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,$x=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,jx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Qx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,tv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,ev=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,nv=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,iv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,av=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ov="gl_FragColor = linearToOutputTexel( gl_FragColor );",lv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,hv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,uv=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,fv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,pv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vv=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,yv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_v=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mv=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bv=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,wv=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Sv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tv=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Av=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ev=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Cv=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Pv=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Iv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Lv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Nv=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Dv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Uv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ov=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Gv=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qv=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Xv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yv=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,$v=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Kv=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Jv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,t1=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,e1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,n1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,i1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,s1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,r1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,a1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,o1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,l1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,c1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,h1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,u1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,f1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,d1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,p1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,m1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,g1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,x1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,v1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,y1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_1=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,M1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,b1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,w1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,S1=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,T1=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,A1=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,E1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,R1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,C1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,P1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,I1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,L1=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D1=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,z1=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,B1=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,k1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,G1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,V1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H1=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,W1=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,q1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,X1=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Y1=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Z1=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,K1=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,J1=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,j1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Q1=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ty=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ey=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,ny=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,iy=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,sy=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ry=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,ay=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,oy=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ly=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,cy=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,hy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,oe={alphahash_fragment:Lx,alphahash_pars_fragment:Nx,alphamap_fragment:Dx,alphamap_pars_fragment:Ux,alphatest_fragment:Fx,alphatest_pars_fragment:Ox,aomap_fragment:zx,aomap_pars_fragment:Bx,batching_pars_vertex:kx,batching_vertex:Gx,begin_vertex:Vx,beginnormal_vertex:Hx,bsdfs:Wx,iridescence_fragment:qx,bumpmap_pars_fragment:Xx,clipping_planes_fragment:Yx,clipping_planes_pars_fragment:$x,clipping_planes_pars_vertex:Zx,clipping_planes_vertex:Kx,color_fragment:Jx,color_pars_fragment:jx,color_pars_vertex:Qx,color_vertex:tv,common:ev,defaultnormal_vertex:nv,displacementmap_pars_vertex:iv,displacementmap_vertex:sv,emissivemap_fragment:rv,emissivemap_pars_fragment:av,colorspace_fragment:ov,colorspace_pars_fragment:lv,envmap_fragment:cv,envmap_common_pars_fragment:hv,envmap_pars_fragment:uv,envmap_pars_vertex:fv,envmap_physical_pars_fragment:wv,envmap_vertex:dv,fog_vertex:pv,fog_pars_vertex:mv,fog_fragment:gv,fog_pars_fragment:xv,gradientmap_pars_fragment:vv,lightmap_pars_fragment:yv,lights_lambert_fragment:_v,lights_lambert_pars_fragment:Mv,lights_pars_begin:bv,lights_toon_fragment:Sv,lights_toon_pars_fragment:Tv,lights_phong_fragment:Av,lights_phong_pars_fragment:Ev,lights_physical_fragment:Rv,lights_physical_pars_fragment:Cv,lights_fragment_begin:Pv,lights_fragment_maps:Iv,lights_fragment_end:Lv,lightprobes_pars_fragment:Nv,logdepthbuf_fragment:Dv,logdepthbuf_pars_fragment:Uv,logdepthbuf_pars_vertex:Fv,logdepthbuf_vertex:Ov,map_fragment:zv,map_pars_fragment:Bv,map_particle_fragment:kv,map_particle_pars_fragment:Gv,metalnessmap_fragment:Vv,metalnessmap_pars_fragment:Hv,morphinstance_vertex:Wv,morphcolor_vertex:qv,morphnormal_vertex:Xv,morphtarget_pars_vertex:Yv,morphtarget_vertex:$v,normal_fragment_begin:Zv,normal_fragment_maps:Kv,normal_pars_fragment:Jv,normal_pars_vertex:jv,normal_vertex:Qv,normalmap_pars_fragment:t1,clearcoat_normal_fragment_begin:e1,clearcoat_normal_fragment_maps:n1,clearcoat_pars_fragment:i1,iridescence_pars_fragment:s1,opaque_fragment:r1,packing:a1,premultiplied_alpha_fragment:o1,project_vertex:l1,dithering_fragment:c1,dithering_pars_fragment:h1,roughnessmap_fragment:u1,roughnessmap_pars_fragment:f1,shadowmap_pars_fragment:d1,shadowmap_pars_vertex:p1,shadowmap_vertex:m1,shadowmask_pars_fragment:g1,skinbase_vertex:x1,skinning_pars_vertex:v1,skinning_vertex:y1,skinnormal_vertex:_1,specularmap_fragment:M1,specularmap_pars_fragment:b1,tonemapping_fragment:w1,tonemapping_pars_fragment:S1,transmission_fragment:T1,transmission_pars_fragment:A1,uv_pars_fragment:E1,uv_pars_vertex:R1,uv_vertex:C1,worldpos_vertex:P1,background_vert:I1,background_frag:L1,backgroundCube_vert:N1,backgroundCube_frag:D1,cube_vert:U1,cube_frag:F1,depth_vert:O1,depth_frag:z1,distance_vert:B1,distance_frag:k1,equirect_vert:G1,equirect_frag:V1,linedashed_vert:H1,linedashed_frag:W1,meshbasic_vert:q1,meshbasic_frag:X1,meshlambert_vert:Y1,meshlambert_frag:$1,meshmatcap_vert:Z1,meshmatcap_frag:K1,meshnormal_vert:J1,meshnormal_frag:j1,meshphong_vert:Q1,meshphong_frag:ty,meshphysical_vert:ey,meshphysical_frag:ny,meshtoon_vert:iy,meshtoon_frag:sy,points_vert:ry,points_frag:ay,shadow_vert:oy,shadow_frag:ly,sprite_vert:cy,sprite_frag:hy},Go=class extends je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new mo(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new He(5,5,5),s=new cn({name:"CubemapFromEquirect",uniforms:Ar(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:bn,blending:br});s.uniforms.tEquirect.value=e;let a=new ne(i,s),l=e.minFilter;return e.minFilter===mn&&(e.minFilter=Oe),new ya(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(s)}},lh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ya(1,10,null),this._boxMesh=new ne(new He(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Es||t.mapping===$s?(this._cubemapMaterial===null&&(this._cubemapMaterial=zm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Om(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),s.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Om(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ch(r,t,e){return new Go(r,{minFilter:mn,generateMipmaps:t,type:rn,colorSpace:Vn,depthBuffer:e})}function Ra(r,t,e){return new cn({name:r,uniforms:t,vertexShader:oe.cube_vert,fragmentShader:e,side:bn,blending:br,depthTest:!1,depthWrite:!1})}function Om(r){return Ra(r+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function zm(r){return Ra(r+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var uy=256,Bm=256,fy=512,Lf=class{constructor(t){this._cubeMapGenerator=new lh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(zo(6/s),16),uy),l=Math.min(2*a,Bm),o=2/l,h=2/a,c=Math.max(Math.sqrt(Math.max(s*s-h*h/3-o*o/6,0)),.25*h);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ch(a,!1,!1),n.texture.minFilter=Oe);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=dy());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(c*c),u.level.value=Math.log2(f.width/l),u.sourceSize.value=l,u.radius.value=a>16?Math.ceil(4*c/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===Es||t.mapping===$s?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(zo(i),Bm),fy);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ch(s,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function dy(){return Ra("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Tt={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new Ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new Ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},es={basic:{uniforms:En([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:En([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Ut(0)},envMapIntensity:{value:1}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:En([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:En([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:En([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new Ut(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:En([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:En([Tt.points,Tt.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:En([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:En([Tt.common,Tt.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:En([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:En([Tt.sprite,Tt.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distance:{uniforms:En([Tt.common,Tt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distance_vert,fragmentShader:oe.distance_frag},shadow:{uniforms:En([Tt.lights,Tt.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};es.physical={uniforms:En([es.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new Ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new Ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new Ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var ah={r:0,b:0,g:0},py=new Rt,r0=new te;r0.set(-1,0,0,0,1,0,0,0,1);function my(r,t,e,n,i,s){let a=new Ut(0),l=i===!0?0:1,o,h,c=null,f=0,u=null,d=new WeakMap,p=null;function x(w){let b=w.isScene===!0?w.background:null;if(b&&b.isTexture){let y=b.mapping;(y===Es||y===$s||y===Sr||y===Co)&&w.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(w):b=t.get(b)}return b}function m(w){let b=w.background,y=d.get(w);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},d.set(w,y));let S=w.backgroundBlurriness;if(y.texture!==b||y.version!==b.pmremVersion||y.blurriness!==S){let I=b.image;if(!(I&&(b.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;p===null&&(p=new Lf(r)),y.renderTarget=p.fromTexture(b,S,y.renderTarget),y.texture!==b&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),b.addEventListener("dispose",y.onTextureDispose),y.texture=b),y.version=b.pmremVersion,y.blurriness=S}return y.renderTarget.texture}function g(w){let b=!1,y=x(w);y===null?_(a,l):y&&y.isColor&&(_(y,1),b=!0);let S=r.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,s):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(r.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function v(w,b){let y=x(b);y&&y.isCubeTexture?(h===void 0&&(h=new ne(new He(1,1,1),new cn({name:"BackgroundCubeMaterial",uniforms:Ar(es.backgroundCube.uniforms),vertexShader:es.backgroundCube.vertexShader,fragmentShader:es.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=y,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(py.makeRotationFromEuler(b.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(r0),h.material.toneMapped=ue.getTransfer(y.colorSpace)!==Ee,(c!==y||f!==y.version||u!==r.toneMapping)&&(h.material.needsUpdate=!0,c=y,f=y.version,u=r.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(o===void 0&&(o=new ne(new ln(2,2),new cn({name:"BackgroundMaterial",uniforms:Ar(es.background.uniforms),vertexShader:es.background.vertexShader,fragmentShader:es.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=y,o.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,o.material.toneMapped=ue.getTransfer(y.colorSpace)!==Ee,y.matrixAutoUpdate===!0&&y.updateMatrix(),o.material.uniforms.uvTransform.value.copy(y.matrix),(c!==y||f!==y.version||u!==r.toneMapping)&&(o.material.needsUpdate=!0,c=y,f=y.version,u=r.toneMapping),o.layers.enableAll(),w.unshift(o,o.geometry,o.material,0,0,null))}function _(w,b){w.getRGB(ah,Af(r)),e.buffers.color.setClear(ah.r,ah.g,ah.b,b,s)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(w,b=1){a.set(w),l=b,_(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,_(a,l)},render:g,addToRenderList:v,dispose:M}}function gy(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=u(null),s=i,a=!1;function l(U,O,T,P,N){let E=!1,C=f(U,P,T,O);s!==C&&(s=C,h(s.object)),E=d(U,P,T,N),E&&p(U,P,T,N),N!==null&&t.update(N,r.ELEMENT_ARRAY_BUFFER),(E||a)&&(a=!1,M(U,O,T,P),N!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function o(){return r.createVertexArray()}function h(U){return r.bindVertexArray(U)}function c(U){return r.deleteVertexArray(U)}function f(U,O,T,P){let N=P.wireframe===!0,E=n[O.id];E===void 0&&(E={},n[O.id]=E);let C=U.isInstancedMesh===!0?U.id:0,A=E[C];A===void 0&&(A={},E[C]=A);let F=A[T.id];F===void 0&&(F={},A[T.id]=F);let z=F[N];return z===void 0&&(z=u(o()),F[N]=z),z}function u(U){let O=[],T=[],P=[];for(let N=0;N<e;N++)O[N]=0,T[N]=0,P[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:T,attributeDivisors:P,object:U,attributes:{},index:null}}function d(U,O,T,P){let N=s.attributes,E=O.attributes,C=0,A=T.getAttributes();for(let F in A)if(A[F].location>=0){let V=N[F],X=E[F];if(X===void 0&&(F==="instanceMatrix"&&U.instanceMatrix&&(X=U.instanceMatrix),F==="instanceColor"&&U.instanceColor&&(X=U.instanceColor)),V===void 0||V.attribute!==X||X&&V.data!==X.data)return!0;C++}return s.attributesNum!==C||s.index!==P}function p(U,O,T,P){let N={},E=O.attributes,C=0,A=T.getAttributes();for(let F in A)if(A[F].location>=0){let V=E[F];V===void 0&&(F==="instanceMatrix"&&U.instanceMatrix&&(V=U.instanceMatrix),F==="instanceColor"&&U.instanceColor&&(V=U.instanceColor));let X={};X.attribute=V,V&&V.data&&(X.data=V.data),N[F]=X,C++}s.attributes=N,s.attributesNum=C,s.index=P}function x(){let U=s.newAttributes;for(let O=0,T=U.length;O<T;O++)U[O]=0}function m(U){g(U,0)}function g(U,O){let T=s.newAttributes,P=s.enabledAttributes,N=s.attributeDivisors;T[U]=1,P[U]===0&&(r.enableVertexAttribArray(U),P[U]=1),N[U]!==O&&(r.vertexAttribDivisor(U,O),N[U]=O)}function v(){let U=s.newAttributes,O=s.enabledAttributes;for(let T=0,P=O.length;T<P;T++)O[T]!==U[T]&&(r.disableVertexAttribArray(T),O[T]=0)}function _(U,O,T,P,N,E,C){C===!0?r.vertexAttribIPointer(U,O,T,N,E):r.vertexAttribPointer(U,O,T,P,N,E)}function M(U,O,T,P){x();let N=P.attributes,E=T.getAttributes(),C=O.defaultAttributeValues;for(let A in E){let F=E[A];if(F.location>=0){let z=N[A];if(z===void 0&&(A==="instanceMatrix"&&U.instanceMatrix&&(z=U.instanceMatrix),A==="instanceColor"&&U.instanceColor&&(z=U.instanceColor)),z!==void 0){let V=z.normalized,X=z.itemSize,K=t.get(z);if(K===void 0)continue;let W=K.buffer,j=K.type,rt=K.bytesPerElement,ut=j===r.INT||j===r.UNSIGNED_INT||z.gpuType===_c;if(z.isInterleavedBufferAttribute){let ht=z.data,Ct=ht.isInterleavedBuffer===!0?ht.stride:ht.itemSize,gt=z.offset;if(ht.isInstancedInterleavedBuffer||ht.isInstancedBufferAttribute){for(let at=0;at<F.locationSize;at++)g(F.location+at,ht.meshPerAttribute);U.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let at=0;at<F.locationSize;at++)m(F.location+at);r.bindBuffer(r.ARRAY_BUFFER,W);for(let at=0;at<F.locationSize;at++)_(F.location+at,X/F.locationSize,j,V,Ct*rt,(gt+X/F.locationSize*at)*rt,ut)}else{if(z.isInstancedBufferAttribute){for(let ht=0;ht<F.locationSize;ht++)g(F.location+ht,z.meshPerAttribute);U.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let ht=0;ht<F.locationSize;ht++)m(F.location+ht);r.bindBuffer(r.ARRAY_BUFFER,W);for(let ht=0;ht<F.locationSize;ht++)_(F.location+ht,X/F.locationSize,j,V,X*rt,X/F.locationSize*ht*rt,ut)}}else if(C!==void 0){let V=C[A];if(V!==void 0)switch(V.length){case 2:r.vertexAttrib2fv(F.location,V);break;case 3:r.vertexAttrib3fv(F.location,V);break;case 4:r.vertexAttrib4fv(F.location,V);break;default:r.vertexAttrib1fv(F.location,V)}}}}v()}function w(){I();for(let U in n){let O=n[U];for(let T in O){let P=O[T];for(let N in P){let E=P[N];for(let C in E)c(E[C].object),delete E[C];delete P[N]}}delete n[U]}}function b(U){if(n[U.id]===void 0)return;let O=n[U.id];for(let T in O){let P=O[T];for(let N in P){let E=P[N];for(let C in E)c(E[C].object),delete E[C];delete P[N]}}delete n[U.id]}function y(U){for(let O in n){let T=n[O];for(let P in T){let N=T[P];if(N[U.id]===void 0)continue;let E=N[U.id];for(let C in E)c(E[C].object),delete E[C];delete N[U.id]}}}function S(U){for(let O in n){let T=n[O],P=U.isInstancedMesh===!0?U.id:0,N=T[P];if(N!==void 0){for(let E in N){let C=N[E];for(let A in C)c(C[A].object),delete C[A];delete N[E]}delete T[P],Object.keys(T).length===0&&delete n[O]}}}function I(){R(),a=!0,s!==i&&(s=i,h(s.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:l,reset:I,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function xy(r,t,e){let n;function i(o){n=o}function s(o,h){r.drawArrays(n,o,h),e.update(h,n,1)}function a(o,h,c){c!==0&&(r.drawArraysInstanced(n,o,h,c),e.update(h,n,c))}function l(o,h,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,h,0,c);let u=0;for(let d=0;d<c;d++)u+=h[d];e.update(u,n,1)}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=l}function vy(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(y){return!(y!==hn&&n.convert(y)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(y){let S=y===rn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==$n&&y!==_n&&!S&&n.convert(y)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function o(y){if(y==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=o(h);c!==h&&(kt("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),g=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),_=r.getParameter(r.MAX_VARYING_VECTORS),M=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),w=r.getParameter(r.MAX_SAMPLES),b=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:M,maxSamples:w,samples:b}}function yy(r){let t=this,e=null,n=0,i=!1,s=!1,a=new Ai,l=new te,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||i;return i=u,n=f.length,d},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,u){e=c(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,g=r.get(f);if(!i||p===null||p.length===0||s&&!m)s?c(null):h();else{let v=s?0:n,_=v*4,M=g.clippingState||null;o.value=M,M=c(p,u,_,d);for(let w=0;w!==_;++w)M[w]=e[w];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function h(){o.value!==e&&(o.value=e,o.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(f,u,d,p){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=o.value,p!==!0||m===null){let g=d+x*4,v=u.matrixWorldInverse;l.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let _=0,M=d;_!==x;++_,M+=4)a.copy(f[_]).applyMatrix4(v,l),a.normal.toArray(m,M),m[M+3]=a.constant}o.value=m,o.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var km=256,_y=3,My=20,a0=256,o0=16,by=3,wy=new k,Sy=new Ut,Ea=class r{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new lh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,s={}){let{size:a=256,position:l=wy}=s,o=this._renderer;this._setSize(a);let h=this._allocateTarget(),c=this._getSourceTarget(!0);e>0&&(c.texture.mipmapsAutoUpdate=!1);let f=o.autoClear,u=o.autoClearColor,d=o.autoClearDepth,p=o.autoClearStencil,x=t.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,x===null&&(t.background=o.getClearColor(Sy));let m=new ya(n,i,c);return m.position.copy(l),m.update(o,t),o.autoClear=f,o.autoClearColor=u,o.autoClearDepth=d,o.autoClearStencil=p,t.background=x,e>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(km,zo(t))}_fromTexture(t,e){t.mapping===Es||t.mapping===$s?this._setSize(t.image.length===0?km:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=ch(t,!1,!1),n=Math.log2(t)-_y;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ch(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ty(),this._integrationMaterial=Ay());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/o0);for(let a=0;a<=n;a++){let l=r.lodToRoughness(a,n);if(a>n-by)s.roughness.value=l,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let o=l>0?Math.log2(e)+.5*Math.log2(6/(a0*Math.pow(l,4)))+.5:0;i.roughness.value=l,i.lodBias.value=o,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Ey());let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,n)}};function Ty(){return Ra("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${a0}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ay(){return Ra("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:o0}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ey(){return Ra("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${My}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Ry(r){let t=new WeakMap,e=new WeakMap,n=null;function i(u,d=!1){return u==null?null:d?a(u):s(u)}function s(u){if(u&&u.isTexture){let d=u.mapping;if(d===Sr||d===Co)if(t.has(u)){let p=t.get(u).texture;return l(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new Go(p.height);return x.fromEquirectangularTexture(r,u),t.set(u,x),u.addEventListener("dispose",h),l(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===Sr||d===Co,x=d===Es||d===$s;if(p||x){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Ea(r)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let v=u.image;return p&&v&&v.height>0||x&&v&&o(v)?(n===null&&(n=new Ea(r)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",c),m.texture):null}}}return u}function l(u,d){return d===Sr?u.mapping=Es:d===Co&&(u.mapping=$s),u}function o(u){let d=0,p=6;for(let x=0;x<p;x++)u[x]!==void 0&&d++;return d===p}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:f}}function Cy(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=r.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&ci("WebGLRenderer: "+n+" extension not supported."),i}}}function Py(r,t,e,n){let i={},s=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function l(p){o(p.target)}function o(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",l),delete i[p.id],a.unregister(p);let x=s.get(p);x&&(t.remove(x),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function h(p,x){return i[x.id]!==void 0||(x.addEventListener("dispose",l),i[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function c(p){let x=p.attributes;for(let m in x)t.update(x[m],r.ARRAY_BUFFER)}function f(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=x!==null?x.count:m.count-1,_=m.count>=65535?fa:ua,M=new _(Math.ceil(v/3)*6,1),w=M.array;if(x!==null){let y=x.array;g=x.version;for(let S=0,I=0;S<v;S+=3){let R=y[S+0],U=y[S+1],O=y[S+2];w[I++]=R,w[I++]=U,w[I++]=U,w[I++]=O,w[I++]=O,w[I++]=R}}else{g=m.version;for(let y=0,S=0;y<v;y+=3){let I=y+0,R=y+1,U=y+2;w[S++]=I,w[S++]=R,w[S++]=R,w[S++]=U,w[S++]=U,w[S++]=I}}M.version=g;let b=s.get(p);b&&t.remove(b),s.set(p,M)}function u(p){let x=s.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&f(p)}else f(p);return s.get(p)}function d(){for(let p in i){let x=i[p].deref();x!==void 0&&o(x)}}return{get:h,update:c,getWireframeAttribute:u,dispose:d}}function Iy(r,t,e){let n;function i(f){n=f}let s,a;function l(f){s=f.type,a=f.bytesPerElement}function o(f,u){r.drawElements(n,u,s,f*a),e.update(u,n,1)}function h(f,u,d){d!==0&&(r.drawElementsInstanced(n,u,s,f*a,d),e.update(u,n,d))}function c(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,s,f,0,d);let x=0;for(let m=0;m<d;m++)x+=u[m];e.update(x,n,1)}this.setMode=i,this.setIndex=l,this.render=o,this.renderInstances=h,this.renderMultiDraw=c}function Ly(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,l){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=l*(s/3);break;case r.LINES:e.lines+=l*(s/2);break;case r.LINE_STRIP:e.lines+=l*(s-1);break;case r.LINE_LOOP:e.lines+=l*s;break;case r.POINTS:e.points+=l*s;break;default:Jt("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Ny(r,t,e){let n=new WeakMap,i=new pe;function s(a,l,o){let h=a.morphTargetInfluences,c=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,f=c!==void 0?c.length:0,u=n.get(l);if(u===void 0||u.count!==f){let I=function(){y.dispose(),n.delete(l),l.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let d=l.morphAttributes.position!==void 0,p=l.morphAttributes.normal!==void 0,x=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],g=l.morphAttributes.normal||[],v=l.morphAttributes.color||[],_=0;d===!0&&(_=1),p===!0&&(_=2),x===!0&&(_=3);let M=l.attributes.position.count*_,w=1;M>t.maxTextureSize&&(w=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*w*4*f),y=new gr(b,M,w,f);y.type=_n,y.needsUpdate=!0;let S=_*4;for(let R=0;R<f;R++){let U=m[R],O=g[R],T=v[R],P=M*w*4*R;for(let N=0;N<U.count;N++){let E=N*S;d===!0&&(i.fromBufferAttribute(U,N),b[P+E+0]=i.x,b[P+E+1]=i.y,b[P+E+2]=i.z,b[P+E+3]=0),p===!0&&(i.fromBufferAttribute(O,N),b[P+E+4]=i.x,b[P+E+5]=i.y,b[P+E+6]=i.z,b[P+E+7]=0),x===!0&&(i.fromBufferAttribute(T,N),b[P+E+8]=i.x,b[P+E+9]=i.y,b[P+E+10]=i.z,b[P+E+11]=T.itemSize===4?i.w:1)}}u={count:f,texture:y,size:new Ht(M,w)},n.set(l,u),l.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(r,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<h.length;x++)d+=h[x];let p=l.morphTargetsRelative?1:1-d;o.getUniforms().setValue(r,"morphTargetBaseInfluence",p),o.getUniforms().setValue(r,"morphTargetInfluences",h)}o.getUniforms().setValue(r,"morphTargetsTexture",u.texture,e),o.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}return{update:s}}function Dy(r,t,e,n,i){let s=new WeakMap;function a(h){let c=i.render.frame,f=h.geometry,u=t.get(h,f);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",o)===!1&&h.addEventListener("dispose",o),s.get(h)!==c&&(e.update(h.instanceMatrix,r.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,r.ARRAY_BUFFER),s.set(h,c))),h.isSkinnedMesh){let d=h.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function l(){s=new WeakMap}function o(h){let c=h.target;c.removeEventListener("dispose",o),n.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:l}}var Uy={[nf]:"LINEAR_TONE_MAPPING",[sf]:"REINHARD_TONE_MAPPING",[rf]:"CINEON_TONE_MAPPING",[af]:"ACES_FILMIC_TONE_MAPPING",[lf]:"AGX_TONE_MAPPING",[cf]:"NEUTRAL_TONE_MAPPING",[of]:"CUSTOM_TONE_MAPPING"};function Fy(r,t,e,n,i,s){let a=new je(t,e,{type:r,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,h=null,c=new re;c.setAttribute("position",new Vt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Vt([0,2,0,0,2,0],2));let f=new lc({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new ne(c,f),d=new Ni(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,v=null,_=[],M=!1,w=performance.now();this.setSize=function(b,y){a.setSize(b,y),l!==null&&l.setSize(b,y),o!==null&&o.setSize(b,y);for(let S=0;S<_.length;S++){let I=_[S];I.setSize&&I.setSize(b,y)}},this.setEffects=function(b){_=b,M=_.length>0&&_[0].isRenderPass===!0;let y=a.width,S=a.height;_.length>0&&l===null&&(l=new je(y,S,{type:rn,depthBuffer:!1,stencilBuffer:!1}),o=new je(y,S,{type:rn,depthBuffer:!1,stencilBuffer:!1}));let I=i===!0&&_.some(R=>R.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&h===null&&(h=new Ii(y,S),s===!0&&(h.format=Ji,h.type=Tr)),a.dispose(),a.depthTexture=I?h:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let R=0;R<_.length;R++){let U=_[R];U.setSize&&U.setSize(y,S),I&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(h)}},this.begin=function(b,y){if(m||b.toneMapping===fi&&_.length===0)return!1;if(v=y,y!==null){let S=y.width,I=y.height;(a.width!==S||a.height!==I)&&this.setSize(S,I)}return M===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=fi,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=g,m=!0;let y=performance.now(),S=(y-w)/1e3;w=y;let I=a,R=l;for(let U=0;U<_.length;U++){let O=_[U];O.enabled!==!1&&(O.render(b,R,I,S),O.needsSwap!==!1&&(I=R,R=R===l?o:l))}if(p!==b.outputColorSpace||x!==b.toneMapping){p=b.outputColorSpace,x=b.toneMapping,f.defines={},ue.getTransfer(p)===Ee&&(f.defines.SRGB_TRANSFER="");let U=Uy[x];U&&(f.defines[U]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=I.texture,b.setRenderTarget(v),b.render(u,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),h!==null&&h.dispose(),c.dispose(),f.dispose()}}var l0=new sn,c0=new Ii(1,1),h0=new go(1),u0=new gr,f0=new sc,d0=new mo,Gm=[],Vm=[],Hm=new Float32Array(16),Wm=new Float32Array(9),qm=new Float32Array(4);function Ca(r,t,e){let n=r[0];if(n<=0||n>0)return r;let i=t*e,s=Gm[i];if(s===void 0&&(s=new Float32Array(i),Gm[i]=s),t!==0){n.toArray(s,0);for(let a=1,l=0;a!==t;++a)l+=e,r[a].toArray(s,l)}return s}function gn(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function xn(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function uh(r,t){let e=Vm[t];e===void 0&&(e=new Int32Array(t),Vm[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function Oy(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function zy(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;r.uniform2fv(this.addr,t),xn(e,t)}}function By(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(gn(e,t))return;r.uniform3fv(this.addr,t),xn(e,t)}}function ky(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;r.uniform4fv(this.addr,t),xn(e,t)}}function Gy(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,n))return;qm.set(n),r.uniformMatrix2fv(this.addr,!1,qm),xn(e,n)}}function Vy(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,n))return;Wm.set(n),r.uniformMatrix3fv(this.addr,!1,Wm),xn(e,n)}}function Hy(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,n))return;Hm.set(n),r.uniformMatrix4fv(this.addr,!1,Hm),xn(e,n)}}function Wy(r,t){let e=this.cache;t=Number(t),e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function qy(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;r.uniform2iv(this.addr,t),xn(e,t)}}function Xy(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;r.uniform3iv(this.addr,t),xn(e,t)}}function Yy(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;r.uniform4iv(this.addr,t),xn(e,t)}}function $y(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function Zy(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;r.uniform2uiv(this.addr,t),xn(e,t)}}function Ky(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;r.uniform3uiv(this.addr,t),xn(e,t)}}function Jy(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;r.uniform4uiv(this.addr,t),xn(e,t)}}function fh(r){return r.version===0&&(r.compareFunction=_f,r.needsUpdate=!0),r}function jy(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?s=fh(c0):s=l0,e.setTexture2D(t||s,i)}function Qy(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||f0,i)}function t_(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=fh(h0):s=d0,e.setTextureCube(t||s,i)}function e_(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||u0,i)}function n_(r){switch(r){case 5126:return Oy;case 35664:return zy;case 35665:return By;case 35666:return ky;case 35674:return Gy;case 35675:return Vy;case 35676:return Hy;case 5124:case 35670:return Wy;case 35667:case 35671:return qy;case 35668:case 35672:return Xy;case 35669:case 35673:return Yy;case 5125:return $y;case 36294:return Zy;case 36295:return Ky;case 36296:return Jy;case 35678:case 36198:case 36298:case 36306:case 35682:return jy;case 35679:case 36299:case 36307:return Qy;case 35680:case 36300:case 36308:case 36293:return t_;case 36289:case 36303:case 36311:case 36292:return e_}}function i_(r,t){r.uniform1fv(this.addr,t)}function s_(r,t){let e=Ca(t,this.size,2);r.uniform2fv(this.addr,e)}function r_(r,t){let e=Ca(t,this.size,3);r.uniform3fv(this.addr,e)}function a_(r,t){let e=Ca(t,this.size,4);r.uniform4fv(this.addr,e)}function o_(r,t){let e=Ca(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function l_(r,t){let e=Ca(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function c_(r,t){let e=Ca(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function h_(r,t){r.uniform1iv(this.addr,t)}function u_(r,t){r.uniform2iv(this.addr,t)}function f_(r,t){r.uniform3iv(this.addr,t)}function d_(r,t){r.uniform4iv(this.addr,t)}function p_(r,t){r.uniform1uiv(this.addr,t)}function m_(r,t){r.uniform2uiv(this.addr,t)}function g_(r,t){r.uniform3uiv(this.addr,t)}function x_(r,t){r.uniform4uiv(this.addr,t)}function v_(r,t,e){let n=this.cache,i=t.length,s=uh(e,i);gn(n,s)||(r.uniform1iv(this.addr,s),xn(n,s));let a;this.type===r.SAMPLER_2D_SHADOW?a=fh(c0):a=l0;for(let l=0;l!==i;++l)e.setTexture2D(t[l]||a,s[l])}function y_(r,t,e){let n=this.cache,i=t.length,s=uh(e,i);gn(n,s)||(r.uniform1iv(this.addr,s),xn(n,s));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||f0,s[a])}function __(r,t,e){let n=this.cache,i=t.length,s=uh(e,i);gn(n,s)||(r.uniform1iv(this.addr,s),xn(n,s));let a;this.type===r.SAMPLER_CUBE_SHADOW?a=fh(h0):a=d0;for(let l=0;l!==i;++l)e.setTextureCube(t[l]||a,s[l])}function M_(r,t,e){let n=this.cache,i=t.length,s=uh(e,i);gn(n,s)||(r.uniform1iv(this.addr,s),xn(n,s));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||u0,s[a])}function b_(r){switch(r){case 5126:return i_;case 35664:return s_;case 35665:return r_;case 35666:return a_;case 35674:return o_;case 35675:return l_;case 35676:return c_;case 5124:case 35670:return h_;case 35667:case 35671:return u_;case 35668:case 35672:return f_;case 35669:case 35673:return d_;case 5125:return p_;case 36294:return m_;case 36295:return g_;case 36296:return x_;case 35678:case 36198:case 36298:case 36306:case 35682:return v_;case 35679:case 36299:case 36307:return y_;case 35680:case 36300:case 36308:case 36293:return __;case 36289:case 36303:case 36311:case 36292:return M_}}var Nf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=n_(e.type)}},Df=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=b_(e.type)}},Uf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let l=i[s];l.setValue(t,e[l.id],n)}}},Pf=/(\w+)(\])?(\[|\.)?/g;function Xm(r,t){r.seq.push(t),r.map[t.id]=t}function w_(r,t,e){let n=r.name,i=n.length;for(Pf.lastIndex=0;;){let s=Pf.exec(n),a=Pf.lastIndex,l=s[1],o=s[2]==="]",h=s[3];if(o&&(l=l|0),h===void 0||h==="["&&a+2===i){Xm(e,h===void 0?new Nf(l,r,t):new Df(l,r,t));break}else{let f=e.map[l];f===void 0&&(f=new Uf(l),Xm(e,f)),e=f}}}var Aa=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=t.getActiveUniform(e,a),o=t.getUniformLocation(e,l.name);w_(l,o,this)}let i=[],s=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):s.push(a);i.length>0&&(this.seq=i.concat(s))}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,a=e.length;s!==a;++s){let l=e[s],o=n[l.id];o.needsUpdate!==!1&&l.setValue(t,o.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function Ym(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}var S_=37297,T_=0;function A_(r,t){let e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=i;a<s;a++){let l=a+1;n.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return n.join(`
`)}var $m=new te;function E_(r){ue._getMatrix($m,ue.workingColorSpace,r);let t=`mat3( ${$m.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(r)){case so:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return kt("WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function Zm(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+A_(r.getShaderSource(t),l)}else return s}function R_(r,t){let e=E_(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var C_={[nf]:"Linear",[sf]:"Reinhard",[rf]:"Cineon",[af]:"ACESFilmic",[lf]:"AgX",[cf]:"Neutral",[of]:"Custom"};function P_(r,t){let e=C_[t];return e===void 0?(kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var oh=new k;function I_(){ue.getLuminanceCoefficients(oh);let r=oh.x.toFixed(4),t=oh.y.toFixed(4),e=oh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function L_(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ko).join(`
`)}function N_(r){let t=[];for(let e in r){let n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function D_(r,t){let e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(t,i),a=s.name,l=1;s.type===r.FLOAT_MAT2&&(l=2),s.type===r.FLOAT_MAT3&&(l=3),s.type===r.FLOAT_MAT4&&(l=4),e[a]={type:s.type,location:r.getAttribLocation(t,a),locationSize:l}}return e}function ko(r){return r!==""}function Km(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Jm(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var U_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ff(r){return r.replace(U_,F_)}function F_(r,t){let e=oe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ff(e)}var O_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jm(r){return r.replace(O_,z_)}function z_(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Qm(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var B_={[Mr]:"SHADOWMAP_TYPE_PCF",[Ma]:"SHADOWMAP_TYPE_VSM"};function k_(r){return B_[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var G_={[$s]:"ENVMAP_MODE_REFRACTION"};function V_(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":G_[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var H_={[ef]:"ENVMAP_BLENDING_MULTIPLY",[xm]:"ENVMAP_BLENDING_MIX",[vm]:"ENVMAP_BLENDING_ADD"};function W_(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":H_[r.combine]||"ENVMAP_BLENDING_NONE"}function q_(r,t,e,n){let i=r.getContext(),s=e.defines,a=e.vertexShader,l=e.fragmentShader,o=k_(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=V_(e),f=W_(e),u=L_(e),d=N_(s),p=i.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ko).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ko).join(`
`),m.length>0&&(m+=`
`)):(x=[Qm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ko).join(`
`),m=[Qm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fi?"#define TONE_MAPPING":"",e.toneMapping!==fi?oe.tonemapping_pars_fragment:"",e.toneMapping!==fi?P_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,R_("linearToOutputTexel",e.outputColorSpace),I_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ko).join(`
`)),a=Ff(a),a=Km(a,e),a=Jm(a,e),l=Ff(l),l=Km(l,e),l=Jm(l,e),a=jm(a),l=jm(l),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===bf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===bf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+x+a,_=g+m+l,M=Ym(i,i.VERTEX_SHADER,v),w=Ym(i,i.FRAGMENT_SHADER,_);i.attachShader(p,M),i.attachShader(p,w),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function b(R){if(r.debug.checkShaderErrors){let U=i.getProgramInfoLog(p)||"",O=i.getShaderInfoLog(M)||"",T=i.getShaderInfoLog(w)||"",P=U.trim(),N=O.trim(),E=T.trim(),C=!0,A=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(C=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,p,M,w);else{let F=Zm(i,M,"vertex"),z=Zm(i,w,"fragment");Jt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+P+`
`+F+`
`+z)}else P!==""?kt("WebGLProgram: Program Info Log:",P):(N===""||E==="")&&(A=!1);A&&(R.diagnostics={runnable:C,programLog:P,vertexShader:{log:N,prefix:x},fragmentShader:{log:E,prefix:m}})}i.deleteShader(M),i.deleteShader(w),y=new Aa(i,p),S=D_(i,p)}let y;this.getUniforms=function(){return y===void 0&&b(this),y};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=i.getProgramParameter(p,S_)),I},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=T_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=w,this}var X_=0,Of=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new zf(t),e.set(t,n)),n}},zf=class{constructor(t){this.id=X_++,this.code=t,this.usedTimes=0}};function Y_(r){return r===Zs||r===Uo||r===Fo}function $_(r,t,e,n,i,s){let a=new ao,l=new Of,o=new Set,h=[],c=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(y){return o.add(y),y===0?"uv":`uv${y}`}function p(y,S,I,R,U,O){let T=R.fog,P=U.geometry,N=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?R.environment:null,E=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,C=t.get(y.envMap||N,E),A=u[y.type],F=n.precision;y.precision!==null&&(F=n.getMaxPrecision(y.precision),F!==y.precision&&kt("WebGLProgram.getParameters:",y.precision,"not supported, using",F,"instead."));let z=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,V=z!==void 0?z.length:0,X=0;P.morphAttributes.position!==void 0&&(X=1),P.morphAttributes.normal!==void 0&&(X=2),P.morphAttributes.color!==void 0&&(X=3);let K,W,j,rt;if(A){let St=es[A];K=St.vertexShader,W=St.fragmentShader}else{K=y.vertexShader,W=y.fragmentShader;let St=l.getVertexShaderStage(y),he=l.getFragmentShaderStage(y);l.update(y,St,he),j=St.id,rt=he.id}let ut=r.getRenderTarget(),ht=r.state.buffers.depth.getReversed(),Ct=U.isInstancedMesh===!0,gt=U.isBatchedMesh===!0,at=!!y.map,Gt=!!y.matcap,Xt=!!C,Ot=Xt&&C.isPMREMTexture===!0,Me=!!y.aoMap,Qt=!!y.lightMap,Le=!!y.bumpMap&&y.wireframe===!1,se=!!y.normalMap,De=!!y.displacementMap,Te=!!y.emissiveMap,Mn=!!y.metalnessMap,On=!!y.roughnessMap,zn=y.anisotropy>0,q=y.clearcoat>0,ai=y.diffuseRoughness>0,$e=y.dispersion>0,Ze=y.retroreflectivity>0,xt=y.iridescence>0,dn=y.sheen>0,Zt=y.transmission>0,ee=zn&&!!y.anisotropyMap,B=q&&!!y.clearcoatMap,L=q&&!!y.clearcoatNormalMap,$=q&&!!y.clearcoatRoughnessMap,ot=ai&&!!y.diffuseRoughnessMap,st=xt&&!!y.iridescenceMap,pt=xt&&!!y.iridescenceThicknessMap,vt=dn&&!!y.sheenColorMap,nt=dn&&!!y.sheenRoughnessMap,it=!!y.specularMap,mt=!!y.specularColorMap,Pt=!!y.specularIntensityMap,G=Zt&&!!y.transmissionMap,tt=Zt&&!!y.thicknessMap,lt=!!y.gradientMap,dt=!!y.alphaMap,Mt=y.alphaTest>0,wt=!!y.alphaHash,Kt=!!y.extensions,ct=fi;y.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(ct=r.toneMapping);let le=Ot?C.isCompressedCubeTexture?C.image[0].mipmaps:C.mipmaps:null,zt={shaderID:A,shaderType:y.type,shaderName:y.name,vertexShader:K,fragmentShader:W,defines:y.defines,customVertexShaderID:j,customFragmentShaderID:rt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:F,batching:gt,batchingColor:gt&&U._colorsTexture!==null,instancing:Ct,instancingColor:Ct&&U.instanceColor!==null,instancingMorph:Ct&&U.morphTexture!==null,outputColorSpace:ut===null?r.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:ue.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:at,matcap:Gt,envMap:Xt,envMapMode:Xt&&C.mapping,envMapPMREM:Ot,envMapMaxLod:Ot?le.length-1:null,envMapSize:Ot?le[0].width:null,aoMap:Me,lightMap:Qt,bumpMap:Le,normalMap:se,displacementMap:De,emissiveMap:Te,normalMapObjectSpace:se&&y.normalMapType===bm,normalMapTangentSpace:se&&y.normalMapType===ih,packedNormalMap:se&&y.normalMapType===ih&&Y_(y.normalMap.format),metalnessMap:Mn,roughnessMap:On,anisotropy:zn,anisotropyMap:ee,clearcoat:q,clearcoatMap:B,clearcoatNormalMap:L,clearcoatRoughnessMap:$,diffuseRoughness:ai,diffuseRoughnessMap:ot,dispersion:$e,retroreflection:Ze,iridescence:xt,iridescenceMap:st,iridescenceThicknessMap:pt,sheen:dn,sheenColorMap:vt,sheenRoughnessMap:nt,specularMap:it,specularColorMap:mt,specularIntensityMap:Pt,transmission:Zt,transmissionMap:G,thicknessMap:tt,gradientMap:lt,opaque:y.transparent===!1&&y.blending===ba&&y.alphaToCoverage===!1,alphaMap:dt,alphaTest:Mt,alphaHash:wt,combine:y.combine,mapUv:at&&d(y.map.channel),aoMapUv:Me&&d(y.aoMap.channel),lightMapUv:Qt&&d(y.lightMap.channel),bumpMapUv:Le&&d(y.bumpMap.channel),normalMapUv:se&&d(y.normalMap.channel),displacementMapUv:De&&d(y.displacementMap.channel),emissiveMapUv:Te&&d(y.emissiveMap.channel),metalnessMapUv:Mn&&d(y.metalnessMap.channel),roughnessMapUv:On&&d(y.roughnessMap.channel),anisotropyMapUv:ee&&d(y.anisotropyMap.channel),clearcoatMapUv:B&&d(y.clearcoatMap.channel),clearcoatNormalMapUv:L&&d(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&d(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&d(y.diffuseRoughnessMap.channel),iridescenceMapUv:st&&d(y.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&d(y.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&d(y.sheenColorMap.channel),sheenRoughnessMapUv:nt&&d(y.sheenRoughnessMap.channel),specularMapUv:it&&d(y.specularMap.channel),specularColorMapUv:mt&&d(y.specularColorMap.channel),specularIntensityMapUv:Pt&&d(y.specularIntensityMap.channel),transmissionMapUv:G&&d(y.transmissionMap.channel),thicknessMapUv:tt&&d(y.thicknessMap.channel),alphaMapUv:dt&&d(y.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(se||zn),vertexNormals:!!P.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!P.attributes.uv&&(at||dt),fog:!!T,useFog:y.fog===!0,fogExp2:!!T&&T.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||P.attributes.normal===void 0&&se===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ht,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:X,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(St=>St.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:r.shadowMap.enabled&&I.length>0,shadowMapType:r.shadowMap.type,toneMapping:ct,decodeVideoTexture:at&&y.map.isVideoTexture===!0&&ue.getTransfer(y.map.colorSpace)===Ee,decodeVideoTextureEmissive:Te&&y.emissiveMap.isVideoTexture===!0&&ue.getTransfer(y.emissiveMap.colorSpace)===Ee,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ae,flipSided:y.side===bn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Kt&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&y.extensions.multiDraw===!0||gt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return zt.vertexUv1s=o.has(1),zt.vertexUv2s=o.has(2),zt.vertexUv3s=o.has(3),o.clear(),zt}function x(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let I in y.defines)S.push(I),S.push(y.defines[I]);return y.isRawShaderMaterial===!1&&(m(S,y),g(S,y)),S.push(y.customProgramCacheKey),S.join()}function m(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapPMREM),y.push(S.envMapMaxLod),y.push(S.envMapSize),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.diffuseRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.numSunLights),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numSunLightShadows),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbeGrids),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function g(y,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function v(y){let S=u[y.type],I;if(S){let R=es[S];I=Dm.clone(R.uniforms)}else I=y.uniforms;return I}function _(y,S){let I=c.get(S);return I!==void 0?++I.usedTimes:(I=new q_(r,S,y,i),h.push(I),c.set(S,I)),I}function M(y){if(--y.usedTimes===0){let S=h.indexOf(y);h[S]=h[h.length-1],h.pop(),c.delete(y.cacheKey),y.destroy()}}function w(y){l.remove(y)}function b(){l.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:_,releaseProgram:M,releaseShaderCache:w,programs:h,dispose:b}}function Z_(){let r=new WeakMap;function t(a){return r.has(a)}function e(a){let l=r.get(a);return l===void 0&&(l={},r.set(a,l)),l}function n(a){r.delete(a)}function i(a,l,o){r.get(a)[l]=o}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function K_(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function t0(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function e0(){let r=[],t=0,e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function l(u,d,p,x,m,g){let v=r[t];return v===void 0?(v={id:u.id,object:u,geometry:d,material:p,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:g},r[t]=v):(v.id=u.id,v.object=u,v.geometry=d,v.material=p,v.materialVariant=a(u),v.groupOrder=x,v.renderOrder=u.renderOrder,v.z=m,v.group=g),t++,v}function o(u,d,p,x,m,g,v){v.reversedDepth===!0&&(m=-m);let _=l(u,d,p,x,m,g);p.transmission>0?n.push(_):p.transparent===!0?i.push(_):e.push(_)}function h(u,d,p,x,m,g){let v=l(u,d,p,x,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?i.unshift(v):e.unshift(v)}function c(u,d){e.length>1&&e.sort(u||K_),n.length>1&&n.sort(d||t0),i.length>1&&i.sort(d||t0)}function f(){for(let u=t,d=r.length;u<d;u++){let p=r[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:o,unshift:h,finish:f,sort:c}}function J_(){let r=new WeakMap;function t(n,i){let s=r.get(n),a;return s===void 0?(a=new e0,r.set(n,[a])):i>=s.length?(a=new e0,s.push(a)):a=s[i],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function j_(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new Ut};break;case"SpotLight":e={position:new k,direction:new k,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new k,halfWidth:new k,halfHeight:new k};break}return r[t.id]=e,e}}}function Q_(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var tM=0;function eM(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function nM(r){let t=new j_,e=Q_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new k,s=new Rt,a=new Rt;function l(h){let c=0,f=0,u=0,d=0,p=0,x=0,m=0,g=0,v=0,_=0,M=0,w=0,b=0,y=0,S=0,I=0;h.sort(eM);for(let U=0,O=h.length;U<O;U++){let T=h[U],P=T.color,N=T.intensity,E=T.distance,C=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===Zs?C=T.shadow.map.texture:C=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)c+=P.r*N,f+=P.g*N,u+=P.b*N;else if(T.isSunLight){let A=t.get(T);if(A.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let F=T.shadow,z=e.get(T);z.shadowIntensity=F.intensity,z.shadowBias=F.bias,z.shadowNormalBias=F.normalBias,z.shadowRadius=F.radius,z.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),n.sunShadow[p]=z,n.sunShadowMap[p]=C;let V=F.getViewportCount();for(let X=0;X<V;X++)n.sunShadowMatrix[x+X]=F.getMatrix(X),n.sunShadowCascade[x+X]=F._cascadeData[X];x+=V,p++}n.sun[d]=A,d++}else if(T.isDirectionalLight){let A=t.get(T);if(A.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let F=T.shadow,z=e.get(T);z.shadowIntensity=F.intensity,z.shadowBias=F.bias,z.shadowNormalBias=F.normalBias,z.shadowRadius=F.radius,z.shadowMapSize=F.mapSize,n.directionalShadow[m]=z,n.directionalShadowMap[m]=C,n.directionalShadowMatrix[m]=T.shadow.matrix,w++}n.directional[m]=A,m++}else if(T.isSpotLight){let A=t.get(T);A.position.setFromMatrixPosition(T.matrixWorld),A.color.copy(P).multiplyScalar(N),A.distance=E,A.coneCos=Math.cos(T.angle),A.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),A.decay=T.decay,n.spot[v]=A;let F=T.shadow;if(T.map&&(n.spotLightMap[S]=T.map,S++,F.updateMatrices(T),T.castShadow&&I++),n.spotLightMatrix[v]=F.matrix,T.castShadow){let z=e.get(T);z.shadowIntensity=F.intensity,z.shadowBias=F.bias,z.shadowNormalBias=F.normalBias,z.shadowRadius=F.radius,z.shadowMapSize=F.mapSize,n.spotShadow[v]=z,n.spotShadowMap[v]=C,y++}v++}else if(T.isRectAreaLight){let A=t.get(T);A.color.copy(P).multiplyScalar(N),A.halfWidth.set(T.width*.5,0,0),A.halfHeight.set(0,T.height*.5,0),n.rectArea[_]=A,_++}else if(T.isPointLight){let A=t.get(T);if(A.color.copy(T.color).multiplyScalar(T.intensity),A.distance=T.distance,A.decay=T.decay,T.castShadow){let F=T.shadow,z=e.get(T);z.shadowIntensity=F.intensity,z.shadowBias=F.bias,z.shadowNormalBias=F.normalBias,z.shadowRadius=F.radius,z.shadowMapSize=F.mapSize,z.shadowCameraNear=F.camera.near,z.shadowCameraFar=F.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=C,n.pointShadowMatrix[g]=T.shadow.matrix,b++}n.point[g]=A,g++}else if(T.isHemisphereLight){let A=t.get(T);A.skyColor.copy(T.color).multiplyScalar(N),A.groundColor.copy(T.groundColor).multiplyScalar(N),n.hemi[M]=A,M++}}_>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=f,n.ambient[2]=u;let R=n.hash;(R.sunLength!==d||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==_||R.hemiLength!==M||R.numSunShadows!==p||R.numDirectionalShadows!==w||R.numPointShadows!==b||R.numSpotShadows!==y||R.numSpotMaps!==S)&&(n.sun.length=d,n.directional.length=m,n.spot.length=v,n.rectArea.length=_,n.point.length=g,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+S-I,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=I,R.sunLength=d,R.directionalLength=m,R.pointLength=g,R.spotLength=v,R.rectAreaLength=_,R.hemiLength=M,R.numSunShadows=p,R.numDirectionalShadows=w,R.numPointShadows=b,R.numSpotShadows=y,R.numSpotMaps=S,n.version=tM++)}function o(h,c){let f=0,u=0,d=0,p=0,x=0,m=0,g=c.matrixWorldInverse;for(let v=0,_=h.length;v<_;v++){let M=h[v];if(M.isSunLight){let w=n.sun[f];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(g),f++}else if(M.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(g),u++}else if(M.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let w=n.rectArea[x];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),a.identity(),s.copy(M.matrixWorld),s.premultiply(g),a.extractRotation(s),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let w=n.point[d];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:l,setupView:o,state:n}}function n0(r){let t=new nM(r),e=[],n=[],i=[];function s(f){c.camera=f,e.length=0,n.length=0,i.length=0}function a(f){f.isLightProbeGrid?i.push(f):e.push(f)}function l(f){n.push(f)}function o(){t.setup(e),i.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function h(f){t.setupView(e,f)}let c={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:c,setupLights:o,setupLightsView:h,pushLight:a,pushShadow:l}}function iM(r){let t=new WeakMap;function e(i,s=0){let a=t.get(i),l;return a===void 0?(l=new n0(r),t.set(i,[l])):s>=a.length?(l=new n0(r),a.push(l)):l=a[s],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var sM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,aM=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],oM=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],i0=new Rt,Bo=new k,If=new k;function lM(r,t,e){let n=new qs,i=new Ht,s=new Ht,a=new pe,l=new Xs,o=new cc,h={},c=e.maxTextureSize,f={[Ki]:bn,[bn]:Ki,[ae]:ae},u=new cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ht},radius:{value:4}},vertexShader:sM,fragmentShader:rM}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new re;p.setAttribute("position",new Yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ne(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mr;let g=this.type;this.render=function(b,y,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===tm&&(kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Mr);let I=r.getRenderTarget(),R=r.getActiveCubeFace(),U=r.getActiveMipmapLevel(),O=r.state;O.setBlending(br),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let T=g!==this.type;T&&y.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(N=>N.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,N=b.length;P<N;P++){let E=b[P],C=E.shadow;if(C===void 0){kt("WebGLShadowMap:",E,"has no shadow.");continue}if(C.autoUpdate===!1&&C.needsUpdate===!1)continue;i.copy(C.mapSize);let A=C.getFrameExtents();i.multiply(A),s.copy(C.mapSize),(i.x>c||i.y>c)&&(i.x>c&&(s.x=Math.floor(c/A.x),i.x=s.x*A.x,C.mapSize.x=s.x),i.y>c&&(s.y=Math.floor(c/A.y),i.y=s.y*A.y,C.mapSize.y=s.y));let F=r.state.buffers.depth.getReversed();if(C.camera._reversedDepth=F,C.map===null||T===!0){if(C.map!==null&&(C.map.depthTexture!==null&&(C.map.depthTexture.dispose(),C.map.depthTexture=null),C.map.dispose()),this.type===Ma){if(E.isPointLight){kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}C.map=new je(i.x,i.y,{format:Zs,type:rn,minFilter:Oe,magFilter:Oe,generateMipmaps:!1}),C.map.texture.name=E.name+".shadowMap",C.map.depthTexture=new Ii(i.x,i.y,_n),C.map.depthTexture.name=E.name+".shadowMapDepth",C.map.depthTexture.format=qi,C.map.depthTexture.compareFunction=null,C.map.depthTexture.minFilter=Ge,C.map.depthTexture.magFilter=Ge}else E.isPointLight?(C.map=new Go(i.x),C.map.depthTexture=new go(i.x,ii)):(C.map=new je(i.x,i.y),C.map.depthTexture=new Ii(i.x,i.y,ii)),C.map.depthTexture.name=E.name+".shadowMap",C.map.depthTexture.format=qi,this.type===Mr?(C.map.depthTexture.compareFunction=F?yf:vf,C.map.depthTexture.minFilter=Oe,C.map.depthTexture.magFilter=Oe):(C.map.depthTexture.compareFunction=null,C.map.depthTexture.minFilter=Ge,C.map.depthTexture.magFilter=Ge);C.camera.updateProjectionMatrix()}C.map.isWebGLCubeRenderTarget!==!0&&(C.map.width!==i.x||C.map.height!==i.y)&&C.map.setSize(i.x,i.y);let z=C.map.isWebGLCubeRenderTarget?6:C.getViewportCount();E.isPointLight!==!0&&C.updateMatrices(E,S);let V=(C.camera.layers.mask&4294967294)!==0?C.camera.layers:S.layers;for(let X=0;X<z;X++){let K=C.getCamera(X);if(E.isPointLight){let W=C.camera,j=C.matrix,rt=E.distance||W.far;rt!==W.far&&(W.far=rt,W.updateProjectionMatrix()),Bo.setFromMatrixPosition(E.matrixWorld),W.position.copy(Bo),If.copy(W.position),If.add(aM[X]),W.up.copy(oM[X]),W.lookAt(If),W.updateMatrixWorld(),j.makeTranslation(-Bo.x,-Bo.y,-Bo.z),i0.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),C._frustum.setFromProjectionMatrix(i0,W.coordinateSystem,W.reversedDepth)}if(C.map.isWebGLCubeRenderTarget)r.setRenderTarget(C.map,X),r.clear();else{X===0&&(r.setRenderTarget(C.map),r.clear());let W=C.getViewport(X);a.set(s.x*W.x,s.y*W.y,s.x*W.z,s.y*W.w),O.viewport(a)}n=C.getFrustum(X),M(y,S,K,E,V,this.type)}C.isPointLightShadow!==!0&&this.type===Ma&&v(C,S),C.needsUpdate=!1}g=this.type,m.needsUpdate=!1,r.setRenderTarget(I,R,U)};function v(b,y){let S=t.update(x);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new je(i.x,i.y,{format:Zs,type:rn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,r.setRenderTarget(b.mapPass),r.clear(),r.renderBufferDirect(y,null,S,u,x,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,r.setRenderTarget(b.map),r.clear(),r.renderBufferDirect(y,null,S,d,x,null)}function _(b,y,S,I){let R=null,U=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(U!==void 0)R=U;else if(R=S.isPointLight===!0?o:l,r.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let O=R.uuid,T=y.uuid,P=h[O];P===void 0&&(P={},h[O]=P);let N=P[T];N===void 0&&(N=R.clone(),P[T]=N,y.addEventListener("dispose",w)),R=N}if(R.visible=y.visible,R.wireframe=y.wireframe,I===Ma?R.side=y.shadowSide!==null?y.shadowSide:y.side:R.side=y.shadowSide!==null?y.shadowSide:f[y.side],R.alphaMap=y.alphaMap,R.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,R.map=y.map,R.clipShadows=y.clipShadows,R.clippingPlanes=y.clippingPlanes,R.clipIntersection=y.clipIntersection,R.displacementMap=y.displacementMap,R.displacementScale=y.displacementScale,R.displacementBias=y.displacementBias,R.wireframeLinewidth=y.wireframeLinewidth,R.linewidth=y.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=r.properties.get(R);O.light=S}return R}function M(b,y,S,I,R,U){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&U===Ma)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let P=t.update(b),N=b.material;if(Array.isArray(N)){let E=P.groups;for(let C=0,A=E.length;C<A;C++){let F=E[C],z=N[F.materialIndex];if(z&&z.visible){let V=_(b,z,I,U);b.onBeforeShadow(r,b,y,S,P,V,F),r.renderBufferDirect(S,null,P,V,b,F),b.onAfterShadow(r,b,y,S,P,V,F)}}}else if(N.visible){let E=_(b,N,I,U);b.onBeforeShadow(r,b,y,S,P,E,null),r.renderBufferDirect(S,null,P,E,b,null),b.onAfterShadow(r,b,y,S,P,E,null)}}let T=b.children;for(let P=0,N=T.length;P<N;P++)M(T[P],y,S,I,R,U)}function w(b){b.target.removeEventListener("dispose",w);for(let S in h){let I=h[S],R=b.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function cM(r,t){function e(){let G=!1,tt=new pe,lt=null,dt=new pe(0,0,0,0);return{setMask:function(Mt){lt!==Mt&&!G&&(r.colorMask(Mt,Mt,Mt,Mt),lt=Mt)},setLocked:function(Mt){G=Mt},setClear:function(Mt,wt,Kt,ct,le){le===!0&&(Mt*=ct,wt*=ct,Kt*=ct),tt.set(Mt,wt,Kt,ct),dt.equals(tt)===!1&&(r.clearColor(Mt,wt,Kt,ct),dt.copy(tt))},reset:function(){G=!1,lt=null,dt.set(-1,0,0,0)}}}function n(){let G=!1,tt=!1,lt=null,dt=null,Mt=null;return{setReversed:function(wt){if(tt!==wt){let Kt=t.get("EXT_clip_control");wt?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT),tt=wt;let ct=Mt;Mt=null,this.setClear(ct)}},getReversed:function(){return tt},setTest:function(wt){wt?ht(r.DEPTH_TEST):Ct(r.DEPTH_TEST)},setMask:function(wt){lt!==wt&&!G&&(r.depthMask(wt),lt=wt)},setFunc:function(wt){if(tt&&(wt=Lm[wt]),dt!==wt){switch(wt){case Zl:r.depthFunc(r.NEVER);break;case Kl:r.depthFunc(r.ALWAYS);break;case Jl:r.depthFunc(r.LESS);break;case sa:r.depthFunc(r.LEQUAL);break;case jl:r.depthFunc(r.EQUAL);break;case Ql:r.depthFunc(r.GEQUAL);break;case tc:r.depthFunc(r.GREATER);break;case ec:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}dt=wt}},setLocked:function(wt){G=wt},setClear:function(wt){Mt!==wt&&(Mt=wt,tt&&(wt=1-wt),r.clearDepth(wt))},reset:function(){G=!1,lt=null,dt=null,Mt=null,tt=!1}}}function i(){let G=!1,tt=null,lt=null,dt=null,Mt=null,wt=null,Kt=null,ct=null,le=null;return{setTest:function(zt){G||(zt?ht(r.STENCIL_TEST):Ct(r.STENCIL_TEST))},setMask:function(zt){tt!==zt&&!G&&(r.stencilMask(zt),tt=zt)},setFunc:function(zt,St,he){(lt!==zt||dt!==St||Mt!==he)&&(r.stencilFunc(zt,St,he),lt=zt,dt=St,Mt=he)},setOp:function(zt,St,he){(wt!==zt||Kt!==St||ct!==he)&&(r.stencilOp(zt,St,he),wt=zt,Kt=St,ct=he)},setLocked:function(zt){G=zt},setClear:function(zt){le!==zt&&(r.clearStencil(zt),le=zt)},reset:function(){G=!1,tt=null,lt=null,dt=null,Mt=null,wt=null,Kt=null,ct=null,le=null}}}let s=new e,a=new n,l=new i,o={},h=new WeakMap,c={},f={},u={},d=new WeakMap,p=[],x=null,m=!1,g=null,v=null,_=null,M=null,w=null,b=null,y=null,S=new Ut(0,0,0),I=0,R=!1,U=null,O=null,T=null,P=null,N=null,E=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),C=!1,A=0,F=r.getParameter(r.VERSION);F.indexOf("WebGL")!==-1?(A=parseFloat(/^WebGL (\d)/.exec(F)[1]),C=A>=1):F.indexOf("OpenGL ES")!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),C=A>=2);let z=null,V={},X=r.getParameter(r.SCISSOR_BOX),K=r.getParameter(r.VIEWPORT),W=new pe().fromArray(X),j=new pe().fromArray(K);function rt(G,tt,lt,dt){let Mt=new Uint8Array(4),wt=r.createTexture();r.bindTexture(G,wt),r.texParameteri(G,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(G,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Kt=0;Kt<lt;Kt++)G===r.TEXTURE_3D||G===r.TEXTURE_2D_ARRAY?r.texImage3D(tt,0,r.RGBA,1,1,dt,0,r.RGBA,r.UNSIGNED_BYTE,Mt):r.texImage2D(tt+Kt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Mt);return wt}let ut={};ut[r.TEXTURE_2D]=rt(r.TEXTURE_2D,r.TEXTURE_2D,1),ut[r.TEXTURE_CUBE_MAP]=rt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),ut[r.TEXTURE_2D_ARRAY]=rt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),ut[r.TEXTURE_3D]=rt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),l.setClear(0),ht(r.DEPTH_TEST),a.setFunc(sa),se(!1),De(Ku),ht(r.CULL_FACE),Qt(br);function ht(G){c[G]!==!0&&(r.enable(G),c[G]=!0)}function Ct(G){c[G]!==!1&&(r.disable(G),c[G]=!1)}function gt(G,tt){return G===r.FRAMEBUFFER?u[r.DRAW_FRAMEBUFFER]===tt&&u[r.READ_FRAMEBUFFER]===tt?!1:(r.bindFramebuffer(r.FRAMEBUFFER,tt),u[r.DRAW_FRAMEBUFFER]=tt,u[r.READ_FRAMEBUFFER]=tt,!0):u[G]===tt?!1:(r.bindFramebuffer(G,tt),u[G]=tt,!0)}function at(G){return G===r.FRAMEBUFFER&&(G=r.DRAW_FRAMEBUFFER),u[G]||null}function Gt(G,tt){let lt=p,dt=!1;if(G){lt=d.get(tt),lt===void 0&&(lt=[],d.set(tt,lt));let Mt=G.textures;if(lt.length!==Mt.length||lt[0]!==r.COLOR_ATTACHMENT0){for(let wt=0,Kt=Mt.length;wt<Kt;wt++)lt[wt]=r.COLOR_ATTACHMENT0+wt;lt.length=Mt.length,dt=!0}}else lt[0]!==r.BACK&&(lt[0]=r.BACK,dt=!0);dt&&r.drawBuffers(lt)}function Xt(G){return x!==G?(r.useProgram(G),x=G,!0):!1}let Ot={[wr]:r.FUNC_ADD,[em]:r.FUNC_SUBTRACT,[nm]:r.FUNC_REVERSE_SUBTRACT};Ot[im]=r.MIN,Ot[sm]=r.MAX;let Me={[rm]:r.ZERO,[Ro]:r.ONE,[am]:r.SRC_COLOR,[Qu]:r.SRC_ALPHA,[fm]:r.SRC_ALPHA_SATURATE,[hm]:r.DST_COLOR,[lm]:r.DST_ALPHA,[om]:r.ONE_MINUS_SRC_COLOR,[tf]:r.ONE_MINUS_SRC_ALPHA,[um]:r.ONE_MINUS_DST_COLOR,[cm]:r.ONE_MINUS_DST_ALPHA,[dm]:r.CONSTANT_COLOR,[pm]:r.ONE_MINUS_CONSTANT_COLOR,[mm]:r.CONSTANT_ALPHA,[gm]:r.ONE_MINUS_CONSTANT_ALPHA};function Qt(G,tt,lt,dt,Mt,wt,Kt,ct,le,zt){if(G===br){m===!0&&(Ct(r.BLEND),m=!1);return}if(m===!1&&(ht(r.BLEND),m=!0),G!==vc){if(G!==g||zt!==R){if((v!==wr||w!==wr)&&(r.blendEquation(r.FUNC_ADD),v=wr,w=wr),zt)switch(G){case ba:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Eo:r.blendFunc(r.ONE,r.ONE);break;case Ju:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case ju:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Jt("WebGLState: Invalid blending: ",G);break}else switch(G){case ba:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Eo:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Ju:Jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ju:Jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Jt("WebGLState: Invalid blending: ",G);break}_=null,M=null,b=null,y=null,S.set(0,0,0),I=0,g=G,R=zt}return}Mt=Mt||tt,wt=wt||lt,Kt=Kt||dt,(tt!==v||Mt!==w)&&(r.blendEquationSeparate(Ot[tt],Ot[Mt]),v=tt,w=Mt),(lt!==_||dt!==M||wt!==b||Kt!==y)&&(r.blendFuncSeparate(Me[lt],Me[dt],Me[wt],Me[Kt]),_=lt,M=dt,b=wt,y=Kt),(ct.equals(S)===!1||le!==I)&&(r.blendColor(ct.r,ct.g,ct.b,le),S.copy(ct),I=le),g=G,R=!1}function Le(G,tt){G.side===ae?Ct(r.CULL_FACE):ht(r.CULL_FACE);let lt=G.side===bn;tt&&(lt=!lt),se(lt),G.blending===ba&&G.transparent===!1?Qt(br):Qt(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),s.setMask(G.colorWrite);let dt=G.stencilWrite;l.setTest(dt),dt&&(l.setMask(G.stencilWriteMask),l.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),l.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Mn(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ht(r.SAMPLE_ALPHA_TO_COVERAGE):Ct(r.SAMPLE_ALPHA_TO_COVERAGE)}function se(G){U!==G&&(G?r.frontFace(r.CW):r.frontFace(r.CCW),U=G)}function De(G){G!==jp?(ht(r.CULL_FACE),G!==O&&(G===Ku?r.cullFace(r.BACK):G===Qp?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Ct(r.CULL_FACE),O=G}function Te(G){G!==T&&(C&&r.lineWidth(G),T=G)}function Mn(G,tt,lt){G?(ht(r.POLYGON_OFFSET_FILL),(P!==tt||N!==lt)&&(P=tt,N=lt,a.getReversed()&&(tt=-tt,lt=-lt),r.polygonOffset(tt,lt))):Ct(r.POLYGON_OFFSET_FILL)}function On(G){G?ht(r.SCISSOR_TEST):Ct(r.SCISSOR_TEST)}function zn(G){G===void 0&&(G=r.TEXTURE0+E-1),z!==G&&(r.activeTexture(G),z=G)}function q(G,tt,lt){lt===void 0&&(z===null?lt=r.TEXTURE0+E-1:lt=z);let dt=V[lt];dt===void 0&&(dt={type:void 0,texture:void 0},V[lt]=dt),(dt.type!==G||dt.texture!==tt)&&(z!==lt&&(r.activeTexture(lt),z=lt),r.bindTexture(G,tt||ut[G]),dt.type=G,dt.texture=tt)}function ai(){let G=V[z];G!==void 0&&G.type!==void 0&&(r.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function $e(){try{r.compressedTexImage2D(...arguments)}catch(G){Jt("WebGLState:",G)}}function Ze(){try{r.compressedTexImage3D(...arguments)}catch(G){Jt("WebGLState:",G)}}function xt(){try{r.texSubImage2D(...arguments)}catch(G){Jt("WebGLState:",G)}}function dn(){try{r.texSubImage3D(...arguments)}catch(G){Jt("WebGLState:",G)}}function Zt(){try{r.compressedTexSubImage2D(...arguments)}catch(G){Jt("WebGLState:",G)}}function ee(){try{r.compressedTexSubImage3D(...arguments)}catch(G){Jt("WebGLState:",G)}}function B(){try{r.texStorage2D(...arguments)}catch(G){Jt("WebGLState:",G)}}function L(){try{r.texStorage3D(...arguments)}catch(G){Jt("WebGLState:",G)}}function $(){try{r.texImage2D(...arguments)}catch(G){Jt("WebGLState:",G)}}function ot(){try{r.texImage3D(...arguments)}catch(G){Jt("WebGLState:",G)}}function st(G){return f[G]!==void 0?f[G]:r.getParameter(G)}function pt(G,tt){f[G]!==tt&&(r.pixelStorei(G,tt),f[G]=tt)}function vt(G){W.equals(G)===!1&&(r.scissor(G.x,G.y,G.z,G.w),W.copy(G))}function nt(G){j.equals(G)===!1&&(r.viewport(G.x,G.y,G.z,G.w),j.copy(G))}function it(G,tt){let lt=h.get(tt);lt===void 0&&(lt=new WeakMap,h.set(tt,lt));let dt=lt.get(G);dt===void 0&&(dt=r.getUniformBlockIndex(tt,G.name),r.uniformBlockBinding(tt,dt,dt),lt.set(G,dt))}function mt(G,tt,lt){let Mt=h.get(tt).get(G);o[Mt]!==lt&&(r.bindBufferBase(r.UNIFORM_BUFFER,Mt,lt),o[Mt]=lt)}function Pt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),c={},f={},z=null,V={},u={},o={},d=new WeakMap,p=[],x=null,m=!1,g=null,v=null,_=null,M=null,w=null,b=null,y=null,S=new Ut(0,0,0),I=0,R=!1,U=null,O=null,T=null,P=null,N=null,W.set(0,0,r.canvas.width,r.canvas.height),j.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),l.reset()}return{buffers:{color:s,depth:a,stencil:l},enable:ht,disable:Ct,bindFramebuffer:gt,getBoundFramebuffer:at,drawBuffers:Gt,useProgram:Xt,setBlending:Qt,setMaterial:Le,setFlipSided:se,setCullFace:De,setLineWidth:Te,setPolygonOffset:Mn,setScissorTest:On,activeTexture:zn,bindTexture:q,unbindTexture:ai,compressedTexImage2D:$e,compressedTexImage3D:Ze,texImage2D:$,texImage3D:ot,pixelStorei:pt,getParameter:st,updateUBOMapping:it,uniformBlockBinding:mt,texStorage2D:B,texStorage3D:L,texSubImage2D:xt,texSubImage3D:dn,compressedTexSubImage2D:Zt,compressedTexSubImage3D:ee,scissor:vt,viewport:nt,reset:Pt}}function hM(r,t,e,n,i,s,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Ht,c=new WeakMap,f=new Set,u,d=new WeakMap,p=new Set,x=new FinalizationRegistry(B=>p.delete(B)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(B,L){return m?new OffscreenCanvas(B,L):oa("canvas")}function v(B,L,$){let ot=1,st=ee(B);if((st.width>$||st.height>$)&&(ot=$/Math.max(st.width,st.height)),ot<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let pt=Math.floor(ot*st.width),vt=Math.floor(ot*st.height);u===void 0&&(u=g(pt,vt));let nt=L?g(pt,vt):u;return nt.width=pt,nt.height=vt,nt.getContext("2d").drawImage(B,0,0,pt,vt),kt("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+pt+"x"+vt+")."),nt}else return"data"in B&&kt("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),B;return B}function _(B){return B.type===_n&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:B.generateMipmaps}function M(B){r.generateMipmap(B)}function w(B){return B.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?r.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function b(B,L,$,ot,st,pt=!1){if(B!==null){if(r[B]!==void 0)return r[B];kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let vt;ot&&(vt=t.get("EXT_texture_norm16"),vt||kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=L;if(L===r.RED&&($===r.FLOAT&&(nt=r.R32F),$===r.HALF_FLOAT&&(nt=r.R16F),$===r.UNSIGNED_BYTE&&(nt=r.R8),$===r.UNSIGNED_SHORT&&vt&&(nt=vt.R16_EXT),$===r.SHORT&&vt&&(nt=vt.R16_SNORM_EXT)),L===r.RED_INTEGER&&($===r.UNSIGNED_BYTE&&(nt=r.R8UI),$===r.UNSIGNED_SHORT&&(nt=r.R16UI),$===r.UNSIGNED_INT&&(nt=r.R32UI),$===r.BYTE&&(nt=r.R8I),$===r.SHORT&&(nt=r.R16I),$===r.INT&&(nt=r.R32I)),L===r.RG&&($===r.FLOAT&&(nt=r.RG32F),$===r.HALF_FLOAT&&(nt=r.RG16F),$===r.UNSIGNED_BYTE&&(nt=r.RG8),$===r.UNSIGNED_SHORT&&vt&&(nt=vt.RG16_EXT),$===r.SHORT&&vt&&(nt=vt.RG16_SNORM_EXT)),L===r.RG_INTEGER&&($===r.UNSIGNED_BYTE&&(nt=r.RG8UI),$===r.UNSIGNED_SHORT&&(nt=r.RG16UI),$===r.UNSIGNED_INT&&(nt=r.RG32UI),$===r.BYTE&&(nt=r.RG8I),$===r.SHORT&&(nt=r.RG16I),$===r.INT&&(nt=r.RG32I)),L===r.RGB_INTEGER&&($===r.UNSIGNED_BYTE&&(nt=r.RGB8UI),$===r.UNSIGNED_SHORT&&(nt=r.RGB16UI),$===r.UNSIGNED_INT&&(nt=r.RGB32UI),$===r.BYTE&&(nt=r.RGB8I),$===r.SHORT&&(nt=r.RGB16I),$===r.INT&&(nt=r.RGB32I)),L===r.RGBA_INTEGER&&($===r.UNSIGNED_BYTE&&(nt=r.RGBA8UI),$===r.UNSIGNED_SHORT&&(nt=r.RGBA16UI),$===r.UNSIGNED_INT&&(nt=r.RGBA32UI),$===r.BYTE&&(nt=r.RGBA8I),$===r.SHORT&&(nt=r.RGBA16I),$===r.INT&&(nt=r.RGBA32I)),L===r.RGB&&($===r.UNSIGNED_SHORT&&vt&&(nt=vt.RGB16_EXT),$===r.SHORT&&vt&&(nt=vt.RGB16_SNORM_EXT),$===r.UNSIGNED_INT_5_9_9_9_REV&&(nt=r.RGB9_E5),$===r.UNSIGNED_INT_10F_11F_11F_REV&&(nt=r.R11F_G11F_B10F)),L===r.RGBA){let it=pt?so:ue.getTransfer(st);$===r.FLOAT&&(nt=r.RGBA32F),$===r.HALF_FLOAT&&(nt=r.RGBA16F),$===r.UNSIGNED_BYTE&&(nt=it===Ee?r.SRGB8_ALPHA8:r.RGBA8),$===r.UNSIGNED_SHORT&&vt&&(nt=vt.RGBA16_EXT),$===r.SHORT&&vt&&(nt=vt.RGBA16_SNORM_EXT),$===r.UNSIGNED_SHORT_4_4_4_4&&(nt=r.RGBA4),$===r.UNSIGNED_SHORT_5_5_5_1&&(nt=r.RGB5_A1)}return(nt===r.R16F||nt===r.R32F||nt===r.RG16F||nt===r.RG32F||nt===r.RGBA16F||nt===r.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function y(B,L){let $;return B?L===null||L===ii||L===Tr?$=r.DEPTH24_STENCIL8:L===_n?$=r.DEPTH32F_STENCIL8:L===Sa&&($=r.DEPTH24_STENCIL8,kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===ii||L===Tr?$=r.DEPTH_COMPONENT24:L===_n?$=r.DEPTH_COMPONENT32F:L===Sa&&($=r.DEPTH_COMPONENT16),$}function S(B,L){return _(B)===!0||B.isFramebufferTexture&&B.minFilter!==Ge&&B.minFilter!==Oe?Math.log2(Math.max(L.width,L.height))+1:B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?L.mipmaps.length:1}function I(B){let L=new WeakRef(B);n.get(B).__ref=L,p.add(L),x.register(B,L,L)}function R(B){let L=n.get(B).__ref;L!==void 0&&(p.delete(L),x.unregister(L))}function U(B){T(B.target)}function O(B){P(B.target)}function T(B){B.removeEventListener("dispose",U),R(B),E(B),B.isVideoTexture&&c.delete(B),B.isHTMLTexture&&f.delete(B)}function P(B){B.removeEventListener("dispose",O),R(B),A(B)}function N(){for(let B of p){let L=B.deref();L!==void 0&&(L.isRenderTarget===!0?P(L):T(L))}p.clear(),f.clear()}function E(B){let L=n.get(B);if(L.__webglInit===void 0)return;let $=B.source,ot=d.get($);if(ot){let st=ot[L.__cacheKey];st.usedTimes--,st.usedTimes===0&&C(B),Object.keys(ot).length===0&&d.delete($)}n.remove(B)}function C(B){let L=n.get(B);r.deleteTexture(L.__webglTexture);let $=B.source,ot=d.get($);delete ot[L.__cacheKey],a.memory.textures--}function A(B){let L=n.get(B);L.__depthDisposeCallback&&L.__depthDisposeCallback();let $=B.depthTexture;if($&&$.renderTarget===B&&T($),B.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(L.__webglFramebuffer[st]))for(let pt=0;pt<L.__webglFramebuffer[st].length;pt++)r.deleteFramebuffer(L.__webglFramebuffer[st][pt]);else r.deleteFramebuffer(L.__webglFramebuffer[st]);L.__webglDepthbuffer&&r.deleteRenderbuffer(L.__webglDepthbuffer[st])}else{if(Array.isArray(L.__webglFramebuffer))for(let st=0;st<L.__webglFramebuffer.length;st++)r.deleteFramebuffer(L.__webglFramebuffer[st]);else r.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&r.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&r.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let st=0;st<L.__webglColorRenderbuffer.length;st++)L.__webglColorRenderbuffer[st]&&r.deleteRenderbuffer(L.__webglColorRenderbuffer[st]);L.__webglDepthRenderbuffer&&r.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let ot=B.textures;for(let st=0,pt=ot.length;st<pt;st++){let vt=n.get(ot[st]);vt.__webglTexture&&(r.deleteTexture(vt.__webglTexture),a.memory.textures--),n.remove(ot[st])}n.remove(B)}let F=0;function z(){F=0}function V(){return F}function X(B){F=B}function K(){let B=F;return B>=i.maxTextures&&kt("WebGLTextures: Trying to use "+(B+1)+" texture units while this GPU supports only "+i.maxTextures),F+=1,B}function W(B){let L=[];return L.push(B.wrapS),L.push(B.wrapT),L.push(B.wrapR||0),L.push(B.magFilter),L.push(B.minFilter),L.push(B.anisotropy),L.push(B.internalFormat),L.push(B.format),L.push(B.type),L.push(B.generateMipmaps),L.push(B.mipmapsAutoUpdate),L.push(B.premultiplyAlpha),L.push(B.flipY),L.push(B.unpackAlignment),L.push(B.colorSpace),L.join()}function j(B,L){let $=n.get(B);if(B.isVideoTexture&&dn(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&$.__version!==B.version){let ot=B.image;if(ot===null)kt("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)kt("WebGLRenderer: Texture marked for update but image is incomplete");else{Qt($,B,L);return}}else B.isExternalTexture&&($.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,$.__webglTexture,r.TEXTURE0+L)}function rt(B,L){let $=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&$.__version!==B.version){Qt($,B,L);return}else B.isExternalTexture&&($.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(r.TEXTURE_2D_ARRAY,$.__webglTexture,r.TEXTURE0+L)}function ut(B,L){let $=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&$.__version!==B.version){Qt($,B,L);return}e.bindTexture(r.TEXTURE_3D,$.__webglTexture,r.TEXTURE0+L)}function ht(B,L){let $=n.get(B);if(B.version>0&&$.__version!==B.version){Le($,B,L);return}e.bindTexture(r.TEXTURE_CUBE_MAP,$.__webglTexture,r.TEXTURE0+L)}let Ct={[Ei]:r.REPEAT,[Gn]:r.CLAMP_TO_EDGE,[ra]:r.MIRRORED_REPEAT},gt={[Ge]:r.NEAREST,[wa]:r.NEAREST_MIPMAP_NEAREST,[Po]:r.NEAREST_MIPMAP_LINEAR,[Oe]:r.LINEAR,[yc]:r.LINEAR_MIPMAP_NEAREST,[mn]:r.LINEAR_MIPMAP_LINEAR},at={[Sm]:r.NEVER,[_f]:r.ALWAYS,[Tm]:r.LESS,[vf]:r.LEQUAL,[Am]:r.EQUAL,[yf]:r.GEQUAL,[Em]:r.GREATER,[Rm]:r.NOTEQUAL};function Gt(B,L){let $=L.magFilter,ot=L.minFilter;if(L.type===_n&&L.format!==qi&&L.format!==Ji&&t.has("OES_texture_float_linear")===!1&&(($!==Ge||ot!==Ge&&ot!==wa)&&ci("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),$=Ge,ot=ot!==Ge&&ot!==Oe&&L.mipmaps.length>0?wa:Ge),r.texParameteri(B,r.TEXTURE_WRAP_S,Ct[L.wrapS]),r.texParameteri(B,r.TEXTURE_WRAP_T,Ct[L.wrapT]),(B===r.TEXTURE_3D||B===r.TEXTURE_2D_ARRAY)&&r.texParameteri(B,r.TEXTURE_WRAP_R,Ct[L.wrapR]),r.texParameteri(B,r.TEXTURE_MAG_FILTER,gt[$]),r.texParameteri(B,r.TEXTURE_MIN_FILTER,gt[ot]),L.compareFunction&&(r.texParameteri(B,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(B,r.TEXTURE_COMPARE_FUNC,at[L.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===Ge||L.minFilter!==Po&&L.minFilter!==mn||L.type===_n&&t.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||n.get(L).__currentAnisotropy){let st=t.get("EXT_texture_filter_anisotropic");r.texParameterf(B,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,i.getMaxAnisotropy())),n.get(L).__currentAnisotropy=L.anisotropy}}}function Xt(B,L){let $=!1;B.__webglInit===void 0&&(B.__webglInit=!0,L.addEventListener("dispose",U),I(L));let ot=L.source,st=d.get(ot);st===void 0&&(st={},d.set(ot,st));let pt=W(L);if(pt!==B.__cacheKey){st[pt]===void 0&&(st[pt]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,$=!0),st[pt].usedTimes++;let vt=st[B.__cacheKey];vt!==void 0&&(st[B.__cacheKey].usedTimes--,vt.usedTimes===0&&C(L)),B.__cacheKey=pt,B.__webglTexture=st[pt].texture}return $}function Ot(B,L,$){return Math.floor(Math.floor(B/$)/L)}function Me(B,L,$,ot){let pt=B.updateRanges;if(pt.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,L.width,L.height,$,ot,L.data);else{pt.sort((Pt,G)=>Pt.start-G.start);let vt=0;for(let Pt=1;Pt<pt.length;Pt++){let G=pt[vt],tt=pt[Pt],lt=G.start+G.count,dt=Ot(tt.start,L.width,4),Mt=Ot(G.start,L.width,4);tt.start<=lt+1&&dt===Mt&&Ot(tt.start+tt.count-1,L.width,4)===dt?G.count=Math.max(G.count,tt.start+tt.count-G.start):(++vt,pt[vt]=tt)}pt.length=vt+1;let nt=e.getParameter(r.UNPACK_ROW_LENGTH),it=e.getParameter(r.UNPACK_SKIP_PIXELS),mt=e.getParameter(r.UNPACK_SKIP_ROWS);e.pixelStorei(r.UNPACK_ROW_LENGTH,L.width);for(let Pt=0,G=pt.length;Pt<G;Pt++){let tt=pt[Pt],lt=Math.floor(tt.start/4),dt=Math.ceil(tt.count/4),Mt=lt%L.width,wt=Math.floor(lt/L.width),Kt=dt,ct=1;e.pixelStorei(r.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(r.UNPACK_SKIP_ROWS,wt),e.texSubImage2D(r.TEXTURE_2D,0,Mt,wt,Kt,ct,$,ot,L.data)}B.clearUpdateRanges(),e.pixelStorei(r.UNPACK_ROW_LENGTH,nt),e.pixelStorei(r.UNPACK_SKIP_PIXELS,it),e.pixelStorei(r.UNPACK_SKIP_ROWS,mt)}}function Qt(B,L,$){let ot=r.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(ot=r.TEXTURE_2D_ARRAY),L.isData3DTexture&&(ot=r.TEXTURE_3D);let st=Xt(B,L),pt=L.source;e.bindTexture(ot,B.__webglTexture,r.TEXTURE0+$);let vt=n.get(pt);if(pt.version!==vt.__version||st===!0){if(e.activeTexture(r.TEXTURE0+$),(typeof ImageBitmap<"u"&&L.image instanceof ImageBitmap)===!1){let ct=ue.getPrimaries(ue.workingColorSpace),le=L.colorSpace===di?null:ue.getPrimaries(L.colorSpace),zt=L.colorSpace===di||ct===le?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,L.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt)}e.pixelStorei(r.UNPACK_ALIGNMENT,L.unpackAlignment);let it=v(L.image,!1,i.maxTextureSize);it=Zt(L,it);let mt=s.convert(L.format,L.colorSpace),Pt=s.convert(L.type),G=b(L.internalFormat,mt,Pt,L.normalized,L.colorSpace,L.isVideoTexture);Gt(ot,L);let tt,lt=L.mipmaps,dt=L.isVideoTexture!==!0,Mt=vt.__version===void 0||st===!0,wt=pt.dataReady,Kt=S(L,it);if(L.isDepthTexture)G=y(L.format===Ji,L.type),Mt&&(dt?e.texStorage2D(r.TEXTURE_2D,1,G,it.width,it.height):e.texImage2D(r.TEXTURE_2D,0,G,it.width,it.height,0,mt,Pt,null));else if(L.isDataTexture)if(lt.length>0){dt&&Mt&&e.texStorage2D(r.TEXTURE_2D,Kt,G,lt[0].width,lt[0].height);for(let ct=0,le=lt.length;ct<le;ct++)tt=lt[ct],dt?wt&&e.texSubImage2D(r.TEXTURE_2D,ct,0,0,tt.width,tt.height,mt,Pt,tt.data):e.texImage2D(r.TEXTURE_2D,ct,G,tt.width,tt.height,0,mt,Pt,tt.data);L.generateMipmaps=!1}else dt?(Mt&&e.texStorage2D(r.TEXTURE_2D,Kt,G,it.width,it.height),wt&&Me(L,it,mt,Pt)):e.texImage2D(r.TEXTURE_2D,0,G,it.width,it.height,0,mt,Pt,it.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){dt&&Mt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Kt,G,lt[0].width,lt[0].height,it.depth);for(let ct=0,le=lt.length;ct<le;ct++)if(tt=lt[ct],L.format!==hn)if(mt!==null)if(dt){if(wt)if(L.layerUpdates.size>0){let zt=Cf(tt.width,tt.height,L.format,L.type);for(let St of L.layerUpdates){let he=tt.data.subarray(St*zt/tt.data.BYTES_PER_ELEMENT,(St+1)*zt/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ct,0,0,St,tt.width,tt.height,1,mt,he)}}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ct,0,0,0,tt.width,tt.height,it.depth,mt,tt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ct,G,tt.width,tt.height,it.depth,0,tt.data,0,0);else kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?wt&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,ct,0,0,0,tt.width,tt.height,it.depth,mt,Pt,tt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,ct,G,tt.width,tt.height,it.depth,0,mt,Pt,tt.data);L.layerUpdates.size>0&&L.clearLayerUpdates()}else{dt&&Mt&&e.texStorage2D(r.TEXTURE_2D,Kt,G,lt[0].width,lt[0].height);for(let ct=0,le=lt.length;ct<le;ct++)tt=lt[ct],L.format!==hn?mt!==null?dt?wt&&e.compressedTexSubImage2D(r.TEXTURE_2D,ct,0,0,tt.width,tt.height,mt,tt.data):e.compressedTexImage2D(r.TEXTURE_2D,ct,G,tt.width,tt.height,0,tt.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?wt&&e.texSubImage2D(r.TEXTURE_2D,ct,0,0,tt.width,tt.height,mt,Pt,tt.data):e.texImage2D(r.TEXTURE_2D,ct,G,tt.width,tt.height,0,mt,Pt,tt.data)}else if(L.isDataArrayTexture)if(dt){if(Mt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Kt,G,it.width,it.height,it.depth),wt)if(L.layerUpdates.size>0){let ct=Cf(it.width,it.height,L.format,L.type);for(let le of L.layerUpdates){let zt=it.data.subarray(le*ct/it.data.BYTES_PER_ELEMENT,(le+1)*ct/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,le,it.width,it.height,1,mt,Pt,zt)}L.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,mt,Pt,it.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,G,it.width,it.height,it.depth,0,mt,Pt,it.data);else if(L.isData3DTexture)dt?(Mt&&e.texStorage3D(r.TEXTURE_3D,Kt,G,it.width,it.height,it.depth),wt&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,mt,Pt,it.data)):e.texImage3D(r.TEXTURE_3D,0,G,it.width,it.height,it.depth,0,mt,Pt,it.data);else if(L.isFramebufferTexture){if(Mt)if(dt)e.texStorage2D(r.TEXTURE_2D,Kt,G,it.width,it.height);else{let ct=it.width,le=it.height;for(let zt=0;zt<Kt;zt++)e.texImage2D(r.TEXTURE_2D,zt,G,ct,le,0,mt,Pt,null),ct>>=1,le>>=1}}else if(L.isHTMLTexture){if(typeof r.texElementSubImage2D=="function"){let ct=r.canvas;if(ct.getAttribute("content")!=="drawable"&&ct.setAttribute("content","drawable"),it.hasAttribute("drawable")||it.setAttribute("drawable",""),it.parentNode!==ct){ct.appendChild(it),f.add(L),ct.onpaint=he=>{let an=he.changedElements;for(let _i of f)an.includes(_i.image)&&(_i.needsUpdate=!0)},ct.requestPaint();return}let le;try{le=ct.getElementImageDefaultSize(it)}catch(he){if(he.name!=="InvalidStateError")throw he;ct.requestPaint();return}let zt=Math.ceil(le.width),St=Math.ceil(le.height);if(zt===0||St===0)return;(Mt||B.__width!==zt||B.__height!==St)&&(e.texImage2D(r.TEXTURE_2D,0,r.RGBA8,zt,St,0,r.RGBA,r.UNSIGNED_BYTE,null),B.__width=zt,B.__height=St),r.texElementSubImage2D(r.TEXTURE_2D,0,0,0,it,{width:zt,height:St}),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(lt.length>0){if(dt&&Mt){let ct=ee(lt[0]);e.texStorage2D(r.TEXTURE_2D,Kt,G,ct.width,ct.height)}for(let ct=0,le=lt.length;ct<le;ct++)tt=lt[ct],dt?wt&&e.texSubImage2D(r.TEXTURE_2D,ct,0,0,mt,Pt,tt):e.texImage2D(r.TEXTURE_2D,ct,G,mt,Pt,tt);L.generateMipmaps=!1}else if(dt){if(Mt){let ct=ee(it);e.texStorage2D(r.TEXTURE_2D,Kt,G,ct.width,ct.height)}wt&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,mt,Pt,it)}else e.texImage2D(r.TEXTURE_2D,0,G,mt,Pt,it);_(L)&&L.mipmapsAutoUpdate===!0&&M(ot),vt.__version=pt.version,L.onUpdate&&L.onUpdate(L)}B.__version=L.version}function Le(B,L,$){if(L.image.length!==6)return;let ot=Xt(B,L),st=L.source;e.bindTexture(r.TEXTURE_CUBE_MAP,B.__webglTexture,r.TEXTURE0+$);let pt=n.get(st);if(st.version!==pt.__version||ot===!0){e.activeTexture(r.TEXTURE0+$);let vt=ue.getPrimaries(ue.workingColorSpace),nt=L.colorSpace===di?null:ue.getPrimaries(L.colorSpace),it=L.colorSpace===di||vt===nt?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,L.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),e.pixelStorei(r.UNPACK_ALIGNMENT,L.unpackAlignment),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let mt=L.isCompressedTexture||L.image[0].isCompressedTexture,Pt=L.image[0]&&L.image[0].isDataTexture,G=[];for(let St=0;St<6;St++)!mt&&!Pt?G[St]=v(L.image[St],!0,i.maxCubemapSize):G[St]=Pt?L.image[St].image:L.image[St],G[St]=Zt(L,G[St]);let tt=G[0],lt=s.convert(L.format,L.colorSpace),dt=s.convert(L.type),Mt=b(L.internalFormat,lt,dt,L.normalized,L.colorSpace),wt=L.isVideoTexture!==!0,Kt=pt.__version===void 0||ot===!0,ct=st.dataReady,le=S(L,tt);Gt(r.TEXTURE_CUBE_MAP,L);let zt;if(L.isDepthTexture){if(Mt=y(L.format===Ji,L.type),Kt)if(wt)e.texStorage2D(r.TEXTURE_CUBE_MAP,1,Mt,tt.width,tt.height);else for(let St=0;St<6;St++)e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,Mt,tt.width,tt.height,0,lt,dt,null)}else if(mt){wt&&Kt&&e.texStorage2D(r.TEXTURE_CUBE_MAP,le,Mt,tt.width,tt.height);for(let St=0;St<6;St++){zt=G[St].mipmaps;for(let he=0;he<zt.length;he++){let an=zt[he];L.format!==hn?lt!==null?wt?ct&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+St,he,0,0,an.width,an.height,lt,an.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+St,he,Mt,an.width,an.height,0,an.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):wt?ct&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+St,he,0,0,an.width,an.height,lt,dt,an.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+St,he,Mt,an.width,an.height,0,lt,dt,an.data)}}}else{if(zt=L.mipmaps,wt&&Kt){zt.length>0&&le++;let St=ee(G[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,le,Mt,St.width,St.height)}for(let St=0;St<6;St++)if(Pt){wt?ct&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,G[St].width,G[St].height,lt,dt,G[St].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,Mt,G[St].width,G[St].height,0,lt,dt,G[St].data);for(let he=0;he<zt.length;he++){let _i=zt[he].image[St].image;wt?ct&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+St,he+1,0,0,_i.width,_i.height,lt,dt,_i.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+St,he+1,Mt,_i.width,_i.height,0,lt,dt,_i.data)}}else{wt?ct&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,lt,dt,G[St]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,Mt,lt,dt,G[St]);for(let he=0;he<zt.length;he++){let an=zt[he];wt?ct&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+St,he+1,0,0,lt,dt,an.image[St]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+St,he+1,Mt,lt,dt,an.image[St])}}}_(L)&&L.mipmapsAutoUpdate===!0&&M(r.TEXTURE_CUBE_MAP),pt.__version=st.version,L.onUpdate&&L.onUpdate(L)}B.__version=L.version}function se(B,L,$,ot,st,pt){let vt=s.convert($.format,$.colorSpace),nt=s.convert($.type),it=b($.internalFormat,vt,nt,$.normalized,$.colorSpace),mt=n.get(L),Pt=n.get($);if(Pt.__renderTarget=L,!mt.__hasExternalTextures){let G=Math.max(1,L.width>>pt),tt=Math.max(1,L.height>>pt);st===r.TEXTURE_3D||st===r.TEXTURE_2D_ARRAY?e.texImage3D(st,pt,it,G,tt,L.depth,0,vt,nt,null):e.texImage2D(st,pt,it,G,tt,0,vt,nt,null)}e.bindFramebuffer(r.FRAMEBUFFER,B),xt(L)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ot,st,Pt.__webglTexture,0,Ze(L)):(st===r.TEXTURE_2D||st>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,ot,st,Pt.__webglTexture,pt),e.bindFramebuffer(r.FRAMEBUFFER,null)}function De(B,L,$){if(r.bindRenderbuffer(r.RENDERBUFFER,B),L.depthBuffer){let ot=L.depthTexture,st=ot&&ot.isDepthTexture?ot.type:null,pt=y(L.stencilBuffer,st),vt=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;xt(L)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ze(L),pt,L.width,L.height):$?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ze(L),pt,L.width,L.height):r.renderbufferStorage(r.RENDERBUFFER,pt,L.width,L.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,vt,r.RENDERBUFFER,B)}else{let ot=L.textures;for(let st=0;st<ot.length;st++){let pt=ot[st],vt=s.convert(pt.format,pt.colorSpace),nt=s.convert(pt.type),it=b(pt.internalFormat,vt,nt,pt.normalized,pt.colorSpace);xt(L)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ze(L),it,L.width,L.height):$?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ze(L),it,L.width,L.height):r.renderbufferStorage(r.RENDERBUFFER,it,L.width,L.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Te(B,L,$){let ot=L.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(r.FRAMEBUFFER,B),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=n.get(L.depthTexture);st.__renderTarget=L;let pt=ot?L.depthTexture.image[0]:L.depthTexture.image;(!st.__webglTexture||pt.width!==L.width||pt.height!==L.height)&&(pt.width=L.width,pt.height=L.height,L.depthTexture.needsUpdate=!0),ot?ht(L.depthTexture,0):j(L.depthTexture,0);let vt=st.__webglTexture,nt=Ze(L),it=ot?r.TEXTURE_CUBE_MAP_POSITIVE_X+$:r.TEXTURE_2D,mt=L.depthTexture.format===Ji?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(L.depthTexture.format===qi)xt(L)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,mt,it,vt,0,nt):r.framebufferTexture2D(r.FRAMEBUFFER,mt,it,vt,0);else if(L.depthTexture.format===Ji)xt(L)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,mt,it,vt,0,nt):r.framebufferTexture2D(r.FRAMEBUFFER,mt,it,vt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Mn(B){let L=n.get(B),$=B.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==B.depthTexture){let ot=B.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),ot){let st=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,ot.removeEventListener("dispose",st)};ot.addEventListener("dispose",st),L.__depthDisposeCallback=st}L.__boundDepthTexture=ot}if(B.depthTexture&&!L.__autoAllocateDepthBuffer)if($)for(let ot=0;ot<6;ot++)Te(L.__webglFramebuffer[ot],B,ot);else B.texture.mipmaps.length>0?Te(L.__webglFramebuffer[0],B,0):Te(L.__webglFramebuffer,B,0);else if($){L.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(r.FRAMEBUFFER,L.__webglFramebuffer[ot]),L.__webglDepthbuffer[ot]===void 0)L.__webglDepthbuffer[ot]=r.createRenderbuffer(),De(L.__webglDepthbuffer[ot],B,!1);else{let st=B.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,pt=L.__webglDepthbuffer[ot];r.bindRenderbuffer(r.RENDERBUFFER,pt),r.framebufferRenderbuffer(r.FRAMEBUFFER,st,r.RENDERBUFFER,pt)}}else if(B.texture.mipmaps.length>0?e.bindFramebuffer(r.FRAMEBUFFER,L.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=r.createRenderbuffer(),De(L.__webglDepthbuffer,B,!1);else{let st=B.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,pt=L.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,pt),r.framebufferRenderbuffer(r.FRAMEBUFFER,st,r.RENDERBUFFER,pt)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function On(B,L,$){let ot=n.get(B);L!==void 0&&se(ot.__webglFramebuffer,B,B.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),$!==void 0&&Mn(B)}function zn(B){let L=B.texture,$=n.get(B),ot=n.get(L);B.addEventListener("dispose",O),I(B);let st=B.textures,pt=B.isWebGLCubeRenderTarget===!0,vt=st.length>1;if(vt||(ot.__webglTexture===void 0&&(ot.__webglTexture=r.createTexture()),ot.__version=L.version,a.memory.textures++),pt){$.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(L.mipmaps.length>0){$.__webglFramebuffer[nt]=[];for(let it=0;it<L.mipmaps.length;it++)$.__webglFramebuffer[nt][it]=r.createFramebuffer()}else $.__webglFramebuffer[nt]=r.createFramebuffer()}else{if(L.mipmaps.length>0){$.__webglFramebuffer=[];for(let nt=0;nt<L.mipmaps.length;nt++)$.__webglFramebuffer[nt]=r.createFramebuffer()}else $.__webglFramebuffer=r.createFramebuffer();if(vt)for(let nt=0,it=st.length;nt<it;nt++){let mt=n.get(st[nt]);mt.__webglTexture===void 0&&(mt.__webglTexture=r.createTexture(),a.memory.textures++)}if(B.samples>0&&xt(B)===!1){$.__webglMultisampledFramebuffer=r.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let nt=0;nt<st.length;nt++){let it=st[nt];$.__webglColorRenderbuffer[nt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,$.__webglColorRenderbuffer[nt]);let mt=s.convert(it.format,it.colorSpace),Pt=s.convert(it.type),G=b(it.internalFormat,mt,Pt,it.normalized,it.colorSpace,B.isXRRenderTarget===!0),tt=Ze(B);r.renderbufferStorageMultisample(r.RENDERBUFFER,tt,G,B.width,B.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+nt,r.RENDERBUFFER,$.__webglColorRenderbuffer[nt])}r.bindRenderbuffer(r.RENDERBUFFER,null),B.depthBuffer&&($.__webglDepthRenderbuffer=r.createRenderbuffer(),De($.__webglDepthRenderbuffer,B,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(pt){e.bindTexture(r.TEXTURE_CUBE_MAP,ot.__webglTexture),Gt(r.TEXTURE_CUBE_MAP,L);for(let nt=0;nt<6;nt++)if(L.mipmaps.length>0)for(let it=0;it<L.mipmaps.length;it++)se($.__webglFramebuffer[nt][it],B,L,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,it);else se($.__webglFramebuffer[nt],B,L,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);_(L)?M(r.TEXTURE_CUBE_MAP):L.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,L.mipmaps.length-1),e.unbindTexture()}else if(vt){for(let nt=0,it=st.length;nt<it;nt++){let mt=st[nt],Pt=n.get(mt),G=r.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(G=B.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(G,Pt.__webglTexture),Gt(G,mt),se($.__webglFramebuffer,B,mt,r.COLOR_ATTACHMENT0+nt,G,0),_(mt)&&M(G)}e.unbindTexture()}else{let nt=r.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(nt=B.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(nt,ot.__webglTexture),Gt(nt,L),L.mipmaps.length>0)for(let it=0;it<L.mipmaps.length;it++)se($.__webglFramebuffer[it],B,L,r.COLOR_ATTACHMENT0,nt,it);else se($.__webglFramebuffer,B,L,r.COLOR_ATTACHMENT0,nt,0);_(L)?M(nt):L.mipmaps.length>0&&r.texParameteri(nt,r.TEXTURE_MAX_LEVEL,L.mipmaps.length-1),e.unbindTexture()}B.depthBuffer&&Mn(B)}function q(B){let L=B.textures;for(let $=0,ot=L.length;$<ot;$++){let st=L[$];if(_(st)&&st.mipmapsAutoUpdate===!0){let pt=w(B),vt=n.get(st).__webglTexture;e.bindTexture(pt,vt),M(pt),e.unbindTexture()}}}let ai=[];function $e(B){if(B.samples>0){if(xt(B)===!1){let L=B.textures,$=B.width,ot=B.height,st=r.COLOR_BUFFER_BIT,pt=B.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,vt=n.get(B),nt=L.length>1;if(nt)for(let mt=0;mt<L.length;mt++)e.bindFramebuffer(r.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+mt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,vt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+mt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),B.texture.mipmaps.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let mt=0;mt<L.length;mt++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(st|=r.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(st|=r.STENCIL_BUFFER_BIT)),nt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,vt.__webglColorRenderbuffer[mt]);let Pt=n.get(L[mt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Pt,0)}r.blitFramebuffer(0,0,$,ot,0,0,$,ot,st,r.NEAREST),o===!0&&(ai.length=0,ai.push(r.COLOR_ATTACHMENT0+mt),B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&ai.push(pt),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ai))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),nt)for(let mt=0;mt<L.length;mt++){e.bindFramebuffer(r.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+mt,r.RENDERBUFFER,vt.__webglColorRenderbuffer[mt]);let Pt=n.get(L[mt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,vt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+mt,r.TEXTURE_2D,Pt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&o){let L=B.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[L])}}}function Ze(B){return Math.min(i.maxSamples,B.samples)}function xt(B){let L=n.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function dn(B){let L=a.render.frame;c.get(B)!==L&&(c.set(B,L),B.update())}function Zt(B,L){let $=B.colorSpace,ot=B.format,st=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||$!==Vn&&$!==di&&(ue.getTransfer($)===Ee?(ot!==hn||st!==$n)&&kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Jt("WebGLTextures: Unsupported texture color space:",$)),L}function ee(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(h.width=B.naturalWidth||B.width,h.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(h.width=B.displayWidth,h.height=B.displayHeight):(h.width=B.width,h.height=B.height),h}this.allocateTextureUnit=K,this.resetTextureUnits=z,this.getTextureUnits=V,this.setTextureUnits=X,this.setTexture2D=j,this.setTexture2DArray=rt,this.setTexture3D=ut,this.setTextureCube=ht,this.rebindTextures=On,this.setupRenderTarget=zn,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=$e,this.setupDepthRenderbuffer=Mn,this.setupFrameBufferTexture=se,this.useMultisampledRTT=xt,this.dispose=N}function uM(r,t){function e(n,i=di){let s,a=ue.getTransfer(i);if(n===$n)return r.UNSIGNED_BYTE;if(n===Mc)return r.UNSIGNED_SHORT_4_4_4_4;if(n===bc)return r.UNSIGNED_SHORT_5_5_5_1;if(n===df)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===pf)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===uf)return r.BYTE;if(n===ff)return r.SHORT;if(n===Sa)return r.UNSIGNED_SHORT;if(n===_c)return r.INT;if(n===ii)return r.UNSIGNED_INT;if(n===_n)return r.FLOAT;if(n===rn)return r.HALF_FLOAT;if(n===mf)return r.ALPHA;if(n===gf)return r.RGB;if(n===hn)return r.RGBA;if(n===qi)return r.DEPTH_COMPONENT;if(n===Ji)return r.DEPTH_STENCIL;if(n===wc)return r.RED;if(n===Sc)return r.RED_INTEGER;if(n===Zs)return r.RG;if(n===Tc)return r.RG_INTEGER;if(n===Ac)return r.RGBA_INTEGER;if(n===Io||n===Lo||n===No||n===Do)if(a===Ee)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Io)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Lo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===No)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Do)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Io)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Lo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===No)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Do)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ec||n===Rc||n===Cc||n===Pc)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ec)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Rc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Cc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Pc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ic||n===Lc||n===Nc||n===Dc||n===Uc||n===Uo||n===Fc)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ic||n===Lc)return a===Ee?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Nc)return a===Ee?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Dc)return s.COMPRESSED_R11_EAC;if(n===Uc)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Uo)return s.COMPRESSED_RG11_EAC;if(n===Fc)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Oc||n===zc||n===Bc||n===kc||n===Gc||n===Vc||n===Hc||n===Wc||n===qc||n===Xc||n===Yc||n===$c||n===Zc||n===Kc)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Oc)return a===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===zc)return a===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Bc)return a===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===kc)return a===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Gc)return a===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Vc)return a===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Hc)return a===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wc)return a===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===qc)return a===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xc)return a===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Yc)return a===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$c)return a===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Zc)return a===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Kc)return a===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Jc||n===jc||n===Qc)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Jc)return a===Ee?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===jc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Qc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===th||n===eh||n===Fo||n===nh)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===th)return s.COMPRESSED_RED_RGTC1_EXT;if(n===eh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Fo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===nh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Tr?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}var fM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dM=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Bf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new xo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new cn({vertexShader:fM,fragmentShader:dM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ne(new ln(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},kf=class extends Xi{constructor(t,e){super();let n=this,i=null,s=1,a=null,l="local-floor",o=1,h=null,c=null,f=null,u=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new Bf,g={},v=e.getContextAttributes(),_=null,M=null,w=[],b=[],y=new Ht,S=null,I=null,R=new nn;R.viewport=new pe;let U=new nn;U.viewport=new pe;let O=[R,U],T=new xc,P=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let j=w[W];return j===void 0&&(j=new ha,w[W]=j),j.getTargetRaySpace()},this.getControllerGrip=function(W){let j=w[W];return j===void 0&&(j=new ha,w[W]=j),j.getGripSpace()},this.getHand=function(W){let j=w[W];return j===void 0&&(j=new ha,w[W]=j),j.getHandSpace()};function E(W){let j=b.indexOf(W.inputSource);if(j===-1)return;let rt=w[j];rt!==void 0&&(rt.update(W.inputSource,W.frame,h||a),rt.dispatchEvent({type:W.type,data:W.inputSource}))}function C(){i.removeEventListener("select",E),i.removeEventListener("selectstart",E),i.removeEventListener("selectend",E),i.removeEventListener("squeeze",E),i.removeEventListener("squeezestart",E),i.removeEventListener("squeezeend",E),i.removeEventListener("end",C),i.removeEventListener("inputsourceschange",A);for(let W=0;W<w.length;W++){let j=b[W];j!==null&&(b[W]=null,w[W].disconnect(j))}P=null,N=null,m.reset();for(let W in g)delete g[W];if(t.setRenderTarget(_),d=null,u=null,f=null,i=null,M=null,K.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(y.width,y.height,!1),I!==null){let W=I.camera;W.fov=I.fov,W.zoom=I.zoom,W.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){s=W,n.isPresenting===!0&&kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){l=W,n.isPresenting===!0&&kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(W){h=W},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(i,e)),f},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(W){if(i=W,i!==null){if(_=t.getRenderTarget(),i.addEventListener("select",E),i.addEventListener("selectstart",E),i.addEventListener("selectend",E),i.addEventListener("squeeze",E),i.addEventListener("squeezestart",E),i.addEventListener("squeezeend",E),i.addEventListener("end",C),i.addEventListener("inputsourceschange",A),v.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let rt=null,ut=null,ht=null;v.depth&&(ht=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=v.stencil?Ji:qi,ut=v.stencil?Tr:ii);let Ct={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:s};f=this.getBinding(),u=f.createProjectionLayer(Ct),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new je(u.textureWidth,u.textureHeight,{format:hn,type:$n,depthTexture:new Ii(u.textureWidth,u.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let rt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,e,rt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new je(d.framebufferWidth,d.framebufferHeight,{format:hn,type:$n,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(o),h=null,a=await i.requestReferenceSpace(l),K.setContext(i),K.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function A(W){for(let j=0;j<W.removed.length;j++){let rt=W.removed[j],ut=b.indexOf(rt);ut>=0&&(b[ut]=null,w[ut].disconnect(rt))}for(let j=0;j<W.added.length;j++){let rt=W.added[j],ut=b.indexOf(rt);if(ut===-1){for(let Ct=0;Ct<w.length;Ct++)if(Ct>=b.length){b.push(rt),ut=Ct;break}else if(b[Ct]===null){b[Ct]=rt,ut=Ct;break}if(ut===-1)break}let ht=w[ut];ht&&ht.connect(rt)}}function F(W,j){j===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(j.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(i===null)return;let j=W.near,rt=W.far;m.texture!==null&&(m.depthNear>0&&(j=m.depthNear),m.depthFar>0&&(rt=m.depthFar)),T.near=U.near=R.near=j,T.far=U.far=R.far=rt,(P!==T.near||N!==T.far)&&(i.updateRenderState({depthNear:T.near,depthFar:T.far}),P=T.near,N=T.far),T.layers.mask=W.layers.mask|6,R.layers.mask=T.layers.mask&-5,U.layers.mask=T.layers.mask&-3;let ut=W.parent,ht=T.cameras;F(T,ut);for(let Ct=0;Ct<ht.length;Ct++)F(ht[Ct],ut);T.projectionMatrix.copy(R.projectionMatrix),T.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&W.isPerspectiveCamera&&(I={camera:W,fov:W.fov,zoom:W.zoom}),z(W,T,ut)};function z(W,j,rt){rt===null?W.matrix.copy(j.matrixWorld):(W.matrix.copy(rt.matrixWorld),W.matrix.invert(),W.matrix.multiply(j.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(j.projectionMatrix),W.projectionMatrixInverse.copy(j.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=mr*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(u===null&&d===null))return o},this.setFoveation=function(W){o=W,u!==null&&(u.fixedFoveation=W),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(T)},this.getCameraTexture=function(W){return g[W]};let V=null;function X(W,j){if(c=j.getViewerPose(h||a),p=j,c!==null){let rt=c.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let ut=!1;rt.length!==T.cameras.length&&(T.cameras.length=0,ut=!0);for(let at=0;at<rt.length;at++){let Gt=rt[at],Xt=null;if(d!==null)Xt=d.getViewport(Gt);else{let Me=f.getViewSubImage(u,Gt);Xt=Me.viewport,at===0&&(t.setRenderTargetTextures(M,Me.colorTexture,Me.depthStencilTexture),t.setRenderTarget(M))}let Ot=O[at];Ot===void 0&&(Ot=new nn,Ot.layers.enable(at),Ot.viewport=new pe,O[at]=Ot),Ot.matrix.fromArray(Gt.transform.matrix),Ot.matrix.decompose(Ot.position,Ot.quaternion,Ot.scale),Ot.projectionMatrix.fromArray(Gt.projectionMatrix),Ot.projectionMatrixInverse.copy(Ot.projectionMatrix).invert(),Ot.viewport.set(Xt.x,Xt.y,Xt.width,Xt.height),at===0&&(T.matrix.copy(Ot.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),ut===!0&&T.cameras.push(Ot)}let ht=i.enabledFeatures;if(ht&&ht.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let at=f.getDepthInformation(rt[0]);at&&at.isValid&&at.texture&&m.init(at,i.renderState)}if(ht&&ht.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let at=0;at<rt.length;at++){let Gt=rt[at].camera;if(Gt){let Xt=g[Gt];Xt||(Xt=new xo,g[Gt]=Xt);let Ot=f.getCameraImage(Gt);Xt.sourceTexture=Ot}}}}for(let rt=0;rt<w.length;rt++){let ut=b[rt],ht=w[rt];ut!==null&&ht!==void 0&&ht.update(ut,j,h||a)}V&&V(W,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),p=null}let K=new s0;K.setAnimationLoop(X),this.setAnimationLoop=function(W){V=W},this.dispose=function(){}}},pM=new Rt,p0=new te;p0.set(-1,0,0,0,1,0,0,0,1);function mM(r,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Af(r)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,v,_,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),f(m,g)):g.isMeshPhongMaterial?(s(m,g),c(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),u(m,g),g.isMeshPhysicalMaterial&&d(m,g,M)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),x(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&l(m,g)):g.isPointsMaterial?o(m,g,v,_):g.isSpriteMaterial?h(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===bn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===bn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=t.get(g),_=v.envMap,M=v.envMapRotation;_&&(m.envMap.value=_,m.envMapRotation.value.setFromMatrix4(pM.makeRotationFromEuler(M)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(p0),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function l(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function o(m,g,v,_){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=_*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===bn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function gM(r,t,e,n){let i={},s={};function a(v,_){let M=_.program;n.uniformBlockBinding(v,M,i[v.id])}function l(v,_){let M=i[v.id];M===void 0&&(p(v),M=o(v),i[v.id]=M,v.addEventListener("dispose",m));let w=_.program;n.updateUBOMapping(v,w);let b=t.render.frame;s[v.id]!==b&&(h(v),s[v.id]=b)}function o(v){let _=r.createBuffer(),M=v.__size,w=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,M,w),r.bindBuffer(r.UNIFORM_BUFFER,null),_}function h(v){let _=i[v.id],M=v.uniforms,w=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,_);for(let b=0,y=M.length;b<y;b++){let S=M[b];if(Array.isArray(S))for(let I=0,R=S.length;I<R;I++)c(S[I],b,I,w);else c(S,b,0,w)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function c(v,_,M,w){if(u(v,_,M,w)===!0){let b=v.__offset,y=v.value;if(Array.isArray(y)){let S=0;for(let I=0;I<y.length;I++){let R=y[I],U=x(R,!0);f(R,v.__data,S),S+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else f(y,v.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,b,v.__data)}}function f(v,_,M){typeof v=="number"||typeof v=="boolean"?_[M]=v:v.isMatrix3?(_[M]=v.elements[0],_[M+1]=v.elements[1],_[M+2]=v.elements[2],_[M+3]=0,_[M+4]=v.elements[3],_[M+5]=v.elements[4],_[M+6]=v.elements[5],_[M+7]=0,_[M+8]=v.elements[6],_[M+9]=v.elements[7],_[M+10]=v.elements[8],_[M+11]=0):ArrayBuffer.isView(v)?_.set(v.subarray(0,_.length-M),M):v.toArray(_,M)}function u(v,_,M,w){let b=v.value,y=_+"_"+M;if(Array.isArray(b)){w[y]===void 0&&(w[y]=[]);let S=w[y],I=!1;for(let R=0;R<b.length;R++)d(b[R],S,R)===!0&&(I=!0);return I}return d(b,w,y)}function d(v,_,M){if(_[M]===void 0)return typeof v=="number"||typeof v=="boolean"?_[M]=v:ArrayBuffer.isView(v)?_[M]=v.slice():_[M]=v.clone(),!0;{let w=_[M];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return _[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function p(v){let _=v.uniforms,M=0,w=16;for(let y=0,S=_.length;y<S;y++){let I=Array.isArray(_[y])?_[y]:[_[y]];for(let R=0,U=I.length;R<U;R++){let O=I[R],T=Array.isArray(O.value)?O.value:[O.value],P=Array.isArray(_[y])||Array.isArray(O.value),N=M;for(let C=0,A=T.length;C<A;C++){let F=T[C],z=x(F,P),V=M%w,X=V%z.boundary,K=V+X;M+=X,K!==0&&w-K<z.storage&&(M+=w-K),C===0&&(N=M),M+=z.storage}let E=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new E((M-N)/Float32Array.BYTES_PER_ELEMENT),O.__offset=N}}let b=M%w;return b>0&&(M+=w-b),v.__size=M,v.__cache={},this}function x(v,_){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):kt("WebGLRenderer: Unsupported uniform value type.",v),_===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(v){let _=v.target;_.removeEventListener("dispose",m),r.deleteBuffer(i[_.id]),delete i[_.id],delete s[_.id]}function g(){for(let v in i)r.deleteBuffer(i[v]);i={},s={}}return{bind:a,update:l,dispose:g}}var xM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ts=null;function vM(){return ts===null&&(ts=new hi(xM,16,16,Zs,rn),ts.name="DFG_LUT",ts.minFilter=Oe,ts.magFilter=Oe,ts.wrapS=Gn,ts.wrapT=Gn,ts.generateMipmaps=!1,ts.needsUpdate=!0),ts}var hh=class{constructor(t={}){let{canvas:e=Cm(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=$n}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=d,m=new Set([Ac,Tc,Sc]),g=new Set([$n,ii,Sa,Tr,Mc,bc]),v=new Uint32Array(4),_=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,b=null,y=[],S=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,U=!1,O=null,T=null,P=null,N=null;this._outputColorSpace=Ae;let E=0,C=0,A=null,F=-1,z=null,V=new pe,X=new pe,K=null,W=new Ut(0),j=0,rt=e.width,ut=e.height,ht=1,Ct=null,gt=null,at=new pe(0,0,rt,ut),Gt=new pe(0,0,rt,ut),Xt=!1,Ot=new qs,Me=new rc,Qt=!1,Le=!1,se=new Rt,De=new k,Te=new pe,Mn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},On=!1;function zn(){return A===null?ht:1}let q=n;function ai(D,H){return e.getContext(D,H)}let $e,Ze,xt,dn,Zt,ee,B,L,$,ot,st,pt,vt,nt,it,mt,Pt,G,tt,lt,dt,Mt,wt;try{let D={alpha:!0,depth:i,stencil:s,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",le,!1),e.addEventListener("webglcontextrestored",zt,!1),e.addEventListener("webglcontextcreationerror",St,!1),q===null){let H="webgl2";if(q=ai(H,D),q===null)throw ai(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Kt()}catch(D){throw e.removeEventListener("webglcontextlost",le,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Jt("WebGLRenderer: "+D.message),D}function Kt(){$e=new Cy(q),$e.init(),dt=new uM(q,$e),Ze=new vy(q,$e,t,dt),xt=new cM(q,$e),Ze.reversedDepthBuffer&&u&&xt.buffers.depth.setReversed(!0),T=q.createFramebuffer(),P=q.createFramebuffer(),N=q.createFramebuffer(),dn=new Ly(q),Zt=new Z_,ee=new hM(q,$e,xt,Zt,Ze,dt,dn),B=new Ry(R),L=new Ix(q),Mt=new gy(q,L),$=new Py(q,L,dn,Mt),ot=new Dy(q,$,L,Mt,dn),G=new Ny(q,Ze,ee),it=new yy(Zt),st=new $_(R,B,$e,Ze,Mt,it),pt=new mM(R,Zt),vt=new J_,nt=new iM($e),Pt=new my(R,B,xt,ot,p,o),mt=new lM(R,ot,Ze),wt=new gM(q,dn,Ze,xt),tt=new xy(q,$e,dn),lt=new Iy(q,$e,dn),dn.programs=st.programs,R.capabilities=Ze,R.extensions=$e,R.properties=Zt,R.renderLists=vt,R.shadowMap=mt,R.state=xt,R.info=dn}x!==$n&&(I=new Fy(x,e.width,e.height,l,i,s));let ct=new kf(R,q);this.xr=ct,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let D=$e.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=$e.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return ht},this.setPixelRatio=function(D){D===void 0||D===ht||(ht=D,this.setSize(rt,ut,!1))},this.getSize=function(D){return D.set(rt,ut)},this.setSize=function(D,H,Q=!0){if(ct.isPresenting){kt("WebGLRenderer: Can't change size while VR device is presenting.");return}rt=D,ut=H,e.width=Math.floor(D*ht),e.height=Math.floor(H*ht),Q===!0&&(e.style.width=D+"px",e.style.height=H+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,D,H)},this.getDrawingBufferSize=function(D){return D.set(rt*ht,ut*ht).floor()},this.setDrawingBufferSize=function(D,H,Q){rt=D,ut=H,ht=Q,e.width=Math.floor(D*Q),e.height=Math.floor(H*Q),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,D,H)},this.setEffects=function(D){if(x===$n){Jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(D){for(let H=0;H<D.length;H++)if(D[H].isOutputPass===!0){kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(D||[])},this.getCurrentViewport=function(D){return D.copy(V)},this.getViewport=function(D){return D.copy(at)},this.setViewport=function(D,H,Q,Z){D.isVector4?at.set(D.x,D.y,D.z,D.w):at.set(D,H,Q,Z),xt.viewport(V.copy(at).multiplyScalar(zn()).round())},this.getScissor=function(D){return D.copy(Gt)},this.setScissor=function(D,H,Q,Z){D.isVector4?Gt.set(D.x,D.y,D.z,D.w):Gt.set(D,H,Q,Z),xt.scissor(X.copy(Gt).multiplyScalar(zn()).round())},this.getScissorTest=function(){return Xt},this.setScissorTest=function(D){xt.setScissorTest(Xt=D)},this.setOpaqueSort=function(D){Ct=D},this.setTransparentSort=function(D){gt=D},this.getClearColor=function(D){return D.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor(...arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha(...arguments)},this.clear=function(D=!0,H=!0,Q=!0){let Z=0;if(D){let J=!1;if(A!==null){let yt=A.texture.format;J=m.has(yt)}if(J){let yt=A.texture.type,It=g.has(yt),_t=Pt.getClearColor(),At=Pt.getClearAlpha(),qt=_t.r,jt=_t.g,xe=_t.b;It?(v[0]=qt,v[1]=jt,v[2]=xe,v[3]=At,q.clearBufferuiv(q.COLOR,0,v)):(_[0]=qt,_[1]=jt,_[2]=xe,_[3]=At,q.clearBufferiv(q.COLOR,0,_))}else Z|=q.COLOR_BUFFER_BIT}H&&(Z|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(Z|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&q.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(D){D.setRenderer(this),O=D},this.dispose=function(){e.removeEventListener("webglcontextlost",le,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),I!==null&&I.dispose(),Pt.dispose(),vt.dispose(),nt.dispose(),ee.dispose(),Zt.dispose(),B.dispose(),ot.dispose(),$.dispose(),Mt.dispose(),wt.dispose(),st.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Qd),ct.removeEventListener("sessionend",tp),rr.stop()};function le(D){D.preventDefault(),ro("WebGLRenderer: Context Lost."),U=!0}function zt(){ro("WebGLRenderer: Context Restored."),U=!1;let D=dn.autoReset,H=mt.enabled,Q=mt.autoUpdate,Z=mt.needsUpdate,J=mt.type;Kt(),dn.autoReset=D,mt.enabled=H,mt.autoUpdate=Q,mt.needsUpdate=Z,mt.type=J}function St(D){Jt("WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function he(D){let H=D.target;H.removeEventListener("dispose",he),an(H)}function an(D){_i(D),Zt.remove(D)}function _i(D){let H=Zt.get(D).programs;H!==void 0&&(H.forEach(function(Q){st.releaseProgram(Q)}),(D.isShaderMaterial||D.isNodeMaterial)&&st.releaseShaderCache(D))}this.renderBufferDirect=function(D,H,Q,Z,J,yt){H===null&&(H=Mn);let It=J.isMesh&&J.matrixWorld.determinantAffine()<0,_t=Mg(D,H,Q,Z,J);xt.setMaterial(Z,It);let At=Q.index,qt=1;if(Z.wireframe===!0){if(At=$.getWireframeAttribute(Q),At===void 0)return;qt=2}let jt=Q.drawRange,xe=Q.attributes.position,Dt=jt.start*qt,ge=(jt.start+jt.count)*qt;yt!==null&&(Dt=Math.max(Dt,yt.start*qt),ge=Math.min(ge,(yt.start+yt.count)*qt)),At!==null?(Dt=Math.max(Dt,0),ge=Math.min(ge,At.count)):xe!=null&&(Dt=Math.max(Dt,0),ge=Math.min(ge,xe.count));let en=ge-Dt;if(en<0||en===1/0)return;Mt.setup(J,Z,_t,Q,At);let ke,Ue=tt;if(At!==null&&(ke=L.get(At),Ue=lt,Ue.setIndex(ke)),J.isMesh)Z.wireframe===!0?(xt.setLineWidth(Z.wireframeLinewidth*zn()),Ue.setMode(q.LINES)):Ue.setMode(q.TRIANGLES);else if(J.isLine){let wn=Z.linewidth;wn===void 0&&(wn=1),xt.setLineWidth(wn*zn()),J.isLineSegments?Ue.setMode(q.LINES):J.isLineLoop?Ue.setMode(q.LINE_LOOP):Ue.setMode(q.LINE_STRIP)}else J.isPoints?Ue.setMode(q.POINTS):J.isSprite&&Ue.setMode(q.TRIANGLES);if(J.isBatchedMesh)if($e.get("WEBGL_multi_draw"))Ue.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let wn=J._multiDrawStarts,Lt=J._multiDrawCounts,Bn=J._multiDrawCount,we=At?L.get(At).bytesPerElement:1,ar=Zt.get(Z).currentProgram.getUniforms();for(let Sn=0;Sn<Bn;Sn++)ar.setValue(q,"_gl_DrawID",Sn),Ue.render(wn[Sn]/we,Lt[Sn])}else if(J.isInstancedMesh)Ue.renderInstances(Dt,en,J.count);else if(Q.isInstancedBufferGeometry){let wn=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Lt=Math.min(Q.instanceCount,wn);Ue.renderInstances(Dt,en,Lt)}else Ue.render(Dt,en)};function jd(D,H,Q,Z){O!==null&&D.isNodeMaterial&&O.setObject(Z,D),Qt===!0&&it.setState(D,Q,!1),D.transparent===!0&&D.side===ae&&D.forceSinglePass===!1?(D.side=bn,D.needsUpdate=!0,qa(D,H,Z),D.side=Ki,D.needsUpdate=!0,qa(D,H,Z),D.side=ae):qa(D,H,Z)}this.compile=function(D,H,Q=null){Q===null&&(Q=D),O!==null&&O.renderStart(D,H,Q),b=nt.get(Q),b.init(H),S.push(b),Q.traverseVisible(function(J){J.isLight&&J.layers.test(H.layers)&&(b.pushLight(J),J.castShadow&&b.pushShadow(J))}),D!==Q&&D.traverseVisible(function(J){J.isLight&&J.layers.test(H.layers)&&(b.pushLight(J),J.castShadow&&b.pushShadow(J))}),b.setupLights(),O!==null&&O.updateLights(b.state.lightsArray),Le=this.localClippingEnabled,Qt=it.init(this.clippingPlanes,Le),Qt===!0&&it.setGlobalState(this.clippingPlanes,H),O!==null&&mt.render(b.state.shadowsArray,Q,H);let Z=new Set;return D.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let yt=J.material;if(yt)if(Array.isArray(yt))for(let It=0;It<yt.length;It++){let _t=yt[It];jd(_t,Q,H,J),Z.add(_t)}else jd(yt,Q,H,J),Z.add(yt)}),b=S.pop(),O!==null&&O.renderEnd(),Z},this.compileAsync=function(D,H,Q=null){let Z=this.compile(D,H,Q);return new Promise(J=>{function yt(){if(Z.forEach(function(It){let At=Zt.get(It).currentProgram;(At===void 0||At.isReady())&&Z.delete(It)}),Z.size===0){J(D);return}setTimeout(yt,10)}$e.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let hu=null;function yg(D){hu&&hu(D)}function Qd(){rr.stop()}function tp(){rr.start()}let rr=new s0;rr.setAnimationLoop(yg),typeof self<"u"&&rr.setContext(self),this.setAnimationLoop=function(D){hu=D,ct.setAnimationLoop(D),D===null?rr.stop():rr.start()},ct.addEventListener("sessionstart",Qd),ct.addEventListener("sessionend",tp),this.render=function(D,H){if(H!==void 0&&H.isCamera!==!0){Jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;O!==null&&O.renderStart(D,H);let Q=ct.enabled===!0&&ct.isPresenting===!0,Z=I!==null&&(A===null||Q)&&I.begin(R,A);if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(H),H=ct.getCamera()),D.isScene===!0&&D.onBeforeRender(R,D,H,A),b=nt.get(D,S.length),b.init(H),b.state.textureUnits=ee.getTextureUnits(),S.push(b),se.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?Me.setFromArrayCamera(H):Ot.setFromProjectionMatrix(se,li,H.reversedDepth),Le=this.localClippingEnabled,Qt=it.init(this.clippingPlanes,Le),w=vt.get(D,y.length),w.init(),y.push(w),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let It=R.xr.getDepthSensingMesh();It!==null&&uu(It,H,-1/0,R.sortObjects)}uu(D,H,0,R.sortObjects),w.finish(),O!==null&&O.updateLights(b.state.lightsArray),R.sortObjects===!0&&w.sort(Ct,gt),On=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,On&&Pt.addToRenderList(w,D),this.info.autoReset===!0&&this.info.reset(),Qt===!0&&it.beginShadows();let J=b.state.shadowsArray;if(mt.render(J,D,H),Qt===!0&&it.endShadows(),(Z&&I.hasRenderPass())===!1){let It=w.opaque,_t=w.transmissive;if(b.setupLights(),H.isArrayCamera){let At=H.cameras;if(_t.length>0)for(let qt=0,jt=At.length;qt<jt;qt++){let xe=At[qt];np(It,_t,D,xe)}On&&Pt.render(D);for(let qt=0,jt=At.length;qt<jt;qt++){let xe=At[qt];ep(w,D,xe,xe.viewport)}}else _t.length>0&&np(It,_t,D,H),On&&Pt.render(D),ep(w,D,H)}A!==null&&C===0&&(ee.updateMultisampleRenderTarget(A),ee.updateRenderTargetMipmap(A)),Z&&I.end(R),D.isScene===!0&&D.onAfterRender(R,D,H),Mt.resetDefaultState(),F=-1,z=null,S.pop(),S.length>0?(b=S[S.length-1],ee.setTextureUnits(b.state.textureUnits),Qt===!0&&it.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,y.pop(),y.length>0?w=y[y.length-1]:w=null,O!==null&&O.renderEnd()};function uu(D,H,Q,Z){if(D.visible===!1)return;if(D.layers.test(H.layers)){if(D.isGroup)Q=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(H);else if(D.isLight)b.pushLight(D),D.castShadow&&b.pushShadow(D);else if(D.isSprite){let It=H.isArrayCamera?Me:Ot;if(!D.frustumCulled||D.intersectsFrustum(It)){Z&&Te.setFromMatrixPosition(D.matrixWorld).applyMatrix4(se);let _t=ot.update(D),At=D.material;At.visible&&w.push(D,_t,At,Q,Te.z,null,H)}}else if(D.isMesh||D.isLine||D.isPoints){let It=H.isArrayCamera?Me:Ot;if(!D.frustumCulled||D.intersectsFrustum(It)){let _t=ot.update(D),At=D.material;if(Z&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Te.copy(D.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Te.copy(_t.boundingSphere.center)),Te.applyMatrix4(D.matrixWorld).applyMatrix4(se)),Array.isArray(At)){let qt=_t.groups;for(let jt=0,xe=qt.length;jt<xe;jt++){let Dt=qt[jt],ge=At[Dt.materialIndex];ge&&ge.visible&&w.push(D,_t,ge,Q,Te.z,Dt,H)}}else At.visible&&w.push(D,_t,At,Q,Te.z,null,H)}}}let yt=D.children;for(let It=0,_t=yt.length;It<_t;It++)uu(yt[It],H,Q,Z)}function ep(D,H,Q,Z){let{opaque:J,transmissive:yt,transparent:It}=D;b.setupLightsView(Q),Qt===!0&&it.setGlobalState(R.clippingPlanes,Q),Z&&xt.viewport(V.copy(Z)),J.length>0&&ml(J,H,Q),yt.length>0&&ml(yt,H,Q),It.length>0&&ml(It,H,Q),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function np(D,H,Q,Z){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[Z.id]===void 0){let Dt=$e.has("EXT_color_buffer_half_float")||$e.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[Z.id]=new je(1,1,{generateMipmaps:!0,type:Dt?rn:$n,minFilter:mn,samples:Math.max(4,Ze.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ue.workingColorSpace})}let yt=b.state.transmissionRenderTarget[Z.id],It=Z.viewport||V;yt.setSize(It.z*R.transmissionResolutionScale,It.w*R.transmissionResolutionScale);let _t=R.getRenderTarget(),At=R.getActiveCubeFace(),qt=R.getActiveMipmapLevel();R.setRenderTarget(yt),R.getClearColor(W),j=R.getClearAlpha(),j<1&&R.setClearColor(16777215,.5),R.clear(),On&&Pt.render(Q);let jt=R.toneMapping;R.toneMapping=fi;let xe=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),b.setupLightsView(Z),Qt===!0&&it.setGlobalState(R.clippingPlanes,Z),ml(D,Q,Z),ee.updateMultisampleRenderTarget(yt),ee.updateRenderTargetMipmap(yt),$e.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let ge=0,en=H.length;ge<en;ge++){let ke=H[ge],{object:Ue,geometry:wn,material:Lt,group:Bn}=ke;if(Lt.side===ae&&Ue.layers.test(Z.layers)){let we=Lt.side;Lt.side=bn,Lt.needsUpdate=!0,ip(Ue,Q,Z,wn,Lt,Bn),Lt.side=we,Lt.needsUpdate=!0,Dt=!0}}Dt===!0&&(ee.updateMultisampleRenderTarget(yt),ee.updateRenderTargetMipmap(yt))}R.setRenderTarget(_t,At,qt),R.setClearColor(W,j),xe!==void 0&&(Z.viewport=xe),R.toneMapping=jt}function ml(D,H,Q){let Z=H.isScene===!0?H.overrideMaterial:null;for(let J=0,yt=D.length;J<yt;J++){let It=D[J],{object:_t,geometry:At,group:qt}=It,jt=It.material;jt.allowOverride===!0&&Z!==null&&(jt=Z),_t.layers.test(Q.layers)&&ip(_t,H,Q,At,jt,qt)}}function ip(D,H,Q,Z,J,yt){O!==null&&J.isNodeMaterial&&O.setObject(D,J),D.onBeforeRender(R,H,Q,Z,J,yt),D.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),J.onBeforeRender(R,H,Q,Z,D,yt),J.transparent===!0&&J.side===ae&&J.forceSinglePass===!1?(J.side=bn,J.needsUpdate=!0,R.renderBufferDirect(Q,H,Z,J,D,yt),J.side=Ki,J.needsUpdate=!0,R.renderBufferDirect(Q,H,Z,J,D,yt),J.side=ae):R.renderBufferDirect(Q,H,Z,J,D,yt),D.onAfterRender(R,H,Q,Z,J,yt)}function sp(D){let H=0;for(let Q of D)Q.texture!==null&&H++;return H}function qa(D,H,Q){H.isScene!==!0&&(H=Mn);let Z=Zt.get(D),J=b.state.lights,yt=b.state.shadowsArray,It=J.state.version,_t=st.getParameters(D,J.state,yt,H,Q,b.state.lightProbeGridArray),At=st.getProgramCacheKey(_t),qt=Z.programs;Z.environment=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?H.environment:null,Z.fog=H.fog;let jt=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap;Z.envMap=B.get(D.envMap||Z.environment,jt),Z.envMapRotation=Z.environment!==null&&D.envMap===null?H.environmentRotation:D.envMapRotation,qt===void 0&&(D.addEventListener("dispose",he),qt=new Map,Z.programs=qt,Z.programVariants=new Map);let xe=qt.get(At);if(xe!==void 0){if(Z.currentProgram===xe&&Z.lightsStateVersion===It)return ap(D,_t),xe}else _t.uniforms=st.getUniforms(D),O!==null&&D.isNodeMaterial&&O.build(D,Q,_t),D.onBeforeCompile(_t,R),xe=st.acquireProgram(_t,At),qt.set(At,xe),Z.uniforms=_t.uniforms;let Dt=Z.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Dt.clippingPlanes=it.uniform),ap(D,_t),Z.needsLights=wg(D),Z.lightsStateVersion=It,Z.needsLights&&(Dt.ambientLightColor.value=J.state.ambient,Dt.sunLights.value=J.state.sun,Dt.sunLightShadows.value=J.state.sunShadow,Dt.directionalLights.value=J.state.directional,Dt.directionalLightShadows.value=J.state.directionalShadow,Dt.spotLights.value=J.state.spot,Dt.spotLightShadows.value=J.state.spotShadow,Dt.rectAreaLights.value=J.state.rectArea,Dt.ltc_1.value=J.state.rectAreaLTC1,Dt.ltc_2.value=J.state.rectAreaLTC2,Dt.pointLights.value=J.state.point,Dt.pointLightShadows.value=J.state.pointShadow,Dt.hemisphereLights.value=J.state.hemi,Dt.sunShadowMatrix.value=J.state.sunShadowMatrix,Dt.sunShadowCascade.value=J.state.sunShadowCascade,Dt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Dt.spotLightMatrix.value=J.state.spotLightMatrix,Dt.spotLightMap.value=J.state.spotLightMap,Dt.pointShadowMatrix.value=J.state.pointShadowMatrix),Z.numLightProbeGrids=sp(b.state.lightProbeGridArray),Z.currentProgram=xe,Z.uniformsList=null,xe}function _g(D,H,Q,Z,J){let yt=Zt.get(D),It=yt.currentProgram.id+","+Z+","+J,_t=yt.programVariants.get(It);return _t===void 0?(_t=qa(D,H,Q),yt.programVariants.set(It,_t)):(yt.currentProgram=_t,yt.uniformsList=null,yt.outputColorSpace=Z,yt.toneMapping=J),_t}function rp(D){if(D.uniformsList===null){let H=D.currentProgram.getUniforms();D.uniformsList=Aa.seqWithValue(H.seq,D.uniforms)}return D.uniformsList}function ap(D,H){let Q=Zt.get(D);Q.outputColorSpace=H.outputColorSpace,Q.batching=H.batching,Q.batchingColor=H.batchingColor,Q.instancing=H.instancing,Q.instancingColor=H.instancingColor,Q.instancingMorph=H.instancingMorph,Q.skinning=H.skinning,Q.morphTargets=H.morphTargets,Q.morphNormals=H.morphNormals,Q.morphColors=H.morphColors,Q.morphTargetsCount=H.morphTargetsCount,Q.numClippingPlanes=H.numClippingPlanes,Q.numIntersection=H.numClipIntersection,Q.vertexAlphas=H.vertexAlphas,Q.vertexTangents=H.vertexTangents,Q.toneMapping=H.toneMapping}function Mg(D,H,Q,Z,J){H.isScene!==!0&&(H=Mn),ee.resetTextureUnits();let yt=H.fog,It=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?H.environment:null,_t=A===null?R.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ue.workingColorSpace,At=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,qt=B.get(Z.envMap||It,At),jt=Z.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,xe=!!Q.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Dt=!!Q.morphAttributes.position,ge=!!Q.morphAttributes.normal,en=!!Q.morphAttributes.color,ke=fi;Z.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ke=R.toneMapping);let Ue=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,wn=Ue!==void 0?Ue.length:0,Lt=Zt.get(Z),Bn=b.state.lights;if(Qt===!0&&(Le===!0||D!==z)){let Ve=D===z&&Z.id===F;it.setState(Z,D,Ve)}let we=!1,ar=!1;Z.version===Lt.__version?Lt.needsLights&&Lt.lightsStateVersion!==Bn.state.version||J.isBatchedMesh&&Lt.batching===!1||!J.isBatchedMesh&&Lt.batching===!0||J.isBatchedMesh&&Lt.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Lt.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Lt.instancing===!1||!J.isInstancedMesh&&Lt.instancing===!0||J.isSkinnedMesh&&Lt.skinning===!1||!J.isSkinnedMesh&&Lt.skinning===!0||J.isInstancedMesh&&Lt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Lt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Lt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Lt.instancingMorph===!1&&J.morphTexture!==null||Lt.envMap!==qt||Z.fog===!0&&Lt.fog!==yt||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==it.numPlanes||Lt.numIntersection!==it.numIntersection)||Lt.vertexAlphas!==jt||Lt.vertexTangents!==xe||Lt.morphTargets!==Dt||Lt.morphNormals!==ge||Lt.morphColors!==en||Lt.morphTargetsCount!==wn||Lt.numLightProbeGrids!==sp(b.state.lightProbeGridArray)?we=!0:(Lt.outputColorSpace!==_t||Lt.toneMapping!==ke)&&(ar=!0):(we=!0,Lt.__version=Z.version);let Sn=Lt.currentProgram;(we===!0||ar===!0)&&(Sn=ar===!0?_g(Z,H,J,_t,ke):qa(Z,H,J),O&&Z.isNodeMaterial&&O.onUpdateProgram(Z,Sn,Lt));let gl=!1,Bs=!1,or=!1,ye=Sn.getUniforms(),yn=Lt.uniforms;if(xt.useProgram(Sn.program)&&(gl=!0,Bs=!0,or=!0),Z.id!==F&&(F=Z.id,Bs=!0),gl||z!==D){xt.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),ye.setValue(q,"projectionMatrix",D.projectionMatrix),ye.setValue(q,"viewMatrix",D.matrixWorldInverse);let pn=ye.map.cameraPosition;pn!==void 0&&pn.setValue(q,De.setFromMatrixPosition(D.matrixWorld)),Ze.logarithmicDepthBuffer&&ye.setValue(q,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&ye.setValue(q,"isOrthographic",D.isOrthographicCamera===!0),z!==D&&(z=D,Bs=!0,or=!0)}if(Lt.needsLights&&(Bn.state.sunShadowMap.length>0&&ye.setValue(q,"sunShadowMap",Bn.state.sunShadowMap,ee),Bn.state.directionalShadowMap.length>0&&ye.setValue(q,"directionalShadowMap",Bn.state.directionalShadowMap,ee),Bn.state.spotShadowMap.length>0&&ye.setValue(q,"spotShadowMap",Bn.state.spotShadowMap,ee),Bn.state.pointShadowMap.length>0&&ye.setValue(q,"pointShadowMap",Bn.state.pointShadowMap,ee)),J.isSkinnedMesh){ye.setOptional(q,J,"bindMatrix"),ye.setOptional(q,J,"bindMatrixInverse");let Ve=J.skeleton;Ve&&(Ve.boneTexture===null&&Ve.computeBoneTexture(),ye.setValue(q,"boneTexture",Ve.boneTexture,ee))}J.isBatchedMesh&&(ye.setOptional(q,J,"batchingTexture"),ye.setValue(q,"batchingTexture",J._matricesTexture,ee),ye.setOptional(q,J,"batchingIdTexture"),ye.setValue(q,"batchingIdTexture",J._indirectTexture,ee),ye.setOptional(q,J,"batchingColorTexture"),J._colorsTexture!==null&&ye.setValue(q,"batchingColorTexture",J._colorsTexture,ee));let Mi=Q.morphAttributes;if((Mi.position!==void 0||Mi.normal!==void 0||Mi.color!==void 0)&&G.update(J,Q,Sn),(Bs||Lt.receiveShadow!==J.receiveShadow)&&(Lt.receiveShadow=J.receiveShadow,ye.setValue(q,"receiveShadow",J.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&H.environment!==null&&(yn.envMapIntensity.value=H.environmentIntensity),yn.dfgLUT!==void 0&&(yn.dfgLUT.value=vM()),Bs){if(ye.setValue(q,"toneMappingExposure",R.toneMappingExposure),Lt.needsLights&&bg(yn,or),yt&&Z.fog===!0&&pt.refreshFogUniforms(yn,yt),pt.refreshMaterialUniforms(yn,Z,ht,ut,b.state.transmissionRenderTarget[D.id]),Lt.needsLights&&Lt.numLightProbeGrids>0){let Ve=M,pn=0;for(let Gi of b.state.lightProbeGridArray)Gi.texture!==null&&(Ve.textures[pn]=Gi.texture,Ve.min[pn]=Gi.boundingBox.min,Ve.max[pn]=Gi.boundingBox.max,Ve.resolution[pn]=Gi.resolution,Ve.intensity[pn]=Gi.intensity,pn++);for(let Gi in Ve)Ve[Gi].length=pn;yn.probesSH.value=Ve.textures,yn.probesMin.value=Ve.min,yn.probesMax.value=Ve.max,yn.probesResolution.value=Ve.resolution,yn.probesIntensity.value=Ve.intensity}Aa.upload(q,rp(Lt),yn,ee)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Aa.upload(q,rp(Lt),yn,ee),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&ye.setValue(q,"center",J.center),ye.setValue(q,"modelViewMatrix",J.modelViewMatrix),ye.setValue(q,"normalMatrix",J.normalMatrix),ye.setValue(q,"modelMatrix",J.matrixWorld),Z.uniformsGroups!==void 0){let Ve=Z.uniformsGroups;for(let pn=0,Gi=Ve.length;pn<Gi;pn++){let lp=Ve[pn];wt.update(lp,Sn),wt.bind(lp,Sn)}}return Sn}function bg(D,H){D.ambientLightColor.needsUpdate=H,D.sunLights.needsUpdate=H,D.sunLightShadows.needsUpdate=H,D.directionalLights.needsUpdate=H,D.directionalLightShadows.needsUpdate=H,D.pointLights.needsUpdate=H,D.pointLightShadows.needsUpdate=H,D.spotLights.needsUpdate=H,D.spotLightShadows.needsUpdate=H,D.rectAreaLights.needsUpdate=H,D.hemisphereLights.needsUpdate=H}function wg(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(D,H,Q){let Z=Zt.get(D);Z.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Zt.get(D.texture).__webglTexture=H,Zt.get(D.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:Q,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,H){let Q=Zt.get(D);Q.__webglFramebuffer=H,Q.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(D,H=0,Q=0){A=D,E=H,C=Q;let Z=null,J=!1,yt=!1;if(D){let _t=Zt.get(D);if(_t.__useDefaultFramebuffer!==void 0){xt.bindFramebuffer(q.FRAMEBUFFER,_t.__webglFramebuffer),V.copy(D.viewport),X.copy(D.scissor),K=D.scissorTest,xt.viewport(V),xt.scissor(X),xt.setScissorTest(K),F=-1;return}else if(_t.__webglFramebuffer===void 0)ee.setupRenderTarget(D);else if(_t.__hasExternalTextures)ee.rebindTextures(D,Zt.get(D.texture).__webglTexture,Zt.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let jt=D.depthTexture;if(_t.__boundDepthTexture!==jt){if(jt!==null&&Zt.has(jt)&&(D.width!==jt.image.width||D.height!==jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(D)}}let At=D.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(yt=!0);let qt=Zt.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(qt[H])?Z=qt[H][Q]:Z=qt[H],J=!0):D.samples>0&&ee.useMultisampledRTT(D)===!1?Z=Zt.get(D).__webglMultisampledFramebuffer:Array.isArray(qt)?Z=qt[Q]:Z=qt,V.copy(D.viewport),X.copy(D.scissor),K=D.scissorTest}else V.copy(at).multiplyScalar(ht).round(),X.copy(Gt).multiplyScalar(ht).round(),K=Xt;if(Q!==0&&(Z=T),xt.bindFramebuffer(q.FRAMEBUFFER,Z)&&xt.drawBuffers(D,Z),xt.viewport(V),xt.scissor(X),xt.setScissorTest(K),J){let _t=Zt.get(D.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+H,_t.__webglTexture,Q)}else if(yt){let _t=H;for(let At=0;At<D.textures.length;At++){let qt=Zt.get(D.textures[At]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+At,qt.__webglTexture,Q,_t)}}else if(D!==null&&Q!==0){let _t=Zt.get(D.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,_t.__webglTexture,Q)}F=-1};function op(D){let H=Zt.get(D);return(H.__readFormat!==D.format||H.__readType!==D.type)&&(H.__readFormat=D.format,H.__readType=D.type,H.__formatReadable=Ze.textureFormatReadable(D.format),H.__typeReadable=Ze.textureTypeReadable(D.type)),H}this.readRenderTargetPixels=function(D,H,Q,Z,J,yt,It,_t=0){if(!(D&&D.isWebGLRenderTarget)){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Zt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&It!==void 0&&(At=At[It]),Array.isArray(At)&&(At=At[0]),At){let qt=xt.getBoundFramebuffer(q.READ_FRAMEBUFFER);xt.bindFramebuffer(q.READ_FRAMEBUFFER,At);try{let jt=D.textures[_t],xe=jt.format,Dt=jt.type;D.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+_t);let ge=op(jt);if(ge.__formatReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ge.__typeReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=D.width-Z&&Q>=0&&Q<=D.height-J&&q.readPixels(H,Q,Z,J,dt.convert(xe),dt.convert(Dt),yt)}finally{xt.bindFramebuffer(q.READ_FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(D,H,Q,Z,J,yt,It,_t=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Zt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&It!==void 0&&(At=At[It]),Array.isArray(At)&&(At=At[0]),At)if(H>=0&&H<=D.width-Z&&Q>=0&&Q<=D.height-J){let qt=xt.getBoundFramebuffer(q.READ_FRAMEBUFFER);xt.bindFramebuffer(q.READ_FRAMEBUFFER,At);let jt=D.textures[_t],xe=jt.format,Dt=jt.type;D.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+_t);let ge=op(jt);if(ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let en=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,en),q.bufferData(q.PIXEL_PACK_BUFFER,yt.byteLength,q.STREAM_READ),q.readPixels(H,Q,Z,J,dt.convert(xe),dt.convert(Dt),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),xt.bindFramebuffer(q.READ_FRAMEBUFFER,qt);let ke=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await Im(q,ke,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,en),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,yt),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(en),q.deleteSync(ke),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,H=null,Q=0){let Z=Math.pow(2,-Q),J=Math.floor(D.image.width*Z),yt=Math.floor(D.image.height*Z),It=H!==null?H.x:0,_t=H!==null?H.y:0;ee.setTexture2D(D,0),xt.activeTexture(q.TEXTURE0),q.copyTexSubImage2D(q.TEXTURE_2D,Q,0,0,It,_t,J,yt),xt.unbindTexture()},this.copyTextureToTexture=function(D,H,Q=null,Z=null,J=0,yt=0){let It,_t,At,qt,jt,xe,Dt,ge,en,ke=D.isCompressedTexture?D.mipmaps[yt]:D.image;if(Q!==null)It=Q.max.x-Q.min.x,_t=Q.max.y-Q.min.y,At=Q.isBox3?Q.max.z-Q.min.z:1,qt=Q.min.x,jt=Q.min.y,xe=Q.isBox3?Q.min.z:0;else{let ye=Math.pow(2,-J);It=Math.floor(D.width*ye),_t=Math.floor(D.height*ye),D.isDataArrayTexture?At=ke.depth:D.isData3DTexture?At=Math.floor(ke.depth*ye):At=1,qt=0,jt=0,xe=0}Z!==null?(Dt=Z.x,ge=Z.y,en=Z.z):(Dt=0,ge=0,en=0);let Ue=dt.convert(H.format),wn=dt.convert(H.type),Lt;H.isData3DTexture?(ee.setTexture3D(H,0),Lt=q.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(ee.setTexture2DArray(H,0),Lt=q.TEXTURE_2D_ARRAY):(ee.setTexture2D(H,0),Lt=q.TEXTURE_2D),xt.activeTexture(q.TEXTURE0),xt.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,H.flipY),xt.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),xt.pixelStorei(q.UNPACK_ALIGNMENT,H.unpackAlignment);let Bn=xt.getParameter(q.UNPACK_ROW_LENGTH),we=xt.getParameter(q.UNPACK_IMAGE_HEIGHT),ar=xt.getParameter(q.UNPACK_SKIP_PIXELS),Sn=xt.getParameter(q.UNPACK_SKIP_ROWS),gl=xt.getParameter(q.UNPACK_SKIP_IMAGES);xt.pixelStorei(q.UNPACK_ROW_LENGTH,ke.width),xt.pixelStorei(q.UNPACK_IMAGE_HEIGHT,ke.height),xt.pixelStorei(q.UNPACK_SKIP_PIXELS,qt),xt.pixelStorei(q.UNPACK_SKIP_ROWS,jt),xt.pixelStorei(q.UNPACK_SKIP_IMAGES,xe);let Bs=D.isDataArrayTexture||D.isData3DTexture,or=H.isDataArrayTexture||H.isData3DTexture;if(D.isDepthTexture){let ye=Zt.get(D),yn=Zt.get(H),Mi=Zt.get(ye.__renderTarget),Ve=Zt.get(yn.__renderTarget);xt.bindFramebuffer(q.READ_FRAMEBUFFER,Mi.__webglFramebuffer),xt.bindFramebuffer(q.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer);for(let pn=0;pn<At;pn++)Bs&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Zt.get(D).__webglTexture,J,xe+pn),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Zt.get(H).__webglTexture,yt,en+pn)),q.blitFramebuffer(qt,jt,qt+It,jt+_t,Dt,ge,Dt+It,ge+_t,q.DEPTH_BUFFER_BIT,q.NEAREST);xt.bindFramebuffer(q.READ_FRAMEBUFFER,null),xt.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(J!==0||D.isRenderTargetTexture||Zt.has(D)){let ye=Zt.get(D),yn=Zt.get(H);xt.bindFramebuffer(q.READ_FRAMEBUFFER,P),xt.bindFramebuffer(q.DRAW_FRAMEBUFFER,N);for(let Mi=0;Mi<At;Mi++)Bs?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,ye.__webglTexture,J,xe+Mi):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,ye.__webglTexture,J),or?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,yn.__webglTexture,yt,en+Mi):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,yn.__webglTexture,yt),J!==0?q.blitFramebuffer(qt,jt,qt+It,jt+_t,Dt,ge,Dt+It,ge+_t,q.COLOR_BUFFER_BIT,q.NEAREST):or?q.copyTexSubImage3D(Lt,yt,Dt,ge,en+Mi,qt,jt,It,_t):q.copyTexSubImage2D(Lt,yt,Dt,ge,qt,jt,It,_t);xt.bindFramebuffer(q.READ_FRAMEBUFFER,null),xt.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else or?D.isDataTexture||D.isData3DTexture?q.texSubImage3D(Lt,yt,Dt,ge,en,It,_t,At,Ue,wn,ke.data):H.isCompressedArrayTexture?q.compressedTexSubImage3D(Lt,yt,Dt,ge,en,ke.width,ke.height,At,Ue,ke.data):q.texSubImage3D(Lt,yt,Dt,ge,en,It,_t,At,Ue,wn,ke):D.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,yt,Dt,ge,It,_t,Ue,wn,ke.data):D.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,yt,Dt,ge,ke.width,ke.height,Ue,ke.data):q.texSubImage2D(q.TEXTURE_2D,yt,Dt,ge,It,_t,Ue,wn,ke);xt.pixelStorei(q.UNPACK_ROW_LENGTH,Bn),xt.pixelStorei(q.UNPACK_IMAGE_HEIGHT,we),xt.pixelStorei(q.UNPACK_SKIP_PIXELS,ar),xt.pixelStorei(q.UNPACK_SKIP_ROWS,Sn),xt.pixelStorei(q.UNPACK_SKIP_IMAGES,gl),yt===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&q.generateMipmap(Lt),xt.unbindTexture()},this.initRenderTarget=function(D){Zt.get(D).__webglFramebuffer===void 0&&ee.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?ee.setTextureCube(D,0):D.isData3DTexture?ee.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?ee.setTexture2DArray(D,0):ee.setTexture2D(D,0),xt.unbindTexture()},this.resetState=function(){E=0,C=0,A=null,xt.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}};function ve(r,t=!1){let e=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},a={},l=r[0].morphTargetsRelative,o=new re;o.morphTargetsRelative=l;let h=0;for(let c=0;c<r.length;++c){let f=r[c],u=0,d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(f.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(l!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==r[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(f.morphAttributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;o.addGroup(h,p,c),h+=p}}if(e){let c=0,f=[];for(let u=0;u<r.length;++u){let d=r[u].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+c);c+=r[u].attributes.position.count}o.setIndex(f)}for(let c in s){let f=m0(s[c]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;o.setAttribute(c,f)}for(let c in a){let f=a[c][0].length;if(f!==0){o.morphAttributes=o.morphAttributes||{},o.morphAttributes[c]=[];for(let u=0;u<f;++u){let d=[];for(let x=0;x<a[c].length;++x)d.push(a[c][x][u]);let p=m0(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;o.morphAttributes[c].push(p)}}}return o}function m0(r){let t,e,n,i=-1,s=0;for(let h=0;h<r.length;++h){let c=r[h];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=c.isInterleavedBufferAttribute?_n:c.gpuType;if(i===-1&&(i=f),i!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*e}let a=new t(s),l=new Yt(a,e,n),o=0;for(let h=0;h<r.length;++h){let c=r[h];if(c.isInterleavedBufferAttribute){let f=o/e;for(let u=0,d=c.count;u<d;u++)for(let p=0;p<e;p++){let x=c.getComponent(u,p);l.setComponent(u+f,p,x)}}else a.set(c.array,o);o+=c.count*e}return i!==void 0&&(l.gpuType=i),l}var yM=new Float64Array(1),SS=new Int32Array(yM.buffer);function Gf(r,t){if(t===xf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(t===Ta||t===Oo){let e=r.getIndex();if(e===null){let s=[],a=r.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)s.push(l);r.setIndex(s),e=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=e.count-2,i=[];if(t===Ta)for(let s=1;s<=n;s++)i.push(e.getX(0)),i.push(e.getX(s)),i.push(e.getX(s+1));else for(let s=0;s<n;s++)s%2===0?(i.push(e.getX(s)),i.push(e.getX(s+1)),i.push(e.getX(s+2))):(i.push(e.getX(s+2)),i.push(e.getX(s+1)),i.push(e.getX(s)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),r}function g0(r){let t=new Map,e=new Map,n=r.clone();return x0(r,n,function(i,s){t.set(s,i),e.set(i,s)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let s=i,a=t.get(i),l=a.skeleton.bones;s.skeleton=a.skeleton.clone(),s.bindMatrix.copy(a.bindMatrix),s.skeleton.bones=l.map(function(o){return e.get(o)}),s.bind(s.skeleton,s.bindMatrix)}),n}function x0(r,t,e){e(r,t);for(let n=0;n<r.children.length;n++)x0(r.children[n],t.children[n],e)}var dh=class extends Zi{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new $f(e)}),this.register(function(e){return new Zf(e)}),this.register(function(e){return new Kf(e)}),this.register(function(e){return new rd(e)}),this.register(function(e){return new ad(e)}),this.register(function(e){return new od(e)}),this.register(function(e){return new jf(e)}),this.register(function(e){return new Qf(e)}),this.register(function(e){return new td(e)}),this.register(function(e){return new ed(e)}),this.register(function(e){return new Yf(e)}),this.register(function(e){return new nd(e)}),this.register(function(e){return new Jf(e)}),this.register(function(e){return new sd(e)}),this.register(function(e){return new id(e)}),this.register(function(e){return new qf(e)}),this.register(function(e){return new ph(e,me.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new ph(e,me.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new ld(e)})}load(t,e,n,i){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let h=As.extractUrlBase(t);a=As.resolveURL(h,this.path)}else a=As.extractUrlBase(t);this.manager.itemStart(t);let l=function(h){i?i(h):console.error(h),s.manager.itemError(t),s.manager.itemEnd(t)},o=new ga(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(h){try{s.parse(h,a,function(c){e(c),s.manager.itemEnd(t)},l)}catch(c){l(c)}},n,l)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let s,a={},l={},o=new TextDecoder;if(typeof t=="string")s=JSON.parse(t);else if(t instanceof ArrayBuffer)if(o.decode(new Uint8Array(t,0,4))===b0){try{a[me.KHR_BINARY_GLTF]=new cd(t)}catch(f){i&&i(f);return}s=JSON.parse(a[me.KHR_BINARY_GLTF].content)}else s=JSON.parse(o.decode(t));else s=t;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let h=new gd(s,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});h.fileLoader.setRequestHeader(this.requestHeader);for(let c=0;c<this.pluginCallbacks.length;c++){let f=this.pluginCallbacks[c](h);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),l[f.name]=f,a[f.name]=!0}if(s.extensionsUsed)for(let c=0;c<s.extensionsUsed.length;++c){let f=s.extensionsUsed[c],u=s.extensionsRequired||[];switch(f){case me.KHR_MATERIALS_UNLIT:a[f]=new Xf;break;case me.KHR_DRACO_MESH_COMPRESSION:a[f]=new hd(s,this.dracoLoader);break;case me.KHR_TEXTURE_TRANSFORM:a[f]=new ud;break;case me.KHR_MESH_QUANTIZATION:a[f]=new fd;break;default:u.indexOf(f)>=0&&l[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}h.setExtensions(a),h.setPlugins(l),h.parse(n,i)}parseAsync(t,e){let n=this;return new Promise(function(i,s){n.parse(t,e,i,s)})}};function _M(){let r={};return{get:function(t){return r[t]},add:function(t,e){r[t]=e},remove:function(t){delete r[t]},removeAll:function(){r={}}}}function tn(r,t,e){let n=r.json.materials[t];return n.extensions&&n.extensions[e]?n.extensions[e]:null}var me={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},qf=class{constructor(t){this.parser=t,this.name=me.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){let s=e[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(t){let e=this.parser,n="light:"+t,i=e.cache.get(n);if(i)return i;let s=e.json,o=((s.extensions&&s.extensions[this.name]||{}).lights||[])[t],h,c=new Ut(16777215);o.color!==void 0&&c.setRGB(o.color[0],o.color[1],o.color[2],Vn);let f=o.range!==void 0?o.range:0;switch(o.type){case"directional":h=new yr(c),h.target.position.set(0,0,-1),h.add(h.target);break;case"point":h=new To(c),h.distance=f;break;case"spot":h=new So(c),h.distance=f,o.spot=o.spot||{},o.spot.innerConeAngle=o.spot.innerConeAngle!==void 0?o.spot.innerConeAngle:0,o.spot.outerConeAngle=o.spot.outerConeAngle!==void 0?o.spot.outerConeAngle:Math.PI/4,h.angle=o.spot.outerConeAngle,h.penumbra=1-o.spot.innerConeAngle/o.spot.outerConeAngle,h.target.position.set(0,0,-1),h.add(h.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+o.type)}return h.position.set(0,0,0),ns(h,o),o.intensity!==void 0&&(h.intensity=o.intensity),h.name=e.createUniqueName(o.name||"light_"+t),i=Promise.resolve(h),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,n=this.parser,s=n.json.nodes[t],l=(s.extensions&&s.extensions[this.name]||{}).light;return l===void 0?null:this._loadLight(l).then(function(o){return n._getNodeRef(e.cache,l,o)})}},Xf=class{constructor(){this.name=me.KHR_MATERIALS_UNLIT}getMaterialType(){return Yi}extendParams(t,e,n){let i=[];t.color=new Ut(1,1,1),t.opacity=1;let s=e.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;t.color.setRGB(a[0],a[1],a[2],Vn),t.opacity=a[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",s.baseColorTexture,Ae))}return Promise.all(i)}},Yf=class{constructor(t){this.parser=t,this.name=me.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let n=tn(this.parser,t,this.name);return n===null||n.emissiveStrength!==void 0&&(e.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},$f=class{constructor(t){this.parser=t,this.name=me.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){return tn(this.parser,t,this.name)!==null?ze:null}extendMaterialParams(t,e){let n=tn(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(e.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(e,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(e,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(e,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let s=n.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new Ht(s,s)}return Promise.all(i)}},Zf=class{constructor(t){this.parser=t,this.name=me.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(t){return tn(this.parser,t,this.name)!==null?ze:null}extendMaterialParams(t,e){let n=tn(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];return e.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(e,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},Kf=class{constructor(t){this.parser=t,this.name=me.KHR_MATERIALS_DISPERSION}getMaterialType(t){return tn(this.parser,t,this.name)!==null?ze:null}extendMaterialParams(t,e){let n=tn(this.parser,t,this.name);return n===null||(e.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Jf=class{constructor(t){this.parser=t,this.name=me.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){return tn(this.parser,t,this.name)!==null?ze:null}extendMaterialParams(t,e){let n=tn(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(e.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(e,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(e.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(e,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},jf=class{constructor(t){this.parser=t,this.name=me.KHR_MATERIALS_SHEEN}getMaterialType(t){return tn(this.parser,t,this.name)!==null?ze:null}extendMaterialParams(t,e){let n=tn(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];if(e.sheenColor=new Ut(0,0,0),e.sheenRoughness=0,e.sheen=1,n.sheenColorFactor!==void 0){let s=n.sheenColorFactor;e.sheenColor.setRGB(s[0],s[1],s[2],Vn)}return n.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(e,"sheenColorMap",n.sheenColorTexture,Ae)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(e,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},Qf=class{constructor(t){this.parser=t,this.name=me.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){return tn(this.parser,t,this.name)!==null?ze:null}extendMaterialParams(t,e){let n=tn(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(e.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(e,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},td=class{constructor(t){this.parser=t,this.name=me.KHR_MATERIALS_VOLUME}getMaterialType(t){return tn(this.parser,t,this.name)!==null?ze:null}extendMaterialParams(t,e){let n=tn(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];e.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(e,"thicknessMap",n.thicknessTexture)),e.attenuationDistance=n.attenuationDistance||1/0;let s=n.attenuationColor||[1,1,1];return e.attenuationColor=new Ut().setRGB(s[0],s[1],s[2],Vn),Promise.all(i)}},ed=class{constructor(t){this.parser=t,this.name=me.KHR_MATERIALS_IOR}getMaterialType(t){return tn(this.parser,t,this.name)!==null?ze:null}extendMaterialParams(t,e){let n=tn(this.parser,t,this.name);return n===null||(e.ior=n.ior!==void 0?n.ior:1.5,e.ior===0&&(e.ior=1e3)),Promise.resolve()}},nd=class{constructor(t){this.parser=t,this.name=me.KHR_MATERIALS_SPECULAR}getMaterialType(t){return tn(this.parser,t,this.name)!==null?ze:null}extendMaterialParams(t,e){let n=tn(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];e.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(e,"specularIntensityMap",n.specularTexture));let s=n.specularColorFactor||[1,1,1];return e.specularColor=new Ut().setRGB(s[0],s[1],s[2],Vn),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(e,"specularColorMap",n.specularColorTexture,Ae)),Promise.all(i)}},id=class{constructor(t){this.parser=t,this.name=me.EXT_MATERIALS_BUMP}getMaterialType(t){return tn(this.parser,t,this.name)!==null?ze:null}extendMaterialParams(t,e){let n=tn(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];return e.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(e,"bumpMap",n.bumpTexture)),Promise.all(i)}},sd=class{constructor(t){this.parser=t,this.name=me.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){return tn(this.parser,t,this.name)!==null?ze:null}extendMaterialParams(t,e){let n=tn(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(e.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(e.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(e,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},rd=class{constructor(t){this.parser=t,this.name=me.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],a=e.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,s.source,a)}},ad=class{constructor(t){this.parser=t,this.name=me.EXT_TEXTURE_WEBP}loadTexture(t){let e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;let a=s.extensions[e],l=i.images[a.source],o=n.textureLoader;if(l.uri){let h=n.options.manager.getHandler(l.uri);h!==null&&(o=h)}return n.loadTextureImage(t,a.source,o)}},od=class{constructor(t){this.parser=t,this.name=me.EXT_TEXTURE_AVIF}loadTexture(t){let e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;let a=s.extensions[e],l=i.images[a.source],o=n.textureLoader;if(l.uri){let h=n.options.manager.getHandler(l.uri);h!==null&&(o=h)}return n.loadTextureImage(t,a.source,o)}},ph=class{constructor(t,e){this.name=e,this.parser=t}loadBufferView(t){let e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(l){let o=i.byteOffset||0,h=i.byteLength||0,c=i.count,f=i.byteStride,u=new Uint8Array(l,o,h);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(c,f,u,i.mode,i.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(c*f);return a.decodeGltfBuffer(new Uint8Array(d),c,f,u,i.mode,i.filter),d})})}else return null}},ld=class{constructor(t){this.name=me.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=e.meshes[n.mesh];for(let h of i.primitives)if(h.mode!==pi.TRIANGLES&&h.mode!==pi.TRIANGLE_STRIP&&h.mode!==pi.TRIANGLE_FAN&&h.mode!==void 0)return null;let a=n.extensions[this.name].attributes,l=[],o={};for(let h in a)l.push(this.parser.getDependency("accessor",a[h]).then(c=>(o[h]=c,o[h])));return l.length<1?null:(l.push(this.parser.createNodeMesh(t)),Promise.all(l).then(h=>{let c=h.pop(),f=c.isGroup?c.children:[c],u=h[0].count,d=[];for(let p of f){let x=new Rt,m=new k,g=new de,v=new k(1,1,1),_=new Ci(p.geometry,p.material,u);for(let w=0;w<u;w++)o.TRANSLATION&&m.fromBufferAttribute(o.TRANSLATION,w),o.ROTATION&&g.fromBufferAttribute(o.ROTATION,w),o.SCALE&&v.fromBufferAttribute(o.SCALE,w),_.setMatrixAt(w,x.compose(m,g,v));let M=null;for(let w in o)if(w==="_COLOR_0"){let b=o[w];_.instanceColor=new Ke(b.array,b.itemSize,b.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(M===null){let y=_.geometry;M=new re,M.name=y.name;for(let S in y.attributes)M.setAttribute(S,y.attributes[S]);for(let S in y.morphAttributes)M.morphAttributes[S]=y.morphAttributes[S];y.index!==null&&M.setIndex(y.index),M.morphTargetsRelative=y.morphTargetsRelative;for(let S of y.groups)M.addGroup(S.start,S.count,S.materialIndex);y.boundingBox!==null&&(M.boundingBox=y.boundingBox.clone()),y.boundingSphere!==null&&(M.boundingSphere=y.boundingSphere.clone()),M.drawRange.start=y.drawRange.start,M.drawRange.count=y.drawRange.count,M.userData=Object.assign({},y.userData),_.geometry=M}let b=o[w];M.setAttribute(w,new Ke(b.array,b.itemSize,b.normalized))}Qe.prototype.copy.call(_,p),this.parser.assignFinalMaterial(_),d.push(_)}return c.isGroup?(c.clear(),c.add(...d),c):d[0]}))}},b0="glTF",Vo=12,v0={JSON:1313821514,BIN:5130562},cd=class{constructor(t){this.name=me.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,Vo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==b0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Vo,s=new DataView(t,Vo),a=0;for(;a<i;){let l=s.getUint32(a,!0);a+=4;let o=s.getUint32(a,!0);if(a+=4,o===v0.JSON){let h=new Uint8Array(t,Vo+a,l);this.content=n.decode(h)}else if(o===v0.BIN){let h=Vo+a;this.body=t.slice(h,h+l)}a+=l}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},hd=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=me.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let n=this.json,i=this.dracoLoader,s=t.extensions[this.name].bufferView,a=t.extensions[this.name].attributes,l={},o={},h={};for(let c in a){let f=pd[c]||c.toLowerCase();l[f]=a[c]}for(let c in t.attributes){let f=pd[c]||c.toLowerCase();if(a[c]!==void 0){let u=n.accessors[t.attributes[c]],d=Pa[u.componentType];h[f]=d.name,o[f]=u.normalized===!0}}return e.getDependency("bufferView",s).then(function(c){return new Promise(function(f,u){i.decodeDracoFile(c,function(d){for(let p in d.attributes){let x=d.attributes[p],m=o[p];m!==void 0&&(x.normalized=m)}f(d)},l,h,Vn,u)})})}},ud=class{constructor(){this.name=me.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){if((e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0)return t;if(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),e.rotation!==void 0){let n=Math.cos(t.rotation),i=Math.sin(t.rotation);t.matrix.set(t.repeat.x*n,t.repeat.y*i,t.offset.x,-t.repeat.x*i,t.repeat.y*n,t.offset.y,0,0,1),t.matrixAutoUpdate=!1}return t.needsUpdate=!0,t}},fd=class{constructor(){this.name=me.KHR_MESH_QUANTIZATION}},mh=class extends $i{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i*3+i;for(let a=0;a!==i;a++)e[a]=n[s+a];return e}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=l*2,h=l*3,c=i-e,f=(n-e)/c,u=f*f,d=u*f,p=t*h,x=p-h,m=-2*d+3*u,g=d-u,v=1-m,_=g-u+f;for(let M=0;M!==l;M++){let w=a[x+M+l],b=a[x+M+o]*c,y=a[p+M+l],S=a[p+M]*c;s[M]=v*w+_*b+m*y+g*S}return s}},MM=new de,dd=class extends mh{interpolate_(t,e,n,i){let s=super.interpolate_(t,e,n,i);return MM.fromArray(s).normalize().toArray(s),s}},pi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Pa={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},y0={9728:Ge,9729:Oe,9984:wa,9985:yc,9986:Po,9987:mn},_0={33071:Gn,33648:ra,10497:Ei},Vf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},pd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ks={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},bM={CUBICSPLINE:void 0,LINEAR:pr,STEP:dr},Hf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function wM(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new Wt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ki})),r.DefaultMaterial}function Er(r,t,e){for(let n in e.extensions)r[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function ns(r,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(r.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function SM(r,t,e){let n=!1,i=!1,s=!1;for(let h=0,c=t.length;h<c;h++){let f=t[h];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(i=!0),f.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let a=[],l=[],o=[];for(let h=0,c=t.length;h<c;h++){let f=t[h];if(n){let u=f.POSITION!==void 0?e.getDependency("accessor",f.POSITION):r.attributes.position;a.push(u)}if(i){let u=f.NORMAL!==void 0?e.getDependency("accessor",f.NORMAL):r.attributes.normal;l.push(u)}if(s){let u=f.COLOR_0!==void 0?e.getDependency("accessor",f.COLOR_0):r.attributes.color;o.push(u)}}return Promise.all([Promise.all(a),Promise.all(l),Promise.all(o)]).then(function(h){let c=h[0],f=h[1],u=h[2];return n&&(r.morphAttributes.position=c),i&&(r.morphAttributes.normal=f),s&&(r.morphAttributes.color=u),r.morphTargetsRelative=!0,r})}function TM(r,t){if(r.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)r.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(r.morphTargetInfluences.length===e.length){r.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)r.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function AM(r){let t,e=r.extensions&&r.extensions[me.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Wf(e.attributes):t=r.indices+":"+Wf(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)t+=":"+Wf(r.targets[n]);return t}function Wf(r){let t="",e=Object.keys(r).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+r[e[n]]+";";return t}function md(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function EM(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var RM=new Rt,gd=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new _M,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,i=-1,s=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let l=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(l)===!0;let o=l.match(/Version\/(\d+)/);i=n&&o?parseInt(o[1],10):-1,s=l.indexOf("Firefox")>-1,a=s?l.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&a<98?(this.textureLoader=new bo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Ao(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ga(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let l={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Er(s,l,i),ns(l,i),Promise.all(n._invokeAll(function(o){return o.afterRoot&&o.afterRoot(l)})).then(function(){for(let o of l.scenes)o.updateMatrixWorld();t(l)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=e.length;i<s;i++){let a=e[i].joints;for(let l=0,o=a.length;l<o;l++)t[a[l]].isBone=!0}for(let i=0,s=t.length;i<s;i++){let a=t[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;let i=n.clone(),s=(a,l)=>{let o=this.associations.get(a);o!=null&&this.associations.set(l,o);for(let[h,c]of a.children.entries())s(c,l.children[h])};return s(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){let i=t(e[n]);if(i)return i}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let n=[];for(let i=0;i<e.length;i++){let s=t(e[i]);s&&n.push(s)}return n}getDependency(t,e){let n=t+":"+e,i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(e)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){let n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(s,a){return n.getDependency(t,a)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[me.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,a){n.load(As.resolveURL(e.uri,i.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){let i=e.byteLength||0,s=e.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(t){let e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){let a=Vf[i.type],l=Pa[i.componentType],o=i.normalized===!0,h=new l(i.count*a);return Promise.resolve(new Yt(h,a,o))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(a){let l=a[0],o=Vf[i.type],h=Pa[i.componentType],c=h.BYTES_PER_ELEMENT,f=c*o,u=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0,x,m;if(d&&d!==f){let g=Math.floor(u/d),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+g+":"+i.count,_=e.cache.get(v);_||(x=new h(l,g*d,i.count*d/c),_=new Ri(x,d/c),e.cache.add(v,_)),m=new ni(_,o,u%d/c,p)}else l===null?x=new h(i.count*o):x=new h(l,u,i.count*o),m=new Yt(x,o,p);if(i.sparse!==void 0){let g=Vf.SCALAR,v=Pa[i.sparse.indices.componentType],_=i.sparse.indices.byteOffset||0,M=i.sparse.values.byteOffset||0,w=new v(a[1],_,i.sparse.count*g),b=new h(a[2],M,i.sparse.count*o);l!==null&&(m=new Yt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let y=0,S=w.length;y<S;y++){let I=w[y];if(m.setX(I,b[y*o]),o>=2&&m.setY(I,b[y*o+1]),o>=3&&m.setZ(I,b[y*o+2]),o>=4&&m.setW(I,b[y*o+3]),o>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(t){let e=this.json,n=this.options,s=e.textures[t].source,a=e.images[s],l=this.textureLoader;if(a.uri){let o=n.manager.getHandler(a.uri);o!==null&&(l=o)}return this.loadTextureImage(t,s,l)}loadTextureImage(t,e,n){let i=this,s=this.json,a=s.textures[t],l=s.images[e],o=(l.uri||l.bufferView)+":"+a.sampler;if(this.textureCache[o])return this.textureCache[o];let h=this.loadImageSource(e,n).then(function(c){c.flipY=!1,c.name=a.name||l.name||"",c.name===""&&typeof l.uri=="string"&&l.uri.startsWith("data:image/")===!1&&(c.name=l.uri);let u=(s.samplers||{})[a.sampler]||{};return c.magFilter=y0[u.magFilter]||Oe,c.minFilter=y0[u.minFilter]||mn,c.wrapS=_0[u.wrapS]||Ei,c.wrapT=_0[u.wrapT]||Ei,c.generateMipmaps=!c.isCompressedTexture&&c.minFilter!==Ge&&c.minFilter!==Oe,i.associations.set(c,{textures:t}),c}).catch(function(){return null});return this.textureCache[o]=h,h}loadImageSource(t,e){let n=this,i=this.json,s=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());let a=i.images[t],l=self.URL||self.webkitURL,o=a.uri||"",h=!1,c;if(e.isKTX2Loader===!0&&a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(u){return new Promise(function(d,p){e.parse(u,d,p)})});else{if(a.bufferView!==void 0)o=n.getDependency("bufferView",a.bufferView).then(function(u){h=!0;let d=new Blob([u],{type:a.mimeType});return o=l.createObjectURL(d),o});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");c=Promise.resolve(o).then(function(u){return new Promise(function(d,p){let x=d;e.isImageBitmapLoader===!0&&(x=function(m){let g=new sn(m);g.needsUpdate=!0,d(g)}),e.load(As.resolveURL(u,s.path),x,void 0,p)})})}let f=c.then(function(u){return h===!0&&l.revokeObjectURL(o),ns(u,a),u.userData.mimeType=a.mimeType||EM(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",o),u});return this.sourceCache[t]=f,f}assignTexture(t,e,n,i){let s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[me.KHR_TEXTURE_TRANSFORM]){let l=n.extensions!==void 0?n.extensions[me.KHR_TEXTURE_TRANSFORM]:void 0;if(l){let o=s.associations.get(a);a=s.extensions[me.KHR_TEXTURE_TRANSFORM].extendTexture(a,l),s.associations.set(a,o)}}return i!==void 0&&(a.colorSpace=i),t[e]=a,a})}assignFinalMaterial(t){let e=t.geometry,n=t.material,i=e.attributes.tangent===void 0,s=e.attributes.color!==void 0,a=e.attributes.normal===void 0;if(t.isPoints){let l="PointsMaterial:"+n.uuid,o=this.cache.get(l);o||(o=new ma,Xn.prototype.copy.call(o,n),o.color.copy(n.color),o.map=n.map,o.sizeAttenuation=!1,this.cache.add(l,o)),n=o}else if(t.isLine){let l="LineBasicMaterial:"+n.uuid,o=this.cache.get(l);o||(o=new pa,Xn.prototype.copy.call(o,n),o.color.copy(n.color),o.map=n.map,this.cache.add(l,o)),n=o}if(i||s||a){let l="ClonedMaterial:"+n.uuid+":";i&&(l+="derivative-tangents:"),s&&(l+="vertex-colors:"),a&&(l+="flat-shading:");let o=this.cache.get(l);o||(o=n.clone(),s&&(o.vertexColors=!0),a&&(o.flatShading=!0),i&&(o.normalScale&&(o.normalScale.y*=-1),o.clearcoatNormalScale&&(o.clearcoatNormalScale.y*=-1)),this.cache.add(l,o),this.associations.set(o,this.associations.get(n))),n=o}t.material=n}getMaterialType(){return Wt}loadMaterial(t){let e=this,n=this.json,i=this.extensions,s=n.materials[t],a,l={},o=s.extensions||{},h=[];if(o[me.KHR_MATERIALS_UNLIT]){let f=i[me.KHR_MATERIALS_UNLIT];a=f.getMaterialType(),h.push(f.extendParams(l,s,e))}else{let f=s.pbrMetallicRoughness||{};if(l.color=new Ut(1,1,1),l.opacity=1,Array.isArray(f.baseColorFactor)){let u=f.baseColorFactor;l.color.setRGB(u[0],u[1],u[2],Vn),l.opacity=u[3]}f.baseColorTexture!==void 0&&h.push(e.assignTexture(l,"map",f.baseColorTexture,Ae)),l.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,l.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(h.push(e.assignTexture(l,"metalnessMap",f.metallicRoughnessTexture)),h.push(e.assignTexture(l,"roughnessMap",f.metallicRoughnessTexture))),a=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(t)}),h.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(t,l)})))}s.doubleSided===!0&&(l.side=ae);let c=s.alphaMode||Hf.OPAQUE;if(c===Hf.BLEND?(l.transparent=!0,l.depthWrite=!1):(l.transparent=!1,c===Hf.MASK&&(l.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==Yi&&(h.push(e.assignTexture(l,"normalMap",s.normalTexture)),l.normalScale=new Ht(1,1),s.normalTexture.scale!==void 0)){let f=s.normalTexture.scale;l.normalScale.set(f,f)}if(s.occlusionTexture!==void 0&&a!==Yi&&(h.push(e.assignTexture(l,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(l.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==Yi){let f=s.emissiveFactor;l.emissive=new Ut().setRGB(f[0],f[1],f[2],Vn)}return s.emissiveTexture!==void 0&&a!==Yi&&h.push(e.assignTexture(l,"emissiveMap",s.emissiveTexture,Ae)),Promise.all(h).then(function(){let f=new a(l);return s.name&&(f.name=s.name),ns(f,s),e.associations.set(f,{materials:t}),s.extensions&&Er(i,f,s),f})}createUniqueName(t){let e=Fe.sanitizeNodeName(t||"");if(this.nodeNamesUsed.has(e)){let n=this.nodeNamesUsed.get(e)+1;return this.nodeNamesUsed.set(e,n),e+"_"+n}else return this.nodeNamesUsed.set(e,0),e}loadGeometries(t){let e=this,n=this.extensions,i=this.primitiveCache;function s(l){return n[me.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(l,e).then(function(o){return M0(o,l,e)})}let a=[];for(let l=0,o=t.length;l<o;l++){let h=t[l],c=AM(h),f=i[c];if(f)a.push(f.promise);else{let u;h.extensions&&h.extensions[me.KHR_DRACO_MESH_COMPRESSION]?u=s(h):u=M0(new re,h,e),h.mode===pi.TRIANGLE_STRIP?u=u.then(d=>Gf(d,Oo)):h.mode===pi.TRIANGLE_FAN&&(u=u.then(d=>Gf(d,Ta))),i[c]={primitive:h,promise:u},a.push(u)}}return Promise.all(a)}loadMesh(t){let e=this,n=this.json,i=this.extensions,s=n.meshes[t],a=s.primitives,l=[];for(let o=0,h=a.length;o<h;o++){let c=a[o].material===void 0?wM(this.cache):this.getDependency("material",a[o].material);l.push(c)}return l.push(e.loadGeometries(a)),Promise.all(l).then(async function(o){let h=o.slice(0,o.length-1),c=o[o.length-1],f=[];for(let d=0,p=c.length;d<p;d++){let x=c[d],m=a[d],g,v=h[d];if(m.mode===pi.TRIANGLES||m.mode===pi.TRIANGLE_STRIP||m.mode===pi.TRIANGLE_FAN||m.mode===void 0){let _=s.isSkinnedMesh===!0,M=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");_&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=_&&M?new co(x,v):new ne(x,v),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===pi.LINES)g=new uo(x,v);else if(m.mode===pi.LINE_STRIP)g=new vr(x,v);else if(m.mode===pi.LINE_LOOP)g=new fo(x,v);else if(m.mode===pi.POINTS)g=new po(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&TM(g,s),g.name=e.createUniqueName(s.name||"mesh_"+t),ns(g,s),m.extensions&&Er(i,g,m),e.assignFinalMaterial(g),f.push(g)}for(let d=0,p=f.length;d<p;d++)e.associations.set(f[d],{meshes:t,primitives:d});if(f.length===1)return s.extensions&&Er(i,f[0],s),f[0];let u=new Je;s.extensions&&Er(i,u,s),e.associations.set(u,{meshes:t});for(let d=0,p=f.length;d<p;d++)u.add(f[d]);return u})}loadCamera(t){let e,n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new nn(rh.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new Ni(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),ns(e,n),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],n=[];for(let i=0,s=e.joints.length;i<s;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),a=i,l=[],o=[];for(let h=0,c=a.length;h<c;h++){let f=a[h];if(f){l.push(f);let u=new Rt;s!==null&&u.fromArray(s.array,h*16),o.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[h])}return new ho(l,o)})}loadAnimation(t){let e=this.json,n=this,i=e.animations[t],s=i.name?i.name:"animation_"+t,a=[],l=[],o=[],h=[],c=[];for(let f=0,u=i.channels.length;f<u;f++){let d=i.channels[f],p=i.samplers[d.sampler],x=d.target,m=x.node,g=i.parameters!==void 0?i.parameters[p.input]:p.input,v=i.parameters!==void 0?i.parameters[p.output]:p.output;x.node!==void 0&&(a.push(this.getDependency("node",m)),l.push(this.getDependency("accessor",g)),o.push(this.getDependency("accessor",v)),h.push(p),c.push(x))}return Promise.all([Promise.all(a),Promise.all(l),Promise.all(o),Promise.all(h),Promise.all(c)]).then(function(f){let u=f[0],d=f[1],p=f[2],x=f[3],m=f[4],g=[];for(let _=0,M=u.length;_<M;_++){let w=u[_],b=d[_],y=p[_],S=x[_],I=m[_];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let R=n._createAnimationTracks(w,b,y,S,I);if(R)for(let U=0;U<R.length;U++)g.push(R[U])}let v=new Mo(s,void 0,g);return ns(v,i),v})}createNodeMesh(t){let e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let a=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&a.traverse(function(l){if(l.isMesh)for(let o=0,h=i.weights.length;o<h;o++)l.morphTargetInfluences[o]=i.weights[o]}),a})}loadNode(t){let e=this.json,n=this,i=e.nodes[t],s=n._loadNodeShallow(t),a=[],l=i.children||[];for(let h=0,c=l.length;h<c;h++)a.push(n.getDependency("node",l[h]));let o=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(a),o]).then(function(h){let c=h[0],f=h[1],u=h[2];u!==null&&c.traverse(function(d){d.isSkinnedMesh&&d.bind(u,RM)});for(let d=0,p=f.length;d<p;d++)c.add(f[d]);if(c.userData.pivot!==void 0&&f.length>0){let d=c.userData.pivot,p=f[0];c.pivot=new k().fromArray(d),c.position.x-=d[0],c.position.y-=d[1],c.position.z-=d[2],p.position.set(0,0,0),delete c.userData.pivot}return c})}_loadNodeShallow(t){let e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let s=e.nodes[t],a=s.name?i.createUniqueName(s.name):"",l=[],o=i._invokeOne(function(h){return h.createNodeMesh&&h.createNodeMesh(t)});return o&&l.push(o),s.camera!==void 0&&l.push(i.getDependency("camera",s.camera).then(function(h){return i._getNodeRef(i.cameraCache,s.camera,h)})),i._invokeAll(function(h){return h.createNodeAttachment&&h.createNodeAttachment(t)}).forEach(function(h){l.push(h)}),this.nodeCache[t]=Promise.all(l).then(function(h){let c;if(s.isBone===!0?c=new da:h.length>1?c=new Je:h.length===1?c=h[0]:c=new Qe,c!==h[0])for(let f=0,u=h.length;f<u;f++)c.add(h[f]);if(s.name&&(c.userData.name=s.name,c.name=a),ns(c,s),s.extensions&&Er(n,c,s),s.matrix!==void 0){let f=new Rt;f.fromArray(s.matrix),c.applyMatrix4(f)}else s.translation!==void 0&&c.position.fromArray(s.translation),s.rotation!==void 0&&c.quaternion.fromArray(s.rotation),s.scale!==void 0&&c.scale.fromArray(s.scale);if(!i.associations.has(c))i.associations.set(c,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){let f=i.associations.get(c);i.associations.set(c,{...f})}return i.associations.get(c).nodes=t,c}),this.nodeCache[t]}loadScene(t){let e=this.extensions,n=this.json.scenes[t],i=this,s=new Je;n.name&&(s.name=i.createUniqueName(n.name)),ns(s,n),n.extensions&&Er(e,s,n);let a=n.nodes||[],l=[];for(let o=0,h=a.length;o<h;o++)l.push(i.getDependency("node",a[o]));return Promise.all(l).then(function(o){for(let c=0,f=o.length;c<f;c++){let u=o[c];u.parent!==null?s.add(g0(u)):s.add(u)}let h=c=>{let f=new Map;for(let[u,d]of i.associations)(u instanceof Xn||u instanceof sn)&&f.set(u,d);return c.traverse(u=>{let d=i.associations.get(u);d!=null&&f.set(u,d)}),f};return i.associations=h(s),s})}_createAnimationTracks(t,e,n,i,s){let a=[],l=t.name?t.name:t.uuid,o=[];function h(d){d.morphTargetInfluences&&o.push(d.name?d.name:d.uuid)}Ks[s.path]===Ks.weights?(h(t),t.isGroup&&t.children.forEach(h)):o.push(l);let c;switch(Ks[s.path]){case Ks.weights:c=ws;break;case Ks.rotation:c=Ss;break;case Ks.translation:case Ks.scale:c=Ys;break;default:n.itemSize===1?c=ws:c=Ys;break}let f=i.interpolation!==void 0?bM[i.interpolation]:pr,u=this._getArrayFromAccessor(n);for(let d=0,p=o.length;d<p;d++){let x=new c(o[d]+"."+Ks[s.path],e.array,u,f);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let n=md(e.constructor),i=new Float32Array(e.length);for(let s=0,a=e.length;s<a;s++)i[s]=e[s]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){let i=this instanceof Ss?dd:mh;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function CM(r,t,e){let n=t.attributes,i=new ei;if(n.POSITION!==void 0){let l=e.json.accessors[n.POSITION],o=l.min,h=l.max;if(o!==void 0&&h!==void 0){if(i.set(new k(o[0],o[1],o[2]),new k(h[0],h[1],h[2])),l.normalized){let c=md(Pa[l.componentType]);i.min.multiplyScalar(c),i.max.multiplyScalar(c)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=t.targets;if(s!==void 0){let l=new k,o=new k;for(let h=0,c=s.length;h<c;h++){let f=s[h];if(f.POSITION!==void 0){let u=e.json.accessors[f.POSITION],d=u.min,p=u.max;if(d!==void 0&&p!==void 0){if(o.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),o.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),o.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),u.normalized){let x=md(Pa[u.componentType]);o.multiplyScalar(x)}l.max(o)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(l)}r.boundingBox=i;let a=new qn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=a}function M0(r,t,e){let n=t.attributes,i=[];function s(a,l){return e.getDependency("accessor",a).then(function(o){r.setAttribute(l,o)})}for(let a in n){let l=pd[a]||a.toLowerCase();l in r.attributes||i.push(s(n[a],l))}if(t.indices!==void 0&&!r.index){let a=e.getDependency("accessor",t.indices).then(function(l){r.setIndex(l)});i.push(a)}return ue.workingColorSpace!==Vn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ue.workingColorSpace}" not supported.`),ns(r,t),CM(r,t,e),Promise.all(i).then(function(){return t.targets!==void 0?SM(r,t.targets,e):r})}var is=oe,Bt={uTime:{value:0},uNight:{value:0},uWet:{value:0},uWind:{value:new pe},uSun:{value:new k(1,.2,0)},uSunCol:{value:new Ut},uFog:{value:new pe(22e-5,160,.9,0)},uHaze:{value:new Ut},uHazeSun:{value:new Ut},uBounce:{value:new Ut},uGlow:{value:new Ut},tVis:{value:null},uVis:{value:new pe},tLocal:{value:null},uLocal:{value:new pe(0,0,1/320,0)},tRefl:{value:null},uRefl:{value:new pe(0,1,1,0)}},Ho=`
uniform float uTime,uNight,uWet; uniform vec3 uSun,uSunCol,uHaze,uHazeSun,uBounce,uGlow; uniform vec4 uFog,uVis,uLocal,uRefl,uWind;
uniform sampler2D tVis,tLocal,tRefl;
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
`;is.fog_pars_vertex="";is.fog_vertex="";is.fog_pars_fragment=Ho+`
vec3 gWP; float gVis=1.; float gWetMirror=0.; vec3 gLocalN; float gSunMul=1.; float gLocalMul=1.;
float inBox(vec3 c,float m){vec2 q=abs(c.xy-.5);return 1.-smoothstep(.5-m,.5-m*.35,max(q.x,q.y));}
`;is.fog_fragment="gl_FragColor.rgb=haze(gl_FragColor.rgb,gWP);";is.clipping_planes_fragment=`
#ifdef STANDARD
gWP=cameraPosition+(-vViewPosition)*mat3(viewMatrix);
#endif
`;var w0=/#if \( NUM_DIR_LIGHTS > 0 \) && defined\( RE_Direct \)[\s\S]*?#pragma unroll_loop_end\s*#endif/;w0.test(is.lights_fragment_begin)||console.error("light chunk changed");is.lights_fragment_begin=is.lights_fragment_begin.replace(w0,`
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
#endif`);is.lights_fragment_maps=is.lights_fragment_maps+`
#if defined( RE_IndirectDiffuse )
  irradiance=irradiance*gVis+uBounce*(1.-gVis)*(1.1-.35*gWN.y);
  irradiance+=localLight(gWP,gWN)*gLocalMul;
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
#endif`;var S0=new Set;function Nt(r,t,e=""){return S0.add(r),r.fog=!0,r.onBeforeCompile=n=>{Object.assign(n.uniforms,Bt),t&&t(n)},r.customProgramCacheKey=()=>e,r}var T0=()=>S0.forEach(r=>r.needsUpdate=!0);var Ia=new URL("./",document.baseURI).href,La="1798713788",gh=r=>Ia+r+"?v="+La,xd={got:0};async function mi(r,t=!1){let e=await fetch(gh(r));if(!e.ok)throw new Error(r+" "+e.status);if(t){let i=await e.arrayBuffer();xd.got+=i.byteLength;let s=new Uint8Array(i,0,2);return s[0]!==31||s[1]!==139?i:new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}let n=await e.arrayBuffer();return xd.got+=n.byteLength,n}var Rs=async r=>(await fetch(gh(r))).json();async function xh(r){let t=await fetch(gh(r));if(!t.ok)throw new Error(r);let e=await t.blob();return xd.got+=e.size,createImageBitmap(e,{premultiplyAlpha:"none",colorSpaceConversion:"none"})}var A0=gh,Et=(r,t,e)=>r<t?t:r>e?e:r,Re=(r,t,e)=>r+(t-r)*e,_e=(r,t,e,n)=>Re(r,t,1-Math.exp(-e*n)),ss=(r,t,e)=>(e=Et((e-r)/(t-r),0,1),e*e*(3-2*e)),ie=r=>{for(;r>Math.PI;)r-=2*Math.PI;for(;r<-Math.PI;)r+=2*Math.PI;return r};var vd=r=>r-Math.floor(r),yd=new Float32Array(256*4);for(let r=0;r<256;r++){let t=r/255;yd.set([vd(Math.sin(t*91.7+1)*43758.5453),vd(Math.sin(t*57.3+4)*43758.5453),vd(Math.sin(t*33.1+8)*43758.5453),0],r*4)}var PM=`
attribute vec4 aWall; attribute vec4 aSt; varying vec4 vWall; varying vec3 vP; flat varying vec4 vSt; varying vec3 vWN;`,IM=`
precision highp sampler2DArray; uniform sampler2DArray tWC,tWN; uniform highp sampler2D tSeed; varying vec4 vWall; varying vec3 vP; flat varying vec4 vSt; varying vec3 vWN;
vec3 fEmit=vec3(0.); float fRough=.8,fMetal=0.,fGlass=0.; vec3 fN=vec3(0.,0.,1.);
float box(vec2 p,vec2 a,vec2 b,vec2 w){vec2 s=smoothstep(a-w,a+w,p)*(1.-smoothstep(b-w,b+w,p));return s.x*s.y;}
vec3 hue(float h){return clamp(abs(mod(h*6.+vec3(0.,4.,2.),6.)-3.)-1.,0.,1.);}
vec3 cloth(float h){ // the muted range real stock and clothes come in
  h=fract(h)*8.; return h<1.?vec3(.60,.56,.48):h<2.?vec3(.045,.045,.05):h<3.?vec3(.08,.11,.19):h<4.?vec3(.34,.09,.07):h<5.?vec3(.24,.15,.09):h<6.?vec3(.16,.19,.12):h<7.?vec3(.66,.65,.62):vec3(.40,.30,.15); }
vec3 goods(vec2 q,float r,vec2 id,vec3 wall){ // q: 0..1 across and up a wall
  float kind=h21(id+41.); vec3 wood=mix(vec3(.23,.13,.07),vec3(.36,.25,.16),r); vec3 c=wall*.8;
  if(kind<.24){ vec2 g=vec2(q.x*(5.+floor(r*4.)),q.y*5.5); float sh=step(.07,fract(g.y))*step(.03,fract(g.x)); vec2 it=vec2(q.x*(34.+r*30.),floor(g.y)); float w=h21(floor(it)+id); float top=.42+.45*h21(floor(it)*1.7+id); vec3 p=mix(cloth(h21(floor(it*vec2(.16,1.))+id+8.)),cloth(w*7.3),.35)*(.45+.5*w); float inb=step(fract(g.y),top)*step(.10,fract(it.x)); c=mix(wood*.55,mix(wood*.35,p,inb),sh); if(q.y>.93||q.y<.10) c=wood*.5; }
  else if(kind<.72){ c=mix(wood,wall,step(.36,q.y)); vec2 g=vec2(q.x*2.6+r,q.y); vec2 a=abs(fract(g)-vec2(.5,.62)); a.y=abs(q.y-.62); float fr=step(a.x,.26)*step(a.y,.15); vec3 art=mix(vec3(.30,.26,.22),cloth(h21(floor(g.xx)+id))*1.4,vn(q*vec2(14.,18.)+id)); c=mix(c,art*.7,fr*step(.35,h21(floor(g.xx)+id+3.))); c*=.8+.2*step(.04,fract(q.x*9.)); }
  else { c=mix(vec3(.07,.06,.06),wood*.6,(.55+.45*step(.06,fract(q.x*7.)))*(.75+.25*vn(q*vec2(40.,3.)+id))); float b=step(.55,q.y)*step(q.y,.82); vec2 it=vec2(q.x*52.,floor(q.y*14.)); c=mix(c,mix(vec3(.5,.28,.09),vec3(.10,.24,.13),h21(floor(it)))*(.3+.9*h21(floor(it)+4.)),b*step(.25,fract(it.x))*step(.3,fract(q.y*14.))); }
  return c; }
// a lit or dark room seen through the glass: ray-box intersection inside each window cell
vec3 room(vec2 f,vec2 size,float depth,vec3 v,vec2 id,float lum,float shop){
  vec3 p=vec3(clamp(f,0.,1.)*size,0.); vec3 d=v; d.z=min(d.z,-.05); d.x+=abs(d.x)<1e-3?2e-3:0.; d.y+=abs(d.y)<1e-3?2e-3:0.; vec3 b=vec3(size,-depth); vec3 inv=1./d; vec3 t=max((vec3(0.)-p)*inv,(b-p)*inv); float tm=min(t.x,min(t.y,t.z)); vec3 h=p+d*tm;
  float r=h21(id+3.7); vec3 wall=mix(vec3(.62,.56,.48),vec3(.5,.55,.6),step(.6,r))*(.75+.5*h21(id+9.)); vec3 c=wall;
  if(tm==t.y){c=d.y>0.?vec3(.82):vec3(.28,.2,.14);} else if(tm==t.z){ vec2 q=h.xy/size; if(shop>.5){c=goods(q,r,id,wall);} else {c*=.55+.45*step(.35,q.y+.2*step(.5,fract(q.x*1.7+r)));} }
  if(shop>.5&&tm==t.x) c=goods(vec2(-h.z/depth,h.y/size.y),r,id+19.*sign(d.x),wall)*.85; if(shop>.5&&h.y<size.y*.30&&tm!=t.y) c*=.45; if(shop>.5&&tm==t.y&&d.y<0.) c*=(1.-.25*step(.97,max(fract(h.x*1.6),fract(h.z*1.6))))*(.85+.3*h21(floor(h.xz*1.6)+id)); if(shop>.5) { c*=.8+.3*fbm(h.xy*2.+h.z*3.); float zc=-(1.6+1.7*r); float tc=(zc-p.z)/d.z; if(tc>0.&&tc<tm){ vec3 k=p+d*tc; float u=k.x*(1.1+r*.7)+r*7.; float w=h21(vec2(floor(u),r*31.)); float mx=(fract(u)-.5)/(1.1+r*.7); float body; vec3 bc;
    if(w<.80){ body=step(k.y,.92+.1*step(.5,fract(u*2.)))*step(.07,fract(u))*step(.25,w); bc=vec3(.13,.09,.06)*(.7+.5*h21(vec2(floor(u*3.),w))); }
    else { float ph=.93+.12*fract(w*17.); float y=k.y/ph; float ax=abs(mx+.05*sin(w*50.)); float hd=length(vec2(ax,(y-1.56)*.85)); float sh=.21-.13*smoothstep(1.30,1.45,y); float wd=y<.82?.15:mix(.155,sh,smoothstep(.9,1.25,y)); body=max(step(hd,.095),step(ax,wd)*step(y,1.43)); if(y<.78) body*=step(.018,ax); bc=y>1.60||(hd<.12&&y>1.52&&fract(w*9.)>.5)?vec3(.03,.022,.02):y>1.42?vec3(.36,.22,.15):y>.86?cloth(w*13.7)*.6:mix(vec3(.05,.06,.09),vec3(.06,.055,.05),fract(w*5.)); bc*=1.-.45*smoothstep(.05,.2,ax); }
    c=mix(c,bc*(.65+.35*smoothstep(0.,1.2,k.y)),body); } if(tm==t.y&&d.y>0.){ vec2 g=fract(h.xz*vec2(.8,.7))-.5; c=vec3(.42)+vec3(4.)*smoothstep(.09,.05,length(g)); } }
  float ld=length(h-vec3(size.x*.5,size.y*.95,-depth*.5)); float dayl=exp(min(h.z,0.)*.9)*.13;
  return c*(lum*(1.6/(1.+ld*ld*.35))+dayl*(uBounce*.8+uHaze*.5));
}
vec3 texA(float l,vec2 uv,float s){return texture(tWC,vec3(uv/s,l)).rgb;}
void nrmA(float l,vec2 uv,float s,float k){vec3 q=texture(tWN,vec3(uv/s,l)).rgb; fN.xy+=(q.rg*2.-1.)*k; fRough=q.b;}
void facade(inout vec3 col,vec3 vt,float dist){
  float seed=vSt.y/255.; float sty=mod(vSt.x,16.); float roof=floor(vSt.x/16.+.01); vec2 uv=vWall.xy; float L=vWall.y; float u=vWall.x; float y=vP.y; float H=vWall.w,M=vWall.z; float shops=vSt.z;
  vec3 s123=texelFetch(tSeed,ivec2(int(vSt.y+.5),0),0).rgb; float s1=s123.x,s2=s123.y,s3=s123.z; float px=max(length(vec2(dFdx(u),dFdy(u))),length(vec2(dFdx(y),dFdy(y))));
  if(roof>.5){
    if(roof<1.5){ vec3 a=texA(7.,vWall.xy,4.); float n=fbm(vP.xz*.13); col=mix(a*.9,vec3(.33,.32,.30),step(.5,s1)*.7)*(.65+.6*n); if(sty<2.5&&s2>.72) col=mix(col,vec3(.30,.13,.09),.55); fRough=mix(.92,.25,uWet*smoothstep(.45,.6,n)); return; }
    if(roof>3.5){ col=vec3(.74,.48,.13)*(.75+.35*step(.18,fract(vWall.x/.26)))*(.8+.3*fbm(vP.xz*.4)); fRough=.32; fMetal=.75; return; }
    if(roof>2.5){ float rt=fract(s1*7.31); float l=sty>7.5||rt<.34?8.:9.; col=sty>6.5&&sty<7.5?vec3(.32,.36,.40)*(.8+.3*fbm(vWall.xy*.4)):texA(l,vWall.xy,2.4)*(l>8.5?mix(vec3(.92,.98,1.05),vec3(.62,.78,.86),smoothstep(.34,1.,rt)):vec3(1.55,1.52,1.45))*(.70+.55*fbm(vP.xz*.2+.7*vWall.y)); if(l>8.5)col=mix(col,vec3(dot(col,vec3(.4,.4,.2)))*vec3(1.35,1.,.82),.42); nrmA(sty>6.5&&sty<7.5?10.:l,vWall.xy,2.4,1.); fRough=mix(.85,.3,uWet); return; }
    col=mix(vec3(.55,.53,.5),vec3(.36,.35,.34),s2)*(.75+.4*fbm(vP.xz*.3+y*.4)); fRough=.9; return;
  }
  float stain=fbm(vec2(u*.35+seed*40.,y*.09)); float drip=vn(vec2(u*2.2+seed*9.,y*.12)); float lit=uNight; float fh=3.0,bw=3.4; vec2 wa=vec2(.2,.28),wb=vec2(.8,.82); vec3 base=vec3(.6); vec3 frame=vec3(.62); float glassy=0.,recess=.16; float shopH=0.,arch=0.;
  if(sty<.5){ fh=3.15; bw=2.7; wa=vec2(.27,.3); wb=vec2(.73,.8);
    if(s1<.30){ base=texA(0.,vec2(u,y),1.05)*mix(vec3(1.25,.98,.88),vec3(1.05,.88,.84),s2); nrmA(0.,vec2(u,y),1.05,1.); }
    else if(s1<.42){ base=texA(1.,vec2(u,y),2.0)*vec3(1.30,1.27,1.20); nrmA(1.,vec2(u,y),2.0,1.); }
    else { vec3 k=s1<.62?vec3(.80,.71,.52):s1<.80?mix(vec3(.66,.55,.40),vec3(.70,.50,.38),s2):vec3(.79,.77,.71); base=k*mix(vec3(1.),texA(2.,vec2(u,y),2.7)*2.1,.55); nrmA(2.,vec2(u,y),2.7,.8); }
    frame=s2<.5?vec3(.16,.06,.04):s2<.8?vec3(.07,.11,.09):vec3(.55,.54,.50); float bn=1.-smoothstep(.09,.09+px,abs(fract(y/fh+.02)-.05)*fh); base=mix(base,s1<.42?vec3(.40,.15,.10):base*.86,bn*.75*(1.-smoothstep(.1,.4,px))); shopH=3.4; }
  else if(sty<1.5){ fh=2.95; bw=3.5; wa=vec2(.16,.26); wb=vec2(.84,.80); vec3 k=s1<.3?vec3(.78,.70,.57):s1<.5?vec3(.72,.55,.47):s1<.68?vec3(.66,.66,.64):s1<.85?vec3(.80,.76,.66):vec3(.58,.36,.29); base=k*mix(vec3(1.),texA(2.,vec2(u,y),3.6)*2.1,.50)*.98; nrmA(2.,vec2(u,y),3.6,.7); shopH=3.5; }
  else if(sty<2.5){ fh=2.95; bw=3.9; wa=vec2(.10,.22); wb=vec2(.90,.84); vec3 k=s1<.4?vec3(.74,.66,.55):s1<.7?vec3(.70,.70,.68):vec3(.62,.44,.36); float bay=step(.5,fract(floor(u/bw)*.5+.25)); base=mix(k,mix(k*.72,vec3(.80),s2),bay*.8)*(.9+.2*texA(5.,vec2(u,y),2.).g); nrmA(5.,vec2(u,y),2.,.5); if(y<fh*3.) base=texA(3.,vec2(u,y),3.)*vec3(.85,.78,.7); shopH=4.2; }
  else if(sty<3.5){ fh=3.9; bw=1.55; wa=vec2(.0); wb=vec2(1.); glassy=1.; frame=mix(vec3(.30,.32,.34),vec3(.55,.56,.57),s2); base=frame; shopH=0.; }
  else if(sty<4.5){ fh=4.1; bw=s2<.5?5.2:3.0; wa=vec2(.07,.24); wb=vec2(.93,.78); vec3 k=s1<.4?vec3(.95,.92,.86):s1<.7?vec3(.72,.66,.60):vec3(.62,.64,.66); base=texA(s3<.6?3.:5.,vec2(u,y),s3<.6?3.6:2.4)*k*1.15; nrmA(s3<.6?3.:5.,vec2(u,y),3.,.7); shopH=4.6; }
  else if(sty<5.5){ fh=4.3; bw=3.3; wa=vec2(.25,.18); wb=vec2(.75,.80); float ru=1.-smoothstep(5.4,5.5,y); base=mix(texA(3.,vec2(u,y),2.6)*vec3(1.02,.93,.80),texA(3.,vec2(u,y),4.4)*vec3(.92,.86,.76),ru); nrmA(3.,vec2(u,y),ru>.5?4.4:2.6,ru>.5?1.5:.8); frame=vec3(.10,.09,.07); arch=step(.45,s2); recess=.3; shopH=vP.x<985.?4.7:0.; }
  else if(sty<6.5){ fh=3.7; bw=3.2; wa=vec2(.10,.28); wb=vec2(.90,.80); base=texA(4.,vec2(u,y),4.)*(s1<.5?vec3(1.1):vec3(1.15,.98,.84)); nrmA(4.,vec2(u,y),4.,.7); shopH=0.; }
  else if(sty>8.5){ fh=3.75; bw=3.0; wa=vec2(.24,.20); wb=vec2(.76,.80); float lo=1.-smoothstep(7.9,8.0,y),hi=smoothstep(H-4.6,H-4.5,y); float st_=max(lo,hi); vec3 br=texA(0.,vec2(u,y),1.05)*mix(vec3(1.45,1.0,.86),vec3(1.15,.92,.84),s2); base=mix(br,texA(3.,vec2(u,y),2.6)*vec3(1.0,.95,.86),st_); if(st_>.5)nrmA(3.,vec2(u,y),2.6,.8);else nrmA(0.,vec2(u,y),1.05,1.); frame=vec3(.09,.08,.07); arch=step(.4,s2)*0.; recess=.28; shopH=4.2; }
  else if(sty>7.5){ fh=3.6; bw=3.0; wa=vec2(.12,.24); wb=vec2(.88,.86); base=mix(vec3(.74,.71,.64),vec3(.095,.036,.028),step(s2,.36))*(.8+.3*texA(2.,vec2(u,y),3.).g); nrmA(2.,vec2(u,y),3.,.5); frame=vec3(.085,.030,.022); shopH=3.6; }
  else { base=texA(10.,vec2(y,u),2.)*vec3(.62,.70,.78); nrmA(10.,vec2(y,u),2.,1.); fRough=.5; col=base*(.7+.4*stain); return; }
  float n=max(1.,floor(L/bw+.35)); float cw=L/n; float cx=floor(min(u,L-.001)/cw); float g0=M>.1?M:0.; float yy=y-g0; float fl=floor(yy/fh); vec2 id=vec2(cx+seed*517.,fl+seed*91.); vec2 f=vec2(u/cw-cx,yy/fh-fl); vec2 cs=vec2(cw,fh); vec2 aw=vec2(px)/cs*.75;
  float blank=step(n,1.5)*step(L,2.2); float top=step(H-.2,y)+step(H-fh*.3,yy+fh*.0)*0.; float detail=1.-smoothstep(.28,1.1,px); blank=max(blank,top);
  bool shop=shops>.5&&shops<1.5&&shopH>0.&&y<shopH&&L>4.;
  vec3 amb=vec3(1.); float onp=h21(id+1.3); float hourly=sty<2.5?.46:sty<3.5?.42:sty<4.5?.55:sty<5.5?.35:.25; float on=step(onp,hourly)*lit; vec3 lampc=mix(vec3(1.,.70,.40),vec3(.86,.94,1.),step(.62,h21(id+7.))*(sty<2.5?.75:1.)); float lum=on*(.35+.9*h21(id+5.));
  if(shop){
    float sn=max(1.,floor(L/6.2+.3)),sw=L/sn,si=floor(min(u,L-.001)/sw); vec2 sid=vec2(si+seed*311.,seed*77.); float su=u/sw-si; float open=step(h21(sid+2.),mix(.80,.86,lit)); float hs=h21(sid+5.); float sh0=shopH-1.0;
    float pier=1.-box(vec2(su,.5),vec2(.03,0.),vec2(.97,1.),vec2(px/sw,1.)); 
    if(y>sh0-.12){ // sign board
      vec2 q=vec2((su-.03)/.94,(y-sh0)/.84); float in_=box(q,vec2(0.),vec2(1.),vec2(px/sw,px)); float k=h21(sid+11.); vec3 t=k<.34?vec3(.045,.045,.05):k<.52?vec3(.075,.062,.05):k<.68?vec3(.13,.085,.05):k<.86?vec3(.26,.25,.23):vec3(.05,.065,.07); t*=.85+.15*vn(vec2(u*3.,y*9.)); col=mix(base*.6,t*.85,in_); fEmit+=t*in_*lit*.12; fRough=.45; fN=vec3(0.,0.,1.); return; }
    float dW=.25; vec2 sf=vec2(fract(su*(hs<.5?3.:4.)),y/sh0); float mull=1.-box(sf,vec2(.02,.03),vec2(.98,.97),vec2(px/sw*3.,px/sh0)); 
    if(pier>.5||(open<.5)){ if(open<.5&&pier<.5){col=texA(10.,vec2(u,y),2.2)*mix(vec3(.9),vec3(.55,.62,.7),hs)*.85; nrmA(10.,vec2(u,y),2.2,1.);} else col=base*.85; return; }
    vec3 rm=room(vec2(su,y/sh0),vec2(sw,sh0),5.,vt,sid,mix(.55,1.05,lit),1.)*mix(vec3(1.,.86,.66),vec3(.95,1.,1.05),step(.5,h21(sid+21.)));
    col=mix(vec3(.02),vec3(.09,.085,.08),mull); fEmit+=rm*(1.-mull)*mix(.80,1.45,lit); fRough=mix(.06,.4,mull); fGlass=(1.-mull)*.7; fN=vec3(0.,0.,1.); return;
  }
  if(glassy>.5){
    float sp=1.-smoothstep(.30,.30+aw.y,f.y); float mx=1.-box(vec2(f.x,.5),vec2(.028,0.),vec2(.972,1.),vec2(aw.x,1.)); float my=max(1.-smoothstep(.018,.018+aw.y,f.y),1.-smoothstep(.0,.012+aw.y,abs(f.y-.31))); float m=max(mx*step(.25,s3+.2),my)*detail; vec3 tint=s1<.35?vec3(.045,.075,.095):s1<.6?vec3(.035,.06,.055):s1<.8?vec3(.075,.07,.065):vec3(.03,.045,.08);
    col=mix(mix(tint,tint*1.7+.02,sp),frame*.55,m); fRough=mix(.045,.38,m); fGlass=1.-m; fMetal=mix(.0,.6,m); float jt=(1.-smoothstep(.15,.9,px)); fN.xy=(h22(id)-.5)*.022*jt*(1.-m); gSunMul=mix(1.,.6,1.-m);
    float rid=floor(u/(cw*3.)); vec2 oid=vec2(rid+seed*517.,fl+seed*91.); float on2=step(h21(oid+1.3),.40)*lit; float l2=on2*(.3+.7*h21(oid+5.)); vec3 lc=mix(vec3(1.,.80,.56),vec3(.80,.92,1.),step(.45,h21(oid+7.)));
    if(px<.5&&dist<260.){ vec3 rm=room(vec2(fract(u/(cw*3.)),(f.y-.31)/.69),vec2(cw*3.,fh*.69),6.,vt,oid,l2*1.1,0.); fEmit+=rm*(1.-m)*(1.-sp)*.8*mix(vec3(1.),lc,lit);} else fEmit+=lc*l2*.33*(1.-sp*.8)*(1.-m*.7);
    // crown and edge lighting that makes the skyline read at night
    if(H>95.){ float cr=smoothstep(H-(H>400.?95.:9.),H-2.,y); if(H>600.) cr=max(cr,.55*smoothstep(.93,1.,sin(u*.11+y*.012))); vec3 cc=s2<.4?vec3(1.,.74,.42):s2<.7?vec3(.45,.72,1.):vec3(.95,.96,1.); fEmit+=cc*lit*cr*.85; float ed=1.-smoothstep(.18,.5+px,min(u,L-u)); fEmit+=cc*lit*ed*.8*step(.55,s3); }
    return;
  }
  // window opening with optional arched head
  vec2 a0=wa,b0=wb; if(sty<1.5&&sty>.5){ float ty=mod(cx+floor(seed*3.),3.); if(ty<.5){a0=vec2(.32,.34);b0=vec2(.68,.80);} } vec2 fr=vec2(.05,.05)/cs*1.1;
  float win=box(f,a0,b0,aw); if(arch>.5&&fl>0.&&mod(fl,3.)==1.){ vec2 q=(f-vec2(.5,b0.y-.12))*cs; float rr=(b0.x-a0.x)*.5*cw; win=max(box(f,a0,vec2(b0.x,b0.y-.12),aw),(1.-smoothstep(rr-px,rr+px,length(q)))*step(0.,q.y)); }
  if(sty>5.5) win*=step(.001,1.); win*=1.-blank; float ins=box(f,a0+fr,b0-fr,aw)*win; vec2 w=(f-a0)/(b0-a0); float panes=sty<.5?2.:sty>4.5&&sty<5.5?2.:floor((b0.x-a0.x)*cw/.95+.5); panes=max(panes,1.);
  float bars=1.-smoothstep(.02,.02+aw.x*2.,abs(fract(w.x*panes+.5)-.5)/panes*(b0.x-a0.x)*cw); bars=max(bars,1.-smoothstep(.02,.02+aw.y*3.,abs(w.y-.72)*(b0.y-a0.y)*fh)); float glass=ins*(1.-bars*detail*.95);
  vec3 wallc=base*(.72+.42*stain)*(1.-.22*smoothstep(.55,.95,drip)*smoothstep(0.,.5,1.-f.y)); float ao=1.;
  // sills, lintels, cornices
  float sill=box(f,vec2(a0.x-.04,a0.y-.05),vec2(b0.x+.04,a0.y),aw)*(1.-blank); if(sty<.5||sty>4.5) {wallc=mix(wallc,vec3(.62,.59,.54)*(sty<.5&&s1<.42?1.:.95),sill*detail); float li=box(f,vec2(a0.x-.05,b0.y),vec2(b0.x+.05,b0.y+.05),aw)*(1.-blank); wallc=mix(wallc,vec3(.6,.57,.52),li*detail);} ao*=1.-.35*box(f,vec2(a0.x-.03,a0.y-.13),vec2(b0.x+.03,a0.y-.05),aw+vec2(.0,.04))*detail;
  if(sty>4.5&&sty<5.5){ float co=(mod(fl,3.)==2.)?box(vec2(f.y,.5),vec2(.90,0.),vec2(1.,1.),vec2(aw.y,1.)):0.; wallc=mix(wallc,vec3(.74,.69,.60),co*.8); ao*=1.-.4*((mod(fl,3.)==2.)?smoothstep(.72,.9,f.y)*(1.-step(.9,f.y)):0.); float pil=box(vec2(f.x,.5),vec2(-.1,0.),vec2(.09,1.),vec2(aw.x,1.))*step(1.,fl); wallc*=1.+.12*pil; }
  if(sty>.5&&sty<1.5&&detail>.01){ // enclosed balconies and air-conditioners on their brackets
    float ty=mod(cx+floor(seed*3.),3.); if(ty>1.5){ float bal=box(f,vec2(.06,.02),vec2(.94,.27),aw); wallc=mix(wallc,mix(vec3(.72,.72,.70),base*1.1,step(.5,s3))*(.8+.2*step(.5,fract(u*4.))),bal*(1.-blank)); }
    float hasAC=step(h21(id+31.),.62)*step(.5,1.-step(.5,ty)); vec2 q=(f-vec2(.84,.17))*cs/vec2(.42,.29); float ac=box(q,vec2(-1.),vec2(1.),vec2(px*2.4)); float fan=smoothstep(.62,.55,length((q-vec2(-.35,0.))*vec2(1.45,1.))); wallc=mix(wallc,mix(vec3(.70,.69,.65),vec3(.16),fan*.8)*(.7+.3*stain),ac*hasAC*detail*(1.-blank)); ao*=1.-.5*box((f-vec2(.84,.06))*cs/vec2(.42,.12),vec2(-1.),vec2(1.),vec2(.3))*hasAC*detail; }
  if(sty>1.5&&sty<2.5){ float bal=box(f,vec2(.10,.0),vec2(.90,.20),aw)*step(.5,mod(cx,2.)); wallc=mix(wallc,mix(vec3(.45,.5,.52),wallc*1.1,step(.4,s3)),bal*.8*(1.-blank)); }
  float gr=smoothstep(2.2,0.,y); wallc*=1.-.30*gr*stain; if(H-y<1.&&H>9.) wallc=mix(wallc,vec3(.6,.58,.55),.4);
  if(sty<.5&&y<3.05&&shops>.5){ // stone-framed lane-house doors
    float dr=box(vec2(f.x,y),vec2(.24,0.),vec2(.76,2.55),vec2(aw.x,px)); float di=box(vec2(f.x,y),vec2(.33,0.),vec2(.67,2.25),vec2(aw.x,px)); float ev=step(.5,mod(cx,2.)); wallc=mix(wallc,vec3(.5,.48,.45),dr*ev); wallc=mix(wallc,vec3(.045,.035,.03),di*ev); win*=1.-ev; glass*=1.-ev; }
  // recess: the sun and sky cannot reach the glass right under the lintel
  vec2 par=vt.xy/max(-vt.z,.15)*recess/cs; float shade=box(f+par*1.,a0,b0,aw+.01); float rev=win*(1.-box(f+par,a0,b0,aw)); 
  vec3 fc=mix(frame,frame*.8,h21(id)); vec3 gcol=vec3(.022,.026,.028); float curt=step(h21(id+13.),mix(.62,.42,lit))*smoothstep(0.,.02,abs(w.x-.5)-.5+h21(id+17.)*.45+.15);
  col=mix(wallc*ao,mix(fc,gcol,glass),win); col=mix(col,wallc*.42,rev*detail); fRough=mix(max(fRough,.55),mix(.5,.05,glass),win); fN=mix(fN,vec3((h22(id)-.5)*.03,1.),glass); fGlass=glass*(1.-.45*curt); gSunMul=mix(1.,.45+.55*shade,win);
  if(glass>.01){ vec3 e; if(px<.35&&dist<170.){ e=room(w,(b0-a0)*cs,3.6,vt,id,lum*1.5,0.)*mix(vec3(1.),lampc,lit); e=mix(e,mix(vec3(.55,.42,.30),vec3(.5,.5,.46),h21(id+23.))*(lum*.75*lampc+uBounce*.10+uHaze*.06),curt*.92);} else e=lampc*lum*.36+uHaze*.02*(1.-lit); fEmit+=e*glass*(1.-rev); }
  float av=smoothstep(1.1,2.6,px); if(av>0.){ float cover=(b0.x-a0.x)*(b0.y-a0.y); col=mix(col,mix(wallc,vec3(.05),cover),av); fEmit=mix(fEmit,vec3(1.,.8,.55)*hourly*lit*cover*.24,av); fRough=mix(fRough,.6,av); }
  // warm floodlighting on the historic waterfront
  if((sty>4.5&&sty<5.5)||sty>8.5){ float up=exp(-mod(yy,fh*3.)*.30)*(.62+.48*cos((f.x-.0)*6.283)); fEmit+=wallc*vec3(1.,.64,.30)*lit*up*.82*(1.-win*.85); }
  else if(sty>3.5&&sty<4.5&&s3>.72){ float ed=1.-smoothstep(.06,.14+px,abs(H-1.2-y)); fEmit+=mix(vec3(1.,.82,.58),hue(s2),.35)*lit*ed*1.3; }
}`;function E0(r,t){let e=new Wt({roughness:.8,metalness:0});return Nt(e,n=>{let i=new hi(yd,256,1,hn,_n);i.needsUpdate=!0,Object.assign(n.uniforms,{tWC:{value:r},tWN:{value:t},tSeed:{value:i}}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
`+PM).replace("#include <begin_vertex>",`#include <begin_vertex>
vWall=aWall;vSt=aSt;vP=(modelMatrix*vec4(position,1.)).xyz;vWN=normal;`),n.fragmentShader=n.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
`+IM).replace("#include <map_fragment>",`
        vec3 wn=normalize(vWN),wt=normalize(vec3(wn.z,0.,-wn.x)+vec3(1e-5,0.,0.)),wb=cross(wn,wt); vec3 rv=normalize(gWP-cameraPosition); vec3 vt=vec3(dot(rv,wt),dot(rv,wb),dot(rv,wn)); vec3 fc=vec3(.5); gVis=skyVis(gWP,wn);
        facade(fc,vt,length(vViewPosition)); diffuseColor.rgb=fc; totalEmissiveRadiance+=fEmit;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(fRough,.04,1.);").replace("#include <metalnessmap_fragment>","float metalnessFactor=fMetal;").replace("#include <normal_fragment_maps>","normal=normalize((viewMatrix*vec4(normalize(wt*fN.x+wb*fN.y+wn*fN.z),0.)).xyz);"),n.fragmentShader=n.fragmentShader.replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
material.specularColor=mix(material.specularColor,vec3(.17,.18,.19),fGlass);material.specularColorBlended=mix(material.specularColorBlended,vec3(.17,.18,.19),fGlass);`)},"facade")}var LM=`
precision highp sampler2DArray; uniform sampler2DArray tGC,tGN; flat varying float vK; varying vec3 vW; vec3 gN=vec3(0.,0.,1.); float gR=.9;
void smp(float l,vec2 uv,float s,out vec3 c,out vec3 n){ c=texture(tGC,vec3(uv/s,l)).rgb; n=texture(tGN,vec3(uv/s,l)).rgb; }
void surf(out vec3 c){
  vec2 p=vW.xz; vec3 a,b,n,m; float k=floor(vK+.5); float big=fbm(p*.045),mid=fbm(p*.31+40.); float pud=0.; float dist=length(vViewPosition);
  if(k<.5){ smp(0.,p,2.6,a,n); smp(1.,p*mat2(.83,.56,-.56,.83),5.1,b,m); float t=smoothstep(.35,.65,big+.25*(mid-.5)); c=mix(a,b,.25+.5*t)*(.78+.45*mid); n=mix(n,m,.4); c*=.92; 
    float patch_=step(.80,vn(floor(p*mat2(.96,.28,-.28,.96)/vec2(3.4,9.))*3.7)); c=mix(c,c*.72,patch_*.7); float crack=smoothstep(.028,.0,abs(vn(p*.55+vn(p*2.)*1.1)-.5))*smoothstep(.55,.75,big); c*=1.-.45*crack; c*=1.-.25*smoothstep(.62,.8,fbm(p*.9+9.));
    vec2 g=floor(p/27.); vec2 mc=(g+.25+.5*h22(g+3.))*27.; float md=length(p-mc); if(md<.42&&dist<90.){ vec2 q=abs(fract((p-mc)*9.)-.5); float pat=smoothstep(.12,.2,min(q.x,q.y)); c=mix(vec3(.13,.12,.11),vec3(.24,.22,.2),pat)*(1.-.6*smoothstep(.36,.38,md)*(1.-smoothstep(.40,.42,md))); n=vec3(.5,.5,.55); }
    pud=smoothstep(.50,.62,fbm(p*.16+3.)+.10*mid); }
  else if(k<1.5){ smp(2.,p,2.2,a,n); smp(3.,p,2.4,b,m); float d=step(.5,vn(floor(p/190.)+.5)); c=mix(a,b,d); n=mix(n,m,d); c*=.72+.5*mid; pud=smoothstep(.56,.66,fbm(p*.2+8.)); }
  else if(k<2.5){ smp(4.,p,2.3,a,n); smp(4.,p*mat2(.6,.8,-.8,.6),5.7,b,m); c=mix(a,b,.4+.3*mid)*(.65+.7*big); c=mix(c,vec3(.10,.085,.05),smoothstep(.62,.85,mid)*.6); }
  else if(k<3.5){ smp(5.,p,2.4,a,n); smp(7.,p,3.6,b,m); float d=smoothstep(.45,.55,vn(floor(p/70.)+.3)); c=mix(b,a*vec3(.85,.9,.9),d); n=mix(m,n,d); c*=.62+.55*mid; pud=smoothstep(.55,.66,fbm(p*.2+1.)); }
  else if(k<4.5){ smp(6.,p,2.4,a,n); float t=step(.5,fract(p.x/9.6+p.y/14.)); c=a*mix(vec3(1.),vec3(.62,.58,.56),t*.7)*(.8+.35*mid); n.z*=.8; pud=smoothstep(.54,.64,fbm(p*.2+8.)); }
  else if(k<5.5){ c=mix(vec3(.10,.24,.17),vec3(.36,.12,.08),step(.5,vn(floor(p/60.))))*(.8+.4*mid); n=vec3(.5,.5,.85); }
  else if(k<7.5){ vec2 q=abs(vWN2.y)>.5?p:vec2(p.x+p.y,vW.y); smp(7.,q,4.,a,n); c=a*vec3(1.12,1.10,1.05)*(.7+.45*fbm(vec2((p.x+p.y)*.5,vW.y*.12)))*(.85+.3*mid); n=mix(vec3(.5,.5,.85),n,.6); }
  else { c=vec3(.40,.39,.375)*(.75+.45*mid)*(1.-.4*smoothstep(.035,.0,abs(fract((p.x+p.y)*.75)-.5)*.6)); n=vec3(.5,.5,.8); }
  c*=k<.5?1.75:k<2.5&&k>1.5?1.25:1.5; float fade=1./(1.+dist*dist*.0009); gN=vec3((n.rg*2.-1.)*(k<.5?.75:.9)*fade,1.); gR=mix(.92,n.b,fade); float flat_=smoothstep(.6,.95,abs(vWN2.y));
  if(uWet>0.&&k<1.9||uWet>0.&&k>2.5){ float w=sqrt(uWet); c*=mix(1.,.50,w); float por=k<.5?.27:.24; gR=mix(gR,por*(.75+.5*mid),w*.93); gN.xy*=mix(1.,.55,w); float pu=pud*w*flat_; gR=mix(gR,.025,pu); vec2 rip=vec2(0.); if(dist<28.){ vec2 c0=floor(p*2.6); vec2 o=h22(c0+floor(uTime*1.3+h21(c0)*7.)); float ph=fract(uTime*1.3+h21(c0)*7.); vec2 d=fract(p*2.6)-(.25+.5*o); float r=length(d); rip=normalize(d+1e-4)*sin((r-ph*.5)*42.)*exp(-abs(r-ph*.5)*17.)*(1.-ph)*.30*(1.-dist/28.); } gN.xy=mix(gN.xy,rip,pu); gN.xy+=rip*.15*w*flat_; c*=1.-.25*pu; gWetMirror=w*flat_*step(vW.y,.4)*step(-.5,vW.y); }
}`;function R0(r,t){let e=new Wt({side:ae});return Nt(e,n=>{Object.assign(n.uniforms,{tGC:{value:r},tGN:{value:t}}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float kind;flat varying float vK;varying vec3 vW;varying vec3 vWN2;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vK=kind;vW=(modelMatrix*vec4(position,1.)).xyz;vWN2=normal;`),n.fragmentShader=n.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
varying vec3 vWN2;
`+LM).replace("#include <map_fragment>","vec3 gc;surf(gc);diffuseColor.rgb=gc;").replace("#include <roughnessmap_fragment>","float roughnessFactor=gR;").replace("#include <normal_fragment_maps>","{vec3 wn=normalize(vWN2);if(dot(wn,gWP-cameraPosition)>0.)wn=-wn;vec3 t=abs(wn.y)>.5?vec3(1.,0.,0.):normalize(vec3(wn.z,0.,-wn.x));vec3 b=cross(t,wn)*sign(wn.y+.001);normal=normalize((viewMatrix*vec4(t*gN.x+b*gN.y+wn*gN.z,0.)).xyz);}")},"ground")}function C0(){let r=new Wt({roughness:.7,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:ae});return Nt(r,t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute float kind;flat varying float vK;varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vK=kind;vW=(modelMatrix*vec4(position,1.)).xyz;`),t.fragmentShader=t.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
flat varying float vK;varying vec3 vW;`).replace("#include <map_fragment>","float wr=fbm(vW.xz*1.7)+.35*(vn(vW.xz*19.)-.5);if(wr>.66)discard;diffuseColor.rgb=mix(vec3(.66,.655,.63),vec3(.70,.43,.07),vK)*(.72+.35*fbm(vW.xz*.6))*mix(1.,.72,uWet);").replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(.65,.2,uWet);gWetMirror=uWet*.8*step(vW.y,.4);")},"mark")}function P0(){let r=new Wt({roughness:.06,color:2106911});return Nt(r,t=>{t.fragmentShader=t.fragmentShader.replace("#include <map_fragment>","vec2 wp=gWP.xz;float wd=length(vViewPosition);diffuseColor.rgb=mix(vec3(.060,.062,.045),vec3(.035,.05,.055),uNight);").replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(.05,.20,smoothstep(20.,900.,wd));gWetMirror=1.;").replace("#include <normal_fragment_maps>",`{vec2 e=vec2(.18,0.);float t=uTime;
#define WV(q) (vn((q)*.55+vec2(t*.5,t*.22))*.55+vn((q)*1.35-vec2(t*.35,-t*.6))*.28+vn((q)*3.1+vec2(-t*.9,t*.7))*.13+vn((q)*.09+t*.08)*1.6)
float h=WV(wp);vec2 g=vec2(WV(wp+e.xy)-h,WV(wp+e.yx)-h)/e.x;g*=.17/(1.+wd*.006);normal=normalize((viewMatrix*vec4(-g.x,1.,-g.y,0.)).xyz);}`)},"water")}var NM=r=>r===0?0:.13,Na=4;function Zn(r,t){let e=Math.abs(t[2])+t[4]+1,n=Math.abs(t[3])+t[4]+1;for(let i=Math.floor((t[0]-e)/Na);i<=Math.floor((t[0]+e)/Na);i++)for(let s=Math.floor((t[1]-n)/Na);s<=Math.floor((t[1]+n)/Na);s++){let a=i*100003+s,l=r.get(a);l?l.push(t):r.set(a,[t])}}var _d=(r,t,e)=>[r,t,Math.cos(e)*.32,-Math.sin(e)*.32,.23],vh=class{extra=new Map;solids(t,e,n,i){let s=Math.floor(t/Na)*100003+Math.floor(e/Na),[a,l]=this.key(t,e);for(let o of[this.tiles.get(a+"_"+l)?.hash,this.extra,t-this.meta.x0-a*400<3?this.tiles.get(a-1+"_"+l)?.hash:null,t-this.meta.x0-a*400>397?this.tiles.get(a+1+"_"+l)?.hash:null,-e-this.meta.y0-l*400<3?this.tiles.get(a+"_"+(l-1))?.hash:null,-e-this.meta.y0-l*400>397?this.tiles.get(a+"_"+(l+1))?.hash:null]){let h=o?.get(s);if(h)for(let c of h){let f=c[2]*c[2]+c[3]*c[3],u=f?Et(((t-c[0])*c[2]+(e-c[1])*c[3])/f,-1,1):0,d=t-c[0]-c[2]*u,p=e-c[1]-c[3]*u,x=n+c[4],m=d*d+p*p;if(m<x*x){let g=Math.sqrt(m)||.001;i(d/g,p/g,x-g)}}}}constructor(t,e,n,i){Object.assign(this,{scene:t,meta:e,mat:n,mark:i}),this.tiles=new Map,this.queue=[],this.R=1150,this.near=2,this.group=new Je,t.add(this.group)}key(t,e){return[Math.floor((t-this.meta.x0)/this.meta.ts),Math.floor((-e-this.meta.y0)/this.meta.ts)]}update(t,e){let n=this.meta,[i,s]=this.key(t,e),a=Math.ceil(this.R/n.ts);for(let l=i-a;l<=i+a;l++)for(let o=s-a;o<=s+a;o++){if(l<0||o<0||l>=n.nx||o>=n.ny)continue;let h=l+"_"+o;if(this.tiles.has(h))continue;this.dist(l,o,t,e)<this.R&&(this.tiles.set(h,{i:l,j:o,state:0}),this.queue.push(h))}for(let[l,o]of this.tiles)this.dist(o.i,o.j,t,e)>this.R+260&&(this.drop(o),this.tiles.delete(l));for(this.queue=this.queue.filter(l=>this.tiles.has(l)).sort((l,o)=>{let h=this.tiles.get(l),c=this.tiles.get(o);return this.dist(h.i,h.j,t,e)-this.dist(c.i,c.j,t,e)});this.queue.length&&(this.loading|0)<5;){let l=this.queue.shift();this.load(this.tiles.get(l))}}dist(t,e,n,i){let s=this.meta,a=s.x0+t*s.ts,l=s.y0+e*s.ts,o=-i;return Math.hypot(Math.max(a-n,0,n-a-s.ts),Math.max(l-o,0,o-l-s.ts))}drop(t){for(let e of t.meshes||[])this.group.remove(e),e.geometry.dispose()}pending(t,e,n){for(let i of this.tiles.values())if(i.state<2&&this.dist(i.i,i.j,t,e)<n)return!0;return!1}async load(t){this.loading=(this.loading|0)+1;try{let e=await mi(`data/t/${t.i}_${t.j}.bin`,!0);this.tiles.get(t.i+"_"+t.j)===t&&this.build(t,e)}catch(e){console.warn("tile",e),t.state=2}this.loading--}build(t,e){let n=this.meta,i=new DataView(e),[s,a,l,o,h]=[0,4,8,12,16].map(U=>i.getUint32(U,!0)),c=20,f=n.x0+t.i*n.ts,u=-(n.y0+t.j*n.ts),d=n.ts/65535,p=new Uint16Array(e,c,s*2);c+=s*4;let x=new Uint32Array(e,c,a);c+=a*4;let m=new Uint8Array(e,c,s);c+=s+(4-s%4)%4;let g=[],v=[],_=[],M=[];for(let U=0;U<s;U++)g.push(p[U*2]*d,NM(m[U]),-p[U*2+1]*d),v.push(0,1,0),_.push(m[U]);for(let U=0;U<a;U++)M.push(x[U]);let w=(U,O,T,P,N,E)=>{let C=g.length/3;g.push(...U,...O,...T,...P);for(let A=0;A<4;A++)v.push(...N),_.push(E);M.push(C,C+1,C+2,C,C+2,C+3)},b=[];for(let U=0;U<l;U++,c+=12){let O=i.getUint16(c,!0)*d,T=-i.getUint16(c+2,!0)*d,P=i.getUint16(c+4,!0)*d,N=-i.getUint16(c+6,!0)*d,E=i.getUint32(c+8,!0),C=Math.hypot(P-O,N-T);if(C<.01)continue;let A=(N-T)/C,F=-(P-O)/C;if(!E)w([O,-.02,T],[P,-.02,N],[P,.135,N],[O,.135,T],[A,0,F],8),w([O,.135,T],[P,.135,N],[P-A*.16,.135,N-F*.16],[O-A*.16,.135,T-F*.16],[0,1,0],8);else{w([O,-3.2,T],[P,-3.2,N],[P,1,N],[O,1,T],[A,0,F],7);let X=-A*.34,K=-F*.34;w([O+X,.1,T+K],[P+X,.1,N+K],[P+X,1,N+K],[O+X,1,T+K],[-A,0,-F],7),w([O,1,T],[P,1,N],[P+X,1,N+K],[O+X,1,T+K],[0,1,0],7),b.push(O+f,T+u,P+f,N+u)}}let y=new re;y.setAttribute("position",new Vt(g,3)),y.setAttribute("normal",new Vt(v,3)),y.setAttribute("kind",new Vt(_,1)),y.setIndex(M),y.computeBoundingSphere();let S=new ne(y,this.mat);if(S.position.set(f,0,u),S.receiveShadow=!0,S.layers.set(1),S.matrixAutoUpdate=!1,S.updateMatrix(),t.meshes=[S],o){let U=new Float32Array(o*12),O=new Float32Array(o*12),T=new Float32Array(o*4),P=new Uint32Array(o*6);for(let C=0;C<o;C++,c+=36){for(let A=0;A<4;A++)U[C*12+A*3]=i.getInt32(c+A*8,!0)/100,U[C*12+A*3+1]=.006,U[C*12+A*3+2]=-i.getInt32(c+A*8+4,!0)/100,O[C*12+A*3+1]=1,T[C*4+A]=i.getUint32(c+32,!0);P.set([0,1,2,0,2,3].map(A=>A+C*4),C*6)}let N=new re;N.setAttribute("position",new Yt(U,3)),N.setAttribute("normal",new Yt(O,3)),N.setAttribute("kind",new Yt(T,1)),N.setIndex(new Yt(P,1));let E=new ne(N,this.mark);E.position.set(f,0,u),E.receiveShadow=!0,E.layers.set(1),E.matrixAutoUpdate=!1,E.updateMatrix(),t.meshes.push(E)}let I=t.props=new Float32Array(h*5);for(let U=0;U<h;U++,c+=8){let O=i.getUint8(c+4);I[U*5]=f+i.getUint16(c,!0)*d,I[U*5+1]=u-i.getUint16(c+2,!0)*d,I[U*5+2]=O,I[U*5+3]=i.getUint8(c+5)/255*Math.PI*2,I[U*5+4]=i.getUint8(c+6)/150}let R=t.hash=new Map;for(let U=0;U<I.length;U+=5){let[O,T,P,N,E]=I.subarray(U,U+5),C=Math.cos(N),A=-Math.sin(N),F=P===5?[O,T,C*2,A*2,.15]:P===4?[O,T,C,A,.05]:P===7?_d(O,T,N):P===0||P===1?[O,T,0,0,.23*E]:P===2?[O,T,0,0,.13]:P===3?[O,T,0,0,.13]:P===6?[O,T,Math.sin(N+Math.PI/2)*.55,Math.cos(N+Math.PI/2)*.55,.12]:P===9?[O,T,0,0,.36]:null;F&&Zn(R,F)}t.raw={V:p.slice(),I:x.slice(),K:m.slice()},t.meshes.forEach(U=>this.group.add(U)),t.state=2,this.dirty=!0}kindAt(t,e){let[n,i]=this.key(t,e),s=this.tiles.get(n+"_"+i);if(!s||!s.raw)return-1;let a=this.meta;if(!s.mask){let f=new OffscreenCanvas(800,800),u=f.getContext("2d",{willReadFrequently:!0});u.fillStyle="#ff0000",u.fillRect(0,0,800,800);let{V:d,I:p,K:x}=s.raw,m=800/65535,g={};for(let _=0;_<p.length;_+=3)(g[x[p[_]]]||=[]).push(_);for(let _ in g){u.fillStyle=u.strokeStyle=`rgb(${_*20},0,0)`,u.lineWidth=.7,u.beginPath();for(let M of g[_]){let[w,b,y]=[p[M],p[M+1],p[M+2]];u.moveTo(d[w*2]*m,d[w*2+1]*m),u.lineTo(d[b*2]*m,d[b*2+1]*m),u.lineTo(d[y*2]*m,d[y*2+1]*m),u.closePath()}u.fill(),u.stroke()}let v=u.getImageData(0,0,800,800).data;s.mask=new Uint8Array(800*800);for(let _=0;_<800*800;_++)s.mask[_]=v[_*4]}let l=Math.min(799,Math.floor((t-a.x0-n*a.ts)/a.ts*800)),o=Math.min(799,Math.floor((-e-a.y0-i*a.ts)/a.ts*800)),h=s.mask[l+o*800];return h>200?255:Math.min(8,Math.round(h/20))}};function I0(r,t,e,n,i){let s=new DataView(r),a=s.getUint32(0,!0),l=s.getUint32(4,!0),o=8,h=[];for(let I=0;I<a;I++){let R=s.getUint16(o,!0),U=s.getUint16(o+2,!0)/100,O=s.getUint8(o+4),T=s.getUint8(o+5),P=s.getUint8(o+6),N=s.getUint8(o+7);o+=8;let E=[];for(let C=0;C<R;C++,o+=10)E.push([s.getInt32(o,!0)/100+t.x0,s.getUint16(o+8,!0)/100,-(s.getInt32(o+4,!0)/100+t.y0)]);h.push({p:E,w:U,cl:O,fl:T,e0:P,e1:N})}let c=24,f=new Map,u=[];h.forEach((I,R)=>{for(let U=0;U<I.p.length-1;U++){let O=I.p[U],T=I.p[U+1],P=u.length;u.push([O[0],O[2],O[1],T[0],T[2],T[1],I.w/2,R,I.cl]);let N=I.w/2+1;for(let E=Math.floor((Math.min(O[0],T[0])-N)/c);E<=Math.floor((Math.max(O[0],T[0])+N)/c);E++)for(let C=Math.floor((Math.min(O[2],T[2])-N)/c);C<=Math.floor((Math.max(O[2],T[2])+N)/c);C++){let A=E+"_"+C,F=f.get(A);F||f.set(A,F=[]),F.push(P)}}});let d=(I,R,U)=>{let O=f.get(Math.floor(I/c)+"_"+Math.floor(R/c));if(O)for(let T of O){let[P,N,E,C,A,F,z,V,X]=u[T],K=C-P,W=A-N,j=K*K+W*W||1,rt=((I-P)*K+(R-N)*W)/j;if(rt<-.6/Math.sqrt(j)||rt>1+.6/Math.sqrt(j))continue;rt=Et(rt,0,1);let ut=I-P-K*rt,ht=R-N-W*rt,Ct=Math.hypot(ut,ht);Ct<=z+.01&&U(E+(F-E)*rt,V,z-Ct,-ut/(Ct||1),-ht/(Ct||1),X,(F-E)/Math.sqrt(j),K,W)}},p=new Map,x=(I,R)=>{let U=Math.floor(I/800)+"_"+Math.floor(R/800),O=p.get(U);return O||p.set(U,O={P:[],N:[],K:[],X:[],MP:[],MK:[],MX:[]}),O},m=(I,R,U,O,T,P)=>{let N=[U[0]-R[0],U[1]-R[1],U[2]-R[2]],E=[T[0]-R[0],T[1]-R[1],T[2]-R[2]],C=[N[1]*E[2]-N[2]*E[1],N[2]*E[0]-N[0]*E[2],N[0]*E[1]-N[1]*E[0]],A=Math.hypot(...C)||1;C=C.map(z=>z/A);let F=I.P.length/3;I.P.push(...R,...U,...O,...T);for(let z=0;z<4;z++)I.N.push(...C),I.K.push(P);I.X.push(F,F+1,F+2,F,F+2,F+3)},g=[];h.forEach((I,R)=>{let U=I.p,O=I.w/2,T=I.cl<=5,P=I.cl>10,N=U.map((C,A)=>{let F=U[Math.max(0,A-1)],z=U[Math.min(U.length-1,A+1)],V=z[0]-F[0],X=z[2]-F[2],K=Math.hypot(V,X)||1;V/=K,X/=K;let W=A===0?I.e0:A===U.length-1?I.e1:255;if(W!==255){let j=W/250*Math.PI,rt=Math.cos(j),ut=-Math.sin(j);rt*V+ut*X<0&&(rt=-rt,ut=-ut);let ht=Math.max(.6,rt*V+ut*X);return[-ut/ht,rt/ht]}return[-X,V]}),E=0;for(let C=0;C<U.length-1;C++){let A=U[C],F=U[C+1],z=N[C],V=N[C+1],X=x(A[0],A[2]),K=(at,Gt,Xt,Ot)=>[at[0]+Gt[0]*Xt,at[1]+Ot,at[2]+Gt[1]*Xt],W=Math.hypot(F[0]-A[0],F[2]-A[2]);if(W<.05)continue;let j=Math.min(A[1],F[1]),rt=.02,ut=j<2.2?null:T?1.5:.55,ht=P?1:0;m(X,K(A,z,-O,rt),K(A,z,O,rt),K(F,V,O,rt),K(F,V,-O,rt),ht);let Ct=(at,Gt)=>ut===null?-at[1]-.2:Gt,gt=T&&ut?.42:1;for(let at of[-1,1]){m(X,K(A,z,at*O,rt),K(F,V,at*O,rt),K(F,V,at*O,Ct(F,-.45)),K(A,z,at*O,Ct(A,-.45)),7),ut&&m(X,K(A,z,at*O,-.45),K(F,V,at*O,-.45),K(F,V,at*O*gt,-ut),K(A,z,at*O*gt,-ut),7);let Gt=(A[0]+F[0])/2+(z[0]+V[0])/2*at*(O+.5),Xt=(A[2]+F[2])/2+(z[1]+V[1])/2*at*(O+.5),Ot=(A[1]+F[1])/2,Me=Ot<.5;if(d(Gt,Xt,(Qt,Le)=>{Le!==R&&Math.abs(Qt-Ot)<1.4&&(Me=!0)}),!Me){let Qt=T?.92:1.1,Le=T?.24:.09,se=at*O,De=at*(O-Le);m(X,K(A,z,se,rt),K(F,V,se,rt),K(F,V,se,Qt),K(A,z,se,Qt),7),m(X,K(F,V,De,rt),K(A,z,De,rt),K(A,z,De,Qt),K(F,V,De,Qt),7),m(X,K(A,z,se,Qt),K(F,V,se,Qt),K(F,V,De,Qt),K(A,z,De,Qt),8)}}if(ut&&m(X,K(A,z,O*gt,-ut),K(A,z,-O*gt,-ut),K(F,V,-O*gt,-ut),K(F,V,O*gt,-ut),7),!P&&I.w>6){let at=Math.max(1,Math.round((I.w-1.4)/3.4)),Gt=I.fl&4;for(let Xt=0;Xt<=at;Xt++){let Ot=-O+.7+(I.w-1.4)*Xt/at,Me=Xt===0||Xt===at,Qt=!Gt&&at%2===0&&Xt===at/2;if(!Me&&!Qt&&C%2)continue;let Le=.075,se=Me||Qt?1:.45,De=[F[0]+(A[0]-F[0])*(1-se),F[1]+(A[1]-F[1])*(1-se),F[2]+(A[2]-F[2])*(1-se)],Te=X.MP.length/3;for(let[Mn,On,zn]of[[A,z,Ot-Le],[A,z,Ot+Le],[De,V,Ot+Le],[De,V,Ot-Le]])X.MP.push(Mn[0]+On[0]*zn,Mn[1]+.032,Mn[2]+On[1]*zn),X.MK.push(Qt?1:0);X.MX.push(Te,Te+1,Te+2,Te,Te+2,Te+3)}}E+=W,T&&E>32&&j>3&&(E=0,g.push([A[0]+z[0]*(O-.3),A[1],A[2]+z[1]*(O-.3),Math.atan2(-z[0],-z[1])]))}});let v=[new He(1,1,1)],_=new Ci(v[0],Nt(new Wt({color:9276036,roughness:.88}),I=>{I.fragmentShader=I.fragmentShader.replace("#include <map_fragment>","diffuseColor.rgb*=.7+.5*fbm(vec2(gWP.x+gWP.z,gWP.y*.25)*.8);")},"col"),l*2),M=new Rt,w=new de,b=new k(0,1,0),y=[],S=0;for(let I=0;I<l;I++,o+=16){let R=s.getInt32(o,!0)/100+t.x0,U=-(s.getInt32(o+4,!0)/100+t.y0),O=s.getUint16(o+8,!0)/100,T=s.getInt16(o+10,!0)/1e4,P=s.getUint8(o+12)/8,N=s.getUint8(o+13);w.setFromAxisAngle(b,T);let E=N?1.3:1.9;M.compose(new k(R,(O-1.4)/2,U),w,new k(E*.8,O-1.4,E)),_.setMatrixAt(S++,M),M.compose(new k(R,O-2,U),w,N?new k(1.2,1,1.9):new k(1.7,1.15,P*.62)),_.setMatrixAt(S++,M),y.push([R,U,E*.55])}_.count=S,_.castShadow=_.receiveShadow=!0,_.frustumCulled=!1,i.add(_);for(let I of p.values()){let R=new re;R.setAttribute("position",new Vt(I.P,3)),R.setAttribute("normal",new Vt(I.N,3)),R.setAttribute("kind",new Vt(I.K,1)),R.setIndex(I.X);let U=new ne(R,e);if(U.castShadow=U.receiveShadow=!0,i.add(U),I.MP.length){let O=new re;O.setAttribute("position",new Vt(I.MP,3)),O.setAttribute("normal",new Vt(I.MP.map((P,N)=>N%3===1?1:0),3)),O.setAttribute("kind",new Vt(I.MK,1)),O.setIndex(I.MX);let T=new ne(O,n);T.receiveShadow=!0,T.layers.set(1),i.add(T)}}return{query:d,cols:y,strips:h,lamps:g}}var DM=(r,t)=>{let e=Math.sin(Math.floor(r/380)*12.9+Math.floor(t/380)*78.2)*43758.5;return Math.floor((e-Math.floor(e))*3)},XS=new Rt,YS=new de,$S=new k(0,1,0),ZS=new k,KS=new k,We=class{constructor(t,e,n,i=!0,s=!1){this.cap=n,this.n=0,this.ms=e.map(([a,l])=>{let o=new Ci(a,l,n);return o.frustumCulled=!1,o.castShadow=i,o.receiveShadow=!0,o.instanceMatrix.setUsage(ji),o.count=0,o.layers.set(1),o.userData.lod=0,o.onBeforeShadow=(h,c,f,u)=>{let d=u.right;(d<20&&o.userData.lod>0||d<100&&o.userData.lod>1||d>100&&o.userData.near)&&(o.count=0)},o.onAfterShadow=()=>{o.count=this.n},s&&(o.instanceColor=new Ke(new Float32Array(n*3).fill(1),3)),t.add(o),o}),this.a=this.ms[0].instanceMatrix.array}begin(){this.n=0}add(t,e,n,i,s){if(this.n>=this.cap)return-1;let a=Math.cos(i)*s,l=Math.sin(i)*s,o=this.a,h=this.n*16;return o[h]=a,o[h+1]=0,o[h+2]=-l,o[h+3]=0,o[h+4]=0,o[h+5]=s,o[h+6]=0,o[h+7]=0,o[h+8]=l,o[h+9]=0,o[h+10]=a,o[h+11]=0,o[h+12]=t,o[h+13]=e,o[h+14]=n,o[h+15]=1,this.n++}mat(t){return this.n>=this.cap?-1:(t.toArray(this.a,this.n*16),this.n++)}end(){this.ms.forEach((t,e)=>{e&&t.instanceMatrix.array.set(this.a.subarray(0,this.n*16)),t.count=this.n,t.visible=this.n>0,t.instanceMatrix.clearUpdateRanges(),t.instanceMatrix.addUpdateRange(0,this.n*16),t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0)})}};function Da(r,t){let e=r.getObjectByName(t),n=new Map;if(!e)return console.warn("missing",t),[];e.updateWorldMatrix(!0,!0);let i=e.matrixWorld.clone().invert();return e.traverse(s=>{if(!s.isMesh)return;let a=s.geometry.clone().applyMatrix4(new Rt().multiplyMatrices(i,s.matrixWorld));n.set(s.material,[...n.get(s.material)||[],a])}),[...n].map(([s,a])=>[a.length>1?ve(a):a[0],s])}var L0=`
vec2 wL=(uWind.xy*mat2(instanceMatrix[0].xz,instanceMatrix[2].xz))/max(dot(instanceMatrix[1],instanceMatrix[1]),1e-4)*.077; float gS=uWind.z*uWind.z;
vec3 ip=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz; float sw=uTime*1.3+ip.x*.13+ip.z*.17; float hh=max(position.y-2.5,0.)*.0045;
transformed.xz+=vec2(sin(sw)+.4*sin(sw*2.7),cos(sw*.8))*hh*1.6*(1.+gS*2.6)+wL*hh*gS*(5.2+2.6*sin(uTime*2.1+ip.x*.3+ip.z*.2)+1.3*sin(uTime*5.3+ip.x)+.5*sin(uTime*9.+position.y*1.7)); transformed+=vec3(sin(uTime*3.1+position.x*2.7+ip.x),sin(uTime*2.6+position.z*2.3),cos(uTime*3.4+position.y*2.9))*LEAFAMP*(1.+gS*3.4);`;async function N0(r,t,e){let n=new Worker(Ia+"treeworker.js?v="+t),i=await new Promise((c,f)=>{n.onmessage=u=>c(u.data),n.onerror=f,n.postMessage({seed:Math.random(),variants:{any:e?4:3,plane:e?7:4}})});n.terminate();let s=Nt(new Wt({map:r.bark,roughness:.9}),c=>{c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;uniform vec4 uWind;attribute float bk;varying float vY;varying float vBk;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vY=position.y;vBk=bk;`+L0.replace("LEAFAMP","0.")),c.fragmentShader=c.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
varying float vY;varying float vBk;`).replace("#include <map_fragment>",`#include <map_fragment>
      if(vBk>1.5){float jn=fract(vY*3.1+gWP.x*2.);diffuseColor.rgb=mix(vec3(.20,.28,.09),vec3(.34,.36,.14),vn(gWP.xz*9.))*(1.-.5*smoothstep(.93,.97,jn));}
      else{float pl=smoothstep(.46,.56,fbm(vec2(gWP.x*3.+gWP.z*3.,gWP.y*1.6)));diffuseColor.rgb=mix(diffuseColor.rgb*vec3(1.0,.98,.9),vec3(.60,.58,.46),pl*.55*(1.-vBk));float rd=vn(vec2(vMapUv.x*46.,vMapUv.y*5.));diffuseColor.rgb*=mix(vec3(1.),vec3(.52,.46,.40)*(.55+.9*rd),vBk);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.68,.67,.63),(1.-smoothstep(1.12,1.18,vY+.05*vn(gWP.xz*20.)))*.72);}`)},"bark"),a=Nt(new Wt({map:r.leafCards,roughness:.62,side:ae,alphaTest:.34,alphaToCoverage:!0}),c=>{c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;uniform vec4 uWind;attribute vec2 depth_;varying float vD;varying float vTn;varying float vTa;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vD=depth_.x;vTa=depth_.y;`+L0.replace("LEAFAMP",".028")+"vTn=fract(sin(dot(ip.xz,vec2(12.9898,78.233)))*43758.5);"),c.fragmentShader=c.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
varying float vD;varying float vTn;varying float vTa;`).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb*=mix(vec3(1.),mix(vec3(1.25,1.05,.55),vec3(.80,1.02,.84),vTn),.85*vTa)*(.86+.28*fract(vTn*7.3))*(.95+1.05*vD);`).replace("#include <normal_fragment_maps>","normal=normalize((viewMatrix*vec4(normalize((vec4(vNormal,0.)*viewMatrix).xyz),0.)).xyz);if(!gl_FrontFacing)normal=normalize(vNormal);").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.indirectDiffuse*=.30+.75*vD;reflectedLight.indirectSpecular*=.16;
#if NUM_DIR_LIGHTS > 0
{vec3 vv=normalize(gWP-cameraPosition);float tr=pow(max(dot(vv,uSun),0.),3.)*.9+.22;reflectedLight.directDiffuse+=directLight.color*mix(.45,1.,sh)*diffuseColor.rgb*vec3(1.15,1.12,.50)*tr*(.25+.75*vD)*.20;}
#endif`)},"leaf2"),l=(c,f)=>{let u=new re;return u.setAttribute("position",new Yt(c.p,3)),u.setAttribute("normal",new Yt(c.n,4,!0)),u.setAttribute("uv",new Yt(c.u,2)),f?u.setAttribute("bk",new Yt(c.b,1)):u.setAttribute("depth_",new Yt(c.d,2)),u.setIndex(new Yt(c.i,1)),u},o={},h={};for(let c in i.T)o[c]=[0,1,2].map(f=>i.T[c].map(u=>[...u.lods[f].wood.i.length?[[l(u.lods[f].wood,1),s]]:[],[l(u.lods[f].leaf),a]]));for(let c in i.B)h[c]=i.B[c].map(f=>[[l(f.leaf),a]]);return{trees:o,shrubs:h}}var Md=["plane","camphor","ginkgo","zelkova","goldenrain","redwood","willow","bamboo","osmanthus","palm","maple","pine"],UM=["round","hedge","azalea","photinia","fern"],Rn=(r,t,e=0)=>{let n=Math.sin(r*12.9898+t*78.233+e*37.719)*43758.5453;return n-Math.floor(n)};function FM(r,t,e){let n=Rn(r,3.7);return t<-500&&t>-4700&&e>150&&e<3600?n<.8?0:n<.9?1:2:n<.34?0:n<.58?1:n<.74?2:n<.86?3:n<.95?4:5}var yh=class{constructor(t,e,n,i,s,a){this.g=s,this.malls=s.ways.filter(o=>o.c===11),this.pools={tree:{}};let l=(o,h,c)=>new We(t,Da(n,o),h,c);for(let o of Md)this.pools.tree[o]=e.trees[o].map((h,c)=>h.map(f=>{let u=new We(t,f,[24,90,600][c],!0);return u.ms.forEach(d=>d.userData.lod=c),u}));this.pools.bush=Object.fromEntries(UM.map(o=>[o,e.shrubs[o].map(h=>{let c=new We(t,h,420,!0);return c.ms.forEach(f=>{f.userData.near=1}),c})])),Object.assign(this.pools,{lamp:l("lamp",700,!0),signal:l("signal",160,!0),rail:l("rail",900,!0),bike:l("sharebike",260,!0),bin:["bin_a","bin_b","bin_c"].map(o=>new We(t,Da(i,o),40,!0)),ubox:l("ubox",40,!0),wall:l("fence",900,!0)});for(let o of["rail","bike","ubox","wall"])this.pools[o].ms.forEach(h=>h.userData.near=1);this.pools.bin.forEach(o=>o.ms.forEach(h=>h.userData.near=1)),this.pools.lamp.ms.forEach(o=>{o.material.name==="lampglass"&&(o.layers.enable(0),o.castShadow=!1)}),this.pools.signal.ms.forEach(o=>o.layers.enable(0)),this.lamps=[],this.last=[1e9,0,0],this.q=a}addBins(t,e){e.bins=1;let n=e.props,i=[],s=(f,u)=>{for(let[d,p]of[[0,0],[.6,0],[-.6,0],[0,.6],[0,-.6]]){let x=t.kindAt(f+d,u+p);if(x<1||x>5)return!1}for(let d=0;d<n.length;d+=5)if(Math.abs(n[d]-f)<1.35&&Math.abs(n[d+1]-u)<1.35)return!1;return i.every(d=>Math.hypot(d[0]-f,d[1]-u)>25)&&!this.wall?.(f,u)};for(let f=0;f<n.length;f+=5)if(n[f+2]===2&&Math.abs(Math.round(n[f]*7+n[f+1]*13))%4===0){let u=n[f+3],d=Math.cos(u),p=-Math.sin(u);for(let x of[1.7,-1.7]){let m=n[f]-p*x-d*.35,g=n[f+1]+d*x-p*.35;if(s(m,g)){i.push([m,g,7,u+Math.PI/2,1]);break}}}let a=t.meta,l=a.x0+e.i*a.ts,o=-(a.y0+e.j*a.ts),h=this.g;for(let f of this.malls){let u=20;for(let d=0;d<f.n.length-1;d++){let p=f.n[d],x=f.n[d+1],m=h.X[x]-h.X[p],g=h.Z[x]-h.Z[p],v=Math.hypot(m,g)||1;for(;u<v;u+=42){let _=(u|0)%2?1:-1,M=_*Math.max(1.6,Math.min(5,f.w/2-2.2)),w=h.X[p]+m/v*u+g/v*M,b=h.Z[p]+g/v*u-m/v*M;w>l&&w<l+a.ts&&b<o&&b>o-a.ts&&s(w,b)&&i.push([w,b,7,Math.atan2(-g,m),1])}u-=v}}if(!i.length)return;let c=new Float32Array(n.length+i.length*5);c.set(n),i.forEach((f,u)=>{c.set(f,n.length+u*5),Zn(e.hash,_d(f[0],f[1],f[3]))}),e.props=c}plant(t,e){let n=e.props,i=n.length/5,s=e.sp=new Uint8Array(i);for(let a=0;a<i;a++){let l=n[a*5+2],o=n[a*5],h=n[a*5+1];if(l===0){let c=this.g.nearest(o,h,f=>f.c>=2&&f.c<=9,1);s[a]=FM(c?c.w.nm:0,o,h)}else if(l===1){let c=Math.floor(o/26),f=Math.floor(h/26),u=Rn(c,f)<.72?Rn(c,f,5):Rn(o,h),d=[[9,0],[-9,0],[0,9],[0,-9]].some(([p,x])=>t.kindAt(o+p,h+x)===255);s[a]=d&&Rn(o,h,2)<.6?6:u<.24?1:u<.36?2:u<.47?5:u<.57?8:u<.65?10:u<.73?3:u<.8?7:u<.86?9:u<.93?11:0}}}grow(t,e,n,i,s){if(t.n>=t.cap)return;let a=Rn(e,i,1),l=Rn(e,i,2),o=Rn(e,i,3),h=Rn(e,i,4),c=a*6.283,f=s*(.84+.34*l),u=s*(.84+.32*o),d=Math.cos(c),p=Math.sin(c),x=f*(.92+.16*h),m=t.a,g=t.n++*16;m[g]=d*f,m[g+1]=0,m[g+2]=-p*f,m[g+3]=0,m[g+4]=(l-.5)*.07*u,m[g+5]=u,m[g+6]=(h-.5)*.07*u,m[g+7]=0,m[g+8]=p*x,m[g+9]=0,m[g+10]=d*x,m[g+11]=0,m[g+12]=e,m[g+13]=n,m[g+14]=i,m[g+15]=1}shrub(t,e,n,i,s=Rn(t,n,6)){let a=s<.3?"round":s<.5?"hedge":s<.68?"azalea":s<.82?"photinia":"fern";this.grow(this.pools.bush[a][Rn(n,t)<.5?0:1],t,e,n,i)}update(t,e,n,i,s,a){let l=this.last;if(!a&&!t.dirty&&Math.hypot(e-l[0],n-l[1])<7&&Math.abs(Math.sin((i-l[2])/2))<.09)return!1;t.dirty=!1,this.last=[e,n,i];let o=this.pools,h=this.q,c=Math.sin(i),f=Math.cos(i),u=[o.lamp,o.signal,o.rail,o.bike,...o.bin,o.ubox,o.wall,...Object.values(o.bush).flat(),...Md.flatMap(m=>o.tree[m].flat())];u.forEach(m=>m.begin()),this.lamps.length=0;let d=h.treeFar**2,p=h.tree0**2,x=h.tree1**2;for(let m of t.tiles.values()){let g=t.dist(m.i,m.j,e,n);if(!m.props||g>h.treeFar)continue;!m.bins&&m.raw&&g<140&&this.addBins(t,m),(!m.sp||m.sp.length!==m.props.length/5)&&this.plant(t,m);let v=m.props;for(let _=0;_<v.length;_+=5){let M=v[_]-e,w=v[_+1]-n,b=M*M+w*w;if(b>d)continue;let y=v[_+2],S=v[_+3],I=v[_+4],R=M*c+w*f,U=b<3600||R>Math.sqrt(b)*.52;if(y===2){b<48400&&this.lamps.push(v[_],0,v[_+1],S+Math.PI/2),U&&b<25e4&&o.lamp.add(v[_],.13,v[_+1],S+Math.PI/2,1);continue}if(U)if(y<2){if(this.clear&&b<4e4&&this.clear(v[_],v[_+1]))continue;let O=o.tree[Md[m.sp[_/5]]][b<p?0:b<x?1:2];if(this.grow(O[Math.floor(Rn(v[_+1],v[_])*O.length)],v[_],.05,v[_+1],I*(y?.92:.9)),y&&b<3e3){let T=Rn(v[_],v[_+1],8)*4|0;for(let P=0;P<T;P++){let N=Rn(v[_],P,9)*6.283,E=1.1+Rn(P,v[_+1],9)*2.6,C=v[_]+Math.cos(N)*E,A=v[_+1]+Math.sin(N)*E;t.kindAt(C,A)===2&&this.shrub(C,.05,A,.7+.5*Rn(C,A))}}}else y===3?b<9e4&&o.signal.add(v[_],.13,v[_+1],S,1):y===4?b<32400&&o.rail.add(v[_],0,v[_+1],S+Math.PI/2,1):y===5?b<62500&&o.wall.add(v[_],.13,v[_+1],S+Math.PI/2,1):y===6?b<12100&&o.bike.add(v[_],.13,v[_+1],S+Math.PI/2,1):y===7?b<14400&&o.bin[DM(v[_],v[_+1])].add(v[_],.13,v[_+1],S,1):y===9?b<14400&&o.ubox.add(v[_],.13,v[_+1],S,1.25):y===8&&b<4e4&&this.shrub(v[_],.08,v[_+1],I*.95)}}for(let m of s.lamps){let g=(m[0]-e)**2+(m[2]-n)**2;g<48400&&this.lamps.push(m[0],m[1],m[2],m[3]),g<25e4&&o.lamp.add(m[0],m[1],m[2],m[3],1)}return u.forEach(m=>m.end()),!0}},_h=class{constructor(){this.size=320,this.rt=new je(640,640,{type:rn,depthBuffer:!1,magFilter:Oe,minFilter:Oe}),this.cam=new Ni(-160,160,160,-160,-10,10),this.scene=new Ms;let t=new _r;t.setAttribute("position",new Vt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]),this.N=1400,this.a=new Ke(new Float32Array(this.N*4),4),this.c=new Ke(new Float32Array(this.N*4),4),t.setAttribute("a",this.a),t.setAttribute("c",this.c),this.g=t;let e=new cn({depthTest:!1,depthWrite:!1,transparent:!0,blending:vc,blendSrc:Ro,blendDst:Ro,side:ae,vertexShader:"attribute vec4 a,c;varying vec2 p;varying vec4 vc;uniform vec2 o;uniform float s;void main(){p=position.xy;vc=c;float e=c.a<0.?1.:1.;vec2 d=vec2(sin(a.w),cos(a.w));vec2 q=position.xy*(c.a>1.5?vec2(4.2,13.):c.a>.5?vec2(a.z*.55+3.,7.):vec2(a.z));vec2 w=a.xy+vec2(d.y,-d.x)*q.x+d*(c.a>1.5?q.y+12.:c.a>.5?q.y+5.:q.y);vec2 u=(w-o)*s*2.;gl_Position=vec4(u.x,u.y,0.,1.);}",fragmentShader:"varying vec2 p;varying vec4 vc;void main(){float f;if(vc.a>1.5){float y=p.y*.5+.5;f=exp(-pow(p.x/(.22+.75*y),2.)*2.2)*smoothstep(0.,.12,y)*pow(1.-y,1.3)*1.6;}else if(vc.a>.5){float y=p.y*.5+.5;f=smoothstep(1.,.6,abs(p.x))*exp(-y*4.2)*(1.-y);}else{float r=dot(p,p);f=pow(max(1.-r,0.),2.)/(1.+r*5.);}gl_FragColor=vec4(vc.rgb*f,1.);}",uniforms:{o:{value:new Ht},s:{value:1/this.size}}});this.m=e;let n=new ne(t,e);n.frustumCulled=!1,this.scene.add(n),Bt.tLocal.value=this.rt.texture}render(t,e,n,i){e=Math.round(e/.5)*.5,n=Math.round(n/.5)*.5,this.n=0,i((l,o,h,c,f,u,d,p)=>{if(this.n>=this.N)return;let x=this.n++*4;this.a.array[x]=l,this.a.array[x+1]=o,this.a.array[x+2]=h,this.a.array[x+3]=c,this.c.array[x]=f,this.c.array[x+1]=u,this.c.array[x+2]=d,this.c.array[x+3]=p}),this.g.instanceCount=this.n,this.a.needsUpdate=this.c.needsUpdate=!0,this.m.uniforms.o.value.set(e,n),Bt.uLocal.value.set(e,n,1/this.size,0);let a=t.getRenderTarget();t.setRenderTarget(this.rt),t.setClearColor(0,1),t.clear(),t.render(this.scene,this.cam),t.setRenderTarget(a)}};var Rr={day:{sun:[.9,.335,.27],sunCol:[1,.775,.54],sunI:11.5,env:.95,haze:[.62,.6,.62],hazeSun:[1.35,.74,.33],fog:[16e-5,230,.9,1e-5],bounce:[1.25,1.25,1.32],glow:[0,0,0],exposure:1,wet:0,skyGain:1,u:.60718},night:{sun:[-.3,.8,.5],sunCol:[.4,.5,.8],sunI:0,env:.066,haze:[.034,.036,.052],hazeSun:[0,0,0],fog:[45e-5,150,.9,1e-5],bounce:[.05,.042,.038],glow:[.42,.27,.13],exposure:1.28,wet:1,skyGain:.032,u:.59}};Rr.rain={sun:[.3,.85,.25],sunCol:[0,0,0],sunI:0,env:.8,haze:[.46,.5,.55],hazeSun:[0,0,0],fog:[75e-5,120,.9,5e-5],bounce:[.4,.43,.47],glow:[0,0,0],exposure:1,wet:1,skyGain:.62,u:.59,src:"night",nt:.12,floor:.35};Rr.clear={...Rr.day,sun:[.9,.42,.27],sunCol:[1,.8,.6],sunI:11,env:.9,haze:[.6,.62,.68],hazeSun:[1.25,.74,.38],fog:[22e-5,200,.9,1e-5],wet:.42,src:"day",nt:0};Rr.wind={sun:[.62,.82,.3],sunCol:[1,.93,.82],sunI:9.5,env:.62,haze:[.5,.61,.76],hazeSun:[.42,.38,.3],fog:[1e-4,260,.9,0],bounce:[1,1.02,1.08],glow:[0,0,0],exposure:1,wet:0,skyGain:1,u:.59497,nt:0};async function D0(r,t){let e={};for(let s of["day","clear","rain","wind","night"]){let a=Rr[s],l=new Uint16Array(await mi(`assets/env_${Rr[s].src||s}.bin`)),o=256,h=128,c=new k(...a.sun).normalize(),f=Math.atan2(c.z,c.x)/(2*Math.PI)+.5,u=s!=="night"&&s!=="rain"?a.u-f:0,d=new Uint16Array(o*h*4),p=_a.fromHalfFloat,x=_a.toHalfFloat;for(let v=0;v<h;v++)for(let _=0;_<o;_++){let M=(((_+Math.round(u*o))%o+o)%o+v*o)*3,w=(_+(h-1-v)*o)*4,b=1-v/h*2,y=[p(l[M]),p(l[M+1]),p(l[M+2])];for(let S=0;S<3;S++){let I=Math.min(y[S],30);s==="night"?I=I*[.55,.62,.95][S]*.55+Math.exp(-Math.abs(b)*7)*[3.4,2.1,1.15][S]*(.55+.45*Math.sin(_*.4)*Math.sin(_*.13+2)):b<-.02&&(I=[.55,.46,.38][S]*.9*(a.floor??1)),d[w+S]=x(I)}d[w+3]=x(1)}let m=new hi(d,o,h,hn,rn);m.mapping=Sr,m.minFilter=m.magFilter=Oe,m.needsUpdate=!0;let g=new Ea(r);e[s]={envT:g.fromEquirectangular(m).texture,sky:t["sky_"+(a.src||s)],shift:u,...a,sunV:c},g.dispose(),m.dispose()}let n=new cn({side:bn,depthWrite:!1,depthTest:!0,uniforms:{...Bt,tSky:{value:null},uShift:{value:0},uGain:{value:1}},vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}",fragmentShader:"varying vec3 d;uniform sampler2D tSky;uniform float uShift,uGain;"+Ho+`void main(){vec3 r=normalize(d);float el=asin(clamp(r.y,-1.,1.));el-=mix(mix(.22,.075,uNight),0.,smoothstep(0.,1.3,el));float v=.5-el/3.14159265;float u=atan(r.z,r.x)/6.2831853+.5+uShift;vec2 uv=vec2(u,1.-v/.54);uv.y=max(uv.y,.004);vec2 gx=dFdx(uv),gy=dFdy(uv);if(abs(gx.x)>.5)gx.x-=sign(gx.x);if(abs(gy.x)>.5)gy.x-=sign(gy.x);vec3 e=textureGrad(tSky,uv,gx,gy).rgb;e*=e;vec3 c=e/(1.004-e)*uGain;
    if(uNight<.5){float l=dot(c,vec3(.3,.5,.2));c=max(mix(vec3(l),c,mix(1.55,.75,uWet)),0.)*vec3(.94,1.,1.08);c*=mix(.72,1.12,smoothstep(.25,1.1,l));}
    if(uNight>.5){c*=vec3(.75,.80,1.15);c+=vec3(.085,.052,.034)*exp(-max(r.y,0.)*5.5)*(.7+.6*fbm(r.xz*3.+uTime*.01));c+=vec3(.03,.02,.026)*exp(-max(r.y,0.)*1.6)*(.5+fbm(r.xz/max(r.y+.25,.1)*1.3+uTime*.006));}
    else{float m=max(dot(r,uSun),0.);c+=uSunCol*(smoothstep(.99962,.99978,m)*60.+pow(m,900.)*1.6);}
    float hz=exp(-max(r.y,0.)*mix(8.,13.,uNight));float m2=max(dot(r,uSun),0.);c=mix(c,uHaze+uHazeSun*(pow(m2,5.)*.45+pow(m2,40.)*.9),hz*.92);gl_FragColor=vec4(c,1.);}`}),i=new ne(new ui(1,48,32),n);return i.frustumCulled=!1,i.renderOrder=10,e.dome=i,e.apply=(s,a,l,o)=>{let h=e[s];return Bt.uNight.value=h.nt??(s==="night"?1:0),Bt.uWet.value=h.wet,Bt.uSun.value.copy(h.sunV),Bt.uSunCol.value.setRGB(...h.sunCol),Bt.uHaze.value.setRGB(...h.haze),Bt.uHazeSun.value.setRGB(...h.hazeSun),Bt.uFog.value.set(...h.fog),Bt.uBounce.value.setRGB(...h.bounce),Bt.uGlow.value.setRGB(...h.glow),n.uniforms.tSky.value=h.sky,n.uniforms.uShift.value=h.shift,n.uniforms.uGain.value=h.skyGain,a.environment=h.envT,a.environmentIntensity=h.env_??Rr[s].env,l.forEach(c=>{c.color.setRGB(...h.sunCol),c.intensity=h.sunI,c.castShadow=h.sunI>0}),h},e}var Mh=class{constructor(t,e,n){this.sizes=e,this.lights=e.map((i,s)=>{let a=new yr(16777215,1);a.castShadow=!0,a.shadow.mapSize.set(n,n);let l=a.shadow.camera;return l.left=l.bottom=-i,l.right=l.top=i,l.near=1,l.far=2600,l.updateProjectionMatrix(),a.shadow.bias=[-8e-5,-11e-5,-5e-4][s],a.shadow.normalBias=[.012,.05,.22][s],a.shadow.radius=[2.4,1.5,1.1][s],a.shadow.autoUpdate=!1,t.add(a,a.target),a}),this.f=0,this.last=e.map(()=>new k(1e9))}update(t,e,n,i){let s=n.clone(),a=new k(0,1,0).cross(s).normalize(),l=s.clone().cross(a);this.f++,this.lights.forEach((o,h)=>{let c=this.sizes[h];if(!(i||h===0||(h===1?this.f%2===0:this.f%9===0)))return;let u=t.clone().addScaledVector(e,c*[.55,.62,.6][h]),d=2*c/o.shadow.mapSize.x,p=Math.round(u.dot(a)/d)*d,x=Math.round(u.dot(l)/d)*d,m=u.dot(s),g=a.clone().multiplyScalar(p).addScaledVector(l,x).addScaledVector(s,m);!i&&h===2&&g.distanceTo(this.last[h])<6||(this.last[h].copy(g),o.target.position.copy(g),o.position.copy(g).addScaledVector(s,1500),o.updateMatrixWorld(),o.target.updateMatrixWorld(),o.shadow.needsUpdate=!0)})}};var OM="varying vec2 uv_;void main(){uv_=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",Cr=(r,t,e={})=>new cn({vertexShader:OM,fragmentShader:"varying vec2 uv_;"+r,uniforms:t,depthTest:!1,depthWrite:!1,defines:e}),bh=class{constructor(t,e){this.r=t,this.q=e,this.scene=new Ms,this.cam=new Ni(-1,1,1,-1,0,1);let n=new re;n.setAttribute("position",new Vt([-1,-1,0,3,-1,0,-1,3,0],3)),this.quad=new ne(n),this.quad.frustumCulled=!1,this.scene.add(this.quad);let i=l=>({value:l}),s={type:rn,depthBuffer:!1};this.main=new je(4,4,{type:rn,samples:e.msaa}),this.main.depthTexture=new Ii(4,4,ii),this.ao=new je(4,4,{depthBuffer:!1}),this.ao2=this.ao.clone(),this.ray=new je(4,4,s),this.mips=[...Array(6)].map(()=>new je(4,4,s)),this.ups=[...Array(5)].map(()=>new je(4,4,s)),this.ldr=new je(4,4,{depthBuffer:!1});let a="uniform vec2 uC;float lz(float d){return uC.x*uC.y/(uC.y-d*(uC.y-uC.x));}";this.uC=i(new Ht),this.mAO=Cr(a+`uniform sampler2D tD;uniform vec2 uP,uR;float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}vec3 pos(vec2 u){float z=lz(texture2D(tD,u).r);return vec3((u*2.-1.)/uP*z,-z);}
      void main(){vec3 p=pos(uv_);if(-p.z>220.){gl_FragColor=vec4(1.);return;}vec3 a=pos(uv_+vec2(uR.x,0.))-p,b=p-pos(uv_-vec2(uR.x,0.)),c=pos(uv_+vec2(0.,uR.y))-p,d=p-pos(uv_-vec2(0.,uR.y));vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d));float rad=mix(.7,3.2,smoothstep(4.,60.,-p.z));vec2 sr=clamp(rad*uP/-p.z*.5,vec2(0.),vec2(.12));float ph=ign(gl_FragCoord.xy)*6.2832,o=0.;for(int i=0;i<12;i++){float t=(float(i)+.5)/12.,an=float(i)*2.39996+ph;vec3 s=pos(uv_+vec2(cos(an),sin(an))*sqrt(t)*sr)-p;float l=length(s)+1e-4;o+=max(dot(s/l,n)-.08-.0012*-p.z,0.)*max(1.-l/rad*.8,0.);}gl_FragColor=vec4(vec3(clamp(1.-o/12.*3.4,0.,1.)),1.);}`,{tD:i(null),uC:this.uC,uP:i(new Ht),uR:i(new Ht)}),this.mBl=Cr(a+"uniform sampler2D tA,tD;uniform vec2 uR;void main(){float z=lz(texture2D(tD,uv_).r),s=0.,w=0.;for(int i=-2;i<=1;i++)for(int j=-2;j<=1;j++){vec2 u=uv_+(vec2(i,j)+.5)*uR;float q=lz(texture2D(tD,u).r),k=max(0.,1.-abs(q-z)/(.06*z+.05));s+=texture2D(tA,u).r*k;w+=k;}gl_FragColor=vec4(vec3(w>0.?s/w:1.),1.);}",{tA:i(null),tD:i(null),uC:this.uC,uR:i(new Ht)}),this.mRay=Cr("uniform sampler2D tC,tD;uniform vec3 uS;void main(){vec2 d=(uS.xy-uv_)/22.;vec2 u=uv_+d*fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))));vec3 a=vec3(0.);float w=1.;for(int i=0;i<22;i++){if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.){float s=step(.99999,texture2D(tD,u).r);a+=min(texture2D(tC,u).rgb,vec3(5.))*s*w;}w*=.94;u+=d;}gl_FragColor=vec4(a/22.*uS.z,1.);}",{tC:i(null),tD:i(null),uS:i(new k)}),this.mDn=Cr("uniform sampler2D tC;uniform vec2 uR;uniform float uF;vec3 s(vec2 o){vec3 c=min(texture2D(tC,uv_+o*uR).rgb,vec3(40.));return uF>.5?c/(1.+max(c.r,max(c.g,c.b))*.35):c;}void main(){vec3 c=s(vec2(0.))*.25+(s(vec2(-1.,-1.))+s(vec2(1.,-1.))+s(vec2(-1.,1.))+s(vec2(1.,1.)))*.125+(s(vec2(-2.,0.))+s(vec2(2.,0.))+s(vec2(0.,2.))+s(vec2(0.,-2.)))*.0625;gl_FragColor=vec4(max(c,0.),1.);}",{tC:i(null),uR:i(new Ht),uF:i(0)}),this.mUp=Cr("uniform sampler2D tC,tB;uniform vec2 uR;uniform float uK;void main(){vec3 c=vec3(0.);for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)c+=texture2D(tC,uv_+vec2(i,j)*uR).rgb*(i==0?2.:1.)*(j==0?2.:1.);gl_FragColor=vec4(texture2D(tB,uv_).rgb+c/16.*uK,1.);}",{tC:i(null),tB:i(null),uR:i(new Ht),uK:i(1)}),this.mFin=Cr(a+`uniform sampler2D tC,tB,tA,tY,tD;uniform sampler2D tM;uniform float uE,uT,uN,uV,uSp,uFade;uniform vec2 uR;
      vec3 agx(vec3 c){const mat3 a=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104);c=a*max(c,1e-6);c=clamp((log2(c)+12.47393)/16.5,0.,1.);vec3 x2=c*c,x4=x2*x2;return 15.5*x4*x2-40.14*x4*c+31.96*x4-6.868*x2*c+.4298*x2+.1191*c-.00232;}
      vec3 agxE(vec3 c){const mat3 m=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116);return m*c;}
      float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
      void main(){vec2 u=uv_;vec2 c0=u-.5;vec3 c;float av=0.;for(int i=0;i<5;i++)for(int j=0;j<4;j++){av+=log(dot(texture2D(tM,vec2((float(i)+.5)/5.,(float(j)+.4)/5.4)).rgb,vec3(.25,.6,.15))+.004);}av=exp(av/20.);float E=uE*clamp(pow(mix(.42,.085,uN)/av,.55),.62,mix(2.1,1.35,uN));if(uSp>.01){vec2 d=c0*dot(c0,c0)*.05*uSp;c=vec3(0.);float j=h(gl_FragCoord.xy+uT);for(int i=0;i<5;i++)c+=texture2D(tC,u-d*(float(i)+j)/5.).rgb;c/=5.;}else c=texture2D(tC,u).rgb;float z=lz(texture2D(tD,u).r);float ao=mix(texture2D(tA,u).r,1.,smoothstep(120.,220.,z));float lu=dot(c,vec3(.25,.6,.15));c*=mix(ao,1.,smoothstep(.6,2.2,lu*E)*.8);
      {vec2 q=uR*5.;c+=(texture2D(tY,u).rgb*2.+texture2D(tY,u+q*vec2(1.,.4)).rgb+texture2D(tY,u+q*vec2(-1.,-.4)).rgb+texture2D(tY,u+q*vec2(-.4,1.)).rgb+texture2D(tY,u+q*vec2(.4,-1.)).rgb+texture2D(tY,u+q*vec2(1.7,-1.5)).rgb+texture2D(tY,u+q*vec2(-1.7,1.5)).rgb)/8.;}vec3 b=texture2D(tB,u).rgb;c=mix(c,b,mix(.028,.075,uN))+b*mix(.008,.045,uN);c*=E*(1.-dot(c0,c0)*.38*uV);c=agx(c);
      float l=dot(c,vec3(.2126,.7152,.0722));vec3 sh=mix(vec3(.985,1.,1.035),vec3(.97,1.,1.06),uN),hi=mix(vec3(1.035,1.0,.955),vec3(1.02,1.,.98),uN);c*=mix(sh,hi,smoothstep(.15,.75,l));c=pow(max(c,0.),vec3(mix(1.56,1.32,uN)));l=dot(c,vec3(.2126,.7152,.0722));c=max(mix(vec3(l),c,mix(1.36,1.34,uN)),0.);c=agxE(c);c+=(h(gl_FragCoord.xy+fract(uT)*91.)-.5)*.018;gl_FragColor=vec4(clamp(c,0.,1.)*uFade,1.);}`,{tC:i(null),tM:i(null),tB:i(null),tA:i(null),tY:i(null),tD:i(null),uC:this.uC,uE:i(1),uT:i(0),uN:Bt.uNight,uV:i(1),uSp:i(0),uFade:i(1),uR:i(new Ht)}),this.mFx=Cr("uniform sampler2D tC;uniform vec2 uR;float L(vec3 c){return dot(c,vec3(.299,.587,.114));}void main(){vec3 m=texture2D(tC,uv_).rgb;float M=L(m),a=L(texture2D(tC,uv_+vec2(-1.,-1.)*uR).rgb),b=L(texture2D(tC,uv_+vec2(1.,-1.)*uR).rgb),c=L(texture2D(tC,uv_+vec2(-1.,1.)*uR).rgb),d=L(texture2D(tC,uv_+vec2(1.,1.)*uR).rgb);float mn=min(M,min(min(a,b),min(c,d))),mx=max(M,max(max(a,b),max(c,d)));if(mx-mn<max(.04,mx*.13)){vec3 n=(texture2D(tC,uv_+vec2(uR.x,0.)).rgb+texture2D(tC,uv_-vec2(uR.x,0.)).rgb+texture2D(tC,uv_+vec2(0.,uR.y)).rgb+texture2D(tC,uv_-vec2(0.,uR.y)).rgb)*.25;gl_FragColor=vec4(clamp(m+(m-n)*.28,0.,1.),1.);return;}vec2 g=vec2(-((a+b)-(c+d)),(a+c)-(b+d));float r=max((a+b+c+d)*.03125,.0078);float q=1./(min(abs(g.x),abs(g.y))+r);g=clamp(g*q,-8.,8.)*uR;vec3 A=.5*(texture2D(tC,uv_-g*.1667).rgb+texture2D(tC,uv_+g*.1667).rgb),B=A*.5+.25*(texture2D(tC,uv_-g*.5).rgb+texture2D(tC,uv_+g*.5).rgb);float l=L(B);gl_FragColor=vec4(l<mn||l>mx?A:B,1.);}",{tC:i(null),uR:i(new Ht)})}size(t,e){this.w=t,this.h=e,this.main.setSize(t,e);let n=this.q.ao?.5:.25;this.ao.setSize(t*n|0,e*n|0),this.ao2.setSize(t*n|0,e*n|0),this.ray.setSize(t>>2,e>>2),this.mips.forEach((i,s)=>i.setSize(Math.max(2,t>>s+1),Math.max(2,e>>s+1))),this.ups.forEach((i,s)=>i.setSize(Math.max(2,t>>s+1),Math.max(2,e>>s+1))),this.ldr.setSize(t,e)}pass(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.scene,this.cam)}run(t,e){let n=this.main.depthTexture,i=this.main.texture,s=d=>d.uniforms;this.uC.value.set(t.near,t.far),this.q.ao?(s(this.mAO).tD.value=n,s(this.mAO).uP.value.set(t.projectionMatrix.elements[0],t.projectionMatrix.elements[5]),s(this.mAO).uR.value.set(1/this.w,1/this.h),this.pass(this.mAO,this.ao),s(this.mBl).tA.value=this.ao.texture,s(this.mBl).tD.value=n,s(this.mBl).uR.value.set(1/this.ao.width,1/this.ao.height),this.pass(this.mBl,this.ao2)):this.white||(this.white=1,this.r.setRenderTarget(this.ao2),this.r.setClearColor(16777215,1),this.r.clear());let a=Bt.uSun.value.clone().multiplyScalar(1e3).add(t.position).project(t),l=new k;t.getWorldDirection(l);let o=Bt.uNight.value?0:Math.max(0,l.dot(Bt.uSun.value)-.15)*.62;s(this.mRay).uS.value.set(a.x*.5+.5,a.y*.5+.5,o),s(this.mRay).tC.value=i,s(this.mRay).tD.value=n,this.pass(this.mRay,this.ray);let h=i,c=this.w,f=this.h;this.mips.forEach((d,p)=>{s(this.mDn).tC.value=h,s(this.mDn).uR.value.set(1/c,1/f),s(this.mDn).uF.value=p?0:1,this.pass(this.mDn,d),h=d.texture,c=d.width,f=d.height});for(let d=4;d>=0;d--){let p=d===4?this.mips[5]:this.ups[d+1];s(this.mUp).tC.value=p.texture,s(this.mUp).tB.value=this.mips[d].texture,s(this.mUp).uR.value.set(1/p.width,1/p.height),s(this.mUp).uK.value=1,this.pass(this.mUp,this.ups[d])}let u=s(this.mFin);u.tC.value=i,u.tM.value=this.mips[5].texture,u.tB.value=this.ups[0].texture,u.tA.value=this.ao2.texture,u.tY.value=this.ray.texture,u.tD.value=n,u.uE.value=e.exposure,u.uT.value=e.t%100,u.uSp.value=e.speed,u.uFade.value=e.fade,u.uR.value.set(1/this.w,1/this.h),this.pass(this.mFin,this.ldr),s(this.mFx).tC.value=this.ldr.texture,s(this.mFx).uR.value.set(1/this.w,1/this.h),this.pass(this.mFx,null)}},wh=class{constructor(t){this.rt=new je(4,4,{type:rn,generateMipmaps:!0,minFilter:mn}),this.cam=new nn,this.q=t,Bt.tRefl.value=this.rt.texture}size(t,e){this.rt.setSize(Math.max(8,t*this.q.mirror|0),Math.max(8,e*this.q.mirror|0)),Bt.uRefl.value.set(Bt.uRefl.value.x,1/t,1/e,0)}render(t,e,n,i){let s=n.matrixWorld.elements,a=this.cam,l=new k(-s[0],s[1],-s[2]),o=new k(s[4],-s[5],s[6]),h=new k(s[8],-s[9],s[10]);a.matrixAutoUpdate=!1,a.matrix.makeBasis(l,o,h).setPosition(s[12],2*i-s[13],s[14]),a.matrixWorld.copy(a.matrix),a.matrixWorldInverse.copy(a.matrix).invert(),a.matrixWorldAutoUpdate=!1,a.projectionMatrix.copy(n.projectionMatrix),a.projectionMatrixInverse.copy(n.projectionMatrixInverse),a.layers.set(0),a.near=n.near,a.far=n.far;let c=Bt.tRefl.value;Bt.tRefl.value=null,t.setRenderTarget(this.rt),t.setClearColor(0,1),t.clear(),t.render(e,a),Bt.tRefl.value=c}};var Pn=k;function Cn(r,t,e,n,i=!1,s=!0){let a=[],l=[],o=[],h=[],c=[],f=(g,v,_,M,w=0)=>(a.push(...g),l.push(v[0]*127,v[1]*127,v[2]*127,0),o.push(_,M,.2,n),h.push(t+w*16,e,0,0),a.length/3-1),u=r[0].length,d=r.map(g=>{let v=[0];for(let _=0;_<u;_++)v.push(v[_]+Math.hypot(g[(_+1)%u][0]-g[_][0],g[(_+1)%u][2]-g[_][2]));return v}),p=(g,v)=>{let _=new Pn(...r[g][v]),M=new Pn(...r[g][(v+1)%u]),w=new Pn(...r[g+1][v]),b=new Pn(...r[g+1][(v+1)%u]),y=M.clone().add(b).sub(_).sub(w),S=w.clone().add(b).sub(_).sub(M);return y.cross(S).normalize()},x=d[0];for(let g=0;g<r.length-1;g++)for(let v=0;v<u;v++){let _=(v+1)%u,M=p(g,v),w=M;i&&(M=p(g,(v+u-1)%u).add(M).normalize(),w=p(g,v).add(p(g,_)).normalize());let b=i?x[u]:Math.max(.5,x[v+1]-x[v]),y=i?x[v]:0,S=i?x[v+1]:b;if(Math.hypot(r[g][_][0]-r[g][v][0],r[g][_][2]-r[g][v][2])+Math.hypot(r[g+1][_][0]-r[g+1][v][0],r[g+1][_][2]-r[g+1][v][2])<.02)continue;let I=[f(r[g][v],M.toArray(),y,b),f(r[g][_],w.toArray(),S,b),f(r[g+1][_],w.toArray(),S,b),f(r[g+1][v],M.toArray(),y,b)];c.push(I[0],I[1],I[2],I[0],I[2],I[3])}if(s){let g=r[r.length-1],v=g.reduce((w,b)=>[w[0]+b[0]/u,w[1]+b[1]/u,w[2]+b[2]/u],[0,0,0]),_=f(v,[0,1,0],0,1,1),M=g.map(w=>f(w,[0,1,0],w[0],w[2],1));for(let w=0;w<u;w++)c.push(_,M[w],M[(w+1)%u])}let m=new re;return m.setAttribute("position",new Vt(a,3)),m.setAttribute("normal",new Yt(new Int8Array(l),4,!0)),m.setAttribute("aWall",new Vt(o,4)),m.setAttribute("aSt",new Yt(new Uint8Array(h),4)),m.setIndex(c),m}var zM=(r,t,e)=>[...Array(r)].map((n,i)=>{let s=-i/r*Math.PI*2,[a,l=0]=[].concat(t(i/r*Math.PI*2));return[Math.cos(s+l)*a,typeof e=="function"?e(i/r*Math.PI*2):e,Math.sin(s+l)*a]}),qe=(r,t,e,n=0,i=0)=>{let s=i?[[r,-t+i],[r,t-i],[r-i,t-i],[r-i,t],[-r+i,t],[-r+i,t-i],[-r,t-i],[-r,-t+i],[-r+i,-t+i],[-r+i,-t],[r-i,-t],[r-i,-t+i]]:[[r,-t],[r,t],[-r,t],[-r,-t]],a=Math.cos(n),l=Math.sin(n);return s.reverse().map(([o,h])=>[o*a-h*l,e,o*l+h*a])};function U0(r,t,e,n){let i=T=>{let P=t.marks[T];return P?[P[0],-P[1]]:null},s=(T,P,N,E,C=0,A=0)=>{let F=new ne(T,P);return F.position.set(N,C,E),F.rotation.y=A,F.castShadow=F.receiveShadow=!0,r.add(F),F},a=(T,P,N,E,C=0)=>{let A=new Wt({color:T,roughness:P,metalness:N});return Nt(A,F=>{F.fragmentShader=F.fragmentShader.replace("#include <emissivemap_fragment>",E?`totalEmissiveRadiance+=uNight*vec3(${E.join()})*${C.toFixed(2)}*(.8+.2*sin(gWP.y*.6+uTime*.4));`:"")},"lm"+T+(E||""))},l=a(11775654,.7,0,[.55,.3,.62],.35),o=a(9212310,.4,.8),h=a(14210768,.5,.1,[1,.8,.55],.35),c=a(13223874,.5,.2,[.9,.85,.7],.5),f;if(f=i(2)){let E=[],C=A=>A/72*590;for(let A=0;A<=72;A++){let F=C(A)/632,z=F*2.09,V=46*Math.pow(.545,F*1.05);E.push(zM(96,X=>{let K=Math.cos(3*X),W=Math.exp(-Math.pow(Math.atan2(Math.sin(X-.25),Math.cos(X-.25))/.075,2));return[V*(1+.1*K-.1*W),-z]},A===72?X=>592+40*(.5+.5*Math.cos(X-1.1)):C(A)))}s(Cn(E,3,200,632,!0,!1),e,...f),s(new $t(17,22,560,32),o,f[0],f[1],280)}if(f=i(3)){let P=(C,A)=>{let F=[],z=[[41,0],[0,41],[-41,0],[0,-41]],V=Math.min(C,41-.01);return[[41,0],[41-V,V],[-(41-V),V],[-41,0],[-(41-V),-V],[41-V,-V]].reverse().map(([K,W])=>[K,A,W])},N=C=>C<40?41:41-33.5*Math.pow((C-40)/452,.92),E=[];for(let C=0;C<=432;C+=24)E.push(P(N(C),C));s(Cn(E,3,41,492),e,...f,0,.82);for(let C of[1,-1]){let A=[],F=z=>25-(z-432)*.1;for(let z=432;z<=474;z+=14){let V=N(z),X=16+(z-432)*.17;A.push([[41,-V*.2],[41,V*.2],[X+6,V],[X,V],[X,-V],[X+6,-V]].map(([K,W])=>[K*C,z,W*C]).reverse())}s(Cn(A,3,41,492),e,...f,0,.82)}s(Cn([P(N(474),474),P(N(492),492)],3,41,492),e,...f,0,.82)}if(f=i(4)){let T=0,P=27,N=[],E=[62,52,46,40,35,30,25,20,16,12,9,7,5];E.forEach((A,F)=>{N.push(Cn([qe(P,P,T,0,4.5),qe(P,P,T+A*.86,0,4.5),qe(P+1.1,P+1.1,T+A,0,4.7)],3,66,421)),T+=A,P-=F<8?1.15:2.3}),N.push(Cn([qe(4,4,T),qe(1.4,1.4,T+22),qe(.3,.3,420.5)],3,66,421)),s(ve(N),e,...f,0,.25);let C=[];T=0,P=27,E.forEach((A,F)=>{for(let z=0;z<4;z++)for(let V of[-.55,-.2,.2,.55]){let X=new He(.5,A,1);X.translate(V*P,T+A/2,P+.4),X.rotateY(z*Math.PI/2),C.push(X)}T+=A,P-=F<8?1.15:2.3}),s(ve(C),a(11120048,.35,.7,[1,.78,.45],.35),...f,0,.25)}if(f=i(1)){let T=Nt(new Wt({roughness:.25,metalness:.35}),C=>{C.vertexShader=C.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position;`),C.fragmentShader=C.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
varying vec3 vO;`).replace("#include <map_fragment>","vec3 o=normalize(vO);float R=length(vO);vec2 g=vec2(atan(o.z,o.x)*R/2.1,asin(o.y)*R/2.1);g.x*=max(cos(asin(o.y)),.2);vec2 q=vec2(g.x+g.y*.5,g.y);vec2 f=abs(fract(q)-.5);float ln=smoothstep(.47-fwidth(q.x),.49,max(f.x,f.y));float band=smoothstep(.10,.08,abs(o.y));vec3 pk=mix(vec3(.52,.10,.17),vec3(.30,.08,.16),h21(floor(q)));diffuseColor.rgb=mix(mix(pk,vec3(.75,.72,.72),ln*.8),vec3(.05,.07,.09),band);totalEmissiveRadiance+=uNight*(mix(vec3(1.,.10,.42),vec3(.42,.16,1.),.5+.5*sin(uTime*.25+o.y*2.))*(.30+.9*step(.72,h21(floor(q)+floor(uTime*.7)))+ln*.9)+band*vec3(1.,.8,.5));")},"pearl"),P=(C,A,F)=>s(new ui(C,64,40),F,...f,A);P(25,93,T),P(22.5,272,T),P(7.5,341,T);let N=[],E=[];for(let C=0;C<3;C++){let A=C*2.0944+.4,F=new $t(4.5,4.5,286,24);F.translate(Math.cos(A)*9,143,Math.sin(A)*9),N.push(F);let z=new $t(3.5,3.5,104,18);z.translate(0,0,0);let V=new Pn(-Math.cos(A)*36,88,-Math.sin(A)*36),X=new de().setFromUnitVectors(new Pn(0,1,0),V.clone().normalize());z.applyQuaternion(X),z.translate(Math.cos(A)*32,45,Math.sin(A)*32),N.push(z);let K=new ui(6,24,16);K.translate(Math.cos(A)*50,5,Math.sin(A)*50),E.push(K)}for(let C of[140,164,188,212,236]){let A=new ui(6,24,16);A.translate(0,C,0),E.push(A)}N.push(new $t(33,36,9,48).translate(0,4.5,0)),s(ve(N),l,...f),s(ve(E),a(9056069,.3,.3,[1,.2,.5],.8),...f),s(ve([new $t(3.6,4.2,44,18).translate(0,314,0),new $t(1.4,2.4,60,12).translate(0,378,0),new $t(.5,1.1,62,8).translate(0,437,0)]),l,...f)}if(f=i(5)){let T=[Cn([qe(8.5,8.5,0),qe(8.5,8.5,52)],5,90,60),Cn([qe(7,7,52),qe(7,7,66)],5,90,66),Cn([qe(5,5,66),qe(5,5,73)],5,90,73),Cn([qe(3.2,3.2,73),qe(2.6,2.6,78)],5,90,79)],P=-.12;s(ve(T),e,f[0]+6,f[1],0,P);let N=document.createElement("canvas");N.width=N.height=256;let E=N.getContext("2d");E.fillStyle="#efe6cf",E.beginPath(),E.arc(128,128,126,0,7),E.fill(),E.strokeStyle=E.fillStyle="#1c1712",E.lineWidth=7,E.beginPath(),E.arc(128,128,120,0,7),E.stroke();for(let X=0;X<12;X++)E.save(),E.translate(128,128),E.rotate(X*Math.PI/6),E.fillRect(-4,-108,8,24),E.restore();let C=new Date,A=(C.getUTCHours()+8)%12,F=C.getUTCMinutes();for(let[X,K,W]of[[(A+F/60)*Math.PI/6,62,12],[F*Math.PI/30,96,8]])E.save(),E.translate(128,128),E.rotate(X),E.fillRect(-W/2,-K,W,K+14),E.restore();let z=new Pi(N);z.colorSpace=Ae;let V=Nt(new Wt({map:z,roughness:.5,emissive:16769704,emissiveMap:z,emissiveIntensity:0}),X=>{X.fragmentShader=X.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.85,.55)*uNight*1.6;")},"clock");for(let X=0;X<4;X++){let K=P+X*Math.PI/2,W=s(new vo(2.9,40),V,f[0]+6+Math.sin(K)*7.06,f[1]+Math.cos(K)*7.06,59.5,K)}}if(n[6]){let T=n[6].P,P=T.reduce((z,V)=>V[0]>z[0]?V:z),N=T.filter(z=>z[0]>P[0]-16),E=N.reduce((z,V)=>z+V[0],0)/N.length-5,C=N.reduce((z,V)=>z+V[1],0)/N.length,A=n[6].H;s(Cn([qe(9,9,0),qe(9,9,A+14)],5,120,A+14),e,E,-C,0,-.3);let F=new Li(12.2,19,4,1);F.rotateY(Math.PI/4),s(F,a(4161384,.55,.25,[.35,1,.65],.55),E,-C,A+14+9.5,-.3),s(new $t(.1,.7,7,8),o,E,-C,A+14+21)}(f=i(8))&&(s(Cn([qe(9,9,0),qe(9,9,34)],5,77,34),e,...f,0,.3),s(Cn([qe(6,6,34),qe(5.5,5.5,52)],5,77,52),e,...f,0,.3),s(new $t(.25,3.6,54,12),a(13081148,.3,.9,[1,.7,.25],.7),f[0],f[1],79));let u=T=>{let P=0,N=0;T.forEach((j,rt)=>{let ut=T[(rt+1)%T.length],ht=Math.hypot(ut[0]-j[0],ut[1]-j[1]);ht>N&&(N=ht,P=rt)});let E=T[P],C=T[(P+1)%T.length],A=[(C[0]-E[0])/N,(C[1]-E[1])/N],F=T.map(j=>(j[0]-E[0])*A[0]+(j[1]-E[1])*A[1]),z=T.map(j=>-(j[0]-E[0])*A[1]+(j[1]-E[1])*A[0]),V=Math.min(...F),X=Math.max(...F),K=Math.min(...z),W=Math.max(...z);return{at:(j,rt)=>{let ut=V+(X-V)*j,ht=K+(W-K)*rt;return[E[0]+A[0]*ut-A[1]*ht,-(E[1]+A[1]*ut+A[0]*ht)]},W:X-V,D:W-K,ry:Math.atan2(A[1],A[0])}},d=(T,P,N=1)=>{let E=T.reduce((C,A)=>[C[0]+A[0]/T.length,C[1]+A[1]/T.length],[0,0]);return T.map(C=>[E[0]+(C[0]-E[0])*N,P,-(E[1]+(C[1]-E[1])*N)])},p=(T,P,N,E,C,A=N)=>Cn([d(T,P),d(T,N)],E,C,A),x=(T,P,N,E,C,A,F,z,V,X,K=1)=>s(Cn([qe(N,E,C),qe(N*K,E*K,A)],z,V,X),e,T,P,0,F),m=(T,P,N,E,C,A,F,z)=>s(new He(E,C,A),z,T,P,N??0,F),g=(T,P=.7,N=0)=>a(T,P,N),v=(T,P,N,E,C,A,F,z)=>s(new He(C,E-N,A),z,T,P,(N+E)/2,F),_=g(13221282),M=g(12169892),w=g(5078892,.6,.2),b=g(3816770,.75),y=a(15000284,.55,0,[1,.9,.7],.3),S=a(13212216,.3,.85,[1,.72,.25],.55),I=(()=>{let T=new ze({color:2373180,roughness:.08,metalness:.1});return Nt(T,P=>{P.fragmentShader=P.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=vec3(1.,.82,.55)*uNight*.5*step(.5,h21(floor(vec2(gWP.x+gWP.z,gWP.y)*.35)));")},"lmglass")})(),R;if(R=n[10]){let T=u(R.P),P=R.H,N=null;for(let[F,z]of[[.5,0],[.5,1],[0,.5],[1,.5]]){let V=T.at(F,z);(!N||V[0]>N[0])&&(N=V)}let E=T.at(.5,.5),C=N[0]+(E[0]-N[0])*.26,A=N[1]+(E[1]-N[1])*.26;x(C,A,13,13,P-1,P+7,T.ry,5,60,P+7),s(new $t(9.6,10.2,8,40),_,C,A,P+10.5);for(let F=0;F<16;F++){let z=F/16*6.283;s(new $t(.55,.6,7.4,10),_,C+Math.cos(z)*10.6,A+Math.sin(z)*10.6,P+10.6)}s(new $t(11.6,11.6,.9,40),_,C,A,P+14.7),s(new ui(9.7,40,20,0,6.3,0,1.571).scale(1,1.02,1),g(9210496,.65),C,A,P+15),s(new $t(1.3,1.6,3.4,12),_,C,A,P+26),s(new Li(1.7,2.4,12),_,C,A,P+28.8),s(new $t(.08,.1,9,6),o,C,A,P+34)}if(R=n[11]){let T=u(R.P),P=T.at(.5,.5),N=T.W/2,E=T.D/2;for(let[C,A,F,z]of[[1,1,0,12],[.8,.84,12,52],[.6,.7,52,62],[.46,.56,62,71],[.32,.42,71,78],[.18,.28,78,84]])x(P[0],P[1],N*C,E*A,F,z,T.ry,9,178,200);s(new $t(.12,.3,16,8),o,P[0],P[1],91)}if(R=n[12]){let T=u(R.P),P=T.at(.5,.5),N=Math.min(T.W,T.D)/2;for(let[E,C,A]of[[1,0,5.5],[.93,5.5,11],[.86,11,15]])v(P[0],P[1],C,A,N*2*E,N*2*E,T.ry,_);s(new $t(N*.62,N*.6,9,64),M,P[0],P[1],19.5),s(new $t(N*.8,N*.66,3.6,64),_,P[0],P[1],25.4),s(new $t(N*.8,N*.8,1.6,64),_,P[0],P[1],28),s(new ui(N*.42,40,12,0,6.3,0,1.2).scale(1,.28,1),I,P[0],P[1],26.6);for(let E=0;E<4;E++){let C=T.ry+E*Math.PI/2;s(new yo(7.4,1.35,10,30,Math.PI),_,P[0]+Math.sin(C)*N*.77,P[1]+Math.cos(C)*N*.77,28).rotation.set(0,C,0);let F=s(new He(16,11,.6),I,P[0]+Math.sin(C)*N*1.003,P[1]+Math.cos(C)*N*1.003,5.6);F.rotation.y=C}}if(R=n[13]){let T=u(R.P),P=T.at(.5,.5),N=T.W*.8,E=T.D*.78;v(P[0],P[1],0,18,N*.84,E*.8,T.ry,I),v(P[0],P[1],0,1.6,N,E,T.ry,M),v(P[0],P[1],18,26,N*.52,E*.72,T.ry,y);for(let z of[-1,1])for(let V of[-1,1]){let X=z*N*.33,K=V*E*.3,W=Math.cos(T.ry),j=Math.sin(T.ry);v(P[0]+X*W+K*j,P[1]-X*j+K*W,0,34,7,7,T.ry,y)}let C=24,A=new He(N*1.06,3.2,E*.96,C,1,1),F=A.attributes.position;for(let z=0;z<F.count;z++){let V=F.getX(z)/(N*.53);F.setY(z,F.getY(z)*(1-.55*Math.abs(V))+9.5*V*V)}A.computeVertexNormals(),s(A,y,P[0],P[1],31,T.ry)}if(R=n[14]){let T=u(R.P),P=R.H;for(let[N,E]of[[.2,.2],[.8,.2],[.2,.8],[.8,.8]]){let C=T.at(N,E),A=Math.min(T.W,T.D)*.4;v(C[0],C[1],P-1,P+5,A*.3,A*.3,T.ry,y),s(new $t(A*.74,A*.22,4.6,4).rotateY(Math.PI/4),y,C[0],C[1],P+6.6,T.ry)}}if(R=n[15]){let T=R.P.reduce((V,X)=>X[0]-X[1]<V[0]-V[1]?X:V),P=R.P.reduce((V,X)=>[V[0]+X[0]/R.P.length,V[1]+X[1]/R.P.length],[0,0]),N=Math.hypot(P[0]-T[0],P[1]-T[1]),E=T[0]+(P[0]-T[0])/N*9,C=-(T[1]+(P[1]-T[1])/N*9),A=a(14929818,.7,0,[1,.75,.35],.5),F=R.H,z=8;for(let V of[8.5,7,6,5]){s(new $t(z*.62,z*.62,V,12),A,E,C,F+V/2);for(let X=0;X<12;X++){let K=X/12*6.283;s(new $t(.34,.38,V,8),A,E+Math.cos(K)*z*.92,C+Math.sin(K)*z*.92,F+V/2)}s(new $t(z*1.05,z*1.05,.7,12),A,E,C,F+V),F+=V,z*=.78}s(new Li(z*.9,5,12),A,E,C,F+2.8),s(new $t(.06,.15,6,6),o,E,C,F+8)}if(R=n[17]){let T=u(R.P),P=T.at(.5,.5),N=T.W/2,E=T.D/2;for(let[C,A,F]of[[1,.55,40],[.8,.75,50],[.62,.92,60],[.46,.98,69],[.26,.8,77]])x(P[0],P[1],N*C,E*A,0,F,T.ry,9,178,200)}if(R=n[18]){let T=R.P.reduce((F,z)=>z[0]+z[1]*-1>F[0]+F[1]*-1?z:F),P=R.P.reduce((F,z)=>[F[0]+z[0]/R.P.length,F[1]+z[1]/R.P.length],[0,0]),N=Math.hypot(P[0]-T[0],P[1]-T[1]),E=T[0]+(P[0]-T[0])/N*11,C=-(T[1]+(P[1]-T[1])/N*11),A=u(R.P).ry;x(E,C,7.5,7.5,R.H-1,R.H+11,A,5,60,70),x(E,C,5,5,R.H+11,R.H+17,A,5,60,70),s(new ui(4.6,24,14,0,6.3,0,1.6).scale(1,1.25,1),w,E,C,R.H+17),s(new $t(.9,1.2,3,10),w,E,C,R.H+24),s(new Li(.6,5,8),w,E,C,R.H+28)}if(R=n[19]){s(p(R.P,0,26,4,90,26),e,0,0);let T=u(R.P),P=T.at(.5,.5),N=T.ry,E=21;x(P[0],P[1],E,E,0,146,N,3,200,285),x(P[0],P[1],E*.94,E*.94,146,236,N+Math.PI/4,3,200,285,.97);for(let C=0;C<4;C++){let A=new re,F=C*Math.PI/2,z=49,V=E*.9,X=[[-V,0,V],[V,0,V],[1.2,z,2.4],[-1.2,z,2.4],[-V*.55,0,V*.72],[V*.55,0,V*.72]].map(([W,j,rt])=>[W*Math.cos(F)+rt*Math.sin(F),j,-W*Math.sin(F)+rt*Math.cos(F)]),K=[];for(let W of[[0,1,2],[0,2,3],[1,0,4],[1,4,5],[1,5,2],[4,0,3],[5,4,3],[5,3,2]])for(let j of W)K.push(...X[j]);A.setAttribute("position",new Vt(K,3)),A.computeVertexNormals(),s(A,o,P[0],P[1],236,N+Math.PI/4)}s(new $t(.3,.8,14,8),o,P[0],P[1],285)}if(R=n[21]){s(p(R.P,0,48,4,31,48),e,0,0);let T=u(R.P),P=T.at(.62,.5),N=Math.min(23,T.D*.26);s(Cn([qe(N*1.25,N*.72,0),qe(N*1.25,N*.72,205),qe(N*1,N*.55,246)],3,66,333),e,P[0],P[1],0,T.ry);for(let E of[-1,1]){let C=P[0]+Math.cos(T.ry)*E*N*.62,A=P[1]-Math.sin(T.ry)*E*N*.62;s(new $t(.5,1.7,90,12),o,C,A,288),s(new $t(2.6,2.6,26,16),o,C,A,246)}}if(R=n[22]){let T=u(R.P),P=T.at(0,.5),N=T.at(1,.5),E=P[0]>N[0]?0:1;for(let C of[.22,.78]){let A=T.at(E?.95:.05,C);x(A[0],A[1],4.6,4.6,0,33,T.ry,9,60,200);for(let[F,z]of[[-1,-1],[1,-1],[1,1],[-1,1]])s(new Li(1,7,6),M,A[0]+(F*Math.cos(T.ry)+z*Math.sin(T.ry))*4.1,A[1]+(-F*Math.sin(T.ry)+z*Math.cos(T.ry))*4.1,36);s(new Li(4.5,27,8),b,A[0],A[1],46.5)}}if(R=n[23]){let T=u(R.P),P=T.at(.5,.5),N=T.W/2,E=T.D/2;x(P[0],P[1],N,E,0,48,T.ry,5,60,90),x(P[0],P[1],N*.8,E*.86,48,60,T.ry,5,60,90);let C=new $t(.5,1,7,4,5).rotateY(Math.PI/4),A=C.attributes.position;for(let F=0;F<A.count;F++){let z=(A.getY(F)+3.5)/7,V=1.35*(.42+.58*(1-z)**1.7)/(1-.5*z);A.setX(F,A.getX(F)*N*.86*V),A.setZ(F,A.getZ(F)*E*.92*V)}C.computeVertexNormals(),s(C,g(3108732,.4,.15),P[0],P[1],63,T.ry)}if(R=n[24]){let T=u(R.P),P=[[0,0],[1,0],[0,1],[1,1]].map(([F,z])=>T.at(F,z)).sort((F,z)=>F[0]-z[0])[0],N=T.at(.5,.5),E=Math.hypot(N[0]-P[0],N[1]-P[1]),C=P[0]+(N[0]-P[0])/E*7,A=P[1]+(N[1]-P[1])/E*7;x(C,A,4.4,4.4,0,40,T.ry,9,60,200);for(let[F,z]of[[-1,-1],[1,-1],[1,1],[-1,1]])v(C+(F*Math.cos(T.ry)+z*Math.sin(T.ry))*3.9,A+(-F*Math.sin(T.ry)+z*Math.cos(T.ry))*3.9,40,43.5,1.3,1.3,T.ry,M)}{let N=0,E=6.2;for(let C=0;C<5;C++){x(-3186,578,E,E,N,N+6.2,.1,8,200,60);let A=new $t(E*.72,E*1.95,1.8,4).rotateY(Math.PI/4);s(A,S,-3186,578,N+6.8,.1),N+=7,E*=.9}s(new Li(E*.9,13,16),S,-3186,578,N+7)}let U=(T,P,N,E)=>{let C=N.clone().sub(P),A=C.length(),F=new de().setFromUnitVectors(new Pn(0,1,0),C.normalize()),z=new He(E,A,E);z.applyQuaternion(F),z.translate((P.x+N.x)/2,(P.y+N.y)/2,(P.z+N.z)/2),T.push(z)};{let T=new Pn(1133,0,-1601),P=new Pn(1161,0,-1706),N=P.clone().sub(T),E=N.length();N.normalize();let C=new Pn(-N.z,0,N.x),A=[];for(let F of[-1,1])for(let[z,V]of[[0,.5],[.5,1]]){let K=j=>T.clone().addScaledVector(N,E*(z+(V-z)*j/8)).addScaledVector(C,F*6.6).setY(1.6),W=j=>K(j).setY(1.6+8.4*Math.sin(Math.PI*Math.min(1,Math.max(0,j/8)))**.62);for(let j=0;j<8;j++)U(A,K(j),K(j+1),.55),U(A,W(j),W(j+1),.6),j&&U(A,K(j),W(j),.34),j>0&&j<7&&U(A,j<8/2?W(j):K(j),j<8/2?K(j+1):W(j+1),.26),F===1&&j>1&&j<7&&U(A,W(j),W(j).addScaledVector(C,-13.2),.34)}s(ve(A),a(7305856,.5,.5,[.35,.55,1],.6),0,0)}let O=(T,P,N,E,C,A)=>{let F=new Pn(T[0],0,-T[1]),z=new Pn(P[0],0,-P[1]),V=z.clone().sub(F),X=V.length();V.normalize();let K=new Pn(-V.z,0,V.x),W=[],j=[];for(let ut of N){let ht=F.clone().addScaledVector(V,X*ut),Ct=(gt,at)=>ht.clone().addScaledVector(K,gt).setY(at);for(let gt of[-1,1]){U(W,Ct(gt*C*.8,0),Ct(gt*C,A),6),U(W,Ct(gt*C,A),Ct(gt*C*.42,E),4.6);for(let at=1;at<=11;at++)for(let Gt of[-1,1]){let Xt=at/11.5*X*(ut<.5?Gt<0?ut:.5-ut:Gt>0?1-ut:ut-.5)*.98;U(j,Ct(gt*C*.45,E-8-(11-at)*3),Ct(gt*(C-1.5),A+1).addScaledVector(V,Gt*Xt),.3)}}U(W,Ct(-C,A-4),Ct(C,A-4),4),U(W,Ct(-C*.5,E*.86),Ct(C*.5,E*.86),3.4)}s(ve(W),h,0,0);let rt=s(ve(j),c,0,0);rt.castShadow=!1};O([2230,-2384],[2971,-2695],[.215,.785],150,17,46),O([6110,3275],[6681,2752],[.1,.9],200,18,46);{let T=new Pn(138,0,4003),P=new Pn(379,0,4705),N=P.clone().sub(T),E=N.length();N.normalize();let C=new Pn(-N.z,0,N.x),A=[],F=[],z=34,V=(X,K)=>{let W=X/z,j=Math.sin(Math.PI*W);return T.clone().addScaledVector(N,E*(.1+.8*W)).addScaledVector(C,K*(24-12*j)).setY(4+104*Math.pow(j,.92))};for(let X of[-1,1])for(let K=0;K<z;K++){U(A,V(K,X),V(K+1,X),4.2);let W=V(K,X);W.y>50&&K%1===0&&U(F,W,T.clone().addScaledVector(N,E*(.1+.8*K/z)).addScaledVector(C,X*13.5).setY(46),.32),X>0&&W.y>56&&K%2===0&&U(A,W,V(K,-1),2.2)}s(ve(A),h,0,0),s(ve(F),c,0,0)}}var Ce=k,Pr=new Ce(1,0,0),Wo=new Ce(0,1,0),Cs=new de,In=new de,rs=new Ce,Sh=new Ce,qo=new Ce,F0={bike:{paint:742744,R:.345,sit:[1.008,-.185],up:[1.1,-.02],grip:[.263,.348,-.042],bar:[.115,.005,-.04],palm:-.42,bend:.36,far:[.03,1,-.14],rise:.11},ebike:{paint:14275264,R:.232,sit:[.842,-.205],up:[.842,-.205],grip:[.274,.236,-.124],bar:[.135,-.002,-.043],palm:-.3,bend:.13,far:[.06,.82,-.16],rise:.17,foot:[.092,.409,.155]}},Th=class{constructor(t,e,n,i){this.root=new Je,this.lean=new Je,this.pitch=new Je,this.root.add(this.lean),this.lean.add(this.pitch),t.add(this.root),this.body=e.scene,this.pitch.add(this.body),this.lights=[],this.veh={};for(let[a,l]of[["bike",n],["ebike",i]]){let o=l.scene,h=u=>o.getObjectByName(u)||null,c=this.veh[a]={fit:F0[a],bike:o,steer:h("bike_steer"),wf:h("wheel_front"),wr:h("wheel_rear"),crank:h("crank"),pa:h("pedal_a"),pb:h("pedal_b")},f=null;c.steer.updateMatrixWorld(),c.steer.attach(c.wf),this.pitch.add(o),o.traverse(u=>{if(!u.isMesh)return;u.castShadow=u.receiveShadow=!0,u.layers.set(1),u.layers.enable(0);let d=u.material;if(d.name=d.name.replace(/\.\d+$/,""),d.name==="paint"){let p=new ze({color:F0[a].paint,roughness:.35,metalness:a==="bike"?.35:.05,clearcoat:1,clearcoatRoughness:.06,name:"paint"});u.material=f||=Nt(p,null,"pt")}else if(!d.userData.l){d.userData.l=1;let p=d.name==="taillight"?"vec3(6.,.12,.06)*(.12+uNight)":d.name==="headlight"?"vec3(6.,5.6,4.6)*(.05+uNight)":d.name==="screen"?"vec3(.10,.42,.50)*(.5+uNight)":d.name==="reflector"?"vec3(.9,.25,.02)*uNight*.4":null;Nt(d,p&&(x=>{x.fragmentShader=x.fragmentShader.replace("#include <emissivemap_fragment>",`totalEmissiveRadiance+=${p};`)}),"bk"+d.name),d.name==="steel"&&(d.roughness=.3)}})}this.use("bike"),this.body.traverse(a=>{a.isBone&&((this.B||={})[a.name]=a),a.isMesh&&(a.castShadow=a.receiveShadow=!0,a.frustumCulled=!1,a.layers.set(1),a.layers.enable(0),a.material=BM(a.material))}),this.body.updateMatrixWorld(!0),this.rest={},this.restM={};for(let a in this.B){let l=this.B[a];this.restM[a]=l.matrixWorld.clone(),this.rest[a]={q:l.quaternion.clone(),p:l.position.clone(),w:l.getWorldQuaternion(new de)}}let s=a=>this.B[a].getWorldPosition(new Ce);this.len={};for(let a of["l","r"])this.len[a]={a:[s("upperarm_"+a).distanceTo(s("lowerarm_"+a)),s("lowerarm_"+a).distanceTo(s("hand_"+a))],g:[s("thigh_"+a).distanceTo(s("calf_"+a)),s("calf_"+a).distanceTo(s("foot_"+a))]};this.sp=this.pitch,this.free=new Qe,this.scene=t,this.pel0=s("pelvis"),this.ck=0,this.stand=0,this.t=0}use(t){let e=this.veh[t];Object.assign(this,e),this.kind=t;for(let n in this.veh)this.veh[n].bike.visible=n===t}rot(t,e,n){let i=this.B[t];i.parent.getWorldQuaternion(In),this.inv.copy(this.pitchQ).invert(),In.premultiply(this.inv),Cs.setFromAxisAngle(e,n);let s=In.clone().multiply(i.quaternion).premultiply(Cs);i.quaternion.copy(In.invert().multiply(s)),i.updateMatrixWorld(!0)}pos(t,e){return this.sp.worldToLocal(this.B[t].getWorldPosition(e))}aim(t,e,n){this.pos(t,rs),this.pos(e,Sh),Sh.sub(rs).normalize(),qo.copy(n).sub(rs).normalize();let i=new de().setFromUnitVectors(Sh,qo),s=this.B[t];s.parent.getWorldQuaternion(In),this.inv.copy(this.pitchQ).invert(),In.premultiply(this.inv);let a=In.clone().multiply(s.quaternion).premultiply(i);s.quaternion.copy(In.invert().multiply(a)),s.updateMatrixWorld(!0)}limb(t,e,n,i,s,[a,l]){let o=this.pos(t,new Ce),h=i.clone().sub(o),c=h.length(),f=(a+l)*.998;c>f&&(h.multiplyScalar(f/c),c=f);let u=h.clone().normalize(),d=Et((a*a+c*c-l*l)/(2*a*c),-1,1),p=s.clone().addScaledVector(u,-s.dot(u)).normalize(),x=o.clone().addScaledVector(u,a*d).addScaledVector(p,a*Math.sqrt(1-d*d));this.aim(t,e,x),this.aim(e,n,o.add(h))}world(t,e,n,i=0){let s=this.B[t];s.parent.getWorldQuaternion(In),this.inv.copy(this.pitchQ).invert(),In.premultiply(this.inv);let a=this.rest[e].w.clone().premultiply(Cs.setFromAxisAngle(Pr,n)).premultiply(new de().setFromAxisAngle(Wo,i));s.quaternion.copy(In.invert().multiply(a)),s.updateMatrixWorld(!0)}setClips(t){this.cl=t;let e=[...t.names].sort((n,i)=>this.depth(n)-this.depth(i));this.order=e;for(let n of["walk","getup","idle"])t[n].Q=t[n].q.map(i=>Object.fromEntries(i.map((s,a)=>[t.names[a],new de(...s)])))}depth(t){let e=0,n=this.B[t];for(;n.parent;)e++,n=n.parent;return e}sample(t,e,n,i){let s=this.cl[t],a=s.Q.length;e=i?(e%1+1)%1*a:Et(e,0,1)*(a-1);let l=Math.floor(e)%a,o=i?(l+1)%a:Math.min(a-1,l+1),h=e%1,c=new de().setFromAxisAngle(Wo,n.yaw),f={};for(let d of this.order)f[d]=s.Q[l][d].clone().slerp(s.Q[o][d],h).premultiply(c).multiply(this.rest[d].w);let u=new Ce(...s.p[l]).lerp(new Ce(...s.p[o]),h).applyQuaternion(c);return{Q:f,p:u.add(qo.set(n.x,n.y,n.z))}}grab(){let t={};for(let e of this.order)t[e]=this.B[e].getWorldQuaternion(new de);return{Q:t,p:this.B.pelvis.getWorldPosition(new Ce)}}mix(t,e,n){let i={};for(let s of this.order)i[s]=t.Q[s].clone().slerp(e.Q[s],n);return{Q:i,p:t.p.clone().lerp(e.p,n)}}apply(t){for(let n in this.rest)this.B[n].quaternion.copy(this.rest[n].q),this.B[n].position.copy(this.rest[n].p);this.body.updateMatrixWorld(!0);let e=this.B.pelvis;e.position.copy(e.parent.worldToLocal(rs.copy(t.p)));for(let n of this.order){let i=this.B[n];i.parent.getWorldQuaternion(In),i.quaternion.copy(In.invert().multiply(t.Q[n])),i.updateMatrixWorld(!0)}}handTo(t,e,n){let i=t==="l"?1:-1,s=this.B["hand_"+t].getWorldPosition(new Ce);this.limb("upperarm_"+t,"lowerarm_"+t,"hand_"+t,s.lerp(e,n),new Ce(-.2,-1,-.2).add(rs.set(Math.cos(this.ayaw)*i*.5,0,-Math.sin(this.ayaw)*i*.5)),this.len[t].a)}off(t){t&&this.sp!==this.free?(this.scene.add(this.body),this.body.position.set(0,0,0),this.body.rotation.set(0,0,0),this.sp=this.free):!t&&this.sp!==this.pitch&&(this.pitch.add(this.body),this.sp=this.pitch)}hold(t,e,n,i,s,a=1){if(!this.hf){this.hf={};for(let p of["l","r"]){let x=b=>new Ce().setFromMatrixPosition(this.restM[b+"_"+p]),m=x("hand"),g=x("pinky_01").sub(x("index_01")).normalize(),v=x("middle_01").sub(m),_=v.clone().addScaledVector(g,-v.dot(g)).normalize(),M=new Ce().crossVectors(g,_),w=Math.sign(M.y);this.hf[p]={K:g,F:_,U:M,sg:w,c:new Ce().addScaledVector(_,.079).addScaledVector(M,-.039*w).addScaledVector(g,v.dot(g)+.012)}}}let l=this.hf[t],o=n.clone().normalize(),h=i.clone().addScaledVector(o,-i.dot(o)).normalize(),c=new Ce().crossVectors(o,h),f=new de().setFromRotationMatrix(new Rt().makeBasis(o,h,c).multiply(new Rt().makeBasis(l.K,l.F,l.U).transpose())),u=e.clone().sub(l.c.clone().applyQuaternion(f));a<1&&u.lerpVectors(this.pos("hand_"+t,new Ce),u,a),this.limb("upperarm_"+t,"lowerarm_"+t,"hand_"+t,u,s,this.len[t].a);let d=this.B["hand_"+t];d.parent.getWorldQuaternion(In),this.inv.copy(this.pitchQ).invert(),In.premultiply(this.inv),d.quaternion.slerp(In.invert().multiply(f).multiply(this.rest["hand_"+t].w),a),d.updateMatrixWorld(!0)}onFoot(t,e){let n=e.av,i=e.mode,s=()=>{let o=this.sample("walk",n.ph,n,!0),h=this.sample("idle",0,n);return this.mix(h,o,Et(Math.abs(n.v)/.55,0,1))};this.ayaw=n.yaw;let a,l=0;if(i!==this.pm&&(this.from=this.last||this.grab(),this.pm=i),i==="fall"){let o=this.sample("getup",0,n),h=ss(0,.62,e.mt);a=this.mix(this.from,o,h),a.p.y+=Math.sin(Math.PI*Et(e.mt/.62,0,1))*.16+(e.mt>.62?Math.exp(-(e.mt-.62)*9)*Math.abs(Math.sin((e.mt-.62)*16))*.05:0)}else if(i==="getup")a=this.sample("getup",e.mt/e.w.getupTime,n);else if(i==="fetch"){if(a=this.mix(this.from,s(),ss(0,.3,e.mt)),e.lifting!==void 0){let o=e.lifting,h=ss(0,.4,o)*(1-ss(.5,1.25,o));a.p.y-=h*.2;for(let[c,f]of[["spine_01",.28],["spine_02",.3],["spine_03",.25],["neck_01",.1],["pelvis",.35]]){Cs.setFromAxisAngle(rs.set(Math.cos(n.yaw),0,-Math.sin(n.yaw)),h*f*1.3);for(let u of c==="pelvis"?["pelvis"]:[c])a.Q[u].premultiply(Cs)}l=ss(.1,.45,o)}}else if(i==="walk"){a=s(),l=1;for(let o of["spine_02","spine_03"])a.Q[o].premultiply(Cs.setFromAxisAngle(Wo,-.14))}else{let o=this.ride0,h=s(),c=ss(0,.8,e.mt),f=i==="mount"?c:1-c;a=this.mix(h,o,f),a.p.y+=Math.sin(Math.PI*f)*.13;let u=Math.sin(Math.PI*f)*1.15;Cs.setFromAxisAngle(rs.set(Math.sin(e.yaw),0,Math.cos(e.yaw)),-u);let d=(e.bs||1)>0?"r":"l";d==="l"&&Cs.invert();for(let p of["thigh_","calf_","foot_"])a.Q[p+d].premultiply(Cs);l=1}if(this.off(!0),this.free.updateMatrixWorld(!0),this.pitchQ=new de,this.inv=new de,this.apply(a),this.last={Q:a.Q,p:a.p.clone()},l>0){this.steer.updateWorldMatrix(!0,!1);let o=e.bs||1,h=o>0?"l":"r",c=o>0?"r":"l",f=this.steer.getWorldQuaternion(new de),u=m=>this.steer.localToWorld(new Ce(this.fit.grip[0]*m,this.fit.grip[1],this.fit.grip[2])),d=m=>new Ce(this.fit.bar[0]*m,this.fit.bar[1],this.fit.bar[2]).applyQuaternion(f),p=new Ce(0,this.fit.palm,1).applyQuaternion(f),x=m=>new Ce(-.2,-1,-.2).add(rs.set(Math.cos(this.ayaw)*m*.5,0,-Math.sin(this.ayaw)*m*.5));this.hold(h,u(o),d(o),p,x(o),l),i==="walk"||i==="fetch"?this.handTo(c,this.pitch.localToWorld(new Ce(...this.fit.far)),l):this.hold(c,u(-o),d(-o),p,x(-o),l)}}pose(t,e){let n=e.b&&e.b.mode!=="ride"&&this.cl;n||(this.off(!1),this.pm=this.last=null),this.t+=t,this.root.position.set(e.x,e.y,e.z),this.root.rotation.y=e.yaw,this.lean.rotation.z=e.lean,this.pitch.rotation.x=-e.pitch;let i=this.fit,s=i.R,a=!this.crank;this.wf.rotation.x+=e.v*t/s,this.wr.rotation.x+=e.v*t/s,e.pedal&&(this.ck+=t*Et(e.v/3.6*3.6,1.5,9.6)*.92),a?e={...e,pedal:!1,sprint:!1,tuck:0,hop:0}:this.crank.rotation.x=this.ck,this.steer.rotation.set(0,0,0),this.steer.rotateOnAxis(rs.set(0,.957,-.29).normalize(),-e.steer*1),this.stand=_e(this.stand,e.sprint||e.air||e.hop>0?1:0,6,t);let l=this.stand,o=Sh.set(0,.285,0).clone(),h=Math.cos(this.ck),c=Math.sin(this.ck),f=(_,M)=>new Ce(_*.118,.285+M*h*.17,M*c*.17),u=f(-1,-1),d=f(1,1);if(a||(this.pa.position.copy(u),this.pb.position.copy(d)),this.root.position.y+=Math.sin(Math.min(1.5,Math.abs(e.lean)))**4*i.rise,n&&e.b.mode!=="mount"&&e.b.mode!=="dismount"){this.root.updateMatrixWorld(!0),this.onFoot(t,e.b);return}n&&this.off(!1);for(let _ in this.rest){let M=this.B[_];M.quaternion.copy(this.rest[_].q),M.position.copy(this.rest[_].p)}let p=Math.sin(this.ck*2)*.008*(e.pedal?1:0),x=Math.sin(this.ck)*(e.pedal?Re(.008,.045,l):0),m=e.hop>0?e.hop*.16:e.air?.06:0;this.body.position.set(x*.6,Re(i.sit[0],i.up[0],l)-this.pel0.y+p-m-e.bump*.5,Re(i.sit[1],i.up[1],l)-this.pel0.z-m*.8),this.root.updateMatrixWorld(!0),this.pitchQ=this.pitch.getWorldQuaternion(new de),this.inv=new de;let g=Re(i.bend,i.bend+.26,l)+e.tuck*.26+m,v=Math.sin(this.t*2.2)*.008;this.rot("pelvis",Pr,g*.55),this.rot("pelvis",qo.set(0,0,1),x*.9),this.rot("spine_01",Pr,g*.2),this.rot("spine_02",Pr,g*.3+v),this.rot("spine_03",Pr,g*.3),this.rot("spine_02",Wo,-e.steer*.35-x*.8),this.rot("neck_01",Pr,-g*.62-.02),this.rot("head",Pr,-g*.55+.03),this.rot("head",Wo,Et(e.look-e.steer*1.1,-.9,.9)),this.rot("head",qo.set(0,0,1),-e.lean*.55);for(let[_,M,w]of[["l",1,d],["r",-1,u]]){let b=w.y-.285,y=Et(-.2+b*1.4*(e.pedal?1:.3),-.6,.3),S=a?new Ce(M*i.foot[0],i.foot[1],i.foot[2]):w.clone().add(rs.set(M*-.006,.092+.02*Math.max(0,b)*5,-.105));this.limb("thigh_"+_,"calf_"+_,"foot_"+_,S,a?new Ce(M*.16,.8,1):new Ce(M*.1,.25,1),this.len[_].g),this.world("foot_"+_,"foot_"+_,a?0:.12+y*.5,M*(a?.14:.06));let I=this.pitch.worldToLocal(this.steer.localToWorld(new Ce(M*i.grip[0],i.grip[1],i.grip[2]))),R=this.steer.quaternion;this.hold(_,I,new Ce(M*i.bar[0],i.bar[1],i.bar[2]).applyQuaternion(R),new Ce(0,i.palm,1).applyQuaternion(R),new Ce(M*.42,-.9,-.25))}n&&(this.ride0=this.grab(),this.onFoot(t,e.b))}},bd=new Map;function BM(r){if(bd.has(r))return bd.get(r);let t=r.name,e=/body/i.test(t),n=/suit|bag|strap|padding/i.test(t),i=/short|hair/i.test(t),s=new ze({map:r.map,normalMap:r.normalMap,color:r.color,roughness:e?.52:n?.88:i?.5:/helmet/.test(t)||/reflective/.test(t)?.3:/shoes/.test(t)?.6:r.roughness,metalness:/steel/.test(t)?.9:0,vertexColors:r.vertexColors,name:t});i&&(s.alphaTest=.35,s.side=ae,s.color.setScalar(.35)),n&&(s.sheen=.4,s.sheenRoughness=.65,s.sheenColor=new Ut(.45,.45,.45)),/helmet/.test(t)&&(s.clearcoat=.6,s.clearcoatRoughness=.12),r.normalMap&&s.normalScale.set(1.35,1.35),/bag/.test(t)&&s.color.setRGB(.33,.17,.035);let a=/bag/.test(t)?1:/suit/.test(t)?2:/strap/.test(t)?3:0;return Nt(s,l=>{l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vR;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vR=position;`),l.fragmentShader=l.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
varying vec3 vR;`),a&&(l.fragmentShader=l.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      {float px=length(fwidth(vR));vec3 q=vR*${a===1?"1500.":a===3?"1900.":"2300."};float k=smoothstep(.0021,.0006,px);float h1=sin(q.x+q.z)*sin(q.y),h2=sin(q.y*1.02+q.z*.7+q.x*.3);normal=normalize(normal+k*${a===1?".16":".09"}*vec3(h1,h2,0.));diffuseColor.rgb*=1.-k*.14*(.5+.5*h1*h2);
      float fz=fbm(vR.xy*vec2(38.,30.)+vR.z*21.);diffuseColor.rgb*=.86+.28*fz;${a===1?"float se=min(abs(fract(vR.y*9.5+.2)-.5),1.);":""}}`)),a===2&&(l.fragmentShader=l.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
if(sampledDiffuseColor.b>sampledDiffuseColor.r*1.12){float L=dot(sampledDiffuseColor.rgb,vec3(.3,.55,.15));diffuseColor.rgb*=.52*pow(L*5.+.12,-.42);}`)),l.fragmentShader=l.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
#ifdef USE_COLOR
reflectedLight.indirectDiffuse*=mix(.45,1.,vColor.r);reflectedLight.indirectSpecular*=vColor.r;
#endif
`+(e?`#if NUM_DIR_LIGHTS > 0
{float nl=dot(gWN,uSun);reflectedLight.directDiffuse+=directLight.color*diffuseColor.rgb*vec3(.09,.024,.013)*smoothstep(-.45,.35,nl)*(1.-smoothstep(.2,.9,nl));}
#endif`:"")),e&&(l.fragmentShader=l.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor=roughness*(.85+.3*vn(vR.xy*900.));diffuseColor.rgb*=vec3(.95,.90,.88);")),t==="Human.shoes06"&&(l.fragmentShader=l.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.33))),diffuseColor.rgb,.2)*.8+.004;`))},"ch"+t),bd.set(r,s),s}var O0={bike:{WB:1.07,F:.62,B:-.45,side:.47,fwd:-.02,pr:[[.8,0,.24],[.25,0,.32],[-.55,0,.28]]},ebike:{WB:1.24,F:.68,B:-.56,side:.54,fwd:.17,pr:[[.9,0,.24],[.3,0,.36],[-.68,0,.26]]}},kM=25/3.6,GM=45/3.6,Ah=class{constructor(t){this.w=t,Object.assign(this,{x:0,z:0,y:0,yaw:0,v:0,vy:0,steer:0,lean:0,pitch:0,air:!1,hop:0,bump:0,dist:0,stam:1,safe:null,deck:!1,slope:0,kind:0,hit:0,tuck:0,look:0,mode:"ride",mt:0,side:1,veh:"bike",dim:O0.bike,av:{x:0,z:0,y:0,yaw:0,v:0,ph:0}})}get crash(){return this.mode==="fall"||this.mode==="getup"||this.mode==="fetch"?1:0}setVeh(t){this.veh=t,this.dim=O0[t],this.hop=0,this.tuck=0,this.stam=1}place(t,e,n,i){Object.assign(this,{x:t,z:e,yaw:n,v:0,vy:0,steer:0,lean:0,pitch:0,air:!1,hop:0,deck:!1,mode:"ride",mt:0}),this.y=i??0;let s=this.floor(t,e,this.y+.6);this.y=s.h,this.safe=[t,e,n,this.y]}floor(t,e,n,i=.42){let s=-9,a=!1,l=null,o=null;this.w.decks.query(t,e,(f,u,d,p,x)=>{f<n+i?(f>s&&(s=f,a=!0),f>n-1.4&&(!l||d>l[0])&&(l=[d,p,x,f])):f<n+2.35&&(!o||d<o[0])&&(o=[d,p,x])});let h=this.w.ground.kindAt(t,e),c=h===255?-2.4:h===0||h<0?0:.13;return c>s+.02&&!(a&&s>-.5&&h===255)&&(s=c,a=!1),{h:a?s+.02:s,deck:a,k:h,edge:l,side:o}}resolve(t,e,n){let i=this.w,s=Math.sin(this.yaw),a=Math.cos(this.yaw),l=0,o=0,h=0,c=(d,p,x)=>{t+=d*x,e+=p*x;let m=-(s*d+a*p)*this.v;m>l&&(l=m,o=d,h=p)},f=!this.deck||this.y<2.5;if(f)for(let d=0;d<2;d++)for(let[p,x,m]of n)i.walls(t+s*p+a*x,e+a*p-s*x,m,c),i.ground.solids(t+s*p+a*x,e+a*p-s*x,m*.85,c);for(let d of i.movers(t,e)){let p=t-d.x,x=e-d.z,m=Math.sin(d.yaw),g=Math.cos(d.yaw),v=p*m+x*g,_=p*g-x*m,M=d.hl+.5-Math.abs(v),w=d.hw+.32-Math.abs(_);Math.abs(d.y-this.y)<2&&M>0&&w>0&&(w<M?c(g*Math.sign(_),-m*Math.sign(_),w):c(m*Math.sign(v),g*Math.sign(v),M))}if(f)for(let[d,p]of[[0,0],...n]){let x=s*d+a*p,m=a*d-s*p;if(i.cross(this.x+x*.5,this.z+m*.5,t+x,e+m)&&!i.cross(this.x+x*.5,this.z+m*.5,this.x+x,this.z+m)){t=this.x,e=this.z,this.v>l&&(l=this.v*.8,o=-s,h=-a);break}}i.cross(this.x,this.z,t,e)&&f&&(t=this.x,e=this.z);let u=this.floor(t,e,this.y);if(u.side&&!u.deck&&u.side[0]>.45&&u.side[0]<1.3){let[d,p,x]=u.side;t-=p*(d+.02),e-=x*(d+.02);let m=(s*p+a*x)*this.v;m>l&&(l=m,o=-p,h=-x),u=this.floor(t,e,this.y)}if(!u.deck&&u.k===255){let d=!1;for(let p of[.6,-.6,1.2,-1.2,1.57,-1.57]){let x=this.yaw+p,m=this.x+Math.sin(x)*.06,g=this.z+Math.cos(x)*.06,v=this.floor(m,g,this.y);if((v.deck||v.k!==255)&&!i.cross(this.x,this.z,m,g)){t=m,e=g,u=v,d=!0;break}}d||(t=this.x,e=this.z,u=this.floor(t,e,this.y)),l=Math.max(l,Math.min(3,this.v*.5)),this.v*=.9}if(u.deck&&u.edge&&u.edge[0]<.5&&!this.air){let d=.5-u.edge[0],p=this.floor(t-u.edge[1]*.7,e-u.edge[2]*.7,this.y);if(!p.deck&&(u.h>.6||p.k===255)){t+=u.edge[1]*d,e+=u.edge[2]*d;let x=-(s*u.edge[1]+a*u.edge[2])*this.v;if(x>.3){let m=Math.sign(s*u.edge[2]-a*u.edge[1]);this.yaw+=-m*Math.min(.5,x*.06),this.v*=.985,this.hit=Math.max(this.hit,x*.3)}}}return{nx:t,nz:e,f:u,hit:l,hx:o,hz:h}}settle(t,e,n,i){let{F:s,B:a}=this.dim;this.x=t,this.z=e;let l=Math.sin(this.yaw),o=Math.cos(this.yaw),h=this.floor(t+l*s,e+o*s,this.y),c=this.floor(t+l*a,e+o*a,this.y),f=(h.h*-a+c.h*s)/(s-a),u=Math.abs(h.h-c.h)>.7;u&&(f=n.h);let d=u?0:Math.atan2(h.h-c.h,s-a);if(this.air){if(this.vy-=9.81*i,this.y+=this.vy*i,this.pitch=_e(this.pitch,Et(this.vy*.06,-.25,.2),5,i),this.y<=f){this.air=!1,this.bump=Math.min(.22,-this.vy*.035);let p=-this.vy;this.y=f,this.vy=0,p>3&&this.w.on?.("land",p),p>8.5&&this.mode==="ride"&&this.fall(this.lean>=0?1:-1)}}else{let p=f-this.y;p<-.45?(this.air=!0,this.vy=0):(p>.05&&this.v>2&&!n.deck&&(this.bump=Math.min(.12,p*.7),p>.09&&(this.v*=.965,this.w.on?.("kerb"))),this.y=_e(this.y,f,p>0?26:20,i),Math.abs(this.y-f)<.002&&(this.y=f)),this.pitch=_e(this.pitch,d,14,i),this.slope=_e(this.slope,n.deck?Math.tan(d):0,8,i)}this.bump=_e(this.bump,0,7,i),this.deck=n.deck,this.kind=n.deck?0:n.k,this.hit=_e(this.hit,0,5,i)}fall(t,e=0,n=0){this.mode="fall",this.mt=0,this.side=t||1,this.hop=0;let i=this.av,s=Math.sin(this.yaw),a=Math.cos(this.yaw),l=e*s+n*a<-.4;i.x=this.x,i.z=this.z,i.y=this.y,i.yaw=this.yaw,this.bs=-this.side,i.v=l?-1.3:Et(this.v*.6,1.7,4.4),this.v=l?-.4:this.v*.5,this.w.on?.("crash")}toggleWalk(){if(!this.air)if(this.mode==="ride"&&Math.abs(this.v)<3.2){this.bs=1,this.w.blocked(...this.besidePos())&&(this.bs=-1),this.mode="dismount",this.mt=0,this.v=0;let t=this.besidePos();Object.assign(this.av,{x:t[0],z:t[1],yaw:this.yaw,v:0})}else this.mode==="walk"&&(this.mode="mount",this.mt=0,this.v=0)}besidePos(){let t=this.dim.side*(this.bs||1);return[this.x+Math.cos(this.yaw)*t+Math.sin(this.yaw)*this.dim.fwd,this.z-Math.sin(this.yaw)*t+Math.cos(this.yaw)*this.dim.fwd]}moveAv(t,e){let n=this.av,i=n.x+t,s=n.z+e,a=(o,h,c)=>{i+=o*c,s+=h*c};for(let o=0;o<2;o++)this.w.walls(i,s,.3,a),this.w.ground.solids(i,s,.24,a);if(this.w.cross(n.x,n.z,i,s))return!1;let l=this.floor(i,s,n.y);return l.k===255&&!l.deck?!1:(n.x=i,n.z=s,!0)}step(t,e){this.mt+=t;let n=this.mode,i=this.av;if(this.sprint=!1,n==="ride")return this.ride(t,e);if(n==="fall"){this.v=_e(this.v,0,3.4,t),i.v=_e(i.v,0,3.8,t);let u=this.resolve(this.x+Math.sin(this.yaw)*this.v*t,this.z+Math.cos(this.yaw)*this.v*t,[[.5,0,.3],[-.45,0,.3]]);this.settle(u.nx,u.nz,u.f,t),this.lean=_e(this.lean,this.side*1.4,7.5,t),this.steer=_e(this.steer,this.side*.5,6,t);let d=Math.sin(i.yaw),p=Math.cos(i.yaw),x=this.mt<.55?this.side*-2.1:0;this.moveAv((d*i.v+p*x)*t,(p*i.v-d*x)*t)||(i.v*=-.2),i.y=this.floor(i.x,i.z,this.y+.3).h,this.mt>1.5&&(this.mode="getup",this.mt=0,this.v=0);return}if(n==="getup"){this.mt>this.w.getupTime&&(this.mode="fetch",this.mt=0),this.settle(this.x,this.z,this.floor(this.x,this.z,this.y),t);return}if(n==="fetch"){let[u,d]=this.besidePos(),p=u-i.x,x=d-i.z,m=Math.hypot(p,x);if(this.lifting===void 0&&m>.1&&this.mt<6){let g=Math.atan2(p,x);i.yaw=ie(i.yaw+Et(ie(g-i.yaw)*7,-5,5)*t);let v=Math.min(1.45,m*3+.25)*(Math.abs(ie(g-i.yaw))>1?.25:1);i.v=_e(i.v,v,6,t);let _=Math.min(m,i.v*t);this.moveAv(p/m*_,x/m*_)||(i.x=u,i.z=d),i.ph+=i.v*t/this.w.stride,i.y=this.floor(i.x,i.z,this.y+.3).h}else{this.lifting=(this.lifting||0)+t,i.v=_e(i.v,0,10,t),i.x=_e(i.x,u,9,t),i.z=_e(i.z,d,9,t),i.yaw=ie(i.yaw+ie(this.yaw-i.yaw)*(1-Math.exp(-7*t)));let g=ss(.35,1.25,this.lifting);this.lean=this.side*1.4*(1-g),this.steer=_e(this.steer,0,5,t),this.lifting>1.4&&(this.lifting=void 0,this.lean=0,this.mode="mount",this.mt=0)}return}if(n==="dismount"||n==="mount"){this.lean=_e(this.lean,0,8,t),this.steer=_e(this.steer,0,8,t);let u=this.besidePos();i.x=u[0],i.z=u[1],i.yaw=this.yaw,i.y=this.y,i.v=0,this.mt>.85&&(this.mode=n==="mount"?"ride":"walk",this.mt=0);return}let s=e.sprint?2.3:1.35,a=e.pedal*s-e.brake*.75;this.v=_e(this.v,a,6,t),Math.abs(this.v)<.02&&(this.v=0),this.steer=_e(this.steer,e.steer*.4,7,t),this.yaw=ie(this.yaw-e.steer*(1.5-.25*Math.abs(this.v))*t),this.lean=_e(this.lean,.05,6,t);let l=Math.sin(this.yaw),o=Math.cos(this.yaw),h=this.resolve(this.x+l*this.v*t,this.z+o*this.v*t,[[.8,0,.26],[-.6,0,.26],[this.dim.fwd,this.dim.side*(this.bs||1),.27]]);h.hit>.2&&(this.v*=.6);let c=this.y;this.settle(h.nx,h.nz,h.f,t);let f=this.besidePos();i.x=f[0],i.z=f[1],i.yaw=this.yaw,i.y=_e(i.y,this.floor(i.x,i.z,this.y+.2).h,14,t),i.v=this.v,i.ph+=(this.v+Math.abs(e.steer)*.25)*t/this.w.stride,this.dist+=Math.abs(this.v)*t}ride(t,e){let n=this.w,i=this.veh==="ebike",{WB:s}=this.dim;i&&(e={...e,brake:Math.max(e.brake,e.jump&&this.v>.05?1:0),jump:!1});let a=e.sprint&&e.pedal>0&&this.stam>.02;this.stam=Et(this.stam+(a?i?-.04:-.1:i?.03:.075)*t,0,1);let l=e.pedal*(a?1050:520),h=Math.min(l/Math.max(this.v,2.2)/88,3.6),c=9.81;if(i){let R=(a?GM:kM)+.1;h=e.pedal>0&&!e.brake?Et((R*e.pedal-this.v)*4,0,a?2.9:2.3):-.25}let f=n.wind||[0,0],u=Math.sin(this.yaw),d=Math.cos(this.yaw),p=(u*f[0]+d*f[1])*.5,x=(d*f[0]-u*f[1])*.5,m=this.v>.5?this.v-p:this.v;h-=.0065*c+.0033*m*Math.abs(m)*(this.tuck>.5?.8:1),h-=c*this.slope/Math.hypot(1,this.slope),this.kind===2&&(h-=.5),h-=e.brake*6.2,this.air&&(h=-.002*this.v*this.v),this.v=Math.max(this.v+h*t,0),this.v<.4&&e.brake>0&&e.pedal===0&&(this.v=-.9*e.brake),this.v<.05&&!e.pedal&&!e.brake&&(this.v=0),this.sprint=a;let g=(n.wet?5:6.6)*(this.kind===2?.7:1),v=Math.min(.62,Math.atan(s*g/Math.max(this.v*this.v,1)));this.steer=_e(this.steer,e.steer*v*(this.air?.2:1),Re(7,4.4,Et(this.v/14,0,1)),t);let _=-Math.abs(this.v)*Math.tan(this.steer)/s*Math.sign(this.v||1);Math.abs(this.v)<1.1&&!this.air&&(_-=e.steer*.85*(1-Math.abs(this.v)/1.1)),this.yaw=ie(this.yaw+(_+(this.air?0:x*.0034*Et(this.v/4,0,1)))*t),this.lean=_e(this.lean,Math.atan(this.v*-_/c)*.96+Et(x*.013,-.12,.12)*Et(this.v/3,0,1),8,t),this.tuck=_e(this.tuck,!i&&this.v>10?1:0,2,t),this.dist+=Math.abs(this.v)*t,this.air||(e.jump?this.hop=Math.min(1,this.hop+t*2.6):this.hop>0&&(this.vy=1.7+2.5*this.hop,this.air=!0,this.hop=0,n.on?.("hop")));let{nx:M,nz:w,f:b,hit:y,hx:S,hz:I}=this.resolve(this.x+Math.sin(this.yaw)*this.v*t,this.z+Math.cos(this.yaw)*this.v*t,this.dim.pr);if(y>.2){this.hit=y;let R=Math.sin(this.yaw)*I-Math.cos(this.yaw)*S;if(y>5.6&&!this.air)return this.x=M,this.z=w,this.fall(Math.sign(R)||1,S,I);this.yaw+=Math.sign(-R||1)*Math.min(.35,y*.05),this.v*=1-Math.min(.8,y*.1),y>1.4&&n.on?.("bump",y)}this.settle(M,w,b,t),!this.air&&y<.1&&this.kind!==255&&this.v>1&&(this.st=(this.st||0)+t,this.st>2&&(this.st=0,this.safe=this.next||this.safe,this.next=[this.x,this.z,this.yaw,this.y]))}respawn(){let t=this.safe;this.place(t[0],t[1],t[2],t[3]),this.lifting=void 0,this.next=null}};async function z0(r){let[t,e]=await Promise.all([mi("data/graph.bin",!0),Rs("data/names.json")]),n=new DataView(t),i=n.getUint32(0,!0),s=n.getUint32(4,!0),a=n.getUint32(8,!0),l=12,o=new Float32Array(i),h=new Float32Array(i),c=new Float32Array(i);for(let _=0;_<i;_++,l+=10)o[_]=n.getInt32(l,!0)/100+r.x0,h[_]=-(n.getInt32(l+4,!0)/100+r.y0),c[_]=n.getUint16(l+8,!0)/100;let f=[],u=Array.from({length:i},()=>[]);for(let _=0;_<s;_++){let M={nm:n.getUint16(l,!0),c:n.getUint8(l+2),one:n.getUint8(l+3),w:n.getUint8(l+5)/8,n:[],id:_},w=n.getUint8(l+4);l+=6;for(let b=0;b<w;b++,l+=4)M.n.push(n.getUint32(l,!0));f.push(M),M.n.forEach((b,y)=>u[b].push([_,y]))}let d=[];for(let _=0;_<a;_++,l+=8)d.push(n.getInt32(l,!0)/100+r.x0,-(n.getInt32(l+4,!0)/100+r.y0));let p=60,x=new Map;f.forEach((_,M)=>{for(let w=0;w<_.n.length-1;w++){let b=_.n[w],y=_.n[w+1];for(let S=Math.floor((Math.min(o[b],o[y])-12)/p);S<=Math.floor((Math.max(o[b],o[y])+12)/p);S++)for(let I=Math.floor((Math.min(h[b],h[y])-12)/p);I<=Math.floor((Math.max(h[b],h[y])+12)/p);I++){let R=S+"_"+I,U=x.get(R);U||x.set(R,U=[]),U.push(M,w)}}});let m=new Set;for(let _=0;_<d.length;_+=2)for(let M=-1;M<=1;M++)for(let w=-1;w<=1;w++)m.add(Math.round(d[_]/25+M)+"_"+Math.round(d[_+1]/25+w));let g=new Map,v={X:o,Z:h,H:c,ways:f,adj:u,names:e,sig:d,broken(_,M){let w=_*1024+M,b=g.get(w);if(b!==void 0)return b;b=!1;let y=f[_],S=y.n[M],I=y.n[M+1],R=Math.hypot(o[I]-o[S],h[I]-h[S]),U=Math.max(2,Math.ceil(R/3));if(v.deck&&(c[S]>.3||c[I]>.3||v.deck(o[S],h[S]).length||v.deck(o[I],h[I]).length))for(let O=0;O<=U&&!b;O++){let T=O/U,P=c[S]+(c[I]-c[S])*T,N=v.deck(o[S]+(o[I]-o[S])*T,h[S]+(h[I]-h[S])*T);N.some(E=>Math.abs(E-P)<.55)||P<.45&&!N.some(E=>E>.42&&E<2.3)||(b=!0)}return g.set(w,b),b},cell:(_,M)=>x.get(Math.floor(_/p)+"_"+Math.floor(M/p)),signal:_=>m.has(Math.round(o[_]/25)+"_"+Math.round(h[_]/25)),nearest(_,M,w=()=>!0,b=3,y=0){let S=null,I=1e9,R=Math.floor(_/p),U=Math.floor(M/p);for(let O=0;O<=b;O++){for(let T=R-O;T<=R+O;T++)for(let P=U-O;P<=U+O;P++){if(Math.max(Math.abs(T-R),Math.abs(P-U))!==O)continue;let N=x.get(T+"_"+P);if(N)for(let E=0;E<N.length;E+=2){let C=f[N[E]];if(!w(C))continue;let A=C.n[N[E+1]],F=C.n[N[E+1]+1],z=o[F]-o[A],V=h[F]-h[A],X=Math.max(0,Math.min(1,((_-o[A])*z+(M-h[A])*V)/(z*z+V*V||1))),K=c[A]+(c[F]-c[A])*X,W=Math.hypot(_-o[A]-z*X,M-h[A]-V*X)+Math.abs(K-y)*2;W<I&&(I=W,S={w:C,k:N[E+1],t:X,d:W,x:o[A]+z*X,z:h[A]+V*X,h:K,yaw:Math.atan2(z,V)})}}if(S&&I<O*p)break}return S},route(_){let M=S=>S.c>=2&&S.c<=13&&S.c!==12||S.c===12,w=S=>[9,9,1.05,1.1,1,1.1,.95,1,.95,1,1.25,1,1.5,.95,6][S.c],b=_.map(([S,I])=>{let R=v.nearest(S,I,U=>U.c>=2&&U.c<=11,6);return R.w.n[R.k+(R.t>.5?1:0)]}),y=[];for(let S=0;S<b.length-1;S++){let I=b[S],R=b[S+1],U=new Map([[I,0]]),O=new Map,T=[[0,I]],P=z=>Math.hypot(o[z]-o[R],h[z]-h[R])*.9,N=z=>{T.push(z);let V=T.length-1;for(;V;){let X=V-1>>1;if(T[X][0]<=T[V][0])break;[T[X],T[V]]=[T[V],T[X]],V=X}},E=()=>{let z=T[0],V=T.pop();if(T.length){T[0]=V;let X=0;for(;;){let K=X*2+1;if(K>=T.length||(K+1<T.length&&T[K+1][0]<T[K][0]&&K++,T[X][0]<=T[K][0]))break;[T[K],T[X]]=[T[X],T[K]],X=K}}return z},C=0;for(;T.length&&C++<9e4;){let[z,V]=E();if(V===R)break;let X=U.get(V);if(!(z>X+P(V)+.01))for(let[K,W]of u[V]){let j=f[K];if(!(!M(j)||j.c<2))for(let rt of[W-1,W+1]){if(rt<0||rt>=j.n.length)continue;let ut=j.n[rt],ht=X+Math.hypot(o[ut]-o[V],h[ut]-h[V])*w(j)*(j.one&&rt<W?1.15:1)*(v.broken(K,Math.min(W,rt))?60:1);ht<(U.get(ut)??1e12)&&(U.set(ut,ht),O.set(ut,V),N([ht+P(ut),ut]))}}}let A=[],F=R;for(;F!==void 0&&F!==I;)A.push(F),F=O.get(F);if(F===void 0){console.warn("no route",S);continue}A.push(I),A.reverse(),y.push(...y.length?A.slice(1):A)}return y.map(S=>[o[S],c[S],h[S]])}};return v}var Eh=(r,t)=>{let e=Math.abs(Math.cos(r))>.707,n=(t+(e?0:22))%44;return n<18?0:n<21?1:2};var B0=[[.78,.78,.77],[.78,.78,.77],[.03,.03,.035],[.04,.04,.045],[.36,.38,.4],[.52,.53,.55],[.05,.12,.26],[.3,.03,.03],[.02,.36,.36],[.8,.52,.04],[.44,.52,.47]],Rh=class{constructor(t,e,n,i){this.g=n,this.q=i,this.cars=[],this.r=Math.random;let s={};this.pools={};let a=l=>s[l.name]||=(()=>{let o=l.name;if(o==="carpaint")return Nt(new ze({color:16777215,roughness:.42,metalness:.25,clearcoat:1,clearcoatRoughness:.05}),c=>{c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position;`),c.fragmentShader=c.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
varying vec3 vO;`).replace("#include <color_fragment>",`#include <color_fragment>
float e=fwidth(vO.z)+fwidth(vO.y);float ln=0.;if(abs(vO.x)>.6&&vO.y<1.12&&vO.y>.30&&vO.y<2.)for(int i=0;i<3;i++){float c=-.98+float(i)*1.02;ln=max(ln,1.-smoothstep(.006,.008+e,abs(vO.z+c*-1.)));}float hd=(1.-smoothstep(.015,.018+e,abs(vO.y-.86)))*step(.6,abs(vO.x))*step(abs(fract((vO.z-.70)/1.02)-.5),.09);diffuseColor.rgb*=1.-.8*ln-.35*hd;diffuseColor.rgb*=.80+.20*smoothstep(.25,.7,vO.y);`)},"paint");if(o==="carglass")return Nt(new Wt({color:461066,roughness:.04,metalness:0}),null,"cg");l.roughness=o==="rim"?.3:l.roughness;let h=o==="headlight"?"vec3(7.,6.6,5.8)*(.10+.9*uNight)":o==="taillight"?"vec3(5.,.10,.05)*(.06+.5*uNight)":o==="bussign"?"vec3(3.,1.1,.15)*(.3+.5*uNight)*step(.35,h21(floor(gWP.xy*24.)))":null;return Nt(l,h&&(c=>{c.fragmentShader=c.fragmentShader.replace("#include <emissivemap_fragment>",`totalEmissiveRadiance+=${h};`)}),"cr"+o)})();for(let l of["sedan","suv","van","bus"])this.pools[l]=[l,l+"_lo"].map((o,h)=>new We(t,Da(e,o).map(([c,f])=>[c,a(f)]),h?90:20,!0,!0));for(let l of Object.values(this.pools).flat())l.ms.forEach(o=>o.layers.enable(0));this.t=0}spawn(t,e,n,i,s){let a=this.g;for(let l=0;l<12;l++){let o=this.r()*6.283,h=s+this.r()*215,c=t+Math.cos(o)*h,f=e+Math.sin(o)*h,u=a.nearest(c,f,g=>g.c<=8,1,this.r()<.2?9:0);if(!u||u.d>40||u.w.w<5.5||u.w.c===8&&this.r()<.55||s<100&&Math.hypot(u.x-t,u.z-e)<45)continue;let d=u.w.one||this.r()<.5?1:-1,p=this.r()<.52?"sedan":this.r()<.55?"suv":this.r()<.7?"van":"bus",x={w:u.w,k:u.k,dir:d,s:0,type:p,v:6,x:u.x,z:u.z,y:u.h,yaw:0,hl:{sedan:2.38,suv:2.32,van:2.55,bus:5.8}[p],hw:p==="bus"?1.25:.95,col:p==="bus"?[[.75,.78,.78],[.1,.3,.55],[.55,.08,.08]][this.r()*3|0]:B0[this.r()*B0.length|0],lane:this.r(),cruise:{0:17,1:11,2:13.5,4:12}[u.w.c]||8.5,lx:0};x.cruise*=.8+this.r()*.35,p==="bus"&&u.w.c>6&&(x.type="sedan",x.hl=2.38,x.hw=.95),x.from=u.w.n[d>0?u.k:u.k+1],x.to=u.w.n[d>0?u.k+1:u.k];let m=Math.hypot(a.X[x.to]-a.X[x.from],a.Z[x.to]-a.Z[x.from]);if(x.s=Math.hypot(u.x-a.X[x.from],u.z-a.Z[x.from])/(m||1)*m,this.pos(x,1),!this.cars.some(g=>Math.hypot(g.x-x.x,g.z-x.z)<12)){this.cars.push(x);return}}}off(t){let e=t.w,n=e.c===2||e.c===4?2.6:.4,i=e.one?e.w-n-.6:e.w/2-n-.3,s=Math.max(1,Math.round(i/3.3)),a=Math.min(s-1,Math.floor(t.lane*s)),l=i/s;return e.one?e.w/2-.3-l*(a+.5):-l*(a+.5)-.1}pos(t,e){let n=this.g,i=n.X[t.from],s=n.Z[t.from],a=n.X[t.to],l=n.Z[t.to],o=Math.hypot(a-i,l-s)||1,h=(a-i)/o,c=(l-s)/o,f=Et(t.s/o,0,1),u=this.off(t),d=i+h*t.s+c*u,p=s+c*t.s-h*u,x=e>=1?1:1-Math.exp(-e*Math.max(2.2,t.v*.55)),m=t.x,g=t.z;t.x=Re(t.x,d,x),t.z=Re(t.z,p,x),t.y=Re(t.y,n.H[t.from]+(n.H[t.to]-n.H[t.from])*f,x);let v=Math.atan2(h,c);t.yaw=e>=1?v:ie(t.yaw+ie(v-t.yaw)*(1-Math.exp(-e*Math.min(6,.4+t.v*.5)))),t.L=o}next(t){let e=this.g,n=[],i=Math.atan2(e.X[t.to]-e.X[t.from],e.Z[t.to]-e.Z[t.from]);for(let[l,o]of e.adj[t.to]){let h=e.ways[l];if(!(h.c>8||h.w<5))for(let c of[o+1,o-1]){if(c<0||c>=h.n.length||h.one&&c<o||h.n[c]===t.from)continue;let f=h.n[c],u=Math.abs(ie(Math.atan2(e.X[f]-e.X[t.to],e.Z[f]-e.Z[t.to])-i));u>2.3||n.push([h,f,u,(h===t.w?4:1)*(u<.4?3:1)*(h.c<=6?1.6:.7)])}}if(!n.length)return!1;let s=this.r()*n.reduce((l,o)=>l+o[3],0),a=n[0];for(a of n)if((s-=a[3])<=0)break;return t.from=t.to,t.to=a[1],t.w=a[0],t.turn=a[2],!0}update(t,e,n,i){let s=this.q.cars,a=this.g;if(this.t+=t,this.cars.length<s)for(let l=0;l<(this.boot?1:90);l++)this.spawn(e.x,e.z,0,0,this.boot?170:40);this.boot=1;for(let l=this.cars.length-1;l>=0;l--){let o=this.cars[l];if(Math.hypot(o.x-e.x,o.z-e.z)>420){this.cars.splice(l,1);continue}let c=o.cruise,f=Math.sin(o.yaw),u=Math.cos(o.yaw),d=(g,v,_,M,w,b=1.15)=>{let y=g-o.x,S=v-o.z,I=y*f+S*u,R=Math.abs(y*u-S*f);if(I>0&&I<34&&R<o.hw+b&&Math.abs(w-o.y)<3){let U=I-_-o.hl-1.6;c=Math.min(c,U<.4?0:Math.min(o.cruise,M+U*.55))}};for(let g of this.cars)g!==o&&Math.abs(g.x-o.x)<40&&Math.abs(g.z-o.z)<40&&Math.abs(ie(g.yaw-o.yaw))<1.2&&d(g.x,g.z,g.hl,g.v,g.y);for(let g of this.bikes||[])Math.abs(g.x-o.x)<24&&Math.abs(g.z-o.z)<24&&d(g.x,g.z,.9,Math.max(0,g.v*Math.cos(ie(g.yaw-o.yaw))),g.y,.42);if(d(e.x,e.z,.9,Math.max(0,e.v*Math.cos(ie(e.yaw-o.yaw))),e.y),Math.abs(e.z-o.z)+Math.abs(e.x-o.x)<30){let g=e.x+Math.sin(e.yaw)*e.v*.8,v=e.z+Math.cos(e.yaw)*e.v*.8;d(g,v,.9,0,e.y)}if(o.type==="bus")if(o.dwell>0)o.dwell-=t,c=0;else for(let g of this.stops||[]){if(o.done===g.o.i)continue;let v=g.x-o.x,_=g.z-o.z,M=v*f+_*u,w=-v*u+_*f;if(M>-2&&M<30&&w>0&&w<9.5){let b=M-1;b<.8&&o.v<1.6?(o.dwell=7+this.r()*6,o.done=g.o.i):c=Math.min(c,Math.max(.9,b*.42));break}}let p=o.L-o.s;if(a.signal(o.to)&&a.adj[o.to].length>1&&p<38){let g=Eh(o.yaw,i),v=12;g>0&&p>v-5&&!(g===1&&p<16)&&(c=Math.min(c,Math.max(0,(p-v)*.6)))}p<14&&this.g.adj[o.to].length>2&&(c=Math.min(c,6.5));let x=c<o.v?-Math.min(7,(o.v-c)*2.6):Math.min(2,(c-o.v)*.9);o.v=Math.max(0,o.v+x*t),o.brk=x<-.7||o.v<.3,o.s+=o.v*t;let m=0;for(;o.s>=o.L&&m++<6;){if(o.s-=o.L,!this.next(o)){o.s=1e9;break}o.L=Math.hypot(a.X[o.to]-a.X[o.from],a.Z[o.to]-a.Z[o.from])||.1}if(o.s>1e8){this.cars.splice(l,1);continue}this.pos(o,t)}for(let l in this.pools)this.pools[l].forEach(o=>o.begin());this.lights=[];for(let l of this.cars){let o=Math.hypot(l.x-n.x,l.z-n.z),h=this.pools[l.type][o<42?0:1],c=h.add(l.x,l.y+(l.y>.3?.02:0),l.z,l.yaw,1);c>=0&&h.ms.forEach(f=>{f.material.isMeshPhysicalMaterial&&f.instanceColor.array.set(l.col,c*3)}),l.y<1.5&&o<170&&this.lights.push(l)}for(let l in this.pools)this.pools[l].forEach(o=>o.end())}};var VM=`
uniform highp sampler2D tB; uniform vec3 uB; attribute vec4 sk4; attribute vec4 sw4; attribute float ao; attribute vec4 anim; varying float vAo; varying vec4 vAn;
mat4 bm(int b,int r){ivec2 p=ivec2(b*3,r); vec4 a=texelFetch(tB,p,0),c=texelFetch(tB,p+ivec2(1,0),0),d=texelFetch(tB,p+ivec2(2,0),0); return mat4(a.x,c.x,d.x,0.,a.y,c.y,d.y,0.,a.z,c.z,d.z,0.,a.w,c.w,d.w,1.);}
vec3 skP,skN; void skin4(vec3 p,vec3 n){float N=uB.y; float f=fract(anim.x)*N; int c=int(anim.y+.5)*int(N); int a=c+int(f),b=c+int(mod(floor(f)+1.,N)); float t=fract(f); mat4 m=mat4(0.);
 for(int i=0;i<4;i++){float w=sw4[i]; if(w>.002){int k=int(sk4[i]+.5); m+=(bm(k,a)*(1.-t)+bm(k,b)*t)*w;}} skP=(m*vec4(p,1.)).xyz; skN=mat3(m)*n;}`,HM=[[.16,.17,.15],[.3,.1,.07],[.08,.1,.16],[.42,.36,.27],[.05,.05,.055],[.55,.53,.49],[.13,.2,.21],[.36,.24,.13],[.24,.25,.27],[.1,.16,.11],[.45,.3,.28],[.62,.58,.5],[.8,.5,.03],[.03,.27,.62],[.62,.75,.05],[.7,.1,.16]],Ch=[[.03,.03,.035],[.04,.07,.15],[.35,.04,.04],[.05,.05,.055],[.55,.52,.46],[.05,.16,.14],[.42,.24,.04],[.2,.21,.23]],Xo=class{static load(t,e){return Promise.all(e.map(async n=>{let i=await mi(`assets/p${n}.bin`,!0),s=new DataView(i),a=[...Array(8)].map((x,m)=>s.getUint32(m*4,!0)),l=[...Array(8)].map((x,m)=>s.getFloat32(32+m*4,!0)),o=64,h=[];for(let[x,m]of[[a[0],a[1]],[a[2],a[3]]]){let g=i.slice(o,o+x*24);o+=x*24;let v=new Uint32Array(i.slice(o,o+m*4));o+=m*4,h.push([g,v,x])}let c=a[4],f=a[5],u=a[6],d=new Uint16Array(i,o,u*f*c*12),p=new Float32Array(i.slice(o+d.byteLength,o+d.byteLength+40));return{id:n,lods:h,nb:c,N:f,C:u,m:d,ex:p,rdur:p[8],rst:p[9],dur:l[0],stride:l[1],hu:[l[2],l[3],l[4]],h5:[l[5],l[6],l[7]],c:t["p"+n+"c"],n:t["p"+n+"n"]}}))}constructor(t,e,n,i,s,a){Object.assign(this,{g:n,q:i,w:s,list:[],D:e,guests:[]}),this.kinds=e.map((_,M)=>{let w=new hi(_.m,_.nb*3,_.N*_.C,hn,rn);w.needsUpdate=!0;let b=I=>{I.uniforms.tB={value:w},I.uniforms.uB={value:new k(_.nb,_.N,_.C)},I.vertexShader=I.vertexShader.replace("#include <common>",`#include <common>
`+VM).replace("void main() {",`void main() {
skin4(position*2.1844667,normal);vAo=ao;vAn=anim;`).replace("#include <beginnormal_vertex>","vec3 objectNormal=skN;").replace("#include <begin_vertex>","vec3 transformed=skP;")},y=Nt(new ze({map:_.c,roughness:.85,alphaTest:.45,side:ae,sheen:.35,sheenRoughness:.7,sheenColor:new Ut(.5,.5,.5)}),I=>{b(I),I.uniforms.tN2={value:_.n},I.uniforms.uTops={value:HM.map(R=>new k(...R))},I.fragmentShader=I.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
uniform sampler2D tN2;uniform vec3 uTops[16];varying float vAo;varying vec4 vAn;float gSkin;`).replace("#include <map_fragment>",`#include <map_fragment>
            vec3 nt=texture2D(tN2,vMapUv).rgb; gSkin=step(vMapUv.x,.5)*step(vMapUv.y,.6667); float l0=dot(diffuseColor.rgb,vec3(.3,.55,.15)); vec3 top=uTops[int(vAn.z+.5)]; diffuseColor.rgb=mix(diffuseColor.rgb,top*(l0/.147)*.95,nt.b); float a0=clamp(vAo*1.12,0.,1.); diffuseColor.rgb*=mix(a0*a0*.35+.65*a0,1.,gSkin*.35);`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(.86,.50,gSkin); if(vMapUv.y>.6667&&vMapUv.x<.25)roughnessFactor=.45; if(vMapUv.y>.6667&&vMapUv.x>.25&&vMapUv.x<.5)roughnessFactor=.42; roughnessFactor=mix(roughnessFactor,roughnessFactor*.75,uWet);").replace("#include <normal_fragment_maps>","{vec3 p1=dFdx(-vViewPosition),p2=dFdy(-vViewPosition);vec2 u1=dFdx(vMapUv),u2=dFdy(vMapUv);vec3 q1=cross(p2,normal),q2=cross(normal,p1);vec3 tt=q1*u1.x+q2*u2.x,bb=q1*u1.y+q2*u2.y;float sc=inversesqrt(max(dot(tt,tt),max(dot(bb,bb),1e-20)));vec2 nm=(nt.rg*2.-1.)*(1.-gSkin)*1.25;nm.x=nm.x;float px2=length(u1)*2048.;float wv=smoothstep(1.2,.25,px2)*(1.-gSkin)*step(vMapUv.y,.6667);vec2 w=vMapUv*vec2(2048.,1536.);nm+=wv*.16*vec2(sin(w.x*2.1+w.y*1.05),sin(w.y*2.1));if(length(u1)+length(u2)>2e-6)normal=normalize(tt*sc*nm.x-bb*sc*nm.y+normal);}").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
float aa=clamp(vAo*1.1,0.,1.);reflectedLight.indirectDiffuse*=aa;reflectedLight.indirectSpecular*=aa*aa;
#if NUM_DIR_LIGHTS > 0
reflectedLight.directDiffuse+=gSkin*directLight.color*diffuseColor.rgb*vec3(.085,.022,.012)*smoothstep(-.45,.35,dot(gWN,uSun))*(1.-smoothstep(.2,.9,dot(gWN,uSun)));
#endif`)},"person"),S=new Xs;return S.onBeforeCompile=b,S.customProgramCacheKey=()=>"persond",{D:_,L:_.lods.map(([I,R,U],O)=>{let T=new re,P=new Ri(new Int8Array(I),24),N=new Ri(new Int16Array(I),12),E=new Ri(new Uint16Array(I),12),C=new Ri(new Uint8Array(I),24);T.setAttribute("position",new ni(N,3,0,!0)),T.setAttribute("ao",new ni(N,1,3,!0)),T.setAttribute("normal",new ni(P,3,8,!0)),T.setAttribute("uv",new ni(E,2,6,!0)),T.setAttribute("sk4",new ni(C,4,16,!1)),T.setAttribute("sw4",new ni(C,4,20,!0)),T.setIndex(new Yt(R,1));let A=O?60:16,F=new Ke(new Float32Array(A*4),4);F.setUsage(ji),T.setAttribute("anim",F);let z=new We(t,[[T,y]],A,!0);return z.ms[0].customDepthMaterial=S,z.ms[0].userData.near=1,{P:z,an:F}})}});let l=[],o=[],h=[],c=9,f=48,u=.54;for(let _=0;_<=c;_++)for(let M=0;M<=f;M++){let w=M/f*Math.PI*2,b=_/c,y=Math.abs(M/f*8%1-.5)*2,S=u*b*(1-.055*(1-y)*b),I=.6+.2*Math.cos(b*1.45)-.032*(1-y*y)*b*b;if(l.push(Math.cos(w)*S,I,Math.sin(w)*S),h.push(Math.cos(w)*b*.8,1-b*.45,Math.sin(w)*b*.8),_<c&&M<f){let R=_*(f+1)+M;o.push(R,R+f+2,R+1,R,R+f+1,R+f+2)}}let d=new re;d.setAttribute("position",new Vt(l,3)),d.setAttribute("normal",new Vt(h,3)),d.setIndex(o);let p=Nt(new Wt({roughness:.38,side:ae}),_=>{_.fragmentShader=_.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
if(!gl_FrontFacing)reflectedLight.indirectDiffuse*=1.5;`)},"umb"),x=Nt(new Wt({color:7830142,roughness:.3,metalness:.9}));this.um=new We(t,[[d,p],[new $t(.007,.007,.92,8).translate(0,.37,0),x]],60,!0,!0),this.um.ms.forEach(_=>{_.layers.enable(0),_.userData.near=1}),this.kinds.forEach(_=>_.L[0].P.ms[0].layers.enable(0)),this.M=new Rt,this.e=new Hn;let m=(_,M)=>{let w=new We(t,Da(a,_),M,!0);return w.ms.forEach(b=>b.userData.near=1),w};this.pram=m("pram",8),this.broom=m("broom",4),this.piles=[],this.uid=1;let g=new Map(e.map((_,M)=>[_.id,M])),v=_=>_.filter(M=>g.has(M));this.ix=g,this.men=v([0,2,4,6]),this.women=v([1,3,5,7]),this.kids=v([10,11]),this.old=v([12,13]),this.v0=[new k,new k,new k,new k]}party(t,e){let n=h=>h[Math.random()*h.length|0],i=()=>n(Math.random()<.5?this.men:this.women),s=()=>this.old.length&&Math.random()<.5?n(this.old):i(),a=Math.random(),l=n(this.kids),o=Math.random()<.5;if(Math.random()<(this.park?.26:.1)&&!Bt.uWet.value){let h=[0,1,4,5,6,7].filter(f=>this.ix.has(f)),c=n(h);return{run:1,m:Math.random()<.25?[[c,0,11,11],[n(h),.85,11,11]]:[[c,0,11,11]]}}if(a<.4)return{m:[[Math.random()<.16&&this.old.length?n(this.old):i(),0,0,Math.random()<.75?1:0]]};if(a<.62){let[h,c]=o?[n(this.men),n(this.women)]:[n(this.women),n(this.men)];return{v:1.02,m:[[h,0,3,5],[c,.575,4,4]]}}return a<.79?{v:.92,m:[[s(),0,3,5],[l,.535,4,4]]}:a<.86?{v:.9,m:[[l,0,7,7],[n(this.women),.535,4,4],[n(this.men),-.535,3,5]]}:a<.92&&!e?{v:.95,pram:1,m:Math.random()<.55?[[i(),0,6,6],[i(),.72,0,0]]:[[i(),0,6,6]]}:t&&a<.955&&this.ix.has(8)?{v:1,m:[[8,0,0,0],[8,.74,0,0]]}:this.old.length>1&&a<.965?{v:.78,m:[[12,0,0,1],[13,.66,0,1]]}:{v:1.05,m:[[i(),0,0,1],[i(),.7,0,1],...t&&Math.random()<.4?[[i(),-.7,0,1]]:[]]}}body(t,e,n,i,s,a){let l=this.kinds[t].L[a<this.q.pedLod?0:1],o=l.P.mat(e);o<0&&(l=this.kinds[t].L[1],o=l.P.mat(e)),o>=0&&l.an.set([n,i,s,0],o*4)}slot(t,e,n=t.yaw){return[t.x+Math.cos(n)*e,t.z-Math.sin(n)*e]}fits(t,e,n,i,s,a){let l={x:t,z:e};for(let o of i){let[h,c]=this.slot(l,o[1],n);if(!this.ok(h,c,s))return!1}return!a||this.ok(t+Math.sin(n)*1.05,e+Math.cos(n)*1.05,.22)}person(t,e){let n=t>=8?.99+Math.random()*.03:(t%2?1.02:1.045)+Math.random()*(e.solo?.05:.02);return{id:t,kind:this.ix.get(t),ph:Math.random(),rate:.93+Math.random()*.14,sc:n,top:e.sport?[14,15,4,5,13][Math.random()*5|0]:Math.random()*12|0,um:Math.random()*Ch.length|0,vis:0,yaw:0,...e}}posts(t,e){let n=this.list.filter(l=>l.post),i=this.shops,s=this.boot,a=this.q.peds>30?7:2;if(i&&this.ix.has(8)){let l=n.filter(c=>c.id===8).length,o=Math.floor(t.x/60),h=Math.floor(t.z/60);for(let c=-1;c<=1;c++)for(let f=-1;f<=1;f++)for(let u of i.grid.get(o+c+"_"+(h+f))||[]){if(l>=a||!(u.cat===4?u.k%2===0:u.cat===3?u.k%3===0:u.cat===5&&u.k%11===0)||n.some(v=>v.sid===u.i||Math.hypot(v.x-u.x,v.z-u.z)<14))continue;let d=Math.hypot(u.x-t.x,u.z-t.z);if(d>88||s&&d<26)continue;let p=Math.max(.5,u.w/2-.5),x=u.x+Math.sin(u.yaw)*1.05+Math.cos(u.yaw)*p,m=u.z+Math.cos(u.yaw)*1.05-Math.sin(u.yaw)*p;if(!this.ok(x,m,.18))continue;let g=this.person(8,{post:1,sid:u.i,x,z:m,yaw:u.yaw,clip:2,g:this.uid++});this.list.push(g),n.push(g),l++}}if(!e&&this.ix.has(9)&&!n.some(l=>l.id===9)&&this.trees?.length)for(let l=0;l<6;l++){let o=this.trees[Math.random()*this.trees.length|0],h=Math.hypot(o[1]-t.x,o[2]-t.z),c=Math.random()*6.28,f=o[1]+Math.cos(c)*1.6,u=o[2]+Math.sin(c)*1.6,d=Math.random()*6.28;if(h<(s?24:9)||!this.ok(f,u,.3)||!this.ok(f+Math.sin(d)*.95,u+Math.cos(d)*.95,.3))continue;let p=this.person(9,{post:1,x:f,z:u,yaw:d,clip:2,g:this.uid++});this.list.push(p);break}this.piles=this.list.filter(l=>l.id===9&&l.post).map(l=>({id:l.g,x:l.x+Math.sin(l.yaw+.75)*1.25,z:l.z+Math.cos(l.yaw+.75)*1.25}))}ok(t,e,n=.32){let i=this.w.ground;for(let[l,o]of[[0,0],[n,0],[-n,0],[0,n],[0,-n]]){let h=i.kindAt(t+l,e+o);if(h<=0||h>5)return!1}let s=!1,a=()=>{s=!0};return this.w.walls(t,e,.42,a),i.solids(t,e,.22,a),!s}lane(t,e,n,i,s,a){let l=this.g,o=l.X[n]-l.X[e],h=l.Z[n]-l.Z[e],c=Math.hypot(o,h)||1,f=t.c<=6,u=t.c>=11?(a-.5)*Math.max(1,t.w-1.6):s*(t.w/2+(f?1.85+a*2.1:1.75+a*.95));return[l.X[e]+o*i+h/c*u,l.Z[e]+h*i-o/c*u,o/c,h/c,c]}update(t,e,n,i){let s=this.g,a=Bt.uWet.value>.5,l=Bt.uWind.value,o=0;if(this.mt=(this.mt||0)-t,this.mt<0){this.mt=1.2;let c=s.nearest(e.x,e.z,f=>f.c>=2&&f.c<=12,1);this.mall=!!c&&c.w.c===11&&c.d<40,this.park=!!c&&(c.w.c===12||c.w.c>=9&&this.w.ground.kindAt(e.x+14,e.z)===2||[[25,0],[-25,0],[0,25],[0,-25]].some(([f,u])=>{let d=this.w.ground.kindAt(e.x+f,e.z+u);return d===2||d===255})),this.posts(e,a)}let h=this.q.peds*(this.mall?1.4:1);for(;this.list.length<h&&o++<(this.boot?3:500);){let c=Math.random()*6.283,f=(this.boot?50:7)+Math.random()*70,u=s.nearest(e.x+Math.cos(c)*f,e.z+Math.sin(c)*f,O=>O.c>=2&&O.c<=12&&O.c!==10,1);if(!u||u.d>30||u.h>.2)continue;let d=Math.random()<.5?1:-1,p=Math.random(),x=u.w.n[u.k],m=u.w.n[u.k+1],[g,v,_,M]=this.lane(u.w,x,m,u.t,d,p),w=this.party(u.w.c===11,a),b=Math.random()<.5?1:-1,y=Math.atan2(_*b,M*b);if(Math.hypot(g-e.x,v-e.z)<5||!this.fits(g,v,y,w.m,.3,w.pram)||this.list.some(O=>Math.abs(O.x-g)+Math.abs(O.z-v)<2.2))continue;let S=this.uid++,I=w.m.length===1,R=Math.random()*Ch.length|0,U=null;for(let[O,T,P,N]of w.m){let[E,C]=this.slot({x:g,z:v},T,y),A=this.person(O,{solo:I,sport:w.run,g:S,x:E,z:C,yaw:y,um:I?R:Math.random()*Ch.length|0,day:P,wet:N,clip:a?N:P});U?(A.lead=U,A.off=T,U.mem.push(A)):(U=A,Object.assign(A,{w:u.w,k:u.k,t:u.t,dir:b,sd:d,of:p,v:w.v,pram:w.pram,run:w.run,m:w.m,mem:[],first:1}),I&&!w.run&&Math.random()<.2&&(A.clip=2)),this.list.push(A)}}this.boot=1,this.kinds.forEach(c=>c.L.forEach(f=>f.P.begin()));for(let c of[this.um,this.pram,this.broom])c.begin();for(let c of this.list){let f=this.D[c.kind],u=Math.hypot(c.x-e.x,c.z-e.z)>140;if(c.post){c.ph+=t/(c.id===9?2.5:11),(u||a&&c.id===9)&&(c.dead=1);continue}if(c.lead)continue;if(u){c.dead=1;continue}c.clip!==2&&(c.clip=a?c.wet:c.day);let d=(1-Et(-(Math.sin(c.yaw)*l.x+Math.cos(c.yaw)*l.y)*.018,-.1,.25))*(c.run?f.rst*c.sc/f.rdur*(.9+.16*c.rate-.1):c.v||f.stride*c.sc/f.dur*c.rate),p=0;if(c.clip!==2){let m=c.w,[g,v,_,M,w]=this.lane(m,m.n[c.k],m.n[c.k+1],c.t,c.sd,c.of),b=Math.atan2(_*c.dir,M*c.dir);c.first&&(c.yaw=b);let y=g-c.x,S=v-c.z,I=y*M*c.dir-S*_*c.dir,R=b+Et(I*.35,-.45,.45),U=c.x-e.x,O=c.z-e.z,T=Math.hypot(U,O);T<3.6&&Math.sin(c.yaw)*-U+Math.cos(c.yaw)*-O>0&&(R+=(Math.sin(c.yaw)*O-Math.cos(c.yaw)*U>0?-1:1)*.5*(1-T/3.6));let P=c.run?3.4:c.mem.length?2.3:1.5;for(let K of this.list)if(K.g!==c.g){let W=K.x-c.x,j=K.z-c.z;if(W>P||W<-P||j>P||j<-P)continue;let rt=Math.hypot(W,j);rt<P&&rt>.01&&(Math.sin(c.yaw)*W+Math.cos(c.yaw)*j)/rt>.3&&(R+=(Math.sin(c.yaw)*j-Math.cos(c.yaw)*W>0?-1:1)*.45*(P-rt))}let N=ie(R-c.yaw),E=Math.abs(N)>.9?.35:1;c.yaw=ie(c.yaw+Et(N*3,c.mem.length?-1.5:-2.4,c.mem.length?1.5:2.4)*t);let C=d*E,A=c.x+Math.sin(c.yaw)*C*t,F=c.z+Math.cos(c.yaw)*C*t,z=(K,W,j)=>{A+=K*j,F+=W*j};this.w.walls(A,F,.34,z),this.w.ground.solids(A,F,.26,z);for(let K of c.mem){let[W,j]=this.slot({x:A,z:F},K.off,c.yaw),rt=(ut,ht,Ct)=>z(ut,ht,Math.min(Ct,.03));this.w.walls(W,j,.34,rt),this.w.ground.solids(W,j,.26,rt)}let V=this.w.cross(c.x,c.z,A,F);c.chk=(c.chk||0)-t;let X=!1;if(c.chk<=0){if(c.chk=.22+Math.random()*.08,X=!this.fits(c.x+Math.sin(b)*(c.run?1.7:1.15),c.z+Math.cos(b)*(c.run?1.7:1.15),b,c.m,.22,c.pram),this.ok(c.x,c.z,.12))c.vis=0;else if(++c.vis>2){c.dead=1;continue}}X&&i-(c.last||-9)>2.5?(c.dir=-c.dir,c.last=i,c.jam=(c.jam||0)+1,c.jam>4&&(c.dead=Math.hypot(c.x-e.x,c.z-e.z)>25?1:0)):X&&i-c.last>1.2?c.mem.length||c.pram?Math.hypot(c.x-e.x,c.z-e.z)>25&&(c.dead=1):(c.clip=2,c.ph=Math.random()):i-(c.last||0)>12&&(c.jam=0),!V&&this.w.ground.kindAt(A,F)>0&&(p=Math.hypot(A-c.x,F-c.z)/t,p=Math.min(p,C),c.x=A,c.z=F,c.t+=(Math.sin(c.yaw)*_+Math.cos(c.yaw)*M)*C*t/w),c.t>1?c.k+2<m.n.length?(c.k++,c.t=0):(c.t=1,c.dir=-1):c.t<0&&(c.k>0?(c.k--,c.t=1):(c.t=0,c.dir=1)),c.ph+=p*t/((c.run?f.rst:f.stride)*c.sc)}else c.ph+=t/6.5;if(c.first=0,!t)continue;for(let m of c.mem){let[g,v]=this.slot(c,m.off),_=this.D[m.kind],M=g-m.x,w=v-m.z,b=Math.hypot(M,w),y=(d*1.7+.5)*t;b>y&&(M*=y/b,w*=y/b);let S=m.x+M,I=m.z+w,R=(U,O,T)=>{S+=U*T,I+=O*T};this.w.walls(S,I,.3,R),this.w.ground.solids(S,I,.24,R),!this.w.cross(m.x,m.z,S,I)&&this.w.ground.kindAt(S,I)>0&&(m.ph+=Math.min(Math.hypot(S-m.x,I-m.z),d*1.7*t)/((c.run?_.rst:_.stride)*m.sc),m.x=S,m.z=I),m.gap=Math.hypot(g-m.x,v-m.z),m.yaw=ie(m.yaw+Et(ie(c.yaw-m.yaw)*5,-3,3)*t),m.gap>2.5&&(c.dead=Math.hypot(c.x-e.x,c.z-e.z)>20?1:c.dead)}let x=c.mem.some(m=>m.gap>.22);for(let m of c.mem)m.clip=c.run?11:x&&!(a&&m.wet===1)?0:a?m.wet:m.day;x&&!c.pram&&!c.run&&c.clip>2&&(c.clip=a?1:0)}this.list.some(c=>c.dead||c.lead?.dead)&&(this.list=this.list.filter(c=>!c.dead&&!c.lead?.dead));for(let c of this.list){let f=Math.hypot(c.x-n.x,c.z-n.z),u=this.D[c.kind];if(f<(c.id>9&&c.id<12?1.1:1.5))continue;let d=this.kinds[c.kind].L[f<this.q.pedLod?0:1],p=d.P.add(c.x,.13,c.z,c.yaw,c.sc);if(p<0&&(d=this.kinds[c.kind].L[1],p=d.P.add(c.x,.13,c.z,c.yaw,c.sc)),p>=0&&(d.an.set([c.ph,c.clip,c.top,0],p*4),l.z>.2)){let g=-.0105*(1+.25*Math.sin(i*3.1+c.g)),v=p*16;d.P.a[v+4]=l.x*g,d.P.a[v+6]=l.y*g}let x=Math.sin(c.yaw),m=Math.cos(c.yaw);if(c.clip===1||c.clip===5){let g=c.clip===5,v=g?u.h5:u.hu,_=c.x+(v[0]*m+v[2]*x)*c.sc,M=c.z+(-v[0]*x+v[2]*m)*c.sc;this.e.set(.1+.02*Math.sin(c.ph*12.57),c.yaw,(g?-.3:-.13)+.012*Math.sin(c.ph*6.28),"YXZ"),this.M.makeRotationFromEuler(this.e),g&&this.M.scale(this.v0[0].set(1.32,1.06,1.32)),this.M.setPosition(_,.13+v[1]*c.sc+.012*Math.sin(c.ph*12.57),M);let w=this.um.mat(this.M);w>=0&&this.um.ms[0].instanceColor.array.set(Ch[c.um],w*3)}if(c.pram&&this.pram.add(c.x+x*.87*c.sc,.13,c.z+m*.87*c.sc,c.yaw,1),c.id===9&&c.clip===2){let g=c.ph%1*6.28318,v=Math.sin(g),_=Math.max(0,-Math.cos(g)),[M,w,b,y]=this.v0,S=c.sc;M.set(-.14+.05*v,1.3,.16).multiplyScalar(S),w.set(.42*v,.03+.1*_,.86-.1*v*v).multiplyScalar(S),b.copy(M).sub(w);let I=b.length();b.normalize(),y.set(1,0,0).cross(b).normalize();let R=new k().crossVectors(b,y),U=new Rt().makeRotationY(c.yaw);this.M.makeBasis(R,b,y).setPosition(w).premultiply(U),this.M.scale(M.set(1,Math.max(.8,I/1.5),1));let O=this.M.elements;O[12]+=c.x,O[13]+=.13,O[14]+=c.z,this.broom.mat(this.M)}}for(let c of this.guests)c.draw(this,n);this.kinds.forEach(c=>c.L.forEach(f=>{f.P.end(),f.an.needsUpdate=!0}));for(let c of[this.um,this.pram,this.broom])c.end()}};var k0=[[.02,.2,.5],[.74,.46,.02],[.02,.44,.38],[.035,.035,.04],[.5,.5,.5],[.32,.03,.03],[.05,.1,.07],[.55,.5,.4]],WM=[[.72,.72,.7],[.03,.03,.035],[.3,.33,.36],[.42,.02,.02],[.02,.16,.4],[.55,.5,.36],[.24,.45,.42],[.62,.3,.3]],qM=[[.62,.62,.6],[.03,.03,.035],[.4,.02,.02],[.55,.3,.32],[.05,.15,.35],[.3,.32,.34]],XM=[[.03,.1,.32],[.42,.05,.22],[.05,.28,.22],[.5,.4,.04],[.28,.29,.31],[.3,.1,.36]],wd={y:[.8,.5,.03],b:[.02,.22,.56],k:[.05,.05,.055]},YM=r=>{let t=r&32768?-1:1,e=r>>10&31,n=r&1023;return t*(e?2**(e-15)*(1+n/1024):n/1024*2**-14)},$M=r=>r.replace(/\.\d+$/,"");function Ph(r,t,e=[0,0,0],n){r.updateWorldMatrix(!0,!0);let i=r.matrixWorld.clone().invert(),s=new Map,a=new Rt().makeTranslation(-e[0],-e[1],-e[2]);for(let c of t)r.getObjectByName(c)?.traverse(f=>{if(!f.isMesh)return;let u=f.geometry.clone().applyMatrix4(new Rt().multiplyMatrices(i,f.matrixWorld).premultiply(a));for(let p in u.attributes)["position","normal","uv"].includes(p)||u.deleteAttribute(p);u.attributes.uv||u.setAttribute("uv",new Yt(new Float32Array(u.attributes.position.count*2),2));let d=$M(f.material.name);s.set(d,[...s.get(d)||[],u]),n.src[d]||=f.material});let l=[],o={taillight:1,headlight:2,screen:3,reflector:4,cbulb:5,cember:6};for(let[c,f]of[...s]){let u=n.src[c];if(u.map||u.transparent||c==="cglass"||c==="poncho")continue;s.delete(c);let d=["paint","helmet","dbox"].includes(c),p=d?[1,1,1]:u.color.toArray(),x=[d?c==="dbox"?.7:.28:c==="visor"?.06:u.roughness,d?0:u.metalness,o[c]||0,d?1:0];for(let m of f){let g=m.attributes.position.count,v=new Float32Array(g*3),_=new Float32Array(g*4);for(let M=0;M<g;M++)v.set(p,M*3),_.set(x,M*4);m.setAttribute("col",new Yt(v,3)),m.setAttribute("pm",new Yt(_,4)),m.deleteAttribute("uv"),l.push((m.index||m.setIndex([...Array(g).keys()]),m))}}let h=[...s].map(([c,f])=>[f.length>1?ve(f.map(u=>(u.index||u.setIndex([...Array(u.attributes.position.count).keys()]),u))):f[0],n(c)]);return l.length?[[l.length>1?ve(l):l[0],n.veh()],...h]:h}var G0={taillight:"vec3(6.,.12,.06)*(.12+uNight)",headlight:"vec3(6.,5.6,4.6)*(.05+uNight)",screen:"vec3(.10,.42,.50)*(.5+uNight)",reflector:"vec3(.9,.25,.02)*uNight*.4",cbulb:"vec3(1.,.62,.28)*(.35+9.*uNight)",cartsign:"diffuseColor.rgb*uNight*.55",cember:"vec3(1.,.18,.02)*(.5+1.2*uNight)*(.8+.2*sin(uTime*5.))"};function V0(){let r={},t=e=>r[e]||=(()=>{let n=t.src[e],i=["paint","helmet","dbox","poncho"].includes(e);if(e==="visor")return Nt(new Wt({color:461066,roughness:.06,side:ae}),null,"vz");if(e==="cglass")return Nt(new Wt({color:10466484,roughness:.05,transparent:!0,opacity:.16,depthWrite:!1}),null,"cgl");let s=i?e==="poncho"?new ze({roughness:.38,side:ae,clearcoat:.4,clearcoatRoughness:.3}):new ze({roughness:e==="dbox"?.7:.3,clearcoat:e==="dbox"?0:1,clearcoatRoughness:.08}):n.clone();s.name=e,s.map&&(s.map.anisotropy=8),["ccream","sage","cred","cyel","cblue","cgreen","cdark","cartsign","crepe"].includes(e)&&(s.side=ae);let a=G0[e];return Nt(s,a&&(l=>{l.fragmentShader=l.fragmentShader.replace("#include <emissivemap_fragment>",`totalEmissiveRadiance+=${a};`)}),"cy"+e+(s.map?"m":""))})();return t.src={},t.veh=e=>r["veh"+(e||"")]||=Nt(new Wt({name:"veh",side:ae}),n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;uniform vec4 uWind;attribute vec3 col;attribute vec4 pm;varying vec3 vCl;varying vec4 vPm;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vCl=col;vPm=pm;`+(e?"vec2 wL=uWind.xy*mat2(instanceMatrix[0].xz,instanceMatrix[2].xz)*.077;float hb=max(position.y-.6,0.);transformed.xz+=wL*uWind.z*hb*hb*(.16+.05*sin(uTime*3.7+position.x*3.))+vec2(sin(uTime*2.3+position.x*9.),cos(uTime*2.+position.z*9.))*.02*hb*(1.+uWind.z*2.);":"")),n.fragmentShader=n.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
varying vec3 vCl;varying vec4 vPm;`).replace("#include <color_fragment>",`diffuseColor.rgb=vCl;
#if defined(USE_COLOR) || defined(USE_COLOR_ALPHA) || defined(USE_INSTANCING_COLOR)
diffuseColor.rgb*=mix(vec3(1.),vColor.rgb,vPm.w);
#endif`).replace("#include <roughnessmap_fragment>","float roughnessFactor=vPm.x;").replace("#include <metalnessmap_fragment>","float metalnessFactor=vPm.y;").replace("#include <emissivemap_fragment>",`int glw=int(vPm.z+.5);if(glw>0)totalEmissiveRadiance+=${["",...["taillight","headlight","screen","reflector","cbulb","cember"].map((i,s)=>`glw==${s+1}?${G0[i]}:`)].join("")}vec3(0.);`)},"cyveh"+(e||"")),t}var Yo={bike:{R:.345,f:[0,.345,.62],r:[0,.345,-.45],c:[0,.285,0]},ebike:{R:.232,f:[0,.232,.68],r:[0,.232,-.56]}},Ih=class r{constructor(t,e,n,i,s,a,l){Object.assign(this,{g:i,q:s,w:a,list:[],t:0});let o=(d,p,x,m,g=!0)=>{let v=new We(t,Ph(d,p,m,l),x,!0,g);return v.ms.forEach(_=>{_.userData.near=1,_.layers.enable(0)}),v},[h,c]=e,[f,u]=s.cyc>12?[10,34]:[4,16];this.P={bike:[o(h,["bike_frame","bike_steer"],f),o(n,["bike_lo"],u)],ebike:[o(c,["bike_frame","bike_steer"],f),o(n,["ebike_lo"],u)]},this.W={bike:o(h,["wheel_front"],f*2,Yo.bike.f),ebike:o(c,["wheel_front"],f*2,Yo.ebike.f)},this.crank=o(h,["crank"],f,Yo.bike.c),this.pedal=o(h,["pedal_a"],f*2,[-.118,.115,0]),this.hel=o(n,["helmet"],40),this.box=o(n,["dbox"],20),this.lab={y:o(n,["dlabel_y"],12),b:o(n,["dlabel_b"],12)},this.capes=new Map,Ph(n,["poncho"],[0,0,0],l),this.scene=t,this.mat=l,this.all=[...this.P.bike,...this.P.ebike,this.W.bike,this.W.ebike,this.crank,this.pedal,this.hel,this.box,this.lab.y,this.lab.b],this.M=new Rt,this.A=new Rt,this.B=new Rt,this.e=new Hn,this.v=new k,this.heads=new Map}reset(){this.list.length=0,this.boot=0}static ok(t){return t.c>=2&&t.c<=13&&t.c!==11&&t.c!==12&&t.c!==10&&t.w>=3}off(t,e){return e.c<=4?Math.max(1.2,e.w/2-.55-t.of*1.35):Math.max(.5,e.w/2-.5-t.of*.25)}pick(t,e,n){let i=this.g,s=Math.atan2(i.X[e]-i.X[t],i.Z[e]-i.Z[t]),a=[];for(let[o,h]of i.adj[e]){let c=i.ways[o];if(r.ok(c))for(let f of[h+1,h-1]){if(f<0||f>=c.n.length||c.one&&f<h||c.n[f]===t||i.broken(o,Math.min(h,f)))continue;let u=c.n[f],d=Math.abs(ie(Math.atan2(i.X[u]-i.X[e],i.Z[u]-i.Z[e])-s));d>2.2||a.push([c,u,(c===n?5:1)*(d<.4?3:1)*(c.c===9?.25:1)])}}if(!a.length)return null;let l=Math.random()*a.reduce((o,h)=>o+h[2],0);for(let o of a)if((l-=o[2])<=0)return o;return a[0]}extend(t){let e=this.g,n=this.pick(t.a,t.b,t.w),i=e.X[t.b]-e.X[t.a],s=e.Z[t.b]-e.Z[t.a],a=Math.hypot(i,s)||1,l=i/a,o=s/a,h=this.off(t,t.w),c=e.X[t.b],f=e.Z[t.b],u=e.signal(t.b)&&e.adj[t.b].length>1;if(!n){t.path.push({x:c-o*h,z:f+l*h,h:e.H[t.b],w:t.w,end:1}),t.end=1;return}let d=e.X[n[1]]-c,p=e.Z[n[1]]-f,x=Math.hypot(d,p)||1,m=d/x,g=p/x,v=this.off(t,n[0]),_=l*g-o*m,M,w;if(Math.abs(_)<.3){let b=(h+v)/2,y=-(o+g),S=l+m,I=Math.hypot(y,S)||1;M=c+y/I*b,w=f+S/I*b}else{let b=c-o*h,y=f+l*h,S=c-g*v,I=f+m*v,R=Et(((S-b)*g-(I-y)*m)/_,-14,14);M=b+l*R,w=y+o*R}t.path.push({x:M,z:w,h:e.H[t.b],w:t.w,sig:u,right:_>.5,turn:Math.abs(_)>.5}),t.a=t.b,t.b=n[1],t.w=n[0]}spawn(t,e,n){let i=this.g;for(let s=0;s<10;s++){let a=Math.random()*6.283,l=e+Math.random()*(n-e),o=i.nearest(t.x+Math.cos(a)*l,t.z+Math.sin(a)*l,r.ok,1);if(!o||o.d>40||o.h>.3)continue;let h=o.w,c=h.one||Math.random()<.5?1:-1,f=Math.random(),u=f<.42?"bike":"ebike",d=u==="ebike"&&Math.random()<.36?Math.random()<.6?"y":"b":null,p=this.peds,x=y=>y[Math.random()*y.length|0];if(h.c===9&&Math.random()<.6)continue;let m=Math.random()<(d?.92:.5),g=u==="bike"&&Math.random()<.14&&p.ix.has(12)?12:x(m?p.men:p.women),v={type:u,id:g,kind:p.ix.get(g),del:d,w:h,of:Math.random(),a:h.n[c>0?o.k:o.k+1],b:h.n[c>0?o.k+1:o.k],path:[],sc:1+Math.random()*.03,ph:Math.random(),wa:0,v:3,yaw:0,lean:0,sh:0,hl:u==="bike"?.85:.8,hw:.3,cruise:u==="bike"?g===12?2.9:3.4+Math.random()*1.9:(d?6.2:5.2)+Math.random()*1.2,top:d?d==="y"?12:13:Math.random()*12|0,col:x(u==="bike"?Math.random()<.55?k0.slice(0,3):k0:WM),hat:u==="ebike"?Math.random()<.96:Math.random()<.12,hc:d?wd[d]:x(qM),cape:Math.random()<(u==="ebike"?.72:.5)?x(XM):null,box:d?wd[d]:u==="ebike"&&Math.random()<.12?wd.k:null,stop:10.5+Math.random()*3,wait:0,free:0,pedal:1},_=i.X[v.b]-i.X[v.a],M=i.Z[v.b]-i.Z[v.a],w=Math.hypot(_,M)||1,b=this.off(v,h);if(v.x=o.x-M/w*b,v.z=o.z+_/w*b,v.y=o.h,v.yaw=Math.atan2(_,M),!(this.w.ground.kindAt(v.x,v.z)>0&&h.c<9)&&!(Math.hypot(v.x-t.x,v.z-t.z)<e*.8||this.list.some(y=>Math.hypot(y.x-v.x,y.z-v.z)<3)||this.cars?.some(y=>Math.hypot(y.x-v.x,y.z-v.z)<y.hl+1.6))){for(v.path.push({x:v.x,z:v.z,h:o.h,w:h});v.path.length<5&&!v.end;)this.extend(v);return v.s=0,v.v=v.cruise*.8,this.list.push(v),v}}}update(t,e,n,i,s){let a=this.q.cyc*(s?.75:1);if(this.list.length<a)for(let l=0;l<(this.boot?1:60);l++)this.list.length<a&&this.spawn(e,this.boot?75:9,this.boot?170:130);this.boot=1,this.night=s;for(let l=this.list.length-1;l>=0;l--){let o=this.list[l],h=o.path,c=Math.sin(o.yaw),f=Math.cos(o.yaw),u=Math.hypot(o.x-e.x,o.z-e.z);if(u>210||o.lost>2&&u>30){this.list.splice(l,1);continue}if(!t)continue;for(;h.length<5&&!o.end;)this.extend(o);let d=h[0],p=h[1];if(!p){this.list.splice(l,1);continue}let x=Math.hypot(p.x-d.x,p.z-d.z)||.01,m=(p.x-d.x)/x,g=(p.z-d.z)/x,v=(o.x-d.x)*m+(o.z-d.z)*g;Math.abs(ie(Math.atan2(m,g)-o.yaw))<.7&&(o.s+=Et(v-o.s,-o.v*t,o.v*t)*.5);let M=Bt.uWind.value,w=c*M.x+f*M.y,b=o.cruise*Et(1+w*(o.type==="bike"?.022:.008),.62,1.12),y=!1,S=(gt,at,Gt,Xt,Ot,Me=.5)=>{let Qt=gt-o.x,Le=at-o.z,se=Qt*c+Le*f;if(se<.1||se>13)return 0;let De=Qt*f-Le*c;if(Math.abs(De)>Ot)return 0;let Te=se-Gt-o.hl-Me;return b=Math.min(b,Te<.1?0:Math.min(o.cruise,Xt+Te*.8)),De||.01},I=null;for(let gt of this.list)if(gt!==o&&Math.abs(gt.x-o.x)<14&&Math.abs(gt.z-o.z)<14){let at=Math.abs(ie(gt.yaw-o.yaw));at<1.3?S(gt.x,gt.z,gt.hl,gt.v*Math.cos(at),.62)&&gt.v<o.cruise-.5&&(I=gt):at<2.3&&S(gt.x,gt.z,.5,0,.7)}if(o.wait<6){for(let gt of this.cars||[])if(Math.abs(gt.x-o.x)<16&&Math.abs(gt.z-o.z)<16&&Math.abs(gt.y-o.y)<2){let at=Math.abs(ie(gt.yaw-o.yaw));S(gt.x,gt.z,at<.6||at>2.5?gt.hl:gt.hw+.6,at<1.2?gt.v:0,(at<.6||at>2.5?gt.hw:gt.hl*.8)+.42)}}Math.abs(e.y-o.y)<2&&S(e.x,e.z,.85,Math.max(0,e.v*Math.cos(ie(e.yaw-o.yaw))),.75)&&(I||=e,Math.abs(e.v)<o.cruise-1.2&&u<7&&(y=!0));let R=o.w&&p.w.w>=6&&b>0,U=f,O=-c,T=0;I&&R&&![...this.cars||[],...this.list,e].some(at=>{if(at===o||at===I)return!1;let Gt=at.x-o.x,Xt=at.z-o.z,Ot=Gt*c+Xt*f,Me=Gt*U+Xt*O,Qt=at.hl||.9;return Ot>-Qt-7&&Ot<Qt+9&&Me>.25&&Me<1.75+(at.hw||.3)})&&(T=1.15,o.pass=1.4),o.pass=Math.max(0,(o.pass||0)-t),o.pass&&(T=1.15,o.sh>.6&&(b=Math.max(b,Math.min(o.cruise,(I?.v||0)+1.8)))),o.sh+=Et(T-o.sh,-.9*t,1.1*t);let P=x-o.s;if(o.free=Math.max(0,o.free-o.v*t),!o.free)for(let gt=1,at=P;gt<h.length&&at<30;gt++){let Gt=h[gt];if(Gt.sig&&!(Gt.right&&Gt.turn)){let Xt=Eh(o.yaw,i),Ot=at-o.stop;if(at<o.stop-3.5){o.free=32;break}Xt>0&&!(Xt===1&&Ot<1.5)&&(b=Math.min(b,Math.max(0,Ot*.7)));break}if(h[gt+1])at+=Math.hypot(h[gt+1].x-Gt.x,h[gt+1].z-Gt.z);else break}let N=1.3+o.v*.32,E=0,C=o.s+N;for(;E+2<h.length;){let gt=Math.hypot(h[E+1].x-h[E].x,h[E+1].z-h[E].z);if(C<=gt)break;C-=gt,E++}let A=h[E],F=h[E+1],z=Math.hypot(F.x-A.x,F.z-A.z)||.01,V=Math.min(1,C/z),X=(F.x-A.x)/z,K=(F.z-A.z)/z,W=Re(A.x,F.x,V)+K*o.sh,j=Re(A.z,F.z,V)-X*o.sh,rt=ie(Math.atan2(W-o.x,j-o.z)-o.yaw);b=Math.min(b,o.cruise*Et(1.25-Math.abs(rt)*1.1,.28,1));let ut=b<o.v?Math.max(-4.5,(b-o.v)*2.8):Math.min(o.type==="bike"?.9:1.5,(b-o.v)*1.2);o.v=Math.max(0,o.v+ut*t),o.v<.06&&b<.1&&(o.v=0),o.wait=o.v<.3||o.wait>6&&o.wait<9?o.wait+t:0;let ht=Et(rt*2.6,-1.9,1.9)*Et(o.v/1.6,0,1);o.yaw=ie(o.yaw+ht*t),o.lean=Re(o.lean,Et(-ht*o.v/9.8+(M.x*f-M.y*c)*.009,-.32,.32),1-Math.exp(-6*t)),o.steer=ht,o.x+=Math.sin(o.yaw)*o.v*t,o.z+=Math.cos(o.yaw)*o.v*t;for(let gt of this.cars||[]){let at=o.x-gt.x,Gt=o.z-gt.z;if(Math.abs(at)>8||Math.abs(Gt)>8||Math.abs(gt.y-o.y)>2)continue;let Xt=Math.sin(gt.yaw),Ot=Math.cos(gt.yaw),Me=at*Xt+Gt*Ot,Qt=at*Ot-Gt*Xt,Le=gt.hl+.5-Math.abs(Me),se=gt.hw+.34-Math.abs(Qt);if(Le>0&&se>0){let De=Math.min(se,2.2*t),Te=Math.min(Le,2.5*t);se<Le?(o.x+=Ot*Math.sign(Qt)*De,o.z-=Xt*Math.sign(Qt)*De):(o.x+=Xt*Math.sign(Me)*Te,o.z+=Ot*Math.sign(Me)*Te,o.v*=.9)}}for(o.s+=o.v*t,o.wa+=o.v*t/Yo[o.type].R,o.v>.4&&(o.pt=(o.pt||0)-t,o.pt<0&&(o.pedal=Math.random()<.8?1:0,o.pt=o.pedal?4+Math.random()*9:1+Math.random()*2),o.pedal&&ut>-1&&(o.ph+=o.v*t/4.6));o.s>=x&&h.length>2;)o.s-=x,h.shift(),x=Math.hypot(h[1].x-h[0].x,h[1].z-h[0].z)||.01;o.s>=x&&h[1].end&&(o.lost=9,o.v=0),d=h[0],p=h[1];let Ct=Et(o.s/x,0,1);o.y=Re(d.h,p.h,Ct),o.dev=Math.abs((o.x-d.x)*(p.z-d.z)/x-(o.z-d.z)*(p.x-d.x)/x),o.lost=o.lost===9?9:o.dev>4.5?(o.lost||0)+t:0,y&&this.ring&&i-(this.rang||-99)>9&&(this.rang=i,this.ring(o.type,Et(1-u/9,.15,.8)))}}head(t,e,n,i){let s=t.ex[7],a=t.N,l=(n%1+1)%1*a,o=Math.floor(l),h=l-o,c=t.id*1e4+e*100,f=x=>{let m=this.heads.get(c+x);if(!m){m=new Float32Array(12);let g=((e*a+x)*t.nb*3+s*3)*4;for(let v=0;v<12;v++)m[v]=YM(t.m[g+v]);this.heads.set(c+x,m)}return m},u=f(o%a),d=f((o+1)%a),p=x=>u[x]+(d[x]-u[x])*h;return i.set(p(0),p(1),p(2),p(3),p(4),p(5),p(6),p(7),p(8),p(9),p(10),p(11),0,0,0,1)}cape(t,e,n){let i=t.kind+t.type,s=this.capes.get(i);if(s)return s;let a=e.ex,l=t.type==="bike"?a[6]:1,[o,h]=t.type==="bike"?[1.083*l,.413*l]:[1.036,.376];this.head(e,n,0,this.B);let c=new k(a[0],a[1]-.155*a[4]/.1,a[2]-.045).applyMatrix4(this.B),f=c.y,u=c.z,d=t.type==="bike"?-.4*l:-.42,p=[[.078,f+.012,u+.082,f+.022,u-.082],[.115,f-.02,u+.115,f-.012,u-.11],[.225,f-.05,u+.17,f-.05,u-.16],[.285,f-.1,u+.235,f-.13,u-.2],[.36,Math.max(o+.15,(f+o)/2+.02),u+.36,f-.28,Math.min(u-.24,d+.1)],[.425,o+.105,h+.14,f-.42,d-.02],[.44,o+.02,h+.19,f-.53,d-.07],[.45,.74,h+.22,.76,d-.1],[.455,.58,h+.22,.62,d-.12]],x=48,m=[],g=[];p.forEach(([_,M,w,b,y],S)=>{let I=S/8;for(let R=0;R<x;R++){let U=R/x*6.28318,O=Math.sin(U),T=(O+1)/2,P=1+.05*I*I*Math.sin(U*9+S*.4)+.025*I*Math.sin(U*17);if(m.push(Math.cos(U)*_*P,b+(M-b)*(S>2&&S<7?T*T*(3-2*T):T),(w+y)/2+O*(w-y)/2*P),S<8){let N=(R+1)%x,E=S*x;g.push(E+R,E+N,E+x+N,E+R,E+x+N,E+x+R)}}});let v=new re;if(v.setAttribute("position",new Vt(m,3)),v.setIndex(g),v.computeVertexNormals(),v.attributes.normal.getY(2*x)<0){let _=v.attributes.normal.array;for(let M=0;M<_.length;M++)_[M]=-_[M];for(let M=0;M<g.length;M+=3)[g[M],g[M+1]]=[g[M+1],g[M]];v.setIndex(g)}return s=new We(this.scene,[[v,this.mat("poncho")]],6,!0,!0),s.ms.forEach(_=>{_.userData.near=1,_.layers.enable(0)}),this.capes.set(i,s),s.begin(),s}draw(t,e){for(let o of this.capes.values())o.begin();for(let o of this.all)o.begin();let n=this.M,i=this.A,s=this.B,a=this.q.pedLod*.9+4,l=(o,h,c)=>{if(h>=0)for(let f of o.ms)f.instanceColor&&f.instanceColor.array.set(c,h*3)};this.lights=[];for(let o of this.list){let h=Math.hypot(o.x-e.x,o.z-e.z);if(h>190||h<.9)continue;let c=t.D[o.kind],f=Yo[o.type],u=o.type==="bike"?c.ex[6]:1,d=o.sc*u;this.e.set(0,o.yaw,o.lean,"YXZ"),n.makeRotationFromEuler(this.e).setPosition(o.x,o.y+(o.y>.3?.02:0),o.z);let p=-1,x=i.copy(n).scale(this.v.set(d,d,d));if(h<a&&(p=this.P[o.type][0].mat(x),l(this.P[o.type][0],p,o.col),p>=0)){for(let v of[f.f,f.r])s.makeRotationX(o.wa).setPosition(...v).premultiply(x),this.W[o.type].mat(s);if(o.type==="bike"){let v=o.ph*6.28318,_=Math.cos(v),M=Math.sin(v);s.makeRotationX(v).setPosition(...f.c).premultiply(x),this.crank.mat(s);for(let w of[1,-1])s.makeTranslation(.118*w,.285+w*_*.17,w*M*.17).premultiply(x),this.pedal.mat(s)}}p<0&&(p=this.P[o.type][1].mat(x),l(this.P[o.type][1],p,o.col)),o.box&&(s.copy(n).scale(this.v.setScalar(1)),o.type==="ebike"&&(l(this.box,this.box.mat(s),o.box),o.del&&this.lab[o.del].mat(s)));let m=i.copy(n).scale(this.v.setScalar(o.sc)),g=o.type==="bike"?8:9;if(t.body(o.kind,m,o.ph,g,o.top,h),o.hat){this.head(c,g,o.ph,s).premultiply(m);let v=c.ex;s.multiply(new Rt().makeTranslation(v[0],v[1],v[2])).scale(this.v.set(v[3],v[5],v[4])),l(this.hel,this.hel.mat(s),o.hc)}if(this.night&&o.cape){let v=this.cape(o,c,g);l(v,v.mat(m),o.cape)}h<130&&o.y<1.5&&this.lights.push(o)}for(let o of[...this.all,...this.capes.values()])o.end()}};var Ps=(r,t,e=0)=>{let n=Math.sin(r*127.1+t*311.7+e*74.7)*43758.5453;return n-Math.floor(n)},$o=[{n:"cart_potato",x0:-.66,x1:1.72,z:.52,v:[-.15,-.8],lamp:[-.05,1.95,.3],steam:[-.2,1.52,0],who:[4,12,9,2]},{n:"cart_haws",x0:-.86,x1:.86,z:.5,v:[.05,-.82],lamp:[0,1.76,.05],who:[13,6,4]},{n:"cart_flowers",x0:-.72,x1:1.8,z:.54,v:[0,-.86],lamp:[0,1.8,0],who:[3,5,7,13]},{n:"cart_coffee",x0:-.82,x1:1.85,z:.62,v:[-.1,-.88],lamp:[0,1.96,.3],who:[0,1,5,2]},{n:"cart_pancake",x0:-.84,x1:1.9,z:.6,v:[-.15,-.86],lamp:[0,1.86,0],steam:[-.34,1.16,.02],who:[7,4,13]},{n:"cart_fruit",x0:-.86,x1:1.92,z:.62,v:[-.1,-.9],lamp:[0,1.95,.3],who:[6,13,12]},{n:"cart_balloons",x0:-.5,x1:.5,z:.45,v:[-.62,-.35],who:[12,5]}],Lh=class{constructor(t,e,n,i,s,a,l){Object.assign(this,{g:n,q:i,w:s,peds:a,seen:new Set,list:[],todo:[],last:[1e9,0]});let o=(f,u,d=!0)=>{let p=new We(t,Ph(e,[f],[0,0,0],l),u,d);return p.ms.forEach(x=>{x.userData.near=1,x.layers.enable(0)}),p};this.P=$o.map(f=>o(f.n,6)),this.P[6].ms.forEach(f=>{f.material.name==="veh"&&(f.material=l.veh(1))}),this.glass=o("haws_glass",6,!1);let h=new ln(1,1),c=Nt(new Wt({color:15921388,roughness:1,transparent:!0,depthWrite:!1}),f=>{f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;varying float vT;varying vec2 vQ;varying float vS;`).replace("#include <begin_vertex>","vec3 c0=instanceMatrix[3].xyz;vS=instanceMatrix[0].x;float a=fract(uTime*.22+vS);vT=a;vQ=position.xy;float z=.16+.62*a;vec3 transformed=vec3(0.);").replace("#include <project_vertex>","float wv=sin(uTime*.9+vS*17.+c0.x);vec4 wp4=vec4(c0+vec3(wv*.12*a+.22*a*a,a*1.15,cos(uTime*.7+vS*11.)*.10*a),1.);vec4 mvPosition=viewMatrix*wp4;mvPosition.xy+=position.xy*z;gl_Position=projectionMatrix*mvPosition;").replace("#include <beginnormal_vertex>","vec3 objectNormal=vec3(0.,1.,0.);"),f.fragmentShader=f.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
varying float vT;varying vec2 vQ;varying float vS;`).replace("#include <color_fragment>","float rr=length(vQ)*2.;float nn=fbm(vQ*3.2+vec2(vS*31.,-uTime*.35));diffuseColor.a=smoothstep(1.,.15,rr)*smoothstep(.25,.75,nn)*sin(3.1416*pow(vT,.6))*.34;")},"steam");this.steam=new We(t,[[h,c]],48,!1),this.steam.ms.forEach(f=>{f.receiveShadow=!1,f.renderOrder=5,f.layers.set(1)})}fits(t,e,n,i){let s=this.w.ground,a=Math.sin(n),l=Math.cos(n),o=(c,f)=>[t+a*f+l*c,e+l*f-a*c],h=(c,f,u)=>{let[d,p]=o(c,f),x=s.kindAt(d,p);if(x<1||x>5||x===2)return!1;let m=!1,g=()=>{m=!0};return this.w.walls(d,p,u+.25,g),s.solids(d,p,u,g),!m};for(let c=i.x0;c<=i.x1+.01;c+=(i.x1-i.x0)/4)for(let f of[-i.z,0,i.z])if(!h(c,f,.32))return!1;if(!h(i.v[0],i.v[1],.3))return!1;for(let c=i.x0-.3;c<=i.x1+.4;c+=.7)for(let f of[1.05,1.7])if(!h(c,f,.28))return!1;return!0}tryAt(t){let{w:e,k:n,s:i,sd:s,mall:a}=t,l=this.g,o=e.n[n],h=e.n[n+1],c=l.X[h]-l.X[o],f=l.Z[h]-l.Z[o],u=Math.hypot(c,f)||1,d=c/u,p=f/u,x=Ps(e.id,n,5),m=!1,g=a?[1,6,0,1,3,2,6,0][x*8|0]:[0,4,2,5,3,0,1,5,4,2][x*10|0],v=$o[g];for(let _ of[0,3,-3,6,-6,9,-9]){let M=i+_;if(!(M<2||M>u-2))for(let w of a?[e.w/2+3.2,e.w/2+2,e.w/2+.9,e.w/2-.2]:[e.w/2+1.55,e.w/2+1.9,e.w/2+2.4,e.w/2+3.2])for(let b of a?[1,-1]:[1]){let y=l.X[o]+d*M-p*w*s,S=l.Z[o]+p*M+d*w*s,I=(a?p:-p)*s*b,R=(a?-d:d)*s*b,U=Math.atan2(I,R);if(!(this.list.some(O=>Math.hypot(O.x-y,O.z-S)<22||O.ty===g&&Math.hypot(O.x-y,O.z-S)<90)||!this.fits(y,S,U,v)))return this.put(g,y,S,U,Ps(e.id,n,9)),!0}}return!1}put(t,e,n,i,s){let a=$o[t],l=Math.sin(i),o=Math.cos(i),h=(w,b)=>[e+l*b+o*w,n+o*b-l*w],c=this.peds,f=this.w.ground.extra,u=this.w.ground.extra,d={ty:t,x:e,z:n,yaw:i,ppl:[],solids:[]},p=(a.x0+a.x1)/2,x=(a.x1-a.x0)/2,m=w=>(Zn(u,w),w);{let w=h(p,0),b=a.z*.62,y=Math.max(.01,x-b);m([w[0],w[1],o*y,-l*y,b]),a.x1-a.x0<1.9;{let S=h((a.x0+Math.min(a.x1,.85))/2,0),I=(Math.min(a.x1,.85)-a.x0)/2-.2;for(let R of[-a.z+.25,a.z-.25]){let U=h((a.x0+Math.min(a.x1,.85))/2,R);m([U[0],U[1],o*I,-l*I,.22])}}}let g=(w,b,y,S,I,R)=>{let U=c.ix.get(w);if(U===void 0)return;let[O,T]=h(b,y),P=m([O,T,0,0,.24]);d.ppl.push({kind:U,x:O,z:T,yaw:i+S,clip:I,ph:Ps(O,T),sc:1,top:Ps(T,O)*12|0,cust:R,s:P,rate:1/(I===10?3.2:10+Ps(O,T,3)*4)})},v=a.who.filter(w=>c.ix.has(w));v.length&&g(v[s*v.length|0],a.v[0],a.v[1],t===6?.3:0,t===6?2:10);let _=s<.3?0:s<.72?1:2,M=t===1||t===6;for(let w=0;w<_;w++){let b=Ps(e,n,w+11),y=M&&w===1&&c.kids.length?c.kids:b<.5?c.men:c.women,S=y[Ps(n,e,w+3)*y.length|0];g(S,(w?.45:-.28)+(b-.5)*.2,a.z+.52+b*.14+(w?.06:0),Math.PI+(w?.28:-.18),2,1)}this.list.push(d)}update(t,e,n){let i=this.last,s=this.g;if(Math.hypot(e.x-i[0],e.z-i[1])>18){this.last=[e.x,e.z];let a=new Set;for(let l=-2;l<=2;l++)for(let o=-2;o<=2;o++){let h=s.cell?.(e.x+l*60,e.z+o*60);if(h)for(let c=0;c<h.length;c+=2)a.add(h[c]+"_"+h[c+1])}this.near=a;for(let l of a){if(this.seen.has(l))continue;let[o,h]=l.split("_").map(Number),c=s.ways[o];if(!c||c.c<4||c.c===10||c.c>11){this.seen.add(l);continue}let f=c.n[h],u=c.n[h+1],d=Math.hypot(s.X[u]-s.X[f],s.Z[u]-s.Z[f]),p=(s.X[f]+s.X[u])/2,x=(s.Z[f]+s.Z[u])/2;if(d<14||s.H[f]>.2||s.H[u]>.2){this.seen.add(l);continue}if(this.w.ground.kindAt(p,x)<0||Math.hypot(p-e.x,x-e.z)>150)continue;this.seen.add(l),this.onWay?.(c,h,d,c.c===11);let m=c.c===11,g=m?60:85,v=Math.max(1,Math.round(d/g));for(let _=0;_<v;_++)for(let M of[1,-1])Ps(o,h+_*7,M)<(m?.55:.42)&&this.todo.push({w:c,k:h,s:d*(_+.3+.4*Ps(o,h,_))/v,sd:M,mall:m})}}for(let a=0;a<(this.boot?1:30)&&this.todo.length;a++)this.tryAt(this.todo.shift());if(this.boot=1,n!==this.night){this.night=n;for(let a of this.list)for(let l of a.ppl)l.cust&&(l.s[4]=n?-9:.24)}for(let a of this.list)for(let l of a.ppl)l.ph+=t*l.rate;this.p=e}draw(t,e){for(let s of[...this.P,this.glass,this.steam])s.begin();this.on=[];let n=new Rt,i=new k(1,1,1);for(let s of this.list){let a=Math.hypot(s.x-e.x,s.z-e.z);if(a>160)continue;let l=$o[s.ty];if(!(this.P[s.ty].add(s.x,.13,s.z,s.yaw,1)<0)){if(s.ty===1&&this.glass.add(s.x,.13,s.z,s.yaw,1),this.on.push(s),l.steam&&a<60){let[o,h,c]=l.steam,f=Math.sin(s.yaw),u=Math.cos(s.yaw);for(let d=0;d<7;d++)n.identity(),n.elements[0]=(d+.5)/7,n.setPosition(s.x+f*c+u*o,.13+h,s.z+u*c-f*o),this.steam.mat(n)}for(let o of s.ppl){if(o.cust&&this.night)continue;let h=Math.hypot(o.x-e.x,o.z-e.z);h>120||h<1.2||(n.makeRotationY(o.yaw).scale(i.setScalar(o.sc)).setPosition(o.x,.13,o.z),t.body(o.kind,n,o.ph,o.clip,o.top,h))}}}for(let s of[...this.P,this.glass,this.steam])s.end()}lamp(t){if(!$o[t.ty].lamp)return null;let n=Math.sin(t.yaw),i=Math.cos(t.yaw);return[t.x+n*.4,t.z+i*.4]}};var Zo={clear:{v:1.6,g:.5,rain:0},day:{v:1.2,g:.5,rain:0},rain:{v:3.4,g:.45,rain:1},wind:{v:9.5,g:.62,rain:0},night:{v:2.2,g:.4,rain:1}},Nh=class{constructor(t,e){this.v=[0,0],this.speed=0,this.gust=0,this.mode=Zo.day;let n=this.n=[2500,7e3,13e3,2e4][e],i=new _r;i.setAttribute("position",new Vt([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),i.setIndex([0,1,2,0,2,3]);let s=new Float32Array(n*4);for(let l=0;l<s.length;l++)s[l]=Math.random();i.setAttribute("seed",new Ke(s,4)),i.instanceCount=n,this.fall=new k,this.cv=new k,this.last=null;let a=new cn({transparent:!0,depthWrite:!1,side:ae,uniforms:{...Bt,uFall:{value:this.fall},uCV:{value:this.cv},uPx:{value:.0012}},vertexShader:`attribute vec4 seed;uniform vec3 uFall,uCV;uniform float uPx;varying vec2 vU;varying vec3 vL;varying float vA;${Ho}
        void main(){vec3 B=vec3(34.,20.,34.);vec3 vel=vec3(uWind.x*.85,-7.6-2.6*seed.w,uWind.y*.85);vec3 p=seed.xyz*B+uFall*(.75+.25*seed.w)+vec3(0.,-uTime*(7.6+2.6*seed.w),0.);vec3 c=cameraPosition+vec3(0.,3.,0.);p=mod(p-c+B*.5,B)-B*.5+c;
        vec3 rel=vel-uCV;vec3 tail=p-rel*(.040+.026*seed.w);vec3 to=p-cameraPosition;float d=length(to);vec3 side=normalize(cross(rel,to))*max(.0034,d*uPx);vec3 q=mix(p,tail,position.y)+side*position.x;
        vec3 amb=mix(uHaze*1.35+.12,vec3(.045,.05,.065),step(.5,uNight));vL=amb+localLight(p,vec3(0.,1.,0.))*.42*step(.5,uNight);vU=vec2(position.x*2.,position.y);vA=(.20+.24*fract(seed.w*7.))*smoothstep(.7,2.2,d)*(1.-smoothstep(12.,17.,d))*step(.02,p.y);gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}`,fragmentShader:"varying vec2 vU;varying vec3 vL;varying float vA;void main(){float a=vA*(1.-vU.x*vU.x)*smoothstep(0.,.25,vU.y)*smoothstep(1.,.5,vU.y);gl_FragColor=vec4(vL*1.25,a);}"});this.mesh=new ne(i,a),this.mesh.frustumCulled=!1,this.mesh.renderOrder=20,this.mesh.layers.set(1),this.mesh.visible=!1,t.add(this.mesh),this.m=a}set(t){this.mode=Zo[t]||Zo.day,this.mesh.visible=!!this.mode.rain}update(t,e,n,i){let s=this.mode,a=.55+.35*Math.sin(e*.037)+.16*Math.sin(e*.21),l=.5+.5*Math.sin(e*.47+1.3*Math.sin(e*.19)),o=.5+.5*Math.sin(e*1.9+2*Math.sin(e*.61));if(this.gust=l*l*.75+l*o*.25,this.speed=s.v*(1-s.g*.6+s.g*1.7*this.gust),this.v[0]=Math.cos(a)*this.speed,this.v[1]=Math.sin(a)*this.speed,Bt.uWind.value.set(this.v[0],this.v[1],Et(this.speed/13,0,1.3),s.v>6?1:0),!!s.rain){this.fall.x+=this.v[0]*.85*t,this.fall.z+=this.v[1]*.85*t;for(let h of["x","z"])this.fall[h]%=136;this.last&&t>0?(this.cv.lerp(new k().subVectors(n.position,this.last).divideScalar(t).clampLength(0,14),.25),this.last.copy(n.position)):this.last=n.position.clone(),this.m.uniforms.uPx.value=Math.tan(n.fov*Math.PI/360)/i*2.2}}};var Ua=(r,t,e=0)=>{let n=Math.sin(r*57.3+t*191.7+e*23.1)*43758.5453;return n-Math.floor(n)},Be=(r,t,e,n,i,s,a=0)=>{let l=new He(r,t,e);return a&&l.rotateX(a),l.translate(n,i,s)},H0=(r,t,e,n,i)=>new $t(r,r,t,12).translate(e,n,i),Dh=28,Di=512,Is=96,Xe=256,Kn=640,as='"PingFang SC","Microsoft YaHei","Noto Sans SC","Noto Sans CJK SC",sans-serif',ZM=2048,Sd=Math.ceil(Dh/4)*Is,Ko=Sd+Math.ceil(Dh/8)*Kn,Jo={w:3.3,l:6.6},jo={w:2.5,l:4.7},Uh=class{constructor(t,e,n,i,s,a,l){Object.assign(this,{g:i,w:s,ads:a,peds:l,metro:n,list:[],tried:new Set,slots:Array(Dh).fill(null),t:0});let o=this.grid=new Map,h=_=>{let M=Math.floor(_.x/80)+"_"+Math.floor(_.z/80),w=o.get(M);w||o.set(M,w=[]),w.push(_)};e.forEach((_,M)=>h({i:"b"+M,x:_[0],z:_[1],zh:_[2],en:_[3],routes:_[4]?_[4].split(" "):[]})),n.exits.forEach((_,M)=>h({i:"m"+M,metro:1,x:_[0],z:_[1],zh:_[2],en:n.stations[_[2]][0],lines:n.stations[_[2]][1],exit:_[3]})),this.cv=document.createElement("canvas"),this.cv.width=ZM,this.cv.height=Ko,this.c=this.cv.getContext("2d"),this.tex=new Pi(this.cv),this.tex.colorSpace=Ae,this.tex.flipY=!1,this.tex.anisotropy=8,this.N=a.face(this.tex,180,"trname");let c=(_,M,w)=>Nt(new Wt({color:_,roughness:M,metalness:w}),null,"tr"),f=c(2369580,.4,.6),u=c(10790826,.32,.85),d=c(14211542,.5,.1),p=c(9276036,.75,0),x=Nt(new Wt({color:10467512,roughness:.04,transparent:!0,opacity:.2,depthWrite:!1,side:ae}),null,"adg"),m=Nt(new Wt({color:16052970,roughness:.6}),_=>{_.fragmentShader=_.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=vec3(1.,.96,.88)*(.35+3.2*uNight);")},"trlamp"),g=(_,M)=>{let w=new We(t,_,M,!0);return w.ms.forEach(b=>{b.userData.near=1,b.layers.enable(0)}),w},v=_=>{let M=_/2-.85;return[[ve([Be(_,.09,1.75,0,2.66,.16),Be(_,.32,.07,0,2.63,1.02),Be(_,.2,.06,0,2.62,-.7),...[-M,M].map(w=>Be(1.36,2.02,.18,w,1.34,-.55)),...[-M,M].map(w=>Be(1.1,.32,.12,w,.17,-.55))]),f],[ve([...[-_/2+.08,_/2-.08].map(w=>H0(.05,2.62,w,1.31,-.55)),...(_>4?[-.88,.88]:[]).map(w=>H0(.035,2.62,w,1.31,-.55)),..._>4?[Be(1.56,.05,.36,0,.46,-.28),Be(.06,.44,.3,-.6,.22,-.28),Be(.06,.44,.3,.6,.22,-.28)]:[]]),u],..._>4?[[Be(1.7,1.75,.012,0,1.45,-.55),x]]:[],[Be(_-.4,.03,.16,0,2.6,.25),m]]};this.B={stop:g(v(5),8),stop2:g(v(3.5),8),totem:g([[ve([Be(.66,2.42,.16,0,1.44,0),Be(.5,.26,.1,0,.13,0),Be(.72,.05,.22,0,2.67,0)]),f]],26),mtotem:g([[ve([Be(.8,3.35,.22,0,1.72,0),Be(.92,.07,.34,0,.035,0)]),d]],14),big:g(this.entrance(Jo,p,u,x,f,m),6),small:g(this.entrance(jo,p,u,x,f,m),6)},this.pits={big:g([[new ln(Jo.w-.36,Jo.l-.3).rotateX(-Math.PI/2),this.pit(Jo)]],6),small:g([[new ln(jo.w-.36,jo.l-.3).rotateX(-Math.PI/2),this.pit(jo)]],6)};for(let _ in this.pits)this.pits[_].ms.forEach(M=>M.castShadow=!1);this.R=new Rt,this.V=new k}entrance({w:t,l:e},n,i,s,a,l){let o=t/2,h=e/2,c=p=>2.72+(p+h)/e*.55,f=[];for(let p of[-o+.08,o-.08])for(let x=0;x<=3;x++){let m=-h+.1+x*(e-.2)/3;f.push(Be(.09,c(m)-.1,.09,p,c(m)/2,m))}let u=-Math.atan(.55/e),d=p=>{let x=new re,m=-h+.1,g=h-.1;return x.setAttribute("position",new Vt([p,1.02,m,p,1.02,g,p,c(g)-.1,g,p,c(m)-.1,m],3)),x.setAttribute("normal",new Vt([1,0,0,1,0,0,1,0,0,1,0,0],3)),x.setAttribute("uv",new Vt([0,0,1,0,1,1,0,1],2)),x.setIndex([0,1,2,0,2,3]),x};return[[ve([Be(.18,.98,e,-o+.09,.49,0),Be(.18,.98,e,o-.09,.49,0),Be(t,.98,.18,0,.49,-h+.09),Be(.3,.06,e+.1,-o+.09,1,0),Be(.3,.06,e+.1,o-.09,1,0)]),n],[ve([...f,Be(.05,.05,e*.9,-o+.3,.95,0),Be(.05,.05,e*.9,o-.3,.95,0)]),i],[ve([d(-o+.08),d(o-.08),Be(t-.2,1.6,.012,0,1.85,-h+.1)]),s],[ve([Be(t+.5,.13,e+.9,0,3.06,.1,u),Be(t+.5,.52,.1,0,3.28,h+.52)]),a],[ve([-t*.24,t*.24].map(p=>Be(.16,.05,e*.82,p,2.955,0,u))),l]]}pit({w:t,l:e}){let n=(t-.36)/2,i=(e-.3)/2;return Nt(new Wt({color:16777215,roughness:.9}),s=>{s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vPl;varying vec3 vPe;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPl=position;{mat3 r3=mat3(instanceMatrix);vPe=(cameraPosition-instanceMatrix[3].xyz)*r3;}`),s.fragmentShader=s.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
varying vec3 vPl;varying vec3 vPe;vec3 pitE;`).replace("#include <map_fragment>",`{vec3 o=vPl,d=normalize(vPl-vPe);const float HX=${n.toFixed(3)},HZ=${i.toFixed(3)};float tx=d.x>0.?(HX-o.x)/d.x:(-HX-o.x)/d.x;float tb=d.z<0.?(-HZ-3.2-o.z)/d.z:(HZ-o.z)/d.z;float best=min(tx,tb);vec3 c=tx<tb?vec3(.62,.63,.62):vec3(.50,.50,.48);float wall=1.;vec3 q=o+d*best;c*=.82+.18*step(.03,fract(q.y*1.6))*step(.03,fract((tx<tb?q.z:q.x)*1.1));
        for(int i=0;i<26;i++){float z1=HZ-.35-float(i)*.29,yy=-.165*float(i+1);if(d.y<0.){float t=(yy-o.y)/d.y;vec3 a=o+d*t;if(t<best&&t>0.&&a.z<z1&&a.z>z1-.29&&abs(a.x)<HX){best=t;q=a;wall=0.;float u=(z1-a.z)/.29;float e=smoothstep(.80,.84,u);c=mix(vec3(.40,.39,.37)*(.55+.55*u),vec3(.82,.62,.08),e);}}if(d.z<0.){float t=(z1-o.z)/d.z;vec3 a=o+d*t;if(t<best&&t>0.&&a.y<=yy+.165&&a.y>yy&&abs(a.x)<HX){best=t;q=a;wall=0.;c=vec3(.30,.29,.28);}}}
        if(o.z>HZ-.35){best=0.;q=o;c=vec3(.44,.43,.41);}
        float dp=clamp(-q.y/4.2,0.,1.);float rail=wall*smoothstep(.05,.03,abs(q.y+.165*(HZ-.35-q.z)/.29-.85))*step(tx,tb);c=mix(c,vec3(.55),rail);diffuseColor.rgb=c*mix(1.,.10,smoothstep(0.,.5,dp));pitE=c*vec3(1.,.95,.86)*(.03+.26*smoothstep(.12,.9,dp))*(.55+.45*uNight);}`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=pitE*.8;")},"pit"+t)}road(t){let e=this.g.nearest(t.x,t.z,u=>u.c>=2&&u.c<=8&&u.w>=5,1);if(!e||e.h>.3)return null;let n=this.g,i=e.w.n[e.k],s=e.w.n[e.k+1],a=n.X[s]-n.X[i],l=n.Z[s]-n.Z[i],o=Math.hypot(a,l)||1,h=a/o,c=l/o,f=(t.x-e.x)*-c+(t.z-e.z)*h>0?1:-1;return{s:e,ux:h,uz:c,sd:f,yaw:Math.atan2(c*f,-h*f)}}put(t,e,n,i,s,a={}){let l={ty:t,o:e,x:n,z:i,yaw:s,ppl:[],...a};return this.list.push(l),l}totem(t,e,n,i,s){let a=this.put(t,e,n,i,s);return this.ads.solid(n,i,s,0,t==="mtotem"?.28:.22,.13),a}bus(t){let e=this.road(t);if(!e||e.s.d>e.s.w.w/2+12)return;let{s:n,ux:i,uz:s,sd:a,yaw:l}=e,o=this.ads,h=(c,f)=>{let u=(n.w.w/2+f)*a;return[n.x+i*c-s*u,n.z+s*c+i*u]};for(let[c,f]of[["stop",5],["stop2",3.5]])for(let u of[0,2.5,-2.5,5,-5,8,-8,11,-11,15,-15])for(let d of[1.45,1.9,2.6]){let[p,x]=h(u,d);if(this.list.some(_=>Math.hypot(_.x-p,_.z-x)<9)||o.near(p,x,5))continue;let m=!0;for(let _=-f/2;_<=f/2+.01&&m;_+=f/10)for(let M of[-.55,.1,.75,1.2])if(!o.free(p,x,l,_,M,.24)){m=!1;break}if(m)for(let _ of[-f/2+.4,0,f/2-.4])m&&=o.free(p,x,l,_,-1.15,.18);if(!m)continue;let g=this.put(c,t,p,x,l,{ad:Math.floor(Ua(t.x,t.z)*16),W:f});for(let _ of[-f/2+.85,f/2-.85])o.solid(p,x,l,_,.5,.14);this.crowd(g,1+Math.floor(Ua(t.z,t.x)*(f>4?5:3)),f);let v=f/2+.75;for(let _ of[v,-v])if(o.free(p,x,l,_,.5,.3)){let M=Math.sin(l),w=Math.cos(l);this.totem("totem",t,p+M*.5+w*_,x+w*.5-M*_,l+Math.PI/2);break}return}for(let c of[0,1.5,-1.5,3,-3,5,-5])for(let f of[.62,1]){let[u,d]=h(c,f);if(o.free(u,d,l,0,0,.34)){let p=this.totem("totem",t,u,d,l+Math.PI/2);this.crowd(p,Math.floor(Ua(t.z,t.x)*3),1.6,l);return}}}crowd(t,e,n,i=t.yaw){let s=this.peds,a=Math.sin(i),l=Math.cos(i),o=[...s.men,...s.women,...s.old];for(let h=0;h<e;h++){let c=Ua(t.x,h,1),f=Ua(t.z,h,2),u=t.W?(h+.5)/e*(n-.6)-n/2+.3+(c-.5)*.3:(h%2?1:-1)*(.9+c*.6),d=t.W?.25+f*.55:f*.5,p=t.x+a*d+l*u,x=t.z+l*d-a*u;if(!this.ads.free(t.x,t.z,i,u,d,.2))continue;let m=o[Math.floor(Ua(p,x)*o.length)],g=[p,x,0,0,.22];Zn(this.w.ground.extra,g),t.ppl.push({kind:s.ix.get(m)??m,id:m,x:p,z:x,yaw:i+(f<.55?.9+c*.5:(c-.5)*1.2),ph:c,top:Math.floor(f*12)})}}metroExit(t){let e=this.road(t),n=this.ads;if(!e)return;let i=e.yaw;for(let[s,a]of[["big",Jo],["small",jo]])for(let[l,o]of[[0,0],[2,0],[-2,0],[0,2],[0,-2],[3.5,3.5],[-3.5,3.5],[3.5,-3.5],[-3.5,-3.5],[5.5,0],[-5.5,0],[0,5.5],[0,-5.5]])for(let h of[Math.PI/2,-Math.PI/2,0]){let c=t.x+l,f=t.z+o,u=i+h;if(this.list.some(g=>Math.hypot(g.x-c,g.z-f)<9))continue;let d=!0;for(let g=-a.l/2;g<=a.l/2+.01&&d;g+=a.l/6)for(let v of[-a.w/2,0,a.w/2])if(!n.free(c,f,u,v,g,.32)){d=!1;break}if(d)for(let g of[-.7,.7])for(let v of[1.1,2.2])d&&=n.free(c,f,u,g,a.l/2+v,.25);if(!d)continue;let p=Math.sin(u),x=Math.cos(u),m=(g,v,_,M)=>Zn(this.w.ground.extra,[c+p*v+x*g,f+x*v-p*g,x*_+p*M,-p*_+x*M,.14]);m(-a.w/2+.1,0,0,a.l/2-.1),m(a.w/2-.1,0,0,a.l/2-.1),m(0,-a.l/2+.1,a.w/2-.1,0),m(0,a.l/2-.55,a.w/2-.1,0),m(0,0,0,a.l/2-.3),this.put(s,t,c,f,u,{D:a});for(let g of[a.w/2+.75,-a.w/2-.75])if(n.free(c,f,u,g,a.l/2-.2,.42)){this.totem("mtotem",t,c+p*(a.l/2-.2)+x*g,f+x*(a.l/2-.2)-p*g,u);break}return}for(let s=0;s<26;s++){let a=s*2.4,l=1+s*.42,o=t.x+Math.cos(a)*l,h=t.z+Math.sin(a)*l;if(n.free(o,h,i,0,0,.5)){this.totem("mtotem",t,o,h,i+Math.PI/2);return}}}letter(t,e){let n=this.c,i=(l,o,h,c=700,f=12)=>{do n.font=`${c} ${o}px ${as}`;while(n.measureText(l).width>h&&--o>f);return o};n.textBaseline="middle";{let l=t%4*Di,o=Math.floor(t/4)*Is;n.fillStyle=e.metro?"#16191d":"#0d4a8f",n.fillRect(l,o,Di,Is),n.fillStyle=e.metro?"#d7262e":"#f2b71c",e.metro?n.fillRect(l,o,12,Is):n.fillRect(l,o+Is-8,Di,8),n.fillStyle="#fff",n.textAlign="center";let h=e.metro?e.zh.replace("\xB7"," ")+"\u7AD9":e.zh;i(h,e.metro?50:52,Di-130+(e.metro?0:90)),n.fillText(h,l+Di/2-(e.metro?30:0),o+35),e.en&&(i(e.en,21,Di-(e.metro?140:36),600,9),n.fillText(e.en,l+Di/2-(e.metro?30:0),o+72)),e.metro&&e.exit&&(n.fillStyle="#ffd21c",n.beginPath(),n.roundRect(l+Di-92,o+12,78,Is-24,10),n.fill(),n.fillStyle="#16191d",n.font=`800 46px ${as}`,n.fillText(e.exit,l+Di-53,o+40),n.font=`700 16px ${as}`,n.fillText("\u53F7\u53E3",l+Di-53,o+71))}let s=t%8*Xe,a=Sd+Math.floor(t/8)*Kn;if(n.save(),n.beginPath(),n.rect(s,a,Xe,Kn),n.clip(),n.translate(s,a),n.textAlign="center",e.metro){n.fillStyle="#f4f4f1",n.fillRect(0,0,Xe,Kn),n.fillStyle="#d7262e",n.fillRect(0,0,Xe,150),n.fillStyle="#fff",n.font=`800 74px ${as}`,n.fillText("\u5730\u94C1",Xe/2,62),n.font=`700 30px ${as}`,n.fillText("METRO",Xe/2,120),n.fillStyle="#16191d";let l=e.zh.split("\xB7");l.forEach((f,u)=>{i(f,l.length>1?40:54,Xe-24),n.fillText(f,Xe/2,196+u*46)}),e.en&&(e.en.length>24?e.en.split(/·|(?<=^.{12,24}) /):[e.en]).slice(0,2).forEach((u,d)=>{i(u,22,Xe-22,600,8),n.fillText(u,Xe/2,196+l.length*46+d*24)});let o=340,h=e.lines,c=h.length>2?2:1;h.forEach((f,u)=>{let d=c===1?Xe/2:Xe*(u%2?.73:.27),p=o+Math.floor(u/c)*58;n.fillStyle=this.metro.lines[f],n.beginPath(),n.roundRect(d-56,p-24,112,48,8),n.fill();let x=parseInt(this.metro.lines[f].slice(1),16),m=(x>>16)*.3+(x>>8&255)*.59+(x&255)*.11;n.fillStyle=m>165?"#1a1a1a":"#fff",n.font=`800 30px ${as}`,n.fillText(f+"\u53F7\u7EBF",d,p+1)}),e.exit&&(n.fillStyle="#ffd21c",n.fillRect(0,Kn-150,Xe,150),n.fillStyle="#16191d",n.font=`800 100px ${as}`,n.textAlign="right",n.fillText(e.exit,Xe/2+14,Kn-74),n.textAlign="left",n.font=`800 40px ${as}`,n.fillText("\u53F7\u53E3",Xe/2+24,Kn-90),n.font=`700 24px ${as}`,n.fillText("Exit",Xe/2+26,Kn-50))}else{n.fillStyle="#0d4a8f",n.fillRect(0,0,Xe,Kn),n.fillStyle="#fff",n.fillRect(0,210,Xe,Kn-260),n.strokeStyle="#fff",n.lineWidth=7,n.beginPath(),n.roundRect(84,22,88,66,14),n.stroke(),n.beginPath(),n.moveTo(84,60),n.lineTo(172,60),n.stroke(),n.fillStyle="#fff";for(let c of[104,152])n.beginPath(),n.arc(c,94,10,0,7),n.fill();let l=[...e.zh],o=l.length>7?[e.zh.slice(0,Math.ceil(l.length/2)),e.zh.slice(Math.ceil(l.length/2))]:[e.zh];o.forEach((c,f)=>{i(c,42,Xe-20),n.fillText(c,Xe/2,(o.length>1?136:156)+f*44)});let h=e.routes;h.slice(0,10).forEach((c,f)=>{let u=h.length>5,d=u?Xe*(f%2?.74:.26):Xe/2,p=246+(u?Math.floor(f/2):f)*66;n.fillStyle=f%3===1?"#1d7a4c":"#0d4a8f",i(c,38,u?112:200,800),n.fillText(c,d,p),n.fillStyle="#c9ccd0",(!u||f%2===0)&&n.fillRect(18,p+32,Xe-36,2)}),n.fillStyle="#ffd21c",n.font=`700 24px ${as}`,n.fillText("\u516C\u4EA4\u8F66\u7AD9 BUS",Xe/2,Kn-25)}n.restore()}update(t,e){this.t-=t;for(let u of this.list)for(let d of u.ppl)d.ph+=t/(10+d.top*.4);if(this.t>0&&this.boot)return;this.t=.5;let n=!this.boot;this.boot=1;let i=Math.floor(e.x/80),s=Math.floor(e.z/80),a=this.w.ground,l=0,o=[];for(let u=-2;u<=2;u++)for(let d=-2;d<=2;d++)for(let p of this.grid.get(i+u+"_"+(s+d))||[])!this.tried.has(p.i)&&Math.hypot(p.x-e.x,p.z-e.z)<165&&a.kindAt(p.x,p.z)>=0&&o.push(p);o.sort((u,d)=>(d.metro||0)-(u.metro||0));for(let u of o){if(!n&&l++>1)break;this.tried.add(u.i),u.metro?this.metroExit(u):this.bus(u)}let h=this.list.map(u=>[Math.hypot(u.x-e.x,u.z-e.z),u]).filter(u=>u[0]<180).sort((u,d)=>u[0]-d[0]),c=[];for(let[,u]of h)!c.includes(u.o)&&c.length<Dh&&c.push(u.o);this.slots.forEach((u,d)=>{u&&!c.includes(u)&&(u.slot=void 0,this.slots[d]=null)});let f=!1;for(let u of c)if(u.slot===void 0){let d=this.slots.indexOf(null);if(d<0)break;this.slots[d]=u,u.slot=d,this.letter(d,u),f=!0}f&&(this.tex.needsUpdate=!0),this.stops=h.filter(u=>u[1].o&&!u[1].o.metro&&(u[1].W||u[1].ty==="totem")).map(u=>u[1])}draw(t){let e=this.ads,n=[this.N.P,...Object.values(this.B),...Object.values(this.pits)];n.forEach(i=>i.begin()),this.on=[];for(let i of this.list){if(Math.hypot(i.x-t.x,i.z-t.z)>170||this.B[i.ty].add(i.x,.13,i.z,i.yaw,1)<0)continue;this.on.push(i);let a=Math.sin(i.yaw),l=Math.cos(i.yaw),o=(u,d,p,x,m,g,v,_)=>e.put(this.N,i.x+a*p+l*u,.13+d,i.z+l*p-a*u,i.yaw+x,m,g,v,0,_),h=i.o.slot,c=[h%4/4,Math.floor(h/4)*Is/Ko,.25,Is/Ko],f=[h%8/8,(Sd+Math.floor(h/8)*Kn)/Ko,.125,Kn/Ko];if(i.W){for(let[u,d]of[-i.W/2+.85,i.W/2-.85].entries())for(let p of[0,Math.PI])e.put(e.F,i.x+a*(p?-.644:-.456)+l*d,.13+1.36,i.z+l*(p?-.644:-.456)-a*d,i.yaw+p,1.2,1.8,this.ads.port((i.ad+u*5+(p?3:0))%16),0,1.05);if(h!==void 0)for(let[u,d]of[[1.06,0],[-.735,Math.PI]])o(0,d?2.62:2.63,u,d,d?1.05:1.6,d?.197:.3,c,.9)}else if(i.ty==="totem"){if(h!==void 0)for(let u of[0,Math.PI])o(0,1.44,u?-.084:.084,u,.6,1.5*.6/.6*1*(Kn/Xe)/2.5*1*1,f,.75)}else if(i.ty==="mtotem"){if(h!==void 0)for(let u of[0,Math.PI])o(0,2.3,u?-.114:.114,u,.76,1.9,f,.85)}else this.pits[i.ty].add(i.x,.136,i.z,i.yaw,1),h!==void 0&&o(0,3.28,i.D.l/2+.575,0,Math.min(2.5,i.D.w-.1),Math.min(2.5,i.D.w-.1)*Is/Di,c,1)}n.forEach(i=>i.end()),this.N.cell.needsUpdate=this.N.alt.needsUpdate=!0}people(t,e){for(let n of this.on||[])for(let i of n.ppl){let s=Math.hypot(i.x-e.x,i.z-e.z);s>110||s<1.2||(this.R.makeRotationY(i.yaw).setPosition(i.x,.13,i.z),t.body(i.kind,this.R,i.ph,2,i.top,s))}}};var Js=(r,t,e=0)=>{let n=Math.sin(r*91.7+t*263.3+e*47.9)*43758.5453;return n-Math.floor(n)},Fa=4320,Ir=r=>[r%4/4,Math.floor(r/4)*576/Fa,.25,576/Fa],KM=r=>[r%2/2,(2304+Math.floor(r/2)*384)/Fa,.5,384/Fa],JM=r=>[r/8,3840/Fa,.125,480/Fa],jM=1.05,QM=20;var os=(r,t,e,n,i,s)=>new He(r,t,e).translate(n,i,s),W0=(r,t,e,n,i)=>new $t(r,r,t,12).translate(e,n,i),Fh=class{constructor(t,e,n,i,s,a){this.port=Ir,Object.assign(this,{g:n,q:i,w:s,shops:a,list:[],todo:[],sd:new Map,ss:Array(QM).fill(null),t:0}),e.flipY=!1,e.anisotropy=8,e.needsUpdate=!0,this.face=(u,d,p)=>{let x=new ln(1,1),m=new Ke(new Float32Array(d*4),4),g=new Ke(new Float32Array(d*4),4);for(let M of[m,g])M.setUsage(ji);x.setAttribute("cell",m),x.setAttribute("alt",g);let v=Nt(new Wt({roughness:.4,color:16777215}),M=>{M.uniforms.tAd={value:u},M.vertexShader=M.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 cell,alt;varying vec4 vC,vA;varying vec2 vP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vC=cell;vA=alt;vP=vec2(uv.x,1.-uv.y);`),M.fragmentShader=M.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
uniform sampler2D tAd;varying vec4 vC,vA;varying vec2 vP;`).replace("#include <map_fragment>","vec2 pq=vP;vec2 b0=vC.xy;vec2 gx=dFdx(vP)*vC.zw,gy=dFdy(vP)*vC.zw;float gap=1.;if(vA.w>0.){float T=9.+4.*fract(vA.w*7.3),c=mod(uTime+vA.w*37.,2.*T),s=c<T?smoothstep(T-.9,T,c):1.+smoothstep(2.*T-.9,2.*T,c);pq.y+=s;float n=floor(pq.y);gap=smoothstep(.0,.006,abs(pq.y-1.))*smoothstep(.0,.006,abs(pq.y-2.));if(mod(n,2.)>.5)b0=vA.xy;pq.y-=n;}pq=clamp(pq,.004,.996);diffuseColor.rgb*=textureGrad(tAd,b0+pq*vC.zw,gx,gy).rgb*gap;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*vA.z*(.10+.90*uNight);")},p),_=new We(t,[[x,v]],d,!1);return _.ms.forEach(M=>M.layers.enable(0)),{P:_,cell:m,alt:g}},this.F=this.face(e,460,"adface");let l=Nt(new Wt({color:2829873,roughness:.42,metalness:.6}),null,"adk"),o=Nt(new Wt({color:10132896,roughness:.35,metalness:.8}),null,"ads"),h=Nt(new Wt({color:10466484,roughness:.05,transparent:!0,opacity:.16,depthWrite:!1,side:ae}),null,"adg"),c=Nt(new Wt({color:5913122,roughness:.6}),null,"adw"),f=(u,d)=>{let p=new We(t,u,d,!0);return p.ms.forEach(x=>{x.userData.near=1,x.layers.enable(0)}),p};this.B={box:f([[ve([os(1.34,2.06,.2,0,1.4,0),os(1.02,.4,.13,0,.2,0),os(1.26,.05,.34,0,.025,0),os(1.38,.05,.25,0,2.45,0)]),l]],26),board:f([[ve([os(2.62,1.36,.1,0,1.52,0),...[-1.22,1.22].map(u=>os(.09,2.3,.13,u,1.15,0)),os(2.9,.07,.56,0,2.34,0),os(2.7,.1,.34,0,2.28,0)]),c]],8),arm:f([[ve([os(1.46,.028,.028,0,.78,0),os(1.46,.028,.028,0,-.78,0),W0(.105,.1,0,.78,0),W0(.105,.1,0,-.78,0)]),o]],70),panel:f([[new He(1,1,.96),l]],34)},this.tried=new Set,this.M=new Rt,this.R=new Rt,this.v=new k}free(t,e,n,i,s,a){let l=Math.sin(n),o=Math.cos(n),h=t+l*s+o*i,c=e+o*s-l*i,f=this.w.ground,u=f.kindAt(h,c);if(u<1||u>5||u===2)return!1;let d=!1,p=()=>{d=!0};return this.w.walls(h,c,a+.2,p),f.solids(h,c,a,p),!d}solid(t,e,n,i,s,a){let l=Math.sin(n),o=Math.cos(n);Zn(this.w.ground.extra,[t+o*i,e-l*i,o*s,-l*s,a])}near(t,e,n,i){return this.list.some(s=>(!i||s.ty===i)&&Math.abs(s.x-t)<n&&Math.hypot(s.x-t,s.z-e)<n)}way(t,e,n,i){let s=i?38:75;for(let a=0;a<Math.max(1,Math.round(n/s));a++)for(let l of[1,-1]){let o=Js(t.id,e+a*5,l);o<(i?.8:t.c<=6?.5:.22)&&this.todo.push({w:t,k:e,sd:l,mall:i,ty:!i&&t.c>=8?"board":"box",s:(a+.2+.6*Js(e,a,t.id))*n/Math.max(1,Math.round(n/s)),r:o})}}place(t){let{w:e,k:n,sd:i,mall:s,ty:a}=t,l=this.g,o=e.n[n],h=e.n[n+1],c=l.X[h]-l.X[o],f=l.Z[h]-l.Z[o],u=Math.hypot(c,f)||1,d=c/u,p=f/u,x=a==="box"?.56:1.22;for(let m of[0,2.5,-2.5,5,-5,8]){let g=t.s+m;if(!(g<5||g>u-5))for(let v of s?[e.w/2+3,e.w/2+1.8,e.w/2+.6,e.w/2-.6]:a==="box"?[e.w/2+1.1,e.w/2+1.5]:[e.w/2+.75,e.w/2+1.2,e.w/2+2.2]){let _=l.X[o]+d*g-p*v*i,M=l.Z[o]+p*g+d*v*i,w=a==="box"?Math.atan2(d,p)+(Js(e.id,n,3)-.5)*.06:Math.atan2(p*i,-d*i);if(this.near(_,M,17))continue;let b=!0;for(let R of[-x,0,x])b&&=this.free(_,M,w,R,0,.28);if(b&&a==="box")for(let R of[.95,1.35])b&&=this.free(_,M,w,(s?0:-i)*(x+R),0,.22);else if(b)for(let R of[-1,0,1])b&&=this.free(_,M,w,R,-.95,.2);if(!b)continue;this.solid(_,M,w,0,x-.08,.17);let y=Math.floor(Js(_,M)*16),S={ty:a,x:_,z:M,y:.13,yaw:w,F:[]},I=(R,U,O,T,P,N,E,C,A)=>S.F.push({c:U,x:O,y:T,z:P,w:N,h:E,r:C,al:A});if(a==="box"){let R=Js(M,_)<.45?.05+Js(_,M,2)*.9:0;I(0,Ir(y),0,1.4,.104,1.18,1.77,0,R?[Ir((y+5)%16),R]:0),I(0,Ir((y+7)%16),0,1.4,-.104,1.18,1.77,Math.PI,R?[Ir((y+11)%16),R]:0)}else{let R=[12,13,15,8,14,10,11,9];for(let U of[0,Math.PI])for(let O=0;O<3;O++)I(0,Ir(R[(y+O*3+(U?1:0))%8]),(O-1)*.82*(U?-1:1),1.52,U?-.054:.054,.76,1.14,U,0);S.dim=1}this.list.push(S);return}}}facade(t){if(this.sd.set(t.i,0),t.H<t.y+7.5||t.w<5)return;let e=this.g,n=e.nearest(t.x,t.z,v=>v.c>=2&&v.c<=11&&v.c!==10,1);if(!n||n.d>32)return;let i=n.w.c===11;if(t.k%100>=(i?58:n.w.c<=4?16:n.w.c===6?9:3))return;let a=t.H-t.y-1.6,l=(t.k>>>7)%5<2,o,h;if(l?(o=Math.min(t.w-1.6,4.6,a/1.5),h=o*1.5):(o=Math.min(t.w-1.2,i?11:8,a*2),h=o/2),o<2.6)return;let c=-.45,f=t.y+1+h/2+(a-h>3?(t.k>>>4)%3*.9:0),u=t.x+Math.cos(t.yaw)*c+Math.sin(t.yaw)*.52,d=t.z-Math.sin(t.yaw)*c+Math.cos(t.yaw)*.52;if(this.list.some(v=>v.ty==="panel"&&Math.abs(v.x-u)<14&&Math.abs(v.z-d)<14&&Math.hypot(v.x-u,v.z-d)<(v.W+o)/2+.8))return;let p=t.k>>>9,x=l?Ir:KM,m=l?12:8,g=i||t.k%3===0;this.list.push({ty:"panel",x:u,z:d,y:f,yaw:t.yaw,W:o,H:h,led:g,F:[{c:x(p%m),x:0,y:0,z:.486,w:o-.16,h:h-.16,r:0,al:g?[x((p+3)%m),.05+t.k%97/103]:0}]})}update(t,e,n){let i=this.w.ground;for(let o=0;o<(this.boot?1:60)&&this.todo.length&&(!n||!this.boot);o++)this.place(this.todo.shift());if(this.t-=t,this.t>0&&this.boot)return;this.t=.6,this.boot=1;let s=this.shops,a=Math.floor(e.x/60),l=Math.floor(e.z/60);for(let o=-4;o<=4;o++)for(let h=-4;h<=4;h++)for(let c of s.grid.get(a+o+"_"+(l+h))||[])this.sd.has(c.i)||this.facade(c)}put(t,e,n,i,s,a,l,o,h,c){this.M.makeRotationY(s).scale(this.v.set(a,l,1)).setPosition(e,n,i);let f=t.P.mat(this.M);f<0||(t.cell.array.set(o,f*4),t.alt.array.set(h?[h[0][0],h[0][1],c,h[1]]:[0,0,c,0],f*4))}draw(t,e){let{F:n,B:i}=this,s=[n.P,...Object.values(i)];s.forEach(l=>l.begin()),this.on=[];let a=[];for(let l of this.list){let o=Math.hypot(l.x-t.x,l.z-t.z);o<(l.ty==="panel"?330:150)&&a.push([o,l])}a.sort((l,o)=>l[0]-o[0]);for(let[l,o]of a){let h=Math.sin(o.yaw),c=Math.cos(o.yaw),f=i[o.ty],u;if(o.ty==="panel"?(this.M.makeRotationY(o.yaw).scale(this.v.set(o.W,o.H,1)).setPosition(o.x,o.y,o.z),u=f.mat(this.M)):u=f.add(o.x,o.y,o.z,o.yaw,1),u<0)continue;l<120&&this.on.push(o);let d=o.dim?.25:o.led?2.3:jM;for(let p of o.F)this.put(n,o.x+h*p.z+c*p.x,o.y+p.y,o.z+c*p.z-h*p.x,o.yaw+p.r,p.w,p.h,p.c,p.al,d)}for(let l=0;l<e.length;l+=4){let o=e[l],h=e[l+1],c=e[l+2];if(Math.hypot(o-t.x,c-t.z)>110||h>.5)continue;let u=Math.floor(o/260),d=Math.floor(c/260);if(Js(u,d,1)>.5)continue;let x=e[l+3],m=Math.sin(x),g=Math.cos(x),v=x-Math.PI/2;if(i.arm.add(o,4.05,c,v,1)<0)break;let _=Math.floor(Js(u,d,7)*8);for(let M of[1,-1])for(let w of[0,Math.PI]){let b=v+w+M*Math.sin(Bt.uTime.value*(2.6+2*Bt.uWind.value.z)+o+M)*.3*Bt.uWind.value.z;this.put(n,o+m*.42*M+Math.sin(b)*.006,4.05,c+g*.42*M+Math.cos(b)*.006,b,.6,1.5,JM((_+(M>0?0:3))%8),0,.22)}}this.guest?.draw(t),s.forEach(l=>l.end()),n.cell.needsUpdate=n.alt.needsUpdate=!0}};var q0=r=>()=>(r=r*16807%2147483647)/2147483647,Lr=new Hn,Td=new de,Oa=new Rt,Ad=new k,Ed=new k,Oh=class{constructor(t,e,n){this.q=n,this.cache=new Map,this.at=[1e9,0],this.wind=[0,0],this.trees=[];let[i,s,a]=[[2e3,90,90],[8e3,420,240],[18e3,800,420],[26e3,1e3,620]][n];this.per=s;let l=(c,f)=>{let u=new ln(1,1,c,c).rotateX(-Math.PI/2),d=u.attributes.position;for(let p=0;p<d.count;p++){let x=d.getX(p),m=d.getZ(p);d.setY(p,f*(x*x*.75+m*m*.45+x*m*.25))}return u.computeVertexNormals(),u},o=Nt(new Wt({map:e,roughness:.72,side:ae,alphaTest:.42}),c=>{c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 leaf;varying vec3 vLf;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv=(uv*.97+.015+vec2(mod(leaf.x,2.),floor(leaf.x*.5)))*vec2(.5,.25);vLf=leaf.yzw;`).replace("#include <begin_vertex>","float fd=1.-smoothstep(30.,42.,distance(instanceMatrix[3].xz,cameraPosition.xz));vec3 transformed=position*fd;"),c.fragmentShader=c.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
varying vec3 vLf;`).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb*=vLf*mix(1.,.62,uWet);`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(roughness,.34,uWet);").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
#if NUM_DIR_LIGHTS > 0
reflectedLight.directDiffuse+=directLight.color*diffuseColor.rgb*.22*max(0.,dot(normalize(gWP-cameraPosition),uSun));
#endif`)},"fleaf"),h=(c,f)=>{let u=new Ke(new Float32Array(f*4),4);c.setAttribute("leaf",u);let d=new Ci(c,o,f);return d.frustumCulled=!1,d.receiveShadow=!0,d.layers.set(1),d.count=0,d.instanceMatrix.setUsage(ji),u.setUsage(ji),t.add(d),{m:d,a:u,n:f}};this.g=h(l(n>1?2:1,.55),i),this.f=h(l(2,.7),a),this.L=[...Array(a)].map(()=>({on:0,t:Math.random()*4}));for(let c=0;c<a;c++)this.tint(this.f.a.array,c,Math.random)}tint(t,e,n,i=0){let s=i===2?4+(n()*2|0):i===3||i===4?6:i===10?7:n()*4|0,a=.72+n()*.5;t[e*4]=s,t[e*4+1]=a*(1+n()*.12),t[e*4+2]=a*(.86+n()*.22),t[e*4+3]=a*(.7+n()*.4)}floor(t,e,n){let i=t.kindAt(e,n);return i<0||i===255||i===6?-1:i===0?.014:.143}drift(t,e,n,i,s=0){let a=e+"_"+n,l=this.cache.get(a);if(l)return l;let o=q0(1+Math.abs(Math.round(e*131+n*977))%2147483e3),h=Math.sin(Math.floor(e/70)*41.3+Math.floor(n/70)*17.7)*.5+.5,c=Math.round(this.per*(s===2?1.5:s===0?1:s===3||s===10?.6:.12)*(.5+.5*o()+1.6*h*h)),f=[],u=[];o();let d=Math.cos(o()*6.28)*.9,p=Math.sin(o()*6.28)*.9;for(let x=0;x<c;x++){let m=o()*6.283,g=Math.pow(o(),.7)*7*i,v=e+Math.cos(m)*g+d,_=n+Math.sin(m)*g+p,M=this.floor(t,v,_);if(M<0||M<.1&&o()<.55)continue;let w=.12+o()*.085;Lr.set((o()-.5)*.34,o()*6.283,(o()-.5)*.34),Oa.compose(Ad.set(v,M+.006+o()*.014,_),Td.setFromEuler(Lr),Ed.setScalar(w)),f.push(...Oa.elements);let b=[0,0,0,0];this.tint(b,0,o,s),u.push(...b)}return l=[new Float32Array(f),new Float32Array(u)],this.cache.set(a,l),this.cache.size>900&&this.cache.clear(),l}lay(t,e,n,i){let{m:s,a,n:l}=this.g,o=[];for(let f of t.tiles.values())if(f.props&&f.raw&&f.sp&&t.dist(f.i,f.j,e,n)<50){for(let u=0;u<f.props.length;u+=5)if(f.props[u+2]===0||f.props[u+2]===1&&[2,3,10].includes(f.sp[u/5])){let d=Math.hypot(f.props[u]-e,f.props[u+1]-n);d<47&&o.push([d,f.props[u],f.props[u+1],f.props[u+4],f.sp[u/5]])}}o.sort((f,u)=>f[0]-u[0]),this.trees=o;let h=0,c=f=>{let u=Math.min(l-h,f[1].length/4);s.instanceMatrix.array.set(f[0].subarray(0,u*16),h*16),a.array.set(f[1].subarray(0,u*4),h*4),h+=u};for(let f of i){let u="pile"+f.id,d=this.cache.get(u);if(!d){let p=q0(77+f.id),x=[],m=[];for(let g=0;g<150+this.per*.5;g++){let v=Math.sqrt(p())*.62,_=p()*6.283;Lr.set((p()-.5)*1.6,p()*6.283,(p()-.5)*1.6),Oa.compose(Ad.set(f.x+Math.cos(_)*v,.15+Math.max(0,.2*(1-v/.55))*(.3+.7*p()),f.z+Math.sin(_)*v),Td.setFromEuler(Lr),Ed.setScalar(.12+p()*.06)),x.push(...Oa.elements);let M=[0,0,0,0];this.tint(M,0,p),m.push(...M)}this.cache.set(u,d=[new Float32Array(x),new Float32Array(m)])}c(d)}for(let f of o){if(h>=l)break;c(this.drift(t,f[1],f[2],f[3],f[4]))}s.count=h,s.visible=h>0,s.instanceMatrix.needsUpdate=a.needsUpdate=!0}update(t,e,n,i,s,a){let l=a.length+(a[0]?.id||0);(Math.hypot(i.x-this.at[0],i.z-this.at[1])>5||l!==this.pk||s-(this.lt||-9)>3)&&(this.at=[i.x,i.z],this.pk=l,this.lt=s,this.lay(e,i.x,i.z,a));let o=.5+.5*Math.sin(s*.31)*Math.sin(s*.13+1),h=s*.021+.8,c=Bt.uWind.value;this.wind=c.w>.5?[c.x*.62,c.y*.62]:[Math.cos(h)*(.25+o),Math.sin(h)*(.25+o)],this.live=c.w>.5?this.L.length:this.L.length*.4|0;let f=Bt.uWet?.value>.5,u=this.trees.filter(v=>v[0]<34),d=Math.abs(n.v),p=this.f.m.instanceMatrix.array,x=0,m=d>2.5&&u.some(v=>Math.hypot(v[1]-n.x,v[2]-n.z)<5.5)?t*d*2.2:0,g=0;for(let v of this.L){if(g++>=this.live){v.on=0;continue}if(!v.on){if(v.t-=t,v.t>0||!u.length)continue;if(v.i??=Math.random(),v.sp=.75+Math.random()*.55,v.ph=Math.random()*6.28,v.fr=1.6+Math.random()*1.6,v.s=.12+Math.random()*.06,v.ry=Math.random()*6.28,v.vy=0,v.vx=v.vz=0,v.on=1,v.age=0,m>0&&Math.random()<m){m-=1;let M=Math.sin(n.yaw),w=Math.cos(n.yaw),b=(Math.random()-.5)*.9;if(v.x=n.x-M*.6+w*b,v.z=n.z-w*.6-M*b,v.y=this.floor(e,v.x,v.z),v.y<0){v.on=0;continue}v.y+=.03,v.vy=1+Math.random()*.09*d+Math.random(),v.vx=M*d*.28+w*b*1.6,v.vz=w*d*.28-M*b*1.6}else{if(f&&Math.random()<.5){v.on=0,v.t=3;continue}let M=u[Math.random()*Math.min(u.length,22)|0],w=Math.random()*6.28,b=Math.sqrt(Math.random())*3.4*M[3];if(v.x=M[1]+Math.cos(w)*b,v.z=M[2]+Math.sin(w)*b,v.y=4.2+Math.random()*4,v.k=v.k||[0,0,0,0],this.tint(v.k,0,Math.random,M[4]),c.w>.5){if(Math.random()<.55){let y=4+Math.random()*20,S=Math.random()*6.28;v.x=n.x+Math.cos(S)*y-this.wind[0]*1.2,v.z=n.z+Math.sin(S)*y-this.wind[1]*1.2;let I=this.floor(e,v.x,v.z);if(I<0){v.on=0,v.t=.1;continue}v.y=I+.05+Math.random()*.6,v.vy=.6+Math.random()*1.8}else v.y+=Math.random()*3;v.vx=this.wind[0],v.vz=this.wind[1]}}}if(v.age+=t,v.on===1){this.floorAt(e,v),v.vy+=(-(f?1.9:1)*v.sp-v.vy)*Math.min(1,t*2.4),v.ph+=t*v.fr*2.1;let M=Math.cos(v.ph)*.75;if(v.vx+=(this.wind[0]+M*Math.cos(v.ry)-v.vx)*Math.min(1,t*1.8),v.vz+=(this.wind[1]+M*Math.sin(v.ry)-v.vz)*Math.min(1,t*1.8),v.x+=v.vx*t,v.z+=v.vz*t,v.y+=v.vy*t,v.ry+=t*(.5+v.sp*Math.sin(v.ph*.5)),v.y<=v.fl+.02&&v.vy<0){if(v.fl<0){v.on=0,v.t=Math.random();continue}v.y=v.fl+.012,v.on=2,v.rest=5+Math.random()*9,c.w>.5&&(v.rest=.15+Math.random()*1.1),v.hops=(v.hops||0)+1}Lr.set(Math.sin(v.ph)*.95,v.ry,Math.cos(v.ph*.83)*.7)}else{let M=v.x-n.x,w=v.z-n.z;if(d>2.5&&M*M+w*w<1.1&&(v.on=1,v.vy=1+Math.random()*1.2,v.vx=Math.sin(n.yaw)*d*.3,v.vz=Math.cos(n.yaw)*d*.3),v.rest-=t,v.rest<0&&c.w>.5&&v.hops<7&&M*M+w*w<900)v.on=1,v.vy=.7+Math.random()*2.1*c.z,v.vx=this.wind[0]*.8,v.vz=this.wind[1]*.8,v.ry+=Math.random();else if(v.rest<0){v.hops=0,v.on=0,v.t=Math.random()*(f?4:c.w>.5?.4:1.5);continue}Lr.set(.06,v.ry,.05)}let _=v.s*Math.min(1,v.age*4)*(v.on===2&&c.w<.5?Et(v.rest*1.5,0,1):1);Oa.compose(Ad.set(v.x,v.y,v.z),Td.setFromEuler(Lr),Ed.setScalar(_)),v.k||=(this.tint(v.k=[0,0,0,0],0,Math.random),v.k),this.f.a.array.set(v.k,x*4),Oa.toArray(p,x++*16)}this.f.m.count=x,this.f.m.visible=x>0,this.f.m.instanceMatrix.needsUpdate=this.f.a.needsUpdate=!0}floorAt(t,e){(e.y<1.2||e.fl===void 0)&&(e.fl=this.floor(t,e.x,e.z))}};var Ls=48,zh=class{constructor(t,e,n,i){this.w=e,this.scene=t,this.cells=new Map,this.busy=0,[this.r0,this.r1]=[[26,80],[44,130],[62,190],[84,260]][i],this.max=i>1?3:2,this.mat=Nt(new Wt({roughness:.8,side:ae}),s=>{s.uniforms.tWC={value:n},s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 col;varying vec3 vCo;varying float vK;varying vec2 vU;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vCo=col.rgb*col.rgb;vK=floor(col.a*255.+.5);vU=uv;`),s.fragmentShader=s.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
varying vec3 vCo;varying float vK;varying vec2 vU;uniform highp sampler2DArray tWC;float dR;float dM;`).replace("#include <map_fragment>",`
        { int k=int(vK+.5); vec3 c=vCo; float px=length(fwidth(vU)); dR=.82; dM=0.; float dirt=fbm(gWP.xz*.7+gWP.y*.9);
          if(k==0){ c*=.74+.42*dirt; }
          else if(k==1){ dR=.06; }
          else if(k==2){ float b=step(fract(vU.x/.115),.26)+step(vU.y,.05)+step(.5,1.-abs(vU.y-.78)/.03); if(px>.045)b=step(h21(floor(gl_FragCoord.xy)),.34); if(b<.5)discard; dR=.45; }
          else if(k==7){ float b=step(fract(vU.x/.13),.17)+step(fract(vU.y/.36),.07); if(px>.05)b=step(h21(floor(gl_FragCoord.xy)),.26); if(b<.5)discard; dR=.35; dM=.5; }
          else if(k==8){ vec2 q=(vU-vec2(.25,.23))/.21; float r=length(q); c=r<1.?mix(vec3(.05),vec3(.42),step(.62,fract(r*5.))*(1.-smoothstep(.01,.03,px))+.25*smoothstep(.01,.03,px)):vec3(.60); dR=.5; }
          else if(k==3){ dR=.42; dM=.35; c*=.85+.3*dirt; }
          else if(k==4){ if(vU.x>1.01||vU.y>1.01)c=mix(c,vec3(.62,.59,.52),step(.5,fract(vU.x/.52))*step(.25,c.r+c.g+c.b)); c*=.82+.3*sin(vU.x*23.+vU.y*3.)*.3; dR=.95; }
          else if(k==5){ c=vCo.g>.5?texture(tWC,vec3(vU/2.4,8.)).rgb*1.5:texture(tWC,vec3(vU/2.4,9.)).rgb*vec3(.72,.78,.80); }
          else if(k==6){ c*=mix(.62,1.32,texture(tWC,vec3(vec2(vU.x,vU.y)/2.6,3.)).g*1.35)*(.82+.32*dirt); dR=.88; }
          diffuseColor.rgb=c; }`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(dR,dR*.7,uWet*step(.3,dR));").replace("#include <metalnessmap_fragment>","float metalnessFactor=dM;")},"relief"),this.dm=new Xs({side:ae}),this.dm.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 col;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{float k=floor(col.a*255.+.5);if(k==2.||k==7.||k==8.)transformed=vec3(0.,-90.,0.);}`)},this.dm.customProgramCacheKey=()=>"reliefd"}got({cell:[t,e],lod:n,r:i}){this.busy--;let s=t+"_"+e,a=this.cells.get(s);if(!a||a.want!==n){a&&(a.ask=-1);return}if(a.m&&(this.scene.remove(a.m),a.m.geometry.dispose(),a.m=null),a.have=n,a.ask=-1,!i)return;let l=new re;l.setAttribute("position",new Yt(i.p,3)),l.setAttribute("normal",new Yt(i.n,4,!0)),l.setAttribute("col",new Yt(i.c,4,!0)),l.setAttribute("uv",new Yt(i.u,2)),l.setIndex(new Yt(i.i,1)),l.computeBoundingSphere();let o=a.m=new ne(l,this.mat);o.castShadow=o.receiveShadow=!0,o.customDepthMaterial=this.dm,o.matrixAutoUpdate=!1,o.layers.set(1),n===0&&o.layers.enable(0);let h=i.i.length;o.onBeforeShadow=(c,f,u,d)=>{d.right>100&&l.setDrawRange(0,0)},o.onAfterShadow=()=>l.setDrawRange(0,h),this.scene.add(o)}update(t,e){if(this.busy>=this.max)return;let n=Math.ceil(this.r1/Ls),i=Math.floor(t/Ls),s=Math.floor(e/Ls),a=[];if(!(this.key===i+"_"+s+"_"+Math.round(t/8)+"_"+Math.round(e/8)&&!this.pend)){this.key=i+"_"+s+"_"+Math.round(t/8)+"_"+Math.round(e/8),this.pend=!1;for(let l=i-n;l<=i+n;l++)for(let o=s-n;o<=s+n;o++){let h=Math.hypot(Math.max(l*Ls-t,0,t-(l+1)*Ls),Math.max(o*Ls-e,0,e-(o+1)*Ls));if(h>this.r1)continue;let c=l+"_"+o,f=this.cells.get(c),u=h<this.r0||f&&f.want===0&&h<this.r0+18?0:1;f||this.cells.set(c,f={i:l,j:o,have:-1,ask:-1}),f.want=u,f.have!==u&&f.ask!==u&&a.push([h,f])}for(let[l,o]of this.cells)Math.hypot((o.i+.5)*Ls-t,(o.j+.5)*Ls-e)>this.r1+90&&(o.m&&(this.scene.remove(o.m),o.m.geometry.dispose()),this.cells.delete(l));a.sort((l,o)=>l[0]-o[0]);for(let[,l]of a){if(this.busy>=this.max){this.pend=!0;break}this.busy++,l.ask=l.want,this.w.postMessage({cell:[l.i,l.j],lod:l.want})}}}get idle(){return!this.busy&&!this.pend}};var Rd='"PingFang SC","Microsoft YaHei","Noto Sans SC","Noto Sans CJK SC","Heiti SC",sans-serif',Cd='"Songti SC",SimSun,"Noto Serif SC","Noto Serif CJK SC",serif',Bh=100,Pd=512,Nr=80,X0=48,si=128,Jn=480,Y0=2048,kh=25*Nr,Qo=kh+3*Jn,Id=[[["#9c1a16","#ffe9b8"],["#b3261c","#ffffff"],["#1f1a17","#f2c14e"],["#5c1712","#ffd98a"],["#c8621a","#fff6e4"]],[["#1d3b2f","#f5ead2"],["#f1ece1","#3a2418"],["#26211e","#f4efe6"],["#5a3a24","#f6e2b8"]],[["#15131f","#ff6ab4"],["#0f1522","#7fd0ff"],["#1a1210","#ffb347"],["#20102a","#d59bff"]],[["#22262b","#f0d9a0"],["#f0eee9","#5b4320"],["#3b1d1d","#f3d8a2"]],[["#143c78","#ffffff"],["#a3161c","#ffffff"],["#0d5a50","#ffffff"]],[["#f2f1ee","#1c1c1c"],["#1b4f8a","#ffffff"],["#17674a","#ffffff"],["#b8860f","#ffffff"],["#2a2a2c","#ffffff"],["#a8283a","#ffffff"]],[["#e9e7e1","#26364a"],["#24384f","#ffffff"],["#6a6d70","#ffffff"]]],tb=r=>{let t=7;for(let e of r)t=t*31+e.codePointAt(0)|0;return(t^t>>>13)>>>0},$0=[["#3a0610","#ff4a5e","#ffe2d8"],["#050f33","#3f8bff","#e4f0ff"],["#2c0733","#ff58d0","#ffe4f8"],["#062a22","#2ff0b0","#e6fff4"],["#331903","#ffb02e","#fff2cf"],["#5c0a0a","#ffd24a","#fff0c0"]],tl=class{constructor(t,e,n){this.d=e,this.cv=document.createElement("canvas"),this.cv.width=Y0,this.cv.height=Qo,this.c=this.cv.getContext("2d"),this.tex=new Pi(this.cv),this.tex.colorSpace=Ae,this.tex.anisotropy=8,this.tex.flipY=!1,this.tex.minFilter=mn;let i=(s,a,l,o,h,c)=>{let f=new He(s,a,l).translate(0,0,o),u=f.attributes.normal,d=f.attributes.uv;for(let g=0;g<d.count;g++)h(u,g)||d.setXY(g,.5,.985);let p=Nt(new Wt({map:this.tex,roughness:.42}),g=>{g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 cell;varying float vG;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv=cell.xy+vec2(uv.x*.996+.002,1.-uv.y)*`+c+";vG=cell.z;"),g.fragmentShader=g.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
varying float vG;`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*uNight*vG;")},"shop"+c),x=new Ke(new Float32Array(Bh*4),4);f.setAttribute("cell",x);let m=new We(t,[[f,p]],Bh,!0);return m.ms[0].layers.enable(0),m.ms[0].userData.near=1,{P:m,cell:x}};this.F=i(1,.84,.13,.075,(s,a)=>s.getZ(a)>.5,`vec2(${1/4},${Nr/Qo})`),this.U=i(.16,1,.78,.66,(s,a)=>Math.abs(s.getX(a))>.5,`vec2(${si/Y0},${Jn/Qo})`),this.grid=new Map,this.sf=Array(Bh).fill(null),this.su=Array(X0).fill(null),this.t=0,e.shops.forEach((s,a)=>{let l={i:a,x:s[0],z:s[1],yaw:s[2],w:s[3],y:s[4],cat:s[5],zh:s[6],en:s[7],H:s[8],k:tb(s[6])},o=[...l.zh].length;l.up=o>=2&&o<=6&&l.H>8&&/[\u3400-\u9fff]/.test(l.zh)&&(l.cat<4?l.k%100<62:l.k%100<22);let h=Math.floor(l.x/60)+"_"+Math.floor(l.z/60),c=this.grid.get(h);c||this.grid.set(h,c=[]),c.push(l)}),this.ag=new Map,this.by=e.streets.map(()=>[]),e.addr.forEach(s=>{let a={x:s[0],z:s[1],s:s[2],n:s[3],v:parseInt(s[3])};this.by[a.s].push(a);let l=Math.floor(a.x/60)+"_"+Math.floor(a.z/60),o=this.ag.get(l);o||this.ag.set(l,o=[]),o.push(a)}),this.si=new Map(e.streets.map((s,a)=>[s,a]))}static load(){return Rs("data/places.json")}fascia(t,e){let n=this.c,i=t%4*Pd,s=Math.floor(t/4)*Nr,[a,l]=Id[e.cat][e.k%Id[e.cat].length],o=Math.max(150,e.w/.84*Nr);n.save(),n.beginPath(),n.rect(i,s,Pd,Nr),n.clip(),n.translate(i,s),n.scale(Pd/o,1),n.fillStyle=a,n.fillRect(0,0,o,Nr),n.fillStyle=l,n.textBaseline="middle";let h=e.k%5===0?Cd:Rd,c=e.zh,f=e.en,u=50;n.font=`700 ${u}px ${h}`;let d=o-26,p=f&&n.measureText(c).width>d*.62,x=n.measureText(c).width;if(p||!f){u=p?38:50;do n.font=`700 ${u}px ${h}`,x=n.measureText(c).width;while(x>d&&--u>12);if(n.textAlign="center",n.fillText(c,o/2,p?30:42),p){let m=19;do n.font=`600 ${m}px Arial,sans-serif`;while(n.measureText(f).width>d&&--m>8);n.fillText(f,o/2,63)}}else{let m=27;do n.font=`600 ${m}px Arial,sans-serif`;while(n.measureText(f).width>d-x-22&&--m>9);let g=n.measureText(f).width,v=(o-x-g-20)/2;n.textAlign="left",n.fillText(f,v+x+20,46),n.font=`700 ${u}px ${h}`,n.fillText(c,v,42)}n.restore()}upright(t,e){let n=this.c,i=t%16*si,s=kh+Math.floor(t/16)*Jn,a=Id[e.cat],[l,o]=a[(e.k>>>3)%a.length],h=[...e.zh],c=(Jn-44)/h.length,f=Math.min(92,c*.92);n.save(),n.beginPath(),n.rect(i,s,si,Jn),n.clip(),n.fillStyle=l,n.fillRect(i,s,si,Jn),n.strokeStyle=n.fillStyle=o,n.lineWidth=5,n.beginPath(),n.roundRect(i+8,s+8,si-16,Jn-16,12),n.stroke(),n.textAlign="center",n.textBaseline="middle",n.font=`700 ${f}px ${e.k%5===0?Cd:Rd}`,h.forEach((u,d)=>n.fillText(u,i+si/2,s+24+c*(d+.5))),n.restore()}mall(t){if(t.mall===void 0){let e=this.g?.nearest(t.x,t.z,i=>i.c===11&&i.w>7,0),n=[...t.zh].length;t.mall=!!e&&e.d<26&&n>=2&&n<=8&&t.H>11&&/[\u3400-\u9fff]/.test(t.zh),t.mall&&(t.up=!0,t.len=Math.min(t.H-t.y-2,1.12*n+1.9),t.len<4&&(t.mall=!1))}return t.mall}neon(t,e){let n=this.c,i=t%16*si,s=kh+Math.floor(t/16)*Jn,[a,l,o]=$0[(e.k>>>5)%$0.length],h=[...e.zh],c=e.len/Jn/(1.42/si),f=78/c;n.save(),n.beginPath(),n.rect(i,s,si,Jn),n.clip(),n.fillStyle=a,n.fillRect(i,s,si,Jn),n.shadowColor=l,n.shadowBlur=9,n.strokeStyle=l;for(let[p,x]of[[7,4],[15,2.5]])n.lineWidth=x,n.beginPath(),n.roundRect(i+p,s+p,si-2*p,Jn-2*p,14),n.stroke();n.save(),n.translate(i+si/2,s+14+f/2),n.scale(1,1/c);for(let[p,x]of[[29,4],[20,2.5]])n.lineWidth=x,n.beginPath(),n.arc(0,0,p,0,7),n.stroke();n.fillStyle=o,n.beginPath();for(let p=0;p<10;p++){let x=p*Math.PI/5-Math.PI/2,m=p%2?6:14;n.lineTo(Math.cos(x)*m,Math.sin(x)*m)}n.fill(),n.restore();let u=(Jn-30-f)/h.length,d=Math.min(88,u*c*.9);n.fillStyle=o,n.shadowBlur=12,n.textAlign="center",n.textBaseline="middle",n.font=`700 ${d}px ${e.k%3===0?Cd:Rd}`,h.forEach((p,x)=>{n.save(),n.translate(i+si/2,s+14+f+u*(x+.5)),n.scale(1,1/c),n.fillText(p,0,0),n.restore()}),n.restore()}update(t,e){if(this.t-=t,this.t>0)return;this.t=.5;let n=[],i=Math.floor(e.x/60),s=Math.floor(e.z/60);for(let u=-3;u<=3;u++)for(let d=-3;d<=3;d++){let p=this.grid.get(i+u+"_"+(s+d));if(p)for(let x of p){let m=Math.hypot(x.x-e.x,x.z-e.z);m<175&&n.push([m,x])}}n.sort((u,d)=>u[0]-d[0]);let a=!1,l=n.slice(0,Bh).map(u=>u[1]),o=n.filter(u=>(this.mall(u[1]),u[1].up)).slice(0,X0).map(u=>u[1]);for(let[u,d,p]of[[this.sf,l,"fascia"],[this.su,o,"upright"]]){let x=new Set(d);u.forEach((v,_)=>{v&&!x.has(v)&&(u[_]=null)});let m=new Set(u),g=0;for(let v of d)if(!m.has(v)){let _=u.indexOf(null);if(_<0||(u[_]=v,this[p==="upright"&&v.mall?"neon":p](_,v),a=!0,++g>40))break}}if(!a)return;this.tex.needsUpdate=!0;let h=new Rt,c=new de,f=new k(0,1,0);this.F.P.begin(),this.sf.forEach((u,d)=>{if(!u)return;h.compose(new k(u.x,u.y,u.z),c.setFromAxisAngle(f,u.yaw),new k(u.w,1,1));let p=this.F.P.mat(h);this.F.cell.array.set([d%4/4,Math.floor(d/4)*Nr/Qo,1.3+(u.cat===2?1.6:u.k%7*.22),0],p*4)}),this.F.P.end(),this.F.cell.needsUpdate=!0,this.U.P.begin(),this.su.forEach((u,d)=>{if(!u)return;let p=u.mall,x=p?u.len:[...u.zh].length*.62+.35,m=u.w*.5-.1;h.compose(new k(u.x+Math.cos(u.yaw)*m,u.y+(p?1.2:.75)+x/2,u.z-Math.sin(u.yaw)*m),c.setFromAxisAngle(f,u.yaw),new k(p?1.7:1,x,p?1.82:1));let g=this.U.P.mat(h);this.U.cell.array.set([d%16/16,(kh+Math.floor(d/16)*Jn)/Qo,p?4.2:u.cat<4?3.1:1.8,0],g*4)}),this.U.P.end(),this.U.cell.needsUpdate=!0}here(t,e,n){let i=Math.floor(t/60),s=Math.floor(e/60),a=this.si.get(n),l=null,o=48,h=null,c=17;for(let f=-1;f<=1;f++)for(let u=-1;u<=1;u++){let d=i+f+"_"+(s+u);for(let p of this.ag.get(d)||[])if(p.s===a){let x=Math.hypot(p.x-t,p.z-e);x<o&&(o=x,l=p)}for(let p of this.grid.get(d)||[]){let x=Math.hypot(p.x-t,p.z-e);x<c&&(c=x,h=p)}}return{num:l?.n,shop:h}}ends(t,e,n,i,s){let a=this.by[this.si.get(t)]||[],l=null,o=null,h=190,c=190;for(let f of a){let u=(f.x-e)*i+(f.z-n)*s,d=Math.hypot(f.x-e,f.z-n);u>4&&d<h&&(h=d,l=f),u<-4&&d<c&&(c=d,o=f)}return[o?.n,l?.n]}};var Ld='"PingFang SC","Microsoft YaHei","Noto Sans SC","Noto Sans CJK SC","Source Han Sans SC","Heiti SC",sans-serif',Gh='Arial,"Helvetica Neue",Helvetica,sans-serif',gi=4,Ln=512,xi=154,js=288,Z0=20,K0=12,eb=2048,el=5*xi+3*js;function J0(r){let t=r.trim(),e=t.match(/^(Middle|East|West|South|North|Central)\s+(.*)$/i),n=e?{middle:"M",central:"M",east:"E",west:"W",south:"S",north:"N"}[e[1].toLowerCase()]:"";e&&(t=e[2]);let i=t.match(/\s+No\.?\s*(\d)\s+(?=Road)/i);return i&&(t=t.replace(i[0]," "),n+=i[1]),t=t.replace(/\bRoad\b/i,"Rd.").replace(/\bAvenue\b/i,"Ave.").replace(/\bStreet\b/i,"St.").replace(/\bLane\b/i,"Ln.").replace(/\s+/g," "),n?`${t}(${n})`:t}var j0={N:"\u5317",S:"\u5357",E:"\u4E1C",W:"\u897F"},Vh=class{constructor(t,e,n,i){Object.assign(this,{g:e,ground:n,shops:i}),this.cv=document.createElement("canvas"),this.cv.width=eb,this.cv.height=el,this.c=this.cv.getContext("2d"),this.tex=new Pi(this.cv),this.tex.colorSpace=Ae,this.tex.anisotropy=16,this.tex.flipY=!1,this.tex.generateMipmaps=!0,this.tex.minFilter=mn,this.face=Nt(new Wt({map:this.tex,roughness:.42,metalness:0}),h=>{h.fragmentShader=h.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*uNight*.85;")},"rsf"),this.metal=Nt(new Wt({color:10132896,roughness:.42,metalness:.75}),null,"rsm"),this.back=Nt(new Wt({color:9409430,roughness:.5,metalness:.5}),null,"rsb");let s=ve([new $t(.045,.05,2.34,16).translate(0,1.17,0),new $t(.115,.05,.15,20).translate(0,2.405,0),new $t(.12,.12,.02,20).translate(0,2.49,0),new $t(.085,.1,.05,16).translate(0,.025,0)]);this.plates=[...Array(Z0)].map((h,c)=>{let f=new Je,u=1.5,d=.45,p=d/2,x=new Je,m=c%gi/gi,g=Math.floor(c/gi)*xi/el,v=1/gi,_=xi/el,M=w=>{let b=new ln(u,d),y=b.attributes.uv;for(let S=0;S<4;S++)y.setXY(S,m+(y.getX(S)*.992+.004)*v,g+(1-y.getY(S))*_);return b.translate(0,0,.0222),w&&b.rotateY(Math.PI),b.translate(0,p,0),b};return x.position.y=2.5,f.fc=x,x.add(new ne(M(0),this.face),new ne(M(1),this.face),new ne(new He(u+.012,d+.012,.042).translate(0,p,0),this.back)),f.post=new ne(s,this.metal),f.add(x,f.post),this.reg(t,f)});let a=ve([new $t(.11,.15,6.9,16).translate(0,3.45,0),new $t(.055,.085,6.2,12).rotateZ(-Math.PI/2).translate(-3.05,6.45,0),new $t(.045,.06,6,12).rotateZ(-Math.PI/2).translate(-2.95,5.45,0),new $t(.24,.26,.06,16).translate(0,.03,0)]);this.boards=[...Array(K0)].map((h,c)=>{let f=new Je,u=3.75,d=u*js/Ln,p=c%gi/gi,x=(5*xi+Math.floor(c/gi)*js)/el,m=new ln(u,d),g=m.attributes.uv;for(let v=0;v<4;v++)g.setXY(v,p+(g.getX(v)*.992+.004)/gi,x+(1-g.getY(v))*js/el);return m.translate(-4.15,5.95,.13),f.add(new ne(m,this.face),new ne(new He(u+.03,d+.03,.05).translate(-4.15,5.95,.1),this.back),new ne(a,this.metal)),this.reg(t,f)}),this.placed=new Map,this.done=new Set,this.items=[],this.slot={p:Array(Z0).fill(null),b:Array(K0).fill(null)},this.t=0,this.cell=new Map;let l=e.X,o=e.Z;e.adj.forEach((h,c)=>{if(h.length<2||e.H[c]>.3)return;let f=new Set,u=[];for(let[x,m]of h){let g=e.ways[x];g.c<2||g.c>11||g.c===10||(e.names[g.nm][0]&&f.add(g.nm),u.push([g,m]))}if(f.size<2)return;let d=Math.floor(l[c]/100)+"_"+Math.floor(o[c]/100),p=this.cell.get(d);p||this.cell.set(d,p=[]),p.push([c,u])})}reg(t,e){return e.traverse(n=>{n.layers.set(1),n.isMesh&&(n.castShadow=!0,n.receiveShadow=!0,n.material===this.face&&n.layers.enable(0))}),e.visible=!1,t.add(e),e}spot(t,e){let n=this.ground.kindAt(t,e);return n===1||n===3||n===4||n===2}near(t,e,n,i,s){return this.items.some(a=>a.ty===s&&a.nm===t&&Math.hypot(a.x-e,a.z-n)<i)}plan(t,e){let n=this.g,i=n.X,s=n.Z,a=i[t],l=s[t],o=e.map(([x,m])=>[x,m]),h=Math.max(...e.map(([x])=>x.w)),c=[];for(let[x,m]of o)for(let g of[1,-1]){let v=m+g;if(v<0||v>=x.n.length)continue;let _=v,M=Math.hypot(i[x.n[v]]-a,s[x.n[v]]-l);for(;M<14&&_+g>=0&&_+g<x.n.length;)M+=Math.hypot(i[x.n[_+g]]-i[x.n[_]],s[x.n[_+g]]-s[x.n[_]]),_+=g;let w=i[x.n[_]]-a,b=s[x.n[_]]-l,y=Math.hypot(w,b)||1;y<5||c.push({w:x,k:m,s:g,dx:w/y,dz:b/y,yaw:Math.atan2(w,b)})}let f=x=>{for(let m of[h/2+3,h/2+6,h/2+10])for(let g of[1,-1])for(let v of[1,1.9,2.8]){let _=g*(x.w.w/2+v),M=a+x.dx*m-x.dz*_,w=l+x.dz*m+x.dx*_;if(this.spot(M,w)&&this.spot(M+.3,w)&&this.spot(M,w+.3))return[M,w]}return null},u=x=>x.c<=6?"B":"C",d=c.find(x=>x.w.c<=5&&n.names[x.w.nm][0]),p=d&&c.find(x=>x.w.c<=5&&x.w.nm!==d.w.nm&&n.names[x.w.nm][0]&&Math.abs(Math.sin(x.yaw-d.yaw))>.5);if(p&&!this.items.some(x=>x.sz==="A"&&Math.hypot(x.x-a,x.z-l)<40)){let x=f(d);x&&(this.push({ty:"p",sz:"A",nm:d.w.nm,x:x[0],z:x[1],yaw:d.yaw+Math.PI/2,up:0}),this.push({ty:"p",sz:"A",nm:p.w.nm,x:x[0],z:x[1],yaw:p.yaw+Math.PI/2,up:1}))}for(let x of c){let m=x.w.nm;if(!n.names[m][0]||this.near(m,a,l,34,"p"))continue;let g=f(x);g&&this.push({ty:"p",sz:u(x.w),nm:m,x:g[0],z:g[1],yaw:x.yaw+Math.PI/2})}for(let x of c){if(x.w.c>6||x.w.w<7||x.w.one&&x.s>0)continue;let m=ie(x.yaw+Math.PI);if(this.items.some(S=>S.ty==="b"&&Math.hypot(S.x-a,S.z-l)<75&&Math.abs(ie(S.hd-m))<.8))continue;let g=(S,I)=>{let R=null;for(let U of c){if(U===x||U.w.one&&U.s<0)continue;let O=ie(U.yaw-m);O>S&&O<I&&n.names[U.w.nm][0]&&(!R||U.w.c<R.w.c)&&(R=U)}return R&&R.w.nm},v=g(-.6,.6),_=g(.6,2.5),M=g(-2.5,-.6);if(_===null&&M===null||!(_??M??0)||[_,M].every(S=>S===null||S===x.w.nm))continue;let w=42,b=-Math.cos(m),y=Math.sin(m);t:for(let S of[w,34,52,26])for(let I of[1,1.8,2.6]){let R=n.nearest(a+x.dx*S,l+x.dz*S,P=>P===x.w||P.nm===x.w.nm,1);if(!R||R.d>7)continue;let U=R.w.w/2+I,O=R.x+b*U,T=R.z+y*U;if(this.spot(O,T)){this.push({ty:"b",nm:x.w.nm,x:O,z:T,hd:m,yaw:m+Math.PI,f:v??x.w.nm,l:_,r:M,ends:v===null});break t}}}}axis(t){if(!this.ax){this.ax=new Map;let e=this.g,n=new Map;for(let i of e.ways){if(!e.names[i.nm][0])continue;let s=n.get(i.nm)||[0,0];for(let a=1;a<i.n.length;a++)s[0]+=Math.abs(e.X[i.n[a]]-e.X[i.n[a-1]]),s[1]+=Math.abs(e.Z[i.n[a]]-e.Z[i.n[a-1]]);n.set(i.nm,s)}for(let[i,s]of n)this.ax.set(i,s[0]/(s[0]+s[1]+.01))}return this.ax.get(t)??.5}drawPlate(t,e){let n=this.c,i=t%gi*Ln,s=Math.floor(t/gi)*xi,[a,l]=this.g.names[e.nm],o=xi*.635;n.save(),n.beginPath(),n.rect(i,s,Ln,xi),n.clip();let h=e.sz==="A"?.8:1,c=(S,I,R,U)=>{n.save(),n.translate(I,R),n.scale(h,1),U?n.fillText(S,0,0,U):n.fillText(S,0,0),n.restore()};n.fillStyle="#eef0f0",n.fillRect(i,s,Ln,xi),n.fillStyle="#1766b4",n.fillRect(i+5,s+5,Ln-10,o-5);let f=Math.cos(e.yaw),u=-Math.sin(e.yaw),d=this.axis(e.nm),p=Math.abs(d-.5)<.1?Math.abs(u)>Math.abs(f):d<.5,x=p?u<0?"N":"S":f>0?"E":"W",m={N:"S",S:"N",E:"W",W:"E"}[x];n.textAlign="center",n.textBaseline="middle",n.fillStyle="#fff";let g=this.shops.ends(a,e.x,e.z,f,u),v=g[0]||g[1];n.font=`600 ${v?33:38}px ${Ld}`;let _=v?.34:.53;c(j0[m],i+40,s+o*_),c(j0[x],i+Ln-40,s+o*_),n.font=`600 25px ${Gh}`,g[0]&&c(g[0],i+40,s+o*.74,66),g[1]&&c(g[1],i+Ln-40,s+o*.74,66);let M=a.length,w=Math.min(84,372/M*.97);n.font=`600 ${w}px ${Ld}`;let b=Math.min(w*1.12,384/M);[...a].forEach((S,I)=>c(S,i+Ln/2+(I-(M-1)/2)*b,s+o*.54)),n.fillStyle="#17191b",n.font=`500 31px ${Gh}`,c(m,i+38,s+o+(xi-o)*.5),c(x,i+Ln-38,s+o+(xi-o)*.5);let y=J0(l||"");w=31;do n.font=`500 ${w}px ${Gh}`;while(n.measureText(y).width>372&&--w>14);c(y,i+Ln/2,s+o+(xi-o)*.5),n.restore()}drawBoard(t,e){let n=this.c,i=t%gi*Ln,s=5*xi+Math.floor(t/gi)*js,a=this.g.names;n.save(),n.beginPath(),n.rect(i,s,Ln,js),n.clip(),n.fillStyle="#1b5fb0",n.fillRect(i,s,Ln,js),n.strokeStyle="#fff",n.lineWidth=5,n.beginPath(),n.roundRect(i+9,s+9,Ln-18,js-18,16),n.stroke(),n.fillStyle=n.strokeStyle="#fff",n.textAlign="center",n.textBaseline="middle";let l=i+Ln/2,o=s+196,h=(f,u,d,p,x)=>{let[m,g]=a[f],v=x;do n.font=`600 ${v}px ${Ld}`;while(n.measureText(m).width>p&&--v>14);n.fillText(m,u,d);let _=J0(g||"").toUpperCase(),M=Math.round(v*.52);do n.font=`600 ${M}px ${Gh}`;while(n.measureText(_).width>p&&--M>9);n.fillText(_,u,d+v*.5+M*.72)},c=(f,u,d)=>{n.save(),n.translate(u,d),n.rotate(f),n.beginPath(),n.moveTo(0,-25),n.lineTo(20,3),n.lineTo(7,0),n.lineTo(7,10),n.lineTo(-7,10),n.lineTo(-7,0),n.lineTo(-20,3),n.closePath(),n.fill(),n.restore()};n.fillRect(l-7,o-(e.ends?0:62),14,(e.ends?0:62)+72),e.l!==null&&(n.fillRect(l-46,o-7,46,14),c(-Math.PI/2,l-52,o),h(e.l,i+116,o-12,178,42)),e.r!==null&&(n.fillRect(l,o-7,46,14),c(Math.PI/2,l+52,o),h(e.r,i+Ln-116,o-12,178,42)),e.ends||(c(0,l,o-66),h(e.f,l,s+48,420,50)),n.restore()}update(t,e){if(this.t-=t,this.t>0)return;this.t=.4;let n=Math.floor(e.x/100),i=Math.floor(e.z/100),s=14;for(let l=0;l<=2&&s;l++)for(let o=-l;o<=l&&s;o++)for(let h=-l;h<=l&&s;h++){if(Math.max(Math.abs(o),Math.abs(h))!==l)continue;let c=this.cell.get(n+o+"_"+(i+h));if(c)for(let[f,u]of c)this.done.has(f)||!s||this.ground.kindAt(this.g.X[f],this.g.Z[f])<0||(this.done.add(f),s--,this.plan(f,u))}let a=!1;for(let[l,o,h]of[["p",this.plates,130],["b",this.boards,190]]){let c=this.items.filter(u=>u.ty===l).map(u=>[Math.hypot(u.x-e.x,u.z-e.z),u]).filter(u=>u[0]<h).sort((u,d)=>u[0]-d[0]).slice(0,o.length).map(u=>u[1]),f=this.slot[l];f.forEach((u,d)=>{u&&!c.includes(u)&&(f[d]=null,o[d].visible=!1)});for(let u of c){if(f.includes(u))continue;let d=f.indexOf(null);if(d<0)break;f[d]=u;let p=o[d];if(p.position.set(u.x,.13,u.z),p.rotation.y=u.yaw,p.visible=!0,l==="p"){let x={A:[1,.8],B:[1,1],C:[.8,.8]}[u.sz];p.fc.scale.set(x[0],x[1],1),p.fc.position.y=2.5+(u.up?.385:0),p.post.visible=!u.up}l==="p"?this.drawPlate(d,u):this.drawBoard(d,u),a=!0}}a&&(this.tex.needsUpdate=!0)}clear(t,e){for(let n of this.boardsNear||[]){let i=t-n.x,s=e-n.z,a=i*Math.sin(n.yaw)+s*Math.cos(n.yaw),l=i*Math.cos(n.yaw)-s*Math.sin(n.yaw);if(a>-4&&a<30&&l>-11&&l<4)return!0}return!1}push(t){t.ty==="b"&&(this.boardsNear||=[]).push(t),this.items.push(t),this.onAdd?.(t)}};var Hh=class{constructor(){this.vol=.8}start(){if(this.c){this.c.resume();return}let t=this.c=new(window.AudioContext||window.webkitAudioContext);this.out=t.createGain(),this.out.gain.value=this.vol;let e=t.createDynamicsCompressor();this.out.connect(e).connect(t.destination);let n=t.sampleRate*4,i=t.createBuffer(2,n,t.sampleRate);for(let a=0;a<2;a++){let l=i.getChannelData(a),o=0;for(let h=0;h<n;h++){let c=Math.random()*2-1;o=o*.985+c*.06,l[h]=c*.35+o}for(let h=0;h<4e3;h++)l[h]=l[h]*h/4e3+l[n-4e3+h]*(1-h/4e3)}this.nb=i;let s=(a,l,o)=>{let h=t.createBufferSource();h.buffer=i,h.loop=!0,h.loopEnd=3.9;let c=t.createBiquadFilter();c.type=a,c.frequency.value=l,c.Q.value=o;let f=t.createGain();return f.gain.value=0,h.connect(c).connect(f).connect(this.out),h.start(0,Math.random()*3),{b:c,g:f.gain}};this.wind=s("bandpass",420,.5),this.tyre=s("bandpass",900,.7),this.city=s("lowpass",210,.3),this.wet=s("highpass",3200,.4),this.rain=s("bandpass",5200,.3),this.gale=s("bandpass",360,.9),this.rustle=s("highpass",2600,.5),this.car=s("bandpass",320,.5),this.tk=0,this.chirp=3;{let a=t.createGain(),l=t.createBiquadFilter();a.gain.value=0,l.type="lowpass",l.frequency.value=1500,this.motor={g:a.gain,o:[["triangle",1],["sawtooth",2.01],["sine",5.98]].map(([o,h],c)=>{let f=t.createOscillator(),u=t.createGain();return f.type=o,u.gain.value=[.6,.1,.22][c],f.connect(u).connect(l),f.start(),[f,h]})},l.connect(a).connect(this.out)}}click(t,e,n,i="square",s=0,a){let l=this.c,o=l.createOscillator(),h=l.createGain(),c=l.currentTime;o.type=i,o.frequency.setValueAtTime(t,c),a&&o.frequency.exponentialRampToValueAtTime(a,c+e),h.gain.setValueAtTime(n,c),h.gain.exponentialRampToValueAtTime(1e-4,c+e);let f=l.createStereoPanner();f.pan.value=s,o.connect(h).connect(f).connect(this.out),o.start(),o.stop(c+e)}thud(t,e=160){if(!this.c)return;let n=this.c,i=n.createBufferSource(),s=n.createBiquadFilter(),a=n.createGain(),l=n.currentTime;i.buffer=this.nb,s.type="lowpass",s.frequency.value=e*3,a.gain.setValueAtTime(t,l),a.gain.exponentialRampToValueAtTime(.001,l+.22),i.connect(s).connect(a).connect(this.out),i.start(0,Math.random()*3,.25),this.click(e,.14,t*.5,"sine",0,45)}horn(){if(this.c)for(let t of[415,523])this.click(t,.34,.075,"square"),this.click(t*2,.3,.03,"sawtooth")}bell(){if(this.c)for(let[t,e]of[[0,1],[.16,.8]])setTimeout(()=>{for(let[n,i]of[[2350,.1],[3920,.05],[5610,.03]])this.click(n,.9,i*e,"sine")},t*1e3)}pass(t,e){if(this.c)if(t==="bike")for(let n of[0,.15])setTimeout(()=>{for(let[i,s]of[[2050,.06],[3420,.03]])this.click(i,.7,s*e,"sine",-.3)},n*1e3);else for(let n of[0,.2])setTimeout(()=>this.click(470,.13,.05*e,"square",-.3),n*1e3)}ev(t,e=1){t==="kerb"&&this.thud(.3,130),t==="land"&&this.thud(Et(e*.09,.1,.6),95),t==="bump"&&this.thud(Et(e*.1,.1,.6),140),t==="crash"&&(this.thud(.9,80),setTimeout(()=>this.thud(.5,220),130)),t==="hop"&&this.thud(.12,260),t==="gate"&&(this.click(880,.35,.09,"sine"),setTimeout(()=>this.click(1320,.5,.09,"sine"),90)),t==="done"&&[660,880,1100,1320].forEach((n,i)=>setTimeout(()=>this.click(n,.8,.09,"sine"),i*130))}update(t,e){if(!this.c)return;let n=Math.abs(e.v),i=(a,l)=>a.setTargetAtTime(l,this.c.currentTime,.08),s=e.live?1:0;i(this.wind.g,s*Et((n-3)/16,0,1)**1.6*.55),this.wind.b.frequency.value=300+n*42,i(this.tyre.g,s*(e.air?0:Et(n/14,0,1)*(e.kind===1||e.kind===4?.16:.085))),this.tyre.b.frequency.value=420+n*70,i(this.city.g,e.wet?.16:.2),i(this.wet.g,s*(e.wet&&!e.air?Et(n/12,0,1)*.055:0)),i(this.rain.g,e.wet?.034:0),i(this.gale.g,e.gale>.3?(e.gale-.2)**1.5*.42:0),this.gale.b.frequency.value=230+e.gale*420,i(this.rustle.g,e.gale>.3?(e.gale-.25)*.035:0),i(this.car.g,Et(1-e.near/26,0,1)*.5*Et(e.nearV/9,.12,1)),this.car.b.frequency.value=240+e.nearV*30;{let a=this.motor;i(a.g,s*e.motor*Et(n/1.5,0,1)*.085);for(let[l,o]of a.o)l.frequency.setTargetAtTime((62+n*31)*o,this.c.currentTime,.05)}if(s&&!e.pedal&&n>1.2&&!e.air&&(this.tk-=t*n*2.1,this.tk<=0&&(this.tk=1,this.click(3100+Math.random()*500,.012,.022))),!e.wet&&e.gale<.3&&(this.chirp-=t,this.chirp<0)){this.chirp=1.5+Math.random()*6;let a=Math.random()*1.6-.8,l=3300+Math.random()*1700,o=1+Math.random()*4|0;for(let h=0;h<o;h++)setTimeout(()=>this.c&&this.click(l,.07,.013,"sine",a,l*1.35),h*110)}}set(t){this.vol=t,this.out&&(this.out.gain.value=t)}};var Q0={en:{after:"After the rain",afterD:"Low sun on wet streets",sunriseD:"Clear and golden",windyD:"Gusts, flying leaves, racing clouds",raindayD:"Umbrellas and puddles",nightD:"Neon on the wet road",tag:"Real streets, real shops, real house numbers. One bicycle.",order:"Deliver an order",orderSub:"From a real restaurant to a real address",earned:"# orders \xB7 \xA5$ earned",free1:"Free ride",watch:"Watch a ride",rideW:"Ride",sprintW:"Sprint",camW:"Camera",sky:"Weather",built:"built",arrive:"Destination",noorder:"No orders here just now",delOk:"Delivered",delLate:"Delivered late",spare:"# s to spare",late:"# s late",spill:"soup spilled",nextOrder:"Next order",stopwatch:"Press any key to stop watching",bike:"Bicycle",ebike:"Electric bike",toebike:"Switch to the electric bike",tobike:"Switch to the bicycle",swap:"Swap bicycle and electric bike (when stopped)",stopfirst:"Stop first, then swap",hinte:"throttle",ride:"Ride",routes:"Timed rides",map:"Map",settings:"Settings",controls:"Controls",back:"Back",sunrise:"Sunrise",windy:"Windy day",rainday:"Rainy day",night:"Rainy night",start:"Start point",loading:["Laying out the streets","Raising sixty-eight thousand buildings","Planting the plane trees","Letting the light in"],first:"The first visit downloads about 50 MB",resume:"Resume",quit:"Main menu",restart:"Restart",paused:"Paused",graphics:"Graphics",q:["Low","Medium","High","Ultra"],volume:"Sound",fov:"Field of view",shake:"Camera shake",lang:"Language",labels:"Street names",on:"On",off:"Off",auto:"Auto resolution",pedal:"Pedal / throttle",brake:"Brake, then reverse",left:"Turn left",right:"Turn right",keytest:"Press a key to check it: it lights up if the game hears it.",sprint:"Sprint (electric bike: up to 45 km/h)",hop:"Hold, let go to hop (electric bike: brake)",look:"Look around",walk:"Get off and walk the bike, or get back on",cam:"Change camera",bell:"Bell / horn",reset:"Unstick: back to the last safe spot",time:"Change the weather",mapk:"Open the map",pause:"Pause",hint1:"to pedal",hint2:"to steer",mapHint:"Click any street to ride there",best:"Best",done:"Ride complete",newBest:"New best time",again:"Ride again",free:"Keep riding",credit:"Map data \xA9 OpenStreetMap contributors \xB7 Places: OpenStreetMap, Overture Maps \xB7 Buildings: OpenStreetMap, 3D-GloBFP (CC BY 4.0)",touch:"Drag to look",gate:"Checkpoint",from:"Start here"},zh:{after:"\u96E8\u540E\u521D\u6674",afterD:"\u4F4E\u4F4E\u7684\u9633\u5149\u6D12\u5728\u6E7F\u6F09\u6F09\u7684\u8857\u4E0A",sunriseD:"\u6674\u6717\u7684\u91D1\u8272\u6E05\u6668",windyD:"\u5927\u98CE\u3001\u843D\u53F6\u3001\u98DE\u5954\u7684\u4E91",raindayD:"\u96E8\u4F1E\u4E0E\u6C34\u6D3C",nightD:"\u9713\u8679\u6620\u5728\u6E7F\u8DEF\u4E0A",tag:"\u771F\u5B9E\u7684\u8857\u9053\u3001\u5E97\u94FA\u548C\u95E8\u724C\uFF0C\u4E00\u8F86\u5355\u8F66\u3002",order:"\u63A5\u5355\u9001\u9910",orderSub:"\u4ECE\u771F\u5B9E\u7684\u9910\u9986\u9001\u5230\u771F\u5B9E\u7684\u95E8\u724C",earned:"\u5DF2\u9001 # \u5355 \xB7 \u8D5A\u4E86 \xA5$",free1:"\u81EA\u7531\u9A91\u884C",watch:"\u89C2\u770B\u9A91\u884C",rideW:"\u9A91\u884C",sprintW:"\u51B2\u523A",camW:"\u89C6\u89D2",sky:"\u5929\u6C14",built:"\u6784\u5EFA\u4E8E",arrive:"\u76EE\u7684\u5730",noorder:"\u9644\u8FD1\u6682\u65F6\u6CA1\u6709\u8BA2\u5355",delOk:"\u51C6\u65F6\u9001\u8FBE",delLate:"\u9001\u8FBE\uFF0C\u8D85\u65F6\u4E86",spare:"\u8FD8\u5269 # \u79D2",late:"\u8D85\u65F6 # \u79D2",spill:"\u6C64\u6D12\u4E86",nextOrder:"\u4E0B\u4E00\u5355",stopwatch:"\u6309\u4EFB\u610F\u952E\u505C\u6B62\u89C2\u770B",bike:"\u81EA\u884C\u8F66",ebike:"\u7535\u52A8\u8F66",toebike:"\u6362\u6210\u7535\u52A8\u8F66",tobike:"\u6362\u6210\u81EA\u884C\u8F66",swap:"\u505C\u8F66\u65F6\u6362\u8F66\uFF1A\u81EA\u884C\u8F66 / \u7535\u52A8\u8F66",stopfirst:"\u5148\u505C\u4E0B\uFF0C\u518D\u6362\u8F66",hinte:"\u52A0\u901F",ride:"\u5F00\u59CB\u9A91\u884C",routes:"\u8BA1\u65F6\u8DEF\u7EBF",map:"\u5730\u56FE",settings:"\u8BBE\u7F6E",controls:"\u64CD\u4F5C",back:"\u8FD4\u56DE",sunrise:"\u65E5\u51FA",windy:"\u5927\u98CE\u5929",rainday:"\u4E0B\u96E8\u5929",night:"\u96E8\u591C",start:"\u51FA\u53D1\u5730\u70B9",loading:["\u94FA\u5F00\u8857\u9053","\u7ACB\u8D77\u516D\u4E07\u516B\u5343\u680B\u697C","\u79CD\u4E0B\u68A7\u6850","\u7B49\u7B2C\u4E00\u7F15\u5149"],first:"\u9996\u6B21\u8FDB\u5165\u7EA6\u9700\u4E0B\u8F7D 50 MB",resume:"\u7EE7\u7EED",quit:"\u4E3B\u83DC\u5355",restart:"\u91CD\u65B0\u5F00\u59CB",paused:"\u5DF2\u6682\u505C",graphics:"\u753B\u8D28",q:["\u4F4E","\u4E2D","\u9AD8","\u6781\u9AD8"],volume:"\u97F3\u91CF",fov:"\u89C6\u91CE",shake:"\u955C\u5934\u6643\u52A8",lang:"\u8BED\u8A00",labels:"\u8857\u9053\u540D\u79F0",on:"\u5F00",off:"\u5173",auto:"\u81EA\u52A8\u5206\u8FA8\u7387",pedal:"\u8E29\u8E0F / \u52A0\u901F",brake:"\u5239\u8F66\uFF0C\u505C\u4E0B\u540E\u5012\u9000",left:"\u5DE6\u8F6C",right:"\u53F3\u8F6C",keytest:"\u6309\u4EFB\u610F\u952E\u6D4B\u8BD5\uFF1A\u4EAE\u8D77\u8868\u793A\u6E38\u620F\u6536\u5230\u4E86\u3002",sprint:"\u51B2\u523A\uFF08\u7535\u52A8\u8F66\u6700\u9AD8 45 km/h\uFF09",hop:"\u6309\u4F4F\uFF0C\u677E\u5F00\u8D77\u8DF3\uFF08\u7535\u52A8\u8F66\u4E3A\u5239\u8F66\uFF09",look:"\u73AF\u987E",walk:"\u4E0B\u8F66\u63A8\u884C / \u4E0A\u8F66",cam:"\u5207\u6362\u89C6\u89D2",bell:"\u6309\u94C3 / \u5587\u53ED",reset:"\u56DE\u5230\u4E0A\u4E00\u4E2A\u5B89\u5168\u70B9",time:"\u5207\u6362\u5929\u6C14",mapk:"\u6253\u5F00\u5730\u56FE",pause:"\u6682\u505C",hint1:"\u8E29\u8E0F",hint2:"\u8F6C\u5411",mapHint:"\u70B9\u51FB\u4EFB\u610F\u8857\u9053\u5373\u53EF\u524D\u5F80",best:"\u6700\u4F73",done:"\u9A91\u884C\u5B8C\u6210",newBest:"\u65B0\u7EAA\u5F55",again:"\u518D\u9A91\u4E00\u6B21",free:"\u81EA\u7531\u9A91\u884C",credit:"\u5730\u56FE\u6570\u636E \xA9 OpenStreetMap \u8D21\u732E\u8005 \xB7 \u5E97\u94FA\uFF1AOpenStreetMap\u3001Overture Maps \xB7 \u5EFA\u7B51\uFF1AOpenStreetMap\u30013D-GloBFP (CC BY 4.0)",touch:"\u62D6\u52A8\u73AF\u987E",gate:"\u68C0\u67E5\u70B9",from:"\u4ECE\u8FD9\u91CC\u51FA\u53D1"}},Dr=[{id:"bund",d:{en:"The waterfront of 1920s banks",zh:"\u4E07\u56FD\u5EFA\u7B51\u535A\u89C8"},en:"The Bund",zh:"\u5916\u6EE9",p:[121.48655,31.2385],h:5},{id:"lujiazui",d:{en:"Under the tallest towers",zh:"\u6469\u5929\u697C\u811A\u4E0B"},en:"Lujiazui",zh:"\u9646\u5BB6\u5634",p:[121.505,31.2372],h:300},{id:"nanjing",d:{en:"Neon signs and shoppers",zh:"\u9713\u8679\u4E0E\u4EBA\u6F6E"},en:"Nanjing Road",zh:"\u5357\u4EAC\u8DEF\u6B65\u884C\u8857",p:[121.482,31.2401],h:75},{id:"wukang",d:{en:"Plane trees and villas",zh:"\u68A7\u6850\u4E0E\u8001\u6D0B\u623F"},en:"Wukang Road",zh:"\u6B66\u5EB7\u8DEF",p:[121.4361,31.2115],h:190},{id:"square",d:{en:"Park paths in the middle of town",zh:"\u57CE\u5E02\u4E2D\u5FC3\u7684\u516C\u56ED"},en:"People's Square",zh:"\u4EBA\u6C11\u5E7F\u573A",p:[121.4705,31.23],h:80},{id:"creek",d:{en:"Along the water",zh:"\u6CBF\u6CB3\u800C\u884C"},en:"Suzhou Creek",zh:"\u82CF\u5DDE\u6CB3",p:[121.4777,31.2437],h:80},{id:"yuyuan",d:{en:"The old walled city",zh:"\u8001\u57CE\u53A2"},en:"Yu Garden",zh:"\u8C6B\u56ED",p:[121.491,31.2274],h:280},{id:"jingan",d:{en:"Golden ginkgos by the temple",zh:"\u5BFA\u65C1\u7684\u91D1\u8272\u94F6\u674F"},en:"Jing'an Temple",zh:"\u9759\u5B89\u5BFA",p:[121.4449,31.2268],h:60},{id:"hengshan",d:{en:"The former French Concession",zh:"\u65E7\u6CD5\u79DF\u754C\u7684\u6797\u836B\u9053"},en:"Hengshan Road",zh:"\u8861\u5C71\u8DEF",p:[121.4373,31.2001],h:40},{id:"xujiahui",d:{en:"Malls, metro and a twin-spired cathedral",zh:"\u5546\u5708\u4E0E\u53CC\u5C16\u5854\u7684\u5929\u4E3B\u5802"},en:"Xujiahui",zh:"\u5F90\u5BB6\u6C47",p:[121.4326,31.1937],h:200},{id:"beiwaitan",d:{en:"The North Bund, facing the skyline",zh:"\u9694\u6C5F\u6B63\u5BF9\u9646\u5BB6\u5634"},en:"North Bund",zh:"\u5317\u5916\u6EE9",p:[121.4985,31.2482],h:215},{id:"xintiandi",d:{en:"Grey-brick lanes and terraces",zh:"\u77F3\u5E93\u95E8\u91CC\u5F04"},en:"Xintiandi",zh:"\u65B0\u5929\u5730",p:[121.4708,31.2212],h:180},{id:"huaihai",d:{en:"The long shopping avenue",zh:"\u767E\u5E74\u5546\u4E1A\u8857"},en:"Huaihai Road",zh:"\u6DEE\u6D77\u4E2D\u8DEF",p:[121.459,31.219],h:70},{id:"tianzifang",d:{en:"Lanes of small workshops",zh:"\u5F04\u5802\u91CC\u7684\u5C0F\u5E97"},en:"Tianzifang",zh:"\u7530\u5B50\u574A",p:[121.466,31.2098],h:80}],Ur=[{id:"bund",en:"Bund Dawn Run",zh:"\u5916\u6EE9\u6668\u9A91",d:{en:"Down the waterfront, over Garden Bridge and along the creek",zh:"\u6CBF\u6C5F\u800C\u884C\uFF0C\u8FC7\u5916\u767D\u6E21\u6865\uFF0C\u6CBF\u82CF\u5DDE\u6CB3\u897F\u53BB"},p:[[121.4884,31.2338],[121.48655,31.2385],[121.4859,31.2453],[121.4777,31.2437],[121.4719,31.2437]]},{id:"plane",en:"Plane Tree Loop",zh:"\u68A7\u6850\u73AF\u7EBF",d:{en:"Wukang, Anfu, Changle and Hengshan roads under the leaves",zh:"\u6B66\u5EB7\u8DEF\u3001\u5B89\u798F\u8DEF\u3001\u957F\u4E50\u8DEF\u3001\u8861\u5C71\u8DEF\uFF0C\u4E00\u8DEF\u6D53\u836B"},p:[[121.4345,31.2052],[121.4362,31.213],[121.448,31.2165],[121.456,31.214],[121.45,31.2075],[121.4405,31.2035]]},{id:"cross",en:"East to West",zh:"\u4E1C\u897F\u7A7F\u57CE",d:{en:"From Nanjing Road across town to Jing'an and Zhongshan Park",zh:"\u5357\u4EAC\u8DEF\u51FA\u53D1\uFF0C\u7ECF\u9759\u5B89\u76F4\u5230\u4E2D\u5C71\u516C\u56ED"},p:[[121.4839,31.2406],[121.4722,31.2337],[121.4623,31.2328],[121.4449,31.2268],[121.4382,31.2251],[121.426,31.2205]]},{id:"pudong",en:"Under the Towers",zh:"\u9AD8\u697C\u4E4B\u4E0B",d:{en:"Century Avenue, Lujiazui and the Pudong riverside",zh:"\u4E16\u7EAA\u5927\u9053\u3001\u9646\u5BB6\u5634\u4E0E\u6EE8\u6C5F"},p:[[121.522,31.229],[121.508,31.236],[121.499,31.24],[121.503,31.245],[121.512,31.247]]},{id:"xujiahui",en:"Cathedral to Shikumen",zh:"\u4ECE\u5929\u4E3B\u5802\u5230\u77F3\u5E93\u95E8",d:{en:"Xujiahui to Xintiandi by Hengshan and Huaihai roads",zh:"\u5F90\u5BB6\u6C47\u51FA\u53D1\uFF0C\u7ECF\u8861\u5C71\u8DEF\u3001\u6DEE\u6D77\u4E2D\u8DEF\u5230\u65B0\u5929\u5730"},p:[[121.4326,31.1937],[121.444,31.2045],[121.453,31.216],[121.464,31.2205],[121.4708,31.2212]]},{id:"beiwaitan",en:"North Bund Riverside",zh:"\u5317\u5916\u6EE9\u6EE8\u6C5F",d:{en:"Over Garden Bridge and along the north bank of the Huangpu",zh:"\u8FC7\u5916\u767D\u6E21\u6865\uFF0C\u6CBF\u9EC4\u6D66\u6C5F\u5317\u5CB8\u4E1C\u884C"},p:[[121.4866,31.2415],[121.488,31.2465],[121.4945,31.2494],[121.505,31.2525],[121.515,31.256]]}];var za=class{constructor(t,e){this.g=t,this.P=e;let n=this.S=[0];for(let a=1;a<e.length;a++)n.push(n[a-1]+Math.hypot(e[a][0]-e[a-1][0],e[a][2]-e[a-1][2]));this.L=n[n.length-1],this.s=0,this.off=0,this.i=0;let i=a=>{let l=this.at(a-5),o=this.at(a+5);return Math.atan2(o[0]-l[0],o[2]-l[2])},s=[];for(let a=12;a<this.L-12;a+=4){let l=ie(i(a+13)-i(a-13));if(Math.abs(l)<.62)continue;let o=s[s.length-1];o&&a-o.e<14?(o.e=a,Math.abs(l)>Math.abs(o.a)&&(o.a=l,o.s=a)):s.push({s:a,e:a,a:l})}this.T=[];for(let a of s)a.nm=this.street(a.s+20),!(a.nm&&a.nm===this.street(a.s-20)&&Math.abs(a.a)<1)&&this.T.push(a)}at(t){t=Et(t,0,this.L);let e=this.S,n=1;for(;n<e.length-1&&e[n]<t;)n++;let i=(t-e[n-1])/(e[n]-e[n-1]||1),s=this.P[n-1],a=this.P[n];return[Re(s[0],a[0],i),Re(s[1],a[1],i),Re(s[2],a[2],i)]}street(t){let e=this.at(t),n=this.at(t+6),i=Math.atan2(n[0]-e[0],n[2]-e[2]),s=this.g.nearest(e[0],e[2],a=>a.c>=2&&a.c<=12&&!!this.g.names[a.nm][0],1);return!s||s.d>14||Math.abs(Math.sin(s.yaw-i))>.6?0:s.w.nm}track(t,e){let n=this.P,i=this.S,s=1e9;for(let a=Math.max(1,this.i-2);a<n.length&&i[a-1]<this.s+90;a++){let l=n[a-1],o=n[a],h=o[0]-l[0],c=o[2]-l[2],f=Et(((t-l[0])*h+(e-l[2])*c)/(h*h+c*c||1),0,1),u=Math.hypot(t-l[0]-h*f,e-l[2]-c*f)+Math.abs(i[a-1]-this.s)*.02;u<s&&(s=u,this.i=a,this.n=i[a-1]+(i[a]-i[a-1])*f,this.off=u)}this.s=this.n}next(){let t=this.T.find(e=>e.s>this.s+2);return t?{d:t.s-this.s,a:t.a,nm:t.nm}:{d:this.L-this.s,a:0,nm:0,end:1}}drive(t,e){let n=Math.max(1,t.v),i=3.2+n*.55,s=this.at(this.s+i),a=this.at(this.s+i+3),l=a[0]-s[0],o=a[2]-s[2],h=Math.hypot(l,o)||1;if(this.wt=(this.wt||0)-1,this.wt<=0){this.wt=12;let x=this.g.nearest(s[0],s[2],g=>g.c>=2&&g.c<=12,1),m=x?x.w:null;this.o=!m||m.c>=9?.6:Et(m.w/2-1.5,.6,7)}this.oo=Re(this.oo??this.o,this.o,.03);let c=s[0]-o/h*this.oo,f=s[2]+l/h*this.oo,u=ie(Math.atan2(c-t.x,f-t.z)-t.yaw),d=this.next(),p=d.end?Math.max(2.2,d.d*.35):d.d<26&&Math.abs(d.a)>.6?Math.max(3.3,3.2+d.d*.16):e;return[Et(-u*2.4,-1,1),Math.min(e,p,Math.abs(u)>.7?3:e)]}};var nb="1.27",Ie=r=>document.querySelector(r),Wn=new URLSearchParams(location.search),kr=Wn.has("touch")||matchMedia("(pointer:coarse)").matches;kr&&document.body.classList.add("tch");var sr={get(r,t){try{return JSON.parse(localStorage.getItem("shr."+r))??t}catch{return t}},set(r,t){try{localStorage.setItem("shr."+r,JSON.stringify(t))}catch{}}},ib=[{pr:.8,msaa:0,ao:!1,sh:1024,treeFar:330,tree0:14,tree1:48,cars:26,cyc:11,peds:28,pedLod:7,mirror:.25,R:750},{pr:1,msaa:2,ao:!0,sh:1536,treeFar:480,tree0:17,tree1:62,cars:42,cyc:20,peds:58,pedLod:9,mirror:.4,R:950},{pr:1.25,msaa:4,ao:!0,sh:2048,treeFar:640,tree0:24,tree1:80,cars:64,cyc:34,peds:100,pedLod:12.5,mirror:.5,R:1150},{pr:2,msaa:4,ao:!0,sh:3072,treeFar:800,tree0:40,tree1:115,cars:90,cyc:48,peds:150,pedLod:21,mirror:.7,R:1250}],bt=sr.get("opt",{q:kr?0:2,vol:.8,fov:64,shake:!0,lang:(navigator.language||"").startsWith("zh")?"zh":"en",labels:!0,auto:!0,mode:"clear",place:"nanjing",veh:"bike"});bt.veh||="bike";Wn.has("veh")&&(bt.veh=Wn.get("veh")==="ebike"?"ebike":"bike");Wn.has("q")&&(bt.q=+Wn.get("q"));Wn.has("mode")&&(bt.mode=Wn.get("mode"));Wn.has("place")&&(bt.place=Wn.get("place"));Wn.has("lang")&&(bt.lang=Wn.get("lang"));var vi=ib[bt.q],tg=bt.q?[...Array(14).keys()]:[0,1,4,7,8,10,13],ft=r=>Q0[bt.lang][r],hs=()=>sr.set("opt",bt),cg=0,Ba=(r,t)=>{cg=r,Ie("#lb").style.width=r*100+"%",t!==void 0&&(Ie("#lm").textContent=ft("loading")[t])},Ha=Ie("#c"),Ye=new hh({canvas:Ha,antialias:!1,powerPreference:"high-performance",stencil:!1});Ye.toneMapping=fi;Ye.shadowMap.enabled=!0;Ye.shadowMap.type=Mr;Ye.autoClear=!0;Ye.info.autoReset=!1;var Ne=new Ms;Ne.fog=new oo(0,1,2);var Se=new nn(bt.fov,1,.12,14e3);Se.layers.enable(1);Ne.add(Se);var Y={mode:"load",time:0,camMode:0,orbit:0,orbitP:0,lastLook:-9,shake:0,fov:bt.fov,fade:0,scale:1},cs={solid:[],on:null,wet:!1},Fn=new Hh;Fn.vol=bt.vol;var Ns={};async function ls(r,t,e={}){let n=await xh(t),i=new sn(n);return i.flipY=!1,i.wrapS=i.wrapT=e.clamp?Gn:Ei,i.colorSpace=e.srgb?Ae:di,i.anisotropy=e.an??8,i.generateMipmaps=!e.nomip,i.minFilter=e.nomip?Oe:mn,i.needsUpdate=!0,Ns[r]=i}async function Wh(r,t,e,n){let i=vi.pr<1?512:1024,s=new Uint8Array(i*i*4*t),a=new OffscreenCanvas(i,i),l=a.getContext("2d",{willReadFrequently:!0});await Promise.all([...Array(t)].map(async(h,c)=>{let f=await xh(`assets/tex/${r}${c}_${e}.webp`);l.drawImage(f,0,0,i,i),s.set(l.getImageData(0,0,i,i).data,i*i*4*c),f.close()}));let o=new gr(s,i,i,t);return o.format=hn,o.colorSpace=n?Ae:di,o.wrapS=o.wrapT=Ei,o.minFilter=mn,o.magFilter=Oe,o.generateMipmaps=!0,o.anisotropy=8,o.needsUpdate=!0,o}var Fd=new dh,nl=r=>Fd.loadAsync(A0(r)),qh,eg,us,ll,ce,Pe,fn,Fr,Fs,hg,Jh,qd,cl,nu,er,et,zi,jn,jh,Bi,fs,Us,nr,hl,Qh,Ga,$h,iu;async function sb(){Ba(.03,0),Ie("#lf").textContent=ft("first"),ce=await Rs("data/meta.json");let r=new Worker(Ia+"cityworker.js?v="+La),t=new Promise((E,C)=>{r.onmessage=A=>{A.data.cell?Qh.got(A.data):E(A.data)},r.onerror=C});r.postMessage({url:Ia+"data/buildings.bin?v="+La,meta:ce});let e=[],n=(E,C)=>(e.push(E.then(A=>(Ba(Math.min(.9,cg+C)),A))),E),i=[n(Wh("g",8,"c",!0),.06),n(Wh("g",8,"n",!1),.06),n(Wh("w",12,"c",!0),.06),n(Wh("w",12,"n",!1),.06),n(z0(ce),.06),n(mi("data/strips.bin",!0),.02),n(mi("assets/rider.bin",!0).then(E=>Fd.parseAsync(E,"")),.06),n(Promise.all([nl("assets/bike.glb"),nl("assets/ebike.glb")]),.03),n(nl("assets/cars.glb"),.05),n(nl("assets/props.glb"),.05),n(nl("assets/street.glb"),.02),n(mi("assets/carts.bin",!0).then(E=>Fd.parseAsync(E,"")),.02)];n(ls("vis","data/sky.webp",{nomip:!0,clamp:!0,an:1}),.03),n(ls("sky_day","assets/sky_day.webp",{nomip:!0,an:1}),.02),n(ls("sky_wind","assets/sky_wind.webp",{nomip:!0,an:1}),.01),n(ls("sky_night","assets/sky_night.webp",{nomip:!0,an:1}),.01),n(ls("bark","assets/tex/bark_c.webp",{srgb:!0}),.01),n(ls("leafCards","assets/tex/leaf_cards.webp",{srgb:!0,clamp:!0}),.02),n(ls("ads","assets/tex/ads.webp",{srgb:!0,clamp:!0}),.01);let s=n(Promise.all([Rs("data/stops.json"),Rs("data/metro.json")]),.01);n(ls("leafFallen","assets/tex/leaf_fallen.webp",{srgb:!0,clamp:!0}),.004);for(let E of tg)n(ls("p"+E+"c",`assets/p${E}_c.webp`,{srgb:!0,clamp:!0}),.008),n(ls("p"+E+"n",`assets/p${E}_n.webp`,{clamp:!0}),.004);let a=n(xh("assets/map.webp"),.02),l=n(Rs("assets/riderclips.json"),.01),o=n(tl.load(),.02),[h,c,f,u,d,p,x,m,g,v,_,M]=await Promise.all(i);await Promise.all(e),Pe=d,Ga=await a,qh=await l,eg=await o;for(let E of["sky_day","sky_wind","sky_night"])Ns[E].wrapT=Gn;Ns.vis.flipY=!1,Bt.tVis.value=Ns.vis,Bt.uVis.value.set(ce.x0,-ce.y1,1/(ce.x1-ce.x0),1/(ce.y1-ce.y0)),Ba(.7,1);let w=await t,b=E0(f,u);Qh=new zh(Ne,r,f,bt.q);for(let E of w.chunks){let C=new re;C.setAttribute("position",new Yt(E.p,3)),C.setAttribute("normal",new Yt(E.n,4,!0)),C.setAttribute("aWall",new Yt(E.w,4)),C.setAttribute("aSt",new Yt(E.s,4)),C.setIndex(new Yt(E.i,1)),C.computeBoundingSphere();let A=new ne(C,b);A.castShadow=A.receiveShadow=!0,A.matrixAutoUpdate=!1,Ne.add(A)}iu=w,$h=new Map;for(let E=0;E<w.shops.length;E+=6){let C=Math.floor(w.shops[E]/80)+"_"+Math.floor(w.shops[E+1]/80),A=$h.get(C);A||$h.set(C,A=[]),A.push(E)}let y=R0(h,c),S=C0();fn=new vh(Ne,ce,y,S),fn.R=vi.R,Fr=I0(p,ce,y,S,Ne),U0(Ne,ce,b,w.lm);let I=new ne(new ln(ce.x1-ce.x0,ce.y1-ce.y0),P0());I.rotation.x=-Math.PI/2,I.position.set((ce.x0+ce.x1)/2,-2.4,-(ce.y0+ce.y1)/2),I.layers.set(1),I.receiveShadow=!0,Ne.add(I);let R=(ce.x0+ce.x1)/2,U=-(ce.y0+ce.y1)/2,O=ce.x1-ce.x0,T=ce.y1-ce.y0,P=Nt(new Wt({color:4868422,roughness:1}));for(let[E,C,A,F]of[[3e4,12e3,R,U-T/2-6e3],[3e4,12e3,R,U+T/2+6e3],[12e3,T,R-O/2-6e3,U],[12e3,T,R+O/2+6e3,U]]){let z=new ne(new ln(E,C),P);z.rotation.x=-Math.PI/2,z.position.set(A,-.05,F),z.layers.set(1),Ne.add(z)}Ba(.8,2);let N=await N0(Ns,La,bt.q>1);_.scene.traverse(E=>{E.isMesh&&!E.material.userData.l&&(E.material.userData.l=1,E.material.name==="pramcloth"&&(E.material.side=ae),Nt(E.material))}),v.scene.traverse(E=>{if(!E.isMesh)return;let C=E.material;if(C.userData.l)return;C.userData.l=1,C.envMapIntensity=1;let A=C.name,F={sigred:2,sigamber:1,siggreen:0}[A];F!==void 0?(C.color.multiplyScalar(.12),Nt(C,z=>{z.vertexShader=z.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;varying float vOn;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float ns=step(.707,abs(instanceMatrix[0].z));float cy=mod(uTime+(1.-ns)*22.,44.);float ph=cy<18.?0.:cy<21.?1.:2.;vOn=1.-step(.5,abs(ph-`+F.toFixed(1)+"));"),z.fragmentShader=z.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
varying float vOn;`).replace("#include <emissivemap_fragment>",`totalEmissiveRadiance+=vec3(${[[".05,1.,.42"],["1.,.55,.05"],["1.,.07,.03"]][F]})*vOn*(5.+5.*uNight);`)},"sg"+F)):A==="lampglass"?Nt(C,z=>{z.fragmentShader=z.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=vec3(1.,.74,.44)*14.*uNight;")},"lg"):A==="paint"?(C.color.setRGB(1,1,1),Nt(C,z=>{z.vertexShader=z.vertexShader.replace("#include <common>",`#include <common>
varying float vH;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vH=fract(sin(dot(floor(instanceMatrix[3].xz/9.),vec2(12.98,78.23)))*43758.5);`),z.fragmentShader=z.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
varying float vH;`).replace("#include <color_fragment>","diffuseColor.rgb=vH<.4?vec3(.02,.22,.52):vH<.75?vec3(.78,.50,.02):vec3(.02,.48,.42);")},"sb")):Nt(C)}),Fs=new yh(Ne,N,v.scene,_.scene,Pe,vi),hg=new _h,zi=new Rh(Ne,g.scene,Pe,vi),jn=new Xo(Ne,await Xo.load(Ns,tg),Pe,vi,cs,_.scene),us=new tl(Ne,eg),jn.shops=us;{let E=V0();Bi=new Ih(Ne,[m[0].scene,m[1].scene],M.scene,Pe,vi,cs,E),Bi.peds=jn,fs=new Lh(Ne,M.scene,Pe,vi,cs,jn,E),jn.guests=[Bi,fs],us.g=Pe,Us=new Fh(Ne,Ns.ads,Pe,vi,cs,us);let[C,A]=await s;nr=new Uh(Ne,C,A,Pe,cs,Us,jn),Us.guest=nr,jn.guests.push({draw:(F,z)=>nr.people(F,z)}),fs.onWay=(...F)=>Us.way(...F)}jh=new Oh(Ne,Ns.leafFallen,bt.q),Fs.wall=(E,C)=>{let A=!1;return Nd(E,C,.8,()=>{A=!0}),A},ll=new Vh(Ne,Pe,fn,us),Fs.clear=(E,C)=>ll.clear(E,C),Ba(.92,3),qd=new Mh(Ne,[13,75,420],vi.sh),Jh=await D0(Ye,Ns),Ne.add(Jh.dome),cl=new bh(Ye,vi),nu=new wh(vi),hl=new Nh(Ne,bt.q),cs.wind=hl.v,er=new Th(Ne,x,...m),er.setClips(qh);for(let E of Fr.cols)Zn(fn.extra,[E[0],E[1],0,0,E[2]]);for(let[E,C]of[[1,36],[2,45],[3,38],[4,29]]){let A=ce.marks[E];A&&Zn(fn.extra,[A[0],-A[1],0,0,C])}Pe.deck=(E,C)=>{let A=[];return Fr.query(E,C,F=>A.push(F)),A},ll.onAdd=E=>Zn(fn.extra,[E.x,E.z,0,0,E.ty==="p"?.06:.16]),Object.assign(cs,{blocked:(E,C)=>{let A=!1,F=()=>{A=!0};return Nd(E,C,.3,F),fn.solids(E,C,.25,F),A},cross:(E,C,A,F)=>tu(E,C,A,F)<1,stride:qh.walk.stride,getupTime:qh.getup.q.length/30/1.12,decks:Fr,ground:fn,walls:Nd,movers:(E,C)=>[...zi.cars,...Bi.list].filter(A=>Math.abs(A.x-E)<9&&Math.abs(A.z-C)<9),on:(E,C)=>{Fn.ev(E,C),E==="crash"&&(Y.shake=1),(E==="bump"||E==="land")&&(Y.shake=Math.max(Y.shake,Et((C||2)*.08,0,.6)))}}),et=new Ah(cs),Bi.ring=(E,C)=>Fn.pass(E,C),ul(),dl(bt.mode),au(bt.veh),Gr(bt.place),addEventListener("resize",ul),await Xd(),Ba(1),document.body.className=document.body.className.replace("boot",""),mg(),Ie("#load").classList.add("gone"),setTimeout(()=>Ie("#load").remove(),1500),Un(),Y.fade=1,Vd=performance.now(),Wn.has("play")&&Br(),vg()}var Xd=async()=>{let r=performance.now();for(fn.update(et.x,et.z);fn.pending(et.x,et.z,420)&&performance.now()-r<25e3;)fn.update(et.x,et.z),await new Promise(t=>setTimeout(t,40));et.place(et.x,et.z,et.yaw,Y.py),Fs.update(fn,et.x,et.z,et.yaw,Fr,!0)};function Nd(r,t,e,n){let i=iu,s=Math.floor((r-i.X0)/i.GS),a=Math.floor((t-i.Z0)/i.GS);if(s<0||a<0||s>=i.gx||a>=i.gz)return;let l=s+a*i.gx,o=i.seg;for(let h=i.start[l];h<i.start[l+1];h++){let c=i.idx[h],f=o[c+2]-o[c],u=o[c+3]-o[c+1],d=Et(((r-o[c])*f+(t-o[c+1])*u)/(f*f+u*u||1),0,1),p=r-o[c]-f*d,x=t-o[c+1]-u*d,m=Math.hypot(p,x);if(m<e){let g=Math.hypot(f,u)||1,v=-u/g,_=f/g;p*v+x*_<0&&m>.001?n(v,_,e+m>.8?.8:e+m):m>.001?n(p/m,x/m,e-m):n(v,_,e)}}}function tu(r,t,e,n){let i=iu,s=i.seg,a=1,l=Math.ceil(Math.hypot(e-r,n-t)/6)+1,o=new Set;for(let h=0;h<=l;h++){let c=Re(r,e,h/l),f=Re(t,n,h/l),u=Math.floor((c-i.X0)/i.GS)+Math.floor((f-i.Z0)/i.GS)*i.gx;if(!(o.has(u)||u<0||u>=i.gx*i.gz)){o.add(u);for(let d=i.start[u];d<i.start[u+1];d++){let p=i.idx[d],x=s[p],m=s[p+1],g=s[p+2]-x,v=s[p+3]-m,_=e-r,M=n-t,w=_*v-M*g;if(Math.abs(w)<1e-6)continue;let b=((x-r)*v-(m-t)*g)/w,y=((x-r)*M-(m-t)*_)/w;b>0&&b<a&&y>=0&&y<=1&&(a=b)}}}return a}function ul(){let r=innerWidth,t=innerHeight;Se.aspect=r/t,Se.updateProjectionMatrix(),Ye.setPixelRatio(1);let e=Math.min(devicePixelRatio||1,vi.pr)*Y.scale,n=Math.max(320,Math.round(r*e)),i=Math.max(200,Math.round(t*e));Ye.setSize(n,i,!1),cl.size(n,i),nu.size(n,i)}var Od=["clear","day","wind","rain","night"],Zh={clear:"after",day:"sunrise",wind:"windy",rain:"rainday",night:"night"},zd=()=>Od[(Od.indexOf(bt.mode)+1)%5],eu;function dl(r){Zo[r]||(r="day"),hl.set(r),eu=Jh.apply(r,Ne,qd.lights,Ye),bt.mode=r,hs(),cs.wet=eu.wet>0,Ye.shadowMap.enabled=!0,Y.force=3,T0()}var su=(r,t)=>[(r-ce.lon0)*ce.kx,-(t-ce.lat0)*ce.ky];function ru(r,t,e,n=11){let i=Pe.nearest(r,t,h=>h.c>=2&&h.c<=n,6);if(!i)return;let s=i.yaw;e!==void 0&&Math.abs(ie(s-e))>Math.PI/2&&(s=ie(s+Math.PI));let a=i.w.c>=9?0:(i.w.one,i.w.w/2-1.6),l=-Math.cos(s),o=Math.sin(s);Y.py=i.h,et.place(i.x+l*a,i.z+o*a,s,i.h),Y.orbit=0,Y.camSnap=!0,Y.force=3,Fs.last[0]=1e9,zi.cars.length=0,zi.boot=0,jn.list.length=0,jn.boot=0,Bi.reset(),fs.boot=0,fs.last[0]=1e9,Us.boot=0,nr.boot=0,us.t=0}function au(r){bt.veh=r,et.setVeh(r),er.use(r),hs()}function Yd(){if(!(et.mode!=="ride"||et.air)){if(Math.abs(et.v)>.6)return fl(ft("stopfirst"));if(au(bt.veh==="bike"?"ebike":"bike"),Ft){let r=Ft.r;Ft.o?vn(lu):vn(()=>Vr(r))}Y.shake=.3,ug()}}var Bd=r=>r.id+(bt.veh==="ebike"?"-e":""),ug=()=>ou(bt.veh==="ebike"?`<kbd>W</kbd> ${ft("hinte")} &nbsp; <kbd>Shift</kbd> 45 km/h &nbsp; <kbd>A</kbd><kbd>D</kbd> ${ft("hint2")}`:`<kbd>W</kbd> ${ft("hint1")} &nbsp; <kbd>A</kbd><kbd>D</kbd> ${ft("hint2")}`,7);function Gr(r){let t=Dr.find(i=>i.id===r)||Dr[0];bt.place=t.id;let[e,n]=su(...t.p);ru(e,n,Math.PI-t.h*Math.PI/180)}var vn=async r=>{Y.fadeT=0,await new Promise(t=>setTimeout(t,330)),r(),fn.update(et.x,et.z),await Xd(),Y.fadeT=1},ki={},Nn={pedal:0,brake:0,steer:0,sprint:!1,jump:!1},Qs={},Ui=(r,...t)=>t.includes(r.code),ng=0,fg=r=>r.code&&r.code!=="Unidentified"?r.code:/^[a-z]$/i.test(r.key)?"Key"+r.key.toUpperCase():r.key===" "?"Space":r.key,Xh=(...r)=>Math.max(0,...r.map(t=>ki[t]||zr[t]?.[0]||0)),zr={},rb=r=>Y.mode==="play"&&!r.ctrlKey&&!r.altKey&&!r.metaKey&&!/^F\d|^(Tab|Control|Alt|Meta)/.test(r.code||r.key),kd=Ie("#keys"),$d=()=>{!kr&&Y.mode==="play"&&document.activeElement!==kd&&kd.focus({preventScroll:!0})};kd.addEventListener("blur",()=>setTimeout($d,0));var dg=(r,t)=>document.querySelectorAll(`kbd[data-c~="${r}"]`).forEach(e=>e.classList.toggle("dn",t));window.__key=r=>{rb(r)&&(r.stopImmediatePropagation(),r.preventDefault()),r.type==="keyup"?ob(r):ab(r)};function ab(r){if(Y.demo){r.repeat||xg();return}let t=fg(r);if(dg(t,!0),Y.mode==="play"&&Ui(r,"Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight")&&r.preventDefault(),r.repeat){ki[t]||(ki[t]=++ng);return}ki[t]=++ng,zr[t]=[ki[t],.1],Y.mode==="play"?(Ui(r,"Escape","KeyP")&&Wa(),Ui(r,"KeyC")&&(Y.camMode=(Y.camMode+1)%4,Y.camSnap=!0),Ui(r,"KeyF")&&et.toggleWalk(),Ui(r,"KeyB")&&(bt.veh==="ebike"?Fn.horn():Fn.bell()),Ui(r,"KeyV")&&Yd(),Ui(r,"KeyR")&&(et.respawn(),Y.camSnap=!0),Ui(r,"KeyT")&&vn(()=>dl(zd())),Ui(r,"KeyM")&&Jd("play"),Ui(r,"Space","ArrowUp","ArrowDown")&&r.preventDefault()):Ui(r,"Escape")&&(Y.mode==="pause"?ri():Y.back&&Y.back())}function ob(r){let t=fg(r);ki[t]=0,dg(t,!1)}addEventListener("blur",()=>{for(let r in ki)ki[r]=0;for(let r in zr)delete zr[r];Y.mode==="play"&&!Wn.has("play")&&Wa()});var Ds=null;Ha.addEventListener("pointerdown",r=>{if(Y.demo)return xg();Y.mode==="play"&&(Ds=[r.clientX,r.clientY,r.pointerId],Ha.setPointerCapture(r.pointerId))});Ha.addEventListener("pointermove",r=>{Ds&&Ds[2]===r.pointerId&&(Y.orbit=ie(Y.orbit-(r.clientX-Ds[0])*.005),Y.orbitP=Et(Y.orbitP+(r.clientY-Ds[1])*.003,-.35,.9),Ds[0]=r.clientX,Ds[1]=r.clientY,Y.lastLook=Y.time)});var pg=()=>{Ds=null};Ha.addEventListener("pointerup",pg);Ha.addEventListener("pointercancel",pg);{let r=Ie("#tl"),t=null;r.addEventListener("pointerdown",e=>{t=e.clientX,r.setPointerCapture(e.pointerId)}),r.addEventListener("pointermove",e=>{t!==null&&(Qs.steer=Et((e.clientX-t)/64,-1,1))});for(let e of["pointerup","pointercancel"])r.addEventListener(e,()=>{t=null,Qs.steer=0});document.querySelectorAll("#tr button").forEach(e=>{e.addEventListener("pointerdown",n=>{n.preventDefault(),Qs[e.dataset.k]=1});for(let n of["pointerup","pointercancel","pointerleave"])e.addEventListener(n,()=>{Qs[e.dataset.k]=0});e.dataset.k==="walk"&&e.addEventListener("click",()=>et.toggleWalk())}),Ie("#tp").addEventListener("click",()=>Wa())}var ig=[];function lb(r){let t=[...navigator.getGamepads?.()||[]].find(Boolean),e=t?.axes||[],n=l=>t?.buttons[l]?.value||0,i=Math.abs(e[0]||0)>.12?e[0]:0;Nn.pedal=Math.max(Xh("KeyW","ArrowUp")?1:0,n(7),Qs.pedal||0),Nn.brake=Math.max(Xh("KeyS","ArrowDown")?1:0,n(6),Qs.brake||0);let s=Xh("KeyD","ArrowRight","KeyE"),a=Xh("KeyA","ArrowLeft","KeyQ");Nn.steer=Et((s>a?1:a>s?-1:0)+i+(Qs.steer||0),-1,1);for(let l in zr)(zr[l][1]-=r)<=0&&delete zr[l];if(Nn.sprint=!!(ki.ShiftLeft||ki.ShiftRight||n(1)>.5),Nn.jump=!!(ki.Space||n(0)>.5||Qs.jump),t){(Math.abs(e[2]||0)>.15||Math.abs(e[3]||0)>.15)&&(Y.orbit=ie(Y.orbit-e[2]*.05),Y.orbitP=Et(Y.orbitP+e[3]*.03,-.35,.9),Y.lastLook=Y.time);let l=o=>n(o)>.5&&!ig[o];l(9)&&(Y.mode==="play"?Wa():Y.mode==="pause"&&ri()),l(3)&&(Y.camMode=(Y.camMode+1)%4,Y.camSnap=!0),l(2)&&(bt.veh==="ebike"?Fn.horn():Fn.bell()),(l(13)||l(1)&&Math.abs(et.v)<.6)&&et.toggleWalk(),l(8)&&(et.respawn(),Y.camSnap=!0),ig=t.buttons.map(o=>o.value>.5)}if(Wn.has("auto")&&(Nn.pedal=1),Y.demo&&be){let[l,o]=be.drive(et,bt.veh==="ebike"?6.8:6.2),h=Math.sin(et.yaw),c=Math.cos(et.yaw),f=o,u=0;for(let d of[...cs.movers(et.x,et.z),...jn.list]){let p=d.x-et.x,x=d.z-et.z,m=p*h+x*c,g=p*c-x*h;m>.3&&m<8&&Math.abs(g)<1.15&&(f=Math.min(f,Math.max(0,(m-2)*.9)),u=m<6?(g>0?1:-1)*.3:0)}Nn.steer=Et(l+u,-1,1),Nn.pedal=et.v<f?1:0,Nn.brake=et.v>f+.8?1:0,Nn.sprint=Nn.jump=!1}}function mg(){let r=new Date(+La*1e3),t=Ie("#ver");t.textContent=`v${nb}`+(isNaN(r)?"":` \xB7 ${ft("built")} ${r.toLocaleString(bt.lang==="zh"?"zh-CN":"en-AU",{year:"numeric",month:"short",day:"numeric",hour:"2-digit",minute:"2-digit",hour12:!1})}`)}var cb={pin:'<path d="M12 21s7-6.3 7-11.5A7 7 0 0 0 5 9.500C5 14.700 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/>',sky:'<circle cx="8.500" cy="8.500" r="3.500"/><path d="M8.500 2v1.500M2 8.500h1.500M3.900 3.900l1 1M13.100 3.900l-1 1M9 19h8.500a3.500 3.500 0 0 0 .4-7 5 5 0 0 0-9.400 1.200A3 3 0 0 0 9 19z"/>',bike:'<circle cx="6" cy="16" r="4"/><circle cx="18" cy="16" r="4"/><path d="M6 16l4-8h5l3 8M9 10l5 6h-8M14 6h3"/>',map:'<path d="M3 6l6-2.500 6 2.500 6-2.500v14.500l-6 2.500-6-2.500-6 2.500zM9 3.500v14.500M15 6v14.500"/>',gear:'<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2.200"/><circle cx="8" cy="17" r="2.200"/>',keys:'<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M7 10h.01M11 10h.01M15 10h.01M8 14h8"/>',bag:'<path d="M5 8h14l-1 12H6zM9 8a3 3 0 0 1 6 0"/>',play:'<path d="M8 5l11 7-11 7z" fill="currentColor"/>',clock:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.500 2M9.500 2h5"/>',wheel:'<circle cx="12" cy="12" r="8.500"/><path d="M12 3.500v17M3.500 12h17M6 6l12 12M18 6L6 18"/>'},Oi=r=>`<svg viewBox="0 0 24 24" aria-hidden="true">${cb[r]}</svg>`,Or=Ie("#ui"),yi=r=>{document.body.classList.remove("menu","panel","play"),r&&document.body.classList.add(...r.split(" "))},zs=(r,t={})=>{Or.innerHTML=r,Or.scrollTop=0,Or.querySelectorAll("[data-a]").forEach(n=>n.addEventListener("click",()=>t[n.dataset.a](n.dataset.v,n)));let e=Or.querySelector(".go,.back");e&&!kr&&e.focus({preventScroll:!0})},Os=r=>r[bt.lang],ol=r=>`${Math.floor(r/60)}:${(r%60).toFixed(1).padStart(4,"0")}`;function Un(){Y.mode="menu",Y.back=null,pl(),Y.demo=null,Y.free=null,yi("menu"),Y.camMode=0;let r=sr.get("orders",{n:0,y:0}),t=Dr.find(e=>e.id===bt.place)||Dr[0];zs(`<div class="home"><h1>SHANGHAI <em>RIDE</em></h1><h2>\u9A91\u884C\u4E0A\u6D77</h2><p class="tag">${ft("tag")}</p>
    <div class="setup"><button data-a="where">${Oi("pin")}<span>${Os(t)}</span></button><button data-a="sky">${Oi("sky")}<span>${ft(Zh[bt.mode])}</span></button><button data-a="veh">${Oi("bike")}<span>${ft(bt.veh)}</span></button></div>
    <nav class="cta"><button class="go" data-a="order">${Oi("bag")}<span><b>${ft("order")}</b><small>${r.n?ft("earned").replace("#",r.n).replace("$",r.y):ft("orderSub")}</small></span></button><button data-a="ride">${Oi("wheel")}<b>${ft("free1")}</b></button><button data-a="watch">${Oi("play")}<b>${ft("watch")}</b></button><button data-a="routes">${Oi("clock")}<b>${ft("routes")}</b></button></nav>
    <div class="foot">${kr?"":`<span class="kh"><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> ${ft("rideW")} <kbd>Shift</kbd> ${ft("sprintW")} <kbd>C</kbd> ${ft("camW")}</span>`}<span class="mini"><button data-a="map">${Oi("map")}${ft("map")}</button><button data-a="settings">${Oi("gear")}${ft("settings")}</button><button data-a="controls">${Oi("keys")}${ft("controls")}</button></span></div></div><div class="cred">${ft("credit")}</div>`,{ride:Br,order:()=>vn(()=>{lu(),Br()}),watch:()=>vn(Kd),routes:()=>ub(Un),map:()=>Jd("menu"),settings:()=>Zd(Un),controls:()=>gg(Un),veh:()=>{au(bt.veh==="bike"?"ebike":"bike"),Un()},sky:()=>sg(ft("sky"),Od.map(e=>[e,ft(Zh[e]),ft(Zh[e]+"D")]),bt.mode,e=>vn(()=>{dl(e),Un()})),where:()=>sg(ft("start"),Dr.map(e=>[e.id,Os(e),e.d?Os(e.d):""]),bt.place,e=>vn(()=>{Gr(e),hs(),Un()}))})}function sg(r,t,e,n){Y.mode="panel",Y.back=Un,yi("menu panel"),zs(`<div class="panel_"><h3>${r}</h3><div class="opts">${t.map(([i,s,a])=>`<button data-a="c" data-v="${i}" class="${i===e?"on":""}"><b>${s}</b><span>${a}</span></button>`).join("")}</div><button class="back" data-a="b">${ft("back")}</button></div>`,{b:Un,c:i=>i===e?Un():n(i)})}function Br(){Fn.start(),Fn.set(bt.vol),Y.mode="play",yi("play"),Or.innerHTML="",$d(),Y.orbit=0,Y.orbitP=0,Y.camSnap=Wn.has("play"),Y.hinted||(Y.hinted=1,kr?ou(ft("touch"),7):ug())}function ri(){Y.mode="play",yi("play"),Or.innerHTML="",$d()}function Wa(){Y.mode="pause",Y.back=ri,yi("menu panel"),zs(`<div class="home"><h3 style="font-size:46px;margin-bottom:22px">${ft("paused")}</h3><nav><button class="go" data-a="go">${ft("resume")}</button>${Ft?`<button data-a="re">${ft("restart")}</button>`:""}<button data-a="map">${ft("map")}</button><button data-a="tm">${ft(Zh[zd()])}</button><button data-a="veh">${ft(bt.veh==="bike"?"toebike":"tobike")}</button><button data-a="set">${ft("settings")}</button><button data-a="ctl">${ft("controls")}</button><button data-a="quit">${ft("quit")}</button></nav></div>`,{go:ri,re:()=>{let r=Ft.r;ri(),vn(()=>{let t=Ft.o;Vr(r),t&&(Ft.o={...t,falls:0},Ft.cp=[Ft.path[Ft.path.length-1]],cu())})},map:()=>Jd("play"),tm:()=>{ri(),vn(()=>dl(zd()))},veh:()=>{et.v=0,ri(),Yd()},set:()=>Zd(Wa),ctl:()=>gg(Wa),quit:()=>{vn(()=>{Gr(bt.place),Un()})}})}var hb={"\u2191":"ArrowUp","\u2193":"ArrowDown","\u2190":"ArrowLeft","\u2192":"ArrowRight",Shift:"ShiftLeft ShiftRight",Space:"Space",Esc:"Escape",Mouse:"x"};function gg(r){Y.mode="panel",Y.back=r,yi("menu panel");let t=(e,n)=>`<div><span>${e.map(i=>`<kbd data-c="${hb[i]||"Key"+i}">${i}</kbd>`).join("")}</span><span>${n}</span></div>`;zs(`<div class="panel_"><h3>${ft("controls")}</h3><p class="kt">${ft("keytest")}</p><div class="keys">${t(["W","\u2191"],ft("pedal"))}${t(["S","\u2193"],ft("brake"))}${t(["A","Q","\u2190"],ft("left"))}${t(["D","E","\u2192"],ft("right"))}${t(["Shift"],ft("sprint"))}${t(["Space"],ft("hop"))}${t(["Mouse"],ft("look"))}${t(["F"],ft("walk"))}${t(["C"],ft("cam"))}${t(["B"],ft("bell"))}${t(["V"],ft("swap"))}${t(["M"],ft("mapk"))}${t(["T"],ft("time"))}${t(["R"],ft("reset"))}${t(["Esc"],ft("pause"))}</div><button class="back" data-a="b">${ft("back")}</button></div>`,{b:r})}function Zd(r){Y.mode="panel",Y.back=r,yi("menu panel");let t=(s,a,l)=>`<span class="seg">${a.map(([o,h])=>`<button data-a="${s}" data-v="${o}" class="${String(l)===String(o)?"on":""}">${h}</button>`).join("")}</span>`,e=(s,a)=>`<div class="row"><span>${s}</span>${a}</div>`,n=()=>Zd(r),i=[[!0,ft("on")],[!1,ft("off")]];zs(`<div class="panel_"><h3>${ft("settings")}</h3>${e(ft("graphics"),t("q",ft("q").map((s,a)=>[a,s]),bt.q))}${e(ft("auto"),t("auto",i,bt.auto))}${e(ft("volume"),`<input type="range" id="sv" min="0" max="1" step=".05" value="${bt.vol}" aria-label="${ft("volume")}">`)}${e(ft("fov"),`<input type="range" id="sf" min="50" max="90" step="1" value="${bt.fov}" aria-label="${ft("fov")}">`)}${e(ft("shake"),t("shake",i,bt.shake))}${e(ft("labels"),t("labels",i,bt.labels))}${e(ft("lang"),t("lang",[["en","English"],["zh","\u4E2D\u6587"]],bt.lang))}<button class="back" data-a="b">${ft("back")}</button></div>`,{b:r,q:s=>{+s!==bt.q&&(bt.q=+s,hs(),location.reload())},auto:s=>{bt.auto=s==="true",bt.auto||(Y.scale=1,ul()),hs(),n()},shake:s=>{bt.shake=s==="true",hs(),n()},labels:s=>{bt.labels=s==="true",hs(),n()},lang:s=>{bt.lang=s,document.documentElement.lang=s,hs(),mg(),n()}}),Ie("#sv").oninput=s=>{bt.vol=+s.target.value,Fn.set(bt.vol),hs()},Ie("#sf").oninput=s=>{bt.fov=+s.target.value,hs()}}function ub(r){Y.mode="panel",Y.back=r,yi("menu panel"),Ur.forEach(e=>{if(!e.km){let n=Pe.route(e.p.map(s=>su(...s))),i=0;for(let s=1;s<n.length;s++)i+=Math.hypot(n[s][0]-n[s-1][0],n[s][2]-n[s-1][2]);e.path=n,e.km=i/1e3}});let t=sr.get("best",{});zs(`<div class="panel_"><h3>${ft("routes")}</h3><div class="rt">${Ur.map((e,n)=>`<button data-a="go" data-v="${n}"><b>${Os(e)}</b><span>${Os(e.d)}</span><em>${e.km.toFixed(1)} km${t[Bd(e)]?`<br>${ft("best")} ${ol(t[Bd(e)])}`:""}</em></button>`).join("")}</div><button class="back" data-a="b">${ft("back")}</button></div>`,{b:r,go:e=>vn(()=>{Vr(Ur[e]),Br()})})}var rg,ag;function ou(r,t){let e=Ie("#hint");e.innerHTML=r,e.classList.add("on"),clearTimeout(rg),rg=setTimeout(()=>e.classList.remove("on"),t*1e3)}function fl(r,t=1.6){let e=Ie("#toast");e.textContent=r,e.classList.add("on"),clearTimeout(ag),ag=setTimeout(()=>e.classList.remove("on"),t*1e3)}var be=null,Gd=0,fb=r=>{let t=-r*180/Math.PI;return`<svg viewBox="0 0 32 32" aria-hidden="true"><path d="${Math.abs(r)<.3?"M16 27V8M9 14l7-7 7 7":r>0?r>2.2?"M22 27V13a6 6 0 0 0-12 0v6M5 14.500l5 5.500 5-5.500":"M22 27v-9a5 5 0 0 0-5-5H7M13 6.500L6.500 13l6.500 6.500":r<-2.2?"M10 27V13a6 6 0 0 1 12 0v6M17 14.500l5 5.500 5-5.500":"M10 27v-9a5 5 0 0 1 5-5h10M19 6.500l6.500 6.500-6.500 6.500"}"/></svg>`};function db(r){if(!be||(be.track(et.x,et.z),(Gd-=r)>0))return;if(Gd=.25,Ft?.o&&be.off>48&&et.mode==="ride"){let o=Pe.route([[et.x,et.z],[Ft.o.x,Ft.o.z]]);o.length>1&&(Ft.path=o,be=new za(Pe,o))}let t=be.next(),e=Ie("#nav"),n=t.d>950?(t.d/1e3).toFixed(1)+" km":Math.max(10,Math.round(t.d/10)*10)+" m",i=t.d>190&&!t.end,s=t.nm?Pe.names[t.nm]:null;e.classList.add("on");let a=i+"|"+t.nm+"|"+t.a.toFixed(1)+"|"+t.end;a!==Y.navK&&(Y.navK=a,e.children[0].innerHTML=fb(i||t.end?0:t.a));let l=i?be.street(be.s+12):0;e.children[1].children[0].textContent=Ft?.o?Ft.o.to[bt.lang]:Ft?Os(Ft.r):"",e.children[1].children[1].textContent=t.end?ft("arrive"):i&&l?bt.lang==="zh"?Pe.names[l][0]:Pe.names[l][1]||Pe.names[l][0]:s?bt.lang==="zh"?s[0]:s[1]||s[0]:ft(t.a>0?"left":"right"),e.children[1].children[2].textContent=n}function lu(){pl();let r=us.d,t=r.shops.filter(u=>u[5]<=1&&u[6].length<=14),e=(u,d,p)=>t.filter(x=>Math.hypot(x[0]-u,x[1]-d)<p),n=e(et.x,et.z,420);n.length<3&&(n=e(et.x,et.z,1200)),n.length||(n=t);let i=null;for(let u=0;u<40&&!i;u++){let d=n[Math.random()*n.length|0],p=Pe.nearest(d[0],d[1],w=>w.c>=4&&w.c<=11,2);if(!p||p.d>40)continue;let x=r.addr[Math.random()*r.addr.length|0],m=null;for(let w=0;w<300&&!m;w++){let b=r.addr[Math.random()*r.addr.length|0],y=Math.hypot(b[0]-d[0],b[1]-d[1]);y>330&&y<820&&(m=b)}if(!m)continue;let g=Pe.nearest(m[0],m[1],w=>w.c>=4&&w.c<=11,1);if(!g||g.d>45)continue;let v=Pe.route([[d[0],d[1]],[m[0],m[1]]]);if(v.length<4)continue;let _=v[v.length-1];if(Math.hypot(_[0]-m[0],_[2]-m[1])>55)continue;let M=new za(Pe,v);M.L<420||M.L>1250||v.some(w=>w[1]>2)||(i={f:d,A:m,P:v,G:M})}if(!i)return fl(ft("noorder"));let{f:s,A:a,P:l,G:o}=i,h=r.streets[a[2]],c=Pe.names.find(u=>u[0]===h)?.[1],f={from:{zh:s[6],en:s[7]||s[6]},to:{zh:`${h}${a[3]}\u53F7`,en:`${a[3]} ${c||h}`},x:l[l.length-1][0],z:l[l.length-1][2],L:o.L,T:Math.round(bt.veh==="ebike"?o.L/6.6+10:o.L/5.8+12),falls:0};Vr({id:"order",en:"",zh:"",path:l,quiet:1}),Ft.o=f,Ft.cp=[l[l.length-1]],Ft.i=0,cu(),fl(`${f.from[bt.lang]} \u2192 ${f.to[bt.lang]}`,4)}function pb(){let r=Ft.o,t=r.T-Ft.t,e=Et((t>r.T*.22?3:t>r.T*.06?2:t>=0?1:0)-r.falls,0,3),n=Math.round(6+r.L/260+e*2.5),i=sr.get("orders",{n:0,y:0});i.n++,i.y+=n,sr.set("orders",i),Fn.ev("done"),pl(),Y.mode="panel",Y.back=ri,yi("menu panel"),zs(`<div class="home done"><p class="st" aria-label="${e} / 3">${[0,1,2].map(s=>`<i class="${s<e?"on":""}">\u2605</i>`).join("")}</p><h3>${ft(t>=0?"delOk":"delLate")}</h3><p class="sum">${r.from[bt.lang]} \u2192 ${r.to[bt.lang]}<br>${(r.L/1e3).toFixed(1)} km \xB7 ${t>=0?ft("spare").replace("#",Math.round(t)):ft("late").replace("#",Math.round(-t))}${r.falls?" \xB7 "+ft("spill"):""}</p><p class="pay">\xA5${n}<small>${ft("earned").replace("#",i.n).replace("$",i.y)}</small></p><nav class="cta"><button class="go" data-a="n">${Oi("bag")}<span><b>${ft("nextOrder")}</b></span></button><button data-a="f"><b>${ft("free")}</b></button><button data-a="q"><b>${ft("quit")}</b></button></nav></div>`,{n:()=>vn(()=>{lu(),Br()}),f:ri,q:()=>vn(()=>{Gr(bt.place),Un()})})}function Kd(){let r=Math.random()*Ur.length|0,t=Ur[r];Vr(t),Ft.quiet=1,tr.visible=!1,Y.demo={t:0,shot:-1,stuck:0},Y.mode="play",yi("play"),document.body.classList.add("demo"),Or.innerHTML="",Fn.start(),Fn.set(bt.vol),ou(ft("stopwatch"),6)}function xg(){Y.demo=null,Y.free=null,document.body.classList.remove("demo"),vn(()=>{Gr(bt.place),Un()})}function mb(r){let t=Y.demo,e=et;if(t.t-=r,t.t<=0){t.shot=(t.shot+1+(Math.random()*3|0))%6,t.t=6.5+Math.random()*3,t.sd=Math.random()<.5?1:-1;let f=be.at(be.s+26),u=be.at(be.s+30),d=Math.hypot(u[0]-f[0],u[2]-f[2])||1,p=(be.o||2)+2.6;t.p=[f[0]-(u[2]-f[2])/d*p*t.sd,f[1]+.7+Math.random()*1.2,f[2]+(u[0]-f[0])/d*p*t.sd],Y.camSnap=!0,t.shot===4&&tu(e.x,e.z,t.p[0],t.p[2])<1&&(t.shot=0)}t.yaw=ie((t.yaw??e.yaw)+ie(e.yaw-(t.yaw??e.yaw))*(1-Math.exp(-r*2.4)));let n=Math.sin(t.yaw),i=Math.cos(t.yaw),s=(f,u,d)=>[e.x+n*d+i*f,e.y+u,e.z+i*d-n*f],a=[e.x,e.y+1.05,e.z],l=[()=>[s(.5,.55,-3),s(0,1.1,5)],()=>[s(2.7*t.sd,1,1),s(0,1,1)],()=>[s(-1*t.sd,1.15,4.4),a],()=>[s(-2.5,5.6+(8-t.t)*.35,-7.5),s(0,1,6)],()=>[t.p,a],()=>[s(1.1*t.sd,1.5,-2.2),s(-.6*t.sd,1.5,9)]][t.shot](),[o,h]=l,c=tu(e.x,e.z,o[0],o[2]);if(c<1&&(o=[Re(e.x,o[0],Math.max(.2,c-.08)),o[1],Re(e.z,o[2],Math.max(.2,c-.08))]),Y.free=[o,h],Y.fov=[58,46,44,52,38,60][t.shot],Se.fov=Y.fov,Se.updateProjectionMatrix(),e.v<.4?t.stuck+=r:t.stuck=Math.max(0,t.stuck-r),t.stuck>3.5){t.stuck=0;let f=be.at(be.s+9),u=be.at(be.s+14);e.place(f[0],f[2],Math.atan2(u[0]-f[0],u[2]-f[2]),f[1]),Y.camSnap=!0,t.t=0}be.s>be.L-14&&(vn(Kd),t.t=99,be.s=0)}var Ft=null,tr=new Je;{let r=new cn({transparent:!0,depthWrite:!1,side:ae,blending:Eo,uniforms:{uTime:Bt.uTime},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform float uTime;void main(){float a=pow(1.-u.y,2.2)*(.75+.25*sin(u.x*80.+uTime*2.));gl_FragColor=vec4(vec3(1.,.55,.18)*a*1.1,1.);}"});tr.add(new ne(new $t(6,6,7,48,1,!0).translate(0,3.5,0),r)),tr.children[0].layers.set(1),tr.visible=!1,Ne.add(tr)}function Vr(r){r.path||(r.path=Pe.route(r.p.map(a=>su(...a))));let t=r.path,e=[],n=0;for(let a=1;a<t.length;a++)n+=Math.hypot(t[a][0]-t[a-1][0],t[a][2]-t[a-1][2]),n>330&&a<t.length-3&&(e.push(t[a]),n=0);e.push(t[t.length-1]),Ft={r,path:t,cp:e,i:0,t:0,on:!1};let i=1;for(;i<t.length-1&&Math.hypot(t[i][0]-t[0][0],t[i][2]-t[0][2])<6;)i++;let s=Math.atan2(t[i][0]-t[0][0],t[i][2]-t[0][2]);ru(Re(t[0][0],t[i][0],.5),Re(t[0][2],t[i][2],.5),s),et.yaw=s,cu(),be=new za(Pe,t),Ft.cs=e.map(a=>be.S[t.indexOf(a)]),Gd=0,Y.navK="",r.quiet||fl(Os(r),2.6)}function cu(){let r=Ft.cp[Ft.i];tr.visible=!0,tr.position.set(r[0],r[1],r[2])}function pl(){Ft=null,be=null,Ie("#nav").classList.remove("on"),tr.visible=!1,Ie("#timer").innerHTML=""}function gb(r){if(!Ft||(!Ft.on&&et.v>.5&&(Ft.on=!0),Ft.on&&(Ft.t+=r),db(r),Ft.quiet))return;Ft.o&&et.mode==="fall"&&Ft.pm!=="fall"&&(Ft.o.falls++,fl(ft("spill"),2.4)),Ft.pm=et.mode;let t=Ft.cp[Ft.i],e=Math.hypot(t[0]-et.x,t[2]-et.z);if(Ft.o){let n=Ft.o.T-Ft.t,i=Math.max(0,be.L-be.s);return Ie("#timer").innerHTML=`<span class="${n<0?"late":n<12?"low":""}">${n<0?"+":""}${ol(Math.abs(n)).split(".")[0]}</span><small>${i>950?(i/1e3).toFixed(1)+" km":Math.round(i/10)*10+" m"}</small>`,e<11||be.off<28&&i<4?pb():void 0}if(Ie("#timer").innerHTML=`${ol(Ft.t)}<small>${Ft.i+1} / ${Ft.cp.length} \xB7 ${e>950?(e/1e3).toFixed(1)+" km":Math.round(e/10)*10+" m"}</small>`,e<11||be.off<28&&e<45&&be.s>Math.min(Ft.cs[Ft.i]+1,be.L-4))if(Ft.i++,Ft.i>=Ft.cp.length){Fn.ev("done");let n=sr.get("best",{}),i=Ft.t,s=Ft.r,a=Bd(s),l=!n[a]||i<n[a];l&&(n[a]=i,sr.set("best",n));let o=n[a];pl(),Y.mode="panel",Y.back=ri,yi("menu panel"),zs(`<div class="home"><h3 style="font-size:46px">${ft("done")}</h3><p style="font-size:30px;margin:8px 0 22px;font-variant-numeric:tabular-nums">${ol(i)} <span style="font-size:19px;opacity:.85">${l?ft("newBest"):ft("best")+" "+ol(o)}</span></p><nav><button class="go" data-a="a">${ft("again")}</button><button data-a="f">${ft("free")}</button><button data-a="q">${ft("quit")}</button></nav></div>`,{a:()=>{ri(),vn(()=>Vr(s))},f:ri,q:()=>vn(()=>{Gr(bt.place),Un()})})}else Fn.ev("gate"),cu()}function Jd(r){let t=Y.mode;Y.mode="map",yi("panel menu");let e=()=>r==="play"?ri():Un();Y.back=e,zs(`<canvas id="big"></canvas><div class="mtop"><b>${ft("mapHint")}</b><button data-a="b">${ft("back")}</button></div><div class="cred">${ft("credit")}</div>`,{b:e});let n=Ie("#big"),i=n.getContext("2d"),s=Math.min(2,devicePixelRatio||1),a=n.width=innerWidth*s,l=n.height=innerHeight*s,o=Math.max(l/Ga.height,.62*s),h=(et.x-ce.x0)/3,c=(et.z+ce.y1)/3,f=()=>{i.fillStyle="#1a1d22",i.fillRect(0,0,a,l),i.imageSmoothingQuality="high",i.drawImage(Ga,a/2-h*o,l/2-c*o,Ga.width*o,Ga.height*o);let x=g=>a/2+((g-ce.x0)/3-h)*o,m=g=>l/2+((g+ce.y1)/3-c)*o;Ft&&(i.strokeStyle="#ffa647",i.lineWidth=4*s,i.lineJoin="round",i.beginPath(),Ft.path.forEach((g,v)=>v?i.lineTo(x(g[0]),m(g[2])):i.moveTo(x(g[0]),m(g[2]))),i.stroke()),i.font=`600 ${15*s}px UI,"PingFang SC","Microsoft YaHei",sans-serif`;for(let g of Dr){let[v,_]=su(...g.p);i.fillStyle="#ffc27a",i.beginPath(),i.arc(x(v),m(_),4.5*s,0,7),i.fill(),i.lineWidth=4*s,i.strokeStyle="rgba(16,14,12,.85)",i.strokeText(Os(g),x(v)+9*s,m(_)+5*s),i.fillStyle="#fff6e6",i.fillText(Os(g),x(v)+9*s,m(_)+5*s)}i.save(),i.translate(x(et.x),m(et.z)),i.rotate(Math.PI-et.yaw),i.fillStyle="#ff5a2c",i.strokeStyle="#fff",i.lineWidth=2*s,i.beginPath(),i.moveTo(0,-12*s),i.lineTo(8*s,9*s),i.lineTo(0,4*s),i.lineTo(-8*s,9*s),i.closePath(),i.fill(),i.stroke(),i.restore()};f();let u=null,d=0,p=new Map;n.onpointerdown=x=>{p.set(x.pointerId,[x.clientX,x.clientY]),u=[x.clientX,x.clientY],p.size===1&&(d=0),n.setPointerCapture(x.pointerId)},n.onpointermove=x=>{if(!p.has(x.pointerId))return;let m=p.get(x.pointerId),g=[x.clientX,x.clientY];if(p.size===2){let v=[...p.keys()].find(b=>b!==x.pointerId),_=p.get(v),M=Math.hypot(m[0]-_[0],m[1]-_[1]),w=Math.hypot(g[0]-_[0],g[1]-_[1]);o=Et(o*w/(M||1),.2,7*s),d=99}else h-=(g[0]-m[0])*s/o,c-=(g[1]-m[1])*s/o,d+=Math.abs(g[0]-m[0])+Math.abs(g[1]-m[1]);p.set(x.pointerId,g),f()},n.onpointerup=x=>{if(p.delete(x.pointerId),d<6){let m=(x.clientX*s-a/2)/o+h,g=(x.clientY*s-l/2)/o+c;vn(()=>{pl(),ru(m*3+ce.x0,g*3-ce.y1),Br()})}},n.onwheel=x=>{let m=Math.exp(-x.deltaY*.0013),g=(x.clientX*s-a/2)/o,v=(x.clientY*s-l/2)/o,_=Et(o*m,.2,7*s);h+=g-g*o/_,c+=v-v*o/_,o=_,f()}}var xb=Ie("#mini").getContext("2d");function vb(){let r=xb,t=360,e=3.1;r.save(),r.clearRect(0,0,t,t),r.beginPath(),r.arc(t/2,t/2,t/2,0,7),r.clip(),r.fillStyle="#1a1d22",r.fillRect(0,0,t,t),r.translate(t/2,t/2+40),r.rotate(et.yaw-Math.PI),r.scale(e,e);let n=(et.x-ce.x0)/3,i=(et.z+ce.y1)/3,s=88;r.drawImage(Ga,n-s,i-s,s*2,s*2,-s,-s,s*2,s*2),Ft&&(r.strokeStyle="#ffa647",r.lineWidth=2.6,r.lineJoin="round",r.beginPath(),Ft.path.forEach((a,l)=>{let o=(a[0]-et.x)/3,h=(a[2]-et.z)/3;l?r.lineTo(o,h):r.moveTo(o,h)}),r.stroke()),r.restore(),r.save(),r.translate(t/2,t/2+40),r.fillStyle="#ff5a2c",r.strokeStyle="#fff",r.lineWidth=3,r.beginPath(),r.moveTo(0,-17),r.lineTo(11,12),r.lineTo(0,6),r.lineTo(-11,12),r.closePath(),r.fill(),r.stroke(),r.restore()}var Dd=0,og="";function yb(r){if(Dd-=r,Dd>0)return;Dd=.35;let t=Ie("#street");if(!bt.labels){t.style.opacity=0;return}let e=Pe.nearest(et.x,et.z,o=>Pe.names[o.nm][0],1,et.y),n=e&&e.d<22?Pe.names[e.w.nm]:null;n&&n[0]!==og&&(og=n[0],t.children[0].textContent=n[0],t.children[1].textContent=n[1]),t.style.opacity=n?1:0;let i=Math.abs(et.v)<1.6,s=i?us.here(et.x,et.z,n?.[0]||""):{},a=bt.lang==="zh",l=[];s.shop&&l.push(a?s.shop.zh:s.shop.en||s.shop.zh),s.num&&n&&l.push(a?`${n[0]}${s.num}\u53F7`:`No. ${s.num}, ${n[1]||n[0]}`),Ie("#addr").innerHTML="",l.forEach(o=>{let h=document.createElement("div");h.textContent=o,Ie("#addr").append(h)}),Ie("#addr").style.opacity=l.length?1:0}var Ud=new k,Yh=new k,Fi=new k,il=new k,sl=0,ka=4;function _b(r){let t=et,e=Y.camSnap;Y.camSnap=!1;let n=Y.mode!=="play"&&Y.mode!=="pause"&&!Y.ride,i=bt.fov;if(n||Y.mode==="menu"){let a=t.yaw+Math.PI-.38+Math.sin(Y.time*.07)*.14;Fi.set(t.x+Math.sin(a)*4.3,t.y+1.35,t.z+Math.cos(a)*4.3);let l=Se.aspect,o=l>1.1?1.5+Et(l-1.1,0,1)*1.1:0;il.set(t.x+Math.sin(t.yaw)*2+Math.cos(a)*o,t.y+1.45+(l<1?-1.1:0),t.z+Math.cos(t.yaw)*2-Math.sin(a)*o),sl=t.yaw,i=50}else{Y.time-Y.lastLook>2.2&&!Ds&&t.v>1.2&&(Y.orbit=_e(Y.orbit,0,2.4,r),Y.orbitP=_e(Y.orbitP,0,2.4,r)),sl=e?t.yaw:ie(sl+ie(t.yaw-sl)*(1-Math.exp(-r*(2.6+Math.min(t.v,12)*.28))));let a=Et(t.v/15,0,1);if(Y.camMode===3&&t.mode==="ride"){let l=t.yaw+Y.orbit,o=1.6;er.B.head.getWorldPosition(Fi),Fi.y+=.13,Fi.x+=Math.sin(t.yaw)*.05,Fi.z+=Math.cos(t.yaw)*.05,il.set(Fi.x+Math.sin(l)*6,Fi.y-1.75-Y.orbitP*6+t.pitch*4,Fi.z+Math.cos(l)*6),i+=14}else{let[l,o,h]=[[3.9,1.72,1.32],[2.5,1.55,1.38],[7.2,3.3,1.2]][Y.camMode],c=sl+Math.PI+Y.orbit,f=l+a*.55,u=f*tu(t.x,t.z,t.x+Math.sin(c)*(f+.4),t.z+Math.cos(c)*(f+.4));u=Math.max(.9,Math.min(f,u-.25)),t.y>3&&(u=f),ka=e||u<ka?u:_e(ka,u,3,r);let d=Y.orbitP;Fi.set(t.x+Math.sin(c)*ka*Math.cos(d),t.y+o+Math.sin(d)*ka,t.z+Math.cos(c)*ka*Math.cos(d));let p=2.6+a*3;il.set(t.x+Math.sin(c+Math.PI)*p,t.y+h+.02*p-d*.5,t.z+Math.cos(c+Math.PI)*p),i+=a*a*13+(t.sprint?3:0)}}let s=Y.camMode===3&&!n&&t.mode==="ride"?1:1-Math.exp(-r*(n?3:16));if(e?(Ud.copy(Fi),Yh.copy(il)):(Ud.lerp(Fi,s),Yh.lerp(il,s)),Se.position.copy(Ud),bt.shake&&!n){let a=Y.shake*.1+Et(t.v/18,0,1)**2*.006+t.bump*.1;Se.position.x+=(Math.sin(Y.time*47)+Math.sin(Y.time*31))*.5*a,Se.position.y+=Math.sin(Y.time*53)*a}Y.shake=_e(Y.shake,0,5,r),Se.up.set(0,1,0),Y.free&&(Se.position.set(...Y.free[0]),Yh.set(...Y.free[1])),Se.lookAt(Yh),n||Se.rotateZ(-t.lean*(Y.camMode===3?.35:.1)),Y.fov=e?i:_e(Y.fov,i,4,r),Math.abs(Se.fov-Y.fov)>.01&&(Se.fov=Y.fov,Se.updateProjectionMatrix()),Se.updateMatrixWorld()}function Mb(r){if(Bt.uNight.value<.5)return;let t=Fs.lamps,e=Bt.uLocal.value.x,n=Bt.uLocal.value.y;for(let a=0;a<t.length;a+=4){let l=t[a+3];t[a+1]>1.5||r(t[a]+Math.sin(l)*2.4,t[a+2]+Math.cos(l)*2.4,14.5,0,3.3,2.2,1.22,0)}let i=Math.floor(et.x/80),s=Math.floor(et.z/80);for(let a=-2;a<=2;a++)for(let l=-2;l<=2;l++){let o=$h.get(i+a+"_"+(s+l));if(o)for(let h of o){let c=iu.shops,u=c[h+5]*37%100/100,d=u<.55?[1.5,.92,.5]:u<.75?[1.1,1.15,1.2]:u<.85?[1.5,.28,.34]:u<.93?[.3,.75,1.4]:[.35,1.3,.75],p=1.15;r(c[h],c[h+1],c[h+4],Math.atan2(c[h+2],c[h+3]),d[0]*p,d[1]*p,d[2]*p,1)}}for(let a of zi.lights){let l=Math.sin(a.yaw),o=Math.cos(a.yaw);r(a.x+l*a.hl,a.z+o*a.hl,0,a.yaw,2.6,2.4,2.1,2);let h=a.brk?1.5:.5;r(a.x-l*(a.hl+.8),a.z-o*(a.hl+.8),3.4,0,h,h*.05,h*.03,0)}for(let a of Bi.lights||[])a.type==="ebike"&&r(a.x+Math.sin(a.yaw)*.8,a.z+Math.cos(a.yaw)*.8,0,a.yaw,1.5,1.45,1.3,2);for(let a of Us.on||[])if(!a.dim&&a.ty!=="pole"){let l=Math.sin(a.yaw),o=Math.cos(a.yaw);if(a.ty==="panel")a.led&&r(a.x+l*5,a.z+o*5,6+a.W,0,1.5,1.35,1.5,0);else for(let h of[1.3,-1.3])r(a.x+l*h,a.z+o*h,4.2,0,1.3,1.25,1.2,0)}for(let a of nr.on||[]){let l=Math.sin(a.yaw),o=Math.cos(a.yaw);a.W?r(a.x+l*.4,a.z+o*.4,6.5,0,1.9,1.8,1.6,0):a.D&&r(a.x+l*(a.D.l/2+.6),a.z+o*(a.D.l/2+.6),7.5,0,2.6,2.5,2.2,0)}for(let a of fs.on||[]){let l=fs.lamp(a);l&&r(l[0],l[1],6.5,0,2.6,1.7,.9,0)}r(et.x+Math.sin(et.yaw)*.4,et.z+Math.cos(et.yaw)*.4,0,et.yaw-et.steer*.5,...bt.veh==="ebike"?[3.4,3.3,3]:[1.7,1.6,1.4],2)}var Vd=0,Kh=16,rl=0,ir=0,al=!1,Va=new k,lg=new k;function Hd(r){Y.time+=r,Bt.uTime.value=Y.time,Y.mode!=="pause"&&hl.update(r,Y.time,Se,innerHeight),lb(r);let t=Y.mode==="play";if(t){let s=r;for(;s>0;){let a=Math.min(s,.011111111111111112);et.step(a,Nn),s-=a}gb(r)}else Y.mode==="menu"&&(et.v=0);er.pose(r,{b:et,x:et.x,y:et.y,z:et.z,yaw:et.yaw,v:t?et.v:0,lean:et.lean,steer:et.steer,pitch:et.pitch,pedal:t&&Nn.pedal>.05&&et.mode==="ride"&&!et.air,sprint:et.sprint,air:et.air,hop:et.hop,bump:et.bump,tuck:et.tuck,look:Y.mode==="menu"?.25*Math.sin(Y.time*.3):Et(Y.orbit,-1,1)*.3}),er.root.visible=!0,Y.mode!=="pause"&&(zi.bikes=Bi.list,zi.update(r,et,Se.position,Y.time),Bi.cars=zi.cars,Bi.update(r,et,Se.position,Y.time,Bt.uWet.value>.5),fs.update(r,et,Bt.uWet.value>.5),nr.update(r,et),zi.stops=nr.stops,Us.update(r,et,fs.todo.length),Us.draw(Se.position,Fs.lamps),jn.update(r,et,Se.position,Y.time),jn.trees=jh.trees,jh.update(r,fn,et,Se.position,Y.time,jn.piles)),Y.demo&&be&&mb(r),_b(r);let e=er.B.head;Y.camMode===3&&t&&et.mode==="ride"?e.scale.setScalar(.001):e.scale.setScalar(1),ir%6===0&&fn.update(et.x,et.z),ir%3===0&&Qh.update(et.x,et.z),Se.getWorldDirection(Va),Fs.update(fn,et.x,et.z,Math.atan2(Va.x,Va.z),Fr),ll.update(r,et),us.update(r,et),(t||Y.mode==="menu")&&(ir%3===0&&t&&(vb(),Ie("#spd b").textContent=Math.round(Math.abs(et.v)*3.6),Ie("#spd u").style.width=et.stam*100+"%"),t&&(yb(r),Y.idle=Math.abs(et.v)<.1&&et.mode==="ride"?(Y.idle||0)+r:0,Y.idle>9&&!Y.fhint&&!kr&&(Y.fhint=1,ou(`<kbd>F</kbd> ${ft("walk")}`,6))));let n=1e9,i=0;for(let s of zi.cars){let a=Math.hypot(s.x-et.x,s.z-et.z);a<n&&(n=a,i=s.v)}Fn.update(r,{v:et.v,air:et.air,kind:et.kind,pedal:Nn.pedal>.05||et.mode!=="ride"||bt.veh==="ebike",motor:bt.veh==="ebike"&&et.mode==="ride"?.35+.65*(Nn.pedal>.05?1:0):0,live:t,wet:Bt.uWet.value>.5,gale:Bt.uWind.value.z*(Bt.uWind.value.w?1:.3),near:n,nearV:i}),Y.fade=_e(Y.fade,Y.fadeT??1,9,r)}function Wd(){Ye.info.reset(),Jh.dome.position.set(0,0,0),hg.render(Ye,et.x,et.z,Mb);let r=Bt.uWet.value>.2;if(r)al=!0;else if(ir%20===0||Y.force){al=!1;for(let t of fn.tiles.values())t.raw&&t.wt===void 0&&(t.wt=!t.raw.K.length||t.meshes[0].geometry.attributes.kind.array.includes(7));if(!r){for(let t of fn.tiles.values())if(t.wt&&fn.dist(t.i,t.j,Se.position.x,Se.position.z)<260){al=!0;break}}}eu.sunI>0&&(lg.set(et.x,et.y,et.z),Va.y=0,Va.normalize(),qd.update(lg,Va,Bt.uSun.value,Y.force>0)),Y.force>0&&Y.force--,Ye.shadowMap.autoUpdate=!1,Bt.uRefl.value.x=al?1:0,al&&nu.render(Ye,Ne,Se,r?0:-2.4),Ye.shadowMap.autoUpdate=!0,Ye.setRenderTarget(cl.main),Ye.setClearColor(0,1),Ye.clear(),Ye.render(Ne,Se),Y.info=[Ye.info.render.calls,Ye.info.render.triangles],cl.run(Se,{exposure:eu.exposure,t:Y.time,speed:Y.mode==="play"?ss(9,18,et.v)*.8:0,fade:Y.fade}),Ye.setRenderTarget(null)}var Dn={gl:Ye.getContext(),ms:8,q:null};Dn.ext=Dn.gl.getExtension("EXT_disjoint_timer_query_webgl2");function bb(r){let{gl:t,ext:e}=Dn;if(!e)return r();if(Dn.q)return t.getQueryParameter(Dn.q,t.QUERY_RESULT_AVAILABLE)&&(t.getParameter(e.GPU_DISJOINT_EXT)||(Dn.ms=Re(Dn.ms,t.getQueryParameter(Dn.q,t.QUERY_RESULT)/1e6,.15)),t.deleteQuery(Dn.q),Dn.q=null),r();let n=t.createQuery();t.beginQuery(e.TIME_ELAPSED_EXT,n),r(),t.endQuery(e.TIME_ELAPSED_EXT),Dn.q=n}function vg(){requestAnimationFrame(vg);let r=performance.now(),t=r-Vd;Vd=r,ir++;let e=Math.min(t/1e3,.05);Hd(e),bb(Wd),t<200&&(Kh=Re(Kh,t,.04));let n=Dn.ext?Dn.ms:Kh;bt.auto&&ir%60===0&&!document.hidden&&(n>(Dn.ext?15:24)&&Y.scale>.55?++rl>1&&(Y.scale=Math.max(.55,Y.scale-.1),ul(),rl=0):n<(Dn.ext?9.5:17.5)&&Y.scale<1?--rl<-4&&(Y.scale=Math.min(1,Y.scale+.1),ul(),rl=0):rl=0)}window.__game={get S(){return{st:Y,bike:et,roadSigns:ll,shops:us,traffic:zi,peds:jn,cyc:Bi,stalls:fs,ads:Us,bus:nr,wx:hl,leaves:jh,relief:Qh,ground:fn,graph:Pe,props:Fs,decks:Fr,scene:Ne,cam:Se,rider:er,renderer:Ye,post:cl,G:Bt,opt:bt,mirror:nu,get fps(){return 1e3/Kh},gpu:Dn}},tick:Hd,render:Wd,setMode:dl,goPlace:Gr,putAt:ru,settle:Xd,inp:Nn,setVeh:au,swap:Yd,play:Br,home:Un,trip:vn,startRoute:r=>Vr(Ur[r]),newOrder:lu,watch:Kd,guide:()=>be,route:()=>Ft&&Ft.path,step(r=1,t=1/30){for(let e=0;e<r;e++)ir++,Hd(t);Wd()},view(r,t,e=!0){let n=et,i=s=>{let a=Math.sin(n.yaw),l=Math.cos(n.yaw);return e?[n.x+s[2]*a+s[0]*l,n.y+s[1],n.z+s[2]*l-s[0]*a]:s};Y.free=r?[i(r),i(t)]:null},frameInc(){ir++}};sb().catch(r=>{console.error(r),Ie("#lm").textContent=String(r.message||r)});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
