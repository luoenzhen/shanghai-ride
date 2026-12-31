var bd=0,Bh=1,Sd=2;var ks=1,wd=2,Dr=3,Ti=0,ln=1,Rt=2,Gs=0,Ur=1,Ua=2,zh=3,kh=4,Sl=5;var Vs=100,Td=101,Ad=102,Ed=103,Rd=104,Cd=200,Fa=201,Id=202,Pd=203,Gh=204,Vh=205,Ld=206,Nd=207,Dd=208,Ud=209,Fd=210,Od=211,Bd=212,zd=213,kd=214,el=0,tl=1,nl=2,gr=3,il=4,sl=5,rl=6,al=7,Hh=0,Gd=1,Vd=2,Yn=0,Wh=1,Xh=2,qh=3,Yh=4,$h=5,Kh=6,Zh=7,Ah="attached",Hd="detached",Jh=300,ns=301,xs=302,Hs=303,Oa=304,ri=1e3,An=1001,xr=1002,At=1003,Fr=1004;var Ba=1005;var Mt=1006,wl=1007;var cn=1008;var Ln=1009,jh=1010,Qh=1011,Or=1012,Tl=1013,On=1014,vn=1015,Xt=1016,Al=1017,El=1018,Ws=1020,eu=35902,tu=35899,nu=1021,iu=1022,an=1023,_i=1026,Ai=1027,Rl=1028,Cl=1029,vs=1030,Il=1031;var Pl=1033,za=33776,ka=33777,Ga=33778,Va=33779,Ll=35840,Nl=35841,Dl=35842,Ul=35843,Fl=36196,Ol=37492,Bl=37496,zl=37488,kl=37489,Ha=37490,Gl=37491,Vl=37808,Hl=37809,Wl=37810,Xl=37811,ql=37812,Yl=37813,$l=37814,Kl=37815,Zl=37816,Jl=37817,jl=37818,Ql=37819,ec=37820,tc=37821,nc=36492,ic=36494,sc=36495,rc=36283,ac=36284,Wa=36285,oc=36286;var Ls=2300,Ns=2301,jo=2302,Eh=2303,Rh=2400,Ch=2401,Ih=2402,Wd=2500;var su=0,Xa=1,Br=2,Xd=3200;var lc=0,qd=1,$n="",Tt="srgb",En="srgb-linear",fa="linear",gt="srgb";var Qo=7680;var Yd=519,$d=512,Kd=513,Zd=514,ru=515,Jd=516,jd=517,au=518,ou=519,lu=35044,qa=35048;var cu="300 es",Xn=2e3,vr=2001;function Bm(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}var zm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(zm.Float16Array=Float16Array);function km(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function _r(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Qd(){let s=_r("canvas");return s.style.display="block",s}var Nf={},yr=null;function da(...s){let e="THREE."+s.shift();yr?yr("log",e,...s):console.log(e,...s)}function ep(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Pe(...s){s=ep(s);let e="THREE."+s.shift();if(yr)yr("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Oe(...s){s=ep(s);let e="THREE."+s.shift();if(yr)yr("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function qn(...s){let e=s.join(" ");e in Nf||(Nf[e]=!0,Pe(...s))}function tp(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var np={[el]:el,[nl]:rl,[il]:il,[gr]:sl,[tl]:tl,[rl]:nl,[al]:al,[sl]:gr},yi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Df=1234567,ha=Math.PI/180,Ds=180/Math.PI;function Ei(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pn[s&255]+pn[s>>8&255]+pn[s>>16&255]+pn[s>>24&255]+"-"+pn[e&255]+pn[e>>8&255]+"-"+pn[e>>16&15|64]+pn[e>>24&255]+"-"+pn[t&63|128]+pn[t>>8&255]+"-"+pn[t>>16&255]+pn[t>>24&255]+pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]).toLowerCase()}function et(s,e,t){return Math.max(e,Math.min(t,s))}function hu(s,e){return(s%e+e)%e}function Gm(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Vm(s,e,t){return s!==e?(t-s)/(e-s):0}function ua(s,e,t){return(1-t)*s+t*e}function Hm(s,e,t,n){return ua(s,e,1-Math.exp(-t*n))}function Wm(s,e=1){return e-Math.abs(hu(s,e*2)-e)}function Xm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function qm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Ym(s,e){return s+Math.floor(Math.random()*(e-s+1))}function $m(s,e){return s+Math.random()*(e-s)}function Km(s){return s*(.5-Math.random())}function Zm(s){s!==void 0&&(Df=s);let e=Df+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Jm(s){return s*ha}function jm(s){return s*Ds}function Qm(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function eg(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function Ya(s){return Math.pow(2,Math.floor(Math.log2(s)))}function tg(s,e,t,n,i){let r=Math.cos,a=Math.sin,l=r(t/2),o=a(t/2),c=r((e+n)/2),h=a((e+n)/2),f=r((e-n)/2),u=a((e-n)/2),p=r((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":s.set(l*h,o*f,o*u,l*c);break;case"YZY":s.set(o*u,l*h,o*f,l*c);break;case"ZXZ":s.set(o*f,o*u,l*h,l*c);break;case"XZX":s.set(l*h,o*g,o*p,l*c);break;case"YXY":s.set(o*p,l*h,o*g,l*c);break;case"ZYZ":s.set(o*g,o*p,l*h,l*c);break;default:Pe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function cc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function uu(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=cc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function fu(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=cc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var hc={DEG2RAD:ha,RAD2DEG:Ds,generateUUID:Ei,clamp:et,euclideanModulo:hu,mapLinear:Gm,inverseLerp:Vm,lerp:ua,damp:Hm,pingpong:Wm,smoothstep:Xm,smootherstep:qm,randInt:Ym,randFloat:$m,randFloatSpread:Km,seededRandom:Zm,degToRad:Jm,radToDeg:jm,isPowerOfTwo:Qm,ceilPowerOfTwo:eg,floorPowerOfTwo:Ya,setQuaternionFromProperEuler:tg,normalize:fu,denormalize:uu},Le=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ft=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,l){let o=n[i+0],c=n[i+1],h=n[i+2],f=n[i+3],u=r[a+0],p=r[a+1],g=r[a+2],v=r[a+3];if(f!==v||o!==u||c!==p||h!==g){let m=o*u+c*p+h*g+f*v;m<0&&(u=-u,p=-p,g=-g,v=-v,m=-m);let d=1-l;if(m<.9995){let _=Math.acos(m),M=Math.sin(_);d=Math.sin(d*_)/M,l=Math.sin(l*_)/M,o=o*d+u*l,c=c*d+p*l,h=h*d+g*l,f=f*d+v*l}else{o=o*d+u*l,c=c*d+p*l,h=h*d+g*l,f=f*d+v*l;let _=1/Math.sqrt(o*o+c*c+h*h+f*f);o*=_,c*=_,h*=_,f*=_}}e[t]=o,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,i,r,a){let l=n[i],o=n[i+1],c=n[i+2],h=n[i+3],f=r[a],u=r[a+1],p=r[a+2],g=r[a+3];return e[t]=l*g+h*f+o*p-c*u,e[t+1]=o*g+h*u+c*f-l*p,e[t+2]=c*g+h*p+l*u-o*f,e[t+3]=h*g-l*f-o*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,l=Math.cos,o=Math.sin,c=l(n/2),h=l(i/2),f=l(r/2),u=o(n/2),p=o(i/2),g=o(r/2);switch(a){case"XYZ":this._x=u*h*f+c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f-u*p*g;break;case"YXZ":this._x=u*h*f+c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f+u*p*g;break;case"ZXY":this._x=u*h*f-c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f-u*p*g;break;case"ZYX":this._x=u*h*f-c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f+u*p*g;break;case"YZX":this._x=u*h*f+c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f-u*p*g;break;case"XZY":this._x=u*h*f-c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f+u*p*g;break;default:Pe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],l=t[5],o=t[9],c=t[2],h=t[6],f=t[10],u=n+l+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-o)*p,this._y=(r-c)*p,this._z=(a-i)*p}else if(n>l&&n>f){let p=2*Math.sqrt(1+n-l-f);this._w=(h-o)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(r+c)/p}else if(l>f){let p=2*Math.sqrt(1+l-n-f);this._w=(r-c)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(o+h)/p}else{let p=2*Math.sqrt(1+f-n-l);this._w=(a-i)/p,this._x=(r+c)/p,this._y=(o+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,l=t._x,o=t._y,c=t._z,h=t._w;return this._x=n*h+a*l+i*c-r*o,this._y=i*h+a*o+r*l-n*c,this._z=r*h+a*c+n*o-i*l,this._w=a*h-n*l-i*o-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,l=this.dot(e);l<0&&(n=-n,i=-i,r=-r,a=-a,l=-l);let o=1-t;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);o=Math.sin(o*c)/h,t=Math.sin(t*c)/h,this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Uf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Uf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,l=e.z,o=e.w,c=2*(a*i-l*n),h=2*(l*t-r*i),f=2*(r*n-a*t);return this.x=t+o*c+a*f-l*h,this.y=n+o*h+l*c-r*f,this.z=i+o*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,l=t.y,o=t.z;return this.x=i*o-r*l,this.y=r*a-n*o,this.z=n*l-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return eh.copy(this).projectOnVector(e),this.sub(eh)}reflect(e){return this.sub(eh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},eh=new B,Uf=new ft,Ve=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,a,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,l,o,c)}set(e,t,n,i,r,a,l,o,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=l,h[3]=t,h[4]=r,h[5]=o,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],l=n[3],o=n[6],c=n[1],h=n[4],f=n[7],u=n[2],p=n[5],g=n[8],v=i[0],m=i[3],d=i[6],_=i[1],M=i[4],b=i[7],S=i[2],y=i[5],x=i[8];return r[0]=a*v+l*_+o*S,r[3]=a*m+l*M+o*y,r[6]=a*d+l*b+o*x,r[1]=c*v+h*_+f*S,r[4]=c*m+h*M+f*y,r[7]=c*d+h*b+f*x,r[2]=u*v+p*_+g*S,r[5]=u*m+p*M+g*y,r[8]=u*d+p*b+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],h=e[8];return t*a*h-t*l*c-n*r*h+n*l*o+i*r*c-i*a*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],h=e[8],f=h*a-l*c,u=l*o-h*r,p=c*r-a*o,g=t*f+n*u+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=f*v,e[1]=(i*c-h*n)*v,e[2]=(l*n-i*a)*v,e[3]=u*v,e[4]=(h*t-i*o)*v,e[5]=(i*r-l*t)*v,e[6]=p*v,e[7]=(n*o-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,l){let o=Math.cos(r),c=Math.sin(r);return this.set(n*o,n*c,-n*(o*a+c*l)+a+e,-i*c,i*o,-i*(-c*a+o*l)+l+t,0,0,1),this}scale(e,t){return qn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(th.makeScale(e,t)),this}rotate(e){return qn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(th.makeRotation(-e)),this}translate(e,t){return qn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(th.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},th=new Ve,Ff=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Of=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ng(){let s={enabled:!0,workingColorSpace:En,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===gt&&(i.r=Yi(i.r),i.g=Yi(i.g),i.b=Yi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===gt&&(i.r=mr(i.r),i.g=mr(i.g),i.b=mr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===$n?fa:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[En]:{primaries:e,whitePoint:n,transfer:fa,toXYZ:Ff,fromXYZ:Of,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Tt},outputColorSpaceConfig:{drawingBufferColorSpace:Tt}},[Tt]:{primaries:e,whitePoint:n,transfer:gt,toXYZ:Ff,fromXYZ:Of,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Tt}}}),s}var Qe=ng();function Yi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function mr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var tr,ol=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{tr===void 0&&(tr=_r("canvas")),tr.width=e.width,tr.height=e.height;let i=tr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=tr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=_r("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Yi(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Yi(t[n]/255)*255):t[n]=Yi(t[n]);return{data:t,width:e.width,height:e.height}}else return Pe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ig=0,Mr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ig++}),this.uuid=Ei(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,l=i.length;a<l;a++)i[a].isDataTexture?r.push(nh(i[a].image)):r.push(nh(i[a]))}else r=nh(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function nh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ol.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Pe("Texture: Unable to serialize Texture."),{})}var sg=0,ih=new B,Wt=class s extends yi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=An,i=An,r=Mt,a=cn,l=an,o=Ln,c=s.DEFAULT_ANISOTROPY,h=$n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sg++}),this.uuid=Ei(),this.name="",this.source=new Mr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ih).x}get height(){return this.source.getSize(ih).y}get depth(){return this.source.getSize(ih).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Pe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Pe(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Jh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ri:e.x=e.x-Math.floor(e.x);break;case An:e.x=e.x<0?0:1;break;case xr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ri:e.y=e.y-Math.floor(e.y);break;case An:e.y=e.y<0?0:1;break;case xr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Wt.DEFAULT_IMAGE=null;Wt.DEFAULT_MAPPING=Jh;Wt.DEFAULT_ANISOTROPY=1;var st=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=et(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,o=e.elements,c=o[0],h=o[4],f=o[8],u=o[1],p=o[5],g=o[9],v=o[2],m=o[6],d=o[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,b=(p+1)/2,S=(d+1)/2,y=(h+u)/4,x=(f+v)/4,w=(g+m)/4;return M>b&&M>S?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=y/n,r=x/n):b>S?b<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),n=y/i,r=w/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=x/r,i=w/r),this.set(n,i,r,t),this}let _=Math.sqrt((m-g)*(m-g)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(f-v)/_,this.z=(u-h)/_,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ll=class extends yi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new st(0,0,e,t),this.scissorTest=!1,this.viewport=new st(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Wt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Mt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],o=l.images?l.images[0]:l.image;o.width=e,o.height=t,o.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Mr(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ut=class extends ll{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Us=class extends Wt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=At,this.minFilter=At,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var cl=class extends Wt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=At,this.minFilter=At,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Be=class s{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,a,l,o,c,h,f,u,p,g,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,l,o,c,h,f,u,p,g,v,m)}set(e,t,n,i,r,a,l,o,c,h,f,u,p,g,v,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=i,d[1]=r,d[5]=a,d[9]=l,d[13]=o,d[2]=c,d[6]=h,d[10]=f,d[14]=u,d[3]=p,d[7]=g,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/nr.setFromMatrixColumn(e,0).length(),r=1/nr.setFromMatrixColumn(e,1).length(),a=1/nr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),l=Math.sin(n),o=Math.cos(i),c=Math.sin(i),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=a*h,p=a*f,g=l*h,v=l*f;t[0]=o*h,t[4]=-o*f,t[8]=c,t[1]=p+g*c,t[5]=u-v*c,t[9]=-l*o,t[2]=v-u*c,t[6]=g+p*c,t[10]=a*o}else if(e.order==="YXZ"){let u=o*h,p=o*f,g=c*h,v=c*f;t[0]=u+v*l,t[4]=g*l-p,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-l,t[2]=p*l-g,t[6]=v+u*l,t[10]=a*o}else if(e.order==="ZXY"){let u=o*h,p=o*f,g=c*h,v=c*f;t[0]=u-v*l,t[4]=-a*f,t[8]=g+p*l,t[1]=p+g*l,t[5]=a*h,t[9]=v-u*l,t[2]=-a*c,t[6]=l,t[10]=a*o}else if(e.order==="ZYX"){let u=a*h,p=a*f,g=l*h,v=l*f;t[0]=o*h,t[4]=g*c-p,t[8]=u*c+v,t[1]=o*f,t[5]=v*c+u,t[9]=p*c-g,t[2]=-c,t[6]=l*o,t[10]=a*o}else if(e.order==="YZX"){let u=a*o,p=a*c,g=l*o,v=l*c;t[0]=o*h,t[4]=v-u*f,t[8]=g*f+p,t[1]=f,t[5]=a*h,t[9]=-l*h,t[2]=-c*h,t[6]=p*f+g,t[10]=u-v*f}else if(e.order==="XZY"){let u=a*o,p=a*c,g=l*o,v=l*c;t[0]=o*h,t[4]=-f,t[8]=c*h,t[1]=u*f+v,t[5]=a*h,t[9]=p*f-g,t[2]=g*f-p,t[6]=l*h,t[10]=v*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rg,e,ag)}lookAt(e,t,n){let i=this.elements;return Nn.subVectors(e,t),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),hs.crossVectors(n,Nn),hs.lengthSq()===0&&(Math.abs(n.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),hs.crossVectors(n,Nn)),hs.normalize(),bo.crossVectors(Nn,hs),i[0]=hs.x,i[4]=bo.x,i[8]=Nn.x,i[1]=hs.y,i[5]=bo.y,i[9]=Nn.y,i[2]=hs.z,i[6]=bo.z,i[10]=Nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],l=n[4],o=n[8],c=n[12],h=n[1],f=n[5],u=n[9],p=n[13],g=n[2],v=n[6],m=n[10],d=n[14],_=n[3],M=n[7],b=n[11],S=n[15],y=i[0],x=i[4],w=i[8],R=i[12],C=i[1],L=i[5],E=i[9],I=i[13],N=i[2],U=i[6],k=i[10],F=i[14],G=i[3],O=i[7],H=i[11],Q=i[15];return r[0]=a*y+l*C+o*N+c*G,r[4]=a*x+l*L+o*U+c*O,r[8]=a*w+l*E+o*k+c*H,r[12]=a*R+l*I+o*F+c*Q,r[1]=h*y+f*C+u*N+p*G,r[5]=h*x+f*L+u*U+p*O,r[9]=h*w+f*E+u*k+p*H,r[13]=h*R+f*I+u*F+p*Q,r[2]=g*y+v*C+m*N+d*G,r[6]=g*x+v*L+m*U+d*O,r[10]=g*w+v*E+m*k+d*H,r[14]=g*R+v*I+m*F+d*Q,r[3]=_*y+M*C+b*N+S*G,r[7]=_*x+M*L+b*U+S*O,r[11]=_*w+M*E+b*k+S*H,r[15]=_*R+M*I+b*F+S*Q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],l=e[5],o=e[9],c=e[13],h=e[2],f=e[6],u=e[10],p=e[14],g=e[3],v=e[7],m=e[11],d=e[15],_=o*p-c*u,M=l*p-c*f,b=l*u-o*f,S=a*p-c*h,y=a*u-o*h,x=a*f-l*h;return t*(v*_-m*M+d*b)-n*(g*_-m*S+d*y)+i*(g*M-v*S+d*x)-r*(g*b-v*y+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],l=e[9],o=e[2],c=e[6],h=e[10];return t*(a*h-l*c)-n*(r*h-l*o)+i*(r*c-a*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],h=e[8],f=e[9],u=e[10],p=e[11],g=e[12],v=e[13],m=e[14],d=e[15],_=t*l-n*a,M=t*o-i*a,b=t*c-r*a,S=n*o-i*l,y=n*c-r*l,x=i*c-r*o,w=h*v-f*g,R=h*m-u*g,C=h*d-p*g,L=f*m-u*v,E=f*d-p*v,I=u*d-p*m,N=_*I-M*E+b*L+S*C-y*R+x*w;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/N;return e[0]=(l*I-o*E+c*L)*U,e[1]=(i*E-n*I-r*L)*U,e[2]=(v*x-m*y+d*S)*U,e[3]=(u*y-f*x-p*S)*U,e[4]=(o*C-a*I-c*R)*U,e[5]=(t*I-i*C+r*R)*U,e[6]=(m*b-g*x-d*M)*U,e[7]=(h*x-u*b+p*M)*U,e[8]=(a*E-l*C+c*w)*U,e[9]=(n*C-t*E-r*w)*U,e[10]=(g*y-v*b+d*_)*U,e[11]=(f*b-h*y-p*_)*U,e[12]=(l*R-a*L-o*w)*U,e[13]=(t*L-n*R+i*w)*U,e[14]=(v*M-g*S-m*_)*U,e[15]=(h*S-f*M+u*_)*U,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,l=e.y,o=e.z,c=r*a,h=r*l;return this.set(c*a+n,c*l-i*o,c*o+i*l,0,c*l+i*o,h*l+n,h*o-i*a,0,c*o-i*l,h*o+i*a,r*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,l=t._z,o=t._w,c=r+r,h=a+a,f=l+l,u=r*c,p=r*h,g=r*f,v=a*h,m=a*f,d=l*f,_=o*c,M=o*h,b=o*f,S=n.x,y=n.y,x=n.z;return i[0]=(1-(v+d))*S,i[1]=(p+b)*S,i[2]=(g-M)*S,i[3]=0,i[4]=(p-b)*y,i[5]=(1-(u+d))*y,i[6]=(m+_)*y,i[7]=0,i[8]=(g+M)*x,i[9]=(m-_)*x,i[10]=(1-(u+v))*x,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=nr.set(i[0],i[1],i[2]).length(),l=nr.set(i[4],i[5],i[6]).length(),o=nr.set(i[8],i[9],i[10]).length();r<0&&(a=-a),ei.copy(this);let c=1/a,h=1/l,f=1/o;return ei.elements[0]*=c,ei.elements[1]*=c,ei.elements[2]*=c,ei.elements[4]*=h,ei.elements[5]*=h,ei.elements[6]*=h,ei.elements[8]*=f,ei.elements[9]*=f,ei.elements[10]*=f,t.setFromRotationMatrix(ei),n.x=a,n.y=l,n.z=o,this}makePerspective(e,t,n,i,r,a,l=Xn,o=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-i),u=(t+e)/(t-e),p=(n+i)/(n-i),g,v;if(o)g=r/(a-r),v=a*r/(a-r);else if(l===Xn)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(l===vr)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,l=Xn,o=!1){let c=this.elements,h=2/(t-e),f=2/(n-i),u=-(t+e)/(t-e),p=-(n+i)/(n-i),g,v;if(o)g=1/(a-r),v=a/(a-r);else if(l===Xn)g=-2/(a-r),v=-(a+r)/(a-r);else if(l===vr)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},nr=new B,ei=new Be,rg=new B(0,0,0),ag=new B(1,1,1),hs=new B,bo=new B,Nn=new B,Bf=new Be,zf=new ft,ai=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],l=i[8],o=i[1],c=i[5],h=i[9],f=i[2],u=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-et(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Pe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Bf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zf.setFromEuler(this),this.setFromQuaternion(zf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ai.DEFAULT_ORDER="XYZ";var pa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},og=0,kf=new B,ir=new ft,ki=new Be,So=new B,ea=new B,lg=new B,cg=new ft,Gf=new B(1,0,0),Vf=new B(0,1,0),Hf=new B(0,0,1),Wf={type:"added"},hg={type:"removed"},sr={type:"childadded",child:null},sh={type:"childremoved",child:null},rh=!0,ah=!0,Ft=class s extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:og++}),this.uuid=Ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new B,t=new ai,n=new ft,i=new B(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Be},normalMatrix:{value:new Ve}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=rh,this.matrixWorldAutoUpdate=ah,this.matrixWorldNeedsUpdate=!1,this.layers=new pa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ir.setFromAxisAngle(e,t),this.quaternion.multiply(ir),this}rotateOnWorldAxis(e,t){return ir.setFromAxisAngle(e,t),this.quaternion.premultiply(ir),this}rotateX(e){return this.rotateOnAxis(Gf,e)}rotateY(e){return this.rotateOnAxis(Vf,e)}rotateZ(e){return this.rotateOnAxis(Hf,e)}translateOnAxis(e,t){return kf.copy(e).applyQuaternion(this.quaternion),this.position.add(kf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Gf,e)}translateY(e){return this.translateOnAxis(Vf,e)}translateZ(e){return this.translateOnAxis(Hf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?So.copy(e):So.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(ea,So,this.up):ki.lookAt(So,ea,this.up),this.quaternion.setFromRotationMatrix(ki),i&&(ki.extractRotation(i.matrixWorld),ir.setFromRotationMatrix(ki),this.quaternion.premultiply(ir.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Oe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wf),sr.child=e,this.dispatchEvent(sr),sr.child=null):Oe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(hg),sh.child=e,this.dispatchEvent(sh),sh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wf),sr.child=e,this.dispatchEvent(sr),sr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,e,lg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,cg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(l=>({...l})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,h=o.length;c<h;c++){let f=o[c];r(e.shapes,f)}else r(e.shapes,o)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(r(e.materials,this.material[o]));i.material=l}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let l=0;l<this.children.length;l++)i.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];i.animations.push(r(e.animations,o))}}if(t){let l=a(e.geometries),o=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),p=a(e.animations),g=a(e.nodes);l.length>0&&(n.geometries=l),o.length>0&&(n.materials=o),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(l){let o=[];for(let c in l){let h=l[c];delete h.metadata,o.push(h)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),rh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),rh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ah}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ah=e}};Ft.DEFAULT_UP=new B(0,1,0);var zt=class extends Ft{constructor(){super(),this.isGroup=!0,this.type="Group"}},ug={type:"move"},br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,l=this._targetRay,o=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),d=this._getHandJoint(c,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(l.matrix.fromArray(i.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,i.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(i.linearVelocity)):l.hasLinearVelocity=!1,i.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(i.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(ug)))}return l!==null&&(l.visible=i!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new zt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ip={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},Es={h:0,s:0,l:0};function oh(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Ce=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Qe.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Qe.workingColorSpace){if(e=hu(e,1),t=et(t,0,1),n=et(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=oh(a,r,e+1/3),this.g=oh(a,r,e),this.b=oh(a,r,e-1/3)}return Qe.colorSpaceToWorking(this,i),this}setStyle(e,t=Tt){function n(r){r!==void 0&&parseFloat(r)<1&&Pe("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],l=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Pe("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Pe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tt){let n=ip[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Pe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yi(e.r),this.g=Yi(e.g),this.b=Yi(e.b),this}copyLinearToSRGB(e){return this.r=mr(e.r),this.g=mr(e.g),this.b=mr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tt){return Qe.workingToColorSpace(mn.copy(this),e),Math.round(et(mn.r*255,0,255))*65536+Math.round(et(mn.g*255,0,255))*256+Math.round(et(mn.b*255,0,255))}getHexString(e=Tt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.workingToColorSpace(mn.copy(this),t);let n=mn.r,i=mn.g,r=mn.b,a=Math.max(n,i,r),l=Math.min(n,i,r),o,c,h=(l+a)/2;if(l===a)o=0,c=0;else{let f=a-l;switch(c=h<=.5?f/(a+l):f/(2-a-l),a){case n:o=(i-r)/f+(i<r?6:0);break;case i:o=(r-n)/f+2;break;case r:o=(n-i)/f+4;break}o/=6}return e.h=o,e.s=c,e.l=h,e}getRGB(e,t=Qe.workingColorSpace){return Qe.workingToColorSpace(mn.copy(this),t),e.r=mn.r,e.g=mn.g,e.b=mn.b,e}getStyle(e=Tt){Qe.workingToColorSpace(mn.copy(this),e);let t=mn.r,n=mn.g,i=mn.b;return e!==Tt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ti),this.setHSL(ti.h+e,ti.s+t,ti.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ti),e.getHSL(Es),ti.s===0&&(ti.h=Es.h),Es.s===0&&(Es.h=ti.h);let n=ua(ti.h,Es.h,t),i=ua(ti.s,Es.s,t),r=ua(ti.l,Es.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new Ce;Ce.NAMES=ip;var ma=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ce(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},$i=class extends Ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ai,this.environmentIntensity=1,this.environmentRotation=new ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ni=new B,Gi=new B,lh=new B,Vi=new B,rr=new B,ar=new B,Xf=new B,ch=new B,hh=new B,uh=new B,fh=new st,dh=new st,ph=new st,ga=class s{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ni.subVectors(e,t),i.cross(ni);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){ni.subVectors(i,t),Gi.subVectors(n,t),lh.subVectors(e,t);let a=ni.dot(ni),l=ni.dot(Gi),o=ni.dot(lh),c=Gi.dot(Gi),h=Gi.dot(lh),f=a*c-l*l;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(c*o-l*h)*u,g=(a*h-l*o)*u;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(e,t,n,i,r,a,l,o){return this.getBarycoord(e,t,n,i,Vi)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,Vi.x),o.addScaledVector(a,Vi.y),o.addScaledVector(l,Vi.z),o)}static getInterpolatedAttribute(e,t,n,i,r,a){return fh.setScalar(0),dh.setScalar(0),ph.setScalar(0),fh.fromBufferAttribute(e,t),dh.fromBufferAttribute(e,n),ph.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(fh,r.x),a.addScaledVector(dh,r.y),a.addScaledVector(ph,r.z),a}static isFrontFacing(e,t,n,i){return ni.subVectors(n,t),Gi.subVectors(e,t),ni.cross(Gi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ni.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),ni.cross(Gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,l;rr.subVectors(i,n),ar.subVectors(r,n),ch.subVectors(e,n);let o=rr.dot(ch),c=ar.dot(ch);if(o<=0&&c<=0)return t.copy(n);hh.subVectors(e,i);let h=rr.dot(hh),f=ar.dot(hh);if(h>=0&&f<=h)return t.copy(i);let u=o*f-h*c;if(u<=0&&o>=0&&h<=0&&o-h>0)return a=o/(o-h),t.copy(n).addScaledVector(rr,a);uh.subVectors(e,r);let p=rr.dot(uh),g=ar.dot(uh);if(g>=0&&p<=g)return t.copy(r);let v=p*c-o*g;if(v<=0&&c>=0&&g<=0)return l=c/(c-g),t.copy(n).addScaledVector(ar,l);let m=h*g-p*f;if(m<=0&&f-h>=0&&p-g>=0)return Xf.subVectors(r,i),l=(f-h)/(f-h+(p-g)),t.copy(i).addScaledVector(Xf,l);let d=1/(m+v+u);return a=v*d,l=u*d,t.copy(n).addScaledVector(rr,a).addScaledVector(ar,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Un=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ii.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ii.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ii.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,ii):ii.fromBufferAttribute(r,a),ii.applyMatrix4(e.matrixWorld),this.expandByPoint(ii);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wo.copy(n.boundingBox)),wo.applyMatrix4(e.matrixWorld),this.union(wo)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ii),ii.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ta),To.subVectors(this.max,ta),or.subVectors(e.a,ta),lr.subVectors(e.b,ta),cr.subVectors(e.c,ta),!mh(fg,or,lr,cr,To)))return!1;us.subVectors(lr,or),fs.subVectors(cr,lr),Rs.subVectors(or,cr);let t=[0,-us.z,us.y,0,-fs.z,fs.y,0,-Rs.z,Rs.y,us.z,0,-us.x,fs.z,0,-fs.x,Rs.z,0,-Rs.x,-us.y,us.x,0,-fs.y,fs.x,0,-Rs.y,Rs.x,0];return mh(t,or,lr,cr,To)?(Ao.crossVectors(us,fs),t=[Ao.x,Ao.y,Ao.z],mh(t,or,lr,cr,To)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ii).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Hi=[new B,new B,new B,new B,new B,new B,new B,new B],ii=new B,wo=new Un,or=new B,lr=new B,cr=new B,us=new B,fs=new B,Rs=new B,ta=new B,To=new B,Ao=new B,Cs=new B,fg=[1,0,0,0,1,0,0,0,1];function mh(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Cs.fromArray(s,r);let l=i.x*Math.abs(Cs.x)+i.y*Math.abs(Cs.y)+i.z*Math.abs(Cs.z),o=e.dot(Cs),c=t.dot(Cs),h=n.dot(Cs);if(Math.max(-Math.max(o,c,h),Math.min(o,c,h))>l)return!1}return!0}var Kt=new B,Eo=new Le,dg=0,je=class extends yi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:dg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=lu,this.updateRanges=[],this.gpuType=vn,this.version=0,this._normalizationScale=e!==void 0?cc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Eo.fromBufferAttribute(this,t),Eo.applyMatrix3(e),this.setXY(t,Eo.x,Eo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):uu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):fu(e,this.array)}};var Sr=class extends je{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var wr=class extends je{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var We=class extends je{constructor(e,t,n){super(new Float32Array(e),t,n)}},pg=new Un,na=new B,gh=new B,Cn=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):pg.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;na.subVectors(e,this.center);let t=na.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(na,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(gh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(na.copy(e.center).add(gh)),this.expandByPoint(na.copy(e.center).sub(gh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},mg=0,Wn=new Be,xh=new Ft,hr=new B,Dn=new Un,ia=new Un,gi=new B,Ro=new B,Co=new B,ht=class s extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=Ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Bm(e)?wr:Sr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ve().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Wn.makeRotationFromQuaternion(e),this.applyMatrix4(Wn),this}rotateX(e){return Wn.makeRotationX(e),this.applyMatrix4(Wn),this}rotateY(e){return Wn.makeRotationY(e),this.applyMatrix4(Wn),this}rotateZ(e){return Wn.makeRotationZ(e),this.applyMatrix4(Wn),this}translate(e,t,n){return Wn.makeTranslation(e,t,n),this.applyMatrix4(Wn),this}scale(e,t,n){return Wn.makeScale(e,t,n),this.applyMatrix4(Wn),this}lookAt(e){return xh.lookAt(e),xh.updateMatrix(),this.applyMatrix4(xh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hr).negate(),this.translate(hr.x,hr.y,hr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new We(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Pe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ro.addVectors(this.boundingBox.min,Dn.min),Co.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(Ro),this.boundingBox.expandByPoint(Co)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let l=t[r];ia.setFromBufferAttribute(l),this.morphTargetsRelative?(Ro.addVectors(Dn.min,ia.min),Co.addVectors(Dn.max,ia.max),Dn.expandByPoint(Ro),Dn.expandByPoint(Co)):(Dn.expandByPoint(ia.min),Dn.expandByPoint(ia.max))}Dn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)gi.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(gi));if(t)for(let r=0,a=t.length;r<a;r++){let l=t[r],o=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)gi.fromBufferAttribute(l,c),o&&(hr.fromBufferAttribute(e,c),gi.add(hr)),i=Math.max(i,n.distanceToSquared(gi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new je(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],o=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)l[R]=new B,o[R]=new B;let h=new B,f=new B,u=new B,p=new Le,g=new Le,v=new Le,m=new B,d=new B;function _(R,C,L){c[R]=c[C]=c[L]=1,h.fromBufferAttribute(n,R),f.fromBufferAttribute(n,C),u.fromBufferAttribute(n,L),p.fromBufferAttribute(r,R),g.fromBufferAttribute(r,C),v.fromBufferAttribute(r,L),f.sub(h),u.sub(h),g.sub(p),v.sub(p);let E=1/(g.x*v.y-v.x*g.y);isFinite(E)&&(m.copy(f).multiplyScalar(v.y).addScaledVector(u,-g.y).multiplyScalar(E),d.copy(u).multiplyScalar(g.x).addScaledVector(f,-v.x).multiplyScalar(E),l[R].add(m),l[C].add(m),l[L].add(m),o[R].add(d),o[C].add(d),o[L].add(d))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let R=0,C=M.length;R<C;++R){let L=M[R],E=L.start,I=L.count;for(let N=E,U=Math.min(e.count,E+I);N<U;N+=3)_(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let b=new B,S=new B,y=new B,x=new B;function w(R){y.fromBufferAttribute(i,R),x.copy(y);let C=l[R];b.copy(C),b.sub(y.multiplyScalar(y.dot(C))).normalize(),b.lengthSq()===0&&(Math.abs(x.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(x,b).normalize()),S.crossVectors(x,C);let E=S.dot(o[R])<0?-1:1;a.setXYZW(R,b.x,b.y,b.z,E)}for(let R=0,C=n.count;R<C;++R)c[R]&&w(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new je(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let i=new B,r=new B,a=new B,l=new B,o=new B,c=new B,h=new B,f=new B;if(e)for(let u=0,p=e.count;u<p;u+=3){let g=e.getX(u+0),v=e.getX(u+1),m=e.getX(u+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),f.subVectors(i,r),h.cross(f),l.fromBufferAttribute(n,g),o.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),l.add(h),o.add(h),c.add(h),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)i.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),f.subVectors(i,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)gi.fromBufferAttribute(e,t),gi.normalize(),e.setXYZ(t,gi.x,gi.y,gi.z)}toNonIndexed(){function e(l,o){let c=l.array,h=l.itemSize,f=l.normalized,u=new c.constructor(o.length*h),p=0,g=0;for(let v=0,m=o.length;v<m;v++){l.isInterleavedBufferAttribute?p=o[v]*l.data.stride+l.offset:p=o[v]*h;for(let d=0;d<h;d++)u[g++]=c[p++]}return new je(u,h,f)}if(this.index===null)return Pe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let l in i){let o=i[l],c=e(o,n);t.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let o=[],c=r[l];for(let h=0,f=c.length;h<f;h++){let u=c[h],p=e(u,n);o.push(p)}t.morphAttributes[l]=o}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let c=a[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(e[c]=o[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let o in n){let c=n[o];e.data.attributes[o]=c.toJSON(e.data)}let i={},r=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h.push(p.toJSON(e.data))}h.length>0&&(i[o]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},oi=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=lu,this.updateRanges=[],this.version=0,this.uuid=Ei()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=qf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=qf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function qf(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Ei()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Tn=new B,Fn=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?cc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix4(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyNormalMatrix(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.transformDirection(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){da("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new je(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){da("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):uu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):fu(e,this.data.array)}},vh=new B,gg=new B,xg=new Ve,si=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=vh.subVectors(n,t).cross(gg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(vh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||xg.getNormalMatrix(e),i=this.coplanarPoint(vh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},vg=0,In=class extends yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vg++}),this.uuid=Ei(),this.name="",this.type="Material",this.blending=Ur,this.side=Ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gh,this.blendDst=Vh,this.blendEquation=Vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qo,this.stencilZFail=Qo,this.stencilZPass=Qo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Pe(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Pe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ce().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new si().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Le().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Le().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Wi=new B,_h=new B,Io=new B,Po=new B,Fs=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wi.copy(this.origin).addScaledVector(this.direction,t),Wi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){_h.copy(e).add(t).multiplyScalar(.5),Io.copy(t).sub(e).normalize(),Po.copy(this.origin).sub(_h);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Io),l=Po.dot(this.direction),o=-Po.dot(Io),c=Po.lengthSq(),h=Math.abs(1-a*a),f,u,p,g;if(h>0)if(f=a*o-l,u=a*l-o,g=r*h,f>=0)if(u>=-g)if(u<=g){let v=1/h;f*=v,u*=v,p=f*(f+a*u+2*l)+u*(a*f+u+2*o)+c}else u=r,f=Math.max(0,-(a*u+l)),p=-f*f+u*(u+2*o)+c;else u=-r,f=Math.max(0,-(a*u+l)),p=-f*f+u*(u+2*o)+c;else u<=-g?(f=Math.max(0,-(-a*r+l)),u=f>0?-r:Math.min(Math.max(-r,-o),r),p=-f*f+u*(u+2*o)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-o),r),p=u*(u+2*o)+c):(f=Math.max(0,-(a*r+l)),u=f>0?r:Math.min(Math.max(-r,-o),r),p=-f*f+u*(u+2*o)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+l)),p=-f*f+u*(u+2*o)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(_h).addScaledVector(Io,u),p}intersectSphere(e,t){if(e.radius<0)return null;Wi.subVectors(e.center,this.origin);let n=Wi.dot(this.direction),i=Wi.dot(Wi)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),l=n-a,o=n+a;return o<0?null:l<0?this.at(o,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,l,o,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,i=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,i=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),f>=0?(l=(e.min.z-u.z)*f,o=(e.max.z-u.z)*f):(l=(e.max.z-u.z)*f,o=(e.min.z-u.z)*f),n>o||l>i)||((l>n||n!==n)&&(n=l),(o<i||i!==i)&&(i=o),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Wi)!==null}intersectTriangle(e,t,n,i,r){let a=this.origin,l=this.direction,o=l.x,c=l.y,h=l.z,f=e.x-a.x,u=e.y-a.y,p=e.z-a.z,g=t.x-a.x,v=t.y-a.y,m=t.z-a.z,d=n.x-a.x,_=n.y-a.y,M=n.z-a.z,b=Math.abs(o),S=Math.abs(c),y=Math.abs(h),x,w,R,C,L,E,I,N,U,k,F,G;if(b>=S&&b>=y?(R=o,E=f,U=g,G=d,o>=0?(x=c,w=h,C=u,L=p,I=v,N=m,k=_,F=M):(x=h,w=c,C=p,L=u,I=m,N=v,k=M,F=_)):S>=y?(R=c,E=u,U=v,G=_,c>=0?(x=h,w=o,C=p,L=f,I=m,N=g,k=M,F=d):(x=o,w=h,C=f,L=p,I=g,N=m,k=d,F=M)):(R=h,E=p,U=m,G=M,h>=0?(x=o,w=c,C=f,L=u,I=g,N=v,k=d,F=_):(x=c,w=o,C=u,L=f,I=v,N=g,k=_,F=d)),R===0)return null;let O=x/R,H=w/R,Q=1/R,te=C-O*E,oe=L-H*E,Y=I-O*U,ae=N-H*U,ne=k-O*G,xe=F-H*G,ue=ne*ae-xe*Y,De=te*xe-oe*ne,vt=Y*oe-ae*te;if(i){if(ue<0||De<0||vt<0)return null}else if((ue<0||De<0||vt<0)&&(ue>0||De>0||vt>0))return null;let be=ue+De+vt;if(be===0)return null;let nt=Q*(ue*E+De*U+vt*G);return(be>0?nt<0:nt>0)?null:this.at(nt/be,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mi=class extends In{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=Hh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Yf=new Be,Is=new Fs,Lo=new Cn,$f=new B,No=new B,Do=new B,Uo=new B,Kf=new B,Zf=new B,Jf=new B,Fo=new Le,Oo=new Le,Bo=new Le,yh=new st,zo=new st,jf=new B,ko=new B,$e=class extends Ft{constructor(e=new ht,t=new Mi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let l=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,r=i.attributes[e],a=i.morphAttributes[e],l=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(a&&o){zo.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=o[c];f!==0&&(yh.fromBufferAttribute(a[c],t),l?zo.addScaledVector(yh,f):zo.addScaledVector(yh.sub(n),f))}n.add(zo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Lo.copy(n.boundingSphere),Lo.applyMatrix4(r),Is.copy(e.ray).recast(e.near),!(Lo.containsPoint(Is.origin)===!1&&(Is.intersectSphere(Lo,$f)===null||Is.origin.distanceToSquared($f)>(e.far-e.near)**2))&&(Yf.copy(r).invert(),Is.copy(e.ray).applyMatrix4(Yf),!(n.boundingBox!==null&&Is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Is)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(l!==null)if(Array.isArray(a))for(let g=0,v=u.length;g<v;g++){let m=u[g],d=a[m.materialIndex],_=Math.max(m.start,p.start),M=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let b=_,S=M;b<S;b+=3){let y=l.getX(b),x=l.getX(b+1),w=l.getX(b+2);i=Go(this,d,e,n,c,h,f,y,x,w),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){let _=l.getX(m),M=l.getX(m+1),b=l.getX(m+2);i=Go(this,a,e,n,c,h,f,_,M,b),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(o!==void 0)if(Array.isArray(a))for(let g=0,v=u.length;g<v;g++){let m=u[g],d=a[m.materialIndex],_=Math.max(m.start,p.start),M=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let b=_,S=M;b<S;b+=3){let y=b,x=b+1,w=b+2;i=Go(this,d,e,n,c,h,f,y,x,w),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){let _=m,M=m+1,b=m+2;i=Go(this,a,e,n,c,h,f,_,M,b),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function _g(s,e,t,n,i,r,a,l){let o;if(e.side===ln?o=n.intersectTriangle(a,r,i,!0,l):o=n.intersectTriangle(i,r,a,e.side===Ti,l),o===null)return null;ko.copy(l),ko.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(ko);return c<t.near||c>t.far?null:{distance:c,point:ko.clone(),object:s}}function Go(s,e,t,n,i,r,a,l,o,c){s.getVertexAttribute("position",l,No),s.getVertexAttribute("position",o,Do),s.getVertexAttribute("position",c,Uo);let h=_g(s,e,t,n,No,Do,Uo,jf);if(h){let f=new B;ga.getBarycoord(jf,No,Do,Uo,f),i&&(s.getVertexAttribute("uv",l,Fo),s.getVertexAttribute("uv",o,Oo),s.getVertexAttribute("uv",c,Bo),h.uv=new Le().addScaledVector(Fo,f.x).addScaledVector(Oo,f.y).addScaledVector(Bo,f.z)),r&&(s.getVertexAttribute("uv1",l,Fo),s.getVertexAttribute("uv1",o,Oo),s.getVertexAttribute("uv1",c,Bo),h.uv1=new Le().addScaledVector(Fo,f.x).addScaledVector(Oo,f.y).addScaledVector(Bo,f.z)),a&&(s.getVertexAttribute("normal",l,Kf),s.getVertexAttribute("normal",o,Zf),s.getVertexAttribute("normal",c,Jf),h.normal=new B().addScaledVector(Kf,f.x).addScaledVector(Zf,f.y).addScaledVector(Jf,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:l,b:o,c,normal:new B,materialIndex:0};ga.getNormal(No,Do,Uo,u.normal),h.face=u,h.barycoord=f}return h}var sa=new st,Qf=new st,ed=new st,td=new st,ra=new st,Vo=new B,Mh=new Cn,nd=new Be,bh=new Fs,xa=class extends $e{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ah,this.bindMatrix=new Be,this.bindMatrixInverse=new Be,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Un),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Vo),this.boundingBox.expandByPoint(Vo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Cn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Vo),this.boundingSphere.expandByPoint(Vo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mh.copy(this.boundingSphere),Mh.applyMatrix4(i),e.ray.intersectsSphere(Mh)!==!1&&(nd.copy(i).invert(),bh.copy(e.ray).applyMatrix4(nd),!(this.boundingBox!==null&&bh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,bh)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(ra.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,ra),n.x=ra.x,n.y=ra.y,n.z=ra.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new st,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ah?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Hd?this.bindMatrixInverse.copy(this.bindMatrix).invert():Pe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Qf.fromBufferAttribute(i.attributes.skinIndex,e),ed.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(sa.copy(t),t.set(0,0,0,0)):(sa.set(t.x,t.y,t.z,1),t.set(0,0,0)),sa.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=ed.getComponent(r);if(a!==0){let l=Qf.getComponent(r);td.copy(sa).applyMatrix4(n.boneInverses[l]).applyMatrix4(n.bones[l].matrixWorld),t.addScaledVector(td,a)}}return t.isVector4&&(t.w=sa.w),t.applyMatrix4(this.bindMatrixInverse)}},Tr=class extends Ft{constructor(){super(),this.isBone=!0,this.type="Bone"}},bi=class extends Wt{constructor(e=null,t=1,n=1,i,r,a,l,o,c=At,h=At,f,u){super(null,a,l,o,c,h,i,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},id=new Be,yg=new Be,va=class s{constructor(e=[],t=[]){this.uuid=Ei(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Pe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Be)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Be;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let l=e[r]?e[r].matrixWorld:yg;id.multiplyMatrices(l,t[r]),id.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new bi(t,e,e,an,vn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(Pe("Skeleton: No bone found with UUID:",r),a=new Tr),this.bones.push(a),this.boneInverses.push(new Be().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let l=n[i];e.boneInverses.push(l.toArray())}return e}},gn=class extends je{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ur=new Be,sd=new Be,Ho=[],rd=new Un,Mg=new Be,aa=new $e,oa=new Cn,Ki=class extends $e{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Mg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Un),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ur),rd.copy(e.boundingBox).applyMatrix4(ur),this.boundingBox.union(rd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Cn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ur),oa.copy(e.boundingSphere).applyMatrix4(ur),this.boundingSphere.union(oa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let l=0;l<n.length;l++)n[l]=i[a+l]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(aa.geometry=this.geometry,aa.material=this.material,aa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oa.copy(this.boundingSphere),oa.applyMatrix4(n),e.ray.intersectsSphere(oa)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ur),sd.multiplyMatrices(n,ur),aa.matrixWorld=sd,aa.raycast(e,Ho);for(let a=0,l=Ho.length;a<l;a++){let o=Ho[a];o.instanceId=r,o.object=this,t.push(o)}Ho.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new gn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new bi(new Float32Array(i*this.count),i,this.count,Rl,vn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let l=this.geometry.morphTargetsRelative?1:1-a,o=i*e;return r[o]=l,r.set(n,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ps=new Cn,bg=new Le(.5,.5),Wo=new B,ms=class{constructor(e=new si,t=new si,n=new si,i=new si,r=new si,a=new si){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(i),l[4].copy(r),l[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Xn,n=!1){let i=this.planes,r=e.elements,a=r[0],l=r[1],o=r[2],c=r[3],h=r[4],f=r[5],u=r[6],p=r[7],g=r[8],v=r[9],m=r[10],d=r[11],_=r[12],M=r[13],b=r[14],S=r[15];if(i[0].setComponents(c-a,p-h,d-g,S-_).normalize(),i[1].setComponents(c+a,p+h,d+g,S+_).normalize(),i[2].setComponents(c+l,p+f,d+v,S+M).normalize(),i[3].setComponents(c-l,p-f,d-v,S-M).normalize(),n)i[4].setComponents(o,u,m,b).normalize(),i[5].setComponents(c-o,p-u,d-m,S-b).normalize();else if(i[4].setComponents(c-o,p-u,d-m,S-b).normalize(),t===Xn)i[5].setComponents(c+o,p+u,d+m,S+b).normalize();else if(t===vr)i[5].setComponents(o,u,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ps.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ps.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ps)}intersectsSprite(e){Ps.center.set(0,0,0);let t=bg.distanceTo(e.center);return Ps.radius=.7071067811865476+t,Ps.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ps)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Wo.x=i.normal.x>0?e.max.x:e.min.x,Wo.y=i.normal.y>0?e.max.y:e.min.y,Wo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Wo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ad=new Be,hl=class s{constructor(){this.coordinateSystem=Xn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];ad.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new ms),n[i].setFromProjectionMatrix(ad,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new ms),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var Ar=class extends In{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ul=new B,fl=new B,od=new Be,la=new Fs,Xo=new Cn,Sh=new B,ld=new B,Os=class extends Ft{constructor(e=new ht,t=new Ar){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)ul.fromBufferAttribute(t,i-1),fl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=ul.distanceTo(fl);e.setAttribute("lineDistance",new We(n,1))}else Pe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xo.copy(n.boundingSphere),Xo.applyMatrix4(i),Xo.radius+=r,e.ray.intersectsSphere(Xo)===!1)return;od.copy(i).invert(),la.copy(e.ray).applyMatrix4(od);let l=r/i.getMaxScaleOnAxis(),o=l*l,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=p,m=g-1;v<m;v+=c){let d=h.getX(v),_=h.getX(v+1),M=qo(this,e,la,o,d,_,v);M&&t.push(M)}if(this.isLineLoop){let v=h.getX(g-1),m=h.getX(p),d=qo(this,e,la,o,v,m,g-1);d&&t.push(d)}}else{let p=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let v=p,m=g-1;v<m;v+=c){let d=qo(this,e,la,o,v,v+1,v);d&&t.push(d)}if(this.isLineLoop){let v=qo(this,e,la,o,g-1,p,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let l=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function qo(s,e,t,n,i,r,a){let l=s.geometry.attributes.position;if(ul.fromBufferAttribute(l,i),fl.fromBufferAttribute(l,r),t.distanceSqToSegment(ul,fl,Sh,ld)>n)return;Sh.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Sh);if(!(c<e.near||c>e.far))return{distance:c,point:ld.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var cd=new B,hd=new B,_a=class extends Os{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)cd.fromBufferAttribute(t,i),hd.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+cd.distanceTo(hd);e.setAttribute("lineDistance",new We(n,1))}else Pe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ya=class extends Os{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Er=class extends In{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ud=new Be,Ph=new Fs,Yo=new Cn,$o=new B,Ma=class extends Ft{constructor(e=new ht,t=new Er){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yo.copy(n.boundingSphere),Yo.applyMatrix4(i),Yo.radius+=r,e.ray.intersectsSphere(Yo)===!1)return;ud.copy(i).invert(),Ph.copy(e.ray).applyMatrix4(ud);let l=r/i.getMaxScaleOnAxis(),o=l*l,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=u,v=p;g<v;g++){let m=c.getX(g);$o.fromBufferAttribute(f,m),fd($o,m,o,i,e,t,this)}}else{let u=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let g=u,v=p;g<v;g++)$o.fromBufferAttribute(f,g),fd($o,g,o,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let l=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function fd(s,e,t,n,i,r,a){let l=Ph.distanceSqToPoint(s);if(l<t){let o=new B;Ph.closestPointToPoint(s,o),o.applyMatrix4(n);let c=i.ray.origin.distanceTo(o);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:o,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ba=class extends Wt{constructor(e=[],t=ns,n,i,r,a,l,o,c,h){super(e,t,n,i,r,a,l,o,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Bs=class extends Wt{constructor(e,t,n,i,r,a,l,o,c){super(e,t,n,i,r,a,l,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var li=class extends Wt{constructor(e,t,n=On,i,r,a,l=At,o=At,c,h=_i,f=1){if(h!==_i&&h!==Ai)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,i,r,a,l,o,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Mr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Sa=class extends li{constructor(e,t=On,n=ns,i,r,a=At,l=At,o,c=_i){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,i,r,a,l,o,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},wa=class extends Wt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},xn=class s extends ht{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let l=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let o=[],c=[],h=[],f=[],u=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(o),this.setAttribute("position",new We(c,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(f,2));function g(v,m,d,_,M,b,S,y,x,w,R){let C=b/x,L=S/w,E=b/2,I=S/2,N=y/2,U=x+1,k=w+1,F=0,G=0,O=new B;for(let H=0;H<k;H++){let Q=H*L-I;for(let te=0;te<U;te++){let oe=te*C-E;O[v]=oe*_,O[m]=Q*M,O[d]=N,c.push(O.x,O.y,O.z),O[v]=0,O[m]=0,O[d]=y>0?1:-1,h.push(O.x,O.y,O.z),f.push(te/x),f.push(1-H/w),F+=1}}for(let H=0;H<w;H++)for(let Q=0;Q<x;Q++){let te=u+Q+U*H,oe=u+Q+U*(H+1),Y=u+(Q+1)+U*(H+1),ae=u+(Q+1)+U*H;o.push(te,oe,ae),o.push(oe,Y,ae),G+=6}l.addGroup(p,G,R),p+=G,u+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ta=class s extends ht{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],l=[],o=[],c=new B,h=new Le;a.push(0,0,0),l.push(0,0,1),o.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let p=n+f/t*i;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),l.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,o.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new We(a,3)),this.setAttribute("normal",new We(l,3)),this.setAttribute("uv",new We(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},bt=class s extends ht{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:o};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],f=[],u=[],p=[],g=0,v=[],m=n/2,d=0;_(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new We(f,3)),this.setAttribute("normal",new We(u,3)),this.setAttribute("uv",new We(p,2));function _(){let b=new B,S=new B,y=0,x=(t-e)/n;for(let w=0;w<=r;w++){let R=[],C=w/r,L=C*(t-e)+e;for(let E=0;E<=i;E++){let I=E/i,N=I*o+l,U=Math.sin(N),k=Math.cos(N);S.x=L*U,S.y=-C*n+m,S.z=L*k,f.push(S.x,S.y,S.z),b.set(U,x,k).normalize(),u.push(b.x,b.y,b.z),p.push(I,1-C),R.push(g++)}v.push(R)}for(let w=0;w<i;w++)for(let R=0;R<r;R++){let C=v[R][w],L=v[R+1][w],E=v[R+1][w+1],I=v[R][w+1];(e>0||R!==0)&&(h.push(C,L,I),y+=3),(t>0||R!==r-1)&&(h.push(L,E,I),y+=3)}c.addGroup(d,y,0),d+=y}function M(b){let S=g,y=new Le,x=new B,w=0,R=b===!0?e:t,C=b===!0?1:-1;for(let E=1;E<=i;E++)f.push(0,m*C,0),u.push(0,C,0),p.push(.5,.5),g++;let L=g;for(let E=0;E<=i;E++){let N=E/i*o+l,U=Math.cos(N),k=Math.sin(N);x.x=R*k,x.y=m*C,x.z=R*U,f.push(x.x,x.y,x.z),u.push(0,C,0),y.x=U*.5+.5,y.y=k*.5*C+.5,p.push(y.x,y.y),g++}for(let E=0;E<i;E++){let I=S+E,N=L+E;b===!0?h.push(N,N+1,I):h.push(N+1,N,I),w+=3}c.addGroup(d,w,b===!0?1:2),d+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Aa=class s extends bt{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,l=Math.PI*2){super(0,e,t,n,i,r,a,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:l}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ci=class s extends ht{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,l=Math.floor(n),o=Math.floor(i),c=l+1,h=o+1,f=e/l,u=t/o,p=[],g=[],v=[],m=[];for(let d=0;d<h;d++){let _=d*u-a;for(let M=0;M<c;M++){let b=M*f-r;g.push(b,-_,0),v.push(0,0,1),m.push(M/l),m.push(1-d/o)}}for(let d=0;d<o;d++)for(let _=0;_<l;_++){let M=_+c*d,b=_+c*(d+1),S=_+1+c*(d+1),y=_+1+c*d;p.push(M,b,y),p.push(b,S,y)}this.setIndex(p),this.setAttribute("position",new We(g,3)),this.setAttribute("normal",new We(v,3)),this.setAttribute("uv",new We(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var Zi=class s extends ht{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(a+l,Math.PI),c=0,h=[],f=new B,u=new B,p=[],g=[],v=[],m=[];for(let d=0;d<=n;d++){let _=[],M=d/n,b=a+M*l,S=e*Math.cos(b),y=Math.sqrt(e*e-S*S),x=0;d===0&&a===0?x=.5/t:d===n&&o===Math.PI&&(x=-.5/t);for(let w=0;w<=t;w++){let R=w/t,C=i+R*r;f.x=-y*Math.cos(C),f.y=S,f.z=y*Math.sin(C),g.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),m.push(R+x,1-M),_.push(c++)}h.push(_)}for(let d=0;d<n;d++)for(let _=0;_<t;_++){let M=h[d][_+1],b=h[d][_],S=h[d+1][_],y=h[d+1][_+1];(d!==0||a>0)&&p.push(M,b,y),(d!==n-1||o<Math.PI)&&p.push(b,S,y)}this.setIndex(p),this.setAttribute("position",new We(g,3)),this.setAttribute("normal",new We(v,3)),this.setAttribute("uv",new We(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Xs(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(dd(i))i.isRenderTargetTexture?(Pe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(dd(i[0])){let r=[];for(let a=0,l=i.length;a<l;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function _n(s){let e={};for(let t=0;t<s.length;t++){let n=Xs(s[t]);for(let i in n)e[i]=n[i]}return e}function dd(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Sg(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function du(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}var sp={clone:Xs,merge:_n},wg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rn=class extends In{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wg,this.fragmentShader=Tg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xs(e.uniforms),this.uniformsGroups=Sg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Ce().setHex(i.value);break;case"v2":this.uniforms[n].value=new Le().fromArray(i.value);break;case"v3":this.uniforms[n].value=new B().fromArray(i.value);break;case"v4":this.uniforms[n].value=new st().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Ve().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Be().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},dl=class extends rn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},dt=class extends In{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lc,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},kt=class extends dt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Le(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return et(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return qn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){qn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Rr=class extends In{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},pl=class extends In{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ps(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function ca(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function Ag(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function pd(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let l=t[r]*e;for(let o=0;o!==e;++o)i[a++]=s[l+o]}return i}function Eg(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}var Si=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<i)){for(let l=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=i,i=t[++n],e<i)break t}a=t.length;break n}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let o=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let l=n+a>>>1;e<t[l]?a=l:n=l+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ml=class extends Si{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rh,endingEnd:Rh}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,l=i[r],o=i[a];if(l===void 0)switch(this.getSettings_().endingStart){case Ch:r=e,l=2*t-n;break;case Ih:r=i.length-2,l=t+i[r]-i[r+1];break;default:r=e,l=n}if(o===void 0)switch(this.getSettings_().endingEnd){case Ch:a=e,o=2*n-t;break;case Ih:a=1,o=n+i[1]-i[0];break;default:a=e-1,o=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(o-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(n-t)/(i-t),v=g*g,m=v*g,d=-u*m+2*u*v-u*g,_=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*g+1,M=(-1-p)*m+(1.5+p)*v+.5*g,b=p*m-p*v;for(let S=0;S!==l;++S)r[S]=d*a[h+S]+_*a[c+S]+M*a[o+S]+b*a[f+S];return r}},gl=class extends Si{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=(n-t)/(i-t),f=1-h;for(let u=0;u!==l;++u)r[u]=a[c+u]*f+a[o+u]*h;return r}},xl=class extends Si{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},vl=class extends Si{interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(n-t)/(i-t),v=1-g;for(let m=0;m!==l;++m)r[m]=a[c+m]*v+a[o+m]*g;return r}let u=l*2,p=e-1;for(let g=0;g!==l;++g){let v=a[c+g],m=a[o+g],d=p*u+g*2,_=f[d],M=f[d+1],b=e*u+g*2,S=h[b],y=h[b+1],x=Cg(n,t,_,S,i);r[g]=rp(x,v,M,y,m)}return r}};function rp(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function Rg(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function Cg(s,e,t,n,i){let r=(s-e)/(i-e);for(let a=0;a<8;a++){let l=rp(r,e,t,n,i)-s;if(Math.abs(l)<1e-10)break;let o=Rg(r,e,t,n,i);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-l/o))}return r}var Pn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ps(t,this.TimeBufferType),this.values=ps(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ps(e.times,Array),values:ps(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),ca(e.settings)&&(n.settings={inTangents:ps(e.settings.inTangents,Array),outTangents:ps(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new xl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new vl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ls:t=this.InterpolantFactoryMethodDiscrete;break;case Ns:t=this.InterpolantFactoryMethodLinear;break;case jo:t=this.InterpolantFactoryMethodSmooth;break;case Eh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Pe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ls;case this.InterpolantFactoryMethodLinear:return Ns;case this.InterpolantFactoryMethodSmooth:return jo;case this.InterpolantFactoryMethodBezier:return Eh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;ca(this.settings)&&(md(this.settings.inTangents,e),md(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;ca(this.settings)&&(gd(this.settings.inTangents,e),gd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Oe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Oe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==r;l++){let o=n[l];if(typeof o=="number"&&isNaN(o)){Oe("KeyframeTrack: Time is not a valid number.",this,l,o),e=!1;break}if(a!==null&&a>o){Oe("KeyframeTrack: Out of order keys.",this,l,o,a),e=!1;break}a=o}if(i!==void 0&&km(i))for(let l=0,o=i.length;l!==o;++l){let c=i[l];if(isNaN(c)){Oe("KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===jo,r=e.length-1,a=1;for(let l=1;l<r;++l){let o=!1,c=e[l],h=e[l+1];if(c!==h&&(l!==1||c!==e[0]))if(i)o=!0;else{let f=l*n,u=f-n,p=f+n;for(let g=0;g!==n;++g){let v=t[f+g];if(v!==t[u+g]||v!==t[p+g]){o=!0;break}}}if(o){if(l!==a){e[a]=e[l];let f=l*n,u=a*n;for(let p=0;p!==n;++p)t[u+p]=t[f+p]}++a}}if(r>0){e[a]=e[r];for(let l=r*n,o=a*n,c=0;c!==n;++c)t[o+c]=t[l+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,ca(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function md(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function gd(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=Ns;var Ji=class extends Pn{constructor(e,t,n){super(e,t,n)}};Ji.prototype.ValueTypeName="bool";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Ls;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Ea=class extends Pn{constructor(e,t,n,i){super(e,t,n,i)}};Ea.prototype.ValueTypeName="color";var ji=class extends Pn{constructor(e,t,n,i){super(e,t,n,i)}};ji.prototype.ValueTypeName="number";var _l=class extends Si{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(n-t)/(i-t),c=e*l;for(let h=c+l;c!==h;c+=4)ft.slerpFlat(r,0,a,c-l,a,c,o);return r}},Qi=class extends Pn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new _l(this.times,this.values,this.getValueSize(),e)}};Qi.prototype.ValueTypeName="quaternion";Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var es=class extends Pn{constructor(e,t,n){super(e,t,n)}};es.prototype.ValueTypeName="string";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=Ls;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends Pn{constructor(e,t,n,i){super(e,t,n,i)}};gs.prototype.ValueTypeName="vector";var Ra=class{constructor(e="",t=-1,n=[],i=Wd){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Ei(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,l=n.length;a!==l;++a)t.push(Pg(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Pn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let l=0;l<r;l++){let o=[],c=[];o.push((l+r-1)%r,l,(l+1)%r),c.push(0,1,0);let h=Ag(o);o=pd(o,1,h),c=pd(c,1,h),!i&&o[0]===0&&(o.push(r),c.push(c[0])),a.push(new ji(".morphTargetInfluences["+t[l].name+"]",o,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let l=0,o=e.length;l<o;l++){let c=e[l],h=c.name.match(r);if(h&&h.length>1){let f=h[1],u=i[f];u||(i[f]=u=[]),u.push(c)}}let a=[];for(let l in i)a.push(this.CreateFromMorphTargetSequence(l,i[l],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Ig(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ji;case"vector":case"vector2":case"vector3":case"vector4":return gs;case"color":return Ea;case"quaternion":return Qi;case"bool":case"boolean":return Ji;case"string":return es}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Pg(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Ig(s.type);if(s.times===void 0){let n=[],i=[];Eg(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),ca(s.settings)&&(t.settings={inTangents:ps(s.settings.inTangents,Float32Array),outTangents:ps(s.settings.outTangents,Float32Array)}),t}var vi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(xd(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!xd(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function xd(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var yl=class{constructor(e,t,n){let i=this,r=!1,a=0,l=0,o,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,l),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,l),a===l&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],g=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ap=new yl,wi=class{constructor(e){this.manager=e!==void 0?e:ap,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};wi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xi={},Lh=class extends Error{constructor(e,t){super(e),this.response=t}},Cr=class extends wi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=vi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Xi[e]!==void 0){Xi[e].push({onLoad:t,onProgress:n,onError:i});return}Xi[e]=[],Xi[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),l=this.mimeType,o=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Pe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Xi[e],f=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=u?parseInt(u):0,g=p!==0,v=0,m=new ReadableStream({start(d){_();function _(){f.read().then(({done:M,value:b})=>{if(M)d.close();else{v+=b.byteLength;let S=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:p});for(let y=0,x=h.length;y<x;y++){let w=h[y];w.onProgress&&w.onProgress(S)}d.enqueue(b),_()}},M=>{d.error(M)})}}});return new Response(m)}else throw new Lh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(o){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,l));case"json":return c.json();default:if(l==="")return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(l),u=f&&f[1]?f[1].toLowerCase():void 0,p=new TextDecoder(u);return c.arrayBuffer().then(g=>p.decode(g))}}}).then(c=>{vi.add(`file:${e}`,c);let h=Xi[e];delete Xi[e];for(let f=0,u=h.length;f<u;f++){let p=h[f];p.onLoad&&p.onLoad(c)}}).catch(c=>{let h=Xi[e];if(h===void 0)throw this.manager.itemError(e),c;delete Xi[e];for(let f=0,u=h.length;f<u;f++){let p=h[f];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var fr=new WeakMap,Ml=class extends wi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=vi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=fr.get(a);f===void 0&&(f=[],fr.set(a,f)),f.push({onLoad:t,onError:i})}return a}let l=_r("img");function o(){h(),t&&t(this);let f=fr.get(this)||[];for(let u=0;u<f.length;u++){let p=f[u];p.onLoad&&p.onLoad(this)}fr.delete(this),r.manager.itemEnd(e)}function c(f){h(),i&&i(f),vi.remove(`image:${e}`);let u=fr.get(this)||[];for(let p=0;p<u.length;p++){let g=u[p];g.onError&&g.onError(f)}fr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){l.removeEventListener("load",o,!1),l.removeEventListener("error",c,!1)}return l.addEventListener("load",o,!1),l.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),vi.add(`image:${e}`,l),r.manager.itemStart(e),l.fetchPriority=this.priority,l.src=e,l}};var Ca=class extends wi{constructor(e){super(e)}load(e,t,n,i){let r=new Wt,a=new Ml(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(l){r.image=l,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Ir=class extends Ft{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var wh=new Be,vd=new B,_d=new B,Pr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Le(512,512),this.mapType=Ln,this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ms,this._frameExtents=new Le(1,1),this._viewportCount=1,this._viewports=[new st(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;vd.setFromMatrixPosition(e.matrixWorld),t.position.copy(vd),_d.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_d),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){wh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(wh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,l=i?i.w/r.y:1,o=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===vr||e.reversedDepth?t.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),t.multiply(wh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ko=new B,Zo=new ft,xi=new B,Ia=class extends Ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ko,Zo,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ko,Zo,xi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Ko,Zo,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ko,Zo,xi.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},ds=new B,yd=new Le,Md=new Le,Ht=class extends Ia{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ds*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ha*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ds*2*Math.atan(Math.tan(ha*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ds.x,ds.y).multiplyScalar(-e/ds.z),ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ds.x,ds.y).multiplyScalar(-e/ds.z)}getViewSize(e,t){return this.getViewBounds(e,yd,Md),t.subVectors(Md,yd)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ha*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/o,t-=a.offsetY*n/c,i*=a.width/o,n*=a.height/c}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Nh=class extends Pr{constructor(){super(new Ht(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ds*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Pa=class extends Ir{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.target=new Ft,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Nh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Dh=class extends Pr{constructor(){super(new Ht(90,1,.5,500)),this.isPointLightShadow=!0}},La=class extends Ir{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Dh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},hi=class extends Ia{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,l=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=h*this.view.offsetY,o=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Uh=class extends Pr{constructor(){super(new hi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zs=class extends Ir{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.target=new Ft,this.shadow=new Uh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ts=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Na=class extends ht{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Th=new WeakMap,Da=class extends wi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Pe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Pe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=vi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Th.has(a)===!0?(i&&i(Th.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let l={};l.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",l.headers=this.requestHeader,l.priority=this.priority,l.cache=this.cache,l.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let o=fetch(e,l).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return vi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Th.set(o,c),vi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});vi.add(`image-bitmap:${e}`,o),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var dr=-90,pr=1,Lr=class extends Ft{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ht(dr,pr,e,t);i.layers=this.layers,this.add(i);let r=new Ht(dr,pr,e,t);r.layers=this.layers,this.add(r);let a=new Ht(dr,pr,e,t);a.layers=this.layers,this.add(a);let l=new Ht(dr,pr,e,t);l.layers=this.layers,this.add(l);let o=new Ht(dr,pr,e,t);o.layers=this.layers,this.add(o);let c=new Ht(dr,pr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,l,o]=t;for(let c of t)this.remove(c);if(e===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===vr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},bl=class extends Ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var pu="\\[\\]\\.:\\/",Lg=new RegExp("["+pu+"]","g"),mu="[^"+pu+"]",Ng="[^"+pu.replace("\\.","")+"]",Dg=/((?:WC+[\/:])*)/.source.replace("WC",mu),Ug=/(WCOD+)?/.source.replace("WCOD",Ng),Fg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mu),Og=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mu),Bg=new RegExp("^"+Dg+Ug+Fg+Og+"$"),zg=["material","materials","bones","map"],Jo=["__proto__","constructor","prototype"],Fh=class{constructor(e,t,n){let i=n||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Lg,"")}static parseTrackName(e){let t=Bg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);zg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===t||l.uuid===t)return l;let o=n(l.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Pe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Jo.includes(n)||Jo.includes(t.objectIndex)||Jo.includes(i)||Jo.includes(r)){Oe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Oe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Oe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Oe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Oe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Oe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;Oe("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Oe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yt.Composite=Fh;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fM=new Float32Array(1);var Oh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};var qi=kg();function kg(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let o=0;o<256;++o){let c=o-127;c<-27?(n[o]=0,n[o|256]=32768,i[o]=24,i[o|256]=24):c<-14?(n[o]=1024>>-c-14,n[o|256]=1024>>-c-14|32768,i[o]=-c-1,i[o|256]=-c-1):c<=15?(n[o]=c+15<<10,n[o|256]=c+15<<10|32768,i[o]=13,i[o|256]=13):c<128?(n[o]=31744,n[o|256]=64512,i[o]=24,i[o|256]=24):(n[o]=31744,n[o|256]=64512,i[o]=13,i[o|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),l=new Uint32Array(64);for(let o=1;o<1024;++o){let c=o<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[o]=c|h}for(let o=1024;o<2048;++o)r[o]=939524096+(o-1024<<13);for(let o=1;o<31;++o)a[o]=o<<23;a[31]=1199570944,a[32]=2147483648;for(let o=33;o<63;++o)a[o]=2147483648+(o-32<<23);a[63]=3347054592;for(let o=1;o<64;++o)o!==32&&(l[o]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:l}}function Gg(s){Math.abs(s)>65504&&Pe("DataUtils.toHalfFloat(): Value out of range."),s=et(s,-65504,65504),qi.floatView[0]=s;let e=qi.uint32View[0],t=e>>23&511;return qi.baseTable[t]+((e&8388607)>>qi.shiftTable[t])}function Vg(s){let e=s>>10;return qi.uint32View[0]=qi.mantissaTable[qi.offsetTable[e]+(s&1023)]+qi.exponentTable[e],qi.floatView[0]}var Nr=class{static toHalfFloat(e){return Gg(e)}static fromHalfFloat(e){return Vg(e)}};function gu(s,e,t,n){let i=Hg(n);switch(t){case nu:return s*e;case Rl:return s*e/i.components*i.byteLength;case Cl:return s*e/i.components*i.byteLength;case vs:return s*e*2/i.components*i.byteLength;case Il:return s*e*2/i.components*i.byteLength;case iu:return s*e*3/i.components*i.byteLength;case an:return s*e*4/i.components*i.byteLength;case Pl:return s*e*4/i.components*i.byteLength;case za:case ka:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ga:case Va:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Nl:case Ul:return Math.max(s,16)*Math.max(e,8)/4;case Ll:case Dl:return Math.max(s,8)*Math.max(e,8)/2;case Fl:case Ol:case zl:case kl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Bl:case Ha:case Gl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Vl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Hl:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Wl:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Xl:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case ql:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Yl:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case $l:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Kl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Zl:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Jl:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case jl:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Ql:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case ec:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case tc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case nc:case ic:case sc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case rc:case ac:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Wa:case oc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Hg(s){switch(s){case Ln:case jh:return{byteLength:1,components:1};case Or:case Qh:case Xt:return{byteLength:2,components:1};case Al:case El:return{byteLength:2,components:4};case On:case Tl:case vn:return{byteLength:4,components:1};case eu:case tu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Pe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Rp(){let s=null,e=!1,t=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Xg(s){let e=new WeakMap;function t(o,c){let h=o.array,f=o.usage,u=h.byteLength,p=s.createBuffer();s.bindBuffer(c,p),s.bufferData(c,h,f),o.onUploadCallback();let g;if(h instanceof Float32Array)g=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=s.HALF_FLOAT;else if(h instanceof Uint16Array)g=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=s.SHORT;else if(h instanceof Uint32Array)g=s.UNSIGNED_INT;else if(h instanceof Int32Array)g=s.INT;else if(h instanceof Int8Array)g=s.BYTE;else if(h instanceof Uint8Array)g=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,h){let f=c.array,u=c.updateRanges;if(s.bindBuffer(h,o),u.length===0)s.bufferSubData(h,0,f);else{u.sort(i);let p=0;for(let g=1;g<u.length;g++){let v=u[p],m=u[g];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++p,u[p]=m)}u.length=p+1;for(let g=0,v=u.length;g<v;g++){let m=u[g];s.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o,c){return o.start-c.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(s.deleteBuffer(c.buffer),e.delete(o))}function l(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=e.get(o);if(h===void 0)e.set(o,t(o,c));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,c),h.version=o.version}}return{get:r,remove:a,update:l}}var qg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yg=`#ifdef USE_ALPHAHASH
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
#endif`,$g=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jg=`#ifdef USE_AOMAP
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
#endif`,Qg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,e0=`#ifdef USE_BATCHING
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
#endif`,t0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,n0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,i0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,s0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,r0=`#ifdef USE_IRIDESCENCE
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
#endif`,a0=`#ifdef USE_BUMPMAP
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
#endif`,o0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,l0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,c0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,h0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,u0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,f0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,d0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,p0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,m0=`#define PI 3.141592653589793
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
} // validated`,g0=`vec3 transformedNormal = objectNormal;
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
#endif`,x0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,v0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,y0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,M0="gl_FragColor = linearToOutputTexel( gl_FragColor );",b0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,S0=`#ifdef USE_ENVMAP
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
#endif`,w0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,T0=`#ifdef USE_ENVMAP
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
#endif`,A0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,E0=`#ifdef USE_ENVMAP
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
#endif`,R0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,C0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,I0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,P0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,L0=`#ifdef USE_GRADIENTMAP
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
}`,N0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,D0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,U0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,F0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,O0=`#ifdef USE_ANISOTROPY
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
#endif`,B0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,k0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,G0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,V0=`PhysicalMaterial material;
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
#endif`,H0=`uniform sampler2D dfgLUT;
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
}`,W0=`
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
#endif`,X0=`#if defined( RE_IndirectDiffuse )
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
#endif`,q0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Y0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,$0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,K0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Z0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,J0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,j0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Q0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ex=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tx=`#if defined( USE_POINTS_UV )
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
#endif`,nx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ix=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rx=`#if defined( USE_MORPHCOLORS )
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
#endif`,ax=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ox=`#ifdef USE_MORPHTARGETS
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
#endif`,lx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ux=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,px=`#ifdef USE_NORMALMAP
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
#endif`,mx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_x=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Mx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ax=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ex=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ix=`float getShadowMask() {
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
}`,Px=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lx=`#ifdef USE_SKINNING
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
#endif`,Nx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dx=`#ifdef USE_SKINNING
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
#endif`,Ux=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ox=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zx=`#ifdef USE_TRANSMISSION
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
#endif`,kx=`#ifdef USE_TRANSMISSION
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
#endif`,Gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Xx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qx=`uniform sampler2D t2D;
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
}`,Yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$x=`uniform float backgroundBlurriness;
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
}`,Kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jx=`#include <common>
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
}`,jx=`#if DEPTH_PACKING == 3200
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
}`,Qx=`#define DISTANCE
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
}`,ev=`#define DISTANCE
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
}`,tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iv=`uniform float scale;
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
}`,sv=`uniform vec3 diffuse;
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
}`,rv=`#include <common>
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
}`,av=`uniform vec3 diffuse;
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
}`,ov=`#define LAMBERT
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
}`,lv=`#define LAMBERT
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
}`,cv=`#define MATCAP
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
}`,hv=`#define MATCAP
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
}`,uv=`#define NORMAL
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
}`,fv=`#define NORMAL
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
}`,dv=`#define PHONG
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
}`,pv=`#define PHONG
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
}`,mv=`#define STANDARD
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
}`,gv=`#define STANDARD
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
}`,xv=`#define TOON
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
}`,vv=`#define TOON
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
}`,_v=`uniform float size;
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
}`,yv=`uniform vec3 diffuse;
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
}`,Mv=`#include <common>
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
}`,bv=`uniform vec3 color;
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
}`,Sv=`uniform float rotation;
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
}`,wv=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:qg,alphahash_pars_fragment:Yg,alphamap_fragment:$g,alphamap_pars_fragment:Kg,alphatest_fragment:Zg,alphatest_pars_fragment:Jg,aomap_fragment:jg,aomap_pars_fragment:Qg,batching_pars_vertex:e0,batching_vertex:t0,begin_vertex:n0,beginnormal_vertex:i0,bsdfs:s0,iridescence_fragment:r0,bumpmap_pars_fragment:a0,clipping_planes_fragment:o0,clipping_planes_pars_fragment:l0,clipping_planes_pars_vertex:c0,clipping_planes_vertex:h0,color_fragment:u0,color_pars_fragment:f0,color_pars_vertex:d0,color_vertex:p0,common:m0,defaultnormal_vertex:g0,displacementmap_pars_vertex:x0,displacementmap_vertex:v0,emissivemap_fragment:_0,emissivemap_pars_fragment:y0,colorspace_fragment:M0,colorspace_pars_fragment:b0,envmap_fragment:S0,envmap_common_pars_fragment:w0,envmap_pars_fragment:T0,envmap_pars_vertex:A0,envmap_physical_pars_fragment:O0,envmap_vertex:E0,fog_vertex:R0,fog_pars_vertex:C0,fog_fragment:I0,fog_pars_fragment:P0,gradientmap_pars_fragment:L0,lightmap_pars_fragment:N0,lights_lambert_fragment:D0,lights_lambert_pars_fragment:U0,lights_pars_begin:F0,lights_toon_fragment:B0,lights_toon_pars_fragment:z0,lights_phong_fragment:k0,lights_phong_pars_fragment:G0,lights_physical_fragment:V0,lights_physical_pars_fragment:H0,lights_fragment_begin:W0,lights_fragment_maps:X0,lights_fragment_end:q0,lightprobes_pars_fragment:Y0,logdepthbuf_fragment:$0,logdepthbuf_pars_fragment:K0,logdepthbuf_pars_vertex:Z0,logdepthbuf_vertex:J0,map_fragment:j0,map_pars_fragment:Q0,map_particle_fragment:ex,map_particle_pars_fragment:tx,metalnessmap_fragment:nx,metalnessmap_pars_fragment:ix,morphinstance_vertex:sx,morphcolor_vertex:rx,morphnormal_vertex:ax,morphtarget_pars_vertex:ox,morphtarget_vertex:lx,normal_fragment_begin:cx,normal_fragment_maps:hx,normal_pars_fragment:ux,normal_pars_vertex:fx,normal_vertex:dx,normalmap_pars_fragment:px,clearcoat_normal_fragment_begin:mx,clearcoat_normal_fragment_maps:gx,clearcoat_pars_fragment:xx,iridescence_pars_fragment:vx,opaque_fragment:_x,packing:yx,premultiplied_alpha_fragment:Mx,project_vertex:bx,dithering_fragment:Sx,dithering_pars_fragment:wx,roughnessmap_fragment:Tx,roughnessmap_pars_fragment:Ax,shadowmap_pars_fragment:Ex,shadowmap_pars_vertex:Rx,shadowmap_vertex:Cx,shadowmask_pars_fragment:Ix,skinbase_vertex:Px,skinning_pars_vertex:Lx,skinning_vertex:Nx,skinnormal_vertex:Dx,specularmap_fragment:Ux,specularmap_pars_fragment:Fx,tonemapping_fragment:Ox,tonemapping_pars_fragment:Bx,transmission_fragment:zx,transmission_pars_fragment:kx,uv_pars_fragment:Gx,uv_pars_vertex:Vx,uv_vertex:Hx,worldpos_vertex:Wx,background_vert:Xx,background_frag:qx,backgroundCube_vert:Yx,backgroundCube_frag:$x,cube_vert:Kx,cube_frag:Zx,depth_vert:Jx,depth_frag:jx,distance_vert:Qx,distance_frag:ev,equirect_vert:tv,equirect_frag:nv,linedashed_vert:iv,linedashed_frag:sv,meshbasic_vert:rv,meshbasic_frag:av,meshlambert_vert:ov,meshlambert_frag:lv,meshmatcap_vert:cv,meshmatcap_frag:hv,meshnormal_vert:uv,meshnormal_frag:fv,meshphong_vert:dv,meshphong_frag:pv,meshphysical_vert:mv,meshphysical_frag:gv,meshtoon_vert:xv,meshtoon_frag:vv,points_vert:_v,points_frag:yv,shadow_vert:Mv,shadow_frag:bv,sprite_vert:Sv,sprite_frag:wv},Za=class extends Ut{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new ba(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new xn(5,5,5),r=new rn({name:"CubemapFromEquirect",uniforms:Xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:Gs});r.uniforms.tEquirect.value=t;let a=new $e(i,r),l=t.minFilter;return t.minFilter===cn&&(t.minFilter=Mt),new Lr(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},dc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Lr(1,10,null),this._boxMesh=new $e(new xn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ns||e.mapping===xs?(this._cubemapMaterial===null&&(this._cubemapMaterial=lp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=op(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=op(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function pc(s,e,t){return new Za(s,{minFilter:cn,generateMipmaps:e,type:Xt,colorSpace:En,depthBuffer:t})}function Gr(s,e,t){return new rn({name:s,uniforms:e,vertexShader:Xe.cube_vert,fragmentShader:t,side:ln,blending:Gs,depthTest:!1,depthWrite:!1})}function op(s){return Gr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function lp(s){return Gr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Tv=256,cp=256,Av=512,_u=class{constructor(e){this._cubeMapGenerator=new dc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(Ya(6/r),16),Tv),l=Math.min(2*a,cp),o=2/l,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-o*o/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=pc(a,!1,!1),n.texture.minFilter=Mt);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Ev());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/l),u.sourceSize.value=l,u.radius.value=a>16?Math.ceil(4*h/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===ns||e.mapping===xs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ya(i),cp),Av);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=pc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Ev(){return Gr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Me={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},Ci={basic:{uniforms:_n([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:_n([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Ce(0)},envMapIntensity:{value:1}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:_n([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:_n([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:_n([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new Ce(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:_n([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:_n([Me.points,Me.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:_n([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:_n([Me.common,Me.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:_n([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:_n([Me.sprite,Me.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distance:{uniforms:_n([Me.common,Me.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distance_vert,fragmentShader:Xe.distance_frag},shadow:{uniforms:_n([Me.lights,Me.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};Ci.physical={uniforms:_n([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ve},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};var uc={r:0,b:0,g:0},Rv=new Be,Cp=new Ve;Cp.set(-1,0,0,0,1,0,0,0,1);function Cv(s,e,t,n,i,r){let a=new Ce(0),l=i===!0?0:1,o,c,h=null,f=0,u=null,p=new WeakMap,g=null;function v(S){let y=S.isScene===!0?S.background:null;if(y&&y.isTexture){let x=y.mapping;(x===ns||x===xs||x===Hs||x===Oa)&&S.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=m(S):y=e.get(y)}return y}function m(S){let y=S.background,x=p.get(S);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},p.set(S,x));let w=S.backgroundBlurriness;if(x.texture!==y||x.version!==y.pmremVersion||x.blurriness!==w){let R=y.image;if(!(R&&(y.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;g===null&&(g=new _u(s)),x.renderTarget=g.fromTexture(y,w,x.renderTarget),x.texture!==y&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),y.addEventListener("dispose",x.onTextureDispose),x.texture=y),x.version=y.pmremVersion,x.blurriness=w}return x.renderTarget.texture}function d(S){let y=!1,x=v(S);x===null?M(a,l):x&&x.isColor&&(M(x,1),y=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(S,y){let x=v(y);x&&x.isCubeTexture?(c===void 0&&(c=new $e(new xn(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:Xs(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Rv.makeRotationFromEuler(y.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Cp),c.material.toneMapped=Qe.getTransfer(x.colorSpace)!==gt,(h!==x||f!==x.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,u=s.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(o===void 0&&(o=new $e(new ci(2,2),new rn({name:"BackgroundMaterial",uniforms:Xs(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=x,o.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,o.material.toneMapped=Qe.getTransfer(x.colorSpace)!==gt,x.matrixAutoUpdate===!0&&x.updateMatrix(),o.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||u!==s.toneMapping)&&(o.material.needsUpdate=!0,h=x,f=x.version,u=s.toneMapping),o.layers.enableAll(),S.unshift(o,o.geometry,o.material,0,0,null))}function M(S,y){S.getRGB(uc,du(s)),t.buffers.color.setClear(uc.r,uc.g,uc.b,y,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(S,y=1){a.set(S),l=y,M(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,M(a,l)},render:d,addToRenderList:_,dispose:b}}function Iv(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null),r=i,a=!1;function l(L,E,I,N,U){let k=!1,F=f(L,N,I,E);r!==F&&(r=F,c(r.object)),k=p(L,N,I,U),k&&g(L,N,I,U),U!==null&&e.update(U,s.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,b(L,E,I,N),U!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function o(){return s.createVertexArray()}function c(L){return s.bindVertexArray(L)}function h(L){return s.deleteVertexArray(L)}function f(L,E,I,N){let U=N.wireframe===!0,k=n[E.id];k===void 0&&(k={},n[E.id]=k);let F=L.isInstancedMesh===!0?L.id:0,G=k[F];G===void 0&&(G={},k[F]=G);let O=G[I.id];O===void 0&&(O={},G[I.id]=O);let H=O[U];return H===void 0&&(H=u(o()),O[U]=H),H}function u(L){let E=[],I=[],N=[];for(let U=0;U<t;U++)E[U]=0,I[U]=0,N[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:I,attributeDivisors:N,object:L,attributes:{},index:null}}function p(L,E,I,N){let U=r.attributes,k=E.attributes,F=0,G=I.getAttributes();for(let O in G)if(G[O].location>=0){let Q=U[O],te=k[O];if(te===void 0&&(O==="instanceMatrix"&&L.instanceMatrix&&(te=L.instanceMatrix),O==="instanceColor"&&L.instanceColor&&(te=L.instanceColor)),Q===void 0||Q.attribute!==te||te&&Q.data!==te.data)return!0;F++}return r.attributesNum!==F||r.index!==N}function g(L,E,I,N){let U={},k=E.attributes,F=0,G=I.getAttributes();for(let O in G)if(G[O].location>=0){let Q=k[O];Q===void 0&&(O==="instanceMatrix"&&L.instanceMatrix&&(Q=L.instanceMatrix),O==="instanceColor"&&L.instanceColor&&(Q=L.instanceColor));let te={};te.attribute=Q,Q&&Q.data&&(te.data=Q.data),U[O]=te,F++}r.attributes=U,r.attributesNum=F,r.index=N}function v(){let L=r.newAttributes;for(let E=0,I=L.length;E<I;E++)L[E]=0}function m(L){d(L,0)}function d(L,E){let I=r.newAttributes,N=r.enabledAttributes,U=r.attributeDivisors;I[L]=1,N[L]===0&&(s.enableVertexAttribArray(L),N[L]=1),U[L]!==E&&(s.vertexAttribDivisor(L,E),U[L]=E)}function _(){let L=r.newAttributes,E=r.enabledAttributes;for(let I=0,N=E.length;I<N;I++)E[I]!==L[I]&&(s.disableVertexAttribArray(I),E[I]=0)}function M(L,E,I,N,U,k,F){F===!0?s.vertexAttribIPointer(L,E,I,U,k):s.vertexAttribPointer(L,E,I,N,U,k)}function b(L,E,I,N){v();let U=N.attributes,k=I.getAttributes(),F=E.defaultAttributeValues;for(let G in k){let O=k[G];if(O.location>=0){let H=U[G];if(H===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(H=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(H=L.instanceColor)),H!==void 0){let Q=H.normalized,te=H.itemSize,oe=e.get(H);if(oe===void 0)continue;let Y=oe.buffer,ae=oe.type,ne=oe.bytesPerElement,xe=ae===s.INT||ae===s.UNSIGNED_INT||H.gpuType===Tl;if(H.isInterleavedBufferAttribute){let ue=H.data,De=ue.isInterleavedBuffer===!0?ue.stride:ue.itemSize,vt=H.offset;if(ue.isInstancedInterleavedBuffer||ue.isInstancedBufferAttribute){for(let be=0;be<O.locationSize;be++)d(O.location+be,ue.meshPerAttribute);L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let be=0;be<O.locationSize;be++)m(O.location+be);s.bindBuffer(s.ARRAY_BUFFER,Y);for(let be=0;be<O.locationSize;be++)M(O.location+be,te/O.locationSize,ae,Q,De*ne,(vt+te/O.locationSize*be)*ne,xe)}else{if(H.isInstancedBufferAttribute){for(let ue=0;ue<O.locationSize;ue++)d(O.location+ue,H.meshPerAttribute);L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let ue=0;ue<O.locationSize;ue++)m(O.location+ue);s.bindBuffer(s.ARRAY_BUFFER,Y);for(let ue=0;ue<O.locationSize;ue++)M(O.location+ue,te/O.locationSize,ae,Q,te*ne,te/O.locationSize*ue*ne,xe)}}else if(F!==void 0){let Q=F[G];if(Q!==void 0)switch(Q.length){case 2:s.vertexAttrib2fv(O.location,Q);break;case 3:s.vertexAttrib3fv(O.location,Q);break;case 4:s.vertexAttrib4fv(O.location,Q);break;default:s.vertexAttrib1fv(O.location,Q)}}}}_()}function S(){R();for(let L in n){let E=n[L];for(let I in E){let N=E[I];for(let U in N){let k=N[U];for(let F in k)h(k[F].object),delete k[F];delete N[U]}}delete n[L]}}function y(L){if(n[L.id]===void 0)return;let E=n[L.id];for(let I in E){let N=E[I];for(let U in N){let k=N[U];for(let F in k)h(k[F].object),delete k[F];delete N[U]}}delete n[L.id]}function x(L){for(let E in n){let I=n[E];for(let N in I){let U=I[N];if(U[L.id]===void 0)continue;let k=U[L.id];for(let F in k)h(k[F].object),delete k[F];delete U[L.id]}}}function w(L){for(let E in n){let I=n[E],N=L.isInstancedMesh===!0?L.id:0,U=I[N];if(U!==void 0){for(let k in U){let F=U[k];for(let G in F)h(F[G].object),delete F[G];delete U[k]}delete I[N],Object.keys(I).length===0&&delete n[E]}}}function R(){C(),a=!0,r!==i&&(r=i,c(r.object))}function C(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:l,reset:R,resetDefaultState:C,dispose:S,releaseStatesOfGeometry:y,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function Pv(s,e,t){let n;function i(o){n=o}function r(o,c){s.drawArrays(n,o,c),t.update(c,n,1)}function a(o,c,h){h!==0&&(s.drawArraysInstanced(n,o,c,h),t.update(c,n,h))}function l(o,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];t.update(u,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function Lv(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(x){return!(x!==an&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(x){let w=x===Xt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Ln&&x!==vn&&!w&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function o(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=o(c);h!==c&&(Pe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Pe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Pe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),d=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=s.getParameter(s.MAX_SAMPLES),y=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:b,maxSamples:S,samples:y}}function Nv(s){let e=this,t=null,n=0,i=!1,r=!1,a=new si,l=new Ve,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||n!==0||i;return i=u,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,p){let g=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,d=s.get(f);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{let _=r?0:n,M=_*4,b=d.clippingState||null;o.value=b,b=h(g,u,M,p);for(let S=0;S!==M;++S)b[S]=t[S];d.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){o.value!==t&&(o.value=t,o.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,p,g){let v=f!==null?f.length:0,m=null;if(v!==0){if(m=o.value,g!==!0||m===null){let d=p+v*4,_=u.matrixWorldInverse;l.getNormalMatrix(_),(m===null||m.length<d)&&(m=new Float32Array(d));for(let M=0,b=p;M!==v;++M,b+=4)a.copy(f[M]).applyMatrix4(_,l),a.normal.toArray(m,b),m[b+3]=a.constant}o.value=m,o.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var hp=256,Dv=3,Uv=20,Ip=256,Pp=16,Fv=3,Ov=new B,Bv=new Ce,kr=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new dc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:l=Ov}=r,o=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=o.autoClear,u=o.autoClearColor,p=o.autoClearDepth,g=o.autoClearStencil,v=e.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,v===null&&(e.background=o.getClearColor(Bv));let m=new Lr(n,i,h);return m.position.copy(l),m.update(o,e),o.autoClear=f,o.autoClearColor=u,o.autoClearDepth=p,o.autoClearStencil=g,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(hp,Ya(e))}_fromTexture(e,t){e.mapping===ns||e.mapping===xs?this._setSize(e.image.length===0?hp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=pc(e,!1,!1),n=Math.log2(e)-Dv;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=pc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=zv(),this._integrationMaterial=kv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Pp);for(let a=0;a<=n;a++){let l=s.lodToRoughness(a,n);if(a>n-Fv)r.roughness.value=l,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let o=l>0?Math.log2(t)+.5*Math.log2(6/(Ip*Math.pow(l,4)))+.5:0;i.roughness.value=l,i.lodBias.value=o,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Gv());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function zv(){return Gr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ip}u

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
	`)}function kv(){return Gr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Pp}},`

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
	`)}function Gv(){return Gr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Uv}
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
	`)}function Vv(s){let e=new WeakMap,t=new WeakMap,n=null;function i(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===Hs||p===Oa)if(e.has(u)){let g=e.get(u).texture;return l(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let v=new Za(g.height);return v.fromEquirectangularTexture(s,u),e.set(u,v),u.addEventListener("dispose",c),l(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,g=p===Hs||p===Oa,v=p===ns||p===xs;if(g||v){let m=t.get(u),d=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==d)return n===null&&(n=new kr(s)),m=g?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let _=u.image;return g&&_&&_.height>0||v&&_&&o(_)?(n===null&&(n=new kr(s)),m=g?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function l(u,p){return p===Hs?u.mapping=ns:p===Oa&&(u.mapping=xs),u}function o(u){let p=0,g=6;for(let v=0;v<g;v++)u[v]!==void 0&&p++;return p===g}function c(u){let p=u.target;p.removeEventListener("dispose",c);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:f}}function Hv(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&qn("WebGLRenderer: "+n+" extension not supported."),i}}}function Wv(s,e,t,n){let i={},r=new WeakMap,a=new FinalizationRegistry(g=>delete i[g]);function l(g){o(g.target)}function o(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",l),delete i[g.id],a.unregister(g);let v=r.get(g);v&&(e.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,v){return i[v.id]!==void 0||(v.addEventListener("dispose",l),i[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function h(g){let v=g.attributes;for(let m in v)e.update(v[m],s.ARRAY_BUFFER)}function f(g){let v=g.index,m=g.attributes.position,d=0;if(m===void 0)return;let _=v!==null?v.count:m.count-1,M=m.count>=65535?wr:Sr,b=new M(Math.ceil(_/3)*6,1),S=b.array;if(v!==null){let x=v.array;d=v.version;for(let w=0,R=0;w<_;w+=3){let C=x[w+0],L=x[w+1],E=x[w+2];S[R++]=C,S[R++]=L,S[R++]=L,S[R++]=E,S[R++]=E,S[R++]=C}}else{d=m.version;for(let x=0,w=0;x<_;x+=3){let R=x+0,C=x+1,L=x+2;S[w++]=R,S[w++]=C,S[w++]=C,S[w++]=L,S[w++]=L,S[w++]=R}}b.version=d;let y=r.get(g);y&&e.remove(y),r.set(g,b)}function u(g){let v=r.get(g);if(v){let m=g.index;m!==null&&v.version<m.version&&f(g)}else f(g);return r.get(g)}function p(){for(let g in i){let v=i[g].deref();v!==void 0&&o(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function Xv(s,e,t){let n;function i(f){n=f}let r,a;function l(f){r=f.type,a=f.bytesPerElement}function o(f,u){s.drawElements(n,u,r,f*a),t.update(u,n,1)}function c(f,u,p){p!==0&&(s.drawElementsInstanced(n,u,r,f*a,p),t.update(u,n,p))}function h(f,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,p);let v=0;for(let m=0;m<p;m++)v+=u[m];t.update(v,n,1)}this.setMode=i,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=h}function qv(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=l*(r/3);break;case s.LINES:t.lines+=l*(r/2);break;case s.LINE_STRIP:t.lines+=l*(r-1);break;case s.LINE_LOOP:t.lines+=l*r;break;case s.POINTS:t.points+=l*r;break;default:Oe("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Yv(s,e,t){let n=new WeakMap,i=new st;function r(a,l,o){let c=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(l);if(u===void 0||u.count!==f){let R=function(){x.dispose(),n.delete(l),l.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();let p=l.morphAttributes.position!==void 0,g=l.morphAttributes.normal!==void 0,v=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],d=l.morphAttributes.normal||[],_=l.morphAttributes.color||[],M=0;p===!0&&(M=1),g===!0&&(M=2),v===!0&&(M=3);let b=l.attributes.position.count*M,S=1;b>e.maxTextureSize&&(S=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let y=new Float32Array(b*S*4*f),x=new Us(y,b,S,f);x.type=vn,x.needsUpdate=!0;let w=M*4;for(let C=0;C<f;C++){let L=m[C],E=d[C],I=_[C],N=b*S*4*C;for(let U=0;U<L.count;U++){let k=U*w;p===!0&&(i.fromBufferAttribute(L,U),y[N+k+0]=i.x,y[N+k+1]=i.y,y[N+k+2]=i.z,y[N+k+3]=0),g===!0&&(i.fromBufferAttribute(E,U),y[N+k+4]=i.x,y[N+k+5]=i.y,y[N+k+6]=i.z,y[N+k+7]=0),v===!0&&(i.fromBufferAttribute(I,U),y[N+k+8]=i.x,y[N+k+9]=i.y,y[N+k+10]=i.z,y[N+k+11]=I.itemSize===4?i.w:1)}}u={count:f,texture:x,size:new Le(b,S)},n.set(l,u),l.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let g=l.morphTargetsRelative?1:1-p;o.getUniforms().setValue(s,"morphTargetBaseInfluence",g),o.getUniforms().setValue(s,"morphTargetInfluences",c)}o.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function $v(s,e,t,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==h&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function l(){r=new WeakMap}function o(c){let h=c.target;h.removeEventListener("dispose",o),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:l}}var Kv={[Wh]:"LINEAR_TONE_MAPPING",[Xh]:"REINHARD_TONE_MAPPING",[qh]:"CINEON_TONE_MAPPING",[Yh]:"ACES_FILMIC_TONE_MAPPING",[Kh]:"AGX_TONE_MAPPING",[Zh]:"NEUTRAL_TONE_MAPPING",[$h]:"CUSTOM_TONE_MAPPING"};function Zv(s,e,t,n,i,r){let a=new Ut(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=null,h=new ht;h.setAttribute("position",new We([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new We([0,2,0,0,2,0],2));let f=new dl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new $e(h,f),p=new hi(-1,1,1,-1,0,1),g=null,v=null,m=!1,d,_=null,M=[],b=!1,S=performance.now();this.setSize=function(y,x){a.setSize(y,x),l!==null&&l.setSize(y,x),o!==null&&o.setSize(y,x);for(let w=0;w<M.length;w++){let R=M[w];R.setSize&&R.setSize(y,x)}},this.setEffects=function(y){M=y,b=M.length>0&&M[0].isRenderPass===!0;let x=a.width,w=a.height;M.length>0&&l===null&&(l=new Ut(x,w,{type:Xt,depthBuffer:!1,stencilBuffer:!1}),o=new Ut(x,w,{type:Xt,depthBuffer:!1,stencilBuffer:!1}));let R=i===!0&&M.some(C=>C.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new li(x,w),r===!0&&(c.format=Ai,c.type=Ws)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let C=0;C<M.length;C++){let L=M[C];L.setSize&&L.setSize(x,w),R&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(y,x){if(m||y.toneMapping===Yn&&M.length===0)return!1;if(_=x,x!==null){let w=x.width,R=x.height;(a.width!==w||a.height!==R)&&this.setSize(w,R)}return b===!1&&y.setRenderTarget(a),d=y.toneMapping,y.toneMapping=Yn,!0},this.hasRenderPass=function(){return b},this.end=function(y){y.toneMapping=d,m=!0;let x=performance.now(),w=(x-S)/1e3;S=x;let R=a,C=l;for(let L=0;L<M.length;L++){let E=M[L];E.enabled!==!1&&(E.render(y,C,R,w),E.needsSwap!==!1&&(R=C,C=C===l?o:l))}if(g!==y.outputColorSpace||v!==y.toneMapping){g=y.outputColorSpace,v=y.toneMapping,f.defines={},Qe.getTransfer(g)===gt&&(f.defines.SRGB_TRANSFER="");let L=Kv[v];L&&(f.defines[L]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=R.texture,y.setRenderTarget(_),y.render(u,p),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Lp=new Wt,Np=new li(1,1),Dp=new Sa(1),Up=new Us,Fp=new cl,Op=new ba,up=[],fp=[],dp=new Float32Array(16),pp=new Float32Array(9),mp=new Float32Array(4);function Vr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=up[i];if(r===void 0&&(r=new Float32Array(i),up[i]=r),e!==0){n.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,s[a].toArray(r,l)}return r}function Qt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function en(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function gc(s,e){let t=fp[e];t===void 0&&(t=new Int32Array(e),fp[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Jv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function jv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;s.uniform2fv(this.addr,e),en(t,e)}}function Qv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;s.uniform3fv(this.addr,e),en(t,e)}}function e_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;s.uniform4fv(this.addr,e),en(t,e)}}function t_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;mp.set(n),s.uniformMatrix2fv(this.addr,!1,mp),en(t,n)}}function n_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;pp.set(n),s.uniformMatrix3fv(this.addr,!1,pp),en(t,n)}}function i_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;dp.set(n),s.uniformMatrix4fv(this.addr,!1,dp),en(t,n)}}function s_(s,e){let t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function r_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;s.uniform2iv(this.addr,e),en(t,e)}}function a_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;s.uniform3iv(this.addr,e),en(t,e)}}function o_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;s.uniform4iv(this.addr,e),en(t,e)}}function l_(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function c_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;s.uniform2uiv(this.addr,e),en(t,e)}}function h_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;s.uniform3uiv(this.addr,e),en(t,e)}}function u_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;s.uniform4uiv(this.addr,e),en(t,e)}}function xc(s){return s.version===0&&(s.compareFunction=ou,s.needsUpdate=!0),s}function f_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=xc(Np):r=Lp,t.setTexture2D(e||r,i)}function d_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Fp,i)}function p_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=xc(Dp):r=Op,t.setTextureCube(e||r,i)}function m_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Up,i)}function g_(s){switch(s){case 5126:return Jv;case 35664:return jv;case 35665:return Qv;case 35666:return e_;case 35674:return t_;case 35675:return n_;case 35676:return i_;case 5124:case 35670:return s_;case 35667:case 35671:return r_;case 35668:case 35672:return a_;case 35669:case 35673:return o_;case 5125:return l_;case 36294:return c_;case 36295:return h_;case 36296:return u_;case 35678:case 36198:case 36298:case 36306:case 35682:return f_;case 35679:case 36299:case 36307:return d_;case 35680:case 36300:case 36308:case 36293:return p_;case 36289:case 36303:case 36311:case 36292:return m_}}function x_(s,e){s.uniform1fv(this.addr,e)}function v_(s,e){let t=Vr(e,this.size,2);s.uniform2fv(this.addr,t)}function __(s,e){let t=Vr(e,this.size,3);s.uniform3fv(this.addr,t)}function y_(s,e){let t=Vr(e,this.size,4);s.uniform4fv(this.addr,t)}function M_(s,e){let t=Vr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function b_(s,e){let t=Vr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function S_(s,e){let t=Vr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function w_(s,e){s.uniform1iv(this.addr,e)}function T_(s,e){s.uniform2iv(this.addr,e)}function A_(s,e){s.uniform3iv(this.addr,e)}function E_(s,e){s.uniform4iv(this.addr,e)}function R_(s,e){s.uniform1uiv(this.addr,e)}function C_(s,e){s.uniform2uiv(this.addr,e)}function I_(s,e){s.uniform3uiv(this.addr,e)}function P_(s,e){s.uniform4uiv(this.addr,e)}function L_(s,e,t){let n=this.cache,i=e.length,r=gc(t,i);Qt(n,r)||(s.uniform1iv(this.addr,r),en(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=xc(Np):a=Lp;for(let l=0;l!==i;++l)t.setTexture2D(e[l]||a,r[l])}function N_(s,e,t){let n=this.cache,i=e.length,r=gc(t,i);Qt(n,r)||(s.uniform1iv(this.addr,r),en(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Fp,r[a])}function D_(s,e,t){let n=this.cache,i=e.length,r=gc(t,i);Qt(n,r)||(s.uniform1iv(this.addr,r),en(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=xc(Dp):a=Op;for(let l=0;l!==i;++l)t.setTextureCube(e[l]||a,r[l])}function U_(s,e,t){let n=this.cache,i=e.length,r=gc(t,i);Qt(n,r)||(s.uniform1iv(this.addr,r),en(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Up,r[a])}function F_(s){switch(s){case 5126:return x_;case 35664:return v_;case 35665:return __;case 35666:return y_;case 35674:return M_;case 35675:return b_;case 35676:return S_;case 5124:case 35670:return w_;case 35667:case 35671:return T_;case 35668:case 35672:return A_;case 35669:case 35673:return E_;case 5125:return R_;case 36294:return C_;case 36295:return I_;case 36296:return P_;case 35678:case 36198:case 36298:case 36306:case 35682:return L_;case 35679:case 36299:case 36307:return N_;case 35680:case 36300:case 36308:case 36293:return D_;case 36289:case 36303:case 36311:case 36292:return U_}}var yu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=g_(t.type)}},Mu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=F_(t.type)}},bu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let l=i[r];l.setValue(e,t[l.id],n)}}},xu=/(\w+)(\])?(\[|\.)?/g;function gp(s,e){s.seq.push(e),s.map[e.id]=e}function O_(s,e,t){let n=s.name,i=n.length;for(xu.lastIndex=0;;){let r=xu.exec(n),a=xu.lastIndex,l=r[1],o=r[2]==="]",c=r[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===i){gp(t,c===void 0?new yu(l,s,e):new Mu(l,s,e));break}else{let f=t.map[l];f===void 0&&(f=new bu(l),gp(t,f)),t=f}}}var zr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=e.getActiveUniform(t,a),o=e.getUniformLocation(t,l.name);O_(l,o,this)}let i=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let l=t[r],o=n[l.id];o.needsUpdate!==!1&&l.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function xp(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var B_=37297,z_=0;function k_(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let l=a+1;n.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return n.join(`
`)}var vp=new Ve;function G_(s){Qe._getMatrix(vp,Qe.workingColorSpace,s);let e=`mat3( ${vp.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(s)){case fa:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return Pe("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function _p(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+k_(s.getShaderSource(e),l)}else return r}function V_(s,e){let t=G_(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var H_={[Wh]:"Linear",[Xh]:"Reinhard",[qh]:"Cineon",[Yh]:"ACESFilmic",[Kh]:"AgX",[Zh]:"Neutral",[$h]:"Custom"};function W_(s,e){let t=H_[e];return t===void 0?(Pe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var fc=new B;function X_(){Qe.getLuminanceCoefficients(fc);let s=fc.x.toFixed(4),e=fc.y.toFixed(4),t=fc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function q_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ka).join(`
`)}function Y_(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function $_(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,l=1;r.type===s.FLOAT_MAT2&&(l=2),r.type===s.FLOAT_MAT3&&(l=3),r.type===s.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:l}}return t}function Ka(s){return s!==""}function yp(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Mp(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var K_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Su(s){return s.replace(K_,Z_)}function Z_(s,e){let t=Xe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Su(t)}var J_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bp(s){return s.replace(J_,j_)}function j_(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Sp(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Q_={[ks]:"SHADOWMAP_TYPE_PCF",[Dr]:"SHADOWMAP_TYPE_VSM"};function ey(s){return Q_[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ty={[xs]:"ENVMAP_MODE_REFRACTION"};function ny(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":ty[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var iy={[Hh]:"ENVMAP_BLENDING_MULTIPLY",[Gd]:"ENVMAP_BLENDING_MIX",[Vd]:"ENVMAP_BLENDING_ADD"};function sy(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":iy[s.combine]||"ENVMAP_BLENDING_NONE"}function ry(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,l=t.fragmentShader,o=ey(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ny(t),f=sy(t),u=q_(t),p=Y_(r),g=i.createProgram(),v,m,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ka).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ka).join(`
`),m.length>0&&(m+=`
`)):(v=[Sp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ka).join(`
`),m=[Sp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Yn?"#define TONE_MAPPING":"",t.toneMapping!==Yn?Xe.tonemapping_pars_fragment:"",t.toneMapping!==Yn?W_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,V_("linearToOutputTexel",t.outputColorSpace),X_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ka).join(`
`)),a=Su(a),a=yp(a,t),a=Mp(a,t),l=Su(l),l=yp(l,t),l=Mp(l,t),a=bp(a),l=bp(l),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===cu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===cu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=d+v+a,M=d+m+l,b=xp(i,i.VERTEX_SHADER,_),S=xp(i,i.FRAGMENT_SHADER,M);i.attachShader(g,b),i.attachShader(g,S),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function y(C){if(s.debug.checkShaderErrors){let L=i.getProgramInfoLog(g)||"",E=i.getShaderInfoLog(b)||"",I=i.getShaderInfoLog(S)||"",N=L.trim(),U=E.trim(),k=I.trim(),F=!0,G=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(F=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,b,S);else{let O=_p(i,b,"vertex"),H=_p(i,S,"fragment");Oe("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+N+`
`+O+`
`+H)}else N!==""?Pe("WebGLProgram: Program Info Log:",N):(U===""||k==="")&&(G=!1);G&&(C.diagnostics={runnable:F,programLog:N,vertexShader:{log:U,prefix:v},fragmentShader:{log:k,prefix:m}})}i.deleteShader(b),i.deleteShader(S),x=new zr(i,g),w=$_(i,g)}let x;this.getUniforms=function(){return x===void 0&&y(this),x};let w;this.getAttributes=function(){return w===void 0&&y(this),w};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=i.getProgramParameter(g,B_)),R},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=z_++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=S,this}var ay=0,wu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Tu(e),t.set(e,n)),n}},Tu=class{constructor(e){this.id=ay++,this.code=e,this.usedTimes=0}};function oy(s){return s===vs||s===Ha||s===Wa}function ly(s,e,t,n,i,r){let a=new pa,l=new wu,o=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return o.add(x),x===0?"uv":`uv${x}`}function g(x,w,R,C,L,E){let I=C.fog,N=L.geometry,U=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,F=e.get(x.envMap||U,k),G=u[x.type],O=n.precision;x.precision!==null&&(O=n.getMaxPrecision(x.precision),O!==x.precision&&Pe("WebGLProgram.getParameters:",x.precision,"not supported, using",O,"instead."));let H=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Q=H!==void 0?H.length:0,te=0;N.morphAttributes.position!==void 0&&(te=1),N.morphAttributes.normal!==void 0&&(te=2),N.morphAttributes.color!==void 0&&(te=3);let oe,Y,ae,ne;if(G){let ye=Ci[G];oe=ye.vertexShader,Y=ye.fragmentShader}else{oe=x.vertexShader,Y=x.fragmentShader;let ye=l.getVertexShaderStage(x),Je=l.getFragmentShaderStage(x);l.update(x,ye,Je),ae=ye.id,ne=Je.id}let xe=s.getRenderTarget(),ue=s.state.buffers.depth.getReversed(),De=L.isInstancedMesh===!0,vt=L.isBatchedMesh===!0,be=!!x.map,nt=!!x.matcap,ot=!!F,Ge=ot&&F.isPMREMTexture===!0,Dt=!!x.aoMap,rt=!!x.lightMap,Gt=!!x.bumpMap&&x.wireframe===!1,ct=!!x.normalMap,Vt=!!x.displacementMap,It=!!x.emissiveMap,on=!!x.metalnessMap,bn=!!x.roughnessMap,Sn=x.anisotropy>0,V=x.clearcoat>0,Hn=x.diffuseRoughness>0,Pt=x.dispersion>0,Lt=x.retroreflectivity>0,de=x.iridescence>0,Jt=x.sheen>0,Ue=x.transmission>0,He=Sn&&!!x.anisotropyMap,P=V&&!!x.clearcoatMap,T=V&&!!x.clearcoatNormalMap,W=V&&!!x.clearcoatRoughnessMap,ie=Hn&&!!x.diffuseRoughnessMap,ee=de&&!!x.iridescenceMap,he=de&&!!x.iridescenceThicknessMap,pe=Jt&&!!x.sheenColorMap,J=Jt&&!!x.sheenRoughnessMap,j=!!x.specularMap,fe=!!x.specularColorMap,we=!!x.specularIntensityMap,D=Ue&&!!x.transmissionMap,K=Ue&&!!x.thicknessMap,se=!!x.gradientMap,ce=!!x.alphaMap,ve=x.alphaTest>0,_e=!!x.alphaHash,Fe=!!x.extensions,re=Yn;x.toneMapped&&(xe===null||xe.isXRRenderTarget===!0)&&(re=s.toneMapping);let Ye=Ge?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Ie={shaderID:G,shaderType:x.type,shaderName:x.name,vertexShader:oe,fragmentShader:Y,defines:x.defines,customVertexShaderID:ae,customFragmentShaderID:ne,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:O,batching:vt,batchingColor:vt&&L._colorsTexture!==null,instancing:De,instancingColor:De&&L.instanceColor!==null,instancingMorph:De&&L.morphTexture!==null,outputColorSpace:xe===null?s.outputColorSpace:xe.isXRRenderTarget===!0?xe.texture.colorSpace:Qe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:be,matcap:nt,envMap:ot,envMapMode:ot&&F.mapping,envMapPMREM:Ge,envMapMaxLod:Ge?Ye.length-1:null,envMapSize:Ge?Ye[0].width:null,aoMap:Dt,lightMap:rt,bumpMap:Gt,normalMap:ct,displacementMap:Vt,emissiveMap:It,normalMapObjectSpace:ct&&x.normalMapType===qd,normalMapTangentSpace:ct&&x.normalMapType===lc,packedNormalMap:ct&&x.normalMapType===lc&&oy(x.normalMap.format),metalnessMap:on,roughnessMap:bn,anisotropy:Sn,anisotropyMap:He,clearcoat:V,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:W,diffuseRoughness:Hn,diffuseRoughnessMap:ie,dispersion:Pt,retroreflection:Lt,iridescence:de,iridescenceMap:ee,iridescenceThicknessMap:he,sheen:Jt,sheenColorMap:pe,sheenRoughnessMap:J,specularMap:j,specularColorMap:fe,specularIntensityMap:we,transmission:Ue,transmissionMap:D,thicknessMap:K,gradientMap:se,opaque:x.transparent===!1&&x.blending===Ur&&x.alphaToCoverage===!1,alphaMap:ce,alphaTest:ve,alphaHash:_e,combine:x.combine,mapUv:be&&p(x.map.channel),aoMapUv:Dt&&p(x.aoMap.channel),lightMapUv:rt&&p(x.lightMap.channel),bumpMapUv:Gt&&p(x.bumpMap.channel),normalMapUv:ct&&p(x.normalMap.channel),displacementMapUv:Vt&&p(x.displacementMap.channel),emissiveMapUv:It&&p(x.emissiveMap.channel),metalnessMapUv:on&&p(x.metalnessMap.channel),roughnessMapUv:bn&&p(x.roughnessMap.channel),anisotropyMapUv:He&&p(x.anisotropyMap.channel),clearcoatMapUv:P&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:he&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:J&&p(x.sheenRoughnessMap.channel),specularMapUv:j&&p(x.specularMap.channel),specularColorMapUv:fe&&p(x.specularColorMap.channel),specularIntensityMapUv:we&&p(x.specularIntensityMap.channel),transmissionMapUv:D&&p(x.transmissionMap.channel),thicknessMapUv:K&&p(x.thicknessMap.channel),alphaMapUv:ce&&p(x.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(ct||Sn),vertexNormals:!!N.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!N.attributes.uv&&(be||ce),fog:!!I,useFog:x.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||N.attributes.normal===void 0&&ct===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ue,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:te,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:E.filter(ye=>ye.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:re,decodeVideoTexture:be&&x.map.isVideoTexture===!0&&Qe.getTransfer(x.map.colorSpace)===gt,decodeVideoTextureEmissive:It&&x.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(x.emissiveMap.colorSpace)===gt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Rt,flipSided:x.side===ln,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Fe&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&x.extensions.multiDraw===!0||vt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ie.vertexUv1s=o.has(1),Ie.vertexUv2s=o.has(2),Ie.vertexUv3s=o.has(3),o.clear(),Ie}function v(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)w.push(R),w.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(m(w,x),d(w,x)),w.push(x.customProgramCacheKey),w.join()}function m(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function d(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let w=u[x.type],R;if(w){let C=Ci[w];R=sp.clone(C.uniforms)}else R=x.uniforms;return R}function M(x,w){let R=h.get(w);return R!==void 0?++R.usedTimes:(R=new ry(s,w,x,i),c.push(R),h.set(w,R)),R}function b(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function S(x){l.remove(x)}function y(){l.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:_,acquireProgram:M,releaseProgram:b,releaseShaderCache:S,programs:c,dispose:y}}function cy(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let l=s.get(a);return l===void 0&&(l={},s.set(a,l)),l}function n(a){s.delete(a)}function i(a,l,o){s.get(a)[l]=o}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function hy(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function wp(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Tp(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function l(u,p,g,v,m,d){let _=s[e];return _===void 0?(_={id:u.id,object:u,geometry:p,material:g,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:m,group:d},s[e]=_):(_.id=u.id,_.object=u,_.geometry=p,_.material=g,_.materialVariant=a(u),_.groupOrder=v,_.renderOrder=u.renderOrder,_.z=m,_.group=d),e++,_}function o(u,p,g,v,m,d,_){_.reversedDepth===!0&&(m=-m);let M=l(u,p,g,v,m,d);g.transmission>0?n.push(M):g.transparent===!0?i.push(M):t.push(M)}function c(u,p,g,v,m,d){let _=l(u,p,g,v,m,d);g.transmission>0?n.unshift(_):g.transparent===!0?i.unshift(_):t.unshift(_)}function h(u,p){t.length>1&&t.sort(u||hy),n.length>1&&n.sort(p||wp),i.length>1&&i.sort(p||wp)}function f(){for(let u=e,p=s.length;u<p;u++){let g=s[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:c,finish:f,sort:h}}function uy(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new Tp,s.set(n,[a])):i>=r.length?(a=new Tp,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function fy(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new B,color:new Ce};break;case"SpotLight":t={position:new B,direction:new B,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":t={color:new Ce,position:new B,halfWidth:new B,halfHeight:new B};break}return s[e.id]=t,t}}}function dy(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var py=0;function my(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function gy(s){let e=new fy,t=dy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new B,r=new Be,a=new Be;function l(c){let h=0,f=0,u=0,p=0,g=0,v=0,m=0,d=0,_=0,M=0,b=0,S=0,y=0,x=0,w=0,R=0;c.sort(my);for(let L=0,E=c.length;L<E;L++){let I=c[L],N=I.color,U=I.intensity,k=I.distance,F=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===vs?F=I.shadow.map.texture:F=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=N.r*U,f+=N.g*U,u+=N.b*U;else if(I.isSunLight){let G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let O=I.shadow,H=t.get(I);H.shadowIntensity=O.intensity,H.shadowBias=O.bias,H.shadowNormalBias=O.normalBias,H.shadowRadius=O.radius,H.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[g]=H,n.sunShadowMap[g]=F;let Q=O.getViewportCount();for(let te=0;te<Q;te++)n.sunShadowMatrix[v+te]=O.getMatrix(te),n.sunShadowCascade[v+te]=O._cascadeData[te];v+=Q,g++}n.sun[p]=G,p++}else if(I.isDirectionalLight){let G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let O=I.shadow,H=t.get(I);H.shadowIntensity=O.intensity,H.shadowBias=O.bias,H.shadowNormalBias=O.normalBias,H.shadowRadius=O.radius,H.shadowMapSize=O.mapSize,n.directionalShadow[m]=H,n.directionalShadowMap[m]=F,n.directionalShadowMatrix[m]=I.shadow.matrix,S++}n.directional[m]=G,m++}else if(I.isSpotLight){let G=e.get(I);G.position.setFromMatrixPosition(I.matrixWorld),G.color.copy(N).multiplyScalar(U),G.distance=k,G.coneCos=Math.cos(I.angle),G.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),G.decay=I.decay,n.spot[_]=G;let O=I.shadow;if(I.map&&(n.spotLightMap[w]=I.map,w++,O.updateMatrices(I),I.castShadow&&R++),n.spotLightMatrix[_]=O.matrix,I.castShadow){let H=t.get(I);H.shadowIntensity=O.intensity,H.shadowBias=O.bias,H.shadowNormalBias=O.normalBias,H.shadowRadius=O.radius,H.shadowMapSize=O.mapSize,n.spotShadow[_]=H,n.spotShadowMap[_]=F,x++}_++}else if(I.isRectAreaLight){let G=e.get(I);G.color.copy(N).multiplyScalar(U),G.halfWidth.set(I.width*.5,0,0),G.halfHeight.set(0,I.height*.5,0),n.rectArea[M]=G,M++}else if(I.isPointLight){let G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),G.distance=I.distance,G.decay=I.decay,I.castShadow){let O=I.shadow,H=t.get(I);H.shadowIntensity=O.intensity,H.shadowBias=O.bias,H.shadowNormalBias=O.normalBias,H.shadowRadius=O.radius,H.shadowMapSize=O.mapSize,H.shadowCameraNear=O.camera.near,H.shadowCameraFar=O.camera.far,n.pointShadow[d]=H,n.pointShadowMap[d]=F,n.pointShadowMatrix[d]=I.shadow.matrix,y++}n.point[d]=G,d++}else if(I.isHemisphereLight){let G=e.get(I);G.skyColor.copy(I.color).multiplyScalar(U),G.groundColor.copy(I.groundColor).multiplyScalar(U),n.hemi[b]=G,b++}}M>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Me.LTC_FLOAT_1,n.rectAreaLTC2=Me.LTC_FLOAT_2):(n.rectAreaLTC1=Me.LTC_HALF_1,n.rectAreaLTC2=Me.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let C=n.hash;(C.sunLength!==p||C.directionalLength!==m||C.pointLength!==d||C.spotLength!==_||C.rectAreaLength!==M||C.hemiLength!==b||C.numSunShadows!==g||C.numDirectionalShadows!==S||C.numPointShadows!==y||C.numSpotShadows!==x||C.numSpotMaps!==w)&&(n.sun.length=p,n.directional.length=m,n.spot.length=_,n.rectArea.length=M,n.point.length=d,n.hemi.length=b,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+w-R,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=R,C.sunLength=p,C.directionalLength=m,C.pointLength=d,C.spotLength=_,C.rectAreaLength=M,C.hemiLength=b,C.numSunShadows=g,C.numDirectionalShadows=S,C.numPointShadows=y,C.numSpotShadows=x,C.numSpotMaps=w,n.version=py++)}function o(c,h){let f=0,u=0,p=0,g=0,v=0,m=0,d=h.matrixWorldInverse;for(let _=0,M=c.length;_<M;_++){let b=c[_];if(b.isSunLight){let S=n.sun[f];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(d),f++}else if(b.isDirectionalLight){let S=n.directional[u];S.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(d),u++}else if(b.isSpotLight){let S=n.spot[g];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(d),S.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(d),g++}else if(b.isRectAreaLight){let S=n.rectArea[v];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(d),a.identity(),r.copy(b.matrixWorld),r.premultiply(d),a.extractRotation(r),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),v++}else if(b.isPointLight){let S=n.point[p];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(d),p++}else if(b.isHemisphereLight){let S=n.hemi[m];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(d),m++}}}return{setup:l,setupView:o,state:n}}function Ap(s){let e=new gy(s),t=[],n=[],i=[];function r(f){h.camera=f,t.length=0,n.length=0,i.length=0}function a(f){f.isLightProbeGrid?i.push(f):t.push(f)}function l(f){n.push(f)}function o(){e.setup(t),i.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:l}}function xy(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),l;return a===void 0?(l=new Ap(s),e.set(i,[l])):r>=a.length?(l=new Ap(s),a.push(l)):l=a[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var vy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_y=`uniform sampler2D shadow_pass;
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
}`,yy=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],My=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Ep=new Be,$a=new B,vu=new B;function by(s,e,t){let n=new ms,i=new Le,r=new Le,a=new st,l=new Rr,o=new pl,c={},h=t.maxTextureSize,f={[Ti]:ln,[ln]:Ti,[Rt]:Rt},u=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:vy,fragmentShader:_y}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new ht;g.setAttribute("position",new je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new $e(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ks;let d=this.type;this.render=function(y,x,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;this.type===wd&&(Pe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ks);let R=s.getRenderTarget(),C=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),E=s.state;E.setBlending(Gs),E.buffers.depth.getReversed()===!0?E.buffers.color.setClear(0,0,0,0):E.buffers.color.setClear(1,1,1,1),E.buffers.depth.setTest(!0),E.setScissorTest(!1);let I=d!==this.type;I&&x.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(U=>U.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,U=y.length;N<U;N++){let k=y[N],F=k.shadow;if(F===void 0){Pe("WebGLShadowMap:",k,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;i.copy(F.mapSize);let G=F.getFrameExtents();i.multiply(G),r.copy(F.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/G.x),i.x=r.x*G.x,F.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/G.y),i.y=r.y*G.y,F.mapSize.y=r.y));let O=s.state.buffers.depth.getReversed();if(F.camera._reversedDepth=O,F.map===null||I===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Dr){if(k.isPointLight){Pe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Ut(i.x,i.y,{format:vs,type:Xt,minFilter:Mt,magFilter:Mt,generateMipmaps:!1}),F.map.texture.name=k.name+".shadowMap",F.map.depthTexture=new li(i.x,i.y,vn),F.map.depthTexture.name=k.name+".shadowMapDepth",F.map.depthTexture.format=_i,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=At,F.map.depthTexture.magFilter=At}else k.isPointLight?(F.map=new Za(i.x),F.map.depthTexture=new Sa(i.x,On)):(F.map=new Ut(i.x,i.y),F.map.depthTexture=new li(i.x,i.y,On)),F.map.depthTexture.name=k.name+".shadowMap",F.map.depthTexture.format=_i,this.type===ks?(F.map.depthTexture.compareFunction=O?au:ru,F.map.depthTexture.minFilter=Mt,F.map.depthTexture.magFilter=Mt):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=At,F.map.depthTexture.magFilter=At);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==i.x||F.map.height!==i.y)&&F.map.setSize(i.x,i.y);let H=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();k.isPointLight!==!0&&F.updateMatrices(k,w);let Q=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:w.layers;for(let te=0;te<H;te++){let oe=F.getCamera(te);if(k.isPointLight){let Y=F.camera,ae=F.matrix,ne=k.distance||Y.far;ne!==Y.far&&(Y.far=ne,Y.updateProjectionMatrix()),$a.setFromMatrixPosition(k.matrixWorld),Y.position.copy($a),vu.copy(Y.position),vu.add(yy[te]),Y.up.copy(My[te]),Y.lookAt(vu),Y.updateMatrixWorld(),ae.makeTranslation(-$a.x,-$a.y,-$a.z),Ep.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Ep,Y.coordinateSystem,Y.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)s.setRenderTarget(F.map,te),s.clear();else{te===0&&(s.setRenderTarget(F.map),s.clear());let Y=F.getViewport(te);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),E.viewport(a)}n=F.getFrustum(te),b(x,w,oe,k,Q,this.type)}F.isPointLightShadow!==!0&&this.type===Dr&&_(F,w),F.needsUpdate=!1}d=this.type,m.needsUpdate=!1,s.setRenderTarget(R,C,L)};function _(y,x){let w=e.update(v);u.defines.VSM_SAMPLES!==y.blurSamples&&(u.defines.VSM_SAMPLES=y.blurSamples,p.defines.VSM_SAMPLES=y.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),y.mapPass===null?y.mapPass=new Ut(i.x,i.y,{format:vs,type:Xt}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),u.uniforms.shadow_pass.value=y.map.depthTexture,u.uniforms.resolution.value.set(y.map.width,y.map.height),u.uniforms.radius.value=y.radius,s.setRenderTarget(y.mapPass),s.clear(),s.renderBufferDirect(x,null,w,u,v,null),p.uniforms.shadow_pass.value=y.mapPass.texture,p.uniforms.resolution.value.set(y.map.width,y.map.height),p.uniforms.radius.value=y.radius,s.setRenderTarget(y.map),s.clear(),s.renderBufferDirect(x,null,w,p,v,null)}function M(y,x,w,R){let C=null,L=w.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(L!==void 0)C=L;else if(C=w.isPointLight===!0?o:l,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let E=C.uuid,I=x.uuid,N=c[E];N===void 0&&(N={},c[E]=N);let U=N[I];U===void 0&&(U=C.clone(),N[I]=U,x.addEventListener("dispose",S)),C=U}if(C.visible=x.visible,C.wireframe=x.wireframe,R===Dr?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:f[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,w.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let E=s.properties.get(C);E.light=w}return C}function b(y,x,w,R,C,L){if(y.visible===!1)return;if(y.layers.test(C)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&L===Dr)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,y.matrixWorld);let N=e.update(y),U=y.material;if(Array.isArray(U)){let k=N.groups;for(let F=0,G=k.length;F<G;F++){let O=k[F],H=U[O.materialIndex];if(H&&H.visible){let Q=M(y,H,R,L);y.onBeforeShadow(s,y,x,w,N,Q,O),s.renderBufferDirect(w,null,N,Q,y,O),y.onAfterShadow(s,y,x,w,N,Q,O)}}}else if(U.visible){let k=M(y,U,R,L);y.onBeforeShadow(s,y,x,w,N,k,null),s.renderBufferDirect(w,null,N,k,y,null),y.onAfterShadow(s,y,x,w,N,k,null)}}let I=y.children;for(let N=0,U=I.length;N<U;N++)b(I[N],x,w,R,C,L)}function S(y){y.target.removeEventListener("dispose",S);for(let w in c){let R=c[w],C=y.target.uuid;C in R&&(R[C].dispose(),delete R[C])}}}function Sy(s,e){function t(){let D=!1,K=new st,se=null,ce=new st(0,0,0,0);return{setMask:function(ve){se!==ve&&!D&&(s.colorMask(ve,ve,ve,ve),se=ve)},setLocked:function(ve){D=ve},setClear:function(ve,_e,Fe,re,Ye){Ye===!0&&(ve*=re,_e*=re,Fe*=re),K.set(ve,_e,Fe,re),ce.equals(K)===!1&&(s.clearColor(ve,_e,Fe,re),ce.copy(K))},reset:function(){D=!1,se=null,ce.set(-1,0,0,0)}}}function n(){let D=!1,K=!1,se=null,ce=null,ve=null;return{setReversed:function(_e){if(K!==_e){let Fe=e.get("EXT_clip_control");_e?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),K=_e;let re=ve;ve=null,this.setClear(re)}},getReversed:function(){return K},setTest:function(_e){_e?ue(s.DEPTH_TEST):De(s.DEPTH_TEST)},setMask:function(_e){se!==_e&&!D&&(s.depthMask(_e),se=_e)},setFunc:function(_e){if(K&&(_e=np[_e]),ce!==_e){switch(_e){case el:s.depthFunc(s.NEVER);break;case tl:s.depthFunc(s.ALWAYS);break;case nl:s.depthFunc(s.LESS);break;case gr:s.depthFunc(s.LEQUAL);break;case il:s.depthFunc(s.EQUAL);break;case sl:s.depthFunc(s.GEQUAL);break;case rl:s.depthFunc(s.GREATER);break;case al:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ce=_e}},setLocked:function(_e){D=_e},setClear:function(_e){ve!==_e&&(ve=_e,K&&(_e=1-_e),s.clearDepth(_e))},reset:function(){D=!1,se=null,ce=null,ve=null,K=!1}}}function i(){let D=!1,K=null,se=null,ce=null,ve=null,_e=null,Fe=null,re=null,Ye=null;return{setTest:function(Ie){D||(Ie?ue(s.STENCIL_TEST):De(s.STENCIL_TEST))},setMask:function(Ie){K!==Ie&&!D&&(s.stencilMask(Ie),K=Ie)},setFunc:function(Ie,ye,Je){(se!==Ie||ce!==ye||ve!==Je)&&(s.stencilFunc(Ie,ye,Je),se=Ie,ce=ye,ve=Je)},setOp:function(Ie,ye,Je){(_e!==Ie||Fe!==ye||re!==Je)&&(s.stencilOp(Ie,ye,Je),_e=Ie,Fe=ye,re=Je)},setLocked:function(Ie){D=Ie},setClear:function(Ie){Ye!==Ie&&(s.clearStencil(Ie),Ye=Ie)},reset:function(){D=!1,K=null,se=null,ce=null,ve=null,_e=null,Fe=null,re=null,Ye=null}}}let r=new t,a=new n,l=new i,o={},c=new WeakMap,h={},f={},u={},p=new WeakMap,g=[],v=null,m=!1,d=null,_=null,M=null,b=null,S=null,y=null,x=null,w=new Ce(0,0,0),R=0,C=!1,L=null,E=null,I=null,N=null,U=null,k=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,G=0,O=s.getParameter(s.VERSION);O.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(O)[1]),F=G>=1):O.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),F=G>=2);let H=null,Q={},te=s.getParameter(s.SCISSOR_BOX),oe=s.getParameter(s.VIEWPORT),Y=new st().fromArray(te),ae=new st().fromArray(oe);function ne(D,K,se,ce){let ve=new Uint8Array(4),_e=s.createTexture();s.bindTexture(D,_e),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Fe=0;Fe<se;Fe++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(K,0,s.RGBA,1,1,ce,0,s.RGBA,s.UNSIGNED_BYTE,ve):s.texImage2D(K+Fe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ve);return _e}let xe={};xe[s.TEXTURE_2D]=ne(s.TEXTURE_2D,s.TEXTURE_2D,1),xe[s.TEXTURE_CUBE_MAP]=ne(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),xe[s.TEXTURE_2D_ARRAY]=ne(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),xe[s.TEXTURE_3D]=ne(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),ue(s.DEPTH_TEST),a.setFunc(gr),ct(!1),Vt(Bh),ue(s.CULL_FACE),rt(Gs);function ue(D){h[D]!==!0&&(s.enable(D),h[D]=!0)}function De(D){h[D]!==!1&&(s.disable(D),h[D]=!1)}function vt(D,K){return D===s.FRAMEBUFFER?u[s.DRAW_FRAMEBUFFER]===K&&u[s.READ_FRAMEBUFFER]===K?!1:(s.bindFramebuffer(s.FRAMEBUFFER,K),u[s.DRAW_FRAMEBUFFER]=K,u[s.READ_FRAMEBUFFER]=K,!0):u[D]===K?!1:(s.bindFramebuffer(D,K),u[D]=K,!0)}function be(D){return D===s.FRAMEBUFFER&&(D=s.DRAW_FRAMEBUFFER),u[D]||null}function nt(D,K){let se=g,ce=!1;if(D){se=p.get(K),se===void 0&&(se=[],p.set(K,se));let ve=D.textures;if(se.length!==ve.length||se[0]!==s.COLOR_ATTACHMENT0){for(let _e=0,Fe=ve.length;_e<Fe;_e++)se[_e]=s.COLOR_ATTACHMENT0+_e;se.length=ve.length,ce=!0}}else se[0]!==s.BACK&&(se[0]=s.BACK,ce=!0);ce&&s.drawBuffers(se)}function ot(D){return v!==D?(s.useProgram(D),v=D,!0):!1}let Ge={[Vs]:s.FUNC_ADD,[Td]:s.FUNC_SUBTRACT,[Ad]:s.FUNC_REVERSE_SUBTRACT};Ge[Ed]=s.MIN,Ge[Rd]=s.MAX;let Dt={[Cd]:s.ZERO,[Fa]:s.ONE,[Id]:s.SRC_COLOR,[Gh]:s.SRC_ALPHA,[Fd]:s.SRC_ALPHA_SATURATE,[Dd]:s.DST_COLOR,[Ld]:s.DST_ALPHA,[Pd]:s.ONE_MINUS_SRC_COLOR,[Vh]:s.ONE_MINUS_SRC_ALPHA,[Ud]:s.ONE_MINUS_DST_COLOR,[Nd]:s.ONE_MINUS_DST_ALPHA,[Od]:s.CONSTANT_COLOR,[Bd]:s.ONE_MINUS_CONSTANT_COLOR,[zd]:s.CONSTANT_ALPHA,[kd]:s.ONE_MINUS_CONSTANT_ALPHA};function rt(D,K,se,ce,ve,_e,Fe,re,Ye,Ie){if(D===Gs){m===!0&&(De(s.BLEND),m=!1);return}if(m===!1&&(ue(s.BLEND),m=!0),D!==Sl){if(D!==d||Ie!==C){if((_!==Vs||S!==Vs)&&(s.blendEquation(s.FUNC_ADD),_=Vs,S=Vs),Ie)switch(D){case Ur:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ua:s.blendFunc(s.ONE,s.ONE);break;case zh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case kh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Oe("WebGLState: Invalid blending: ",D);break}else switch(D){case Ur:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ua:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case zh:Oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kh:Oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Oe("WebGLState: Invalid blending: ",D);break}M=null,b=null,y=null,x=null,w.set(0,0,0),R=0,d=D,C=Ie}return}ve=ve||K,_e=_e||se,Fe=Fe||ce,(K!==_||ve!==S)&&(s.blendEquationSeparate(Ge[K],Ge[ve]),_=K,S=ve),(se!==M||ce!==b||_e!==y||Fe!==x)&&(s.blendFuncSeparate(Dt[se],Dt[ce],Dt[_e],Dt[Fe]),M=se,b=ce,y=_e,x=Fe),(re.equals(w)===!1||Ye!==R)&&(s.blendColor(re.r,re.g,re.b,Ye),w.copy(re),R=Ye),d=D,C=!1}function Gt(D,K){D.side===Rt?De(s.CULL_FACE):ue(s.CULL_FACE);let se=D.side===ln;K&&(se=!se),ct(se),D.blending===Ur&&D.transparent===!1?rt(Gs):rt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let ce=D.stencilWrite;l.setTest(ce),ce&&(l.setMask(D.stencilWriteMask),l.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),l.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),on(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ue(s.SAMPLE_ALPHA_TO_COVERAGE):De(s.SAMPLE_ALPHA_TO_COVERAGE)}function ct(D){L!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),L=D)}function Vt(D){D!==bd?(ue(s.CULL_FACE),D!==E&&(D===Bh?s.cullFace(s.BACK):D===Sd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):De(s.CULL_FACE),E=D}function It(D){D!==I&&(F&&s.lineWidth(D),I=D)}function on(D,K,se){D?(ue(s.POLYGON_OFFSET_FILL),(N!==K||U!==se)&&(N=K,U=se,a.getReversed()&&(K=-K,se=-se),s.polygonOffset(K,se))):De(s.POLYGON_OFFSET_FILL)}function bn(D){D?ue(s.SCISSOR_TEST):De(s.SCISSOR_TEST)}function Sn(D){D===void 0&&(D=s.TEXTURE0+k-1),H!==D&&(s.activeTexture(D),H=D)}function V(D,K,se){se===void 0&&(H===null?se=s.TEXTURE0+k-1:se=H);let ce=Q[se];ce===void 0&&(ce={type:void 0,texture:void 0},Q[se]=ce),(ce.type!==D||ce.texture!==K)&&(H!==se&&(s.activeTexture(se),H=se),s.bindTexture(D,K||xe[D]),ce.type=D,ce.texture=K)}function Hn(){let D=Q[H];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Pt(){try{s.compressedTexImage2D(...arguments)}catch(D){Oe("WebGLState:",D)}}function Lt(){try{s.compressedTexImage3D(...arguments)}catch(D){Oe("WebGLState:",D)}}function de(){try{s.texSubImage2D(...arguments)}catch(D){Oe("WebGLState:",D)}}function Jt(){try{s.texSubImage3D(...arguments)}catch(D){Oe("WebGLState:",D)}}function Ue(){try{s.compressedTexSubImage2D(...arguments)}catch(D){Oe("WebGLState:",D)}}function He(){try{s.compressedTexSubImage3D(...arguments)}catch(D){Oe("WebGLState:",D)}}function P(){try{s.texStorage2D(...arguments)}catch(D){Oe("WebGLState:",D)}}function T(){try{s.texStorage3D(...arguments)}catch(D){Oe("WebGLState:",D)}}function W(){try{s.texImage2D(...arguments)}catch(D){Oe("WebGLState:",D)}}function ie(){try{s.texImage3D(...arguments)}catch(D){Oe("WebGLState:",D)}}function ee(D){return f[D]!==void 0?f[D]:s.getParameter(D)}function he(D,K){f[D]!==K&&(s.pixelStorei(D,K),f[D]=K)}function pe(D){Y.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),Y.copy(D))}function J(D){ae.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),ae.copy(D))}function j(D,K){let se=c.get(K);se===void 0&&(se=new WeakMap,c.set(K,se));let ce=se.get(D);ce===void 0&&(ce=s.getUniformBlockIndex(K,D.name),s.uniformBlockBinding(K,ce,ce),se.set(D,ce))}function fe(D,K,se){let ve=c.get(K).get(D);o[ve]!==se&&(s.bindBufferBase(s.UNIFORM_BUFFER,ve,se),o[ve]=se)}function we(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},f={},H=null,Q={},u={},o={},p=new WeakMap,g=[],v=null,m=!1,d=null,_=null,M=null,b=null,S=null,y=null,x=null,w=new Ce(0,0,0),R=0,C=!1,L=null,E=null,I=null,N=null,U=null,Y.set(0,0,s.canvas.width,s.canvas.height),ae.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:ue,disable:De,bindFramebuffer:vt,getBoundFramebuffer:be,drawBuffers:nt,useProgram:ot,setBlending:rt,setMaterial:Gt,setFlipSided:ct,setCullFace:Vt,setLineWidth:It,setPolygonOffset:on,setScissorTest:bn,activeTexture:Sn,bindTexture:V,unbindTexture:Hn,compressedTexImage2D:Pt,compressedTexImage3D:Lt,texImage2D:W,texImage3D:ie,pixelStorei:he,getParameter:ee,updateUBOMapping:j,uniformBlockBinding:fe,texStorage2D:P,texStorage3D:T,texSubImage2D:de,texSubImage3D:Jt,compressedTexSubImage2D:Ue,compressedTexSubImage3D:He,scissor:pe,viewport:J,reset:we}}function wy(s,e,t,n,i,r,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Le,h=new WeakMap,f=new Set,u,p=new WeakMap,g=new Set,v=new FinalizationRegistry(P=>g.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(P,T){return m?new OffscreenCanvas(P,T):_r("canvas")}function _(P,T,W){let ie=1,ee=He(P);if((ee.width>W||ee.height>W)&&(ie=W/Math.max(ee.width,ee.height)),ie<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let he=Math.floor(ie*ee.width),pe=Math.floor(ie*ee.height);u===void 0&&(u=d(he,pe));let J=T?d(he,pe):u;return J.width=he,J.height=pe,J.getContext("2d").drawImage(P,0,0,he,pe),Pe("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+he+"x"+pe+")."),J}else return"data"in P&&Pe("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),P;return P}function M(P){return P.type===vn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function b(P){s.generateMipmap(P)}function S(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(P,T,W,ie,ee,he=!1){if(P!==null){if(s[P]!==void 0)return s[P];Pe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let pe;ie&&(pe=e.get("EXT_texture_norm16"),pe||Pe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=T;if(T===s.RED&&(W===s.FLOAT&&(J=s.R32F),W===s.HALF_FLOAT&&(J=s.R16F),W===s.UNSIGNED_BYTE&&(J=s.R8),W===s.UNSIGNED_SHORT&&pe&&(J=pe.R16_EXT),W===s.SHORT&&pe&&(J=pe.R16_SNORM_EXT)),T===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(J=s.R8UI),W===s.UNSIGNED_SHORT&&(J=s.R16UI),W===s.UNSIGNED_INT&&(J=s.R32UI),W===s.BYTE&&(J=s.R8I),W===s.SHORT&&(J=s.R16I),W===s.INT&&(J=s.R32I)),T===s.RG&&(W===s.FLOAT&&(J=s.RG32F),W===s.HALF_FLOAT&&(J=s.RG16F),W===s.UNSIGNED_BYTE&&(J=s.RG8),W===s.UNSIGNED_SHORT&&pe&&(J=pe.RG16_EXT),W===s.SHORT&&pe&&(J=pe.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(J=s.RG8UI),W===s.UNSIGNED_SHORT&&(J=s.RG16UI),W===s.UNSIGNED_INT&&(J=s.RG32UI),W===s.BYTE&&(J=s.RG8I),W===s.SHORT&&(J=s.RG16I),W===s.INT&&(J=s.RG32I)),T===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(J=s.RGB8UI),W===s.UNSIGNED_SHORT&&(J=s.RGB16UI),W===s.UNSIGNED_INT&&(J=s.RGB32UI),W===s.BYTE&&(J=s.RGB8I),W===s.SHORT&&(J=s.RGB16I),W===s.INT&&(J=s.RGB32I)),T===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(J=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(J=s.RGBA16UI),W===s.UNSIGNED_INT&&(J=s.RGBA32UI),W===s.BYTE&&(J=s.RGBA8I),W===s.SHORT&&(J=s.RGBA16I),W===s.INT&&(J=s.RGBA32I)),T===s.RGB&&(W===s.UNSIGNED_SHORT&&pe&&(J=pe.RGB16_EXT),W===s.SHORT&&pe&&(J=pe.RGB16_SNORM_EXT),W===s.UNSIGNED_INT_5_9_9_9_REV&&(J=s.RGB9_E5),W===s.UNSIGNED_INT_10F_11F_11F_REV&&(J=s.R11F_G11F_B10F)),T===s.RGBA){let j=he?fa:Qe.getTransfer(ee);W===s.FLOAT&&(J=s.RGBA32F),W===s.HALF_FLOAT&&(J=s.RGBA16F),W===s.UNSIGNED_BYTE&&(J=j===gt?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT&&pe&&(J=pe.RGBA16_EXT),W===s.SHORT&&pe&&(J=pe.RGBA16_SNORM_EXT),W===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function x(P,T){let W;return P?T===null||T===On||T===Ws?W=s.DEPTH24_STENCIL8:T===vn?W=s.DEPTH32F_STENCIL8:T===Or&&(W=s.DEPTH24_STENCIL8,Pe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===On||T===Ws?W=s.DEPTH_COMPONENT24:T===vn?W=s.DEPTH_COMPONENT32F:T===Or&&(W=s.DEPTH_COMPONENT16),W}function w(P,T){return M(P)===!0||P.isFramebufferTexture&&P.minFilter!==At&&P.minFilter!==Mt?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function R(P){let T=new WeakRef(P);n.get(P).__ref=T,g.add(T),v.register(P,T,T)}function C(P){let T=n.get(P).__ref;T!==void 0&&(g.delete(T),v.unregister(T))}function L(P){I(P.target)}function E(P){N(P.target)}function I(P){P.removeEventListener("dispose",L),C(P),k(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&f.delete(P)}function N(P){P.removeEventListener("dispose",E),C(P),G(P)}function U(){for(let P of g){let T=P.deref();T!==void 0&&(T.isRenderTarget===!0?N(T):I(T))}g.clear(),f.clear()}function k(P){let T=n.get(P);if(T.__webglInit===void 0)return;let W=P.source,ie=p.get(W);if(ie){let ee=ie[T.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&F(P),Object.keys(ie).length===0&&p.delete(W)}n.remove(P)}function F(P){let T=n.get(P);s.deleteTexture(T.__webglTexture);let W=P.source,ie=p.get(W);delete ie[T.__cacheKey],a.memory.textures--}function G(P){let T=n.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();let W=P.depthTexture;if(W&&W.renderTarget===P&&I(W),P.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(T.__webglFramebuffer[ee]))for(let he=0;he<T.__webglFramebuffer[ee].length;he++)s.deleteFramebuffer(T.__webglFramebuffer[ee][he]);else s.deleteFramebuffer(T.__webglFramebuffer[ee]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[ee])}else{if(Array.isArray(T.__webglFramebuffer))for(let ee=0;ee<T.__webglFramebuffer.length;ee++)s.deleteFramebuffer(T.__webglFramebuffer[ee]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ee=0;ee<T.__webglColorRenderbuffer.length;ee++)T.__webglColorRenderbuffer[ee]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[ee]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ie=P.textures;for(let ee=0,he=ie.length;ee<he;ee++){let pe=n.get(ie[ee]);pe.__webglTexture&&(s.deleteTexture(pe.__webglTexture),a.memory.textures--),n.remove(ie[ee])}n.remove(P)}let O=0;function H(){O=0}function Q(){return O}function te(P){O=P}function oe(){let P=O;return P>=i.maxTextures&&Pe("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+i.maxTextures),O+=1,P}function Y(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function ae(P,T){let W=n.get(P);if(P.isVideoTexture&&Jt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&W.__version!==P.version){let ie=P.image;if(ie===null)Pe("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)Pe("WebGLRenderer: Texture marked for update but image is incomplete");else{rt(W,P,T);return}}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+T)}function ne(P,T){let W=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){rt(W,P,T);return}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+T)}function xe(P,T){let W=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){rt(W,P,T);return}t.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+T)}function ue(P,T){let W=n.get(P);if(P.version>0&&W.__version!==P.version){Gt(W,P,T);return}t.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+T)}let De={[ri]:s.REPEAT,[An]:s.CLAMP_TO_EDGE,[xr]:s.MIRRORED_REPEAT},vt={[At]:s.NEAREST,[Fr]:s.NEAREST_MIPMAP_NEAREST,[Ba]:s.NEAREST_MIPMAP_LINEAR,[Mt]:s.LINEAR,[wl]:s.LINEAR_MIPMAP_NEAREST,[cn]:s.LINEAR_MIPMAP_LINEAR},be={[$d]:s.NEVER,[ou]:s.ALWAYS,[Kd]:s.LESS,[ru]:s.LEQUAL,[Zd]:s.EQUAL,[au]:s.GEQUAL,[Jd]:s.GREATER,[jd]:s.NOTEQUAL};function nt(P,T){let W=T.magFilter,ie=T.minFilter;if(T.type===vn&&T.format!==_i&&T.format!==Ai&&e.has("OES_texture_float_linear")===!1&&((W!==At||ie!==At&&ie!==Fr)&&qn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=At,ie=ie!==At&&ie!==Mt&&T.mipmaps.length>0?Fr:At),s.texParameteri(P,s.TEXTURE_WRAP_S,De[T.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,De[T.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,De[T.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,vt[W]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,vt[ie]),T.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,be[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===At||T.minFilter!==Ba&&T.minFilter!==cn||T.type===vn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");s.texParameterf(P,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ot(P,T){let W=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",L),R(T));let ie=T.source,ee=p.get(ie);ee===void 0&&(ee={},p.set(ie,ee));let he=Y(T);if(he!==P.__cacheKey){ee[he]===void 0&&(ee[he]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,W=!0),ee[he].usedTimes++;let pe=ee[P.__cacheKey];pe!==void 0&&(ee[P.__cacheKey].usedTimes--,pe.usedTimes===0&&F(T)),P.__cacheKey=he,P.__webglTexture=ee[he].texture}return W}function Ge(P,T,W){return Math.floor(Math.floor(P/W)/T)}function Dt(P,T,W,ie){let he=P.updateRanges;if(he.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,W,ie,T.data);else{he.sort((we,D)=>we.start-D.start);let pe=0;for(let we=1;we<he.length;we++){let D=he[pe],K=he[we],se=D.start+D.count,ce=Ge(K.start,T.width,4),ve=Ge(D.start,T.width,4);K.start<=se+1&&ce===ve&&Ge(K.start+K.count-1,T.width,4)===ce?D.count=Math.max(D.count,K.start+K.count-D.start):(++pe,he[pe]=K)}he.length=pe+1;let J=t.getParameter(s.UNPACK_ROW_LENGTH),j=t.getParameter(s.UNPACK_SKIP_PIXELS),fe=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let we=0,D=he.length;we<D;we++){let K=he[we],se=Math.floor(K.start/4),ce=Math.ceil(K.count/4),ve=se%T.width,_e=Math.floor(se/T.width),Fe=ce,re=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(s.UNPACK_SKIP_ROWS,_e),t.texSubImage2D(s.TEXTURE_2D,0,ve,_e,Fe,re,W,ie,T.data)}P.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,J),t.pixelStorei(s.UNPACK_SKIP_PIXELS,j),t.pixelStorei(s.UNPACK_SKIP_ROWS,fe)}}function rt(P,T,W){let ie=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ie=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ie=s.TEXTURE_3D);let ee=ot(P,T),he=T.source;t.bindTexture(ie,P.__webglTexture,s.TEXTURE0+W);let pe=n.get(he);if(he.version!==pe.__version||ee===!0){if(t.activeTexture(s.TEXTURE0+W),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let re=Qe.getPrimaries(Qe.workingColorSpace),Ye=T.colorSpace===$n?null:Qe.getPrimaries(T.colorSpace),Ie=T.colorSpace===$n||re===Ye?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie)}t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let j=_(T.image,!1,i.maxTextureSize);j=Ue(T,j);let fe=r.convert(T.format,T.colorSpace),we=r.convert(T.type),D=y(T.internalFormat,fe,we,T.normalized,T.colorSpace,T.isVideoTexture);nt(ie,T);let K,se=T.mipmaps,ce=T.isVideoTexture!==!0,ve=pe.__version===void 0||ee===!0,_e=he.dataReady,Fe=w(T,j);if(T.isDepthTexture)D=x(T.format===Ai,T.type),ve&&(ce?t.texStorage2D(s.TEXTURE_2D,1,D,j.width,j.height):t.texImage2D(s.TEXTURE_2D,0,D,j.width,j.height,0,fe,we,null));else if(T.isDataTexture)if(se.length>0){ce&&ve&&t.texStorage2D(s.TEXTURE_2D,Fe,D,se[0].width,se[0].height);for(let re=0,Ye=se.length;re<Ye;re++)K=se[re],ce?_e&&t.texSubImage2D(s.TEXTURE_2D,re,0,0,K.width,K.height,fe,we,K.data):t.texImage2D(s.TEXTURE_2D,re,D,K.width,K.height,0,fe,we,K.data);T.generateMipmaps=!1}else ce?(ve&&t.texStorage2D(s.TEXTURE_2D,Fe,D,j.width,j.height),_e&&Dt(T,j,fe,we)):t.texImage2D(s.TEXTURE_2D,0,D,j.width,j.height,0,fe,we,j.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ce&&ve&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Fe,D,se[0].width,se[0].height,j.depth);for(let re=0,Ye=se.length;re<Ye;re++)if(K=se[re],T.format!==an)if(fe!==null)if(ce){if(_e)if(T.layerUpdates.size>0){let Ie=gu(K.width,K.height,T.format,T.type);for(let ye of T.layerUpdates){let Je=K.data.subarray(ye*Ie/K.data.BYTES_PER_ELEMENT,(ye+1)*Ie/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,re,0,0,ye,K.width,K.height,1,fe,Je)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,re,0,0,0,K.width,K.height,j.depth,fe,K.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,re,D,K.width,K.height,j.depth,0,K.data,0,0);else Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?_e&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,re,0,0,0,K.width,K.height,j.depth,fe,we,K.data):t.texImage3D(s.TEXTURE_2D_ARRAY,re,D,K.width,K.height,j.depth,0,fe,we,K.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ce&&ve&&t.texStorage2D(s.TEXTURE_2D,Fe,D,se[0].width,se[0].height);for(let re=0,Ye=se.length;re<Ye;re++)K=se[re],T.format!==an?fe!==null?ce?_e&&t.compressedTexSubImage2D(s.TEXTURE_2D,re,0,0,K.width,K.height,fe,K.data):t.compressedTexImage2D(s.TEXTURE_2D,re,D,K.width,K.height,0,K.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?_e&&t.texSubImage2D(s.TEXTURE_2D,re,0,0,K.width,K.height,fe,we,K.data):t.texImage2D(s.TEXTURE_2D,re,D,K.width,K.height,0,fe,we,K.data)}else if(T.isDataArrayTexture)if(ce){if(ve&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Fe,D,j.width,j.height,j.depth),_e)if(T.layerUpdates.size>0){let re=gu(j.width,j.height,T.format,T.type);for(let Ye of T.layerUpdates){let Ie=j.data.subarray(Ye*re/j.data.BYTES_PER_ELEMENT,(Ye+1)*re/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ye,j.width,j.height,1,fe,we,Ie)}T.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,fe,we,j.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,D,j.width,j.height,j.depth,0,fe,we,j.data);else if(T.isData3DTexture)ce?(ve&&t.texStorage3D(s.TEXTURE_3D,Fe,D,j.width,j.height,j.depth),_e&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,fe,we,j.data)):t.texImage3D(s.TEXTURE_3D,0,D,j.width,j.height,j.depth,0,fe,we,j.data);else if(T.isFramebufferTexture){if(ve)if(ce)t.texStorage2D(s.TEXTURE_2D,Fe,D,j.width,j.height);else{let re=j.width,Ye=j.height;for(let Ie=0;Ie<Fe;Ie++)t.texImage2D(s.TEXTURE_2D,Ie,D,re,Ye,0,fe,we,null),re>>=1,Ye>>=1}}else if(T.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let re=s.canvas;if(re.getAttribute("content")!=="drawable"&&re.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==re){re.appendChild(j),f.add(T),re.onpaint=Je=>{let $t=Je.changedElements;for(let jn of f)$t.includes(jn.image)&&(jn.needsUpdate=!0)},re.requestPaint();return}let Ye;try{Ye=re.getElementImageDefaultSize(j)}catch(Je){if(Je.name!=="InvalidStateError")throw Je;re.requestPaint();return}let Ie=Math.ceil(Ye.width),ye=Math.ceil(Ye.height);if(Ie===0||ye===0)return;(ve||P.__width!==Ie||P.__height!==ye)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Ie,ye,0,s.RGBA,s.UNSIGNED_BYTE,null),P.__width=Ie,P.__height=ye),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,j,{width:Ie,height:ye}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(se.length>0){if(ce&&ve){let re=He(se[0]);t.texStorage2D(s.TEXTURE_2D,Fe,D,re.width,re.height)}for(let re=0,Ye=se.length;re<Ye;re++)K=se[re],ce?_e&&t.texSubImage2D(s.TEXTURE_2D,re,0,0,fe,we,K):t.texImage2D(s.TEXTURE_2D,re,D,fe,we,K);T.generateMipmaps=!1}else if(ce){if(ve){let re=He(j);t.texStorage2D(s.TEXTURE_2D,Fe,D,re.width,re.height)}_e&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,fe,we,j)}else t.texImage2D(s.TEXTURE_2D,0,D,fe,we,j);M(T)&&T.mipmapsAutoUpdate===!0&&b(ie),pe.__version=he.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Gt(P,T,W){if(T.image.length!==6)return;let ie=ot(P,T),ee=T.source;t.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+W);let he=n.get(ee);if(ee.version!==he.__version||ie===!0){t.activeTexture(s.TEXTURE0+W);let pe=Qe.getPrimaries(Qe.workingColorSpace),J=T.colorSpace===$n?null:Qe.getPrimaries(T.colorSpace),j=T.colorSpace===$n||pe===J?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let fe=T.isCompressedTexture||T.image[0].isCompressedTexture,we=T.image[0]&&T.image[0].isDataTexture,D=[];for(let ye=0;ye<6;ye++)!fe&&!we?D[ye]=_(T.image[ye],!0,i.maxCubemapSize):D[ye]=we?T.image[ye].image:T.image[ye],D[ye]=Ue(T,D[ye]);let K=D[0],se=r.convert(T.format,T.colorSpace),ce=r.convert(T.type),ve=y(T.internalFormat,se,ce,T.normalized,T.colorSpace),_e=T.isVideoTexture!==!0,Fe=he.__version===void 0||ie===!0,re=ee.dataReady,Ye=w(T,K);nt(s.TEXTURE_CUBE_MAP,T);let Ie;if(T.isDepthTexture){if(ve=x(T.format===Ai,T.type),Fe)if(_e)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,ve,K.width,K.height);else for(let ye=0;ye<6;ye++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ve,K.width,K.height,0,se,ce,null)}else if(fe){_e&&Fe&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ye,ve,K.width,K.height);for(let ye=0;ye<6;ye++){Ie=D[ye].mipmaps;for(let Je=0;Je<Ie.length;Je++){let $t=Ie[Je];T.format!==an?se!==null?_e?re&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Je,0,0,$t.width,$t.height,se,$t.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Je,ve,$t.width,$t.height,0,$t.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_e?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Je,0,0,$t.width,$t.height,se,ce,$t.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Je,ve,$t.width,$t.height,0,se,ce,$t.data)}}}else{if(Ie=T.mipmaps,_e&&Fe){Ie.length>0&&Ye++;let ye=He(D[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ye,ve,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(we){_e?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,D[ye].width,D[ye].height,se,ce,D[ye].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ve,D[ye].width,D[ye].height,0,se,ce,D[ye].data);for(let Je=0;Je<Ie.length;Je++){let jn=Ie[Je].image[ye].image;_e?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Je+1,0,0,jn.width,jn.height,se,ce,jn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Je+1,ve,jn.width,jn.height,0,se,ce,jn.data)}}else{_e?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,se,ce,D[ye]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ve,se,ce,D[ye]);for(let Je=0;Je<Ie.length;Je++){let $t=Ie[Je];_e?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Je+1,0,0,se,ce,$t.image[ye]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Je+1,ve,se,ce,$t.image[ye])}}}M(T)&&T.mipmapsAutoUpdate===!0&&b(s.TEXTURE_CUBE_MAP),he.__version=ee.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function ct(P,T,W,ie,ee,he){let pe=r.convert(W.format,W.colorSpace),J=r.convert(W.type),j=y(W.internalFormat,pe,J,W.normalized,W.colorSpace),fe=n.get(T),we=n.get(W);if(we.__renderTarget=T,!fe.__hasExternalTextures){let D=Math.max(1,T.width>>he),K=Math.max(1,T.height>>he);ee===s.TEXTURE_3D||ee===s.TEXTURE_2D_ARRAY?t.texImage3D(ee,he,j,D,K,T.depth,0,pe,J,null):t.texImage2D(ee,he,j,D,K,0,pe,J,null)}t.bindFramebuffer(s.FRAMEBUFFER,P),de(T)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ie,ee,we.__webglTexture,0,Lt(T)):(ee===s.TEXTURE_2D||ee>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ie,ee,we.__webglTexture,he),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Vt(P,T,W){if(s.bindRenderbuffer(s.RENDERBUFFER,P),T.depthBuffer){let ie=T.depthTexture,ee=ie&&ie.isDepthTexture?ie.type:null,he=x(T.stencilBuffer,ee),pe=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;de(T)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Lt(T),he,T.width,T.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,Lt(T),he,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,he,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,pe,s.RENDERBUFFER,P)}else{let ie=T.textures;for(let ee=0;ee<ie.length;ee++){let he=ie[ee],pe=r.convert(he.format,he.colorSpace),J=r.convert(he.type),j=y(he.internalFormat,pe,J,he.normalized,he.colorSpace);de(T)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Lt(T),j,T.width,T.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,Lt(T),j,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,j,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function It(P,T,W){let ie=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=n.get(T.depthTexture);ee.__renderTarget=T;let he=ie?T.depthTexture.image[0]:T.depthTexture.image;(!ee.__webglTexture||he.width!==T.width||he.height!==T.height)&&(he.width=T.width,he.height=T.height,T.depthTexture.needsUpdate=!0),ie?ue(T.depthTexture,0):ae(T.depthTexture,0);let pe=ee.__webglTexture,J=Lt(T),j=ie?s.TEXTURE_CUBE_MAP_POSITIVE_X+W:s.TEXTURE_2D,fe=T.depthTexture.format===Ai?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===_i)de(T)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,fe,j,pe,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,fe,j,pe,0);else if(T.depthTexture.format===Ai)de(T)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,fe,j,pe,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,fe,j,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function on(P){let T=n.get(P),W=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let ie=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ie){let ee=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ie.removeEventListener("dispose",ee)};ie.addEventListener("dispose",ee),T.__depthDisposeCallback=ee}T.__boundDepthTexture=ie}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(W)for(let ie=0;ie<6;ie++)It(T.__webglFramebuffer[ie],P,ie);else P.texture.mipmaps.length>0?It(T.__webglFramebuffer[0],P,0):It(T.__webglFramebuffer,P,0);else if(W){T.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[ie]),T.__webglDepthbuffer[ie]===void 0)T.__webglDepthbuffer[ie]=s.createRenderbuffer(),Vt(T.__webglDepthbuffer[ie],P,!1);else{let ee=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,he=T.__webglDepthbuffer[ie];s.bindRenderbuffer(s.RENDERBUFFER,he),s.framebufferRenderbuffer(s.FRAMEBUFFER,ee,s.RENDERBUFFER,he)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),Vt(T.__webglDepthbuffer,P,!1);else{let ee=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,he=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,he),s.framebufferRenderbuffer(s.FRAMEBUFFER,ee,s.RENDERBUFFER,he)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function bn(P,T,W){let ie=n.get(P);T!==void 0&&ct(ie.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&on(P)}function Sn(P){let T=P.texture,W=n.get(P),ie=n.get(T);P.addEventListener("dispose",E),R(P);let ee=P.textures,he=P.isWebGLCubeRenderTarget===!0,pe=ee.length>1;if(pe||(ie.__webglTexture===void 0&&(ie.__webglTexture=s.createTexture()),ie.__version=T.version,a.memory.textures++),he){W.__webglFramebuffer=[];for(let J=0;J<6;J++)if(T.mipmaps.length>0){W.__webglFramebuffer[J]=[];for(let j=0;j<T.mipmaps.length;j++)W.__webglFramebuffer[J][j]=s.createFramebuffer()}else W.__webglFramebuffer[J]=s.createFramebuffer()}else{if(T.mipmaps.length>0){W.__webglFramebuffer=[];for(let J=0;J<T.mipmaps.length;J++)W.__webglFramebuffer[J]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(pe)for(let J=0,j=ee.length;J<j;J++){let fe=n.get(ee[J]);fe.__webglTexture===void 0&&(fe.__webglTexture=s.createTexture(),a.memory.textures++)}if(P.samples>0&&de(P)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let J=0;J<ee.length;J++){let j=ee[J];W.__webglColorRenderbuffer[J]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[J]);let fe=r.convert(j.format,j.colorSpace),we=r.convert(j.type),D=y(j.internalFormat,fe,we,j.normalized,j.colorSpace,P.isXRRenderTarget===!0),K=Lt(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,K,D,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+J,s.RENDERBUFFER,W.__webglColorRenderbuffer[J])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),Vt(W.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(he){t.bindTexture(s.TEXTURE_CUBE_MAP,ie.__webglTexture),nt(s.TEXTURE_CUBE_MAP,T);for(let J=0;J<6;J++)if(T.mipmaps.length>0)for(let j=0;j<T.mipmaps.length;j++)ct(W.__webglFramebuffer[J][j],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,j);else ct(W.__webglFramebuffer[J],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);M(T)?b(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(pe){for(let J=0,j=ee.length;J<j;J++){let fe=ee[J],we=n.get(fe),D=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(D=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(D,we.__webglTexture),nt(D,fe),ct(W.__webglFramebuffer,P,fe,s.COLOR_ATTACHMENT0+J,D,0),M(fe)&&b(D)}t.unbindTexture()}else{let J=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(J=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(J,ie.__webglTexture),nt(J,T),T.mipmaps.length>0)for(let j=0;j<T.mipmaps.length;j++)ct(W.__webglFramebuffer[j],P,T,s.COLOR_ATTACHMENT0,J,j);else ct(W.__webglFramebuffer,P,T,s.COLOR_ATTACHMENT0,J,0);M(T)?b(J):T.mipmaps.length>0&&s.texParameteri(J,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&on(P)}function V(P){let T=P.textures;for(let W=0,ie=T.length;W<ie;W++){let ee=T[W];if(M(ee)&&ee.mipmapsAutoUpdate===!0){let he=S(P),pe=n.get(ee).__webglTexture;t.bindTexture(he,pe),b(he),t.unbindTexture()}}}let Hn=[];function Pt(P){if(P.samples>0){if(de(P)===!1){let T=P.textures,W=P.width,ie=P.height,ee=s.COLOR_BUFFER_BIT,he=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pe=n.get(P),J=T.length>1;if(J)for(let fe=0;fe<T.length;fe++)t.bindFramebuffer(s.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,pe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let fe=0;fe<T.length;fe++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ee|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ee|=s.STENCIL_BUFFER_BIT)),J){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,pe.__webglColorRenderbuffer[fe]);let we=n.get(T[fe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,we,0)}s.blitFramebuffer(0,0,W,ie,0,0,W,ie,ee,s.NEAREST),o===!0&&(Hn.length=0,Hn.push(s.COLOR_ATTACHMENT0+fe),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Hn.push(he),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Hn))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),J)for(let fe=0;fe<T.length;fe++){t.bindFramebuffer(s.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.RENDERBUFFER,pe.__webglColorRenderbuffer[fe]);let we=n.get(T[fe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,pe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.TEXTURE_2D,we,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&o){let T=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function Lt(P){return Math.min(i.maxSamples,P.samples)}function de(P){let T=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Jt(P){let T=a.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function Ue(P,T){let W=P.colorSpace,ie=P.format,ee=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||W!==En&&W!==$n&&(Qe.getTransfer(W)===gt?(ie!==an||ee!==Ln)&&Pe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Oe("WebGLTextures: Unsupported texture color space:",W)),T}function He(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=oe,this.resetTextureUnits=H,this.getTextureUnits=Q,this.setTextureUnits=te,this.setTexture2D=ae,this.setTexture2DArray=ne,this.setTexture3D=xe,this.setTextureCube=ue,this.rebindTextures=bn,this.setupRenderTarget=Sn,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=on,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=de,this.dispose=U}function Ty(s,e){function t(n,i=$n){let r,a=Qe.getTransfer(i);if(n===Ln)return s.UNSIGNED_BYTE;if(n===Al)return s.UNSIGNED_SHORT_4_4_4_4;if(n===El)return s.UNSIGNED_SHORT_5_5_5_1;if(n===eu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===tu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===jh)return s.BYTE;if(n===Qh)return s.SHORT;if(n===Or)return s.UNSIGNED_SHORT;if(n===Tl)return s.INT;if(n===On)return s.UNSIGNED_INT;if(n===vn)return s.FLOAT;if(n===Xt)return s.HALF_FLOAT;if(n===nu)return s.ALPHA;if(n===iu)return s.RGB;if(n===an)return s.RGBA;if(n===_i)return s.DEPTH_COMPONENT;if(n===Ai)return s.DEPTH_STENCIL;if(n===Rl)return s.RED;if(n===Cl)return s.RED_INTEGER;if(n===vs)return s.RG;if(n===Il)return s.RG_INTEGER;if(n===Pl)return s.RGBA_INTEGER;if(n===za||n===ka||n===Ga||n===Va)if(a===gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===za)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===za)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ka)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ga)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Va)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ll||n===Nl||n===Dl||n===Ul)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ll)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Nl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Dl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ul)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Fl||n===Ol||n===Bl||n===zl||n===kl||n===Ha||n===Gl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Fl||n===Ol)return a===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Bl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===zl)return r.COMPRESSED_R11_EAC;if(n===kl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ha)return r.COMPRESSED_RG11_EAC;if(n===Gl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Vl||n===Hl||n===Wl||n===Xl||n===ql||n===Yl||n===$l||n===Kl||n===Zl||n===Jl||n===jl||n===Ql||n===ec||n===tc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Vl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Hl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Wl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Xl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ql)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Yl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$l)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Kl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Zl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Jl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===jl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ql)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ec)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===tc)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===nc||n===ic||n===sc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===nc)return a===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ic)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===sc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===rc||n===ac||n===Wa||n===oc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===rc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ac)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===oc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ws?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var Ay=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ey=`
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

}`,Au=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new wa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new rn({vertexShader:Ay,fragmentShader:Ey,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $e(new ci(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Eu=class extends yi{constructor(e,t){super();let n=this,i=null,r=1,a=null,l="local-floor",o=1,c=null,h=null,f=null,u=null,p=null,g=null,v=typeof XRWebGLBinding<"u",m=new Au,d={},_=t.getContextAttributes(),M=null,b=null,S=[],y=[],x=new Le,w=null,R=null,C=new Ht;C.viewport=new st;let L=new Ht;L.viewport=new st;let E=[C,L],I=new bl,N=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ae=S[Y];return ae===void 0&&(ae=new br,S[Y]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(Y){let ae=S[Y];return ae===void 0&&(ae=new br,S[Y]=ae),ae.getGripSpace()},this.getHand=function(Y){let ae=S[Y];return ae===void 0&&(ae=new br,S[Y]=ae),ae.getHandSpace()};function k(Y){let ae=y.indexOf(Y.inputSource);if(ae===-1)return;let ne=S[ae];ne!==void 0&&(ne.update(Y.inputSource,Y.frame,c||a),ne.dispatchEvent({type:Y.type,data:Y.inputSource}))}function F(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",F),i.removeEventListener("inputsourceschange",G);for(let Y=0;Y<S.length;Y++){let ae=y[Y];ae!==null&&(y[Y]=null,S[Y].disconnect(ae))}N=null,U=null,m.reset();for(let Y in d)delete d[Y];if(e.setRenderTarget(M),p=null,u=null,f=null,i=null,b=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(x.width,x.height,!1),R!==null){let Y=R.camera;Y.fov=R.fov,Y.zoom=R.zoom,Y.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Pe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){l=Y,n.isPresenting===!0&&Pe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(i,t)),f},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(M=e.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",F),i.addEventListener("inputsourceschange",G),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,xe=null,ue=null;_.depth&&(ue=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=_.stencil?Ai:_i,xe=_.stencil?Ws:On);let De={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(De),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new Ut(u.textureWidth,u.textureHeight,{format:an,type:Ln,depthTexture:new li(u.textureWidth,u.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ne={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,t,ne),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new Ut(p.framebufferWidth,p.framebufferHeight,{format:an,type:Ln,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await i.requestReferenceSpace(l),oe.setContext(i),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function G(Y){for(let ae=0;ae<Y.removed.length;ae++){let ne=Y.removed[ae],xe=y.indexOf(ne);xe>=0&&(y[xe]=null,S[xe].disconnect(ne))}for(let ae=0;ae<Y.added.length;ae++){let ne=Y.added[ae],xe=y.indexOf(ne);if(xe===-1){for(let De=0;De<S.length;De++)if(De>=y.length){y.push(ne),xe=De;break}else if(y[De]===null){y[De]=ne,xe=De;break}if(xe===-1)break}let ue=S[xe];ue&&ue.connect(ne)}}function O(Y,ae){ae===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ae.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let ae=Y.near,ne=Y.far;m.texture!==null&&(m.depthNear>0&&(ae=m.depthNear),m.depthFar>0&&(ne=m.depthFar)),I.near=L.near=C.near=ae,I.far=L.far=C.far=ne,(N!==I.near||U!==I.far)&&(i.updateRenderState({depthNear:I.near,depthFar:I.far}),N=I.near,U=I.far),I.layers.mask=Y.layers.mask|6,C.layers.mask=I.layers.mask&-5,L.layers.mask=I.layers.mask&-3;let xe=Y.parent,ue=I.cameras;O(I,xe);for(let De=0;De<ue.length;De++)O(ue[De],xe);I.projectionMatrix.copy(C.projectionMatrix),I.projectionMatrixInverse.copy(C.projectionMatrixInverse),R===null&&Y.isPerspectiveCamera&&(R={camera:Y,fov:Y.fov,zoom:Y.zoom}),H(Y,I,xe)};function H(Y,ae,ne){ne===null?Y.matrix.copy(ae.matrixWorld):(Y.matrix.copy(ne.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ae.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ae.projectionMatrix),Y.projectionMatrixInverse.copy(ae.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ds*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&p===null))return o},this.setFoveation=function(Y){o=Y,u!==null&&(u.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(Y){return d[Y]};let Q=null;function te(Y,ae){if(h=ae.getViewerPose(c||a),g=ae,h!==null){let ne=h.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let xe=!1;ne.length!==I.cameras.length&&(I.cameras.length=0,xe=!0);for(let be=0;be<ne.length;be++){let nt=ne[be],ot=null;if(p!==null)ot=p.getViewport(nt);else{let Dt=f.getViewSubImage(u,nt);ot=Dt.viewport,be===0&&(e.setRenderTargetTextures(b,Dt.colorTexture,Dt.depthStencilTexture),e.setRenderTarget(b))}let Ge=E[be];Ge===void 0&&(Ge=new Ht,Ge.layers.enable(be),Ge.viewport=new st,E[be]=Ge),Ge.matrix.fromArray(nt.transform.matrix),Ge.matrix.decompose(Ge.position,Ge.quaternion,Ge.scale),Ge.projectionMatrix.fromArray(nt.projectionMatrix),Ge.projectionMatrixInverse.copy(Ge.projectionMatrix).invert(),Ge.viewport.set(ot.x,ot.y,ot.width,ot.height),be===0&&(I.matrix.copy(Ge.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),xe===!0&&I.cameras.push(Ge)}let ue=i.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let be=f.getDepthInformation(ne[0]);be&&be.isValid&&be.texture&&m.init(be,i.renderState)}if(ue&&ue.includes("camera-access")&&v){e.state.unbindTexture(),f=n.getBinding();for(let be=0;be<ne.length;be++){let nt=ne[be].camera;if(nt){let ot=d[nt];ot||(ot=new wa,d[nt]=ot);let Ge=f.getCameraImage(nt);ot.sourceTexture=Ge}}}}for(let ne=0;ne<S.length;ne++){let xe=y[ne],ue=S[ne];xe!==null&&ue!==void 0&&ue.update(xe,ae,c||a)}Q&&Q(Y,ae),ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ae}),g=null}let oe=new Rp;oe.setAnimationLoop(te),this.setAnimationLoop=function(Y){Q=Y},this.dispose=function(){}}},Ry=new Be,Bp=new Ve;Bp.set(-1,0,0,0,1,0,0,0,1);function Cy(s,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,du(s)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function i(m,d,_,M,b){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(m,d):d.isMeshLambertMaterial?(r(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(m,d),u(m,d),d.isMeshPhysicalMaterial&&p(m,d,b)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),v(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&l(m,d)):d.isPointsMaterial?o(m,d,_,M):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===ln&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===ln&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let _=e.get(d),M=_.envMap,b=_.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(Ry.makeRotationFromEuler(b)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Bp),m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function l(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function o(m,d,_,M){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*_,m.scale.value=M*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function u(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,_){m.ior.value=d.ior,d.diffuseRoughness>0&&(m.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===ln&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.retroreflectivity>0&&(m.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){let _=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Iy(s,e,t,n){let i={},r={};function a(_,M){let b=M.program;n.uniformBlockBinding(_,b,i[_.id])}function l(_,M){let b=i[_.id];b===void 0&&(g(_),b=o(_),i[_.id]=b,_.addEventListener("dispose",m));let S=M.program;n.updateUBOMapping(_,S);let y=e.render.frame;r[_.id]!==y&&(c(_),r[_.id]=y)}function o(_){let M=s.createBuffer(),b=_.__size,S=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,b,S),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function c(_){let M=i[_.id],b=_.uniforms,S=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let y=0,x=b.length;y<x;y++){let w=b[y];if(Array.isArray(w))for(let R=0,C=w.length;R<C;R++)h(w[R],y,R,S);else h(w,y,0,S)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(_,M,b,S){if(u(_,M,b,S)===!0){let y=_.__offset,x=_.value;if(Array.isArray(x)){let w=0;for(let R=0;R<x.length;R++){let C=x[R],L=v(C,!0);f(C,_.__data,w),w+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,_.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,y,_.__data)}}function f(_,M,b){typeof _=="number"||typeof _=="boolean"?M[b]=_:_.isMatrix3?(M[b]=_.elements[0],M[b+1]=_.elements[1],M[b+2]=_.elements[2],M[b+3]=0,M[b+4]=_.elements[3],M[b+5]=_.elements[4],M[b+6]=_.elements[5],M[b+7]=0,M[b+8]=_.elements[6],M[b+9]=_.elements[7],M[b+10]=_.elements[8],M[b+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-b),b):_.toArray(M,b)}function u(_,M,b,S){let y=_.value,x=M+"_"+b;if(Array.isArray(y)){S[x]===void 0&&(S[x]=[]);let w=S[x],R=!1;for(let C=0;C<y.length;C++)p(y[C],w,C)===!0&&(R=!0);return R}return p(y,S,x)}function p(_,M,b){if(M[b]===void 0)return typeof _=="number"||typeof _=="boolean"?M[b]=_:ArrayBuffer.isView(_)?M[b]=_.slice():M[b]=_.clone(),!0;{let S=M[b];if(typeof _=="number"||typeof _=="boolean"){if(S!==_)return M[b]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(S.equals(_)===!1)return S.copy(_),!0}}return!1}function g(_){let M=_.uniforms,b=0,S=16;for(let x=0,w=M.length;x<w;x++){let R=Array.isArray(M[x])?M[x]:[M[x]];for(let C=0,L=R.length;C<L;C++){let E=R[C],I=Array.isArray(E.value)?E.value:[E.value],N=Array.isArray(M[x])||Array.isArray(E.value),U=b;for(let F=0,G=I.length;F<G;F++){let O=I[F],H=v(O,N),Q=b%S,te=Q%H.boundary,oe=Q+te;b+=te,oe!==0&&S-oe<H.storage&&(b+=S-oe),F===0&&(U=b),b+=H.storage}let k=E.type==="int"?Int32Array:E.type==="uint"?Uint32Array:Float32Array;E.__data=new k((b-U)/Float32Array.BYTES_PER_ELEMENT),E.__offset=U}}let y=b%S;return y>0&&(b+=S-y),_.__size=b,_.__cache={},this}function v(_,M){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=16,b.storage=48):_.isMatrix4?(b.boundary=16,b.storage=64):_.isTexture?Pe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):Pe("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(_){let M=_.target;M.removeEventListener("dispose",m),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function d(){for(let _ in i)s.deleteBuffer(i[_]);i={},r={}}return{bind:a,update:l,dispose:d}}var Py=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ri=null;function Ly(){return Ri===null&&(Ri=new bi(Py,16,16,vs,Xt),Ri.name="DFG_LUT",Ri.minFilter=Mt,Ri.magFilter=Mt,Ri.wrapS=An,Ri.wrapT=An,Ri.generateMipmaps=!1,Ri.needsUpdate=!0),Ri}var mc=class{constructor(e={}){let{canvas:t=Qd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Ln}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let v=p,m=new Set([Pl,Il,Cl]),d=new Set([Ln,On,Or,Ws,Al,El]),_=new Uint32Array(4),M=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,y=null,x=[],w=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,L=!1,E=null,I=null,N=null,U=null;this._outputColorSpace=Tt;let k=0,F=0,G=null,O=-1,H=null,Q=new st,te=new st,oe=null,Y=new Ce(0),ae=0,ne=t.width,xe=t.height,ue=1,De=null,vt=null,be=new st(0,0,ne,xe),nt=new st(0,0,ne,xe),ot=!1,Ge=new ms,Dt=new hl,rt=!1,Gt=!1,ct=new Be,Vt=new B,It=new st,on={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},bn=!1;function Sn(){return G===null?ue:1}let V=n;function Hn(A,z){return t.getContext(A,z)}let Pt,Lt,de,Jt,Ue,He,P,T,W,ie,ee,he,pe,J,j,fe,we,D,K,se,ce,ve,_e;try{let A={alpha:!0,depth:i,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ye,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",ye,!1),V===null){let z="webgl2";if(V=Hn(z,A),V===null)throw Hn(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Fe()}catch(A){throw t.removeEventListener("webglcontextlost",Ye,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),Oe("WebGLRenderer: "+A.message),A}function Fe(){Pt=new Hv(V),Pt.init(),ce=new Ty(V,Pt),Lt=new Lv(V,Pt,e,ce),de=new Sy(V,Pt),Lt.reversedDepthBuffer&&u&&de.buffers.depth.setReversed(!0),I=V.createFramebuffer(),N=V.createFramebuffer(),U=V.createFramebuffer(),Jt=new qv(V),Ue=new cy,He=new wy(V,Pt,de,Ue,Lt,ce,Jt),P=new Vv(C),T=new Xg(V),ve=new Iv(V,T),W=new Wv(V,T,Jt,ve),ie=new $v(V,W,T,ve,Jt),D=new Yv(V,Lt,He),j=new Nv(Ue),ee=new ly(C,P,Pt,Lt,ve,j),he=new Cy(C,Ue),pe=new uy,J=new xy(Pt),we=new Cv(C,P,de,ie,g,o),fe=new by(C,ie,Lt),_e=new Iy(V,Jt,Lt,de),K=new Pv(V,Pt,Jt),se=new Xv(V,Pt,Jt),Jt.programs=ee.programs,C.capabilities=Lt,C.extensions=Pt,C.properties=Ue,C.renderLists=pe,C.shadowMap=fe,C.state=de,C.info=Jt}v!==Ln&&(R=new Zv(v,t.width,t.height,l,i,r));let re=new Eu(C,V);this.xr=re,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let A=Pt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Pt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(A){A===void 0||A===ue||(ue=A,this.setSize(ne,xe,!1))},this.getSize=function(A){return A.set(ne,xe)},this.setSize=function(A,z,$=!0){if(re.isPresenting){Pe("WebGLRenderer: Can't change size while VR device is presenting.");return}ne=A,xe=z,t.width=Math.floor(A*ue),t.height=Math.floor(z*ue),$===!0&&(t.style.width=A+"px",t.style.height=z+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,A,z)},this.getDrawingBufferSize=function(A){return A.set(ne*ue,xe*ue).floor()},this.setDrawingBufferSize=function(A,z,$){ne=A,xe=z,ue=$,t.width=Math.floor(A*$),t.height=Math.floor(z*$),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,A,z)},this.setEffects=function(A){if(v===Ln){Oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let z=0;z<A.length;z++)if(A[z].isOutputPass===!0){Pe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(Q)},this.getViewport=function(A){return A.copy(be)},this.setViewport=function(A,z,$,X){A.isVector4?be.set(A.x,A.y,A.z,A.w):be.set(A,z,$,X),de.viewport(Q.copy(be).multiplyScalar(Sn()).round())},this.getScissor=function(A){return A.copy(nt)},this.setScissor=function(A,z,$,X){A.isVector4?nt.set(A.x,A.y,A.z,A.w):nt.set(A,z,$,X),de.scissor(te.copy(nt).multiplyScalar(Sn()).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(A){de.setScissorTest(ot=A)},this.setOpaqueSort=function(A){De=A},this.setTransparentSort=function(A){vt=A},this.getClearColor=function(A){return A.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor(...arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha(...arguments)},this.clear=function(A=!0,z=!0,$=!0){let X=0;if(A){let q=!1;if(G!==null){let me=G.texture.format;q=m.has(me)}if(q){let me=G.texture.type,Te=d.has(me),ge=we.getClearColor(),Se=we.getClearAlpha(),Ne=ge.r,ze=ge.g,lt=ge.b;Te?(_[0]=Ne,_[1]=ze,_[2]=lt,_[3]=Se,V.clearBufferuiv(V.COLOR,0,_)):(M[0]=Ne,M[1]=ze,M[2]=lt,M[3]=Se,V.clearBufferiv(V.COLOR,0,M))}else X|=V.COLOR_BUFFER_BIT}z&&(X|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(X|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&V.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),E=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Ye,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),R!==null&&R.dispose(),we.dispose(),pe.dispose(),J.dispose(),He.dispose(),Ue.dispose(),P.dispose(),ie.dispose(),W.dispose(),ve.dispose(),_e.dispose(),ee.dispose(),re.dispose(),re.removeEventListener("sessionstart",Sf),re.removeEventListener("sessionend",wf),ws.stop()};function Ye(A){A.preventDefault(),da("WebGLRenderer: Context Lost."),L=!0}function Ie(){da("WebGLRenderer: Context Restored."),L=!1;let A=Jt.autoReset,z=fe.enabled,$=fe.autoUpdate,X=fe.needsUpdate,q=fe.type;Fe(),Jt.autoReset=A,fe.enabled=z,fe.autoUpdate=$,fe.needsUpdate=X,fe.type=q}function ye(A){Oe("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Je(A){let z=A.target;z.removeEventListener("dispose",Je),$t(z)}function $t(A){jn(A),Ue.remove(A)}function jn(A){let z=Ue.get(A).programs;z!==void 0&&(z.forEach(function($){ee.releaseProgram($)}),(A.isShaderMaterial||A.isNodeMaterial)&&ee.releaseShaderCache(A))}this.renderBufferDirect=function(A,z,$,X,q,me){z===null&&(z=on);let Te=q.isMesh&&q.matrixWorld.determinantAffine()<0,ge=Um(A,z,$,X,q);de.setMaterial(X,Te);let Se=$.index,Ne=1;if(X.wireframe===!0){if(Se=W.getWireframeAttribute($),Se===void 0)return;Ne=2}let ze=$.drawRange,lt=$.attributes.position,Re=ze.start*Ne,it=(ze.start+ze.count)*Ne;me!==null&&(Re=Math.max(Re,me.start*Ne),it=Math.min(it,(me.start+me.count)*Ne)),Se!==null?(Re=Math.max(Re,0),it=Math.min(it,Se.count)):lt!=null&&(Re=Math.max(Re,0),it=Math.min(it,lt.count));let Bt=it-Re;if(Bt<0||Bt===1/0)return;ve.setup(q,X,ge,$,Se);let wt,_t=K;if(Se!==null&&(wt=T.get(Se),_t=se,_t.setIndex(wt)),q.isMesh)X.wireframe===!0?(de.setLineWidth(X.wireframeLinewidth*Sn()),_t.setMode(V.LINES)):_t.setMode(V.TRIANGLES);else if(q.isLine){let fn=X.linewidth;fn===void 0&&(fn=1),de.setLineWidth(fn*Sn()),q.isLineSegments?_t.setMode(V.LINES):q.isLineLoop?_t.setMode(V.LINE_LOOP):_t.setMode(V.LINE_STRIP)}else q.isPoints?_t.setMode(V.POINTS):q.isSprite&&_t.setMode(V.TRIANGLES);if(q.isBatchedMesh)if(Pt.get("WEBGL_multi_draw"))_t.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let fn=q._multiDrawStarts,Ae=q._multiDrawCounts,wn=q._multiDrawCount,mt=Se?T.get(Se).bytesPerElement:1,Ts=Ue.get(X).currentProgram.getUniforms();for(let dn=0;dn<wn;dn++)Ts.setValue(V,"_gl_DrawID",dn),_t.render(fn[dn]/mt,Ae[dn])}else if(q.isInstancedMesh)_t.renderInstances(Re,Bt,q.count);else if($.isInstancedBufferGeometry){let fn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ae=Math.min($.instanceCount,fn);_t.renderInstances(Re,Bt,Ae)}else _t.render(Re,Bt)};function bf(A,z,$,X){E!==null&&A.isNodeMaterial&&E.setObject(X,A),rt===!0&&j.setState(A,$,!1),A.transparent===!0&&A.side===Rt&&A.forceSinglePass===!1?(A.side=ln,A.needsUpdate=!0,Qr(A,z,X),A.side=Ti,A.needsUpdate=!0,Qr(A,z,X),A.side=Rt):Qr(A,z,X)}this.compile=function(A,z,$=null){$===null&&($=A),E!==null&&E.renderStart(A,z,$),y=J.get($),y.init(z),w.push(y),$.traverseVisible(function(q){q.isLight&&q.layers.test(z.layers)&&(y.pushLight(q),q.castShadow&&y.pushShadow(q))}),A!==$&&A.traverseVisible(function(q){q.isLight&&q.layers.test(z.layers)&&(y.pushLight(q),q.castShadow&&y.pushShadow(q))}),y.setupLights(),E!==null&&E.updateLights(y.state.lightsArray),Gt=this.localClippingEnabled,rt=j.init(this.clippingPlanes,Gt),rt===!0&&j.setGlobalState(this.clippingPlanes,z),E!==null&&fe.render(y.state.shadowsArray,$,z);let X=new Set;return A.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let me=q.material;if(me)if(Array.isArray(me))for(let Te=0;Te<me.length;Te++){let ge=me[Te];bf(ge,$,z,q),X.add(ge)}else bf(me,$,z,q),X.add(me)}),y=w.pop(),E!==null&&E.renderEnd(),X},this.compileAsync=function(A,z,$=null){let X=this.compile(A,z,$);return new Promise(q=>{function me(){if(X.forEach(function(Te){let Se=Ue.get(Te).currentProgram;(Se===void 0||Se.isReady())&&X.delete(Te)}),X.size===0){q(A);return}setTimeout(me,10)}Pt.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let jc=null;function Nm(A){jc&&jc(A)}function Sf(){ws.stop()}function wf(){ws.start()}let ws=new Rp;ws.setAnimationLoop(Nm),typeof self<"u"&&ws.setContext(self),this.setAnimationLoop=function(A){jc=A,re.setAnimationLoop(A),A===null?ws.stop():ws.start()},re.addEventListener("sessionstart",Sf),re.addEventListener("sessionend",wf),this.render=function(A,z){if(z!==void 0&&z.isCamera!==!0){Oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;E!==null&&E.renderStart(A,z);let $=re.enabled===!0&&re.isPresenting===!0,X=R!==null&&(G===null||$)&&R.begin(C,G);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(z),z=re.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,z,G),y=J.get(A,w.length),y.init(z),y.state.textureUnits=He.getTextureUnits(),w.push(y),ct.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Dt.setFromArrayCamera(z):Ge.setFromProjectionMatrix(ct,Xn,z.reversedDepth),Gt=this.localClippingEnabled,rt=j.init(this.clippingPlanes,Gt),S=pe.get(A,x.length),S.init(),x.push(S),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){let Te=C.xr.getDepthSensingMesh();Te!==null&&Qc(Te,z,-1/0,C.sortObjects)}Qc(A,z,0,C.sortObjects),S.finish(),E!==null&&E.updateLights(y.state.lightsArray),C.sortObjects===!0&&S.sort(De,vt),bn=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,bn&&we.addToRenderList(S,A),this.info.autoReset===!0&&this.info.reset(),rt===!0&&j.beginShadows();let q=y.state.shadowsArray;if(fe.render(q,A,z),rt===!0&&j.endShadows(),(X&&R.hasRenderPass())===!1){let Te=S.opaque,ge=S.transmissive;if(y.setupLights(),z.isArrayCamera){let Se=z.cameras;if(ge.length>0)for(let Ne=0,ze=Se.length;Ne<ze;Ne++){let lt=Se[Ne];Af(Te,ge,A,lt)}bn&&we.render(A);for(let Ne=0,ze=Se.length;Ne<ze;Ne++){let lt=Se[Ne];Tf(S,A,lt,lt.viewport)}}else ge.length>0&&Af(Te,ge,A,z),bn&&we.render(A),Tf(S,A,z)}G!==null&&F===0&&(He.updateMultisampleRenderTarget(G),He.updateRenderTargetMipmap(G)),X&&R.end(C),A.isScene===!0&&A.onAfterRender(C,A,z),ve.resetDefaultState(),O=-1,H=null,w.pop(),w.length>0?(y=w[w.length-1],He.setTextureUnits(y.state.textureUnits),rt===!0&&j.setGlobalState(C.clippingPlanes,y.state.camera)):y=null,x.pop(),x.length>0?S=x[x.length-1]:S=null,E!==null&&E.renderEnd()};function Qc(A,z,$,X){if(A.visible===!1)return;if(A.layers.test(z.layers)){if(A.isGroup)$=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(z);else if(A.isLight)y.pushLight(A),A.castShadow&&y.pushShadow(A);else if(A.isSprite){let Te=z.isArrayCamera?Dt:Ge;if(!A.frustumCulled||A.intersectsFrustum(Te)){X&&It.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ct);let ge=ie.update(A),Se=A.material;Se.visible&&S.push(A,ge,Se,$,It.z,null,z)}}else if(A.isMesh||A.isLine||A.isPoints){let Te=z.isArrayCamera?Dt:Ge;if(!A.frustumCulled||A.intersectsFrustum(Te)){let ge=ie.update(A),Se=A.material;if(X&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),It.copy(A.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),It.copy(ge.boundingSphere.center)),It.applyMatrix4(A.matrixWorld).applyMatrix4(ct)),Array.isArray(Se)){let Ne=ge.groups;for(let ze=0,lt=Ne.length;ze<lt;ze++){let Re=Ne[ze],it=Se[Re.materialIndex];it&&it.visible&&S.push(A,ge,it,$,It.z,Re,z)}}else Se.visible&&S.push(A,ge,Se,$,It.z,null,z)}}}let me=A.children;for(let Te=0,ge=me.length;Te<ge;Te++)Qc(me[Te],z,$,X)}function Tf(A,z,$,X){let{opaque:q,transmissive:me,transparent:Te}=A;y.setupLightsView($),rt===!0&&j.setGlobalState(C.clippingPlanes,$),X&&de.viewport(Q.copy(X)),q.length>0&&yo(q,z,$),me.length>0&&yo(me,z,$),Te.length>0&&yo(Te,z,$),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function Af(A,z,$,X){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[X.id]===void 0){let Re=Pt.has("EXT_color_buffer_half_float")||Pt.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[X.id]=new Ut(1,1,{generateMipmaps:!0,type:Re?Xt:Ln,minFilter:cn,samples:Math.max(4,Lt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qe.workingColorSpace})}let me=y.state.transmissionRenderTarget[X.id],Te=X.viewport||Q;me.setSize(Te.z*C.transmissionResolutionScale,Te.w*C.transmissionResolutionScale);let ge=C.getRenderTarget(),Se=C.getActiveCubeFace(),Ne=C.getActiveMipmapLevel();C.setRenderTarget(me),C.getClearColor(Y),ae=C.getClearAlpha(),ae<1&&C.setClearColor(16777215,.5),C.clear(),bn&&we.render($);let ze=C.toneMapping;C.toneMapping=Yn;let lt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),y.setupLightsView(X),rt===!0&&j.setGlobalState(C.clippingPlanes,X),yo(A,$,X),He.updateMultisampleRenderTarget(me),He.updateRenderTargetMipmap(me),Pt.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let it=0,Bt=z.length;it<Bt;it++){let wt=z[it],{object:_t,geometry:fn,material:Ae,group:wn}=wt;if(Ae.side===Rt&&_t.layers.test(X.layers)){let mt=Ae.side;Ae.side=ln,Ae.needsUpdate=!0,Ef(_t,$,X,fn,Ae,wn),Ae.side=mt,Ae.needsUpdate=!0,Re=!0}}Re===!0&&(He.updateMultisampleRenderTarget(me),He.updateRenderTargetMipmap(me))}C.setRenderTarget(ge,Se,Ne),C.setClearColor(Y,ae),lt!==void 0&&(X.viewport=lt),C.toneMapping=ze}function yo(A,z,$){let X=z.isScene===!0?z.overrideMaterial:null;for(let q=0,me=A.length;q<me;q++){let Te=A[q],{object:ge,geometry:Se,group:Ne}=Te,ze=Te.material;ze.allowOverride===!0&&X!==null&&(ze=X),ge.layers.test($.layers)&&Ef(ge,z,$,Se,ze,Ne)}}function Ef(A,z,$,X,q,me){E!==null&&q.isNodeMaterial&&E.setObject(A,q),A.onBeforeRender(C,z,$,X,q,me),A.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),q.onBeforeRender(C,z,$,X,A,me),q.transparent===!0&&q.side===Rt&&q.forceSinglePass===!1?(q.side=ln,q.needsUpdate=!0,C.renderBufferDirect($,z,X,q,A,me),q.side=Ti,q.needsUpdate=!0,C.renderBufferDirect($,z,X,q,A,me),q.side=Rt):C.renderBufferDirect($,z,X,q,A,me),A.onAfterRender(C,z,$,X,q,me)}function Rf(A){let z=0;for(let $ of A)$.texture!==null&&z++;return z}function Qr(A,z,$){z.isScene!==!0&&(z=on);let X=Ue.get(A),q=y.state.lights,me=y.state.shadowsArray,Te=q.state.version,ge=ee.getParameters(A,q.state,me,z,$,y.state.lightProbeGridArray),Se=ee.getProgramCacheKey(ge),Ne=X.programs;X.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?z.environment:null,X.fog=z.fog;let ze=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;X.envMap=P.get(A.envMap||X.environment,ze),X.envMapRotation=X.environment!==null&&A.envMap===null?z.environmentRotation:A.envMapRotation,Ne===void 0&&(A.addEventListener("dispose",Je),Ne=new Map,X.programs=Ne,X.programVariants=new Map);let lt=Ne.get(Se);if(lt!==void 0){if(X.currentProgram===lt&&X.lightsStateVersion===Te)return If(A,ge),lt}else ge.uniforms=ee.getUniforms(A),E!==null&&A.isNodeMaterial&&E.build(A,$,ge),A.onBeforeCompile(ge,C),lt=ee.acquireProgram(ge,Se),Ne.set(Se,lt),X.uniforms=ge.uniforms;let Re=X.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Re.clippingPlanes=j.uniform),If(A,ge),X.needsLights=Om(A),X.lightsStateVersion=Te,X.needsLights&&(Re.ambientLightColor.value=q.state.ambient,Re.sunLights.value=q.state.sun,Re.sunLightShadows.value=q.state.sunShadow,Re.directionalLights.value=q.state.directional,Re.directionalLightShadows.value=q.state.directionalShadow,Re.spotLights.value=q.state.spot,Re.spotLightShadows.value=q.state.spotShadow,Re.rectAreaLights.value=q.state.rectArea,Re.ltc_1.value=q.state.rectAreaLTC1,Re.ltc_2.value=q.state.rectAreaLTC2,Re.pointLights.value=q.state.point,Re.pointLightShadows.value=q.state.pointShadow,Re.hemisphereLights.value=q.state.hemi,Re.sunShadowMatrix.value=q.state.sunShadowMatrix,Re.sunShadowCascade.value=q.state.sunShadowCascade,Re.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Re.spotLightMatrix.value=q.state.spotLightMatrix,Re.spotLightMap.value=q.state.spotLightMap,Re.pointShadowMatrix.value=q.state.pointShadowMatrix),X.numLightProbeGrids=Rf(y.state.lightProbeGridArray),X.currentProgram=lt,X.uniformsList=null,lt}function Dm(A,z,$,X,q){let me=Ue.get(A),Te=me.currentProgram.id+","+X+","+q,ge=me.programVariants.get(Te);return ge===void 0?(ge=Qr(A,z,$),me.programVariants.set(Te,ge)):(me.currentProgram=ge,me.uniformsList=null,me.outputColorSpace=X,me.toneMapping=q),ge}function Cf(A){if(A.uniformsList===null){let z=A.currentProgram.getUniforms();A.uniformsList=zr.seqWithValue(z.seq,A.uniforms)}return A.uniformsList}function If(A,z){let $=Ue.get(A);$.outputColorSpace=z.outputColorSpace,$.batching=z.batching,$.batchingColor=z.batchingColor,$.instancing=z.instancing,$.instancingColor=z.instancingColor,$.instancingMorph=z.instancingMorph,$.skinning=z.skinning,$.morphTargets=z.morphTargets,$.morphNormals=z.morphNormals,$.morphColors=z.morphColors,$.morphTargetsCount=z.morphTargetsCount,$.numClippingPlanes=z.numClippingPlanes,$.numIntersection=z.numClipIntersection,$.vertexAlphas=z.vertexAlphas,$.vertexTangents=z.vertexTangents,$.toneMapping=z.toneMapping}function Um(A,z,$,X,q){z.isScene!==!0&&(z=on),He.resetTextureUnits();let me=z.fog,Te=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?z.environment:null,ge=G===null?C.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Qe.workingColorSpace,Se=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Ne=P.get(X.envMap||Te,Se),ze=X.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,lt=!!$.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Re=!!$.morphAttributes.position,it=!!$.morphAttributes.normal,Bt=!!$.morphAttributes.color,wt=Yn;X.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(wt=C.toneMapping);let _t=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,fn=_t!==void 0?_t.length:0,Ae=Ue.get(X),wn=y.state.lights;if(rt===!0&&(Gt===!0||A!==H)){let Et=A===H&&X.id===O;j.setState(X,A,Et)}let mt=!1,Ts=!1;X.version===Ae.__version?Ae.needsLights&&Ae.lightsStateVersion!==wn.state.version||q.isBatchedMesh&&Ae.batching===!1||!q.isBatchedMesh&&Ae.batching===!0||q.isBatchedMesh&&Ae.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Ae.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Ae.instancing===!1||!q.isInstancedMesh&&Ae.instancing===!0||q.isSkinnedMesh&&Ae.skinning===!1||!q.isSkinnedMesh&&Ae.skinning===!0||q.isInstancedMesh&&Ae.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ae.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ae.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ae.instancingMorph===!1&&q.morphTexture!==null||Ae.envMap!==Ne||X.fog===!0&&Ae.fog!==me||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==j.numPlanes||Ae.numIntersection!==j.numIntersection)||Ae.vertexAlphas!==ze||Ae.vertexTangents!==lt||Ae.morphTargets!==Re||Ae.morphNormals!==it||Ae.morphColors!==Bt||Ae.morphTargetsCount!==fn||Ae.numLightProbeGrids!==Rf(y.state.lightProbeGridArray)?mt=!0:(Ae.outputColorSpace!==ge||Ae.toneMapping!==wt)&&(Ts=!0):(mt=!0,Ae.__version=X.version);let dn=Ae.currentProgram;(mt===!0||Ts===!0)&&(dn=Ts===!0?Dm(X,z,q,ge,wt):Qr(X,z,q),E&&X.isNodeMaterial&&E.onUpdateProgram(X,dn,Ae));let Mo=!1,cs=!1,As=!1,ut=dn.getUniforms(),sn=Ae.uniforms;if(de.useProgram(dn.program)&&(Mo=!0,cs=!0,As=!0),X.id!==O&&(O=X.id,cs=!0),Mo||H!==A){de.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ut.setValue(V,"projectionMatrix",A.projectionMatrix),ut.setValue(V,"viewMatrix",A.matrixWorldInverse);let jt=ut.map.cameraPosition;jt!==void 0&&jt.setValue(V,Vt.setFromMatrixPosition(A.matrixWorld)),Lt.logarithmicDepthBuffer&&ut.setValue(V,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ut.setValue(V,"isOrthographic",A.isOrthographicCamera===!0),H!==A&&(H=A,cs=!0,As=!0)}if(Ae.needsLights&&(wn.state.sunShadowMap.length>0&&ut.setValue(V,"sunShadowMap",wn.state.sunShadowMap,He),wn.state.directionalShadowMap.length>0&&ut.setValue(V,"directionalShadowMap",wn.state.directionalShadowMap,He),wn.state.spotShadowMap.length>0&&ut.setValue(V,"spotShadowMap",wn.state.spotShadowMap,He),wn.state.pointShadowMap.length>0&&ut.setValue(V,"pointShadowMap",wn.state.pointShadowMap,He)),q.isSkinnedMesh){ut.setOptional(V,q,"bindMatrix"),ut.setOptional(V,q,"bindMatrixInverse");let Et=q.skeleton;Et&&(Et.boneTexture===null&&Et.computeBoneTexture(),ut.setValue(V,"boneTexture",Et.boneTexture,He))}q.isBatchedMesh&&(ut.setOptional(V,q,"batchingTexture"),ut.setValue(V,"batchingTexture",q._matricesTexture,He),ut.setOptional(V,q,"batchingIdTexture"),ut.setValue(V,"batchingIdTexture",q._indirectTexture,He),ut.setOptional(V,q,"batchingColorTexture"),q._colorsTexture!==null&&ut.setValue(V,"batchingColorTexture",q._colorsTexture,He));let Qn=$.morphAttributes;if((Qn.position!==void 0||Qn.normal!==void 0||Qn.color!==void 0)&&D.update(q,$,dn),(cs||Ae.receiveShadow!==q.receiveShadow)&&(Ae.receiveShadow=q.receiveShadow,ut.setValue(V,"receiveShadow",q.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&z.environment!==null&&(sn.envMapIntensity.value=z.environmentIntensity),sn.dfgLUT!==void 0&&(sn.dfgLUT.value=Ly()),cs){if(ut.setValue(V,"toneMappingExposure",C.toneMappingExposure),Ae.needsLights&&Fm(sn,As),me&&X.fog===!0&&he.refreshFogUniforms(sn,me),he.refreshMaterialUniforms(sn,X,ue,xe,y.state.transmissionRenderTarget[A.id]),Ae.needsLights&&Ae.numLightProbeGrids>0){let Et=b,jt=0;for(let mi of y.state.lightProbeGridArray)mi.texture!==null&&(Et.textures[jt]=mi.texture,Et.min[jt]=mi.boundingBox.min,Et.max[jt]=mi.boundingBox.max,Et.resolution[jt]=mi.resolution,Et.intensity[jt]=mi.intensity,jt++);for(let mi in Et)Et[mi].length=jt;sn.probesSH.value=Et.textures,sn.probesMin.value=Et.min,sn.probesMax.value=Et.max,sn.probesResolution.value=Et.resolution,sn.probesIntensity.value=Et.intensity}zr.upload(V,Cf(Ae),sn,He)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(zr.upload(V,Cf(Ae),sn,He),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ut.setValue(V,"center",q.center),ut.setValue(V,"modelViewMatrix",q.modelViewMatrix),ut.setValue(V,"normalMatrix",q.normalMatrix),ut.setValue(V,"modelMatrix",q.matrixWorld),X.uniformsGroups!==void 0){let Et=X.uniformsGroups;for(let jt=0,mi=Et.length;jt<mi;jt++){let Lf=Et[jt];_e.update(Lf,dn),_e.bind(Lf,dn)}}return dn}function Fm(A,z){A.ambientLightColor.needsUpdate=z,A.sunLights.needsUpdate=z,A.sunLightShadows.needsUpdate=z,A.directionalLights.needsUpdate=z,A.directionalLightShadows.needsUpdate=z,A.pointLights.needsUpdate=z,A.pointLightShadows.needsUpdate=z,A.spotLights.needsUpdate=z,A.spotLightShadows.needsUpdate=z,A.rectAreaLights.needsUpdate=z,A.hemisphereLights.needsUpdate=z}function Om(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(A,z,$){let X=Ue.get(A);X.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Ue.get(A.texture).__webglTexture=z,Ue.get(A.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:$,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,z){let $=Ue.get(A);$.__webglFramebuffer=z,$.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(A,z=0,$=0){G=A,k=z,F=$;let X=null,q=!1,me=!1;if(A){let ge=Ue.get(A);if(ge.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(V.FRAMEBUFFER,ge.__webglFramebuffer),Q.copy(A.viewport),te.copy(A.scissor),oe=A.scissorTest,de.viewport(Q),de.scissor(te),de.setScissorTest(oe),O=-1;return}else if(ge.__webglFramebuffer===void 0)He.setupRenderTarget(A);else if(ge.__hasExternalTextures)He.rebindTextures(A,Ue.get(A.texture).__webglTexture,Ue.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let ze=A.depthTexture;if(ge.__boundDepthTexture!==ze){if(ze!==null&&Ue.has(ze)&&(A.width!==ze.image.width||A.height!==ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(A)}}let Se=A.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(me=!0);let Ne=Ue.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ne[z])?X=Ne[z][$]:X=Ne[z],q=!0):A.samples>0&&He.useMultisampledRTT(A)===!1?X=Ue.get(A).__webglMultisampledFramebuffer:Array.isArray(Ne)?X=Ne[$]:X=Ne,Q.copy(A.viewport),te.copy(A.scissor),oe=A.scissorTest}else Q.copy(be).multiplyScalar(ue).round(),te.copy(nt).multiplyScalar(ue).round(),oe=ot;if($!==0&&(X=I),de.bindFramebuffer(V.FRAMEBUFFER,X)&&de.drawBuffers(A,X),de.viewport(Q),de.scissor(te),de.setScissorTest(oe),q){let ge=Ue.get(A.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+z,ge.__webglTexture,$)}else if(me){let ge=z;for(let Se=0;Se<A.textures.length;Se++){let Ne=Ue.get(A.textures[Se]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Se,Ne.__webglTexture,$,ge)}}else if(A!==null&&$!==0){let ge=Ue.get(A.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,ge.__webglTexture,$)}O=-1};function Pf(A){let z=Ue.get(A);return(z.__readFormat!==A.format||z.__readType!==A.type)&&(z.__readFormat=A.format,z.__readType=A.type,z.__formatReadable=Lt.textureFormatReadable(A.format),z.__typeReadable=Lt.textureTypeReadable(A.type)),z}this.readRenderTargetPixels=function(A,z,$,X,q,me,Te,ge=0){if(!(A&&A.isWebGLRenderTarget)){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Ue.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Te!==void 0&&(Se=Se[Te]),Array.isArray(Se)&&(Se=Se[0]),Se){let Ne=de.getBoundFramebuffer(V.READ_FRAMEBUFFER);de.bindFramebuffer(V.READ_FRAMEBUFFER,Se);try{let ze=A.textures[ge],lt=ze.format,Re=ze.type;A.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+ge);let it=Pf(ze);if(it.__formatReadable===!1){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(it.__typeReadable===!1){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=A.width-X&&$>=0&&$<=A.height-q&&V.readPixels(z,$,X,q,ce.convert(lt),ce.convert(Re),me)}finally{de.bindFramebuffer(V.READ_FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(A,z,$,X,q,me,Te,ge=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Ue.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Te!==void 0&&(Se=Se[Te]),Array.isArray(Se)&&(Se=Se[0]),Se)if(z>=0&&z<=A.width-X&&$>=0&&$<=A.height-q){let Ne=de.getBoundFramebuffer(V.READ_FRAMEBUFFER);de.bindFramebuffer(V.READ_FRAMEBUFFER,Se);let ze=A.textures[ge],lt=ze.format,Re=ze.type;A.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+ge);let it=Pf(ze);if(it.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(it.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Bt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Bt),V.bufferData(V.PIXEL_PACK_BUFFER,me.byteLength,V.STREAM_READ),V.readPixels(z,$,X,q,ce.convert(lt),ce.convert(Re),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),de.bindFramebuffer(V.READ_FRAMEBUFFER,Ne);let wt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await tp(V,wt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Bt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,me),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(Bt),V.deleteSync(wt),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,z=null,$=0){let X=Math.pow(2,-$),q=Math.floor(A.image.width*X),me=Math.floor(A.image.height*X),Te=z!==null?z.x:0,ge=z!==null?z.y:0;He.setTexture2D(A,0),de.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,$,0,0,Te,ge,q,me),de.unbindTexture()},this.copyTextureToTexture=function(A,z,$=null,X=null,q=0,me=0){let Te,ge,Se,Ne,ze,lt,Re,it,Bt,wt=A.isCompressedTexture?A.mipmaps[me]:A.image;if($!==null)Te=$.max.x-$.min.x,ge=$.max.y-$.min.y,Se=$.isBox3?$.max.z-$.min.z:1,Ne=$.min.x,ze=$.min.y,lt=$.isBox3?$.min.z:0;else{let ut=Math.pow(2,-q);Te=Math.floor(A.width*ut),ge=Math.floor(A.height*ut),A.isDataArrayTexture?Se=wt.depth:A.isData3DTexture?Se=Math.floor(wt.depth*ut):Se=1,Ne=0,ze=0,lt=0}X!==null?(Re=X.x,it=X.y,Bt=X.z):(Re=0,it=0,Bt=0);let _t=ce.convert(z.format),fn=ce.convert(z.type),Ae;z.isData3DTexture?(He.setTexture3D(z,0),Ae=V.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(He.setTexture2DArray(z,0),Ae=V.TEXTURE_2D_ARRAY):(He.setTexture2D(z,0),Ae=V.TEXTURE_2D),de.activeTexture(V.TEXTURE0),de.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,z.flipY),de.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),de.pixelStorei(V.UNPACK_ALIGNMENT,z.unpackAlignment);let wn=de.getParameter(V.UNPACK_ROW_LENGTH),mt=de.getParameter(V.UNPACK_IMAGE_HEIGHT),Ts=de.getParameter(V.UNPACK_SKIP_PIXELS),dn=de.getParameter(V.UNPACK_SKIP_ROWS),Mo=de.getParameter(V.UNPACK_SKIP_IMAGES);de.pixelStorei(V.UNPACK_ROW_LENGTH,wt.width),de.pixelStorei(V.UNPACK_IMAGE_HEIGHT,wt.height),de.pixelStorei(V.UNPACK_SKIP_PIXELS,Ne),de.pixelStorei(V.UNPACK_SKIP_ROWS,ze),de.pixelStorei(V.UNPACK_SKIP_IMAGES,lt);let cs=A.isDataArrayTexture||A.isData3DTexture,As=z.isDataArrayTexture||z.isData3DTexture;if(A.isDepthTexture){let ut=Ue.get(A),sn=Ue.get(z),Qn=Ue.get(ut.__renderTarget),Et=Ue.get(sn.__renderTarget);de.bindFramebuffer(V.READ_FRAMEBUFFER,Qn.__webglFramebuffer),de.bindFramebuffer(V.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let jt=0;jt<Se;jt++)cs&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ue.get(A).__webglTexture,q,lt+jt),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ue.get(z).__webglTexture,me,Bt+jt)),V.blitFramebuffer(Ne,ze,Ne+Te,ze+ge,Re,it,Re+Te,it+ge,V.DEPTH_BUFFER_BIT,V.NEAREST);de.bindFramebuffer(V.READ_FRAMEBUFFER,null),de.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(q!==0||A.isRenderTargetTexture||Ue.has(A)){let ut=Ue.get(A),sn=Ue.get(z);de.bindFramebuffer(V.READ_FRAMEBUFFER,N),de.bindFramebuffer(V.DRAW_FRAMEBUFFER,U);for(let Qn=0;Qn<Se;Qn++)cs?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ut.__webglTexture,q,lt+Qn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,ut.__webglTexture,q),As?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,sn.__webglTexture,me,Bt+Qn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,sn.__webglTexture,me),q!==0?V.blitFramebuffer(Ne,ze,Ne+Te,ze+ge,Re,it,Re+Te,it+ge,V.COLOR_BUFFER_BIT,V.NEAREST):As?V.copyTexSubImage3D(Ae,me,Re,it,Bt+Qn,Ne,ze,Te,ge):V.copyTexSubImage2D(Ae,me,Re,it,Ne,ze,Te,ge);de.bindFramebuffer(V.READ_FRAMEBUFFER,null),de.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else As?A.isDataTexture||A.isData3DTexture?V.texSubImage3D(Ae,me,Re,it,Bt,Te,ge,Se,_t,fn,wt.data):z.isCompressedArrayTexture?V.compressedTexSubImage3D(Ae,me,Re,it,Bt,wt.width,wt.height,Se,_t,wt.data):V.texSubImage3D(Ae,me,Re,it,Bt,Te,ge,Se,_t,fn,wt):A.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,me,Re,it,Te,ge,_t,fn,wt.data):A.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,me,Re,it,wt.width,wt.height,_t,wt.data):V.texSubImage2D(V.TEXTURE_2D,me,Re,it,Te,ge,_t,fn,wt);de.pixelStorei(V.UNPACK_ROW_LENGTH,wn),de.pixelStorei(V.UNPACK_IMAGE_HEIGHT,mt),de.pixelStorei(V.UNPACK_SKIP_PIXELS,Ts),de.pixelStorei(V.UNPACK_SKIP_ROWS,dn),de.pixelStorei(V.UNPACK_SKIP_IMAGES,Mo),me===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&V.generateMipmap(Ae),de.unbindTexture()},this.initRenderTarget=function(A){Ue.get(A).__webglFramebuffer===void 0&&He.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?He.setTextureCube(A,0):A.isData3DTexture?He.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?He.setTexture2DArray(A,0):He.setTexture2D(A,0),de.unbindTexture()},this.resetState=function(){k=0,F=0,G=null,de.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}};function hn(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},l=s[0].morphTargetsRelative,o=new ht;o.morphTargetsRelative=l;let c=0;for(let h=0;h<s.length;++h){let f=s[h],u=0,p=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in f.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(f.attributes[g]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(l!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in f.morphAttributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[g].length!==s[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(f.morphAttributes[g]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=f.index.count;else if(f.attributes.position!==void 0)g=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;o.addGroup(c,g,h),c+=g}}if(t){let h=0,f=[];for(let u=0;u<s.length;++u){let p=s[u].index;for(let g=0;g<p.count;++g)f.push(p.getX(g)+h);h+=s[u].attributes.position.count}o.setIndex(f)}for(let h in r){let f=zp(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;o.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){o.morphAttributes=o.morphAttributes||{},o.morphAttributes[h]=[];for(let u=0;u<f;++u){let p=[];for(let v=0;v<a[h].length;++v)p.push(a[h][v][u]);let g=zp(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;o.morphAttributes[h].push(g)}}}return o}function zp(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?vn:h.gpuType;if(i===-1&&(i=f),i!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),l=new je(a,t,n),o=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let f=o/t;for(let u=0,p=h.count;u<p;u++)for(let g=0;g<t;g++){let v=h.getComponent(u,g);l.setComponent(u+f,g,v)}}else a.set(h.array,o);o+=h.count*t}return i!==void 0&&(l.gpuType=i),l}var Ny=new Float64Array(1),pS=new Int32Array(Ny.buffer);function Ru(s,e){if(e===su)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Br||e===Xa){let t=s.getIndex();if(t===null){let r=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)r.push(l);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Br)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function kp(s){let e=new Map,t=new Map,n=s.clone();return Gp(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,a=e.get(i),l=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=l.map(function(o){return t.get(o)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Gp(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)Gp(s.children[n],e.children[n],t)}var vc=class extends wi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Uu(t)}),this.register(function(t){return new Fu(t)}),this.register(function(t){return new Ou(t)}),this.register(function(t){return new qu(t)}),this.register(function(t){return new Yu(t)}),this.register(function(t){return new $u(t)}),this.register(function(t){return new zu(t)}),this.register(function(t){return new ku(t)}),this.register(function(t){return new Gu(t)}),this.register(function(t){return new Vu(t)}),this.register(function(t){return new Du(t)}),this.register(function(t){return new Hu(t)}),this.register(function(t){return new Bu(t)}),this.register(function(t){return new Xu(t)}),this.register(function(t){return new Wu(t)}),this.register(function(t){return new Lu(t)}),this.register(function(t){return new _c(t,tt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new _c(t,tt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Ku(t)})}load(e,t,n,i){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=ts.extractUrlBase(e);a=ts.resolveURL(c,this.path)}else a=ts.extractUrlBase(e);this.manager.itemStart(e);let l=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},o=new Cr(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},l)}catch(h){l(h)}},n,l)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,a={},l={},o=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(o.decode(new Uint8Array(e,0,4))===qp){try{a[tt.KHR_BINARY_GLTF]=new Zu(e)}catch(f){i&&i(f);return}r=JSON.parse(a[tt.KHR_BINARY_GLTF].content)}else r=JSON.parse(o.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new sf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let f=this.pluginCallbacks[h](c);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),l[f.name]=f,a[f.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let f=r.extensionsUsed[h],u=r.extensionsRequired||[];switch(f){case tt.KHR_MATERIALS_UNLIT:a[f]=new Nu;break;case tt.KHR_DRACO_MESH_COMPRESSION:a[f]=new Ju(r,this.dracoLoader);break;case tt.KHR_TEXTURE_TRANSFORM:a[f]=new ju;break;case tt.KHR_MESH_QUANTIZATION:a[f]=new Qu;break;default:u.indexOf(f)>=0&&l[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}c.setExtensions(a),c.setPlugins(l),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function Dy(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function Ot(s,e,t){let n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var tt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Lu=class{constructor(e){this.parser=e,this.name=tt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,o=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Ce(16777215);o.color!==void 0&&h.setRGB(o.color[0],o.color[1],o.color[2],En);let f=o.range!==void 0?o.range:0;switch(o.type){case"directional":c=new zs(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new La(h),c.distance=f;break;case"spot":c=new Pa(h),c.distance=f,o.spot=o.spot||{},o.spot.innerConeAngle=o.spot.innerConeAngle!==void 0?o.spot.innerConeAngle:0,o.spot.outerConeAngle=o.spot.outerConeAngle!==void 0?o.spot.outerConeAngle:Math.PI/4,c.angle=o.spot.outerConeAngle,c.penumbra=1-o.spot.innerConeAngle/o.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+o.type)}return c.position.set(0,0,0),Ii(c,o),o.intensity!==void 0&&(c.intensity=o.intensity),c.name=t.createUniqueName(o.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],l=(r.extensions&&r.extensions[this.name]||{}).light;return l===void 0?null:this._loadLight(l).then(function(o){return n._getNodeRef(t.cache,l,o)})}},Nu=class{constructor(){this.name=tt.KHR_MATERIALS_UNLIT}getMaterialType(){return Mi}extendParams(e,t,n){let i=[];e.color=new Ce(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],En),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Tt))}return Promise.all(i)}},Du=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Uu=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?kt:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Le(r,r)}return Promise.all(i)}},Fu=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?kt:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},Ou=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?kt:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Bu=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?kt:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},zu=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?kt:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new Ce(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],En)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Tt)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},ku=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?kt:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},Gu=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?kt:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ce().setRGB(r[0],r[1],r[2],En),Promise.all(i)}},Vu=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IOR}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?kt:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Hu=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?kt:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ce().setRGB(r[0],r[1],r[2],En),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Tt)),Promise.all(i)}},Wu=class{constructor(e){this.parser=e,this.name=tt.EXT_MATERIALS_BUMP}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?kt:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},Xu=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?kt:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},qu=class{constructor(e){this.parser=e,this.name=tt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Yu=class{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],l=i.images[a.source],o=n.textureLoader;if(l.uri){let c=n.options.manager.getHandler(l.uri);c!==null&&(o=c)}return n.loadTextureImage(e,a.source,o)}},$u=class{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],l=i.images[a.source],o=n.textureLoader;if(l.uri){let c=n.options.manager.getHandler(l.uri);c!==null&&(o=c)}return n.loadTextureImage(e,a.source,o)}},_c=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(l){let o=i.byteOffset||0,c=i.byteLength||0,h=i.count,f=i.byteStride,u=new Uint8Array(l,o,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,f,u,i.mode,i.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(h*f);return a.decodeGltfBuffer(new Uint8Array(p),h,f,u,i.mode,i.filter),p})})}else return null}},Ku=class{constructor(e){this.name=tt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==Zn.TRIANGLES&&c.mode!==Zn.TRIANGLE_STRIP&&c.mode!==Zn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,l=[],o={};for(let c in a)l.push(this.parser.getDependency("accessor",a[c]).then(h=>(o[c]=h,o[c])));return l.length<1?null:(l.push(this.parser.createNodeMesh(e)),Promise.all(l).then(c=>{let h=c.pop(),f=h.isGroup?h.children:[h],u=c[0].count,p=[];for(let g of f){let v=new Be,m=new B,d=new ft,_=new B(1,1,1),M=new Ki(g.geometry,g.material,u);for(let S=0;S<u;S++)o.TRANSLATION&&m.fromBufferAttribute(o.TRANSLATION,S),o.ROTATION&&d.fromBufferAttribute(o.ROTATION,S),o.SCALE&&_.fromBufferAttribute(o.SCALE,S),M.setMatrixAt(S,v.compose(m,d,_));let b=null;for(let S in o)if(S==="_COLOR_0"){let y=o[S];M.instanceColor=new gn(y.array,y.itemSize,y.normalized)}else if(S!=="TRANSLATION"&&S!=="ROTATION"&&S!=="SCALE"){if(b===null){let x=M.geometry;b=new ht,b.name=x.name;for(let w in x.attributes)b.setAttribute(w,x.attributes[w]);for(let w in x.morphAttributes)b.morphAttributes[w]=x.morphAttributes[w];x.index!==null&&b.setIndex(x.index),b.morphTargetsRelative=x.morphTargetsRelative;for(let w of x.groups)b.addGroup(w.start,w.count,w.materialIndex);x.boundingBox!==null&&(b.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(b.boundingSphere=x.boundingSphere.clone()),b.drawRange.start=x.drawRange.start,b.drawRange.count=x.drawRange.count,b.userData=Object.assign({},x.userData),M.geometry=b}let y=o[S];b.setAttribute(S,new gn(y.array,y.itemSize,y.normalized))}Ft.prototype.copy.call(M,g),this.parser.assignFinalMaterial(M),p.push(M)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},qp="glTF",Ja=12,Vp={JSON:1313821514,BIN:5130562},Zu=class{constructor(e){this.name=tt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ja),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==qp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Ja,r=new DataView(e,Ja),a=0;for(;a<i;){let l=r.getUint32(a,!0);a+=4;let o=r.getUint32(a,!0);if(a+=4,o===Vp.JSON){let c=new Uint8Array(e,Ja+a,l);this.content=n.decode(c)}else if(o===Vp.BIN){let c=Ja+a;this.body=e.slice(c,c+l)}a+=l}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Ju=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=tt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,l={},o={},c={};for(let h in a){let f=tf[h]||h.toLowerCase();l[f]=a[h]}for(let h in e.attributes){let f=tf[h]||h.toLowerCase();if(a[h]!==void 0){let u=n.accessors[e.attributes[h]],p=Hr[u.componentType];c[f]=p.name,o[f]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(f,u){i.decodeDracoFile(h,function(p){for(let g in p.attributes){let v=p.attributes[g],m=o[g];m!==void 0&&(v.normalized=m)}f(p)},l,c,En,u)})})}},ju=class{constructor(){this.name=tt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Qu=class{constructor(){this.name=tt.KHR_MESH_QUANTIZATION}},yc=class extends Si{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=l*2,c=l*3,h=i-t,f=(n-t)/h,u=f*f,p=u*f,g=e*c,v=g-c,m=-2*p+3*u,d=p-u,_=1-m,M=d-u+f;for(let b=0;b!==l;b++){let S=a[v+b+l],y=a[v+b+o]*h,x=a[g+b+l],w=a[g+b]*h;r[b]=_*S+M*y+m*x+d*w}return r}},Uy=new ft,ef=class extends yc{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return Uy.fromArray(r).normalize().toArray(r),r}},Zn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Hr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Hp={9728:At,9729:Mt,9984:Fr,9985:wl,9986:Ba,9987:cn},Wp={33071:An,33648:xr,10497:ri},Cu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},tf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},_s={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Fy={CUBICSPLINE:void 0,LINEAR:Ns,STEP:Ls},Iu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Oy(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new dt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ti})),s.DefaultMaterial}function qs(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ii(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function By(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let f=e[c];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(i=!0),f.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let a=[],l=[],o=[];for(let c=0,h=e.length;c<h;c++){let f=e[c];if(n){let u=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):s.attributes.position;a.push(u)}if(i){let u=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):s.attributes.normal;l.push(u)}if(r){let u=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):s.attributes.color;o.push(u)}}return Promise.all([Promise.all(a),Promise.all(l),Promise.all(o)]).then(function(c){let h=c[0],f=c[1],u=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=f),r&&(s.morphAttributes.color=u),s.morphTargetsRelative=!0,s})}function zy(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function ky(s){let e,t=s.extensions&&s.extensions[tt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Pu(t.attributes):e=s.indices+":"+Pu(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Pu(s.targets[n]);return e}function Pu(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function nf(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Gy(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Vy=new Be,sf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Dy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let l=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(l)===!0;let o=l.match(/Version\/(\d+)/);i=n&&o?parseInt(o[1],10):-1,r=l.indexOf("Firefox")>-1,a=r?l.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?(this.textureLoader=new Ca(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Da(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Cr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let l={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return qs(r,l,i),Ii(l,i),Promise.all(n._invokeAll(function(o){return o.afterRoot&&o.afterRoot(l)})).then(function(){for(let o of l.scenes)o.updateMatrixWorld();e(l)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i].joints;for(let l=0,o=a.length;l<o;l++)e[a[l]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(a,l)=>{let o=this.associations.get(a);o!=null&&this.associations.set(l,o);for(let[c,h]of a.children.entries())r(h,l.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[tt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,a){n.load(ts.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=Cu[i.type],l=Hr[i.componentType],o=i.normalized===!0,c=new l(i.count*a);return Promise.resolve(new je(c,a,o))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){let l=a[0],o=Cu[i.type],c=Hr[i.componentType],h=c.BYTES_PER_ELEMENT,f=h*o,u=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,v,m;if(p&&p!==f){let d=Math.floor(u/p),_="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+d+":"+i.count,M=t.cache.get(_);M||(v=new c(l,d*p,i.count*p/h),M=new oi(v,p/h),t.cache.add(_,M)),m=new Fn(M,o,u%p/h,g)}else l===null?v=new c(i.count*o):v=new c(l,u,i.count*o),m=new je(v,o,g);if(i.sparse!==void 0){let d=Cu.SCALAR,_=Hr[i.sparse.indices.componentType],M=i.sparse.indices.byteOffset||0,b=i.sparse.values.byteOffset||0,S=new _(a[1],M,i.sparse.count*d),y=new c(a[2],b,i.sparse.count*o);l!==null&&(m=new je(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let x=0,w=S.length;x<w;x++){let R=S[x];if(m.setX(R,y[x*o]),o>=2&&m.setY(R,y[x*o+1]),o>=3&&m.setZ(R,y[x*o+2]),o>=4&&m.setW(R,y[x*o+3]),o>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],l=this.textureLoader;if(a.uri){let o=n.manager.getHandler(a.uri);o!==null&&(l=o)}return this.loadTextureImage(e,r,l)}loadTextureImage(e,t,n){let i=this,r=this.json,a=r.textures[e],l=r.images[t],o=(l.uri||l.bufferView)+":"+a.sampler;if(this.textureCache[o])return this.textureCache[o];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||l.name||"",h.name===""&&typeof l.uri=="string"&&l.uri.startsWith("data:image/")===!1&&(h.name=l.uri);let u=(r.samplers||{})[a.sampler]||{};return h.magFilter=Hp[u.magFilter]||Mt,h.minFilter=Hp[u.minFilter]||cn,h.wrapS=Wp[u.wrapS]||ri,h.wrapT=Wp[u.wrapT]||ri,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==At&&h.minFilter!==Mt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[o]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=i.images[e],l=self.URL||self.webkitURL,o=a.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(u){return new Promise(function(p,g){t.parse(u,p,g)})});else{if(a.bufferView!==void 0)o=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;let p=new Blob([u],{type:a.mimeType});return o=l.createObjectURL(p),o});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(o).then(function(u){return new Promise(function(p,g){let v=p;t.isImageBitmapLoader===!0&&(v=function(m){let d=new Wt(m);d.needsUpdate=!0,p(d)}),t.load(ts.resolveURL(u,r.path),v,void 0,g)})})}let f=h.then(function(u){return c===!0&&l.revokeObjectURL(o),Ii(u,a),u.userData.mimeType=a.mimeType||Gy(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",o),u});return this.sourceCache[e]=f,f}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[tt.KHR_TEXTURE_TRANSFORM]){let l=n.extensions!==void 0?n.extensions[tt.KHR_TEXTURE_TRANSFORM]:void 0;if(l){let o=r.associations.get(a);a=r.extensions[tt.KHR_TEXTURE_TRANSFORM].extendTexture(a,l),r.associations.set(a,o)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let l="PointsMaterial:"+n.uuid,o=this.cache.get(l);o||(o=new Er,In.prototype.copy.call(o,n),o.color.copy(n.color),o.map=n.map,o.sizeAttenuation=!1,this.cache.add(l,o)),n=o}else if(e.isLine){let l="LineBasicMaterial:"+n.uuid,o=this.cache.get(l);o||(o=new Ar,In.prototype.copy.call(o,n),o.color.copy(n.color),o.map=n.map,this.cache.add(l,o)),n=o}if(i||r||a){let l="ClonedMaterial:"+n.uuid+":";i&&(l+="derivative-tangents:"),r&&(l+="vertex-colors:"),a&&(l+="flat-shading:");let o=this.cache.get(l);o||(o=n.clone(),r&&(o.vertexColors=!0),a&&(o.flatShading=!0),i&&(o.normalScale&&(o.normalScale.y*=-1),o.clearcoatNormalScale&&(o.clearcoatNormalScale.y*=-1)),this.cache.add(l,o),this.associations.set(o,this.associations.get(n))),n=o}e.material=n}getMaterialType(){return dt}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],a,l={},o=r.extensions||{},c=[];if(o[tt.KHR_MATERIALS_UNLIT]){let f=i[tt.KHR_MATERIALS_UNLIT];a=f.getMaterialType(),c.push(f.extendParams(l,r,t))}else{let f=r.pbrMetallicRoughness||{};if(l.color=new Ce(1,1,1),l.opacity=1,Array.isArray(f.baseColorFactor)){let u=f.baseColorFactor;l.color.setRGB(u[0],u[1],u[2],En),l.opacity=u[3]}f.baseColorTexture!==void 0&&c.push(t.assignTexture(l,"map",f.baseColorTexture,Tt)),l.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,l.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(l,"metalnessMap",f.metallicRoughnessTexture)),c.push(t.assignTexture(l,"roughnessMap",f.metallicRoughnessTexture))),a=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,l)})))}r.doubleSided===!0&&(l.side=Rt);let h=r.alphaMode||Iu.OPAQUE;if(h===Iu.BLEND?(l.transparent=!0,l.depthWrite=!1):(l.transparent=!1,h===Iu.MASK&&(l.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Mi&&(c.push(t.assignTexture(l,"normalMap",r.normalTexture)),l.normalScale=new Le(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;l.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&a!==Mi&&(c.push(t.assignTexture(l,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(l.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Mi){let f=r.emissiveFactor;l.emissive=new Ce().setRGB(f[0],f[1],f[2],En)}return r.emissiveTexture!==void 0&&a!==Mi&&c.push(t.assignTexture(l,"emissiveMap",r.emissiveTexture,Tt)),Promise.all(c).then(function(){let f=new a(l);return r.name&&(f.name=r.name),Ii(f,r),t.associations.set(f,{materials:e}),r.extensions&&qs(i,f,r),f})}createUniqueName(e){let t=yt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(l){return n[tt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(l,t).then(function(o){return Xp(o,l,t)})}let a=[];for(let l=0,o=e.length;l<o;l++){let c=e[l],h=ky(c),f=i[h];if(f)a.push(f.promise);else{let u;c.extensions&&c.extensions[tt.KHR_DRACO_MESH_COMPRESSION]?u=r(c):u=Xp(new ht,c,t),c.mode===Zn.TRIANGLE_STRIP?u=u.then(p=>Ru(p,Xa)):c.mode===Zn.TRIANGLE_FAN&&(u=u.then(p=>Ru(p,Br))),i[h]={primitive:c,promise:u},a.push(u)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,l=[];for(let o=0,c=a.length;o<c;o++){let h=a[o].material===void 0?Oy(this.cache):this.getDependency("material",a[o].material);l.push(h)}return l.push(t.loadGeometries(a)),Promise.all(l).then(async function(o){let c=o.slice(0,o.length-1),h=o[o.length-1],f=[];for(let p=0,g=h.length;p<g;p++){let v=h[p],m=a[p],d,_=c[p];if(m.mode===Zn.TRIANGLES||m.mode===Zn.TRIANGLE_STRIP||m.mode===Zn.TRIANGLE_FAN||m.mode===void 0){let M=r.isSkinnedMesh===!0,b=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");M&&b===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),d=M&&b?new xa(v,_):new $e(v,_),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(m.mode===Zn.LINES)d=new _a(v,_);else if(m.mode===Zn.LINE_STRIP)d=new Os(v,_);else if(m.mode===Zn.LINE_LOOP)d=new ya(v,_);else if(m.mode===Zn.POINTS)d=new Ma(v,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(d.geometry.morphAttributes).length>0&&zy(d,r),d.name=t.createUniqueName(r.name||"mesh_"+e),Ii(d,r),m.extensions&&qs(i,d,m),t.assignFinalMaterial(d),f.push(d)}for(let p=0,g=f.length;p<g;p++)t.associations.set(f[p],{meshes:e,primitives:p});if(f.length===1)return r.extensions&&qs(i,f[0],r),f[0];let u=new zt;r.extensions&&qs(i,u,r),t.associations.set(u,{meshes:e});for(let p=0,g=f.length;p<g;p++)u.add(f[p]);return u})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ht(hc.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new hi(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ii(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),a=i,l=[],o=[];for(let c=0,h=a.length;c<h;c++){let f=a[c];if(f){l.push(f);let u=new Be;r!==null&&u.fromArray(r.array,c*16),o.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new va(l,o)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],l=[],o=[],c=[],h=[];for(let f=0,u=i.channels.length;f<u;f++){let p=i.channels[f],g=i.samplers[p.sampler],v=p.target,m=v.node,d=i.parameters!==void 0?i.parameters[g.input]:g.input,_=i.parameters!==void 0?i.parameters[g.output]:g.output;v.node!==void 0&&(a.push(this.getDependency("node",m)),l.push(this.getDependency("accessor",d)),o.push(this.getDependency("accessor",_)),c.push(g),h.push(v))}return Promise.all([Promise.all(a),Promise.all(l),Promise.all(o),Promise.all(c),Promise.all(h)]).then(function(f){let u=f[0],p=f[1],g=f[2],v=f[3],m=f[4],d=[];for(let M=0,b=u.length;M<b;M++){let S=u[M],y=p[M],x=g[M],w=v[M],R=m[M];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let C=n._createAnimationTracks(S,y,x,w,R);if(C)for(let L=0;L<C.length;L++)d.push(C[L])}let _=new Ra(r,void 0,d);return Ii(_,i),_})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(l){if(l.isMesh)for(let o=0,c=i.weights.length;o<c;o++)l.morphTargetInfluences[o]=i.weights[o]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],l=i.children||[];for(let c=0,h=l.length;c<h;c++)a.push(n.getDependency("node",l[c]));let o=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),o]).then(function(c){let h=c[0],f=c[1],u=c[2];u!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(u,Vy)});for(let p=0,g=f.length;p<g;p++)h.add(f[p]);if(h.userData.pivot!==void 0&&f.length>0){let p=h.userData.pivot,g=f[0];h.pivot=new B().fromArray(p),h.position.x-=p[0],h.position.y-=p[1],h.position.z-=p[2],g.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",l=[],o=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return o&&l.push(o),r.camera!==void 0&&l.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){l.push(c)}),this.nodeCache[e]=Promise.all(l).then(function(c){let h;if(r.isBone===!0?h=new Tr:c.length>1?h=new zt:c.length===1?h=c[0]:h=new Ft,h!==c[0])for(let f=0,u=c.length;f<u;f++)h.add(c[f]);if(r.name&&(h.userData.name=r.name,h.name=a),Ii(h,r),r.extensions&&qs(n,h,r),r.matrix!==void 0){let f=new Be;f.fromArray(r.matrix),h.applyMatrix4(f)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let f=i.associations.get(h);i.associations.set(h,{...f})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new zt;n.name&&(r.name=i.createUniqueName(n.name)),Ii(r,n),n.extensions&&qs(t,r,n);let a=n.nodes||[],l=[];for(let o=0,c=a.length;o<c;o++)l.push(i.getDependency("node",a[o]));return Promise.all(l).then(function(o){for(let h=0,f=o.length;h<f;h++){let u=o[h];u.parent!==null?r.add(kp(u)):r.add(u)}let c=h=>{let f=new Map;for(let[u,p]of i.associations)(u instanceof In||u instanceof Wt)&&f.set(u,p);return h.traverse(u=>{let p=i.associations.get(u);p!=null&&f.set(u,p)}),f};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let a=[],l=e.name?e.name:e.uuid,o=[];function c(p){p.morphTargetInfluences&&o.push(p.name?p.name:p.uuid)}_s[r.path]===_s.weights?(c(e),e.isGroup&&e.children.forEach(c)):o.push(l);let h;switch(_s[r.path]){case _s.weights:h=ji;break;case _s.rotation:h=Qi;break;case _s.translation:case _s.scale:h=gs;break;default:n.itemSize===1?h=ji:h=gs;break}let f=i.interpolation!==void 0?Fy[i.interpolation]:Ns,u=this._getArrayFromAccessor(n);for(let p=0,g=o.length;p<g;p++){let v=new h(o[p]+"."+_s[r.path],t.array,u,f);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),a.push(v)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=nf(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Qi?ef:yc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Hy(s,e,t){let n=e.attributes,i=new Un;if(n.POSITION!==void 0){let l=t.json.accessors[n.POSITION],o=l.min,c=l.max;if(o!==void 0&&c!==void 0){if(i.set(new B(o[0],o[1],o[2]),new B(c[0],c[1],c[2])),l.normalized){let h=nf(Hr[l.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let l=new B,o=new B;for(let c=0,h=r.length;c<h;c++){let f=r[c];if(f.POSITION!==void 0){let u=t.json.accessors[f.POSITION],p=u.min,g=u.max;if(p!==void 0&&g!==void 0){if(o.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),o.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),o.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),u.normalized){let v=nf(Hr[u.componentType]);o.multiplyScalar(v)}l.max(o)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(l)}s.boundingBox=i;let a=new Cn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function Xp(s,e,t){let n=e.attributes,i=[];function r(a,l){return t.getDependency("accessor",a).then(function(o){s.setAttribute(l,o)})}for(let a in n){let l=tf[a]||a.toLowerCase();l in s.attributes||i.push(r(n[a],l))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(l){s.setIndex(l)});i.push(a)}return Qe.workingColorSpace!==En&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Qe.workingColorSpace}" not supported.`),Ii(s,e),Hy(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?By(s,e.targets,t):s})}var Pi=Xe,Ke={uTime:{value:0},uNight:{value:0},uWet:{value:0},uSun:{value:new B(1,.2,0)},uSunCol:{value:new Ce},uFog:{value:new st(22e-5,160,.9,0)},uHaze:{value:new Ce},uHazeSun:{value:new Ce},uBounce:{value:new Ce},uGlow:{value:new Ce},tVis:{value:null},uVis:{value:new st},tLocal:{value:null},uLocal:{value:new st(0,0,1/320,0)},tRefl:{value:null},uRefl:{value:new st(0,1,1,0)}},rf=`
uniform float uTime,uNight,uWet; uniform vec3 uSun,uSunCol,uHaze,uHazeSun,uBounce,uGlow; uniform vec4 uFog,uVis,uLocal,uRefl;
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
`;Pi.fog_pars_vertex="";Pi.fog_vertex="";Pi.fog_pars_fragment=rf+`
vec3 gWP; float gVis=1.; float gWetMirror=0.; vec3 gLocalN; float gSunMul=1.; float gLocalMul=1.;
float inBox(vec3 c,float m){vec2 q=abs(c.xy-.5);return 1.-smoothstep(.5-m,.5-m*.35,max(q.x,q.y));}
`;Pi.fog_fragment="gl_FragColor.rgb=haze(gl_FragColor.rgb,gWP);";Pi.clipping_planes_fragment=`
#ifdef STANDARD
gWP=cameraPosition+(-vViewPosition)*mat3(viewMatrix);
#endif
`;var Yp=/#if \( NUM_DIR_LIGHTS > 0 \) && defined\( RE_Direct \)[\s\S]*?#pragma unroll_loop_end\s*#endif/;Yp.test(Pi.lights_fragment_begin)||console.error("light chunk changed");Pi.lights_fragment_begin=Pi.lights_fragment_begin.replace(Yp,`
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
  directLight.color*=sh*gSunMul; RE_Direct(directLight,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);
#endif`);Pi.lights_fragment_maps=Pi.lights_fragment_maps+`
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
#endif`;var $p=new Set;function at(s,e,t=""){return $p.add(s),s.fog=!0,s.onBeforeCompile=n=>{Object.assign(n.uniforms,Ke),e&&e(n)},s.customProgramCacheKey=()=>t,s}var Kp=()=>$p.forEach(s=>s.needsUpdate=!0);var Mc=new URL("./",document.baseURI).href,bc="1798680620",Sc=s=>Mc+s+"?v="+bc,af={got:0};async function Bn(s,e=!1){let t=await fetch(Sc(s));if(!t.ok)throw new Error(s+" "+t.status);if(e){let i=await t.arrayBuffer();af.got+=i.byteLength;let r=new Uint8Array(i,0,2);return r[0]!==31||r[1]!==139?i:new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}let n=await t.arrayBuffer();return af.got+=n.byteLength,n}var Ys=async s=>(await fetch(Sc(s))).json();async function wc(s){let e=await fetch(Sc(s));if(!e.ok)throw new Error(s);let t=await e.blob();return af.got+=t.size,createImageBitmap(t,{premultiplyAlpha:"none",colorSpaceConversion:"none"})}var Zp=Sc,qe=(s,e,t)=>s<e?e:s>t?t:s,un=(s,e,t)=>s+(e-s)*t,pt=(s,e,t,n)=>un(s,e,1-Math.exp(-t*n)),Li=(s,e,t)=>(t=qe((t-s)/(e-s),0,1),t*t*(3-2*t)),xt=s=>{for(;s>Math.PI;)s-=2*Math.PI;for(;s<-Math.PI;)s+=2*Math.PI;return s};var Wy=`
attribute vec4 aWall; attribute vec4 aSt; varying vec4 vWall; varying vec3 vP; flat varying vec4 vSt; varying vec3 vWN;`,Xy=`
precision highp sampler2DArray; uniform sampler2DArray tWC,tWN; uniform sampler2D tSign; varying vec4 vWall; varying vec3 vP; flat varying vec4 vSt; varying vec3 vWN;
vec3 fEmit=vec3(0.); float fRough=.8,fMetal=0.,fGlass=0.; vec3 fN=vec3(0.,0.,1.);
float box(vec2 p,vec2 a,vec2 b,vec2 w){vec2 s=smoothstep(a-w,a+w,p)*(1.-smoothstep(b-w,b+w,p));return s.x*s.y;}
vec3 hue(float h){return clamp(abs(mod(h*6.+vec3(0.,4.,2.),6.)-3.)-1.,0.,1.);}
// a lit or dark room seen through the glass: ray-box intersection inside each window cell
vec3 room(vec2 f,vec2 size,float depth,vec3 v,vec2 id,float lum,float shop){
  vec3 p=vec3(f*size,0.); vec3 d=v; d.z=min(d.z,-.05); vec3 b=vec3(size,-depth); vec3 inv=1./d; vec3 t=max((vec3(0.)-p)*inv,(b-p)*inv); float tm=min(t.x,min(t.y,t.z)); vec3 h=p+d*tm;
  float r=h21(id+3.7); vec3 wall=mix(vec3(.62,.56,.48),vec3(.5,.55,.6),step(.6,r))*(.75+.5*h21(id+9.)); vec3 c=wall;
  if(tm==t.y){c=d.y>0.?vec3(.82):vec3(.28,.2,.14);} else if(tm==t.z){ vec2 q=h.xy/size; if(shop>.5){float s=step(.12,fract(q.y*4.))*step(.06,fract(q.x*7.+r)); c=mix(vec3(.24,.18,.13),mix(wall,hue(h21(floor(q*vec2(14.,4.))+id))*.6+.2,.6),s);} else {c*=.55+.45*step(.35,q.y+.2*step(.5,fract(q.x*1.7+r)));} }
  if(shop>.5&&tm==t.x){vec2 q=vec2(-h.z/depth,h.y/size.y); float s=step(.10,fract(q.y*5.))*step(.08,fract(q.x*6.+r)); vec3 pr=mix(wall,hue(h21(floor(q*vec2(18.,5.))+id+2.))*.55+.2,.55); c=mix(vec3(.20,.15,.11),mix(c*.8,pr,step(.25,q.y)*step(q.y,.85)),s);} if(shop>.5&&h.y<size.y*.30&&tm!=t.y) c*=.45; if(shop>.5&&tm==t.y&&d.y<0.) c*=.7+.6*step(.5,fract(h.x*1.6))*step(.5,fract(h.z*1.6)); if(shop>.5) c*=.72+.4*fbm(h.xy*2.+h.z*3.);
  float ld=length(h-vec3(size.x*.5,size.y*.95,-depth*.5)); float dayl=exp(h.z*.9)*.13;
  return c*(lum*(1.6/(1.+ld*ld*.35))+dayl*(uBounce*.8+uHaze*.5));
}
vec3 texA(float l,vec2 uv,float s){return texture(tWC,vec3(uv/s,l)).rgb;}
void nrmA(float l,vec2 uv,float s,float k){vec3 q=texture(tWN,vec3(uv/s,l)).rgb; fN.xy+=(q.rg*2.-1.)*k; fRough=q.b;}
void facade(inout vec3 col,vec3 vt,float dist){
  float seed=vSt.y/255.; float sty=mod(vSt.x,16.); float roof=floor(vSt.x/16.+.01); vec2 uv=vWall.xy; float L=vWall.y; float u=vWall.x; float y=vP.y; float H=vWall.w,M=vWall.z; float shops=vSt.z;
  float s1=h11(seed*91.7+1.),s2=h11(seed*57.3+4.),s3=h11(seed*33.1+8.); float px=max(length(vec2(dFdx(u),dFdy(u))),length(vec2(dFdx(y),dFdy(y))));
  if(roof>.5){
    if(roof<1.5){ vec3 a=texA(7.,vWall.xy,4.); float n=fbm(vP.xz*.13); col=mix(a*.9,vec3(.33,.32,.30),step(.5,s1)*.7)*(.65+.6*n); if(sty<2.5&&s2>.72) col=mix(col,vec3(.30,.13,.09),.55); fRough=mix(.92,.25,uWet*smoothstep(.45,.6,n)); return; }
    if(roof>2.5){ float l=s1<.72?8.:9.; col=sty>6.5?vec3(.32,.36,.40)*(.8+.3*fbm(vWall.xy*.4)):texA(l,vWall.xy,2.4)*(.75+.5*fbm(vP.xz*.2)); nrmA(sty>6.5?10.:l,vWall.xy,2.4,1.); fRough=mix(.85,.3,uWet); return; }
    col=mix(vec3(.55,.53,.5),vec3(.36,.35,.34),s2)*(.75+.4*fbm(vP.xz*.3+y*.4)); fRough=.9; return;
  }
  float stain=fbm(vec2(u*.35+seed*40.,y*.09)); float drip=vn(vec2(u*2.2+seed*9.,y*.12)); float lit=uNight; float fh=3.0,bw=3.4; vec2 wa=vec2(.2,.28),wb=vec2(.8,.82); vec3 base=vec3(.6); vec3 frame=vec3(.62); float glassy=0.,recess=.16; float shopH=0.,arch=0.;
  if(sty<.5){ fh=3.15; bw=2.7; wa=vec2(.27,.3); wb=vec2(.73,.8); float br=s1<.42?0.:1.; if(s1>.80){base=texA(2.,uv.xx*0.+vec2(u,y),3.)*mix(vec3(1.,.93,.78),vec3(.92,.80,.72),s2);nrmA(2.,vec2(u,y),3.,.7);}else{base=texA(br,vec2(u,y),br<.5?1.7:2.1)*(br<.5?vec3(.92,.86,.84):vec3(1.05));nrmA(br,vec2(u,y),br<.5?1.7:2.1,1.);} frame=s2<.5?vec3(.16,.06,.04):vec3(.07,.11,.09); float bn=1.-smoothstep(.09,.09+px,abs(fract(y/fh+.02)-.05)*fh); base=mix(base,s1<.42?vec3(.40,.17,.12):vec3(.52,.5,.47),bn*.75*(1.-smoothstep(.1,.4,px))); shopH=3.4; }
  else if(sty<1.5){ fh=2.95; bw=3.5; wa=vec2(.16,.26); wb=vec2(.84,.80); vec3 k=s1<.3?vec3(.78,.70,.57):s1<.5?vec3(.72,.55,.47):s1<.68?vec3(.66,.66,.64):s1<.85?vec3(.80,.76,.66):vec3(.58,.36,.29); base=texA(2.,vec2(u,y),4.)*k*1.32; nrmA(2.,vec2(u,y),4.,.7); shopH=3.5; }
  else if(sty<2.5){ fh=2.95; bw=3.9; wa=vec2(.10,.22); wb=vec2(.90,.84); vec3 k=s1<.4?vec3(.74,.66,.55):s1<.7?vec3(.70,.70,.68):vec3(.62,.44,.36); float bay=step(.5,fract(floor(u/bw)*.5+.25)); base=mix(k,mix(k*.72,vec3(.80),s2),bay*.8)*(.9+.2*texA(5.,vec2(u,y),2.).g); nrmA(5.,vec2(u,y),2.,.5); if(y<fh*3.) base=texA(3.,vec2(u,y),3.)*vec3(.85,.78,.7); shopH=4.2; }
  else if(sty<3.5){ fh=3.9; bw=1.55; wa=vec2(.0); wb=vec2(1.); glassy=1.; frame=mix(vec3(.30,.32,.34),vec3(.55,.56,.57),s2); base=frame; shopH=0.; }
  else if(sty<4.5){ fh=4.1; bw=s2<.5?5.2:3.0; wa=vec2(.07,.24); wb=vec2(.93,.78); vec3 k=s1<.4?vec3(.95,.92,.86):s1<.7?vec3(.72,.66,.60):vec3(.62,.64,.66); base=texA(s3<.6?3.:5.,vec2(u,y),s3<.6?3.6:2.4)*k*1.15; nrmA(s3<.6?3.:5.,vec2(u,y),3.,.7); shopH=4.6; }
  else if(sty<5.5){ fh=4.3; bw=3.3; wa=vec2(.25,.18); wb=vec2(.75,.80); float ru=1.-smoothstep(5.4,5.5,y); base=mix(texA(3.,vec2(u,y),2.6)*vec3(1.02,.93,.80),texA(6.,vec2(u,y),2.4)*1.05,ru); nrmA(ru>.5?6.:3.,vec2(u,y),2.5,1.); frame=vec3(.10,.09,.07); arch=step(.45,s2); recess=.3; shopH=vP.x<985.?4.7:0.; }
  else if(sty<6.5){ fh=3.7; bw=3.2; wa=vec2(.10,.28); wb=vec2(.90,.80); base=texA(4.,vec2(u,y),4.)*(s1<.5?vec3(1.1):vec3(1.15,.98,.84)); nrmA(4.,vec2(u,y),4.,.7); shopH=0.; }
  else { base=texA(10.,vec2(y,u),2.)*vec3(.62,.70,.78); nrmA(10.,vec2(y,u),2.,1.); fRough=.5; col=base*(.7+.4*stain); return; }
  float n=max(1.,floor(L/bw+.35)); float cw=L/n; float cx=floor(min(u,L-.001)/cw); float g0=M>.1?M:0.; float yy=y-g0; float fl=floor(yy/fh); vec2 id=vec2(cx+seed*517.,fl+seed*91.); vec2 f=vec2(u/cw-cx,yy/fh-fl); vec2 cs=vec2(cw,fh); vec2 aw=vec2(px)/cs*.75;
  float blank=step(n,1.5)*step(L,2.2); float top=step(H-.2,y)+step(H-fh*.3,yy+fh*.0)*0.; float detail=1.-smoothstep(.28,1.1,px); blank=max(blank,top);
  bool shop=shops>.5&&shops<1.5&&shopH>0.&&y<shopH&&L>4.;
  vec3 amb=vec3(1.); float onp=h21(id+1.3); float hourly=sty<2.5?.46:sty<3.5?.42:sty<4.5?.55:sty<5.5?.35:.25; float on=step(onp,hourly)*lit; vec3 lampc=mix(vec3(1.,.70,.40),vec3(.86,.94,1.),step(.62,h21(id+7.))*(sty<2.5?.75:1.)); float lum=on*(.35+.9*h21(id+5.));
  if(shop){
    float sn=max(1.,floor(L/6.2+.3)),sw=L/sn,si=floor(min(u,L-.001)/sw); vec2 sid=vec2(si+seed*311.,seed*77.); float su=u/sw-si; float open=step(h21(sid+2.),mix(.35,.86,lit)); float hs=h21(sid+5.); float sh0=shopH-1.0;
    float pier=1.-box(vec2(su,.5),vec2(.03,0.),vec2(.97,1.),vec2(px/sw,1.)); 
    if(y>sh0-.12){ // sign board
      vec2 q=vec2((su-.03)/.94,(y-sh0)/.84); float in_=box(q,vec2(0.),vec2(1.),vec2(px/sw,px)); float k=floor(h21(sid+11.)*64.); float asp=(sw*.94)/.84; vec2 a=vec2((q.x-.5)*asp/5.333+.5,q.y); vec3 t=vec3(0.); float ins=step(0.,a.x)*step(a.x,1.);
      vec2 cell=vec2(mod(k,4.),floor(k/4.)); vec2 auv=(cell+vec2(clamp(a.x,.004,.996),1.-clamp(a.y,.02,.98)))/vec2(4.,16.); t=textureGrad(tSign,auv,dFdx(vec2(u,-y))/sw*vec2(.25,.0625),dFdy(vec2(u,-y))/sw*vec2(.25,.0625)).rgb; vec2 e0=(cell+vec2(.006,.5))/vec2(4.,16.); vec3 bg=textureLod(tSign,e0,0.).rgb; t=mix(bg,t,ins); t*=t;
      col=mix(base*.6,t*.85,in_); fEmit+=t*in_*lit*mix(.0,2.6,step(.18,hs)); fRough=.45; fN=vec3(0.,0.,1.); return; }
    float dW=.25; vec2 sf=vec2(fract(su*(hs<.5?3.:4.)),y/sh0); float mull=1.-box(sf,vec2(.02,.03),vec2(.98,.97),vec2(px/sw*3.,px/sh0)); 
    if(pier>.5||(open<.5)){ if(open<.5&&pier<.5){col=texA(10.,vec2(u,y),2.2)*mix(vec3(.9),vec3(.55,.62,.7),hs)*.85; nrmA(10.,vec2(u,y),2.2,1.);} else col=base*.85; return; }
    vec3 rm=room(vec2(su,y/sh0),vec2(sw,sh0),5.,vt,sid,mix(.55,1.05,lit),1.)*mix(vec3(1.,.86,.66),vec3(.95,1.,1.05),step(.5,h21(sid+21.)));
    col=mix(vec3(.02),vec3(.09,.085,.08),mull); fEmit+=rm*(1.-mull)*mix(.85,1.5,lit); fRough=mix(.06,.4,mull); fGlass=(1.-mull)*.7; fN=vec3(0.,0.,1.); return;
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
  if(sty>4.5&&sty<5.5){ float up=exp(-mod(yy,fh*3.)*.30)*(.62+.48*cos((f.x-.0)*6.283)); fEmit+=wallc*vec3(1.,.64,.30)*lit*up*.82*(1.-win*.85); }
  else if(sty>3.5&&sty<4.5&&s3>.72){ float ed=1.-smoothstep(.06,.14+px,abs(H-1.2-y)); fEmit+=mix(vec3(1.,.82,.58),hue(s2),.35)*lit*ed*1.3; }
}`;function Jp(s,e,t){let n=new dt({roughness:.8,metalness:0});return at(n,i=>{Object.assign(i.uniforms,{tWC:{value:s},tWN:{value:e},tSign:{value:t}}),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
`+Wy).replace("#include <begin_vertex>",`#include <begin_vertex>
vWall=aWall;vSt=aSt;vP=(modelMatrix*vec4(position,1.)).xyz;vWN=normal;`),i.fragmentShader=i.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
`+Xy).replace("#include <map_fragment>",`
        vec3 wn=normalize(vWN),wt=normalize(vec3(wn.z,0.,-wn.x)+vec3(1e-5,0.,0.)),wb=cross(wn,wt); vec3 rv=normalize(gWP-cameraPosition); vec3 vt=vec3(dot(rv,wt),dot(rv,wb),dot(rv,wn)); vec3 fc=vec3(.5); gVis=skyVis(gWP,wn);
        facade(fc,vt,length(vViewPosition)); diffuseColor.rgb=fc; totalEmissiveRadiance+=fEmit;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(fRough,.04,1.);").replace("#include <metalnessmap_fragment>","float metalnessFactor=fMetal;").replace("#include <normal_fragment_maps>","normal=normalize((viewMatrix*vec4(normalize(wt*fN.x+wb*fN.y+wn*fN.z),0.)).xyz);"),i.fragmentShader=i.fragmentShader.replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
material.specularColor=mix(material.specularColor,vec3(.17,.18,.19),fGlass);material.specularColorBlended=mix(material.specularColorBlended,vec3(.17,.18,.19),fGlass);`)},"facade")}var qy=`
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
  if(uWet>0.&&k<1.9||uWet>0.&&k>2.5){ float w=uWet; c*=mix(1.,.50,w); float por=k<.5?.27:.24; gR=mix(gR,por*(.75+.5*mid),w*.93); gN.xy*=mix(1.,.55,w); float pu=pud*w*flat_; gR=mix(gR,.025,pu); vec2 rip=vec2(0.); if(dist<28.){ vec2 c0=floor(p*2.6); vec2 o=h22(c0+floor(uTime*1.3+h21(c0)*7.)); float ph=fract(uTime*1.3+h21(c0)*7.); vec2 d=fract(p*2.6)-(.25+.5*o); float r=length(d); rip=normalize(d+1e-4)*sin((r-ph*.5)*42.)*exp(-abs(r-ph*.5)*17.)*(1.-ph)*.30*(1.-dist/28.); } gN.xy=mix(gN.xy,rip,pu); gN.xy+=rip*.15*w*flat_; c*=1.-.25*pu; gWetMirror=w*flat_*step(vW.y,.4)*step(-.5,vW.y); }
}`;function jp(s,e){let t=new dt({side:Rt});return at(t,n=>{Object.assign(n.uniforms,{tGC:{value:s},tGN:{value:e}}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float kind;flat varying float vK;varying vec3 vW;varying vec3 vWN2;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vK=kind;vW=(modelMatrix*vec4(position,1.)).xyz;vWN2=normal;`),n.fragmentShader=n.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
varying vec3 vWN2;
`+qy).replace("#include <map_fragment>","vec3 gc;surf(gc);diffuseColor.rgb=gc;").replace("#include <roughnessmap_fragment>","float roughnessFactor=gR;").replace("#include <normal_fragment_maps>","{vec3 wn=normalize(vWN2);if(dot(wn,gWP-cameraPosition)>0.)wn=-wn;vec3 t=abs(wn.y)>.5?vec3(1.,0.,0.):normalize(vec3(wn.z,0.,-wn.x));vec3 b=cross(t,wn)*sign(wn.y+.001);normal=normalize((viewMatrix*vec4(t*gN.x+b*gN.y+wn*gN.z,0.)).xyz);}")},"ground")}function Qp(){let s=new dt({roughness:.7,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:Rt});return at(s,e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute float kind;flat varying float vK;varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vK=kind;vW=(modelMatrix*vec4(position,1.)).xyz;`),e.fragmentShader=e.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
flat varying float vK;varying vec3 vW;`).replace("#include <map_fragment>","float wr=fbm(vW.xz*1.7)+.35*(vn(vW.xz*19.)-.5);if(wr>.66)discard;diffuseColor.rgb=mix(vec3(.66,.655,.63),vec3(.70,.43,.07),vK)*(.72+.35*fbm(vW.xz*.6))*mix(1.,.72,uWet);").replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(.65,.2,uWet);gWetMirror=uWet*.8*step(vW.y,.4);")},"mark")}function em(){let s=new dt({roughness:.06,color:2106911});return at(s,e=>{e.fragmentShader=e.fragmentShader.replace("#include <map_fragment>","vec2 wp=gWP.xz;float wd=length(vViewPosition);diffuseColor.rgb=mix(vec3(.060,.062,.045),vec3(.035,.05,.055),uNight);").replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(.05,.20,smoothstep(20.,900.,wd));gWetMirror=1.;").replace("#include <normal_fragment_maps>",`{vec2 e=vec2(.18,0.);float t=uTime;
#define WV(q) (vn((q)*.55+vec2(t*.5,t*.22))*.55+vn((q)*1.35-vec2(t*.35,-t*.6))*.28+vn((q)*3.1+vec2(-t*.9,t*.7))*.13+vn((q)*.09+t*.08)*1.6)
float h=WV(wp);vec2 g=vec2(WV(wp+e.xy)-h,WV(wp+e.yx)-h)/e.x;g*=.17/(1.+wd*.006);normal=normalize((viewMatrix*vec4(-g.x,1.,-g.y,0.)).xyz);}`)},"water")}var Yy=s=>s===0?0:.13,Wr=4;function ja(s,e){let t=Math.abs(e[2])+e[4]+1,n=Math.abs(e[3])+e[4]+1;for(let i=Math.floor((e[0]-t)/Wr);i<=Math.floor((e[0]+t)/Wr);i++)for(let r=Math.floor((e[1]-n)/Wr);r<=Math.floor((e[1]+n)/Wr);r++){let a=i*100003+r,l=s.get(a);l?l.push(e):s.set(a,[e])}}var Tc=class{extra=new Map;solids(e,t,n,i){let r=Math.floor(e/Wr)*100003+Math.floor(t/Wr),[a,l]=this.key(e,t);for(let o of[this.tiles.get(a+"_"+l)?.hash,this.extra,e-this.meta.x0-a*400<3?this.tiles.get(a-1+"_"+l)?.hash:null,e-this.meta.x0-a*400>397?this.tiles.get(a+1+"_"+l)?.hash:null,-t-this.meta.y0-l*400<3?this.tiles.get(a+"_"+(l-1))?.hash:null,-t-this.meta.y0-l*400>397?this.tiles.get(a+"_"+(l+1))?.hash:null]){let c=o?.get(r);if(c)for(let h of c){let f=h[2]*h[2]+h[3]*h[3],u=f?qe(((e-h[0])*h[2]+(t-h[1])*h[3])/f,-1,1):0,p=e-h[0]-h[2]*u,g=t-h[1]-h[3]*u,v=n+h[4],m=p*p+g*g;if(m<v*v){let d=Math.sqrt(m)||.001;i(p/d,g/d,v-d)}}}}constructor(e,t,n,i){Object.assign(this,{scene:e,meta:t,mat:n,mark:i}),this.tiles=new Map,this.queue=[],this.R=1150,this.near=2,this.group=new zt,e.add(this.group)}key(e,t){return[Math.floor((e-this.meta.x0)/this.meta.ts),Math.floor((-t-this.meta.y0)/this.meta.ts)]}update(e,t){let n=this.meta,[i,r]=this.key(e,t),a=Math.ceil(this.R/n.ts);for(let l=i-a;l<=i+a;l++)for(let o=r-a;o<=r+a;o++){if(l<0||o<0||l>=n.nx||o>=n.ny)continue;let c=l+"_"+o;if(this.tiles.has(c))continue;this.dist(l,o,e,t)<this.R&&(this.tiles.set(c,{i:l,j:o,state:0}),this.queue.push(c))}for(let[l,o]of this.tiles)this.dist(o.i,o.j,e,t)>this.R+260&&(this.drop(o),this.tiles.delete(l));for(this.queue=this.queue.filter(l=>this.tiles.has(l)).sort((l,o)=>{let c=this.tiles.get(l),h=this.tiles.get(o);return this.dist(c.i,c.j,e,t)-this.dist(h.i,h.j,e,t)});this.queue.length&&(this.loading|0)<5;){let l=this.queue.shift();this.load(this.tiles.get(l))}}dist(e,t,n,i){let r=this.meta,a=r.x0+e*r.ts,l=r.y0+t*r.ts,o=-i;return Math.hypot(Math.max(a-n,0,n-a-r.ts),Math.max(l-o,0,o-l-r.ts))}drop(e){for(let t of e.meshes||[])this.group.remove(t),t.geometry.dispose()}pending(e,t,n){for(let i of this.tiles.values())if(i.state<2&&this.dist(i.i,i.j,e,t)<n)return!0;return!1}async load(e){this.loading=(this.loading|0)+1;try{let t=await Bn(`data/t/${e.i}_${e.j}.bin`,!0);this.tiles.get(e.i+"_"+e.j)===e&&this.build(e,t)}catch(t){console.warn("tile",t),e.state=2}this.loading--}build(e,t){let n=this.meta,i=new DataView(t),[r,a,l,o,c]=[0,4,8,12,16].map(L=>i.getUint32(L,!0)),h=20,f=n.x0+e.i*n.ts,u=-(n.y0+e.j*n.ts),p=n.ts/65535,g=new Uint16Array(t,h,r*2);h+=r*4;let v=new Uint32Array(t,h,a);h+=a*4;let m=new Uint8Array(t,h,r);h+=r+(4-r%4)%4;let d=[],_=[],M=[],b=[];for(let L=0;L<r;L++)d.push(g[L*2]*p,Yy(m[L]),-g[L*2+1]*p),_.push(0,1,0),M.push(m[L]);for(let L=0;L<a;L++)b.push(v[L]);let S=(L,E,I,N,U,k)=>{let F=d.length/3;d.push(...L,...E,...I,...N);for(let G=0;G<4;G++)_.push(...U),M.push(k);b.push(F,F+1,F+2,F,F+2,F+3)},y=[];for(let L=0;L<l;L++,h+=12){let E=i.getUint16(h,!0)*p,I=-i.getUint16(h+2,!0)*p,N=i.getUint16(h+4,!0)*p,U=-i.getUint16(h+6,!0)*p,k=i.getUint32(h+8,!0),F=Math.hypot(N-E,U-I);if(F<.01)continue;let G=(U-I)/F,O=-(N-E)/F;if(!k)S([E,-.02,I],[N,-.02,U],[N,.135,U],[E,.135,I],[G,0,O],8),S([E,.135,I],[N,.135,U],[N-G*.16,.135,U-O*.16],[E-G*.16,.135,I-O*.16],[0,1,0],8);else{S([E,-3.2,I],[N,-3.2,U],[N,1,U],[E,1,I],[G,0,O],7);let te=-G*.34,oe=-O*.34;S([E+te,.1,I+oe],[N+te,.1,U+oe],[N+te,1,U+oe],[E+te,1,I+oe],[-G,0,-O],7),S([E,1,I],[N,1,U],[N+te,1,U+oe],[E+te,1,I+oe],[0,1,0],7),y.push(E+f,I+u,N+f,U+u)}}let x=new ht;x.setAttribute("position",new We(d,3)),x.setAttribute("normal",new We(_,3)),x.setAttribute("kind",new We(M,1)),x.setIndex(b),x.computeBoundingSphere();let w=new $e(x,this.mat);if(w.position.set(f,0,u),w.receiveShadow=!0,w.layers.set(1),w.matrixAutoUpdate=!1,w.updateMatrix(),e.meshes=[w],o){let L=new Float32Array(o*12),E=new Float32Array(o*12),I=new Float32Array(o*4),N=new Uint32Array(o*6);for(let F=0;F<o;F++,h+=36){for(let G=0;G<4;G++)L[F*12+G*3]=i.getInt32(h+G*8,!0)/100,L[F*12+G*3+1]=.006,L[F*12+G*3+2]=-i.getInt32(h+G*8+4,!0)/100,E[F*12+G*3+1]=1,I[F*4+G]=i.getUint32(h+32,!0);N.set([0,1,2,0,2,3].map(G=>G+F*4),F*6)}let U=new ht;U.setAttribute("position",new je(L,3)),U.setAttribute("normal",new je(E,3)),U.setAttribute("kind",new je(I,1)),U.setIndex(new je(N,1));let k=new $e(U,this.mark);k.position.set(f,0,u),k.receiveShadow=!0,k.layers.set(1),k.matrixAutoUpdate=!1,k.updateMatrix(),e.meshes.push(k)}let R=e.props=new Float32Array(c*5);for(let L=0;L<c;L++,h+=8){let E=i.getUint8(h+4);R[L*5]=f+i.getUint16(h,!0)*p,R[L*5+1]=u-i.getUint16(h+2,!0)*p,R[L*5+2]=E,R[L*5+3]=i.getUint8(h+5)/255*Math.PI*2,R[L*5+4]=i.getUint8(h+6)/150}let C=e.hash=new Map;for(let L=0;L<R.length;L+=5){let[E,I,N,U,k]=R.subarray(L,L+5),F=Math.cos(U),G=-Math.sin(U),O=N===5?[E,I,F*2,G*2,.15]:N===4?[E,I,F,G,.05]:N===7?[E,I,F*.62,G*.62,.28]:N===0||N===1?[E,I,0,0,.23*k]:N===2?[E,I,0,0,.13]:N===3?[E,I,0,0,.13]:N===6?[E,I,Math.sin(U+Math.PI/2)*.55,Math.cos(U+Math.PI/2)*.55,.12]:N===9?[E,I,0,0,.36]:null;O&&ja(C,O)}e.raw={V:g.slice(),I:v.slice(),K:m.slice()},e.meshes.forEach(L=>this.group.add(L)),e.state=2,this.dirty=!0}kindAt(e,t){let[n,i]=this.key(e,t),r=this.tiles.get(n+"_"+i);if(!r||!r.raw)return-1;let a=this.meta;if(!r.mask){let f=new OffscreenCanvas(800,800),u=f.getContext("2d",{willReadFrequently:!0});u.fillStyle="#ff0000",u.fillRect(0,0,800,800);let{V:p,I:g,K:v}=r.raw,m=800/65535,d={};for(let M=0;M<g.length;M+=3)(d[v[g[M]]]||=[]).push(M);for(let M in d){u.fillStyle=u.strokeStyle=`rgb(${M*20},0,0)`,u.lineWidth=.7,u.beginPath();for(let b of d[M]){let[S,y,x]=[g[b],g[b+1],g[b+2]];u.moveTo(p[S*2]*m,p[S*2+1]*m),u.lineTo(p[y*2]*m,p[y*2+1]*m),u.lineTo(p[x*2]*m,p[x*2+1]*m),u.closePath()}u.fill(),u.stroke()}let _=u.getImageData(0,0,800,800).data;r.mask=new Uint8Array(800*800);for(let M=0;M<800*800;M++)r.mask[M]=_[M*4]}let l=Math.min(799,Math.floor((e-a.x0-n*a.ts)/a.ts*800)),o=Math.min(799,Math.floor((-t-a.y0-i*a.ts)/a.ts*800)),c=r.mask[l+o*800];return c>200?255:Math.min(8,Math.round(c/20))}};function tm(s,e,t,n,i){let r=new DataView(s),a=r.getUint32(0,!0),l=r.getUint32(4,!0),o=8,c=[];for(let R=0;R<a;R++){let C=r.getUint16(o,!0),L=r.getUint16(o+2,!0)/100,E=r.getUint8(o+4),I=r.getUint8(o+5),N=r.getUint8(o+6),U=r.getUint8(o+7);o+=8;let k=[];for(let F=0;F<C;F++,o+=10)k.push([r.getInt32(o,!0)/100+e.x0,r.getUint16(o+8,!0)/100,-(r.getInt32(o+4,!0)/100+e.y0)]);c.push({p:k,w:L,cl:E,fl:I,e0:N,e1:U})}let h=24,f=new Map,u=[];c.forEach((R,C)=>{for(let L=0;L<R.p.length-1;L++){let E=R.p[L],I=R.p[L+1],N=u.length;u.push([E[0],E[2],E[1],I[0],I[2],I[1],R.w/2,C,R.cl]);let U=R.w/2+1;for(let k=Math.floor((Math.min(E[0],I[0])-U)/h);k<=Math.floor((Math.max(E[0],I[0])+U)/h);k++)for(let F=Math.floor((Math.min(E[2],I[2])-U)/h);F<=Math.floor((Math.max(E[2],I[2])+U)/h);F++){let G=k+"_"+F,O=f.get(G);O||f.set(G,O=[]),O.push(N)}}});let p=(R,C,L)=>{let E=f.get(Math.floor(R/h)+"_"+Math.floor(C/h));if(E)for(let I of E){let[N,U,k,F,G,O,H,Q,te]=u[I],oe=F-N,Y=G-U,ae=oe*oe+Y*Y||1,ne=((R-N)*oe+(C-U)*Y)/ae;if(ne<-.6/Math.sqrt(ae)||ne>1+.6/Math.sqrt(ae))continue;ne=qe(ne,0,1);let xe=R-N-oe*ne,ue=C-U-Y*ne,De=Math.hypot(xe,ue);De<=H+.01&&L(k+(O-k)*ne,Q,H-De,-xe/(De||1),-ue/(De||1),te,(O-k)/Math.sqrt(ae),oe,Y)}},g=new Map,v=(R,C)=>{let L=Math.floor(R/800)+"_"+Math.floor(C/800),E=g.get(L);return E||g.set(L,E={P:[],N:[],K:[],X:[],MP:[],MK:[],MX:[]}),E},m=(R,C,L,E,I,N)=>{let U=[L[0]-C[0],L[1]-C[1],L[2]-C[2]],k=[I[0]-C[0],I[1]-C[1],I[2]-C[2]],F=[U[1]*k[2]-U[2]*k[1],U[2]*k[0]-U[0]*k[2],U[0]*k[1]-U[1]*k[0]],G=Math.hypot(...F)||1;F=F.map(H=>H/G);let O=R.P.length/3;R.P.push(...C,...L,...E,...I);for(let H=0;H<4;H++)R.N.push(...F),R.K.push(N);R.X.push(O,O+1,O+2,O,O+2,O+3)},d=[];c.forEach((R,C)=>{let L=R.p,E=R.w/2,I=R.cl<=5,N=R.cl>10,U=L.map((F,G)=>{let O=L[Math.max(0,G-1)],H=L[Math.min(L.length-1,G+1)],Q=H[0]-O[0],te=H[2]-O[2],oe=Math.hypot(Q,te)||1;Q/=oe,te/=oe;let Y=G===0?R.e0:G===L.length-1?R.e1:255;if(Y!==255){let ae=Y/250*Math.PI,ne=Math.cos(ae),xe=-Math.sin(ae);ne*Q+xe*te<0&&(ne=-ne,xe=-xe);let ue=Math.max(.6,ne*Q+xe*te);return[-xe/ue,ne/ue]}return[-te,Q]}),k=0;for(let F=0;F<L.length-1;F++){let G=L[F],O=L[F+1],H=U[F],Q=U[F+1],te=v(G[0],G[2]),oe=(be,nt,ot,Ge)=>[be[0]+nt[0]*ot,be[1]+Ge,be[2]+nt[1]*ot],Y=Math.hypot(O[0]-G[0],O[2]-G[2]);if(Y<.05)continue;let ae=Math.min(G[1],O[1]),ne=.02,xe=ae<2.2?null:I?1.5:.55,ue=N?1:0;m(te,oe(G,H,-E,ne),oe(G,H,E,ne),oe(O,Q,E,ne),oe(O,Q,-E,ne),ue);let De=(be,nt)=>xe===null?-be[1]-.2:nt,vt=I&&xe?.42:1;for(let be of[-1,1]){m(te,oe(G,H,be*E,ne),oe(O,Q,be*E,ne),oe(O,Q,be*E,De(O,-.45)),oe(G,H,be*E,De(G,-.45)),7),xe&&m(te,oe(G,H,be*E,-.45),oe(O,Q,be*E,-.45),oe(O,Q,be*E*vt,-xe),oe(G,H,be*E*vt,-xe),7);let nt=(G[0]+O[0])/2+(H[0]+Q[0])/2*be*(E+.5),ot=(G[2]+O[2])/2+(H[1]+Q[1])/2*be*(E+.5),Ge=(G[1]+O[1])/2,Dt=Ge<.5;if(p(nt,ot,(rt,Gt)=>{Gt!==C&&Math.abs(rt-Ge)<1.4&&(Dt=!0)}),!Dt){let rt=I?.92:1.1,Gt=I?.24:.09,ct=be*E,Vt=be*(E-Gt);m(te,oe(G,H,ct,ne),oe(O,Q,ct,ne),oe(O,Q,ct,rt),oe(G,H,ct,rt),7),m(te,oe(O,Q,Vt,ne),oe(G,H,Vt,ne),oe(G,H,Vt,rt),oe(O,Q,Vt,rt),7),m(te,oe(G,H,ct,rt),oe(O,Q,ct,rt),oe(O,Q,Vt,rt),oe(G,H,Vt,rt),8)}}if(xe&&m(te,oe(G,H,E*vt,-xe),oe(G,H,-E*vt,-xe),oe(O,Q,-E*vt,-xe),oe(O,Q,E*vt,-xe),7),!N&&R.w>6){let be=Math.max(1,Math.round((R.w-1.4)/3.4)),nt=R.fl&4;for(let ot=0;ot<=be;ot++){let Ge=-E+.7+(R.w-1.4)*ot/be,Dt=ot===0||ot===be,rt=!nt&&be%2===0&&ot===be/2;if(!Dt&&!rt&&F%2)continue;let Gt=.075,ct=Dt||rt?1:.45,Vt=[O[0]+(G[0]-O[0])*(1-ct),O[1]+(G[1]-O[1])*(1-ct),O[2]+(G[2]-O[2])*(1-ct)],It=te.MP.length/3;for(let[on,bn,Sn]of[[G,H,Ge-Gt],[G,H,Ge+Gt],[Vt,Q,Ge+Gt],[Vt,Q,Ge-Gt]])te.MP.push(on[0]+bn[0]*Sn,on[1]+.032,on[2]+bn[1]*Sn),te.MK.push(rt?1:0);te.MX.push(It,It+1,It+2,It,It+2,It+3)}}k+=Y,I&&k>32&&ae>3&&(k=0,d.push([G[0]+H[0]*(E-.3),G[1],G[2]+H[1]*(E-.3),Math.atan2(-H[0],-H[1])]))}});let _=[new xn(1,1,1)],M=new Ki(_[0],at(new dt({color:9276036,roughness:.88}),R=>{R.fragmentShader=R.fragmentShader.replace("#include <map_fragment>","diffuseColor.rgb*=.7+.5*fbm(vec2(gWP.x+gWP.z,gWP.y*.25)*.8);")},"col"),l*2),b=new Be,S=new ft,y=new B(0,1,0),x=[],w=0;for(let R=0;R<l;R++,o+=16){let C=r.getInt32(o,!0)/100+e.x0,L=-(r.getInt32(o+4,!0)/100+e.y0),E=r.getUint16(o+8,!0)/100,I=r.getInt16(o+10,!0)/1e4,N=r.getUint8(o+12)/8,U=r.getUint8(o+13);S.setFromAxisAngle(y,I);let k=U?1.3:1.9;b.compose(new B(C,(E-1.4)/2,L),S,new B(k*.8,E-1.4,k)),M.setMatrixAt(w++,b),b.compose(new B(C,E-2,L),S,U?new B(1.2,1,1.9):new B(1.7,1.15,N*.62)),M.setMatrixAt(w++,b),x.push([C,L,k*.55])}M.count=w,M.castShadow=M.receiveShadow=!0,M.frustumCulled=!1,i.add(M);for(let R of g.values()){let C=new ht;C.setAttribute("position",new We(R.P,3)),C.setAttribute("normal",new We(R.N,3)),C.setAttribute("kind",new We(R.K,1)),C.setIndex(R.X);let L=new $e(C,t);if(L.castShadow=L.receiveShadow=!0,i.add(L),R.MP.length){let E=new ht;E.setAttribute("position",new We(R.MP,3)),E.setAttribute("normal",new We(R.MP.map((N,U)=>U%3===1?1:0),3)),E.setAttribute("kind",new We(R.MK,1)),E.setIndex(R.MX);let I=new $e(E,n);I.receiveShadow=!0,I.layers.set(1),i.add(I)}}return{query:p,cols:x,strips:c,lamps:d}}var NS=new Be,DS=new ft,US=new B(0,1,0),FS=new B,OS=new B,ui=class{constructor(e,t,n,i=!0,r=!1){this.cap=n,this.n=0,this.ms=t.map(([a,l])=>{let o=new Ki(a,l,n);return o.frustumCulled=!1,o.castShadow=i,o.receiveShadow=!0,o.instanceMatrix.setUsage(qa),o.count=0,o.layers.set(1),o.userData.lod=0,o.onBeforeShadow=(c,h,f,u)=>{let p=u.right;(p<20&&o.userData.lod>0||p<100&&o.userData.lod>1||p>100&&o.userData.near)&&(o.count=0)},o.onAfterShadow=()=>{o.count=this.n},r&&(o.instanceColor=new gn(new Float32Array(n*3).fill(1),3)),e.add(o),o}),this.a=this.ms[0].instanceMatrix.array}begin(){this.n=0}add(e,t,n,i,r){if(this.n>=this.cap)return-1;let a=Math.cos(i)*r,l=Math.sin(i)*r,o=this.a,c=this.n*16;return o[c]=a,o[c+1]=0,o[c+2]=-l,o[c+3]=0,o[c+4]=0,o[c+5]=r,o[c+6]=0,o[c+7]=0,o[c+8]=l,o[c+9]=0,o[c+10]=a,o[c+11]=0,o[c+12]=e,o[c+13]=t,o[c+14]=n,o[c+15]=1,this.n++}mat(e){return this.n>=this.cap?-1:(e.toArray(this.a,this.n*16),this.n++)}end(){this.ms.forEach((e,t)=>{t&&e.instanceMatrix.array.set(this.a.subarray(0,this.n*16)),e.count=this.n,e.visible=this.n>0,e.instanceMatrix.clearUpdateRanges(),e.instanceMatrix.addUpdateRange(0,this.n*16),e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0)})}};function of(s,e){let t=s.getObjectByName(e),n=new Map;if(!t)return console.warn("missing",e),[];t.updateWorldMatrix(!0,!0);let i=t.matrixWorld.clone().invert();return t.traverse(r=>{if(!r.isMesh)return;let a=r.geometry.clone().applyMatrix4(new Be().multiplyMatrices(i,r.matrixWorld));n.set(r.material,[...n.get(r.material)||[],a])}),[...n].map(([r,a])=>[a.length>1?hn(a):a[0],r])}var nm=`
vec3 ip=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz; float sw=uTime*1.3+ip.x*.13+ip.z*.17; float hh=max(position.y-2.5,0.)*.0045;
transformed.xz+=vec2(sin(sw)+.4*sin(sw*2.7),cos(sw*.8))*hh*1.6; transformed+=vec3(sin(uTime*3.1+position.x*2.7+ip.x),sin(uTime*2.6+position.z*2.3),cos(uTime*3.4+position.y*2.9))*LEAFAMP;`;async function im(s){let[e,t]=await Promise.all([Bn("assets/trees.bin",!0),Ys("assets/trees.json")]),n=at(new dt({map:s.bark,roughness:.9}),o=>{o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;varying float vY;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vY=position.y;`+nm.replace("LEAFAMP","0.")),o.fragmentShader=o.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
varying float vY;`).replace("#include <map_fragment>",`#include <map_fragment>
float pl=smoothstep(.46,.56,fbm(vec2(gWP.x*3.+gWP.z*3.,gWP.y*1.6)));diffuseColor.rgb=mix(diffuseColor.rgb*vec3(1.0,.98,.9),vec3(.60,.58,.46),pl*.55);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.68,.67,.63),(1.-smoothstep(1.12,1.18,vY+.05*vn(gWP.xz*20.)))*.72);`)},"bark"),i=(o,c)=>{let h=new dt({map:o,roughness:.62,side:Rt,alphaTest:.34,alphaToCoverage:!0});return at(h,f=>{f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;attribute float depth_;varying float vD;varying float vTn;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vD=depth_;`+nm.replace("LEAFAMP",".028")+"vTn=fract(sin(dot(ip.xz,vec2(12.9898,78.233)))*43758.5);"),f.fragmentShader=f.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
varying float vD;varying float vTn;`).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb*=mix(vec3(1.),mix(vec3(1.25,1.05,.55),vec3(.85,1.02,.85),vTn),.8)*(.95+1.05*vD);`).replace("#include <normal_fragment_maps>","normal=normalize((viewMatrix*vec4(normalize((vec4(vNormal,0.)*viewMatrix).xyz),0.)).xyz);if(!gl_FrontFacing)normal=normalize(vNormal);").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.indirectDiffuse*=.30+.75*vD;
#if NUM_DIR_LIGHTS > 0
{vec3 vv=normalize(gWP-cameraPosition);float tr=pow(max(dot(vv,uSun),0.),3.)*.9+.22;reflectedLight.directDiffuse+=directLight.color*diffuseColor.rgb*vec3(1.15,1.2,.45)*tr*(.25+.75*vD)*.55;}
#endif`)},"leaf"+c)},r={plane:i(s.leafPlane,"p"),park:i(s.leafCamphor,"c")},a={plane:[[],[],[]],park:[[],[],[]]},l=(o,c)=>{let h=new ht,f=new Int8Array(e,o.n,o.nv*4);h.setAttribute("position",new je(new Float32Array(e,o.p,o.nv*3),3));let u=new Int8Array(o.nv*4);if(u.set(f),h.setAttribute("normal",new je(u,4,!0)),h.setAttribute("uv",new je(new Float32Array(e,o.u,o.nv*2),2)),c){let p=new Float32Array(o.nv);for(let g=0;g<o.nv;g++)p[g]=f[g*4+3]/127;h.setAttribute("depth_",new je(p,1))}return h.setIndex(new je(new Uint32Array(e,o.i,o.ni),1)),h};for(let o of t)a[o.k][o.lod][o.v]=[[l(o.b,!1),n],[l(o.l,!0),r[o.k]]];return a}var Ac=class{constructor(e,t,n,i){this.pools={tree:{}};let r=(a,l,o)=>new ui(e,of(n,a),l,o);for(let a of["plane","park"])this.pools.tree[a]=t[a].map((l,o)=>l.map(c=>{let h=new ui(e,c,[60,260,1500][o],!0);return h.ms.forEach(f=>f.userData.lod=o),h}));Object.assign(this.pools,{lamp:r("lamp",700,!0),signal:r("signal",160,!0),rail:r("rail",900,!0),bike:r("sharebike",260,!0),bin:r("bin",40,!0),ubox:r("ubox",40,!0),wall:r("fence",900,!0),bush:new ui(e,[t.park[2][0][1]],700,!0)});for(let a of["rail","bike","bin","ubox","wall"])this.pools[a].ms.forEach(l=>l.userData.near=1);this.pools.lamp.ms.forEach(a=>{a.material.name==="lampglass"&&(a.layers.enable(0),a.castShadow=!1)}),this.pools.signal.ms.forEach(a=>a.layers.enable(0)),this.lamps=[],this.last=[1e9,0,0],this.q=i}update(e,t,n,i,r,a){let l=this.last;if(!a&&!e.dirty&&Math.hypot(t-l[0],n-l[1])<7&&Math.abs(Math.sin((i-l[2])/2))<.09)return!1;e.dirty=!1,this.last=[t,n,i];let o=this.pools,c=this.q,h=Math.sin(i),f=Math.cos(i),u=[o.lamp,o.signal,o.rail,o.bike,o.bin,o.ubox,o.bush,o.wall,...["plane","park"].flatMap(m=>o.tree[m].flat())];u.forEach(m=>m.begin()),this.lamps.length=0;let p=c.treeFar**2,g=c.tree0**2,v=c.tree1**2;for(let m of e.tiles.values()){if(!m.props||e.dist(m.i,m.j,t,n)>c.treeFar)continue;let d=m.props;for(let _=0;_<d.length;_+=5){let M=d[_]-t,b=d[_+1]-n,S=M*M+b*b;if(S>p)continue;let y=d[_+2],x=d[_+3],w=d[_+4],R=M*h+b*f,C=S<3600||R>Math.sqrt(S)*.52;if(y===2){S<48400&&this.lamps.push(d[_],0,d[_+1],x+Math.PI/2),C&&S<25e4&&o.lamp.add(d[_],.13,d[_+1],x+Math.PI/2,1);continue}if(C)if(y<2){let L=y?"park":"plane",E=Math.floor(x*7.3)%3,I=S<g?0:S<v?1:2;o.tree[L][I][E].add(d[_],.05,d[_+1],x*3.1,w*(y?.86:.82))}else y===3?S<9e4&&o.signal.add(d[_],.13,d[_+1],x,1):y===4?S<32400&&o.rail.add(d[_],0,d[_+1],x+Math.PI/2,1):y===5?S<62500&&o.wall.add(d[_],.13,d[_+1],x+Math.PI/2,1):y===6?S<12100&&o.bike.add(d[_],.13,d[_+1],x+Math.PI/2,1):y===7?S<14400&&o.bin.add(d[_],.13,d[_+1],x,1):y===9?S<14400&&o.ubox.add(d[_],.13,d[_+1],x,1.25):y===8&&S<4e4&&o.bush.add(d[_],-.75*w,d[_+1],x,w*.19)}}for(let m of r.lamps){let d=(m[0]-t)**2+(m[2]-n)**2;d<48400&&this.lamps.push(m[0],m[1],m[2],m[3]),d<25e4&&o.lamp.add(m[0],m[1],m[2],m[3],1)}return u.forEach(m=>m.end()),this.signs&&this.signs.update(t,n,h,f),!0}},Ec=class{constructor(){this.size=320,this.rt=new Ut(640,640,{type:Xt,depthBuffer:!1,magFilter:Mt,minFilter:Mt}),this.cam=new hi(-160,160,160,-160,-10,10),this.scene=new $i;let e=new Na;e.setAttribute("position",new We([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]),this.N=1400,this.a=new gn(new Float32Array(this.N*4),4),this.c=new gn(new Float32Array(this.N*4),4),e.setAttribute("a",this.a),e.setAttribute("c",this.c),this.g=e;let t=new rn({depthTest:!1,depthWrite:!1,transparent:!0,blending:Sl,blendSrc:Fa,blendDst:Fa,side:Rt,vertexShader:"attribute vec4 a,c;varying vec2 p;varying vec4 vc;uniform vec2 o;uniform float s;void main(){p=position.xy;vc=c;float e=c.a<0.?1.:1.;vec2 d=vec2(sin(a.w),cos(a.w));vec2 q=position.xy*(c.a>1.5?vec2(4.2,13.):c.a>.5?vec2(a.z*.55+3.,7.):vec2(a.z));vec2 w=a.xy+vec2(d.y,-d.x)*q.x+d*(c.a>1.5?q.y+12.:c.a>.5?q.y+5.:q.y);vec2 u=(w-o)*s*2.;gl_Position=vec4(u.x,u.y,0.,1.);}",fragmentShader:"varying vec2 p;varying vec4 vc;void main(){float f;if(vc.a>1.5){float y=p.y*.5+.5;f=exp(-pow(p.x/(.22+.75*y),2.)*2.2)*smoothstep(0.,.12,y)*pow(1.-y,1.3)*1.6;}else if(vc.a>.5){float y=p.y*.5+.5;f=smoothstep(1.,.6,abs(p.x))*exp(-y*4.2)*(1.-y);}else{float r=dot(p,p);f=pow(max(1.-r,0.),2.)/(1.+r*5.);}gl_FragColor=vec4(vc.rgb*f,1.);}",uniforms:{o:{value:new Le},s:{value:1/this.size}}});this.m=t;let n=new $e(e,t);n.frustumCulled=!1,this.scene.add(n),Ke.tLocal.value=this.rt.texture}render(e,t,n,i){t=Math.round(t/.5)*.5,n=Math.round(n/.5)*.5,this.n=0,i((l,o,c,h,f,u,p,g)=>{if(this.n>=this.N)return;let v=this.n++*4;this.a.array[v]=l,this.a.array[v+1]=o,this.a.array[v+2]=c,this.a.array[v+3]=h,this.c.array[v]=f,this.c.array[v+1]=u,this.c.array[v+2]=p,this.c.array[v+3]=g}),this.g.instanceCount=this.n,this.a.needsUpdate=this.c.needsUpdate=!0,this.m.uniforms.o.value.set(t,n),Ke.uLocal.value.set(t,n,1/this.size,0);let a=e.getRenderTarget();e.setRenderTarget(this.rt),e.setClearColor(0,1),e.clear(),e.render(this.scene,this.cam),e.setRenderTarget(a)}},Rc=class{constructor(e,t,n){let i=new xn(.17,3.1,.82);i.translate(0,0,.72);let r=i.attributes.normal,a=i.attributes.uv;for(let c=0;c<a.count;c++)Math.abs(r.getX(c))<.5&&a.setXY(c,.04,.02);let l=at(new dt({map:t,roughness:.4}),c=>{c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
attribute float cell;varying float vC;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv=vec2((floor(cell)+uv.x)/32.,1.-uv.y);vC=fract(cell);`),c.fragmentShader=c.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
varying float vC;`).replace("#include <emissivemap_fragment>","float fl=vC>.93?step(.25,h21(vec2(floor(uTime*9.),vC))):1.;totalEmissiveRadiance+=diffuseColor.rgb*uNight*(1.1+vC*1.6)*fl*3.;")},"vs");this.P=new ui(e,[[i,l]],420,!0),this.P.ms[0].layers.enable(0),this.P.ms[0].userData.near=1,this.c=new gn(new Float32Array(420),1),i.setAttribute("cell",this.c),this.grid=new Map;let o=c=>(c=Math.sin(c*127.1+311.7)*43758.5,c-Math.floor(c));for(let c=0;c<n.length;c+=6){let[h,f,u,p,g,v]=n.subarray(c,c+6),m=Math.floor(g/7.5),d=h>-1500&&h<1300&&f>-1700&&f<700?.62:.26;for(let _=0;_<m;_++){let M=o(h*1.3+f*.7+_*9.1);if(M>d)continue;let b=((_+.5)/m-.5)*g,S=h-p*b,y=f+u*b,x=Math.floor(S/60)+"_"+Math.floor(y/60),w=this.grid.get(x);w||this.grid.set(x,w=[]),w.push([S,5.3+o(M*77)*1.7,y,Math.atan2(u,p),Math.floor(o(M*31)*32)+o(M*57)*.98,.8+o(M*13)*.45])}}}update(e,t,n,i){this.P.begin();let r=Math.floor(e/60),a=Math.floor(t/60);for(let l=0;l<=4;l++)for(let o=-l;o<=l;o++)for(let c=-l;c<=l;c++){if(Math.max(Math.abs(o),Math.abs(c))!==l)continue;let h=this.grid.get(r+o+"_"+(a+c));if(h)for(let f of h){let u=f[0]-e,p=f[2]-t,g=Math.hypot(u,p);if(g>40&&u*n+p*i<g*.45)continue;let v=this.P.add(f[0],f[1],f[2],f[3],f[5]);v>=0&&(this.c.array[v]=f[4])}}this.P.end(),this.c.needsUpdate=!0}};var sm={day:{sun:[.9,.335,.27],sunCol:[1,.775,.54],sunI:11.5,env:3,haze:[.62,.6,.62],hazeSun:[1.7,.9,.38],fog:[21e-5,230,.9,1e-5],bounce:[1.25,1.25,1.32],glow:[0,0,0],exposure:1,wet:0,skyGain:1,u:.60718},night:{sun:[-.3,.8,.5],sunCol:[.4,.5,.8],sunI:0,env:.085,haze:[.034,.036,.052],hazeSun:[0,0,0],fog:[45e-5,150,.9,1e-5],bounce:[.05,.042,.038],glow:[.42,.27,.13],exposure:1.28,wet:1,skyGain:.032,u:.59}};async function rm(s,e){let t={};for(let r of["day","night"]){let a=sm[r],l=new Uint16Array(await Bn(`assets/env_${r}.bin`)),o=256,c=128,h=new B(...a.sun).normalize(),f=Math.atan2(h.z,h.x)/(2*Math.PI)+.5,u=r==="day"?a.u-f:0,p=new Uint16Array(o*c*4),g=Nr.fromHalfFloat,v=Nr.toHalfFloat;for(let _=0;_<c;_++)for(let M=0;M<o;M++){let b=(((M+Math.round(u*o))%o+o)%o+_*o)*3,S=(M+(c-1-_)*o)*4,y=1-_/c*2,x=[g(l[b]),g(l[b+1]),g(l[b+2])];for(let w=0;w<3;w++){let R=Math.min(x[w],30);r==="night"?R=R*[.55,.62,.95][w]*.55+Math.exp(-Math.abs(y)*7)*[3.4,2.1,1.15][w]*(.55+.45*Math.sin(M*.4)*Math.sin(M*.13+2)):y<-.02&&(R=[.55,.46,.38][w]*.9),p[S+w]=v(R)}p[S+3]=v(1)}let m=new bi(p,o,c,an,Xt);m.mapping=Hs,m.minFilter=m.magFilter=Mt,m.needsUpdate=!0;let d=new kr(s);t[r]={env:d.fromEquirectangular(m).texture,sky:e["sky_"+r],shift:u,...a,sunV:h},d.dispose(),m.dispose()}let n=new rn({side:ln,depthWrite:!1,depthTest:!0,uniforms:{...Ke,tSky:{value:null},uShift:{value:0},uGain:{value:1}},vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}",fragmentShader:"varying vec3 d;uniform sampler2D tSky;uniform float uShift,uGain;"+rf+`void main(){vec3 r=normalize(d);float el=asin(clamp(r.y,-1.,1.));el-=mix(mix(.22,.075,uNight),0.,smoothstep(0.,1.3,el));float v=.5-el/3.14159265;float u=atan(r.z,r.x)/6.2831853+.5+uShift;vec2 uv=vec2(u,1.-v/.54);uv.y=max(uv.y,.004);vec2 gx=dFdx(uv),gy=dFdy(uv);if(abs(gx.x)>.5)gx.x-=sign(gx.x);if(abs(gy.x)>.5)gy.x-=sign(gy.x);vec3 e=textureGrad(tSky,uv,gx,gy).rgb;e*=e;vec3 c=e/(1.004-e)*uGain;
    if(uNight<.5){float l=dot(c,vec3(.3,.5,.2));c=max(mix(vec3(l),c,1.55),0.)*vec3(.94,1.,1.08);c*=mix(.72,1.12,smoothstep(.25,1.1,l));}
    if(uNight>.5){c*=vec3(.75,.80,1.15);c+=vec3(.085,.052,.034)*exp(-max(r.y,0.)*5.5)*(.7+.6*fbm(r.xz*3.+uTime*.01));c+=vec3(.03,.02,.026)*exp(-max(r.y,0.)*1.6)*(.5+fbm(r.xz/max(r.y+.25,.1)*1.3+uTime*.006));}
    else{float m=max(dot(r,uSun),0.);c+=uSunCol*(smoothstep(.99962,.99978,m)*60.+pow(m,900.)*1.6);}
    float hz=exp(-max(r.y,0.)*mix(8.,13.,uNight));float m2=max(dot(r,uSun),0.);c=mix(c,uHaze+uHazeSun*(pow(m2,5.)*.45+pow(m2,40.)*.9),hz*.92);gl_FragColor=vec4(c,1.);}`}),i=new $e(new Zi(1,48,32),n);return i.frustumCulled=!1,i.renderOrder=10,t.dome=i,t.apply=(r,a,l,o)=>{let c=t[r];return Ke.uNight.value=r==="night"?1:0,Ke.uWet.value=c.wet,Ke.uSun.value.copy(c.sunV),Ke.uSunCol.value.setRGB(...c.sunCol),Ke.uHaze.value.setRGB(...c.haze),Ke.uHazeSun.value.setRGB(...c.hazeSun),Ke.uFog.value.set(...c.fog),Ke.uBounce.value.setRGB(...c.bounce),Ke.uGlow.value.setRGB(...c.glow),n.uniforms.tSky.value=c.sky,n.uniforms.uShift.value=c.shift,n.uniforms.uGain.value=c.skyGain,a.environment=c.env,a.environmentIntensity=c.env_??sm[r].env,l.forEach(h=>{h.color.setRGB(...c.sunCol),h.intensity=c.sunI,h.castShadow=c.sunI>0}),c},t}var Cc=class{constructor(e,t,n){this.sizes=t,this.lights=t.map((i,r)=>{let a=new zs(16777215,1);a.castShadow=!0,a.shadow.mapSize.set(n,n);let l=a.shadow.camera;return l.left=l.bottom=-i,l.right=l.top=i,l.near=1,l.far=2600,l.updateProjectionMatrix(),a.shadow.bias=[-6e-5,-16e-5,-5e-4][r],a.shadow.normalBias=[.012,.05,.22][r],a.shadow.radius=[2.4,1.5,1.1][r],a.shadow.autoUpdate=!1,e.add(a,a.target),a}),this.f=0,this.last=t.map(()=>new B(1e9))}update(e,t,n,i){let r=n.clone(),a=new B(0,1,0).cross(r).normalize(),l=r.clone().cross(a);this.f++,this.lights.forEach((o,c)=>{let h=this.sizes[c];if(!(i||c===0||(c===1?this.f%2===0:this.f%9===0)))return;let u=e.clone().addScaledVector(t,h*[.55,.62,.6][c]),p=2*h/o.shadow.mapSize.x,g=Math.round(u.dot(a)/p)*p,v=Math.round(u.dot(l)/p)*p,m=u.dot(r),d=a.clone().multiplyScalar(g).addScaledVector(l,v).addScaledVector(r,m);!i&&c===2&&d.distanceTo(this.last[c])<6||(this.last[c].copy(d),o.target.position.copy(d),o.position.copy(d).addScaledVector(r,1500),o.updateMatrixWorld(),o.target.updateMatrixWorld(),o.shadow.needsUpdate=!0)})}};var $y="varying vec2 uv_;void main(){uv_=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",$s=(s,e,t={})=>new rn({vertexShader:$y,fragmentShader:"varying vec2 uv_;"+s,uniforms:e,depthTest:!1,depthWrite:!1,defines:t}),Ic=class{constructor(e,t){this.r=e,this.q=t,this.scene=new $i,this.cam=new hi(-1,1,1,-1,0,1);let n=new ht;n.setAttribute("position",new We([-1,-1,0,3,-1,0,-1,3,0],3)),this.quad=new $e(n),this.quad.frustumCulled=!1,this.scene.add(this.quad);let i=l=>({value:l}),r={type:Xt,depthBuffer:!1};this.main=new Ut(4,4,{type:Xt,samples:t.msaa}),this.main.depthTexture=new li(4,4,On),this.ao=new Ut(4,4,{depthBuffer:!1}),this.ao2=this.ao.clone(),this.ray=new Ut(4,4,r),this.mips=[...Array(6)].map(()=>new Ut(4,4,r)),this.ups=[...Array(5)].map(()=>new Ut(4,4,r)),this.ldr=new Ut(4,4,{depthBuffer:!1});let a="uniform vec2 uC;float lz(float d){return uC.x*uC.y/(uC.y-d*(uC.y-uC.x));}";this.uC=i(new Le),this.mAO=$s(a+`uniform sampler2D tD;uniform vec2 uP,uR;float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}vec3 pos(vec2 u){float z=lz(texture2D(tD,u).r);return vec3((u*2.-1.)/uP*z,-z);}
      void main(){vec3 p=pos(uv_);if(-p.z>220.){gl_FragColor=vec4(1.);return;}vec3 a=pos(uv_+vec2(uR.x,0.))-p,b=p-pos(uv_-vec2(uR.x,0.)),c=pos(uv_+vec2(0.,uR.y))-p,d=p-pos(uv_-vec2(0.,uR.y));vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d));float rad=mix(.7,3.2,smoothstep(4.,60.,-p.z));vec2 sr=clamp(rad*uP/-p.z*.5,vec2(0.),vec2(.12));float ph=ign(gl_FragCoord.xy)*6.2832,o=0.;for(int i=0;i<12;i++){float t=(float(i)+.5)/12.,an=float(i)*2.39996+ph;vec3 s=pos(uv_+vec2(cos(an),sin(an))*sqrt(t)*sr)-p;float l=length(s)+1e-4;o+=max(dot(s/l,n)-.08-.0012*-p.z,0.)*max(1.-l/rad*.8,0.);}gl_FragColor=vec4(vec3(clamp(1.-o/12.*3.4,0.,1.)),1.);}`,{tD:i(null),uC:this.uC,uP:i(new Le),uR:i(new Le)}),this.mBl=$s(a+"uniform sampler2D tA,tD;uniform vec2 uR;void main(){float z=lz(texture2D(tD,uv_).r),s=0.,w=0.;for(int i=-2;i<=1;i++)for(int j=-2;j<=1;j++){vec2 u=uv_+(vec2(i,j)+.5)*uR;float q=lz(texture2D(tD,u).r),k=max(0.,1.-abs(q-z)/(.06*z+.05));s+=texture2D(tA,u).r*k;w+=k;}gl_FragColor=vec4(vec3(w>0.?s/w:1.),1.);}",{tA:i(null),tD:i(null),uC:this.uC,uR:i(new Le)}),this.mRay=$s("uniform sampler2D tC,tD;uniform vec3 uS;void main(){vec2 d=(uS.xy-uv_)/22.;vec2 u=uv_+d*fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))));vec3 a=vec3(0.);float w=1.;for(int i=0;i<22;i++){if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.){float s=step(.99999,texture2D(tD,u).r);a+=min(texture2D(tC,u).rgb,vec3(5.))*s*w;}w*=.94;u+=d;}gl_FragColor=vec4(a/22.*uS.z,1.);}",{tC:i(null),tD:i(null),uS:i(new B)}),this.mDn=$s("uniform sampler2D tC;uniform vec2 uR;uniform float uF;vec3 s(vec2 o){vec3 c=min(texture2D(tC,uv_+o*uR).rgb,vec3(40.));return uF>.5?c/(1.+max(c.r,max(c.g,c.b))*.35):c;}void main(){vec3 c=s(vec2(0.))*.25+(s(vec2(-1.,-1.))+s(vec2(1.,-1.))+s(vec2(-1.,1.))+s(vec2(1.,1.)))*.125+(s(vec2(-2.,0.))+s(vec2(2.,0.))+s(vec2(0.,2.))+s(vec2(0.,-2.)))*.0625;gl_FragColor=vec4(max(c,0.),1.);}",{tC:i(null),uR:i(new Le),uF:i(0)}),this.mUp=$s("uniform sampler2D tC,tB;uniform vec2 uR;uniform float uK;void main(){vec3 c=vec3(0.);for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)c+=texture2D(tC,uv_+vec2(i,j)*uR).rgb*(i==0?2.:1.)*(j==0?2.:1.);gl_FragColor=vec4(texture2D(tB,uv_).rgb+c/16.*uK,1.);}",{tC:i(null),tB:i(null),uR:i(new Le),uK:i(1)}),this.mFin=$s(a+`uniform sampler2D tC,tB,tA,tY,tD;uniform sampler2D tM;uniform float uE,uT,uN,uV,uSp,uFade;uniform vec2 uR;
      vec3 agx(vec3 c){const mat3 a=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104);c=a*max(c,1e-6);c=clamp((log2(c)+12.47393)/16.5,0.,1.);vec3 x2=c*c,x4=x2*x2;return 15.5*x4*x2-40.14*x4*c+31.96*x4-6.868*x2*c+.4298*x2+.1191*c-.00232;}
      vec3 agxE(vec3 c){const mat3 m=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116);return m*c;}
      float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
      void main(){vec2 u=uv_;vec2 c0=u-.5;vec3 c;float av=0.;for(int i=0;i<5;i++)for(int j=0;j<4;j++){av+=log(dot(texture2D(tM,vec2((float(i)+.5)/5.,(float(j)+.4)/5.4)).rgb,vec3(.25,.6,.15))+.004);}av=exp(av/20.);float E=uE*clamp(pow(mix(.42,.085,uN)/av,.55),.62,mix(2.1,1.35,uN));if(uSp>.01){vec2 d=c0*dot(c0,c0)*.05*uSp;c=vec3(0.);float j=h(gl_FragCoord.xy+uT);for(int i=0;i<5;i++)c+=texture2D(tC,u-d*(float(i)+j)/5.).rgb;c/=5.;}else c=texture2D(tC,u).rgb;float z=lz(texture2D(tD,u).r);float ao=mix(texture2D(tA,u).r,1.,smoothstep(120.,220.,z));float lu=dot(c,vec3(.25,.6,.15));c*=mix(ao,1.,smoothstep(.6,2.2,lu*E)*.8);
      {vec2 q=uR*5.;c+=(texture2D(tY,u).rgb*2.+texture2D(tY,u+q*vec2(1.,.4)).rgb+texture2D(tY,u+q*vec2(-1.,-.4)).rgb+texture2D(tY,u+q*vec2(-.4,1.)).rgb+texture2D(tY,u+q*vec2(.4,-1.)).rgb+texture2D(tY,u+q*vec2(1.7,-1.5)).rgb+texture2D(tY,u+q*vec2(-1.7,1.5)).rgb)/8.;}vec3 b=texture2D(tB,u).rgb;c=mix(c,b,mix(.028,.075,uN))+b*mix(.008,.045,uN);c*=E*(1.-dot(c0,c0)*.38*uV);c=agx(c);
      float l=dot(c,vec3(.2126,.7152,.0722));vec3 sh=mix(vec3(.985,1.,1.035),vec3(.97,1.,1.06),uN),hi=mix(vec3(1.035,1.0,.955),vec3(1.02,1.,.98),uN);c*=mix(sh,hi,smoothstep(.15,.75,l));c=pow(max(c,0.),vec3(mix(1.34,1.28,uN)));l=dot(c,vec3(.2126,.7152,.0722));c=max(mix(vec3(l),c,mix(1.36,1.34,uN)),0.);c=agxE(c);c+=(h(gl_FragCoord.xy+fract(uT)*91.)-.5)*.018;gl_FragColor=vec4(clamp(c,0.,1.)*uFade,1.);}`,{tC:i(null),tM:i(null),tB:i(null),tA:i(null),tY:i(null),tD:i(null),uC:this.uC,uE:i(1),uT:i(0),uN:Ke.uNight,uV:i(1),uSp:i(0),uFade:i(1),uR:i(new Le)}),this.mFx=$s("uniform sampler2D tC;uniform vec2 uR;float L(vec3 c){return dot(c,vec3(.299,.587,.114));}void main(){vec3 m=texture2D(tC,uv_).rgb;float M=L(m),a=L(texture2D(tC,uv_+vec2(-1.,-1.)*uR).rgb),b=L(texture2D(tC,uv_+vec2(1.,-1.)*uR).rgb),c=L(texture2D(tC,uv_+vec2(-1.,1.)*uR).rgb),d=L(texture2D(tC,uv_+vec2(1.,1.)*uR).rgb);float mn=min(M,min(min(a,b),min(c,d))),mx=max(M,max(max(a,b),max(c,d)));if(mx-mn<max(.04,mx*.13)){vec3 n=(texture2D(tC,uv_+vec2(uR.x,0.)).rgb+texture2D(tC,uv_-vec2(uR.x,0.)).rgb+texture2D(tC,uv_+vec2(0.,uR.y)).rgb+texture2D(tC,uv_-vec2(0.,uR.y)).rgb)*.25;gl_FragColor=vec4(clamp(m+(m-n)*.28,0.,1.),1.);return;}vec2 g=vec2(-((a+b)-(c+d)),(a+c)-(b+d));float r=max((a+b+c+d)*.03125,.0078);float q=1./(min(abs(g.x),abs(g.y))+r);g=clamp(g*q,-8.,8.)*uR;vec3 A=.5*(texture2D(tC,uv_-g*.1667).rgb+texture2D(tC,uv_+g*.1667).rgb),B=A*.5+.25*(texture2D(tC,uv_-g*.5).rgb+texture2D(tC,uv_+g*.5).rgb);float l=L(B);gl_FragColor=vec4(l<mn||l>mx?A:B,1.);}",{tC:i(null),uR:i(new Le)})}size(e,t){this.w=e,this.h=t,this.main.setSize(e,t);let n=this.q.ao?.5:.25;this.ao.setSize(e*n|0,t*n|0),this.ao2.setSize(e*n|0,t*n|0),this.ray.setSize(e>>2,t>>2),this.mips.forEach((i,r)=>i.setSize(Math.max(2,e>>r+1),Math.max(2,t>>r+1))),this.ups.forEach((i,r)=>i.setSize(Math.max(2,e>>r+1),Math.max(2,t>>r+1))),this.ldr.setSize(e,t)}pass(e,t){this.quad.material=e,this.r.setRenderTarget(t),this.r.render(this.scene,this.cam)}run(e,t){let n=this.main.depthTexture,i=this.main.texture,r=p=>p.uniforms;this.uC.value.set(e.near,e.far),this.q.ao?(r(this.mAO).tD.value=n,r(this.mAO).uP.value.set(e.projectionMatrix.elements[0],e.projectionMatrix.elements[5]),r(this.mAO).uR.value.set(1/this.w,1/this.h),this.pass(this.mAO,this.ao),r(this.mBl).tA.value=this.ao.texture,r(this.mBl).tD.value=n,r(this.mBl).uR.value.set(1/this.ao.width,1/this.ao.height),this.pass(this.mBl,this.ao2)):this.white||(this.white=1,this.r.setRenderTarget(this.ao2),this.r.setClearColor(16777215,1),this.r.clear());let a=Ke.uSun.value.clone().multiplyScalar(1e3).add(e.position).project(e),l=new B;e.getWorldDirection(l);let o=Ke.uNight.value?0:Math.max(0,l.dot(Ke.uSun.value)-.15)*.62;r(this.mRay).uS.value.set(a.x*.5+.5,a.y*.5+.5,o),r(this.mRay).tC.value=i,r(this.mRay).tD.value=n,this.pass(this.mRay,this.ray);let c=i,h=this.w,f=this.h;this.mips.forEach((p,g)=>{r(this.mDn).tC.value=c,r(this.mDn).uR.value.set(1/h,1/f),r(this.mDn).uF.value=g?0:1,this.pass(this.mDn,p),c=p.texture,h=p.width,f=p.height});for(let p=4;p>=0;p--){let g=p===4?this.mips[5]:this.ups[p+1];r(this.mUp).tC.value=g.texture,r(this.mUp).tB.value=this.mips[p].texture,r(this.mUp).uR.value.set(1/g.width,1/g.height),r(this.mUp).uK.value=1,this.pass(this.mUp,this.ups[p])}let u=r(this.mFin);u.tC.value=i,u.tM.value=this.mips[5].texture,u.tB.value=this.ups[0].texture,u.tA.value=this.ao2.texture,u.tY.value=this.ray.texture,u.tD.value=n,u.uE.value=t.exposure,u.uT.value=t.t%100,u.uSp.value=t.speed,u.uFade.value=t.fade,u.uR.value.set(1/this.w,1/this.h),this.pass(this.mFin,this.ldr),r(this.mFx).tC.value=this.ldr.texture,r(this.mFx).uR.value.set(1/this.w,1/this.h),this.pass(this.mFx,null)}},Pc=class{constructor(e){this.rt=new Ut(4,4,{type:Xt,generateMipmaps:!0,minFilter:cn}),this.cam=new Ht,this.q=e,Ke.tRefl.value=this.rt.texture}size(e,t){this.rt.setSize(Math.max(8,e*this.q.mirror|0),Math.max(8,t*this.q.mirror|0)),Ke.uRefl.value.set(Ke.uRefl.value.x,1/e,1/t,0)}render(e,t,n,i){let r=n.matrixWorld.elements,a=this.cam,l=new B(-r[0],r[1],-r[2]),o=new B(r[4],-r[5],r[6]),c=new B(r[8],-r[9],r[10]);a.matrixAutoUpdate=!1,a.matrix.makeBasis(l,o,c).setPosition(r[12],2*i-r[13],r[14]),a.matrixWorld.copy(a.matrix),a.matrixWorldInverse.copy(a.matrix).invert(),a.matrixWorldAutoUpdate=!1,a.projectionMatrix.copy(n.projectionMatrix),a.projectionMatrixInverse.copy(n.projectionMatrixInverse),a.layers.set(0),a.near=n.near,a.far=n.far;let h=Ke.tRefl.value;Ke.tRefl.value=null,e.setRenderTarget(this.rt),e.setClearColor(0,1),e.clear(),e.render(t,a),Ke.tRefl.value=h}};var yn=B;function zn(s,e,t,n,i=!1,r=!0){let a=[],l=[],o=[],c=[],h=[],f=(d,_,M,b,S=0)=>(a.push(...d),l.push(_[0]*127,_[1]*127,_[2]*127,0),o.push(M,b,.2,n),c.push(e+S*16,t,0,0),a.length/3-1),u=s[0].length,p=s.map(d=>{let _=[0];for(let M=0;M<u;M++)_.push(_[M]+Math.hypot(d[(M+1)%u][0]-d[M][0],d[(M+1)%u][2]-d[M][2]));return _}),g=(d,_)=>{let M=new yn(...s[d][_]),b=new yn(...s[d][(_+1)%u]),S=new yn(...s[d+1][_]),y=new yn(...s[d+1][(_+1)%u]),x=b.clone().add(y).sub(M).sub(S),w=S.clone().add(y).sub(M).sub(b);return x.cross(w).normalize()},v=p[0];for(let d=0;d<s.length-1;d++)for(let _=0;_<u;_++){let M=(_+1)%u,b=g(d,_),S=b;i&&(b=g(d,(_+u-1)%u).add(b).normalize(),S=g(d,_).add(g(d,M)).normalize());let y=i?v[u]:Math.max(.5,v[_+1]-v[_]),x=i?v[_]:0,w=i?v[_+1]:y;if(Math.hypot(s[d][M][0]-s[d][_][0],s[d][M][2]-s[d][_][2])+Math.hypot(s[d+1][M][0]-s[d+1][_][0],s[d+1][M][2]-s[d+1][_][2])<.02)continue;let R=[f(s[d][_],b.toArray(),x,y),f(s[d][M],S.toArray(),w,y),f(s[d+1][M],S.toArray(),w,y),f(s[d+1][_],b.toArray(),x,y)];h.push(R[0],R[1],R[2],R[0],R[2],R[3])}if(r){let d=s[s.length-1],_=d.reduce((S,y)=>[S[0]+y[0]/u,S[1]+y[1]/u,S[2]+y[2]/u],[0,0,0]),M=f(_,[0,1,0],0,1,1),b=d.map(S=>f(S,[0,1,0],S[0],S[2],1));for(let S=0;S<u;S++)h.push(M,b[S],b[(S+1)%u])}let m=new ht;return m.setAttribute("position",new We(a,3)),m.setAttribute("normal",new je(new Int8Array(l),4,!0)),m.setAttribute("aWall",new We(o,4)),m.setAttribute("aSt",new je(new Uint8Array(c),4)),m.setIndex(h),m}var Ky=(s,e,t)=>[...Array(s)].map((n,i)=>{let r=-i/s*Math.PI*2,[a,l=0]=[].concat(e(i/s*Math.PI*2));return[Math.cos(r+l)*a,typeof t=="function"?t(i/s*Math.PI*2):t,Math.sin(r+l)*a]}),Zt=(s,e,t,n=0,i=0)=>{let r=i?[[s,-e+i],[s,e-i],[s-i,e-i],[s-i,e],[-s+i,e],[-s+i,e-i],[-s,e-i],[-s,-e+i],[-s+i,-e+i],[-s+i,-e],[s-i,-e],[s-i,-e+i]]:[[s,-e],[s,e],[-s,e],[-s,-e]],a=Math.cos(n),l=Math.sin(n);return r.reverse().map(([o,c])=>[o*a-c*l,t,o*l+c*a])};function am(s,e,t,n){let i=g=>{let v=e.marks[g];return v?[v[0],-v[1]]:null},r=(g,v,m,d,_=0,M=0)=>{let b=new $e(g,v);return b.position.set(m,_,d),b.rotation.y=M,b.castShadow=b.receiveShadow=!0,s.add(b),b},a=(g,v,m,d,_=0)=>{let M=new dt({color:g,roughness:v,metalness:m});return at(M,b=>{b.fragmentShader=b.fragmentShader.replace("#include <emissivemap_fragment>",d?`totalEmissiveRadiance+=uNight*vec3(${d.join()})*${_.toFixed(2)}*(.8+.2*sin(gWP.y*.6+uTime*.4));`:"")},"lm"+g+(d||""))},l=a(11775654,.7,0,[.55,.3,.62],.35),o=a(9212310,.4,.8),c=a(14210768,.5,.1,[1,.8,.55],.35),h=a(13223874,.5,.2,[.9,.85,.7],.5),f;if(f=i(2)){let d=[],_=M=>M/72*590;for(let M=0;M<=72;M++){let b=_(M)/632,S=b*2.09,y=46*Math.pow(.545,b*1.05);d.push(Ky(96,x=>{let w=Math.cos(3*x),R=Math.exp(-Math.pow(Math.atan2(Math.sin(x-.25),Math.cos(x-.25))/.075,2));return[y*(1+.1*w-.1*R),-S]},M===72?x=>592+40*(.5+.5*Math.cos(x-1.1)):_(M)))}r(zn(d,3,200,632,!0,!1),t,...f),r(new bt(17,22,560,32),o,f[0],f[1],280)}if(f=i(3)){let v=(_,M)=>{let b=[],S=[[41,0],[0,41],[-41,0],[0,-41]],y=Math.min(_,41-.01);return[[41,0],[41-y,y],[-(41-y),y],[-41,0],[-(41-y),-y],[41-y,-y]].reverse().map(([w,R])=>[w,M,R])},m=_=>_<40?41:41-33.5*Math.pow((_-40)/452,.92),d=[];for(let _=0;_<=432;_+=24)d.push(v(m(_),_));r(zn(d,3,41,492),t,...f,0,.82);for(let _ of[1,-1]){let M=[],b=S=>25-(S-432)*.1;for(let S=432;S<=474;S+=14){let y=m(S),x=16+(S-432)*.17;M.push([[41,-y*.2],[41,y*.2],[x+6,y],[x,y],[x,-y],[x+6,-y]].map(([w,R])=>[w*_,S,R*_]).reverse())}r(zn(M,3,41,492),t,...f,0,.82)}r(zn([v(m(474),474),v(m(492),492)],3,41,492),t,...f,0,.82)}if(f=i(4)){let g=0,v=27,m=[],d=[62,52,46,40,35,30,25,20,16,12,9,7,5];d.forEach((M,b)=>{m.push(zn([Zt(v,v,g,0,4.5),Zt(v,v,g+M*.86,0,4.5),Zt(v+1.1,v+1.1,g+M,0,4.7)],3,66,421)),g+=M,v-=b<8?1.15:2.3}),m.push(zn([Zt(4,4,g),Zt(1.4,1.4,g+22),Zt(.3,.3,420.5)],3,66,421)),r(hn(m),t,...f,0,.25);let _=[];g=0,v=27,d.forEach((M,b)=>{for(let S=0;S<4;S++)for(let y of[-.55,-.2,.2,.55]){let x=new xn(.5,M,1);x.translate(y*v,g+M/2,v+.4),x.rotateY(S*Math.PI/2),_.push(x)}g+=M,v-=b<8?1.15:2.3}),r(hn(_),a(11120048,.35,.7,[1,.78,.45],.35),...f,0,.25)}if(f=i(1)){let g=at(new dt({roughness:.25,metalness:.35}),_=>{_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position;`),_.fragmentShader=_.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
varying vec3 vO;`).replace("#include <map_fragment>","vec3 o=normalize(vO);float R=length(vO);vec2 g=vec2(atan(o.z,o.x)*R/2.1,asin(o.y)*R/2.1);g.x*=max(cos(asin(o.y)),.2);vec2 q=vec2(g.x+g.y*.5,g.y);vec2 f=abs(fract(q)-.5);float ln=smoothstep(.47-fwidth(q.x),.49,max(f.x,f.y));float band=smoothstep(.10,.08,abs(o.y));vec3 pk=mix(vec3(.52,.10,.17),vec3(.30,.08,.16),h21(floor(q)));diffuseColor.rgb=mix(mix(pk,vec3(.75,.72,.72),ln*.8),vec3(.05,.07,.09),band);totalEmissiveRadiance+=uNight*(mix(vec3(1.,.10,.42),vec3(.42,.16,1.),.5+.5*sin(uTime*.25+o.y*2.))*(.30+.9*step(.72,h21(floor(q)+floor(uTime*.7)))+ln*.9)+band*vec3(1.,.8,.5));")},"pearl"),v=(_,M,b)=>r(new Zi(_,64,40),b,...f,M);v(25,93,g),v(22.5,272,g),v(7.5,341,g);let m=[],d=[];for(let _=0;_<3;_++){let M=_*2.0944+.4,b=new bt(4.5,4.5,286,24);b.translate(Math.cos(M)*9,143,Math.sin(M)*9),m.push(b);let S=new bt(3.5,3.5,104,18);S.translate(0,0,0);let y=new yn(-Math.cos(M)*36,88,-Math.sin(M)*36),x=new ft().setFromUnitVectors(new yn(0,1,0),y.clone().normalize());S.applyQuaternion(x),S.translate(Math.cos(M)*32,45,Math.sin(M)*32),m.push(S);let w=new Zi(6,24,16);w.translate(Math.cos(M)*50,5,Math.sin(M)*50),d.push(w)}for(let _ of[140,164,188,212,236]){let M=new Zi(6,24,16);M.translate(0,_,0),d.push(M)}m.push(new bt(33,36,9,48).translate(0,4.5,0)),r(hn(m),l,...f),r(hn(d),a(9056069,.3,.3,[1,.2,.5],.8),...f),r(hn([new bt(3.6,4.2,44,18).translate(0,314,0),new bt(1.4,2.4,60,12).translate(0,378,0),new bt(.5,1.1,62,8).translate(0,437,0)]),l,...f)}if(f=i(5)){let g=[zn([Zt(8.5,8.5,0),Zt(8.5,8.5,52)],5,90,60),zn([Zt(7,7,52),Zt(7,7,66)],5,90,66),zn([Zt(5,5,66),Zt(5,5,73)],5,90,73),zn([Zt(3.2,3.2,73),Zt(2.6,2.6,78)],5,90,79)],v=-.12;r(hn(g),t,f[0]+6,f[1],0,v);let m=document.createElement("canvas");m.width=m.height=256;let d=m.getContext("2d");d.fillStyle="#efe6cf",d.beginPath(),d.arc(128,128,126,0,7),d.fill(),d.strokeStyle=d.fillStyle="#1c1712",d.lineWidth=7,d.beginPath(),d.arc(128,128,120,0,7),d.stroke();for(let x=0;x<12;x++)d.save(),d.translate(128,128),d.rotate(x*Math.PI/6),d.fillRect(-4,-108,8,24),d.restore();let _=new Date,M=(_.getUTCHours()+8)%12,b=_.getUTCMinutes();for(let[x,w,R]of[[(M+b/60)*Math.PI/6,62,12],[b*Math.PI/30,96,8]])d.save(),d.translate(128,128),d.rotate(x),d.fillRect(-R/2,-w,R,w+14),d.restore();let S=new Bs(m);S.colorSpace=Tt;let y=at(new dt({map:S,roughness:.5,emissive:16769704,emissiveMap:S,emissiveIntensity:0}),x=>{x.fragmentShader=x.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.85,.55)*uNight*1.6;")},"clock");for(let x=0;x<4;x++){let w=v+x*Math.PI/2,R=r(new Ta(2.9,40),y,f[0]+6+Math.sin(w)*7.06,f[1]+Math.cos(w)*7.06,59.5,w)}}if(n[6]){let g=n[6].P,v=g.reduce((S,y)=>y[0]>S[0]?y:S),m=g.filter(S=>S[0]>v[0]-16),d=m.reduce((S,y)=>S+y[0],0)/m.length-5,_=m.reduce((S,y)=>S+y[1],0)/m.length,M=n[6].H;r(zn([Zt(9,9,0),Zt(9,9,M+14)],5,120,M+14),t,d,-_,0,-.3);let b=new Aa(12.2,19,4,1);b.rotateY(Math.PI/4),r(b,a(4161384,.55,.25,[.35,1,.65],.55),d,-_,M+14+9.5,-.3),r(new bt(.1,.7,7,8),o,d,-_,M+14+21)}(f=i(8))&&(r(zn([Zt(9,9,0),Zt(9,9,34)],5,77,34),t,...f,0,.3),r(zn([Zt(6,6,34),Zt(5.5,5.5,52)],5,77,52),t,...f,0,.3),r(new bt(.25,3.6,54,12),a(13081148,.3,.9,[1,.7,.25],.7),f[0],f[1],79));let u=(g,v,m,d)=>{let _=m.clone().sub(v),M=_.length(),b=new ft().setFromUnitVectors(new yn(0,1,0),_.normalize()),S=new xn(d,M,d);S.applyQuaternion(b),S.translate((v.x+m.x)/2,(v.y+m.y)/2,(v.z+m.z)/2),g.push(S)};{let g=new yn(1133,0,-1601),v=new yn(1161,0,-1706),m=v.clone().sub(g),d=m.length();m.normalize();let _=new yn(-m.z,0,m.x),M=[];for(let b of[-1,1])for(let[S,y]of[[0,.5],[.5,1]]){let w=C=>g.clone().addScaledVector(m,d*(S+(y-S)*C/8)).addScaledVector(_,b*6.6).setY(1.6),R=C=>w(C).setY(1.6+8.4*Math.sin(Math.PI*Math.min(1,Math.max(0,C/8)))**.62);for(let C=0;C<8;C++)u(M,w(C),w(C+1),.55),u(M,R(C),R(C+1),.6),C&&u(M,w(C),R(C),.34),C>0&&C<7&&u(M,C<8/2?R(C):w(C),C<8/2?w(C+1):R(C+1),.26),b===1&&C>1&&C<7&&u(M,R(C),R(C).addScaledVector(_,-13.2),.34)}r(hn(M),a(7305856,.5,.5,[.35,.55,1],.6),0,0)}let p=(g,v,m,d,_,M)=>{let b=new yn(g[0],0,-g[1]),S=new yn(v[0],0,-v[1]),y=S.clone().sub(b),x=y.length();y.normalize();let w=new yn(-y.z,0,y.x),R=[],C=[];for(let E of m){let I=b.clone().addScaledVector(y,x*E),N=(U,k)=>I.clone().addScaledVector(w,U).setY(k);for(let U of[-1,1]){u(R,N(U*_*.8,0),N(U*_,M),6),u(R,N(U*_,M),N(U*_*.42,d),4.6);for(let k=1;k<=11;k++)for(let F of[-1,1]){let G=k/11.5*x*(E<.5?F<0?E:.5-E:F>0?1-E:E-.5)*.98;u(C,N(U*_*.45,d-8-(11-k)*3),N(U*(_-1.5),M+1).addScaledVector(y,F*G),.3)}}u(R,N(-_,M-4),N(_,M-4),4),u(R,N(-_*.5,d*.86),N(_*.5,d*.86),3.4)}r(hn(R),c,0,0);let L=r(hn(C),h,0,0);L.castShadow=!1};p([2230,-2384],[2971,-2695],[.215,.785],150,17,46),p([6110,3275],[6681,2752],[.1,.9],200,18,46);{let g=new yn(138,0,4003),v=new yn(379,0,4705),m=v.clone().sub(g),d=m.length();m.normalize();let _=new yn(-m.z,0,m.x),M=[],b=[],S=34,y=(x,w)=>{let R=x/S,C=Math.sin(Math.PI*R);return g.clone().addScaledVector(m,d*(.1+.8*R)).addScaledVector(_,w*(24-12*C)).setY(4+104*Math.pow(C,.92))};for(let x of[-1,1])for(let w=0;w<S;w++){u(M,y(w,x),y(w+1,x),4.2);let R=y(w,x);R.y>50&&w%1===0&&u(b,R,g.clone().addScaledVector(m,d*(.1+.8*w/S)).addScaledVector(_,x*13.5).setY(46),.32),x>0&&R.y>56&&w%2===0&&u(M,R,y(w,-1),2.2)}r(hn(M),c,0,0),r(hn(b),h,0,0)}}var tn=B,ys=new tn(1,0,0),Qa=new tn(0,1,0),is=new ft,kn=new ft,Ni=new tn,Lc=new tn,eo=new tn,Nc=class{constructor(e,t,n){this.root=new zt,this.lean=new zt,this.pitch=new zt,this.root.add(this.lean),this.lean.add(this.pitch),e.add(this.root),this.bike=n.scene,this.body=t.scene,this.pitch.add(this.bike,this.body);let i=a=>this.bike.getObjectByName(a);this.steer=i("bike_steer"),this.wf=i("wheel_front"),this.wr=i("wheel_rear"),this.crank=i("crank"),this.pa=i("pedal_a"),this.pb=i("pedal_b"),this.steer.updateMatrixWorld(),this.steer.attach(this.wf),this.lights=[],this.bike.traverse(a=>{if(!a.isMesh)return;a.castShadow=a.receiveShadow=!0,a.layers.set(1),a.layers.enable(0);let l=a.material;if(l.name=l.name.replace(/\.\d+$/,""),l.name==="paint"){let o=new kt({color:742744,roughness:.35,metalness:.35,clearcoat:1,clearcoatRoughness:.06,name:"paint"});a.material=at(o,null,"pt")}else if(!l.userData.l){l.userData.l=1;let o=l.name==="taillight"?"vec3(6.,.12,.06)*(.12+uNight)":l.name==="headlight"?"vec3(6.,5.6,4.6)*(.05+uNight)":l.name==="reflector"?"vec3(.9,.25,.02)*uNight*.4":null;at(l,o&&(c=>{c.fragmentShader=c.fragmentShader.replace("#include <emissivemap_fragment>",`totalEmissiveRadiance+=${o};`)}),"bk"+l.name),l.name==="steel"&&(l.roughness=.3)}}),this.body.traverse(a=>{a.isBone&&((this.B||={})[a.name]=a),a.isMesh&&(a.castShadow=a.receiveShadow=!0,a.frustumCulled=!1,a.layers.set(1),a.layers.enable(0),a.material=Zy(a.material))}),this.body.updateMatrixWorld(!0),this.rest={};for(let a in this.B){let l=this.B[a];this.rest[a]={q:l.quaternion.clone(),p:l.position.clone(),w:l.getWorldQuaternion(new ft)}}let r=a=>this.B[a].getWorldPosition(new tn);this.len={};for(let a of["l","r"])this.len[a]={a:[r("upperarm_"+a).distanceTo(r("lowerarm_"+a)),r("lowerarm_"+a).distanceTo(r("hand_"+a))],g:[r("thigh_"+a).distanceTo(r("calf_"+a)),r("calf_"+a).distanceTo(r("foot_"+a))]};this.sp=this.pitch,this.free=new Ft,this.scene=e,this.pel0=r("pelvis"),this.ck=0,this.stand=0,this.t=0}rot(e,t,n){let i=this.B[e];i.parent.getWorldQuaternion(kn),this.inv.copy(this.pitchQ).invert(),kn.premultiply(this.inv),is.setFromAxisAngle(t,n);let r=kn.clone().multiply(i.quaternion).premultiply(is);i.quaternion.copy(kn.invert().multiply(r)),i.updateMatrixWorld(!0)}pos(e,t){return this.sp.worldToLocal(this.B[e].getWorldPosition(t))}aim(e,t,n){this.pos(e,Ni),this.pos(t,Lc),Lc.sub(Ni).normalize(),eo.copy(n).sub(Ni).normalize();let i=new ft().setFromUnitVectors(Lc,eo),r=this.B[e];r.parent.getWorldQuaternion(kn),this.inv.copy(this.pitchQ).invert(),kn.premultiply(this.inv);let a=kn.clone().multiply(r.quaternion).premultiply(i);r.quaternion.copy(kn.invert().multiply(a)),r.updateMatrixWorld(!0)}limb(e,t,n,i,r,[a,l]){let o=this.pos(e,new tn),c=i.clone().sub(o),h=c.length(),f=(a+l)*.998;h>f&&(c.multiplyScalar(f/h),h=f);let u=c.clone().normalize(),p=qe((a*a+h*h-l*l)/(2*a*h),-1,1),g=r.clone().addScaledVector(u,-r.dot(u)).normalize(),v=o.clone().addScaledVector(u,a*p).addScaledVector(g,a*Math.sqrt(1-p*p));this.aim(e,t,v),this.aim(t,n,o.add(c))}world(e,t,n,i=0){let r=this.B[e];r.parent.getWorldQuaternion(kn),this.inv.copy(this.pitchQ).invert(),kn.premultiply(this.inv);let a=this.rest[t].w.clone().premultiply(is.setFromAxisAngle(ys,n)).premultiply(new ft().setFromAxisAngle(Qa,i));r.quaternion.copy(kn.invert().multiply(a)),r.updateMatrixWorld(!0)}setClips(e){this.cl=e;let t=[...e.names].sort((n,i)=>this.depth(n)-this.depth(i));this.order=t;for(let n of["walk","getup","idle"])e[n].Q=e[n].q.map(i=>Object.fromEntries(i.map((r,a)=>[e.names[a],new ft(...r)])))}depth(e){let t=0,n=this.B[e];for(;n.parent;)t++,n=n.parent;return t}sample(e,t,n,i){let r=this.cl[e],a=r.Q.length;t=i?(t%1+1)%1*a:qe(t,0,1)*(a-1);let l=Math.floor(t)%a,o=i?(l+1)%a:Math.min(a-1,l+1),c=t%1,h=new ft().setFromAxisAngle(Qa,n.yaw),f={};for(let p of this.order)f[p]=r.Q[l][p].clone().slerp(r.Q[o][p],c).premultiply(h).multiply(this.rest[p].w);let u=new tn(...r.p[l]).lerp(new tn(...r.p[o]),c).applyQuaternion(h);return{Q:f,p:u.add(eo.set(n.x,n.y,n.z))}}grab(){let e={};for(let t of this.order)e[t]=this.B[t].getWorldQuaternion(new ft);return{Q:e,p:this.B.pelvis.getWorldPosition(new tn)}}mix(e,t,n){let i={};for(let r of this.order)i[r]=e.Q[r].clone().slerp(t.Q[r],n);return{Q:i,p:e.p.clone().lerp(t.p,n)}}apply(e){for(let n in this.rest)this.B[n].quaternion.copy(this.rest[n].q),this.B[n].position.copy(this.rest[n].p);this.body.updateMatrixWorld(!0);let t=this.B.pelvis;t.position.copy(t.parent.worldToLocal(Ni.copy(e.p)));for(let n of this.order){let i=this.B[n];i.parent.getWorldQuaternion(kn),i.quaternion.copy(kn.invert().multiply(e.Q[n])),i.updateMatrixWorld(!0)}}handTo(e,t,n){let i=e==="l"?1:-1,r=this.B["hand_"+e].getWorldPosition(new tn);this.limb("upperarm_"+e,"lowerarm_"+e,"hand_"+e,r.lerp(t,n),new tn(-.2,-1,-.2).add(Ni.set(Math.cos(this.ayaw)*i*.5,0,-Math.sin(this.ayaw)*i*.5)),this.len[e].a)}off(e){e&&this.sp!==this.free?(this.scene.add(this.body),this.body.position.set(0,0,0),this.body.rotation.set(0,0,0),this.sp=this.free):!e&&this.sp!==this.pitch&&(this.pitch.add(this.body),this.sp=this.pitch)}onFoot(e,t){let n=t.av,i=t.mode,r=()=>{let o=this.sample("walk",n.ph,n,!0),c=this.sample("idle",0,n);return this.mix(c,o,qe(Math.abs(n.v)/.55,0,1))};this.ayaw=n.yaw;let a,l=0;if(i!==this.pm&&(this.from=this.last||this.grab(),this.pm=i),i==="fall"){let o=this.sample("getup",0,n),c=Li(0,.62,t.mt);a=this.mix(this.from,o,c),a.p.y+=Math.sin(Math.PI*qe(t.mt/.62,0,1))*.16+(t.mt>.62?Math.exp(-(t.mt-.62)*9)*Math.abs(Math.sin((t.mt-.62)*16))*.05:0)}else if(i==="getup")a=this.sample("getup",t.mt/t.w.getupTime,n);else if(i==="fetch"){if(a=this.mix(this.from,r(),Li(0,.3,t.mt)),t.lifting!==void 0){let o=t.lifting,c=Li(0,.4,o)*(1-Li(.5,1.25,o));a.p.y-=c*.2;for(let[h,f]of[["spine_01",.28],["spine_02",.3],["spine_03",.25],["neck_01",.1],["pelvis",.35]]){is.setFromAxisAngle(Ni.set(Math.cos(n.yaw),0,-Math.sin(n.yaw)),c*f*1.3);for(let u of h==="pelvis"?["pelvis"]:[h])a.Q[u].premultiply(is)}l=Li(.1,.45,o)}}else if(i==="walk"){a=r(),l=1;for(let o of["spine_02","spine_03"])a.Q[o].premultiply(is.setFromAxisAngle(Qa,-.14))}else{let o=this.ride0,c=r(),h=Li(0,.8,t.mt),f=i==="mount"?h:1-h;a=this.mix(c,o,f),a.p.y+=Math.sin(Math.PI*f)*.13;let u=Math.sin(Math.PI*f)*1.15;is.setFromAxisAngle(Ni.set(Math.sin(t.yaw),0,Math.cos(t.yaw)),-u);let p=(t.bs||1)>0?"r":"l";p==="l"&&is.invert();for(let g of["thigh_","calf_","foot_"])a.Q[g+p].premultiply(is);l=1}if(this.off(!0),this.free.updateMatrixWorld(!0),this.pitchQ=new ft,this.inv=new ft,this.apply(a),this.last={Q:a.Q,p:a.p.clone()},l>0){this.steer.updateWorldMatrix(!0,!1);let o=t.bs||1,c=o>0?"l":"r",h=o>0?"r":"l",f=this.steer.localToWorld(new tn(.268*o,.384,-.1)),u=i==="walk"||i==="fetch"?this.pitch.localToWorld(new tn(.03,1,-.14)):this.steer.localToWorld(new tn(-.268*o,.384,-.1));this.handTo(c,f,l),this.handTo(h,u,l)}}pose(e,t){let n=t.b&&t.b.mode!=="ride"&&this.cl;n||(this.off(!1),this.pm=this.last=null),this.t+=e,this.root.position.set(t.x,t.y,t.z),this.root.rotation.y=t.yaw,this.lean.rotation.z=t.lean,this.pitch.rotation.x=-t.pitch;let i=.345;this.wf.rotation.x+=t.v*e/i,this.wr.rotation.x+=t.v*e/i,t.pedal&&(this.ck+=e*qe(t.v/3.6*3.6,1.5,9.6)*.92),this.crank.rotation.x=this.ck,this.steer.rotation.set(0,0,0),this.steer.rotateOnAxis(Ni.set(0,.957,-.29).normalize(),-t.steer*1),this.stand=pt(this.stand,t.sprint||t.air||t.hop>0?1:0,6,e);let r=this.stand,a=Lc.set(0,.285,0).clone(),l=Math.cos(this.ck),o=Math.sin(this.ck),c=(d,_)=>new tn(d*.118,.285+_*l*.17,_*o*.17),h=c(-1,-1),f=c(1,1);if(this.pa.position.copy(h),this.pb.position.copy(f),this.root.position.y+=Math.sin(Math.min(1.5,Math.abs(t.lean)))**4*.11,n&&t.b.mode!=="mount"&&t.b.mode!=="dismount"){this.root.updateMatrixWorld(!0),this.onFoot(e,t.b);return}n&&this.off(!1);for(let d in this.rest){let _=this.B[d];_.quaternion.copy(this.rest[d].q),_.position.copy(this.rest[d].p)}let u=Math.sin(this.ck*2)*.008*(t.pedal?1:0),p=Math.sin(this.ck)*(t.pedal?un(.008,.045,r):0),g=t.hop>0?t.hop*.16:t.air?.06:0;this.body.position.set(p*.6,un(1.008,1.1,r)-this.pel0.y+u-g-t.bump*.5,un(-.185,-.02,r)-this.pel0.z-g*.8),this.root.updateMatrixWorld(!0),this.pitchQ=this.pitch.getWorldQuaternion(new ft),this.inv=new ft;let v=un(.36,.62,r)+t.tuck*.26+g,m=Math.sin(this.t*2.2)*.008;this.rot("pelvis",ys,v*.55),this.rot("pelvis",eo.set(0,0,1),p*.9),this.rot("spine_01",ys,v*.2),this.rot("spine_02",ys,v*.3+m),this.rot("spine_03",ys,v*.3),this.rot("spine_02",Qa,-t.steer*.35-p*.8),this.rot("neck_01",ys,-v*.62-.02),this.rot("head",ys,-v*.55+.03),this.rot("head",Qa,qe(t.look-t.steer*1.1,-.9,.9)),this.rot("head",eo.set(0,0,1),-t.lean*.55);for(let[d,_,M]of[["l",1,f],["r",-1,h]]){let b=M.y-.285,S=qe(-.2+b*1.4*(t.pedal?1:.3),-.6,.3),y=M.clone().add(Ni.set(_*-.006,.092+.02*Math.max(0,b)*5,-.105));this.limb("thigh_"+d,"calf_"+d,"foot_"+d,y,new tn(_*.1,.25,1),this.len[d].g),this.world("foot_"+d,"foot_"+d,.12+S*.5,_*.06);let x=this.steer.localToWorld(new tn(_*.268,.352,-.062));this.pitch.worldToLocal(x),this.limb("upperarm_"+d,"lowerarm_"+d,"hand_"+d,x.add(Ni.set(_*.006,.032,-.062)),new tn(_*.42,-.9,-.25),this.len[d].a),this.rot("hand_"+d,ys,-.42)}n&&(this.ride0=this.grab(),this.onFoot(e,t.b))}},lf=new Map;function Zy(s){if(lf.has(s))return lf.get(s);let e=s.name,t=/body/i.test(e),n=/suit|bag|strap|padding/i.test(e),i=/short|hair/i.test(e),r=new kt({map:s.map,normalMap:s.normalMap,color:s.color,roughness:t?.52:n?.88:i?.5:/helmet/.test(e)||/reflective/.test(e)?.3:/shoes/.test(e)?.6:s.roughness,metalness:/steel/.test(e)?.9:0,vertexColors:s.vertexColors,name:e});i&&(r.alphaTest=.35,r.side=Rt,r.color.setScalar(.35)),n&&(r.sheen=.4,r.sheenRoughness=.65,r.sheenColor=new Ce(.45,.45,.45)),/helmet/.test(e)&&(r.clearcoat=.6,r.clearcoatRoughness=.12),s.normalMap&&r.normalScale.set(1.35,1.35),/bag/.test(e)&&r.color.setRGB(.33,.17,.035);let a=/bag/.test(e)?1:/suit/.test(e)?2:/strap/.test(e)?3:0;return at(r,l=>{l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vR;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vR=position;`),l.fragmentShader=l.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
varying vec3 vR;`),a&&(l.fragmentShader=l.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      {float px=length(fwidth(vR));vec3 q=vR*${a===1?"1500.":a===3?"1900.":"2300."};float k=smoothstep(.0021,.0006,px);float h1=sin(q.x+q.z)*sin(q.y),h2=sin(q.y*1.02+q.z*.7+q.x*.3);normal=normalize(normal+k*${a===1?".16":".09"}*vec3(h1,h2,0.));diffuseColor.rgb*=1.-k*.14*(.5+.5*h1*h2);
      float fz=fbm(vR.xy*vec2(38.,30.)+vR.z*21.);diffuseColor.rgb*=.86+.28*fz;${a===1?"float se=min(abs(fract(vR.y*9.5+.2)-.5),1.);":""}}`)),a===2&&(l.fragmentShader=l.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
if(sampledDiffuseColor.b>sampledDiffuseColor.r*1.12){float L=dot(sampledDiffuseColor.rgb,vec3(.3,.55,.15));diffuseColor.rgb*=.52*pow(L*5.+.12,-.42);}`)),l.fragmentShader=l.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
#ifdef USE_COLOR
reflectedLight.indirectDiffuse*=mix(.45,1.,vColor.r);reflectedLight.indirectSpecular*=vColor.r;
#endif
`+(t?`#if NUM_DIR_LIGHTS > 0
{float nl=dot(gWN,uSun);reflectedLight.directDiffuse+=directLight.color*diffuseColor.rgb*vec3(.09,.024,.013)*smoothstep(-.45,.35,nl)*(1.-smoothstep(.2,.9,nl));}
#endif`:"")),t&&(l.fragmentShader=l.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor=roughness*(.85+.3*vn(vR.xy*900.));diffuseColor.rgb*=vec3(.95,.90,.88);")),e==="Human.shoes06"&&(l.fragmentShader=l.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.33))),diffuseColor.rgb,.2)*.8+.004;`))},"ch"+e),lf.set(s,r),r}var om=1.07,to=.62,no=-.45,Dc=class{constructor(e){this.w=e,Object.assign(this,{x:0,z:0,y:0,yaw:0,v:0,vy:0,steer:0,lean:0,pitch:0,air:!1,hop:0,bump:0,dist:0,stam:1,safe:null,deck:!1,slope:0,kind:0,hit:0,tuck:0,look:0,mode:"ride",mt:0,side:1,av:{x:0,z:0,y:0,yaw:0,v:0,ph:0}})}get crash(){return this.mode==="fall"||this.mode==="getup"||this.mode==="fetch"?1:0}place(e,t,n,i){Object.assign(this,{x:e,z:t,yaw:n,v:0,vy:0,steer:0,lean:0,pitch:0,air:!1,hop:0,deck:!1,mode:"ride",mt:0}),this.y=i??0;let r=this.floor(e,t,this.y+.6);this.y=r.h,this.safe=[e,t,n,this.y]}floor(e,t,n,i=.42){let r=-9,a=!1,l=null,o=null;this.w.decks.query(e,t,(f,u,p,g,v)=>{f<n+i?(f>r&&(r=f,a=!0),f>n-1.4&&(!l||p>l[0])&&(l=[p,g,v,f])):f<n+2.35&&(!o||p<o[0])&&(o=[p,g,v])});let c=this.w.ground.kindAt(e,t),h=c===255?-2.4:c===0||c<0?0:.13;return h>r+.02&&!(a&&r>-.5&&c===255)&&(r=h,a=!1),{h:a?r+.02:r,deck:a,k:c,edge:l,side:o}}resolve(e,t,n){let i=this.w,r=Math.sin(this.yaw),a=Math.cos(this.yaw),l=0,o=0,c=0,h=(p,g,v)=>{e+=p*v,t+=g*v;let m=-(r*p+a*g)*this.v;m>l&&(l=m,o=p,c=g)},f=!this.deck||this.y<2.5;if(f)for(let p=0;p<2;p++)for(let[g,v,m]of n)i.walls(e+r*g+a*v,t+a*g-r*v,m,h),i.ground.solids(e+r*g+a*v,t+a*g-r*v,m*.85,h);for(let p of i.movers(e,t)){let g=e-p.x,v=t-p.z,m=Math.sin(p.yaw),d=Math.cos(p.yaw),_=g*m+v*d,M=g*d-v*m,b=p.hl+.5-Math.abs(_),S=p.hw+.32-Math.abs(M);Math.abs(p.y-this.y)<2&&b>0&&S>0&&(S<b?h(d*Math.sign(M),-m*Math.sign(M),S):h(m*Math.sign(_),d*Math.sign(_),b))}if(f)for(let[p,g]of[[0,0],...n]){let v=r*p+a*g,m=a*p-r*g;if(i.cross(this.x+v*.5,this.z+m*.5,e+v,t+m)&&!i.cross(this.x+v*.5,this.z+m*.5,this.x+v,this.z+m)){e=this.x,t=this.z,this.v>l&&(l=this.v*.8,o=-r,c=-a);break}}i.cross(this.x,this.z,e,t)&&f&&(e=this.x,t=this.z);let u=this.floor(e,t,this.y);if(u.side&&!u.deck&&u.side[0]<1.2){let[p,g,v]=u.side;e-=g*(p+.02),t-=v*(p+.02);let m=(r*g+a*v)*this.v;m>l&&(l=m,o=-g,c=-v),u=this.floor(e,t,this.y)}if(!u.deck&&u.k===255){let p=!1;for(let g of[.6,-.6,1.2,-1.2,1.57,-1.57]){let v=this.yaw+g,m=this.x+Math.sin(v)*.06,d=this.z+Math.cos(v)*.06,_=this.floor(m,d,this.y);if((_.deck||_.k!==255)&&!i.cross(this.x,this.z,m,d)){e=m,t=d,u=_,p=!0;break}}p||(e=this.x,t=this.z,u=this.floor(e,t,this.y)),l=Math.max(l,Math.min(3,this.v*.5)),this.v*=.9}if(u.deck&&u.edge&&u.edge[0]<.5&&!this.air){let p=.5-u.edge[0],g=this.floor(e-u.edge[1]*.7,t-u.edge[2]*.7,this.y);if(!g.deck&&(u.h>.6||g.k===255)){e+=u.edge[1]*p,t+=u.edge[2]*p;let v=-(r*u.edge[1]+a*u.edge[2])*this.v;if(v>.3){let m=Math.sign(r*u.edge[2]-a*u.edge[1]);this.yaw+=-m*Math.min(.5,v*.06),this.v*=.985,this.hit=Math.max(this.hit,v*.3)}}}return{nx:e,nz:t,f:u,hit:l,hx:o,hz:c}}settle(e,t,n,i){this.x=e,this.z=t;let r=Math.sin(this.yaw),a=Math.cos(this.yaw),l=this.floor(e+r*to,t+a*to,this.y),o=this.floor(e+r*no,t+a*no,this.y),c=(l.h*-no+o.h*to)/(to-no),h=Math.abs(l.h-o.h)>.7;h&&(c=n.h);let f=h?0:Math.atan2(l.h-o.h,to-no);if(this.air){if(this.vy-=9.81*i,this.y+=this.vy*i,this.pitch=pt(this.pitch,qe(this.vy*.06,-.25,.2),5,i),this.y<=c){this.air=!1,this.bump=Math.min(.22,-this.vy*.035);let u=-this.vy;this.y=c,this.vy=0,u>3&&this.w.on?.("land",u),u>8.5&&this.mode==="ride"&&this.fall(this.lean>=0?1:-1)}}else{let u=c-this.y;u<-.45?(this.air=!0,this.vy=0):(u>.05&&this.v>2&&!n.deck&&(this.bump=Math.min(.12,u*.7),u>.09&&(this.v*=.965,this.w.on?.("kerb"))),this.y=pt(this.y,c,u>0?26:20,i),Math.abs(this.y-c)<.002&&(this.y=c)),this.pitch=pt(this.pitch,f,14,i),this.slope=pt(this.slope,n.deck?Math.tan(f):0,8,i)}this.bump=pt(this.bump,0,7,i),this.deck=n.deck,this.kind=n.deck?0:n.k,this.hit=pt(this.hit,0,5,i)}fall(e,t=0,n=0){this.mode="fall",this.mt=0,this.side=e||1,this.hop=0;let i=this.av,r=Math.sin(this.yaw),a=Math.cos(this.yaw),l=t*r+n*a<-.4;i.x=this.x,i.z=this.z,i.y=this.y,i.yaw=this.yaw,this.bs=-this.side,i.v=l?-1.3:qe(this.v*.6,1.7,4.4),this.v=l?-.4:this.v*.5,this.w.on?.("crash")}toggleWalk(){if(!this.air)if(this.mode==="ride"&&Math.abs(this.v)<3.2){this.bs=1,this.w.blocked(...this.besidePos())&&(this.bs=-1),this.mode="dismount",this.mt=0,this.v=0;let e=this.besidePos();Object.assign(this.av,{x:e[0],z:e[1],yaw:this.yaw,v:0})}else this.mode==="walk"&&(this.mode="mount",this.mt=0,this.v=0)}besidePos(){let e=.47*(this.bs||1);return[this.x+Math.cos(this.yaw)*e-Math.sin(this.yaw)*.02,this.z-Math.sin(this.yaw)*e-Math.cos(this.yaw)*.02]}moveAv(e,t){let n=this.av,i=n.x+e,r=n.z+t,a=(o,c,h)=>{i+=o*h,r+=c*h};for(let o=0;o<2;o++)this.w.walls(i,r,.3,a),this.w.ground.solids(i,r,.24,a);if(this.w.cross(n.x,n.z,i,r))return!1;let l=this.floor(i,r,n.y);return l.k===255&&!l.deck?!1:(n.x=i,n.z=r,!0)}step(e,t){this.mt+=e;let n=this.mode,i=this.av;if(this.sprint=!1,n==="ride")return this.ride(e,t);if(n==="fall"){this.v=pt(this.v,0,3.4,e),i.v=pt(i.v,0,3.8,e);let u=this.resolve(this.x+Math.sin(this.yaw)*this.v*e,this.z+Math.cos(this.yaw)*this.v*e,[[.5,0,.3],[-.45,0,.3]]);this.settle(u.nx,u.nz,u.f,e),this.lean=pt(this.lean,this.side*1.4,7.5,e),this.steer=pt(this.steer,this.side*.5,6,e);let p=Math.sin(i.yaw),g=Math.cos(i.yaw),v=this.mt<.55?this.side*-2.1:0;this.moveAv((p*i.v+g*v)*e,(g*i.v-p*v)*e)||(i.v*=-.2),i.y=this.floor(i.x,i.z,this.y+.3).h,this.mt>1.5&&(this.mode="getup",this.mt=0,this.v=0);return}if(n==="getup"){this.mt>this.w.getupTime&&(this.mode="fetch",this.mt=0),this.settle(this.x,this.z,this.floor(this.x,this.z,this.y),e);return}if(n==="fetch"){let[u,p]=this.besidePos(),g=u-i.x,v=p-i.z,m=Math.hypot(g,v);if(this.lifting===void 0&&m>.1&&this.mt<6){let d=Math.atan2(g,v);i.yaw=xt(i.yaw+qe(xt(d-i.yaw)*7,-5,5)*e);let _=Math.min(1.45,m*3+.25)*(Math.abs(xt(d-i.yaw))>1?.25:1);i.v=pt(i.v,_,6,e);let M=Math.min(m,i.v*e);this.moveAv(g/m*M,v/m*M)||(i.x=u,i.z=p),i.ph+=i.v*e/this.w.stride,i.y=this.floor(i.x,i.z,this.y+.3).h}else{this.lifting=(this.lifting||0)+e,i.v=pt(i.v,0,10,e),i.x=pt(i.x,u,9,e),i.z=pt(i.z,p,9,e),i.yaw=xt(i.yaw+xt(this.yaw-i.yaw)*(1-Math.exp(-7*e)));let d=Li(.35,1.25,this.lifting);this.lean=this.side*1.4*(1-d),this.steer=pt(this.steer,0,5,e),this.lifting>1.4&&(this.lifting=void 0,this.lean=0,this.mode="mount",this.mt=0)}return}if(n==="dismount"||n==="mount"){this.lean=pt(this.lean,0,8,e),this.steer=pt(this.steer,0,8,e);let u=this.besidePos();i.x=u[0],i.z=u[1],i.yaw=this.yaw,i.y=this.y,i.v=0,this.mt>.85&&(this.mode=n==="mount"?"ride":"walk",this.mt=0);return}let r=t.sprint?2.3:1.35,a=t.pedal*r-t.brake*.75;this.v=pt(this.v,a,6,e),Math.abs(this.v)<.02&&(this.v=0),this.steer=pt(this.steer,t.steer*.4,7,e),this.yaw=xt(this.yaw-t.steer*(1.5-.25*Math.abs(this.v))*e),this.lean=pt(this.lean,.05,6,e);let l=Math.sin(this.yaw),o=Math.cos(this.yaw),c=this.resolve(this.x+l*this.v*e,this.z+o*this.v*e,[[.8,0,.26],[-.6,0,.26],[0,.47*(this.bs||1),.27]]);c.hit>.2&&(this.v*=.6);let h=this.y;this.settle(c.nx,c.nz,c.f,e);let f=this.besidePos();i.x=f[0],i.z=f[1],i.yaw=this.yaw,i.y=pt(i.y,this.floor(i.x,i.z,this.y+.2).h,14,e),i.v=this.v,i.ph+=(this.v+Math.abs(t.steer)*.25)*e/this.w.stride,this.dist+=Math.abs(this.v)*e}ride(e,t){let n=this.w,i=t.sprint&&t.pedal>0&&this.stam>.02;this.stam=qe(this.stam+(i?-.1:.075)*e,0,1);let r=t.pedal*(i?1050:520),l=Math.min(r/Math.max(this.v,2.2)/88,3.6),o=9.81;l-=.0065*o+.0033*this.v*this.v*(this.tuck>.5?.8:1),l-=o*this.slope/Math.hypot(1,this.slope),this.kind===2&&(l-=.5),l-=t.brake*6.2,this.air&&(l=-.002*this.v*this.v),this.v=Math.max(this.v+l*e,0),this.v<.4&&t.brake>0&&t.pedal===0&&(this.v=-.9*t.brake),this.v<.05&&!t.pedal&&!t.brake&&(this.v=0),this.sprint=i;let c=(n.wet?5:6.6)*(this.kind===2?.7:1),h=Math.min(.62,Math.atan(om*c/Math.max(this.v*this.v,1)));this.steer=pt(this.steer,t.steer*h*(this.air?.2:1),un(7,4.4,qe(this.v/14,0,1)),e);let f=-Math.abs(this.v)*Math.tan(this.steer)/om*Math.sign(this.v||1);this.yaw=xt(this.yaw+f*e),this.lean=pt(this.lean,Math.atan(this.v*-f/o)*.96,8,e),this.tuck=pt(this.tuck,this.v>10?1:0,2,e),this.dist+=Math.abs(this.v)*e,this.air||(t.jump?this.hop=Math.min(1,this.hop+e*2.6):this.hop>0&&(this.vy=1.7+2.5*this.hop,this.air=!0,this.hop=0,n.on?.("hop")));let{nx:u,nz:p,f:g,hit:v,hx:m,hz:d}=this.resolve(this.x+Math.sin(this.yaw)*this.v*e,this.z+Math.cos(this.yaw)*this.v*e,[[.8,0,.24],[.25,0,.32],[-.55,0,.28]]);if(v>.2){this.hit=v;let _=Math.sin(this.yaw)*d-Math.cos(this.yaw)*m;if(v>5.6&&!this.air)return this.x=u,this.z=p,this.fall(Math.sign(_)||1,m,d);this.yaw+=Math.sign(-_||1)*Math.min(.35,v*.05),this.v*=1-Math.min(.8,v*.1),v>1.4&&n.on?.("bump",v)}this.settle(u,p,g,e),!this.air&&v<.1&&this.kind!==255&&this.v>1&&(this.st=(this.st||0)+e,this.st>2&&(this.st=0,this.safe=this.next||this.safe,this.next=[this.x,this.z,this.yaw,this.y]))}respawn(){let e=this.safe;this.place(e[0],e[1],e[2],e[3]),this.lifting=void 0,this.next=null}};async function lm(s){let[e,t]=await Promise.all([Bn("data/graph.bin",!0),Ys("data/names.json")]),n=new DataView(e),i=n.getUint32(0,!0),r=n.getUint32(4,!0),a=n.getUint32(8,!0),l=12,o=new Float32Array(i),c=new Float32Array(i),h=new Float32Array(i);for(let _=0;_<i;_++,l+=10)o[_]=n.getInt32(l,!0)/100+s.x0,c[_]=-(n.getInt32(l+4,!0)/100+s.y0),h[_]=n.getUint16(l+8,!0)/100;let f=[],u=Array.from({length:i},()=>[]);for(let _=0;_<r;_++){let M={nm:n.getUint16(l,!0),c:n.getUint8(l+2),one:n.getUint8(l+3),w:n.getUint8(l+5)/8,n:[],id:_},b=n.getUint8(l+4);l+=6;for(let S=0;S<b;S++,l+=4)M.n.push(n.getUint32(l,!0));f.push(M),M.n.forEach((S,y)=>u[S].push([_,y]))}let p=[];for(let _=0;_<a;_++,l+=8)p.push(n.getInt32(l,!0)/100+s.x0,-(n.getInt32(l+4,!0)/100+s.y0));let g=60,v=new Map;f.forEach((_,M)=>{for(let b=0;b<_.n.length-1;b++){let S=_.n[b],y=_.n[b+1];for(let x=Math.floor((Math.min(o[S],o[y])-12)/g);x<=Math.floor((Math.max(o[S],o[y])+12)/g);x++)for(let w=Math.floor((Math.min(c[S],c[y])-12)/g);w<=Math.floor((Math.max(c[S],c[y])+12)/g);w++){let R=x+"_"+w,C=v.get(R);C||v.set(R,C=[]),C.push(M,b)}}});let m=new Set;for(let _=0;_<p.length;_+=2)for(let M=-1;M<=1;M++)for(let b=-1;b<=1;b++)m.add(Math.round(p[_]/25+M)+"_"+Math.round(p[_+1]/25+b));let d={X:o,Z:c,H:h,ways:f,adj:u,names:t,sig:p,signal:_=>m.has(Math.round(o[_]/25)+"_"+Math.round(c[_]/25)),nearest(_,M,b=()=>!0,S=3,y=0){let x=null,w=1e9,R=Math.floor(_/g),C=Math.floor(M/g);for(let L=0;L<=S;L++){for(let E=R-L;E<=R+L;E++)for(let I=C-L;I<=C+L;I++){if(Math.max(Math.abs(E-R),Math.abs(I-C))!==L)continue;let N=v.get(E+"_"+I);if(N)for(let U=0;U<N.length;U+=2){let k=f[N[U]];if(!b(k))continue;let F=k.n[N[U+1]],G=k.n[N[U+1]+1],O=o[G]-o[F],H=c[G]-c[F],Q=Math.max(0,Math.min(1,((_-o[F])*O+(M-c[F])*H)/(O*O+H*H||1))),te=h[F]+(h[G]-h[F])*Q,oe=Math.hypot(_-o[F]-O*Q,M-c[F]-H*Q)+Math.abs(te-y)*2;oe<w&&(w=oe,x={w:k,k:N[U+1],t:Q,d:oe,x:o[F]+O*Q,z:c[F]+H*Q,h:te,yaw:Math.atan2(O,H)})}}if(x&&w<L*g)break}return x},route(_){let M=x=>x.c>=2&&x.c<=13&&x.c!==12||x.c===12,b=x=>[9,9,1.05,1.1,1,1.1,.95,1,.95,1,1.25,1,1.5,.95,6][x.c],S=_.map(([x,w])=>{let R=d.nearest(x,w,C=>C.c>=2&&C.c<=11,6);return R.w.n[R.k+(R.t>.5?1:0)]}),y=[];for(let x=0;x<S.length-1;x++){let w=S[x],R=S[x+1],C=new Map([[w,0]]),L=new Map,E=[[0,w]],I=O=>Math.hypot(o[O]-o[R],c[O]-c[R])*.9,N=O=>{E.push(O);let H=E.length-1;for(;H;){let Q=H-1>>1;if(E[Q][0]<=E[H][0])break;[E[Q],E[H]]=[E[H],E[Q]],H=Q}},U=()=>{let O=E[0],H=E.pop();if(E.length){E[0]=H;let Q=0;for(;;){let te=Q*2+1;if(te>=E.length||(te+1<E.length&&E[te+1][0]<E[te][0]&&te++,E[Q][0]<=E[te][0]))break;[E[te],E[Q]]=[E[Q],E[te]],Q=te}}return O},k=0;for(;E.length&&k++<9e4;){let[O,H]=U();if(H===R)break;let Q=C.get(H);if(!(O>Q+I(H)+.01))for(let[te,oe]of u[H]){let Y=f[te];if(!(!M(Y)||Y.c<2))for(let ae of[oe-1,oe+1]){if(ae<0||ae>=Y.n.length)continue;let ne=Y.n[ae],xe=Q+Math.hypot(o[ne]-o[H],c[ne]-c[H])*b(Y)*(Y.one&&ae<oe?1.15:1);xe<(C.get(ne)??1e12)&&(C.set(ne,xe),L.set(ne,H),N([xe+I(ne),ne]))}}}let F=[],G=R;for(;G!==void 0&&G!==w;)F.push(G),G=L.get(G);if(G===void 0){console.warn("no route",x);continue}F.push(w),F.reverse(),y.push(...y.length?F.slice(1):F)}return y.map(x=>[o[x],h[x],c[x]])}};return d}var cm=(s,e)=>{let t=Math.abs(Math.cos(s))>.707,n=(e+(t?0:22))%44;return n<18?0:n<21?1:2};var hm=[[.78,.78,.77],[.78,.78,.77],[.03,.03,.035],[.04,.04,.045],[.36,.38,.4],[.52,.53,.55],[.05,.12,.26],[.3,.03,.03],[.02,.36,.36],[.8,.52,.04],[.44,.52,.47]],Uc=class{constructor(e,t,n,i){this.g=n,this.q=i,this.cars=[],this.r=Math.random;let r={};this.pools={};let a=l=>r[l.name]||=(()=>{let o=l.name;if(o==="carpaint")return at(new kt({color:16777215,roughness:.42,metalness:.25,clearcoat:1,clearcoatRoughness:.05}),h=>{h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position;`),h.fragmentShader=h.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
varying vec3 vO;`).replace("#include <color_fragment>",`#include <color_fragment>
float e=fwidth(vO.z)+fwidth(vO.y);float ln=0.;if(abs(vO.x)>.6&&vO.y<1.12&&vO.y>.30&&vO.y<2.)for(int i=0;i<3;i++){float c=-.98+float(i)*1.02;ln=max(ln,1.-smoothstep(.006,.008+e,abs(vO.z+c*-1.)));}float hd=(1.-smoothstep(.015,.018+e,abs(vO.y-.86)))*step(.6,abs(vO.x))*step(abs(fract((vO.z-.70)/1.02)-.5),.09);diffuseColor.rgb*=1.-.8*ln-.35*hd;diffuseColor.rgb*=.80+.20*smoothstep(.25,.7,vO.y);`)},"paint");if(o==="carglass")return at(new dt({color:461066,roughness:.04,metalness:0}),null,"cg");l.roughness=o==="rim"?.3:l.roughness;let c=o==="headlight"?"vec3(7.,6.6,5.8)*(.10+.9*uNight)":o==="taillight"?"vec3(5.,.10,.05)*(.06+.5*uNight)":o==="bussign"?"vec3(3.,1.1,.15)*(.3+.5*uNight)*step(.35,h21(floor(gWP.xy*24.)))":null;return at(l,c&&(h=>{h.fragmentShader=h.fragmentShader.replace("#include <emissivemap_fragment>",`totalEmissiveRadiance+=${c};`)}),"cr"+o)})();for(let l of["sedan","suv","van","bus"])this.pools[l]=[l,l+"_lo"].map((o,c)=>new ui(e,of(t,o).map(([h,f])=>[h,a(f)]),c?90:14,!0,!0));for(let l of Object.values(this.pools).flat())l.ms.forEach(o=>o.layers.enable(0));this.t=0}spawn(e,t,n,i,r){let a=this.g;for(let l=0;l<12;l++){let o=this.r()*6.283,c=r+this.r()*260,h=e+Math.cos(o)*c,f=t+Math.sin(o)*c,u=a.nearest(h,f,d=>d.c<=8,1,this.r()<.2?9:0);if(!u||u.d>40||u.w.w<5.5||u.w.c===8&&this.r()<.55||r<100&&Math.hypot(u.x-e,u.z-t)<45)continue;let p=u.w.one||this.r()<.5?1:-1,g=this.r()<.52?"sedan":this.r()<.55?"suv":this.r()<.7?"van":"bus",v={w:u.w,k:u.k,dir:p,s:0,type:g,v:6,x:u.x,z:u.z,y:u.h,yaw:0,hl:{sedan:2.38,suv:2.32,van:2.55,bus:5.8}[g],hw:g==="bus"?1.25:.95,col:g==="bus"?[[.75,.78,.78],[.1,.3,.55],[.55,.08,.08]][this.r()*3|0]:hm[this.r()*hm.length|0],lane:this.r(),cruise:{0:17,1:11,2:13.5,4:12}[u.w.c]||8.5,lx:0};v.cruise*=.8+this.r()*.35,g==="bus"&&u.w.c>6&&(v.type="sedan",v.hl=2.38,v.hw=.95),v.from=u.w.n[p>0?u.k:u.k+1],v.to=u.w.n[p>0?u.k+1:u.k];let m=Math.hypot(a.X[v.to]-a.X[v.from],a.Z[v.to]-a.Z[v.from]);if(v.s=Math.hypot(u.x-a.X[v.from],u.z-a.Z[v.from])/(m||1)*m,this.pos(v,1),!this.cars.some(d=>Math.hypot(d.x-v.x,d.z-v.z)<12)){this.cars.push(v);return}}}off(e){let t=e.w,n=t.c===2||t.c===4?2.6:.4,i=t.one?t.w-n-.6:t.w/2-n-.3,r=Math.max(1,Math.round(i/3.3)),a=Math.min(r-1,Math.floor(e.lane*r)),l=i/r;return t.one?t.w/2-.3-l*(a+.5):-l*(a+.5)-.1}pos(e,t){let n=this.g,i=n.X[e.from],r=n.Z[e.from],a=n.X[e.to],l=n.Z[e.to],o=Math.hypot(a-i,l-r)||1,c=(a-i)/o,h=(l-r)/o,f=qe(e.s/o,0,1),u=this.off(e),p=i+c*e.s+h*u,g=r+h*e.s-c*u,v=t>=1?1:1-Math.exp(-t*Math.max(2.2,e.v*.55)),m=e.x,d=e.z;e.x=un(e.x,p,v),e.z=un(e.z,g,v),e.y=un(e.y,n.H[e.from]+(n.H[e.to]-n.H[e.from])*f,v);let _=Math.atan2(c,h);e.yaw=t>=1?_:xt(e.yaw+xt(_-e.yaw)*(1-Math.exp(-t*Math.min(6,.4+e.v*.5)))),e.L=o}next(e){let t=this.g,n=[],i=Math.atan2(t.X[e.to]-t.X[e.from],t.Z[e.to]-t.Z[e.from]);for(let[l,o]of t.adj[e.to]){let c=t.ways[l];if(!(c.c>8||c.w<5))for(let h of[o+1,o-1]){if(h<0||h>=c.n.length||c.one&&h<o||c.n[h]===e.from)continue;let f=c.n[h],u=Math.abs(xt(Math.atan2(t.X[f]-t.X[e.to],t.Z[f]-t.Z[e.to])-i));u>2.3||n.push([c,f,u,(c===e.w?4:1)*(u<.4?3:1)*(c.c<=6?1.6:.7)])}}if(!n.length)return!1;let r=this.r()*n.reduce((l,o)=>l+o[3],0),a=n[0];for(a of n)if((r-=a[3])<=0)break;return e.from=e.to,e.to=a[1],e.w=a[0],e.turn=a[2],!0}update(e,t,n,i){let r=this.q.cars,a=this.g;if(this.t+=e,this.cars.length<r)for(let l=0;l<(this.boot?1:40);l++)this.spawn(t.x,t.z,0,0,this.boot?170:40);this.boot=1;for(let l=this.cars.length-1;l>=0;l--){let o=this.cars[l];if(Math.hypot(o.x-t.x,o.z-t.z)>470){this.cars.splice(l,1);continue}let h=o.cruise,f=Math.sin(o.yaw),u=Math.cos(o.yaw),p=(d,_,M,b,S)=>{let y=d-o.x,x=_-o.z,w=y*f+x*u,R=Math.abs(y*u-x*f);if(w>0&&w<34&&R<o.hw+1.15&&Math.abs(S-o.y)<3){let C=w-M-o.hl-1.6;h=Math.min(h,C<.4?0:Math.min(o.cruise,b+C*.55))}};for(let d of this.cars)d!==o&&Math.abs(d.x-o.x)<40&&Math.abs(d.z-o.z)<40&&Math.abs(xt(d.yaw-o.yaw))<1.2&&p(d.x,d.z,d.hl,d.v,d.y);if(p(t.x,t.z,.9,Math.max(0,t.v*Math.cos(xt(t.yaw-o.yaw))),t.y),Math.abs(t.z-o.z)+Math.abs(t.x-o.x)<30){let d=t.x+Math.sin(t.yaw)*t.v*.8,_=t.z+Math.cos(t.yaw)*t.v*.8;p(d,_,.9,0,t.y)}let g=o.L-o.s;if(a.signal(o.to)&&a.adj[o.to].length>1&&g<38){let d=cm(o.yaw,i),_=12;d>0&&g>_-5&&!(d===1&&g<16)&&(h=Math.min(h,Math.max(0,(g-_)*.6)))}g<14&&this.g.adj[o.to].length>2&&(h=Math.min(h,6.5));let v=h<o.v?-Math.min(7,(o.v-h)*2.6):Math.min(2,(h-o.v)*.9);o.v=Math.max(0,o.v+v*e),o.brk=v<-.7||o.v<.3,o.s+=o.v*e;let m=0;for(;o.s>=o.L&&m++<6;){if(o.s-=o.L,!this.next(o)){o.s=1e9;break}o.L=Math.hypot(a.X[o.to]-a.X[o.from],a.Z[o.to]-a.Z[o.from])||.1}if(o.s>1e8){this.cars.splice(l,1);continue}this.pos(o,e)}for(let l in this.pools)this.pools[l].forEach(o=>o.begin());this.lights=[];for(let l of this.cars){let o=Math.hypot(l.x-n.x,l.z-n.z),c=this.pools[l.type][o<42?0:1],h=c.add(l.x,l.y+(l.y>.3?.02:0),l.z,l.yaw,1);h>=0&&c.ms.forEach(f=>{f.material.isMeshPhysicalMaterial&&f.instanceColor.array.set(l.col,h*3)}),l.y<1.5&&o<170&&this.lights.push(l)}for(let l in this.pools)this.pools[l].forEach(o=>o.end())}};var Jy=`
uniform highp sampler2D tB; uniform vec3 uB; attribute vec4 sk4; attribute vec4 sw4; attribute float ao; attribute vec4 anim; varying float vAo; varying vec4 vAn;
mat4 bm(int b,int r){ivec2 p=ivec2(b*3,r); vec4 a=texelFetch(tB,p,0),c=texelFetch(tB,p+ivec2(1,0),0),d=texelFetch(tB,p+ivec2(2,0),0); return mat4(a.x,c.x,d.x,0.,a.y,c.y,d.y,0.,a.z,c.z,d.z,0.,a.w,c.w,d.w,1.);}
vec3 skP,skN; void skin4(vec3 p,vec3 n){float N=uB.y; float f=fract(anim.x)*N; int c=int(anim.y+.5)*int(N); int a=c+int(f),b=c+int(mod(floor(f)+1.,N)); float t=fract(f); mat4 m=mat4(0.);
 for(int i=0;i<4;i++){float w=sw4[i]; if(w>.002){int k=int(sk4[i]+.5); m+=(bm(k,a)*(1.-t)+bm(k,b)*t)*w;}} skP=(m*vec4(p,1.)).xyz; skN=mat3(m)*n;}`,jy=[[.16,.17,.15],[.3,.1,.07],[.08,.1,.16],[.42,.36,.27],[.05,.05,.055],[.55,.53,.49],[.13,.2,.21],[.36,.24,.13],[.24,.25,.27],[.1,.16,.11],[.45,.3,.28],[.62,.58,.5]],um=[[.03,.03,.035],[.04,.07,.15],[.35,.04,.04],[.05,.05,.055],[.55,.52,.46],[.05,.16,.14],[.42,.24,.04],[.2,.21,.23]],io=class{static load(e,t){return Promise.all([...Array(t)].map(async(n,i)=>{let r=await Bn(`assets/p${i}.bin`,!0),a=new DataView(r),l=[...Array(8)].map((v,m)=>a.getUint32(m*4,!0)),o=[...Array(8)].map((v,m)=>a.getFloat32(32+m*4,!0)),c=64,h=[];for(let[v,m]of[[l[0],l[1]],[l[2],l[3]]]){let d=r.slice(c,c+v*24);c+=v*24;let _=new Uint32Array(r.slice(c,c+m*4));c+=m*4,h.push([d,_,v])}let f=l[4],u=l[5],p=l[6],g=new Uint16Array(r.slice(c));return{lods:h,nb:f,N:u,C:p,m:g,dur:o[0],stride:o[1],hu:[o[2],o[3],o[4]],c:e["p"+i+"c"],n:e["p"+i+"n"]}}))}constructor(e,t,n,i,r){Object.assign(this,{g:n,q:i,w:r,list:[],D:t}),this.kinds=t.map((v,m)=>{let d=new bi(v.m,v.nb*3,v.N*v.C,an,Xt);d.needsUpdate=!0;let _=S=>{S.uniforms.tB={value:d},S.uniforms.uB={value:new B(v.nb,v.N,v.C)},S.vertexShader=S.vertexShader.replace("#include <common>",`#include <common>
`+Jy).replace("void main() {",`void main() {
skin4(position*2.1844667,normal);vAo=ao;vAn=anim;`).replace("#include <beginnormal_vertex>","vec3 objectNormal=skN;").replace("#include <begin_vertex>","vec3 transformed=skP;")},M=at(new kt({map:v.c,roughness:.85,alphaTest:.45,side:Rt,sheen:.35,sheenRoughness:.7,sheenColor:new Ce(.5,.5,.5)}),S=>{_(S),S.uniforms.tN2={value:v.n},S.uniforms.uTops={value:jy.map(y=>new B(...y))},S.fragmentShader=S.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
uniform sampler2D tN2;uniform vec3 uTops[12];varying float vAo;varying vec4 vAn;float gSkin;`).replace("#include <map_fragment>",`#include <map_fragment>
            vec3 nt=texture2D(tN2,vMapUv).rgb; gSkin=step(vMapUv.x,.5)*step(vMapUv.y,.6667); float l0=dot(diffuseColor.rgb,vec3(.3,.55,.15)); vec3 top=uTops[int(vAn.z+.5)]; diffuseColor.rgb=mix(diffuseColor.rgb,top*(l0/.147)*.95,nt.b); float a0=clamp(vAo*1.12,0.,1.); diffuseColor.rgb*=mix(a0*a0*.35+.65*a0,1.,gSkin*.35);`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(.86,.50,gSkin); if(vMapUv.y>.6667&&vMapUv.x<.25)roughnessFactor=.45; if(vMapUv.y>.6667&&vMapUv.x>.25&&vMapUv.x<.5)roughnessFactor=.42; roughnessFactor=mix(roughnessFactor,roughnessFactor*.75,uWet);").replace("#include <normal_fragment_maps>","{vec3 p1=dFdx(-vViewPosition),p2=dFdy(-vViewPosition);vec2 u1=dFdx(vMapUv),u2=dFdy(vMapUv);vec3 q1=cross(p2,normal),q2=cross(normal,p1);vec3 tt=q1*u1.x+q2*u2.x,bb=q1*u1.y+q2*u2.y;float sc=inversesqrt(max(dot(tt,tt),max(dot(bb,bb),1e-20)));vec2 nm=(nt.rg*2.-1.)*(1.-gSkin)*1.25;nm.x=nm.x;float px2=length(u1)*2048.;float wv=smoothstep(1.2,.25,px2)*(1.-gSkin)*step(vMapUv.y,.6667);vec2 w=vMapUv*vec2(2048.,1536.);nm+=wv*.16*vec2(sin(w.x*2.1+w.y*1.05),sin(w.y*2.1));normal=normalize(tt*sc*nm.x-bb*sc*nm.y+normal);}").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
float aa=clamp(vAo*1.1,0.,1.);reflectedLight.indirectDiffuse*=aa;reflectedLight.indirectSpecular*=aa*aa;
#if NUM_DIR_LIGHTS > 0
reflectedLight.directDiffuse+=gSkin*directLight.color*diffuseColor.rgb*vec3(.085,.022,.012)*smoothstep(-.45,.35,dot(gWN,uSun))*(1.-smoothstep(.2,.9,dot(gWN,uSun)));
#endif`)},"person"),b=new Rr;return b.onBeforeCompile=_,b.customProgramCacheKey=()=>"persond",{D:v,L:v.lods.map(([S,y,x],w)=>{let R=new ht,C=new oi(new Int8Array(S),24),L=new oi(new Int16Array(S),12),E=new oi(new Uint16Array(S),12),I=new oi(new Uint8Array(S),24);R.setAttribute("position",new Fn(L,3,0,!0)),R.setAttribute("ao",new Fn(L,1,3,!0)),R.setAttribute("normal",new Fn(C,3,8,!0)),R.setAttribute("uv",new Fn(E,2,6,!0)),R.setAttribute("sk4",new Fn(I,4,16,!1)),R.setAttribute("sw4",new Fn(I,4,20,!0)),R.setIndex(new je(y,1));let N=w?24:8,U=new gn(new Float32Array(N*4),4);U.setUsage(qa),R.setAttribute("anim",U);let k=new ui(e,[[R,M]],N,!0);return k.ms[0].customDepthMaterial=b,k.ms[0].userData.near=1,{P:k,an:U}})}});let a=[],l=[],o=[],c=9,h=48,f=.54;for(let v=0;v<=c;v++)for(let m=0;m<=h;m++){let d=m/h*Math.PI*2,_=v/c,M=Math.abs(m/h*8%1-.5)*2,b=f*_*(1-.055*(1-M)*_),S=.6+.2*Math.cos(_*1.45)-.032*(1-M*M)*_*_;if(a.push(Math.cos(d)*b,S,Math.sin(d)*b),o.push(Math.cos(d)*_*.8,1-_*.45,Math.sin(d)*_*.8),v<c&&m<h){let y=v*(h+1)+m;l.push(y,y+h+2,y+1,y,y+h+1,y+h+2)}}let u=new ht;u.setAttribute("position",new We(a,3)),u.setAttribute("normal",new We(o,3)),u.setIndex(l);let p=at(new dt({roughness:.38,side:Rt}),v=>{v.fragmentShader=v.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
if(!gl_FrontFacing)reflectedLight.indirectDiffuse*=1.5;`)},"umb"),g=at(new dt({color:7830142,roughness:.3,metalness:.9}));this.um=new ui(e,[[u,p],[new bt(.007,.007,.92,8).translate(0,.37,0),g]],60,!0,!0),this.um.ms.forEach(v=>{v.layers.enable(0),v.userData.near=1}),this.kinds.forEach(v=>v.L[0].P.ms[0].layers.enable(0)),this.M=new Be,this.e=new ai}ok(e,t,n=.32){let i=this.w.ground;for(let[l,o]of[[0,0],[n,0],[-n,0],[0,n],[0,-n]]){let c=i.kindAt(e+l,t+o);if(c<=0||c>5)return!1}let r=!1,a=()=>{r=!0};return this.w.walls(e,t,.42,a),i.solids(e,t,.22,a),!r}lane(e,t,n,i,r,a){let l=this.g,o=l.X[n]-l.X[t],c=l.Z[n]-l.Z[t],h=Math.hypot(o,c)||1,f=e.c<=6,u=e.c>=11?(a-.5)*Math.max(1,e.w-1.6):r*(e.w/2+(f?1.85+a*2.1:1.75+a*.95));return[l.X[t]+o*i+c/h*u,l.Z[t]+c*i-o/h*u,o/h,c/h,h]}update(e,t,n,i){let r=this.g,a=this.kinds.length,l=Ke.uNight.value>0,o=0;for(;this.list.length<this.q.peds&&o++<(this.boot?3:400);){let c=Math.random()*6.283,h=(this.boot?50:7)+Math.random()*70,f=r.nearest(t.x+Math.cos(c)*h,t.z+Math.sin(c)*h,b=>b.c>=2&&b.c<=12&&b.c!==10,1);if(!f||f.d>30||f.h>.2)continue;let u=Math.random()<.5?1:-1,p=Math.random(),g=f.w.n[f.k],v=f.w.n[f.k+1],[m,d]=this.lane(f.w,g,v,f.t,u,p);if(!this.ok(m,d)||Math.hypot(m-t.x,d-t.z)<5||this.list.some(b=>Math.abs(b.x-m)+Math.abs(b.z-d)<1.6))continue;let _=Math.random()*a|0,M=Math.random()<.13;this.list.push({w:f.w,k:f.k,t:f.t,dir:Math.random()<.5?1:-1,sd:u,of:p,kind:_,ph:Math.random(),rate:.93+Math.random()*.14,x:m,z:d,yaw:Math.random()*6.28,sc:(_%2?1.02:1.045)+Math.random()*.05,clip:M?2:l&&Math.random()<.72?1:0,top:Math.random()*12|0,um:Math.random()*um.length|0,first:1,turn:0,vis:0})}this.boot=1,this.kinds.forEach(c=>c.L.forEach(h=>h.P.begin())),this.um.begin();for(let c=this.list.length-1;c>=0;c--){let h=this.list[c],f=this.D[h.kind],u=Math.hypot(h.x-n.x,h.z-n.z);if(Math.hypot(h.x-t.x,h.z-t.z)>140){this.list.splice(c,1);continue}h.clip===1&&!l&&(h.clip=0);let p=f.stride*h.sc/f.dur*h.rate,g=0;if(h.clip<2){let _=h.w,[M,b,S,y,x]=this.lane(_,_.n[h.k],_.n[h.k+1],h.t,h.sd,h.of),w=Math.atan2(S*h.dir,y*h.dir);h.first&&(h.yaw=w);let R=M-h.x,C=b-h.z,L=R*y*h.dir-C*S*h.dir,E=w+qe(L*.35,-.45,.45),I=h.x-t.x,N=h.z-t.z,U=Math.hypot(I,N);U<3.2&&Math.sin(h.yaw)*-I+Math.cos(h.yaw)*-N>0&&(E+=(Math.sin(h.yaw)*N-Math.cos(h.yaw)*I>0?-1:1)*.5*(1-U/3.2));for(let Y of this.list)if(Y!==h){let ae=Y.x-h.x,ne=Y.z-h.z,xe=Math.hypot(ae,ne);xe<1.5&&xe>.01&&(Math.sin(h.yaw)*ae+Math.cos(h.yaw)*ne)/xe>.3&&(E+=(Math.sin(h.yaw)*ne-Math.cos(h.yaw)*ae>0?-1:1)*.45*(1.5-xe))}let k=xt(E-h.yaw),F=Math.abs(k)>.9?.35:1;h.yaw=xt(h.yaw+qe(k*3,-2.4,2.4)*e);let G=p*F,O=h.x+Math.sin(h.yaw)*G*e,H=h.z+Math.cos(h.yaw)*G*e,Q=(Y,ae,ne)=>{O+=Y*ne,H+=ae*ne};this.w.walls(O,H,.34,Q),this.w.ground.solids(O,H,.26,Q);let te=this.w.cross(h.x,h.z,O,H);h.chk=(h.chk||0)-e;let oe=!1;if(h.chk<=0){if(h.chk=.22+Math.random()*.08,oe=!this.ok(h.x+Math.sin(w)*1.15,h.z+Math.cos(w)*1.15,.25),this.ok(h.x,h.z,.12))h.vis=0;else if(++h.vis>2){this.list.splice(c,1);continue}}oe&&i-(h.last||-9)>2.5?(h.dir=-h.dir,h.last=i):oe&&i-h.last>1.2&&(h.clip=2,h.ph=Math.random()),!te&&this.w.ground.kindAt(O,H)>0&&(h.x=O,h.z=H,g=G,h.t+=(Math.sin(h.yaw)*S+Math.cos(h.yaw)*y)*G*e/x),h.t>1?h.k+2<_.n.length?(h.k++,h.t=0):(h.t=1,h.dir=-1):h.t<0&&(h.k>0?(h.k--,h.t=1):(h.t=0,h.dir=1)),h.ph+=g*e/(f.stride*h.sc)}else h.ph+=e/6.5;h.first=0;let v=u<this.q.pedLod?0:1,m=this.kinds[h.kind].L[v],d=m.P.add(h.x,.13,h.z,h.yaw,h.sc);if(d<0&&(m=this.kinds[h.kind].L[1],d=m.P.add(h.x,.13,h.z,h.yaw,h.sc)),d>=0&&m.an.set([h.ph,h.clip,h.top,0],d*4),h.clip===1){let _=Math.sin(h.yaw),M=Math.cos(h.yaw),b=f.hu,S=h.x+(b[0]*M+b[2]*_)*h.sc,y=h.z+(-b[0]*_+b[2]*M)*h.sc;this.e.set(.1+.02*Math.sin(h.ph*12.57),h.yaw,-.13+.012*Math.sin(h.ph*6.28),"YXZ"),this.M.makeRotationFromEuler(this.e).setPosition(S,.13+b[1]*h.sc+.012*Math.sin(h.ph*12.57),y);let x=this.um.mat(this.M);x>=0&&this.um.ms[0].instanceColor.array.set(um[h.um],x*3)}}this.kinds.forEach(c=>c.L.forEach(h=>{h.P.end(),h.an.needsUpdate=!0})),this.um.end()}};var cf='"PingFang SC","Microsoft YaHei","Noto Sans SC","Noto Sans CJK SC","Source Han Sans SC","Heiti SC",sans-serif',hf='Arial,"Helvetica Neue",Helvetica,sans-serif',Jn=4,Mn=512,Gn=176,Ms=288,fm=20,dm=12,Qy=2048,so=5*Gn+3*Ms;function pm(s){let e=s.trim(),t=e.match(/^(Middle|East|West|South|North|Central)\s+(.*)$/i),n=t?{middle:"M",central:"M",east:"E",west:"W",south:"S",north:"N"}[t[1].toLowerCase()]:"";t&&(e=t[2]);let i=e.match(/\s+No\.?\s*(\d)\s+(?=Road)/i);return i&&(e=e.replace(i[0]," "),n+=i[1]),e=e.replace(/\bRoad\b/i,"Rd.").replace(/\bAvenue\b/i,"Ave.").replace(/\bStreet\b/i,"St.").replace(/\bLane\b/i,"Ln.").replace(/\s+/g," "),n?`${e}(${n})`:e}var mm={N:"\u5317",S:"\u5357",E:"\u4E1C",W:"\u897F"},Fc=class{constructor(e,t,n){Object.assign(this,{g:t,ground:n}),this.cv=document.createElement("canvas"),this.cv.width=Qy,this.cv.height=so,this.c=this.cv.getContext("2d"),this.tex=new Bs(this.cv),this.tex.colorSpace=Tt,this.tex.anisotropy=16,this.tex.flipY=!1,this.tex.generateMipmaps=!0,this.tex.minFilter=cn,this.face=at(new dt({map:this.tex,roughness:.42,metalness:0}),o=>{o.fragmentShader=o.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*uNight*.85;")},"rsf"),this.metal=at(new dt({color:10132896,roughness:.42,metalness:.75}),null,"rsm"),this.back=at(new dt({color:9409430,roughness:.5,metalness:.5}),null,"rsb");let i=hn([new bt(.045,.05,2.42,16).translate(0,1.21,0),new bt(.115,.05,.17,20).translate(0,2.47,0),new bt(.12,.12,.022,20).translate(0,2.565,0),new bt(.085,.1,.05,16).translate(0,.025,0)]);this.plates=[...Array(fm)].map((o,c)=>{let h=new zt,f=1.62,u=f*Gn/Mn,p=2.575+u/2,g=c%Jn/Jn,v=Math.floor(c/Jn)*Gn/so,m=1/Jn,d=Gn/so,_=M=>{let b=new ci(f,u),S=b.attributes.uv;for(let y=0;y<4;y++)S.setXY(y,g+(S.getX(y)*.992+.004)*m,v+(1-S.getY(y))*d);return b.translate(0,0,.0205),M&&b.rotateY(Math.PI),b.translate(0,p,0),b};return h.add(new $e(_(0),this.face),new $e(_(1),this.face),new $e(new xn(f+.012,u+.012,.039).translate(0,p,0),this.back),new $e(i,this.metal)),this.reg(e,h)});let r=hn([new bt(.11,.15,6.9,16).translate(0,3.45,0),new bt(.055,.085,6.2,12).rotateZ(Math.PI/2).translate(3.05,6.45,0),new bt(.045,.06,6,12).rotateZ(Math.PI/2).translate(2.95,5.45,0),new bt(.24,.26,.06,16).translate(0,.03,0)]);this.boards=[...Array(dm)].map((o,c)=>{let h=new zt,f=3.75,u=f*Ms/Mn,p=c%Jn/Jn,g=(5*Gn+Math.floor(c/Jn)*Ms)/so,v=new ci(f,u),m=v.attributes.uv;for(let d=0;d<4;d++)m.setXY(d,p+(m.getX(d)*.992+.004)/Jn,g+(1-m.getY(d))*Ms/so);return v.translate(4.15,5.95,.13),h.add(new $e(v,this.face),new $e(new xn(f+.03,u+.03,.05).translate(4.15,5.95,.1),this.back),new $e(r,this.metal)),this.reg(e,h)}),this.placed=new Map,this.done=new Set,this.items=[],this.slot={p:Array(fm).fill(null),b:Array(dm).fill(null)},this.t=0,this.cell=new Map;let a=t.X,l=t.Z;t.adj.forEach((o,c)=>{if(o.length<2||t.H[c]>.3)return;let h=new Set,f=[];for(let[g,v]of o){let m=t.ways[g];m.c<2||m.c>11||m.c===10||(t.names[m.nm][0]&&h.add(m.nm),f.push([m,v]))}if(h.size<2)return;let u=Math.floor(a[c]/100)+"_"+Math.floor(l[c]/100),p=this.cell.get(u);p||this.cell.set(u,p=[]),p.push([c,f])})}reg(e,t){return t.traverse(n=>{n.layers.set(1),n.isMesh&&(n.castShadow=!0,n.receiveShadow=!0,n.material===this.face&&n.layers.enable(0))}),t.visible=!1,e.add(t),t}spot(e,t){let n=this.ground.kindAt(e,t);return n===1||n===3||n===4||n===2}near(e,t,n,i,r){return this.items.some(a=>a.ty===r&&a.nm===e&&Math.hypot(a.x-t,a.z-n)<i)}plan(e,t){let n=this.g,i=n.X,r=n.Z,a=i[e],l=r[e],o=t.map(([f,u])=>[f,u]),c=Math.max(...t.map(([f])=>f.w)),h=[];for(let[f,u]of o)for(let p of[1,-1]){let g=u+p;if(g<0||g>=f.n.length)continue;let v=g,m=Math.hypot(i[f.n[g]]-a,r[f.n[g]]-l);for(;m<14&&v+p>=0&&v+p<f.n.length;)m+=Math.hypot(i[f.n[v+p]]-i[f.n[v]],r[f.n[v+p]]-r[f.n[v]]),v+=p;let d=i[f.n[v]]-a,_=r[f.n[v]]-l,M=Math.hypot(d,_)||1;M<5||h.push({w:f,k:u,s:p,dx:d/M,dz:_/M,yaw:Math.atan2(d,_)})}for(let f of h){let u=f.w.nm;if(!(!n.names[u][0]||this.near(u,a,l,34,"p")))e:for(let p of[c/2+3,c/2+6,c/2+10])for(let g of[1,-1])for(let v of[1,1.9,2.8]){let m=g*(f.w.w/2+v),d=a+f.dx*p-f.dz*m,_=l+f.dz*p+f.dx*m;if(this.spot(d,_)&&this.spot(d+.3,_)&&this.spot(d,_+.3)){this.push({ty:"p",nm:u,x:d,z:_,yaw:f.yaw+Math.PI/2,ax:[f.dx,f.dz]});break e}}}for(let f of h){if(f.w.c>6||f.w.w<7||f.w.one&&f.s>0)continue;let u=xt(f.yaw+Math.PI);if(this.items.some(b=>b.ty==="b"&&Math.hypot(b.x-a,b.z-l)<75&&Math.abs(xt(b.hd-u))<.8))continue;let p=(b,S)=>{let y=null;for(let x of h){if(x===f||x.w.one&&x.s<0)continue;let w=xt(x.yaw-u);w>b&&w<S&&n.names[x.w.nm][0]&&(!y||x.w.c<y.w.c)&&(y=x)}return y&&y.w.nm},g=p(-.6,.6),v=p(.6,2.5),m=p(-2.5,-.6);if(v===null&&m===null||!(v??m??0)||[v,m].every(b=>b===null||b===f.w.nm))continue;let d=42,_=-Math.cos(u),M=Math.sin(u);e:for(let b of[d,34,52,26])for(let S of[1,1.8,2.6]){let y=n.nearest(a+f.dx*b,l+f.dz*b,C=>C===f.w||C.nm===f.w.nm,1);if(!y||y.d>7)continue;let x=y.w.w/2+S,w=y.x+_*x,R=y.z+M*x;if(this.spot(w,R)){this.push({ty:"b",nm:f.w.nm,x:w,z:R,hd:u,yaw:u+Math.PI,f:g??f.w.nm,l:v,r:m,ends:g===null});break e}}}}drawPlate(e,t){let n=this.c,i=e%Jn*Mn,r=Math.floor(e/Jn)*Gn,[a,l]=this.g.names[t.nm],o=Gn*.635;n.save(),n.beginPath(),n.rect(i,r,Mn,Gn),n.clip(),n.fillStyle="#eef0f0",n.fillRect(i,r,Mn,Gn),n.fillStyle="#1766b4",n.fillRect(i+5,r+5,Mn-10,o-5);let c=Math.cos(t.yaw),h=-Math.sin(t.yaw),f=Math.abs(h)>Math.abs(c),u=f?h<0?"N":"S":c>0?"E":"W",p={N:"S",S:"N",E:"W",W:"E"}[u];n.textAlign="center",n.textBaseline="middle",n.fillStyle="#fff",n.font=`600 38px ${cf}`,n.fillText(mm[p],i+38,r+o*.53),n.fillText(mm[u],i+Mn-38,r+o*.53);let g=a.length,v=Math.min(84,372/g*.97);n.font=`600 ${v}px ${cf}`;let m=Math.min(v*1.12,384/g);[...a].forEach((_,M)=>n.fillText(_,i+Mn/2+(M-(g-1)/2)*m,r+o*.54)),n.fillStyle="#17191b",n.font=`500 31px ${hf}`,n.fillText(p,i+38,r+o+(Gn-o)*.5),n.fillText(u,i+Mn-38,r+o+(Gn-o)*.5);let d=pm(l||"");v=31;do n.font=`500 ${v}px ${hf}`;while(n.measureText(d).width>372&&--v>14);n.fillText(d,i+Mn/2,r+o+(Gn-o)*.5),n.restore()}drawBoard(e,t){let n=this.c,i=e%Jn*Mn,r=5*Gn+Math.floor(e/Jn)*Ms,a=this.g.names;n.save(),n.beginPath(),n.rect(i,r,Mn,Ms),n.clip(),n.fillStyle="#1b5fb0",n.fillRect(i,r,Mn,Ms),n.strokeStyle="#fff",n.lineWidth=5,n.beginPath(),n.roundRect(i+9,r+9,Mn-18,Ms-18,16),n.stroke(),n.fillStyle=n.strokeStyle="#fff",n.textAlign="center",n.textBaseline="middle";let l=i+Mn/2,o=r+196,c=(f,u,p,g,v)=>{let[m,d]=a[f],_=v;do n.font=`600 ${_}px ${cf}`;while(n.measureText(m).width>g&&--_>14);n.fillText(m,u,p);let M=pm(d||"").toUpperCase(),b=Math.round(_*.52);do n.font=`600 ${b}px ${hf}`;while(n.measureText(M).width>g&&--b>9);n.fillText(M,u,p+_*.5+b*.72)},h=(f,u,p)=>{n.save(),n.translate(u,p),n.rotate(f),n.beginPath(),n.moveTo(0,-25),n.lineTo(20,3),n.lineTo(7,0),n.lineTo(7,10),n.lineTo(-7,10),n.lineTo(-7,0),n.lineTo(-20,3),n.closePath(),n.fill(),n.restore()};n.fillRect(l-7,o-(t.ends?0:62),14,(t.ends?0:62)+72),t.l!==null&&(n.fillRect(l-46,o-7,46,14),h(-Math.PI/2,l-52,o),c(t.l,i+116,o-12,178,42)),t.r!==null&&(n.fillRect(l,o-7,46,14),h(Math.PI/2,l+52,o),c(t.r,i+Mn-116,o-12,178,42)),t.ends||(h(0,l,o-66),c(t.f,l,r+48,420,50)),n.restore()}update(e,t){if(this.t-=e,this.t>0)return;this.t=.4;let n=Math.floor(t.x/100),i=Math.floor(t.z/100),r=14;for(let l=0;l<=2&&r;l++)for(let o=-l;o<=l&&r;o++)for(let c=-l;c<=l&&r;c++){if(Math.max(Math.abs(o),Math.abs(c))!==l)continue;let h=this.cell.get(n+o+"_"+(i+c));if(h)for(let[f,u]of h)this.done.has(f)||!r||this.ground.kindAt(this.g.X[f],this.g.Z[f])<0||(this.done.add(f),r--,this.plan(f,u))}let a=!1;for(let[l,o,c]of[["p",this.plates,130],["b",this.boards,190]]){let h=this.items.filter(u=>u.ty===l).map(u=>[Math.hypot(u.x-t.x,u.z-t.z),u]).filter(u=>u[0]<c).sort((u,p)=>u[0]-p[0]).slice(0,o.length).map(u=>u[1]),f=this.slot[l];f.forEach((u,p)=>{u&&!h.includes(u)&&(f[p]=null,o[p].visible=!1)});for(let u of h){if(f.includes(u))continue;let p=f.indexOf(null);if(p<0)break;f[p]=u;let g=o[p];g.position.set(u.x,.13,u.z),g.rotation.y=u.yaw,g.visible=!0,l==="p"?this.drawPlate(p,u):this.drawBoard(p,u),a=!0}}a&&(this.tex.needsUpdate=!0)}push(e){this.items.push(e),this.onAdd?.(e)}};var Oc=class{constructor(){this.vol=.8}start(){if(this.c){this.c.resume();return}let e=this.c=new(window.AudioContext||window.webkitAudioContext);this.out=e.createGain(),this.out.gain.value=this.vol;let t=e.createDynamicsCompressor();this.out.connect(t).connect(e.destination);let n=e.sampleRate*4,i=e.createBuffer(2,n,e.sampleRate);for(let a=0;a<2;a++){let l=i.getChannelData(a),o=0;for(let c=0;c<n;c++){let h=Math.random()*2-1;o=o*.985+h*.06,l[c]=h*.35+o}for(let c=0;c<4e3;c++)l[c]=l[c]*c/4e3+l[n-4e3+c]*(1-c/4e3)}this.nb=i;let r=(a,l,o)=>{let c=e.createBufferSource();c.buffer=i,c.loop=!0,c.loopEnd=3.9;let h=e.createBiquadFilter();h.type=a,h.frequency.value=l,h.Q.value=o;let f=e.createGain();return f.gain.value=0,c.connect(h).connect(f).connect(this.out),c.start(0,Math.random()*3),{b:h,g:f.gain}};this.wind=r("bandpass",420,.5),this.tyre=r("bandpass",900,.7),this.city=r("lowpass",210,.3),this.wet=r("highpass",3200,.4),this.rain=r("bandpass",5200,.3),this.car=r("bandpass",320,.5),this.tk=0,this.chirp=3}click(e,t,n,i="square",r=0,a){let l=this.c,o=l.createOscillator(),c=l.createGain(),h=l.currentTime;o.type=i,o.frequency.setValueAtTime(e,h),a&&o.frequency.exponentialRampToValueAtTime(a,h+t),c.gain.setValueAtTime(n,h),c.gain.exponentialRampToValueAtTime(1e-4,h+t);let f=l.createStereoPanner();f.pan.value=r,o.connect(c).connect(f).connect(this.out),o.start(),o.stop(h+t)}thud(e,t=160){if(!this.c)return;let n=this.c,i=n.createBufferSource(),r=n.createBiquadFilter(),a=n.createGain(),l=n.currentTime;i.buffer=this.nb,r.type="lowpass",r.frequency.value=t*3,a.gain.setValueAtTime(e,l),a.gain.exponentialRampToValueAtTime(.001,l+.22),i.connect(r).connect(a).connect(this.out),i.start(0,Math.random()*3,.25),this.click(t,.14,e*.5,"sine",0,45)}bell(){if(this.c)for(let[e,t]of[[0,1],[.16,.8]])setTimeout(()=>{for(let[n,i]of[[2350,.1],[3920,.05],[5610,.03]])this.click(n,.9,i*t,"sine")},e*1e3)}ev(e,t=1){e==="kerb"&&this.thud(.3,130),e==="land"&&this.thud(qe(t*.09,.1,.6),95),e==="bump"&&this.thud(qe(t*.1,.1,.6),140),e==="crash"&&(this.thud(.9,80),setTimeout(()=>this.thud(.5,220),130)),e==="hop"&&this.thud(.12,260),e==="gate"&&(this.click(880,.35,.09,"sine"),setTimeout(()=>this.click(1320,.5,.09,"sine"),90)),e==="done"&&[660,880,1100,1320].forEach((n,i)=>setTimeout(()=>this.click(n,.8,.09,"sine"),i*130))}update(e,t){if(!this.c)return;let n=Math.abs(t.v),i=(a,l)=>a.setTargetAtTime(l,this.c.currentTime,.08),r=t.live?1:0;if(i(this.wind.g,r*qe((n-3)/16,0,1)**1.6*.55),this.wind.b.frequency.value=300+n*42,i(this.tyre.g,r*(t.air?0:qe(n/14,0,1)*(t.kind===1||t.kind===4?.16:.085))),this.tyre.b.frequency.value=420+n*70,i(this.city.g,t.night?.16:.2),i(this.wet.g,r*(t.night&&!t.air?qe(n/12,0,1)*.055:0)),i(this.rain.g,t.night?.018:0),i(this.car.g,qe(1-t.near/26,0,1)*.5*qe(t.nearV/9,.12,1)),this.car.b.frequency.value=240+t.nearV*30,r&&!t.pedal&&n>1.2&&!t.air&&(this.tk-=e*n*2.1,this.tk<=0&&(this.tk=1,this.click(3100+Math.random()*500,.012,.022))),!t.night&&(this.chirp-=e,this.chirp<0)){this.chirp=1.5+Math.random()*6;let a=Math.random()*1.6-.8,l=3300+Math.random()*1700,o=1+Math.random()*4|0;for(let c=0;c<o;c++)setTimeout(()=>this.c&&this.click(l,.07,.013,"sine",a,l*1.35),c*110)}}set(e){this.vol=e,this.out&&(this.out.gain.value=e)}};var gm={en:{ride:"Ride",routes:"Timed rides",map:"Map",settings:"Settings",controls:"Controls",back:"Back",sunrise:"Sunrise",night:"Rainy night",start:"Start point",loading:["Laying out the streets","Raising forty thousand buildings","Planting the plane trees","Letting the light in"],first:"The first visit downloads about 40 MB",resume:"Resume",quit:"Main menu",restart:"Restart",paused:"Paused",graphics:"Graphics",q:["Low","Medium","High","Ultra"],volume:"Sound",fov:"Field of view",shake:"Camera shake",lang:"Language",labels:"Street names",on:"On",off:"Off",auto:"Auto resolution",pedal:"Pedal",brake:"Brake, then reverse",steer:"Steer",sprint:"Sprint",hop:"Hold, let go to hop",look:"Look around",walk:"Get off and walk the bike, or get back on",cam:"Change camera",bell:"Ring the bell",reset:"Unstick: back to the last safe spot",time:"Switch sunrise and night",mapk:"Open the map",pause:"Pause",hint1:"to pedal",hint2:"to steer",mapHint:"Click any street to ride there",best:"Best",done:"Ride complete",newBest:"New best time",again:"Ride again",free:"Keep riding",credit:"Map data \xA9 OpenStreetMap contributors",touch:"Drag to look",gate:"Checkpoint",from:"Start here"},zh:{ride:"\u5F00\u59CB\u9A91\u884C",routes:"\u8BA1\u65F6\u8DEF\u7EBF",map:"\u5730\u56FE",settings:"\u8BBE\u7F6E",controls:"\u64CD\u4F5C",back:"\u8FD4\u56DE",sunrise:"\u65E5\u51FA",night:"\u96E8\u591C",start:"\u51FA\u53D1\u5730\u70B9",loading:["\u94FA\u5F00\u8857\u9053","\u7ACB\u8D77\u56DB\u4E07\u680B\u697C","\u79CD\u4E0B\u68A7\u6850","\u7B49\u7B2C\u4E00\u7F15\u5149"],first:"\u9996\u6B21\u8FDB\u5165\u7EA6\u9700\u4E0B\u8F7D 40 MB",resume:"\u7EE7\u7EED",quit:"\u4E3B\u83DC\u5355",restart:"\u91CD\u65B0\u5F00\u59CB",paused:"\u5DF2\u6682\u505C",graphics:"\u753B\u8D28",q:["\u4F4E","\u4E2D","\u9AD8","\u6781\u9AD8"],volume:"\u97F3\u91CF",fov:"\u89C6\u91CE",shake:"\u955C\u5934\u6643\u52A8",lang:"\u8BED\u8A00",labels:"\u8857\u9053\u540D\u79F0",on:"\u5F00",off:"\u5173",auto:"\u81EA\u52A8\u5206\u8FA8\u7387",pedal:"\u8E29\u8E0F",brake:"\u5239\u8F66\uFF0C\u505C\u4E0B\u540E\u5012\u9000",steer:"\u8F6C\u5411",sprint:"\u51B2\u523A",hop:"\u6309\u4F4F\uFF0C\u677E\u5F00\u8D77\u8DF3",look:"\u73AF\u987E",walk:"\u4E0B\u8F66\u63A8\u884C / \u4E0A\u8F66",cam:"\u5207\u6362\u89C6\u89D2",bell:"\u6309\u94C3",reset:"\u56DE\u5230\u4E0A\u4E00\u4E2A\u5B89\u5168\u70B9",time:"\u5207\u6362\u65E5\u51FA\u4E0E\u96E8\u591C",mapk:"\u6253\u5F00\u5730\u56FE",pause:"\u6682\u505C",hint1:"\u8E29\u8E0F",hint2:"\u8F6C\u5411",mapHint:"\u70B9\u51FB\u4EFB\u610F\u8857\u9053\u5373\u53EF\u524D\u5F80",best:"\u6700\u4F73",done:"\u9A91\u884C\u5B8C\u6210",newBest:"\u65B0\u7EAA\u5F55",again:"\u518D\u9A91\u4E00\u6B21",free:"\u81EA\u7531\u9A91\u884C",credit:"\u5730\u56FE\u6570\u636E \xA9 OpenStreetMap \u8D21\u732E\u8005",touch:"\u62D6\u52A8\u73AF\u987E",gate:"\u68C0\u67E5\u70B9",from:"\u4ECE\u8FD9\u91CC\u51FA\u53D1"}},ro=[{id:"bund",en:"The Bund",zh:"\u5916\u6EE9",p:[121.48655,31.2385],h:5},{id:"lujiazui",en:"Lujiazui",zh:"\u9646\u5BB6\u5634",p:[121.505,31.2372],h:300},{id:"nanjing",en:"Nanjing Road",zh:"\u5357\u4EAC\u8DEF\u6B65\u884C\u8857",p:[121.482,31.2401],h:75},{id:"wukang",en:"Wukang Road",zh:"\u6B66\u5EB7\u8DEF",p:[121.4361,31.2115],h:190},{id:"square",en:"People's Square",zh:"\u4EBA\u6C11\u5E7F\u573A",p:[121.4705,31.23],h:80},{id:"creek",en:"Suzhou Creek",zh:"\u82CF\u5DDE\u6CB3",p:[121.4777,31.2437],h:80},{id:"yuyuan",en:"Yu Garden",zh:"\u8C6B\u56ED",p:[121.491,31.2274],h:280},{id:"jingan",en:"Jing'an Temple",zh:"\u9759\u5B89\u5BFA",p:[121.4449,31.2268],h:60},{id:"hengshan",en:"Hengshan Road",zh:"\u8861\u5C71\u8DEF",p:[121.4373,31.2001],h:40}],ao=[{id:"bund",en:"Bund Dawn Run",zh:"\u5916\u6EE9\u6668\u9A91",d:{en:"Down the waterfront, over Garden Bridge and along the creek",zh:"\u6CBF\u6C5F\u800C\u884C\uFF0C\u8FC7\u5916\u767D\u6E21\u6865\uFF0C\u6CBF\u82CF\u5DDE\u6CB3\u897F\u53BB"},p:[[121.4884,31.2338],[121.48655,31.2385],[121.4859,31.2453],[121.4777,31.2437],[121.4719,31.2437]]},{id:"plane",en:"Plane Tree Loop",zh:"\u68A7\u6850\u73AF\u7EBF",d:{en:"Wukang, Anfu, Changle and Hengshan roads under the leaves",zh:"\u6B66\u5EB7\u8DEF\u3001\u5B89\u798F\u8DEF\u3001\u957F\u4E50\u8DEF\u3001\u8861\u5C71\u8DEF\uFF0C\u4E00\u8DEF\u6D53\u836B"},p:[[121.4345,31.2052],[121.4362,31.213],[121.448,31.2165],[121.456,31.214],[121.45,31.2075],[121.4405,31.2035]]},{id:"cross",en:"East to West",zh:"\u4E1C\u897F\u7A7F\u57CE",d:{en:"From Nanjing Road across town to Jing'an and Zhongshan Park",zh:"\u5357\u4EAC\u8DEF\u51FA\u53D1\uFF0C\u7ECF\u9759\u5B89\u76F4\u5230\u4E2D\u5C71\u516C\u56ED"},p:[[121.4839,31.2406],[121.4722,31.2337],[121.4623,31.2328],[121.4449,31.2268],[121.4382,31.2251],[121.426,31.2205]]},{id:"pudong",en:"Under the Towers",zh:"\u9AD8\u697C\u4E4B\u4E0B",d:{en:"Century Avenue, Lujiazui and the Pudong riverside",zh:"\u4E16\u7EAA\u5927\u9053\u3001\u9646\u5BB6\u5634\u4E0E\u6EE8\u6C5F"},p:[[121.522,31.229],[121.508,31.236],[121.499,31.24],[121.503,31.245],[121.512,31.247]]}];var Yt=s=>document.querySelector(s),Vn=new URLSearchParams(location.search),qc=Vn.has("touch")||matchMedia("(pointer:coarse)").matches;qc&&document.body.classList.add("tch");var fo={get(s,e){try{return JSON.parse(localStorage.getItem("shr."+s))??e}catch{return e}},set(s,e){try{localStorage.setItem("shr."+s,JSON.stringify(e))}catch{}}},eM=[{pr:.8,msaa:0,ao:!1,sh:1024,treeFar:330,tree0:14,tree1:48,cars:18,peds:12,pedLod:7,mirror:.25,R:750},{pr:1,msaa:2,ao:!0,sh:1536,treeFar:480,tree0:24,tree1:70,cars:28,peds:24,pedLod:14,mirror:.4,R:950},{pr:1.25,msaa:4,ao:!0,sh:2048,treeFar:640,tree0:36,tree1:90,cars:40,peds:40,pedLod:22,mirror:.5,R:1150},{pr:2,msaa:4,ao:!0,sh:3072,treeFar:800,tree0:52,tree1:125,cars:56,peds:60,pedLod:34,mirror:.7,R:1250}],ke=fo.get("opt",{q:qc?0:2,vol:.8,fov:64,shake:!0,lang:(navigator.language||"").startsWith("zh")?"zh":"en",labels:!0,auto:!0,mode:"day",place:"bund"});Vn.has("q")&&(ke.q=+Vn.get("q"));Vn.has("mode")&&(ke.mode=Vn.get("mode"));Vn.has("place")&&(ke.place=Vn.get("place"));Vn.has("lang")&&(ke.lang=Vn.get("lang"));var rs=eM[ke.q],xm=ke.q?8:4,Ee=s=>gm[ke.lang][s],as=()=>fo.set("opt",ke),wm=0,Xr=(s,e)=>{wm=s,Yt("#lb").style.width=s*100+"%",e!==void 0&&(Yt("#lm").textContent=Ee("loading")[e])},Js=Yt("#c"),Nt=new mc({canvas:Js,antialias:!1,powerPreference:"high-performance",stencil:!1});Nt.toneMapping=Yn;Nt.shadowMap.enabled=!0;Nt.shadowMap.type=ks;Nt.autoClear=!0;Nt.info.autoReset=!1;var qt=new $i;qt.fog=new ma(0,1,2);var Ct=new Ht(ke.fov,1,.12,14e3);Ct.layers.enable(1);qt.add(Ct);var Z={mode:"load",time:0,camMode:0,orbit:0,orbitP:0,lastLook:-9,shake:0,fov:ke.fov,fade:0,scale:1},Gc={solid:[],on:null,wet:!1},zi=new Oc;zi.vol=ke.vol;var ss={};async function Di(s,e,t={}){let n=await wc(e),i=new Wt(n);return i.flipY=!1,i.wrapS=i.wrapT=t.clamp?An:ri,i.colorSpace=t.srgb?Tt:$n,i.anisotropy=t.an??8,i.generateMipmaps=!t.nomip,i.minFilter=t.nomip?Mt:cn,i.needsUpdate=!0,ss[s]=i}async function Bc(s,e,t,n){let i=rs.pr<1?512:1024,r=new Uint8Array(i*i*4*e),a=new OffscreenCanvas(i,i),l=a.getContext("2d",{willReadFrequently:!0});await Promise.all([...Array(e)].map(async(c,h)=>{let f=await wc(`assets/tex/${s}${h}_${t}.webp`);l.drawImage(f,0,0,i,i),r.set(l.getImageData(0,0,i,i).data,i*i*4*h),f.close()}));let o=new Us(r,i,i,e);return o.format=an,o.colorSpace=n?Tt:$n,o.wrapS=o.wrapT=ri,o.minFilter=cn,o.magFilter=Mt,o.generateMipmaps=!0,o.anisotropy=8,o.needsUpdate=!0,o}var Tm=new vc,uf=s=>Tm.loadAsync(Zp(s)),zc,Wc,Ze,di,nn,Kr,js,Am,Xc,xf,po,Yc,Zs,le,Ss,mo,Yr,Vc,$c;async function tM(){Xr(.03,0),Yt("#lf").textContent=Ee("first"),Ze=await Ys("data/meta.json");let s=new Worker(Mc+"cityworker.js?v="+bc),e=new Promise((E,I)=>{s.onmessage=N=>{E(N.data),s.terminate()},s.onerror=I});s.postMessage({url:Mc+"data/buildings.bin?v="+bc,meta:Ze});let t=[],n=(E,I)=>(t.push(E.then(N=>(Xr(Math.min(.9,wm+I)),N))),E),i=[n(Bc("g",8,"c",!0),.06),n(Bc("g",8,"n",!1),.06),n(Bc("w",12,"c",!0),.06),n(Bc("w",12,"n",!1),.06),n(lm(Ze),.06),n(Bn("data/strips.bin",!0),.02),n(Bn("assets/rider.bin",!0).then(E=>Tm.parseAsync(E,"")),.06),n(uf("assets/bike.glb"),.03),n(uf("assets/cars.glb"),.05),n(uf("assets/props.glb"),.05)];n(Di("vis","data/sky.webp",{nomip:!0,clamp:!0,an:1}),.03),n(Di("sign","assets/tex/signs.webp",{an:8}),.02),n(Di("sky_day","assets/sky_day.webp",{nomip:!0,an:1}),.02),n(Di("sky_night","assets/sky_night.webp",{nomip:!0,an:1}),.01),n(Di("vsign","assets/tex/vsigns.webp",{srgb:!0,clamp:!0}),.01),n(Di("bark","assets/tex/bark_c.webp",{srgb:!0}),.01),n(Di("leafPlane","assets/tex/leaf_plane.webp",{srgb:!0}),.01),n(Di("leafCamphor","assets/tex/leaf_camphor.webp",{srgb:!0}),.01);for(let E=0;E<xm;E++)n(Di("p"+E+"c",`assets/p${E}_c.webp`,{srgb:!0,clamp:!0}),.008),n(Di("p"+E+"n",`assets/p${E}_n.webp`,{clamp:!0}),.004);let r=n(wc("assets/map.webp"),.02),a=n(Ys("assets/riderclips.json"),.01),[l,o,c,h,f,u,p,g,v,m]=await Promise.all(i);await Promise.all(t),di=f,Yr=await r,zc=await a;for(let E of["sky_day","sky_night"])ss[E].wrapT=An;ss.vis.flipY=!1,Ke.tVis.value=ss.vis,Ke.uVis.value.set(Ze.x0,-Ze.y1,1/(Ze.x1-Ze.x0),1/(Ze.y1-Ze.y0)),Xr(.7,1);let d=await e,_=Jp(c,h,ss.sign);for(let E of d.chunks){let I=new ht;I.setAttribute("position",new je(E.p,3)),I.setAttribute("normal",new je(E.n,4,!0)),I.setAttribute("aWall",new je(E.w,4)),I.setAttribute("aSt",new je(E.s,4)),I.setIndex(new je(E.i,1)),I.computeBoundingSphere();let N=new $e(I,_);N.castShadow=N.receiveShadow=!0,N.matrixAutoUpdate=!1,qt.add(N)}$c=d,Vc=new Map;for(let E=0;E<d.shops.length;E+=6){let I=Math.floor(d.shops[E]/80)+"_"+Math.floor(d.shops[E+1]/80),N=Vc.get(I);N||Vc.set(I,N=[]),N.push(E)}let M=jp(l,o),b=Qp();nn=new Tc(qt,Ze,M,b),nn.R=rs.R,Kr=tm(u,Ze,M,b,qt),am(qt,Ze,_,d.lm);let S=new $e(new ci(Ze.x1-Ze.x0,Ze.y1-Ze.y0),em());S.rotation.x=-Math.PI/2,S.position.set((Ze.x0+Ze.x1)/2,-2.4,-(Ze.y0+Ze.y1)/2),S.layers.set(1),S.receiveShadow=!0,qt.add(S);let y=(Ze.x0+Ze.x1)/2,x=-(Ze.y0+Ze.y1)/2,w=Ze.x1-Ze.x0,R=Ze.y1-Ze.y0,C=at(new dt({color:4868422,roughness:1}));for(let[E,I,N,U]of[[3e4,12e3,y,x-R/2-6e3],[3e4,12e3,y,x+R/2+6e3],[12e3,R,y-w/2-6e3,x],[12e3,R,y+w/2+6e3,x]]){let k=new $e(new ci(E,I),C);k.rotation.x=-Math.PI/2,k.position.set(N,-.05,U),k.layers.set(1),qt.add(k)}Xr(.8,2);let L=await im(ss);m.scene.traverse(E=>{if(!E.isMesh)return;let I=E.material;if(I.userData.l)return;I.userData.l=1,I.envMapIntensity=1;let N=I.name,U={sigred:2,sigamber:1,siggreen:0}[N];U!==void 0?(I.color.multiplyScalar(.12),at(I,k=>{k.vertexShader=k.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;varying float vOn;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float ns=step(.707,abs(instanceMatrix[0].z));float cy=mod(uTime+(1.-ns)*22.,44.);float ph=cy<18.?0.:cy<21.?1.:2.;vOn=1.-step(.5,abs(ph-`+U.toFixed(1)+"));"),k.fragmentShader=k.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
varying float vOn;`).replace("#include <emissivemap_fragment>",`totalEmissiveRadiance+=vec3(${[[".05,1.,.42"],["1.,.55,.05"],["1.,.07,.03"]][U]})*vOn*(5.+5.*uNight);`)},"sg"+U)):N==="lampglass"?at(I,k=>{k.fragmentShader=k.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=vec3(1.,.74,.44)*14.*uNight;")},"lg"):N==="paint"?(I.color.setRGB(1,1,1),at(I,k=>{k.vertexShader=k.vertexShader.replace("#include <common>",`#include <common>
varying float vH;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vH=fract(sin(dot(floor(instanceMatrix[3].xz/9.),vec2(12.98,78.23)))*43758.5);`),k.fragmentShader=k.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
varying float vH;`).replace("#include <color_fragment>","diffuseColor.rgb=vH<.4?vec3(.02,.22,.52):vH<.75?vec3(.78,.50,.02):vec3(.02,.48,.42);")},"sb")):at(I)}),js=new Ac(qt,L,m.scene,rs),js.signs=new Rc(qt,ss.vsign,d.shops),Am=new Ec,Ss=new Uc(qt,v.scene,di,rs),mo=new io(qt,await io.load(ss,xm),di,rs,Gc),Wc=new Fc(qt,di,nn),Xr(.92,3),xf=new Cc(qt,[13,75,420],rs.sh),Xc=await rm(Nt,ss),qt.add(Xc.dome),po=new Ic(Nt,rs),Yc=new Pc(rs),Zs=new Nc(qt,p,g),Zs.setClips(zc);for(let E of Kr.cols)ja(nn.extra,[E[0],E[1],0,0,E[2]]);for(let[E,I]of[[1,36],[2,45],[3,38],[4,29]]){let N=Ze.marks[E];N&&ja(nn.extra,[N[0],-N[1],0,0,I])}Wc.onAdd=E=>ja(nn.extra,[E.x,E.z,0,0,E.ty==="p"?.06:.16]),Object.assign(Gc,{blocked:(E,I)=>{let N=!1,U=()=>{N=!0};return vm(E,I,.3,U),nn.solids(E,I,.25,U),N},cross:(E,I,N,U)=>Em(E,I,N,U)<1,stride:zc.walk.stride,getupTime:zc.getup.q.length/30/1.12,decks:Kr,ground:nn,walls:vm,movers:(E,I)=>Ss.cars.filter(N=>Math.abs(N.x-E)<9&&Math.abs(N.z-I)<9),on:(E,I)=>{zi.ev(E,I),E==="crash"&&(Z.shake=1),(E==="bump"||E==="land")&&(Z.shake=Math.max(Z.shake,qe((I||2)*.08,0,.6)))}}),le=new Dc(Gc),go(),xo(ke.mode),vo(ke.place),addEventListener("resize",go),await vf(),Xr(1),document.body.className=document.body.className.replace("boot",""),Yt("#load").classList.add("gone"),setTimeout(()=>Yt("#load").remove(),1500),Oi(),Z.fade=1,pf=performance.now(),Vn.has("play")&&_o(),Lm()}var vf=async()=>{let s=performance.now();for(nn.update(le.x,le.z);nn.pending(le.x,le.z,420)&&performance.now()-s<25e3;)nn.update(le.x,le.z),await new Promise(e=>setTimeout(e,40));le.place(le.x,le.z,le.yaw,Z.py),js.update(nn,le.x,le.z,le.yaw,Kr,!0)};function vm(s,e,t,n){let i=$c,r=Math.floor((s-i.X0)/i.GS),a=Math.floor((e-i.Z0)/i.GS);if(r<0||a<0||r>=i.gx||a>=i.gz)return;let l=r+a*i.gx,o=i.seg;for(let c=i.start[l];c<i.start[l+1];c++){let h=i.idx[c],f=o[h+2]-o[h],u=o[h+3]-o[h+1],p=qe(((s-o[h])*f+(e-o[h+1])*u)/(f*f+u*u||1),0,1),g=s-o[h]-f*p,v=e-o[h+1]-u*p,m=Math.hypot(g,v);if(m<t){let d=Math.hypot(f,u)||1,_=-u/d,M=f/d;g*_+v*M<0&&m>.001?n(_,M,t+m>.8?.8:t+m):m>.001?n(g/m,v/m,t-m):n(_,M,t)}}}function Em(s,e,t,n){let i=$c,r=i.seg,a=1,l=Math.ceil(Math.hypot(t-s,n-e)/6)+1,o=new Set;for(let c=0;c<=l;c++){let h=un(s,t,c/l),f=un(e,n,c/l),u=Math.floor((h-i.X0)/i.GS)+Math.floor((f-i.Z0)/i.GS)*i.gx;if(!(o.has(u)||u<0||u>=i.gx*i.gz)){o.add(u);for(let p=i.start[u];p<i.start[u+1];p++){let g=i.idx[p],v=r[g],m=r[g+1],d=r[g+2]-v,_=r[g+3]-m,M=t-s,b=n-e,S=M*_-b*d;if(Math.abs(S)<1e-6)continue;let y=((v-s)*_-(m-e)*d)/S,x=((v-s)*b-(m-e)*M)/S;y>0&&y<a&&x>=0&&x<=1&&(a=y)}}}return a}function go(){let s=innerWidth,e=innerHeight;Ct.aspect=s/e,Ct.updateProjectionMatrix(),Nt.setPixelRatio(1);let t=Math.min(devicePixelRatio||1,rs.pr)*Z.scale,n=Math.max(320,Math.round(s*t)),i=Math.max(200,Math.round(e*t));Nt.setSize(n,i,!1),po.size(n,i),Yc.size(n,i)}var Rm;function xo(s){Rm=Xc.apply(s,qt,xf.lights,Nt),ke.mode=s,as(),Gc.wet=s==="night",Nt.shadowMap.enabled=!0,Z.force=3,Kp()}var Kc=(s,e)=>[(s-Ze.lon0)*Ze.kx,-(e-Ze.lat0)*Ze.ky];function Zc(s,e,t,n=11){let i=di.nearest(s,e,c=>c.c>=2&&c.c<=n,6);if(!i)return;let r=i.yaw;t!==void 0&&Math.abs(xt(r-t))>Math.PI/2&&(r=xt(r+Math.PI));let a=i.w.c>=9?0:(i.w.one,i.w.w/2-1.6),l=-Math.cos(r),o=Math.sin(r);Z.py=i.h,le.place(i.x+l*a,i.z+o*a,r,i.h),Z.orbit=0,Z.camSnap=!0,Z.force=3,js.last[0]=1e9,Ss.cars.length=0,Ss.boot=0,mo.list.length=0,mo.boot=0}function vo(s){let e=ro.find(i=>i.id===s)||ro[0];ke.place=e.id;let[t,n]=Kc(...e.p);Zc(t,n,Math.PI-e.h*Math.PI/180)}var pi=async s=>{Z.fadeT=0,await new Promise(e=>setTimeout(e,330)),s(),nn.update(le.x,le.z),await vf(),Z.fadeT=1},Rn={},Fi={pedal:0,brake:0,steer:0,sprint:!1,jump:!1},bs={},Ui=(s,...e)=>e.includes(s.code);addEventListener("keydown",s=>{s.repeat&&!Ui(s,"Space")||(Rn[s.code]=1,Z.mode==="play"?(Ui(s,"Escape","KeyP")&&jr(),Ui(s,"KeyC")&&(Z.camMode=(Z.camMode+1)%4,Z.camSnap=!0),Ui(s,"KeyF")&&le.toggleWalk(),Ui(s,"KeyB")&&zi.bell(),Ui(s,"KeyR")&&(le.respawn(),Z.camSnap=!0),Ui(s,"KeyT")&&pi(()=>xo(ke.mode==="day"?"night":"day")),Ui(s,"KeyM")&&Mf("play"),Ui(s,"Space","ArrowUp","ArrowDown")&&s.preventDefault()):Ui(s,"Escape")&&(Z.mode==="pause"?Bi():Z.back&&Z.back()))});addEventListener("keyup",s=>{Rn[s.code]=0});addEventListener("blur",()=>{for(let s in Rn)Rn[s]=0;Z.mode==="play"&&!Vn.has("play")&&jr()});var os=null;Js.addEventListener("pointerdown",s=>{Z.mode==="play"&&(os=[s.clientX,s.clientY,s.pointerId],Js.setPointerCapture(s.pointerId))});Js.addEventListener("pointermove",s=>{os&&os[2]===s.pointerId&&(Z.orbit=xt(Z.orbit-(s.clientX-os[0])*.005),Z.orbitP=qe(Z.orbitP+(s.clientY-os[1])*.003,-.35,.9),os[0]=s.clientX,os[1]=s.clientY,Z.lastLook=Z.time)});var Cm=()=>{os=null};Js.addEventListener("pointerup",Cm);Js.addEventListener("pointercancel",Cm);{let s=Yt("#tl"),e=null;s.addEventListener("pointerdown",t=>{e=t.clientX,s.setPointerCapture(t.pointerId)}),s.addEventListener("pointermove",t=>{e!==null&&(bs.steer=qe((t.clientX-e)/64,-1,1))});for(let t of["pointerup","pointercancel"])s.addEventListener(t,()=>{e=null,bs.steer=0});document.querySelectorAll("#tr button").forEach(t=>{t.addEventListener("pointerdown",n=>{n.preventDefault(),bs[t.dataset.k]=1});for(let n of["pointerup","pointercancel","pointerleave"])t.addEventListener(n,()=>{bs[t.dataset.k]=0});t.dataset.k==="walk"&&t.addEventListener("click",()=>le.toggleWalk())}),Yt("#tp").addEventListener("click",()=>jr())}var _m=[];function nM(){let s=[...navigator.getGamepads?.()||[]].find(Boolean),e=s?.axes||[],t=i=>s?.buttons[i]?.value||0,n=Math.abs(e[0]||0)>.12?e[0]:0;if(Fi.pedal=Math.max(Rn.KeyW||Rn.ArrowUp?1:0,t(7),bs.pedal||0),Fi.brake=Math.max(Rn.KeyS||Rn.ArrowDown?1:0,t(6),bs.brake||0),Fi.steer=qe((Rn.KeyD||Rn.ArrowRight?1:0)-(Rn.KeyA||Rn.ArrowLeft?1:0)+n+(bs.steer||0),-1,1),Fi.sprint=!!(Rn.ShiftLeft||Rn.ShiftRight||t(1)>.5),Fi.jump=!!(Rn.Space||t(0)>.5||bs.jump),s){(Math.abs(e[2]||0)>.15||Math.abs(e[3]||0)>.15)&&(Z.orbit=xt(Z.orbit-e[2]*.05),Z.orbitP=qe(Z.orbitP+e[3]*.03,-.35,.9),Z.lastLook=Z.time);let i=r=>t(r)>.5&&!_m[r];i(9)&&(Z.mode==="play"?jr():Z.mode==="pause"&&Bi()),i(3)&&(Z.camMode=(Z.camMode+1)%4,Z.camSnap=!0),i(2)&&zi.bell(),(i(13)||i(1)&&Math.abs(le.v)<.6)&&le.toggleWalk(),i(8)&&(le.respawn(),Z.camSnap=!0),_m=s.buttons.map(r=>r.value>.5)}Vn.has("auto")&&(Fi.pedal=1)}var $r=Yt("#ui"),ls=s=>{document.body.classList.remove("menu","panel","play"),s&&document.body.classList.add(...s.split(" "))},er=(s,e={})=>{$r.innerHTML=s,$r.scrollTop=0,$r.querySelectorAll("[data-a]").forEach(n=>n.addEventListener("click",()=>e[n.dataset.a](n.dataset.v,n)));let t=$r.querySelector(".go,.back");t&&!qc&&t.focus({preventScroll:!0})},Jr=s=>s[ke.lang],Hc=s=>`${Math.floor(s/60)}:${(s%60).toFixed(1).padStart(4,"0")}`;function Oi(){Z.mode="menu",Z.back=null,yf(),ls("menu"),Z.camMode=0,er(`<div class="home"><h1>SHANGHAI RIDE</h1><h2>\u9A91\u884C\u4E0A\u6D77</h2><div class="pick seg">${["day","night"].map(s=>`<button data-a="mode" data-v="${s}" class="${ke.mode===s?"on":""}">${Ee(s==="day"?"sunrise":"night")}</button>`).join("")}</div><div class="places seg" role="group" aria-label="${Ee("start")}">${ro.map(s=>`<button data-a="place" data-v="${s.id}" class="${ke.place===s.id?"on":""}">${Jr(s)}</button>`).join("")}</div><nav><button class="go" data-a="ride">${Ee("ride")}</button><button data-a="routes">${Ee("routes")}</button><button data-a="map">${Ee("map")}</button><button data-a="settings">${Ee("settings")}</button><button data-a="controls">${Ee("controls")}</button></nav></div><div class="cred">${Ee("credit")}</div>`,{ride:_o,routes:()=>iM(Oi),map:()=>Mf("menu"),settings:()=>_f(Oi),controls:()=>Im(Oi),mode:s=>s!==ke.mode&&pi(()=>{xo(s),Oi()}),place:s=>pi(()=>{vo(s),as(),Oi()})})}function _o(){zi.start(),zi.set(ke.vol),Z.mode="play",ls("play"),$r.innerHTML="",Js.focus(),Z.orbit=0,Z.orbitP=0,Z.camSnap=Vn.has("play"),Z.hinted||(Z.hinted=1,sM(qc?Ee("touch"):`<kbd>W</kbd> ${Ee("hint1")} &nbsp; <kbd>A</kbd><kbd>D</kbd> ${Ee("hint2")}`,7))}function Bi(){Z.mode="play",ls("play"),$r.innerHTML=""}function jr(){Z.mode="pause",Z.back=Bi,ls("menu panel"),er(`<div class="home"><h3 style="font-size:46px;margin-bottom:22px">${Ee("paused")}</h3><nav><button class="go" data-a="go">${Ee("resume")}</button>${St?`<button data-a="re">${Ee("restart")}</button>`:""}<button data-a="map">${Ee("map")}</button><button data-a="tm">${Ee(ke.mode==="day"?"night":"sunrise")}</button><button data-a="set">${Ee("settings")}</button><button data-a="ctl">${Ee("controls")}</button><button data-a="quit">${Ee("quit")}</button></nav></div>`,{go:Bi,re:()=>{let s=St.r;Bi(),pi(()=>Jc(s))},map:()=>Mf("play"),tm:()=>{Bi(),pi(()=>xo(ke.mode==="day"?"night":"day"))},set:()=>_f(jr),ctl:()=>Im(jr),quit:()=>{pi(()=>{vo(ke.place),Oi()})}})}function Im(s){Z.mode="panel",Z.back=s,ls("menu panel");let e=(t,n)=>`<div><span>${t.map(i=>`<kbd>${i}</kbd>`).join("")}</span><span>${n}</span></div>`;er(`<div class="panel_"><h3>${Ee("controls")}</h3><div class="keys">${e(["W","\u2191"],Ee("pedal"))}${e(["S","\u2193"],Ee("brake"))}${e(["A","D"],Ee("steer"))}${e(["Shift"],Ee("sprint"))}${e(["Space"],Ee("hop"))}${e(["Mouse"],Ee("look"))}${e(["F"],Ee("walk"))}${e(["C"],Ee("cam"))}${e(["B"],Ee("bell"))}${e(["M"],Ee("mapk"))}${e(["T"],Ee("time"))}${e(["R"],Ee("reset"))}${e(["Esc"],Ee("pause"))}</div><button class="back" data-a="b">${Ee("back")}</button></div>`,{b:s})}function _f(s){Z.mode="panel",Z.back=s,ls("menu panel");let e=(r,a,l)=>`<span class="seg">${a.map(([o,c])=>`<button data-a="${r}" data-v="${o}" class="${String(l)===String(o)?"on":""}">${c}</button>`).join("")}</span>`,t=(r,a)=>`<div class="row"><span>${r}</span>${a}</div>`,n=()=>_f(s),i=[[!0,Ee("on")],[!1,Ee("off")]];er(`<div class="panel_"><h3>${Ee("settings")}</h3>${t(Ee("graphics"),e("q",Ee("q").map((r,a)=>[a,r]),ke.q))}${t(Ee("auto"),e("auto",i,ke.auto))}${t(Ee("volume"),`<input type="range" id="sv" min="0" max="1" step=".05" value="${ke.vol}" aria-label="${Ee("volume")}">`)}${t(Ee("fov"),`<input type="range" id="sf" min="50" max="90" step="1" value="${ke.fov}" aria-label="${Ee("fov")}">`)}${t(Ee("shake"),e("shake",i,ke.shake))}${t(Ee("labels"),e("labels",i,ke.labels))}${t(Ee("lang"),e("lang",[["en","English"],["zh","\u4E2D\u6587"]],ke.lang))}<button class="back" data-a="b">${Ee("back")}</button></div>`,{b:s,q:r=>{+r!==ke.q&&(ke.q=+r,as(),location.reload())},auto:r=>{ke.auto=r==="true",ke.auto||(Z.scale=1,go()),as(),n()},shake:r=>{ke.shake=r==="true",as(),n()},labels:r=>{ke.labels=r==="true",as(),n()},lang:r=>{ke.lang=r,document.documentElement.lang=r,as(),n()}}),Yt("#sv").oninput=r=>{ke.vol=+r.target.value,zi.set(ke.vol),as()},Yt("#sf").oninput=r=>{ke.fov=+r.target.value,as()}}function iM(s){Z.mode="panel",Z.back=s,ls("menu panel"),ao.forEach(t=>{if(!t.km){let n=di.route(t.p.map(r=>Kc(...r))),i=0;for(let r=1;r<n.length;r++)i+=Math.hypot(n[r][0]-n[r-1][0],n[r][2]-n[r-1][2]);t.path=n,t.km=i/1e3}});let e=fo.get("best",{});er(`<div class="panel_"><h3>${Ee("routes")}</h3><div class="rt">${ao.map((t,n)=>`<button data-a="go" data-v="${n}"><b>${Jr(t)}</b><span>${Jr(t.d)}</span><em>${t.km.toFixed(1)} km${e[t.id]?`<br>${Ee("best")} ${Hc(e[t.id])}`:""}</em></button>`).join("")}</div><button class="back" data-a="b">${Ee("back")}</button></div>`,{b:s,go:t=>pi(()=>{Jc(ao[t]),_o()})})}var ym,Mm;function sM(s,e){let t=Yt("#hint");t.innerHTML=s,t.classList.add("on"),clearTimeout(ym),ym=setTimeout(()=>t.classList.remove("on"),e*1e3)}function rM(s,e=1.6){let t=Yt("#toast");t.textContent=s,t.classList.add("on"),clearTimeout(Mm),Mm=setTimeout(()=>t.classList.remove("on"),e*1e3)}var St=null,Ks=new zt;{let s=new rn({transparent:!0,depthWrite:!1,side:Rt,blending:Ua,uniforms:{uTime:Ke.uTime},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform float uTime;void main(){float a=pow(1.-u.y,2.2)*(.75+.25*sin(u.x*80.+uTime*2.));gl_FragColor=vec4(vec3(1.,.55,.18)*a*1.1,1.);}"});Ks.add(new $e(new bt(6,6,7,48,1,!0).translate(0,3.5,0),s)),Ks.children[0].layers.set(1),Ks.visible=!1,qt.add(Ks)}function Jc(s){s.path||(s.path=di.route(s.p.map(a=>Kc(...a))));let e=s.path,t=[],n=0;for(let a=1;a<e.length;a++)n+=Math.hypot(e[a][0]-e[a-1][0],e[a][2]-e[a-1][2]),n>330&&a<e.length-3&&(t.push(e[a]),n=0);t.push(e[e.length-1]),St={r:s,path:e,cp:t,i:0,t:0,on:!1};let i=1;for(;i<e.length-1&&Math.hypot(e[i][0]-e[0][0],e[i][2]-e[0][2])<6;)i++;let r=Math.atan2(e[i][0]-e[0][0],e[i][2]-e[0][2]);Zc(un(e[0][0],e[i][0],.5),un(e[0][2],e[i][2],.5),r),le.yaw=r,Pm(),rM(Jr(s),2.6)}function Pm(){let s=St.cp[St.i];Ks.visible=!0,Ks.position.set(s[0],s[1],s[2])}function yf(){St=null,Ks.visible=!1,Yt("#timer").innerHTML=""}function aM(s){if(!St)return;!St.on&&le.v>.5&&(St.on=!0),St.on&&(St.t+=s);let e=St.cp[St.i],t=Math.hypot(e[0]-le.x,e[2]-le.z);if(Yt("#timer").innerHTML=`${Hc(St.t)}<small>${St.i+1} / ${St.cp.length} \xB7 ${t>950?(t/1e3).toFixed(1)+" km":Math.round(t/10)*10+" m"}</small>`,t<11)if(St.i++,St.i>=St.cp.length){zi.ev("done");let n=fo.get("best",{}),i=St.t,r=St.r,a=!n[r.id]||i<n[r.id];a&&(n[r.id]=i,fo.set("best",n));let l=n[r.id];yf(),Z.mode="panel",Z.back=Bi,ls("menu panel"),er(`<div class="home"><h3 style="font-size:46px">${Ee("done")}</h3><p style="font-size:30px;margin:8px 0 22px;font-variant-numeric:tabular-nums">${Hc(i)} <span style="font-size:19px;opacity:.85">${a?Ee("newBest"):Ee("best")+" "+Hc(l)}</span></p><nav><button class="go" data-a="a">${Ee("again")}</button><button data-a="f">${Ee("free")}</button><button data-a="q">${Ee("quit")}</button></nav></div>`,{a:()=>{Bi(),pi(()=>Jc(r))},f:Bi,q:()=>pi(()=>{vo(ke.place),Oi()})})}else zi.ev("gate"),Pm()}function Mf(s){let e=Z.mode;Z.mode="map",ls("panel menu");let t=()=>s==="play"?Bi():Oi();Z.back=t,er(`<canvas id="big"></canvas><div class="mtop"><b>${Ee("mapHint")}</b><button data-a="b">${Ee("back")}</button></div><div class="cred">${Ee("credit")}</div>`,{b:t});let n=Yt("#big"),i=n.getContext("2d"),r=Math.min(2,devicePixelRatio||1),a=n.width=innerWidth*r,l=n.height=innerHeight*r,o=Math.max(l/Yr.height,.62*r),c=(le.x-Ze.x0)/3,h=(le.z+Ze.y1)/3,f=()=>{i.fillStyle="#1a1d22",i.fillRect(0,0,a,l),i.imageSmoothingQuality="high",i.drawImage(Yr,a/2-c*o,l/2-h*o,Yr.width*o,Yr.height*o);let v=d=>a/2+((d-Ze.x0)/3-c)*o,m=d=>l/2+((d+Ze.y1)/3-h)*o;St&&(i.strokeStyle="#ffa647",i.lineWidth=4*r,i.lineJoin="round",i.beginPath(),St.path.forEach((d,_)=>_?i.lineTo(v(d[0]),m(d[2])):i.moveTo(v(d[0]),m(d[2]))),i.stroke()),i.font=`600 ${15*r}px UI,"PingFang SC","Microsoft YaHei",sans-serif`;for(let d of ro){let[_,M]=Kc(...d.p);i.fillStyle="#ffc27a",i.beginPath(),i.arc(v(_),m(M),4.5*r,0,7),i.fill(),i.lineWidth=4*r,i.strokeStyle="rgba(16,14,12,.85)",i.strokeText(Jr(d),v(_)+9*r,m(M)+5*r),i.fillStyle="#fff6e6",i.fillText(Jr(d),v(_)+9*r,m(M)+5*r)}i.save(),i.translate(v(le.x),m(le.z)),i.rotate(Math.PI-le.yaw),i.fillStyle="#ff5a2c",i.strokeStyle="#fff",i.lineWidth=2*r,i.beginPath(),i.moveTo(0,-12*r),i.lineTo(8*r,9*r),i.lineTo(0,4*r),i.lineTo(-8*r,9*r),i.closePath(),i.fill(),i.stroke(),i.restore()};f();let u=null,p=0,g=new Map;n.onpointerdown=v=>{g.set(v.pointerId,[v.clientX,v.clientY]),u=[v.clientX,v.clientY],g.size===1&&(p=0),n.setPointerCapture(v.pointerId)},n.onpointermove=v=>{if(!g.has(v.pointerId))return;let m=g.get(v.pointerId),d=[v.clientX,v.clientY];if(g.size===2){let _=[...g.keys()].find(y=>y!==v.pointerId),M=g.get(_),b=Math.hypot(m[0]-M[0],m[1]-M[1]),S=Math.hypot(d[0]-M[0],d[1]-M[1]);o=qe(o*S/(b||1),.2,7*r),p=99}else c-=(d[0]-m[0])*r/o,h-=(d[1]-m[1])*r/o,p+=Math.abs(d[0]-m[0])+Math.abs(d[1]-m[1]);g.set(v.pointerId,d),f()},n.onpointerup=v=>{if(g.delete(v.pointerId),p<6){let m=(v.clientX*r-a/2)/o+c,d=(v.clientY*r-l/2)/o+h;pi(()=>{yf(),Zc(m*3+Ze.x0,d*3-Ze.y1),_o()})}},n.onwheel=v=>{let m=Math.exp(-v.deltaY*.0013),d=(v.clientX*r-a/2)/o,_=(v.clientY*r-l/2)/o,M=qe(o*m,.2,7*r);c+=d-d*o/M,h+=_-_*o/M,o=M,f()}}var oM=Yt("#mini").getContext("2d");function lM(){let s=oM,e=360,t=3.1;s.save(),s.clearRect(0,0,e,e),s.beginPath(),s.arc(e/2,e/2,e/2,0,7),s.clip(),s.fillStyle="#1a1d22",s.fillRect(0,0,e,e),s.translate(e/2,e/2+40),s.rotate(le.yaw-Math.PI),s.scale(t,t);let n=(le.x-Ze.x0)/3,i=(le.z+Ze.y1)/3,r=88;s.drawImage(Yr,n-r,i-r,r*2,r*2,-r,-r,r*2,r*2),St&&(s.strokeStyle="#ffa647",s.lineWidth=2.6,s.lineJoin="round",s.beginPath(),St.path.forEach((a,l)=>{let o=(a[0]-le.x)/3,c=(a[2]-le.z)/3;l?s.lineTo(o,c):s.moveTo(o,c)}),s.stroke()),s.restore(),s.save(),s.translate(e/2,e/2+40),s.fillStyle="#ff5a2c",s.strokeStyle="#fff",s.lineWidth=3,s.beginPath(),s.moveTo(0,-17),s.lineTo(11,12),s.lineTo(0,6),s.lineTo(-11,12),s.closePath(),s.fill(),s.stroke(),s.restore()}var ff=0,bm="";function cM(s){if(ff-=s,ff>0)return;ff=.35;let e=Yt("#street");if(!ke.labels){e.style.opacity=0;return}let t=di.nearest(le.x,le.z,i=>di.names[i.nm][0],1,le.y),n=t&&t.d<22?di.names[t.w.nm]:null;n&&n[0]!==bm&&(bm=n[0],e.children[0].textContent=n[0],e.children[1].textContent=n[1]),e.style.opacity=n?1:0}var df=new B,kc=new B,fi=new B,oo=new B,lo=0,qr=4;function hM(s){let e=le,t=Z.camSnap;Z.camSnap=!1;let n=Z.mode!=="play"&&Z.mode!=="pause"&&!Z.ride,i=ke.fov;if(n||Z.mode==="menu"){let a=e.yaw+Math.PI-.38+Math.sin(Z.time*.07)*.14;fi.set(e.x+Math.sin(a)*4.3,e.y+1.35,e.z+Math.cos(a)*4.3);let l=Ct.aspect,o=l>1.1?1.5:0;oo.set(e.x+Math.sin(e.yaw)*2+Math.cos(a)*o,e.y+1.45+(l<1?-1.1:0),e.z+Math.cos(e.yaw)*2-Math.sin(a)*o),lo=e.yaw,i=50}else{Z.time-Z.lastLook>2.2&&!os&&e.v>1.2&&(Z.orbit=pt(Z.orbit,0,2.4,s),Z.orbitP=pt(Z.orbitP,0,2.4,s)),lo=t?e.yaw:xt(lo+xt(e.yaw-lo)*(1-Math.exp(-s*(2.6+Math.min(e.v,12)*.28))));let a=qe(e.v/15,0,1);if(Z.camMode===3&&e.mode==="ride"){let l=e.yaw+Z.orbit,o=1.6;Zs.B.head.getWorldPosition(fi),fi.y+=.13,fi.x+=Math.sin(e.yaw)*.05,fi.z+=Math.cos(e.yaw)*.05,oo.set(fi.x+Math.sin(l)*6,fi.y-1.75-Z.orbitP*6+e.pitch*4,fi.z+Math.cos(l)*6),i+=14}else{let[l,o,c]=[[3.9,1.72,1.32],[2.5,1.55,1.38],[7.2,3.3,1.2]][Z.camMode],h=lo+Math.PI+Z.orbit,f=l+a*.55,u=f*Em(e.x,e.z,e.x+Math.sin(h)*(f+.4),e.z+Math.cos(h)*(f+.4));u=Math.max(.9,Math.min(f,u-.25)),e.y>3&&(u=f),qr=t||u<qr?u:pt(qr,u,3,s);let p=Z.orbitP;fi.set(e.x+Math.sin(h)*qr*Math.cos(p),e.y+o+Math.sin(p)*qr,e.z+Math.cos(h)*qr*Math.cos(p));let g=2.6+a*3;oo.set(e.x+Math.sin(h+Math.PI)*g,e.y+c+.02*g-p*.5,e.z+Math.cos(h+Math.PI)*g),i+=a*a*13+(e.sprint?3:0)}}let r=Z.camMode===3&&!n&&e.mode==="ride"?1:1-Math.exp(-s*(n?3:16));if(t?(df.copy(fi),kc.copy(oo)):(df.lerp(fi,r),kc.lerp(oo,r)),Ct.position.copy(df),ke.shake&&!n){let a=Z.shake*.1+qe(e.v/18,0,1)**2*.006+e.bump*.1;Ct.position.x+=(Math.sin(Z.time*47)+Math.sin(Z.time*31))*.5*a,Ct.position.y+=Math.sin(Z.time*53)*a}Z.shake=pt(Z.shake,0,5,s),Ct.up.set(0,1,0),Z.free&&(Ct.position.set(...Z.free[0]),kc.set(...Z.free[1])),Ct.lookAt(kc),n||Ct.rotateZ(-e.lean*(Z.camMode===3?.35:.1)),Z.fov=t?i:pt(Z.fov,i,4,s),Math.abs(Ct.fov-Z.fov)>.01&&(Ct.fov=Z.fov,Ct.updateProjectionMatrix()),Ct.updateMatrixWorld()}function uM(s){if(!Ke.uNight.value)return;let e=js.lamps,t=Ke.uLocal.value.x,n=Ke.uLocal.value.y;for(let a=0;a<e.length;a+=4){let l=e[a+3];e[a+1]>1.5||s(e[a]+Math.sin(l)*2.4,e[a+2]+Math.cos(l)*2.4,14.5,0,3.3,2.2,1.22,0)}let i=Math.floor(le.x/80),r=Math.floor(le.z/80);for(let a=-2;a<=2;a++)for(let l=-2;l<=2;l++){let o=Vc.get(i+a+"_"+(r+l));if(o)for(let c of o){let h=$c.shops,u=h[c+5]*37%100/100,p=u<.55?[1.5,.92,.5]:u<.75?[1.1,1.15,1.2]:u<.85?[1.5,.28,.34]:u<.93?[.3,.75,1.4]:[.35,1.3,.75],g=1.15;s(h[c],h[c+1],h[c+4],Math.atan2(h[c+2],h[c+3]),p[0]*g,p[1]*g,p[2]*g,1)}}for(let a of Ss.lights){let l=Math.sin(a.yaw),o=Math.cos(a.yaw);s(a.x+l*a.hl,a.z+o*a.hl,0,a.yaw,2.6,2.4,2.1,2);let c=a.brk?1.5:.5;s(a.x-l*(a.hl+.8),a.z-o*(a.hl+.8),3.4,0,c,c*.05,c*.03,0)}s(le.x+Math.sin(le.yaw)*.4,le.z+Math.cos(le.yaw)*.4,0,le.yaw-le.steer*.5,1.7,1.6,1.4,2)}var pf=0,uo=16,co=0,Qs=0,ho=!1,Zr=new B,Sm=new B;function mf(s){Z.time+=s,Ke.uTime.value=Z.time,nM();let e=Z.mode==="play";if(e){let r=s;for(;r>0;){let a=Math.min(r,.011111111111111112);le.step(a,Fi),r-=a}aM(s)}else Z.mode==="menu"&&(le.v=0);Zs.pose(s,{b:le,x:le.x,y:le.y,z:le.z,yaw:le.yaw,v:e?le.v:0,lean:le.lean,steer:le.steer,pitch:le.pitch,pedal:e&&Fi.pedal>.05&&le.mode==="ride"&&!le.air,sprint:le.sprint,air:le.air,hop:le.hop,bump:le.bump,tuck:le.tuck,look:Z.mode==="menu"?.25*Math.sin(Z.time*.3):qe(Z.orbit,-1,1)*.3}),Zs.root.visible=!0,Z.mode!=="pause"&&(Ss.update(s,le,Ct.position,Z.time),mo.update(s,le,Ct.position,Z.time)),hM(s);let t=Zs.B.head;Z.camMode===3&&e&&le.mode==="ride"?t.scale.setScalar(.001):t.scale.setScalar(1),Qs%6===0&&nn.update(le.x,le.z),Ct.getWorldDirection(Zr),js.update(nn,le.x,le.z,Math.atan2(Zr.x,Zr.z),Kr),Wc.update(s,le),(e||Z.mode==="menu")&&(Qs%3===0&&e&&(lM(),Yt("#spd b").textContent=Math.round(Math.abs(le.v)*3.6),Yt("#spd u").style.width=le.stam*100+"%"),e&&cM(s));let n=1e9,i=0;for(let r of Ss.cars){let a=Math.hypot(r.x-le.x,r.z-le.z);a<n&&(n=a,i=r.v)}zi.update(s,{v:le.v,air:le.air,kind:le.kind,pedal:Fi.pedal>.05||le.mode!=="ride",live:e,night:Ke.uNight.value>0,near:n,nearV:i}),Z.fade=pt(Z.fade,Z.fadeT??1,9,s)}function gf(){Nt.info.reset(),Xc.dome.position.set(0,0,0),Am.render(Nt,le.x,le.z,uM);let s=Ke.uNight.value>0;if(s)ho=!0;else if(Qs%20===0||Z.force){ho=!1;for(let e of nn.tiles.values())e.raw&&e.wt===void 0&&(e.wt=!e.raw.K.length||e.meshes[0].geometry.attributes.kind.array.includes(7));if(!s){for(let e of nn.tiles.values())if(e.wt&&nn.dist(e.i,e.j,Ct.position.x,Ct.position.z)<260){ho=!0;break}}}s||(Sm.set(le.x,le.y,le.z),Zr.y=0,Zr.normalize(),xf.update(Sm,Zr,Ke.uSun.value,Z.force>0)),Z.force>0&&Z.force--,Nt.shadowMap.autoUpdate=!1,Ke.uRefl.value.x=ho?1:0,ho&&Yc.render(Nt,qt,Ct,s?0:-2.4),Nt.shadowMap.autoUpdate=!0,Nt.setRenderTarget(po.main),Nt.setClearColor(0,1),Nt.clear(),Nt.render(qt,Ct),Z.info=[Nt.info.render.calls,Nt.info.render.triangles],po.run(Ct,{exposure:Rm.exposure,t:Z.time,speed:Z.mode==="play"?Li(9,18,le.v)*.8:0,fade:Z.fade}),Nt.setRenderTarget(null)}function Lm(){requestAnimationFrame(Lm);let s=performance.now(),e=s-pf;pf=s,Qs++;let t=Math.min(e/1e3,.05);mf(t),gf(),e<200&&(uo=un(uo,e,.04)),ke.auto&&Qs%60===0&&!document.hidden&&(uo>21&&Z.scale>.55?++co>1&&(Z.scale=Math.max(.55,Z.scale-.1),go(),co=0):uo<12.5&&Z.scale<1?--co<-4&&(Z.scale=Math.min(1,Z.scale+.1),go(),co=0):co=0)}window.__game={get S(){return{st:Z,bike:le,roadSigns:Wc,traffic:Ss,peds:mo,ground:nn,graph:di,props:js,decks:Kr,scene:qt,cam:Ct,rider:Zs,renderer:Nt,post:po,G:Ke,opt:ke,mirror:Yc,get fps(){return 1e3/uo}}},tick:mf,render:gf,setMode:xo,goPlace:vo,putAt:Zc,settle:vf,inp:Fi,play:_o,home:Oi,trip:pi,startRoute:s=>Jc(ao[s]),route:()=>St&&St.path,step(s=1,e=1/30){for(let t=0;t<s;t++)Qs++,mf(e);gf()},view(s,e,t=!0){let n=le,i=r=>{let a=Math.sin(n.yaw),l=Math.cos(n.yaw);return t?[n.x+r[2]*a+r[0]*l,n.y+r[1],n.z+r[2]*l-r[0]*a]:r};Z.free=s?[i(s),i(e)]:null},frameInc(){Qs++}};tM().catch(s=>{console.error(s),Yt("#lm").textContent=String(s.message||s)});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
