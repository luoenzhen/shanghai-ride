var af=0,wh=1,of=2;var Ps=1,lf=2,wr=3,mi=0,an=1,Ct=2,Ls=0,Tr=1,Ea=2,Th=3,Ah=4,hl=5;var Ns=100,cf=101,hf=102,uf=103,df=104,ff=200,Ra=201,pf=202,mf=203,Eh=204,Rh=205,gf=206,xf=207,vf=208,_f=209,yf=210,Mf=211,Sf=212,bf=213,wf=214,Go=0,Vo=1,Ho=2,sr=3,Wo=4,Xo=5,qo=6,Yo=7,Ch=0,Tf=1,Af=2,Gn=0,Ih=1,Ph=2,Lh=3,Nh=4,Dh=5,Uh=6,Fh=7,dh="attached",Ef="detached",Oh=300,Xi=301,cs=302,Ds=303,Ca=304,jn=1e3,yn=1001,rr=1002,St=1003,Ar=1004;var Ia=1005;var vt=1006,ul=1007;var Sn=1008;var Rn=1009,Bh=1010,zh=1011,Er=1012,dl=1013,Dn=1014,nn=1015,Zt=1016,fl=1017,pl=1018,Us=1020,kh=35902,Gh=35899,Vh=1021,Hh=1022,sn=1023,hi=1026,gi=1027,ml=1028,gl=1029,hs=1030,xl=1031;var vl=1033,Pa=33776,La=33777,Na=33778,Da=33779,_l=35840,yl=35841,Ml=35842,Sl=35843,bl=36196,wl=37492,Tl=37496,Al=37488,El=37489,Ua=37490,Rl=37491,Cl=37808,Il=37809,Pl=37810,Ll=37811,Nl=37812,Dl=37813,Ul=37814,Fl=37815,Ol=37816,Bl=37817,zl=37818,kl=37819,Gl=37820,Vl=37821,Hl=36492,Wl=36494,Xl=36495,ql=36283,Yl=36284,Fa=36285,Kl=36286;var ws=2300,Ts=2301,zo=2302,fh=2303,ph=2400,mh=2401,gh=2402,Rf=2500;var Wh=0,Oa=1,Rr=2,Cf=3200;var $l=0,If=1,Vn="",Rt="srgb",Mn="srgb-linear",ia="linear",dt="srgb";var ko=7680;var Pf=519,Lf=512,Nf=513,Df=514,Xh=515,Uf=516,Ff=517,qh=518,Yh=519,Kh=35044,Ba=35048;var $h="300 es",zn=2e3,ar=2001;function fm(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}var pm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(pm.Float16Array=Float16Array);function mm(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function or(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Of(){let s=or("canvas");return s.style.display="block",s}var gd={},lr=null;function sa(...s){let e="THREE."+s.shift();lr?lr("log",e,...s):console.log(e,...s)}function Bf(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ie(...s){s=Bf(s);let e="THREE."+s.shift();if(lr)lr("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Oe(...s){s=Bf(s);let e="THREE."+s.shift();if(lr)lr("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function kn(...s){let e=s.join(" ");e in gd||(gd[e]=!0,Ie(...s))}function zf(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var kf={[Go]:Go,[Ho]:qo,[Wo]:Wo,[sr]:Xo,[Vo]:Vo,[qo]:Ho,[Yo]:Yo,[Xo]:sr},ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xd=1234567,ta=Math.PI/180,As=180/Math.PI;function xi(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hn[s&255]+hn[s>>8&255]+hn[s>>16&255]+hn[s>>24&255]+"-"+hn[e&255]+hn[e>>8&255]+"-"+hn[e>>16&15|64]+hn[e>>24&255]+"-"+hn[t&63|128]+hn[t>>8&255]+"-"+hn[t>>16&255]+hn[t>>24&255]+hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function Je(s,e,t){return Math.max(e,Math.min(t,s))}function Zh(s,e){return(s%e+e)%e}function gm(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function xm(s,e,t){return s!==e?(t-s)/(e-s):0}function na(s,e,t){return(1-t)*s+t*e}function vm(s,e,t,n){return na(s,e,1-Math.exp(-t*n))}function _m(s,e=1){return e-Math.abs(Zh(s,e*2)-e)}function ym(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Mm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Sm(s,e){return s+Math.floor(Math.random()*(e-s+1))}function bm(s,e){return s+Math.random()*(e-s)}function wm(s){return s*(.5-Math.random())}function Tm(s){s!==void 0&&(xd=s);let e=xd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Am(s){return s*ta}function Em(s){return s*As}function Rm(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Cm(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function za(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Im(s,e,t,n,i){let r=Math.cos,a=Math.sin,l=r(t/2),o=a(t/2),c=r((e+n)/2),h=a((e+n)/2),d=r((e-n)/2),u=a((e-n)/2),p=r((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":s.set(l*h,o*d,o*u,l*c);break;case"YZY":s.set(o*u,l*h,o*d,l*c);break;case"ZXZ":s.set(o*d,o*u,l*h,l*c);break;case"XZX":s.set(l*h,o*g,o*p,l*c);break;case"YXY":s.set(o*p,l*h,o*g,l*c);break;case"ZYZ":s.set(o*g,o*p,l*h,l*c);break;default:Ie("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Zl(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jh(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=Zl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function jh(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=Zl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var Jl={DEG2RAD:ta,RAD2DEG:As,generateUUID:xi,clamp:Je,euclideanModulo:Zh,mapLinear:gm,inverseLerp:xm,lerp:na,damp:vm,pingpong:_m,smoothstep:ym,smootherstep:Mm,randInt:Sm,randFloat:bm,randFloatSpread:wm,seededRandom:Tm,degToRad:Am,radToDeg:Em,isPowerOfTwo:Rm,ceilPowerOfTwo:Cm,floorPowerOfTwo:za,setQuaternionFromProperEuler:Im,normalize:jh,denormalize:Jh},Le=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,l){let o=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],u=r[a+0],p=r[a+1],g=r[a+2],_=r[a+3];if(d!==_||o!==u||c!==p||h!==g){let m=o*u+c*p+h*g+d*_;m<0&&(u=-u,p=-p,g=-g,_=-_,m=-m);let f=1-l;if(m<.9995){let v=Math.acos(m),y=Math.sin(v);f=Math.sin(f*v)/y,l=Math.sin(l*v)/y,o=o*f+u*l,c=c*f+p*l,h=h*f+g*l,d=d*f+_*l}else{o=o*f+u*l,c=c*f+p*l,h=h*f+g*l,d=d*f+_*l;let v=1/Math.sqrt(o*o+c*c+h*h+d*d);o*=v,c*=v,h*=v,d*=v}}e[t]=o,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,a){let l=n[i],o=n[i+1],c=n[i+2],h=n[i+3],d=r[a],u=r[a+1],p=r[a+2],g=r[a+3];return e[t]=l*g+h*d+o*p-c*u,e[t+1]=o*g+h*u+c*d-l*p,e[t+2]=c*g+h*p+l*u-o*d,e[t+3]=h*g-l*d-o*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,l=Math.cos,o=Math.sin,c=l(n/2),h=l(i/2),d=l(r/2),u=o(n/2),p=o(i/2),g=o(r/2);switch(a){case"XYZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"YXZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"ZXY":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"ZYX":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"YZX":this._x=u*h*d+c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d-u*p*g;break;case"XZY":this._x=u*h*d-c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d+u*p*g;break;default:Ie("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],l=t[5],o=t[9],c=t[2],h=t[6],d=t[10],u=n+l+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-o)*p,this._y=(r-c)*p,this._z=(a-i)*p}else if(n>l&&n>d){let p=2*Math.sqrt(1+n-l-d);this._w=(h-o)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(r+c)/p}else if(l>d){let p=2*Math.sqrt(1+l-n-d);this._w=(r-c)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(o+h)/p}else{let p=2*Math.sqrt(1+d-n-l);this._w=(a-i)/p,this._x=(r+c)/p,this._y=(o+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,l=t._x,o=t._y,c=t._z,h=t._w;return this._x=n*h+a*l+i*c-r*o,this._y=i*h+a*o+r*l-n*c,this._z=r*h+a*c+n*o-i*l,this._w=a*h-n*l-i*o-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,l=this.dot(e);l<0&&(n=-n,i=-i,r=-r,a=-a,l=-l);let o=1-t;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);o=Math.sin(o*c)/h,t=Math.sin(t*c)/h,this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,l=e.z,o=e.w,c=2*(a*i-l*n),h=2*(l*t-r*i),d=2*(r*n-a*t);return this.x=t+o*c+a*d-l*h,this.y=n+o*h+l*c-r*d,this.z=i+o*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,l=t.y,o=t.z;return this.x=i*o-r*l,this.y=r*a-n*o,this.z=n*l-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return kc.copy(this).projectOnVector(e),this.sub(kc)}reflect(e){return this.sub(kc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},kc=new B,vd=new pt,Ge=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,a,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,l,o,c)}set(e,t,n,i,r,a,l,o,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=l,h[3]=t,h[4]=r,h[5]=o,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],l=n[3],o=n[6],c=n[1],h=n[4],d=n[7],u=n[2],p=n[5],g=n[8],_=i[0],m=i[3],f=i[6],v=i[1],y=i[4],b=i[7],w=i[2],M=i[5],x=i[8];return r[0]=a*_+l*v+o*w,r[3]=a*m+l*y+o*M,r[6]=a*f+l*b+o*x,r[1]=c*_+h*v+d*w,r[4]=c*m+h*y+d*M,r[7]=c*f+h*b+d*x,r[2]=u*_+p*v+g*w,r[5]=u*m+p*y+g*M,r[8]=u*f+p*b+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],h=e[8];return t*a*h-t*l*c-n*r*h+n*l*o+i*r*c-i*a*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],h=e[8],d=h*a-l*c,u=l*o-h*r,p=c*r-a*o,g=t*d+n*u+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=d*_,e[1]=(i*c-h*n)*_,e[2]=(l*n-i*a)*_,e[3]=u*_,e[4]=(h*t-i*o)*_,e[5]=(i*r-l*t)*_,e[6]=p*_,e[7]=(n*o-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,l){let o=Math.cos(r),c=Math.sin(r);return this.set(n*o,n*c,-n*(o*a+c*l)+a+e,-i*c,i*o,-i*(-c*a+o*l)+l+t,0,0,1),this}scale(e,t){return kn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Gc.makeScale(e,t)),this}rotate(e){return kn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Gc.makeRotation(-e)),this}translate(e,t){return kn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Gc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Gc=new Ge,_d=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yd=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pm(){let s={enabled:!0,workingColorSpace:Mn,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===dt&&(i.r=Ui(i.r),i.g=Ui(i.g),i.b=Ui(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===dt&&(i.r=ir(i.r),i.g=ir(i.g),i.b=ir(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Vn?ia:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Mn]:{primaries:e,whitePoint:n,transfer:ia,toXYZ:_d,fromXYZ:yd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Rt},outputColorSpaceConfig:{drawingBufferColorSpace:Rt}},[Rt]:{primaries:e,whitePoint:n,transfer:dt,toXYZ:_d,fromXYZ:yd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Rt}}}),s}var Ze=Pm();function Ui(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ir(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Hs,Ko=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Hs===void 0&&(Hs=or("canvas")),Hs.width=e.width,Hs.height=e.height;let i=Hs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Hs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=or("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Ui(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ui(t[n]/255)*255):t[n]=Ui(t[n]);return{data:t,width:e.width,height:e.height}}else return Ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Lm=0,cr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Lm++}),this.uuid=xi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,l=i.length;a<l;a++)i[a].isDataTexture?r.push(Vc(i[a].image)):r.push(Vc(i[a]))}else r=Vc(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Vc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ko.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ie("Texture: Unable to serialize Texture."),{})}var Nm=0,Hc=new B,Bt=class s extends ui{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=yn,i=yn,r=vt,a=Sn,l=sn,o=Rn,c=s.DEFAULT_ANISOTROPY,h=Vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=xi(),this.name="",this.source=new cr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Hc).x}get height(){return this.source.getSize(Hc).y}get depth(){return this.source.getSize(Hc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ie(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ie(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Oh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case jn:e.x=e.x-Math.floor(e.x);break;case yn:e.x=e.x<0?0:1;break;case rr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case jn:e.y=e.y-Math.floor(e.y);break;case yn:e.y=e.y<0?0:1;break;case rr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Bt.DEFAULT_IMAGE=null;Bt.DEFAULT_MAPPING=Oh;Bt.DEFAULT_ANISOTROPY=1;var nt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Je(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,o=e.elements,c=o[0],h=o[4],d=o[8],u=o[1],p=o[5],g=o[9],_=o[2],m=o[6],f=o[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,b=(p+1)/2,w=(f+1)/2,M=(h+u)/4,x=(d+_)/4,S=(g+m)/4;return y>b&&y>w?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=M/n,r=x/n):b>w?b<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),n=M/i,r=S/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=x/r,i=S/r),this.set(n,i,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(d-_)/v,this.z=(u-h)/v,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$o=class extends ui{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new nt(0,0,e,t),this.scissorTest=!1,this.viewport=new nt(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Bt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:vt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],o=l.images?l.images[0]:l.image;o.width=e,o.height=t,o.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new cr(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lt=class extends $o{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Es=class extends Bt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=St,this.minFilter=St,this.wrapR=yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zo=class extends Bt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=St,this.minFilter=St,this.wrapR=yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ze=class s{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,a,l,o,c,h,d,u,p,g,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,l,o,c,h,d,u,p,g,_,m)}set(e,t,n,i,r,a,l,o,c,h,d,u,p,g,_,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=i,f[1]=r,f[5]=a,f[9]=l,f[13]=o,f[2]=c,f[6]=h,f[10]=d,f[14]=u,f[3]=p,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Ws.setFromMatrixColumn(e,0).length(),r=1/Ws.setFromMatrixColumn(e,1).length(),a=1/Ws.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),l=Math.sin(n),o=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,p=a*d,g=l*h,_=l*d;t[0]=o*h,t[4]=-o*d,t[8]=c,t[1]=p+g*c,t[5]=u-_*c,t[9]=-l*o,t[2]=_-u*c,t[6]=g+p*c,t[10]=a*o}else if(e.order==="YXZ"){let u=o*h,p=o*d,g=c*h,_=c*d;t[0]=u+_*l,t[4]=g*l-p,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-l,t[2]=p*l-g,t[6]=_+u*l,t[10]=a*o}else if(e.order==="ZXY"){let u=o*h,p=o*d,g=c*h,_=c*d;t[0]=u-_*l,t[4]=-a*d,t[8]=g+p*l,t[1]=p+g*l,t[5]=a*h,t[9]=_-u*l,t[2]=-a*c,t[6]=l,t[10]=a*o}else if(e.order==="ZYX"){let u=a*h,p=a*d,g=l*h,_=l*d;t[0]=o*h,t[4]=g*c-p,t[8]=u*c+_,t[1]=o*d,t[5]=_*c+u,t[9]=p*c-g,t[2]=-c,t[6]=l*o,t[10]=a*o}else if(e.order==="YZX"){let u=a*o,p=a*c,g=l*o,_=l*c;t[0]=o*h,t[4]=_-u*d,t[8]=g*d+p,t[1]=d,t[5]=a*h,t[9]=-l*h,t[2]=-c*h,t[6]=p*d+g,t[10]=u-_*d}else if(e.order==="XZY"){let u=a*o,p=a*c,g=l*o,_=l*c;t[0]=o*h,t[4]=-d,t[8]=c*h,t[1]=u*d+_,t[5]=a*h,t[9]=p*d-g,t[2]=g*d-p,t[6]=l*h,t[10]=_*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Dm,e,Um)}lookAt(e,t,n){let i=this.elements;return In.subVectors(e,t),In.lengthSq()===0&&(In.z=1),In.normalize(),ts.crossVectors(n,In),ts.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),ts.crossVectors(n,In)),ts.normalize(),lo.crossVectors(In,ts),i[0]=ts.x,i[4]=lo.x,i[8]=In.x,i[1]=ts.y,i[5]=lo.y,i[9]=In.y,i[2]=ts.z,i[6]=lo.z,i[10]=In.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],l=n[4],o=n[8],c=n[12],h=n[1],d=n[5],u=n[9],p=n[13],g=n[2],_=n[6],m=n[10],f=n[14],v=n[3],y=n[7],b=n[11],w=n[15],M=i[0],x=i[4],S=i[8],C=i[12],E=i[1],P=i[5],R=i[9],I=i[13],N=i[2],U=i[6],k=i[10],F=i[14],V=i[3],z=i[7],H=i[11],J=i[15];return r[0]=a*M+l*E+o*N+c*V,r[4]=a*x+l*P+o*U+c*z,r[8]=a*S+l*R+o*k+c*H,r[12]=a*C+l*I+o*F+c*J,r[1]=h*M+d*E+u*N+p*V,r[5]=h*x+d*P+u*U+p*z,r[9]=h*S+d*R+u*k+p*H,r[13]=h*C+d*I+u*F+p*J,r[2]=g*M+_*E+m*N+f*V,r[6]=g*x+_*P+m*U+f*z,r[10]=g*S+_*R+m*k+f*H,r[14]=g*C+_*I+m*F+f*J,r[3]=v*M+y*E+b*N+w*V,r[7]=v*x+y*P+b*U+w*z,r[11]=v*S+y*R+b*k+w*H,r[15]=v*C+y*I+b*F+w*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],l=e[5],o=e[9],c=e[13],h=e[2],d=e[6],u=e[10],p=e[14],g=e[3],_=e[7],m=e[11],f=e[15],v=o*p-c*u,y=l*p-c*d,b=l*u-o*d,w=a*p-c*h,M=a*u-o*h,x=a*d-l*h;return t*(_*v-m*y+f*b)-n*(g*v-m*w+f*M)+i*(g*y-_*w+f*x)-r*(g*b-_*M+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],l=e[9],o=e[2],c=e[6],h=e[10];return t*(a*h-l*c)-n*(r*h-l*o)+i*(r*c-a*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],h=e[8],d=e[9],u=e[10],p=e[11],g=e[12],_=e[13],m=e[14],f=e[15],v=t*l-n*a,y=t*o-i*a,b=t*c-r*a,w=n*o-i*l,M=n*c-r*l,x=i*c-r*o,S=h*_-d*g,C=h*m-u*g,E=h*f-p*g,P=d*m-u*_,R=d*f-p*_,I=u*f-p*m,N=v*I-y*R+b*P+w*E-M*C+x*S;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/N;return e[0]=(l*I-o*R+c*P)*U,e[1]=(i*R-n*I-r*P)*U,e[2]=(_*x-m*M+f*w)*U,e[3]=(u*M-d*x-p*w)*U,e[4]=(o*E-a*I-c*C)*U,e[5]=(t*I-i*E+r*C)*U,e[6]=(m*b-g*x-f*y)*U,e[7]=(h*x-u*b+p*y)*U,e[8]=(a*R-l*E+c*S)*U,e[9]=(n*E-t*R-r*S)*U,e[10]=(g*M-_*b+f*v)*U,e[11]=(d*b-h*M-p*v)*U,e[12]=(l*C-a*P-o*S)*U,e[13]=(t*P-n*C+i*S)*U,e[14]=(_*y-g*w-m*v)*U,e[15]=(h*w-d*y+u*v)*U,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,l=e.y,o=e.z,c=r*a,h=r*l;return this.set(c*a+n,c*l-i*o,c*o+i*l,0,c*l+i*o,h*l+n,h*o-i*a,0,c*o-i*l,h*o+i*a,r*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,l=t._z,o=t._w,c=r+r,h=a+a,d=l+l,u=r*c,p=r*h,g=r*d,_=a*h,m=a*d,f=l*d,v=o*c,y=o*h,b=o*d,w=n.x,M=n.y,x=n.z;return i[0]=(1-(_+f))*w,i[1]=(p+b)*w,i[2]=(g-y)*w,i[3]=0,i[4]=(p-b)*M,i[5]=(1-(u+f))*M,i[6]=(m+v)*M,i[7]=0,i[8]=(g+y)*x,i[9]=(m-v)*x,i[10]=(1-(u+_))*x,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ws.set(i[0],i[1],i[2]).length(),l=Ws.set(i[4],i[5],i[6]).length(),o=Ws.set(i[8],i[9],i[10]).length();r<0&&(a=-a),Yn.copy(this);let c=1/a,h=1/l,d=1/o;return Yn.elements[0]*=c,Yn.elements[1]*=c,Yn.elements[2]*=c,Yn.elements[4]*=h,Yn.elements[5]*=h,Yn.elements[6]*=h,Yn.elements[8]*=d,Yn.elements[9]*=d,Yn.elements[10]*=d,t.setFromRotationMatrix(Yn),n.x=a,n.y=l,n.z=o,this}makePerspective(e,t,n,i,r,a,l=zn,o=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-i),u=(t+e)/(t-e),p=(n+i)/(n-i),g,_;if(o)g=r/(a-r),_=a*r/(a-r);else if(l===zn)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(l===ar)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,l=zn,o=!1){let c=this.elements,h=2/(t-e),d=2/(n-i),u=-(t+e)/(t-e),p=-(n+i)/(n-i),g,_;if(o)g=1/(a-r),_=a/(a-r);else if(l===zn)g=-2/(a-r),_=-(a+r)/(a-r);else if(l===ar)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ws=new B,Yn=new ze,Dm=new B(0,0,0),Um=new B(1,1,1),ts=new B,lo=new B,In=new B,Md=new ze,Sd=new pt,Fi=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],l=i[8],o=i[1],c=i[5],h=i[9],d=i[2],u=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-Je(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Md.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Md,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sd.setFromEuler(this),this.setFromQuaternion(Sd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fi.DEFAULT_ORDER="XYZ";var ra=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Fm=0,bd=new B,Xs=new pt,Ri=new ze,co=new B,Xr=new B,Om=new B,Bm=new pt,wd=new B(1,0,0),Td=new B(0,1,0),Ad=new B(0,0,1),Ed={type:"added"},zm={type:"removed"},qs={type:"childadded",child:null},Wc={type:"childremoved",child:null},Xc=!0,qc=!0,zt=class s extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new B,t=new Fi,n=new pt,i=new B(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ze},normalMatrix:{value:new Ge}}),this.matrix=new ze,this.matrixWorld=new ze,this.matrixAutoUpdate=Xc,this.matrixWorldAutoUpdate=qc,this.matrixWorldNeedsUpdate=!1,this.layers=new ra,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.premultiply(Xs),this}rotateX(e){return this.rotateOnAxis(wd,e)}rotateY(e){return this.rotateOnAxis(Td,e)}rotateZ(e){return this.rotateOnAxis(Ad,e)}translateOnAxis(e,t){return bd.copy(e).applyQuaternion(this.quaternion),this.position.add(bd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wd,e)}translateY(e){return this.translateOnAxis(Td,e)}translateZ(e){return this.translateOnAxis(Ad,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?co.copy(e):co.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(Xr,co,this.up):Ri.lookAt(co,Xr,this.up),this.quaternion.setFromRotationMatrix(Ri),i&&(Ri.extractRotation(i.matrixWorld),Xs.setFromRotationMatrix(Ri),this.quaternion.premultiply(Xs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Oe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ed),qs.child=e,this.dispatchEvent(qs),qs.child=null):Oe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(zm),Wc.child=e,this.dispatchEvent(Wc),Wc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ed),qs.child=e,this.dispatchEvent(qs),qs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,e,Om),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,Bm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(l=>({...l})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,h=o.length;c<h;c++){let d=o[c];r(e.shapes,d)}else r(e.shapes,o)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(r(e.materials,this.material[o]));i.material=l}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let l=0;l<this.children.length;l++)i.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];i.animations.push(r(e.animations,o))}}if(t){let l=a(e.geometries),o=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),g=a(e.nodes);l.length>0&&(n.geometries=l),o.length>0&&(n.materials=o),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(l){let o=[];for(let c in l){let h=l[c];delete h.metadata,o.push(h)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Xc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Xc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),qc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),qc=e}};zt.DEFAULT_UP=new B(0,1,0);var Kt=class extends zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},km={type:"move"},hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,l=this._targetRay,o=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),f=this._getHandJoint(c,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(l.matrix.fromArray(i.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,i.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(i.linearVelocity)):l.hasLinearVelocity=!1,i.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(i.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(km)))}return l!==null&&(l.visible=i!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Kt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Gf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kn={h:0,s:0,l:0},_s={h:0,s:0,l:0};function Yc(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Pe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ze.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Ze.workingColorSpace){if(e=Zh(e,1),t=Je(t,0,1),n=Je(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Yc(a,r,e+1/3),this.g=Yc(a,r,e),this.b=Yc(a,r,e-1/3)}return Ze.colorSpaceToWorking(this,i),this}setStyle(e,t=Rt){function n(r){r!==void 0&&parseFloat(r)<1&&Ie("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],l=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ie("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ie("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rt){let n=Gf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ie("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ui(e.r),this.g=Ui(e.g),this.b=Ui(e.b),this}copyLinearToSRGB(e){return this.r=ir(e.r),this.g=ir(e.g),this.b=ir(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rt){return Ze.workingToColorSpace(un.copy(this),e),Math.round(Je(un.r*255,0,255))*65536+Math.round(Je(un.g*255,0,255))*256+Math.round(Je(un.b*255,0,255))}getHexString(e=Rt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.workingToColorSpace(un.copy(this),t);let n=un.r,i=un.g,r=un.b,a=Math.max(n,i,r),l=Math.min(n,i,r),o,c,h=(l+a)/2;if(l===a)o=0,c=0;else{let d=a-l;switch(c=h<=.5?d/(a+l):d/(2-a-l),a){case n:o=(i-r)/d+(i<r?6:0);break;case i:o=(r-n)/d+2;break;case r:o=(n-i)/d+4;break}o/=6}return e.h=o,e.s=c,e.l=h,e}getRGB(e,t=Ze.workingColorSpace){return Ze.workingToColorSpace(un.copy(this),t),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e=Rt){Ze.workingToColorSpace(un.copy(this),e);let t=un.r,n=un.g,i=un.b;return e!==Rt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Kn),this.setHSL(Kn.h+e,Kn.s+t,Kn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Kn),e.getHSL(_s),Kn.s===0&&(Kn.h=_s.h),_s.s===0&&(_s.h=Kn.h);let n=na(Kn.h,_s.h,t),i=na(Kn.s,_s.s,t),r=na(Kn.l,_s.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new Pe;Pe.NAMES=Gf;var aa=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Pe(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Oi=class extends zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fi,this.environmentIntensity=1,this.environmentRotation=new Fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},$n=new B,Ci=new B,Kc=new B,Ii=new B,Ys=new B,Ks=new B,Rd=new B,$c=new B,Zc=new B,Jc=new B,jc=new nt,Qc=new nt,eh=new nt,oa=class s{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),$n.subVectors(e,t),i.cross($n);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){$n.subVectors(i,t),Ci.subVectors(n,t),Kc.subVectors(e,t);let a=$n.dot($n),l=$n.dot(Ci),o=$n.dot(Kc),c=Ci.dot(Ci),h=Ci.dot(Kc),d=a*c-l*l;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(c*o-l*h)*u,g=(a*h-l*o)*u;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(e,t,n,i,r,a,l,o){return this.getBarycoord(e,t,n,i,Ii)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,Ii.x),o.addScaledVector(a,Ii.y),o.addScaledVector(l,Ii.z),o)}static getInterpolatedAttribute(e,t,n,i,r,a){return jc.setScalar(0),Qc.setScalar(0),eh.setScalar(0),jc.fromBufferAttribute(e,t),Qc.fromBufferAttribute(e,n),eh.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(jc,r.x),a.addScaledVector(Qc,r.y),a.addScaledVector(eh,r.z),a}static isFrontFacing(e,t,n,i){return $n.subVectors(n,t),Ci.subVectors(e,t),$n.cross(Ci).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $n.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),$n.cross(Ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,l;Ys.subVectors(i,n),Ks.subVectors(r,n),$c.subVectors(e,n);let o=Ys.dot($c),c=Ks.dot($c);if(o<=0&&c<=0)return t.copy(n);Zc.subVectors(e,i);let h=Ys.dot(Zc),d=Ks.dot(Zc);if(h>=0&&d<=h)return t.copy(i);let u=o*d-h*c;if(u<=0&&o>=0&&h<=0&&o-h>0)return a=o/(o-h),t.copy(n).addScaledVector(Ys,a);Jc.subVectors(e,r);let p=Ys.dot(Jc),g=Ks.dot(Jc);if(g>=0&&p<=g)return t.copy(r);let _=p*c-o*g;if(_<=0&&c>=0&&g<=0)return l=c/(c-g),t.copy(n).addScaledVector(Ks,l);let m=h*g-p*d;if(m<=0&&d-h>=0&&p-g>=0)return Rd.subVectors(r,i),l=(d-h)/(d-h+(p-g)),t.copy(i).addScaledVector(Rd,l);let f=1/(m+_+u);return a=_*f,l=u*f,t.copy(n).addScaledVector(Ys,a).addScaledVector(Ks,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ln=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,Zn):Zn.fromBufferAttribute(r,a),Zn.applyMatrix4(e.matrixWorld),this.expandByPoint(Zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ho.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ho.copy(n.boundingBox)),ho.applyMatrix4(e.matrixWorld),this.union(ho)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Zn),Zn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(qr),uo.subVectors(this.max,qr),$s.subVectors(e.a,qr),Zs.subVectors(e.b,qr),Js.subVectors(e.c,qr),!th(Gm,$s,Zs,Js,uo)))return!1;ns.subVectors(Zs,$s),is.subVectors(Js,Zs),ys.subVectors($s,Js);let t=[0,-ns.z,ns.y,0,-is.z,is.y,0,-ys.z,ys.y,ns.z,0,-ns.x,is.z,0,-is.x,ys.z,0,-ys.x,-ns.y,ns.x,0,-is.y,is.x,0,-ys.y,ys.x,0];return th(t,$s,Zs,Js,uo)?(fo.crossVectors(ns,is),t=[fo.x,fo.y,fo.z],th(t,$s,Zs,Js,uo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Pi=[new B,new B,new B,new B,new B,new B,new B,new B],Zn=new B,ho=new Ln,$s=new B,Zs=new B,Js=new B,ns=new B,is=new B,ys=new B,qr=new B,uo=new B,fo=new B,Ms=new B,Gm=[1,0,0,0,1,0,0,0,1];function th(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Ms.fromArray(s,r);let l=i.x*Math.abs(Ms.x)+i.y*Math.abs(Ms.y)+i.z*Math.abs(Ms.z),o=e.dot(Ms),c=t.dot(Ms),h=n.dot(Ms);if(Math.max(-Math.max(o,c,h),Math.min(o,c,h))>l)return!1}return!0}var Vt=new B,po=new Le,Vm=0,We=class extends ui{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Kh,this.updateRanges=[],this.gpuType=nn,this.version=0,this._normalizationScale=e!==void 0?Zl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)po.fromBufferAttribute(this,t),po.applyMatrix3(e),this.setXY(t,po.x,po.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Jh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):jh(e,this.array)}};var ur=class extends We{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var dr=class extends We{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ye=class extends We{constructor(e,t,n){super(new Float32Array(e),t,n)}},Hm=new Ln,Yr=new B,nh=new B,Tn=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Hm.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Yr.subVectors(e,this.center);let t=Yr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Yr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(nh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Yr.copy(e.center).add(nh)),this.expandByPoint(Yr.copy(e.center).sub(nh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Wm=0,Bn=new ze,ih=new zt,js=new B,Pn=new Ln,Kr=new Ln,oi=new B,mo=new B,go=new B,ot=class s extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(fm(e)?dr:ur)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ge().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Bn.makeRotationFromQuaternion(e),this.applyMatrix4(Bn),this}rotateX(e){return Bn.makeRotationX(e),this.applyMatrix4(Bn),this}rotateY(e){return Bn.makeRotationY(e),this.applyMatrix4(Bn),this}rotateZ(e){return Bn.makeRotationZ(e),this.applyMatrix4(Bn),this}translate(e,t,n){return Bn.makeTranslation(e,t,n),this.applyMatrix4(Bn),this}scale(e,t,n){return Bn.makeScale(e,t,n),this.applyMatrix4(Bn),this}lookAt(e){return ih.lookAt(e),ih.updateMatrix(),this.applyMatrix4(ih.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(js).negate(),this.translate(js.x,js.y,js.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ye(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(mo.addVectors(this.boundingBox.min,Pn.min),go.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(mo),this.boundingBox.expandByPoint(go)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let l=t[r];Kr.setFromBufferAttribute(l),this.morphTargetsRelative?(mo.addVectors(Pn.min,Kr.min),go.addVectors(Pn.max,Kr.max),Pn.expandByPoint(mo),Pn.expandByPoint(go)):(Pn.expandByPoint(Kr.min),Pn.expandByPoint(Kr.max))}Pn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)oi.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(oi));if(t)for(let r=0,a=t.length;r<a;r++){let l=t[r],o=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)oi.fromBufferAttribute(l,c),o&&(js.fromBufferAttribute(e,c),oi.add(js)),i=Math.max(i,n.distanceToSquared(oi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new We(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],o=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)l[C]=new B,o[C]=new B;let h=new B,d=new B,u=new B,p=new Le,g=new Le,_=new Le,m=new B,f=new B;function v(C,E,P){c[C]=c[E]=c[P]=1,h.fromBufferAttribute(n,C),d.fromBufferAttribute(n,E),u.fromBufferAttribute(n,P),p.fromBufferAttribute(r,C),g.fromBufferAttribute(r,E),_.fromBufferAttribute(r,P),d.sub(h),u.sub(h),g.sub(p),_.sub(p);let R=1/(g.x*_.y-_.x*g.y);isFinite(R)&&(m.copy(d).multiplyScalar(_.y).addScaledVector(u,-g.y).multiplyScalar(R),f.copy(u).multiplyScalar(g.x).addScaledVector(d,-_.x).multiplyScalar(R),l[C].add(m),l[E].add(m),l[P].add(m),o[C].add(f),o[E].add(f),o[P].add(f))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let C=0,E=y.length;C<E;++C){let P=y[C],R=P.start,I=P.count;for(let N=R,U=Math.min(e.count,R+I);N<U;N+=3)v(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let b=new B,w=new B,M=new B,x=new B;function S(C){M.fromBufferAttribute(i,C),x.copy(M);let E=l[C];b.copy(E),b.sub(M.multiplyScalar(M.dot(E))).normalize(),b.lengthSq()===0&&(Math.abs(x.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(x,b).normalize()),w.crossVectors(x,E);let R=w.dot(o[C])<0?-1:1;a.setXYZW(C,b.x,b.y,b.z,R)}for(let C=0,E=n.count;C<E;++C)c[C]&&S(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new We(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let i=new B,r=new B,a=new B,l=new B,o=new B,c=new B,h=new B,d=new B;if(e)for(let u=0,p=e.count;u<p;u+=3){let g=e.getX(u+0),_=e.getX(u+1),m=e.getX(u+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),l.fromBufferAttribute(n,g),o.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),l.add(h),o.add(h),c.add(h),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)i.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)oi.fromBufferAttribute(e,t),oi.normalize(),e.setXYZ(t,oi.x,oi.y,oi.z)}toNonIndexed(){function e(l,o){let c=l.array,h=l.itemSize,d=l.normalized,u=new c.constructor(o.length*h),p=0,g=0;for(let _=0,m=o.length;_<m;_++){l.isInterleavedBufferAttribute?p=o[_]*l.data.stride+l.offset:p=o[_]*h;for(let f=0;f<h;f++)u[g++]=c[p++]}return new We(u,h,d)}if(this.index===null)return Ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let l in i){let o=i[l],c=e(o,n);t.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let o=[],c=r[l];for(let h=0,d=c.length;h<d;h++){let u=c[h],p=e(u,n);o.push(p)}t.morphAttributes[l]=o}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let c=a[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(e[c]=o[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let o in n){let c=n[o];e.data.attributes[o]=c.toJSON(e.data)}let i={},r=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(i[o]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},fr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Kh,this.updateRanges=[],this.version=0,this.uuid=xi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Cd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Cd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Cd(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=xi()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var _n=new B,pr=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?Zl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix4(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyNormalMatrix(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.transformDirection(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){sa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new We(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){sa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Jh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):jh(e,this.data.array)}},sh=new B,Xm=new B,qm=new Ge,Jn=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=sh.subVectors(n,t).cross(Xm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(sh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||qm.getNormalMatrix(e),i=this.coplanarPoint(sh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ym=0,An=class extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=xi(),this.name="",this.type="Material",this.blending=Tr,this.side=mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Eh,this.blendDst=Rh,this.blendEquation=Ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ko,this.stencilZFail=ko,this.stencilZPass=ko,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ie(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ie(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Pe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Jn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Le().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Le().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Li=new B,rh=new B,xo=new B,vo=new B,Rs=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Li)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Li.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Li.copy(this.origin).addScaledVector(this.direction,t),Li.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){rh.copy(e).add(t).multiplyScalar(.5),xo.copy(t).sub(e).normalize(),vo.copy(this.origin).sub(rh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(xo),l=vo.dot(this.direction),o=-vo.dot(xo),c=vo.lengthSq(),h=Math.abs(1-a*a),d,u,p,g;if(h>0)if(d=a*o-l,u=a*l-o,g=r*h,d>=0)if(u>=-g)if(u<=g){let _=1/h;d*=_,u*=_,p=d*(d+a*u+2*l)+u*(a*d+u+2*o)+c}else u=r,d=Math.max(0,-(a*u+l)),p=-d*d+u*(u+2*o)+c;else u=-r,d=Math.max(0,-(a*u+l)),p=-d*d+u*(u+2*o)+c;else u<=-g?(d=Math.max(0,-(-a*r+l)),u=d>0?-r:Math.min(Math.max(-r,-o),r),p=-d*d+u*(u+2*o)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-o),r),p=u*(u+2*o)+c):(d=Math.max(0,-(a*r+l)),u=d>0?r:Math.min(Math.max(-r,-o),r),p=-d*d+u*(u+2*o)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+l)),p=-d*d+u*(u+2*o)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(rh).addScaledVector(xo,u),p}intersectSphere(e,t){if(e.radius<0)return null;Li.subVectors(e.center,this.origin);let n=Li.dot(this.direction),i=Li.dot(Li)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),l=n-a,o=n+a;return o<0?null:l<0?this.at(o,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,l,o,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,i=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,i=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(l=(e.min.z-u.z)*d,o=(e.max.z-u.z)*d):(l=(e.max.z-u.z)*d,o=(e.min.z-u.z)*d),n>o||l>i)||((l>n||n!==n)&&(n=l),(o<i||i!==i)&&(i=o),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Li)!==null}intersectTriangle(e,t,n,i,r){let a=this.origin,l=this.direction,o=l.x,c=l.y,h=l.z,d=e.x-a.x,u=e.y-a.y,p=e.z-a.z,g=t.x-a.x,_=t.y-a.y,m=t.z-a.z,f=n.x-a.x,v=n.y-a.y,y=n.z-a.z,b=Math.abs(o),w=Math.abs(c),M=Math.abs(h),x,S,C,E,P,R,I,N,U,k,F,V;if(b>=w&&b>=M?(C=o,R=d,U=g,V=f,o>=0?(x=c,S=h,E=u,P=p,I=_,N=m,k=v,F=y):(x=h,S=c,E=p,P=u,I=m,N=_,k=y,F=v)):w>=M?(C=c,R=u,U=_,V=v,c>=0?(x=h,S=o,E=p,P=d,I=m,N=g,k=y,F=f):(x=o,S=h,E=d,P=p,I=g,N=m,k=f,F=y)):(C=h,R=p,U=m,V=y,h>=0?(x=o,S=c,E=d,P=u,I=g,N=_,k=f,F=v):(x=c,S=o,E=u,P=d,I=_,N=g,k=v,F=f)),C===0)return null;let z=x/C,H=S/C,J=1/C,te=E-z*R,ce=P-H*R,K=I-z*U,ae=N-H*U,re=k-z*V,ye=F-H*V,de=re*ae-ye*K,De=te*ye-ce*re,mt=K*ce-ae*te;if(i){if(de<0||De<0||mt<0)return null}else if((de<0||De<0||mt<0)&&(de>0||De>0||mt>0))return null;let Se=de+De+mt;if(Se===0)return null;let et=J*(de*R+De*U+mt*V);return(Se>0?et<0:et>0)?null:this.at(et/Se,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},di=class extends An{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=Ch,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Id=new ze,Ss=new Rs,_o=new Tn,Pd=new B,yo=new B,Mo=new B,So=new B,Ld=new B,Nd=new B,Dd=new B,bo=new Le,wo=new Le,To=new Le,ah=new nt,Ao=new nt,Ud=new B,Eo=new B,ct=class extends zt{constructor(e=new ot,t=new di){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let l=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,r=i.attributes[e],a=i.morphAttributes[e],l=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(a&&o){Ao.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=o[c];d!==0&&(ah.fromBufferAttribute(a[c],t),l?Ao.addScaledVector(ah,d):Ao.addScaledVector(ah.sub(n),d))}n.add(Ao)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_o.copy(n.boundingSphere),_o.applyMatrix4(r),Ss.copy(e.ray).recast(e.near),!(_o.containsPoint(Ss.origin)===!1&&(Ss.intersectSphere(_o,Pd)===null||Ss.origin.distanceToSquared(Pd)>(e.far-e.near)**2))&&(Id.copy(r).invert(),Ss.copy(e.ray).applyMatrix4(Id),!(n.boundingBox!==null&&Ss.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ss)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(l!==null)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let m=u[g],f=a[m.materialIndex],v=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let b=v,w=y;b<w;b+=3){let M=l.getX(b),x=l.getX(b+1),S=l.getX(b+2);i=Ro(this,f,e,n,c,h,d,M,x,S),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){let v=l.getX(m),y=l.getX(m+1),b=l.getX(m+2);i=Ro(this,a,e,n,c,h,d,v,y,b),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(o!==void 0)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let m=u[g],f=a[m.materialIndex],v=Math.max(m.start,p.start),y=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let b=v,w=y;b<w;b+=3){let M=b,x=b+1,S=b+2;i=Ro(this,f,e,n,c,h,d,M,x,S),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){let v=m,y=m+1,b=m+2;i=Ro(this,a,e,n,c,h,d,v,y,b),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function Km(s,e,t,n,i,r,a,l){let o;if(e.side===an?o=n.intersectTriangle(a,r,i,!0,l):o=n.intersectTriangle(i,r,a,e.side===mi,l),o===null)return null;Eo.copy(l),Eo.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Eo);return c<t.near||c>t.far?null:{distance:c,point:Eo.clone(),object:s}}function Ro(s,e,t,n,i,r,a,l,o,c){s.getVertexAttribute("position",l,yo),s.getVertexAttribute("position",o,Mo),s.getVertexAttribute("position",c,So);let h=Km(s,e,t,n,yo,Mo,So,Ud);if(h){let d=new B;oa.getBarycoord(Ud,yo,Mo,So,d),i&&(s.getVertexAttribute("uv",l,bo),s.getVertexAttribute("uv",o,wo),s.getVertexAttribute("uv",c,To),h.uv=new Le().addScaledVector(bo,d.x).addScaledVector(wo,d.y).addScaledVector(To,d.z)),r&&(s.getVertexAttribute("uv1",l,bo),s.getVertexAttribute("uv1",o,wo),s.getVertexAttribute("uv1",c,To),h.uv1=new Le().addScaledVector(bo,d.x).addScaledVector(wo,d.y).addScaledVector(To,d.z)),a&&(s.getVertexAttribute("normal",l,Ld),s.getVertexAttribute("normal",o,Nd),s.getVertexAttribute("normal",c,Dd),h.normal=new B().addScaledVector(Ld,d.x).addScaledVector(Nd,d.y).addScaledVector(Dd,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:l,b:o,c,normal:new B,materialIndex:0};oa.getNormal(yo,Mo,So,u.normal),h.face=u,h.barycoord=d}return h}var $r=new nt,Fd=new nt,Od=new nt,Bd=new nt,Zr=new nt,Co=new B,oh=new Tn,zd=new ze,lh=new Rs,la=class extends ct{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=dh,this.bindMatrix=new ze,this.bindMatrixInverse=new ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ln),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Co),this.boundingBox.expandByPoint(Co)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Tn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Co),this.boundingSphere.expandByPoint(Co)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oh.copy(this.boundingSphere),oh.applyMatrix4(i),e.ray.intersectsSphere(oh)!==!1&&(zd.copy(i).invert(),lh.copy(e.ray).applyMatrix4(zd),!(this.boundingBox!==null&&lh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,lh)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Zr.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Zr),n.x=Zr.x,n.y=Zr.y,n.z=Zr.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new nt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===dh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ef?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ie("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Fd.fromBufferAttribute(i.attributes.skinIndex,e),Od.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?($r.copy(t),t.set(0,0,0,0)):($r.set(t.x,t.y,t.z,1),t.set(0,0,0)),$r.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Od.getComponent(r);if(a!==0){let l=Fd.getComponent(r);Bd.copy($r).applyMatrix4(n.boneInverses[l]).applyMatrix4(n.bones[l].matrixWorld),t.addScaledVector(Bd,a)}}return t.isVector4&&(t.w=$r.w),t.applyMatrix4(this.bindMatrixInverse)}},mr=class extends zt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Qn=class extends Bt{constructor(e=null,t=1,n=1,i,r,a,l,o,c=St,h=St,d,u){super(null,a,l,o,c,h,i,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},kd=new ze,$m=new ze,ca=class s{constructor(e=[],t=[]){this.uuid=xi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ie("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ze;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let l=e[r]?e[r].matrixWorld:$m;kd.multiplyMatrices(l,t[r]),kd.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Qn(t,e,e,sn,nn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(Ie("Skeleton: No bone found with UUID:",r),a=new mr),this.bones.push(a),this.boneInverses.push(new ze().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let l=n[i];e.boneInverses.push(l.toArray())}return e}},dn=class extends We{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Qs=new ze,Gd=new ze,Io=[],Vd=new Ln,Zm=new ze,Jr=new ct,jr=new Tn,Bi=class extends ct{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new dn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Zm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ln),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qs),Vd.copy(e.boundingBox).applyMatrix4(Qs),this.boundingBox.union(Vd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Tn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qs),jr.copy(e.boundingSphere).applyMatrix4(Qs),this.boundingSphere.union(jr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let l=0;l<n.length;l++)n[l]=i[a+l]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Jr.geometry=this.geometry,Jr.material=this.material,Jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jr.copy(this.boundingSphere),jr.applyMatrix4(n),e.ray.intersectsSphere(jr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Qs),Gd.multiplyMatrices(n,Qs),Jr.matrixWorld=Gd,Jr.raycast(e,Io);for(let a=0,l=Io.length;a<l;a++){let o=Io[a];o.instanceId=r,o.object=this,t.push(o)}Io.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new dn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qn(new Float32Array(i*this.count),i,this.count,ml,nn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let l=this.geometry.morphTargetsRelative?1:1-a,o=i*e;return r[o]=l,r.set(n,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},bs=new Tn,Jm=new Le(.5,.5),Po=new B,as=class{constructor(e=new Jn,t=new Jn,n=new Jn,i=new Jn,r=new Jn,a=new Jn){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(i),l[4].copy(r),l[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=zn,n=!1){let i=this.planes,r=e.elements,a=r[0],l=r[1],o=r[2],c=r[3],h=r[4],d=r[5],u=r[6],p=r[7],g=r[8],_=r[9],m=r[10],f=r[11],v=r[12],y=r[13],b=r[14],w=r[15];if(i[0].setComponents(c-a,p-h,f-g,w-v).normalize(),i[1].setComponents(c+a,p+h,f+g,w+v).normalize(),i[2].setComponents(c+l,p+d,f+_,w+y).normalize(),i[3].setComponents(c-l,p-d,f-_,w-y).normalize(),n)i[4].setComponents(o,u,m,b).normalize(),i[5].setComponents(c-o,p-u,f-m,w-b).normalize();else if(i[4].setComponents(c-o,p-u,f-m,w-b).normalize(),t===zn)i[5].setComponents(c+o,p+u,f+m,w+b).normalize();else if(t===ar)i[5].setComponents(o,u,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),bs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),bs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bs)}intersectsSprite(e){bs.center.set(0,0,0);let t=Jm.distanceTo(e.center);return bs.radius=.7071067811865476+t,bs.applyMatrix4(e.matrixWorld),this.intersectsSphere(bs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Po.x=i.normal.x>0?e.max.x:e.min.x,Po.y=i.normal.y>0?e.max.y:e.min.y,Po.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Po)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Hd=new ze,Jo=class s{constructor(){this.coordinateSystem=zn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];Hd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new as),n[i].setFromProjectionMatrix(Hd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new as),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var gr=class extends An{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},jo=new B,Qo=new B,Wd=new ze,Qr=new Rs,Lo=new Tn,ch=new B,Xd=new B,Cs=class extends zt{constructor(e=new ot,t=new gr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)jo.fromBufferAttribute(t,i-1),Qo.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=jo.distanceTo(Qo);e.setAttribute("lineDistance",new Ye(n,1))}else Ie("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Lo.copy(n.boundingSphere),Lo.applyMatrix4(i),Lo.radius+=r,e.ray.intersectsSphere(Lo)===!1)return;Wd.copy(i).invert(),Qr.copy(e.ray).applyMatrix4(Wd);let l=r/i.getMaxScaleOnAxis(),o=l*l,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=p,m=g-1;_<m;_+=c){let f=h.getX(_),v=h.getX(_+1),y=No(this,e,Qr,o,f,v,_);y&&t.push(y)}if(this.isLineLoop){let _=h.getX(g-1),m=h.getX(p),f=No(this,e,Qr,o,_,m,g-1);f&&t.push(f)}}else{let p=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let _=p,m=g-1;_<m;_+=c){let f=No(this,e,Qr,o,_,_+1,_);f&&t.push(f)}if(this.isLineLoop){let _=No(this,e,Qr,o,g-1,p,g-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let l=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function No(s,e,t,n,i,r,a){let l=s.geometry.attributes.position;if(jo.fromBufferAttribute(l,i),Qo.fromBufferAttribute(l,r),t.distanceSqToSegment(jo,Qo,ch,Xd)>n)return;ch.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(ch);if(!(c<e.near||c>e.far))return{distance:c,point:Xd.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var qd=new B,Yd=new B,ha=class extends Cs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)qd.fromBufferAttribute(t,i),Yd.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+qd.distanceTo(Yd);e.setAttribute("lineDistance",new Ye(n,1))}else Ie("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ua=class extends Cs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},xr=class extends An{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Kd=new ze,xh=new Rs,Do=new Tn,Uo=new B,da=class extends zt{constructor(e=new ot,t=new xr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Do.copy(n.boundingSphere),Do.applyMatrix4(i),Do.radius+=r,e.ray.intersectsSphere(Do)===!1)return;Kd.copy(i).invert(),xh.copy(e.ray).applyMatrix4(Kd);let l=r/i.getMaxScaleOnAxis(),o=l*l,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=u,_=p;g<_;g++){let m=c.getX(g);Uo.fromBufferAttribute(d,m),$d(Uo,m,o,i,e,t,this)}}else{let u=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let g=u,_=p;g<_;g++)Uo.fromBufferAttribute(d,g),$d(Uo,g,o,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let l=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function $d(s,e,t,n,i,r,a){let l=xh.distanceSqToPoint(s);if(l<t){let o=new B;xh.closestPointToPoint(s,o),o.applyMatrix4(n);let c=i.ray.origin.distanceTo(o);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:o,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var fa=class extends Bt{constructor(e=[],t=Xi,n,i,r,a,l,o,c,h){super(e,t,n,i,r,a,l,o,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},pa=class extends Bt{constructor(e,t,n,i,r,a,l,o,c){super(e,t,n,i,r,a,l,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ei=class extends Bt{constructor(e,t,n=Dn,i,r,a,l=St,o=St,c,h=hi,d=1){if(h!==hi&&h!==gi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,i,r,a,l,o,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new cr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ma=class extends ei{constructor(e,t=Dn,n=Xi,i,r,a=St,l=St,o,c=hi){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,i,r,a,l,o,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ga=class extends Bt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Nn=class s extends ot{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let l=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let o=[],c=[],h=[],d=[],u=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(o),this.setAttribute("position",new Ye(c,3)),this.setAttribute("normal",new Ye(h,3)),this.setAttribute("uv",new Ye(d,2));function g(_,m,f,v,y,b,w,M,x,S,C){let E=b/x,P=w/S,R=b/2,I=w/2,N=M/2,U=x+1,k=S+1,F=0,V=0,z=new B;for(let H=0;H<k;H++){let J=H*P-I;for(let te=0;te<U;te++){let ce=te*E-R;z[_]=ce*v,z[m]=J*y,z[f]=N,c.push(z.x,z.y,z.z),z[_]=0,z[m]=0,z[f]=M>0?1:-1,h.push(z.x,z.y,z.z),d.push(te/x),d.push(1-H/S),F+=1}}for(let H=0;H<S;H++)for(let J=0;J<x;J++){let te=u+J+U*H,ce=u+J+U*(H+1),K=u+(J+1)+U*(H+1),ae=u+(J+1)+U*H;o.push(te,ce,ae),o.push(ce,K,ae),V+=6}l.addGroup(p,V,C),p+=V,u+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var xa=class s extends ot{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],l=[],o=[],c=new B,h=new Le;a.push(0,0,0),l.push(0,0,1),o.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let p=n+d/t*i;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),l.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,o.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Ye(a,3)),this.setAttribute("normal",new Ye(l,3)),this.setAttribute("uv",new Ye(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},fn=class s extends ot{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:o};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],d=[],u=[],p=[],g=0,_=[],m=n/2,f=0;v(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Ye(d,3)),this.setAttribute("normal",new Ye(u,3)),this.setAttribute("uv",new Ye(p,2));function v(){let b=new B,w=new B,M=0,x=(t-e)/n;for(let S=0;S<=r;S++){let C=[],E=S/r,P=E*(t-e)+e;for(let R=0;R<=i;R++){let I=R/i,N=I*o+l,U=Math.sin(N),k=Math.cos(N);w.x=P*U,w.y=-E*n+m,w.z=P*k,d.push(w.x,w.y,w.z),b.set(U,x,k).normalize(),u.push(b.x,b.y,b.z),p.push(I,1-E),C.push(g++)}_.push(C)}for(let S=0;S<i;S++)for(let C=0;C<r;C++){let E=_[C][S],P=_[C+1][S],R=_[C+1][S+1],I=_[C][S+1];(e>0||C!==0)&&(h.push(E,P,I),M+=3),(t>0||C!==r-1)&&(h.push(P,R,I),M+=3)}c.addGroup(f,M,0),f+=M}function y(b){let w=g,M=new Le,x=new B,S=0,C=b===!0?e:t,E=b===!0?1:-1;for(let R=1;R<=i;R++)d.push(0,m*E,0),u.push(0,E,0),p.push(.5,.5),g++;let P=g;for(let R=0;R<=i;R++){let N=R/i*o+l,U=Math.cos(N),k=Math.sin(N);x.x=C*k,x.y=m*E,x.z=C*U,d.push(x.x,x.y,x.z),u.push(0,E,0),M.x=U*.5+.5,M.y=k*.5*E+.5,p.push(M.x,M.y),g++}for(let R=0;R<i;R++){let I=w+R,N=P+R;b===!0?h.push(N,N+1,I):h.push(N+1,N,I),S+=3}c.addGroup(f,S,b===!0?1:2),f+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},va=class s extends fn{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,l=Math.PI*2){super(0,e,t,n,i,r,a,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:l}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var os=class s extends ot{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,l=Math.floor(n),o=Math.floor(i),c=l+1,h=o+1,d=e/l,u=t/o,p=[],g=[],_=[],m=[];for(let f=0;f<h;f++){let v=f*u-a;for(let y=0;y<c;y++){let b=y*d-r;g.push(b,-v,0),_.push(0,0,1),m.push(y/l),m.push(1-f/o)}}for(let f=0;f<o;f++)for(let v=0;v<l;v++){let y=v+c*f,b=v+c*(f+1),w=v+1+c*(f+1),M=v+1+c*f;p.push(y,b,M),p.push(b,w,M)}this.setIndex(p),this.setAttribute("position",new Ye(g,3)),this.setAttribute("normal",new Ye(_,3)),this.setAttribute("uv",new Ye(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var zi=class s extends ot{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(a+l,Math.PI),c=0,h=[],d=new B,u=new B,p=[],g=[],_=[],m=[];for(let f=0;f<=n;f++){let v=[],y=f/n,b=a+y*l,w=e*Math.cos(b),M=Math.sqrt(e*e-w*w),x=0;f===0&&a===0?x=.5/t:f===n&&o===Math.PI&&(x=-.5/t);for(let S=0;S<=t;S++){let C=S/t,E=i+C*r;d.x=-M*Math.cos(E),d.y=w,d.z=M*Math.sin(E),g.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),m.push(C+x,1-y),v.push(c++)}h.push(v)}for(let f=0;f<n;f++)for(let v=0;v<t;v++){let y=h[f][v+1],b=h[f][v],w=h[f+1][v],M=h[f+1][v+1];(f!==0||a>0)&&p.push(y,b,M),(f!==n-1||o<Math.PI)&&p.push(b,w,M)}this.setIndex(p),this.setAttribute("position",new Ye(g,3)),this.setAttribute("normal",new Ye(_,3)),this.setAttribute("uv",new Ye(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Fs(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(Zd(i))i.isRenderTargetTexture?(Ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Zd(i[0])){let r=[];for(let a=0,l=i.length;a<l;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function pn(s){let e={};for(let t=0;t<s.length;t++){let n=Fs(s[t]);for(let i in n)e[i]=n[i]}return e}function Zd(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function jm(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Qh(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}var Vf={clone:Fs,merge:pn},Qm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,eg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,tn=class extends An{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qm,this.fragmentShader=eg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fs(e.uniforms),this.uniformsGroups=jm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Pe().setHex(i.value);break;case"v2":this.uniforms[n].value=new Le().fromArray(i.value);break;case"v3":this.uniforms[n].value=new B().fromArray(i.value);break;case"v4":this.uniforms[n].value=new nt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Ge().fromArray(i.value);break;case"m4":this.uniforms[n].value=new ze().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},el=class extends tn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},_t=class extends An{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$l,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},$t=class extends _t{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Le(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Je(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return kn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){kn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var vr=class extends An{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},tl=class extends An{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function rs(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function ea(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function tg(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Jd(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let l=t[r]*e;for(let o=0;o!==e;++o)i[a++]=s[l+o]}return i}function ng(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}var fi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let l=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let o=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let l=n+a>>>1;e<t[l]?a=l:n=l+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},nl=class extends fi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ph,endingEnd:ph}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,l=i[r],o=i[a];if(l===void 0)switch(this.getSettings_().endingStart){case mh:r=e,l=2*t-n;break;case gh:r=i.length-2,l=t+i[r]-i[r+1];break;default:r=e,l=n}if(o===void 0)switch(this.getSettings_().endingEnd){case mh:a=e,o=2*n-t;break;case gh:a=1,o=n+i[1]-i[0];break;default:a=e-1,o=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(o-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(n-t)/(i-t),_=g*g,m=_*g,f=-u*m+2*u*_-u*g,v=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*g+1,y=(-1-p)*m+(1.5+p)*_+.5*g,b=p*m-p*_;for(let w=0;w!==l;++w)r[w]=f*a[h+w]+v*a[c+w]+y*a[o+w]+b*a[d+w];return r}},il=class extends fi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=(n-t)/(i-t),d=1-h;for(let u=0;u!==l;++u)r[u]=a[c+u]*d+a[o+u]*h;return r}},sl=class extends fi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},rl=class extends fi{interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(n-t)/(i-t),_=1-g;for(let m=0;m!==l;++m)r[m]=a[c+m]*_+a[o+m]*g;return r}let u=l*2,p=e-1;for(let g=0;g!==l;++g){let _=a[c+g],m=a[o+g],f=p*u+g*2,v=d[f],y=d[f+1],b=e*u+g*2,w=h[b],M=h[b+1],x=sg(n,t,v,w,i);r[g]=Hf(x,_,y,M,m)}return r}};function Hf(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function ig(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function sg(s,e,t,n,i){let r=(s-e)/(i-e);for(let a=0;a<8;a++){let l=Hf(r,e,t,n,i)-s;if(Math.abs(l)<1e-10)break;let o=ig(r,e,t,n,i);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-l/o))}return r}var En=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=rs(t,this.TimeBufferType),this.values=rs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:rs(e.times,Array),values:rs(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),ea(e.settings)&&(n.settings={inTangents:rs(e.settings.inTangents,Array),outTangents:rs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new il(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new rl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ws:t=this.InterpolantFactoryMethodDiscrete;break;case Ts:t=this.InterpolantFactoryMethodLinear;break;case zo:t=this.InterpolantFactoryMethodSmooth;break;case fh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ie("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ws;case this.InterpolantFactoryMethodLinear:return Ts;case this.InterpolantFactoryMethodSmooth:return zo;case this.InterpolantFactoryMethodBezier:return fh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;ea(this.settings)&&(jd(this.settings.inTangents,e),jd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;ea(this.settings)&&(Qd(this.settings.inTangents,e),Qd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Oe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Oe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==r;l++){let o=n[l];if(typeof o=="number"&&isNaN(o)){Oe("KeyframeTrack: Time is not a valid number.",this,l,o),e=!1;break}if(a!==null&&a>o){Oe("KeyframeTrack: Out of order keys.",this,l,o,a),e=!1;break}a=o}if(i!==void 0&&mm(i))for(let l=0,o=i.length;l!==o;++l){let c=i[l];if(isNaN(c)){Oe("KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===zo,r=e.length-1,a=1;for(let l=1;l<r;++l){let o=!1,c=e[l],h=e[l+1];if(c!==h&&(l!==1||c!==e[0]))if(i)o=!0;else{let d=l*n,u=d-n,p=d+n;for(let g=0;g!==n;++g){let _=t[d+g];if(_!==t[u+g]||_!==t[p+g]){o=!0;break}}}if(o){if(l!==a){e[a]=e[l];let d=l*n,u=a*n;for(let p=0;p!==n;++p)t[u+p]=t[d+p]}++a}}if(r>0){e[a]=e[r];for(let l=r*n,o=a*n,c=0;c!==n;++c)t[o+c]=t[l+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,ea(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function jd(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function Qd(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=Ts;var ki=class extends En{constructor(e,t,n){super(e,t,n)}};ki.prototype.ValueTypeName="bool";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=ws;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var _a=class extends En{constructor(e,t,n,i){super(e,t,n,i)}};_a.prototype.ValueTypeName="color";var Gi=class extends En{constructor(e,t,n,i){super(e,t,n,i)}};Gi.prototype.ValueTypeName="number";var al=class extends fi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(n-t)/(i-t),c=e*l;for(let h=c+l;c!==h;c+=4)pt.slerpFlat(r,0,a,c-l,a,c,o);return r}},Vi=class extends En{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new al(this.times,this.values,this.getValueSize(),e)}};Vi.prototype.ValueTypeName="quaternion";Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Hi=class extends En{constructor(e,t,n){super(e,t,n)}};Hi.prototype.ValueTypeName="string";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=ws;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var ls=class extends En{constructor(e,t,n,i){super(e,t,n,i)}};ls.prototype.ValueTypeName="vector";var ya=class{constructor(e="",t=-1,n=[],i=Rf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=xi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,l=n.length;a!==l;++a)t.push(ag(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(En.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let l=0;l<r;l++){let o=[],c=[];o.push((l+r-1)%r,l,(l+1)%r),c.push(0,1,0);let h=tg(o);o=Jd(o,1,h),c=Jd(c,1,h),!i&&o[0]===0&&(o.push(r),c.push(c[0])),a.push(new Gi(".morphTargetInfluences["+t[l].name+"]",o,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let l=0,o=e.length;l<o;l++){let c=e[l],h=c.name.match(r);if(h&&h.length>1){let d=h[1],u=i[d];u||(i[d]=u=[]),u.push(c)}}let a=[];for(let l in i)a.push(this.CreateFromMorphTargetSequence(l,i[l],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function rg(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Gi;case"vector":case"vector2":case"vector3":case"vector4":return ls;case"color":return _a;case"quaternion":return Vi;case"bool":case"boolean":return ki;case"string":return Hi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function ag(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=rg(s.type);if(s.times===void 0){let n=[],i=[];ng(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),ea(s.settings)&&(t.settings={inTangents:rs(s.settings.inTangents,Float32Array),outTangents:rs(s.settings.outTangents,Float32Array)}),t}var ci={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(ef(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!ef(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function ef(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var ol=class{constructor(e,t,n){let i=this,r=!1,a=0,l=0,o,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,l),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,l),a===l&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Wf=new ol,pi=class{constructor(e){this.manager=e!==void 0?e:Wf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};pi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ni={},vh=class extends Error{constructor(e,t){super(e),this.response=t}},_r=class extends pi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ci.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Ni[e]!==void 0){Ni[e].push({onLoad:t,onProgress:n,onError:i});return}Ni[e]=[],Ni[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),l=this.mimeType,o=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ie("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Ni[e],d=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=u?parseInt(u):0,g=p!==0,_=0,m=new ReadableStream({start(f){v();function v(){d.read().then(({done:y,value:b})=>{if(y)f.close();else{_+=b.byteLength;let w=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:p});for(let M=0,x=h.length;M<x;M++){let S=h[M];S.onProgress&&S.onProgress(w)}f.enqueue(b),v()}},y=>{f.error(y)})}}});return new Response(m)}else throw new vh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(o){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,l));case"json":return c.json();default:if(l==="")return c.text();{let d=/charset="?([^;"\s]*)"?/i.exec(l),u=d&&d[1]?d[1].toLowerCase():void 0,p=new TextDecoder(u);return c.arrayBuffer().then(g=>p.decode(g))}}}).then(c=>{ci.add(`file:${e}`,c);let h=Ni[e];delete Ni[e];for(let d=0,u=h.length;d<u;d++){let p=h[d];p.onLoad&&p.onLoad(c)}}).catch(c=>{let h=Ni[e];if(h===void 0)throw this.manager.itemError(e),c;delete Ni[e];for(let d=0,u=h.length;d<u;d++){let p=h[d];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var er=new WeakMap,ll=class extends pi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ci.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=er.get(a);d===void 0&&(d=[],er.set(a,d)),d.push({onLoad:t,onError:i})}return a}let l=or("img");function o(){h(),t&&t(this);let d=er.get(this)||[];for(let u=0;u<d.length;u++){let p=d[u];p.onLoad&&p.onLoad(this)}er.delete(this),r.manager.itemEnd(e)}function c(d){h(),i&&i(d),ci.remove(`image:${e}`);let u=er.get(this)||[];for(let p=0;p<u.length;p++){let g=u[p];g.onError&&g.onError(d)}er.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){l.removeEventListener("load",o,!1),l.removeEventListener("error",c,!1)}return l.addEventListener("load",o,!1),l.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),ci.add(`image:${e}`,l),r.manager.itemStart(e),l.fetchPriority=this.priority,l.src=e,l}};var Ma=class extends pi{constructor(e){super(e)}load(e,t,n,i){let r=new Bt,a=new ll(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(l){r.image=l,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},yr=class extends zt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var hh=new ze,tf=new B,nf=new B,Mr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Le(512,512),this.mapType=Rn,this.map=null,this.mapPass=null,this.matrix=new ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new as,this._frameExtents=new Le(1,1),this._viewportCount=1,this._viewports=[new nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;tf.setFromMatrixPosition(e.matrixWorld),t.position.copy(tf),nf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(nf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){hh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(hh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,l=i?i.w/r.y:1,o=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===ar||e.reversedDepth?t.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),t.multiply(hh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Fo=new B,Oo=new pt,li=new B,Sa=class extends zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ze,this.projectionMatrix=new ze,this.projectionMatrixInverse=new ze,this.coordinateSystem=zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Fo,Oo,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fo,Oo,li.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Fo,Oo,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fo,Oo,li.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},ss=new B,sf=new Le,rf=new Le,Ot=class extends Sa{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=As*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ta*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return As*2*Math.atan(Math.tan(ta*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ss.x,ss.y).multiplyScalar(-e/ss.z),ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ss.x,ss.y).multiplyScalar(-e/ss.z)}getViewSize(e,t){return this.getViewBounds(e,sf,rf),t.subVectors(rf,sf)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ta*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/o,t-=a.offsetY*n/c,i*=a.width/o,n*=a.height/c}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},_h=class extends Mr{constructor(){super(new Ot(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=As*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ba=class extends yr{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new _h}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},yh=class extends Mr{constructor(){super(new Ot(90,1,.5,500)),this.isPointLightShadow=!0}},wa=class extends yr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new yh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ti=class extends Sa{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,l=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=h*this.view.offsetY,o=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Mh=class extends Mr{constructor(){super(new ti(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Is=class extends yr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.shadow=new Mh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Wi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Ta=class extends ot{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var uh=new WeakMap,Aa=class extends pi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ie("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ie("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ci.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{uh.has(a)===!0?(i&&i(uh.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let l={};l.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",l.headers=this.requestHeader,l.priority=this.priority,l.cache=this.cache,l.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let o=fetch(e,l).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ci.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),uh.set(o,c),ci.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ci.add(`image-bitmap:${e}`,o),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var tr=-90,nr=1,Sr=class extends zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ot(tr,nr,e,t);i.layers=this.layers,this.add(i);let r=new Ot(tr,nr,e,t);r.layers=this.layers,this.add(r);let a=new Ot(tr,nr,e,t);a.layers=this.layers,this.add(a);let l=new Ot(tr,nr,e,t);l.layers=this.layers,this.add(l);let o=new Ot(tr,nr,e,t);o.layers=this.layers,this.add(o);let c=new Ot(tr,nr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,l,o]=t;for(let c of t)this.remove(c);if(e===zn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===ar)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},cl=class extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var eu="\\[\\]\\.:\\/",og=new RegExp("["+eu+"]","g"),tu="[^"+eu+"]",lg="[^"+eu.replace("\\.","")+"]",cg=/((?:WC+[\/:])*)/.source.replace("WC",tu),hg=/(WCOD+)?/.source.replace("WCOD",lg),ug=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tu),dg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tu),fg=new RegExp("^"+cg+hg+ug+dg+"$"),pg=["material","materials","bones","map"],Bo=["__proto__","constructor","prototype"],Sh=class{constructor(e,t,n){let i=n||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},xt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(og,"")}static parseTrackName(e){let t=fg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);pg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===t||l.uuid===t)return l;let o=n(l.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ie("PropertyBinding: No target node found for track: "+this.path+".");return}if(Bo.includes(n)||Bo.includes(t.objectIndex)||Bo.includes(i)||Bo.includes(r)){Oe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Oe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Oe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Oe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Oe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Oe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;Oe("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Oe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xt.Composite=Sh;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Gy=new Float32Array(1);var bh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};var Di=mg();function mg(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let o=0;o<256;++o){let c=o-127;c<-27?(n[o]=0,n[o|256]=32768,i[o]=24,i[o|256]=24):c<-14?(n[o]=1024>>-c-14,n[o|256]=1024>>-c-14|32768,i[o]=-c-1,i[o|256]=-c-1):c<=15?(n[o]=c+15<<10,n[o|256]=c+15<<10|32768,i[o]=13,i[o|256]=13):c<128?(n[o]=31744,n[o|256]=64512,i[o]=24,i[o|256]=24):(n[o]=31744,n[o|256]=64512,i[o]=13,i[o|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),l=new Uint32Array(64);for(let o=1;o<1024;++o){let c=o<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[o]=c|h}for(let o=1024;o<2048;++o)r[o]=939524096+(o-1024<<13);for(let o=1;o<31;++o)a[o]=o<<23;a[31]=1199570944,a[32]=2147483648;for(let o=33;o<63;++o)a[o]=2147483648+(o-32<<23);a[63]=3347054592;for(let o=1;o<64;++o)o!==32&&(l[o]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:l}}function gg(s){Math.abs(s)>65504&&Ie("DataUtils.toHalfFloat(): Value out of range."),s=Je(s,-65504,65504),Di.floatView[0]=s;let e=Di.uint32View[0],t=e>>23&511;return Di.baseTable[t]+((e&8388607)>>Di.shiftTable[t])}function xg(s){let e=s>>10;return Di.uint32View[0]=Di.mantissaTable[Di.offsetTable[e]+(s&1023)]+Di.exponentTable[e],Di.floatView[0]}var br=class{static toHalfFloat(e){return gg(e)}static fromHalfFloat(e){return xg(e)}};function nu(s,e,t,n){let i=vg(n);switch(t){case Vh:return s*e;case ml:return s*e/i.components*i.byteLength;case gl:return s*e/i.components*i.byteLength;case hs:return s*e*2/i.components*i.byteLength;case xl:return s*e*2/i.components*i.byteLength;case Hh:return s*e*3/i.components*i.byteLength;case sn:return s*e*4/i.components*i.byteLength;case vl:return s*e*4/i.components*i.byteLength;case Pa:case La:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Na:case Da:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case yl:case Sl:return Math.max(s,16)*Math.max(e,8)/4;case _l:case Ml:return Math.max(s,8)*Math.max(e,8)/2;case bl:case wl:case Al:case El:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Tl:case Ua:case Rl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Cl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Il:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Pl:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Nl:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Dl:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Fl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Ol:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Bl:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case zl:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case kl:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Gl:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Vl:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Hl:case Wl:case Xl:return Math.ceil(s/4)*Math.ceil(e/4)*16;case ql:case Yl:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Fa:case Kl:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function vg(s){switch(s){case Rn:case Bh:return{byteLength:1,components:1};case Er:case zh:case Zt:return{byteLength:2,components:1};case fl:case pl:return{byteLength:2,components:4};case Dn:case dl:case nn:return{byteLength:4,components:1};case kh:case Gh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function dp(){let s=null,e=!1,t=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function yg(s){let e=new WeakMap;function t(o,c){let h=o.array,d=o.usage,u=h.byteLength,p=s.createBuffer();s.bindBuffer(c,p),s.bufferData(c,h,d),o.onUploadCallback();let g;if(h instanceof Float32Array)g=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=s.HALF_FLOAT;else if(h instanceof Uint16Array)g=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=s.SHORT;else if(h instanceof Uint32Array)g=s.UNSIGNED_INT;else if(h instanceof Int32Array)g=s.INT;else if(h instanceof Int8Array)g=s.BYTE;else if(h instanceof Uint8Array)g=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,h){let d=c.array,u=c.updateRanges;if(s.bindBuffer(h,o),u.length===0)s.bufferSubData(h,0,d);else{u.sort(i);let p=0;for(let g=1;g<u.length;g++){let _=u[p],m=u[g];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++p,u[p]=m)}u.length=p+1;for(let g=0,_=u.length;g<_;g++){let m=u[g];s.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o,c){return o.start-c.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(s.deleteBuffer(c.buffer),e.delete(o))}function l(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=e.get(o);if(h===void 0)e.set(o,t(o,c));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,c),h.version=o.version}}return{get:r,remove:a,update:l}}var Mg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sg=`#ifdef USE_ALPHAHASH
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
#endif`,bg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ag=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Eg=`#ifdef USE_AOMAP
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
#endif`,Rg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cg=`#ifdef USE_BATCHING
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
#endif`,Ig=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ng=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dg=`#ifdef USE_IRIDESCENCE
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
#endif`,Ug=`#ifdef USE_BUMPMAP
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
#endif`,Fg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Og=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Gg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Hg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Wg=`#define PI 3.141592653589793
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
} // validated`,Xg=`vec3 transformedNormal = objectNormal;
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
#endif`,qg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Kg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$g=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jg=`#ifdef USE_ENVMAP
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
#endif`,Qg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,e0=`#ifdef USE_ENVMAP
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
#endif`,t0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,n0=`#ifdef USE_ENVMAP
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
#endif`,i0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,s0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,r0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,a0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,o0=`#ifdef USE_GRADIENTMAP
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
}`,l0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,c0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,h0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,u0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,d0=`#ifdef USE_ANISOTROPY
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
#endif`,f0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,p0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,m0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,g0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,x0=`PhysicalMaterial material;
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
#endif`,v0=`uniform sampler2D dfgLUT;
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
}`,_0=`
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
#endif`,y0=`#if defined( RE_IndirectDiffuse )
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
#endif`,M0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,S0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,b0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,w0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,E0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,R0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,C0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,I0=`#if defined( USE_POINTS_UV )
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
#endif`,P0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,L0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,N0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,D0=`#if defined( USE_MORPHCOLORS )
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
#endif`,U0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F0=`#ifdef USE_MORPHTARGETS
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
#endif`,O0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,z0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,k0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,H0=`#ifdef USE_NORMALMAP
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
#endif`,W0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,X0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,q0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Y0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,K0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Z0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,J0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,j0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Q0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ex=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ix=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rx=`float getShadowMask() {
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
}`,ax=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ox=`#ifdef USE_SKINNING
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
#endif`,lx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cx=`#ifdef USE_SKINNING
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
#endif`,hx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ux=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,px=`#ifdef USE_TRANSMISSION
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
#endif`,mx=`#ifdef USE_TRANSMISSION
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
#endif`,gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_x=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,yx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mx=`uniform sampler2D t2D;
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
}`,Sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bx=`uniform float backgroundBlurriness;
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
}`,wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ax=`#include <common>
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
}`,Ex=`#if DEPTH_PACKING == 3200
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
}`,Rx=`#define DISTANCE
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
}`,Cx=`#define DISTANCE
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
}`,Ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Px=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lx=`uniform float scale;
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
}`,Nx=`uniform vec3 diffuse;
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
}`,Dx=`#include <common>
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
}`,Ux=`uniform vec3 diffuse;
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
}`,Fx=`#define LAMBERT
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
}`,Ox=`#define LAMBERT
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
}`,Bx=`#define MATCAP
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
}`,zx=`#define MATCAP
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
}`,kx=`#define NORMAL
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
}`,Gx=`#define NORMAL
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
}`,Vx=`#define PHONG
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
}`,Hx=`#define PHONG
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
}`,Wx=`#define STANDARD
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
}`,Xx=`#define STANDARD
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
}`,qx=`#define TOON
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
}`,Yx=`#define TOON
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
}`,Kx=`uniform float size;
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
}`,$x=`uniform vec3 diffuse;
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
}`,Zx=`#include <common>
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
}`,Jx=`uniform vec3 color;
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
}`,jx=`uniform float rotation;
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
}`,Qx=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:Mg,alphahash_pars_fragment:Sg,alphamap_fragment:bg,alphamap_pars_fragment:wg,alphatest_fragment:Tg,alphatest_pars_fragment:Ag,aomap_fragment:Eg,aomap_pars_fragment:Rg,batching_pars_vertex:Cg,batching_vertex:Ig,begin_vertex:Pg,beginnormal_vertex:Lg,bsdfs:Ng,iridescence_fragment:Dg,bumpmap_pars_fragment:Ug,clipping_planes_fragment:Fg,clipping_planes_pars_fragment:Og,clipping_planes_pars_vertex:Bg,clipping_planes_vertex:zg,color_fragment:kg,color_pars_fragment:Gg,color_pars_vertex:Vg,color_vertex:Hg,common:Wg,defaultnormal_vertex:Xg,displacementmap_pars_vertex:qg,displacementmap_vertex:Yg,emissivemap_fragment:Kg,emissivemap_pars_fragment:$g,colorspace_fragment:Zg,colorspace_pars_fragment:Jg,envmap_fragment:jg,envmap_common_pars_fragment:Qg,envmap_pars_fragment:e0,envmap_pars_vertex:t0,envmap_physical_pars_fragment:d0,envmap_vertex:n0,fog_vertex:i0,fog_pars_vertex:s0,fog_fragment:r0,fog_pars_fragment:a0,gradientmap_pars_fragment:o0,lightmap_pars_fragment:l0,lights_lambert_fragment:c0,lights_lambert_pars_fragment:h0,lights_pars_begin:u0,lights_toon_fragment:f0,lights_toon_pars_fragment:p0,lights_phong_fragment:m0,lights_phong_pars_fragment:g0,lights_physical_fragment:x0,lights_physical_pars_fragment:v0,lights_fragment_begin:_0,lights_fragment_maps:y0,lights_fragment_end:M0,lightprobes_pars_fragment:S0,logdepthbuf_fragment:b0,logdepthbuf_pars_fragment:w0,logdepthbuf_pars_vertex:T0,logdepthbuf_vertex:A0,map_fragment:E0,map_pars_fragment:R0,map_particle_fragment:C0,map_particle_pars_fragment:I0,metalnessmap_fragment:P0,metalnessmap_pars_fragment:L0,morphinstance_vertex:N0,morphcolor_vertex:D0,morphnormal_vertex:U0,morphtarget_pars_vertex:F0,morphtarget_vertex:O0,normal_fragment_begin:B0,normal_fragment_maps:z0,normal_pars_fragment:k0,normal_pars_vertex:G0,normal_vertex:V0,normalmap_pars_fragment:H0,clearcoat_normal_fragment_begin:W0,clearcoat_normal_fragment_maps:X0,clearcoat_pars_fragment:q0,iridescence_pars_fragment:Y0,opaque_fragment:K0,packing:$0,premultiplied_alpha_fragment:Z0,project_vertex:J0,dithering_fragment:j0,dithering_pars_fragment:Q0,roughnessmap_fragment:ex,roughnessmap_pars_fragment:tx,shadowmap_pars_fragment:nx,shadowmap_pars_vertex:ix,shadowmap_vertex:sx,shadowmask_pars_fragment:rx,skinbase_vertex:ax,skinning_pars_vertex:ox,skinning_vertex:lx,skinnormal_vertex:cx,specularmap_fragment:hx,specularmap_pars_fragment:ux,tonemapping_fragment:dx,tonemapping_pars_fragment:fx,transmission_fragment:px,transmission_pars_fragment:mx,uv_pars_fragment:gx,uv_pars_vertex:xx,uv_vertex:vx,worldpos_vertex:_x,background_vert:yx,background_frag:Mx,backgroundCube_vert:Sx,backgroundCube_frag:bx,cube_vert:wx,cube_frag:Tx,depth_vert:Ax,depth_frag:Ex,distance_vert:Rx,distance_frag:Cx,equirect_vert:Ix,equirect_frag:Px,linedashed_vert:Lx,linedashed_frag:Nx,meshbasic_vert:Dx,meshbasic_frag:Ux,meshlambert_vert:Fx,meshlambert_frag:Ox,meshmatcap_vert:Bx,meshmatcap_frag:zx,meshnormal_vert:kx,meshnormal_frag:Gx,meshphong_vert:Vx,meshphong_frag:Hx,meshphysical_vert:Wx,meshphysical_frag:Xx,meshtoon_vert:qx,meshtoon_frag:Yx,points_vert:Kx,points_frag:$x,shadow_vert:Zx,shadow_frag:Jx,sprite_vert:jx,sprite_frag:Qx},Va=class extends Lt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new fa(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Nn(5,5,5),r=new tn({name:"CubemapFromEquirect",uniforms:Fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:Ls});r.uniforms.tEquirect.value=t;let a=new ct(i,r),l=t.minFilter;return t.minFilter===Sn&&(t.minFilter=vt),new Sr(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},ec=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Sr(1,10,null),this._boxMesh=new ct(new Nn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Xi||e.mapping===cs?(this._cubemapMaterial===null&&(this._cubemapMaterial=qf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Xf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function tc(s,e,t){return new Va(s,{minFilter:Sn,generateMipmaps:e,type:Zt,colorSpace:Mn,depthBuffer:t})}function Pr(s,e,t){return new tn({name:s,uniforms:e,vertexShader:Xe.cube_vert,fragmentShader:t,side:an,blending:Ls,depthTest:!1,depthWrite:!1})}function Xf(s){return Pr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function qf(s){return Pr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ev=256,Yf=256,tv=512,ru=class{constructor(e){this._cubeMapGenerator=new ec(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(za(6/r),16),ev),l=Math.min(2*a,Yf),o=2/l,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-o*o/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=tc(a,!1,!1),n.texture.minFilter=vt);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=nv());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/l),u.sourceSize.value=l,u.radius.value=a>16?Math.ceil(4*h/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===Xi||e.mapping===cs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(za(i),Yf),tv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=tc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function nv(){return Pr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Me={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},_i={basic:{uniforms:pn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:pn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Pe(0)},envMapIntensity:{value:1}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:pn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:pn([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:pn([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new Pe(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:pn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:pn([Me.points,Me.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:pn([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:pn([Me.common,Me.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:pn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:pn([Me.sprite,Me.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distance:{uniforms:pn([Me.common,Me.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distance_vert,fragmentShader:Xe.distance_frag},shadow:{uniforms:pn([Me.lights,Me.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};_i.physical={uniforms:pn([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};var jl={r:0,b:0,g:0},iv=new ze,fp=new Ge;fp.set(-1,0,0,0,1,0,0,0,1);function sv(s,e,t,n,i,r){let a=new Pe(0),l=i===!0?0:1,o,c,h=null,d=0,u=null,p=new WeakMap,g=null;function _(w){let M=w.isScene===!0?w.background:null;if(M&&M.isTexture){let x=M.mapping;(x===Xi||x===cs||x===Ds||x===Ca)&&w.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(w):M=e.get(M)}return M}function m(w){let M=w.background,x=p.get(w);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},p.set(w,x));let S=w.backgroundBlurriness;if(x.texture!==M||x.version!==M.pmremVersion||x.blurriness!==S){let C=M.image;if(!(C&&(M.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;g===null&&(g=new ru(s)),x.renderTarget=g.fromTexture(M,S,x.renderTarget),x.texture!==M&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),M.addEventListener("dispose",x.onTextureDispose),x.texture=M),x.version=M.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function f(w){let M=!1,x=_(w);x===null?y(a,l):x&&x.isColor&&(y(x,1),M=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(w,M){let x=_(M);x&&x.isCubeTexture?(c===void 0&&(c=new ct(new Nn(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:Fs(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,C,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(iv.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(fp),c.material.toneMapped=Ze.getTransfer(x.colorSpace)!==dt,(h!==x||d!==x.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,u=s.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(o===void 0&&(o=new ct(new os(2,2),new tn({name:"BackgroundMaterial",uniforms:Fs(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=x,o.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,o.material.toneMapped=Ze.getTransfer(x.colorSpace)!==dt,x.matrixAutoUpdate===!0&&x.updateMatrix(),o.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||u!==s.toneMapping)&&(o.material.needsUpdate=!0,h=x,d=x.version,u=s.toneMapping),o.layers.enableAll(),w.unshift(o,o.geometry,o.material,0,0,null))}function y(w,M){w.getRGB(jl,Qh(s)),t.buffers.color.setClear(jl.r,jl.g,jl.b,M,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(w,M=1){a.set(w),l=M,y(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,y(a,l)},render:f,addToRenderList:v,dispose:b}}function rv(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null),r=i,a=!1;function l(P,R,I,N,U){let k=!1,F=d(P,N,I,R);r!==F&&(r=F,c(r.object)),k=p(P,N,I,U),k&&g(P,N,I,U),U!==null&&e.update(U,s.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,b(P,R,I,N),U!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function o(){return s.createVertexArray()}function c(P){return s.bindVertexArray(P)}function h(P){return s.deleteVertexArray(P)}function d(P,R,I,N){let U=N.wireframe===!0,k=n[R.id];k===void 0&&(k={},n[R.id]=k);let F=P.isInstancedMesh===!0?P.id:0,V=k[F];V===void 0&&(V={},k[F]=V);let z=V[I.id];z===void 0&&(z={},V[I.id]=z);let H=z[U];return H===void 0&&(H=u(o()),z[U]=H),H}function u(P){let R=[],I=[],N=[];for(let U=0;U<t;U++)R[U]=0,I[U]=0,N[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:I,attributeDivisors:N,object:P,attributes:{},index:null}}function p(P,R,I,N){let U=r.attributes,k=R.attributes,F=0,V=I.getAttributes();for(let z in V)if(V[z].location>=0){let J=U[z],te=k[z];if(te===void 0&&(z==="instanceMatrix"&&P.instanceMatrix&&(te=P.instanceMatrix),z==="instanceColor"&&P.instanceColor&&(te=P.instanceColor)),J===void 0||J.attribute!==te||te&&J.data!==te.data)return!0;F++}return r.attributesNum!==F||r.index!==N}function g(P,R,I,N){let U={},k=R.attributes,F=0,V=I.getAttributes();for(let z in V)if(V[z].location>=0){let J=k[z];J===void 0&&(z==="instanceMatrix"&&P.instanceMatrix&&(J=P.instanceMatrix),z==="instanceColor"&&P.instanceColor&&(J=P.instanceColor));let te={};te.attribute=J,J&&J.data&&(te.data=J.data),U[z]=te,F++}r.attributes=U,r.attributesNum=F,r.index=N}function _(){let P=r.newAttributes;for(let R=0,I=P.length;R<I;R++)P[R]=0}function m(P){f(P,0)}function f(P,R){let I=r.newAttributes,N=r.enabledAttributes,U=r.attributeDivisors;I[P]=1,N[P]===0&&(s.enableVertexAttribArray(P),N[P]=1),U[P]!==R&&(s.vertexAttribDivisor(P,R),U[P]=R)}function v(){let P=r.newAttributes,R=r.enabledAttributes;for(let I=0,N=R.length;I<N;I++)R[I]!==P[I]&&(s.disableVertexAttribArray(I),R[I]=0)}function y(P,R,I,N,U,k,F){F===!0?s.vertexAttribIPointer(P,R,I,U,k):s.vertexAttribPointer(P,R,I,N,U,k)}function b(P,R,I,N){_();let U=N.attributes,k=I.getAttributes(),F=R.defaultAttributeValues;for(let V in k){let z=k[V];if(z.location>=0){let H=U[V];if(H===void 0&&(V==="instanceMatrix"&&P.instanceMatrix&&(H=P.instanceMatrix),V==="instanceColor"&&P.instanceColor&&(H=P.instanceColor)),H!==void 0){let J=H.normalized,te=H.itemSize,ce=e.get(H);if(ce===void 0)continue;let K=ce.buffer,ae=ce.type,re=ce.bytesPerElement,ye=ae===s.INT||ae===s.UNSIGNED_INT||H.gpuType===dl;if(H.isInterleavedBufferAttribute){let de=H.data,De=de.isInterleavedBuffer===!0?de.stride:de.itemSize,mt=H.offset;if(de.isInstancedInterleavedBuffer||de.isInstancedBufferAttribute){for(let Se=0;Se<z.locationSize;Se++)f(z.location+Se,de.meshPerAttribute);P.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Se=0;Se<z.locationSize;Se++)m(z.location+Se);s.bindBuffer(s.ARRAY_BUFFER,K);for(let Se=0;Se<z.locationSize;Se++)y(z.location+Se,te/z.locationSize,ae,J,De*re,(mt+te/z.locationSize*Se)*re,ye)}else{if(H.isInstancedBufferAttribute){for(let de=0;de<z.locationSize;de++)f(z.location+de,H.meshPerAttribute);P.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let de=0;de<z.locationSize;de++)m(z.location+de);s.bindBuffer(s.ARRAY_BUFFER,K);for(let de=0;de<z.locationSize;de++)y(z.location+de,te/z.locationSize,ae,J,te*re,te/z.locationSize*de*re,ye)}}else if(F!==void 0){let J=F[V];if(J!==void 0)switch(J.length){case 2:s.vertexAttrib2fv(z.location,J);break;case 3:s.vertexAttrib3fv(z.location,J);break;case 4:s.vertexAttrib4fv(z.location,J);break;default:s.vertexAttrib1fv(z.location,J)}}}}v()}function w(){C();for(let P in n){let R=n[P];for(let I in R){let N=R[I];for(let U in N){let k=N[U];for(let F in k)h(k[F].object),delete k[F];delete N[U]}}delete n[P]}}function M(P){if(n[P.id]===void 0)return;let R=n[P.id];for(let I in R){let N=R[I];for(let U in N){let k=N[U];for(let F in k)h(k[F].object),delete k[F];delete N[U]}}delete n[P.id]}function x(P){for(let R in n){let I=n[R];for(let N in I){let U=I[N];if(U[P.id]===void 0)continue;let k=U[P.id];for(let F in k)h(k[F].object),delete k[F];delete U[P.id]}}}function S(P){for(let R in n){let I=n[R],N=P.isInstancedMesh===!0?P.id:0,U=I[N];if(U!==void 0){for(let k in U){let F=U[k];for(let V in F)h(F[V].object),delete F[V];delete U[k]}delete I[N],Object.keys(I).length===0&&delete n[R]}}}function C(){E(),a=!0,r!==i&&(r=i,c(r.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:l,reset:C,resetDefaultState:E,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function av(s,e,t){let n;function i(o){n=o}function r(o,c){s.drawArrays(n,o,c),t.update(c,n,1)}function a(o,c,h){h!==0&&(s.drawArraysInstanced(n,o,c,h),t.update(c,n,h))}function l(o,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];t.update(u,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function ov(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(x){return!(x!==sn&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(x){let S=x===Zt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Rn&&x!==nn&&!S&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function o(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=o(c);h!==c&&(Ie("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),f=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),M=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:w,samples:M}}function lv(s){let e=this,t=null,n=0,i=!1,r=!1,a=new Jn,l=new Ge,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||n!==0||i;return i=u,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,p){let g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,f=s.get(d);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,y=v*4,b=f.clippingState||null;o.value=b,b=h(g,u,y,p);for(let w=0;w!==y;++w)b[w]=t[w];f.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){o.value!==t&&(o.value=t,o.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,p,g){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=o.value,g!==!0||m===null){let f=p+_*4,v=u.matrixWorldInverse;l.getNormalMatrix(v),(m===null||m.length<f)&&(m=new Float32Array(f));for(let y=0,b=p;y!==_;++y,b+=4)a.copy(d[y]).applyMatrix4(v,l),a.normal.toArray(m,b),m[b+3]=a.constant}o.value=m,o.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var Kf=256,cv=3,hv=20,pp=256,mp=16,uv=3,dv=new B,fv=new Pe,Ir=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ec(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:l=dv}=r,o=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=o.autoClear,u=o.autoClearColor,p=o.autoClearDepth,g=o.autoClearStencil,_=e.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,_===null&&(e.background=o.getClearColor(fv));let m=new Sr(n,i,h);return m.position.copy(l),m.update(o,e),o.autoClear=d,o.autoClearColor=u,o.autoClearDepth=p,o.autoClearStencil=g,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Kf,za(e))}_fromTexture(e,t){e.mapping===Xi||e.mapping===cs?this._setSize(e.image.length===0?Kf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=tc(e,!1,!1),n=Math.log2(e)-cv;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=tc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=pv(),this._integrationMaterial=mv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/mp);for(let a=0;a<=n;a++){let l=s.lodToRoughness(a,n);if(a>n-uv)r.roughness.value=l,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let o=l>0?Math.log2(t)+.5*Math.log2(6/(pp*Math.pow(l,4)))+.5:0;i.roughness.value=l,i.lodBias.value=o,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=gv());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function pv(){return Pr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${pp}u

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
	`)}function mv(){return Pr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:mp}},`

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
	`)}function gv(){return Pr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${hv}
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
	`)}function xv(s){let e=new WeakMap,t=new WeakMap,n=null;function i(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===Ds||p===Ca)if(e.has(u)){let g=e.get(u).texture;return l(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let _=new Va(g.height);return _.fromEquirectangularTexture(s,u),e.set(u,_),u.addEventListener("dispose",c),l(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,g=p===Ds||p===Ca,_=p===Xi||p===cs;if(g||_){let m=t.get(u),f=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return n===null&&(n=new Ir(s)),m=g?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let v=u.image;return g&&v&&v.height>0||_&&v&&o(v)?(n===null&&(n=new Ir(s)),m=g?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function l(u,p){return p===Ds?u.mapping=Xi:p===Ca&&(u.mapping=cs),u}function o(u){let p=0,g=6;for(let _=0;_<g;_++)u[_]!==void 0&&p++;return p===g}function c(u){let p=u.target;p.removeEventListener("dispose",c);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function vv(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&kn("WebGLRenderer: "+n+" extension not supported."),i}}}function _v(s,e,t,n){let i={},r=new WeakMap,a=new FinalizationRegistry(g=>delete i[g]);function l(g){o(g.target)}function o(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",l),delete i[g.id],a.unregister(g);let _=r.get(g);_&&(e.remove(_),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,_){return i[_.id]!==void 0||(_.addEventListener("dispose",l),i[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function h(g){let _=g.attributes;for(let m in _)e.update(_[m],s.ARRAY_BUFFER)}function d(g){let _=g.index,m=g.attributes.position,f=0;if(m===void 0)return;let v=_!==null?_.count:m.count-1,y=m.count>=65535?dr:ur,b=new y(Math.ceil(v/3)*6,1),w=b.array;if(_!==null){let x=_.array;f=_.version;for(let S=0,C=0;S<v;S+=3){let E=x[S+0],P=x[S+1],R=x[S+2];w[C++]=E,w[C++]=P,w[C++]=P,w[C++]=R,w[C++]=R,w[C++]=E}}else{f=m.version;for(let x=0,S=0;x<v;x+=3){let C=x+0,E=x+1,P=x+2;w[S++]=C,w[S++]=E,w[S++]=E,w[S++]=P,w[S++]=P,w[S++]=C}}b.version=f;let M=r.get(g);M&&e.remove(M),r.set(g,b)}function u(g){let _=r.get(g);if(_){let m=g.index;m!==null&&_.version<m.version&&d(g)}else d(g);return r.get(g)}function p(){for(let g in i){let _=i[g].deref();_!==void 0&&o(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function yv(s,e,t){let n;function i(d){n=d}let r,a;function l(d){r=d.type,a=d.bytesPerElement}function o(d,u){s.drawElements(n,u,r,d*a),t.update(u,n,1)}function c(d,u,p){p!==0&&(s.drawElementsInstanced(n,u,r,d*a,p),t.update(u,n,p))}function h(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,p);let _=0;for(let m=0;m<p;m++)_+=u[m];t.update(_,n,1)}this.setMode=i,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=h}function Mv(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=l*(r/3);break;case s.LINES:t.lines+=l*(r/2);break;case s.LINE_STRIP:t.lines+=l*(r-1);break;case s.LINE_LOOP:t.lines+=l*r;break;case s.POINTS:t.points+=l*r;break;default:Oe("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Sv(s,e,t){let n=new WeakMap,i=new nt;function r(a,l,o){let c=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(l);if(u===void 0||u.count!==d){let C=function(){x.dispose(),n.delete(l),l.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let p=l.morphAttributes.position!==void 0,g=l.morphAttributes.normal!==void 0,_=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],f=l.morphAttributes.normal||[],v=l.morphAttributes.color||[],y=0;p===!0&&(y=1),g===!0&&(y=2),_===!0&&(y=3);let b=l.attributes.position.count*y,w=1;b>e.maxTextureSize&&(w=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let M=new Float32Array(b*w*4*d),x=new Es(M,b,w,d);x.type=nn,x.needsUpdate=!0;let S=y*4;for(let E=0;E<d;E++){let P=m[E],R=f[E],I=v[E],N=b*w*4*E;for(let U=0;U<P.count;U++){let k=U*S;p===!0&&(i.fromBufferAttribute(P,U),M[N+k+0]=i.x,M[N+k+1]=i.y,M[N+k+2]=i.z,M[N+k+3]=0),g===!0&&(i.fromBufferAttribute(R,U),M[N+k+4]=i.x,M[N+k+5]=i.y,M[N+k+6]=i.z,M[N+k+7]=0),_===!0&&(i.fromBufferAttribute(I,U),M[N+k+8]=i.x,M[N+k+9]=i.y,M[N+k+10]=i.z,M[N+k+11]=I.itemSize===4?i.w:1)}}u={count:d,texture:x,size:new Le(b,w)},n.set(l,u),l.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let g=l.morphTargetsRelative?1:1-p;o.getUniforms().setValue(s,"morphTargetBaseInfluence",g),o.getUniforms().setValue(s,"morphTargetInfluences",c)}o.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function bv(s,e,t,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==h&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function l(){r=new WeakMap}function o(c){let h=c.target;h.removeEventListener("dispose",o),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:l}}var wv={[Ih]:"LINEAR_TONE_MAPPING",[Ph]:"REINHARD_TONE_MAPPING",[Lh]:"CINEON_TONE_MAPPING",[Nh]:"ACES_FILMIC_TONE_MAPPING",[Uh]:"AGX_TONE_MAPPING",[Fh]:"NEUTRAL_TONE_MAPPING",[Dh]:"CUSTOM_TONE_MAPPING"};function Tv(s,e,t,n,i,r){let a=new Lt(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=null,h=new ot;h.setAttribute("position",new Ye([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ye([0,2,0,0,2,0],2));let d=new el({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ct(h,d),p=new ti(-1,1,1,-1,0,1),g=null,_=null,m=!1,f,v=null,y=[],b=!1,w=performance.now();this.setSize=function(M,x){a.setSize(M,x),l!==null&&l.setSize(M,x),o!==null&&o.setSize(M,x);for(let S=0;S<y.length;S++){let C=y[S];C.setSize&&C.setSize(M,x)}},this.setEffects=function(M){y=M,b=y.length>0&&y[0].isRenderPass===!0;let x=a.width,S=a.height;y.length>0&&l===null&&(l=new Lt(x,S,{type:Zt,depthBuffer:!1,stencilBuffer:!1}),o=new Lt(x,S,{type:Zt,depthBuffer:!1,stencilBuffer:!1}));let C=i===!0&&y.some(E=>E.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new ei(x,S),r===!0&&(c.format=gi,c.type=Us)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let E=0;E<y.length;E++){let P=y[E];P.setSize&&P.setSize(x,S),C&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(M,x){if(m||M.toneMapping===Gn&&y.length===0)return!1;if(v=x,x!==null){let S=x.width,C=x.height;(a.width!==S||a.height!==C)&&this.setSize(S,C)}return b===!1&&M.setRenderTarget(a),f=M.toneMapping,M.toneMapping=Gn,!0},this.hasRenderPass=function(){return b},this.end=function(M){M.toneMapping=f,m=!0;let x=performance.now(),S=(x-w)/1e3;w=x;let C=a,E=l;for(let P=0;P<y.length;P++){let R=y[P];R.enabled!==!1&&(R.render(M,E,C,S),R.needsSwap!==!1&&(C=E,E=E===l?o:l))}if(g!==M.outputColorSpace||_!==M.toneMapping){g=M.outputColorSpace,_=M.toneMapping,d.defines={},Ze.getTransfer(g)===dt&&(d.defines.SRGB_TRANSFER="");let P=wv[_];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=C.texture,M.setRenderTarget(v),M.render(u,p),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var gp=new Bt,xp=new ei(1,1),vp=new ma(1),_p=new Es,yp=new Zo,Mp=new fa,$f=[],Zf=[],Jf=new Float32Array(16),jf=new Float32Array(9),Qf=new Float32Array(4);function Lr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=$f[i];if(r===void 0&&(r=new Float32Array(i),$f[i]=r),e!==0){n.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,s[a].toArray(r,l)}return r}function Jt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function jt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function ic(s,e){let t=Zf[e];t===void 0&&(t=new Int32Array(e),Zf[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Av(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Ev(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;s.uniform2fv(this.addr,e),jt(t,e)}}function Rv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;s.uniform3fv(this.addr,e),jt(t,e)}}function Cv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;s.uniform4fv(this.addr,e),jt(t,e)}}function Iv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if(Jt(t,n))return;Qf.set(n),s.uniformMatrix2fv(this.addr,!1,Qf),jt(t,n)}}function Pv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if(Jt(t,n))return;jf.set(n),s.uniformMatrix3fv(this.addr,!1,jf),jt(t,n)}}function Lv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if(Jt(t,n))return;Jf.set(n),s.uniformMatrix4fv(this.addr,!1,Jf),jt(t,n)}}function Nv(s,e){let t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Dv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;s.uniform2iv(this.addr,e),jt(t,e)}}function Uv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;s.uniform3iv(this.addr,e),jt(t,e)}}function Fv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;s.uniform4iv(this.addr,e),jt(t,e)}}function Ov(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Bv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;s.uniform2uiv(this.addr,e),jt(t,e)}}function zv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;s.uniform3uiv(this.addr,e),jt(t,e)}}function kv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;s.uniform4uiv(this.addr,e),jt(t,e)}}function sc(s){return s.version===0&&(s.compareFunction=Yh,s.needsUpdate=!0),s}function Gv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=sc(xp):r=gp,t.setTexture2D(e||r,i)}function Vv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||yp,i)}function Hv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=sc(vp):r=Mp,t.setTextureCube(e||r,i)}function Wv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||_p,i)}function Xv(s){switch(s){case 5126:return Av;case 35664:return Ev;case 35665:return Rv;case 35666:return Cv;case 35674:return Iv;case 35675:return Pv;case 35676:return Lv;case 5124:case 35670:return Nv;case 35667:case 35671:return Dv;case 35668:case 35672:return Uv;case 35669:case 35673:return Fv;case 5125:return Ov;case 36294:return Bv;case 36295:return zv;case 36296:return kv;case 35678:case 36198:case 36298:case 36306:case 35682:return Gv;case 35679:case 36299:case 36307:return Vv;case 35680:case 36300:case 36308:case 36293:return Hv;case 36289:case 36303:case 36311:case 36292:return Wv}}function qv(s,e){s.uniform1fv(this.addr,e)}function Yv(s,e){let t=Lr(e,this.size,2);s.uniform2fv(this.addr,t)}function Kv(s,e){let t=Lr(e,this.size,3);s.uniform3fv(this.addr,t)}function $v(s,e){let t=Lr(e,this.size,4);s.uniform4fv(this.addr,t)}function Zv(s,e){let t=Lr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Jv(s,e){let t=Lr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function jv(s,e){let t=Lr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Qv(s,e){s.uniform1iv(this.addr,e)}function e_(s,e){s.uniform2iv(this.addr,e)}function t_(s,e){s.uniform3iv(this.addr,e)}function n_(s,e){s.uniform4iv(this.addr,e)}function i_(s,e){s.uniform1uiv(this.addr,e)}function s_(s,e){s.uniform2uiv(this.addr,e)}function r_(s,e){s.uniform3uiv(this.addr,e)}function a_(s,e){s.uniform4uiv(this.addr,e)}function o_(s,e,t){let n=this.cache,i=e.length,r=ic(t,i);Jt(n,r)||(s.uniform1iv(this.addr,r),jt(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=sc(xp):a=gp;for(let l=0;l!==i;++l)t.setTexture2D(e[l]||a,r[l])}function l_(s,e,t){let n=this.cache,i=e.length,r=ic(t,i);Jt(n,r)||(s.uniform1iv(this.addr,r),jt(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||yp,r[a])}function c_(s,e,t){let n=this.cache,i=e.length,r=ic(t,i);Jt(n,r)||(s.uniform1iv(this.addr,r),jt(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=sc(vp):a=Mp;for(let l=0;l!==i;++l)t.setTextureCube(e[l]||a,r[l])}function h_(s,e,t){let n=this.cache,i=e.length,r=ic(t,i);Jt(n,r)||(s.uniform1iv(this.addr,r),jt(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||_p,r[a])}function u_(s){switch(s){case 5126:return qv;case 35664:return Yv;case 35665:return Kv;case 35666:return $v;case 35674:return Zv;case 35675:return Jv;case 35676:return jv;case 5124:case 35670:return Qv;case 35667:case 35671:return e_;case 35668:case 35672:return t_;case 35669:case 35673:return n_;case 5125:return i_;case 36294:return s_;case 36295:return r_;case 36296:return a_;case 35678:case 36198:case 36298:case 36306:case 35682:return o_;case 35679:case 36299:case 36307:return l_;case 35680:case 36300:case 36308:case 36293:return c_;case 36289:case 36303:case 36311:case 36292:return h_}}var au=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Xv(t.type)}},ou=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=u_(t.type)}},lu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let l=i[r];l.setValue(e,t[l.id],n)}}},iu=/(\w+)(\])?(\[|\.)?/g;function ep(s,e){s.seq.push(e),s.map[e.id]=e}function d_(s,e,t){let n=s.name,i=n.length;for(iu.lastIndex=0;;){let r=iu.exec(n),a=iu.lastIndex,l=r[1],o=r[2]==="]",c=r[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===i){ep(t,c===void 0?new au(l,s,e):new ou(l,s,e));break}else{let d=t.map[l];d===void 0&&(d=new lu(l),ep(t,d)),t=d}}}var Cr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=e.getActiveUniform(t,a),o=e.getUniformLocation(t,l.name);d_(l,o,this)}let i=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let l=t[r],o=n[l.id];o.needsUpdate!==!1&&l.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function tp(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var f_=37297,p_=0;function m_(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let l=a+1;n.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return n.join(`
`)}var np=new Ge;function g_(s){Ze._getMatrix(np,Ze.workingColorSpace,s);let e=`mat3( ${np.elements.map(t=>t.toFixed(4))} )`;switch(Ze.getTransfer(s)){case ia:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return Ie("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function ip(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+m_(s.getShaderSource(e),l)}else return r}function x_(s,e){let t=g_(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var v_={[Ih]:"Linear",[Ph]:"Reinhard",[Lh]:"Cineon",[Nh]:"ACESFilmic",[Uh]:"AgX",[Fh]:"Neutral",[Dh]:"Custom"};function __(s,e){let t=v_[e];return t===void 0?(Ie("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ql=new B;function y_(){Ze.getLuminanceCoefficients(Ql);let s=Ql.x.toFixed(4),e=Ql.y.toFixed(4),t=Ql.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function M_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ga).join(`
`)}function S_(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function b_(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,l=1;r.type===s.FLOAT_MAT2&&(l=2),r.type===s.FLOAT_MAT3&&(l=3),r.type===s.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:l}}return t}function Ga(s){return s!==""}function sp(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function rp(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var w_=/^[ \t]*#include +<([\w\d./]+)>/gm;function cu(s){return s.replace(w_,T_)}function T_(s,e){let t=Xe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return cu(t)}var A_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ap(s){return s.replace(A_,E_)}function E_(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function op(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}var R_={[Ps]:"SHADOWMAP_TYPE_PCF",[wr]:"SHADOWMAP_TYPE_VSM"};function C_(s){return R_[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var I_={[cs]:"ENVMAP_MODE_REFRACTION"};function P_(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":I_[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var L_={[Ch]:"ENVMAP_BLENDING_MULTIPLY",[Tf]:"ENVMAP_BLENDING_MIX",[Af]:"ENVMAP_BLENDING_ADD"};function N_(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":L_[s.combine]||"ENVMAP_BLENDING_NONE"}function D_(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,l=t.fragmentShader,o=C_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=P_(t),d=N_(t),u=M_(t),p=S_(r),g=i.createProgram(),_,m,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ga).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ga).join(`
`),m.length>0&&(m+=`
`)):(_=[op(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ga).join(`
`),m=[op(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gn?"#define TONE_MAPPING":"",t.toneMapping!==Gn?Xe.tonemapping_pars_fragment:"",t.toneMapping!==Gn?__("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,x_("linearToOutputTexel",t.outputColorSpace),y_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ga).join(`
`)),a=cu(a),a=sp(a,t),a=rp(a,t),l=cu(l),l=sp(l,t),l=rp(l,t),a=ap(a),l=ap(l),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===$h?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===$h?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=f+_+a,y=f+m+l,b=tp(i,i.VERTEX_SHADER,v),w=tp(i,i.FRAGMENT_SHADER,y);i.attachShader(g,b),i.attachShader(g,w),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function M(E){if(s.debug.checkShaderErrors){let P=i.getProgramInfoLog(g)||"",R=i.getShaderInfoLog(b)||"",I=i.getShaderInfoLog(w)||"",N=P.trim(),U=R.trim(),k=I.trim(),F=!0,V=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(F=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,b,w);else{let z=ip(i,b,"vertex"),H=ip(i,w,"fragment");Oe("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+N+`
`+z+`
`+H)}else N!==""?Ie("WebGLProgram: Program Info Log:",N):(U===""||k==="")&&(V=!1);V&&(E.diagnostics={runnable:F,programLog:N,vertexShader:{log:U,prefix:_},fragmentShader:{log:k,prefix:m}})}i.deleteShader(b),i.deleteShader(w),x=new Cr(i,g),S=b_(i,g)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=i.getProgramParameter(g,f_)),C},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=p_++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=w,this}var U_=0,hu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new uu(e),t.set(e,n)),n}},uu=class{constructor(e){this.id=U_++,this.code=e,this.usedTimes=0}};function F_(s){return s===hs||s===Ua||s===Fa}function O_(s,e,t,n,i,r){let a=new ra,l=new hu,o=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return o.add(x),x===0?"uv":`uv${x}`}function g(x,S,C,E,P,R){let I=E.fog,N=P.geometry,U=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?E.environment:null,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,F=e.get(x.envMap||U,k),V=u[x.type],z=n.precision;x.precision!==null&&(z=n.getMaxPrecision(x.precision),z!==x.precision&&Ie("WebGLProgram.getParameters:",x.precision,"not supported, using",z,"instead."));let H=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,J=H!==void 0?H.length:0,te=0;N.morphAttributes.position!==void 0&&(te=1),N.morphAttributes.normal!==void 0&&(te=2),N.morphAttributes.color!==void 0&&(te=3);let ce,K,ae,re;if(V){let _e=_i[V];ce=_e.vertexShader,K=_e.fragmentShader}else{ce=x.vertexShader,K=x.fragmentShader;let _e=l.getVertexShaderStage(x),Ke=l.getFragmentShaderStage(x);l.update(x,_e,Ke),ae=_e.id,re=Ke.id}let ye=s.getRenderTarget(),de=s.state.buffers.depth.getReversed(),De=P.isInstancedMesh===!0,mt=P.isBatchedMesh===!0,Se=!!x.map,et=!!x.matcap,st=!!F,ke=st&&F.isPMREMTexture===!0,Pt=!!x.aoMap,it=!!x.lightMap,Ut=!!x.bumpMap&&x.wireframe===!1,at=!!x.normalMap,Ft=!!x.displacementMap,Tt=!!x.emissiveMap,rn=!!x.metalnessMap,gn=!!x.roughnessMap,xn=x.anisotropy>0,G=x.clearcoat>0,On=x.diffuseRoughness>0,At=x.dispersion>0,Et=x.retroreflectivity>0,fe=x.iridescence>0,qt=x.sheen>0,Ue=x.transmission>0,He=xn&&!!x.anisotropyMap,L=G&&!!x.clearcoatMap,T=G&&!!x.clearcoatNormalMap,W=G&&!!x.clearcoatRoughnessMap,ne=On&&!!x.diffuseRoughnessMap,ee=fe&&!!x.iridescenceMap,le=fe&&!!x.iridescenceThicknessMap,pe=qt&&!!x.sheenColorMap,j=qt&&!!x.sheenRoughnessMap,Q=!!x.specularMap,he=!!x.specularColorMap,we=!!x.specularIntensityMap,D=Ue&&!!x.transmissionMap,$=Ue&&!!x.thicknessMap,ie=!!x.gradientMap,oe=!!x.alphaMap,xe=x.alphaTest>0,ve=!!x.alphaHash,Fe=!!x.extensions,se=Gn;x.toneMapped&&(ye===null||ye.isXRRenderTarget===!0)&&(se=s.toneMapping);let qe=ke?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Ce={shaderID:V,shaderType:x.type,shaderName:x.name,vertexShader:ce,fragmentShader:K,defines:x.defines,customVertexShaderID:ae,customFragmentShaderID:re,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:z,batching:mt,batchingColor:mt&&P._colorsTexture!==null,instancing:De,instancingColor:De&&P.instanceColor!==null,instancingMorph:De&&P.morphTexture!==null,outputColorSpace:ye===null?s.outputColorSpace:ye.isXRRenderTarget===!0?ye.texture.colorSpace:Ze.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Se,matcap:et,envMap:st,envMapMode:st&&F.mapping,envMapPMREM:ke,envMapMaxLod:ke?qe.length-1:null,envMapSize:ke?qe[0].width:null,aoMap:Pt,lightMap:it,bumpMap:Ut,normalMap:at,displacementMap:Ft,emissiveMap:Tt,normalMapObjectSpace:at&&x.normalMapType===If,normalMapTangentSpace:at&&x.normalMapType===$l,packedNormalMap:at&&x.normalMapType===$l&&F_(x.normalMap.format),metalnessMap:rn,roughnessMap:gn,anisotropy:xn,anisotropyMap:He,clearcoat:G,clearcoatMap:L,clearcoatNormalMap:T,clearcoatRoughnessMap:W,diffuseRoughness:On,diffuseRoughnessMap:ne,dispersion:At,retroreflection:Et,iridescence:fe,iridescenceMap:ee,iridescenceThicknessMap:le,sheen:qt,sheenColorMap:pe,sheenRoughnessMap:j,specularMap:Q,specularColorMap:he,specularIntensityMap:we,transmission:Ue,transmissionMap:D,thicknessMap:$,gradientMap:ie,opaque:x.transparent===!1&&x.blending===Tr&&x.alphaToCoverage===!1,alphaMap:oe,alphaTest:xe,alphaHash:ve,combine:x.combine,mapUv:Se&&p(x.map.channel),aoMapUv:Pt&&p(x.aoMap.channel),lightMapUv:it&&p(x.lightMap.channel),bumpMapUv:Ut&&p(x.bumpMap.channel),normalMapUv:at&&p(x.normalMap.channel),displacementMapUv:Ft&&p(x.displacementMap.channel),emissiveMapUv:Tt&&p(x.emissiveMap.channel),metalnessMapUv:rn&&p(x.metalnessMap.channel),roughnessMapUv:gn&&p(x.roughnessMap.channel),anisotropyMapUv:He&&p(x.anisotropyMap.channel),clearcoatMapUv:L&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:le&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:j&&p(x.sheenRoughnessMap.channel),specularMapUv:Q&&p(x.specularMap.channel),specularColorMapUv:he&&p(x.specularColorMap.channel),specularIntensityMapUv:we&&p(x.specularIntensityMap.channel),transmissionMapUv:D&&p(x.transmissionMap.channel),thicknessMapUv:$&&p(x.thicknessMap.channel),alphaMapUv:oe&&p(x.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(at||xn),vertexNormals:!!N.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!N.attributes.uv&&(Se||oe),fog:!!I,useFog:x.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||N.attributes.normal===void 0&&at===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:de,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:te,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:R.filter(_e=>_e.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:se,decodeVideoTexture:Se&&x.map.isVideoTexture===!0&&Ze.getTransfer(x.map.colorSpace)===dt,decodeVideoTextureEmissive:Tt&&x.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(x.emissiveMap.colorSpace)===dt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ct,flipSided:x.side===an,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Fe&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&x.extensions.multiDraw===!0||mt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ce.vertexUv1s=o.has(1),Ce.vertexUv2s=o.has(2),Ce.vertexUv3s=o.has(3),o.clear(),Ce}function _(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)S.push(C),S.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(m(S,x),f(S,x)),S.push(x.customProgramCacheKey),S.join()}function m(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function f(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let S=u[x.type],C;if(S){let E=_i[S];C=Vf.clone(E.uniforms)}else C=x.uniforms;return C}function y(x,S){let C=h.get(S);return C!==void 0?++C.usedTimes:(C=new D_(s,S,x,i),c.push(C),h.set(S,C)),C}function b(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function w(x){l.remove(x)}function M(){l.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:w,programs:c,dispose:M}}function B_(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let l=s.get(a);return l===void 0&&(l={},s.set(a,l)),l}function n(a){s.delete(a)}function i(a,l,o){s.get(a)[l]=o}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function z_(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function lp(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function cp(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function l(u,p,g,_,m,f){let v=s[e];return v===void 0?(v={id:u.id,object:u,geometry:p,material:g,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:m,group:f},s[e]=v):(v.id=u.id,v.object=u,v.geometry=p,v.material=g,v.materialVariant=a(u),v.groupOrder=_,v.renderOrder=u.renderOrder,v.z=m,v.group=f),e++,v}function o(u,p,g,_,m,f,v){v.reversedDepth===!0&&(m=-m);let y=l(u,p,g,_,m,f);g.transmission>0?n.push(y):g.transparent===!0?i.push(y):t.push(y)}function c(u,p,g,_,m,f){let v=l(u,p,g,_,m,f);g.transmission>0?n.unshift(v):g.transparent===!0?i.unshift(v):t.unshift(v)}function h(u,p){t.length>1&&t.sort(u||z_),n.length>1&&n.sort(p||lp),i.length>1&&i.sort(p||lp)}function d(){for(let u=e,p=s.length;u<p;u++){let g=s[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:c,finish:d,sort:h}}function k_(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new cp,s.set(n,[a])):i>=r.length?(a=new cp,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function G_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new B,color:new Pe};break;case"SpotLight":t={position:new B,direction:new B,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":t={color:new Pe,position:new B,halfWidth:new B,halfHeight:new B};break}return s[e.id]=t,t}}}function V_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var H_=0;function W_(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function X_(s){let e=new G_,t=V_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new B,r=new ze,a=new ze;function l(c){let h=0,d=0,u=0,p=0,g=0,_=0,m=0,f=0,v=0,y=0,b=0,w=0,M=0,x=0,S=0,C=0;c.sort(W_);for(let P=0,R=c.length;P<R;P++){let I=c[P],N=I.color,U=I.intensity,k=I.distance,F=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===hs?F=I.shadow.map.texture:F=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=N.r*U,d+=N.g*U,u+=N.b*U;else if(I.isSunLight){let V=e.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let z=I.shadow,H=t.get(I);H.shadowIntensity=z.intensity,H.shadowBias=z.bias,H.shadowNormalBias=z.normalBias,H.shadowRadius=z.radius,H.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),n.sunShadow[g]=H,n.sunShadowMap[g]=F;let J=z.getViewportCount();for(let te=0;te<J;te++)n.sunShadowMatrix[_+te]=z.getMatrix(te),n.sunShadowCascade[_+te]=z._cascadeData[te];_+=J,g++}n.sun[p]=V,p++}else if(I.isDirectionalLight){let V=e.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let z=I.shadow,H=t.get(I);H.shadowIntensity=z.intensity,H.shadowBias=z.bias,H.shadowNormalBias=z.normalBias,H.shadowRadius=z.radius,H.shadowMapSize=z.mapSize,n.directionalShadow[m]=H,n.directionalShadowMap[m]=F,n.directionalShadowMatrix[m]=I.shadow.matrix,w++}n.directional[m]=V,m++}else if(I.isSpotLight){let V=e.get(I);V.position.setFromMatrixPosition(I.matrixWorld),V.color.copy(N).multiplyScalar(U),V.distance=k,V.coneCos=Math.cos(I.angle),V.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),V.decay=I.decay,n.spot[v]=V;let z=I.shadow;if(I.map&&(n.spotLightMap[S]=I.map,S++,z.updateMatrices(I),I.castShadow&&C++),n.spotLightMatrix[v]=z.matrix,I.castShadow){let H=t.get(I);H.shadowIntensity=z.intensity,H.shadowBias=z.bias,H.shadowNormalBias=z.normalBias,H.shadowRadius=z.radius,H.shadowMapSize=z.mapSize,n.spotShadow[v]=H,n.spotShadowMap[v]=F,x++}v++}else if(I.isRectAreaLight){let V=e.get(I);V.color.copy(N).multiplyScalar(U),V.halfWidth.set(I.width*.5,0,0),V.halfHeight.set(0,I.height*.5,0),n.rectArea[y]=V,y++}else if(I.isPointLight){let V=e.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),V.distance=I.distance,V.decay=I.decay,I.castShadow){let z=I.shadow,H=t.get(I);H.shadowIntensity=z.intensity,H.shadowBias=z.bias,H.shadowNormalBias=z.normalBias,H.shadowRadius=z.radius,H.shadowMapSize=z.mapSize,H.shadowCameraNear=z.camera.near,H.shadowCameraFar=z.camera.far,n.pointShadow[f]=H,n.pointShadowMap[f]=F,n.pointShadowMatrix[f]=I.shadow.matrix,M++}n.point[f]=V,f++}else if(I.isHemisphereLight){let V=e.get(I);V.skyColor.copy(I.color).multiplyScalar(U),V.groundColor.copy(I.groundColor).multiplyScalar(U),n.hemi[b]=V,b++}}y>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Me.LTC_FLOAT_1,n.rectAreaLTC2=Me.LTC_FLOAT_2):(n.rectAreaLTC1=Me.LTC_HALF_1,n.rectAreaLTC2=Me.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let E=n.hash;(E.sunLength!==p||E.directionalLength!==m||E.pointLength!==f||E.spotLength!==v||E.rectAreaLength!==y||E.hemiLength!==b||E.numSunShadows!==g||E.numDirectionalShadows!==w||E.numPointShadows!==M||E.numSpotShadows!==x||E.numSpotMaps!==S)&&(n.sun.length=p,n.directional.length=m,n.spot.length=v,n.rectArea.length=y,n.point.length=f,n.hemi.length=b,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-C,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=C,E.sunLength=p,E.directionalLength=m,E.pointLength=f,E.spotLength=v,E.rectAreaLength=y,E.hemiLength=b,E.numSunShadows=g,E.numDirectionalShadows=w,E.numPointShadows=M,E.numSpotShadows=x,E.numSpotMaps=S,n.version=H_++)}function o(c,h){let d=0,u=0,p=0,g=0,_=0,m=0,f=h.matrixWorldInverse;for(let v=0,y=c.length;v<y;v++){let b=c[v];if(b.isSunLight){let w=n.sun[d];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(f),d++}else if(b.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(f),u++}else if(b.isSpotLight){let w=n.spot[g];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(f),w.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(f),g++}else if(b.isRectAreaLight){let w=n.rectArea[_];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(f),a.identity(),r.copy(b.matrixWorld),r.premultiply(f),a.extractRotation(r),w.halfWidth.set(b.width*.5,0,0),w.halfHeight.set(0,b.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),_++}else if(b.isPointLight){let w=n.point[p];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(f),p++}else if(b.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(f),m++}}}return{setup:l,setupView:o,state:n}}function hp(s){let e=new X_(s),t=[],n=[],i=[];function r(d){h.camera=d,t.length=0,n.length=0,i.length=0}function a(d){d.isLightProbeGrid?i.push(d):t.push(d)}function l(d){n.push(d)}function o(){e.setup(t),i.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:l}}function q_(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),l;return a===void 0?(l=new hp(s),e.set(i,[l])):r>=a.length?(l=new hp(s),a.push(l)):l=a[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var Y_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,K_=`uniform sampler2D shadow_pass;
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
}`,$_=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],Z_=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],up=new ze,ka=new B,su=new B;function J_(s,e,t){let n=new as,i=new Le,r=new Le,a=new nt,l=new vr,o=new tl,c={},h=t.maxTextureSize,d={[mi]:an,[an]:mi,[Ct]:Ct},u=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:Y_,fragmentShader:K_}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new ot;g.setAttribute("position",new We(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ct(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ps;let f=this.type;this.render=function(M,x,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===lf&&(Ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ps);let C=s.getRenderTarget(),E=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),R=s.state;R.setBlending(Ls),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let I=f!==this.type;I&&x.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(U=>U.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,U=M.length;N<U;N++){let k=M[N],F=k.shadow;if(F===void 0){Ie("WebGLShadowMap:",k,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;i.copy(F.mapSize);let V=F.getFrameExtents();i.multiply(V),r.copy(F.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/V.x),i.x=r.x*V.x,F.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/V.y),i.y=r.y*V.y,F.mapSize.y=r.y));let z=s.state.buffers.depth.getReversed();if(F.camera._reversedDepth=z,F.map===null||I===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===wr){if(k.isPointLight){Ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Lt(i.x,i.y,{format:hs,type:Zt,minFilter:vt,magFilter:vt,generateMipmaps:!1}),F.map.texture.name=k.name+".shadowMap",F.map.depthTexture=new ei(i.x,i.y,nn),F.map.depthTexture.name=k.name+".shadowMapDepth",F.map.depthTexture.format=hi,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=St,F.map.depthTexture.magFilter=St}else k.isPointLight?(F.map=new Va(i.x),F.map.depthTexture=new ma(i.x,Dn)):(F.map=new Lt(i.x,i.y),F.map.depthTexture=new ei(i.x,i.y,Dn)),F.map.depthTexture.name=k.name+".shadowMap",F.map.depthTexture.format=hi,this.type===Ps?(F.map.depthTexture.compareFunction=z?qh:Xh,F.map.depthTexture.minFilter=vt,F.map.depthTexture.magFilter=vt):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=St,F.map.depthTexture.magFilter=St);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==i.x||F.map.height!==i.y)&&F.map.setSize(i.x,i.y);let H=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();k.isPointLight!==!0&&F.updateMatrices(k,S);let J=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:S.layers;for(let te=0;te<H;te++){let ce=F.getCamera(te);if(k.isPointLight){let K=F.camera,ae=F.matrix,re=k.distance||K.far;re!==K.far&&(K.far=re,K.updateProjectionMatrix()),ka.setFromMatrixPosition(k.matrixWorld),K.position.copy(ka),su.copy(K.position),su.add($_[te]),K.up.copy(Z_[te]),K.lookAt(su),K.updateMatrixWorld(),ae.makeTranslation(-ka.x,-ka.y,-ka.z),up.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),F._frustum.setFromProjectionMatrix(up,K.coordinateSystem,K.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)s.setRenderTarget(F.map,te),s.clear();else{te===0&&(s.setRenderTarget(F.map),s.clear());let K=F.getViewport(te);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),R.viewport(a)}n=F.getFrustum(te),b(x,S,ce,k,J,this.type)}F.isPointLightShadow!==!0&&this.type===wr&&v(F,S),F.needsUpdate=!1}f=this.type,m.needsUpdate=!1,s.setRenderTarget(C,E,P)};function v(M,x){let S=e.update(_);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null?M.mapPass=new Lt(i.x,i.y,{format:hs,type:Zt}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(x,null,S,u,_,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(x,null,S,p,_,null)}function y(M,x,S,C){let E=null,P=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(P!==void 0)E=P;else if(E=S.isPointLight===!0?o:l,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let R=E.uuid,I=x.uuid,N=c[R];N===void 0&&(N={},c[R]=N);let U=N[I];U===void 0&&(U=E.clone(),N[I]=U,x.addEventListener("dispose",w)),E=U}if(E.visible=x.visible,E.wireframe=x.wireframe,C===wr?E.side=x.shadowSide!==null?x.shadowSide:x.side:E.side=x.shadowSide!==null?x.shadowSide:d[x.side],E.alphaMap=x.alphaMap,E.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,E.map=x.map,E.clipShadows=x.clipShadows,E.clippingPlanes=x.clippingPlanes,E.clipIntersection=x.clipIntersection,E.displacementMap=x.displacementMap,E.displacementScale=x.displacementScale,E.displacementBias=x.displacementBias,E.wireframeLinewidth=x.wireframeLinewidth,E.linewidth=x.linewidth,S.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let R=s.properties.get(E);R.light=S}return E}function b(M,x,S,C,E,P){if(M.visible===!1)return;if(M.layers.test(E)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&P===wr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let N=e.update(M),U=M.material;if(Array.isArray(U)){let k=N.groups;for(let F=0,V=k.length;F<V;F++){let z=k[F],H=U[z.materialIndex];if(H&&H.visible){let J=y(M,H,C,P);M.onBeforeShadow(s,M,x,S,N,J,z),s.renderBufferDirect(S,null,N,J,M,z),M.onAfterShadow(s,M,x,S,N,J,z)}}}else if(U.visible){let k=y(M,U,C,P);M.onBeforeShadow(s,M,x,S,N,k,null),s.renderBufferDirect(S,null,N,k,M,null),M.onAfterShadow(s,M,x,S,N,k,null)}}let I=M.children;for(let N=0,U=I.length;N<U;N++)b(I[N],x,S,C,E,P)}function w(M){M.target.removeEventListener("dispose",w);for(let S in c){let C=c[S],E=M.target.uuid;E in C&&(C[E].dispose(),delete C[E])}}}function j_(s,e){function t(){let D=!1,$=new nt,ie=null,oe=new nt(0,0,0,0);return{setMask:function(xe){ie!==xe&&!D&&(s.colorMask(xe,xe,xe,xe),ie=xe)},setLocked:function(xe){D=xe},setClear:function(xe,ve,Fe,se,qe){qe===!0&&(xe*=se,ve*=se,Fe*=se),$.set(xe,ve,Fe,se),oe.equals($)===!1&&(s.clearColor(xe,ve,Fe,se),oe.copy($))},reset:function(){D=!1,ie=null,oe.set(-1,0,0,0)}}}function n(){let D=!1,$=!1,ie=null,oe=null,xe=null;return{setReversed:function(ve){if($!==ve){let Fe=e.get("EXT_clip_control");ve?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),$=ve;let se=xe;xe=null,this.setClear(se)}},getReversed:function(){return $},setTest:function(ve){ve?de(s.DEPTH_TEST):De(s.DEPTH_TEST)},setMask:function(ve){ie!==ve&&!D&&(s.depthMask(ve),ie=ve)},setFunc:function(ve){if($&&(ve=kf[ve]),oe!==ve){switch(ve){case Go:s.depthFunc(s.NEVER);break;case Vo:s.depthFunc(s.ALWAYS);break;case Ho:s.depthFunc(s.LESS);break;case sr:s.depthFunc(s.LEQUAL);break;case Wo:s.depthFunc(s.EQUAL);break;case Xo:s.depthFunc(s.GEQUAL);break;case qo:s.depthFunc(s.GREATER);break;case Yo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}oe=ve}},setLocked:function(ve){D=ve},setClear:function(ve){xe!==ve&&(xe=ve,$&&(ve=1-ve),s.clearDepth(ve))},reset:function(){D=!1,ie=null,oe=null,xe=null,$=!1}}}function i(){let D=!1,$=null,ie=null,oe=null,xe=null,ve=null,Fe=null,se=null,qe=null;return{setTest:function(Ce){D||(Ce?de(s.STENCIL_TEST):De(s.STENCIL_TEST))},setMask:function(Ce){$!==Ce&&!D&&(s.stencilMask(Ce),$=Ce)},setFunc:function(Ce,_e,Ke){(ie!==Ce||oe!==_e||xe!==Ke)&&(s.stencilFunc(Ce,_e,Ke),ie=Ce,oe=_e,xe=Ke)},setOp:function(Ce,_e,Ke){(ve!==Ce||Fe!==_e||se!==Ke)&&(s.stencilOp(Ce,_e,Ke),ve=Ce,Fe=_e,se=Ke)},setLocked:function(Ce){D=Ce},setClear:function(Ce){qe!==Ce&&(s.clearStencil(Ce),qe=Ce)},reset:function(){D=!1,$=null,ie=null,oe=null,xe=null,ve=null,Fe=null,se=null,qe=null}}}let r=new t,a=new n,l=new i,o={},c=new WeakMap,h={},d={},u={},p=new WeakMap,g=[],_=null,m=!1,f=null,v=null,y=null,b=null,w=null,M=null,x=null,S=new Pe(0,0,0),C=0,E=!1,P=null,R=null,I=null,N=null,U=null,k=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,V=0,z=s.getParameter(s.VERSION);z.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(z)[1]),F=V>=1):z.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),F=V>=2);let H=null,J={},te=s.getParameter(s.SCISSOR_BOX),ce=s.getParameter(s.VIEWPORT),K=new nt().fromArray(te),ae=new nt().fromArray(ce);function re(D,$,ie,oe){let xe=new Uint8Array(4),ve=s.createTexture();s.bindTexture(D,ve),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Fe=0;Fe<ie;Fe++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D($,0,s.RGBA,1,1,oe,0,s.RGBA,s.UNSIGNED_BYTE,xe):s.texImage2D($+Fe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,xe);return ve}let ye={};ye[s.TEXTURE_2D]=re(s.TEXTURE_2D,s.TEXTURE_2D,1),ye[s.TEXTURE_CUBE_MAP]=re(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ye[s.TEXTURE_2D_ARRAY]=re(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ye[s.TEXTURE_3D]=re(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),de(s.DEPTH_TEST),a.setFunc(sr),at(!1),Ft(wh),de(s.CULL_FACE),it(Ls);function de(D){h[D]!==!0&&(s.enable(D),h[D]=!0)}function De(D){h[D]!==!1&&(s.disable(D),h[D]=!1)}function mt(D,$){return D===s.FRAMEBUFFER?u[s.DRAW_FRAMEBUFFER]===$&&u[s.READ_FRAMEBUFFER]===$?!1:(s.bindFramebuffer(s.FRAMEBUFFER,$),u[s.DRAW_FRAMEBUFFER]=$,u[s.READ_FRAMEBUFFER]=$,!0):u[D]===$?!1:(s.bindFramebuffer(D,$),u[D]=$,!0)}function Se(D){return D===s.FRAMEBUFFER&&(D=s.DRAW_FRAMEBUFFER),u[D]||null}function et(D,$){let ie=g,oe=!1;if(D){ie=p.get($),ie===void 0&&(ie=[],p.set($,ie));let xe=D.textures;if(ie.length!==xe.length||ie[0]!==s.COLOR_ATTACHMENT0){for(let ve=0,Fe=xe.length;ve<Fe;ve++)ie[ve]=s.COLOR_ATTACHMENT0+ve;ie.length=xe.length,oe=!0}}else ie[0]!==s.BACK&&(ie[0]=s.BACK,oe=!0);oe&&s.drawBuffers(ie)}function st(D){return _!==D?(s.useProgram(D),_=D,!0):!1}let ke={[Ns]:s.FUNC_ADD,[cf]:s.FUNC_SUBTRACT,[hf]:s.FUNC_REVERSE_SUBTRACT};ke[uf]=s.MIN,ke[df]=s.MAX;let Pt={[ff]:s.ZERO,[Ra]:s.ONE,[pf]:s.SRC_COLOR,[Eh]:s.SRC_ALPHA,[yf]:s.SRC_ALPHA_SATURATE,[vf]:s.DST_COLOR,[gf]:s.DST_ALPHA,[mf]:s.ONE_MINUS_SRC_COLOR,[Rh]:s.ONE_MINUS_SRC_ALPHA,[_f]:s.ONE_MINUS_DST_COLOR,[xf]:s.ONE_MINUS_DST_ALPHA,[Mf]:s.CONSTANT_COLOR,[Sf]:s.ONE_MINUS_CONSTANT_COLOR,[bf]:s.CONSTANT_ALPHA,[wf]:s.ONE_MINUS_CONSTANT_ALPHA};function it(D,$,ie,oe,xe,ve,Fe,se,qe,Ce){if(D===Ls){m===!0&&(De(s.BLEND),m=!1);return}if(m===!1&&(de(s.BLEND),m=!0),D!==hl){if(D!==f||Ce!==E){if((v!==Ns||w!==Ns)&&(s.blendEquation(s.FUNC_ADD),v=Ns,w=Ns),Ce)switch(D){case Tr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ea:s.blendFunc(s.ONE,s.ONE);break;case Th:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ah:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Oe("WebGLState: Invalid blending: ",D);break}else switch(D){case Tr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ea:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Th:Oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ah:Oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Oe("WebGLState: Invalid blending: ",D);break}y=null,b=null,M=null,x=null,S.set(0,0,0),C=0,f=D,E=Ce}return}xe=xe||$,ve=ve||ie,Fe=Fe||oe,($!==v||xe!==w)&&(s.blendEquationSeparate(ke[$],ke[xe]),v=$,w=xe),(ie!==y||oe!==b||ve!==M||Fe!==x)&&(s.blendFuncSeparate(Pt[ie],Pt[oe],Pt[ve],Pt[Fe]),y=ie,b=oe,M=ve,x=Fe),(se.equals(S)===!1||qe!==C)&&(s.blendColor(se.r,se.g,se.b,qe),S.copy(se),C=qe),f=D,E=!1}function Ut(D,$){D.side===Ct?De(s.CULL_FACE):de(s.CULL_FACE);let ie=D.side===an;$&&(ie=!ie),at(ie),D.blending===Tr&&D.transparent===!1?it(Ls):it(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let oe=D.stencilWrite;l.setTest(oe),oe&&(l.setMask(D.stencilWriteMask),l.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),l.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),rn(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?de(s.SAMPLE_ALPHA_TO_COVERAGE):De(s.SAMPLE_ALPHA_TO_COVERAGE)}function at(D){P!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),P=D)}function Ft(D){D!==af?(de(s.CULL_FACE),D!==R&&(D===wh?s.cullFace(s.BACK):D===of?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):De(s.CULL_FACE),R=D}function Tt(D){D!==I&&(F&&s.lineWidth(D),I=D)}function rn(D,$,ie){D?(de(s.POLYGON_OFFSET_FILL),(N!==$||U!==ie)&&(N=$,U=ie,a.getReversed()&&($=-$,ie=-ie),s.polygonOffset($,ie))):De(s.POLYGON_OFFSET_FILL)}function gn(D){D?de(s.SCISSOR_TEST):De(s.SCISSOR_TEST)}function xn(D){D===void 0&&(D=s.TEXTURE0+k-1),H!==D&&(s.activeTexture(D),H=D)}function G(D,$,ie){ie===void 0&&(H===null?ie=s.TEXTURE0+k-1:ie=H);let oe=J[ie];oe===void 0&&(oe={type:void 0,texture:void 0},J[ie]=oe),(oe.type!==D||oe.texture!==$)&&(H!==ie&&(s.activeTexture(ie),H=ie),s.bindTexture(D,$||ye[D]),oe.type=D,oe.texture=$)}function On(){let D=J[H];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function At(){try{s.compressedTexImage2D(...arguments)}catch(D){Oe("WebGLState:",D)}}function Et(){try{s.compressedTexImage3D(...arguments)}catch(D){Oe("WebGLState:",D)}}function fe(){try{s.texSubImage2D(...arguments)}catch(D){Oe("WebGLState:",D)}}function qt(){try{s.texSubImage3D(...arguments)}catch(D){Oe("WebGLState:",D)}}function Ue(){try{s.compressedTexSubImage2D(...arguments)}catch(D){Oe("WebGLState:",D)}}function He(){try{s.compressedTexSubImage3D(...arguments)}catch(D){Oe("WebGLState:",D)}}function L(){try{s.texStorage2D(...arguments)}catch(D){Oe("WebGLState:",D)}}function T(){try{s.texStorage3D(...arguments)}catch(D){Oe("WebGLState:",D)}}function W(){try{s.texImage2D(...arguments)}catch(D){Oe("WebGLState:",D)}}function ne(){try{s.texImage3D(...arguments)}catch(D){Oe("WebGLState:",D)}}function ee(D){return d[D]!==void 0?d[D]:s.getParameter(D)}function le(D,$){d[D]!==$&&(s.pixelStorei(D,$),d[D]=$)}function pe(D){K.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),K.copy(D))}function j(D){ae.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),ae.copy(D))}function Q(D,$){let ie=c.get($);ie===void 0&&(ie=new WeakMap,c.set($,ie));let oe=ie.get(D);oe===void 0&&(oe=s.getUniformBlockIndex($,D.name),s.uniformBlockBinding($,oe,oe),ie.set(D,oe))}function he(D,$,ie){let xe=c.get($).get(D);o[xe]!==ie&&(s.bindBufferBase(s.UNIFORM_BUFFER,xe,ie),o[xe]=ie)}function we(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},H=null,J={},u={},o={},p=new WeakMap,g=[],_=null,m=!1,f=null,v=null,y=null,b=null,w=null,M=null,x=null,S=new Pe(0,0,0),C=0,E=!1,P=null,R=null,I=null,N=null,U=null,K.set(0,0,s.canvas.width,s.canvas.height),ae.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:de,disable:De,bindFramebuffer:mt,getBoundFramebuffer:Se,drawBuffers:et,useProgram:st,setBlending:it,setMaterial:Ut,setFlipSided:at,setCullFace:Ft,setLineWidth:Tt,setPolygonOffset:rn,setScissorTest:gn,activeTexture:xn,bindTexture:G,unbindTexture:On,compressedTexImage2D:At,compressedTexImage3D:Et,texImage2D:W,texImage3D:ne,pixelStorei:le,getParameter:ee,updateUBOMapping:Q,uniformBlockBinding:he,texStorage2D:L,texStorage3D:T,texSubImage2D:fe,texSubImage3D:qt,compressedTexSubImage2D:Ue,compressedTexSubImage3D:He,scissor:pe,viewport:j,reset:we}}function Q_(s,e,t,n,i,r,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Le,h=new WeakMap,d=new Set,u,p=new WeakMap,g=new Set,_=new FinalizationRegistry(L=>g.delete(L)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(L,T){return m?new OffscreenCanvas(L,T):or("canvas")}function v(L,T,W){let ne=1,ee=He(L);if((ee.width>W||ee.height>W)&&(ne=W/Math.max(ee.width,ee.height)),ne<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let le=Math.floor(ne*ee.width),pe=Math.floor(ne*ee.height);u===void 0&&(u=f(le,pe));let j=T?f(le,pe):u;return j.width=le,j.height=pe,j.getContext("2d").drawImage(L,0,0,le,pe),Ie("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+le+"x"+pe+")."),j}else return"data"in L&&Ie("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),L;return L}function y(L){return L.type===nn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function b(L){s.generateMipmap(L)}function w(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(L,T,W,ne,ee,le=!1){if(L!==null){if(s[L]!==void 0)return s[L];Ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let pe;ne&&(pe=e.get("EXT_texture_norm16"),pe||Ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=T;if(T===s.RED&&(W===s.FLOAT&&(j=s.R32F),W===s.HALF_FLOAT&&(j=s.R16F),W===s.UNSIGNED_BYTE&&(j=s.R8),W===s.UNSIGNED_SHORT&&pe&&(j=pe.R16_EXT),W===s.SHORT&&pe&&(j=pe.R16_SNORM_EXT)),T===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(j=s.R8UI),W===s.UNSIGNED_SHORT&&(j=s.R16UI),W===s.UNSIGNED_INT&&(j=s.R32UI),W===s.BYTE&&(j=s.R8I),W===s.SHORT&&(j=s.R16I),W===s.INT&&(j=s.R32I)),T===s.RG&&(W===s.FLOAT&&(j=s.RG32F),W===s.HALF_FLOAT&&(j=s.RG16F),W===s.UNSIGNED_BYTE&&(j=s.RG8),W===s.UNSIGNED_SHORT&&pe&&(j=pe.RG16_EXT),W===s.SHORT&&pe&&(j=pe.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(j=s.RG8UI),W===s.UNSIGNED_SHORT&&(j=s.RG16UI),W===s.UNSIGNED_INT&&(j=s.RG32UI),W===s.BYTE&&(j=s.RG8I),W===s.SHORT&&(j=s.RG16I),W===s.INT&&(j=s.RG32I)),T===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(j=s.RGB8UI),W===s.UNSIGNED_SHORT&&(j=s.RGB16UI),W===s.UNSIGNED_INT&&(j=s.RGB32UI),W===s.BYTE&&(j=s.RGB8I),W===s.SHORT&&(j=s.RGB16I),W===s.INT&&(j=s.RGB32I)),T===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(j=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(j=s.RGBA16UI),W===s.UNSIGNED_INT&&(j=s.RGBA32UI),W===s.BYTE&&(j=s.RGBA8I),W===s.SHORT&&(j=s.RGBA16I),W===s.INT&&(j=s.RGBA32I)),T===s.RGB&&(W===s.UNSIGNED_SHORT&&pe&&(j=pe.RGB16_EXT),W===s.SHORT&&pe&&(j=pe.RGB16_SNORM_EXT),W===s.UNSIGNED_INT_5_9_9_9_REV&&(j=s.RGB9_E5),W===s.UNSIGNED_INT_10F_11F_11F_REV&&(j=s.R11F_G11F_B10F)),T===s.RGBA){let Q=le?ia:Ze.getTransfer(ee);W===s.FLOAT&&(j=s.RGBA32F),W===s.HALF_FLOAT&&(j=s.RGBA16F),W===s.UNSIGNED_BYTE&&(j=Q===dt?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT&&pe&&(j=pe.RGBA16_EXT),W===s.SHORT&&pe&&(j=pe.RGBA16_SNORM_EXT),W===s.UNSIGNED_SHORT_4_4_4_4&&(j=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(j=s.RGB5_A1)}return(j===s.R16F||j===s.R32F||j===s.RG16F||j===s.RG32F||j===s.RGBA16F||j===s.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function x(L,T){let W;return L?T===null||T===Dn||T===Us?W=s.DEPTH24_STENCIL8:T===nn?W=s.DEPTH32F_STENCIL8:T===Er&&(W=s.DEPTH24_STENCIL8,Ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Dn||T===Us?W=s.DEPTH_COMPONENT24:T===nn?W=s.DEPTH_COMPONENT32F:T===Er&&(W=s.DEPTH_COMPONENT16),W}function S(L,T){return y(L)===!0||L.isFramebufferTexture&&L.minFilter!==St&&L.minFilter!==vt?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function C(L){let T=new WeakRef(L);n.get(L).__ref=T,g.add(T),_.register(L,T,T)}function E(L){let T=n.get(L).__ref;T!==void 0&&(g.delete(T),_.unregister(T))}function P(L){I(L.target)}function R(L){N(L.target)}function I(L){L.removeEventListener("dispose",P),E(L),k(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&d.delete(L)}function N(L){L.removeEventListener("dispose",R),E(L),V(L)}function U(){for(let L of g){let T=L.deref();T!==void 0&&(T.isRenderTarget===!0?N(T):I(T))}g.clear(),d.clear()}function k(L){let T=n.get(L);if(T.__webglInit===void 0)return;let W=L.source,ne=p.get(W);if(ne){let ee=ne[T.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&F(L),Object.keys(ne).length===0&&p.delete(W)}n.remove(L)}function F(L){let T=n.get(L);s.deleteTexture(T.__webglTexture);let W=L.source,ne=p.get(W);delete ne[T.__cacheKey],a.memory.textures--}function V(L){let T=n.get(L);T.__depthDisposeCallback&&T.__depthDisposeCallback();let W=L.depthTexture;if(W&&W.renderTarget===L&&I(W),L.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(T.__webglFramebuffer[ee]))for(let le=0;le<T.__webglFramebuffer[ee].length;le++)s.deleteFramebuffer(T.__webglFramebuffer[ee][le]);else s.deleteFramebuffer(T.__webglFramebuffer[ee]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[ee])}else{if(Array.isArray(T.__webglFramebuffer))for(let ee=0;ee<T.__webglFramebuffer.length;ee++)s.deleteFramebuffer(T.__webglFramebuffer[ee]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ee=0;ee<T.__webglColorRenderbuffer.length;ee++)T.__webglColorRenderbuffer[ee]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[ee]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ne=L.textures;for(let ee=0,le=ne.length;ee<le;ee++){let pe=n.get(ne[ee]);pe.__webglTexture&&(s.deleteTexture(pe.__webglTexture),a.memory.textures--),n.remove(ne[ee])}n.remove(L)}let z=0;function H(){z=0}function J(){return z}function te(L){z=L}function ce(){let L=z;return L>=i.maxTextures&&Ie("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+i.maxTextures),z+=1,L}function K(L){let T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.mipmapsAutoUpdate),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function ae(L,T){let W=n.get(L);if(L.isVideoTexture&&qt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&W.__version!==L.version){let ne=L.image;if(ne===null)Ie("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)Ie("WebGLRenderer: Texture marked for update but image is incomplete");else{it(W,L,T);return}}else L.isExternalTexture&&(W.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+T)}function re(L,T){let W=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&W.__version!==L.version){it(W,L,T);return}else L.isExternalTexture&&(W.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+T)}function ye(L,T){let W=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&W.__version!==L.version){it(W,L,T);return}t.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+T)}function de(L,T){let W=n.get(L);if(L.version>0&&W.__version!==L.version){Ut(W,L,T);return}t.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+T)}let De={[jn]:s.REPEAT,[yn]:s.CLAMP_TO_EDGE,[rr]:s.MIRRORED_REPEAT},mt={[St]:s.NEAREST,[Ar]:s.NEAREST_MIPMAP_NEAREST,[Ia]:s.NEAREST_MIPMAP_LINEAR,[vt]:s.LINEAR,[ul]:s.LINEAR_MIPMAP_NEAREST,[Sn]:s.LINEAR_MIPMAP_LINEAR},Se={[Lf]:s.NEVER,[Yh]:s.ALWAYS,[Nf]:s.LESS,[Xh]:s.LEQUAL,[Df]:s.EQUAL,[qh]:s.GEQUAL,[Uf]:s.GREATER,[Ff]:s.NOTEQUAL};function et(L,T){let W=T.magFilter,ne=T.minFilter;if(T.type===nn&&T.format!==hi&&T.format!==gi&&e.has("OES_texture_float_linear")===!1&&((W!==St||ne!==St&&ne!==Ar)&&kn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=St,ne=ne!==St&&ne!==vt&&T.mipmaps.length>0?Ar:St),s.texParameteri(L,s.TEXTURE_WRAP_S,De[T.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,De[T.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,De[T.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,mt[W]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,mt[ne]),T.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,Se[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===St||T.minFilter!==Ia&&T.minFilter!==Sn||T.type===nn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");s.texParameterf(L,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function st(L,T){let W=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",P),C(T));let ne=T.source,ee=p.get(ne);ee===void 0&&(ee={},p.set(ne,ee));let le=K(T);if(le!==L.__cacheKey){ee[le]===void 0&&(ee[le]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,W=!0),ee[le].usedTimes++;let pe=ee[L.__cacheKey];pe!==void 0&&(ee[L.__cacheKey].usedTimes--,pe.usedTimes===0&&F(T)),L.__cacheKey=le,L.__webglTexture=ee[le].texture}return W}function ke(L,T,W){return Math.floor(Math.floor(L/W)/T)}function Pt(L,T,W,ne){let le=L.updateRanges;if(le.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,W,ne,T.data);else{le.sort((we,D)=>we.start-D.start);let pe=0;for(let we=1;we<le.length;we++){let D=le[pe],$=le[we],ie=D.start+D.count,oe=ke($.start,T.width,4),xe=ke(D.start,T.width,4);$.start<=ie+1&&oe===xe&&ke($.start+$.count-1,T.width,4)===oe?D.count=Math.max(D.count,$.start+$.count-D.start):(++pe,le[pe]=$)}le.length=pe+1;let j=t.getParameter(s.UNPACK_ROW_LENGTH),Q=t.getParameter(s.UNPACK_SKIP_PIXELS),he=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let we=0,D=le.length;we<D;we++){let $=le[we],ie=Math.floor($.start/4),oe=Math.ceil($.count/4),xe=ie%T.width,ve=Math.floor(ie/T.width),Fe=oe,se=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,xe),t.pixelStorei(s.UNPACK_SKIP_ROWS,ve),t.texSubImage2D(s.TEXTURE_2D,0,xe,ve,Fe,se,W,ne,T.data)}L.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,j),t.pixelStorei(s.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(s.UNPACK_SKIP_ROWS,he)}}function it(L,T,W){let ne=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ne=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ne=s.TEXTURE_3D);let ee=st(L,T),le=T.source;t.bindTexture(ne,L.__webglTexture,s.TEXTURE0+W);let pe=n.get(le);if(le.version!==pe.__version||ee===!0){if(t.activeTexture(s.TEXTURE0+W),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let se=Ze.getPrimaries(Ze.workingColorSpace),qe=T.colorSpace===Vn?null:Ze.getPrimaries(T.colorSpace),Ce=T.colorSpace===Vn||se===qe?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce)}t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let Q=v(T.image,!1,i.maxTextureSize);Q=Ue(T,Q);let he=r.convert(T.format,T.colorSpace),we=r.convert(T.type),D=M(T.internalFormat,he,we,T.normalized,T.colorSpace,T.isVideoTexture);et(ne,T);let $,ie=T.mipmaps,oe=T.isVideoTexture!==!0,xe=pe.__version===void 0||ee===!0,ve=le.dataReady,Fe=S(T,Q);if(T.isDepthTexture)D=x(T.format===gi,T.type),xe&&(oe?t.texStorage2D(s.TEXTURE_2D,1,D,Q.width,Q.height):t.texImage2D(s.TEXTURE_2D,0,D,Q.width,Q.height,0,he,we,null));else if(T.isDataTexture)if(ie.length>0){oe&&xe&&t.texStorage2D(s.TEXTURE_2D,Fe,D,ie[0].width,ie[0].height);for(let se=0,qe=ie.length;se<qe;se++)$=ie[se],oe?ve&&t.texSubImage2D(s.TEXTURE_2D,se,0,0,$.width,$.height,he,we,$.data):t.texImage2D(s.TEXTURE_2D,se,D,$.width,$.height,0,he,we,$.data);T.generateMipmaps=!1}else oe?(xe&&t.texStorage2D(s.TEXTURE_2D,Fe,D,Q.width,Q.height),ve&&Pt(T,Q,he,we)):t.texImage2D(s.TEXTURE_2D,0,D,Q.width,Q.height,0,he,we,Q.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){oe&&xe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Fe,D,ie[0].width,ie[0].height,Q.depth);for(let se=0,qe=ie.length;se<qe;se++)if($=ie[se],T.format!==sn)if(he!==null)if(oe){if(ve)if(T.layerUpdates.size>0){let Ce=nu($.width,$.height,T.format,T.type);for(let _e of T.layerUpdates){let Ke=$.data.subarray(_e*Ce/$.data.BYTES_PER_ELEMENT,(_e+1)*Ce/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,se,0,0,_e,$.width,$.height,1,he,Ke)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,se,0,0,0,$.width,$.height,Q.depth,he,$.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,se,D,$.width,$.height,Q.depth,0,$.data,0,0);else Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?ve&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,se,0,0,0,$.width,$.height,Q.depth,he,we,$.data):t.texImage3D(s.TEXTURE_2D_ARRAY,se,D,$.width,$.height,Q.depth,0,he,we,$.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{oe&&xe&&t.texStorage2D(s.TEXTURE_2D,Fe,D,ie[0].width,ie[0].height);for(let se=0,qe=ie.length;se<qe;se++)$=ie[se],T.format!==sn?he!==null?oe?ve&&t.compressedTexSubImage2D(s.TEXTURE_2D,se,0,0,$.width,$.height,he,$.data):t.compressedTexImage2D(s.TEXTURE_2D,se,D,$.width,$.height,0,$.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?ve&&t.texSubImage2D(s.TEXTURE_2D,se,0,0,$.width,$.height,he,we,$.data):t.texImage2D(s.TEXTURE_2D,se,D,$.width,$.height,0,he,we,$.data)}else if(T.isDataArrayTexture)if(oe){if(xe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Fe,D,Q.width,Q.height,Q.depth),ve)if(T.layerUpdates.size>0){let se=nu(Q.width,Q.height,T.format,T.type);for(let qe of T.layerUpdates){let Ce=Q.data.subarray(qe*se/Q.data.BYTES_PER_ELEMENT,(qe+1)*se/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,qe,Q.width,Q.height,1,he,we,Ce)}T.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,he,we,Q.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,D,Q.width,Q.height,Q.depth,0,he,we,Q.data);else if(T.isData3DTexture)oe?(xe&&t.texStorage3D(s.TEXTURE_3D,Fe,D,Q.width,Q.height,Q.depth),ve&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,he,we,Q.data)):t.texImage3D(s.TEXTURE_3D,0,D,Q.width,Q.height,Q.depth,0,he,we,Q.data);else if(T.isFramebufferTexture){if(xe)if(oe)t.texStorage2D(s.TEXTURE_2D,Fe,D,Q.width,Q.height);else{let se=Q.width,qe=Q.height;for(let Ce=0;Ce<Fe;Ce++)t.texImage2D(s.TEXTURE_2D,Ce,D,se,qe,0,he,we,null),se>>=1,qe>>=1}}else if(T.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let se=s.canvas;if(se.getAttribute("content")!=="drawable"&&se.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==se){se.appendChild(Q),d.add(T),se.onpaint=Ke=>{let Gt=Ke.changedElements;for(let Xn of d)Gt.includes(Xn.image)&&(Xn.needsUpdate=!0)},se.requestPaint();return}let qe;try{qe=se.getElementImageDefaultSize(Q)}catch(Ke){if(Ke.name!=="InvalidStateError")throw Ke;se.requestPaint();return}let Ce=Math.ceil(qe.width),_e=Math.ceil(qe.height);if(Ce===0||_e===0)return;(xe||L.__width!==Ce||L.__height!==_e)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Ce,_e,0,s.RGBA,s.UNSIGNED_BYTE,null),L.__width=Ce,L.__height=_e),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,Q,{width:Ce,height:_e}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ie.length>0){if(oe&&xe){let se=He(ie[0]);t.texStorage2D(s.TEXTURE_2D,Fe,D,se.width,se.height)}for(let se=0,qe=ie.length;se<qe;se++)$=ie[se],oe?ve&&t.texSubImage2D(s.TEXTURE_2D,se,0,0,he,we,$):t.texImage2D(s.TEXTURE_2D,se,D,he,we,$);T.generateMipmaps=!1}else if(oe){if(xe){let se=He(Q);t.texStorage2D(s.TEXTURE_2D,Fe,D,se.width,se.height)}ve&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,he,we,Q)}else t.texImage2D(s.TEXTURE_2D,0,D,he,we,Q);y(T)&&T.mipmapsAutoUpdate===!0&&b(ne),pe.__version=le.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function Ut(L,T,W){if(T.image.length!==6)return;let ne=st(L,T),ee=T.source;t.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+W);let le=n.get(ee);if(ee.version!==le.__version||ne===!0){t.activeTexture(s.TEXTURE0+W);let pe=Ze.getPrimaries(Ze.workingColorSpace),j=T.colorSpace===Vn?null:Ze.getPrimaries(T.colorSpace),Q=T.colorSpace===Vn||pe===j?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let he=T.isCompressedTexture||T.image[0].isCompressedTexture,we=T.image[0]&&T.image[0].isDataTexture,D=[];for(let _e=0;_e<6;_e++)!he&&!we?D[_e]=v(T.image[_e],!0,i.maxCubemapSize):D[_e]=we?T.image[_e].image:T.image[_e],D[_e]=Ue(T,D[_e]);let $=D[0],ie=r.convert(T.format,T.colorSpace),oe=r.convert(T.type),xe=M(T.internalFormat,ie,oe,T.normalized,T.colorSpace),ve=T.isVideoTexture!==!0,Fe=le.__version===void 0||ne===!0,se=ee.dataReady,qe=S(T,$);et(s.TEXTURE_CUBE_MAP,T);let Ce;if(T.isDepthTexture){if(xe=x(T.format===gi,T.type),Fe)if(ve)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,xe,$.width,$.height);else for(let _e=0;_e<6;_e++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,xe,$.width,$.height,0,ie,oe,null)}else if(he){ve&&Fe&&t.texStorage2D(s.TEXTURE_CUBE_MAP,qe,xe,$.width,$.height);for(let _e=0;_e<6;_e++){Ce=D[_e].mipmaps;for(let Ke=0;Ke<Ce.length;Ke++){let Gt=Ce[Ke];T.format!==sn?ie!==null?ve?se&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ke,0,0,Gt.width,Gt.height,ie,Gt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ke,xe,Gt.width,Gt.height,0,Gt.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ve?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ke,0,0,Gt.width,Gt.height,ie,oe,Gt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ke,xe,Gt.width,Gt.height,0,ie,oe,Gt.data)}}}else{if(Ce=T.mipmaps,ve&&Fe){Ce.length>0&&qe++;let _e=He(D[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,qe,xe,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(we){ve?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,D[_e].width,D[_e].height,ie,oe,D[_e].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,xe,D[_e].width,D[_e].height,0,ie,oe,D[_e].data);for(let Ke=0;Ke<Ce.length;Ke++){let Xn=Ce[Ke].image[_e].image;ve?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ke+1,0,0,Xn.width,Xn.height,ie,oe,Xn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ke+1,xe,Xn.width,Xn.height,0,ie,oe,Xn.data)}}else{ve?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,ie,oe,D[_e]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,xe,ie,oe,D[_e]);for(let Ke=0;Ke<Ce.length;Ke++){let Gt=Ce[Ke];ve?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ke+1,0,0,ie,oe,Gt.image[_e]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ke+1,xe,ie,oe,Gt.image[_e])}}}y(T)&&T.mipmapsAutoUpdate===!0&&b(s.TEXTURE_CUBE_MAP),le.__version=ee.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function at(L,T,W,ne,ee,le){let pe=r.convert(W.format,W.colorSpace),j=r.convert(W.type),Q=M(W.internalFormat,pe,j,W.normalized,W.colorSpace),he=n.get(T),we=n.get(W);if(we.__renderTarget=T,!he.__hasExternalTextures){let D=Math.max(1,T.width>>le),$=Math.max(1,T.height>>le);ee===s.TEXTURE_3D||ee===s.TEXTURE_2D_ARRAY?t.texImage3D(ee,le,Q,D,$,T.depth,0,pe,j,null):t.texImage2D(ee,le,Q,D,$,0,pe,j,null)}t.bindFramebuffer(s.FRAMEBUFFER,L),fe(T)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ne,ee,we.__webglTexture,0,Et(T)):(ee===s.TEXTURE_2D||ee>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ne,ee,we.__webglTexture,le),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ft(L,T,W){if(s.bindRenderbuffer(s.RENDERBUFFER,L),T.depthBuffer){let ne=T.depthTexture,ee=ne&&ne.isDepthTexture?ne.type:null,le=x(T.stencilBuffer,ee),pe=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;fe(T)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Et(T),le,T.width,T.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,Et(T),le,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,le,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,pe,s.RENDERBUFFER,L)}else{let ne=T.textures;for(let ee=0;ee<ne.length;ee++){let le=ne[ee],pe=r.convert(le.format,le.colorSpace),j=r.convert(le.type),Q=M(le.internalFormat,pe,j,le.normalized,le.colorSpace);fe(T)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Et(T),Q,T.width,T.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,Et(T),Q,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Q,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Tt(L,T,W){let ne=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=n.get(T.depthTexture);ee.__renderTarget=T;let le=ne?T.depthTexture.image[0]:T.depthTexture.image;(!ee.__webglTexture||le.width!==T.width||le.height!==T.height)&&(le.width=T.width,le.height=T.height,T.depthTexture.needsUpdate=!0),ne?de(T.depthTexture,0):ae(T.depthTexture,0);let pe=ee.__webglTexture,j=Et(T),Q=ne?s.TEXTURE_CUBE_MAP_POSITIVE_X+W:s.TEXTURE_2D,he=T.depthTexture.format===gi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===hi)fe(T)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,he,Q,pe,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,he,Q,pe,0);else if(T.depthTexture.format===gi)fe(T)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,he,Q,pe,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,he,Q,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function rn(L){let T=n.get(L),W=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){let ne=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ne){let ee=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ne.removeEventListener("dispose",ee)};ne.addEventListener("dispose",ee),T.__depthDisposeCallback=ee}T.__boundDepthTexture=ne}if(L.depthTexture&&!T.__autoAllocateDepthBuffer)if(W)for(let ne=0;ne<6;ne++)Tt(T.__webglFramebuffer[ne],L,ne);else L.texture.mipmaps.length>0?Tt(T.__webglFramebuffer[0],L,0):Tt(T.__webglFramebuffer,L,0);else if(W){T.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[ne]),T.__webglDepthbuffer[ne]===void 0)T.__webglDepthbuffer[ne]=s.createRenderbuffer(),Ft(T.__webglDepthbuffer[ne],L,!1);else{let ee=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,le=T.__webglDepthbuffer[ne];s.bindRenderbuffer(s.RENDERBUFFER,le),s.framebufferRenderbuffer(s.FRAMEBUFFER,ee,s.RENDERBUFFER,le)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),Ft(T.__webglDepthbuffer,L,!1);else{let ee=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,le=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,le),s.framebufferRenderbuffer(s.FRAMEBUFFER,ee,s.RENDERBUFFER,le)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function gn(L,T,W){let ne=n.get(L);T!==void 0&&at(ne.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&rn(L)}function xn(L){let T=L.texture,W=n.get(L),ne=n.get(T);L.addEventListener("dispose",R),C(L);let ee=L.textures,le=L.isWebGLCubeRenderTarget===!0,pe=ee.length>1;if(pe||(ne.__webglTexture===void 0&&(ne.__webglTexture=s.createTexture()),ne.__version=T.version,a.memory.textures++),le){W.__webglFramebuffer=[];for(let j=0;j<6;j++)if(T.mipmaps.length>0){W.__webglFramebuffer[j]=[];for(let Q=0;Q<T.mipmaps.length;Q++)W.__webglFramebuffer[j][Q]=s.createFramebuffer()}else W.__webglFramebuffer[j]=s.createFramebuffer()}else{if(T.mipmaps.length>0){W.__webglFramebuffer=[];for(let j=0;j<T.mipmaps.length;j++)W.__webglFramebuffer[j]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(pe)for(let j=0,Q=ee.length;j<Q;j++){let he=n.get(ee[j]);he.__webglTexture===void 0&&(he.__webglTexture=s.createTexture(),a.memory.textures++)}if(L.samples>0&&fe(L)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let j=0;j<ee.length;j++){let Q=ee[j];W.__webglColorRenderbuffer[j]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[j]);let he=r.convert(Q.format,Q.colorSpace),we=r.convert(Q.type),D=M(Q.internalFormat,he,we,Q.normalized,Q.colorSpace,L.isXRRenderTarget===!0),$=Et(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,$,D,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+j,s.RENDERBUFFER,W.__webglColorRenderbuffer[j])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),Ft(W.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(le){t.bindTexture(s.TEXTURE_CUBE_MAP,ne.__webglTexture),et(s.TEXTURE_CUBE_MAP,T);for(let j=0;j<6;j++)if(T.mipmaps.length>0)for(let Q=0;Q<T.mipmaps.length;Q++)at(W.__webglFramebuffer[j][Q],L,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q);else at(W.__webglFramebuffer[j],L,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);y(T)?b(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(pe){for(let j=0,Q=ee.length;j<Q;j++){let he=ee[j],we=n.get(he),D=s.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(D=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(D,we.__webglTexture),et(D,he),at(W.__webglFramebuffer,L,he,s.COLOR_ATTACHMENT0+j,D,0),y(he)&&b(D)}t.unbindTexture()}else{let j=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(j=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(j,ne.__webglTexture),et(j,T),T.mipmaps.length>0)for(let Q=0;Q<T.mipmaps.length;Q++)at(W.__webglFramebuffer[Q],L,T,s.COLOR_ATTACHMENT0,j,Q);else at(W.__webglFramebuffer,L,T,s.COLOR_ATTACHMENT0,j,0);y(T)?b(j):T.mipmaps.length>0&&s.texParameteri(j,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&rn(L)}function G(L){let T=L.textures;for(let W=0,ne=T.length;W<ne;W++){let ee=T[W];if(y(ee)&&ee.mipmapsAutoUpdate===!0){let le=w(L),pe=n.get(ee).__webglTexture;t.bindTexture(le,pe),b(le),t.unbindTexture()}}}let On=[];function At(L){if(L.samples>0){if(fe(L)===!1){let T=L.textures,W=L.width,ne=L.height,ee=s.COLOR_BUFFER_BIT,le=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pe=n.get(L),j=T.length>1;if(j)for(let he=0;he<T.length;he++)t.bindFramebuffer(s.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+he,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,pe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+he,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let he=0;he<T.length;he++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ee|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ee|=s.STENCIL_BUFFER_BIT)),j){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,pe.__webglColorRenderbuffer[he]);let we=n.get(T[he]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,we,0)}s.blitFramebuffer(0,0,W,ne,0,0,W,ne,ee,s.NEAREST),o===!0&&(On.length=0,On.push(s.COLOR_ATTACHMENT0+he),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&On.push(le),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,On))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),j)for(let he=0;he<T.length;he++){t.bindFramebuffer(s.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+he,s.RENDERBUFFER,pe.__webglColorRenderbuffer[he]);let we=n.get(T[he]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,pe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+he,s.TEXTURE_2D,we,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&o){let T=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function Et(L){return Math.min(i.maxSamples,L.samples)}function fe(L){let T=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function qt(L){let T=a.render.frame;h.get(L)!==T&&(h.set(L,T),L.update())}function Ue(L,T){let W=L.colorSpace,ne=L.format,ee=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||W!==Mn&&W!==Vn&&(Ze.getTransfer(W)===dt?(ne!==sn||ee!==Rn)&&Ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Oe("WebGLTextures: Unsupported texture color space:",W)),T}function He(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=ce,this.resetTextureUnits=H,this.getTextureUnits=J,this.setTextureUnits=te,this.setTexture2D=ae,this.setTexture2DArray=re,this.setTexture3D=ye,this.setTextureCube=de,this.rebindTextures=gn,this.setupRenderTarget=xn,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=rn,this.setupFrameBufferTexture=at,this.useMultisampledRTT=fe,this.dispose=U}function ey(s,e){function t(n,i=Vn){let r,a=Ze.getTransfer(i);if(n===Rn)return s.UNSIGNED_BYTE;if(n===fl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===pl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===kh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Gh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bh)return s.BYTE;if(n===zh)return s.SHORT;if(n===Er)return s.UNSIGNED_SHORT;if(n===dl)return s.INT;if(n===Dn)return s.UNSIGNED_INT;if(n===nn)return s.FLOAT;if(n===Zt)return s.HALF_FLOAT;if(n===Vh)return s.ALPHA;if(n===Hh)return s.RGB;if(n===sn)return s.RGBA;if(n===hi)return s.DEPTH_COMPONENT;if(n===gi)return s.DEPTH_STENCIL;if(n===ml)return s.RED;if(n===gl)return s.RED_INTEGER;if(n===hs)return s.RG;if(n===xl)return s.RG_INTEGER;if(n===vl)return s.RGBA_INTEGER;if(n===Pa||n===La||n===Na||n===Da)if(a===dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Pa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Pa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_l||n===yl||n===Ml||n===Sl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_l)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===yl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bl||n===wl||n===Tl||n===Al||n===El||n===Ua||n===Rl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===bl||n===wl)return a===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Tl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Al)return r.COMPRESSED_R11_EAC;if(n===El)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ua)return r.COMPRESSED_RG11_EAC;if(n===Rl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Cl||n===Il||n===Pl||n===Ll||n===Nl||n===Dl||n===Ul||n===Fl||n===Ol||n===Bl||n===zl||n===kl||n===Gl||n===Vl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Cl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Il)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Pl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ll)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Nl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Dl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ul)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ol)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===kl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Gl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Hl||n===Wl||n===Xl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Hl)return a===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ql||n===Yl||n===Fa||n===Kl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ql)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Fa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Kl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Us?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var ty=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ny=`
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

}`,du=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ga(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new tn({vertexShader:ty,fragmentShader:ny,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ct(new os(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fu=class extends ui{constructor(e,t){super();let n=this,i=null,r=1,a=null,l="local-floor",o=1,c=null,h=null,d=null,u=null,p=null,g=null,_=typeof XRWebGLBinding<"u",m=new du,f={},v=t.getContextAttributes(),y=null,b=null,w=[],M=[],x=new Le,S=null,C=null,E=new Ot;E.viewport=new nt;let P=new Ot;P.viewport=new nt;let R=[E,P],I=new cl,N=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ae=w[K];return ae===void 0&&(ae=new hr,w[K]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(K){let ae=w[K];return ae===void 0&&(ae=new hr,w[K]=ae),ae.getGripSpace()},this.getHand=function(K){let ae=w[K];return ae===void 0&&(ae=new hr,w[K]=ae),ae.getHandSpace()};function k(K){let ae=M.indexOf(K.inputSource);if(ae===-1)return;let re=w[ae];re!==void 0&&(re.update(K.inputSource,K.frame,c||a),re.dispatchEvent({type:K.type,data:K.inputSource}))}function F(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",F),i.removeEventListener("inputsourceschange",V);for(let K=0;K<w.length;K++){let ae=M[K];ae!==null&&(M[K]=null,w[K].disconnect(ae))}N=null,U=null,m.reset();for(let K in f)delete f[K];if(e.setRenderTarget(y),p=null,u=null,d=null,i=null,b=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(x.width,x.height,!1),C!==null){let K=C.camera;K.fov=C.fov,K.zoom=C.zoom,K.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){l=K,n.isPresenting===!0&&Ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(y=e.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",F),i.addEventListener("inputsourceschange",V),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,ye=null,de=null;v.depth&&(de=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=v.stencil?gi:hi,ye=v.stencil?Us:Dn);let De={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(De),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new Lt(u.textureWidth,u.textureHeight,{format:sn,type:Rn,depthTexture:new ei(u.textureWidth,u.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let re={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,t,re),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new Lt(p.framebufferWidth,p.framebufferHeight,{format:sn,type:Rn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await i.requestReferenceSpace(l),ce.setContext(i),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V(K){for(let ae=0;ae<K.removed.length;ae++){let re=K.removed[ae],ye=M.indexOf(re);ye>=0&&(M[ye]=null,w[ye].disconnect(re))}for(let ae=0;ae<K.added.length;ae++){let re=K.added[ae],ye=M.indexOf(re);if(ye===-1){for(let De=0;De<w.length;De++)if(De>=M.length){M.push(re),ye=De;break}else if(M[De]===null){M[De]=re,ye=De;break}if(ye===-1)break}let de=w[ye];de&&de.connect(re)}}function z(K,ae){ae===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ae.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let ae=K.near,re=K.far;m.texture!==null&&(m.depthNear>0&&(ae=m.depthNear),m.depthFar>0&&(re=m.depthFar)),I.near=P.near=E.near=ae,I.far=P.far=E.far=re,(N!==I.near||U!==I.far)&&(i.updateRenderState({depthNear:I.near,depthFar:I.far}),N=I.near,U=I.far),I.layers.mask=K.layers.mask|6,E.layers.mask=I.layers.mask&-5,P.layers.mask=I.layers.mask&-3;let ye=K.parent,de=I.cameras;z(I,ye);for(let De=0;De<de.length;De++)z(de[De],ye);I.projectionMatrix.copy(E.projectionMatrix),I.projectionMatrixInverse.copy(E.projectionMatrixInverse),C===null&&K.isPerspectiveCamera&&(C={camera:K,fov:K.fov,zoom:K.zoom}),H(K,I,ye)};function H(K,ae,re){re===null?K.matrix.copy(ae.matrixWorld):(K.matrix.copy(re.matrixWorld),K.matrix.invert(),K.matrix.multiply(ae.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ae.projectionMatrix),K.projectionMatrixInverse.copy(ae.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=As*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&p===null))return o},this.setFoveation=function(K){o=K,u!==null&&(u.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(K){return f[K]};let J=null;function te(K,ae){if(h=ae.getViewerPose(c||a),g=ae,h!==null){let re=h.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let ye=!1;re.length!==I.cameras.length&&(I.cameras.length=0,ye=!0);for(let Se=0;Se<re.length;Se++){let et=re[Se],st=null;if(p!==null)st=p.getViewport(et);else{let Pt=d.getViewSubImage(u,et);st=Pt.viewport,Se===0&&(e.setRenderTargetTextures(b,Pt.colorTexture,Pt.depthStencilTexture),e.setRenderTarget(b))}let ke=R[Se];ke===void 0&&(ke=new Ot,ke.layers.enable(Se),ke.viewport=new nt,R[Se]=ke),ke.matrix.fromArray(et.transform.matrix),ke.matrix.decompose(ke.position,ke.quaternion,ke.scale),ke.projectionMatrix.fromArray(et.projectionMatrix),ke.projectionMatrixInverse.copy(ke.projectionMatrix).invert(),ke.viewport.set(st.x,st.y,st.width,st.height),Se===0&&(I.matrix.copy(ke.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),ye===!0&&I.cameras.push(ke)}let de=i.enabledFeatures;if(de&&de.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let Se=d.getDepthInformation(re[0]);Se&&Se.isValid&&Se.texture&&m.init(Se,i.renderState)}if(de&&de.includes("camera-access")&&_){e.state.unbindTexture(),d=n.getBinding();for(let Se=0;Se<re.length;Se++){let et=re[Se].camera;if(et){let st=f[et];st||(st=new ga,f[et]=st);let ke=d.getCameraImage(et);st.sourceTexture=ke}}}}for(let re=0;re<w.length;re++){let ye=M[re],de=w[re];ye!==null&&de!==void 0&&de.update(ye,ae,c||a)}J&&J(K,ae),ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ae}),g=null}let ce=new dp;ce.setAnimationLoop(te),this.setAnimationLoop=function(K){J=K},this.dispose=function(){}}},iy=new ze,Sp=new Ge;Sp.set(-1,0,0,0,1,0,0,0,1);function sy(s,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Qh(s)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function i(m,f,v,y,b){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(m,f):f.isMeshLambertMaterial?(r(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(m,f),d(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(m,f),u(m,f),f.isMeshPhysicalMaterial&&p(m,f,b)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),_(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&l(m,f)):f.isPointsMaterial?o(m,f,v,y):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===an&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===an&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let v=e.get(f),y=v.envMap,b=v.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(iy.makeRotationFromEuler(b)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Sp),m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function l(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function o(m,f,v,y){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*v,m.scale.value=y*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,v){m.ior.value=f.ior,f.diffuseRoughness>0&&(m.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===an&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.retroreflectivity>0&&(m.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){let v=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function ry(s,e,t,n){let i={},r={};function a(v,y){let b=y.program;n.uniformBlockBinding(v,b,i[v.id])}function l(v,y){let b=i[v.id];b===void 0&&(g(v),b=o(v),i[v.id]=b,v.addEventListener("dispose",m));let w=y.program;n.updateUBOMapping(v,w);let M=e.render.frame;r[v.id]!==M&&(c(v),r[v.id]=M)}function o(v){let y=s.createBuffer(),b=v.__size,w=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,b,w),s.bindBuffer(s.UNIFORM_BUFFER,null),y}function c(v){let y=i[v.id],b=v.uniforms,w=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let M=0,x=b.length;M<x;M++){let S=b[M];if(Array.isArray(S))for(let C=0,E=S.length;C<E;C++)h(S[C],M,C,w);else h(S,M,0,w)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,y,b,w){if(u(v,y,b,w)===!0){let M=v.__offset,x=v.value;if(Array.isArray(x)){let S=0;for(let C=0;C<x.length;C++){let E=x[C],P=_(E,!0);d(E,v.__data,S),S+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,M,v.__data)}}function d(v,y,b){typeof v=="number"||typeof v=="boolean"?y[b]=v:v.isMatrix3?(y[b]=v.elements[0],y[b+1]=v.elements[1],y[b+2]=v.elements[2],y[b+3]=0,y[b+4]=v.elements[3],y[b+5]=v.elements[4],y[b+6]=v.elements[5],y[b+7]=0,y[b+8]=v.elements[6],y[b+9]=v.elements[7],y[b+10]=v.elements[8],y[b+11]=0):ArrayBuffer.isView(v)?y.set(v.subarray(0,y.length-b),b):v.toArray(y,b)}function u(v,y,b,w){let M=v.value,x=y+"_"+b;if(Array.isArray(M)){w[x]===void 0&&(w[x]=[]);let S=w[x],C=!1;for(let E=0;E<M.length;E++)p(M[E],S,E)===!0&&(C=!0);return C}return p(M,w,x)}function p(v,y,b){if(y[b]===void 0)return typeof v=="number"||typeof v=="boolean"?y[b]=v:ArrayBuffer.isView(v)?y[b]=v.slice():y[b]=v.clone(),!0;{let w=y[b];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return y[b]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function g(v){let y=v.uniforms,b=0,w=16;for(let x=0,S=y.length;x<S;x++){let C=Array.isArray(y[x])?y[x]:[y[x]];for(let E=0,P=C.length;E<P;E++){let R=C[E],I=Array.isArray(R.value)?R.value:[R.value],N=Array.isArray(y[x])||Array.isArray(R.value),U=b;for(let F=0,V=I.length;F<V;F++){let z=I[F],H=_(z,N),J=b%w,te=J%H.boundary,ce=J+te;b+=te,ce!==0&&w-ce<H.storage&&(b+=w-ce),F===0&&(U=b),b+=H.storage}let k=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new k((b-U)/Float32Array.BYTES_PER_ELEMENT),R.__offset=U}}let M=b%w;return M>0&&(b+=w-M),v.__size=b,v.__cache={},this}function _(v,y){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=16,b.storage=48):v.isMatrix4?(b.boundary=16,b.storage=64):v.isTexture?Ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(b.boundary=16,b.storage=v.byteLength):Ie("WebGLRenderer: Unsupported uniform value type.",v),y===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(v){let y=v.target;y.removeEventListener("dispose",m),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function f(){for(let v in i)s.deleteBuffer(i[v]);i={},r={}}return{bind:a,update:l,dispose:f}}var ay=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vi=null;function oy(){return vi===null&&(vi=new Qn(ay,16,16,hs,Zt),vi.name="DFG_LUT",vi.minFilter=vt,vi.magFilter=vt,vi.wrapS=yn,vi.wrapT=yn,vi.generateMipmaps=!1,vi.needsUpdate=!0),vi}var nc=class{constructor(e={}){let{canvas:t=Of(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Rn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let _=p,m=new Set([vl,xl,gl]),f=new Set([Rn,Dn,Er,Us,fl,pl]),v=new Uint32Array(4),y=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,M=null,x=[],S=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,P=!1,R=null,I=null,N=null,U=null;this._outputColorSpace=Rt;let k=0,F=0,V=null,z=-1,H=null,J=new nt,te=new nt,ce=null,K=new Pe(0),ae=0,re=t.width,ye=t.height,de=1,De=null,mt=null,Se=new nt(0,0,re,ye),et=new nt(0,0,re,ye),st=!1,ke=new as,Pt=new Jo,it=!1,Ut=!1,at=new ze,Ft=new B,Tt=new nt,rn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},gn=!1;function xn(){return V===null?de:1}let G=n;function On(A,O){return t.getContext(A,O)}let At,Et,fe,qt,Ue,He,L,T,W,ne,ee,le,pe,j,Q,he,we,D,$,ie,oe,xe,ve;try{let A={alpha:!0,depth:i,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",qe,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",_e,!1),G===null){let O="webgl2";if(G=On(O,A),G===null)throw On(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Fe()}catch(A){throw t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),Oe("WebGLRenderer: "+A.message),A}function Fe(){At=new vv(G),At.init(),oe=new ey(G,At),Et=new ov(G,At,e,oe),fe=new j_(G,At),Et.reversedDepthBuffer&&u&&fe.buffers.depth.setReversed(!0),I=G.createFramebuffer(),N=G.createFramebuffer(),U=G.createFramebuffer(),qt=new Mv(G),Ue=new B_,He=new Q_(G,At,fe,Ue,Et,oe,qt),L=new xv(E),T=new yg(G),xe=new rv(G,T),W=new _v(G,T,qt,xe),ne=new bv(G,W,T,xe,qt),D=new Sv(G,Et,He),Q=new lv(Ue),ee=new O_(E,L,At,Et,xe,Q),le=new sy(E,Ue),pe=new k_,j=new q_(At),we=new sv(E,L,fe,ne,g,o),he=new J_(E,ne,Et),ve=new ry(G,qt,Et,fe),$=new av(G,At,qt),ie=new yv(G,At,qt),qt.programs=ee.programs,E.capabilities=Et,E.extensions=At,E.properties=Ue,E.renderLists=pe,E.shadowMap=he,E.state=fe,E.info=qt}_!==Rn&&(C=new Tv(_,t.width,t.height,l,i,r));let se=new fu(E,G);this.xr=se,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let A=At.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=At.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(A){A===void 0||A===de||(de=A,this.setSize(re,ye,!1))},this.getSize=function(A){return A.set(re,ye)},this.setSize=function(A,O,Y=!0){if(se.isPresenting){Ie("WebGLRenderer: Can't change size while VR device is presenting.");return}re=A,ye=O,t.width=Math.floor(A*de),t.height=Math.floor(O*de),Y===!0&&(t.style.width=A+"px",t.style.height=O+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,A,O)},this.getDrawingBufferSize=function(A){return A.set(re*de,ye*de).floor()},this.setDrawingBufferSize=function(A,O,Y){re=A,ye=O,de=Y,t.width=Math.floor(A*Y),t.height=Math.floor(O*Y),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,A,O)},this.setEffects=function(A){if(_===Rn){Oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let O=0;O<A.length;O++)if(A[O].isOutputPass===!0){Ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(J)},this.getViewport=function(A){return A.copy(Se)},this.setViewport=function(A,O,Y,X){A.isVector4?Se.set(A.x,A.y,A.z,A.w):Se.set(A,O,Y,X),fe.viewport(J.copy(Se).multiplyScalar(xn()).round())},this.getScissor=function(A){return A.copy(et)},this.setScissor=function(A,O,Y,X){A.isVector4?et.set(A.x,A.y,A.z,A.w):et.set(A,O,Y,X),fe.scissor(te.copy(et).multiplyScalar(xn()).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(A){fe.setScissorTest(st=A)},this.setOpaqueSort=function(A){De=A},this.setTransparentSort=function(A){mt=A},this.getClearColor=function(A){return A.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor(...arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha(...arguments)},this.clear=function(A=!0,O=!0,Y=!0){let X=0;if(A){let q=!1;if(V!==null){let me=V.texture.format;q=m.has(me)}if(q){let me=V.texture.type,Te=f.has(me),ge=we.getClearColor(),be=we.getClearAlpha(),Ne=ge.r,Be=ge.g,rt=ge.b;Te?(v[0]=Ne,v[1]=Be,v[2]=rt,v[3]=be,G.clearBufferuiv(G.COLOR,0,v)):(y[0]=Ne,y[1]=Be,y[2]=rt,y[3]=be,G.clearBufferiv(G.COLOR,0,y))}else X|=G.COLOR_BUFFER_BIT}O&&(X|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(X|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&G.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),R=A},this.dispose=function(){t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),C!==null&&C.dispose(),we.dispose(),pe.dispose(),j.dispose(),He.dispose(),Ue.dispose(),L.dispose(),ne.dispose(),W.dispose(),xe.dispose(),ve.dispose(),ee.dispose(),se.dispose(),se.removeEventListener("sessionstart",ad),se.removeEventListener("sessionend",od),gs.stop()};function qe(A){A.preventDefault(),sa("WebGLRenderer: Context Lost."),P=!0}function Ce(){sa("WebGLRenderer: Context Restored."),P=!1;let A=qt.autoReset,O=he.enabled,Y=he.autoUpdate,X=he.needsUpdate,q=he.type;Fe(),qt.autoReset=A,he.enabled=O,he.autoUpdate=Y,he.needsUpdate=X,he.type=q}function _e(A){Oe("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ke(A){let O=A.target;O.removeEventListener("dispose",Ke),Gt(O)}function Gt(A){Xn(A),Ue.remove(A)}function Xn(A){let O=Ue.get(A).programs;O!==void 0&&(O.forEach(function(Y){ee.releaseProgram(Y)}),(A.isShaderMaterial||A.isNodeMaterial)&&ee.releaseShaderCache(A))}this.renderBufferDirect=function(A,O,Y,X,q,me){O===null&&(O=rn);let Te=q.isMesh&&q.matrixWorld.determinantAffine()<0,ge=hm(A,O,Y,X,q);fe.setMaterial(X,Te);let be=Y.index,Ne=1;if(X.wireframe===!0){if(be=W.getWireframeAttribute(Y),be===void 0)return;Ne=2}let Be=Y.drawRange,rt=Y.attributes.position,Re=Be.start*Ne,tt=(Be.start+Be.count)*Ne;me!==null&&(Re=Math.max(Re,me.start*Ne),tt=Math.min(tt,(me.start+me.count)*Ne)),be!==null?(Re=Math.max(Re,0),tt=Math.min(tt,be.count)):rt!=null&&(Re=Math.max(Re,0),tt=Math.min(tt,rt.count));let Dt=tt-Re;if(Dt<0||Dt===1/0)return;xe.setup(q,X,ge,Y,be);let Mt,gt=$;if(be!==null&&(Mt=T.get(be),gt=ie,gt.setIndex(Mt)),q.isMesh)X.wireframe===!0?(fe.setLineWidth(X.wireframeLinewidth*xn()),gt.setMode(G.LINES)):gt.setMode(G.TRIANGLES);else if(q.isLine){let ln=X.linewidth;ln===void 0&&(ln=1),fe.setLineWidth(ln*xn()),q.isLineSegments?gt.setMode(G.LINES):q.isLineLoop?gt.setMode(G.LINE_LOOP):gt.setMode(G.LINE_STRIP)}else q.isPoints?gt.setMode(G.POINTS):q.isSprite&&gt.setMode(G.TRIANGLES);if(q.isBatchedMesh)if(At.get("WEBGL_multi_draw"))gt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let ln=q._multiDrawStarts,Ae=q._multiDrawCounts,vn=q._multiDrawCount,ut=be?T.get(be).bytesPerElement:1,xs=Ue.get(X).currentProgram.getUniforms();for(let cn=0;cn<vn;cn++)xs.setValue(G,"_gl_DrawID",cn),gt.render(ln[cn]/ut,Ae[cn])}else if(q.isInstancedMesh)gt.renderInstances(Re,Dt,q.count);else if(Y.isInstancedBufferGeometry){let ln=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ae=Math.min(Y.instanceCount,ln);gt.renderInstances(Re,Dt,Ae)}else gt.render(Re,Dt)};function rd(A,O,Y,X){R!==null&&A.isNodeMaterial&&R.setObject(X,A),it===!0&&Q.setState(A,Y,!1),A.transparent===!0&&A.side===Ct&&A.forceSinglePass===!1?(A.side=an,A.needsUpdate=!0,Wr(A,O,X),A.side=mi,A.needsUpdate=!0,Wr(A,O,X),A.side=Ct):Wr(A,O,X)}this.compile=function(A,O,Y=null){Y===null&&(Y=A),R!==null&&R.renderStart(A,O,Y),M=j.get(Y),M.init(O),S.push(M),Y.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(M.pushLight(q),q.castShadow&&M.pushShadow(q))}),A!==Y&&A.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(M.pushLight(q),q.castShadow&&M.pushShadow(q))}),M.setupLights(),R!==null&&R.updateLights(M.state.lightsArray),Ut=this.localClippingEnabled,it=Q.init(this.clippingPlanes,Ut),it===!0&&Q.setGlobalState(this.clippingPlanes,O),R!==null&&he.render(M.state.shadowsArray,Y,O);let X=new Set;return A.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let me=q.material;if(me)if(Array.isArray(me))for(let Te=0;Te<me.length;Te++){let ge=me[Te];rd(ge,Y,O,q),X.add(ge)}else rd(me,Y,O,q),X.add(me)}),M=S.pop(),R!==null&&R.renderEnd(),X},this.compileAsync=function(A,O,Y=null){let X=this.compile(A,O,Y);return new Promise(q=>{function me(){if(X.forEach(function(Te){let be=Ue.get(Te).currentProgram;(be===void 0||be.isReady())&&X.delete(Te)}),X.size===0){q(A);return}setTimeout(me,10)}At.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let Bc=null;function lm(A){Bc&&Bc(A)}function ad(){gs.stop()}function od(){gs.start()}let gs=new dp;gs.setAnimationLoop(lm),typeof self<"u"&&gs.setContext(self),this.setAnimationLoop=function(A){Bc=A,se.setAnimationLoop(A),A===null?gs.stop():gs.start()},se.addEventListener("sessionstart",ad),se.addEventListener("sessionend",od),this.render=function(A,O){if(O!==void 0&&O.isCamera!==!0){Oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;R!==null&&R.renderStart(A,O);let Y=se.enabled===!0&&se.isPresenting===!0,X=C!==null&&(V===null||Y)&&C.begin(E,V);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(O),O=se.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,O,V),M=j.get(A,S.length),M.init(O),M.state.textureUnits=He.getTextureUnits(),S.push(M),at.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Pt.setFromArrayCamera(O):ke.setFromProjectionMatrix(at,zn,O.reversedDepth),Ut=this.localClippingEnabled,it=Q.init(this.clippingPlanes,Ut),w=pe.get(A,x.length),w.init(),x.push(w),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){let Te=E.xr.getDepthSensingMesh();Te!==null&&zc(Te,O,-1/0,E.sortObjects)}zc(A,O,0,E.sortObjects),w.finish(),R!==null&&R.updateLights(M.state.lightsArray),E.sortObjects===!0&&w.sort(De,mt),gn=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,gn&&we.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),it===!0&&Q.beginShadows();let q=M.state.shadowsArray;if(he.render(q,A,O),it===!0&&Q.endShadows(),(X&&C.hasRenderPass())===!1){let Te=w.opaque,ge=w.transmissive;if(M.setupLights(),O.isArrayCamera){let be=O.cameras;if(ge.length>0)for(let Ne=0,Be=be.length;Ne<Be;Ne++){let rt=be[Ne];cd(Te,ge,A,rt)}gn&&we.render(A);for(let Ne=0,Be=be.length;Ne<Be;Ne++){let rt=be[Ne];ld(w,A,rt,rt.viewport)}}else ge.length>0&&cd(Te,ge,A,O),gn&&we.render(A),ld(w,A,O)}V!==null&&F===0&&(He.updateMultisampleRenderTarget(V),He.updateRenderTargetMipmap(V)),X&&C.end(E),A.isScene===!0&&A.onAfterRender(E,A,O),xe.resetDefaultState(),z=-1,H=null,S.pop(),S.length>0?(M=S[S.length-1],He.setTextureUnits(M.state.textureUnits),it===!0&&Q.setGlobalState(E.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,R!==null&&R.renderEnd()};function zc(A,O,Y,X){if(A.visible===!1)return;if(A.layers.test(O.layers)){if(A.isGroup)Y=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(O);else if(A.isLight)M.pushLight(A),A.castShadow&&M.pushShadow(A);else if(A.isSprite){let Te=O.isArrayCamera?Pt:ke;if(!A.frustumCulled||A.intersectsFrustum(Te)){X&&Tt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(at);let ge=ne.update(A),be=A.material;be.visible&&w.push(A,ge,be,Y,Tt.z,null,O)}}else if(A.isMesh||A.isLine||A.isPoints){let Te=O.isArrayCamera?Pt:ke;if(!A.frustumCulled||A.intersectsFrustum(Te)){let ge=ne.update(A),be=A.material;if(X&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Tt.copy(A.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),Tt.copy(ge.boundingSphere.center)),Tt.applyMatrix4(A.matrixWorld).applyMatrix4(at)),Array.isArray(be)){let Ne=ge.groups;for(let Be=0,rt=Ne.length;Be<rt;Be++){let Re=Ne[Be],tt=be[Re.materialIndex];tt&&tt.visible&&w.push(A,ge,tt,Y,Tt.z,Re,O)}}else be.visible&&w.push(A,ge,be,Y,Tt.z,null,O)}}}let me=A.children;for(let Te=0,ge=me.length;Te<ge;Te++)zc(me[Te],O,Y,X)}function ld(A,O,Y,X){let{opaque:q,transmissive:me,transparent:Te}=A;M.setupLightsView(Y),it===!0&&Q.setGlobalState(E.clippingPlanes,Y),X&&fe.viewport(J.copy(X)),q.length>0&&ao(q,O,Y),me.length>0&&ao(me,O,Y),Te.length>0&&ao(Te,O,Y),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function cd(A,O,Y,X){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[X.id]===void 0){let Re=At.has("EXT_color_buffer_half_float")||At.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[X.id]=new Lt(1,1,{generateMipmaps:!0,type:Re?Zt:Rn,minFilter:Sn,samples:Math.max(4,Et.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ze.workingColorSpace})}let me=M.state.transmissionRenderTarget[X.id],Te=X.viewport||J;me.setSize(Te.z*E.transmissionResolutionScale,Te.w*E.transmissionResolutionScale);let ge=E.getRenderTarget(),be=E.getActiveCubeFace(),Ne=E.getActiveMipmapLevel();E.setRenderTarget(me),E.getClearColor(K),ae=E.getClearAlpha(),ae<1&&E.setClearColor(16777215,.5),E.clear(),gn&&we.render(Y);let Be=E.toneMapping;E.toneMapping=Gn;let rt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),M.setupLightsView(X),it===!0&&Q.setGlobalState(E.clippingPlanes,X),ao(A,Y,X),He.updateMultisampleRenderTarget(me),He.updateRenderTargetMipmap(me),At.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let tt=0,Dt=O.length;tt<Dt;tt++){let Mt=O[tt],{object:gt,geometry:ln,material:Ae,group:vn}=Mt;if(Ae.side===Ct&&gt.layers.test(X.layers)){let ut=Ae.side;Ae.side=an,Ae.needsUpdate=!0,hd(gt,Y,X,ln,Ae,vn),Ae.side=ut,Ae.needsUpdate=!0,Re=!0}}Re===!0&&(He.updateMultisampleRenderTarget(me),He.updateRenderTargetMipmap(me))}E.setRenderTarget(ge,be,Ne),E.setClearColor(K,ae),rt!==void 0&&(X.viewport=rt),E.toneMapping=Be}function ao(A,O,Y){let X=O.isScene===!0?O.overrideMaterial:null;for(let q=0,me=A.length;q<me;q++){let Te=A[q],{object:ge,geometry:be,group:Ne}=Te,Be=Te.material;Be.allowOverride===!0&&X!==null&&(Be=X),ge.layers.test(Y.layers)&&hd(ge,O,Y,be,Be,Ne)}}function hd(A,O,Y,X,q,me){R!==null&&q.isNodeMaterial&&R.setObject(A,q),A.onBeforeRender(E,O,Y,X,q,me),A.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),q.onBeforeRender(E,O,Y,X,A,me),q.transparent===!0&&q.side===Ct&&q.forceSinglePass===!1?(q.side=an,q.needsUpdate=!0,E.renderBufferDirect(Y,O,X,q,A,me),q.side=mi,q.needsUpdate=!0,E.renderBufferDirect(Y,O,X,q,A,me),q.side=Ct):E.renderBufferDirect(Y,O,X,q,A,me),A.onAfterRender(E,O,Y,X,q,me)}function ud(A){let O=0;for(let Y of A)Y.texture!==null&&O++;return O}function Wr(A,O,Y){O.isScene!==!0&&(O=rn);let X=Ue.get(A),q=M.state.lights,me=M.state.shadowsArray,Te=q.state.version,ge=ee.getParameters(A,q.state,me,O,Y,M.state.lightProbeGridArray),be=ee.getProgramCacheKey(ge),Ne=X.programs;X.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?O.environment:null,X.fog=O.fog;let Be=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;X.envMap=L.get(A.envMap||X.environment,Be),X.envMapRotation=X.environment!==null&&A.envMap===null?O.environmentRotation:A.envMapRotation,Ne===void 0&&(A.addEventListener("dispose",Ke),Ne=new Map,X.programs=Ne,X.programVariants=new Map);let rt=Ne.get(be);if(rt!==void 0){if(X.currentProgram===rt&&X.lightsStateVersion===Te)return fd(A,ge),rt}else ge.uniforms=ee.getUniforms(A),R!==null&&A.isNodeMaterial&&R.build(A,Y,ge),A.onBeforeCompile(ge,E),rt=ee.acquireProgram(ge,be),Ne.set(be,rt),X.uniforms=ge.uniforms;let Re=X.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Re.clippingPlanes=Q.uniform),fd(A,ge),X.needsLights=dm(A),X.lightsStateVersion=Te,X.needsLights&&(Re.ambientLightColor.value=q.state.ambient,Re.sunLights.value=q.state.sun,Re.sunLightShadows.value=q.state.sunShadow,Re.directionalLights.value=q.state.directional,Re.directionalLightShadows.value=q.state.directionalShadow,Re.spotLights.value=q.state.spot,Re.spotLightShadows.value=q.state.spotShadow,Re.rectAreaLights.value=q.state.rectArea,Re.ltc_1.value=q.state.rectAreaLTC1,Re.ltc_2.value=q.state.rectAreaLTC2,Re.pointLights.value=q.state.point,Re.pointLightShadows.value=q.state.pointShadow,Re.hemisphereLights.value=q.state.hemi,Re.sunShadowMatrix.value=q.state.sunShadowMatrix,Re.sunShadowCascade.value=q.state.sunShadowCascade,Re.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Re.spotLightMatrix.value=q.state.spotLightMatrix,Re.spotLightMap.value=q.state.spotLightMap,Re.pointShadowMatrix.value=q.state.pointShadowMatrix),X.numLightProbeGrids=ud(M.state.lightProbeGridArray),X.currentProgram=rt,X.uniformsList=null,rt}function cm(A,O,Y,X,q){let me=Ue.get(A),Te=me.currentProgram.id+","+X+","+q,ge=me.programVariants.get(Te);return ge===void 0?(ge=Wr(A,O,Y),me.programVariants.set(Te,ge)):(me.currentProgram=ge,me.uniformsList=null,me.outputColorSpace=X,me.toneMapping=q),ge}function dd(A){if(A.uniformsList===null){let O=A.currentProgram.getUniforms();A.uniformsList=Cr.seqWithValue(O.seq,A.uniforms)}return A.uniformsList}function fd(A,O){let Y=Ue.get(A);Y.outputColorSpace=O.outputColorSpace,Y.batching=O.batching,Y.batchingColor=O.batchingColor,Y.instancing=O.instancing,Y.instancingColor=O.instancingColor,Y.instancingMorph=O.instancingMorph,Y.skinning=O.skinning,Y.morphTargets=O.morphTargets,Y.morphNormals=O.morphNormals,Y.morphColors=O.morphColors,Y.morphTargetsCount=O.morphTargetsCount,Y.numClippingPlanes=O.numClippingPlanes,Y.numIntersection=O.numClipIntersection,Y.vertexAlphas=O.vertexAlphas,Y.vertexTangents=O.vertexTangents,Y.toneMapping=O.toneMapping}function hm(A,O,Y,X,q){O.isScene!==!0&&(O=rn),He.resetTextureUnits();let me=O.fog,Te=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?O.environment:null,ge=V===null?E.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Ze.workingColorSpace,be=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Ne=L.get(X.envMap||Te,be),Be=X.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,rt=!!Y.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Re=!!Y.morphAttributes.position,tt=!!Y.morphAttributes.normal,Dt=!!Y.morphAttributes.color,Mt=Gn;X.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Mt=E.toneMapping);let gt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ln=gt!==void 0?gt.length:0,Ae=Ue.get(X),vn=M.state.lights;if(it===!0&&(Ut===!0||A!==H)){let bt=A===H&&X.id===z;Q.setState(X,A,bt)}let ut=!1,xs=!1;X.version===Ae.__version?Ae.needsLights&&Ae.lightsStateVersion!==vn.state.version||q.isBatchedMesh&&Ae.batching===!1||!q.isBatchedMesh&&Ae.batching===!0||q.isBatchedMesh&&Ae.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Ae.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Ae.instancing===!1||!q.isInstancedMesh&&Ae.instancing===!0||q.isSkinnedMesh&&Ae.skinning===!1||!q.isSkinnedMesh&&Ae.skinning===!0||q.isInstancedMesh&&Ae.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ae.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ae.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ae.instancingMorph===!1&&q.morphTexture!==null||Ae.envMap!==Ne||X.fog===!0&&Ae.fog!==me||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==Q.numPlanes||Ae.numIntersection!==Q.numIntersection)||Ae.vertexAlphas!==Be||Ae.vertexTangents!==rt||Ae.morphTargets!==Re||Ae.morphNormals!==tt||Ae.morphColors!==Dt||Ae.morphTargetsCount!==ln||Ae.numLightProbeGrids!==ud(M.state.lightProbeGridArray)?ut=!0:(Ae.outputColorSpace!==ge||Ae.toneMapping!==Mt)&&(xs=!0):(ut=!0,Ae.__version=X.version);let cn=Ae.currentProgram;(ut===!0||xs===!0)&&(cn=xs===!0?cm(X,O,q,ge,Mt):Wr(X,O,q),R&&X.isNodeMaterial&&R.onUpdateProgram(X,cn,Ae));let oo=!1,es=!1,vs=!1,lt=cn.getUniforms(),en=Ae.uniforms;if(fe.useProgram(cn.program)&&(oo=!0,es=!0,vs=!0),X.id!==z&&(z=X.id,es=!0),oo||H!==A){fe.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),lt.setValue(G,"projectionMatrix",A.projectionMatrix),lt.setValue(G,"viewMatrix",A.matrixWorldInverse);let Yt=lt.map.cameraPosition;Yt!==void 0&&Yt.setValue(G,Ft.setFromMatrixPosition(A.matrixWorld)),Et.logarithmicDepthBuffer&&lt.setValue(G,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&lt.setValue(G,"isOrthographic",A.isOrthographicCamera===!0),H!==A&&(H=A,es=!0,vs=!0)}if(Ae.needsLights&&(vn.state.sunShadowMap.length>0&&lt.setValue(G,"sunShadowMap",vn.state.sunShadowMap,He),vn.state.directionalShadowMap.length>0&&lt.setValue(G,"directionalShadowMap",vn.state.directionalShadowMap,He),vn.state.spotShadowMap.length>0&&lt.setValue(G,"spotShadowMap",vn.state.spotShadowMap,He),vn.state.pointShadowMap.length>0&&lt.setValue(G,"pointShadowMap",vn.state.pointShadowMap,He)),q.isSkinnedMesh){lt.setOptional(G,q,"bindMatrix"),lt.setOptional(G,q,"bindMatrixInverse");let bt=q.skeleton;bt&&(bt.boneTexture===null&&bt.computeBoneTexture(),lt.setValue(G,"boneTexture",bt.boneTexture,He))}q.isBatchedMesh&&(lt.setOptional(G,q,"batchingTexture"),lt.setValue(G,"batchingTexture",q._matricesTexture,He),lt.setOptional(G,q,"batchingIdTexture"),lt.setValue(G,"batchingIdTexture",q._indirectTexture,He),lt.setOptional(G,q,"batchingColorTexture"),q._colorsTexture!==null&&lt.setValue(G,"batchingColorTexture",q._colorsTexture,He));let qn=Y.morphAttributes;if((qn.position!==void 0||qn.normal!==void 0||qn.color!==void 0)&&D.update(q,Y,cn),(es||Ae.receiveShadow!==q.receiveShadow)&&(Ae.receiveShadow=q.receiveShadow,lt.setValue(G,"receiveShadow",q.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&O.environment!==null&&(en.envMapIntensity.value=O.environmentIntensity),en.dfgLUT!==void 0&&(en.dfgLUT.value=oy()),es){if(lt.setValue(G,"toneMappingExposure",E.toneMappingExposure),Ae.needsLights&&um(en,vs),me&&X.fog===!0&&le.refreshFogUniforms(en,me),le.refreshMaterialUniforms(en,X,de,ye,M.state.transmissionRenderTarget[A.id]),Ae.needsLights&&Ae.numLightProbeGrids>0){let bt=b,Yt=0;for(let ai of M.state.lightProbeGridArray)ai.texture!==null&&(bt.textures[Yt]=ai.texture,bt.min[Yt]=ai.boundingBox.min,bt.max[Yt]=ai.boundingBox.max,bt.resolution[Yt]=ai.resolution,bt.intensity[Yt]=ai.intensity,Yt++);for(let ai in bt)bt[ai].length=Yt;en.probesSH.value=bt.textures,en.probesMin.value=bt.min,en.probesMax.value=bt.max,en.probesResolution.value=bt.resolution,en.probesIntensity.value=bt.intensity}Cr.upload(G,dd(Ae),en,He)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Cr.upload(G,dd(Ae),en,He),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&lt.setValue(G,"center",q.center),lt.setValue(G,"modelViewMatrix",q.modelViewMatrix),lt.setValue(G,"normalMatrix",q.normalMatrix),lt.setValue(G,"modelMatrix",q.matrixWorld),X.uniformsGroups!==void 0){let bt=X.uniformsGroups;for(let Yt=0,ai=bt.length;Yt<ai;Yt++){let md=bt[Yt];ve.update(md,cn),ve.bind(md,cn)}}return cn}function um(A,O){A.ambientLightColor.needsUpdate=O,A.sunLights.needsUpdate=O,A.sunLightShadows.needsUpdate=O,A.directionalLights.needsUpdate=O,A.directionalLightShadows.needsUpdate=O,A.pointLights.needsUpdate=O,A.pointLightShadows.needsUpdate=O,A.spotLights.needsUpdate=O,A.spotLightShadows.needsUpdate=O,A.rectAreaLights.needsUpdate=O,A.hemisphereLights.needsUpdate=O}function dm(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(A,O,Y){let X=Ue.get(A);X.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Ue.get(A.texture).__webglTexture=O,Ue.get(A.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:Y,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,O){let Y=Ue.get(A);Y.__webglFramebuffer=O,Y.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(A,O=0,Y=0){V=A,k=O,F=Y;let X=null,q=!1,me=!1;if(A){let ge=Ue.get(A);if(ge.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(G.FRAMEBUFFER,ge.__webglFramebuffer),J.copy(A.viewport),te.copy(A.scissor),ce=A.scissorTest,fe.viewport(J),fe.scissor(te),fe.setScissorTest(ce),z=-1;return}else if(ge.__webglFramebuffer===void 0)He.setupRenderTarget(A);else if(ge.__hasExternalTextures)He.rebindTextures(A,Ue.get(A.texture).__webglTexture,Ue.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Be=A.depthTexture;if(ge.__boundDepthTexture!==Be){if(Be!==null&&Ue.has(Be)&&(A.width!==Be.image.width||A.height!==Be.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(A)}}let be=A.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(me=!0);let Ne=Ue.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ne[O])?X=Ne[O][Y]:X=Ne[O],q=!0):A.samples>0&&He.useMultisampledRTT(A)===!1?X=Ue.get(A).__webglMultisampledFramebuffer:Array.isArray(Ne)?X=Ne[Y]:X=Ne,J.copy(A.viewport),te.copy(A.scissor),ce=A.scissorTest}else J.copy(Se).multiplyScalar(de).round(),te.copy(et).multiplyScalar(de).round(),ce=st;if(Y!==0&&(X=I),fe.bindFramebuffer(G.FRAMEBUFFER,X)&&fe.drawBuffers(A,X),fe.viewport(J),fe.scissor(te),fe.setScissorTest(ce),q){let ge=Ue.get(A.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+O,ge.__webglTexture,Y)}else if(me){let ge=O;for(let be=0;be<A.textures.length;be++){let Ne=Ue.get(A.textures[be]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+be,Ne.__webglTexture,Y,ge)}}else if(A!==null&&Y!==0){let ge=Ue.get(A.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,ge.__webglTexture,Y)}z=-1};function pd(A){let O=Ue.get(A);return(O.__readFormat!==A.format||O.__readType!==A.type)&&(O.__readFormat=A.format,O.__readType=A.type,O.__formatReadable=Et.textureFormatReadable(A.format),O.__typeReadable=Et.textureTypeReadable(A.type)),O}this.readRenderTargetPixels=function(A,O,Y,X,q,me,Te,ge=0){if(!(A&&A.isWebGLRenderTarget)){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Ue.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Te!==void 0&&(be=be[Te]),Array.isArray(be)&&(be=be[0]),be){let Ne=fe.getBoundFramebuffer(G.READ_FRAMEBUFFER);fe.bindFramebuffer(G.READ_FRAMEBUFFER,be);try{let Be=A.textures[ge],rt=Be.format,Re=Be.type;A.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+ge);let tt=pd(Be);if(tt.__formatReadable===!1){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(tt.__typeReadable===!1){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=A.width-X&&Y>=0&&Y<=A.height-q&&G.readPixels(O,Y,X,q,oe.convert(rt),oe.convert(Re),me)}finally{fe.bindFramebuffer(G.READ_FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(A,O,Y,X,q,me,Te,ge=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Ue.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Te!==void 0&&(be=be[Te]),Array.isArray(be)&&(be=be[0]),be)if(O>=0&&O<=A.width-X&&Y>=0&&Y<=A.height-q){let Ne=fe.getBoundFramebuffer(G.READ_FRAMEBUFFER);fe.bindFramebuffer(G.READ_FRAMEBUFFER,be);let Be=A.textures[ge],rt=Be.format,Re=Be.type;A.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+ge);let tt=pd(Be);if(tt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(tt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Dt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Dt),G.bufferData(G.PIXEL_PACK_BUFFER,me.byteLength,G.STREAM_READ),G.readPixels(O,Y,X,q,oe.convert(rt),oe.convert(Re),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),fe.bindFramebuffer(G.READ_FRAMEBUFFER,Ne);let Mt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await zf(G,Mt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Dt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,me),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(Dt),G.deleteSync(Mt),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,O=null,Y=0){let X=Math.pow(2,-Y),q=Math.floor(A.image.width*X),me=Math.floor(A.image.height*X),Te=O!==null?O.x:0,ge=O!==null?O.y:0;He.setTexture2D(A,0),fe.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,Y,0,0,Te,ge,q,me),fe.unbindTexture()},this.copyTextureToTexture=function(A,O,Y=null,X=null,q=0,me=0){let Te,ge,be,Ne,Be,rt,Re,tt,Dt,Mt=A.isCompressedTexture?A.mipmaps[me]:A.image;if(Y!==null)Te=Y.max.x-Y.min.x,ge=Y.max.y-Y.min.y,be=Y.isBox3?Y.max.z-Y.min.z:1,Ne=Y.min.x,Be=Y.min.y,rt=Y.isBox3?Y.min.z:0;else{let lt=Math.pow(2,-q);Te=Math.floor(A.width*lt),ge=Math.floor(A.height*lt),A.isDataArrayTexture?be=Mt.depth:A.isData3DTexture?be=Math.floor(Mt.depth*lt):be=1,Ne=0,Be=0,rt=0}X!==null?(Re=X.x,tt=X.y,Dt=X.z):(Re=0,tt=0,Dt=0);let gt=oe.convert(O.format),ln=oe.convert(O.type),Ae;O.isData3DTexture?(He.setTexture3D(O,0),Ae=G.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(He.setTexture2DArray(O,0),Ae=G.TEXTURE_2D_ARRAY):(He.setTexture2D(O,0),Ae=G.TEXTURE_2D),fe.activeTexture(G.TEXTURE0),fe.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,O.flipY),fe.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),fe.pixelStorei(G.UNPACK_ALIGNMENT,O.unpackAlignment);let vn=fe.getParameter(G.UNPACK_ROW_LENGTH),ut=fe.getParameter(G.UNPACK_IMAGE_HEIGHT),xs=fe.getParameter(G.UNPACK_SKIP_PIXELS),cn=fe.getParameter(G.UNPACK_SKIP_ROWS),oo=fe.getParameter(G.UNPACK_SKIP_IMAGES);fe.pixelStorei(G.UNPACK_ROW_LENGTH,Mt.width),fe.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Mt.height),fe.pixelStorei(G.UNPACK_SKIP_PIXELS,Ne),fe.pixelStorei(G.UNPACK_SKIP_ROWS,Be),fe.pixelStorei(G.UNPACK_SKIP_IMAGES,rt);let es=A.isDataArrayTexture||A.isData3DTexture,vs=O.isDataArrayTexture||O.isData3DTexture;if(A.isDepthTexture){let lt=Ue.get(A),en=Ue.get(O),qn=Ue.get(lt.__renderTarget),bt=Ue.get(en.__renderTarget);fe.bindFramebuffer(G.READ_FRAMEBUFFER,qn.__webglFramebuffer),fe.bindFramebuffer(G.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let Yt=0;Yt<be;Yt++)es&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ue.get(A).__webglTexture,q,rt+Yt),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ue.get(O).__webglTexture,me,Dt+Yt)),G.blitFramebuffer(Ne,Be,Ne+Te,Be+ge,Re,tt,Re+Te,tt+ge,G.DEPTH_BUFFER_BIT,G.NEAREST);fe.bindFramebuffer(G.READ_FRAMEBUFFER,null),fe.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(q!==0||A.isRenderTargetTexture||Ue.has(A)){let lt=Ue.get(A),en=Ue.get(O);fe.bindFramebuffer(G.READ_FRAMEBUFFER,N),fe.bindFramebuffer(G.DRAW_FRAMEBUFFER,U);for(let qn=0;qn<be;qn++)es?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,lt.__webglTexture,q,rt+qn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,lt.__webglTexture,q),vs?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,en.__webglTexture,me,Dt+qn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,en.__webglTexture,me),q!==0?G.blitFramebuffer(Ne,Be,Ne+Te,Be+ge,Re,tt,Re+Te,tt+ge,G.COLOR_BUFFER_BIT,G.NEAREST):vs?G.copyTexSubImage3D(Ae,me,Re,tt,Dt+qn,Ne,Be,Te,ge):G.copyTexSubImage2D(Ae,me,Re,tt,Ne,Be,Te,ge);fe.bindFramebuffer(G.READ_FRAMEBUFFER,null),fe.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else vs?A.isDataTexture||A.isData3DTexture?G.texSubImage3D(Ae,me,Re,tt,Dt,Te,ge,be,gt,ln,Mt.data):O.isCompressedArrayTexture?G.compressedTexSubImage3D(Ae,me,Re,tt,Dt,Mt.width,Mt.height,be,gt,Mt.data):G.texSubImage3D(Ae,me,Re,tt,Dt,Te,ge,be,gt,ln,Mt):A.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,me,Re,tt,Te,ge,gt,ln,Mt.data):A.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,me,Re,tt,Mt.width,Mt.height,gt,Mt.data):G.texSubImage2D(G.TEXTURE_2D,me,Re,tt,Te,ge,gt,ln,Mt);fe.pixelStorei(G.UNPACK_ROW_LENGTH,vn),fe.pixelStorei(G.UNPACK_IMAGE_HEIGHT,ut),fe.pixelStorei(G.UNPACK_SKIP_PIXELS,xs),fe.pixelStorei(G.UNPACK_SKIP_ROWS,cn),fe.pixelStorei(G.UNPACK_SKIP_IMAGES,oo),me===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&G.generateMipmap(Ae),fe.unbindTexture()},this.initRenderTarget=function(A){Ue.get(A).__webglFramebuffer===void 0&&He.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?He.setTextureCube(A,0):A.isData3DTexture?He.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?He.setTexture2DArray(A,0):He.setTexture2D(A,0),fe.unbindTexture()},this.resetState=function(){k=0,F=0,V=null,fe.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}};function Cn(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},l=s[0].morphTargetsRelative,o=new ot;o.morphTargetsRelative=l;let c=0;for(let h=0;h<s.length;++h){let d=s[h],u=0,p=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in d.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(d.attributes[g]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(l!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in d.morphAttributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[g].length!==s[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(d.morphAttributes[g]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=d.index.count;else if(d.attributes.position!==void 0)g=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;o.addGroup(c,g,h),c+=g}}if(t){let h=0,d=[];for(let u=0;u<s.length;++u){let p=s[u].index;for(let g=0;g<p.count;++g)d.push(p.getX(g)+h);h+=s[u].attributes.position.count}o.setIndex(d)}for(let h in r){let d=bp(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;o.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){o.morphAttributes=o.morphAttributes||{},o.morphAttributes[h]=[];for(let u=0;u<d;++u){let p=[];for(let _=0;_<a[h].length;++_)p.push(a[h][_][u]);let g=bp(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;o.morphAttributes[h].push(g)}}}return o}function bp(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?nn:h.gpuType;if(i===-1&&(i=d),i!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),l=new We(a,t,n),o=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let d=o/t;for(let u=0,p=h.count;u<p;u++)for(let g=0;g<t;g++){let _=h.getComponent(u,g);l.setComponent(u+d,g,_)}}else a.set(h.array,o);o+=h.count*t}return i!==void 0&&(l.gpuType=i),l}var ly=new Float64Array(1),HS=new Int32Array(ly.buffer);function pu(s,e){if(e===Wh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Rr||e===Oa){let t=s.getIndex();if(t===null){let r=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)r.push(l);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Rr)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function wp(s){let e=new Map,t=new Map,n=s.clone();return Tp(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,a=e.get(i),l=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=l.map(function(o){return t.get(o)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Tp(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)Tp(s.children[n],e.children[n],t)}var rc=class extends pi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Mu(t)}),this.register(function(t){return new Su(t)}),this.register(function(t){return new bu(t)}),this.register(function(t){return new Lu(t)}),this.register(function(t){return new Nu(t)}),this.register(function(t){return new Du(t)}),this.register(function(t){return new Tu(t)}),this.register(function(t){return new Au(t)}),this.register(function(t){return new Eu(t)}),this.register(function(t){return new Ru(t)}),this.register(function(t){return new yu(t)}),this.register(function(t){return new Cu(t)}),this.register(function(t){return new wu(t)}),this.register(function(t){return new Pu(t)}),this.register(function(t){return new Iu(t)}),this.register(function(t){return new vu(t)}),this.register(function(t){return new ac(t,je.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new ac(t,je.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Uu(t)})}load(e,t,n,i){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=Wi.extractUrlBase(e);a=Wi.resolveURL(c,this.path)}else a=Wi.extractUrlBase(e);this.manager.itemStart(e);let l=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},o=new _r(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},l)}catch(h){l(h)}},n,l)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,a={},l={},o=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(o.decode(new Uint8Array(e,0,4))===Ip){try{a[je.KHR_BINARY_GLTF]=new Fu(e)}catch(d){i&&i(d);return}r=JSON.parse(a[je.KHR_BINARY_GLTF].content)}else r=JSON.parse(o.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Hu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let d=this.pluginCallbacks[h](c);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),l[d.name]=d,a[d.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let d=r.extensionsUsed[h],u=r.extensionsRequired||[];switch(d){case je.KHR_MATERIALS_UNLIT:a[d]=new _u;break;case je.KHR_DRACO_MESH_COMPRESSION:a[d]=new Ou(r,this.dracoLoader);break;case je.KHR_TEXTURE_TRANSFORM:a[d]=new Bu;break;case je.KHR_MESH_QUANTIZATION:a[d]=new zu;break;default:u.indexOf(d)>=0&&l[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}c.setExtensions(a),c.setPlugins(l),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function cy(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function Nt(s,e,t){let n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var je={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},vu=class{constructor(e){this.parser=e,this.name=je.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,o=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Pe(16777215);o.color!==void 0&&h.setRGB(o.color[0],o.color[1],o.color[2],Mn);let d=o.range!==void 0?o.range:0;switch(o.type){case"directional":c=new Is(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new wa(h),c.distance=d;break;case"spot":c=new ba(h),c.distance=d,o.spot=o.spot||{},o.spot.innerConeAngle=o.spot.innerConeAngle!==void 0?o.spot.innerConeAngle:0,o.spot.outerConeAngle=o.spot.outerConeAngle!==void 0?o.spot.outerConeAngle:Math.PI/4,c.angle=o.spot.outerConeAngle,c.penumbra=1-o.spot.innerConeAngle/o.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+o.type)}return c.position.set(0,0,0),Mi(c,o),o.intensity!==void 0&&(c.intensity=o.intensity),c.name=t.createUniqueName(o.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],l=(r.extensions&&r.extensions[this.name]||{}).light;return l===void 0?null:this._loadLight(l).then(function(o){return n._getNodeRef(t.cache,l,o)})}},_u=class{constructor(){this.name=je.KHR_MATERIALS_UNLIT}getMaterialType(){return di}extendParams(e,t,n){let i=[];e.color=new Pe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Mn),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Rt))}return Promise.all(i)}},yu=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Mu=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?$t:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Le(r,r)}return Promise.all(i)}},Su=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?$t:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},bu=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?$t:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},wu=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?$t:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},Tu=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_SHEEN}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?$t:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new Pe(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Mn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Rt)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},Au=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?$t:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},Eu=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_VOLUME}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?$t:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Pe().setRGB(r[0],r[1],r[2],Mn),Promise.all(i)}},Ru=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_IOR}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?$t:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Cu=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?$t:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Pe().setRGB(r[0],r[1],r[2],Mn),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Rt)),Promise.all(i)}},Iu=class{constructor(e){this.parser=e,this.name=je.EXT_MATERIALS_BUMP}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?$t:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},Pu=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?$t:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},Lu=class{constructor(e){this.parser=e,this.name=je.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Nu=class{constructor(e){this.parser=e,this.name=je.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],l=i.images[a.source],o=n.textureLoader;if(l.uri){let c=n.options.manager.getHandler(l.uri);c!==null&&(o=c)}return n.loadTextureImage(e,a.source,o)}},Du=class{constructor(e){this.parser=e,this.name=je.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],l=i.images[a.source],o=n.textureLoader;if(l.uri){let c=n.options.manager.getHandler(l.uri);c!==null&&(o=c)}return n.loadTextureImage(e,a.source,o)}},ac=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(l){let o=i.byteOffset||0,c=i.byteLength||0,h=i.count,d=i.byteStride,u=new Uint8Array(l,o,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,d,u,i.mode,i.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(h*d);return a.decodeGltfBuffer(new Uint8Array(p),h,d,u,i.mode,i.filter),p})})}else return null}},Uu=class{constructor(e){this.name=je.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==Hn.TRIANGLES&&c.mode!==Hn.TRIANGLE_STRIP&&c.mode!==Hn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,l=[],o={};for(let c in a)l.push(this.parser.getDependency("accessor",a[c]).then(h=>(o[c]=h,o[c])));return l.length<1?null:(l.push(this.parser.createNodeMesh(e)),Promise.all(l).then(c=>{let h=c.pop(),d=h.isGroup?h.children:[h],u=c[0].count,p=[];for(let g of d){let _=new ze,m=new B,f=new pt,v=new B(1,1,1),y=new Bi(g.geometry,g.material,u);for(let w=0;w<u;w++)o.TRANSLATION&&m.fromBufferAttribute(o.TRANSLATION,w),o.ROTATION&&f.fromBufferAttribute(o.ROTATION,w),o.SCALE&&v.fromBufferAttribute(o.SCALE,w),y.setMatrixAt(w,_.compose(m,f,v));let b=null;for(let w in o)if(w==="_COLOR_0"){let M=o[w];y.instanceColor=new dn(M.array,M.itemSize,M.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(b===null){let x=y.geometry;b=new ot,b.name=x.name;for(let S in x.attributes)b.setAttribute(S,x.attributes[S]);for(let S in x.morphAttributes)b.morphAttributes[S]=x.morphAttributes[S];x.index!==null&&b.setIndex(x.index),b.morphTargetsRelative=x.morphTargetsRelative;for(let S of x.groups)b.addGroup(S.start,S.count,S.materialIndex);x.boundingBox!==null&&(b.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(b.boundingSphere=x.boundingSphere.clone()),b.drawRange.start=x.drawRange.start,b.drawRange.count=x.drawRange.count,b.userData=Object.assign({},x.userData),y.geometry=b}let M=o[w];b.setAttribute(w,new dn(M.array,M.itemSize,M.normalized))}zt.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),p.push(y)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},Ip="glTF",Ha=12,Ap={JSON:1313821514,BIN:5130562},Fu=class{constructor(e){this.name=je.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ha),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Ip)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Ha,r=new DataView(e,Ha),a=0;for(;a<i;){let l=r.getUint32(a,!0);a+=4;let o=r.getUint32(a,!0);if(a+=4,o===Ap.JSON){let c=new Uint8Array(e,Ha+a,l);this.content=n.decode(c)}else if(o===Ap.BIN){let c=Ha+a;this.body=e.slice(c,c+l)}a+=l}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Ou=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=je.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,l={},o={},c={};for(let h in a){let d=Gu[h]||h.toLowerCase();l[d]=a[h]}for(let h in e.attributes){let d=Gu[h]||h.toLowerCase();if(a[h]!==void 0){let u=n.accessors[e.attributes[h]],p=Nr[u.componentType];c[d]=p.name,o[d]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(d,u){i.decodeDracoFile(h,function(p){for(let g in p.attributes){let _=p.attributes[g],m=o[g];m!==void 0&&(_.normalized=m)}d(p)},l,c,Mn,u)})})}},Bu=class{constructor(){this.name=je.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},zu=class{constructor(){this.name=je.KHR_MESH_QUANTIZATION}},oc=class extends fi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=l*2,c=l*3,h=i-t,d=(n-t)/h,u=d*d,p=u*d,g=e*c,_=g-c,m=-2*p+3*u,f=p-u,v=1-m,y=f-u+d;for(let b=0;b!==l;b++){let w=a[_+b+l],M=a[_+b+o]*h,x=a[g+b+l],S=a[g+b]*h;r[b]=v*w+y*M+m*x+f*S}return r}},hy=new pt,ku=class extends oc{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return hy.fromArray(r).normalize().toArray(r),r}},Hn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Nr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ep={9728:St,9729:vt,9984:Ar,9985:ul,9986:Ia,9987:Sn},Rp={33071:yn,33648:rr,10497:jn},mu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Gu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},us={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},uy={CUBICSPLINE:void 0,LINEAR:Ts,STEP:ws},gu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function dy(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new _t({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:mi})),s.DefaultMaterial}function Os(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Mi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function fy(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let d=e[c];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(i=!0),d.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let a=[],l=[],o=[];for(let c=0,h=e.length;c<h;c++){let d=e[c];if(n){let u=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):s.attributes.position;a.push(u)}if(i){let u=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):s.attributes.normal;l.push(u)}if(r){let u=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):s.attributes.color;o.push(u)}}return Promise.all([Promise.all(a),Promise.all(l),Promise.all(o)]).then(function(c){let h=c[0],d=c[1],u=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=d),r&&(s.morphAttributes.color=u),s.morphTargetsRelative=!0,s})}function py(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function my(s){let e,t=s.extensions&&s.extensions[je.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+xu(t.attributes):e=s.indices+":"+xu(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+xu(s.targets[n]);return e}function xu(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Vu(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function gy(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var xy=new ze,Hu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new cy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let l=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(l)===!0;let o=l.match(/Version\/(\d+)/);i=n&&o?parseInt(o[1],10):-1,r=l.indexOf("Firefox")>-1,a=r?l.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?(this.textureLoader=new Ma(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Aa(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new _r(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let l={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Os(r,l,i),Mi(l,i),Promise.all(n._invokeAll(function(o){return o.afterRoot&&o.afterRoot(l)})).then(function(){for(let o of l.scenes)o.updateMatrixWorld();e(l)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i].joints;for(let l=0,o=a.length;l<o;l++)e[a[l]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(a,l)=>{let o=this.associations.get(a);o!=null&&this.associations.set(l,o);for(let[c,h]of a.children.entries())r(h,l.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[je.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,a){n.load(Wi.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=mu[i.type],l=Nr[i.componentType],o=i.normalized===!0,c=new l(i.count*a);return Promise.resolve(new We(c,a,o))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){let l=a[0],o=mu[i.type],c=Nr[i.componentType],h=c.BYTES_PER_ELEMENT,d=h*o,u=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,_,m;if(p&&p!==d){let f=Math.floor(u/p),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+f+":"+i.count,y=t.cache.get(v);y||(_=new c(l,f*p,i.count*p/h),y=new fr(_,p/h),t.cache.add(v,y)),m=new pr(y,o,u%p/h,g)}else l===null?_=new c(i.count*o):_=new c(l,u,i.count*o),m=new We(_,o,g);if(i.sparse!==void 0){let f=mu.SCALAR,v=Nr[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,b=i.sparse.values.byteOffset||0,w=new v(a[1],y,i.sparse.count*f),M=new c(a[2],b,i.sparse.count*o);l!==null&&(m=new We(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let x=0,S=w.length;x<S;x++){let C=w[x];if(m.setX(C,M[x*o]),o>=2&&m.setY(C,M[x*o+1]),o>=3&&m.setZ(C,M[x*o+2]),o>=4&&m.setW(C,M[x*o+3]),o>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],l=this.textureLoader;if(a.uri){let o=n.manager.getHandler(a.uri);o!==null&&(l=o)}return this.loadTextureImage(e,r,l)}loadTextureImage(e,t,n){let i=this,r=this.json,a=r.textures[e],l=r.images[t],o=(l.uri||l.bufferView)+":"+a.sampler;if(this.textureCache[o])return this.textureCache[o];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||l.name||"",h.name===""&&typeof l.uri=="string"&&l.uri.startsWith("data:image/")===!1&&(h.name=l.uri);let u=(r.samplers||{})[a.sampler]||{};return h.magFilter=Ep[u.magFilter]||vt,h.minFilter=Ep[u.minFilter]||Sn,h.wrapS=Rp[u.wrapS]||jn,h.wrapT=Rp[u.wrapT]||jn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==St&&h.minFilter!==vt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[o]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=i.images[e],l=self.URL||self.webkitURL,o=a.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(u){return new Promise(function(p,g){t.parse(u,p,g)})});else{if(a.bufferView!==void 0)o=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;let p=new Blob([u],{type:a.mimeType});return o=l.createObjectURL(p),o});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(o).then(function(u){return new Promise(function(p,g){let _=p;t.isImageBitmapLoader===!0&&(_=function(m){let f=new Bt(m);f.needsUpdate=!0,p(f)}),t.load(Wi.resolveURL(u,r.path),_,void 0,g)})})}let d=h.then(function(u){return c===!0&&l.revokeObjectURL(o),Mi(u,a),u.userData.mimeType=a.mimeType||gy(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",o),u});return this.sourceCache[e]=d,d}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[je.KHR_TEXTURE_TRANSFORM]){let l=n.extensions!==void 0?n.extensions[je.KHR_TEXTURE_TRANSFORM]:void 0;if(l){let o=r.associations.get(a);a=r.extensions[je.KHR_TEXTURE_TRANSFORM].extendTexture(a,l),r.associations.set(a,o)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let l="PointsMaterial:"+n.uuid,o=this.cache.get(l);o||(o=new xr,An.prototype.copy.call(o,n),o.color.copy(n.color),o.map=n.map,o.sizeAttenuation=!1,this.cache.add(l,o)),n=o}else if(e.isLine){let l="LineBasicMaterial:"+n.uuid,o=this.cache.get(l);o||(o=new gr,An.prototype.copy.call(o,n),o.color.copy(n.color),o.map=n.map,this.cache.add(l,o)),n=o}if(i||r||a){let l="ClonedMaterial:"+n.uuid+":";i&&(l+="derivative-tangents:"),r&&(l+="vertex-colors:"),a&&(l+="flat-shading:");let o=this.cache.get(l);o||(o=n.clone(),r&&(o.vertexColors=!0),a&&(o.flatShading=!0),i&&(o.normalScale&&(o.normalScale.y*=-1),o.clearcoatNormalScale&&(o.clearcoatNormalScale.y*=-1)),this.cache.add(l,o),this.associations.set(o,this.associations.get(n))),n=o}e.material=n}getMaterialType(){return _t}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],a,l={},o=r.extensions||{},c=[];if(o[je.KHR_MATERIALS_UNLIT]){let d=i[je.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),c.push(d.extendParams(l,r,t))}else{let d=r.pbrMetallicRoughness||{};if(l.color=new Pe(1,1,1),l.opacity=1,Array.isArray(d.baseColorFactor)){let u=d.baseColorFactor;l.color.setRGB(u[0],u[1],u[2],Mn),l.opacity=u[3]}d.baseColorTexture!==void 0&&c.push(t.assignTexture(l,"map",d.baseColorTexture,Rt)),l.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,l.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(l,"metalnessMap",d.metallicRoughnessTexture)),c.push(t.assignTexture(l,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,l)})))}r.doubleSided===!0&&(l.side=Ct);let h=r.alphaMode||gu.OPAQUE;if(h===gu.BLEND?(l.transparent=!0,l.depthWrite=!1):(l.transparent=!1,h===gu.MASK&&(l.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==di&&(c.push(t.assignTexture(l,"normalMap",r.normalTexture)),l.normalScale=new Le(1,1),r.normalTexture.scale!==void 0)){let d=r.normalTexture.scale;l.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&a!==di&&(c.push(t.assignTexture(l,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(l.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==di){let d=r.emissiveFactor;l.emissive=new Pe().setRGB(d[0],d[1],d[2],Mn)}return r.emissiveTexture!==void 0&&a!==di&&c.push(t.assignTexture(l,"emissiveMap",r.emissiveTexture,Rt)),Promise.all(c).then(function(){let d=new a(l);return r.name&&(d.name=r.name),Mi(d,r),t.associations.set(d,{materials:e}),r.extensions&&Os(i,d,r),d})}createUniqueName(e){let t=xt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(l){return n[je.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(l,t).then(function(o){return Cp(o,l,t)})}let a=[];for(let l=0,o=e.length;l<o;l++){let c=e[l],h=my(c),d=i[h];if(d)a.push(d.promise);else{let u;c.extensions&&c.extensions[je.KHR_DRACO_MESH_COMPRESSION]?u=r(c):u=Cp(new ot,c,t),c.mode===Hn.TRIANGLE_STRIP?u=u.then(p=>pu(p,Oa)):c.mode===Hn.TRIANGLE_FAN&&(u=u.then(p=>pu(p,Rr))),i[h]={primitive:c,promise:u},a.push(u)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,l=[];for(let o=0,c=a.length;o<c;o++){let h=a[o].material===void 0?dy(this.cache):this.getDependency("material",a[o].material);l.push(h)}return l.push(t.loadGeometries(a)),Promise.all(l).then(async function(o){let c=o.slice(0,o.length-1),h=o[o.length-1],d=[];for(let p=0,g=h.length;p<g;p++){let _=h[p],m=a[p],f,v=c[p];if(m.mode===Hn.TRIANGLES||m.mode===Hn.TRIANGLE_STRIP||m.mode===Hn.TRIANGLE_FAN||m.mode===void 0){let y=r.isSkinnedMesh===!0,b=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");y&&b===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),f=y&&b?new la(_,v):new ct(_,v),f.isSkinnedMesh===!0&&f.normalizeSkinWeights()}else if(m.mode===Hn.LINES)f=new ha(_,v);else if(m.mode===Hn.LINE_STRIP)f=new Cs(_,v);else if(m.mode===Hn.LINE_LOOP)f=new ua(_,v);else if(m.mode===Hn.POINTS)f=new da(_,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(f.geometry.morphAttributes).length>0&&py(f,r),f.name=t.createUniqueName(r.name||"mesh_"+e),Mi(f,r),m.extensions&&Os(i,f,m),t.assignFinalMaterial(f),d.push(f)}for(let p=0,g=d.length;p<g;p++)t.associations.set(d[p],{meshes:e,primitives:p});if(d.length===1)return r.extensions&&Os(i,d[0],r),d[0];let u=new Kt;r.extensions&&Os(i,u,r),t.associations.set(u,{meshes:e});for(let p=0,g=d.length;p<g;p++)u.add(d[p]);return u})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ot(Jl.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new ti(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Mi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),a=i,l=[],o=[];for(let c=0,h=a.length;c<h;c++){let d=a[c];if(d){l.push(d);let u=new ze;r!==null&&u.fromArray(r.array,c*16),o.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new ca(l,o)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],l=[],o=[],c=[],h=[];for(let d=0,u=i.channels.length;d<u;d++){let p=i.channels[d],g=i.samplers[p.sampler],_=p.target,m=_.node,f=i.parameters!==void 0?i.parameters[g.input]:g.input,v=i.parameters!==void 0?i.parameters[g.output]:g.output;_.node!==void 0&&(a.push(this.getDependency("node",m)),l.push(this.getDependency("accessor",f)),o.push(this.getDependency("accessor",v)),c.push(g),h.push(_))}return Promise.all([Promise.all(a),Promise.all(l),Promise.all(o),Promise.all(c),Promise.all(h)]).then(function(d){let u=d[0],p=d[1],g=d[2],_=d[3],m=d[4],f=[];for(let y=0,b=u.length;y<b;y++){let w=u[y],M=p[y],x=g[y],S=_[y],C=m[y];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let E=n._createAnimationTracks(w,M,x,S,C);if(E)for(let P=0;P<E.length;P++)f.push(E[P])}let v=new ya(r,void 0,f);return Mi(v,i),v})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(l){if(l.isMesh)for(let o=0,c=i.weights.length;o<c;o++)l.morphTargetInfluences[o]=i.weights[o]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],l=i.children||[];for(let c=0,h=l.length;c<h;c++)a.push(n.getDependency("node",l[c]));let o=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),o]).then(function(c){let h=c[0],d=c[1],u=c[2];u!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(u,xy)});for(let p=0,g=d.length;p<g;p++)h.add(d[p]);if(h.userData.pivot!==void 0&&d.length>0){let p=h.userData.pivot,g=d[0];h.pivot=new B().fromArray(p),h.position.x-=p[0],h.position.y-=p[1],h.position.z-=p[2],g.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",l=[],o=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return o&&l.push(o),r.camera!==void 0&&l.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){l.push(c)}),this.nodeCache[e]=Promise.all(l).then(function(c){let h;if(r.isBone===!0?h=new mr:c.length>1?h=new Kt:c.length===1?h=c[0]:h=new zt,h!==c[0])for(let d=0,u=c.length;d<u;d++)h.add(c[d]);if(r.name&&(h.userData.name=r.name,h.name=a),Mi(h,r),r.extensions&&Os(n,h,r),r.matrix!==void 0){let d=new ze;d.fromArray(r.matrix),h.applyMatrix4(d)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let d=i.associations.get(h);i.associations.set(h,{...d})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Kt;n.name&&(r.name=i.createUniqueName(n.name)),Mi(r,n),n.extensions&&Os(t,r,n);let a=n.nodes||[],l=[];for(let o=0,c=a.length;o<c;o++)l.push(i.getDependency("node",a[o]));return Promise.all(l).then(function(o){for(let h=0,d=o.length;h<d;h++){let u=o[h];u.parent!==null?r.add(wp(u)):r.add(u)}let c=h=>{let d=new Map;for(let[u,p]of i.associations)(u instanceof An||u instanceof Bt)&&d.set(u,p);return h.traverse(u=>{let p=i.associations.get(u);p!=null&&d.set(u,p)}),d};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let a=[],l=e.name?e.name:e.uuid,o=[];function c(p){p.morphTargetInfluences&&o.push(p.name?p.name:p.uuid)}us[r.path]===us.weights?(c(e),e.isGroup&&e.children.forEach(c)):o.push(l);let h;switch(us[r.path]){case us.weights:h=Gi;break;case us.rotation:h=Vi;break;case us.translation:case us.scale:h=ls;break;default:n.itemSize===1?h=Gi:h=ls;break}let d=i.interpolation!==void 0?uy[i.interpolation]:Ts,u=this._getArrayFromAccessor(n);for(let p=0,g=o.length;p<g;p++){let _=new h(o[p]+"."+us[r.path],t.array,u,d);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),a.push(_)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Vu(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Vi?ku:oc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function vy(s,e,t){let n=e.attributes,i=new Ln;if(n.POSITION!==void 0){let l=t.json.accessors[n.POSITION],o=l.min,c=l.max;if(o!==void 0&&c!==void 0){if(i.set(new B(o[0],o[1],o[2]),new B(c[0],c[1],c[2])),l.normalized){let h=Vu(Nr[l.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let l=new B,o=new B;for(let c=0,h=r.length;c<h;c++){let d=r[c];if(d.POSITION!==void 0){let u=t.json.accessors[d.POSITION],p=u.min,g=u.max;if(p!==void 0&&g!==void 0){if(o.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),o.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),o.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),u.normalized){let _=Vu(Nr[u.componentType]);o.multiplyScalar(_)}l.max(o)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(l)}s.boundingBox=i;let a=new Tn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function Cp(s,e,t){let n=e.attributes,i=[];function r(a,l){return t.getDependency("accessor",a).then(function(o){s.setAttribute(l,o)})}for(let a in n){let l=Gu[a]||a.toLowerCase();l in s.attributes||i.push(r(n[a],l))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(l){s.setIndex(l)});i.push(a)}return Ze.workingColorSpace!==Mn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ze.workingColorSpace}" not supported.`),Mi(s,e),vy(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?fy(s,e.targets,t):s})}var Si=Xe,Qe={uTime:{value:0},uNight:{value:0},uWet:{value:0},uSun:{value:new B(1,.2,0)},uSunCol:{value:new Pe},uFog:{value:new nt(22e-5,160,.9,0)},uHaze:{value:new Pe},uHazeSun:{value:new Pe},uBounce:{value:new Pe},uGlow:{value:new Pe},tVis:{value:null},uVis:{value:new nt},tLocal:{value:null},uLocal:{value:new nt(0,0,1/320,0)},tRefl:{value:null},uRefl:{value:new nt(0,1,1,0)}},Wu=`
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
`;Si.fog_pars_vertex="";Si.fog_vertex="";Si.fog_pars_fragment=Wu+`
vec3 gWP; float gVis=1.; float gWetMirror=0.; vec3 gLocalN; float gSunMul=1.; float gLocalMul=1.;
float inBox(vec3 c,float m){vec2 q=abs(c.xy-.5);return 1.-smoothstep(.5-m,.5-m*.35,max(q.x,q.y));}
`;Si.fog_fragment="gl_FragColor.rgb=haze(gl_FragColor.rgb,gWP);";Si.clipping_planes_fragment=`
#ifdef STANDARD
gWP=cameraPosition+(-vViewPosition)*mat3(viewMatrix);
#endif
`;var Pp=/#if \( NUM_DIR_LIGHTS > 0 \) && defined\( RE_Direct \)[\s\S]*?#pragma unroll_loop_end\s*#endif/;Pp.test(Si.lights_fragment_begin)||console.error("light chunk changed");Si.lights_fragment_begin=Si.lights_fragment_begin.replace(Pp,`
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
#endif`);Si.lights_fragment_maps=Si.lights_fragment_maps+`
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
#endif`;var Lp=new Set;function ft(s,e,t=""){return Lp.add(s),s.fog=!0,s.onBeforeCompile=n=>{Object.assign(n.uniforms,Qe),e&&e(n)},s.customProgramCacheKey=()=>t,s}var Np=()=>Lp.forEach(s=>s.needsUpdate=!0);var lc=new URL("./",document.baseURI).href,cc="1798678587",hc=s=>lc+s+"?v="+cc,Xu={got:0};async function Wn(s,e=!1){let t=await fetch(hc(s));if(!t.ok)throw new Error(s+" "+t.status);if(e){let i=await t.arrayBuffer();Xu.got+=i.byteLength;let r=new Uint8Array(i,0,2);return r[0]!==31||r[1]!==139?i:new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}let n=await t.arrayBuffer();return Xu.got+=n.byteLength,n}var Dr=async s=>(await fetch(hc(s))).json();async function uc(s){let e=await fetch(hc(s));if(!e.ok)throw new Error(s);let t=await e.blob();return Xu.got+=t.size,createImageBitmap(t,{premultiplyAlpha:"none",colorSpaceConversion:"none"})}var Dp=hc,ht=(s,e,t)=>s<e?e:s>t?t:s,Qt=(s,e,t)=>s+(e-s)*t,Ht=(s,e,t,n)=>Qt(s,e,1-Math.exp(-t*n)),Up=(s,e,t)=>(t=ht((t-s)/(e-s),0,1),t*t*(3-2*t)),on=s=>{for(;s>Math.PI;)s-=2*Math.PI;for(;s<-Math.PI;)s+=2*Math.PI;return s};var _y=`
attribute vec4 aWall; attribute vec4 aSt; varying vec4 vWall; varying vec3 vP; flat varying vec4 vSt; varying vec3 vWN;`,yy=`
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
}`;function Fp(s,e,t){let n=new _t({roughness:.8,metalness:0});return ft(n,i=>{Object.assign(i.uniforms,{tWC:{value:s},tWN:{value:e},tSign:{value:t}}),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
`+_y).replace("#include <begin_vertex>",`#include <begin_vertex>
vWall=aWall;vSt=aSt;vP=(modelMatrix*vec4(position,1.)).xyz;vWN=normal;`),i.fragmentShader=i.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
`+yy).replace("#include <map_fragment>",`
        vec3 wn=normalize(vWN),wt=normalize(vec3(wn.z,0.,-wn.x)+vec3(1e-5,0.,0.)),wb=cross(wn,wt); vec3 rv=normalize(gWP-cameraPosition); vec3 vt=vec3(dot(rv,wt),dot(rv,wb),dot(rv,wn)); vec3 fc=vec3(.5); gVis=skyVis(gWP,wn);
        facade(fc,vt,length(vViewPosition)); diffuseColor.rgb=fc; totalEmissiveRadiance+=fEmit;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(fRough,.04,1.);").replace("#include <metalnessmap_fragment>","float metalnessFactor=fMetal;").replace("#include <normal_fragment_maps>","normal=normalize((viewMatrix*vec4(normalize(wt*fN.x+wb*fN.y+wn*fN.z),0.)).xyz);"),i.fragmentShader=i.fragmentShader.replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
material.specularColor=mix(material.specularColor,vec3(.17,.18,.19),fGlass);material.specularColorBlended=mix(material.specularColorBlended,vec3(.17,.18,.19),fGlass);`)},"facade")}var My=`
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
}`;function Op(s,e){let t=new _t({side:Ct});return ft(t,n=>{Object.assign(n.uniforms,{tGC:{value:s},tGN:{value:e}}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float kind;flat varying float vK;varying vec3 vW;varying vec3 vWN2;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vK=kind;vW=(modelMatrix*vec4(position,1.)).xyz;vWN2=normal;`),n.fragmentShader=n.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
varying vec3 vWN2;
`+My).replace("#include <map_fragment>","vec3 gc;surf(gc);diffuseColor.rgb=gc;").replace("#include <roughnessmap_fragment>","float roughnessFactor=gR;").replace("#include <normal_fragment_maps>","{vec3 wn=normalize(vWN2);if(dot(wn,gWP-cameraPosition)>0.)wn=-wn;vec3 t=abs(wn.y)>.5?vec3(1.,0.,0.):normalize(vec3(wn.z,0.,-wn.x));vec3 b=cross(t,wn)*sign(wn.y+.001);normal=normalize((viewMatrix*vec4(t*gN.x+b*gN.y+wn*gN.z,0.)).xyz);}")},"ground")}function Bp(){let s=new _t({roughness:.7,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:Ct});return ft(s,e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute float kind;flat varying float vK;varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vK=kind;vW=(modelMatrix*vec4(position,1.)).xyz;`),e.fragmentShader=e.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
flat varying float vK;varying vec3 vW;`).replace("#include <map_fragment>","float wr=fbm(vW.xz*1.7)+.35*(vn(vW.xz*19.)-.5);if(wr>.66)discard;diffuseColor.rgb=mix(vec3(.66,.655,.63),vec3(.70,.43,.07),vK)*(.72+.35*fbm(vW.xz*.6))*mix(1.,.72,uWet);").replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(.65,.2,uWet);gWetMirror=uWet*.8*step(vW.y,.4);")},"mark")}function zp(){let s=new _t({roughness:.06,color:2106911});return ft(s,e=>{e.fragmentShader=e.fragmentShader.replace("#include <map_fragment>","vec2 wp=gWP.xz;float wd=length(vViewPosition);diffuseColor.rgb=mix(vec3(.060,.062,.045),vec3(.035,.05,.055),uNight);").replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(.05,.20,smoothstep(20.,900.,wd));gWetMirror=1.;").replace("#include <normal_fragment_maps>",`{vec2 e=vec2(.18,0.);float t=uTime;
#define WV(q) (vn((q)*.55+vec2(t*.5,t*.22))*.55+vn((q)*1.35-vec2(t*.35,-t*.6))*.28+vn((q)*3.1+vec2(-t*.9,t*.7))*.13+vn((q)*.09+t*.08)*1.6)
float h=WV(wp);vec2 g=vec2(WV(wp+e.xy)-h,WV(wp+e.yx)-h)/e.x;g*=.17/(1.+wd*.006);normal=normalize((viewMatrix*vec4(-g.x,1.,-g.y,0.)).xyz);}`)},"water")}var Sy=s=>s===0?0:.13,dc=class{constructor(e,t,n,i){Object.assign(this,{scene:e,meta:t,mat:n,mark:i}),this.tiles=new Map,this.queue=[],this.R=1150,this.near=2,this.group=new Kt,e.add(this.group)}key(e,t){return[Math.floor((e-this.meta.x0)/this.meta.ts),Math.floor((-t-this.meta.y0)/this.meta.ts)]}update(e,t){let n=this.meta,[i,r]=this.key(e,t),a=Math.ceil(this.R/n.ts);for(let l=i-a;l<=i+a;l++)for(let o=r-a;o<=r+a;o++){if(l<0||o<0||l>=n.nx||o>=n.ny)continue;let c=l+"_"+o;if(this.tiles.has(c))continue;this.dist(l,o,e,t)<this.R&&(this.tiles.set(c,{i:l,j:o,state:0}),this.queue.push(c))}for(let[l,o]of this.tiles)this.dist(o.i,o.j,e,t)>this.R+260&&(this.drop(o),this.tiles.delete(l));for(this.queue=this.queue.filter(l=>this.tiles.has(l)).sort((l,o)=>{let c=this.tiles.get(l),h=this.tiles.get(o);return this.dist(c.i,c.j,e,t)-this.dist(h.i,h.j,e,t)});this.queue.length&&(this.loading|0)<5;){let l=this.queue.shift();this.load(this.tiles.get(l))}}dist(e,t,n,i){let r=this.meta,a=r.x0+e*r.ts,l=r.y0+t*r.ts,o=-i;return Math.hypot(Math.max(a-n,0,n-a-r.ts),Math.max(l-o,0,o-l-r.ts))}drop(e){for(let t of e.meshes||[])this.group.remove(t),t.geometry.dispose()}pending(e,t,n){for(let i of this.tiles.values())if(i.state<2&&this.dist(i.i,i.j,e,t)<n)return!0;return!1}async load(e){this.loading=(this.loading|0)+1;try{let t=await Wn(`data/t/${e.i}_${e.j}.bin`,!0);this.tiles.get(e.i+"_"+e.j)===e&&this.build(e,t)}catch(t){console.warn("tile",t),e.state=2}this.loading--}build(e,t){let n=this.meta,i=new DataView(t),[r,a,l,o,c]=[0,4,8,12,16].map(E=>i.getUint32(E,!0)),h=20,d=n.x0+e.i*n.ts,u=-(n.y0+e.j*n.ts),p=n.ts/65535,g=new Uint16Array(t,h,r*2);h+=r*4;let _=new Uint32Array(t,h,a);h+=a*4;let m=new Uint8Array(t,h,r);h+=r+(4-r%4)%4;let f=[],v=[],y=[],b=[];for(let E=0;E<r;E++)f.push(g[E*2]*p,Sy(m[E]),-g[E*2+1]*p),v.push(0,1,0),y.push(m[E]);for(let E=0;E<a;E++)b.push(_[E]);let w=(E,P,R,I,N,U)=>{let k=f.length/3;f.push(...E,...P,...R,...I);for(let F=0;F<4;F++)v.push(...N),y.push(U);b.push(k,k+1,k+2,k,k+2,k+3)},M=[];for(let E=0;E<l;E++,h+=12){let P=i.getUint16(h,!0)*p,R=-i.getUint16(h+2,!0)*p,I=i.getUint16(h+4,!0)*p,N=-i.getUint16(h+6,!0)*p,U=i.getUint32(h+8,!0),k=Math.hypot(I-P,N-R);if(k<.01)continue;let F=(N-R)/k,V=-(I-P)/k;if(!U)w([P,-.02,R],[I,-.02,N],[I,.135,N],[P,.135,R],[F,0,V],8),w([P,.135,R],[I,.135,N],[I-F*.16,.135,N-V*.16],[P-F*.16,.135,R-V*.16],[0,1,0],8);else{w([P,-3.2,R],[I,-3.2,N],[I,1,N],[P,1,R],[F,0,V],7);let J=-F*.34,te=-V*.34;w([P+J,.1,R+te],[I+J,.1,N+te],[I+J,1,N+te],[P+J,1,R+te],[-F,0,-V],7),w([P,1,R],[I,1,N],[I+J,1,N+te],[P+J,1,R+te],[0,1,0],7),M.push(P+d,R+u,I+d,N+u)}}let x=new ot;x.setAttribute("position",new Ye(f,3)),x.setAttribute("normal",new Ye(v,3)),x.setAttribute("kind",new Ye(y,1)),x.setIndex(b),x.computeBoundingSphere();let S=new ct(x,this.mat);if(S.position.set(d,0,u),S.receiveShadow=!0,S.layers.set(1),S.matrixAutoUpdate=!1,S.updateMatrix(),e.meshes=[S],o){let E=new Float32Array(o*12),P=new Float32Array(o*12),R=new Float32Array(o*4),I=new Uint32Array(o*6);for(let k=0;k<o;k++,h+=36){for(let F=0;F<4;F++)E[k*12+F*3]=i.getInt32(h+F*8,!0)/100,E[k*12+F*3+1]=.006,E[k*12+F*3+2]=-i.getInt32(h+F*8+4,!0)/100,P[k*12+F*3+1]=1,R[k*4+F]=i.getUint32(h+32,!0);I.set([0,1,2,0,2,3].map(F=>F+k*4),k*6)}let N=new ot;N.setAttribute("position",new We(E,3)),N.setAttribute("normal",new We(P,3)),N.setAttribute("kind",new We(R,1)),N.setIndex(new We(I,1));let U=new ct(N,this.mark);U.position.set(d,0,u),U.receiveShadow=!0,U.layers.set(1),U.matrixAutoUpdate=!1,U.updateMatrix(),e.meshes.push(U)}let C=e.props=new Float32Array(c*5);for(let E=0;E<c;E++,h+=8){let P=i.getUint8(h+4);C[E*5]=d+i.getUint16(h,!0)*p,C[E*5+1]=u-i.getUint16(h+2,!0)*p,C[E*5+2]=P,C[E*5+3]=i.getUint8(h+5)/255*Math.PI*2,C[E*5+4]=i.getUint8(h+6)/150}e.raw={V:g.slice(),I:_.slice(),K:m.slice()},e.meshes.forEach(E=>this.group.add(E)),e.state=2,this.dirty=!0}kindAt(e,t){let[n,i]=this.key(e,t),r=this.tiles.get(n+"_"+i);if(!r||!r.raw)return-1;let a=this.meta;if(!r.mask){let d=new OffscreenCanvas(800,800),u=d.getContext("2d",{willReadFrequently:!0});u.fillStyle="#ff0000",u.fillRect(0,0,800,800);let{V:p,I:g,K:_}=r.raw,m=800/65535,f={};for(let y=0;y<g.length;y+=3)(f[_[g[y]]]||=[]).push(y);for(let y in f){u.fillStyle=u.strokeStyle=`rgb(${y*20},0,0)`,u.lineWidth=.7,u.beginPath();for(let b of f[y]){let[w,M,x]=[g[b],g[b+1],g[b+2]];u.moveTo(p[w*2]*m,p[w*2+1]*m),u.lineTo(p[M*2]*m,p[M*2+1]*m),u.lineTo(p[x*2]*m,p[x*2+1]*m),u.closePath()}u.fill(),u.stroke()}let v=u.getImageData(0,0,800,800).data;r.mask=new Uint8Array(800*800);for(let y=0;y<800*800;y++)r.mask[y]=v[y*4]}let l=Math.min(799,Math.floor((e-a.x0-n*a.ts)/a.ts*800)),o=Math.min(799,Math.floor((-t-a.y0-i*a.ts)/a.ts*800)),c=r.mask[l+o*800];return c>200?255:Math.min(8,Math.round(c/20))}};function kp(s,e,t,n,i){let r=new DataView(s),a=r.getUint32(0,!0),l=r.getUint32(4,!0),o=8,c=[];for(let C=0;C<a;C++){let E=r.getUint16(o,!0),P=r.getUint16(o+2,!0)/100,R=r.getUint8(o+4),I=r.getUint8(o+5),N=r.getUint8(o+6),U=r.getUint8(o+7);o+=8;let k=[];for(let F=0;F<E;F++,o+=10)k.push([r.getInt32(o,!0)/100+e.x0,r.getUint16(o+8,!0)/100,-(r.getInt32(o+4,!0)/100+e.y0)]);c.push({p:k,w:P,cl:R,fl:I,e0:N,e1:U})}let h=24,d=new Map,u=[];c.forEach((C,E)=>{for(let P=0;P<C.p.length-1;P++){let R=C.p[P],I=C.p[P+1],N=u.length;u.push([R[0],R[2],R[1],I[0],I[2],I[1],C.w/2,E,C.cl]);let U=C.w/2+1;for(let k=Math.floor((Math.min(R[0],I[0])-U)/h);k<=Math.floor((Math.max(R[0],I[0])+U)/h);k++)for(let F=Math.floor((Math.min(R[2],I[2])-U)/h);F<=Math.floor((Math.max(R[2],I[2])+U)/h);F++){let V=k+"_"+F,z=d.get(V);z||d.set(V,z=[]),z.push(N)}}});let p=(C,E,P)=>{let R=d.get(Math.floor(C/h)+"_"+Math.floor(E/h));if(R)for(let I of R){let[N,U,k,F,V,z,H,J,te]=u[I],ce=F-N,K=V-U,ae=ce*ce+K*K||1,re=((C-N)*ce+(E-U)*K)/ae;if(re<-.6/Math.sqrt(ae)||re>1+.6/Math.sqrt(ae))continue;re=ht(re,0,1);let ye=C-N-ce*re,de=E-U-K*re,De=Math.hypot(ye,de);De<=H+.01&&P(k+(z-k)*re,J,H-De,-ye/(De||1),-de/(De||1),te,(z-k)/Math.sqrt(ae),ce,K)}},g=new Map,_=(C,E)=>{let P=Math.floor(C/800)+"_"+Math.floor(E/800),R=g.get(P);return R||g.set(P,R={P:[],N:[],K:[],X:[],MP:[],MK:[],MX:[]}),R},m=(C,E,P,R,I,N)=>{let U=[P[0]-E[0],P[1]-E[1],P[2]-E[2]],k=[I[0]-E[0],I[1]-E[1],I[2]-E[2]],F=[U[1]*k[2]-U[2]*k[1],U[2]*k[0]-U[0]*k[2],U[0]*k[1]-U[1]*k[0]],V=Math.hypot(...F)||1;F=F.map(H=>H/V);let z=C.P.length/3;C.P.push(...E,...P,...R,...I);for(let H=0;H<4;H++)C.N.push(...F),C.K.push(N);C.X.push(z,z+1,z+2,z,z+2,z+3)},f=[];c.forEach((C,E)=>{let P=C.p,R=C.w/2,I=C.cl<=5,N=C.cl>10,U=P.map((F,V)=>{let z=P[Math.max(0,V-1)],H=P[Math.min(P.length-1,V+1)],J=H[0]-z[0],te=H[2]-z[2],ce=Math.hypot(J,te)||1;J/=ce,te/=ce;let K=V===0?C.e0:V===P.length-1?C.e1:255;if(K!==255){let ae=K/250*Math.PI,re=Math.cos(ae),ye=-Math.sin(ae);re*J+ye*te<0&&(re=-re,ye=-ye);let de=Math.max(.6,re*J+ye*te);return[-ye/de,re/de]}return[-te,J]}),k=0;for(let F=0;F<P.length-1;F++){let V=P[F],z=P[F+1],H=U[F],J=U[F+1],te=_(V[0],V[2]),ce=(Se,et,st,ke)=>[Se[0]+et[0]*st,Se[1]+ke,Se[2]+et[1]*st],K=Math.hypot(z[0]-V[0],z[2]-V[2]);if(K<.05)continue;let ae=Math.min(V[1],z[1]),re=.02,ye=ae<2.2?null:I?1.5:.55,de=N?1:0;m(te,ce(V,H,-R,re),ce(V,H,R,re),ce(z,J,R,re),ce(z,J,-R,re),de);let De=(Se,et)=>ye===null?-Se[1]-.2:et,mt=I&&ye?.42:1;for(let Se of[-1,1]){m(te,ce(V,H,Se*R,re),ce(z,J,Se*R,re),ce(z,J,Se*R,De(z,-.45)),ce(V,H,Se*R,De(V,-.45)),7),ye&&m(te,ce(V,H,Se*R,-.45),ce(z,J,Se*R,-.45),ce(z,J,Se*R*mt,-ye),ce(V,H,Se*R*mt,-ye),7);let et=(V[0]+z[0])/2+(H[0]+J[0])/2*Se*(R+.5),st=(V[2]+z[2])/2+(H[1]+J[1])/2*Se*(R+.5),ke=(V[1]+z[1])/2,Pt=ke<.5;if(p(et,st,(it,Ut)=>{Ut!==E&&Math.abs(it-ke)<1.4&&(Pt=!0)}),!Pt){let it=I?.92:1.1,Ut=I?.24:.09,at=Se*R,Ft=Se*(R-Ut);m(te,ce(V,H,at,re),ce(z,J,at,re),ce(z,J,at,it),ce(V,H,at,it),7),m(te,ce(z,J,Ft,re),ce(V,H,Ft,re),ce(V,H,Ft,it),ce(z,J,Ft,it),7),m(te,ce(V,H,at,it),ce(z,J,at,it),ce(z,J,Ft,it),ce(V,H,Ft,it),8)}}if(ye&&m(te,ce(V,H,R*mt,-ye),ce(V,H,-R*mt,-ye),ce(z,J,-R*mt,-ye),ce(z,J,R*mt,-ye),7),!N&&C.w>6){let Se=Math.max(1,Math.round((C.w-1.4)/3.4)),et=C.fl&4;for(let st=0;st<=Se;st++){let ke=-R+.7+(C.w-1.4)*st/Se,Pt=st===0||st===Se,it=!et&&Se%2===0&&st===Se/2;if(!Pt&&!it&&F%2)continue;let Ut=.075,at=Pt||it?1:.45,Ft=[z[0]+(V[0]-z[0])*(1-at),z[1]+(V[1]-z[1])*(1-at),z[2]+(V[2]-z[2])*(1-at)],Tt=te.MP.length/3;for(let[rn,gn,xn]of[[V,H,ke-Ut],[V,H,ke+Ut],[Ft,J,ke+Ut],[Ft,J,ke-Ut]])te.MP.push(rn[0]+gn[0]*xn,rn[1]+.032,rn[2]+gn[1]*xn),te.MK.push(it?1:0);te.MX.push(Tt,Tt+1,Tt+2,Tt,Tt+2,Tt+3)}}k+=K,I&&k>32&&ae>3&&(k=0,f.push([V[0]+H[0]*(R-.3),V[1],V[2]+H[1]*(R-.3),Math.atan2(-H[0],-H[1])]))}});let v=[new Nn(1,1,1)],y=new Bi(v[0],ft(new _t({color:9276036,roughness:.88}),C=>{C.fragmentShader=C.fragmentShader.replace("#include <map_fragment>","diffuseColor.rgb*=.7+.5*fbm(vec2(gWP.x+gWP.z,gWP.y*.25)*.8);")},"col"),l*2),b=new ze,w=new pt,M=new B(0,1,0),x=[],S=0;for(let C=0;C<l;C++,o+=16){let E=r.getInt32(o,!0)/100+e.x0,P=-(r.getInt32(o+4,!0)/100+e.y0),R=r.getUint16(o+8,!0)/100,I=r.getInt16(o+10,!0)/1e4,N=r.getUint8(o+12)/8,U=r.getUint8(o+13);w.setFromAxisAngle(M,I);let k=U?1.3:1.9;b.compose(new B(E,(R-1.4)/2,P),w,new B(k*.8,R-1.4,k)),y.setMatrixAt(S++,b),b.compose(new B(E,R-2,P),w,U?new B(1.2,1,1.9):new B(1.7,1.15,N*.62)),y.setMatrixAt(S++,b),x.push([E,P,k*.55])}y.count=S,y.castShadow=y.receiveShadow=!0,y.frustumCulled=!1,i.add(y);for(let C of g.values()){let E=new ot;E.setAttribute("position",new Ye(C.P,3)),E.setAttribute("normal",new Ye(C.N,3)),E.setAttribute("kind",new Ye(C.K,1)),E.setIndex(C.X);let P=new ct(E,t);if(P.castShadow=P.receiveShadow=!0,i.add(P),C.MP.length){let R=new ot;R.setAttribute("position",new Ye(C.MP,3)),R.setAttribute("normal",new Ye(C.MP.map((N,U)=>U%3===1?1:0),3)),R.setAttribute("kind",new Ye(C.MK,1)),R.setIndex(C.MX);let I=new ct(R,n);I.receiveShadow=!0,I.layers.set(1),i.add(I)}}return{query:p,cols:x,strips:c,lamps:f}}var lb=new ze,cb=new pt,hb=new B(0,1,0),ub=new B,db=new B,qi=class{constructor(e,t,n,i=!0,r=!1){this.cap=n,this.n=0,this.ms=t.map(([a,l])=>{let o=new Bi(a,l,n);return o.frustumCulled=!1,o.castShadow=i,o.receiveShadow=!0,o.instanceMatrix.setUsage(Ba),o.count=0,o.layers.set(1),o.userData.lod=0,o.onBeforeShadow=(c,h,d,u)=>{let p=u.right;(p<20&&o.userData.lod>0||p<100&&o.userData.lod>1||p>100&&o.userData.near)&&(o.count=0)},o.onAfterShadow=()=>{o.count=this.n},r&&(o.instanceColor=new dn(new Float32Array(n*3).fill(1),3)),e.add(o),o}),this.a=this.ms[0].instanceMatrix.array}begin(){this.n=0}add(e,t,n,i,r){if(this.n>=this.cap)return-1;let a=Math.cos(i)*r,l=Math.sin(i)*r,o=this.a,c=this.n*16;return o[c]=a,o[c+1]=0,o[c+2]=-l,o[c+3]=0,o[c+4]=0,o[c+5]=r,o[c+6]=0,o[c+7]=0,o[c+8]=l,o[c+9]=0,o[c+10]=a,o[c+11]=0,o[c+12]=e,o[c+13]=t,o[c+14]=n,o[c+15]=1,this.n++}mat(e){return this.n>=this.cap?-1:(e.toArray(this.a,this.n*16),this.n++)}end(){this.ms.forEach((e,t)=>{t&&e.instanceMatrix.array.set(this.a.subarray(0,this.n*16)),e.count=this.n,e.visible=this.n>0,e.instanceMatrix.clearUpdateRanges(),e.instanceMatrix.addUpdateRange(0,this.n*16),e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0)})}};function qu(s,e){let t=s.getObjectByName(e),n=new Map;if(!t)return console.warn("missing",e),[];t.updateWorldMatrix(!0,!0);let i=t.matrixWorld.clone().invert();return t.traverse(r=>{if(!r.isMesh)return;let a=r.geometry.clone().applyMatrix4(new ze().multiplyMatrices(i,r.matrixWorld));n.set(r.material,[...n.get(r.material)||[],a])}),[...n].map(([r,a])=>[a.length>1?Cn(a):a[0],r])}var Gp=`
vec3 ip=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz; float sw=uTime*1.3+ip.x*.13+ip.z*.17; float hh=max(position.y-2.5,0.)*.0045;
transformed.xz+=vec2(sin(sw)+.4*sin(sw*2.7),cos(sw*.8))*hh*1.6; transformed+=vec3(sin(uTime*3.1+position.x*2.7+ip.x),sin(uTime*2.6+position.z*2.3),cos(uTime*3.4+position.y*2.9))*LEAFAMP;`;async function Vp(s){let[e,t]=await Promise.all([Wn("assets/trees.bin",!0),Dr("assets/trees.json")]),n=ft(new _t({map:s.bark,roughness:.9}),o=>{o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;varying float vY;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vY=position.y;`+Gp.replace("LEAFAMP","0.")),o.fragmentShader=o.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
varying float vY;`).replace("#include <map_fragment>",`#include <map_fragment>
float pl=smoothstep(.46,.56,fbm(vec2(gWP.x*3.+gWP.z*3.,gWP.y*1.6)));diffuseColor.rgb=mix(diffuseColor.rgb*vec3(1.0,.98,.9),vec3(.60,.58,.46),pl*.55);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.68,.67,.63),(1.-smoothstep(1.12,1.18,vY+.05*vn(gWP.xz*20.)))*.72);`)},"bark"),i=(o,c)=>{let h=new _t({map:o,roughness:.62,side:Ct,alphaTest:.34,alphaToCoverage:!0});return ft(h,d=>{d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;attribute float depth_;varying float vD;varying float vTn;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vD=depth_;`+Gp.replace("LEAFAMP",".028")+"vTn=fract(sin(dot(ip.xz,vec2(12.9898,78.233)))*43758.5);"),d.fragmentShader=d.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
varying float vD;varying float vTn;`).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb*=mix(vec3(1.),mix(vec3(1.25,1.05,.55),vec3(.85,1.02,.85),vTn),.8)*(.95+1.05*vD);`).replace("#include <normal_fragment_maps>","normal=normalize((viewMatrix*vec4(normalize((vec4(vNormal,0.)*viewMatrix).xyz),0.)).xyz);if(!gl_FrontFacing)normal=normalize(vNormal);").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.indirectDiffuse*=.30+.75*vD;
#if NUM_DIR_LIGHTS > 0
{vec3 vv=normalize(gWP-cameraPosition);float tr=pow(max(dot(vv,uSun),0.),3.)*.9+.22;reflectedLight.directDiffuse+=directLight.color*diffuseColor.rgb*vec3(1.15,1.2,.45)*tr*(.25+.75*vD)*.55;}
#endif`)},"leaf"+c)},r={plane:i(s.leafPlane,"p"),park:i(s.leafCamphor,"c")},a={plane:[[],[],[]],park:[[],[],[]]},l=(o,c)=>{let h=new ot,d=new Int8Array(e,o.n,o.nv*4);h.setAttribute("position",new We(new Float32Array(e,o.p,o.nv*3),3));let u=new Int8Array(o.nv*4);if(u.set(d),h.setAttribute("normal",new We(u,4,!0)),h.setAttribute("uv",new We(new Float32Array(e,o.u,o.nv*2),2)),c){let p=new Float32Array(o.nv);for(let g=0;g<o.nv;g++)p[g]=d[g*4+3]/127;h.setAttribute("depth_",new We(p,1))}return h.setIndex(new We(new Uint32Array(e,o.i,o.ni),1)),h};for(let o of t)a[o.k][o.lod][o.v]=[[l(o.b,!1),n],[l(o.l,!0),r[o.k]]];return a}var fc=class{constructor(e,t,n,i){this.pools={tree:{}};let r=(a,l,o)=>new qi(e,qu(n,a),l,o);for(let a of["plane","park"])this.pools.tree[a]=t[a].map((l,o)=>l.map(c=>{let h=new qi(e,c,[60,260,1500][o],!0);return h.ms.forEach(d=>d.userData.lod=o),h}));Object.assign(this.pools,{lamp:r("lamp",700,!0),signal:r("signal",160,!0),rail:r("rail",900,!0),bike:r("sharebike",260,!0),bin:r("bin",40,!0),ubox:r("ubox",40,!0),wall:r("fence",900,!0),bush:new qi(e,[t.park[2][0][1]],700,!0)});for(let a of["rail","bike","bin","ubox","wall"])this.pools[a].ms.forEach(l=>l.userData.near=1);this.pools.lamp.ms.forEach(a=>{a.material.name==="lampglass"&&(a.layers.enable(0),a.castShadow=!1)}),this.pools.signal.ms.forEach(a=>a.layers.enable(0)),this.lamps=[],this.last=[1e9,0,0],this.q=i}update(e,t,n,i,r,a){let l=this.last;if(!a&&!e.dirty&&Math.hypot(t-l[0],n-l[1])<7&&Math.abs(Math.sin((i-l[2])/2))<.09)return!1;e.dirty=!1,this.last=[t,n,i];let o=this.pools,c=this.q,h=Math.sin(i),d=Math.cos(i),u=[o.lamp,o.signal,o.rail,o.bike,o.bin,o.ubox,o.bush,o.wall,...["plane","park"].flatMap(m=>o.tree[m].flat())];u.forEach(m=>m.begin()),this.lamps.length=0,this.solid=[];let p=c.treeFar**2,g=c.tree0**2,_=c.tree1**2;for(let m of e.tiles.values()){if(!m.props||e.dist(m.i,m.j,t,n)>c.treeFar)continue;let f=m.props;for(let v=0;v<f.length;v+=5){let y=f[v]-t,b=f[v+1]-n,w=y*y+b*b;if(w>p)continue;let M=f[v+2],x=f[v+3],S=f[v+4],C=y*h+b*d,E=w<3600||C>Math.sqrt(w)*.52;if(M===2){w<48400&&this.lamps.push(f[v],0,f[v+1],x+Math.PI/2),E&&w<25e4&&o.lamp.add(f[v],.13,f[v+1],x+Math.PI/2,1),w<400&&this.solid.push(f[v],f[v+1],.16);continue}if(E)if(M<2){let P=M?"park":"plane",R=Math.floor(x*7.3)%3,I=w<g?0:w<_?1:2;o.tree[P][I][R].add(f[v],.05,f[v+1],x*3.1,S*(M?.86:.82)),w<400&&this.solid.push(f[v],f[v+1],.24*S)}else if(M===3)w<9e4&&o.signal.add(f[v],.13,f[v+1],x,1),w<400&&this.solid.push(f[v],f[v+1],.15);else if(M===4){if(w<32400&&o.rail.add(f[v],0,f[v+1],x+Math.PI/2,1),w<225){let P=Math.cos(x),R=-Math.sin(x);for(let I of[-.7,0,.7])this.solid.push(f[v]+P*I,f[v+1]+R*I,.32)}}else if(M===5){if(w<62500&&o.wall.add(f[v],.13,f[v+1],x+Math.PI/2,1),w<400){let P=Math.cos(x),R=-Math.sin(x);for(let I of[-1.6,-.8,0,.8,1.6])this.solid.push(f[v]+P*I,f[v+1]+R*I,.38)}}else M===6?(w<12100&&o.bike.add(f[v],.13,f[v+1],x+Math.PI/2,1),w<100&&this.solid.push(f[v],f[v+1],.3)):M===7?(w<14400&&o.bin.add(f[v],.13,f[v+1],x,1),w<100&&this.solid.push(f[v],f[v+1],.5)):M===9?(w<14400&&o.ubox.add(f[v],.13,f[v+1],x,1.25),w<100&&this.solid.push(f[v],f[v+1],.45)):M===8&&w<4e4&&o.bush.add(f[v],-.75*S,f[v+1],x,S*.19)}}for(let m of r.lamps){let f=(m[0]-t)**2+(m[2]-n)**2;f<48400&&this.lamps.push(m[0],m[1],m[2],m[3]),f<25e4&&o.lamp.add(m[0],m[1],m[2],m[3],1)}return u.forEach(m=>m.end()),this.signs&&this.signs.update(t,n,h,d),!0}},pc=class{constructor(){this.size=320,this.rt=new Lt(640,640,{type:Zt,depthBuffer:!1,magFilter:vt,minFilter:vt}),this.cam=new ti(-160,160,160,-160,-10,10),this.scene=new Oi;let e=new Ta;e.setAttribute("position",new Ye([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]),this.N=1400,this.a=new dn(new Float32Array(this.N*4),4),this.c=new dn(new Float32Array(this.N*4),4),e.setAttribute("a",this.a),e.setAttribute("c",this.c),this.g=e;let t=new tn({depthTest:!1,depthWrite:!1,transparent:!0,blending:hl,blendSrc:Ra,blendDst:Ra,side:Ct,vertexShader:"attribute vec4 a,c;varying vec2 p;varying vec4 vc;uniform vec2 o;uniform float s;void main(){p=position.xy;vc=c;float e=c.a<0.?1.:1.;vec2 d=vec2(sin(a.w),cos(a.w));vec2 q=position.xy*(c.a>1.5?vec2(4.2,13.):c.a>.5?vec2(a.z*.55+3.,7.):vec2(a.z));vec2 w=a.xy+vec2(d.y,-d.x)*q.x+d*(c.a>1.5?q.y+12.:c.a>.5?q.y+5.:q.y);vec2 u=(w-o)*s*2.;gl_Position=vec4(u.x,u.y,0.,1.);}",fragmentShader:"varying vec2 p;varying vec4 vc;void main(){float f;if(vc.a>1.5){float y=p.y*.5+.5;f=exp(-pow(p.x/(.22+.75*y),2.)*2.2)*smoothstep(0.,.12,y)*pow(1.-y,1.3)*1.6;}else if(vc.a>.5){float y=p.y*.5+.5;f=smoothstep(1.,.6,abs(p.x))*exp(-y*4.2)*(1.-y);}else{float r=dot(p,p);f=pow(max(1.-r,0.),2.)/(1.+r*5.);}gl_FragColor=vec4(vc.rgb*f,1.);}",uniforms:{o:{value:new Le},s:{value:1/this.size}}});this.m=t;let n=new ct(e,t);n.frustumCulled=!1,this.scene.add(n),Qe.tLocal.value=this.rt.texture}render(e,t,n,i){t=Math.round(t/.5)*.5,n=Math.round(n/.5)*.5,this.n=0,i((l,o,c,h,d,u,p,g)=>{if(this.n>=this.N)return;let _=this.n++*4;this.a.array[_]=l,this.a.array[_+1]=o,this.a.array[_+2]=c,this.a.array[_+3]=h,this.c.array[_]=d,this.c.array[_+1]=u,this.c.array[_+2]=p,this.c.array[_+3]=g}),this.g.instanceCount=this.n,this.a.needsUpdate=this.c.needsUpdate=!0,this.m.uniforms.o.value.set(t,n),Qe.uLocal.value.set(t,n,1/this.size,0);let a=e.getRenderTarget();e.setRenderTarget(this.rt),e.setClearColor(0,1),e.clear(),e.render(this.scene,this.cam),e.setRenderTarget(a)}},mc=class{constructor(e,t,n){let i=new Nn(.17,3.1,.82);i.translate(0,0,.72);let r=i.attributes.normal,a=i.attributes.uv;for(let c=0;c<a.count;c++)Math.abs(r.getX(c))<.5&&a.setXY(c,.04,.02);let l=ft(new _t({map:t,roughness:.4}),c=>{c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
attribute float cell;varying float vC;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv=vec2((floor(cell)+uv.x)/32.,1.-uv.y);vC=fract(cell);`),c.fragmentShader=c.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
varying float vC;`).replace("#include <emissivemap_fragment>","float fl=vC>.93?step(.25,h21(vec2(floor(uTime*9.),vC))):1.;totalEmissiveRadiance+=diffuseColor.rgb*uNight*(1.1+vC*1.6)*fl*3.;")},"vs");this.P=new qi(e,[[i,l]],420,!0),this.P.ms[0].layers.enable(0),this.P.ms[0].userData.near=1,this.c=new dn(new Float32Array(420),1),i.setAttribute("cell",this.c),this.grid=new Map;let o=c=>(c=Math.sin(c*127.1+311.7)*43758.5,c-Math.floor(c));for(let c=0;c<n.length;c+=6){let[h,d,u,p,g,_]=n.subarray(c,c+6),m=Math.floor(g/7.5),f=h>-1500&&h<1300&&d>-1700&&d<700?.62:.26;for(let v=0;v<m;v++){let y=o(h*1.3+d*.7+v*9.1);if(y>f)continue;let b=((v+.5)/m-.5)*g,w=h-p*b,M=d+u*b,x=Math.floor(w/60)+"_"+Math.floor(M/60),S=this.grid.get(x);S||this.grid.set(x,S=[]),S.push([w,5.3+o(y*77)*1.7,M,Math.atan2(u,p),Math.floor(o(y*31)*32)+o(y*57)*.98,.8+o(y*13)*.45])}}}update(e,t,n,i){this.P.begin();let r=Math.floor(e/60),a=Math.floor(t/60);for(let l=0;l<=4;l++)for(let o=-l;o<=l;o++)for(let c=-l;c<=l;c++){if(Math.max(Math.abs(o),Math.abs(c))!==l)continue;let h=this.grid.get(r+o+"_"+(a+c));if(h)for(let d of h){let u=d[0]-e,p=d[2]-t,g=Math.hypot(u,p);if(g>40&&u*n+p*i<g*.45)continue;let _=this.P.add(d[0],d[1],d[2],d[3],d[5]);_>=0&&(this.c.array[_]=d[4])}}this.P.end(),this.c.needsUpdate=!0}};var Hp={day:{sun:[.9,.335,.27],sunCol:[1,.775,.54],sunI:11.5,env:3,haze:[.62,.6,.62],hazeSun:[1.7,.9,.38],fog:[21e-5,230,.9,1e-5],bounce:[1.25,1.25,1.32],glow:[0,0,0],exposure:1,wet:0,skyGain:1,u:.60718},night:{sun:[-.3,.8,.5],sunCol:[.4,.5,.8],sunI:0,env:.085,haze:[.034,.036,.052],hazeSun:[0,0,0],fog:[45e-5,150,.9,1e-5],bounce:[.05,.042,.038],glow:[.42,.27,.13],exposure:1.28,wet:1,skyGain:.032,u:.59}};async function Wp(s,e){let t={};for(let r of["day","night"]){let a=Hp[r],l=new Uint16Array(await Wn(`assets/env_${r}.bin`)),o=256,c=128,h=new B(...a.sun).normalize(),d=Math.atan2(h.z,h.x)/(2*Math.PI)+.5,u=r==="day"?a.u-d:0,p=new Uint16Array(o*c*4),g=br.fromHalfFloat,_=br.toHalfFloat;for(let v=0;v<c;v++)for(let y=0;y<o;y++){let b=(((y+Math.round(u*o))%o+o)%o+v*o)*3,w=(y+(c-1-v)*o)*4,M=1-v/c*2,x=[g(l[b]),g(l[b+1]),g(l[b+2])];for(let S=0;S<3;S++){let C=Math.min(x[S],30);r==="night"?C=C*[.55,.62,.95][S]*.55+Math.exp(-Math.abs(M)*7)*[3.4,2.1,1.15][S]*(.55+.45*Math.sin(y*.4)*Math.sin(y*.13+2)):M<-.02&&(C=[.55,.46,.38][S]*.9),p[w+S]=_(C)}p[w+3]=_(1)}let m=new Qn(p,o,c,sn,Zt);m.mapping=Ds,m.minFilter=m.magFilter=vt,m.needsUpdate=!0;let f=new Ir(s);t[r]={env:f.fromEquirectangular(m).texture,sky:e["sky_"+r],shift:u,...a,sunV:h},f.dispose(),m.dispose()}let n=new tn({side:an,depthWrite:!1,depthTest:!0,uniforms:{...Qe,tSky:{value:null},uShift:{value:0},uGain:{value:1}},vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}",fragmentShader:"varying vec3 d;uniform sampler2D tSky;uniform float uShift,uGain;"+Wu+`void main(){vec3 r=normalize(d);float el=asin(clamp(r.y,-1.,1.));el-=mix(mix(.22,.075,uNight),0.,smoothstep(0.,1.3,el));float v=.5-el/3.14159265;float u=atan(r.z,r.x)/6.2831853+.5+uShift;vec2 uv=vec2(u,1.-v/.54);uv.y=max(uv.y,.004);vec2 gx=dFdx(uv),gy=dFdy(uv);if(abs(gx.x)>.5)gx.x-=sign(gx.x);if(abs(gy.x)>.5)gy.x-=sign(gy.x);vec3 e=textureGrad(tSky,uv,gx,gy).rgb;e*=e;vec3 c=e/(1.004-e)*uGain;
    if(uNight<.5){float l=dot(c,vec3(.3,.5,.2));c=max(mix(vec3(l),c,1.55),0.)*vec3(.94,1.,1.08);c*=mix(.72,1.12,smoothstep(.25,1.1,l));}
    if(uNight>.5){c*=vec3(.75,.80,1.15);c+=vec3(.085,.052,.034)*exp(-max(r.y,0.)*5.5)*(.7+.6*fbm(r.xz*3.+uTime*.01));c+=vec3(.03,.02,.026)*exp(-max(r.y,0.)*1.6)*(.5+fbm(r.xz/max(r.y+.25,.1)*1.3+uTime*.006));}
    else{float m=max(dot(r,uSun),0.);c+=uSunCol*(smoothstep(.99962,.99978,m)*60.+pow(m,900.)*1.6);}
    float hz=exp(-max(r.y,0.)*mix(8.,13.,uNight));float m2=max(dot(r,uSun),0.);c=mix(c,uHaze+uHazeSun*(pow(m2,5.)*.45+pow(m2,40.)*.9),hz*.92);gl_FragColor=vec4(c,1.);}`}),i=new ct(new zi(1,48,32),n);return i.frustumCulled=!1,i.renderOrder=10,t.dome=i,t.apply=(r,a,l,o)=>{let c=t[r];return Qe.uNight.value=r==="night"?1:0,Qe.uWet.value=c.wet,Qe.uSun.value.copy(c.sunV),Qe.uSunCol.value.setRGB(...c.sunCol),Qe.uHaze.value.setRGB(...c.haze),Qe.uHazeSun.value.setRGB(...c.hazeSun),Qe.uFog.value.set(...c.fog),Qe.uBounce.value.setRGB(...c.bounce),Qe.uGlow.value.setRGB(...c.glow),n.uniforms.tSky.value=c.sky,n.uniforms.uShift.value=c.shift,n.uniforms.uGain.value=c.skyGain,a.environment=c.env,a.environmentIntensity=c.env_??Hp[r].env,l.forEach(h=>{h.color.setRGB(...c.sunCol),h.intensity=c.sunI,h.castShadow=c.sunI>0}),c},t}var gc=class{constructor(e,t,n){this.sizes=t,this.lights=t.map((i,r)=>{let a=new Is(16777215,1);a.castShadow=!0,a.shadow.mapSize.set(n,n);let l=a.shadow.camera;return l.left=l.bottom=-i,l.right=l.top=i,l.near=1,l.far=2600,l.updateProjectionMatrix(),a.shadow.bias=[-6e-5,-16e-5,-5e-4][r],a.shadow.normalBias=[.012,.05,.22][r],a.shadow.radius=[2.4,1.5,1.1][r],a.shadow.autoUpdate=!1,e.add(a,a.target),a}),this.f=0,this.last=t.map(()=>new B(1e9))}update(e,t,n,i){let r=n.clone(),a=new B(0,1,0).cross(r).normalize(),l=r.clone().cross(a);this.f++,this.lights.forEach((o,c)=>{let h=this.sizes[c];if(!(i||c===0||(c===1?this.f%2===0:this.f%9===0)))return;let u=e.clone().addScaledVector(t,h*[.55,.62,.6][c]),p=2*h/o.shadow.mapSize.x,g=Math.round(u.dot(a)/p)*p,_=Math.round(u.dot(l)/p)*p,m=u.dot(r),f=a.clone().multiplyScalar(g).addScaledVector(l,_).addScaledVector(r,m);!i&&c===2&&f.distanceTo(this.last[c])<6||(this.last[c].copy(f),o.target.position.copy(f),o.position.copy(f).addScaledVector(r,1500),o.updateMatrixWorld(),o.target.updateMatrixWorld(),o.shadow.needsUpdate=!0)})}};var by="varying vec2 uv_;void main(){uv_=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",Bs=(s,e,t={})=>new tn({vertexShader:by,fragmentShader:"varying vec2 uv_;"+s,uniforms:e,depthTest:!1,depthWrite:!1,defines:t}),xc=class{constructor(e,t){this.r=e,this.q=t,this.scene=new Oi,this.cam=new ti(-1,1,1,-1,0,1);let n=new ot;n.setAttribute("position",new Ye([-1,-1,0,3,-1,0,-1,3,0],3)),this.quad=new ct(n),this.quad.frustumCulled=!1,this.scene.add(this.quad);let i=l=>({value:l}),r={type:Zt,depthBuffer:!1};this.main=new Lt(4,4,{type:Zt,samples:t.msaa}),this.main.depthTexture=new ei(4,4,Dn),this.ao=new Lt(4,4,{depthBuffer:!1}),this.ao2=this.ao.clone(),this.ray=new Lt(4,4,r),this.mips=[...Array(6)].map(()=>new Lt(4,4,r)),this.ups=[...Array(5)].map(()=>new Lt(4,4,r)),this.ldr=new Lt(4,4,{depthBuffer:!1});let a="uniform vec2 uC;float lz(float d){return uC.x*uC.y/(uC.y-d*(uC.y-uC.x));}";this.uC=i(new Le),this.mAO=Bs(a+`uniform sampler2D tD;uniform vec2 uP,uR;float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}vec3 pos(vec2 u){float z=lz(texture2D(tD,u).r);return vec3((u*2.-1.)/uP*z,-z);}
      void main(){vec3 p=pos(uv_);if(-p.z>220.){gl_FragColor=vec4(1.);return;}vec3 a=pos(uv_+vec2(uR.x,0.))-p,b=p-pos(uv_-vec2(uR.x,0.)),c=pos(uv_+vec2(0.,uR.y))-p,d=p-pos(uv_-vec2(0.,uR.y));vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d));float rad=mix(.7,3.2,smoothstep(4.,60.,-p.z));vec2 sr=clamp(rad*uP/-p.z*.5,vec2(0.),vec2(.12));float ph=ign(gl_FragCoord.xy)*6.2832,o=0.;for(int i=0;i<12;i++){float t=(float(i)+.5)/12.,an=float(i)*2.39996+ph;vec3 s=pos(uv_+vec2(cos(an),sin(an))*sqrt(t)*sr)-p;float l=length(s)+1e-4;o+=max(dot(s/l,n)-.08-.0012*-p.z,0.)*max(1.-l/rad*.8,0.);}gl_FragColor=vec4(vec3(clamp(1.-o/12.*3.4,0.,1.)),1.);}`,{tD:i(null),uC:this.uC,uP:i(new Le),uR:i(new Le)}),this.mBl=Bs(a+"uniform sampler2D tA,tD;uniform vec2 uR;void main(){float z=lz(texture2D(tD,uv_).r),s=0.,w=0.;for(int i=-2;i<=1;i++)for(int j=-2;j<=1;j++){vec2 u=uv_+(vec2(i,j)+.5)*uR;float q=lz(texture2D(tD,u).r),k=max(0.,1.-abs(q-z)/(.06*z+.05));s+=texture2D(tA,u).r*k;w+=k;}gl_FragColor=vec4(vec3(w>0.?s/w:1.),1.);}",{tA:i(null),tD:i(null),uC:this.uC,uR:i(new Le)}),this.mRay=Bs("uniform sampler2D tC,tD;uniform vec3 uS;void main(){vec2 d=(uS.xy-uv_)/22.;vec2 u=uv_+d*fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))));vec3 a=vec3(0.);float w=1.;for(int i=0;i<22;i++){if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.){float s=step(.99999,texture2D(tD,u).r);a+=min(texture2D(tC,u).rgb,vec3(5.))*s*w;}w*=.94;u+=d;}gl_FragColor=vec4(a/22.*uS.z,1.);}",{tC:i(null),tD:i(null),uS:i(new B)}),this.mDn=Bs("uniform sampler2D tC;uniform vec2 uR;uniform float uF;vec3 s(vec2 o){vec3 c=min(texture2D(tC,uv_+o*uR).rgb,vec3(40.));return uF>.5?c/(1.+max(c.r,max(c.g,c.b))*.35):c;}void main(){vec3 c=s(vec2(0.))*.25+(s(vec2(-1.,-1.))+s(vec2(1.,-1.))+s(vec2(-1.,1.))+s(vec2(1.,1.)))*.125+(s(vec2(-2.,0.))+s(vec2(2.,0.))+s(vec2(0.,2.))+s(vec2(0.,-2.)))*.0625;gl_FragColor=vec4(max(c,0.),1.);}",{tC:i(null),uR:i(new Le),uF:i(0)}),this.mUp=Bs("uniform sampler2D tC,tB;uniform vec2 uR;uniform float uK;void main(){vec3 c=vec3(0.);for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)c+=texture2D(tC,uv_+vec2(i,j)*uR).rgb*(i==0?2.:1.)*(j==0?2.:1.);gl_FragColor=vec4(texture2D(tB,uv_).rgb+c/16.*uK,1.);}",{tC:i(null),tB:i(null),uR:i(new Le),uK:i(1)}),this.mFin=Bs(a+`uniform sampler2D tC,tB,tA,tY,tD;uniform sampler2D tM;uniform float uE,uT,uN,uV,uSp,uFade;uniform vec2 uR;
      vec3 agx(vec3 c){const mat3 a=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104);c=a*max(c,1e-6);c=clamp((log2(c)+12.47393)/16.5,0.,1.);vec3 x2=c*c,x4=x2*x2;return 15.5*x4*x2-40.14*x4*c+31.96*x4-6.868*x2*c+.4298*x2+.1191*c-.00232;}
      vec3 agxE(vec3 c){const mat3 m=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116);return m*c;}
      float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
      void main(){vec2 u=uv_;vec2 c0=u-.5;vec3 c;float av=0.;for(int i=0;i<5;i++)for(int j=0;j<4;j++){av+=log(dot(texture2D(tM,vec2((float(i)+.5)/5.,(float(j)+.4)/5.4)).rgb,vec3(.25,.6,.15))+.004);}av=exp(av/20.);float E=uE*clamp(pow(mix(.42,.085,uN)/av,.55),.62,mix(2.1,1.35,uN));if(uSp>.01){vec2 d=c0*dot(c0,c0)*.05*uSp;c=vec3(0.);float j=h(gl_FragCoord.xy+uT);for(int i=0;i<5;i++)c+=texture2D(tC,u-d*(float(i)+j)/5.).rgb;c/=5.;}else c=texture2D(tC,u).rgb;float z=lz(texture2D(tD,u).r);float ao=mix(texture2D(tA,u).r,1.,smoothstep(120.,220.,z));float lu=dot(c,vec3(.25,.6,.15));c*=mix(ao,1.,smoothstep(.6,2.2,lu*E)*.8);
      {vec2 q=uR*5.;c+=(texture2D(tY,u).rgb*2.+texture2D(tY,u+q*vec2(1.,.4)).rgb+texture2D(tY,u+q*vec2(-1.,-.4)).rgb+texture2D(tY,u+q*vec2(-.4,1.)).rgb+texture2D(tY,u+q*vec2(.4,-1.)).rgb+texture2D(tY,u+q*vec2(1.7,-1.5)).rgb+texture2D(tY,u+q*vec2(-1.7,1.5)).rgb)/8.;}vec3 b=texture2D(tB,u).rgb;c=mix(c,b,mix(.028,.075,uN))+b*mix(.008,.045,uN);c*=E*(1.-dot(c0,c0)*.38*uV);c=agx(c);
      float l=dot(c,vec3(.2126,.7152,.0722));vec3 sh=mix(vec3(.985,1.,1.035),vec3(.97,1.,1.06),uN),hi=mix(vec3(1.035,1.0,.955),vec3(1.02,1.,.98),uN);c*=mix(sh,hi,smoothstep(.15,.75,l));c=pow(max(c,0.),vec3(mix(1.34,1.28,uN)));l=dot(c,vec3(.2126,.7152,.0722));c=max(mix(vec3(l),c,mix(1.36,1.34,uN)),0.);c=agxE(c);c+=(h(gl_FragCoord.xy+fract(uT)*91.)-.5)*.018;gl_FragColor=vec4(clamp(c,0.,1.)*uFade,1.);}`,{tC:i(null),tM:i(null),tB:i(null),tA:i(null),tY:i(null),tD:i(null),uC:this.uC,uE:i(1),uT:i(0),uN:Qe.uNight,uV:i(1),uSp:i(0),uFade:i(1),uR:i(new Le)}),this.mFx=Bs("uniform sampler2D tC;uniform vec2 uR;float L(vec3 c){return dot(c,vec3(.299,.587,.114));}void main(){vec3 m=texture2D(tC,uv_).rgb;float M=L(m),a=L(texture2D(tC,uv_+vec2(-1.,-1.)*uR).rgb),b=L(texture2D(tC,uv_+vec2(1.,-1.)*uR).rgb),c=L(texture2D(tC,uv_+vec2(-1.,1.)*uR).rgb),d=L(texture2D(tC,uv_+vec2(1.,1.)*uR).rgb);float mn=min(M,min(min(a,b),min(c,d))),mx=max(M,max(max(a,b),max(c,d)));if(mx-mn<max(.04,mx*.13)){vec3 n=(texture2D(tC,uv_+vec2(uR.x,0.)).rgb+texture2D(tC,uv_-vec2(uR.x,0.)).rgb+texture2D(tC,uv_+vec2(0.,uR.y)).rgb+texture2D(tC,uv_-vec2(0.,uR.y)).rgb)*.25;gl_FragColor=vec4(clamp(m+(m-n)*.28,0.,1.),1.);return;}vec2 g=vec2(-((a+b)-(c+d)),(a+c)-(b+d));float r=max((a+b+c+d)*.03125,.0078);float q=1./(min(abs(g.x),abs(g.y))+r);g=clamp(g*q,-8.,8.)*uR;vec3 A=.5*(texture2D(tC,uv_-g*.1667).rgb+texture2D(tC,uv_+g*.1667).rgb),B=A*.5+.25*(texture2D(tC,uv_-g*.5).rgb+texture2D(tC,uv_+g*.5).rgb);float l=L(B);gl_FragColor=vec4(l<mn||l>mx?A:B,1.);}",{tC:i(null),uR:i(new Le)})}size(e,t){this.w=e,this.h=t,this.main.setSize(e,t);let n=this.q.ao?.5:.25;this.ao.setSize(e*n|0,t*n|0),this.ao2.setSize(e*n|0,t*n|0),this.ray.setSize(e>>2,t>>2),this.mips.forEach((i,r)=>i.setSize(Math.max(2,e>>r+1),Math.max(2,t>>r+1))),this.ups.forEach((i,r)=>i.setSize(Math.max(2,e>>r+1),Math.max(2,t>>r+1))),this.ldr.setSize(e,t)}pass(e,t){this.quad.material=e,this.r.setRenderTarget(t),this.r.render(this.scene,this.cam)}run(e,t){let n=this.main.depthTexture,i=this.main.texture,r=p=>p.uniforms;this.uC.value.set(e.near,e.far),this.q.ao?(r(this.mAO).tD.value=n,r(this.mAO).uP.value.set(e.projectionMatrix.elements[0],e.projectionMatrix.elements[5]),r(this.mAO).uR.value.set(1/this.w,1/this.h),this.pass(this.mAO,this.ao),r(this.mBl).tA.value=this.ao.texture,r(this.mBl).tD.value=n,r(this.mBl).uR.value.set(1/this.ao.width,1/this.ao.height),this.pass(this.mBl,this.ao2)):this.white||(this.white=1,this.r.setRenderTarget(this.ao2),this.r.setClearColor(16777215,1),this.r.clear());let a=Qe.uSun.value.clone().multiplyScalar(1e3).add(e.position).project(e),l=new B;e.getWorldDirection(l);let o=Qe.uNight.value?0:Math.max(0,l.dot(Qe.uSun.value)-.15)*.62;r(this.mRay).uS.value.set(a.x*.5+.5,a.y*.5+.5,o),r(this.mRay).tC.value=i,r(this.mRay).tD.value=n,this.pass(this.mRay,this.ray);let c=i,h=this.w,d=this.h;this.mips.forEach((p,g)=>{r(this.mDn).tC.value=c,r(this.mDn).uR.value.set(1/h,1/d),r(this.mDn).uF.value=g?0:1,this.pass(this.mDn,p),c=p.texture,h=p.width,d=p.height});for(let p=4;p>=0;p--){let g=p===4?this.mips[5]:this.ups[p+1];r(this.mUp).tC.value=g.texture,r(this.mUp).tB.value=this.mips[p].texture,r(this.mUp).uR.value.set(1/g.width,1/g.height),r(this.mUp).uK.value=1,this.pass(this.mUp,this.ups[p])}let u=r(this.mFin);u.tC.value=i,u.tM.value=this.mips[5].texture,u.tB.value=this.ups[0].texture,u.tA.value=this.ao2.texture,u.tY.value=this.ray.texture,u.tD.value=n,u.uE.value=t.exposure,u.uT.value=t.t%100,u.uSp.value=t.speed,u.uFade.value=t.fade,u.uR.value.set(1/this.w,1/this.h),this.pass(this.mFin,this.ldr),r(this.mFx).tC.value=this.ldr.texture,r(this.mFx).uR.value.set(1/this.w,1/this.h),this.pass(this.mFx,null)}},vc=class{constructor(e){this.rt=new Lt(4,4,{type:Zt,generateMipmaps:!0,minFilter:Sn}),this.cam=new Ot,this.q=e,Qe.tRefl.value=this.rt.texture}size(e,t){this.rt.setSize(Math.max(8,e*this.q.mirror|0),Math.max(8,t*this.q.mirror|0)),Qe.uRefl.value.set(Qe.uRefl.value.x,1/e,1/t,0)}render(e,t,n,i){let r=n.matrixWorld.elements,a=this.cam,l=new B(-r[0],r[1],-r[2]),o=new B(r[4],-r[5],r[6]),c=new B(r[8],-r[9],r[10]);a.matrixAutoUpdate=!1,a.matrix.makeBasis(l,o,c).setPosition(r[12],2*i-r[13],r[14]),a.matrixWorld.copy(a.matrix),a.matrixWorldInverse.copy(a.matrix).invert(),a.matrixWorldAutoUpdate=!1,a.projectionMatrix.copy(n.projectionMatrix),a.projectionMatrixInverse.copy(n.projectionMatrixInverse),a.layers.set(0),a.near=n.near,a.far=n.far;let h=Qe.tRefl.value;Qe.tRefl.value=null,e.setRenderTarget(this.rt),e.setClearColor(0,1),e.clear(),e.render(t,a),Qe.tRefl.value=h}};var mn=B;function Un(s,e,t,n,i=!1,r=!0){let a=[],l=[],o=[],c=[],h=[],d=(f,v,y,b,w=0)=>(a.push(...f),l.push(v[0]*127,v[1]*127,v[2]*127,0),o.push(y,b,.2,n),c.push(e+w*16,t,0,0),a.length/3-1),u=s[0].length,p=s.map(f=>{let v=[0];for(let y=0;y<u;y++)v.push(v[y]+Math.hypot(f[(y+1)%u][0]-f[y][0],f[(y+1)%u][2]-f[y][2]));return v}),g=(f,v)=>{let y=new mn(...s[f][v]),b=new mn(...s[f][(v+1)%u]),w=new mn(...s[f+1][v]),M=new mn(...s[f+1][(v+1)%u]),x=b.clone().add(M).sub(y).sub(w),S=w.clone().add(M).sub(y).sub(b);return x.cross(S).normalize()},_=p[0];for(let f=0;f<s.length-1;f++)for(let v=0;v<u;v++){let y=(v+1)%u,b=g(f,v),w=b;i&&(b=g(f,(v+u-1)%u).add(b).normalize(),w=g(f,v).add(g(f,y)).normalize());let M=i?_[u]:Math.max(.5,_[v+1]-_[v]),x=i?_[v]:0,S=i?_[v+1]:M;if(Math.hypot(s[f][y][0]-s[f][v][0],s[f][y][2]-s[f][v][2])+Math.hypot(s[f+1][y][0]-s[f+1][v][0],s[f+1][y][2]-s[f+1][v][2])<.02)continue;let C=[d(s[f][v],b.toArray(),x,M),d(s[f][y],w.toArray(),S,M),d(s[f+1][y],w.toArray(),S,M),d(s[f+1][v],b.toArray(),x,M)];h.push(C[0],C[1],C[2],C[0],C[2],C[3])}if(r){let f=s[s.length-1],v=f.reduce((w,M)=>[w[0]+M[0]/u,w[1]+M[1]/u,w[2]+M[2]/u],[0,0,0]),y=d(v,[0,1,0],0,1,1),b=f.map(w=>d(w,[0,1,0],w[0],w[2],1));for(let w=0;w<u;w++)h.push(y,b[w],b[(w+1)%u])}let m=new ot;return m.setAttribute("position",new Ye(a,3)),m.setAttribute("normal",new We(new Int8Array(l),4,!0)),m.setAttribute("aWall",new Ye(o,4)),m.setAttribute("aSt",new We(new Uint8Array(c),4)),m.setIndex(h),m}var wy=(s,e,t)=>[...Array(s)].map((n,i)=>{let r=-i/s*Math.PI*2,[a,l=0]=[].concat(e(i/s*Math.PI*2));return[Math.cos(r+l)*a,typeof t=="function"?t(i/s*Math.PI*2):t,Math.sin(r+l)*a]}),Wt=(s,e,t,n=0,i=0)=>{let r=i?[[s,-e+i],[s,e-i],[s-i,e-i],[s-i,e],[-s+i,e],[-s+i,e-i],[-s,e-i],[-s,-e+i],[-s+i,-e+i],[-s+i,-e],[s-i,-e],[s-i,-e+i]]:[[s,-e],[s,e],[-s,e],[-s,-e]],a=Math.cos(n),l=Math.sin(n);return r.reverse().map(([o,c])=>[o*a-c*l,t,o*l+c*a])};function Xp(s,e,t,n){let i=g=>{let _=e.marks[g];return _?[_[0],-_[1]]:null},r=(g,_,m,f,v=0,y=0)=>{let b=new ct(g,_);return b.position.set(m,v,f),b.rotation.y=y,b.castShadow=b.receiveShadow=!0,s.add(b),b},a=(g,_,m,f,v=0)=>{let y=new _t({color:g,roughness:_,metalness:m});return ft(y,b=>{b.fragmentShader=b.fragmentShader.replace("#include <emissivemap_fragment>",f?`totalEmissiveRadiance+=uNight*vec3(${f.join()})*${v.toFixed(2)}*(.8+.2*sin(gWP.y*.6+uTime*.4));`:"")},"lm"+g+(f||""))},l=a(11775654,.7,0,[.55,.3,.62],.35),o=a(9212310,.4,.8),c=a(14210768,.5,.1,[1,.8,.55],.35),h=a(13223874,.5,.2,[.9,.85,.7],.5),d;if(d=i(2)){let f=[],v=y=>y/72*590;for(let y=0;y<=72;y++){let b=v(y)/632,w=b*2.09,M=46*Math.pow(.545,b*1.05);f.push(wy(96,x=>{let S=Math.cos(3*x),C=Math.exp(-Math.pow(Math.atan2(Math.sin(x-.25),Math.cos(x-.25))/.075,2));return[M*(1+.1*S-.1*C),-w]},y===72?x=>592+40*(.5+.5*Math.cos(x-1.1)):v(y)))}r(Un(f,3,200,632,!0,!1),t,...d),r(new fn(17,22,560,32),o,d[0],d[1],280)}if(d=i(3)){let _=(v,y)=>{let b=[],w=[[41,0],[0,41],[-41,0],[0,-41]],M=Math.min(v,41-.01);return[[41,0],[41-M,M],[-(41-M),M],[-41,0],[-(41-M),-M],[41-M,-M]].reverse().map(([S,C])=>[S,y,C])},m=v=>v<40?41:41-33.5*Math.pow((v-40)/452,.92),f=[];for(let v=0;v<=432;v+=24)f.push(_(m(v),v));r(Un(f,3,41,492),t,...d,0,.82);for(let v of[1,-1]){let y=[],b=w=>25-(w-432)*.1;for(let w=432;w<=474;w+=14){let M=m(w),x=16+(w-432)*.17;y.push([[41,-M*.2],[41,M*.2],[x+6,M],[x,M],[x,-M],[x+6,-M]].map(([S,C])=>[S*v,w,C*v]).reverse())}r(Un(y,3,41,492),t,...d,0,.82)}r(Un([_(m(474),474),_(m(492),492)],3,41,492),t,...d,0,.82)}if(d=i(4)){let g=0,_=27,m=[],f=[62,52,46,40,35,30,25,20,16,12,9,7,5];f.forEach((y,b)=>{m.push(Un([Wt(_,_,g,0,4.5),Wt(_,_,g+y*.86,0,4.5),Wt(_+1.1,_+1.1,g+y,0,4.7)],3,66,421)),g+=y,_-=b<8?1.15:2.3}),m.push(Un([Wt(4,4,g),Wt(1.4,1.4,g+22),Wt(.3,.3,420.5)],3,66,421)),r(Cn(m),t,...d,0,.25);let v=[];g=0,_=27,f.forEach((y,b)=>{for(let w=0;w<4;w++)for(let M of[-.55,-.2,.2,.55]){let x=new Nn(.5,y,1);x.translate(M*_,g+y/2,_+.4),x.rotateY(w*Math.PI/2),v.push(x)}g+=y,_-=b<8?1.15:2.3}),r(Cn(v),a(11120048,.35,.7,[1,.78,.45],.35),...d,0,.25)}if(d=i(1)){let g=ft(new _t({roughness:.25,metalness:.35}),v=>{v.vertexShader=v.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position;`),v.fragmentShader=v.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
varying vec3 vO;`).replace("#include <map_fragment>","vec3 o=normalize(vO);float R=length(vO);vec2 g=vec2(atan(o.z,o.x)*R/2.1,asin(o.y)*R/2.1);g.x*=max(cos(asin(o.y)),.2);vec2 q=vec2(g.x+g.y*.5,g.y);vec2 f=abs(fract(q)-.5);float ln=smoothstep(.47-fwidth(q.x),.49,max(f.x,f.y));float band=smoothstep(.10,.08,abs(o.y));vec3 pk=mix(vec3(.52,.10,.17),vec3(.30,.08,.16),h21(floor(q)));diffuseColor.rgb=mix(mix(pk,vec3(.75,.72,.72),ln*.8),vec3(.05,.07,.09),band);totalEmissiveRadiance+=uNight*(mix(vec3(1.,.10,.42),vec3(.42,.16,1.),.5+.5*sin(uTime*.25+o.y*2.))*(.30+.9*step(.72,h21(floor(q)+floor(uTime*.7)))+ln*.9)+band*vec3(1.,.8,.5));")},"pearl"),_=(v,y,b)=>r(new zi(v,64,40),b,...d,y);_(25,93,g),_(22.5,272,g),_(7.5,341,g);let m=[],f=[];for(let v=0;v<3;v++){let y=v*2.0944+.4,b=new fn(4.5,4.5,286,24);b.translate(Math.cos(y)*9,143,Math.sin(y)*9),m.push(b);let w=new fn(3.5,3.5,104,18);w.translate(0,0,0);let M=new mn(-Math.cos(y)*36,88,-Math.sin(y)*36),x=new pt().setFromUnitVectors(new mn(0,1,0),M.clone().normalize());w.applyQuaternion(x),w.translate(Math.cos(y)*32,45,Math.sin(y)*32),m.push(w);let S=new zi(6,24,16);S.translate(Math.cos(y)*50,5,Math.sin(y)*50),f.push(S)}for(let v of[140,164,188,212,236]){let y=new zi(6,24,16);y.translate(0,v,0),f.push(y)}m.push(new fn(33,36,9,48).translate(0,4.5,0)),r(Cn(m),l,...d),r(Cn(f),a(9056069,.3,.3,[1,.2,.5],.8),...d),r(Cn([new fn(3.6,4.2,44,18).translate(0,314,0),new fn(1.4,2.4,60,12).translate(0,378,0),new fn(.5,1.1,62,8).translate(0,437,0)]),l,...d)}if(d=i(5)){let g=[Un([Wt(8.5,8.5,0),Wt(8.5,8.5,52)],5,90,60),Un([Wt(7,7,52),Wt(7,7,66)],5,90,66),Un([Wt(5,5,66),Wt(5,5,73)],5,90,73),Un([Wt(3.2,3.2,73),Wt(2.6,2.6,78)],5,90,79)],_=-.12;r(Cn(g),t,d[0]+6,d[1],0,_);let m=document.createElement("canvas");m.width=m.height=256;let f=m.getContext("2d");f.fillStyle="#efe6cf",f.beginPath(),f.arc(128,128,126,0,7),f.fill(),f.strokeStyle=f.fillStyle="#1c1712",f.lineWidth=7,f.beginPath(),f.arc(128,128,120,0,7),f.stroke();for(let x=0;x<12;x++)f.save(),f.translate(128,128),f.rotate(x*Math.PI/6),f.fillRect(-4,-108,8,24),f.restore();let v=new Date,y=(v.getUTCHours()+8)%12,b=v.getUTCMinutes();for(let[x,S,C]of[[(y+b/60)*Math.PI/6,62,12],[b*Math.PI/30,96,8]])f.save(),f.translate(128,128),f.rotate(x),f.fillRect(-C/2,-S,C,S+14),f.restore();let w=new pa(m);w.colorSpace=Rt;let M=ft(new _t({map:w,roughness:.5,emissive:16769704,emissiveMap:w,emissiveIntensity:0}),x=>{x.fragmentShader=x.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.85,.55)*uNight*1.6;")},"clock");for(let x=0;x<4;x++){let S=_+x*Math.PI/2,C=r(new xa(2.9,40),M,d[0]+6+Math.sin(S)*7.06,d[1]+Math.cos(S)*7.06,59.5,S)}}if(n[6]){let g=n[6].P,_=g.reduce((w,M)=>M[0]>w[0]?M:w),m=g.filter(w=>w[0]>_[0]-16),f=m.reduce((w,M)=>w+M[0],0)/m.length-5,v=m.reduce((w,M)=>w+M[1],0)/m.length,y=n[6].H;r(Un([Wt(9,9,0),Wt(9,9,y+14)],5,120,y+14),t,f,-v,0,-.3);let b=new va(12.2,19,4,1);b.rotateY(Math.PI/4),r(b,a(4161384,.55,.25,[.35,1,.65],.55),f,-v,y+14+9.5,-.3),r(new fn(.1,.7,7,8),o,f,-v,y+14+21)}(d=i(8))&&(r(Un([Wt(9,9,0),Wt(9,9,34)],5,77,34),t,...d,0,.3),r(Un([Wt(6,6,34),Wt(5.5,5.5,52)],5,77,52),t,...d,0,.3),r(new fn(.25,3.6,54,12),a(13081148,.3,.9,[1,.7,.25],.7),d[0],d[1],79));let u=(g,_,m,f)=>{let v=m.clone().sub(_),y=v.length(),b=new pt().setFromUnitVectors(new mn(0,1,0),v.normalize()),w=new Nn(f,y,f);w.applyQuaternion(b),w.translate((_.x+m.x)/2,(_.y+m.y)/2,(_.z+m.z)/2),g.push(w)};{let g=new mn(1133,0,-1601),_=new mn(1161,0,-1706),m=_.clone().sub(g),f=m.length();m.normalize();let v=new mn(-m.z,0,m.x),y=[];for(let b of[-1,1])for(let[w,M]of[[0,.5],[.5,1]]){let S=E=>g.clone().addScaledVector(m,f*(w+(M-w)*E/8)).addScaledVector(v,b*6.6).setY(1.6),C=E=>S(E).setY(1.6+8.4*Math.sin(Math.PI*Math.min(1,Math.max(0,E/8)))**.62);for(let E=0;E<8;E++)u(y,S(E),S(E+1),.55),u(y,C(E),C(E+1),.6),E&&u(y,S(E),C(E),.34),E>0&&E<7&&u(y,E<8/2?C(E):S(E),E<8/2?S(E+1):C(E+1),.26),b===1&&E>1&&E<7&&u(y,C(E),C(E).addScaledVector(v,-13.2),.34)}r(Cn(y),a(7305856,.5,.5,[.35,.55,1],.6),0,0)}let p=(g,_,m,f,v,y)=>{let b=new mn(g[0],0,-g[1]),w=new mn(_[0],0,-_[1]),M=w.clone().sub(b),x=M.length();M.normalize();let S=new mn(-M.z,0,M.x),C=[],E=[];for(let R of m){let I=b.clone().addScaledVector(M,x*R),N=(U,k)=>I.clone().addScaledVector(S,U).setY(k);for(let U of[-1,1]){u(C,N(U*v*.8,0),N(U*v,y),6),u(C,N(U*v,y),N(U*v*.42,f),4.6);for(let k=1;k<=11;k++)for(let F of[-1,1]){let V=k/11.5*x*(R<.5?F<0?R:.5-R:F>0?1-R:R-.5)*.98;u(E,N(U*v*.45,f-8-(11-k)*3),N(U*(v-1.5),y+1).addScaledVector(M,F*V),.3)}}u(C,N(-v,y-4),N(v,y-4),4),u(C,N(-v*.5,f*.86),N(v*.5,f*.86),3.4)}r(Cn(C),c,0,0);let P=r(Cn(E),h,0,0);P.castShadow=!1};p([2230,-2384],[2971,-2695],[.215,.785],150,17,46),p([6110,3275],[6681,2752],[.1,.9],200,18,46);{let g=new mn(138,0,4003),_=new mn(379,0,4705),m=_.clone().sub(g),f=m.length();m.normalize();let v=new mn(-m.z,0,m.x),y=[],b=[],w=34,M=(x,S)=>{let C=x/w,E=Math.sin(Math.PI*C);return g.clone().addScaledVector(m,f*(.1+.8*C)).addScaledVector(v,S*(24-12*E)).setY(4+104*Math.pow(E,.92))};for(let x of[-1,1])for(let S=0;S<w;S++){u(y,M(S,x),M(S+1,x),4.2);let C=M(S,x);C.y>50&&S%1===0&&u(b,C,g.clone().addScaledVector(m,f*(.1+.8*S/w)).addScaledVector(v,x*13.5).setY(46),.32),x>0&&C.y>56&&S%2===0&&u(y,C,M(S,-1),2.2)}r(Cn(y),c,0,0),r(Cn(b),h,0,0)}}var ii=B,ds=new ii(1,0,0),Yu=new ii(0,1,0),Ku=new pt,ni=new pt,Ur=new ii,_c=new ii,yc=new ii,Mc=class{constructor(e,t,n){this.root=new Kt,this.lean=new Kt,this.pitch=new Kt,this.root.add(this.lean),this.lean.add(this.pitch),e.add(this.root),this.bike=n.scene,this.body=t.scene,this.pitch.add(this.bike,this.body);let i=a=>this.bike.getObjectByName(a);this.steer=i("bike_steer"),this.wf=i("wheel_front"),this.wr=i("wheel_rear"),this.crank=i("crank"),this.pa=i("pedal_a"),this.pb=i("pedal_b"),this.steer.updateMatrixWorld(),this.steer.attach(this.wf),this.lights=[],this.bike.traverse(a=>{if(!a.isMesh)return;a.castShadow=a.receiveShadow=!0,a.layers.set(1),a.layers.enable(0);let l=a.material;if(l.name=l.name.replace(/\.\d+$/,""),l.name==="paint"){let o=new $t({color:742744,roughness:.35,metalness:.35,clearcoat:1,clearcoatRoughness:.06,name:"paint"});a.material=ft(o,null,"pt")}else if(!l.userData.l){l.userData.l=1;let o=l.name==="taillight"?"vec3(6.,.12,.06)*(.12+uNight)":l.name==="headlight"?"vec3(6.,5.6,4.6)*(.05+uNight)":l.name==="reflector"?"vec3(.9,.25,.02)*uNight*.4":null;ft(l,o&&(c=>{c.fragmentShader=c.fragmentShader.replace("#include <emissivemap_fragment>",`totalEmissiveRadiance+=${o};`)}),"bk"+l.name),l.name==="steel"&&(l.roughness=.3)}}),this.body.traverse(a=>{if(a.isBone&&((this.B||={})[a.name]=a),a.isMesh){a.castShadow=a.receiveShadow=!0,a.frustumCulled=!1,a.layers.set(1),a.layers.enable(0);let l=a.material;l.userData.l||(l.userData.l=1,l.metalness=0,l.depthWrite=!0,/short|hair/i.test(l.name)?(l.alphaTest=.35,l.transparent=!1,l.depthWrite=!0,l.side=Ct,l.color.setScalar(.6)):(l.transparent=!1,l.alphaTest=0),l.roughness=/body/i.test(l.name)?.5:/helmet/.test(l.name)?.32:/reflective/.test(l.name)?.3:.84,ft(l))}}),this.body.updateMatrixWorld(!0),this.rest={};for(let a in this.B){let l=this.B[a];this.rest[a]={q:l.quaternion.clone(),p:l.position.clone(),w:l.getWorldQuaternion(new pt)}}let r=a=>this.B[a].getWorldPosition(new ii);this.len={};for(let a of["l","r"])this.len[a]={a:[r("upperarm_"+a).distanceTo(r("lowerarm_"+a)),r("lowerarm_"+a).distanceTo(r("hand_"+a))],g:[r("thigh_"+a).distanceTo(r("calf_"+a)),r("calf_"+a).distanceTo(r("foot_"+a))]};this.pel0=r("pelvis"),this.ck=0,this.stand=0,this.t=0}rot(e,t,n){let i=this.B[e];i.parent.getWorldQuaternion(ni),this.inv.copy(this.pitchQ).invert(),ni.premultiply(this.inv),Ku.setFromAxisAngle(t,n);let r=ni.clone().multiply(i.quaternion).premultiply(Ku);i.quaternion.copy(ni.invert().multiply(r)),i.updateMatrixWorld(!0)}pos(e,t){return this.pitch.worldToLocal(this.B[e].getWorldPosition(t))}aim(e,t,n){this.pos(e,Ur),this.pos(t,_c),_c.sub(Ur).normalize(),yc.copy(n).sub(Ur).normalize();let i=new pt().setFromUnitVectors(_c,yc),r=this.B[e];r.parent.getWorldQuaternion(ni),this.inv.copy(this.pitchQ).invert(),ni.premultiply(this.inv);let a=ni.clone().multiply(r.quaternion).premultiply(i);r.quaternion.copy(ni.invert().multiply(a)),r.updateMatrixWorld(!0)}limb(e,t,n,i,r,[a,l]){let o=this.pos(e,new ii),c=i.clone().sub(o),h=c.length(),d=(a+l)*.998;h>d&&(c.multiplyScalar(d/h),h=d);let u=c.clone().normalize(),p=ht((a*a+h*h-l*l)/(2*a*h),-1,1),g=r.clone().addScaledVector(u,-r.dot(u)).normalize(),_=o.clone().addScaledVector(u,a*p).addScaledVector(g,a*Math.sqrt(1-p*p));this.aim(e,t,_),this.aim(t,n,o.add(c))}world(e,t,n,i=0){let r=this.B[e];r.parent.getWorldQuaternion(ni),this.inv.copy(this.pitchQ).invert(),ni.premultiply(this.inv);let a=this.rest[t].w.clone().premultiply(Ku.setFromAxisAngle(ds,n)).premultiply(new pt().setFromAxisAngle(Yu,i));r.quaternion.copy(ni.invert().multiply(a)),r.updateMatrixWorld(!0)}pose(e,t){this.t+=e,this.root.position.set(t.x,t.y,t.z),this.root.rotation.y=t.yaw,this.lean.rotation.z=t.lean,this.pitch.rotation.x=-t.pitch;let n=.345;this.wf.rotation.x+=t.v*e/n,this.wr.rotation.x+=t.v*e/n,t.pedal&&(this.ck+=e*ht(t.v/3.6*3.6,1.5,9.6)*.92),this.crank.rotation.x=this.ck,this.steer.rotation.set(0,0,0),this.steer.rotateOnAxis(Ur.set(0,.957,-.29).normalize(),-t.steer*1),this.stand=Ht(this.stand,t.sprint||t.air||t.hop>0?1:0,6,e);let i=this.stand,r=_c.set(0,.285,0).clone(),a=Math.cos(this.ck),l=Math.sin(this.ck),o=(m,f)=>new ii(m*.118,.285+f*a*.17,f*l*.17),c=o(-1,-1),h=o(1,1);this.pa.position.copy(c),this.pb.position.copy(h);for(let m in this.rest){let f=this.B[m];f.quaternion.copy(this.rest[m].q),f.position.copy(this.rest[m].p)}let d=Math.sin(this.ck*2)*.008*(t.pedal?1:0),u=Math.sin(this.ck)*(t.pedal?Qt(.008,.045,i):0),p=t.hop>0?t.hop*.16:t.air?.06:0;this.body.position.set(u*.6,Qt(1.008,1.1,i)-this.pel0.y+d-p-t.bump*.5,Qt(-.185,-.02,i)-this.pel0.z-p*.8),this.root.updateMatrixWorld(!0),this.pitchQ=this.pitch.getWorldQuaternion(new pt),this.inv=new pt;let g=Qt(.36,.62,i)+t.tuck*.26+p,_=Math.sin(this.t*2.2)*.008;this.rot("pelvis",ds,g*.55),this.rot("pelvis",yc.set(0,0,1),u*.9),this.rot("spine_01",ds,g*.2),this.rot("spine_02",ds,g*.3+_),this.rot("spine_03",ds,g*.3),this.rot("spine_02",Yu,-t.steer*.35-u*.8),this.rot("neck_01",ds,-g*.62-.02),this.rot("head",ds,-g*.55+.03),this.rot("head",Yu,ht(t.look-t.steer*1.1,-.9,.9)),this.rot("head",yc.set(0,0,1),-t.lean*.55);for(let[m,f,v]of[["l",1,h],["r",-1,c]]){let y=v.y-.285,b=ht(-.2+y*1.4*(t.pedal?1:.3),-.6,.3),w=v.clone().add(Ur.set(f*-.006,.092+.02*Math.max(0,y)*5,-.105));this.limb("thigh_"+m,"calf_"+m,"foot_"+m,w,new ii(f*.1,.25,1),this.len[m].g),this.world("foot_"+m,"foot_"+m,.12+b*.5,f*.06);let M=this.steer.localToWorld(new ii(f*.268,.352,-.062));this.pitch.worldToLocal(M),this.limb("upperarm_"+m,"lowerarm_"+m,"hand_"+m,M.add(Ur.set(f*.006,.032,-.062)),new ii(f*.85,-.65,-.35),this.len[m].a),this.rot("hand_"+m,ds,-.42)}}},Sc=class{constructor(e){this.w=e,Object.assign(this,{x:0,z:0,y:0,yaw:0,v:0,vy:0,steer:0,lean:0,pitch:0,air:!1,hop:0,bump:0,dist:0,stam:1,crash:0,safe:null,deck:!1,slope:0,kind:0,hit:0,tuck:0,look:0})}place(e,t,n,i){Object.assign(this,{x:e,z:t,yaw:n,v:0,vy:0,steer:0,lean:0,pitch:0,air:!1,hop:0,crash:0,deck:!1}),this.y=i??0;let r=this.floor(e,t,this.y+1);this.y=r.h,this.safe=[e,t,n,this.y]}floor(e,t,n){let i=-9,r=!1,a=0,l=null;this.w.decks.query(e,t,(h,d,u,p,g,_,m,f,v)=>{h<n+.75&&h>i&&(i=h,r=!0),h<n+.75&&h>n-1.4&&(!l||u>l[0])&&(l=[u,p,g,h])});let o=this.w.ground.kindAt(e,t),c=o===255?-2.4:o===0||o<0?0:.13;return c>i+.02&&!(r&&i>-.5&&o===255)&&(i=c,r=!1),{h:r?i+.02:i,deck:r,k:o,edge:l}}step(e,t){let n=this.w;if(this.crash>0){this.crash-=e,this.v=Ht(this.v,0,5,e),this.lean=Ht(this.lean,this.crashSide*1.35,7,e),this.x+=Math.sin(this.yaw)*this.v*e,this.z+=Math.cos(this.yaw)*this.v*e,this.crash<=0&&this.respawn();return}let i=t.sprint&&t.pedal>0&&this.stam>.02;this.stam=ht(this.stam+(i?-.1:.075)*e,0,1);let r=t.pedal*(i?1050:520),l=Math.min(r/Math.max(this.v,2.2)/88,3.6),o=9.81;l-=.0065*o+.0033*this.v*this.v*(this.tuck>.5?.8:1),l-=o*this.slope/Math.hypot(1,this.slope),this.kind===2&&(l-=.5),l-=t.brake*6.2,this.air&&(l=-.002*this.v*this.v),this.v=Math.max(this.v+l*e,0),this.v<.4&&t.brake>0&&t.pedal===0&&(this.v=-.9*t.brake),this.v<.05&&!t.pedal&&!t.brake&&(this.v=0),this.sprint=i;let c=(n.wet?5:6.6)*(this.kind===2?.7:1),h=Math.min(.62,Math.atan(1.07*c/Math.max(this.v*this.v,1)));this.steer=Ht(this.steer,t.steer*h*(this.air?.2:1),Qt(7,4.4,ht(this.v/14,0,1)),e);let d=-Math.abs(this.v)*Math.tan(this.steer)/1.07*Math.sign(this.v||1);this.yaw=on(this.yaw+d*e),this.lean=Ht(this.lean,Math.atan(this.v*-d/o)*.96,8,e),this.tuck=Ht(this.tuck,this.v>10?1:0,2,e);let u=this.x+Math.sin(this.yaw)*this.v*e,p=this.z+Math.cos(this.yaw)*this.v*e;this.dist+=Math.abs(this.v)*e,this.air||(t.jump?this.hop=Math.min(1,this.hop+e*2.6):this.hop>0&&(this.vy=1.7+2.5*this.hop,this.air=!0,this.hop=0,this.w.on?.("hop")));let g=0,_=0,m=0,f=.36,v=(R,I,N)=>{u+=R*N,p+=I*N;let U=-(Math.sin(this.yaw)*R+Math.cos(this.yaw)*I)*this.v;U>g&&(g=U,_=R,m=I)};if(!this.deck||this.y<2.5)for(let R of[.62,-.45]){let I=u+Math.sin(this.yaw)*R,N=p+Math.cos(this.yaw)*R;n.walls(I,N,f,v);for(let U=0;U<n.solid.length;U+=3){let k=I-n.solid[U],F=N-n.solid[U+1],V=f*.8+n.solid[U+2],z=k*k+F*F;if(z<V*V){let H=Math.sqrt(z)||.01;v(k/H,F/H,V-H)}}}for(let R of n.movers(u,p)){let I=u-R.x,N=p-R.z,U=Math.sin(R.yaw),k=Math.cos(R.yaw),F=I*U+N*k,V=I*k-N*U,z=R.hl+.5-Math.abs(F),H=R.hw+.32-Math.abs(V);Math.abs(R.y-this.y)<2&&z>0&&H>0&&(H<z?v(k*Math.sign(V),-U*Math.sign(V),H):v(U*Math.sign(F),k*Math.sign(F),z))}let y=this.floor(u,p,this.y);if(!y.deck&&y.k===255){let R=!1;for(let I of[.6,-.6,1.2,-1.2,1.57,-1.57]){let N=this.yaw+I,U=this.x+Math.sin(N)*.1,k=this.z+Math.cos(N)*.1,F=this.floor(U,k,this.y);if(F.deck||F.k!==255){u=U,p=k,y=F,R=!0;break}}R||(u=this.x,p=this.z,y=this.floor(u,p,this.y)),g=Math.max(g,this.v*.5),this.v*=.9}if(y.deck&&y.edge&&y.edge[0]<.5&&!this.air){let R=.5-y.edge[0],I=this.floor(u-y.edge[1]*.7,p-y.edge[2]*.7,this.y);if(!I.deck&&(y.h>.6||I.k===255)){u+=y.edge[1]*R,p+=y.edge[2]*R;let N=-(Math.sin(this.yaw)*y.edge[1]+Math.cos(this.yaw)*y.edge[2])*this.v;if(N>.3){let U=Math.sign(Math.sin(this.yaw)*y.edge[2]-Math.cos(this.yaw)*y.edge[1]);this.yaw+=-U*Math.min(.5,N*.06),this.v*=.985,this.hit=Math.max(this.hit,N*.3)}}}if(g>.2)if(this.hit=g,g>7.2)this.crash=1.5,this.crashSide=Math.sign(Math.sin(this.yaw)*m-Math.cos(this.yaw)*_)||1,n.on?.("crash");else{let R=Math.sin(this.yaw)*m-Math.cos(this.yaw)*_;this.yaw+=Math.sign(-R||1)*Math.min(.35,g*.05),this.v*=1-Math.min(.8,g*.1),g>1.4&&n.on?.("bump",g)}this.x=u,this.z=p;let b=.62,w=-.45,M=Math.sin(this.yaw),x=Math.cos(this.yaw),S=this.floor(u+M*b,p+x*b,this.y),C=this.floor(u+M*w,p+x*w,this.y),E=(S.h*-w+C.h*b)/(b-w);Math.abs(S.h-C.h)>.7&&(E=y.h);let P=Math.abs(S.h-C.h)>.7?0:Math.atan2(S.h-C.h,b-w);if(this.air)this.vy-=o*e,this.y+=this.vy*e,this.pitch=Ht(this.pitch,ht(this.vy*.06,-.25,.2),5,e),this.y<=E&&(this.air=!1,this.bump=Math.min(.22,-this.vy*.035),this.vy<-3&&this.w.on?.("land",-this.vy),this.y=E,this.vy=0);else{let R=E-this.y;R<-.45?(this.air=!0,this.vy=0):(R>.05&&this.v>2&&!y.deck&&(this.bump=Math.min(.12,R*.7),R>.09&&(this.v*=.965,n.on?.("kerb"))),this.y=Ht(this.y,E,R>0?26:20,e),Math.abs(this.y-E)<.002&&(this.y=E)),this.pitch=Ht(this.pitch,P,14,e),this.slope=Ht(this.slope,y.deck?Math.tan(P):0,8,e)}this.bump=Ht(this.bump,0,7,e),this.deck=y.deck,this.kind=y.deck?0:y.k,this.hit=Ht(this.hit,0,5,e),!this.air&&g<.1&&this.kind!==255&&this.v>1&&(this.st=(this.st||0)+e,this.st>2&&(this.st=0,this.safe=this.next||this.safe,this.next=[this.x,this.z,this.yaw,this.y]))}respawn(){let e=this.safe;this.place(e[0],e[1],e[2],e[3]),this.next=null}};async function qp(s){let[e,t]=await Promise.all([Wn("data/graph.bin",!0),Dr("data/names.json")]),n=new DataView(e),i=n.getUint32(0,!0),r=n.getUint32(4,!0),a=n.getUint32(8,!0),l=12,o=new Float32Array(i),c=new Float32Array(i),h=new Float32Array(i);for(let v=0;v<i;v++,l+=10)o[v]=n.getInt32(l,!0)/100+s.x0,c[v]=-(n.getInt32(l+4,!0)/100+s.y0),h[v]=n.getUint16(l+8,!0)/100;let d=[],u=Array.from({length:i},()=>[]);for(let v=0;v<r;v++){let y={nm:n.getUint16(l,!0),c:n.getUint8(l+2),one:n.getUint8(l+3),w:n.getUint8(l+5)/8,n:[],id:v},b=n.getUint8(l+4);l+=6;for(let w=0;w<b;w++,l+=4)y.n.push(n.getUint32(l,!0));d.push(y),y.n.forEach((w,M)=>u[w].push([v,M]))}let p=[];for(let v=0;v<a;v++,l+=8)p.push(n.getInt32(l,!0)/100+s.x0,-(n.getInt32(l+4,!0)/100+s.y0));let g=60,_=new Map;d.forEach((v,y)=>{for(let b=0;b<v.n.length-1;b++){let w=v.n[b],M=v.n[b+1];for(let x=Math.floor((Math.min(o[w],o[M])-12)/g);x<=Math.floor((Math.max(o[w],o[M])+12)/g);x++)for(let S=Math.floor((Math.min(c[w],c[M])-12)/g);S<=Math.floor((Math.max(c[w],c[M])+12)/g);S++){let C=x+"_"+S,E=_.get(C);E||_.set(C,E=[]),E.push(y,b)}}});let m=new Set;for(let v=0;v<p.length;v+=2)for(let y=-1;y<=1;y++)for(let b=-1;b<=1;b++)m.add(Math.round(p[v]/25+y)+"_"+Math.round(p[v+1]/25+b));let f={X:o,Z:c,H:h,ways:d,adj:u,names:t,sig:p,signal:v=>m.has(Math.round(o[v]/25)+"_"+Math.round(c[v]/25)),nearest(v,y,b=()=>!0,w=3,M=0){let x=null,S=1e9,C=Math.floor(v/g),E=Math.floor(y/g);for(let P=0;P<=w;P++){for(let R=C-P;R<=C+P;R++)for(let I=E-P;I<=E+P;I++){if(Math.max(Math.abs(R-C),Math.abs(I-E))!==P)continue;let N=_.get(R+"_"+I);if(N)for(let U=0;U<N.length;U+=2){let k=d[N[U]];if(!b(k))continue;let F=k.n[N[U+1]],V=k.n[N[U+1]+1],z=o[V]-o[F],H=c[V]-c[F],J=Math.max(0,Math.min(1,((v-o[F])*z+(y-c[F])*H)/(z*z+H*H||1))),te=h[F]+(h[V]-h[F])*J,ce=Math.hypot(v-o[F]-z*J,y-c[F]-H*J)+Math.abs(te-M)*2;ce<S&&(S=ce,x={w:k,k:N[U+1],t:J,d:ce,x:o[F]+z*J,z:c[F]+H*J,h:te,yaw:Math.atan2(z,H)})}}if(x&&S<P*g)break}return x},route(v){let y=x=>x.c>=2&&x.c<=13&&x.c!==12||x.c===12,b=x=>[9,9,1.05,1.1,1,1.1,.95,1,.95,1,1.25,1,1.5,.95,6][x.c],w=v.map(([x,S])=>{let C=f.nearest(x,S,E=>E.c>=2&&E.c<=11,6);return C.w.n[C.k+(C.t>.5?1:0)]}),M=[];for(let x=0;x<w.length-1;x++){let S=w[x],C=w[x+1],E=new Map([[S,0]]),P=new Map,R=[[0,S]],I=z=>Math.hypot(o[z]-o[C],c[z]-c[C])*.9,N=z=>{R.push(z);let H=R.length-1;for(;H;){let J=H-1>>1;if(R[J][0]<=R[H][0])break;[R[J],R[H]]=[R[H],R[J]],H=J}},U=()=>{let z=R[0],H=R.pop();if(R.length){R[0]=H;let J=0;for(;;){let te=J*2+1;if(te>=R.length||(te+1<R.length&&R[te+1][0]<R[te][0]&&te++,R[J][0]<=R[te][0]))break;[R[te],R[J]]=[R[J],R[te]],J=te}}return z},k=0;for(;R.length&&k++<9e4;){let[z,H]=U();if(H===C)break;let J=E.get(H);if(!(z>J+I(H)+.01))for(let[te,ce]of u[H]){let K=d[te];if(!(!y(K)||K.c<2))for(let ae of[ce-1,ce+1]){if(ae<0||ae>=K.n.length)continue;let re=K.n[ae],ye=J+Math.hypot(o[re]-o[H],c[re]-c[H])*b(K)*(K.one&&ae<ce?1.15:1);ye<(E.get(re)??1e12)&&(E.set(re,ye),P.set(re,H),N([ye+I(re),re]))}}}let F=[],V=C;for(;V!==void 0&&V!==S;)F.push(V),V=P.get(V);if(V===void 0){console.warn("no route",x);continue}F.push(S),F.reverse(),M.push(...M.length?F.slice(1):F)}return M.map(x=>[o[x],h[x],c[x]])}};return f}var Yp=(s,e)=>{let t=Math.abs(Math.cos(s))>.707,n=(e+(t?0:22))%44;return n<18?0:n<21?1:2};var Kp=[[.78,.78,.77],[.78,.78,.77],[.03,.03,.035],[.04,.04,.045],[.36,.38,.4],[.52,.53,.55],[.05,.12,.26],[.3,.03,.03],[.02,.36,.36],[.8,.52,.04],[.44,.52,.47]],bc=class{constructor(e,t,n,i){this.g=n,this.q=i,this.cars=[],this.r=Math.random;let r={};this.pools={};let a=l=>r[l.name]||=(()=>{let o=l.name;if(o==="carpaint")return ft(new $t({color:16777215,roughness:.42,metalness:.25,clearcoat:1,clearcoatRoughness:.05}),h=>{h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position;`),h.fragmentShader=h.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
varying vec3 vO;`).replace("#include <color_fragment>",`#include <color_fragment>
float e=fwidth(vO.z)+fwidth(vO.y);float ln=0.;if(abs(vO.x)>.6&&vO.y<1.12&&vO.y>.30&&vO.y<2.)for(int i=0;i<3;i++){float c=-.98+float(i)*1.02;ln=max(ln,1.-smoothstep(.006,.008+e,abs(vO.z+c*-1.)));}float hd=(1.-smoothstep(.015,.018+e,abs(vO.y-.86)))*step(.6,abs(vO.x))*step(abs(fract((vO.z-.70)/1.02)-.5),.09);diffuseColor.rgb*=1.-.8*ln-.35*hd;diffuseColor.rgb*=.80+.20*smoothstep(.25,.7,vO.y);`)},"paint");if(o==="carglass")return ft(new _t({color:461066,roughness:.04,metalness:0}),null,"cg");l.roughness=o==="rim"?.3:l.roughness;let c=o==="headlight"?"vec3(7.,6.6,5.8)*(.10+.9*uNight)":o==="taillight"?"vec3(5.,.10,.05)*(.06+.5*uNight)":o==="bussign"?"vec3(3.,1.1,.15)*(.3+.5*uNight)*step(.35,h21(floor(gWP.xy*24.)))":null;return ft(l,c&&(h=>{h.fragmentShader=h.fragmentShader.replace("#include <emissivemap_fragment>",`totalEmissiveRadiance+=${c};`)}),"cr"+o)})();for(let l of["sedan","suv","van","bus"])this.pools[l]=[l,l+"_lo"].map((o,c)=>new qi(e,qu(t,o).map(([h,d])=>[h,a(d)]),c?90:14,!0,!0));for(let l of Object.values(this.pools).flat())l.ms.forEach(o=>o.layers.enable(0));this.t=0}spawn(e,t,n,i,r){let a=this.g;for(let l=0;l<12;l++){let o=this.r()*6.283,c=r+this.r()*260,h=e+Math.cos(o)*c,d=t+Math.sin(o)*c,u=a.nearest(h,d,f=>f.c<=8,1,this.r()<.2?9:0);if(!u||u.d>40||u.w.w<5.5||u.w.c===8&&this.r()<.55||r<100&&Math.hypot(u.x-e,u.z-t)<45)continue;let p=u.w.one||this.r()<.5?1:-1,g=this.r()<.52?"sedan":this.r()<.55?"suv":this.r()<.7?"van":"bus",_={w:u.w,k:u.k,dir:p,s:0,type:g,v:6,x:u.x,z:u.z,y:u.h,yaw:0,hl:{sedan:2.38,suv:2.32,van:2.55,bus:5.8}[g],hw:g==="bus"?1.25:.95,col:g==="bus"?[[.75,.78,.78],[.1,.3,.55],[.55,.08,.08]][this.r()*3|0]:Kp[this.r()*Kp.length|0],lane:this.r(),cruise:{0:17,1:11,2:13.5,4:12}[u.w.c]||8.5,lx:0};_.cruise*=.8+this.r()*.35,g==="bus"&&u.w.c>6&&(_.type="sedan",_.hl=2.38,_.hw=.95),_.from=u.w.n[p>0?u.k:u.k+1],_.to=u.w.n[p>0?u.k+1:u.k];let m=Math.hypot(a.X[_.to]-a.X[_.from],a.Z[_.to]-a.Z[_.from]);if(_.s=Math.hypot(u.x-a.X[_.from],u.z-a.Z[_.from])/(m||1)*m,this.pos(_,1),!this.cars.some(f=>Math.hypot(f.x-_.x,f.z-_.z)<12)){this.cars.push(_);return}}}off(e){let t=e.w,n=t.c===2||t.c===4?2.6:.4,i=t.one?t.w-n-.6:t.w/2-n-.3,r=Math.max(1,Math.round(i/3.3)),a=Math.min(r-1,Math.floor(e.lane*r)),l=i/r;return t.one?t.w/2-.3-l*(a+.5):-l*(a+.5)-.1}pos(e,t){let n=this.g,i=n.X[e.from],r=n.Z[e.from],a=n.X[e.to],l=n.Z[e.to],o=Math.hypot(a-i,l-r)||1,c=(a-i)/o,h=(l-r)/o,d=ht(e.s/o,0,1),u=this.off(e),p=i+c*e.s+h*u,g=r+h*e.s-c*u,_=t>=1?1:1-Math.exp(-t*Math.max(2.2,e.v*.55)),m=e.x,f=e.z;e.x=Qt(e.x,p,_),e.z=Qt(e.z,g,_),e.y=Qt(e.y,n.H[e.from]+(n.H[e.to]-n.H[e.from])*d,_);let v=Math.atan2(c,h);e.yaw=t>=1?v:on(e.yaw+on(v-e.yaw)*(1-Math.exp(-t*Math.min(6,.4+e.v*.5)))),e.L=o}next(e){let t=this.g,n=[],i=Math.atan2(t.X[e.to]-t.X[e.from],t.Z[e.to]-t.Z[e.from]);for(let[l,o]of t.adj[e.to]){let c=t.ways[l];if(!(c.c>8||c.w<5))for(let h of[o+1,o-1]){if(h<0||h>=c.n.length||c.one&&h<o||c.n[h]===e.from)continue;let d=c.n[h],u=Math.abs(on(Math.atan2(t.X[d]-t.X[e.to],t.Z[d]-t.Z[e.to])-i));u>2.3||n.push([c,d,u,(c===e.w?4:1)*(u<.4?3:1)*(c.c<=6?1.6:.7)])}}if(!n.length)return!1;let r=this.r()*n.reduce((l,o)=>l+o[3],0),a=n[0];for(a of n)if((r-=a[3])<=0)break;return e.from=e.to,e.to=a[1],e.w=a[0],e.turn=a[2],!0}update(e,t,n,i){let r=this.q.cars,a=this.g;if(this.t+=e,this.cars.length<r)for(let l=0;l<(this.boot?1:40);l++)this.spawn(t.x,t.z,0,0,this.boot?170:40);this.boot=1;for(let l=this.cars.length-1;l>=0;l--){let o=this.cars[l];if(Math.hypot(o.x-t.x,o.z-t.z)>470){this.cars.splice(l,1);continue}let h=o.cruise,d=Math.sin(o.yaw),u=Math.cos(o.yaw),p=(f,v,y,b,w)=>{let M=f-o.x,x=v-o.z,S=M*d+x*u,C=Math.abs(M*u-x*d);if(S>0&&S<34&&C<o.hw+1.15&&Math.abs(w-o.y)<3){let E=S-y-o.hl-1.6;h=Math.min(h,E<.4?0:Math.min(o.cruise,b+E*.55))}};for(let f of this.cars)f!==o&&Math.abs(f.x-o.x)<40&&Math.abs(f.z-o.z)<40&&Math.abs(on(f.yaw-o.yaw))<1.2&&p(f.x,f.z,f.hl,f.v,f.y);if(p(t.x,t.z,.9,Math.max(0,t.v*Math.cos(on(t.yaw-o.yaw))),t.y),Math.abs(t.z-o.z)+Math.abs(t.x-o.x)<30){let f=t.x+Math.sin(t.yaw)*t.v*.8,v=t.z+Math.cos(t.yaw)*t.v*.8;p(f,v,.9,0,t.y)}let g=o.L-o.s;if(a.signal(o.to)&&a.adj[o.to].length>1&&g<38){let f=Yp(o.yaw,i),v=12;f>0&&g>v-5&&!(f===1&&g<16)&&(h=Math.min(h,Math.max(0,(g-v)*.6)))}g<14&&this.g.adj[o.to].length>2&&(h=Math.min(h,6.5));let _=h<o.v?-Math.min(7,(o.v-h)*2.6):Math.min(2,(h-o.v)*.9);o.v=Math.max(0,o.v+_*e),o.brk=_<-.7||o.v<.3,o.s+=o.v*e;let m=0;for(;o.s>=o.L&&m++<6;){if(o.s-=o.L,!this.next(o)){o.s=1e9;break}o.L=Math.hypot(a.X[o.to]-a.X[o.from],a.Z[o.to]-a.Z[o.from])||.1}if(o.s>1e8){this.cars.splice(l,1);continue}this.pos(o,e)}for(let l in this.pools)this.pools[l].forEach(o=>o.begin());this.lights=[];for(let l of this.cars){let o=Math.hypot(l.x-n.x,l.z-n.z),c=this.pools[l.type][o<42?0:1],h=c.add(l.x,l.y+(l.y>.3?.02:0),l.z,l.yaw,1);h>=0&&c.ms.forEach(d=>{d.material.isMeshPhysicalMaterial&&d.instanceColor.array.set(l.col,h*3)}),l.y<1.5&&o<170&&this.lights.push(l)}for(let l in this.pools)this.pools[l].forEach(o=>o.end())}},Ty=`
uniform highp sampler2D tP; uniform sampler2D tN; attribute vec2 anim;
vec3 vatP,vatN; void vat(){float F=24.; float f=fract(anim.x)*F; int a=int(f),b=(a+1)%24; float t=fract(f); vatP=mix(texelFetch(tP,ivec2(gl_VertexID,a),0).xyz,texelFetch(tP,ivec2(gl_VertexID,b),0).xyz,t); vatN=normalize(mix(texelFetch(tN,ivec2(gl_VertexID,a),0).xyz,texelFetch(tN,ivec2(gl_VertexID,b),0).xyz,t)*2.-1.);}`,Wa=class{static async load(e){return Promise.all([...Array(6)].map(async(t,n)=>{let i=await Wn(`assets/ped${n}.bin`,!0),r=new DataView(i),a=r.getUint32(0,!0),l=r.getUint32(4,!0),o=r.getUint32(8,!0),c=12,h=new Int16Array(i,c,a*o*3);c+=a*o*6;let d=new Int8Array(i,c,a*o*3);c+=a*o*3,c+=(4-c%4)%4;let u=new Float32Array(i,c,a*2);c+=a*8;let p=new Uint16Array(i,c,l),g=new Float32Array(a*o*4),_=new Uint8Array(a*o*4);for(let m=0;m<a*o;m++)for(let f=0;f<3;f++)g[m*4+f]=h[m*3+f]/15e3,_[m*4+f]=d[m*3+f]+127;return{nv:a,P:g,N:_,uv:u,ix:p,F:o,map:e["ped"+n]}}))}constructor(e,t,n,i){this.g=n,this.q=i,this.list=[],this.kinds=t.map((r,a)=>{let l=new ot;l.setAttribute("position",new We(new Float32Array(r.nv*3),3)),l.setAttribute("normal",new We(new Float32Array(r.nv*3).fill(.5),3)),l.setAttribute("uv",new We(r.uv,2)),l.setIndex(new We(r.ix,1));let o=new dn(new Float32Array(48),2);o.setUsage(Ba),l.setAttribute("anim",o);let c=new Qn(r.P,r.nv,r.F,sn,nn),h=new Qn(r.N,r.nv,r.F);c.needsUpdate=h.needsUpdate=!0;let d=_=>{_.uniforms.tP={value:c},_.uniforms.tN={value:h},_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
`+Ty).replace("void main() {",`void main() {
vat();`).replace("#include <beginnormal_vertex>","vec3 objectNormal=vatN;").replace("#include <begin_vertex>","vec3 transformed=vatP;")},u=ft(new _t({map:r.map,roughness:.82,alphaTest:.4,side:Ct}),d,"ped"),p=new qi(e,[[l,u]],24,!0),g=new vr;return g.onBeforeCompile=d,g.customProgramCacheKey=()=>"pedd",p.ms[0].customDepthMaterial=g,{P:p,an:o}})}update(e,t,n,i){let r=this.g;this.f=(this.f|0)+1;let a=0;for(;this.list.length<this.q.peds&&a++<(this.boot?2:220);){let l=Math.random()*6.283,o=(this.boot?55:8)+Math.random()*75,c=r.nearest(t.x+Math.cos(l)*o,t.z+Math.sin(l)*o,u=>u.c>=2&&u.c<=12&&u.c!==10,1);if(!c||c.d>35||c.h>.5)continue;let h=Math.random()<.5?1:-1,d=Math.random()<.5?1:-1;if(c.w.c<11){let u=d*(c.w.w/2+2.4),p=i.kindAt(c.x+Math.cos(c.yaw)*u,c.z-Math.sin(c.yaw)*u);if(p<=0||p===255)continue}else if(i.kindAt(c.x,c.z)<=0)continue;this.list.push({w:c.w,k:c.k,t:c.t,dir:h,sd:d,of:Math.random(),kind:Math.random()*6|0,ph:Math.random(),v:1.05+Math.random()*.5,x:c.x,z:c.z,yaw:0,sc:.98+Math.random()*.1,first:1})}this.boot=1,this.kinds.forEach(l=>l.P.begin());for(let l=this.list.length-1;l>=0;l--){let o=this.list[l];if(Math.hypot(o.x-t.x,o.z-t.z)>150){this.list.splice(l,1);continue}if(o.w.c<11&&!o.first&&(this.f+l)%24===0&&i.kindAt(o.x,o.z)===0&&(o.bad=(o.bad|0)+1)>1){this.list.splice(l,1);continue}let c=o.w,h=c.n[o.k],d=c.n[o.k+1],u=r.X[d]-r.X[h],p=r.Z[d]-r.Z[h],g=Math.hypot(u,p)||1;o.t+=o.dir*o.v*e/g,o.t>1?o.k+2<c.n.length?(o.k++,o.t=0):(o.dir=-1,o.t=1):o.t<0&&(o.k>0?(o.k--,o.t=1):(o.dir=1,o.t=0));let _=c.c>=11?(o.of-.5)*c.w*.8:o.sd*(c.w/2+1.75+o.of*1.3),m=r.X[h]+u*o.t+p/g*_,f=r.Z[h]+p*o.t-u/g*_,v=o.first?1:1-Math.exp(-e*1.6),y=Qt(o.x,m,v),b=Qt(o.z,f,v),w=y-t.x,M=b-t.z,x=Math.hypot(w,M);x<1.5&&(y+=w/(x||1)*(1.5-x)*.4,b+=M/(x||1)*(1.5-x)*.4);let S=Math.atan2(u*o.dir,p*o.dir);o.yaw=o.first?S:on(o.yaw+on(S-o.yaw)*(1-Math.exp(-e*4))),o.first=0,o.x=y,o.z=b,o.ph+=e*o.v*.72;let C=this.kinds[o.kind],E=C.P.add(y,(c.c>=11,.13),b,o.yaw,o.sc*[1.05,1.13,1.06,1.08,1.02,1.12][o.kind]);E>=0&&(C.an.array[E*2]=o.ph)}this.kinds.forEach(l=>{l.P.end(),l.an.needsUpdate=!0})}};var wc=class{constructor(){this.vol=.8}start(){if(this.c){this.c.resume();return}let e=this.c=new(window.AudioContext||window.webkitAudioContext);this.out=e.createGain(),this.out.gain.value=this.vol;let t=e.createDynamicsCompressor();this.out.connect(t).connect(e.destination);let n=e.sampleRate*4,i=e.createBuffer(2,n,e.sampleRate);for(let a=0;a<2;a++){let l=i.getChannelData(a),o=0;for(let c=0;c<n;c++){let h=Math.random()*2-1;o=o*.985+h*.06,l[c]=h*.35+o}for(let c=0;c<4e3;c++)l[c]=l[c]*c/4e3+l[n-4e3+c]*(1-c/4e3)}this.nb=i;let r=(a,l,o)=>{let c=e.createBufferSource();c.buffer=i,c.loop=!0,c.loopEnd=3.9;let h=e.createBiquadFilter();h.type=a,h.frequency.value=l,h.Q.value=o;let d=e.createGain();return d.gain.value=0,c.connect(h).connect(d).connect(this.out),c.start(0,Math.random()*3),{b:h,g:d.gain}};this.wind=r("bandpass",420,.5),this.tyre=r("bandpass",900,.7),this.city=r("lowpass",210,.3),this.wet=r("highpass",3200,.4),this.rain=r("bandpass",5200,.3),this.car=r("bandpass",320,.5),this.tk=0,this.chirp=3}click(e,t,n,i="square",r=0,a){let l=this.c,o=l.createOscillator(),c=l.createGain(),h=l.currentTime;o.type=i,o.frequency.setValueAtTime(e,h),a&&o.frequency.exponentialRampToValueAtTime(a,h+t),c.gain.setValueAtTime(n,h),c.gain.exponentialRampToValueAtTime(1e-4,h+t);let d=l.createStereoPanner();d.pan.value=r,o.connect(c).connect(d).connect(this.out),o.start(),o.stop(h+t)}thud(e,t=160){if(!this.c)return;let n=this.c,i=n.createBufferSource(),r=n.createBiquadFilter(),a=n.createGain(),l=n.currentTime;i.buffer=this.nb,r.type="lowpass",r.frequency.value=t*3,a.gain.setValueAtTime(e,l),a.gain.exponentialRampToValueAtTime(.001,l+.22),i.connect(r).connect(a).connect(this.out),i.start(0,Math.random()*3,.25),this.click(t,.14,e*.5,"sine",0,45)}bell(){if(this.c)for(let[e,t]of[[0,1],[.16,.8]])setTimeout(()=>{for(let[n,i]of[[2350,.1],[3920,.05],[5610,.03]])this.click(n,.9,i*t,"sine")},e*1e3)}ev(e,t=1){e==="kerb"&&this.thud(.3,130),e==="land"&&this.thud(ht(t*.09,.1,.6),95),e==="bump"&&this.thud(ht(t*.1,.1,.6),140),e==="crash"&&(this.thud(.9,80),setTimeout(()=>this.thud(.5,220),130)),e==="hop"&&this.thud(.12,260),e==="gate"&&(this.click(880,.35,.09,"sine"),setTimeout(()=>this.click(1320,.5,.09,"sine"),90)),e==="done"&&[660,880,1100,1320].forEach((n,i)=>setTimeout(()=>this.click(n,.8,.09,"sine"),i*130))}update(e,t){if(!this.c)return;let n=Math.abs(t.v),i=(a,l)=>a.setTargetAtTime(l,this.c.currentTime,.08),r=t.live?1:0;if(i(this.wind.g,r*ht((n-3)/16,0,1)**1.6*.55),this.wind.b.frequency.value=300+n*42,i(this.tyre.g,r*(t.air?0:ht(n/14,0,1)*(t.kind===1||t.kind===4?.16:.085))),this.tyre.b.frequency.value=420+n*70,i(this.city.g,t.night?.16:.2),i(this.wet.g,r*(t.night&&!t.air?ht(n/12,0,1)*.055:0)),i(this.rain.g,t.night?.018:0),i(this.car.g,ht(1-t.near/26,0,1)*.5*ht(t.nearV/9,.12,1)),this.car.b.frequency.value=240+t.nearV*30,r&&!t.pedal&&n>1.2&&!t.air&&(this.tk-=e*n*2.1,this.tk<=0&&(this.tk=1,this.click(3100+Math.random()*500,.012,.022))),!t.night&&(this.chirp-=e,this.chirp<0)){this.chirp=1.5+Math.random()*6;let a=Math.random()*1.6-.8,l=3300+Math.random()*1700,o=1+Math.random()*4|0;for(let c=0;c<o;c++)setTimeout(()=>this.c&&this.click(l,.07,.013,"sine",a,l*1.35),c*110)}}set(e){this.vol=e,this.out&&(this.out.gain.value=e)}};var $p={en:{ride:"Ride",routes:"Timed rides",map:"Map",settings:"Settings",controls:"Controls",back:"Back",sunrise:"Sunrise",night:"Rainy night",start:"Start point",loading:["Laying out the streets","Raising forty thousand buildings","Planting the plane trees","Letting the light in"],first:"The first visit downloads about 40 MB",resume:"Resume",quit:"Main menu",restart:"Restart",paused:"Paused",graphics:"Graphics",q:["Low","Medium","High","Ultra"],volume:"Sound",fov:"Field of view",shake:"Camera shake",lang:"Language",labels:"Street names",on:"On",off:"Off",auto:"Auto resolution",pedal:"Pedal",brake:"Brake, then reverse",steer:"Steer",sprint:"Sprint",hop:"Hold, let go to hop",look:"Look around",cam:"Change camera",bell:"Ring the bell",reset:"Back to the last safe spot",time:"Switch sunrise and night",mapk:"Open the map",pause:"Pause",hint1:"to pedal",hint2:"to steer",mapHint:"Click any street to ride there",best:"Best",done:"Ride complete",newBest:"New best time",again:"Ride again",free:"Keep riding",credit:"Map data \xA9 OpenStreetMap contributors",touch:"Drag to look",gate:"Checkpoint",from:"Start here"},zh:{ride:"\u5F00\u59CB\u9A91\u884C",routes:"\u8BA1\u65F6\u8DEF\u7EBF",map:"\u5730\u56FE",settings:"\u8BBE\u7F6E",controls:"\u64CD\u4F5C",back:"\u8FD4\u56DE",sunrise:"\u65E5\u51FA",night:"\u96E8\u591C",start:"\u51FA\u53D1\u5730\u70B9",loading:["\u94FA\u5F00\u8857\u9053","\u7ACB\u8D77\u56DB\u4E07\u680B\u697C","\u79CD\u4E0B\u68A7\u6850","\u7B49\u7B2C\u4E00\u7F15\u5149"],first:"\u9996\u6B21\u8FDB\u5165\u7EA6\u9700\u4E0B\u8F7D 40 MB",resume:"\u7EE7\u7EED",quit:"\u4E3B\u83DC\u5355",restart:"\u91CD\u65B0\u5F00\u59CB",paused:"\u5DF2\u6682\u505C",graphics:"\u753B\u8D28",q:["\u4F4E","\u4E2D","\u9AD8","\u6781\u9AD8"],volume:"\u97F3\u91CF",fov:"\u89C6\u91CE",shake:"\u955C\u5934\u6643\u52A8",lang:"\u8BED\u8A00",labels:"\u8857\u9053\u540D\u79F0",on:"\u5F00",off:"\u5173",auto:"\u81EA\u52A8\u5206\u8FA8\u7387",pedal:"\u8E29\u8E0F",brake:"\u5239\u8F66\uFF0C\u505C\u4E0B\u540E\u5012\u9000",steer:"\u8F6C\u5411",sprint:"\u51B2\u523A",hop:"\u6309\u4F4F\uFF0C\u677E\u5F00\u8D77\u8DF3",look:"\u73AF\u987E",cam:"\u5207\u6362\u89C6\u89D2",bell:"\u6309\u94C3",reset:"\u56DE\u5230\u4E0A\u4E00\u4E2A\u5B89\u5168\u70B9",time:"\u5207\u6362\u65E5\u51FA\u4E0E\u96E8\u591C",mapk:"\u6253\u5F00\u5730\u56FE",pause:"\u6682\u505C",hint1:"\u8E29\u8E0F",hint2:"\u8F6C\u5411",mapHint:"\u70B9\u51FB\u4EFB\u610F\u8857\u9053\u5373\u53EF\u524D\u5F80",best:"\u6700\u4F73",done:"\u9A91\u884C\u5B8C\u6210",newBest:"\u65B0\u7EAA\u5F55",again:"\u518D\u9A91\u4E00\u6B21",free:"\u81EA\u7531\u9A91\u884C",credit:"\u5730\u56FE\u6570\u636E \xA9 OpenStreetMap \u8D21\u732E\u8005",touch:"\u62D6\u52A8\u73AF\u987E",gate:"\u68C0\u67E5\u70B9",from:"\u4ECE\u8FD9\u91CC\u51FA\u53D1"}},Xa=[{id:"bund",en:"The Bund",zh:"\u5916\u6EE9",p:[121.48655,31.2385],h:5},{id:"lujiazui",en:"Lujiazui",zh:"\u9646\u5BB6\u5634",p:[121.505,31.2372],h:300},{id:"nanjing",en:"Nanjing Road",zh:"\u5357\u4EAC\u8DEF\u6B65\u884C\u8857",p:[121.482,31.2401],h:75},{id:"wukang",en:"Wukang Road",zh:"\u6B66\u5EB7\u8DEF",p:[121.4361,31.2115],h:190},{id:"square",en:"People's Square",zh:"\u4EBA\u6C11\u5E7F\u573A",p:[121.4705,31.23],h:80},{id:"creek",en:"Suzhou Creek",zh:"\u82CF\u5DDE\u6CB3",p:[121.4777,31.2437],h:80},{id:"yuyuan",en:"Yu Garden",zh:"\u8C6B\u56ED",p:[121.491,31.2274],h:280},{id:"jingan",en:"Jing'an Temple",zh:"\u9759\u5B89\u5BFA",p:[121.4449,31.2268],h:60},{id:"hengshan",en:"Hengshan Road",zh:"\u8861\u5C71\u8DEF",p:[121.4373,31.2001],h:40}],qa=[{id:"bund",en:"Bund Dawn Run",zh:"\u5916\u6EE9\u6668\u9A91",d:{en:"Down the waterfront, over Garden Bridge and along the creek",zh:"\u6CBF\u6C5F\u800C\u884C\uFF0C\u8FC7\u5916\u767D\u6E21\u6865\uFF0C\u6CBF\u82CF\u5DDE\u6CB3\u897F\u53BB"},p:[[121.4884,31.2338],[121.48655,31.2385],[121.4859,31.2453],[121.4777,31.2437],[121.4719,31.2437]]},{id:"plane",en:"Plane Tree Loop",zh:"\u68A7\u6850\u73AF\u7EBF",d:{en:"Wukang, Anfu, Changle and Hengshan roads under the leaves",zh:"\u6B66\u5EB7\u8DEF\u3001\u5B89\u798F\u8DEF\u3001\u957F\u4E50\u8DEF\u3001\u8861\u5C71\u8DEF\uFF0C\u4E00\u8DEF\u6D53\u836B"},p:[[121.4345,31.2052],[121.4362,31.213],[121.448,31.2165],[121.456,31.214],[121.45,31.2075],[121.4405,31.2035]]},{id:"cross",en:"East to West",zh:"\u4E1C\u897F\u7A7F\u57CE",d:{en:"From Nanjing Road across town to Jing'an and Zhongshan Park",zh:"\u5357\u4EAC\u8DEF\u51FA\u53D1\uFF0C\u7ECF\u9759\u5B89\u76F4\u5230\u4E2D\u5C71\u516C\u56ED"},p:[[121.4839,31.2406],[121.4722,31.2337],[121.4623,31.2328],[121.4449,31.2268],[121.4382,31.2251],[121.426,31.2205]]},{id:"pudong",en:"Under the Towers",zh:"\u9AD8\u697C\u4E4B\u4E0B",d:{en:"Century Avenue, Lujiazui and the Pudong riverside",zh:"\u4E16\u7EAA\u5927\u9053\u3001\u9646\u5BB6\u5634\u4E0E\u6EE8\u6C5F"},p:[[121.522,31.229],[121.508,31.236],[121.499,31.24],[121.503,31.245],[121.512,31.247]]}];var kt=s=>document.querySelector(s),Fn=new URLSearchParams(location.search),Lc=Fn.has("touch")||matchMedia("(pointer:coarse)").matches;Lc&&document.body.classList.add("tch");var ja={get(s,e){try{return JSON.parse(localStorage.getItem("shr."+s))??e}catch{return e}},set(s,e){try{localStorage.setItem("shr."+s,JSON.stringify(e))}catch{}}},Ay=[{pr:.8,msaa:0,ao:!1,sh:1024,treeFar:330,tree0:14,tree1:48,cars:18,peds:14,mirror:.25,R:750},{pr:1,msaa:2,ao:!0,sh:1536,treeFar:480,tree0:24,tree1:70,cars:28,peds:26,mirror:.4,R:950},{pr:1.25,msaa:4,ao:!0,sh:2048,treeFar:640,tree0:36,tree1:90,cars:40,peds:44,mirror:.5,R:1150},{pr:2,msaa:4,ao:!0,sh:3072,treeFar:800,tree0:52,tree1:125,cars:56,peds:70,mirror:.7,R:1250}],Ve=ja.get("opt",{q:Lc?0:2,vol:.8,fov:64,shake:!0,lang:(navigator.language||"").startsWith("zh")?"zh":"en",labels:!0,auto:!0,mode:"day",place:"bund"});Fn.has("q")&&(Ve.q=+Fn.get("q"));Fn.has("mode")&&(Ve.mode=Fn.get("mode"));Fn.has("place")&&(Ve.place=Fn.get("place"));Fn.has("lang")&&(Ve.lang=Fn.get("lang"));var Zi=Ay[Ve.q],Ee=s=>$p[Ve.lang][s],Ji=()=>ja.set("opt",Ve),tm=0,Fr=(s,e)=>{tm=s,kt("#lb").style.width=s*100+"%",e!==void 0&&(kt("#lm").textContent=Ee("loading")[e])},ks=kt("#c"),It=new nc({canvas:ks,antialias:!1,powerPreference:"high-performance",stencil:!1});It.toneMapping=Gn;It.shadowMap.enabled=!0;It.shadowMap.type=Ps;It.autoClear=!0;It.info.autoReset=!1;var Xt=new Oi;Xt.fog=new aa(0,1,2);var wt=new Ot(Ve.fov,1,.12,14e3);wt.layers.enable(1);Xt.add(wt);var Z={mode:"load",time:0,camMode:0,orbit:0,orbitP:0,lastLook:-9,shake:0,fov:Ve.fov,fade:0,scale:1},Ic={solid:[],on:null,wet:!1},Ei=new wc;Ei.vol=Ve.vol;var $i={};async function Yi(s,e,t={}){let n=await uc(e),i=new Bt(n);return i.flipY=!1,i.wrapS=i.wrapT=t.clamp?yn:jn,i.colorSpace=t.srgb?Rt:Vn,i.anisotropy=t.an??8,i.generateMipmaps=!t.nomip,i.minFilter=t.nomip?vt:Sn,i.needsUpdate=!0,$i[s]=i}async function Tc(s,e,t,n){let i=Zi.pr<1?512:1024,r=new Uint8Array(i*i*4*e),a=new OffscreenCanvas(i,i),l=a.getContext("2d",{willReadFrequently:!0});await Promise.all([...Array(e)].map(async(c,h)=>{let d=await uc(`assets/tex/${s}${h}_${t}.webp`);l.drawImage(d,0,0,i,i),r.set(l.getImageData(0,0,i,i).data,i*i*4*h),d.close()}));let o=new Es(r,i,i,e);return o.format=sn,o.colorSpace=n?Rt:Vn,o.wrapS=o.wrapT=jn,o.minFilter=Sn,o.magFilter=vt,o.generateMipmaps=!0,o.anisotropy=8,o.needsUpdate=!0,o}var Ey=new rc,Ac=s=>Ey.loadAsync(Dp(s)),$e,Ai,wn,Qa,ps,nm,Pc,ed,eo,Nc,kr,ue,ms,to,Br,Rc,Dc;async function Ry(){Fr(.03,0),kt("#lf").textContent=Ee("first"),$e=await Dr("data/meta.json");let s=new Worker(lc+"cityworker.js?v="+cc),e=new Promise((P,R)=>{s.onmessage=I=>{P(I.data),s.terminate()},s.onerror=R});s.postMessage({url:lc+"data/buildings.bin?v="+cc,meta:$e});let t=[],n=(P,R)=>(t.push(P.then(I=>(Fr(Math.min(.9,tm+R)),I))),P),i=[n(Tc("g",8,"c",!0),.06),n(Tc("g",8,"n",!1),.06),n(Tc("w",12,"c",!0),.06),n(Tc("w",12,"n",!1),.06),n(qp($e),.06),n(Wn("data/strips.bin",!0),.02),n(Ac("assets/rider.glb"),.06),n(Ac("assets/bike.glb"),.03),n(Ac("assets/cars.glb"),.05),n(Ac("assets/props.glb"),.05)];n(Yi("vis","data/sky.webp",{nomip:!0,clamp:!0,an:1}),.03),n(Yi("sign","assets/tex/signs.webp",{an:8}),.02),n(Yi("sky_day","assets/sky_day.webp",{nomip:!0,an:1}),.02),n(Yi("sky_night","assets/sky_night.webp",{nomip:!0,an:1}),.01),n(Yi("vsign","assets/tex/vsigns.webp",{srgb:!0,clamp:!0}),.01),n(Yi("bark","assets/tex/bark_c.webp",{srgb:!0}),.01),n(Yi("leafPlane","assets/tex/leaf_plane.webp",{srgb:!0}),.01),n(Yi("leafCamphor","assets/tex/leaf_camphor.webp",{srgb:!0}),.01);for(let P=0;P<6;P++)n(Yi("ped"+P,`assets/ped${P}.webp`,{srgb:!0}),.005);let r=n(uc("assets/map.webp"),.02),[a,l,o,c,h,d,u,p,g,_]=await Promise.all(i);await Promise.all(t),Ai=h,Br=await r;for(let P of["sky_day","sky_night"])$i[P].wrapT=yn;$i.vis.flipY=!1,Qe.tVis.value=$i.vis,Qe.uVis.value.set($e.x0,-$e.y1,1/($e.x1-$e.x0),1/($e.y1-$e.y0)),Fr(.7,1);let m=await e,f=Fp(o,c,$i.sign);for(let P of m.chunks){let R=new ot;R.setAttribute("position",new We(P.p,3)),R.setAttribute("normal",new We(P.n,4,!0)),R.setAttribute("aWall",new We(P.w,4)),R.setAttribute("aSt",new We(P.s,4)),R.setIndex(new We(P.i,1)),R.computeBoundingSphere();let I=new ct(R,f);I.castShadow=I.receiveShadow=!0,I.matrixAutoUpdate=!1,Xt.add(I)}Dc=m,Rc=new Map;for(let P=0;P<m.shops.length;P+=6){let R=Math.floor(m.shops[P]/80)+"_"+Math.floor(m.shops[P+1]/80),I=Rc.get(R);I||Rc.set(R,I=[]),I.push(P)}let v=Op(a,l),y=Bp();wn=new dc(Xt,$e,v,y),wn.R=Zi.R,Qa=kp(d,$e,v,y,Xt),Xp(Xt,$e,f,m.lm);let b=new ct(new os($e.x1-$e.x0,$e.y1-$e.y0),zp());b.rotation.x=-Math.PI/2,b.position.set(($e.x0+$e.x1)/2,-2.4,-($e.y0+$e.y1)/2),b.layers.set(1),b.receiveShadow=!0,Xt.add(b);let w=($e.x0+$e.x1)/2,M=-($e.y0+$e.y1)/2,x=$e.x1-$e.x0,S=$e.y1-$e.y0,C=ft(new _t({color:4868422,roughness:1}));for(let[P,R,I,N]of[[3e4,12e3,w,M-S/2-6e3],[3e4,12e3,w,M+S/2+6e3],[12e3,S,w-x/2-6e3,M],[12e3,S,w+x/2+6e3,M]]){let U=new ct(new os(P,R),C);U.rotation.x=-Math.PI/2,U.position.set(I,-.05,N),U.layers.set(1),Xt.add(U)}Fr(.8,2);let E=await Vp($i);_.scene.traverse(P=>{if(!P.isMesh)return;let R=P.material;if(R.userData.l)return;R.userData.l=1,R.envMapIntensity=1;let I=R.name,N={sigred:2,sigamber:1,siggreen:0}[I];N!==void 0?(R.color.multiplyScalar(.12),ft(R,U=>{U.vertexShader=U.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;varying float vOn;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float ns=step(.707,abs(instanceMatrix[0].z));float cy=mod(uTime+(1.-ns)*22.,44.);float ph=cy<18.?0.:cy<21.?1.:2.;vOn=1.-step(.5,abs(ph-`+N.toFixed(1)+"));"),U.fragmentShader=U.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
varying float vOn;`).replace("#include <emissivemap_fragment>",`totalEmissiveRadiance+=vec3(${[[".05,1.,.42"],["1.,.55,.05"],["1.,.07,.03"]][N]})*vOn*(5.+5.*uNight);`)},"sg"+N)):I==="lampglass"?ft(R,U=>{U.fragmentShader=U.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=vec3(1.,.74,.44)*14.*uNight;")},"lg"):I==="paint"?(R.color.setRGB(1,1,1),ft(R,U=>{U.vertexShader=U.vertexShader.replace("#include <common>",`#include <common>
varying float vH;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vH=fract(sin(dot(floor(instanceMatrix[3].xz/9.),vec2(12.98,78.23)))*43758.5);`),U.fragmentShader=U.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
varying float vH;`).replace("#include <color_fragment>","diffuseColor.rgb=vH<.4?vec3(.02,.22,.52):vH<.75?vec3(.78,.50,.02):vec3(.02,.48,.42);")},"sb")):ft(R)}),ps=new fc(Xt,E,_.scene,Zi),ps.signs=new mc(Xt,$i.vsign,m.shops),nm=new pc,ms=new bc(Xt,g.scene,Ai,Zi),to=new Wa(Xt,await Wa.load($i),Ai,Zi),Fr(.92,3),ed=new gc(Xt,[13,75,420],Zi.sh),Pc=await Wp(It,$i),Xt.add(Pc.dome),eo=new xc(It,Zi),Nc=new vc(Zi),kr=new Mc(Xt,u,p),Object.assign(Ic,{decks:Qa,ground:wn,walls:Cy,movers:(P,R)=>ms.cars.filter(I=>Math.abs(I.x-P)<9&&Math.abs(I.z-R)<9),on:(P,R)=>{Ei.ev(P,R),P==="crash"&&(Z.shake=1),(P==="bump"||P==="land")&&(Z.shake=Math.max(Z.shake,ht((R||2)*.08,0,.6)))}}),ue=new Sc(Ic),no(),io(Ve.mode),so(Ve.place),addEventListener("resize",no),await td(),Fr(1),document.body.className=document.body.className.replace("boot",""),kt("#load").classList.add("gone"),setTimeout(()=>kt("#load").remove(),1500),wi(),Z.fade=1,Ju=performance.now(),Fn.has("play")&&ro(),om()}var td=async()=>{let s=performance.now();for(wn.update(ue.x,ue.z);wn.pending(ue.x,ue.z,420)&&performance.now()-s<25e3;)wn.update(ue.x,ue.z),await new Promise(e=>setTimeout(e,40));ue.place(ue.x,ue.z,ue.yaw,Z.py),ps.update(wn,ue.x,ue.z,ue.yaw,Qa,!0)};function Cy(s,e,t,n){let i=Dc,r=Math.floor((s-i.X0)/i.GS),a=Math.floor((e-i.Z0)/i.GS);if(r<0||a<0||r>=i.gx||a>=i.gz)return;let l=r+a*i.gx,o=i.seg;for(let c=i.start[l];c<i.start[l+1];c++){let h=i.idx[c],d=o[h+2]-o[h],u=o[h+3]-o[h+1],p=ht(((s-o[h])*d+(e-o[h+1])*u)/(d*d+u*u||1),0,1),g=s-o[h]-d*p,_=e-o[h+1]-u*p,m=Math.hypot(g,_);if(m<t){let f=Math.hypot(d,u)||1,v=-u/f,y=d/f;g*v+_*y<0&&m>.001?n(v,y,t+m>.8?.8:t+m):m>.001?n(g/m,_/m,t-m):n(v,y,t)}}}function Iy(s,e,t,n){let i=Dc,r=i.seg,a=1,l=Math.ceil(Math.hypot(t-s,n-e)/6)+1,o=new Set;for(let c=0;c<=l;c++){let h=Qt(s,t,c/l),d=Qt(e,n,c/l),u=Math.floor((h-i.X0)/i.GS)+Math.floor((d-i.Z0)/i.GS)*i.gx;if(!(o.has(u)||u<0||u>=i.gx*i.gz)){o.add(u);for(let p=i.start[u];p<i.start[u+1];p++){let g=i.idx[p],_=r[g],m=r[g+1],f=r[g+2]-_,v=r[g+3]-m,y=t-s,b=n-e,w=y*v-b*f;if(Math.abs(w)<1e-6)continue;let M=((_-s)*v-(m-e)*f)/w,x=((_-s)*b-(m-e)*y)/w;M>0&&M<a&&x>=0&&x<=1&&(a=M)}}}return a}function no(){let s=innerWidth,e=innerHeight;wt.aspect=s/e,wt.updateProjectionMatrix(),It.setPixelRatio(1);let t=Math.min(devicePixelRatio||1,Zi.pr)*Z.scale,n=Math.max(320,Math.round(s*t)),i=Math.max(200,Math.round(e*t));It.setSize(n,i,!1),eo.size(n,i),Nc.size(n,i)}var im;function io(s){im=Pc.apply(s,Xt,ed.lights,It),Ve.mode=s,Ji(),Ic.wet=s==="night",It.shadowMap.enabled=!0,Z.force=3,Np()}var Uc=(s,e)=>[(s-$e.lon0)*$e.kx,-(e-$e.lat0)*$e.ky];function Fc(s,e,t,n=11){let i=Ai.nearest(s,e,c=>c.c>=2&&c.c<=n,6);if(!i)return;let r=i.yaw;t!==void 0&&Math.abs(on(r-t))>Math.PI/2&&(r=on(r+Math.PI));let a=i.w.c>=9?0:(i.w.one,i.w.w/2-1.6),l=-Math.cos(r),o=Math.sin(r);Z.py=i.h,ue.place(i.x+l*a,i.z+o*a,r,i.h),Z.orbit=0,Z.camSnap=!0,Z.force=3,ps.last[0]=1e9,ms.cars.length=0,ms.boot=0,to.list.length=0,to.boot=0}function so(s){let e=Xa.find(i=>i.id===s)||Xa[0];Ve.place=e.id;let[t,n]=Uc(...e.p);Fc(t,n,Math.PI-e.h*Math.PI/180)}var ri=async s=>{Z.fadeT=0,await new Promise(e=>setTimeout(e,330)),s(),wn.update(ue.x,ue.z),await td(),Z.fadeT=1},bn={},bi={pedal:0,brake:0,steer:0,sprint:!1,jump:!1},fs={},Ki=(s,...e)=>e.includes(s.code);addEventListener("keydown",s=>{s.repeat&&!Ki(s,"Space")||(bn[s.code]=1,Z.mode==="play"?(Ki(s,"Escape","KeyP")&&Hr(),Ki(s,"KeyC")&&(Z.camMode=(Z.camMode+1)%4,Z.camSnap=!0),Ki(s,"KeyB")&&Ei.bell(),Ki(s,"KeyR")&&(ue.respawn(),Z.camSnap=!0),Ki(s,"KeyT")&&ri(()=>io(Ve.mode==="day"?"night":"day")),Ki(s,"KeyM")&&sd("play"),Ki(s,"Space","ArrowUp","ArrowDown")&&s.preventDefault()):Ki(s,"Escape")&&(Z.mode==="pause"?Ti():Z.back&&Z.back()))});addEventListener("keyup",s=>{bn[s.code]=0});addEventListener("blur",()=>{for(let s in bn)bn[s]=0;Z.mode==="play"&&!Fn.has("play")&&Hr()});var ji=null;ks.addEventListener("pointerdown",s=>{Z.mode==="play"&&(ji=[s.clientX,s.clientY,s.pointerId],ks.setPointerCapture(s.pointerId))});ks.addEventListener("pointermove",s=>{ji&&ji[2]===s.pointerId&&(Z.orbit=on(Z.orbit-(s.clientX-ji[0])*.005),Z.orbitP=ht(Z.orbitP+(s.clientY-ji[1])*.003,-.35,.9),ji[0]=s.clientX,ji[1]=s.clientY,Z.lastLook=Z.time)});var sm=()=>{ji=null};ks.addEventListener("pointerup",sm);ks.addEventListener("pointercancel",sm);{let s=kt("#tl"),e=null;s.addEventListener("pointerdown",t=>{e=t.clientX,s.setPointerCapture(t.pointerId)}),s.addEventListener("pointermove",t=>{e!==null&&(fs.steer=ht((t.clientX-e)/64,-1,1))});for(let t of["pointerup","pointercancel"])s.addEventListener(t,()=>{e=null,fs.steer=0});document.querySelectorAll("#tr button").forEach(t=>{t.addEventListener("pointerdown",n=>{n.preventDefault(),fs[t.dataset.k]=1});for(let n of["pointerup","pointercancel","pointerleave"])t.addEventListener(n,()=>{fs[t.dataset.k]=0})}),kt("#tp").addEventListener("click",()=>Hr())}var Zp=[];function Py(){let s=[...navigator.getGamepads?.()||[]].find(Boolean),e=s?.axes||[],t=i=>s?.buttons[i]?.value||0,n=Math.abs(e[0]||0)>.12?e[0]:0;if(bi.pedal=Math.max(bn.KeyW||bn.ArrowUp?1:0,t(7),fs.pedal||0),bi.brake=Math.max(bn.KeyS||bn.ArrowDown?1:0,t(6),fs.brake||0),bi.steer=ht((bn.KeyD||bn.ArrowRight?1:0)-(bn.KeyA||bn.ArrowLeft?1:0)+n+(fs.steer||0),-1,1),bi.sprint=!!(bn.ShiftLeft||bn.ShiftRight||t(1)>.5),bi.jump=!!(bn.Space||t(0)>.5||fs.jump),s){(Math.abs(e[2]||0)>.15||Math.abs(e[3]||0)>.15)&&(Z.orbit=on(Z.orbit-e[2]*.05),Z.orbitP=ht(Z.orbitP+e[3]*.03,-.35,.9),Z.lastLook=Z.time);let i=r=>t(r)>.5&&!Zp[r];i(9)&&(Z.mode==="play"?Hr():Z.mode==="pause"&&Ti()),i(3)&&(Z.camMode=(Z.camMode+1)%4,Z.camSnap=!0),i(2)&&Ei.bell(),i(8)&&(ue.respawn(),Z.camSnap=!0),Zp=s.buttons.map(r=>r.value>.5)}Fn.has("auto")&&(bi.pedal=1)}var zr=kt("#ui"),Qi=s=>{document.body.classList.remove("menu","panel","play"),s&&document.body.classList.add(...s.split(" "))},Vs=(s,e={})=>{zr.innerHTML=s,zr.scrollTop=0,zr.querySelectorAll("[data-a]").forEach(n=>n.addEventListener("click",()=>e[n.dataset.a](n.dataset.v,n)));let t=zr.querySelector(".go,.back");t&&!Lc&&t.focus({preventScroll:!0})},Vr=s=>s[Ve.lang],Cc=s=>`${Math.floor(s/60)}:${(s%60).toFixed(1).padStart(4,"0")}`;function wi(){Z.mode="menu",Z.back=null,id(),Qi("menu"),Z.camMode=0,Vs(`<div class="home"><h1>SHANGHAI RIDE</h1><h2>\u9A91\u884C\u4E0A\u6D77</h2><div class="pick seg">${["day","night"].map(s=>`<button data-a="mode" data-v="${s}" class="${Ve.mode===s?"on":""}">${Ee(s==="day"?"sunrise":"night")}</button>`).join("")}</div><div class="places seg" role="group" aria-label="${Ee("start")}">${Xa.map(s=>`<button data-a="place" data-v="${s.id}" class="${Ve.place===s.id?"on":""}">${Vr(s)}</button>`).join("")}</div><nav><button class="go" data-a="ride">${Ee("ride")}</button><button data-a="routes">${Ee("routes")}</button><button data-a="map">${Ee("map")}</button><button data-a="settings">${Ee("settings")}</button><button data-a="controls">${Ee("controls")}</button></nav></div><div class="cred">${Ee("credit")}</div>`,{ride:ro,routes:()=>Ly(wi),map:()=>sd("menu"),settings:()=>nd(wi),controls:()=>rm(wi),mode:s=>s!==Ve.mode&&ri(()=>{io(s),wi()}),place:s=>ri(()=>{so(s),Ji(),wi()})})}function ro(){Ei.start(),Ei.set(Ve.vol),Z.mode="play",Qi("play"),zr.innerHTML="",ks.focus(),Z.orbit=0,Z.orbitP=0,Z.camSnap=Fn.has("play"),Z.hinted||(Z.hinted=1,Ny(Lc?Ee("touch"):`<kbd>W</kbd> ${Ee("hint1")} &nbsp; <kbd>A</kbd><kbd>D</kbd> ${Ee("hint2")}`,7))}function Ti(){Z.mode="play",Qi("play"),zr.innerHTML=""}function Hr(){Z.mode="pause",Z.back=Ti,Qi("menu panel"),Vs(`<div class="home"><h3 style="font-size:46px;margin-bottom:22px">${Ee("paused")}</h3><nav><button class="go" data-a="go">${Ee("resume")}</button>${yt?`<button data-a="re">${Ee("restart")}</button>`:""}<button data-a="map">${Ee("map")}</button><button data-a="tm">${Ee(Ve.mode==="day"?"night":"sunrise")}</button><button data-a="set">${Ee("settings")}</button><button data-a="ctl">${Ee("controls")}</button><button data-a="quit">${Ee("quit")}</button></nav></div>`,{go:Ti,re:()=>{let s=yt.r;Ti(),ri(()=>Oc(s))},map:()=>sd("play"),tm:()=>{Ti(),ri(()=>io(Ve.mode==="day"?"night":"day"))},set:()=>nd(Hr),ctl:()=>rm(Hr),quit:()=>{ri(()=>{so(Ve.place),wi()})}})}function rm(s){Z.mode="panel",Z.back=s,Qi("menu panel");let e=(t,n)=>`<div><span>${t.map(i=>`<kbd>${i}</kbd>`).join("")}</span><span>${n}</span></div>`;Vs(`<div class="panel_"><h3>${Ee("controls")}</h3><div class="keys">${e(["W","\u2191"],Ee("pedal"))}${e(["S","\u2193"],Ee("brake"))}${e(["A","D"],Ee("steer"))}${e(["Shift"],Ee("sprint"))}${e(["Space"],Ee("hop"))}${e(["Mouse"],Ee("look"))}${e(["C"],Ee("cam"))}${e(["B"],Ee("bell"))}${e(["M"],Ee("mapk"))}${e(["T"],Ee("time"))}${e(["R"],Ee("reset"))}${e(["Esc"],Ee("pause"))}</div><button class="back" data-a="b">${Ee("back")}</button></div>`,{b:s})}function nd(s){Z.mode="panel",Z.back=s,Qi("menu panel");let e=(r,a,l)=>`<span class="seg">${a.map(([o,c])=>`<button data-a="${r}" data-v="${o}" class="${String(l)===String(o)?"on":""}">${c}</button>`).join("")}</span>`,t=(r,a)=>`<div class="row"><span>${r}</span>${a}</div>`,n=()=>nd(s),i=[[!0,Ee("on")],[!1,Ee("off")]];Vs(`<div class="panel_"><h3>${Ee("settings")}</h3>${t(Ee("graphics"),e("q",Ee("q").map((r,a)=>[a,r]),Ve.q))}${t(Ee("auto"),e("auto",i,Ve.auto))}${t(Ee("volume"),`<input type="range" id="sv" min="0" max="1" step=".05" value="${Ve.vol}" aria-label="${Ee("volume")}">`)}${t(Ee("fov"),`<input type="range" id="sf" min="50" max="90" step="1" value="${Ve.fov}" aria-label="${Ee("fov")}">`)}${t(Ee("shake"),e("shake",i,Ve.shake))}${t(Ee("labels"),e("labels",i,Ve.labels))}${t(Ee("lang"),e("lang",[["en","English"],["zh","\u4E2D\u6587"]],Ve.lang))}<button class="back" data-a="b">${Ee("back")}</button></div>`,{b:s,q:r=>{+r!==Ve.q&&(Ve.q=+r,Ji(),location.reload())},auto:r=>{Ve.auto=r==="true",Ve.auto||(Z.scale=1,no()),Ji(),n()},shake:r=>{Ve.shake=r==="true",Ji(),n()},labels:r=>{Ve.labels=r==="true",Ji(),n()},lang:r=>{Ve.lang=r,document.documentElement.lang=r,Ji(),n()}}),kt("#sv").oninput=r=>{Ve.vol=+r.target.value,Ei.set(Ve.vol),Ji()},kt("#sf").oninput=r=>{Ve.fov=+r.target.value,Ji()}}function Ly(s){Z.mode="panel",Z.back=s,Qi("menu panel"),qa.forEach(t=>{if(!t.km){let n=Ai.route(t.p.map(r=>Uc(...r))),i=0;for(let r=1;r<n.length;r++)i+=Math.hypot(n[r][0]-n[r-1][0],n[r][2]-n[r-1][2]);t.path=n,t.km=i/1e3}});let e=ja.get("best",{});Vs(`<div class="panel_"><h3>${Ee("routes")}</h3><div class="rt">${qa.map((t,n)=>`<button data-a="go" data-v="${n}"><b>${Vr(t)}</b><span>${Vr(t.d)}</span><em>${t.km.toFixed(1)} km${e[t.id]?`<br>${Ee("best")} ${Cc(e[t.id])}`:""}</em></button>`).join("")}</div><button class="back" data-a="b">${Ee("back")}</button></div>`,{b:s,go:t=>ri(()=>{Oc(qa[t]),ro()})})}var Jp,jp;function Ny(s,e){let t=kt("#hint");t.innerHTML=s,t.classList.add("on"),clearTimeout(Jp),Jp=setTimeout(()=>t.classList.remove("on"),e*1e3)}function Dy(s,e=1.6){let t=kt("#toast");t.textContent=s,t.classList.add("on"),clearTimeout(jp),jp=setTimeout(()=>t.classList.remove("on"),e*1e3)}var yt=null,zs=new Kt;{let s=new tn({transparent:!0,depthWrite:!1,side:Ct,blending:Ea,uniforms:{uTime:Qe.uTime},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform float uTime;void main(){float a=pow(1.-u.y,2.2)*(.75+.25*sin(u.x*80.+uTime*2.));gl_FragColor=vec4(vec3(1.,.55,.18)*a*1.1,1.);}"});zs.add(new ct(new fn(6,6,7,48,1,!0).translate(0,3.5,0),s)),zs.children[0].layers.set(1),zs.visible=!1,Xt.add(zs)}function Oc(s){s.path||(s.path=Ai.route(s.p.map(a=>Uc(...a))));let e=s.path,t=[],n=0;for(let a=1;a<e.length;a++)n+=Math.hypot(e[a][0]-e[a-1][0],e[a][2]-e[a-1][2]),n>330&&a<e.length-3&&(t.push(e[a]),n=0);t.push(e[e.length-1]),yt={r:s,path:e,cp:t,i:0,t:0,on:!1};let i=1;for(;i<e.length-1&&Math.hypot(e[i][0]-e[0][0],e[i][2]-e[0][2])<6;)i++;let r=Math.atan2(e[i][0]-e[0][0],e[i][2]-e[0][2]);Fc(Qt(e[0][0],e[i][0],.5),Qt(e[0][2],e[i][2],.5),r),ue.yaw=r,am(),Dy(Vr(s),2.6)}function am(){let s=yt.cp[yt.i];zs.visible=!0,zs.position.set(s[0],s[1],s[2])}function id(){yt=null,zs.visible=!1,kt("#timer").innerHTML=""}function Uy(s){if(!yt)return;!yt.on&&ue.v>.5&&(yt.on=!0),yt.on&&(yt.t+=s);let e=yt.cp[yt.i],t=Math.hypot(e[0]-ue.x,e[2]-ue.z);if(kt("#timer").innerHTML=`${Cc(yt.t)}<small>${yt.i+1} / ${yt.cp.length} \xB7 ${t>950?(t/1e3).toFixed(1)+" km":Math.round(t/10)*10+" m"}</small>`,t<11)if(yt.i++,yt.i>=yt.cp.length){Ei.ev("done");let n=ja.get("best",{}),i=yt.t,r=yt.r,a=!n[r.id]||i<n[r.id];a&&(n[r.id]=i,ja.set("best",n));let l=n[r.id];id(),Z.mode="panel",Z.back=Ti,Qi("menu panel"),Vs(`<div class="home"><h3 style="font-size:46px">${Ee("done")}</h3><p style="font-size:30px;margin:8px 0 22px;font-variant-numeric:tabular-nums">${Cc(i)} <span style="font-size:19px;opacity:.85">${a?Ee("newBest"):Ee("best")+" "+Cc(l)}</span></p><nav><button class="go" data-a="a">${Ee("again")}</button><button data-a="f">${Ee("free")}</button><button data-a="q">${Ee("quit")}</button></nav></div>`,{a:()=>{Ti(),ri(()=>Oc(r))},f:Ti,q:()=>ri(()=>{so(Ve.place),wi()})})}else Ei.ev("gate"),am()}function sd(s){let e=Z.mode;Z.mode="map",Qi("panel menu");let t=()=>s==="play"?Ti():wi();Z.back=t,Vs(`<canvas id="big"></canvas><div class="mtop"><b>${Ee("mapHint")}</b><button data-a="b">${Ee("back")}</button></div><div class="cred">${Ee("credit")}</div>`,{b:t});let n=kt("#big"),i=n.getContext("2d"),r=Math.min(2,devicePixelRatio||1),a=n.width=innerWidth*r,l=n.height=innerHeight*r,o=Math.max(l/Br.height,.62*r),c=(ue.x-$e.x0)/3,h=(ue.z+$e.y1)/3,d=()=>{i.fillStyle="#1a1d22",i.fillRect(0,0,a,l),i.imageSmoothingQuality="high",i.drawImage(Br,a/2-c*o,l/2-h*o,Br.width*o,Br.height*o);let _=f=>a/2+((f-$e.x0)/3-c)*o,m=f=>l/2+((f+$e.y1)/3-h)*o;yt&&(i.strokeStyle="#ffa647",i.lineWidth=4*r,i.lineJoin="round",i.beginPath(),yt.path.forEach((f,v)=>v?i.lineTo(_(f[0]),m(f[2])):i.moveTo(_(f[0]),m(f[2]))),i.stroke()),i.font=`600 ${15*r}px UI,"PingFang SC","Microsoft YaHei",sans-serif`;for(let f of Xa){let[v,y]=Uc(...f.p);i.fillStyle="#ffc27a",i.beginPath(),i.arc(_(v),m(y),4.5*r,0,7),i.fill(),i.lineWidth=4*r,i.strokeStyle="rgba(16,14,12,.85)",i.strokeText(Vr(f),_(v)+9*r,m(y)+5*r),i.fillStyle="#fff6e6",i.fillText(Vr(f),_(v)+9*r,m(y)+5*r)}i.save(),i.translate(_(ue.x),m(ue.z)),i.rotate(Math.PI-ue.yaw),i.fillStyle="#ff5a2c",i.strokeStyle="#fff",i.lineWidth=2*r,i.beginPath(),i.moveTo(0,-12*r),i.lineTo(8*r,9*r),i.lineTo(0,4*r),i.lineTo(-8*r,9*r),i.closePath(),i.fill(),i.stroke(),i.restore()};d();let u=null,p=0,g=new Map;n.onpointerdown=_=>{g.set(_.pointerId,[_.clientX,_.clientY]),u=[_.clientX,_.clientY],g.size===1&&(p=0),n.setPointerCapture(_.pointerId)},n.onpointermove=_=>{if(!g.has(_.pointerId))return;let m=g.get(_.pointerId),f=[_.clientX,_.clientY];if(g.size===2){let v=[...g.keys()].find(M=>M!==_.pointerId),y=g.get(v),b=Math.hypot(m[0]-y[0],m[1]-y[1]),w=Math.hypot(f[0]-y[0],f[1]-y[1]);o=ht(o*w/(b||1),.2,7*r),p=99}else c-=(f[0]-m[0])*r/o,h-=(f[1]-m[1])*r/o,p+=Math.abs(f[0]-m[0])+Math.abs(f[1]-m[1]);g.set(_.pointerId,f),d()},n.onpointerup=_=>{if(g.delete(_.pointerId),p<6){let m=(_.clientX*r-a/2)/o+c,f=(_.clientY*r-l/2)/o+h;ri(()=>{id(),Fc(m*3+$e.x0,f*3-$e.y1),ro()})}},n.onwheel=_=>{let m=Math.exp(-_.deltaY*.0013),f=(_.clientX*r-a/2)/o,v=(_.clientY*r-l/2)/o,y=ht(o*m,.2,7*r);c+=f-f*o/y,h+=v-v*o/y,o=y,d()}}var Fy=kt("#mini").getContext("2d");function Oy(){let s=Fy,e=360,t=3.1;s.save(),s.clearRect(0,0,e,e),s.beginPath(),s.arc(e/2,e/2,e/2,0,7),s.clip(),s.fillStyle="#1a1d22",s.fillRect(0,0,e,e),s.translate(e/2,e/2+40),s.rotate(ue.yaw-Math.PI),s.scale(t,t);let n=(ue.x-$e.x0)/3,i=(ue.z+$e.y1)/3,r=88;s.drawImage(Br,n-r,i-r,r*2,r*2,-r,-r,r*2,r*2),yt&&(s.strokeStyle="#ffa647",s.lineWidth=2.6,s.lineJoin="round",s.beginPath(),yt.path.forEach((a,l)=>{let o=(a[0]-ue.x)/3,c=(a[2]-ue.z)/3;l?s.lineTo(o,c):s.moveTo(o,c)}),s.stroke()),s.restore(),s.save(),s.translate(e/2,e/2+40),s.fillStyle="#ff5a2c",s.strokeStyle="#fff",s.lineWidth=3,s.beginPath(),s.moveTo(0,-17),s.lineTo(11,12),s.lineTo(0,6),s.lineTo(-11,12),s.closePath(),s.fill(),s.stroke(),s.restore()}var $u=0,Qp="";function By(s){if($u-=s,$u>0)return;$u=.35;let e=kt("#street");if(!Ve.labels){e.style.opacity=0;return}let t=Ai.nearest(ue.x,ue.z,i=>Ai.names[i.nm][0],1,ue.y),n=t&&t.d<22?Ai.names[t.w.nm]:null;n&&n[0]!==Qp&&(Qp=n[0],e.children[0].textContent=n[0],e.children[1].textContent=n[1]),e.style.opacity=n?1:0}var Zu=new B,Ec=new B,si=new B,Ya=new B,Ka=0,Or=4;function zy(s){let e=ue,t=Z.camSnap;Z.camSnap=!1;let n=Z.mode!=="play"&&Z.mode!=="pause"&&!Z.ride,i=Ve.fov;if(n||Z.mode==="menu"){let a=e.yaw+Math.PI-.38+Math.sin(Z.time*.07)*.14;si.set(e.x+Math.sin(a)*4.3,e.y+1.35,e.z+Math.cos(a)*4.3);let l=wt.aspect,o=l>1.1?1.5:0;Ya.set(e.x+Math.sin(e.yaw)*2+Math.cos(a)*o,e.y+1.45+(l<1?-1.1:0),e.z+Math.cos(e.yaw)*2-Math.sin(a)*o),Ka=e.yaw,i=50}else{Z.time-Z.lastLook>2.2&&!ji&&e.v>1.2&&(Z.orbit=Ht(Z.orbit,0,2.4,s),Z.orbitP=Ht(Z.orbitP,0,2.4,s)),Ka=t?e.yaw:on(Ka+on(e.yaw-Ka)*(1-Math.exp(-s*(2.6+Math.min(e.v,12)*.28))));let a=ht(e.v/15,0,1);if(Z.camMode===3){let l=e.yaw+Z.orbit,o=1.6;kr.B.head.getWorldPosition(si),si.y+=.13,si.x+=Math.sin(e.yaw)*.05,si.z+=Math.cos(e.yaw)*.05,Ya.set(si.x+Math.sin(l)*6,si.y-1.75-Z.orbitP*6+e.pitch*4,si.z+Math.cos(l)*6),i+=14}else{let[l,o,c]=[[3.9,1.72,1.32],[2.5,1.55,1.38],[7.2,3.3,1.2]][Z.camMode],h=Ka+Math.PI+Z.orbit,d=l+a*.55,u=d*Iy(e.x,e.z,e.x+Math.sin(h)*(d+.4),e.z+Math.cos(h)*(d+.4));u=Math.max(.9,Math.min(d,u-.25)),e.y>3&&(u=d),Or=t||u<Or?u:Ht(Or,u,3,s);let p=Z.orbitP;si.set(e.x+Math.sin(h)*Or*Math.cos(p),e.y+o+Math.sin(p)*Or,e.z+Math.cos(h)*Or*Math.cos(p));let g=2.6+a*3;Ya.set(e.x+Math.sin(h+Math.PI)*g,e.y+c+.02*g-p*.5,e.z+Math.cos(h+Math.PI)*g),i+=a*a*13+(e.sprint?3:0)}}let r=Z.camMode===3&&!n?1:1-Math.exp(-s*(n?3:16));if(t?(Zu.copy(si),Ec.copy(Ya)):(Zu.lerp(si,r),Ec.lerp(Ya,r)),wt.position.copy(Zu),Ve.shake&&!n){let a=Z.shake*.1+ht(e.v/18,0,1)**2*.006+e.bump*.1;wt.position.x+=(Math.sin(Z.time*47)+Math.sin(Z.time*31))*.5*a,wt.position.y+=Math.sin(Z.time*53)*a}Z.shake=Ht(Z.shake,0,5,s),wt.up.set(0,1,0),Z.free&&(wt.position.set(...Z.free[0]),Ec.set(...Z.free[1])),wt.lookAt(Ec),n||wt.rotateZ(-e.lean*(Z.camMode===3?.35:.1)),Z.fov=t?i:Ht(Z.fov,i,4,s),Math.abs(wt.fov-Z.fov)>.01&&(wt.fov=Z.fov,wt.updateProjectionMatrix()),wt.updateMatrixWorld()}function ky(s){if(!Qe.uNight.value)return;let e=ps.lamps,t=Qe.uLocal.value.x,n=Qe.uLocal.value.y;for(let a=0;a<e.length;a+=4){let l=e[a+3];e[a+1]>1.5||s(e[a]+Math.sin(l)*2.4,e[a+2]+Math.cos(l)*2.4,14.5,0,3.3,2.2,1.22,0)}let i=Math.floor(ue.x/80),r=Math.floor(ue.z/80);for(let a=-2;a<=2;a++)for(let l=-2;l<=2;l++){let o=Rc.get(i+a+"_"+(r+l));if(o)for(let c of o){let h=Dc.shops,u=h[c+5]*37%100/100,p=u<.55?[1.5,.92,.5]:u<.75?[1.1,1.15,1.2]:u<.85?[1.5,.28,.34]:u<.93?[.3,.75,1.4]:[.35,1.3,.75],g=1.15;s(h[c],h[c+1],h[c+4],Math.atan2(h[c+2],h[c+3]),p[0]*g,p[1]*g,p[2]*g,1)}}for(let a of ms.lights){let l=Math.sin(a.yaw),o=Math.cos(a.yaw);s(a.x+l*a.hl,a.z+o*a.hl,0,a.yaw,2.6,2.4,2.1,2);let c=a.brk?1.5:.5;s(a.x-l*(a.hl+.8),a.z-o*(a.hl+.8),3.4,0,c,c*.05,c*.03,0)}s(ue.x+Math.sin(ue.yaw)*.4,ue.z+Math.cos(ue.yaw)*.4,0,ue.yaw-ue.steer*.5,1.7,1.6,1.4,2)}var Ju=0,Ja=16,$a=0,Gs=0,Za=!1,Gr=new B,em=new B;function ju(s){Z.time+=s,Qe.uTime.value=Z.time,Py();let e=Z.mode==="play";if(e){let r=s;for(;r>0;){let a=Math.min(r,.011111111111111112);ue.step(a,bi),r-=a}Uy(s)}else Z.mode==="menu"&&(ue.v=0);kr.pose(s,{x:ue.x,y:ue.y,z:ue.z,yaw:ue.yaw,v:e?ue.v:0,lean:ue.lean,steer:ue.steer,pitch:ue.pitch,pedal:e&&bi.pedal>.05&&!ue.crash&&!ue.air,sprint:ue.sprint,air:ue.air,hop:ue.hop,bump:ue.bump,tuck:ue.tuck,look:Z.mode==="menu"?.25*Math.sin(Z.time*.3):ht(Z.orbit,-1,1)*.3}),kr.root.visible=!0,Z.mode!=="pause"&&(ms.update(s,ue,wt.position,Z.time),to.update(s,ue,wt.position,wn)),zy(s);let t=kr.B.head;Z.camMode===3&&e?t.scale.setScalar(.001):t.scale.setScalar(1),Gs%6===0&&wn.update(ue.x,ue.z),wt.getWorldDirection(Gr),ps.update(wn,ue.x,ue.z,Math.atan2(Gr.x,Gr.z),Qa),Ic.solid=ps.solid||[],(e||Z.mode==="menu")&&(Gs%3===0&&e&&(Oy(),kt("#spd b").textContent=Math.round(Math.abs(ue.v)*3.6),kt("#spd u").style.width=ue.stam*100+"%"),e&&By(s));let n=1e9,i=0;for(let r of ms.cars){let a=Math.hypot(r.x-ue.x,r.z-ue.z);a<n&&(n=a,i=r.v)}Ei.update(s,{v:ue.v,air:ue.air,kind:ue.kind,pedal:bi.pedal>.05,live:e,night:Qe.uNight.value>0,near:n,nearV:i}),Z.fade=Ht(Z.fade,Z.fadeT??1,9,s)}function Qu(){It.info.reset(),Pc.dome.position.set(0,0,0),nm.render(It,ue.x,ue.z,ky);let s=Qe.uNight.value>0;if(s)Za=!0;else if(Gs%20===0||Z.force){Za=!1;for(let e of wn.tiles.values())e.raw&&e.wt===void 0&&(e.wt=!e.raw.K.length||e.meshes[0].geometry.attributes.kind.array.includes(7));if(!s){for(let e of wn.tiles.values())if(e.wt&&wn.dist(e.i,e.j,wt.position.x,wt.position.z)<260){Za=!0;break}}}s||(em.set(ue.x,ue.y,ue.z),Gr.y=0,Gr.normalize(),ed.update(em,Gr,Qe.uSun.value,Z.force>0)),Z.force>0&&Z.force--,It.shadowMap.autoUpdate=!1,Qe.uRefl.value.x=Za?1:0,Za&&Nc.render(It,Xt,wt,s?0:-2.4),It.shadowMap.autoUpdate=!0,It.setRenderTarget(eo.main),It.setClearColor(0,1),It.clear(),It.render(Xt,wt),Z.info=[It.info.render.calls,It.info.render.triangles],eo.run(wt,{exposure:im.exposure,t:Z.time,speed:Z.mode==="play"?Up(9,18,ue.v)*.8:0,fade:Z.fade}),It.setRenderTarget(null)}function om(){requestAnimationFrame(om);let s=performance.now(),e=s-Ju;Ju=s,Gs++;let t=Math.min(e/1e3,.05);ju(t),Qu(),e<200&&(Ja=Qt(Ja,e,.04)),Ve.auto&&Gs%60===0&&!document.hidden&&(Ja>21&&Z.scale>.55?++$a>1&&(Z.scale=Math.max(.55,Z.scale-.1),no(),$a=0):Ja<12.5&&Z.scale<1?--$a<-4&&(Z.scale=Math.min(1,Z.scale+.1),no(),$a=0):$a=0)}window.__game={get S(){return{st:Z,bike:ue,traffic:ms,peds:to,ground:wn,graph:Ai,props:ps,decks:Qa,scene:Xt,cam:wt,rider:kr,renderer:It,post:eo,G:Qe,opt:Ve,mirror:Nc,get fps(){return 1e3/Ja}}},tick:ju,render:Qu,setMode:io,goPlace:so,putAt:Fc,settle:td,inp:bi,play:ro,home:wi,trip:ri,startRoute:s=>Oc(qa[s]),route:()=>yt&&yt.path,step(s=1,e=1/30){for(let t=0;t<s;t++)Gs++,ju(e);Qu()},view(s,e,t=!0){let n=ue,i=r=>{let a=Math.sin(n.yaw),l=Math.cos(n.yaw);return t?[n.x+r[2]*a+r[0]*l,n.y+r[1],n.z+r[2]*l-r[0]*a]:r};Z.free=s?[i(s),i(e)]:null},frameInc(){Gs++}};Ry().catch(s=>{console.error(s),kt("#lm").textContent=String(s.message||s)});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
