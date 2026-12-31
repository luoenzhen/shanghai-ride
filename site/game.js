var Pp=0,Pu=1,Ip=2;var or=1,Lp=2,ta=3,Hi=0,vn=1,lt=2,lr=0,na=1,lo=2,Iu=3,Lu=4,tc=5;var cr=100,Np=101,Dp=102,Up=103,Fp=104,Op=200,co=201,Bp=202,zp=203,Nu=204,Du=205,kp=206,Gp=207,Vp=208,Hp=209,Wp=210,qp=211,Xp=212,Yp=213,$p=214,Ll=0,Nl=1,Dl=2,Br=3,Ul=4,Fl=5,Ol=6,Bl=7,Uu=0,Zp=1,Kp=2,ii=0,Fu=1,Ou=2,Bu=3,zu=4,ku=5,Gu=6,Vu=7,vu="attached",Jp="detached",Hu=300,xs=301,Fs=302,hr=303,ho=304,vi=1e3,Dn=1001,zr=1002,Ft=1003,ia=1004;var uo=1005;var It=1006,nc=1007;var cn=1008;var Gn=1009,Wu=1010,qu=1011,sa=1012,ic=1013,$n=1014,mn=1015,en=1016,sc=1017,rc=1018,ur=1020,Xu=35902,Yu=35899,$u=1021,Zu=1022,rn=1023,Bi=1026,Wi=1027,ac=1028,oc=1029,Os=1030,lc=1031;var cc=1033,fo=33776,po=33777,mo=33778,go=33779,hc=35840,uc=35841,fc=35842,dc=35843,pc=36196,mc=37492,gc=37496,xc=37488,vc=37489,xo=37490,yc=37491,_c=37808,Mc=37809,bc=37810,wc=37811,Sc=37812,Tc=37813,Ac=37814,Ec=37815,Rc=37816,Cc=37817,Pc=37818,Ic=37819,Lc=37820,Nc=37821,Dc=36492,Uc=36494,Fc=36495,Oc=36283,Bc=36284,vo=36285,zc=36286;var Qs=2300,er=2301,Pl=2302,yu=2303,_u=2400,Mu=2401,bu=2402,jp=2500;var Ku=0,yo=1,ra=2,Qp=3200;var kc=0,em=1,si="",bt="srgb",Un="srgb-linear",ka="linear",wt="srgb";var Il=7680;var tm=519,nm=512,im=513,sm=514,Ju=515,rm=516,am=517,ju=518,Qu=519,ef=35044,qi=35048;var tf="300 es",Qn=2e3,kr=2001;function tg(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}var ng={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ng.Float16Array=Float16Array);function ig(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Gr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function om(){let s=Gr("canvas");return s.style.display="block",s}var Gd={},Vr=null;function Ga(...s){let e="THREE."+s.shift();Vr?Vr("log",e,...s):console.log(e,...s)}function lm(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Oe(...s){s=lm(s);let e="THREE."+s.shift();if(Vr)Vr("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Ze(...s){s=lm(s);let e="THREE."+s.shift();if(Vr)Vr("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function ei(...s){let e=s.join(" ");e in Gd||(Gd[e]=!0,Oe(...s))}function cm(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var hm={[Ll]:Ll,[Dl]:Ol,[Ul]:Ul,[Br]:Fl,[Nl]:Nl,[Ol]:Dl,[Bl]:Bl,[Fl]:Br},zi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vd=1234567,Ba=Math.PI/180,tr=180/Math.PI;function Xi(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mn[s&255]+Mn[s>>8&255]+Mn[s>>16&255]+Mn[s>>24&255]+"-"+Mn[e&255]+Mn[e>>8&255]+"-"+Mn[e>>16&15|64]+Mn[e>>24&255]+"-"+Mn[t&63|128]+Mn[t>>8&255]+"-"+Mn[t>>16&255]+Mn[t>>24&255]+Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]).toLowerCase()}function ht(s,e,t){return Math.max(e,Math.min(t,s))}function nf(s,e){return(s%e+e)%e}function sg(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function rg(s,e,t){return s!==e?(t-s)/(e-s):0}function za(s,e,t){return(1-t)*s+t*e}function ag(s,e,t,n){return za(s,e,1-Math.exp(-t*n))}function og(s,e=1){return e-Math.abs(nf(s,e*2)-e)}function lg(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function cg(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function hg(s,e){return s+Math.floor(Math.random()*(e-s+1))}function ug(s,e){return s+Math.random()*(e-s)}function fg(s){return s*(.5-Math.random())}function dg(s){s!==void 0&&(Vd=s);let e=Vd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function pg(s){return s*Ba}function mg(s){return s*tr}function gg(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function xg(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function _o(s){return Math.pow(2,Math.floor(Math.log2(s)))}function vg(s,e,t,n,i){let r=Math.cos,o=Math.sin,l=r(t/2),a=o(t/2),c=r((e+n)/2),h=o((e+n)/2),f=r((e-n)/2),u=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(i){case"XYX":s.set(l*h,a*f,a*u,l*c);break;case"YZY":s.set(a*u,l*h,a*f,l*c);break;case"ZXZ":s.set(a*f,a*u,l*h,l*c);break;case"XZX":s.set(l*h,a*p,a*d,l*c);break;case"YXY":s.set(a*d,l*h,a*p,l*c);break;case"ZYZ":s.set(a*p,a*d,l*h,l*c);break;default:Oe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Gc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function sf(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=Gc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function rf(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=Gc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var Vc={DEG2RAD:Ba,RAD2DEG:tr,generateUUID:Xi,clamp:ht,euclideanModulo:nf,mapLinear:sg,inverseLerp:rg,lerp:za,damp:ag,pingpong:og,smoothstep:lg,smootherstep:cg,randInt:hg,randFloat:ug,randFloatSpread:fg,seededRandom:dg,degToRad:pg,radToDeg:mg,isPowerOfTwo:gg,ceilPowerOfTwo:xg,floorPowerOfTwo:_o,setQuaternionFromProperEuler:vg,normalize:rf,denormalize:sf},Ge=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ut=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,l){let a=n[i+0],c=n[i+1],h=n[i+2],f=n[i+3],u=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(f!==x||a!==u||c!==d||h!==p){let m=a*u+c*d+h*p+f*x;m<0&&(u=-u,d=-d,p=-p,x=-x,m=-m);let g=1-l;if(m<.9995){let v=Math.acos(m),_=Math.sin(v);g=Math.sin(g*v)/_,l=Math.sin(l*v)/_,a=a*g+u*l,c=c*g+d*l,h=h*g+p*l,f=f*g+x*l}else{a=a*g+u*l,c=c*g+d*l,h=h*g+p*l,f=f*g+x*l;let v=1/Math.sqrt(a*a+c*c+h*h+f*f);a*=v,c*=v,h*=v,f*=v}}e[t]=a,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,i,r,o){let l=n[i],a=n[i+1],c=n[i+2],h=n[i+3],f=r[o],u=r[o+1],d=r[o+2],p=r[o+3];return e[t]=l*p+h*f+a*d-c*u,e[t+1]=a*p+h*u+c*f-l*d,e[t+2]=c*p+h*d+l*u-a*f,e[t+3]=h*p-l*f-a*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,l=Math.cos,a=Math.sin,c=l(n/2),h=l(i/2),f=l(r/2),u=a(n/2),d=a(i/2),p=a(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:Oe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],l=t[5],a=t[9],c=t[2],h=t[6],f=t[10],u=n+l+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-a)*d,this._y=(r-c)*d,this._z=(o-i)*d}else if(n>l&&n>f){let d=2*Math.sqrt(1+n-l-f);this._w=(h-a)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+c)/d}else if(l>f){let d=2*Math.sqrt(1+l-n-f);this._w=(r-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(a+h)/d}else{let d=2*Math.sqrt(1+f-n-l);this._w=(o-i)/d,this._x=(r+c)/d,this._y=(a+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,l=t._x,a=t._y,c=t._z,h=t._w;return this._x=n*h+o*l+i*c-r*a,this._y=i*h+o*a+r*l-n*c,this._z=r*h+o*c+n*a-i*l,this._w=o*h-n*l-i*a-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,l=this.dot(e);l<0&&(n=-n,i=-i,r=-r,o=-o,l=-l);let a=1-t;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);a=Math.sin(a*c)/h,t=Math.sin(t*c)/h,this._x=this._x*a+n*t,this._y=this._y*a+i*t,this._z=this._z*a+r*t,this._w=this._w*a+o*t,this._onChangeCallback()}else this._x=this._x*a+n*t,this._y=this._y*a+i*t,this._z=this._z*a+r*t,this._w=this._w*a+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Hd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Hd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,l=e.z,a=e.w,c=2*(o*i-l*n),h=2*(l*t-r*i),f=2*(r*n-o*t);return this.x=t+a*c+o*f-l*h,this.y=n+a*h+l*c-r*f,this.z=i+a*f+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,l=t.y,a=t.z;return this.x=i*a-r*l,this.y=r*o-n*a,this.z=n*l-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Xh.copy(this).projectOnVector(e),this.sub(Xh)}reflect(e){return this.sub(Xh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xh=new k,Hd=new ut,Qe=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,o,l,a,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,l,a,c)}set(e,t,n,i,r,o,l,a,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=l,h[3]=t,h[4]=r,h[5]=a,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],l=n[3],a=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],x=i[0],m=i[3],g=i[6],v=i[1],_=i[4],M=i[7],w=i[2],b=i[5],y=i[8];return r[0]=o*x+l*v+a*w,r[3]=o*m+l*_+a*b,r[6]=o*g+l*M+a*y,r[1]=c*x+h*v+f*w,r[4]=c*m+h*_+f*b,r[7]=c*g+h*M+f*y,r[2]=u*x+d*v+p*w,r[5]=u*m+d*_+p*b,r[8]=u*g+d*M+p*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],l=e[5],a=e[6],c=e[7],h=e[8];return t*o*h-t*l*c-n*r*h+n*l*a+i*r*c-i*o*a}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],l=e[5],a=e[6],c=e[7],h=e[8],f=h*o-l*c,u=l*a-h*r,d=c*r-o*a,p=t*f+n*u+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=f*x,e[1]=(i*c-h*n)*x,e[2]=(l*n-i*o)*x,e[3]=u*x,e[4]=(h*t-i*a)*x,e[5]=(i*r-l*t)*x,e[6]=d*x,e[7]=(n*a-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,l){let a=Math.cos(r),c=Math.sin(r);return this.set(n*a,n*c,-n*(a*o+c*l)+o+e,-i*c,i*a,-i*(-c*o+a*l)+l+t,0,0,1),this}scale(e,t){return ei("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Yh.makeScale(e,t)),this}rotate(e){return ei("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Yh.makeRotation(-e)),this}translate(e,t){return ei("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Yh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Yh=new Qe,Wd=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qd=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yg(){let s={enabled:!0,workingColorSpace:Un,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===wt&&(i.r=hs(i.r),i.g=hs(i.g),i.b=hs(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===wt&&(i.r=Or(i.r),i.g=Or(i.g),i.b=Or(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===si?ka:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Un]:{primaries:e,whitePoint:n,transfer:ka,toXYZ:Wd,fromXYZ:qd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:bt},outputColorSpaceConfig:{drawingBufferColorSpace:bt}},[bt]:{primaries:e,whitePoint:n,transfer:wt,toXYZ:Wd,fromXYZ:qd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:bt}}}),s}var ct=yg();function hs(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Or(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var wr,zl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{wr===void 0&&(wr=Gr("canvas")),wr.width=e.width,wr.height=e.height;let i=wr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=wr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Gr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=hs(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(hs(t[n]/255)*255):t[n]=hs(t[n]);return{data:t,width:e.width,height:e.height}}else return Oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},_g=0,Hr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_g++}),this.uuid=Xi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,l=i.length;o<l;o++)i[o].isDataTexture?r.push($h(i[o].image)):r.push($h(i[o]))}else r=$h(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function $h(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?zl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Oe("Texture: Unable to serialize Texture."),{})}var Mg=0,Zh=new k,Qt=class s extends zi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Dn,i=Dn,r=It,o=cn,l=rn,a=Gn,c=s.DEFAULT_ANISOTROPY,h=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mg++}),this.uuid=Xi(),this.name="",this.source=new Hr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=a,this.offset=new Ge(0,0),this.repeat=new Ge(1,1),this.center=new Ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zh).x}get height(){return this.source.getSize(Zh).y}get depth(){return this.source.getSize(Zh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Oe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Oe(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vi:e.x=e.x-Math.floor(e.x);break;case Dn:e.x=e.x<0?0:1;break;case zr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vi:e.y=e.y-Math.floor(e.y);break;case Dn:e.y=e.y<0?0:1;break;case zr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=Hu;Qt.DEFAULT_ANISOTROPY=1;var ft=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ht(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,a=e.elements,c=a[0],h=a[4],f=a[8],u=a[1],d=a[5],p=a[9],x=a[2],m=a[6],g=a[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,M=(d+1)/2,w=(g+1)/2,b=(h+u)/4,y=(f+x)/4,S=(p+m)/4;return _>M&&_>w?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=b/n,r=y/n):M>w?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=b/i,r=S/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=y/r,i=S/r),this.set(n,i,r,t),this}let v=Math.sqrt((m-p)*(m-p)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(f-x)/v,this.z=(u-h)/v,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},kl=class extends zi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:It,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Qt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:It,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let l=this.textures[r],a=l.images?l.images[0]:l.image;a.width=e,a.height=t,a.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=a.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Hr(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},qt=class extends kl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},nr=class extends Qt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Gl=class extends Qt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ae=class s{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,o,l,a,c,h,f,u,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,l,a,c,h,f,u,d,p,x,m)}set(e,t,n,i,r,o,l,a,c,h,f,u,d,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=l,g[13]=a,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Sr.setFromMatrixColumn(e,0).length(),r=1/Sr.setFromMatrixColumn(e,1).length(),o=1/Sr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),l=Math.sin(n),a=Math.cos(i),c=Math.sin(i),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=o*h,d=o*f,p=l*h,x=l*f;t[0]=a*h,t[4]=-a*f,t[8]=c,t[1]=d+p*c,t[5]=u-x*c,t[9]=-l*a,t[2]=x-u*c,t[6]=p+d*c,t[10]=o*a}else if(e.order==="YXZ"){let u=a*h,d=a*f,p=c*h,x=c*f;t[0]=u+x*l,t[4]=p*l-d,t[8]=o*c,t[1]=o*f,t[5]=o*h,t[9]=-l,t[2]=d*l-p,t[6]=x+u*l,t[10]=o*a}else if(e.order==="ZXY"){let u=a*h,d=a*f,p=c*h,x=c*f;t[0]=u-x*l,t[4]=-o*f,t[8]=p+d*l,t[1]=d+p*l,t[5]=o*h,t[9]=x-u*l,t[2]=-o*c,t[6]=l,t[10]=o*a}else if(e.order==="ZYX"){let u=o*h,d=o*f,p=l*h,x=l*f;t[0]=a*h,t[4]=p*c-d,t[8]=u*c+x,t[1]=a*f,t[5]=x*c+u,t[9]=d*c-p,t[2]=-c,t[6]=l*a,t[10]=o*a}else if(e.order==="YZX"){let u=o*a,d=o*c,p=l*a,x=l*c;t[0]=a*h,t[4]=x-u*f,t[8]=p*f+d,t[1]=f,t[5]=o*h,t[9]=-l*h,t[2]=-c*h,t[6]=d*f+p,t[10]=u-x*f}else if(e.order==="XZY"){let u=o*a,d=o*c,p=l*a,x=l*c;t[0]=a*h,t[4]=-f,t[8]=c*h,t[1]=u*f+x,t[5]=o*h,t[9]=d*f-p,t[2]=p*f-d,t[6]=l*h,t[10]=x*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(bg,e,wg)}lookAt(e,t,n){let i=this.elements;return Wn.subVectors(e,t),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),Rs.crossVectors(n,Wn),Rs.lengthSq()===0&&(Math.abs(n.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),Rs.crossVectors(n,Wn)),Rs.normalize(),el.crossVectors(Wn,Rs),i[0]=Rs.x,i[4]=el.x,i[8]=Wn.x,i[1]=Rs.y,i[5]=el.y,i[9]=Wn.y,i[2]=Rs.z,i[6]=el.z,i[10]=Wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],l=n[4],a=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],x=n[6],m=n[10],g=n[14],v=n[3],_=n[7],M=n[11],w=n[15],b=i[0],y=i[4],S=i[8],I=i[12],E=i[1],F=i[5],O=i[9],T=i[13],P=i[2],D=i[6],R=i[10],A=i[14],C=i[3],U=i[7],B=i[11],V=i[15];return r[0]=o*b+l*E+a*P+c*C,r[4]=o*y+l*F+a*D+c*U,r[8]=o*S+l*O+a*R+c*B,r[12]=o*I+l*T+a*A+c*V,r[1]=h*b+f*E+u*P+d*C,r[5]=h*y+f*F+u*D+d*U,r[9]=h*S+f*O+u*R+d*B,r[13]=h*I+f*T+u*A+d*V,r[2]=p*b+x*E+m*P+g*C,r[6]=p*y+x*F+m*D+g*U,r[10]=p*S+x*O+m*R+g*B,r[14]=p*I+x*T+m*A+g*V,r[3]=v*b+_*E+M*P+w*C,r[7]=v*y+_*F+M*D+w*U,r[11]=v*S+_*O+M*R+w*B,r[15]=v*I+_*T+M*A+w*V,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],l=e[5],a=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],p=e[3],x=e[7],m=e[11],g=e[15],v=a*d-c*u,_=l*d-c*f,M=l*u-a*f,w=o*d-c*h,b=o*u-a*h,y=o*f-l*h;return t*(x*v-m*_+g*M)-n*(p*v-m*w+g*b)+i*(p*_-x*w+g*y)-r*(p*M-x*b+m*y)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],o=e[5],l=e[9],a=e[2],c=e[6],h=e[10];return t*(o*h-l*c)-n*(r*h-l*a)+i*(r*c-o*a)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],l=e[5],a=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],p=e[12],x=e[13],m=e[14],g=e[15],v=t*l-n*o,_=t*a-i*o,M=t*c-r*o,w=n*a-i*l,b=n*c-r*l,y=i*c-r*a,S=h*x-f*p,I=h*m-u*p,E=h*g-d*p,F=f*m-u*x,O=f*g-d*x,T=u*g-d*m,P=v*T-_*O+M*F+w*E-b*I+y*S;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/P;return e[0]=(l*T-a*O+c*F)*D,e[1]=(i*O-n*T-r*F)*D,e[2]=(x*y-m*b+g*w)*D,e[3]=(u*b-f*y-d*w)*D,e[4]=(a*E-o*T-c*I)*D,e[5]=(t*T-i*E+r*I)*D,e[6]=(m*M-p*y-g*_)*D,e[7]=(h*y-u*M+d*_)*D,e[8]=(o*O-l*E+c*S)*D,e[9]=(n*E-t*O-r*S)*D,e[10]=(p*b-x*M+g*v)*D,e[11]=(f*M-h*b-d*v)*D,e[12]=(l*I-o*F-a*S)*D,e[13]=(t*F-n*I+i*S)*D,e[14]=(x*_-p*w-m*v)*D,e[15]=(h*w-f*_+u*v)*D,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,l=e.y,a=e.z,c=r*o,h=r*l;return this.set(c*o+n,c*l-i*a,c*a+i*l,0,c*l+i*a,h*l+n,h*a-i*o,0,c*a-i*l,h*a+i*o,r*a*a+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,l=t._z,a=t._w,c=r+r,h=o+o,f=l+l,u=r*c,d=r*h,p=r*f,x=o*h,m=o*f,g=l*f,v=a*c,_=a*h,M=a*f,w=n.x,b=n.y,y=n.z;return i[0]=(1-(x+g))*w,i[1]=(d+M)*w,i[2]=(p-_)*w,i[3]=0,i[4]=(d-M)*b,i[5]=(1-(u+g))*b,i[6]=(m+v)*b,i[7]=0,i[8]=(p+_)*y,i[9]=(m-v)*y,i[10]=(1-(u+x))*y,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Sr.set(i[0],i[1],i[2]).length(),l=Sr.set(i[4],i[5],i[6]).length(),a=Sr.set(i[8],i[9],i[10]).length();r<0&&(o=-o),di.copy(this);let c=1/o,h=1/l,f=1/a;return di.elements[0]*=c,di.elements[1]*=c,di.elements[2]*=c,di.elements[4]*=h,di.elements[5]*=h,di.elements[6]*=h,di.elements[8]*=f,di.elements[9]*=f,di.elements[10]*=f,t.setFromRotationMatrix(di),n.x=o,n.y=l,n.z=a,this}makePerspective(e,t,n,i,r,o,l=Qn,a=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),p,x;if(a)p=r/(o-r),x=o*r/(o-r);else if(l===Qn)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(l===kr)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,l=Qn,a=!1){let c=this.elements,h=2/(t-e),f=2/(n-i),u=-(t+e)/(t-e),d=-(n+i)/(n-i),p,x;if(a)p=1/(o-r),x=o/(o-r);else if(l===Qn)p=-2/(o-r),x=-(o+r)/(o-r);else if(l===kr)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Sr=new k,di=new Ae,bg=new k(0,0,0),wg=new k(1,1,1),Rs=new k,el=new k,Wn=new k,Xd=new Ae,Yd=new ut,Fn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],l=i[8],a=i[1],c=i[5],h=i[9],f=i[2],u=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,d),this._z=Math.atan2(a,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-ht(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(l,d));break;case"XZY":this._z=Math.asin(-ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Xd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yd.setFromEuler(this),this.setFromQuaternion(Yd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fn.DEFAULT_ORDER="XYZ";var Va=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Sg=0,$d=new k,Tr=new ut,is=new Ae,tl=new k,Ra=new k,Tg=new k,Ag=new ut,Zd=new k(1,0,0),Kd=new k(0,1,0),Jd=new k(0,0,1),jd={type:"added"},Eg={type:"removed"},Ar={type:"childadded",child:null},Kh={type:"childremoved",child:null},Jh=!0,jh=!0,Xt=class s extends zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sg++}),this.uuid=Xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new k,t=new Fn,n=new ut,i=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ae},normalMatrix:{value:new Qe}}),this.matrix=new Ae,this.matrixWorld=new Ae,this.matrixAutoUpdate=Jh,this.matrixWorldAutoUpdate=jh,this.matrixWorldNeedsUpdate=!1,this.layers=new Va,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.multiply(Tr),this}rotateOnWorldAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.premultiply(Tr),this}rotateX(e){return this.rotateOnAxis(Zd,e)}rotateY(e){return this.rotateOnAxis(Kd,e)}rotateZ(e){return this.rotateOnAxis(Jd,e)}translateOnAxis(e,t){return $d.copy(e).applyQuaternion(this.quaternion),this.position.add($d.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zd,e)}translateY(e){return this.translateOnAxis(Kd,e)}translateZ(e){return this.translateOnAxis(Jd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(is.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?tl.copy(e):tl.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?is.lookAt(Ra,tl,this.up):is.lookAt(tl,Ra,this.up),this.quaternion.setFromRotationMatrix(is),i&&(is.extractRotation(i.matrixWorld),Tr.setFromRotationMatrix(is),this.quaternion.premultiply(Tr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jd),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null):Ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Eg),Kh.child=e,this.dispatchEvent(Kh),Kh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),is.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),is.multiply(e.parent.matrixWorld)),e.applyMatrix4(is),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jd),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ra,e,Tg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ra,Ag,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(l=>({...l})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let a=l.shapes;if(Array.isArray(a))for(let c=0,h=a.length;c<h;c++){let f=a[c];r(e.shapes,f)}else r(e.shapes,a)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let a=0,c=this.material.length;a<c;a++)l.push(r(e.materials,this.material[a]));i.material=l}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let l=0;l<this.children.length;l++)i.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let l=0;l<this.animations.length;l++){let a=this.animations[l];i.animations.push(r(e.animations,a))}}if(t){let l=o(e.geometries),a=o(e.materials),c=o(e.textures),h=o(e.images),f=o(e.shapes),u=o(e.skeletons),d=o(e.animations),p=o(e.nodes);l.length>0&&(n.geometries=l),a.length>0&&(n.materials=a),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(l){let a=[];for(let c in l){let h=l[c];delete h.metadata,a.push(h)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Jh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Jh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),jh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),jh=e}};Xt.DEFAULT_UP=new k(0,1,0);var Wt=class extends Xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Rg={type:"move"},Wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,l=this._targetRay,a=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else a!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(l.matrix.fromArray(i.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,i.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(i.linearVelocity)):l.hasLinearVelocity=!1,i.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(i.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Rg)))}return l!==null&&(l.visible=i!==null),a!==null&&(a.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Wt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},um={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},$s={h:0,s:0,l:0};function Qh(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var De=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ct.workingColorSpace){if(e=nf(e,1),t=ht(t,0,1),n=ht(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Qh(o,r,e+1/3),this.g=Qh(o,r,e),this.b=Qh(o,r,e-1/3)}return ct.colorSpaceToWorking(this,i),this}setStyle(e,t=bt){function n(r){r!==void 0&&parseFloat(r)<1&&Oe("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],l=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Oe("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Oe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bt){let n=um[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Oe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hs(e.r),this.g=hs(e.g),this.b=hs(e.b),this}copyLinearToSRGB(e){return this.r=Or(e.r),this.g=Or(e.g),this.b=Or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bt){return ct.workingToColorSpace(bn.copy(this),e),Math.round(ht(bn.r*255,0,255))*65536+Math.round(ht(bn.g*255,0,255))*256+Math.round(ht(bn.b*255,0,255))}getHexString(e=bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(bn.copy(this),t);let n=bn.r,i=bn.g,r=bn.b,o=Math.max(n,i,r),l=Math.min(n,i,r),a,c,h=(l+o)/2;if(l===o)a=0,c=0;else{let f=o-l;switch(c=h<=.5?f/(o+l):f/(2-o-l),o){case n:a=(i-r)/f+(i<r?6:0);break;case i:a=(r-n)/f+2;break;case r:a=(n-i)/f+4;break}a/=6}return e.h=a,e.s=c,e.l=h,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(bn.copy(this),t),e.r=bn.r,e.g=bn.g,e.b=bn.b,e}getStyle(e=bt){ct.workingToColorSpace(bn.copy(this),e);let t=bn.r,n=bn.g,i=bn.b;return e!==bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(pi),this.setHSL(pi.h+e,pi.s+t,pi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(pi),e.getHSL($s),pi.s===0&&(pi.h=$s.h),$s.s===0&&($s.h=pi.h);let n=za(pi.h,$s.h,t),i=za(pi.s,$s.s,t),r=za(pi.l,$s.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new De;De.NAMES=um;var Ha=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new De(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},us=class extends Xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},mi=new k,ss=new k,eu=new k,rs=new k,Er=new k,Rr=new k,Qd=new k,tu=new k,nu=new k,iu=new k,su=new ft,ru=new ft,au=new ft,Wa=class s{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),mi.subVectors(e,t),i.cross(mi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){mi.subVectors(i,t),ss.subVectors(n,t),eu.subVectors(e,t);let o=mi.dot(mi),l=mi.dot(ss),a=mi.dot(eu),c=ss.dot(ss),h=ss.dot(eu),f=o*c-l*l;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*a-l*h)*u,p=(o*h-l*a)*u;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,rs)===null?!1:rs.x>=0&&rs.y>=0&&rs.x+rs.y<=1}static getInterpolation(e,t,n,i,r,o,l,a){return this.getBarycoord(e,t,n,i,rs)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,rs.x),a.addScaledVector(o,rs.y),a.addScaledVector(l,rs.z),a)}static getInterpolatedAttribute(e,t,n,i,r,o){return su.setScalar(0),ru.setScalar(0),au.setScalar(0),su.fromBufferAttribute(e,t),ru.fromBufferAttribute(e,n),au.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(su,r.x),o.addScaledVector(ru,r.y),o.addScaledVector(au,r.z),o}static isFrontFacing(e,t,n,i){return mi.subVectors(n,t),ss.subVectors(e,t),mi.cross(ss).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mi.subVectors(this.c,this.b),ss.subVectors(this.a,this.b),mi.cross(ss).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,l;Er.subVectors(i,n),Rr.subVectors(r,n),tu.subVectors(e,n);let a=Er.dot(tu),c=Rr.dot(tu);if(a<=0&&c<=0)return t.copy(n);nu.subVectors(e,i);let h=Er.dot(nu),f=Rr.dot(nu);if(h>=0&&f<=h)return t.copy(i);let u=a*f-h*c;if(u<=0&&a>=0&&h<=0&&a-h>0)return o=a/(a-h),t.copy(n).addScaledVector(Er,o);iu.subVectors(e,r);let d=Er.dot(iu),p=Rr.dot(iu);if(p>=0&&d<=p)return t.copy(r);let x=d*c-a*p;if(x<=0&&c>=0&&p<=0)return l=c/(c-p),t.copy(n).addScaledVector(Rr,l);let m=h*p-d*f;if(m<=0&&f-h>=0&&d-p>=0)return Qd.subVectors(r,i),l=(f-h)/(f-h+(d-p)),t.copy(i).addScaledVector(Qd,l);let g=1/(m+x+u);return o=x*g,l=u*g,t.copy(n).addScaledVector(Er,o).addScaledVector(Rr,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Xn=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,l=r.count;o<l;o++)e.isMesh===!0?e.getVertexPosition(o,gi):gi.fromBufferAttribute(r,o),gi.applyMatrix4(e.matrixWorld),this.expandByPoint(gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),nl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),nl.copy(n.boundingBox)),nl.applyMatrix4(e.matrixWorld),this.union(nl)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,gi),gi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ca),il.subVectors(this.max,Ca),Cr.subVectors(e.a,Ca),Pr.subVectors(e.b,Ca),Ir.subVectors(e.c,Ca),!ou(Cg,Cr,Pr,Ir,il)))return!1;Cs.subVectors(Pr,Cr),Ps.subVectors(Ir,Pr),Zs.subVectors(Cr,Ir);let t=[0,-Cs.z,Cs.y,0,-Ps.z,Ps.y,0,-Zs.z,Zs.y,Cs.z,0,-Cs.x,Ps.z,0,-Ps.x,Zs.z,0,-Zs.x,-Cs.y,Cs.x,0,-Ps.y,Ps.x,0,-Zs.y,Zs.x,0];return ou(t,Cr,Pr,Ir,il)?(sl.crossVectors(Cs,Ps),t=[sl.x,sl.y,sl.z],ou(t,Cr,Pr,Ir,il)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(as[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),as[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),as[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),as[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),as[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),as[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),as[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),as[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(as),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},as=[new k,new k,new k,new k,new k,new k,new k,new k],gi=new k,nl=new Xn,Cr=new k,Pr=new k,Ir=new k,Cs=new k,Ps=new k,Zs=new k,Ca=new k,il=new k,sl=new k,Ks=new k,Cg=[1,0,0,0,1,0,0,0,1];function ou(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ks.fromArray(s,r);let l=i.x*Math.abs(Ks.x)+i.y*Math.abs(Ks.y)+i.z*Math.abs(Ks.z),a=e.dot(Ks),c=t.dot(Ks),h=n.dot(Ks);if(Math.max(-Math.max(a,c,h),Math.min(a,c,h))>l)return!1}return!0}var nn=new k,rl=new Ge,Pg=0,qe=class extends zi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Pg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ef,this.updateRanges=[],this.gpuType=mn,this.version=0,this._normalizationScale=e!==void 0?Gc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)rl.fromBufferAttribute(this,t),rl.applyMatrix3(e),this.setXY(t,rl.x,rl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix3(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):sf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):rf(e,this.array)}};var qr=class extends qe{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Xr=class extends qe{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var He=class extends qe{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ig=new Xn,Pa=new k,lu=new k,Bn=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ig.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Pa.subVectors(e,this.center);let t=Pa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Pa,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Pa.copy(e.center).add(lu)),this.expandByPoint(Pa.copy(e.center).sub(lu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Lg=0,jn=new Ae,cu=new Xt,Lr=new k,qn=new Xn,Ia=new Xn,Ui=new k,al=new k,ol=new k,rt=class s extends zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lg++}),this.uuid=Xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(tg(e)?Xr:qr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return jn.makeRotationFromQuaternion(e),this.applyMatrix4(jn),this}rotateX(e){return jn.makeRotationX(e),this.applyMatrix4(jn),this}rotateY(e){return jn.makeRotationY(e),this.applyMatrix4(jn),this}rotateZ(e){return jn.makeRotationZ(e),this.applyMatrix4(jn),this}translate(e,t,n){return jn.makeTranslation(e,t,n),this.applyMatrix4(jn),this}scale(e,t,n){return jn.makeScale(e,t,n),this.applyMatrix4(jn),this}lookAt(e){return cu.lookAt(e),cu.updateMatrix(),this.applyMatrix4(cu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Lr).negate(),this.translate(Lr.x,Lr.y,Lr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new He(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];qn.setFromBufferAttribute(r),this.morphTargetsRelative?(al.addVectors(this.boundingBox.min,qn.min),ol.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(al),this.boundingBox.expandByPoint(ol)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(qn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let l=t[r];Ia.setFromBufferAttribute(l),this.morphTargetsRelative?(al.addVectors(qn.min,Ia.min),ol.addVectors(qn.max,Ia.max),qn.expandByPoint(al),qn.expandByPoint(ol)):(qn.expandByPoint(Ia.min),qn.expandByPoint(Ia.max))}qn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Ui.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Ui));if(t)for(let r=0,o=t.length;r<o;r++){let l=t[r],a=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)Ui.fromBufferAttribute(l,c),a&&(Lr.fromBufferAttribute(e,c),Ui.add(Lr)),i=Math.max(i,n.distanceToSquared(Ui))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new qe(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let l=[],a=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)l[I]=new k,a[I]=new k;let h=new k,f=new k,u=new k,d=new Ge,p=new Ge,x=new Ge,m=new k,g=new k;function v(I,E,F){c[I]=c[E]=c[F]=1,h.fromBufferAttribute(n,I),f.fromBufferAttribute(n,E),u.fromBufferAttribute(n,F),d.fromBufferAttribute(r,I),p.fromBufferAttribute(r,E),x.fromBufferAttribute(r,F),f.sub(h),u.sub(h),p.sub(d),x.sub(d);let O=1/(p.x*x.y-x.x*p.y);isFinite(O)&&(m.copy(f).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(O),g.copy(u).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(O),l[I].add(m),l[E].add(m),l[F].add(m),a[I].add(g),a[E].add(g),a[F].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let I=0,E=_.length;I<E;++I){let F=_[I],O=F.start,T=F.count;for(let P=O,D=Math.min(e.count,O+T);P<D;P+=3)v(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let M=new k,w=new k,b=new k,y=new k;function S(I){b.fromBufferAttribute(i,I),y.copy(b);let E=l[I];M.copy(E),M.sub(b.multiplyScalar(b.dot(E))).normalize(),M.lengthSq()===0&&(Math.abs(y.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(y,M).normalize()),w.crossVectors(y,E);let O=w.dot(a[I])<0?-1:1;o.setXYZW(I,M.x,M.y,M.z,O)}for(let I=0,E=n.count;I<E;++I)c[I]&&S(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new qe(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let i=new k,r=new k,o=new k,l=new k,a=new k,c=new k,h=new k,f=new k;if(e)for(let u=0,d=e.count;u<d;u+=3){let p=e.getX(u+0),x=e.getX(u+1),m=e.getX(u+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),f.subVectors(i,r),h.cross(f),l.fromBufferAttribute(n,p),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),l.add(h),a.add(h),c.add(h),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)i.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),f.subVectors(i,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ui.fromBufferAttribute(e,t),Ui.normalize(),e.setXYZ(t,Ui.x,Ui.y,Ui.z)}toNonIndexed(){function e(l,a){let c=l.array,h=l.itemSize,f=l.normalized,u=new c.constructor(a.length*h),d=0,p=0;for(let x=0,m=a.length;x<m;x++){l.isInterleavedBufferAttribute?d=a[x]*l.data.stride+l.offset:d=a[x]*h;for(let g=0;g<h;g++)u[p++]=c[d++]}return new qe(u,h,f)}if(this.index===null)return Oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let l in i){let a=i[l],c=e(a,n);t.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let a=[],c=r[l];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=e(u,n);a.push(d)}t.morphAttributes[l]=a}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,a=o.length;l<a;l++){let c=o[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let c in a)a[c]!==void 0&&(e[c]=a[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let a in n){let c=n[a];e.data.attributes[a]=c.toJSON(e.data)}let i={},r=!1;for(let a in this.morphAttributes){let c=this.morphAttributes[a],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(i[a]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},yi=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ef,this.updateRanges=[],this.version=0,this.uuid=Xi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ep(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ep(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ep(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Xi()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Nn=new k,Yn=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?Gc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.applyMatrix4(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.applyNormalMatrix(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.transformDirection(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ga("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new qe(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ga("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):sf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):rf(e,this.data.array)}},hu=new k,Ng=new k,Dg=new Qe,xi=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=hu.subVectors(n,t).cross(Ng.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(hu),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Dg.getNormalMatrix(e),i=this.coplanarPoint(hu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ug=0,zn=class extends zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ug++}),this.uuid=Xi(),this.name="",this.type="Material",this.blending=na,this.side=Hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nu,this.blendDst=Du,this.blendEquation=cr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=Br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Il,this.stencilZFail=Il,this.stencilZPass=Il,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Oe(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Oe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let l in r){let a=r[l];delete a.metadata,o.push(a)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new De().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new xi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ge().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ge().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var os=new k,uu=new k,ll=new k,cl=new k,ir=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,os)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=os.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(os.copy(this.origin).addScaledVector(this.direction,t),os.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){uu.copy(e).add(t).multiplyScalar(.5),ll.copy(t).sub(e).normalize(),cl.copy(this.origin).sub(uu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ll),l=cl.dot(this.direction),a=-cl.dot(ll),c=cl.lengthSq(),h=Math.abs(1-o*o),f,u,d,p;if(h>0)if(f=o*a-l,u=o*l-a,p=r*h,f>=0)if(u>=-p)if(u<=p){let x=1/h;f*=x,u*=x,d=f*(f+o*u+2*l)+u*(o*f+u+2*a)+c}else u=r,f=Math.max(0,-(o*u+l)),d=-f*f+u*(u+2*a)+c;else u=-r,f=Math.max(0,-(o*u+l)),d=-f*f+u*(u+2*a)+c;else u<=-p?(f=Math.max(0,-(-o*r+l)),u=f>0?-r:Math.min(Math.max(-r,-a),r),d=-f*f+u*(u+2*a)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-a),r),d=u*(u+2*a)+c):(f=Math.max(0,-(o*r+l)),u=f>0?r:Math.min(Math.max(-r,-a),r),d=-f*f+u*(u+2*a)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+l)),d=-f*f+u*(u+2*a)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(uu).addScaledVector(ll,u),d}intersectSphere(e,t){if(e.radius<0)return null;os.subVectors(e.center,this.origin);let n=os.dot(this.direction),i=os.dot(os)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),l=n-o,a=n+o;return a<0?null:l<0?this.at(a,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,l,a,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,i=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,i=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),f>=0?(l=(e.min.z-u.z)*f,a=(e.max.z-u.z)*f):(l=(e.max.z-u.z)*f,a=(e.min.z-u.z)*f),n>a||l>i)||((l>n||n!==n)&&(n=l),(a<i||i!==i)&&(i=a),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,os)!==null}intersectTriangle(e,t,n,i,r){let o=this.origin,l=this.direction,a=l.x,c=l.y,h=l.z,f=e.x-o.x,u=e.y-o.y,d=e.z-o.z,p=t.x-o.x,x=t.y-o.y,m=t.z-o.z,g=n.x-o.x,v=n.y-o.y,_=n.z-o.z,M=Math.abs(a),w=Math.abs(c),b=Math.abs(h),y,S,I,E,F,O,T,P,D,R,A,C;if(M>=w&&M>=b?(I=a,O=f,D=p,C=g,a>=0?(y=c,S=h,E=u,F=d,T=x,P=m,R=v,A=_):(y=h,S=c,E=d,F=u,T=m,P=x,R=_,A=v)):w>=b?(I=c,O=u,D=x,C=v,c>=0?(y=h,S=a,E=d,F=f,T=m,P=p,R=_,A=g):(y=a,S=h,E=f,F=d,T=p,P=m,R=g,A=_)):(I=h,O=d,D=m,C=_,h>=0?(y=a,S=c,E=f,F=u,T=p,P=x,R=g,A=v):(y=c,S=a,E=u,F=f,T=x,P=p,R=v,A=g)),I===0)return null;let U=y/I,B=S/I,V=1/I,X=E-U*O,J=F-B*O,W=T-U*D,K=P-B*D,se=R-U*C,ue=A-B*C,he=se*K-ue*W,Ee=X*ue-J*se,me=W*J-K*X;if(i){if(he<0||Ee<0||me<0)return null}else if((he<0||Ee<0||me<0)&&(he>0||Ee>0||me>0))return null;let re=he+Ee+me;if(re===0)return null;let ze=V*(he*O+Ee*D+me*C);return(re>0?ze<0:ze>0)?null:this.at(ze/re,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ki=class extends zn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=Uu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},tp=new Ae,Js=new ir,hl=new Bn,np=new k,ul=new k,fl=new k,dl=new k,ip=new k,sp=new k,rp=new k,pl=new Ge,ml=new Ge,gl=new Ge,fu=new ft,xl=new ft,ap=new k,vl=new k,tt=class extends Xt{constructor(e=new rt,t=new ki){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let l=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,r=i.attributes[e],o=i.morphAttributes[e],l=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(o&&a){xl.setScalar(0);for(let c=0,h=o.length;c<h;c++){let f=a[c];f!==0&&(fu.fromBufferAttribute(o[c],t),l?xl.addScaledVector(fu,f):xl.addScaledVector(fu.sub(n),f))}n.add(xl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hl.copy(n.boundingSphere),hl.applyMatrix4(r),Js.copy(e.ray).recast(e.near),!(hl.containsPoint(Js.origin)===!1&&(Js.intersectSphere(hl,np)===null||Js.origin.distanceToSquared(np)>(e.far-e.near)**2))&&(tp.copy(r).invert(),Js.copy(e.ray).applyMatrix4(tp),!(n.boundingBox!==null&&Js.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Js)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,l=r.index,a=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(l!==null)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=o[m.materialIndex],v=Math.max(m.start,d.start),_=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=v,w=_;M<w;M+=3){let b=l.getX(M),y=l.getX(M+1),S=l.getX(M+2);i=yl(this,g,e,n,c,h,f,b,y,S),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let v=l.getX(m),_=l.getX(m+1),M=l.getX(m+2);i=yl(this,o,e,n,c,h,f,v,_,M),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(a!==void 0)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=o[m.materialIndex],v=Math.max(m.start,d.start),_=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=v,w=_;M<w;M+=3){let b=M,y=M+1,S=M+2;i=yl(this,g,e,n,c,h,f,b,y,S),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let v=m,_=m+1,M=m+2;i=yl(this,o,e,n,c,h,f,v,_,M),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function Fg(s,e,t,n,i,r,o,l){let a;if(e.side===vn?a=n.intersectTriangle(o,r,i,!0,l):a=n.intersectTriangle(i,r,o,e.side===Hi,l),a===null)return null;vl.copy(l),vl.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(vl);return c<t.near||c>t.far?null:{distance:c,point:vl.clone(),object:s}}function yl(s,e,t,n,i,r,o,l,a,c){s.getVertexAttribute("position",l,ul),s.getVertexAttribute("position",a,fl),s.getVertexAttribute("position",c,dl);let h=Fg(s,e,t,n,ul,fl,dl,ap);if(h){let f=new k;Wa.getBarycoord(ap,ul,fl,dl,f),i&&(s.getVertexAttribute("uv",l,pl),s.getVertexAttribute("uv",a,ml),s.getVertexAttribute("uv",c,gl),h.uv=new Ge().addScaledVector(pl,f.x).addScaledVector(ml,f.y).addScaledVector(gl,f.z)),r&&(s.getVertexAttribute("uv1",l,pl),s.getVertexAttribute("uv1",a,ml),s.getVertexAttribute("uv1",c,gl),h.uv1=new Ge().addScaledVector(pl,f.x).addScaledVector(ml,f.y).addScaledVector(gl,f.z)),o&&(s.getVertexAttribute("normal",l,ip),s.getVertexAttribute("normal",a,sp),s.getVertexAttribute("normal",c,rp),h.normal=new k().addScaledVector(ip,f.x).addScaledVector(sp,f.y).addScaledVector(rp,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:l,b:a,c,normal:new k,materialIndex:0};Wa.getNormal(ul,fl,dl,u.normal),h.face=u,h.barycoord=f}return h}var La=new ft,op=new ft,lp=new ft,cp=new ft,Na=new ft,_l=new k,du=new Bn,hp=new Ae,pu=new ir,qa=class extends tt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=vu,this.bindMatrix=new Ae,this.bindMatrixInverse=new Ae,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Xn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,_l),this.boundingBox.expandByPoint(_l)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Bn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,_l),this.boundingSphere.expandByPoint(_l)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),du.copy(this.boundingSphere),du.applyMatrix4(i),e.ray.intersectsSphere(du)!==!1&&(hp.copy(i).invert(),pu.copy(e.ray).applyMatrix4(hp),!(this.boundingBox!==null&&pu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,pu)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Na.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Na),n.x=Na.x,n.y=Na.y,n.z=Na.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ft,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===vu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Jp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Oe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;op.fromBufferAttribute(i.attributes.skinIndex,e),lp.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(La.copy(t),t.set(0,0,0,0)):(La.set(t.x,t.y,t.z,1),t.set(0,0,0)),La.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=lp.getComponent(r);if(o!==0){let l=op.getComponent(r);cp.copy(La).applyMatrix4(n.boneInverses[l]).applyMatrix4(n.bones[l].matrixWorld),t.addScaledVector(cp,o)}}return t.isVector4&&(t.w=La.w),t.applyMatrix4(this.bindMatrixInverse)}},Yr=class extends Xt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ti=class extends Qt{constructor(e=null,t=1,n=1,i,r,o,l,a,c=Ft,h=Ft,f,u){super(null,o,l,a,c,h,i,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},up=new Ae,Og=new Ae,Xa=class s{constructor(e=[],t=[]){this.uuid=Xi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Oe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ae)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ae;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let l=e[r]?e[r].matrixWorld:Og;up.multiplyMatrices(l,t[r]),up.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ti(t,e,e,rn,mn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(Oe("Skeleton: No bone found with UUID:",r),o=new Yr),this.bones.push(o),this.boneInverses.push(new Ae().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let l=n[i];e.boneInverses.push(l.toArray())}return e}},Ht=class extends qe{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Nr=new Ae,fp=new Ae,Ml=[],dp=new Xn,Bg=new Ae,Da=new tt,Ua=new Bn,_i=class extends tt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ht(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Bg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Xn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Nr),dp.copy(e.boundingBox).applyMatrix4(Nr),this.boundingBox.union(dp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Nr),Ua.copy(e.boundingSphere).applyMatrix4(Nr),this.boundingSphere.union(Ua)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let l=0;l<n.length;l++)n[l]=i[o+l]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Da.geometry=this.geometry,Da.material=this.material,Da.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ua.copy(this.boundingSphere),Ua.applyMatrix4(n),e.ray.intersectsSphere(Ua)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Nr),fp.multiplyMatrices(n,Nr),Da.matrixWorld=fp,Da.raycast(e,Ml);for(let o=0,l=Ml.length;o<l;o++){let a=Ml[o];a.instanceId=r,a.object=this,t.push(a)}Ml.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ht(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ti(new Float32Array(i*this.count),i,this.count,ac,mn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let l=this.geometry.morphTargetsRelative?1:1-o,a=i*e;return r[a]=l,r.set(n,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},js=new Bn,zg=new Ge(.5,.5),bl=new k,Ns=class{constructor(e=new xi,t=new xi,n=new xi,i=new xi,r=new xi,o=new xi){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(i),l[4].copy(r),l[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Qn,n=!1){let i=this.planes,r=e.elements,o=r[0],l=r[1],a=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],x=r[9],m=r[10],g=r[11],v=r[12],_=r[13],M=r[14],w=r[15];if(i[0].setComponents(c-o,d-h,g-p,w-v).normalize(),i[1].setComponents(c+o,d+h,g+p,w+v).normalize(),i[2].setComponents(c+l,d+f,g+x,w+_).normalize(),i[3].setComponents(c-l,d-f,g-x,w-_).normalize(),n)i[4].setComponents(a,u,m,M).normalize(),i[5].setComponents(c-a,d-u,g-m,w-M).normalize();else if(i[4].setComponents(c-a,d-u,g-m,w-M).normalize(),t===Qn)i[5].setComponents(c+a,d+u,g+m,w+M).normalize();else if(t===kr)i[5].setComponents(a,u,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),js.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),js.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(js)}intersectsSprite(e){js.center.set(0,0,0);let t=zg.distanceTo(e.center);return js.radius=.7071067811865476+t,js.applyMatrix4(e.matrixWorld),this.intersectsSphere(js)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(bl.x=i.normal.x>0?e.max.x:e.min.x,bl.y=i.normal.y>0?e.max.y:e.min.y,bl.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(bl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},pp=new Ae,Vl=class s{constructor(){this.coordinateSystem=Qn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];pp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Ns),n[i].setFromProjectionMatrix(pp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Ns),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var $r=class extends zn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new De(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Hl=new k,Wl=new k,mp=new Ae,Fa=new ir,wl=new Bn,mu=new k,gp=new k,sr=class extends Xt{constructor(e=new rt,t=new $r){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Hl.fromBufferAttribute(t,i-1),Wl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Hl.distanceTo(Wl);e.setAttribute("lineDistance",new He(n,1))}else Oe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wl.copy(n.boundingSphere),wl.applyMatrix4(i),wl.radius+=r,e.ray.intersectsSphere(wl)===!1)return;mp.copy(i).invert(),Fa.copy(e.ray).applyMatrix4(mp);let l=r/i.getMaxScaleOnAxis(),a=l*l,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=d,m=p-1;x<m;x+=c){let g=h.getX(x),v=h.getX(x+1),_=Sl(this,e,Fa,a,g,v,x);_&&t.push(_)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(d),g=Sl(this,e,Fa,a,x,m,p-1);g&&t.push(g)}}else{let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=d,m=p-1;x<m;x+=c){let g=Sl(this,e,Fa,a,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=Sl(this,e,Fa,a,p-1,d,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let l=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Sl(s,e,t,n,i,r,o){let l=s.geometry.attributes.position;if(Hl.fromBufferAttribute(l,i),Wl.fromBufferAttribute(l,r),t.distanceSqToSegment(Hl,Wl,mu,gp)>n)return;mu.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(mu);if(!(c<e.near||c>e.far))return{distance:c,point:gp.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var xp=new k,vp=new k,Ya=class extends sr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)xp.fromBufferAttribute(t,i),vp.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+xp.distanceTo(vp);e.setAttribute("lineDistance",new He(n,1))}else Oe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},$a=class extends sr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Zr=class extends zn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},yp=new Ae,wu=new ir,Tl=new Bn,Al=new k,Za=class extends Xt{constructor(e=new rt,t=new Zr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Tl.copy(n.boundingSphere),Tl.applyMatrix4(i),Tl.radius+=r,e.ray.intersectsSphere(Tl)===!1)return;yp.copy(i).invert(),wu.copy(e.ray).applyMatrix4(yp);let l=r/i.getMaxScaleOnAxis(),a=l*l,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=u,x=d;p<x;p++){let m=c.getX(p);Al.fromBufferAttribute(f,m),_p(Al,m,a,i,e,t,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let p=u,x=d;p<x;p++)Al.fromBufferAttribute(f,p),_p(Al,p,a,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let l=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function _p(s,e,t,n,i,r,o){let l=wu.distanceSqToPoint(s);if(l<t){let a=new k;wu.closestPointToPoint(s,a),a.applyMatrix4(n);let c=i.ray.origin.distanceTo(a);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:a,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ka=class extends Qt{constructor(e=[],t=xs,n,i,r,o,l,a,c,h){super(e,t,n,i,r,o,l,a,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Mi=class extends Qt{constructor(e,t,n,i,r,o,l,a,c){super(e,t,n,i,r,o,l,a,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var bi=class extends Qt{constructor(e,t,n=$n,i,r,o,l=Ft,a=Ft,c,h=Bi,f=1){if(h!==Bi&&h!==Wi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,i,r,o,l,a,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Hr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ja=class extends bi{constructor(e,t=$n,n=xs,i,r,o=Ft,l=Ft,a,c=Bi){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,i,r,o,l,a,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ja=class extends Qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Yt=class s extends rt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let l=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let a=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(a),this.setAttribute("position",new He(c,3)),this.setAttribute("normal",new He(h,3)),this.setAttribute("uv",new He(f,2));function p(x,m,g,v,_,M,w,b,y,S,I){let E=M/y,F=w/S,O=M/2,T=w/2,P=b/2,D=y+1,R=S+1,A=0,C=0,U=new k;for(let B=0;B<R;B++){let V=B*F-T;for(let X=0;X<D;X++){let J=X*E-O;U[x]=J*v,U[m]=V*_,U[g]=P,c.push(U.x,U.y,U.z),U[x]=0,U[m]=0,U[g]=b>0?1:-1,h.push(U.x,U.y,U.z),f.push(X/y),f.push(1-B/S),A+=1}}for(let B=0;B<S;B++)for(let V=0;V<y;V++){let X=u+V+D*B,J=u+V+D*(B+1),W=u+(V+1)+D*(B+1),K=u+(V+1)+D*B;a.push(X,J,K),a.push(J,W,K),C+=6}l.addGroup(d,C,I),d+=C,u+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Qa=class s extends rt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],l=[],a=[],c=new k,h=new Ge;o.push(0,0,0),l.push(0,0,1),a.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let d=n+f/t*i;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),l.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,a.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new He(o,3)),this.setAttribute("normal",new He(l,3)),this.setAttribute("uv",new He(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ke=class s extends rt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,l=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:l,thetaLength:a};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,x=[],m=n/2,g=0;v(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new He(f,3)),this.setAttribute("normal",new He(u,3)),this.setAttribute("uv",new He(d,2));function v(){let M=new k,w=new k,b=0,y=(t-e)/n;for(let S=0;S<=r;S++){let I=[],E=S/r,F=E*(t-e)+e;for(let O=0;O<=i;O++){let T=O/i,P=T*a+l,D=Math.sin(P),R=Math.cos(P);w.x=F*D,w.y=-E*n+m,w.z=F*R,f.push(w.x,w.y,w.z),M.set(D,y,R).normalize(),u.push(M.x,M.y,M.z),d.push(T,1-E),I.push(p++)}x.push(I)}for(let S=0;S<i;S++)for(let I=0;I<r;I++){let E=x[I][S],F=x[I+1][S],O=x[I+1][S+1],T=x[I][S+1];(e>0||I!==0)&&(h.push(E,F,T),b+=3),(t>0||I!==r-1)&&(h.push(F,O,T),b+=3)}c.addGroup(g,b,0),g+=b}function _(M){let w=p,b=new Ge,y=new k,S=0,I=M===!0?e:t,E=M===!0?1:-1;for(let O=1;O<=i;O++)f.push(0,m*E,0),u.push(0,E,0),d.push(.5,.5),p++;let F=p;for(let O=0;O<=i;O++){let P=O/i*a+l,D=Math.cos(P),R=Math.sin(P);y.x=I*R,y.y=m*E,y.z=I*D,f.push(y.x,y.y,y.z),u.push(0,E,0),b.x=D*.5+.5,b.y=R*.5*E+.5,d.push(b.x,b.y),p++}for(let O=0;O<i;O++){let T=w+O,P=F+O;M===!0?h.push(P,P+1,T):h.push(P+1,P,T),S+=3}c.addGroup(g,S,M===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},wi=class s extends Ke{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,l=Math.PI*2){super(0,e,t,n,i,r,o,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:l}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var xn=class s extends rt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,l=Math.floor(n),a=Math.floor(i),c=l+1,h=a+1,f=e/l,u=t/a,d=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let v=g*u-o;for(let _=0;_<c;_++){let M=_*f-r;p.push(M,-v,0),x.push(0,0,1),m.push(_/l),m.push(1-g/a)}}for(let g=0;g<a;g++)for(let v=0;v<l;v++){let _=v+c*g,M=v+c*(g+1),w=v+1+c*(g+1),b=v+1+c*g;d.push(_,M,b),d.push(M,w,b)}this.setIndex(d),this.setAttribute("position",new He(p,3)),this.setAttribute("normal",new He(x,3)),this.setAttribute("uv",new He(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var ni=class s extends rt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let a=Math.min(o+l,Math.PI),c=0,h=[],f=new k,u=new k,d=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let v=[],_=g/n,M=o+_*l,w=e*Math.cos(M),b=Math.sqrt(e*e-w*w),y=0;g===0&&o===0?y=.5/t:g===n&&a===Math.PI&&(y=-.5/t);for(let S=0;S<=t;S++){let I=S/t,E=i+I*r;f.x=-b*Math.cos(E),f.y=w,f.z=b*Math.sin(E),p.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),m.push(I+y,1-_),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){let _=h[g][v+1],M=h[g][v],w=h[g+1][v],b=h[g+1][v+1];(g!==0||o>0)&&d.push(_,M,b),(g!==n-1||a<Math.PI)&&d.push(M,w,b)}this.setIndex(d),this.setAttribute("position",new He(p,3)),this.setAttribute("normal",new He(x,3)),this.setAttribute("uv",new He(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var eo=class s extends rt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,o=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:l},n=Math.floor(n),i=Math.floor(i);let a=[],c=[],h=[],f=[],u=new k,d=new k,p=new k;for(let x=0;x<=n;x++){let m=o+x/n*l;for(let g=0;g<=i;g++){let v=g/i*r;d.x=(e+t*Math.cos(m))*Math.cos(v),d.y=(e+t*Math.cos(m))*Math.sin(v),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),p.subVectors(d,u).normalize(),h.push(p.x,p.y,p.z),f.push(g/i),f.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=i;m++){let g=(i+1)*x+m-1,v=(i+1)*(x-1)+m-1,_=(i+1)*(x-1)+m,M=(i+1)*x+m;a.push(g,v,M),a.push(v,_,M)}this.setIndex(a),this.setAttribute("position",new He(c,3)),this.setAttribute("normal",new He(h,3)),this.setAttribute("uv",new He(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function fr(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(Mp(i))i.isRenderTargetTexture?(Oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Mp(i[0])){let r=[];for(let o=0,l=i.length;o<l;o++)r[o]=i[o].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function wn(s){let e={};for(let t=0;t<s.length;t++){let n=fr(s[t]);for(let i in n)e[i]=n[i]}return e}function Mp(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function kg(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function af(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var fm={clone:fr,merge:wn},Gg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,sn=class extends zn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gg,this.fragmentShader=Vg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fr(e.uniforms),this.uniformsGroups=kg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new De().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ge().fromArray(i.value);break;case"v3":this.uniforms[n].value=new k().fromArray(i.value);break;case"v4":this.uniforms[n].value=new ft().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Qe().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ae().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ql=class extends sn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Xe=class extends zn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kc,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Lt=class extends Xe{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ge(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new De(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new De(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new De(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return ht(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ei('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ei('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ds=class extends zn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Xl=class extends zn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ls(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Oa(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function Hg(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function bp(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let l=t[r]*e;for(let a=0;a!==e;++a)i[o++]=s[l+a]}return i}function Wg(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var Gi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let l=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let a=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let l=n+o>>>1;e<t[l]?o=l:n=l+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Yl=class extends Gi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_u,endingEnd:_u}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,l=i[r],a=i[o];if(l===void 0)switch(this.getSettings_().endingStart){case Mu:r=e,l=2*t-n;break;case bu:r=i.length-2,l=t+i[r]-i[r+1];break;default:r=e,l=n}if(a===void 0)switch(this.getSettings_().endingEnd){case Mu:o=e,a=2*n-t;break;case bu:o=1,a=n+i[1]-i[0];break;default:o=e-1,a=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(a-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,c=a-l,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-t)/(i-t),x=p*p,m=x*p,g=-u*m+2*u*x-u*p,v=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*p+1,_=(-1-d)*m+(1.5+d)*x+.5*p,M=d*m-d*x;for(let w=0;w!==l;++w)r[w]=g*o[h+w]+v*o[c+w]+_*o[a+w]+M*o[f+w];return r}},$l=class extends Gi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,c=a-l,h=(n-t)/(i-t),f=1-h;for(let u=0;u!==l;++u)r[u]=o[c+u]*f+o[a+u]*h;return r}},Zl=class extends Gi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Kl=class extends Gi{interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,c=a-l,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(n-t)/(i-t),x=1-p;for(let m=0;m!==l;++m)r[m]=o[c+m]*x+o[a+m]*p;return r}let u=l*2,d=e-1;for(let p=0;p!==l;++p){let x=o[c+p],m=o[a+p],g=d*u+p*2,v=f[g],_=f[g+1],M=e*u+p*2,w=h[M],b=h[M+1],y=Xg(n,t,v,w,i);r[p]=dm(y,x,_,b,m)}return r}};function dm(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function qg(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function Xg(s,e,t,n,i){let r=(s-e)/(i-e);for(let o=0;o<8;o++){let l=dm(r,e,t,n,i)-s;if(Math.abs(l)<1e-10)break;let a=qg(r,e,t,n,i);if(Math.abs(a)<1e-10)break;r=Math.max(0,Math.min(1,r-l/a))}return r}var kn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ls(t,this.TimeBufferType),this.values=Ls(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ls(e.times,Array),values:Ls(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Oa(e.settings)&&(n.settings={inTangents:Ls(e.settings.inTangents,Array),outTangents:Ls(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Zl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new $l(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Yl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Kl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Qs:t=this.InterpolantFactoryMethodDiscrete;break;case er:t=this.InterpolantFactoryMethodLinear;break;case Pl:t=this.InterpolantFactoryMethodSmooth;break;case yu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Oe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qs;case this.InterpolantFactoryMethodLinear:return er;case this.InterpolantFactoryMethodSmooth:return Pl;case this.InterpolantFactoryMethodBezier:return yu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Oa(this.settings)&&(wp(this.settings.inTangents,e),wp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Oa(this.settings)&&(Sp(this.settings.inTangents,e),Sp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Ze("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let l=0;l!==r;l++){let a=n[l];if(typeof a=="number"&&isNaN(a)){Ze("KeyframeTrack: Time is not a valid number.",this,l,a),e=!1;break}if(o!==null&&o>a){Ze("KeyframeTrack: Out of order keys.",this,l,a,o),e=!1;break}o=a}if(i!==void 0&&ig(i))for(let l=0,a=i.length;l!==a;++l){let c=i[l];if(isNaN(c)){Ze("KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Pl,r=e.length-1,o=1;for(let l=1;l<r;++l){let a=!1,c=e[l],h=e[l+1];if(c!==h&&(l!==1||c!==e[0]))if(i)a=!0;else{let f=l*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){let x=t[f+p];if(x!==t[u+p]||x!==t[d+p]){a=!0;break}}}if(a){if(l!==o){e[o]=e[l];let f=l*n,u=o*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let l=r*n,a=o*n,c=0;c!==n;++c)t[a+c]=t[l+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Oa(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function wp(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function Sp(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}kn.prototype.ValueTypeName="";kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=er;var fs=class extends kn{constructor(e,t,n){super(e,t,n)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=Qs;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var to=class extends kn{constructor(e,t,n,i){super(e,t,n,i)}};to.prototype.ValueTypeName="color";var ds=class extends kn{constructor(e,t,n,i){super(e,t,n,i)}};ds.prototype.ValueTypeName="number";var Jl=class extends Gi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=(n-t)/(i-t),c=e*l;for(let h=c+l;c!==h;c+=4)ut.slerpFlat(r,0,o,c-l,o,c,a);return r}},ps=class extends kn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Jl(this.times,this.values,this.getValueSize(),e)}};ps.prototype.ValueTypeName="quaternion";ps.prototype.InterpolantFactoryMethodSmooth=void 0;var ms=class extends kn{constructor(e,t,n){super(e,t,n)}};ms.prototype.ValueTypeName="string";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=Qs;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Us=class extends kn{constructor(e,t,n,i){super(e,t,n,i)}};Us.prototype.ValueTypeName="vector";var no=class{constructor(e="",t=-1,n=[],i=jp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Xi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,l=n.length;o!==l;++o)t.push($g(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(kn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let l=0;l<r;l++){let a=[],c=[];a.push((l+r-1)%r,l,(l+1)%r),c.push(0,1,0);let h=Hg(a);a=bp(a,1,h),c=bp(c,1,h),!i&&a[0]===0&&(a.push(r),c.push(c[0])),o.push(new ds(".morphTargetInfluences["+t[l].name+"]",a,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let l=0,a=e.length;l<a;l++){let c=e[l],h=c.name.match(r);if(h&&h.length>1){let f=h[1],u=i[f];u||(i[f]=u=[]),u.push(c)}}let o=[];for(let l in i)o.push(this.CreateFromMorphTargetSequence(l,i[l],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Yg(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ds;case"vector":case"vector2":case"vector3":case"vector4":return Us;case"color":return to;case"quaternion":return ps;case"bool":case"boolean":return fs;case"string":return ms}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function $g(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Yg(s.type);if(s.times===void 0){let n=[],i=[];Wg(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),Oa(s.settings)&&(t.settings={inTangents:Ls(s.settings.inTangents,Float32Array),outTangents:Ls(s.settings.outTangents,Float32Array)}),t}var Oi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(Tp(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!Tp(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Tp(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var jl=class{constructor(e,t,n){let i=this,r=!1,o=0,l=0,a,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,l),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,l),o===l&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},pm=new jl,Vi=class{constructor(e){this.manager=e!==void 0?e:pm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Vi.DEFAULT_MATERIAL_NAME="__DEFAULT";var ls={},Su=class extends Error{constructor(e,t){super(e),this.response=t}},Kr=class extends Vi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Oi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(ls[e]!==void 0){ls[e].push({onLoad:t,onProgress:n,onError:i});return}ls[e]=[],ls[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),l=this.mimeType,a=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Oe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=ls[e],f=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=u?parseInt(u):0,p=d!==0,x=0,m=new ReadableStream({start(g){v();function v(){f.read().then(({done:_,value:M})=>{if(_)g.close();else{x+=M.byteLength;let w=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:d});for(let b=0,y=h.length;b<y;b++){let S=h[b];S.onProgress&&S.onProgress(w)}g.enqueue(M),v()}},_=>{g.error(_)})}}});return new Response(m)}else throw new Su(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(a){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,l));case"json":return c.json();default:if(l==="")return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(l),u=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(u);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{Oi.add(`file:${e}`,c);let h=ls[e];delete ls[e];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=ls[e];if(h===void 0)throw this.manager.itemError(e),c;delete ls[e];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Dr=new WeakMap,Ql=class extends Vi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Oi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let f=Dr.get(o);f===void 0&&(f=[],Dr.set(o,f)),f.push({onLoad:t,onError:i})}return o}let l=Gr("img");function a(){h(),t&&t(this);let f=Dr.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}Dr.delete(this),r.manager.itemEnd(e)}function c(f){h(),i&&i(f),Oi.remove(`image:${e}`);let u=Dr.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onError&&p.onError(f)}Dr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){l.removeEventListener("load",a,!1),l.removeEventListener("error",c,!1)}return l.addEventListener("load",a,!1),l.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),Oi.add(`image:${e}`,l),r.manager.itemStart(e),l.fetchPriority=this.priority,l.src=e,l}};var io=class extends Vi{constructor(e){super(e)}load(e,t,n,i){let r=new Qt,o=new Ql(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(l){r.image=l,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Jr=class extends Xt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var gu=new Ae,Ap=new k,Ep=new k,jr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ge(512,512),this.mapType=Gn,this.map=null,this.mapPass=null,this.matrix=new Ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ns,this._frameExtents=new Ge(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ap.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ap),Ep.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ep),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){gu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(gu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,l=i?i.w/r.y:1,a=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===kr||e.reversedDepth?t.set(.5*o,0,0,.5*o+a,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+a,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),t.multiply(gu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},El=new k,Rl=new ut,Fi=new k,so=class extends Xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ae,this.projectionMatrix=new Ae,this.projectionMatrixInverse=new Ae,this.coordinateSystem=Qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(El,Rl,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(El,Rl,Fi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(El,Rl,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(El,Rl,Fi.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Is=new k,Rp=new Ge,Cp=new Ge,jt=class extends so{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=tr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ba*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return tr*2*Math.atan(Math.tan(Ba*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Is.x,Is.y).multiplyScalar(-e/Is.z),Is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Is.x,Is.y).multiplyScalar(-e/Is.z)}getViewSize(e,t){return this.getViewBounds(e,Rp,Cp),t.subVectors(Cp,Rp)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ba*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/a,t-=o.offsetY*n/c,i*=o.width/a,n*=o.height/c}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Tu=class extends jr{constructor(){super(new jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=tr*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ro=class extends Jr{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Tu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Au=class extends jr{constructor(){super(new jt(90,1,.5,500)),this.isPointLightShadow=!0}},ao=class extends Jr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Au}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Si=class extends so{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,l=i+t,a=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,l-=h*this.view.offsetY,a=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Eu=class extends jr{constructor(){super(new Si(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},rr=class extends Jr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.shadow=new Eu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var gs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},ar=class extends rt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var xu=new WeakMap,oo=class extends Vi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Oe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Oe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Oi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{xu.has(o)===!0?(i&&i(xu.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let l={};l.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",l.headers=this.requestHeader,l.priority=this.priority,l.cache=this.cache,l.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let a=fetch(e,l).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Oi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),xu.set(a,c),Oi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Oi.add(`image-bitmap:${e}`,a),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ur=-90,Fr=1,Qr=class extends Xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new jt(Ur,Fr,e,t);i.layers=this.layers,this.add(i);let r=new jt(Ur,Fr,e,t);r.layers=this.layers,this.add(r);let o=new jt(Ur,Fr,e,t);o.layers=this.layers,this.add(o);let l=new jt(Ur,Fr,e,t);l.layers=this.layers,this.add(l);let a=new jt(Ur,Fr,e,t);a.layers=this.layers,this.add(a);let c=new jt(Ur,Fr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,l,a]=t;for(let c of t)this.remove(c);if(e===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,a,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ec=class extends jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var of="\\[\\]\\.:\\/",Zg=new RegExp("["+of+"]","g"),lf="[^"+of+"]",Kg="[^"+of.replace("\\.","")+"]",Jg=/((?:WC+[\/:])*)/.source.replace("WC",lf),jg=/(WCOD+)?/.source.replace("WCOD",Kg),Qg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lf),ex=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lf),tx=new RegExp("^"+Jg+jg+Qg+ex+"$"),nx=["material","materials","bones","map"],Cl=["__proto__","constructor","prototype"],Ru=class{constructor(e,t,n){let i=n||Pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Pt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Zg,"")}static parseTrackName(e){let t=tx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);nx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===t||l.uuid===t)return l;let a=n(l.children);if(a)return a}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Oe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Cl.includes(n)||Cl.includes(t.objectIndex)||Cl.includes(i)||Cl.includes(r)){Ze("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;Ze("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Ze("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pt.Composite=Ru;Pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pt.prototype.GetterByBindingType=[Pt.prototype._getValue_direct,Pt.prototype._getValue_array,Pt.prototype._getValue_arrayElement,Pt.prototype._getValue_toArray];Pt.prototype.SetterByBindingTypeAndVersioning=[[Pt.prototype._setValue_direct,Pt.prototype._setValue_direct_setNeedsUpdate,Pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_array,Pt.prototype._setValue_array_setNeedsUpdate,Pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_arrayElement,Pt.prototype._setValue_arrayElement_setNeedsUpdate,Pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_fromArray,Pt.prototype._setValue_fromArray_setNeedsUpdate,Pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var WM=new Float32Array(1);var Cu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};var cs=ix();function ix(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let a=0;a<256;++a){let c=a-127;c<-27?(n[a]=0,n[a|256]=32768,i[a]=24,i[a|256]=24):c<-14?(n[a]=1024>>-c-14,n[a|256]=1024>>-c-14|32768,i[a]=-c-1,i[a|256]=-c-1):c<=15?(n[a]=c+15<<10,n[a|256]=c+15<<10|32768,i[a]=13,i[a|256]=13):c<128?(n[a]=31744,n[a|256]=64512,i[a]=24,i[a|256]=24):(n[a]=31744,n[a|256]=64512,i[a]=13,i[a|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),l=new Uint32Array(64);for(let a=1;a<1024;++a){let c=a<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[a]=c|h}for(let a=1024;a<2048;++a)r[a]=939524096+(a-1024<<13);for(let a=1;a<31;++a)o[a]=a<<23;o[31]=1199570944,o[32]=2147483648;for(let a=33;a<63;++a)o[a]=2147483648+(a-32<<23);o[63]=3347054592;for(let a=1;a<64;++a)a!==32&&(l[a]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:l}}function sx(s){Math.abs(s)>65504&&Oe("DataUtils.toHalfFloat(): Value out of range."),s=ht(s,-65504,65504),cs.floatView[0]=s;let e=cs.uint32View[0],t=e>>23&511;return cs.baseTable[t]+((e&8388607)>>cs.shiftTable[t])}function rx(s){let e=s>>10;return cs.uint32View[0]=cs.mantissaTable[cs.offsetTable[e]+(s&1023)]+cs.exponentTable[e],cs.floatView[0]}var ea=class{static toHalfFloat(e){return sx(e)}static fromHalfFloat(e){return rx(e)}};function cf(s,e,t,n){let i=ax(n);switch(t){case $u:return s*e;case ac:return s*e/i.components*i.byteLength;case oc:return s*e/i.components*i.byteLength;case Os:return s*e*2/i.components*i.byteLength;case lc:return s*e*2/i.components*i.byteLength;case Zu:return s*e*3/i.components*i.byteLength;case rn:return s*e*4/i.components*i.byteLength;case cc:return s*e*4/i.components*i.byteLength;case fo:case po:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case mo:case go:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case uc:case dc:return Math.max(s,16)*Math.max(e,8)/4;case hc:case fc:return Math.max(s,8)*Math.max(e,8)/2;case pc:case mc:case xc:case vc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case gc:case xo:case yc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case _c:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Mc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case bc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case wc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Sc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Tc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Ac:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Ec:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Rc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Cc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Pc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Ic:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Lc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Nc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Dc:case Uc:case Fc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Oc:case Bc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case vo:case zc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ax(s){switch(s){case Gn:case Wu:return{byteLength:1,components:1};case sa:case qu:case en:return{byteLength:2,components:1};case sc:case rc:return{byteLength:2,components:4};case $n:case ic:case mn:return{byteLength:4,components:1};case Xu:case Yu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Fm(){let s=null,e=!1,t=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),t(r,o)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function lx(s){let e=new WeakMap;function t(a,c){let h=a.array,f=a.usage,u=h.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,h,f),a.onUploadCallback();let p;if(h instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=s.HALF_FLOAT;else if(h instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=s.SHORT;else if(h instanceof Uint32Array)p=s.UNSIGNED_INT;else if(h instanceof Int32Array)p=s.INT;else if(h instanceof Int8Array)p=s.BYTE;else if(h instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,h){let f=c.array,u=c.updateRanges;if(s.bindBuffer(h,a),u.length===0)s.bufferSubData(h,0,f);else{u.sort(i);let d=0;for(let p=1;p<u.length;p++){let x=u[d],m=u[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++d,u[d]=m)}u.length=d+1;for(let p=0,x=u.length;p<x;p++){let m=u[p];s.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a,c){return a.start-c.start}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function l(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=e.get(a);if(h===void 0)e.set(a,t(a,c));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,c),h.version=a.version}}return{get:r,remove:o,update:l}}var cx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hx=`#ifdef USE_ALPHAHASH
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
#endif`,ux=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,px=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mx=`#ifdef USE_AOMAP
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
#endif`,gx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xx=`#ifdef USE_BATCHING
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
#endif`,vx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_x=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bx=`#ifdef USE_IRIDESCENCE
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
#endif`,wx=`#ifdef USE_BUMPMAP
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
#endif`,Sx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Tx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ax=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ex=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Cx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Px=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ix=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Lx=`#define PI 3.141592653589793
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
} // validated`,Nx=`vec3 transformedNormal = objectNormal;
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
#endif`,Dx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ux=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ox=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bx="gl_FragColor = linearToOutputTexel( gl_FragColor );",zx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kx=`#ifdef USE_ENVMAP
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
#endif`,Gx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Vx=`#ifdef USE_ENVMAP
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
#endif`,Hx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wx=`#ifdef USE_ENVMAP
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
#endif`,qx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$x=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zx=`#ifdef USE_GRADIENTMAP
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
}`,Kx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ev=`#ifdef USE_ANISOTROPY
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
#endif`,tv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,iv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rv=`PhysicalMaterial material;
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
#endif`,av=`uniform sampler2D dfgLUT;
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
}`,ov=`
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
#endif`,lv=`#if defined( RE_IndirectDiffuse )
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
#endif`,cv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,uv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vv=`#if defined( USE_POINTS_UV )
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
#endif`,yv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_v=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bv=`#if defined( USE_MORPHCOLORS )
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
#endif`,wv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sv=`#ifdef USE_MORPHTARGETS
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
#endif`,Tv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Av=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ev=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Rv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Iv=`#ifdef USE_NORMALMAP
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
#endif`,Lv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Nv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Uv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ov=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Bv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Yv=`float getShadowMask() {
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
}`,$v=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zv=`#ifdef USE_SKINNING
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
#endif`,Kv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jv=`#ifdef USE_SKINNING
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
#endif`,jv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ey=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ty=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ny=`#ifdef USE_TRANSMISSION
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
#endif`,iy=`#ifdef USE_TRANSMISSION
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
#endif`,sy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ry=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ay=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,oy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ly=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cy=`uniform sampler2D t2D;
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
}`,hy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uy=`uniform float backgroundBlurriness;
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
}`,fy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,py=`#include <common>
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
}`,my=`#if DEPTH_PACKING == 3200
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
}`,gy=`#define DISTANCE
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
}`,xy=`#define DISTANCE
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
}`,vy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_y=`uniform float scale;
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
}`,My=`uniform vec3 diffuse;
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
}`,by=`#include <common>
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
}`,wy=`uniform vec3 diffuse;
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
}`,Sy=`#define LAMBERT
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
}`,Ty=`#define LAMBERT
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
}`,Ay=`#define MATCAP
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
}`,Ey=`#define MATCAP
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
}`,Ry=`#define NORMAL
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
}`,Cy=`#define NORMAL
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
}`,Py=`#define PHONG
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
}`,Iy=`#define PHONG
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
}`,Ly=`#define STANDARD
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
}`,Ny=`#define STANDARD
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
}`,Dy=`#define TOON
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
}`,Uy=`#define TOON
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
}`,Fy=`uniform float size;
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
}`,Oy=`uniform vec3 diffuse;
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
}`,By=`#include <common>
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
}`,zy=`uniform vec3 color;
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
}`,ky=`uniform float rotation;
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
}`,Gy=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:cx,alphahash_pars_fragment:hx,alphamap_fragment:ux,alphamap_pars_fragment:fx,alphatest_fragment:dx,alphatest_pars_fragment:px,aomap_fragment:mx,aomap_pars_fragment:gx,batching_pars_vertex:xx,batching_vertex:vx,begin_vertex:yx,beginnormal_vertex:_x,bsdfs:Mx,iridescence_fragment:bx,bumpmap_pars_fragment:wx,clipping_planes_fragment:Sx,clipping_planes_pars_fragment:Tx,clipping_planes_pars_vertex:Ax,clipping_planes_vertex:Ex,color_fragment:Rx,color_pars_fragment:Cx,color_pars_vertex:Px,color_vertex:Ix,common:Lx,defaultnormal_vertex:Nx,displacementmap_pars_vertex:Dx,displacementmap_vertex:Ux,emissivemap_fragment:Fx,emissivemap_pars_fragment:Ox,colorspace_fragment:Bx,colorspace_pars_fragment:zx,envmap_fragment:kx,envmap_common_pars_fragment:Gx,envmap_pars_fragment:Vx,envmap_pars_vertex:Hx,envmap_physical_pars_fragment:ev,envmap_vertex:Wx,fog_vertex:qx,fog_pars_vertex:Xx,fog_fragment:Yx,fog_pars_fragment:$x,gradientmap_pars_fragment:Zx,lightmap_pars_fragment:Kx,lights_lambert_fragment:Jx,lights_lambert_pars_fragment:jx,lights_pars_begin:Qx,lights_toon_fragment:tv,lights_toon_pars_fragment:nv,lights_phong_fragment:iv,lights_phong_pars_fragment:sv,lights_physical_fragment:rv,lights_physical_pars_fragment:av,lights_fragment_begin:ov,lights_fragment_maps:lv,lights_fragment_end:cv,lightprobes_pars_fragment:hv,logdepthbuf_fragment:uv,logdepthbuf_pars_fragment:fv,logdepthbuf_pars_vertex:dv,logdepthbuf_vertex:pv,map_fragment:mv,map_pars_fragment:gv,map_particle_fragment:xv,map_particle_pars_fragment:vv,metalnessmap_fragment:yv,metalnessmap_pars_fragment:_v,morphinstance_vertex:Mv,morphcolor_vertex:bv,morphnormal_vertex:wv,morphtarget_pars_vertex:Sv,morphtarget_vertex:Tv,normal_fragment_begin:Av,normal_fragment_maps:Ev,normal_pars_fragment:Rv,normal_pars_vertex:Cv,normal_vertex:Pv,normalmap_pars_fragment:Iv,clearcoat_normal_fragment_begin:Lv,clearcoat_normal_fragment_maps:Nv,clearcoat_pars_fragment:Dv,iridescence_pars_fragment:Uv,opaque_fragment:Fv,packing:Ov,premultiplied_alpha_fragment:Bv,project_vertex:zv,dithering_fragment:kv,dithering_pars_fragment:Gv,roughnessmap_fragment:Vv,roughnessmap_pars_fragment:Hv,shadowmap_pars_fragment:Wv,shadowmap_pars_vertex:qv,shadowmap_vertex:Xv,shadowmask_pars_fragment:Yv,skinbase_vertex:$v,skinning_pars_vertex:Zv,skinning_vertex:Kv,skinnormal_vertex:Jv,specularmap_fragment:jv,specularmap_pars_fragment:Qv,tonemapping_fragment:ey,tonemapping_pars_fragment:ty,transmission_fragment:ny,transmission_pars_fragment:iy,uv_pars_fragment:sy,uv_pars_vertex:ry,uv_vertex:ay,worldpos_vertex:oy,background_vert:ly,background_frag:cy,backgroundCube_vert:hy,backgroundCube_frag:uy,cube_vert:fy,cube_frag:dy,depth_vert:py,depth_frag:my,distance_vert:gy,distance_frag:xy,equirect_vert:vy,equirect_frag:yy,linedashed_vert:_y,linedashed_frag:My,meshbasic_vert:by,meshbasic_frag:wy,meshlambert_vert:Sy,meshlambert_frag:Ty,meshmatcap_vert:Ay,meshmatcap_frag:Ey,meshnormal_vert:Ry,meshnormal_frag:Cy,meshphong_vert:Py,meshphong_frag:Iy,meshphysical_vert:Ly,meshphysical_frag:Ny,meshtoon_vert:Dy,meshtoon_frag:Uy,points_vert:Fy,points_frag:Oy,shadow_vert:By,shadow_frag:zy,sprite_vert:ky,sprite_frag:Gy},wo=class extends qt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ka(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Yt(5,5,5),r=new sn({name:"CubemapFromEquirect",uniforms:fr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:vn,blending:lr});r.uniforms.tEquirect.value=t;let o=new tt(i,r),l=t.minFilter;return t.minFilter===cn&&(t.minFilter=It),new Qr(1,10,this).update(e,o),t.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},qc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Qr(1,10,null),this._boxMesh=new tt(new Yt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===xs||e.mapping===Fs?(this._cubemapMaterial===null&&(this._cubemapMaterial=gm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=mm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Xc(s,e,t){return new wo(s,{minFilter:cn,generateMipmaps:e,type:en,colorSpace:Un,depthBuffer:t})}function la(s,e,t){return new sn({name:s,uniforms:e,vertexShader:it.cube_vert,fragmentShader:t,side:vn,blending:lr,depthTest:!1,depthWrite:!1})}function mm(s){return la(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function gm(s){return la(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Vy=256,xm=256,Hy=512,ff=class{constructor(e){this._cubeMapGenerator=new qc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,o=Math.min(Math.max(_o(6/r),16),Vy),l=Math.min(2*o,xm),a=2/l,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-a*a/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Xc(o,!1,!1),n.texture.minFilter=It);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Wy());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/l),u.sourceSize.value=l,u.radius.value=o>16?Math.ceil(4*h/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===xs||e.mapping===Fs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(_o(i),xm),Hy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Xc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Wy(){return la("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var we={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new Ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new Ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},$i={basic:{uniforms:wn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:wn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new De(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:wn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:wn([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:wn([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new De(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:wn([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:wn([we.points,we.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:wn([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:wn([we.common,we.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:wn([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:wn([we.sprite,we.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:wn([we.common,we.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:wn([we.lights,we.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};$i.physical={uniforms:wn([$i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new Ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new Ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new Ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var Hc={r:0,b:0,g:0},qy=new Ae,Om=new Qe;Om.set(-1,0,0,0,1,0,0,0,1);function Xy(s,e,t,n,i,r){let o=new De(0),l=i===!0?0:1,a,c,h=null,f=0,u=null,d=new WeakMap,p=null;function x(w){let b=w.isScene===!0?w.background:null;if(b&&b.isTexture){let y=b.mapping;(y===xs||y===Fs||y===hr||y===ho)&&w.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(w):b=e.get(b)}return b}function m(w){let b=w.background,y=d.get(w);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},d.set(w,y));let S=w.backgroundBlurriness;if(y.texture!==b||y.version!==b.pmremVersion||y.blurriness!==S){let I=b.image;if(!(I&&(b.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;p===null&&(p=new ff(s)),y.renderTarget=p.fromTexture(b,S,y.renderTarget),y.texture!==b&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),b.addEventListener("dispose",y.onTextureDispose),y.texture=b),y.version=b.pmremVersion,y.blurriness=S}return y.renderTarget.texture}function g(w){let b=!1,y=x(w);y===null?_(o,l):y&&y.isColor&&(_(y,1),b=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(w,b){let y=x(b);y&&y.isCubeTexture?(c===void 0&&(c=new tt(new Yt(1,1,1),new sn({name:"BackgroundCubeMaterial",uniforms:fr($i.backgroundCube.uniforms),vertexShader:$i.backgroundCube.vertexShader,fragmentShader:$i.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,I,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(qy.makeRotationFromEuler(b.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Om),c.material.toneMapped=ct.getTransfer(y.colorSpace)!==wt,(h!==y||f!==y.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=y,f=y.version,u=s.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(a===void 0&&(a=new tt(new xn(2,2),new sn({name:"BackgroundMaterial",uniforms:fr($i.background.uniforms),vertexShader:$i.background.vertexShader,fragmentShader:$i.background.fragmentShader,side:Hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=y,a.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,a.material.toneMapped=ct.getTransfer(y.colorSpace)!==wt,y.matrixAutoUpdate===!0&&y.updateMatrix(),a.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||f!==y.version||u!==s.toneMapping)&&(a.material.needsUpdate=!0,h=y,f=y.version,u=s.toneMapping),a.layers.enableAll(),w.unshift(a,a.geometry,a.material,0,0,null))}function _(w,b){w.getRGB(Hc,af(s)),t.buffers.color.setClear(Hc.r,Hc.g,Hc.b,b,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(w,b=1){o.set(w),l=b,_(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,_(o,l)},render:g,addToRenderList:v,dispose:M}}function Yy(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null),r=i,o=!1;function l(F,O,T,P,D){let R=!1,A=f(F,P,T,O);r!==A&&(r=A,c(r.object)),R=d(F,P,T,D),R&&p(F,P,T,D),D!==null&&e.update(D,s.ELEMENT_ARRAY_BUFFER),(R||o)&&(o=!1,M(F,O,T,P),D!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function a(){return s.createVertexArray()}function c(F){return s.bindVertexArray(F)}function h(F){return s.deleteVertexArray(F)}function f(F,O,T,P){let D=P.wireframe===!0,R=n[O.id];R===void 0&&(R={},n[O.id]=R);let A=F.isInstancedMesh===!0?F.id:0,C=R[A];C===void 0&&(C={},R[A]=C);let U=C[T.id];U===void 0&&(U={},C[T.id]=U);let B=U[D];return B===void 0&&(B=u(a()),U[D]=B),B}function u(F){let O=[],T=[],P=[];for(let D=0;D<t;D++)O[D]=0,T[D]=0,P[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:T,attributeDivisors:P,object:F,attributes:{},index:null}}function d(F,O,T,P){let D=r.attributes,R=O.attributes,A=0,C=T.getAttributes();for(let U in C)if(C[U].location>=0){let V=D[U],X=R[U];if(X===void 0&&(U==="instanceMatrix"&&F.instanceMatrix&&(X=F.instanceMatrix),U==="instanceColor"&&F.instanceColor&&(X=F.instanceColor)),V===void 0||V.attribute!==X||X&&V.data!==X.data)return!0;A++}return r.attributesNum!==A||r.index!==P}function p(F,O,T,P){let D={},R=O.attributes,A=0,C=T.getAttributes();for(let U in C)if(C[U].location>=0){let V=R[U];V===void 0&&(U==="instanceMatrix"&&F.instanceMatrix&&(V=F.instanceMatrix),U==="instanceColor"&&F.instanceColor&&(V=F.instanceColor));let X={};X.attribute=V,V&&V.data&&(X.data=V.data),D[U]=X,A++}r.attributes=D,r.attributesNum=A,r.index=P}function x(){let F=r.newAttributes;for(let O=0,T=F.length;O<T;O++)F[O]=0}function m(F){g(F,0)}function g(F,O){let T=r.newAttributes,P=r.enabledAttributes,D=r.attributeDivisors;T[F]=1,P[F]===0&&(s.enableVertexAttribArray(F),P[F]=1),D[F]!==O&&(s.vertexAttribDivisor(F,O),D[F]=O)}function v(){let F=r.newAttributes,O=r.enabledAttributes;for(let T=0,P=O.length;T<P;T++)O[T]!==F[T]&&(s.disableVertexAttribArray(T),O[T]=0)}function _(F,O,T,P,D,R,A){A===!0?s.vertexAttribIPointer(F,O,T,D,R):s.vertexAttribPointer(F,O,T,P,D,R)}function M(F,O,T,P){x();let D=P.attributes,R=T.getAttributes(),A=O.defaultAttributeValues;for(let C in R){let U=R[C];if(U.location>=0){let B=D[C];if(B===void 0&&(C==="instanceMatrix"&&F.instanceMatrix&&(B=F.instanceMatrix),C==="instanceColor"&&F.instanceColor&&(B=F.instanceColor)),B!==void 0){let V=B.normalized,X=B.itemSize,J=e.get(B);if(J===void 0)continue;let W=J.buffer,K=J.type,se=J.bytesPerElement,ue=K===s.INT||K===s.UNSIGNED_INT||B.gpuType===ic;if(B.isInterleavedBufferAttribute){let he=B.data,Ee=he.isInterleavedBuffer===!0?he.stride:he.itemSize,me=B.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let re=0;re<U.locationSize;re++)g(U.location+re,he.meshPerAttribute);F.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let re=0;re<U.locationSize;re++)m(U.location+re);s.bindBuffer(s.ARRAY_BUFFER,W);for(let re=0;re<U.locationSize;re++)_(U.location+re,X/U.locationSize,K,V,Ee*se,(me+X/U.locationSize*re)*se,ue)}else{if(B.isInstancedBufferAttribute){for(let he=0;he<U.locationSize;he++)g(U.location+he,B.meshPerAttribute);F.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let he=0;he<U.locationSize;he++)m(U.location+he);s.bindBuffer(s.ARRAY_BUFFER,W);for(let he=0;he<U.locationSize;he++)_(U.location+he,X/U.locationSize,K,V,X*se,X/U.locationSize*he*se,ue)}}else if(A!==void 0){let V=A[C];if(V!==void 0)switch(V.length){case 2:s.vertexAttrib2fv(U.location,V);break;case 3:s.vertexAttrib3fv(U.location,V);break;case 4:s.vertexAttrib4fv(U.location,V);break;default:s.vertexAttrib1fv(U.location,V)}}}}v()}function w(){I();for(let F in n){let O=n[F];for(let T in O){let P=O[T];for(let D in P){let R=P[D];for(let A in R)h(R[A].object),delete R[A];delete P[D]}}delete n[F]}}function b(F){if(n[F.id]===void 0)return;let O=n[F.id];for(let T in O){let P=O[T];for(let D in P){let R=P[D];for(let A in R)h(R[A].object),delete R[A];delete P[D]}}delete n[F.id]}function y(F){for(let O in n){let T=n[O];for(let P in T){let D=T[P];if(D[F.id]===void 0)continue;let R=D[F.id];for(let A in R)h(R[A].object),delete R[A];delete D[F.id]}}}function S(F){for(let O in n){let T=n[O],P=F.isInstancedMesh===!0?F.id:0,D=T[P];if(D!==void 0){for(let R in D){let A=D[R];for(let C in A)h(A[C].object),delete A[C];delete D[R]}delete T[P],Object.keys(T).length===0&&delete n[O]}}}function I(){E(),o=!0,r!==i&&(r=i,c(r.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:l,reset:I,resetDefaultState:E,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function $y(s,e,t){let n;function i(a){n=a}function r(a,c){s.drawArrays(n,a,c),t.update(c,n,1)}function o(a,c,h){h!==0&&(s.drawArraysInstanced(n,a,c,h),t.update(c,n,h))}function l(a,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,a,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];t.update(u,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function Zy(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(y){return!(y!==rn&&n.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(y){let S=y===en&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Gn&&y!==mn&&!S&&n.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function a(y){if(y==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=a(c);h!==c&&(Oe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),b=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:M,maxSamples:w,samples:b}}function Ky(s){let e=this,t=null,n=0,i=!1,r=!1,o=new xi,l=new Qe,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||i;return i=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,g=s.get(f);if(!i||p===null||p.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,_=v*4,M=g.clippingState||null;a.value=M,M=h(p,u,_,d);for(let w=0;w!==_;++w)M[w]=t[w];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){a.value!==t&&(a.value=t,a.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,p){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=a.value,p!==!0||m===null){let g=d+x*4,v=u.matrixWorldInverse;l.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let _=0,M=d;_!==x;++_,M+=4)o.copy(f[_]).applyMatrix4(v,l),o.normal.toArray(m,M),m[M+3]=o.constant}a.value=m,a.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var vm=256,Jy=3,jy=20,Bm=256,zm=16,Qy=3,e1=new k,t1=new De,oa=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new qc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:l=e1}=r,a=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=a.autoClear,u=a.autoClearColor,d=a.autoClearDepth,p=a.autoClearStencil,x=e.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,x===null&&(e.background=a.getClearColor(t1));let m=new Qr(n,i,h);return m.position.copy(l),m.update(a,e),a.autoClear=f,a.autoClearColor=u,a.autoClearDepth=d,a.autoClearStencil=p,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(vm,_o(e))}_fromTexture(e,t){e.mapping===xs||e.mapping===Fs?this._setSize(e.image.length===0?vm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Xc(e,!1,!1),n=Math.log2(e)-Jy;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Xc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=n1(),this._integrationMaterial=i1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/zm);for(let o=0;o<=n;o++){let l=s.lodToRoughness(o,n);if(o>n-Qy)r.roughness.value=l,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let a=l>0?Math.log2(t)+.5*Math.log2(6/(Bm*Math.pow(l,4)))+.5:0;i.roughness.value=l,i.lodBias.value=a,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=s1());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function n1(){return la("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Bm}u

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
	`)}function i1(){return la("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:zm}},`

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
	`)}function s1(){return la("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${jy}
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
	`)}function r1(s){let e=new WeakMap,t=new WeakMap,n=null;function i(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===hr||d===ho)if(e.has(u)){let p=e.get(u).texture;return l(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new wo(p.height);return x.fromEquirectangularTexture(s,u),e.set(u,x),u.addEventListener("dispose",c),l(x.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===hr||d===ho,x=d===xs||d===Fs;if(p||x){let m=t.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new oa(s)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let v=u.image;return p&&v&&v.height>0||x&&v&&a(v)?(n===null&&(n=new oa(s)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function l(u,d){return d===hr?u.mapping=xs:d===ho&&(u.mapping=Fs),u}function a(u){let d=0,p=6;for(let x=0;x<p;x++)u[x]!==void 0&&d++;return d===p}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:f}}function a1(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&ei("WebGLRenderer: "+n+" extension not supported."),i}}}function o1(s,e,t,n){let i={},r=new WeakMap,o=new FinalizationRegistry(p=>delete i[p]);function l(p){a(p.target)}function a(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",l),delete i[p.id],o.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return i[x.id]!==void 0||(x.addEventListener("dispose",l),i[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)e.update(x[m],s.ARRAY_BUFFER)}function f(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=x!==null?x.count:m.count-1,_=m.count>=65535?Xr:qr,M=new _(Math.ceil(v/3)*6,1),w=M.array;if(x!==null){let y=x.array;g=x.version;for(let S=0,I=0;S<v;S+=3){let E=y[S+0],F=y[S+1],O=y[S+2];w[I++]=E,w[I++]=F,w[I++]=F,w[I++]=O,w[I++]=O,w[I++]=E}}else{g=m.version;for(let y=0,S=0;y<v;y+=3){let I=y+0,E=y+1,F=y+2;w[S++]=I,w[S++]=E,w[S++]=E,w[S++]=F,w[S++]=F,w[S++]=I}}M.version=g;let b=r.get(p);b&&e.remove(b),r.set(p,M)}function u(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in i){let x=i[p].deref();x!==void 0&&a(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function l1(s,e,t){let n;function i(f){n=f}let r,o;function l(f){r=f.type,o=f.bytesPerElement}function a(f,u){s.drawElements(n,u,r,f*o),t.update(u,n,1)}function c(f,u,d){d!==0&&(s.drawElementsInstanced(n,u,r,f*o,d),t.update(u,n,d))}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let x=0;for(let m=0;m<d;m++)x+=u[m];t.update(x,n,1)}this.setMode=i,this.setIndex=l,this.render=a,this.renderInstances=c,this.renderMultiDraw=h}function c1(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,l){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=l*(r/3);break;case s.LINES:t.lines+=l*(r/2);break;case s.LINE_STRIP:t.lines+=l*(r-1);break;case s.LINE_LOOP:t.lines+=l*r;break;case s.POINTS:t.points+=l*r;break;default:Ze("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function h1(s,e,t){let n=new WeakMap,i=new ft;function r(o,l,a){let c=o.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(l);if(u===void 0||u.count!==f){let I=function(){y.dispose(),n.delete(l),l.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let d=l.morphAttributes.position!==void 0,p=l.morphAttributes.normal!==void 0,x=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],g=l.morphAttributes.normal||[],v=l.morphAttributes.color||[],_=0;d===!0&&(_=1),p===!0&&(_=2),x===!0&&(_=3);let M=l.attributes.position.count*_,w=1;M>e.maxTextureSize&&(w=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let b=new Float32Array(M*w*4*f),y=new nr(b,M,w,f);y.type=mn,y.needsUpdate=!0;let S=_*4;for(let E=0;E<f;E++){let F=m[E],O=g[E],T=v[E],P=M*w*4*E;for(let D=0;D<F.count;D++){let R=D*S;d===!0&&(i.fromBufferAttribute(F,D),b[P+R+0]=i.x,b[P+R+1]=i.y,b[P+R+2]=i.z,b[P+R+3]=0),p===!0&&(i.fromBufferAttribute(O,D),b[P+R+4]=i.x,b[P+R+5]=i.y,b[P+R+6]=i.z,b[P+R+7]=0),x===!0&&(i.fromBufferAttribute(T,D),b[P+R+8]=i.x,b[P+R+9]=i.y,b[P+R+10]=i.z,b[P+R+11]=T.itemSize===4?i.w:1)}}u={count:f,texture:y,size:new Ge(M,w)},n.set(l,u),l.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=l.morphTargetsRelative?1:1-d;a.getUniforms().setValue(s,"morphTargetBaseInfluence",p),a.getUniforms().setValue(s,"morphTargetInfluences",c)}a.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),a.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function u1(s,e,t,n,i){let r=new WeakMap;function o(c){let h=i.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==h&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function l(){r=new WeakMap}function a(c){let h=c.target;h.removeEventListener("dispose",a),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:l}}var f1={[Fu]:"LINEAR_TONE_MAPPING",[Ou]:"REINHARD_TONE_MAPPING",[Bu]:"CINEON_TONE_MAPPING",[zu]:"ACES_FILMIC_TONE_MAPPING",[Gu]:"AGX_TONE_MAPPING",[Vu]:"NEUTRAL_TONE_MAPPING",[ku]:"CUSTOM_TONE_MAPPING"};function d1(s,e,t,n,i,r){let o=new qt(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,a=null,c=null,h=new rt;h.setAttribute("position",new He([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new He([0,2,0,0,2,0],2));let f=new ql({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new tt(h,f),d=new Si(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,v=null,_=[],M=!1,w=performance.now();this.setSize=function(b,y){o.setSize(b,y),l!==null&&l.setSize(b,y),a!==null&&a.setSize(b,y);for(let S=0;S<_.length;S++){let I=_[S];I.setSize&&I.setSize(b,y)}},this.setEffects=function(b){_=b,M=_.length>0&&_[0].isRenderPass===!0;let y=o.width,S=o.height;_.length>0&&l===null&&(l=new qt(y,S,{type:en,depthBuffer:!1,stencilBuffer:!1}),a=new qt(y,S,{type:en,depthBuffer:!1,stencilBuffer:!1}));let I=i===!0&&_.some(E=>E.needsDepthTexture===!0);I!==(o.depthTexture!==null)&&(I===!0&&c===null&&(c=new bi(y,S),r===!0&&(c.format=Wi,c.type=ur)),o.dispose(),o.depthTexture=I?c:null,o.resolveDepthBuffer=I,o.storeMultisampledDepthBuffer=I);for(let E=0;E<_.length;E++){let F=_[E];F.setSize&&F.setSize(y,S),I&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(b,y){if(m||b.toneMapping===ii&&_.length===0)return!1;if(v=y,y!==null){let S=y.width,I=y.height;(o.width!==S||o.height!==I)&&this.setSize(S,I)}return M===!1&&b.setRenderTarget(o),g=b.toneMapping,b.toneMapping=ii,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=g,m=!0;let y=performance.now(),S=(y-w)/1e3;w=y;let I=o,E=l;for(let F=0;F<_.length;F++){let O=_[F];O.enabled!==!1&&(O.render(b,E,I,S),O.needsSwap!==!1&&(I=E,E=E===l?a:l))}if(p!==b.outputColorSpace||x!==b.toneMapping){p=b.outputColorSpace,x=b.toneMapping,f.defines={},ct.getTransfer(p)===wt&&(f.defines.SRGB_TRANSFER="");let F=f1[x];F&&(f.defines[F]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=I.texture,b.setRenderTarget(v),b.render(u,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var km=new Qt,Gm=new bi(1,1),Vm=new Ja(1),Hm=new nr,Wm=new Gl,qm=new Ka,ym=[],_m=[],Mm=new Float32Array(16),bm=new Float32Array(9),wm=new Float32Array(4);function ca(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=ym[i];if(r===void 0&&(r=new Float32Array(i),ym[i]=r),e!==0){n.toArray(r,0);for(let o=1,l=0;o!==e;++o)l+=t,s[o].toArray(r,l)}return r}function hn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function un(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function $c(s,e){let t=_m[e];t===void 0&&(t=new Int32Array(e),_m[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function p1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function m1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;s.uniform2fv(this.addr,e),un(t,e)}}function g1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(hn(t,e))return;s.uniform3fv(this.addr,e),un(t,e)}}function x1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;s.uniform4fv(this.addr,e),un(t,e)}}function v1(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),un(t,e)}else{if(hn(t,n))return;wm.set(n),s.uniformMatrix2fv(this.addr,!1,wm),un(t,n)}}function y1(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),un(t,e)}else{if(hn(t,n))return;bm.set(n),s.uniformMatrix3fv(this.addr,!1,bm),un(t,n)}}function _1(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),un(t,e)}else{if(hn(t,n))return;Mm.set(n),s.uniformMatrix4fv(this.addr,!1,Mm),un(t,n)}}function M1(s,e){let t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function b1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;s.uniform2iv(this.addr,e),un(t,e)}}function w1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;s.uniform3iv(this.addr,e),un(t,e)}}function S1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;s.uniform4iv(this.addr,e),un(t,e)}}function T1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function A1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;s.uniform2uiv(this.addr,e),un(t,e)}}function E1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;s.uniform3uiv(this.addr,e),un(t,e)}}function R1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;s.uniform4uiv(this.addr,e),un(t,e)}}function Zc(s){return s.version===0&&(s.compareFunction=Qu,s.needsUpdate=!0),s}function C1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Zc(Gm):r=km,t.setTexture2D(e||r,i)}function P1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Wm,i)}function I1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Zc(Vm):r=qm,t.setTextureCube(e||r,i)}function L1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Hm,i)}function N1(s){switch(s){case 5126:return p1;case 35664:return m1;case 35665:return g1;case 35666:return x1;case 35674:return v1;case 35675:return y1;case 35676:return _1;case 5124:case 35670:return M1;case 35667:case 35671:return b1;case 35668:case 35672:return w1;case 35669:case 35673:return S1;case 5125:return T1;case 36294:return A1;case 36295:return E1;case 36296:return R1;case 35678:case 36198:case 36298:case 36306:case 35682:return C1;case 35679:case 36299:case 36307:return P1;case 35680:case 36300:case 36308:case 36293:return I1;case 36289:case 36303:case 36311:case 36292:return L1}}function D1(s,e){s.uniform1fv(this.addr,e)}function U1(s,e){let t=ca(e,this.size,2);s.uniform2fv(this.addr,t)}function F1(s,e){let t=ca(e,this.size,3);s.uniform3fv(this.addr,t)}function O1(s,e){let t=ca(e,this.size,4);s.uniform4fv(this.addr,t)}function B1(s,e){let t=ca(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function z1(s,e){let t=ca(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function k1(s,e){let t=ca(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function G1(s,e){s.uniform1iv(this.addr,e)}function V1(s,e){s.uniform2iv(this.addr,e)}function H1(s,e){s.uniform3iv(this.addr,e)}function W1(s,e){s.uniform4iv(this.addr,e)}function q1(s,e){s.uniform1uiv(this.addr,e)}function X1(s,e){s.uniform2uiv(this.addr,e)}function Y1(s,e){s.uniform3uiv(this.addr,e)}function $1(s,e){s.uniform4uiv(this.addr,e)}function Z1(s,e,t){let n=this.cache,i=e.length,r=$c(t,i);hn(n,r)||(s.uniform1iv(this.addr,r),un(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=Zc(Gm):o=km;for(let l=0;l!==i;++l)t.setTexture2D(e[l]||o,r[l])}function K1(s,e,t){let n=this.cache,i=e.length,r=$c(t,i);hn(n,r)||(s.uniform1iv(this.addr,r),un(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Wm,r[o])}function J1(s,e,t){let n=this.cache,i=e.length,r=$c(t,i);hn(n,r)||(s.uniform1iv(this.addr,r),un(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=Zc(Vm):o=qm;for(let l=0;l!==i;++l)t.setTextureCube(e[l]||o,r[l])}function j1(s,e,t){let n=this.cache,i=e.length,r=$c(t,i);hn(n,r)||(s.uniform1iv(this.addr,r),un(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Hm,r[o])}function Q1(s){switch(s){case 5126:return D1;case 35664:return U1;case 35665:return F1;case 35666:return O1;case 35674:return B1;case 35675:return z1;case 35676:return k1;case 5124:case 35670:return G1;case 35667:case 35671:return V1;case 35668:case 35672:return H1;case 35669:case 35673:return W1;case 5125:return q1;case 36294:return X1;case 36295:return Y1;case 36296:return $1;case 35678:case 36198:case 36298:case 36306:case 35682:return Z1;case 35679:case 36299:case 36307:return K1;case 35680:case 36300:case 36308:case 36293:return J1;case 36289:case 36303:case 36311:case 36292:return j1}}var df=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=N1(t.type)}},pf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Q1(t.type)}},mf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let l=i[r];l.setValue(e,t[l.id],n)}}},hf=/(\w+)(\])?(\[|\.)?/g;function Sm(s,e){s.seq.push(e),s.map[e.id]=e}function e_(s,e,t){let n=s.name,i=n.length;for(hf.lastIndex=0;;){let r=hf.exec(n),o=hf.lastIndex,l=r[1],a=r[2]==="]",c=r[3];if(a&&(l=l|0),c===void 0||c==="["&&o+2===i){Sm(t,c===void 0?new df(l,s,e):new pf(l,s,e));break}else{let f=t.map[l];f===void 0&&(f=new mf(l),Sm(t,f)),t=f}}}var aa=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let l=e.getActiveUniform(t,o),a=e.getUniformLocation(t,l.name);e_(l,a,this)}let i=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let l=t[r],a=n[l.id];a.needsUpdate!==!1&&l.setValue(e,a.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Tm(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var t_=37297,n_=0;function i_(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let l=o+1;n.push(`${l===e?">":" "} ${l}: ${t[o]}`)}return n.join(`
`)}var Am=new Qe;function s_(s){ct._getMatrix(Am,ct.workingColorSpace,s);let e=`mat3( ${Am.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(s)){case ka:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return Oe("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Em(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+i_(s.getShaderSource(e),l)}else return r}function r_(s,e){let t=s_(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var a_={[Fu]:"Linear",[Ou]:"Reinhard",[Bu]:"Cineon",[zu]:"ACESFilmic",[Gu]:"AgX",[Vu]:"Neutral",[ku]:"Custom"};function o_(s,e){let t=a_[e];return t===void 0?(Oe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Wc=new k;function l_(){ct.getLuminanceCoefficients(Wc);let s=Wc.x.toFixed(4),e=Wc.y.toFixed(4),t=Wc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function c_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bo).join(`
`)}function h_(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function u_(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,l=1;r.type===s.FLOAT_MAT2&&(l=2),r.type===s.FLOAT_MAT3&&(l=3),r.type===s.FLOAT_MAT4&&(l=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:l}}return t}function bo(s){return s!==""}function Rm(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Cm(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var f_=/^[ \t]*#include +<([\w\d./]+)>/gm;function gf(s){return s.replace(f_,d_)}function d_(s,e){let t=it[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return gf(t)}var p_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pm(s){return s.replace(p_,m_)}function m_(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Im(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}var g_={[or]:"SHADOWMAP_TYPE_PCF",[ta]:"SHADOWMAP_TYPE_VSM"};function x_(s){return g_[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var v_={[Fs]:"ENVMAP_MODE_REFRACTION"};function y_(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":v_[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var __={[Uu]:"ENVMAP_BLENDING_MULTIPLY",[Zp]:"ENVMAP_BLENDING_MIX",[Kp]:"ENVMAP_BLENDING_ADD"};function M_(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":__[s.combine]||"ENVMAP_BLENDING_NONE"}function b_(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,l=t.fragmentShader,a=x_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=y_(t),f=M_(t),u=c_(t),d=h_(r),p=i.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(bo).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(bo).join(`
`),m.length>0&&(m+=`
`)):(x=[Im(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bo).join(`
`),m=[Im(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ii?"#define TONE_MAPPING":"",t.toneMapping!==ii?it.tonemapping_pars_fragment:"",t.toneMapping!==ii?o_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,r_("linearToOutputTexel",t.outputColorSpace),l_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(bo).join(`
`)),o=gf(o),o=Rm(o,t),o=Cm(o,t),l=gf(l),l=Rm(l,t),l=Cm(l,t),o=Pm(o),l=Pm(l),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===tf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===tf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+x+o,_=g+m+l,M=Tm(i,i.VERTEX_SHADER,v),w=Tm(i,i.FRAGMENT_SHADER,_);i.attachShader(p,M),i.attachShader(p,w),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function b(E){if(s.debug.checkShaderErrors){let F=i.getProgramInfoLog(p)||"",O=i.getShaderInfoLog(M)||"",T=i.getShaderInfoLog(w)||"",P=F.trim(),D=O.trim(),R=T.trim(),A=!0,C=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(A=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,M,w);else{let U=Em(i,M,"vertex"),B=Em(i,w,"fragment");Ze("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+P+`
`+U+`
`+B)}else P!==""?Oe("WebGLProgram: Program Info Log:",P):(D===""||R==="")&&(C=!1);C&&(E.diagnostics={runnable:A,programLog:P,vertexShader:{log:D,prefix:x},fragmentShader:{log:R,prefix:m}})}i.deleteShader(M),i.deleteShader(w),y=new aa(i,p),S=u_(i,p)}let y;this.getUniforms=function(){return y===void 0&&b(this),y};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=i.getProgramParameter(p,t_)),I},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=n_++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=w,this}var w_=0,xf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new vf(e),t.set(e,n)),n}},vf=class{constructor(e){this.id=w_++,this.code=e,this.usedTimes=0}};function S_(s){return s===Os||s===xo||s===vo}function T_(s,e,t,n,i,r){let o=new Va,l=new xf,a=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(y){return a.add(y),y===0?"uv":`uv${y}`}function p(y,S,I,E,F,O){let T=E.fog,P=F.geometry,D=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?E.environment:null,R=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,A=e.get(y.envMap||D,R),C=u[y.type],U=n.precision;y.precision!==null&&(U=n.getMaxPrecision(y.precision),U!==y.precision&&Oe("WebGLProgram.getParameters:",y.precision,"not supported, using",U,"instead."));let B=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,V=B!==void 0?B.length:0,X=0;P.morphAttributes.position!==void 0&&(X=1),P.morphAttributes.normal!==void 0&&(X=2),P.morphAttributes.color!==void 0&&(X=3);let J,W,K,se;if(C){let be=$i[C];J=be.vertexShader,W=be.fragmentShader}else{J=y.vertexShader,W=y.fragmentShader;let be=l.getVertexShaderStage(y),ot=l.getFragmentShaderStage(y);l.update(y,be,ot),K=be.id,se=ot.id}let ue=s.getRenderTarget(),he=s.state.buffers.depth.getReversed(),Ee=F.isInstancedMesh===!0,me=F.isBatchedMesh===!0,re=!!y.map,ze=!!y.matcap,We=!!A,Ue=We&&A.isPMREMTexture===!0,yt=!!y.aoMap,je=!!y.lightMap,Et=!!y.bumpMap&&y.wireframe===!1,nt=!!y.normalMap,Rt=!!y.displacementMap,Mt=!!y.emissiveMap,gn=!!y.metalnessMap,Pn=!!y.roughnessMap,In=y.anisotropy>0,q=y.clearcoat>0,Jn=y.diffuseRoughness>0,Gt=y.dispersion>0,Vt=y.retroreflectivity>0,ge=y.iridescence>0,on=y.sheen>0,Ye=y.transmission>0,et=In&&!!y.anisotropyMap,z=q&&!!y.clearcoatMap,L=q&&!!y.clearcoatNormalMap,Y=q&&!!y.clearcoatRoughnessMap,oe=Jn&&!!y.diffuseRoughnessMap,ie=ge&&!!y.iridescenceMap,de=ge&&!!y.iridescenceThicknessMap,xe=on&&!!y.sheenColorMap,te=on&&!!y.sheenRoughnessMap,ne=!!y.specularMap,pe=!!y.specularColorMap,Re=!!y.specularIntensityMap,G=Ye&&!!y.transmissionMap,ee=Ye&&!!y.thicknessMap,le=!!y.gradientMap,fe=!!y.alphaMap,_e=y.alphaTest>0,Me=!!y.alphaHash,$e=!!y.extensions,ce=ii;y.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(ce=s.toneMapping);let st=Ue?A.isCompressedCubeTexture?A.image[0].mipmaps:A.mipmaps:null,Fe={shaderID:C,shaderType:y.type,shaderName:y.name,vertexShader:J,fragmentShader:W,defines:y.defines,customVertexShaderID:K,customFragmentShaderID:se,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:U,batching:me,batchingColor:me&&F._colorsTexture!==null,instancing:Ee,instancingColor:Ee&&F.instanceColor!==null,instancingMorph:Ee&&F.morphTexture!==null,outputColorSpace:ue===null?s.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:ct.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:re,matcap:ze,envMap:We,envMapMode:We&&A.mapping,envMapPMREM:Ue,envMapMaxLod:Ue?st.length-1:null,envMapSize:Ue?st[0].width:null,aoMap:yt,lightMap:je,bumpMap:Et,normalMap:nt,displacementMap:Rt,emissiveMap:Mt,normalMapObjectSpace:nt&&y.normalMapType===em,normalMapTangentSpace:nt&&y.normalMapType===kc,packedNormalMap:nt&&y.normalMapType===kc&&S_(y.normalMap.format),metalnessMap:gn,roughnessMap:Pn,anisotropy:In,anisotropyMap:et,clearcoat:q,clearcoatMap:z,clearcoatNormalMap:L,clearcoatRoughnessMap:Y,diffuseRoughness:Jn,diffuseRoughnessMap:oe,dispersion:Gt,retroreflection:Vt,iridescence:ge,iridescenceMap:ie,iridescenceThicknessMap:de,sheen:on,sheenColorMap:xe,sheenRoughnessMap:te,specularMap:ne,specularColorMap:pe,specularIntensityMap:Re,transmission:Ye,transmissionMap:G,thicknessMap:ee,gradientMap:le,opaque:y.transparent===!1&&y.blending===na&&y.alphaToCoverage===!1,alphaMap:fe,alphaTest:_e,alphaHash:Me,combine:y.combine,mapUv:re&&d(y.map.channel),aoMapUv:yt&&d(y.aoMap.channel),lightMapUv:je&&d(y.lightMap.channel),bumpMapUv:Et&&d(y.bumpMap.channel),normalMapUv:nt&&d(y.normalMap.channel),displacementMapUv:Rt&&d(y.displacementMap.channel),emissiveMapUv:Mt&&d(y.emissiveMap.channel),metalnessMapUv:gn&&d(y.metalnessMap.channel),roughnessMapUv:Pn&&d(y.roughnessMap.channel),anisotropyMapUv:et&&d(y.anisotropyMap.channel),clearcoatMapUv:z&&d(y.clearcoatMap.channel),clearcoatNormalMapUv:L&&d(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&d(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&d(y.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&d(y.iridescenceMap.channel),iridescenceThicknessMapUv:de&&d(y.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&d(y.sheenColorMap.channel),sheenRoughnessMapUv:te&&d(y.sheenRoughnessMap.channel),specularMapUv:ne&&d(y.specularMap.channel),specularColorMapUv:pe&&d(y.specularColorMap.channel),specularIntensityMapUv:Re&&d(y.specularIntensityMap.channel),transmissionMapUv:G&&d(y.transmissionMap.channel),thicknessMapUv:ee&&d(y.thicknessMap.channel),alphaMapUv:fe&&d(y.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(nt||In),vertexNormals:!!P.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!P.attributes.uv&&(re||fe),fog:!!T,useFog:y.fog===!0,fogExp2:!!T&&T.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||P.attributes.normal===void 0&&nt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:he,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:X,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(be=>be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:ce,decodeVideoTexture:re&&y.map.isVideoTexture===!0&&ct.getTransfer(y.map.colorSpace)===wt,decodeVideoTextureEmissive:Mt&&y.emissiveMap.isVideoTexture===!0&&ct.getTransfer(y.emissiveMap.colorSpace)===wt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===lt,flipSided:y.side===vn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:$e&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&y.extensions.multiDraw===!0||me)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Fe.vertexUv1s=a.has(1),Fe.vertexUv2s=a.has(2),Fe.vertexUv3s=a.has(3),a.clear(),Fe}function x(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let I in y.defines)S.push(I),S.push(y.defines[I]);return y.isRawShaderMaterial===!1&&(m(S,y),g(S,y)),S.push(y.customProgramCacheKey),S.join()}function m(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapPMREM),y.push(S.envMapMaxLod),y.push(S.envMapSize),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.diffuseRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.numSunLights),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numSunLightShadows),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbeGrids),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function g(y,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function v(y){let S=u[y.type],I;if(S){let E=$i[S];I=fm.clone(E.uniforms)}else I=y.uniforms;return I}function _(y,S){let I=h.get(S);return I!==void 0?++I.usedTimes:(I=new b_(s,S,y,i),c.push(I),h.set(S,I)),I}function M(y){if(--y.usedTimes===0){let S=c.indexOf(y);c[S]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function w(y){l.remove(y)}function b(){l.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:_,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:b}}function A_(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let l=s.get(o);return l===void 0&&(l={},s.set(o,l)),l}function n(o){s.delete(o)}function i(o,l,a){s.get(o)[l]=a}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function E_(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Lm(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Nm(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function l(u,d,p,x,m,g){let v=s[e];return v===void 0?(v={id:u.id,object:u,geometry:d,material:p,materialVariant:o(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:g},s[e]=v):(v.id=u.id,v.object=u,v.geometry=d,v.material=p,v.materialVariant=o(u),v.groupOrder=x,v.renderOrder=u.renderOrder,v.z=m,v.group=g),e++,v}function a(u,d,p,x,m,g,v){v.reversedDepth===!0&&(m=-m);let _=l(u,d,p,x,m,g);p.transmission>0?n.push(_):p.transparent===!0?i.push(_):t.push(_)}function c(u,d,p,x,m,g){let v=l(u,d,p,x,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?i.unshift(v):t.unshift(v)}function h(u,d){t.length>1&&t.sort(u||E_),n.length>1&&n.sort(d||Lm),i.length>1&&i.sort(d||Lm)}function f(){for(let u=e,d=s.length;u<d;u++){let p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:f,sort:h}}function R_(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new Nm,s.set(n,[o])):i>=r.length?(o=new Nm,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function C_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new k,color:new De};break;case"SpotLight":t={position:new k,direction:new k,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new De,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new De,groundColor:new De};break;case"RectAreaLight":t={color:new De,position:new k,halfWidth:new k,halfHeight:new k};break}return s[e.id]=t,t}}}function P_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var I_=0;function L_(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function N_(s){let e=new C_,t=P_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new k,r=new Ae,o=new Ae;function l(c){let h=0,f=0,u=0,d=0,p=0,x=0,m=0,g=0,v=0,_=0,M=0,w=0,b=0,y=0,S=0,I=0;c.sort(L_);for(let F=0,O=c.length;F<O;F++){let T=c[F],P=T.color,D=T.intensity,R=T.distance,A=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===Os?A=T.shadow.map.texture:A=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)h+=P.r*D,f+=P.g*D,u+=P.b*D;else if(T.isSunLight){let C=e.get(T);if(C.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let U=T.shadow,B=t.get(T);B.shadowIntensity=U.intensity,B.shadowBias=U.bias,B.shadowNormalBias=U.normalBias,B.shadowRadius=U.radius,B.shadowMapSize.copy(U.mapSize).multiply(U.getFrameExtents()),n.sunShadow[p]=B,n.sunShadowMap[p]=A;let V=U.getViewportCount();for(let X=0;X<V;X++)n.sunShadowMatrix[x+X]=U.getMatrix(X),n.sunShadowCascade[x+X]=U._cascadeData[X];x+=V,p++}n.sun[d]=C,d++}else if(T.isDirectionalLight){let C=e.get(T);if(C.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let U=T.shadow,B=t.get(T);B.shadowIntensity=U.intensity,B.shadowBias=U.bias,B.shadowNormalBias=U.normalBias,B.shadowRadius=U.radius,B.shadowMapSize=U.mapSize,n.directionalShadow[m]=B,n.directionalShadowMap[m]=A,n.directionalShadowMatrix[m]=T.shadow.matrix,w++}n.directional[m]=C,m++}else if(T.isSpotLight){let C=e.get(T);C.position.setFromMatrixPosition(T.matrixWorld),C.color.copy(P).multiplyScalar(D),C.distance=R,C.coneCos=Math.cos(T.angle),C.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),C.decay=T.decay,n.spot[v]=C;let U=T.shadow;if(T.map&&(n.spotLightMap[S]=T.map,S++,U.updateMatrices(T),T.castShadow&&I++),n.spotLightMatrix[v]=U.matrix,T.castShadow){let B=t.get(T);B.shadowIntensity=U.intensity,B.shadowBias=U.bias,B.shadowNormalBias=U.normalBias,B.shadowRadius=U.radius,B.shadowMapSize=U.mapSize,n.spotShadow[v]=B,n.spotShadowMap[v]=A,y++}v++}else if(T.isRectAreaLight){let C=e.get(T);C.color.copy(P).multiplyScalar(D),C.halfWidth.set(T.width*.5,0,0),C.halfHeight.set(0,T.height*.5,0),n.rectArea[_]=C,_++}else if(T.isPointLight){let C=e.get(T);if(C.color.copy(T.color).multiplyScalar(T.intensity),C.distance=T.distance,C.decay=T.decay,T.castShadow){let U=T.shadow,B=t.get(T);B.shadowIntensity=U.intensity,B.shadowBias=U.bias,B.shadowNormalBias=U.normalBias,B.shadowRadius=U.radius,B.shadowMapSize=U.mapSize,B.shadowCameraNear=U.camera.near,B.shadowCameraFar=U.camera.far,n.pointShadow[g]=B,n.pointShadowMap[g]=A,n.pointShadowMatrix[g]=T.shadow.matrix,b++}n.point[g]=C,g++}else if(T.isHemisphereLight){let C=e.get(T);C.skyColor.copy(T.color).multiplyScalar(D),C.groundColor.copy(T.groundColor).multiplyScalar(D),n.hemi[M]=C,M++}}_>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let E=n.hash;(E.sunLength!==d||E.directionalLength!==m||E.pointLength!==g||E.spotLength!==v||E.rectAreaLength!==_||E.hemiLength!==M||E.numSunShadows!==p||E.numDirectionalShadows!==w||E.numPointShadows!==b||E.numSpotShadows!==y||E.numSpotMaps!==S)&&(n.sun.length=d,n.directional.length=m,n.spot.length=v,n.rectArea.length=_,n.point.length=g,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+S-I,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=I,E.sunLength=d,E.directionalLength=m,E.pointLength=g,E.spotLength=v,E.rectAreaLength=_,E.hemiLength=M,E.numSunShadows=p,E.numDirectionalShadows=w,E.numPointShadows=b,E.numSpotShadows=y,E.numSpotMaps=S,n.version=I_++)}function a(c,h){let f=0,u=0,d=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let v=0,_=c.length;v<_;v++){let M=c[v];if(M.isSunLight){let w=n.sun[f];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(g),f++}else if(M.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(g),u++}else if(M.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let w=n.rectArea[x];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let w=n.point[d];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:l,setupView:a,state:n}}function Dm(s){let e=new N_(s),t=[],n=[],i=[];function r(f){h.camera=f,t.length=0,n.length=0,i.length=0}function o(f){f.isLightProbeGrid?i.push(f):t.push(f)}function l(f){n.push(f)}function a(){e.setup(t),i.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:l}}function D_(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),l;return o===void 0?(l=new Dm(s),e.set(i,[l])):r>=o.length?(l=new Dm(s),o.push(l)):l=o[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var U_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,F_=`uniform sampler2D shadow_pass;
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
}`,O_=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],B_=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Um=new Ae,Mo=new k,uf=new k;function z_(s,e,t){let n=new Ns,i=new Ge,r=new Ge,o=new ft,l=new Ds,a=new Xl,c={},h=t.maxTextureSize,f={[Hi]:vn,[vn]:Hi,[lt]:lt},u=new sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ge},radius:{value:4}},vertexShader:U_,fragmentShader:F_}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new rt;p.setAttribute("position",new qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new tt(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=or;let g=this.type;this.render=function(b,y,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Lp&&(Oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=or);let I=s.getRenderTarget(),E=s.getActiveCubeFace(),F=s.getActiveMipmapLevel(),O=s.state;O.setBlending(lr),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let T=g!==this.type;T&&y.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(D=>D.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,D=b.length;P<D;P++){let R=b[P],A=R.shadow;if(A===void 0){Oe("WebGLShadowMap:",R,"has no shadow.");continue}if(A.autoUpdate===!1&&A.needsUpdate===!1)continue;i.copy(A.mapSize);let C=A.getFrameExtents();i.multiply(C),r.copy(A.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/C.x),i.x=r.x*C.x,A.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/C.y),i.y=r.y*C.y,A.mapSize.y=r.y));let U=s.state.buffers.depth.getReversed();if(A.camera._reversedDepth=U,A.map===null||T===!0){if(A.map!==null&&(A.map.depthTexture!==null&&(A.map.depthTexture.dispose(),A.map.depthTexture=null),A.map.dispose()),this.type===ta){if(R.isPointLight){Oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}A.map=new qt(i.x,i.y,{format:Os,type:en,minFilter:It,magFilter:It,generateMipmaps:!1}),A.map.texture.name=R.name+".shadowMap",A.map.depthTexture=new bi(i.x,i.y,mn),A.map.depthTexture.name=R.name+".shadowMapDepth",A.map.depthTexture.format=Bi,A.map.depthTexture.compareFunction=null,A.map.depthTexture.minFilter=Ft,A.map.depthTexture.magFilter=Ft}else R.isPointLight?(A.map=new wo(i.x),A.map.depthTexture=new Ja(i.x,$n)):(A.map=new qt(i.x,i.y),A.map.depthTexture=new bi(i.x,i.y,$n)),A.map.depthTexture.name=R.name+".shadowMap",A.map.depthTexture.format=Bi,this.type===or?(A.map.depthTexture.compareFunction=U?ju:Ju,A.map.depthTexture.minFilter=It,A.map.depthTexture.magFilter=It):(A.map.depthTexture.compareFunction=null,A.map.depthTexture.minFilter=Ft,A.map.depthTexture.magFilter=Ft);A.camera.updateProjectionMatrix()}A.map.isWebGLCubeRenderTarget!==!0&&(A.map.width!==i.x||A.map.height!==i.y)&&A.map.setSize(i.x,i.y);let B=A.map.isWebGLCubeRenderTarget?6:A.getViewportCount();R.isPointLight!==!0&&A.updateMatrices(R,S);let V=(A.camera.layers.mask&4294967294)!==0?A.camera.layers:S.layers;for(let X=0;X<B;X++){let J=A.getCamera(X);if(R.isPointLight){let W=A.camera,K=A.matrix,se=R.distance||W.far;se!==W.far&&(W.far=se,W.updateProjectionMatrix()),Mo.setFromMatrixPosition(R.matrixWorld),W.position.copy(Mo),uf.copy(W.position),uf.add(O_[X]),W.up.copy(B_[X]),W.lookAt(uf),W.updateMatrixWorld(),K.makeTranslation(-Mo.x,-Mo.y,-Mo.z),Um.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),A._frustum.setFromProjectionMatrix(Um,W.coordinateSystem,W.reversedDepth)}if(A.map.isWebGLCubeRenderTarget)s.setRenderTarget(A.map,X),s.clear();else{X===0&&(s.setRenderTarget(A.map),s.clear());let W=A.getViewport(X);o.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),O.viewport(o)}n=A.getFrustum(X),M(y,S,J,R,V,this.type)}A.isPointLightShadow!==!0&&this.type===ta&&v(A,S),A.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(I,E,F)};function v(b,y){let S=e.update(x);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new qt(i.x,i.y,{format:Os,type:en}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(y,null,S,u,x,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(y,null,S,d,x,null)}function _(b,y,S,I){let E=null,F=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(F!==void 0)E=F;else if(E=S.isPointLight===!0?a:l,s.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let O=E.uuid,T=y.uuid,P=c[O];P===void 0&&(P={},c[O]=P);let D=P[T];D===void 0&&(D=E.clone(),P[T]=D,y.addEventListener("dispose",w)),E=D}if(E.visible=y.visible,E.wireframe=y.wireframe,I===ta?E.side=y.shadowSide!==null?y.shadowSide:y.side:E.side=y.shadowSide!==null?y.shadowSide:f[y.side],E.alphaMap=y.alphaMap,E.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,E.map=y.map,E.clipShadows=y.clipShadows,E.clippingPlanes=y.clippingPlanes,E.clipIntersection=y.clipIntersection,E.displacementMap=y.displacementMap,E.displacementScale=y.displacementScale,E.displacementBias=y.displacementBias,E.wireframeLinewidth=y.wireframeLinewidth,E.linewidth=y.linewidth,S.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let O=s.properties.get(E);O.light=S}return E}function M(b,y,S,I,E,F){if(b.visible===!1)return;if(b.layers.test(E)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&F===ta)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let P=e.update(b),D=b.material;if(Array.isArray(D)){let R=P.groups;for(let A=0,C=R.length;A<C;A++){let U=R[A],B=D[U.materialIndex];if(B&&B.visible){let V=_(b,B,I,F);b.onBeforeShadow(s,b,y,S,P,V,U),s.renderBufferDirect(S,null,P,V,b,U),b.onAfterShadow(s,b,y,S,P,V,U)}}}else if(D.visible){let R=_(b,D,I,F);b.onBeforeShadow(s,b,y,S,P,R,null),s.renderBufferDirect(S,null,P,R,b,null),b.onAfterShadow(s,b,y,S,P,R,null)}}let T=b.children;for(let P=0,D=T.length;P<D;P++)M(T[P],y,S,I,E,F)}function w(b){b.target.removeEventListener("dispose",w);for(let S in c){let I=c[S],E=b.target.uuid;E in I&&(I[E].dispose(),delete I[E])}}}function k_(s,e){function t(){let G=!1,ee=new ft,le=null,fe=new ft(0,0,0,0);return{setMask:function(_e){le!==_e&&!G&&(s.colorMask(_e,_e,_e,_e),le=_e)},setLocked:function(_e){G=_e},setClear:function(_e,Me,$e,ce,st){st===!0&&(_e*=ce,Me*=ce,$e*=ce),ee.set(_e,Me,$e,ce),fe.equals(ee)===!1&&(s.clearColor(_e,Me,$e,ce),fe.copy(ee))},reset:function(){G=!1,le=null,fe.set(-1,0,0,0)}}}function n(){let G=!1,ee=!1,le=null,fe=null,_e=null;return{setReversed:function(Me){if(ee!==Me){let $e=e.get("EXT_clip_control");Me?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT),ee=Me;let ce=_e;_e=null,this.setClear(ce)}},getReversed:function(){return ee},setTest:function(Me){Me?he(s.DEPTH_TEST):Ee(s.DEPTH_TEST)},setMask:function(Me){le!==Me&&!G&&(s.depthMask(Me),le=Me)},setFunc:function(Me){if(ee&&(Me=hm[Me]),fe!==Me){switch(Me){case Ll:s.depthFunc(s.NEVER);break;case Nl:s.depthFunc(s.ALWAYS);break;case Dl:s.depthFunc(s.LESS);break;case Br:s.depthFunc(s.LEQUAL);break;case Ul:s.depthFunc(s.EQUAL);break;case Fl:s.depthFunc(s.GEQUAL);break;case Ol:s.depthFunc(s.GREATER);break;case Bl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}fe=Me}},setLocked:function(Me){G=Me},setClear:function(Me){_e!==Me&&(_e=Me,ee&&(Me=1-Me),s.clearDepth(Me))},reset:function(){G=!1,le=null,fe=null,_e=null,ee=!1}}}function i(){let G=!1,ee=null,le=null,fe=null,_e=null,Me=null,$e=null,ce=null,st=null;return{setTest:function(Fe){G||(Fe?he(s.STENCIL_TEST):Ee(s.STENCIL_TEST))},setMask:function(Fe){ee!==Fe&&!G&&(s.stencilMask(Fe),ee=Fe)},setFunc:function(Fe,be,ot){(le!==Fe||fe!==be||_e!==ot)&&(s.stencilFunc(Fe,be,ot),le=Fe,fe=be,_e=ot)},setOp:function(Fe,be,ot){(Me!==Fe||$e!==be||ce!==ot)&&(s.stencilOp(Fe,be,ot),Me=Fe,$e=be,ce=ot)},setLocked:function(Fe){G=Fe},setClear:function(Fe){st!==Fe&&(s.clearStencil(Fe),st=Fe)},reset:function(){G=!1,ee=null,le=null,fe=null,_e=null,Me=null,$e=null,ce=null,st=null}}}let r=new t,o=new n,l=new i,a={},c=new WeakMap,h={},f={},u={},d=new WeakMap,p=[],x=null,m=!1,g=null,v=null,_=null,M=null,w=null,b=null,y=null,S=new De(0,0,0),I=0,E=!1,F=null,O=null,T=null,P=null,D=null,R=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,C=0,U=s.getParameter(s.VERSION);U.indexOf("WebGL")!==-1?(C=parseFloat(/^WebGL (\d)/.exec(U)[1]),A=C>=1):U.indexOf("OpenGL ES")!==-1&&(C=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),A=C>=2);let B=null,V={},X=s.getParameter(s.SCISSOR_BOX),J=s.getParameter(s.VIEWPORT),W=new ft().fromArray(X),K=new ft().fromArray(J);function se(G,ee,le,fe){let _e=new Uint8Array(4),Me=s.createTexture();s.bindTexture(G,Me),s.texParameteri(G,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(G,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let $e=0;$e<le;$e++)G===s.TEXTURE_3D||G===s.TEXTURE_2D_ARRAY?s.texImage3D(ee,0,s.RGBA,1,1,fe,0,s.RGBA,s.UNSIGNED_BYTE,_e):s.texImage2D(ee+$e,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,_e);return Me}let ue={};ue[s.TEXTURE_2D]=se(s.TEXTURE_2D,s.TEXTURE_2D,1),ue[s.TEXTURE_CUBE_MAP]=se(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[s.TEXTURE_2D_ARRAY]=se(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ue[s.TEXTURE_3D]=se(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),he(s.DEPTH_TEST),o.setFunc(Br),nt(!1),Rt(Pu),he(s.CULL_FACE),je(lr);function he(G){h[G]!==!0&&(s.enable(G),h[G]=!0)}function Ee(G){h[G]!==!1&&(s.disable(G),h[G]=!1)}function me(G,ee){return G===s.FRAMEBUFFER?u[s.DRAW_FRAMEBUFFER]===ee&&u[s.READ_FRAMEBUFFER]===ee?!1:(s.bindFramebuffer(s.FRAMEBUFFER,ee),u[s.DRAW_FRAMEBUFFER]=ee,u[s.READ_FRAMEBUFFER]=ee,!0):u[G]===ee?!1:(s.bindFramebuffer(G,ee),u[G]=ee,!0)}function re(G){return G===s.FRAMEBUFFER&&(G=s.DRAW_FRAMEBUFFER),u[G]||null}function ze(G,ee){let le=p,fe=!1;if(G){le=d.get(ee),le===void 0&&(le=[],d.set(ee,le));let _e=G.textures;if(le.length!==_e.length||le[0]!==s.COLOR_ATTACHMENT0){for(let Me=0,$e=_e.length;Me<$e;Me++)le[Me]=s.COLOR_ATTACHMENT0+Me;le.length=_e.length,fe=!0}}else le[0]!==s.BACK&&(le[0]=s.BACK,fe=!0);fe&&s.drawBuffers(le)}function We(G){return x!==G?(s.useProgram(G),x=G,!0):!1}let Ue={[cr]:s.FUNC_ADD,[Np]:s.FUNC_SUBTRACT,[Dp]:s.FUNC_REVERSE_SUBTRACT};Ue[Up]=s.MIN,Ue[Fp]=s.MAX;let yt={[Op]:s.ZERO,[co]:s.ONE,[Bp]:s.SRC_COLOR,[Nu]:s.SRC_ALPHA,[Wp]:s.SRC_ALPHA_SATURATE,[Vp]:s.DST_COLOR,[kp]:s.DST_ALPHA,[zp]:s.ONE_MINUS_SRC_COLOR,[Du]:s.ONE_MINUS_SRC_ALPHA,[Hp]:s.ONE_MINUS_DST_COLOR,[Gp]:s.ONE_MINUS_DST_ALPHA,[qp]:s.CONSTANT_COLOR,[Xp]:s.ONE_MINUS_CONSTANT_COLOR,[Yp]:s.CONSTANT_ALPHA,[$p]:s.ONE_MINUS_CONSTANT_ALPHA};function je(G,ee,le,fe,_e,Me,$e,ce,st,Fe){if(G===lr){m===!0&&(Ee(s.BLEND),m=!1);return}if(m===!1&&(he(s.BLEND),m=!0),G!==tc){if(G!==g||Fe!==E){if((v!==cr||w!==cr)&&(s.blendEquation(s.FUNC_ADD),v=cr,w=cr),Fe)switch(G){case na:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case lo:s.blendFunc(s.ONE,s.ONE);break;case Iu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Lu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Ze("WebGLState: Invalid blending: ",G);break}else switch(G){case na:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case lo:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Iu:Ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Lu:Ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ze("WebGLState: Invalid blending: ",G);break}_=null,M=null,b=null,y=null,S.set(0,0,0),I=0,g=G,E=Fe}return}_e=_e||ee,Me=Me||le,$e=$e||fe,(ee!==v||_e!==w)&&(s.blendEquationSeparate(Ue[ee],Ue[_e]),v=ee,w=_e),(le!==_||fe!==M||Me!==b||$e!==y)&&(s.blendFuncSeparate(yt[le],yt[fe],yt[Me],yt[$e]),_=le,M=fe,b=Me,y=$e),(ce.equals(S)===!1||st!==I)&&(s.blendColor(ce.r,ce.g,ce.b,st),S.copy(ce),I=st),g=G,E=!1}function Et(G,ee){G.side===lt?Ee(s.CULL_FACE):he(s.CULL_FACE);let le=G.side===vn;ee&&(le=!le),nt(le),G.blending===na&&G.transparent===!1?je(lr):je(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let fe=G.stencilWrite;l.setTest(fe),fe&&(l.setMask(G.stencilWriteMask),l.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),l.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),gn(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?he(s.SAMPLE_ALPHA_TO_COVERAGE):Ee(s.SAMPLE_ALPHA_TO_COVERAGE)}function nt(G){F!==G&&(G?s.frontFace(s.CW):s.frontFace(s.CCW),F=G)}function Rt(G){G!==Pp?(he(s.CULL_FACE),G!==O&&(G===Pu?s.cullFace(s.BACK):G===Ip?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ee(s.CULL_FACE),O=G}function Mt(G){G!==T&&(A&&s.lineWidth(G),T=G)}function gn(G,ee,le){G?(he(s.POLYGON_OFFSET_FILL),(P!==ee||D!==le)&&(P=ee,D=le,o.getReversed()&&(ee=-ee,le=-le),s.polygonOffset(ee,le))):Ee(s.POLYGON_OFFSET_FILL)}function Pn(G){G?he(s.SCISSOR_TEST):Ee(s.SCISSOR_TEST)}function In(G){G===void 0&&(G=s.TEXTURE0+R-1),B!==G&&(s.activeTexture(G),B=G)}function q(G,ee,le){le===void 0&&(B===null?le=s.TEXTURE0+R-1:le=B);let fe=V[le];fe===void 0&&(fe={type:void 0,texture:void 0},V[le]=fe),(fe.type!==G||fe.texture!==ee)&&(B!==le&&(s.activeTexture(le),B=le),s.bindTexture(G,ee||ue[G]),fe.type=G,fe.texture=ee)}function Jn(){let G=V[B];G!==void 0&&G.type!==void 0&&(s.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function Gt(){try{s.compressedTexImage2D(...arguments)}catch(G){Ze("WebGLState:",G)}}function Vt(){try{s.compressedTexImage3D(...arguments)}catch(G){Ze("WebGLState:",G)}}function ge(){try{s.texSubImage2D(...arguments)}catch(G){Ze("WebGLState:",G)}}function on(){try{s.texSubImage3D(...arguments)}catch(G){Ze("WebGLState:",G)}}function Ye(){try{s.compressedTexSubImage2D(...arguments)}catch(G){Ze("WebGLState:",G)}}function et(){try{s.compressedTexSubImage3D(...arguments)}catch(G){Ze("WebGLState:",G)}}function z(){try{s.texStorage2D(...arguments)}catch(G){Ze("WebGLState:",G)}}function L(){try{s.texStorage3D(...arguments)}catch(G){Ze("WebGLState:",G)}}function Y(){try{s.texImage2D(...arguments)}catch(G){Ze("WebGLState:",G)}}function oe(){try{s.texImage3D(...arguments)}catch(G){Ze("WebGLState:",G)}}function ie(G){return f[G]!==void 0?f[G]:s.getParameter(G)}function de(G,ee){f[G]!==ee&&(s.pixelStorei(G,ee),f[G]=ee)}function xe(G){W.equals(G)===!1&&(s.scissor(G.x,G.y,G.z,G.w),W.copy(G))}function te(G){K.equals(G)===!1&&(s.viewport(G.x,G.y,G.z,G.w),K.copy(G))}function ne(G,ee){let le=c.get(ee);le===void 0&&(le=new WeakMap,c.set(ee,le));let fe=le.get(G);fe===void 0&&(fe=s.getUniformBlockIndex(ee,G.name),s.uniformBlockBinding(ee,fe,fe),le.set(G,fe))}function pe(G,ee,le){let _e=c.get(ee).get(G);a[_e]!==le&&(s.bindBufferBase(s.UNIFORM_BUFFER,_e,le),a[_e]=le)}function Re(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},f={},B=null,V={},u={},a={},d=new WeakMap,p=[],x=null,m=!1,g=null,v=null,_=null,M=null,w=null,b=null,y=null,S=new De(0,0,0),I=0,E=!1,F=null,O=null,T=null,P=null,D=null,W.set(0,0,s.canvas.width,s.canvas.height),K.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:he,disable:Ee,bindFramebuffer:me,getBoundFramebuffer:re,drawBuffers:ze,useProgram:We,setBlending:je,setMaterial:Et,setFlipSided:nt,setCullFace:Rt,setLineWidth:Mt,setPolygonOffset:gn,setScissorTest:Pn,activeTexture:In,bindTexture:q,unbindTexture:Jn,compressedTexImage2D:Gt,compressedTexImage3D:Vt,texImage2D:Y,texImage3D:oe,pixelStorei:de,getParameter:ie,updateUBOMapping:ne,uniformBlockBinding:pe,texStorage2D:z,texStorage3D:L,texSubImage2D:ge,texSubImage3D:on,compressedTexSubImage2D:Ye,compressedTexSubImage3D:et,scissor:xe,viewport:te,reset:Re}}function G_(s,e,t,n,i,r,o){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ge,h=new WeakMap,f=new Set,u,d=new WeakMap,p=new Set,x=new FinalizationRegistry(z=>p.delete(z)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(z,L){return m?new OffscreenCanvas(z,L):Gr("canvas")}function v(z,L,Y){let oe=1,ie=et(z);if((ie.width>Y||ie.height>Y)&&(oe=Y/Math.max(ie.width,ie.height)),oe<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let de=Math.floor(oe*ie.width),xe=Math.floor(oe*ie.height);u===void 0&&(u=g(de,xe));let te=L?g(de,xe):u;return te.width=de,te.height=xe,te.getContext("2d").drawImage(z,0,0,de,xe),Oe("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+de+"x"+xe+")."),te}else return"data"in z&&Oe("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),z;return z}function _(z){return z.type===mn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:z.generateMipmaps}function M(z){s.generateMipmap(z)}function w(z){return z.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?s.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(z,L,Y,oe,ie,de=!1){if(z!==null){if(s[z]!==void 0)return s[z];Oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let xe;oe&&(xe=e.get("EXT_texture_norm16"),xe||Oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=L;if(L===s.RED&&(Y===s.FLOAT&&(te=s.R32F),Y===s.HALF_FLOAT&&(te=s.R16F),Y===s.UNSIGNED_BYTE&&(te=s.R8),Y===s.UNSIGNED_SHORT&&xe&&(te=xe.R16_EXT),Y===s.SHORT&&xe&&(te=xe.R16_SNORM_EXT)),L===s.RED_INTEGER&&(Y===s.UNSIGNED_BYTE&&(te=s.R8UI),Y===s.UNSIGNED_SHORT&&(te=s.R16UI),Y===s.UNSIGNED_INT&&(te=s.R32UI),Y===s.BYTE&&(te=s.R8I),Y===s.SHORT&&(te=s.R16I),Y===s.INT&&(te=s.R32I)),L===s.RG&&(Y===s.FLOAT&&(te=s.RG32F),Y===s.HALF_FLOAT&&(te=s.RG16F),Y===s.UNSIGNED_BYTE&&(te=s.RG8),Y===s.UNSIGNED_SHORT&&xe&&(te=xe.RG16_EXT),Y===s.SHORT&&xe&&(te=xe.RG16_SNORM_EXT)),L===s.RG_INTEGER&&(Y===s.UNSIGNED_BYTE&&(te=s.RG8UI),Y===s.UNSIGNED_SHORT&&(te=s.RG16UI),Y===s.UNSIGNED_INT&&(te=s.RG32UI),Y===s.BYTE&&(te=s.RG8I),Y===s.SHORT&&(te=s.RG16I),Y===s.INT&&(te=s.RG32I)),L===s.RGB_INTEGER&&(Y===s.UNSIGNED_BYTE&&(te=s.RGB8UI),Y===s.UNSIGNED_SHORT&&(te=s.RGB16UI),Y===s.UNSIGNED_INT&&(te=s.RGB32UI),Y===s.BYTE&&(te=s.RGB8I),Y===s.SHORT&&(te=s.RGB16I),Y===s.INT&&(te=s.RGB32I)),L===s.RGBA_INTEGER&&(Y===s.UNSIGNED_BYTE&&(te=s.RGBA8UI),Y===s.UNSIGNED_SHORT&&(te=s.RGBA16UI),Y===s.UNSIGNED_INT&&(te=s.RGBA32UI),Y===s.BYTE&&(te=s.RGBA8I),Y===s.SHORT&&(te=s.RGBA16I),Y===s.INT&&(te=s.RGBA32I)),L===s.RGB&&(Y===s.UNSIGNED_SHORT&&xe&&(te=xe.RGB16_EXT),Y===s.SHORT&&xe&&(te=xe.RGB16_SNORM_EXT),Y===s.UNSIGNED_INT_5_9_9_9_REV&&(te=s.RGB9_E5),Y===s.UNSIGNED_INT_10F_11F_11F_REV&&(te=s.R11F_G11F_B10F)),L===s.RGBA){let ne=de?ka:ct.getTransfer(ie);Y===s.FLOAT&&(te=s.RGBA32F),Y===s.HALF_FLOAT&&(te=s.RGBA16F),Y===s.UNSIGNED_BYTE&&(te=ne===wt?s.SRGB8_ALPHA8:s.RGBA8),Y===s.UNSIGNED_SHORT&&xe&&(te=xe.RGBA16_EXT),Y===s.SHORT&&xe&&(te=xe.RGBA16_SNORM_EXT),Y===s.UNSIGNED_SHORT_4_4_4_4&&(te=s.RGBA4),Y===s.UNSIGNED_SHORT_5_5_5_1&&(te=s.RGB5_A1)}return(te===s.R16F||te===s.R32F||te===s.RG16F||te===s.RG32F||te===s.RGBA16F||te===s.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function y(z,L){let Y;return z?L===null||L===$n||L===ur?Y=s.DEPTH24_STENCIL8:L===mn?Y=s.DEPTH32F_STENCIL8:L===sa&&(Y=s.DEPTH24_STENCIL8,Oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===$n||L===ur?Y=s.DEPTH_COMPONENT24:L===mn?Y=s.DEPTH_COMPONENT32F:L===sa&&(Y=s.DEPTH_COMPONENT16),Y}function S(z,L){return _(z)===!0||z.isFramebufferTexture&&z.minFilter!==Ft&&z.minFilter!==It?Math.log2(Math.max(L.width,L.height))+1:z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?L.mipmaps.length:1}function I(z){let L=new WeakRef(z);n.get(z).__ref=L,p.add(L),x.register(z,L,L)}function E(z){let L=n.get(z).__ref;L!==void 0&&(p.delete(L),x.unregister(L))}function F(z){T(z.target)}function O(z){P(z.target)}function T(z){z.removeEventListener("dispose",F),E(z),R(z),z.isVideoTexture&&h.delete(z),z.isHTMLTexture&&f.delete(z)}function P(z){z.removeEventListener("dispose",O),E(z),C(z)}function D(){for(let z of p){let L=z.deref();L!==void 0&&(L.isRenderTarget===!0?P(L):T(L))}p.clear(),f.clear()}function R(z){let L=n.get(z);if(L.__webglInit===void 0)return;let Y=z.source,oe=d.get(Y);if(oe){let ie=oe[L.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&A(z),Object.keys(oe).length===0&&d.delete(Y)}n.remove(z)}function A(z){let L=n.get(z);s.deleteTexture(L.__webglTexture);let Y=z.source,oe=d.get(Y);delete oe[L.__cacheKey],o.memory.textures--}function C(z){let L=n.get(z);L.__depthDisposeCallback&&L.__depthDisposeCallback();let Y=z.depthTexture;if(Y&&Y.renderTarget===z&&T(Y),z.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(L.__webglFramebuffer[ie]))for(let de=0;de<L.__webglFramebuffer[ie].length;de++)s.deleteFramebuffer(L.__webglFramebuffer[ie][de]);else s.deleteFramebuffer(L.__webglFramebuffer[ie]);L.__webglDepthbuffer&&s.deleteRenderbuffer(L.__webglDepthbuffer[ie])}else{if(Array.isArray(L.__webglFramebuffer))for(let ie=0;ie<L.__webglFramebuffer.length;ie++)s.deleteFramebuffer(L.__webglFramebuffer[ie]);else s.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&s.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&s.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let ie=0;ie<L.__webglColorRenderbuffer.length;ie++)L.__webglColorRenderbuffer[ie]&&s.deleteRenderbuffer(L.__webglColorRenderbuffer[ie]);L.__webglDepthRenderbuffer&&s.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let oe=z.textures;for(let ie=0,de=oe.length;ie<de;ie++){let xe=n.get(oe[ie]);xe.__webglTexture&&(s.deleteTexture(xe.__webglTexture),o.memory.textures--),n.remove(oe[ie])}n.remove(z)}let U=0;function B(){U=0}function V(){return U}function X(z){U=z}function J(){let z=U;return z>=i.maxTextures&&Oe("WebGLTextures: Trying to use "+(z+1)+" texture units while this GPU supports only "+i.maxTextures),U+=1,z}function W(z){let L=[];return L.push(z.wrapS),L.push(z.wrapT),L.push(z.wrapR||0),L.push(z.magFilter),L.push(z.minFilter),L.push(z.anisotropy),L.push(z.internalFormat),L.push(z.format),L.push(z.type),L.push(z.generateMipmaps),L.push(z.mipmapsAutoUpdate),L.push(z.premultiplyAlpha),L.push(z.flipY),L.push(z.unpackAlignment),L.push(z.colorSpace),L.join()}function K(z,L){let Y=n.get(z);if(z.isVideoTexture&&on(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&Y.__version!==z.version){let oe=z.image;if(oe===null)Oe("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)Oe("WebGLRenderer: Texture marked for update but image is incomplete");else{je(Y,z,L);return}}else z.isExternalTexture&&(Y.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,Y.__webglTexture,s.TEXTURE0+L)}function se(z,L){let Y=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&Y.__version!==z.version){je(Y,z,L);return}else z.isExternalTexture&&(Y.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,Y.__webglTexture,s.TEXTURE0+L)}function ue(z,L){let Y=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&Y.__version!==z.version){je(Y,z,L);return}t.bindTexture(s.TEXTURE_3D,Y.__webglTexture,s.TEXTURE0+L)}function he(z,L){let Y=n.get(z);if(z.version>0&&Y.__version!==z.version){Et(Y,z,L);return}t.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture,s.TEXTURE0+L)}let Ee={[vi]:s.REPEAT,[Dn]:s.CLAMP_TO_EDGE,[zr]:s.MIRRORED_REPEAT},me={[Ft]:s.NEAREST,[ia]:s.NEAREST_MIPMAP_NEAREST,[uo]:s.NEAREST_MIPMAP_LINEAR,[It]:s.LINEAR,[nc]:s.LINEAR_MIPMAP_NEAREST,[cn]:s.LINEAR_MIPMAP_LINEAR},re={[nm]:s.NEVER,[Qu]:s.ALWAYS,[im]:s.LESS,[Ju]:s.LEQUAL,[sm]:s.EQUAL,[ju]:s.GEQUAL,[rm]:s.GREATER,[am]:s.NOTEQUAL};function ze(z,L){let Y=L.magFilter,oe=L.minFilter;if(L.type===mn&&L.format!==Bi&&L.format!==Wi&&e.has("OES_texture_float_linear")===!1&&((Y!==Ft||oe!==Ft&&oe!==ia)&&ei("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=Ft,oe=oe!==Ft&&oe!==It&&L.mipmaps.length>0?ia:Ft),s.texParameteri(z,s.TEXTURE_WRAP_S,Ee[L.wrapS]),s.texParameteri(z,s.TEXTURE_WRAP_T,Ee[L.wrapT]),(z===s.TEXTURE_3D||z===s.TEXTURE_2D_ARRAY)&&s.texParameteri(z,s.TEXTURE_WRAP_R,Ee[L.wrapR]),s.texParameteri(z,s.TEXTURE_MAG_FILTER,me[Y]),s.texParameteri(z,s.TEXTURE_MIN_FILTER,me[oe]),L.compareFunction&&(s.texParameteri(z,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(z,s.TEXTURE_COMPARE_FUNC,re[L.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===Ft||L.minFilter!==uo&&L.minFilter!==cn||L.type===mn&&e.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||n.get(L).__currentAnisotropy){let ie=e.get("EXT_texture_filter_anisotropic");s.texParameterf(z,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,i.getMaxAnisotropy())),n.get(L).__currentAnisotropy=L.anisotropy}}}function We(z,L){let Y=!1;z.__webglInit===void 0&&(z.__webglInit=!0,L.addEventListener("dispose",F),I(L));let oe=L.source,ie=d.get(oe);ie===void 0&&(ie={},d.set(oe,ie));let de=W(L);if(de!==z.__cacheKey){ie[de]===void 0&&(ie[de]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),ie[de].usedTimes++;let xe=ie[z.__cacheKey];xe!==void 0&&(ie[z.__cacheKey].usedTimes--,xe.usedTimes===0&&A(L)),z.__cacheKey=de,z.__webglTexture=ie[de].texture}return Y}function Ue(z,L,Y){return Math.floor(Math.floor(z/Y)/L)}function yt(z,L,Y,oe){let de=z.updateRanges;if(de.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,L.width,L.height,Y,oe,L.data);else{de.sort((Re,G)=>Re.start-G.start);let xe=0;for(let Re=1;Re<de.length;Re++){let G=de[xe],ee=de[Re],le=G.start+G.count,fe=Ue(ee.start,L.width,4),_e=Ue(G.start,L.width,4);ee.start<=le+1&&fe===_e&&Ue(ee.start+ee.count-1,L.width,4)===fe?G.count=Math.max(G.count,ee.start+ee.count-G.start):(++xe,de[xe]=ee)}de.length=xe+1;let te=t.getParameter(s.UNPACK_ROW_LENGTH),ne=t.getParameter(s.UNPACK_SKIP_PIXELS),pe=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,L.width);for(let Re=0,G=de.length;Re<G;Re++){let ee=de[Re],le=Math.floor(ee.start/4),fe=Math.ceil(ee.count/4),_e=le%L.width,Me=Math.floor(le/L.width),$e=fe,ce=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,_e),t.pixelStorei(s.UNPACK_SKIP_ROWS,Me),t.texSubImage2D(s.TEXTURE_2D,0,_e,Me,$e,ce,Y,oe,L.data)}z.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,te),t.pixelStorei(s.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(s.UNPACK_SKIP_ROWS,pe)}}function je(z,L,Y){let oe=s.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(oe=s.TEXTURE_2D_ARRAY),L.isData3DTexture&&(oe=s.TEXTURE_3D);let ie=We(z,L),de=L.source;t.bindTexture(oe,z.__webglTexture,s.TEXTURE0+Y);let xe=n.get(de);if(de.version!==xe.__version||ie===!0){if(t.activeTexture(s.TEXTURE0+Y),(typeof ImageBitmap<"u"&&L.image instanceof ImageBitmap)===!1){let ce=ct.getPrimaries(ct.workingColorSpace),st=L.colorSpace===si?null:ct.getPrimaries(L.colorSpace),Fe=L.colorSpace===si||ce===st?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,L.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe)}t.pixelStorei(s.UNPACK_ALIGNMENT,L.unpackAlignment);let ne=v(L.image,!1,i.maxTextureSize);ne=Ye(L,ne);let pe=r.convert(L.format,L.colorSpace),Re=r.convert(L.type),G=b(L.internalFormat,pe,Re,L.normalized,L.colorSpace,L.isVideoTexture);ze(oe,L);let ee,le=L.mipmaps,fe=L.isVideoTexture!==!0,_e=xe.__version===void 0||ie===!0,Me=de.dataReady,$e=S(L,ne);if(L.isDepthTexture)G=y(L.format===Wi,L.type),_e&&(fe?t.texStorage2D(s.TEXTURE_2D,1,G,ne.width,ne.height):t.texImage2D(s.TEXTURE_2D,0,G,ne.width,ne.height,0,pe,Re,null));else if(L.isDataTexture)if(le.length>0){fe&&_e&&t.texStorage2D(s.TEXTURE_2D,$e,G,le[0].width,le[0].height);for(let ce=0,st=le.length;ce<st;ce++)ee=le[ce],fe?Me&&t.texSubImage2D(s.TEXTURE_2D,ce,0,0,ee.width,ee.height,pe,Re,ee.data):t.texImage2D(s.TEXTURE_2D,ce,G,ee.width,ee.height,0,pe,Re,ee.data);L.generateMipmaps=!1}else fe?(_e&&t.texStorage2D(s.TEXTURE_2D,$e,G,ne.width,ne.height),Me&&yt(L,ne,pe,Re)):t.texImage2D(s.TEXTURE_2D,0,G,ne.width,ne.height,0,pe,Re,ne.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){fe&&_e&&t.texStorage3D(s.TEXTURE_2D_ARRAY,$e,G,le[0].width,le[0].height,ne.depth);for(let ce=0,st=le.length;ce<st;ce++)if(ee=le[ce],L.format!==rn)if(pe!==null)if(fe){if(Me)if(L.layerUpdates.size>0){let Fe=cf(ee.width,ee.height,L.format,L.type);for(let be of L.layerUpdates){let ot=ee.data.subarray(be*Fe/ee.data.BYTES_PER_ELEMENT,(be+1)*Fe/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ce,0,0,be,ee.width,ee.height,1,pe,ot)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ce,0,0,0,ee.width,ee.height,ne.depth,pe,ee.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ce,G,ee.width,ee.height,ne.depth,0,ee.data,0,0);else Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?Me&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ce,0,0,0,ee.width,ee.height,ne.depth,pe,Re,ee.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ce,G,ee.width,ee.height,ne.depth,0,pe,Re,ee.data);L.layerUpdates.size>0&&L.clearLayerUpdates()}else{fe&&_e&&t.texStorage2D(s.TEXTURE_2D,$e,G,le[0].width,le[0].height);for(let ce=0,st=le.length;ce<st;ce++)ee=le[ce],L.format!==rn?pe!==null?fe?Me&&t.compressedTexSubImage2D(s.TEXTURE_2D,ce,0,0,ee.width,ee.height,pe,ee.data):t.compressedTexImage2D(s.TEXTURE_2D,ce,G,ee.width,ee.height,0,ee.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?Me&&t.texSubImage2D(s.TEXTURE_2D,ce,0,0,ee.width,ee.height,pe,Re,ee.data):t.texImage2D(s.TEXTURE_2D,ce,G,ee.width,ee.height,0,pe,Re,ee.data)}else if(L.isDataArrayTexture)if(fe){if(_e&&t.texStorage3D(s.TEXTURE_2D_ARRAY,$e,G,ne.width,ne.height,ne.depth),Me)if(L.layerUpdates.size>0){let ce=cf(ne.width,ne.height,L.format,L.type);for(let st of L.layerUpdates){let Fe=ne.data.subarray(st*ce/ne.data.BYTES_PER_ELEMENT,(st+1)*ce/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,st,ne.width,ne.height,1,pe,Re,Fe)}L.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,pe,Re,ne.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,G,ne.width,ne.height,ne.depth,0,pe,Re,ne.data);else if(L.isData3DTexture)fe?(_e&&t.texStorage3D(s.TEXTURE_3D,$e,G,ne.width,ne.height,ne.depth),Me&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,pe,Re,ne.data)):t.texImage3D(s.TEXTURE_3D,0,G,ne.width,ne.height,ne.depth,0,pe,Re,ne.data);else if(L.isFramebufferTexture){if(_e)if(fe)t.texStorage2D(s.TEXTURE_2D,$e,G,ne.width,ne.height);else{let ce=ne.width,st=ne.height;for(let Fe=0;Fe<$e;Fe++)t.texImage2D(s.TEXTURE_2D,Fe,G,ce,st,0,pe,Re,null),ce>>=1,st>>=1}}else if(L.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let ce=s.canvas;if(ce.getAttribute("content")!=="drawable"&&ce.setAttribute("content","drawable"),ne.hasAttribute("drawable")||ne.setAttribute("drawable",""),ne.parentNode!==ce){ce.appendChild(ne),f.add(L),ce.onpaint=ot=>{let tn=ot.changedElements;for(let ui of f)tn.includes(ui.image)&&(ui.needsUpdate=!0)},ce.requestPaint();return}let st;try{st=ce.getElementImageDefaultSize(ne)}catch(ot){if(ot.name!=="InvalidStateError")throw ot;ce.requestPaint();return}let Fe=Math.ceil(st.width),be=Math.ceil(st.height);if(Fe===0||be===0)return;(_e||z.__width!==Fe||z.__height!==be)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Fe,be,0,s.RGBA,s.UNSIGNED_BYTE,null),z.__width=Fe,z.__height=be),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,ne,{width:Fe,height:be}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(le.length>0){if(fe&&_e){let ce=et(le[0]);t.texStorage2D(s.TEXTURE_2D,$e,G,ce.width,ce.height)}for(let ce=0,st=le.length;ce<st;ce++)ee=le[ce],fe?Me&&t.texSubImage2D(s.TEXTURE_2D,ce,0,0,pe,Re,ee):t.texImage2D(s.TEXTURE_2D,ce,G,pe,Re,ee);L.generateMipmaps=!1}else if(fe){if(_e){let ce=et(ne);t.texStorage2D(s.TEXTURE_2D,$e,G,ce.width,ce.height)}Me&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,pe,Re,ne)}else t.texImage2D(s.TEXTURE_2D,0,G,pe,Re,ne);_(L)&&L.mipmapsAutoUpdate===!0&&M(oe),xe.__version=de.version,L.onUpdate&&L.onUpdate(L)}z.__version=L.version}function Et(z,L,Y){if(L.image.length!==6)return;let oe=We(z,L),ie=L.source;t.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+Y);let de=n.get(ie);if(ie.version!==de.__version||oe===!0){t.activeTexture(s.TEXTURE0+Y);let xe=ct.getPrimaries(ct.workingColorSpace),te=L.colorSpace===si?null:ct.getPrimaries(L.colorSpace),ne=L.colorSpace===si||xe===te?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,L.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,L.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let pe=L.isCompressedTexture||L.image[0].isCompressedTexture,Re=L.image[0]&&L.image[0].isDataTexture,G=[];for(let be=0;be<6;be++)!pe&&!Re?G[be]=v(L.image[be],!0,i.maxCubemapSize):G[be]=Re?L.image[be].image:L.image[be],G[be]=Ye(L,G[be]);let ee=G[0],le=r.convert(L.format,L.colorSpace),fe=r.convert(L.type),_e=b(L.internalFormat,le,fe,L.normalized,L.colorSpace),Me=L.isVideoTexture!==!0,$e=de.__version===void 0||oe===!0,ce=ie.dataReady,st=S(L,ee);ze(s.TEXTURE_CUBE_MAP,L);let Fe;if(L.isDepthTexture){if(_e=y(L.format===Wi,L.type),$e)if(Me)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,_e,ee.width,ee.height);else for(let be=0;be<6;be++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,_e,ee.width,ee.height,0,le,fe,null)}else if(pe){Me&&$e&&t.texStorage2D(s.TEXTURE_CUBE_MAP,st,_e,ee.width,ee.height);for(let be=0;be<6;be++){Fe=G[be].mipmaps;for(let ot=0;ot<Fe.length;ot++){let tn=Fe[ot];L.format!==rn?le!==null?Me?ce&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,ot,0,0,tn.width,tn.height,le,tn.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,ot,_e,tn.width,tn.height,0,tn.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Me?ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,ot,0,0,tn.width,tn.height,le,fe,tn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,ot,_e,tn.width,tn.height,0,le,fe,tn.data)}}}else{if(Fe=L.mipmaps,Me&&$e){Fe.length>0&&st++;let be=et(G[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,st,_e,be.width,be.height)}for(let be=0;be<6;be++)if(Re){Me?ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,G[be].width,G[be].height,le,fe,G[be].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,_e,G[be].width,G[be].height,0,le,fe,G[be].data);for(let ot=0;ot<Fe.length;ot++){let ui=Fe[ot].image[be].image;Me?ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,ot+1,0,0,ui.width,ui.height,le,fe,ui.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,ot+1,_e,ui.width,ui.height,0,le,fe,ui.data)}}else{Me?ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,le,fe,G[be]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,_e,le,fe,G[be]);for(let ot=0;ot<Fe.length;ot++){let tn=Fe[ot];Me?ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,ot+1,0,0,le,fe,tn.image[be]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,ot+1,_e,le,fe,tn.image[be])}}}_(L)&&L.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),de.__version=ie.version,L.onUpdate&&L.onUpdate(L)}z.__version=L.version}function nt(z,L,Y,oe,ie,de){let xe=r.convert(Y.format,Y.colorSpace),te=r.convert(Y.type),ne=b(Y.internalFormat,xe,te,Y.normalized,Y.colorSpace),pe=n.get(L),Re=n.get(Y);if(Re.__renderTarget=L,!pe.__hasExternalTextures){let G=Math.max(1,L.width>>de),ee=Math.max(1,L.height>>de);ie===s.TEXTURE_3D||ie===s.TEXTURE_2D_ARRAY?t.texImage3D(ie,de,ne,G,ee,L.depth,0,xe,te,null):t.texImage2D(ie,de,ne,G,ee,0,xe,te,null)}t.bindFramebuffer(s.FRAMEBUFFER,z),ge(L)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,oe,ie,Re.__webglTexture,0,Vt(L)):(ie===s.TEXTURE_2D||ie>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,oe,ie,Re.__webglTexture,de),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Rt(z,L,Y){if(s.bindRenderbuffer(s.RENDERBUFFER,z),L.depthBuffer){let oe=L.depthTexture,ie=oe&&oe.isDepthTexture?oe.type:null,de=y(L.stencilBuffer,ie),xe=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ge(L)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Vt(L),de,L.width,L.height):Y?s.renderbufferStorageMultisample(s.RENDERBUFFER,Vt(L),de,L.width,L.height):s.renderbufferStorage(s.RENDERBUFFER,de,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,xe,s.RENDERBUFFER,z)}else{let oe=L.textures;for(let ie=0;ie<oe.length;ie++){let de=oe[ie],xe=r.convert(de.format,de.colorSpace),te=r.convert(de.type),ne=b(de.internalFormat,xe,te,de.normalized,de.colorSpace);ge(L)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Vt(L),ne,L.width,L.height):Y?s.renderbufferStorageMultisample(s.RENDERBUFFER,Vt(L),ne,L.width,L.height):s.renderbufferStorage(s.RENDERBUFFER,ne,L.width,L.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Mt(z,L,Y){let oe=L.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,z),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=n.get(L.depthTexture);ie.__renderTarget=L;let de=oe?L.depthTexture.image[0]:L.depthTexture.image;(!ie.__webglTexture||de.width!==L.width||de.height!==L.height)&&(de.width=L.width,de.height=L.height,L.depthTexture.needsUpdate=!0),oe?he(L.depthTexture,0):K(L.depthTexture,0);let xe=ie.__webglTexture,te=Vt(L),ne=oe?s.TEXTURE_CUBE_MAP_POSITIVE_X+Y:s.TEXTURE_2D,pe=L.depthTexture.format===Wi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(L.depthTexture.format===Bi)ge(L)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,pe,ne,xe,0,te):s.framebufferTexture2D(s.FRAMEBUFFER,pe,ne,xe,0);else if(L.depthTexture.format===Wi)ge(L)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,pe,ne,xe,0,te):s.framebufferTexture2D(s.FRAMEBUFFER,pe,ne,xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function gn(z){let L=n.get(z),Y=z.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==z.depthTexture){let oe=z.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),oe){let ie=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,oe.removeEventListener("dispose",ie)};oe.addEventListener("dispose",ie),L.__depthDisposeCallback=ie}L.__boundDepthTexture=oe}if(z.depthTexture&&!L.__autoAllocateDepthBuffer)if(Y)for(let oe=0;oe<6;oe++)Mt(L.__webglFramebuffer[oe],z,oe);else z.texture.mipmaps.length>0?Mt(L.__webglFramebuffer[0],z,0):Mt(L.__webglFramebuffer,z,0);else if(Y){L.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(s.FRAMEBUFFER,L.__webglFramebuffer[oe]),L.__webglDepthbuffer[oe]===void 0)L.__webglDepthbuffer[oe]=s.createRenderbuffer(),Rt(L.__webglDepthbuffer[oe],z,!1);else{let ie=z.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,de=L.__webglDepthbuffer[oe];s.bindRenderbuffer(s.RENDERBUFFER,de),s.framebufferRenderbuffer(s.FRAMEBUFFER,ie,s.RENDERBUFFER,de)}}else if(z.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,L.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=s.createRenderbuffer(),Rt(L.__webglDepthbuffer,z,!1);else{let ie=z.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,de=L.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,de),s.framebufferRenderbuffer(s.FRAMEBUFFER,ie,s.RENDERBUFFER,de)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Pn(z,L,Y){let oe=n.get(z);L!==void 0&&nt(oe.__webglFramebuffer,z,z.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Y!==void 0&&gn(z)}function In(z){let L=z.texture,Y=n.get(z),oe=n.get(L);z.addEventListener("dispose",O),I(z);let ie=z.textures,de=z.isWebGLCubeRenderTarget===!0,xe=ie.length>1;if(xe||(oe.__webglTexture===void 0&&(oe.__webglTexture=s.createTexture()),oe.__version=L.version,o.memory.textures++),de){Y.__webglFramebuffer=[];for(let te=0;te<6;te++)if(L.mipmaps.length>0){Y.__webglFramebuffer[te]=[];for(let ne=0;ne<L.mipmaps.length;ne++)Y.__webglFramebuffer[te][ne]=s.createFramebuffer()}else Y.__webglFramebuffer[te]=s.createFramebuffer()}else{if(L.mipmaps.length>0){Y.__webglFramebuffer=[];for(let te=0;te<L.mipmaps.length;te++)Y.__webglFramebuffer[te]=s.createFramebuffer()}else Y.__webglFramebuffer=s.createFramebuffer();if(xe)for(let te=0,ne=ie.length;te<ne;te++){let pe=n.get(ie[te]);pe.__webglTexture===void 0&&(pe.__webglTexture=s.createTexture(),o.memory.textures++)}if(z.samples>0&&ge(z)===!1){Y.__webglMultisampledFramebuffer=s.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let te=0;te<ie.length;te++){let ne=ie[te];Y.__webglColorRenderbuffer[te]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Y.__webglColorRenderbuffer[te]);let pe=r.convert(ne.format,ne.colorSpace),Re=r.convert(ne.type),G=b(ne.internalFormat,pe,Re,ne.normalized,ne.colorSpace,z.isXRRenderTarget===!0),ee=Vt(z);s.renderbufferStorageMultisample(s.RENDERBUFFER,ee,G,z.width,z.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+te,s.RENDERBUFFER,Y.__webglColorRenderbuffer[te])}s.bindRenderbuffer(s.RENDERBUFFER,null),z.depthBuffer&&(Y.__webglDepthRenderbuffer=s.createRenderbuffer(),Rt(Y.__webglDepthRenderbuffer,z,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(de){t.bindTexture(s.TEXTURE_CUBE_MAP,oe.__webglTexture),ze(s.TEXTURE_CUBE_MAP,L);for(let te=0;te<6;te++)if(L.mipmaps.length>0)for(let ne=0;ne<L.mipmaps.length;ne++)nt(Y.__webglFramebuffer[te][ne],z,L,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+te,ne);else nt(Y.__webglFramebuffer[te],z,L,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);_(L)?M(s.TEXTURE_CUBE_MAP):L.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,L.mipmaps.length-1),t.unbindTexture()}else if(xe){for(let te=0,ne=ie.length;te<ne;te++){let pe=ie[te],Re=n.get(pe),G=s.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(G=z.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(G,Re.__webglTexture),ze(G,pe),nt(Y.__webglFramebuffer,z,pe,s.COLOR_ATTACHMENT0+te,G,0),_(pe)&&M(G)}t.unbindTexture()}else{let te=s.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(te=z.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(te,oe.__webglTexture),ze(te,L),L.mipmaps.length>0)for(let ne=0;ne<L.mipmaps.length;ne++)nt(Y.__webglFramebuffer[ne],z,L,s.COLOR_ATTACHMENT0,te,ne);else nt(Y.__webglFramebuffer,z,L,s.COLOR_ATTACHMENT0,te,0);_(L)?M(te):L.mipmaps.length>0&&s.texParameteri(te,s.TEXTURE_MAX_LEVEL,L.mipmaps.length-1),t.unbindTexture()}z.depthBuffer&&gn(z)}function q(z){let L=z.textures;for(let Y=0,oe=L.length;Y<oe;Y++){let ie=L[Y];if(_(ie)&&ie.mipmapsAutoUpdate===!0){let de=w(z),xe=n.get(ie).__webglTexture;t.bindTexture(de,xe),M(de),t.unbindTexture()}}}let Jn=[];function Gt(z){if(z.samples>0){if(ge(z)===!1){let L=z.textures,Y=z.width,oe=z.height,ie=s.COLOR_BUFFER_BIT,de=z.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xe=n.get(z),te=L.length>1;if(te)for(let pe=0;pe<L.length;pe++)t.bindFramebuffer(s.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,xe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),z.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let pe=0;pe<L.length;pe++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(ie|=s.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(ie|=s.STENCIL_BUFFER_BIT)),te){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,xe.__webglColorRenderbuffer[pe]);let Re=n.get(L[pe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Re,0)}s.blitFramebuffer(0,0,Y,oe,0,0,Y,oe,ie,s.NEAREST),a===!0&&(Jn.length=0,Jn.push(s.COLOR_ATTACHMENT0+pe),z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&Jn.push(de),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Jn))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),te)for(let pe=0;pe<L.length;pe++){t.bindFramebuffer(s.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.RENDERBUFFER,xe.__webglColorRenderbuffer[pe]);let Re=n.get(L[pe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,xe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.TEXTURE_2D,Re,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&a){let L=z.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[L])}}}function Vt(z){return Math.min(i.maxSamples,z.samples)}function ge(z){let L=n.get(z);return z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function on(z){let L=o.render.frame;h.get(z)!==L&&(h.set(z,L),z.update())}function Ye(z,L){let Y=z.colorSpace,oe=z.format,ie=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||Y!==Un&&Y!==si&&(ct.getTransfer(Y)===wt?(oe!==rn||ie!==Gn)&&Oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ze("WebGLTextures: Unsupported texture color space:",Y)),L}function et(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(c.width=z.naturalWidth||z.width,c.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(c.width=z.displayWidth,c.height=z.displayHeight):(c.width=z.width,c.height=z.height),c}this.allocateTextureUnit=J,this.resetTextureUnits=B,this.getTextureUnits=V,this.setTextureUnits=X,this.setTexture2D=K,this.setTexture2DArray=se,this.setTexture3D=ue,this.setTextureCube=he,this.rebindTextures=Pn,this.setupRenderTarget=In,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=Gt,this.setupDepthRenderbuffer=gn,this.setupFrameBufferTexture=nt,this.useMultisampledRTT=ge,this.dispose=D}function V_(s,e){function t(n,i=si){let r,o=ct.getTransfer(i);if(n===Gn)return s.UNSIGNED_BYTE;if(n===sc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===rc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Xu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Yu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Wu)return s.BYTE;if(n===qu)return s.SHORT;if(n===sa)return s.UNSIGNED_SHORT;if(n===ic)return s.INT;if(n===$n)return s.UNSIGNED_INT;if(n===mn)return s.FLOAT;if(n===en)return s.HALF_FLOAT;if(n===$u)return s.ALPHA;if(n===Zu)return s.RGB;if(n===rn)return s.RGBA;if(n===Bi)return s.DEPTH_COMPONENT;if(n===Wi)return s.DEPTH_STENCIL;if(n===ac)return s.RED;if(n===oc)return s.RED_INTEGER;if(n===Os)return s.RG;if(n===lc)return s.RG_INTEGER;if(n===cc)return s.RGBA_INTEGER;if(n===fo||n===po||n===mo||n===go)if(o===wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===fo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===fo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===go)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===hc||n===uc||n===fc||n===dc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===hc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===uc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===fc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===dc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===pc||n===mc||n===gc||n===xc||n===vc||n===xo||n===yc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===pc||n===mc)return o===wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===gc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===xc)return r.COMPRESSED_R11_EAC;if(n===vc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===xo)return r.COMPRESSED_RG11_EAC;if(n===yc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===_c||n===Mc||n===bc||n===wc||n===Sc||n===Tc||n===Ac||n===Ec||n===Rc||n===Cc||n===Pc||n===Ic||n===Lc||n===Nc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_c)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Mc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===bc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Sc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Tc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ac)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ec)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Rc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Cc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Pc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ic)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Lc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Nc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Dc||n===Uc||n===Fc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Dc)return o===wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Uc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Oc||n===Bc||n===vo||n===zc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Oc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Bc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===vo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===zc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ur?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var H_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,W_=`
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

}`,yf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ja(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new sn({vertexShader:H_,fragmentShader:W_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tt(new xn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_f=class extends zi{constructor(e,t){super();let n=this,i=null,r=1,o=null,l="local-floor",a=1,c=null,h=null,f=null,u=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new yf,g={},v=t.getContextAttributes(),_=null,M=null,w=[],b=[],y=new Ge,S=null,I=null,E=new jt;E.viewport=new ft;let F=new jt;F.viewport=new ft;let O=[E,F],T=new ec,P=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let K=w[W];return K===void 0&&(K=new Wr,w[W]=K),K.getTargetRaySpace()},this.getControllerGrip=function(W){let K=w[W];return K===void 0&&(K=new Wr,w[W]=K),K.getGripSpace()},this.getHand=function(W){let K=w[W];return K===void 0&&(K=new Wr,w[W]=K),K.getHandSpace()};function R(W){let K=b.indexOf(W.inputSource);if(K===-1)return;let se=w[K];se!==void 0&&(se.update(W.inputSource,W.frame,c||o),se.dispatchEvent({type:W.type,data:W.inputSource}))}function A(){i.removeEventListener("select",R),i.removeEventListener("selectstart",R),i.removeEventListener("selectend",R),i.removeEventListener("squeeze",R),i.removeEventListener("squeezestart",R),i.removeEventListener("squeezeend",R),i.removeEventListener("end",A),i.removeEventListener("inputsourceschange",C);for(let W=0;W<w.length;W++){let K=b[W];K!==null&&(b[W]=null,w[W].disconnect(K))}P=null,D=null,m.reset();for(let W in g)delete g[W];if(e.setRenderTarget(_),d=null,u=null,f=null,i=null,M=null,J.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(y.width,y.height,!1),I!==null){let W=I.camera;W.fov=I.fov,W.zoom=I.zoom,W.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&Oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){l=W,n.isPresenting===!0&&Oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(i,t)),f},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(W){if(i=W,i!==null){if(_=e.getRenderTarget(),i.addEventListener("select",R),i.addEventListener("selectstart",R),i.addEventListener("selectend",R),i.addEventListener("squeeze",R),i.addEventListener("squeezestart",R),i.addEventListener("squeezeend",R),i.addEventListener("end",A),i.addEventListener("inputsourceschange",C),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,ue=null,he=null;v.depth&&(he=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=v.stencil?Wi:Bi,ue=v.stencil?ur:$n);let Ee={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Ee),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new qt(u.textureWidth,u.textureHeight,{format:rn,type:Gn,depthTexture:new bi(u.textureWidth,u.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let se={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,se),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new qt(d.framebufferWidth,d.framebufferHeight,{format:rn,type:Gn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(a),c=null,o=await i.requestReferenceSpace(l),J.setContext(i),J.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function C(W){for(let K=0;K<W.removed.length;K++){let se=W.removed[K],ue=b.indexOf(se);ue>=0&&(b[ue]=null,w[ue].disconnect(se))}for(let K=0;K<W.added.length;K++){let se=W.added[K],ue=b.indexOf(se);if(ue===-1){for(let Ee=0;Ee<w.length;Ee++)if(Ee>=b.length){b.push(se),ue=Ee;break}else if(b[Ee]===null){b[Ee]=se,ue=Ee;break}if(ue===-1)break}let he=w[ue];he&&he.connect(se)}}function U(W,K){K===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(K.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(i===null)return;let K=W.near,se=W.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(se=m.depthFar)),T.near=F.near=E.near=K,T.far=F.far=E.far=se,(P!==T.near||D!==T.far)&&(i.updateRenderState({depthNear:T.near,depthFar:T.far}),P=T.near,D=T.far),T.layers.mask=W.layers.mask|6,E.layers.mask=T.layers.mask&-5,F.layers.mask=T.layers.mask&-3;let ue=W.parent,he=T.cameras;U(T,ue);for(let Ee=0;Ee<he.length;Ee++)U(he[Ee],ue);T.projectionMatrix.copy(E.projectionMatrix),T.projectionMatrixInverse.copy(E.projectionMatrixInverse),I===null&&W.isPerspectiveCamera&&(I={camera:W,fov:W.fov,zoom:W.zoom}),B(W,T,ue)};function B(W,K,se){se===null?W.matrix.copy(K.matrixWorld):(W.matrix.copy(se.matrixWorld),W.matrix.invert(),W.matrix.multiply(K.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(K.projectionMatrix),W.projectionMatrixInverse.copy(K.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=tr*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(u===null&&d===null))return a},this.setFoveation=function(W){a=W,u!==null&&(u.fixedFoveation=W),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(T)},this.getCameraTexture=function(W){return g[W]};let V=null;function X(W,K){if(h=K.getViewerPose(c||o),p=K,h!==null){let se=h.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let ue=!1;se.length!==T.cameras.length&&(T.cameras.length=0,ue=!0);for(let re=0;re<se.length;re++){let ze=se[re],We=null;if(d!==null)We=d.getViewport(ze);else{let yt=f.getViewSubImage(u,ze);We=yt.viewport,re===0&&(e.setRenderTargetTextures(M,yt.colorTexture,yt.depthStencilTexture),e.setRenderTarget(M))}let Ue=O[re];Ue===void 0&&(Ue=new jt,Ue.layers.enable(re),Ue.viewport=new ft,O[re]=Ue),Ue.matrix.fromArray(ze.transform.matrix),Ue.matrix.decompose(Ue.position,Ue.quaternion,Ue.scale),Ue.projectionMatrix.fromArray(ze.projectionMatrix),Ue.projectionMatrixInverse.copy(Ue.projectionMatrix).invert(),Ue.viewport.set(We.x,We.y,We.width,We.height),re===0&&(T.matrix.copy(Ue.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),ue===!0&&T.cameras.push(Ue)}let he=i.enabledFeatures;if(he&&he.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let re=f.getDepthInformation(se[0]);re&&re.isValid&&re.texture&&m.init(re,i.renderState)}if(he&&he.includes("camera-access")&&x){e.state.unbindTexture(),f=n.getBinding();for(let re=0;re<se.length;re++){let ze=se[re].camera;if(ze){let We=g[ze];We||(We=new ja,g[ze]=We);let Ue=f.getCameraImage(ze);We.sourceTexture=Ue}}}}for(let se=0;se<w.length;se++){let ue=b[se],he=w[se];ue!==null&&he!==void 0&&he.update(ue,K,c||o)}V&&V(W,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),p=null}let J=new Fm;J.setAnimationLoop(X),this.setAnimationLoop=function(W){V=W},this.dispose=function(){}}},q_=new Ae,Xm=new Qe;Xm.set(-1,0,0,0,1,0,0,0,1);function X_(s,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,af(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,v,_,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&d(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&l(m,g)):g.isPointsMaterial?a(m,g,v,_):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===vn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===vn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=e.get(g),_=v.envMap,M=v.envMapRotation;_&&(m.envMap.value=_,m.envMapRotation.value.setFromMatrix4(q_.makeRotationFromEuler(M)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Xm),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function l(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function a(m,g,v,_){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=_*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===vn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let v=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Y_(s,e,t,n){let i={},r={};function o(v,_){let M=_.program;n.uniformBlockBinding(v,M,i[v.id])}function l(v,_){let M=i[v.id];M===void 0&&(p(v),M=a(v),i[v.id]=M,v.addEventListener("dispose",m));let w=_.program;n.updateUBOMapping(v,w);let b=e.render.frame;r[v.id]!==b&&(c(v),r[v.id]=b)}function a(v){let _=s.createBuffer(),M=v.__size,w=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,M,w),s.bindBuffer(s.UNIFORM_BUFFER,null),_}function c(v){let _=i[v.id],M=v.uniforms,w=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let b=0,y=M.length;b<y;b++){let S=M[b];if(Array.isArray(S))for(let I=0,E=S.length;I<E;I++)h(S[I],b,I,w);else h(S,b,0,w)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,_,M,w){if(u(v,_,M,w)===!0){let b=v.__offset,y=v.value;if(Array.isArray(y)){let S=0;for(let I=0;I<y.length;I++){let E=y[I],F=x(E,!0);f(E,v.__data,S),S+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else f(y,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,b,v.__data)}}function f(v,_,M){typeof v=="number"||typeof v=="boolean"?_[M]=v:v.isMatrix3?(_[M]=v.elements[0],_[M+1]=v.elements[1],_[M+2]=v.elements[2],_[M+3]=0,_[M+4]=v.elements[3],_[M+5]=v.elements[4],_[M+6]=v.elements[5],_[M+7]=0,_[M+8]=v.elements[6],_[M+9]=v.elements[7],_[M+10]=v.elements[8],_[M+11]=0):ArrayBuffer.isView(v)?_.set(v.subarray(0,_.length-M),M):v.toArray(_,M)}function u(v,_,M,w){let b=v.value,y=_+"_"+M;if(Array.isArray(b)){w[y]===void 0&&(w[y]=[]);let S=w[y],I=!1;for(let E=0;E<b.length;E++)d(b[E],S,E)===!0&&(I=!0);return I}return d(b,w,y)}function d(v,_,M){if(_[M]===void 0)return typeof v=="number"||typeof v=="boolean"?_[M]=v:ArrayBuffer.isView(v)?_[M]=v.slice():_[M]=v.clone(),!0;{let w=_[M];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return _[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function p(v){let _=v.uniforms,M=0,w=16;for(let y=0,S=_.length;y<S;y++){let I=Array.isArray(_[y])?_[y]:[_[y]];for(let E=0,F=I.length;E<F;E++){let O=I[E],T=Array.isArray(O.value)?O.value:[O.value],P=Array.isArray(_[y])||Array.isArray(O.value),D=M;for(let A=0,C=T.length;A<C;A++){let U=T[A],B=x(U,P),V=M%w,X=V%B.boundary,J=V+X;M+=X,J!==0&&w-J<B.storage&&(M+=w-J),A===0&&(D=M),M+=B.storage}let R=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new R((M-D)/Float32Array.BYTES_PER_ELEMENT),O.__offset=D}}let b=M%w;return b>0&&(M+=w-b),v.__size=M,v.__cache={},this}function x(v,_){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Oe("WebGLRenderer: Unsupported uniform value type.",v),_===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(v){let _=v.target;_.removeEventListener("dispose",m),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function g(){for(let v in i)s.deleteBuffer(i[v]);i={},r={}}return{bind:o,update:l,dispose:g}}var $_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Yi=null;function Z_(){return Yi===null&&(Yi=new ti($_,16,16,Os,en),Yi.name="DFG_LUT",Yi.minFilter=It,Yi.magFilter=It,Yi.wrapS=Dn,Yi.wrapT=Dn,Yi.generateMipmaps=!1,Yi.needsUpdate=!0),Yi}var Yc=class{constructor(e={}){let{canvas:t=om(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Gn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=d,m=new Set([cc,lc,oc]),g=new Set([Gn,$n,sa,ur,sc,rc]),v=new Uint32Array(4),_=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,b=null,y=[],S=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,F=!1,O=null,T=null,P=null,D=null;this._outputColorSpace=bt;let R=0,A=0,C=null,U=-1,B=null,V=new ft,X=new ft,J=null,W=new De(0),K=0,se=t.width,ue=t.height,he=1,Ee=null,me=null,re=new ft(0,0,se,ue),ze=new ft(0,0,se,ue),We=!1,Ue=new Ns,yt=new Vl,je=!1,Et=!1,nt=new Ae,Rt=new k,Mt=new ft,gn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pn=!1;function In(){return C===null?he:1}let q=n;function Jn(N,H){return t.getContext(N,H)}let Gt,Vt,ge,on,Ye,et,z,L,Y,oe,ie,de,xe,te,ne,pe,Re,G,ee,le,fe,_e,Me;try{let N={alpha:!0,depth:i,stencil:r,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",st,!1),t.addEventListener("webglcontextrestored",Fe,!1),t.addEventListener("webglcontextcreationerror",be,!1),q===null){let H="webgl2";if(q=Jn(H,N),q===null)throw Jn(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$e()}catch(N){throw t.removeEventListener("webglcontextlost",st,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",be,!1),Ze("WebGLRenderer: "+N.message),N}function $e(){Gt=new a1(q),Gt.init(),fe=new V_(q,Gt),Vt=new Zy(q,Gt,e,fe),ge=new k_(q,Gt),Vt.reversedDepthBuffer&&u&&ge.buffers.depth.setReversed(!0),T=q.createFramebuffer(),P=q.createFramebuffer(),D=q.createFramebuffer(),on=new c1(q),Ye=new A_,et=new G_(q,Gt,ge,Ye,Vt,fe,on),z=new r1(E),L=new lx(q),_e=new Yy(q,L),Y=new o1(q,L,on,_e),oe=new u1(q,Y,L,_e,on),G=new h1(q,Vt,et),ne=new Ky(Ye),ie=new T_(E,z,Gt,Vt,_e,ne),de=new X_(E,Ye),xe=new R_,te=new D_(Gt),Re=new Xy(E,z,ge,oe,p,a),pe=new z_(E,oe,Vt),Me=new Y_(q,on,Vt,ge),ee=new $y(q,Gt,on),le=new l1(q,Gt,on),on.programs=ie.programs,E.capabilities=Vt,E.extensions=Gt,E.properties=Ye,E.renderLists=xe,E.shadowMap=pe,E.state=ge,E.info=on}x!==Gn&&(I=new d1(x,t.width,t.height,l,i,r));let ce=new _f(E,q);this.xr=ce,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let N=Gt.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=Gt.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(N){N===void 0||N===he||(he=N,this.setSize(se,ue,!1))},this.getSize=function(N){return N.set(se,ue)},this.setSize=function(N,H,j=!0){if(ce.isPresenting){Oe("WebGLRenderer: Can't change size while VR device is presenting.");return}se=N,ue=H,t.width=Math.floor(N*he),t.height=Math.floor(H*he),j===!0&&(t.style.width=N+"px",t.style.height=H+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,N,H)},this.getDrawingBufferSize=function(N){return N.set(se*he,ue*he).floor()},this.setDrawingBufferSize=function(N,H,j){se=N,ue=H,he=j,t.width=Math.floor(N*j),t.height=Math.floor(H*j),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,N,H)},this.setEffects=function(N){if(x===Gn){Ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(N){for(let H=0;H<N.length;H++)if(N[H].isOutputPass===!0){Oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(N||[])},this.getCurrentViewport=function(N){return N.copy(V)},this.getViewport=function(N){return N.copy(re)},this.setViewport=function(N,H,j,$){N.isVector4?re.set(N.x,N.y,N.z,N.w):re.set(N,H,j,$),ge.viewport(V.copy(re).multiplyScalar(In()).round())},this.getScissor=function(N){return N.copy(ze)},this.setScissor=function(N,H,j,$){N.isVector4?ze.set(N.x,N.y,N.z,N.w):ze.set(N,H,j,$),ge.scissor(X.copy(ze).multiplyScalar(In()).round())},this.getScissorTest=function(){return We},this.setScissorTest=function(N){ge.setScissorTest(We=N)},this.setOpaqueSort=function(N){Ee=N},this.setTransparentSort=function(N){me=N},this.getClearColor=function(N){return N.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(N=!0,H=!0,j=!0){let $=0;if(N){let Z=!1;if(C!==null){let ve=C.texture.format;Z=m.has(ve)}if(Z){let ve=C.texture.type,Ie=g.has(ve),ye=Re.getClearColor(),Se=Re.getClearAlpha(),Ve=ye.r,Je=ye.g,gt=ye.b;Ie?(v[0]=Ve,v[1]=Je,v[2]=gt,v[3]=Se,q.clearBufferuiv(q.COLOR,0,v)):(_[0]=Ve,_[1]=Je,_[2]=gt,_[3]=Se,q.clearBufferiv(q.COLOR,0,_))}else $|=q.COLOR_BUFFER_BIT}H&&($|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&($|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&q.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(N){N.setRenderer(this),O=N},this.dispose=function(){t.removeEventListener("webglcontextlost",st,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",be,!1),I!==null&&I.dispose(),Re.dispose(),xe.dispose(),te.dispose(),et.dispose(),Ye.dispose(),z.dispose(),oe.dispose(),Y.dispose(),_e.dispose(),Me.dispose(),ie.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",Id),ce.removeEventListener("sessionend",Ld),qs.stop()};function st(N){N.preventDefault(),Ga("WebGLRenderer: Context Lost."),F=!0}function Fe(){Ga("WebGLRenderer: Context Restored."),F=!1;let N=on.autoReset,H=pe.enabled,j=pe.autoUpdate,$=pe.needsUpdate,Z=pe.type;$e(),on.autoReset=N,pe.enabled=H,pe.autoUpdate=j,pe.needsUpdate=$,pe.type=Z}function be(N){Ze("WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function ot(N){let H=N.target;H.removeEventListener("dispose",ot),tn(H)}function tn(N){ui(N),Ye.remove(N)}function ui(N){let H=Ye.get(N).programs;H!==void 0&&(H.forEach(function(j){ie.releaseProgram(j)}),(N.isShaderMaterial||N.isNodeMaterial)&&ie.releaseShaderCache(N))}this.renderBufferDirect=function(N,H,j,$,Z,ve){H===null&&(H=gn);let Ie=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,ye=j0(N,H,j,$,Z);ge.setMaterial($,Ie);let Se=j.index,Ve=1;if($.wireframe===!0){if(Se=Y.getWireframeAttribute(j),Se===void 0)return;Ve=2}let Je=j.drawRange,gt=j.attributes.position,Ne=Je.start*Ve,mt=(Je.start+Je.count)*Ve;ve!==null&&(Ne=Math.max(Ne,ve.start*Ve),mt=Math.min(mt,(ve.start+ve.count)*Ve)),Se!==null?(Ne=Math.max(Ne,0),mt=Math.min(mt,Se.count)):gt!=null&&(Ne=Math.max(Ne,0),mt=Math.min(mt,gt.count));let Jt=mt-Ne;if(Jt<0||Jt===1/0)return;_e.setup(Z,$,ye,j,Se);let Ut,Ct=ee;if(Se!==null&&(Ut=L.get(Se),Ct=le,Ct.setIndex(Ut)),Z.isMesh)$.wireframe===!0?(ge.setLineWidth($.wireframeLinewidth*In()),Ct.setMode(q.LINES)):Ct.setMode(q.TRIANGLES);else if(Z.isLine){let yn=$.linewidth;yn===void 0&&(yn=1),ge.setLineWidth(yn*In()),Z.isLineSegments?Ct.setMode(q.LINES):Z.isLineLoop?Ct.setMode(q.LINE_LOOP):Ct.setMode(q.LINE_STRIP)}else Z.isPoints?Ct.setMode(q.POINTS):Z.isSprite&&Ct.setMode(q.TRIANGLES);if(Z.isBatchedMesh)if(Gt.get("WEBGL_multi_draw"))Ct.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let yn=Z._multiDrawStarts,Le=Z._multiDrawCounts,Ln=Z._multiDrawCount,_t=Se?L.get(Se).bytesPerElement:1,Xs=Ye.get($).currentProgram.getUniforms();for(let _n=0;_n<Ln;_n++)Xs.setValue(q,"_gl_DrawID",_n),Ct.render(yn[_n]/_t,Le[_n])}else if(Z.isInstancedMesh)Ct.renderInstances(Ne,Jt,Z.count);else if(j.isInstancedBufferGeometry){let yn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Le=Math.min(j.instanceCount,yn);Ct.renderInstances(Ne,Jt,Le)}else Ct.render(Ne,Jt)};function Pd(N,H,j,$){O!==null&&N.isNodeMaterial&&O.setObject($,N),je===!0&&ne.setState(N,j,!1),N.transparent===!0&&N.side===lt&&N.forceSinglePass===!1?(N.side=vn,N.needsUpdate=!0,Ea(N,H,$),N.side=Hi,N.needsUpdate=!0,Ea(N,H,$),N.side=lt):Ea(N,H,$)}this.compile=function(N,H,j=null){j===null&&(j=N),O!==null&&O.renderStart(N,H,j),b=te.get(j),b.init(H),S.push(b),j.traverseVisible(function(Z){Z.isLight&&Z.layers.test(H.layers)&&(b.pushLight(Z),Z.castShadow&&b.pushShadow(Z))}),N!==j&&N.traverseVisible(function(Z){Z.isLight&&Z.layers.test(H.layers)&&(b.pushLight(Z),Z.castShadow&&b.pushShadow(Z))}),b.setupLights(),O!==null&&O.updateLights(b.state.lightsArray),Et=this.localClippingEnabled,je=ne.init(this.clippingPlanes,Et),je===!0&&ne.setGlobalState(this.clippingPlanes,H),O!==null&&pe.render(b.state.shadowsArray,j,H);let $=new Set;return N.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let ve=Z.material;if(ve)if(Array.isArray(ve))for(let Ie=0;Ie<ve.length;Ie++){let ye=ve[Ie];Pd(ye,j,H,Z),$.add(ye)}else Pd(ve,j,H,Z),$.add(ve)}),b=S.pop(),O!==null&&O.renderEnd(),$},this.compileAsync=function(N,H,j=null){let $=this.compile(N,H,j);return new Promise(Z=>{function ve(){if($.forEach(function(Ie){let Se=Ye.get(Ie).currentProgram;(Se===void 0||Se.isReady())&&$.delete(Ie)}),$.size===0){Z(N);return}setTimeout(ve,10)}Gt.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let Wh=null;function K0(N){Wh&&Wh(N)}function Id(){qs.stop()}function Ld(){qs.start()}let qs=new Fm;qs.setAnimationLoop(K0),typeof self<"u"&&qs.setContext(self),this.setAnimationLoop=function(N){Wh=N,ce.setAnimationLoop(N),N===null?qs.stop():qs.start()},ce.addEventListener("sessionstart",Id),ce.addEventListener("sessionend",Ld),this.render=function(N,H){if(H!==void 0&&H.isCamera!==!0){Ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;O!==null&&O.renderStart(N,H);let j=ce.enabled===!0&&ce.isPresenting===!0,$=I!==null&&(C===null||j)&&I.begin(E,C);if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(H),H=ce.getCamera()),N.isScene===!0&&N.onBeforeRender(E,N,H,C),b=te.get(N,S.length),b.init(H),b.state.textureUnits=et.getTextureUnits(),S.push(b),nt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?yt.setFromArrayCamera(H):Ue.setFromProjectionMatrix(nt,Qn,H.reversedDepth),Et=this.localClippingEnabled,je=ne.init(this.clippingPlanes,Et),w=xe.get(N,y.length),w.init(),y.push(w),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){let Ie=E.xr.getDepthSensingMesh();Ie!==null&&qh(Ie,H,-1/0,E.sortObjects)}qh(N,H,0,E.sortObjects),w.finish(),O!==null&&O.updateLights(b.state.lightsArray),E.sortObjects===!0&&w.sort(Ee,me),Pn=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,Pn&&Re.addToRenderList(w,N),this.info.autoReset===!0&&this.info.reset(),je===!0&&ne.beginShadows();let Z=b.state.shadowsArray;if(pe.render(Z,N,H),je===!0&&ne.endShadows(),($&&I.hasRenderPass())===!1){let Ie=w.opaque,ye=w.transmissive;if(b.setupLights(),H.isArrayCamera){let Se=H.cameras;if(ye.length>0)for(let Ve=0,Je=Se.length;Ve<Je;Ve++){let gt=Se[Ve];Dd(Ie,ye,N,gt)}Pn&&Re.render(N);for(let Ve=0,Je=Se.length;Ve<Je;Ve++){let gt=Se[Ve];Nd(w,N,gt,gt.viewport)}}else ye.length>0&&Dd(Ie,ye,N,H),Pn&&Re.render(N),Nd(w,N,H)}C!==null&&A===0&&(et.updateMultisampleRenderTarget(C),et.updateRenderTargetMipmap(C)),$&&I.end(E),N.isScene===!0&&N.onAfterRender(E,N,H),_e.resetDefaultState(),U=-1,B=null,S.pop(),S.length>0?(b=S[S.length-1],et.setTextureUnits(b.state.textureUnits),je===!0&&ne.setGlobalState(E.clippingPlanes,b.state.camera)):b=null,y.pop(),y.length>0?w=y[y.length-1]:w=null,O!==null&&O.renderEnd()};function qh(N,H,j,$){if(N.visible===!1)return;if(N.layers.test(H.layers)){if(N.isGroup)j=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(H);else if(N.isLight)b.pushLight(N),N.castShadow&&b.pushShadow(N);else if(N.isSprite){let Ie=H.isArrayCamera?yt:Ue;if(!N.frustumCulled||N.intersectsFrustum(Ie)){$&&Mt.setFromMatrixPosition(N.matrixWorld).applyMatrix4(nt);let ye=oe.update(N),Se=N.material;Se.visible&&w.push(N,ye,Se,j,Mt.z,null,H)}}else if(N.isMesh||N.isLine||N.isPoints){let Ie=H.isArrayCamera?yt:Ue;if(!N.frustumCulled||N.intersectsFrustum(Ie)){let ye=oe.update(N),Se=N.material;if($&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),Mt.copy(N.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),Mt.copy(ye.boundingSphere.center)),Mt.applyMatrix4(N.matrixWorld).applyMatrix4(nt)),Array.isArray(Se)){let Ve=ye.groups;for(let Je=0,gt=Ve.length;Je<gt;Je++){let Ne=Ve[Je],mt=Se[Ne.materialIndex];mt&&mt.visible&&w.push(N,ye,mt,j,Mt.z,Ne,H)}}else Se.visible&&w.push(N,ye,Se,j,Mt.z,null,H)}}}let ve=N.children;for(let Ie=0,ye=ve.length;Ie<ye;Ie++)qh(ve[Ie],H,j,$)}function Nd(N,H,j,$){let{opaque:Z,transmissive:ve,transparent:Ie}=N;b.setupLightsView(j),je===!0&&ne.setGlobalState(E.clippingPlanes,j),$&&ge.viewport(V.copy($)),Z.length>0&&jo(Z,H,j),ve.length>0&&jo(ve,H,j),Ie.length>0&&jo(Ie,H,j),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function Dd(N,H,j,$){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[$.id]===void 0){let Ne=Gt.has("EXT_color_buffer_half_float")||Gt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[$.id]=new qt(1,1,{generateMipmaps:!0,type:Ne?en:Gn,minFilter:cn,samples:Math.max(4,Vt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ct.workingColorSpace})}let ve=b.state.transmissionRenderTarget[$.id],Ie=$.viewport||V;ve.setSize(Ie.z*E.transmissionResolutionScale,Ie.w*E.transmissionResolutionScale);let ye=E.getRenderTarget(),Se=E.getActiveCubeFace(),Ve=E.getActiveMipmapLevel();E.setRenderTarget(ve),E.getClearColor(W),K=E.getClearAlpha(),K<1&&E.setClearColor(16777215,.5),E.clear(),Pn&&Re.render(j);let Je=E.toneMapping;E.toneMapping=ii;let gt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),b.setupLightsView($),je===!0&&ne.setGlobalState(E.clippingPlanes,$),jo(N,j,$),et.updateMultisampleRenderTarget(ve),et.updateRenderTargetMipmap(ve),Gt.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let mt=0,Jt=H.length;mt<Jt;mt++){let Ut=H[mt],{object:Ct,geometry:yn,material:Le,group:Ln}=Ut;if(Le.side===lt&&Ct.layers.test($.layers)){let _t=Le.side;Le.side=vn,Le.needsUpdate=!0,Ud(Ct,j,$,yn,Le,Ln),Le.side=_t,Le.needsUpdate=!0,Ne=!0}}Ne===!0&&(et.updateMultisampleRenderTarget(ve),et.updateRenderTargetMipmap(ve))}E.setRenderTarget(ye,Se,Ve),E.setClearColor(W,K),gt!==void 0&&($.viewport=gt),E.toneMapping=Je}function jo(N,H,j){let $=H.isScene===!0?H.overrideMaterial:null;for(let Z=0,ve=N.length;Z<ve;Z++){let Ie=N[Z],{object:ye,geometry:Se,group:Ve}=Ie,Je=Ie.material;Je.allowOverride===!0&&$!==null&&(Je=$),ye.layers.test(j.layers)&&Ud(ye,H,j,Se,Je,Ve)}}function Ud(N,H,j,$,Z,ve){O!==null&&Z.isNodeMaterial&&O.setObject(N,Z),N.onBeforeRender(E,H,j,$,Z,ve),N.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),Z.onBeforeRender(E,H,j,$,N,ve),Z.transparent===!0&&Z.side===lt&&Z.forceSinglePass===!1?(Z.side=vn,Z.needsUpdate=!0,E.renderBufferDirect(j,H,$,Z,N,ve),Z.side=Hi,Z.needsUpdate=!0,E.renderBufferDirect(j,H,$,Z,N,ve),Z.side=lt):E.renderBufferDirect(j,H,$,Z,N,ve),N.onAfterRender(E,H,j,$,Z,ve)}function Fd(N){let H=0;for(let j of N)j.texture!==null&&H++;return H}function Ea(N,H,j){H.isScene!==!0&&(H=gn);let $=Ye.get(N),Z=b.state.lights,ve=b.state.shadowsArray,Ie=Z.state.version,ye=ie.getParameters(N,Z.state,ve,H,j,b.state.lightProbeGridArray),Se=ie.getProgramCacheKey(ye),Ve=$.programs;$.environment=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?H.environment:null,$.fog=H.fog;let Je=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap;$.envMap=z.get(N.envMap||$.environment,Je),$.envMapRotation=$.environment!==null&&N.envMap===null?H.environmentRotation:N.envMapRotation,Ve===void 0&&(N.addEventListener("dispose",ot),Ve=new Map,$.programs=Ve,$.programVariants=new Map);let gt=Ve.get(Se);if(gt!==void 0){if($.currentProgram===gt&&$.lightsStateVersion===Ie)return Bd(N,ye),gt}else ye.uniforms=ie.getUniforms(N),O!==null&&N.isNodeMaterial&&O.build(N,j,ye),N.onBeforeCompile(ye,E),gt=ie.acquireProgram(ye,Se),Ve.set(Se,gt),$.uniforms=ye.uniforms;let Ne=$.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(Ne.clippingPlanes=ne.uniform),Bd(N,ye),$.needsLights=eg(N),$.lightsStateVersion=Ie,$.needsLights&&(Ne.ambientLightColor.value=Z.state.ambient,Ne.sunLights.value=Z.state.sun,Ne.sunLightShadows.value=Z.state.sunShadow,Ne.directionalLights.value=Z.state.directional,Ne.directionalLightShadows.value=Z.state.directionalShadow,Ne.spotLights.value=Z.state.spot,Ne.spotLightShadows.value=Z.state.spotShadow,Ne.rectAreaLights.value=Z.state.rectArea,Ne.ltc_1.value=Z.state.rectAreaLTC1,Ne.ltc_2.value=Z.state.rectAreaLTC2,Ne.pointLights.value=Z.state.point,Ne.pointLightShadows.value=Z.state.pointShadow,Ne.hemisphereLights.value=Z.state.hemi,Ne.sunShadowMatrix.value=Z.state.sunShadowMatrix,Ne.sunShadowCascade.value=Z.state.sunShadowCascade,Ne.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ne.spotLightMatrix.value=Z.state.spotLightMatrix,Ne.spotLightMap.value=Z.state.spotLightMap,Ne.pointShadowMatrix.value=Z.state.pointShadowMatrix),$.numLightProbeGrids=Fd(b.state.lightProbeGridArray),$.currentProgram=gt,$.uniformsList=null,gt}function J0(N,H,j,$,Z){let ve=Ye.get(N),Ie=ve.currentProgram.id+","+$+","+Z,ye=ve.programVariants.get(Ie);return ye===void 0?(ye=Ea(N,H,j),ve.programVariants.set(Ie,ye)):(ve.currentProgram=ye,ve.uniformsList=null,ve.outputColorSpace=$,ve.toneMapping=Z),ye}function Od(N){if(N.uniformsList===null){let H=N.currentProgram.getUniforms();N.uniformsList=aa.seqWithValue(H.seq,N.uniforms)}return N.uniformsList}function Bd(N,H){let j=Ye.get(N);j.outputColorSpace=H.outputColorSpace,j.batching=H.batching,j.batchingColor=H.batchingColor,j.instancing=H.instancing,j.instancingColor=H.instancingColor,j.instancingMorph=H.instancingMorph,j.skinning=H.skinning,j.morphTargets=H.morphTargets,j.morphNormals=H.morphNormals,j.morphColors=H.morphColors,j.morphTargetsCount=H.morphTargetsCount,j.numClippingPlanes=H.numClippingPlanes,j.numIntersection=H.numClipIntersection,j.vertexAlphas=H.vertexAlphas,j.vertexTangents=H.vertexTangents,j.toneMapping=H.toneMapping}function j0(N,H,j,$,Z){H.isScene!==!0&&(H=gn),et.resetTextureUnits();let ve=H.fog,Ie=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?H.environment:null,ye=C===null?E.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ct.workingColorSpace,Se=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Ve=z.get($.envMap||Ie,Se),Je=$.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,gt=!!j.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ne=!!j.morphAttributes.position,mt=!!j.morphAttributes.normal,Jt=!!j.morphAttributes.color,Ut=ii;$.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ut=E.toneMapping);let Ct=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,yn=Ct!==void 0?Ct.length:0,Le=Ye.get($),Ln=b.state.lights;if(je===!0&&(Et===!0||N!==B)){let Ot=N===B&&$.id===U;ne.setState($,N,Ot)}let _t=!1,Xs=!1;$.version===Le.__version?Le.needsLights&&Le.lightsStateVersion!==Ln.state.version||Z.isBatchedMesh&&Le.batching===!1||!Z.isBatchedMesh&&Le.batching===!0||Z.isBatchedMesh&&Le.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Le.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Le.instancing===!1||!Z.isInstancedMesh&&Le.instancing===!0||Z.isSkinnedMesh&&Le.skinning===!1||!Z.isSkinnedMesh&&Le.skinning===!0||Z.isInstancedMesh&&Le.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Le.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Le.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Le.instancingMorph===!1&&Z.morphTexture!==null||Le.envMap!==Ve||$.fog===!0&&Le.fog!==ve||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==ne.numPlanes||Le.numIntersection!==ne.numIntersection)||Le.vertexAlphas!==Je||Le.vertexTangents!==gt||Le.morphTargets!==Ne||Le.morphNormals!==mt||Le.morphColors!==Jt||Le.morphTargetsCount!==yn||Le.numLightProbeGrids!==Fd(b.state.lightProbeGridArray)?_t=!0:(Le.outputColorSpace!==ye||Le.toneMapping!==Ut)&&(Xs=!0):(_t=!0,Le.__version=$.version);let _n=Le.currentProgram;(_t===!0||Xs===!0)&&(_n=Xs===!0?J0($,H,Z,ye,Ut):Ea($,H,Z),O&&$.isNodeMaterial&&O.onUpdateProgram($,_n,Le));let Qo=!1,Es=!1,Ys=!1,xt=_n.getUniforms(),pn=Le.uniforms;if(ge.useProgram(_n.program)&&(Qo=!0,Es=!0,Ys=!0),$.id!==U&&(U=$.id,Es=!0),Qo||B!==N){ge.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),xt.setValue(q,"projectionMatrix",N.projectionMatrix),xt.setValue(q,"viewMatrix",N.matrixWorldInverse);let ln=xt.map.cameraPosition;ln!==void 0&&ln.setValue(q,Rt.setFromMatrixPosition(N.matrixWorld)),Vt.logarithmicDepthBuffer&&xt.setValue(q,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&xt.setValue(q,"isOrthographic",N.isOrthographicCamera===!0),B!==N&&(B=N,Es=!0,Ys=!0)}if(Le.needsLights&&(Ln.state.sunShadowMap.length>0&&xt.setValue(q,"sunShadowMap",Ln.state.sunShadowMap,et),Ln.state.directionalShadowMap.length>0&&xt.setValue(q,"directionalShadowMap",Ln.state.directionalShadowMap,et),Ln.state.spotShadowMap.length>0&&xt.setValue(q,"spotShadowMap",Ln.state.spotShadowMap,et),Ln.state.pointShadowMap.length>0&&xt.setValue(q,"pointShadowMap",Ln.state.pointShadowMap,et)),Z.isSkinnedMesh){xt.setOptional(q,Z,"bindMatrix"),xt.setOptional(q,Z,"bindMatrixInverse");let Ot=Z.skeleton;Ot&&(Ot.boneTexture===null&&Ot.computeBoneTexture(),xt.setValue(q,"boneTexture",Ot.boneTexture,et))}Z.isBatchedMesh&&(xt.setOptional(q,Z,"batchingTexture"),xt.setValue(q,"batchingTexture",Z._matricesTexture,et),xt.setOptional(q,Z,"batchingIdTexture"),xt.setValue(q,"batchingIdTexture",Z._indirectTexture,et),xt.setOptional(q,Z,"batchingColorTexture"),Z._colorsTexture!==null&&xt.setValue(q,"batchingColorTexture",Z._colorsTexture,et));let fi=j.morphAttributes;if((fi.position!==void 0||fi.normal!==void 0||fi.color!==void 0)&&G.update(Z,j,_n),(Es||Le.receiveShadow!==Z.receiveShadow)&&(Le.receiveShadow=Z.receiveShadow,xt.setValue(q,"receiveShadow",Z.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&H.environment!==null&&(pn.envMapIntensity.value=H.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=Z_()),Es){if(xt.setValue(q,"toneMappingExposure",E.toneMappingExposure),Le.needsLights&&Q0(pn,Ys),ve&&$.fog===!0&&de.refreshFogUniforms(pn,ve),de.refreshMaterialUniforms(pn,$,he,ue,b.state.transmissionRenderTarget[N.id]),Le.needsLights&&Le.numLightProbeGrids>0){let Ot=M,ln=0;for(let Di of b.state.lightProbeGridArray)Di.texture!==null&&(Ot.textures[ln]=Di.texture,Ot.min[ln]=Di.boundingBox.min,Ot.max[ln]=Di.boundingBox.max,Ot.resolution[ln]=Di.resolution,Ot.intensity[ln]=Di.intensity,ln++);for(let Di in Ot)Ot[Di].length=ln;pn.probesSH.value=Ot.textures,pn.probesMin.value=Ot.min,pn.probesMax.value=Ot.max,pn.probesResolution.value=Ot.resolution,pn.probesIntensity.value=Ot.intensity}aa.upload(q,Od(Le),pn,et)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(aa.upload(q,Od(Le),pn,et),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&xt.setValue(q,"center",Z.center),xt.setValue(q,"modelViewMatrix",Z.modelViewMatrix),xt.setValue(q,"normalMatrix",Z.normalMatrix),xt.setValue(q,"modelMatrix",Z.matrixWorld),$.uniformsGroups!==void 0){let Ot=$.uniformsGroups;for(let ln=0,Di=Ot.length;ln<Di;ln++){let kd=Ot[ln];Me.update(kd,_n),Me.bind(kd,_n)}}return _n}function Q0(N,H){N.ambientLightColor.needsUpdate=H,N.sunLights.needsUpdate=H,N.sunLightShadows.needsUpdate=H,N.directionalLights.needsUpdate=H,N.directionalLightShadows.needsUpdate=H,N.pointLights.needsUpdate=H,N.pointLightShadows.needsUpdate=H,N.spotLights.needsUpdate=H,N.spotLightShadows.needsUpdate=H,N.rectAreaLights.needsUpdate=H,N.hemisphereLights.needsUpdate=H}function eg(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(N,H,j){let $=Ye.get(N);$.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Ye.get(N.texture).__webglTexture=H,Ye.get(N.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:j,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,H){let j=Ye.get(N);j.__webglFramebuffer=H,j.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(N,H=0,j=0){C=N,R=H,A=j;let $=null,Z=!1,ve=!1;if(N){let ye=Ye.get(N);if(ye.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(q.FRAMEBUFFER,ye.__webglFramebuffer),V.copy(N.viewport),X.copy(N.scissor),J=N.scissorTest,ge.viewport(V),ge.scissor(X),ge.setScissorTest(J),U=-1;return}else if(ye.__webglFramebuffer===void 0)et.setupRenderTarget(N);else if(ye.__hasExternalTextures)et.rebindTextures(N,Ye.get(N.texture).__webglTexture,Ye.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let Je=N.depthTexture;if(ye.__boundDepthTexture!==Je){if(Je!==null&&Ye.has(Je)&&(N.width!==Je.image.width||N.height!==Je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");et.setupDepthRenderbuffer(N)}}let Se=N.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(ve=!0);let Ve=Ye.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(Ve[H])?$=Ve[H][j]:$=Ve[H],Z=!0):N.samples>0&&et.useMultisampledRTT(N)===!1?$=Ye.get(N).__webglMultisampledFramebuffer:Array.isArray(Ve)?$=Ve[j]:$=Ve,V.copy(N.viewport),X.copy(N.scissor),J=N.scissorTest}else V.copy(re).multiplyScalar(he).round(),X.copy(ze).multiplyScalar(he).round(),J=We;if(j!==0&&($=T),ge.bindFramebuffer(q.FRAMEBUFFER,$)&&ge.drawBuffers(N,$),ge.viewport(V),ge.scissor(X),ge.setScissorTest(J),Z){let ye=Ye.get(N.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+H,ye.__webglTexture,j)}else if(ve){let ye=H;for(let Se=0;Se<N.textures.length;Se++){let Ve=Ye.get(N.textures[Se]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+Se,Ve.__webglTexture,j,ye)}}else if(N!==null&&j!==0){let ye=Ye.get(N.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,ye.__webglTexture,j)}U=-1};function zd(N){let H=Ye.get(N);return(H.__readFormat!==N.format||H.__readType!==N.type)&&(H.__readFormat=N.format,H.__readType=N.type,H.__formatReadable=Vt.textureFormatReadable(N.format),H.__typeReadable=Vt.textureTypeReadable(N.type)),H}this.readRenderTargetPixels=function(N,H,j,$,Z,ve,Ie,ye=0){if(!(N&&N.isWebGLRenderTarget)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Ye.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ie!==void 0&&(Se=Se[Ie]),Array.isArray(Se)&&(Se=Se[0]),Se){let Ve=ge.getBoundFramebuffer(q.READ_FRAMEBUFFER);ge.bindFramebuffer(q.READ_FRAMEBUFFER,Se);try{let Je=N.textures[ye],gt=Je.format,Ne=Je.type;N.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+ye);let mt=zd(Je);if(mt.__formatReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(mt.__typeReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=N.width-$&&j>=0&&j<=N.height-Z&&q.readPixels(H,j,$,Z,fe.convert(gt),fe.convert(Ne),ve)}finally{ge.bindFramebuffer(q.READ_FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(N,H,j,$,Z,ve,Ie,ye=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Ye.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ie!==void 0&&(Se=Se[Ie]),Array.isArray(Se)&&(Se=Se[0]),Se)if(H>=0&&H<=N.width-$&&j>=0&&j<=N.height-Z){let Ve=ge.getBoundFramebuffer(q.READ_FRAMEBUFFER);ge.bindFramebuffer(q.READ_FRAMEBUFFER,Se);let Je=N.textures[ye],gt=Je.format,Ne=Je.type;N.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+ye);let mt=zd(Je);if(mt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(mt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Jt=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,Jt),q.bufferData(q.PIXEL_PACK_BUFFER,ve.byteLength,q.STREAM_READ),q.readPixels(H,j,$,Z,fe.convert(gt),fe.convert(Ne),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),ge.bindFramebuffer(q.READ_FRAMEBUFFER,Ve);let Ut=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await cm(q,Ut,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,Jt),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,ve),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(Jt),q.deleteSync(Ut),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,H=null,j=0){let $=Math.pow(2,-j),Z=Math.floor(N.image.width*$),ve=Math.floor(N.image.height*$),Ie=H!==null?H.x:0,ye=H!==null?H.y:0;et.setTexture2D(N,0),ge.activeTexture(q.TEXTURE0),q.copyTexSubImage2D(q.TEXTURE_2D,j,0,0,Ie,ye,Z,ve),ge.unbindTexture()},this.copyTextureToTexture=function(N,H,j=null,$=null,Z=0,ve=0){let Ie,ye,Se,Ve,Je,gt,Ne,mt,Jt,Ut=N.isCompressedTexture?N.mipmaps[ve]:N.image;if(j!==null)Ie=j.max.x-j.min.x,ye=j.max.y-j.min.y,Se=j.isBox3?j.max.z-j.min.z:1,Ve=j.min.x,Je=j.min.y,gt=j.isBox3?j.min.z:0;else{let xt=Math.pow(2,-Z);Ie=Math.floor(N.width*xt),ye=Math.floor(N.height*xt),N.isDataArrayTexture?Se=Ut.depth:N.isData3DTexture?Se=Math.floor(Ut.depth*xt):Se=1,Ve=0,Je=0,gt=0}$!==null?(Ne=$.x,mt=$.y,Jt=$.z):(Ne=0,mt=0,Jt=0);let Ct=fe.convert(H.format),yn=fe.convert(H.type),Le;H.isData3DTexture?(et.setTexture3D(H,0),Le=q.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(et.setTexture2DArray(H,0),Le=q.TEXTURE_2D_ARRAY):(et.setTexture2D(H,0),Le=q.TEXTURE_2D),ge.activeTexture(q.TEXTURE0),ge.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,H.flipY),ge.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),ge.pixelStorei(q.UNPACK_ALIGNMENT,H.unpackAlignment);let Ln=ge.getParameter(q.UNPACK_ROW_LENGTH),_t=ge.getParameter(q.UNPACK_IMAGE_HEIGHT),Xs=ge.getParameter(q.UNPACK_SKIP_PIXELS),_n=ge.getParameter(q.UNPACK_SKIP_ROWS),Qo=ge.getParameter(q.UNPACK_SKIP_IMAGES);ge.pixelStorei(q.UNPACK_ROW_LENGTH,Ut.width),ge.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Ut.height),ge.pixelStorei(q.UNPACK_SKIP_PIXELS,Ve),ge.pixelStorei(q.UNPACK_SKIP_ROWS,Je),ge.pixelStorei(q.UNPACK_SKIP_IMAGES,gt);let Es=N.isDataArrayTexture||N.isData3DTexture,Ys=H.isDataArrayTexture||H.isData3DTexture;if(N.isDepthTexture){let xt=Ye.get(N),pn=Ye.get(H),fi=Ye.get(xt.__renderTarget),Ot=Ye.get(pn.__renderTarget);ge.bindFramebuffer(q.READ_FRAMEBUFFER,fi.__webglFramebuffer),ge.bindFramebuffer(q.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let ln=0;ln<Se;ln++)Es&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ye.get(N).__webglTexture,Z,gt+ln),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ye.get(H).__webglTexture,ve,Jt+ln)),q.blitFramebuffer(Ve,Je,Ve+Ie,Je+ye,Ne,mt,Ne+Ie,mt+ye,q.DEPTH_BUFFER_BIT,q.NEAREST);ge.bindFramebuffer(q.READ_FRAMEBUFFER,null),ge.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(Z!==0||N.isRenderTargetTexture||Ye.has(N)){let xt=Ye.get(N),pn=Ye.get(H);ge.bindFramebuffer(q.READ_FRAMEBUFFER,P),ge.bindFramebuffer(q.DRAW_FRAMEBUFFER,D);for(let fi=0;fi<Se;fi++)Es?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,xt.__webglTexture,Z,gt+fi):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,xt.__webglTexture,Z),Ys?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,pn.__webglTexture,ve,Jt+fi):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,pn.__webglTexture,ve),Z!==0?q.blitFramebuffer(Ve,Je,Ve+Ie,Je+ye,Ne,mt,Ne+Ie,mt+ye,q.COLOR_BUFFER_BIT,q.NEAREST):Ys?q.copyTexSubImage3D(Le,ve,Ne,mt,Jt+fi,Ve,Je,Ie,ye):q.copyTexSubImage2D(Le,ve,Ne,mt,Ve,Je,Ie,ye);ge.bindFramebuffer(q.READ_FRAMEBUFFER,null),ge.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Ys?N.isDataTexture||N.isData3DTexture?q.texSubImage3D(Le,ve,Ne,mt,Jt,Ie,ye,Se,Ct,yn,Ut.data):H.isCompressedArrayTexture?q.compressedTexSubImage3D(Le,ve,Ne,mt,Jt,Ut.width,Ut.height,Se,Ct,Ut.data):q.texSubImage3D(Le,ve,Ne,mt,Jt,Ie,ye,Se,Ct,yn,Ut):N.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,ve,Ne,mt,Ie,ye,Ct,yn,Ut.data):N.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,ve,Ne,mt,Ut.width,Ut.height,Ct,Ut.data):q.texSubImage2D(q.TEXTURE_2D,ve,Ne,mt,Ie,ye,Ct,yn,Ut);ge.pixelStorei(q.UNPACK_ROW_LENGTH,Ln),ge.pixelStorei(q.UNPACK_IMAGE_HEIGHT,_t),ge.pixelStorei(q.UNPACK_SKIP_PIXELS,Xs),ge.pixelStorei(q.UNPACK_SKIP_ROWS,_n),ge.pixelStorei(q.UNPACK_SKIP_IMAGES,Qo),ve===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&q.generateMipmap(Le),ge.unbindTexture()},this.initRenderTarget=function(N){Ye.get(N).__webglFramebuffer===void 0&&et.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?et.setTextureCube(N,0):N.isData3DTexture?et.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?et.setTexture2DArray(N,0):et.setTexture2D(N,0),ge.unbindTexture()},this.resetState=function(){R=0,A=0,C=null,ge.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};function Nt(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},l=s[0].morphTargetsRelative,a=new rt;a.morphTargetsRelative=l;let c=0;for(let h=0;h<s.length;++h){let f=s[h],u=0,d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(l!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(f.morphAttributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;a.addGroup(c,p,h),c+=p}}if(t){let h=0,f=[];for(let u=0;u<s.length;++u){let d=s[u].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+h);h+=s[u].attributes.position.count}a.setIndex(f)}for(let h in r){let f=Ym(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;a.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){a.morphAttributes=a.morphAttributes||{},a.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][u]);let p=Ym(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;a.morphAttributes[h].push(p)}}}return a}function Ym(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?mn:h.gpuType;if(i===-1&&(i=f),i!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),l=new qe(o,t,n),a=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let f=a/t;for(let u=0,d=h.count;u<d;u++)for(let p=0;p<t;p++){let x=h.getComponent(u,p);l.setComponent(u+f,p,x)}}else o.set(h.array,a);a+=h.count*t}return i!==void 0&&(l.gpuType=i),l}var K_=new Float64Array(1),qS=new Int32Array(K_.buffer);function Mf(s,e){if(e===Ku)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===ra||e===yo){let t=s.getIndex();if(t===null){let r=[],o=s.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)r.push(l);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===ra)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function $m(s){let e=new Map,t=new Map,n=s.clone();return Zm(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,o=e.get(i),l=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=l.map(function(a){return t.get(a)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Zm(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)Zm(s.children[n],e.children[n],t)}var Kc=class extends Vi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Rf(t)}),this.register(function(t){return new Cf(t)}),this.register(function(t){return new Pf(t)}),this.register(function(t){return new zf(t)}),this.register(function(t){return new kf(t)}),this.register(function(t){return new Gf(t)}),this.register(function(t){return new Lf(t)}),this.register(function(t){return new Nf(t)}),this.register(function(t){return new Df(t)}),this.register(function(t){return new Uf(t)}),this.register(function(t){return new Ef(t)}),this.register(function(t){return new Ff(t)}),this.register(function(t){return new If(t)}),this.register(function(t){return new Bf(t)}),this.register(function(t){return new Of(t)}),this.register(function(t){return new Tf(t)}),this.register(function(t){return new Jc(t,dt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Jc(t,dt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Vf(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=gs.extractUrlBase(e);o=gs.resolveURL(c,this.path)}else o=gs.extractUrlBase(e);this.manager.itemStart(e);let l=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},a=new Kr(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},l)}catch(h){l(h)}},n,l)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},l={},a=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(a.decode(new Uint8Array(e,0,4))===e0){try{o[dt.KHR_BINARY_GLTF]=new Hf(e)}catch(f){i&&i(f);return}r=JSON.parse(o[dt.KHR_BINARY_GLTF].content)}else r=JSON.parse(a.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Kf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let f=this.pluginCallbacks[h](c);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),l[f.name]=f,o[f.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let f=r.extensionsUsed[h],u=r.extensionsRequired||[];switch(f){case dt.KHR_MATERIALS_UNLIT:o[f]=new Af;break;case dt.KHR_DRACO_MESH_COMPRESSION:o[f]=new Wf(r,this.dracoLoader);break;case dt.KHR_TEXTURE_TRANSFORM:o[f]=new qf;break;case dt.KHR_MESH_QUANTIZATION:o[f]=new Xf;break;default:u.indexOf(f)>=0&&l[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}c.setExtensions(o),c.setPlugins(l),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function J_(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function $t(s,e,t){let n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var dt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Tf=class{constructor(e){this.parser=e,this.name=dt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,a=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new De(16777215);a.color!==void 0&&h.setRGB(a.color[0],a.color[1],a.color[2],Un);let f=a.range!==void 0?a.range:0;switch(a.type){case"directional":c=new rr(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ao(h),c.distance=f;break;case"spot":c=new ro(h),c.distance=f,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle!==void 0?a.spot.innerConeAngle:0,a.spot.outerConeAngle=a.spot.outerConeAngle!==void 0?a.spot.outerConeAngle:Math.PI/4,c.angle=a.spot.outerConeAngle,c.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+a.type)}return c.position.set(0,0,0),Zi(c,a),a.intensity!==void 0&&(c.intensity=a.intensity),c.name=t.createUniqueName(a.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],l=(r.extensions&&r.extensions[this.name]||{}).light;return l===void 0?null:this._loadLight(l).then(function(a){return n._getNodeRef(t.cache,l,a)})}},Af=class{constructor(){this.name=dt.KHR_MATERIALS_UNLIT}getMaterialType(){return ki}extendParams(e,t,n){let i=[];e.color=new De(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Un),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,bt))}return Promise.all(i)}},Ef=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Rf=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Lt:null}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ge(r,r)}return Promise.all(i)}},Cf=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Lt:null}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},Pf=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Lt:null}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},If=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Lt:null}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},Lf=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SHEEN}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Lt:null}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new De(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Un)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,bt)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},Nf=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Lt:null}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},Df=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_VOLUME}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Lt:null}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new De().setRGB(r[0],r[1],r[2],Un),Promise.all(i)}},Uf=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IOR}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Lt:null}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Ff=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Lt:null}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new De().setRGB(r[0],r[1],r[2],Un),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,bt)),Promise.all(i)}},Of=class{constructor(e){this.parser=e,this.name=dt.EXT_MATERIALS_BUMP}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Lt:null}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},Bf=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Lt:null}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},zf=class{constructor(e){this.parser=e,this.name=dt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},kf=class{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],l=i.images[o.source],a=n.textureLoader;if(l.uri){let c=n.options.manager.getHandler(l.uri);c!==null&&(a=c)}return n.loadTextureImage(e,o.source,a)}},Gf=class{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],l=i.images[o.source],a=n.textureLoader;if(l.uri){let c=n.options.manager.getHandler(l.uri);c!==null&&(a=c)}return n.loadTextureImage(e,o.source,a)}},Jc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(l){let a=i.byteOffset||0,c=i.byteLength||0,h=i.count,f=i.byteStride,u=new Uint8Array(l,a,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,f,u,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*f);return o.decodeGltfBuffer(new Uint8Array(d),h,f,u,i.mode,i.filter),d})})}else return null}},Vf=class{constructor(e){this.name=dt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==ri.TRIANGLES&&c.mode!==ri.TRIANGLE_STRIP&&c.mode!==ri.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,l=[],a={};for(let c in o)l.push(this.parser.getDependency("accessor",o[c]).then(h=>(a[c]=h,a[c])));return l.length<1?null:(l.push(this.parser.createNodeMesh(e)),Promise.all(l).then(c=>{let h=c.pop(),f=h.isGroup?h.children:[h],u=c[0].count,d=[];for(let p of f){let x=new Ae,m=new k,g=new ut,v=new k(1,1,1),_=new _i(p.geometry,p.material,u);for(let w=0;w<u;w++)a.TRANSLATION&&m.fromBufferAttribute(a.TRANSLATION,w),a.ROTATION&&g.fromBufferAttribute(a.ROTATION,w),a.SCALE&&v.fromBufferAttribute(a.SCALE,w),_.setMatrixAt(w,x.compose(m,g,v));let M=null;for(let w in a)if(w==="_COLOR_0"){let b=a[w];_.instanceColor=new Ht(b.array,b.itemSize,b.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(M===null){let y=_.geometry;M=new rt,M.name=y.name;for(let S in y.attributes)M.setAttribute(S,y.attributes[S]);for(let S in y.morphAttributes)M.morphAttributes[S]=y.morphAttributes[S];y.index!==null&&M.setIndex(y.index),M.morphTargetsRelative=y.morphTargetsRelative;for(let S of y.groups)M.addGroup(S.start,S.count,S.materialIndex);y.boundingBox!==null&&(M.boundingBox=y.boundingBox.clone()),y.boundingSphere!==null&&(M.boundingSphere=y.boundingSphere.clone()),M.drawRange.start=y.drawRange.start,M.drawRange.count=y.drawRange.count,M.userData=Object.assign({},y.userData),_.geometry=M}let b=a[w];M.setAttribute(w,new Ht(b.array,b.itemSize,b.normalized))}Xt.prototype.copy.call(_,p),this.parser.assignFinalMaterial(_),d.push(_)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},e0="glTF",So=12,Km={JSON:1313821514,BIN:5130562},Hf=class{constructor(e){this.name=dt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,So),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==e0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-So,r=new DataView(e,So),o=0;for(;o<i;){let l=r.getUint32(o,!0);o+=4;let a=r.getUint32(o,!0);if(o+=4,a===Km.JSON){let c=new Uint8Array(e,So+o,l);this.content=n.decode(c)}else if(a===Km.BIN){let c=So+o;this.body=e.slice(c,c+l)}o+=l}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Wf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=dt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,l={},a={},c={};for(let h in o){let f=$f[h]||h.toLowerCase();l[f]=o[h]}for(let h in e.attributes){let f=$f[h]||h.toLowerCase();if(o[h]!==void 0){let u=n.accessors[e.attributes[h]],d=ha[u.componentType];c[f]=d.name,a[f]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(f,u){i.decodeDracoFile(h,function(d){for(let p in d.attributes){let x=d.attributes[p],m=a[p];m!==void 0&&(x.normalized=m)}f(d)},l,c,Un,u)})})}},qf=class{constructor(){this.name=dt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Xf=class{constructor(){this.name=dt.KHR_MESH_QUANTIZATION}},jc=class extends Gi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=l*2,c=l*3,h=i-t,f=(n-t)/h,u=f*f,d=u*f,p=e*c,x=p-c,m=-2*d+3*u,g=d-u,v=1-m,_=g-u+f;for(let M=0;M!==l;M++){let w=o[x+M+l],b=o[x+M+a]*h,y=o[p+M+l],S=o[p+M]*h;r[M]=v*w+_*b+m*y+g*S}return r}},j_=new ut,Yf=class extends jc{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return j_.fromArray(r).normalize().toArray(r),r}},ri={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ha={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Jm={9728:Ft,9729:It,9984:ia,9985:nc,9986:uo,9987:cn},jm={33071:Dn,33648:zr,10497:vi},bf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},$f={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Bs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Q_={CUBICSPLINE:void 0,LINEAR:er,STEP:Qs},wf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function eM(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Xe({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Hi})),s.DefaultMaterial}function dr(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Zi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function tM(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let f=e[c];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(i=!0),f.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],l=[],a=[];for(let c=0,h=e.length;c<h;c++){let f=e[c];if(n){let u=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):s.attributes.position;o.push(u)}if(i){let u=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):s.attributes.normal;l.push(u)}if(r){let u=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):s.attributes.color;a.push(u)}}return Promise.all([Promise.all(o),Promise.all(l),Promise.all(a)]).then(function(c){let h=c[0],f=c[1],u=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=f),r&&(s.morphAttributes.color=u),s.morphTargetsRelative=!0,s})}function nM(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function iM(s){let e,t=s.extensions&&s.extensions[dt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Sf(t.attributes):e=s.indices+":"+Sf(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Sf(s.targets[n]);return e}function Sf(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Zf(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function sM(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var rM=new Ae,Kf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new J_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let l=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(l)===!0;let a=l.match(/Version\/(\d+)/);i=n&&a?parseInt(a[1],10):-1,r=l.indexOf("Firefox")>-1,o=r?l.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?(this.textureLoader=new io(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new oo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Kr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let l={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return dr(r,l,i),Zi(l,i),Promise.all(n._invokeAll(function(a){return a.afterRoot&&a.afterRoot(l)})).then(function(){for(let a of l.scenes)a.updateMatrixWorld();e(l)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let l=0,a=o.length;l<a;l++)e[o[l]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,l)=>{let a=this.associations.get(o);a!=null&&this.associations.set(l,a);for(let[c,h]of o.children.entries())r(h,l.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[dt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(gs.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=bf[i.type],l=ha[i.componentType],a=i.normalized===!0,c=new l(i.count*o);return Promise.resolve(new qe(c,o,a))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let l=o[0],a=bf[i.type],c=ha[i.componentType],h=c.BYTES_PER_ELEMENT,f=h*a,u=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0,x,m;if(d&&d!==f){let g=Math.floor(u/d),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+g+":"+i.count,_=t.cache.get(v);_||(x=new c(l,g*d,i.count*d/h),_=new yi(x,d/h),t.cache.add(v,_)),m=new Yn(_,a,u%d/h,p)}else l===null?x=new c(i.count*a):x=new c(l,u,i.count*a),m=new qe(x,a,p);if(i.sparse!==void 0){let g=bf.SCALAR,v=ha[i.sparse.indices.componentType],_=i.sparse.indices.byteOffset||0,M=i.sparse.values.byteOffset||0,w=new v(o[1],_,i.sparse.count*g),b=new c(o[2],M,i.sparse.count*a);l!==null&&(m=new qe(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let y=0,S=w.length;y<S;y++){let I=w[y];if(m.setX(I,b[y*a]),a>=2&&m.setY(I,b[y*a+1]),a>=3&&m.setZ(I,b[y*a+2]),a>=4&&m.setW(I,b[y*a+3]),a>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],l=this.textureLoader;if(o.uri){let a=n.manager.getHandler(o.uri);a!==null&&(l=a)}return this.loadTextureImage(e,r,l)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],l=r.images[t],a=(l.uri||l.bufferView)+":"+o.sampler;if(this.textureCache[a])return this.textureCache[a];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||l.name||"",h.name===""&&typeof l.uri=="string"&&l.uri.startsWith("data:image/")===!1&&(h.name=l.uri);let u=(r.samplers||{})[o.sampler]||{};return h.magFilter=Jm[u.magFilter]||It,h.minFilter=Jm[u.minFilter]||cn,h.wrapS=jm[u.wrapS]||vi,h.wrapT=jm[u.wrapT]||vi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Ft&&h.minFilter!==It,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[a]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=i.images[e],l=self.URL||self.webkitURL,a=o.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)h=n.getDependency("bufferView",o.bufferView).then(function(u){return new Promise(function(d,p){t.parse(u,d,p)})});else{if(o.bufferView!==void 0)a=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:o.mimeType});return a=l.createObjectURL(d),a});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(a).then(function(u){return new Promise(function(d,p){let x=d;t.isImageBitmapLoader===!0&&(x=function(m){let g=new Qt(m);g.needsUpdate=!0,d(g)}),t.load(gs.resolveURL(u,r.path),x,void 0,p)})})}let f=h.then(function(u){return c===!0&&l.revokeObjectURL(a),Zi(u,o),u.userData.mimeType=o.mimeType||sM(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",a),u});return this.sourceCache[e]=f,f}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[dt.KHR_TEXTURE_TRANSFORM]){let l=n.extensions!==void 0?n.extensions[dt.KHR_TEXTURE_TRANSFORM]:void 0;if(l){let a=r.associations.get(o);o=r.extensions[dt.KHR_TEXTURE_TRANSFORM].extendTexture(o,l),r.associations.set(o,a)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let l="PointsMaterial:"+n.uuid,a=this.cache.get(l);a||(a=new Zr,zn.prototype.copy.call(a,n),a.color.copy(n.color),a.map=n.map,a.sizeAttenuation=!1,this.cache.add(l,a)),n=a}else if(e.isLine){let l="LineBasicMaterial:"+n.uuid,a=this.cache.get(l);a||(a=new $r,zn.prototype.copy.call(a,n),a.color.copy(n.color),a.map=n.map,this.cache.add(l,a)),n=a}if(i||r||o){let l="ClonedMaterial:"+n.uuid+":";i&&(l+="derivative-tangents:"),r&&(l+="vertex-colors:"),o&&(l+="flat-shading:");let a=this.cache.get(l);a||(a=n.clone(),r&&(a.vertexColors=!0),o&&(a.flatShading=!0),i&&(a.normalScale&&(a.normalScale.y*=-1),a.clearcoatNormalScale&&(a.clearcoatNormalScale.y*=-1)),this.cache.add(l,a),this.associations.set(a,this.associations.get(n))),n=a}e.material=n}getMaterialType(){return Xe}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,l={},a=r.extensions||{},c=[];if(a[dt.KHR_MATERIALS_UNLIT]){let f=i[dt.KHR_MATERIALS_UNLIT];o=f.getMaterialType(),c.push(f.extendParams(l,r,t))}else{let f=r.pbrMetallicRoughness||{};if(l.color=new De(1,1,1),l.opacity=1,Array.isArray(f.baseColorFactor)){let u=f.baseColorFactor;l.color.setRGB(u[0],u[1],u[2],Un),l.opacity=u[3]}f.baseColorTexture!==void 0&&c.push(t.assignTexture(l,"map",f.baseColorTexture,bt)),l.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,l.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(l,"metalnessMap",f.metallicRoughnessTexture)),c.push(t.assignTexture(l,"roughnessMap",f.metallicRoughnessTexture))),o=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,l)})))}r.doubleSided===!0&&(l.side=lt);let h=r.alphaMode||wf.OPAQUE;if(h===wf.BLEND?(l.transparent=!0,l.depthWrite=!1):(l.transparent=!1,h===wf.MASK&&(l.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==ki&&(c.push(t.assignTexture(l,"normalMap",r.normalTexture)),l.normalScale=new Ge(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;l.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&o!==ki&&(c.push(t.assignTexture(l,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(l.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==ki){let f=r.emissiveFactor;l.emissive=new De().setRGB(f[0],f[1],f[2],Un)}return r.emissiveTexture!==void 0&&o!==ki&&c.push(t.assignTexture(l,"emissiveMap",r.emissiveTexture,bt)),Promise.all(c).then(function(){let f=new o(l);return r.name&&(f.name=r.name),Zi(f,r),t.associations.set(f,{materials:e}),r.extensions&&dr(i,f,r),f})}createUniqueName(e){let t=Pt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(l){return n[dt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(l,t).then(function(a){return Qm(a,l,t)})}let o=[];for(let l=0,a=e.length;l<a;l++){let c=e[l],h=iM(c),f=i[h];if(f)o.push(f.promise);else{let u;c.extensions&&c.extensions[dt.KHR_DRACO_MESH_COMPRESSION]?u=r(c):u=Qm(new rt,c,t),c.mode===ri.TRIANGLE_STRIP?u=u.then(d=>Mf(d,yo)):c.mode===ri.TRIANGLE_FAN&&(u=u.then(d=>Mf(d,ra))),i[h]={primitive:c,promise:u},o.push(u)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,l=[];for(let a=0,c=o.length;a<c;a++){let h=o[a].material===void 0?eM(this.cache):this.getDependency("material",o[a].material);l.push(h)}return l.push(t.loadGeometries(o)),Promise.all(l).then(async function(a){let c=a.slice(0,a.length-1),h=a[a.length-1],f=[];for(let d=0,p=h.length;d<p;d++){let x=h[d],m=o[d],g,v=c[d];if(m.mode===ri.TRIANGLES||m.mode===ri.TRIANGLE_STRIP||m.mode===ri.TRIANGLE_FAN||m.mode===void 0){let _=r.isSkinnedMesh===!0,M=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");_&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=_&&M?new qa(x,v):new tt(x,v),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===ri.LINES)g=new Ya(x,v);else if(m.mode===ri.LINE_STRIP)g=new sr(x,v);else if(m.mode===ri.LINE_LOOP)g=new $a(x,v);else if(m.mode===ri.POINTS)g=new Za(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&nM(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),Zi(g,r),m.extensions&&dr(i,g,m),t.assignFinalMaterial(g),f.push(g)}for(let d=0,p=f.length;d<p;d++)t.associations.set(f[d],{meshes:e,primitives:d});if(f.length===1)return r.extensions&&dr(i,f[0],r),f[0];let u=new Wt;r.extensions&&dr(i,u,r),t.associations.set(u,{meshes:e});for(let d=0,p=f.length;d<p;d++)u.add(f[d]);return u})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new jt(Vc.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Si(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Zi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,l=[],a=[];for(let c=0,h=o.length;c<h;c++){let f=o[c];if(f){l.push(f);let u=new Ae;r!==null&&u.fromArray(r.array,c*16),a.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Xa(l,a)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],l=[],a=[],c=[],h=[];for(let f=0,u=i.channels.length;f<u;f++){let d=i.channels[f],p=i.samplers[d.sampler],x=d.target,m=x.node,g=i.parameters!==void 0?i.parameters[p.input]:p.input,v=i.parameters!==void 0?i.parameters[p.output]:p.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),l.push(this.getDependency("accessor",g)),a.push(this.getDependency("accessor",v)),c.push(p),h.push(x))}return Promise.all([Promise.all(o),Promise.all(l),Promise.all(a),Promise.all(c),Promise.all(h)]).then(function(f){let u=f[0],d=f[1],p=f[2],x=f[3],m=f[4],g=[];for(let _=0,M=u.length;_<M;_++){let w=u[_],b=d[_],y=p[_],S=x[_],I=m[_];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let E=n._createAnimationTracks(w,b,y,S,I);if(E)for(let F=0;F<E.length;F++)g.push(E[F])}let v=new no(r,void 0,g);return Zi(v,i),v})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(l){if(l.isMesh)for(let a=0,c=i.weights.length;a<c;a++)l.morphTargetInfluences[a]=i.weights[a]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],l=i.children||[];for(let c=0,h=l.length;c<h;c++)o.push(n.getDependency("node",l[c]));let a=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),a]).then(function(c){let h=c[0],f=c[1],u=c[2];u!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(u,rM)});for(let d=0,p=f.length;d<p;d++)h.add(f[d]);if(h.userData.pivot!==void 0&&f.length>0){let d=h.userData.pivot,p=f[0];h.pivot=new k().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",l=[],a=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return a&&l.push(a),r.camera!==void 0&&l.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){l.push(c)}),this.nodeCache[e]=Promise.all(l).then(function(c){let h;if(r.isBone===!0?h=new Yr:c.length>1?h=new Wt:c.length===1?h=c[0]:h=new Xt,h!==c[0])for(let f=0,u=c.length;f<u;f++)h.add(c[f]);if(r.name&&(h.userData.name=r.name,h.name=o),Zi(h,r),r.extensions&&dr(n,h,r),r.matrix!==void 0){let f=new Ae;f.fromArray(r.matrix),h.applyMatrix4(f)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let f=i.associations.get(h);i.associations.set(h,{...f})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Wt;n.name&&(r.name=i.createUniqueName(n.name)),Zi(r,n),n.extensions&&dr(t,r,n);let o=n.nodes||[],l=[];for(let a=0,c=o.length;a<c;a++)l.push(i.getDependency("node",o[a]));return Promise.all(l).then(function(a){for(let h=0,f=a.length;h<f;h++){let u=a[h];u.parent!==null?r.add($m(u)):r.add(u)}let c=h=>{let f=new Map;for(let[u,d]of i.associations)(u instanceof zn||u instanceof Qt)&&f.set(u,d);return h.traverse(u=>{let d=i.associations.get(u);d!=null&&f.set(u,d)}),f};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],l=e.name?e.name:e.uuid,a=[];function c(d){d.morphTargetInfluences&&a.push(d.name?d.name:d.uuid)}Bs[r.path]===Bs.weights?(c(e),e.isGroup&&e.children.forEach(c)):a.push(l);let h;switch(Bs[r.path]){case Bs.weights:h=ds;break;case Bs.rotation:h=ps;break;case Bs.translation:case Bs.scale:h=Us;break;default:n.itemSize===1?h=ds:h=Us;break}let f=i.interpolation!==void 0?Q_[i.interpolation]:er,u=this._getArrayFromAccessor(n);for(let d=0,p=a.length;d<p;d++){let x=new h(a[d]+"."+Bs[r.path],t.array,u,f);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Zf(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof ps?Yf:jc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function aM(s,e,t){let n=e.attributes,i=new Xn;if(n.POSITION!==void 0){let l=t.json.accessors[n.POSITION],a=l.min,c=l.max;if(a!==void 0&&c!==void 0){if(i.set(new k(a[0],a[1],a[2]),new k(c[0],c[1],c[2])),l.normalized){let h=Zf(ha[l.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let l=new k,a=new k;for(let c=0,h=r.length;c<h;c++){let f=r[c];if(f.POSITION!==void 0){let u=t.json.accessors[f.POSITION],d=u.min,p=u.max;if(d!==void 0&&p!==void 0){if(a.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),a.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),a.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),u.normalized){let x=Zf(ha[u.componentType]);a.multiplyScalar(x)}l.max(a)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(l)}s.boundingBox=i;let o=new Bn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Qm(s,e,t){let n=e.attributes,i=[];function r(o,l){return t.getDependency("accessor",o).then(function(a){s.setAttribute(l,a)})}for(let o in n){let l=$f[o]||o.toLowerCase();l in s.attributes||i.push(r(n[o],l))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(l){s.setIndex(l)});i.push(o)}return ct.workingColorSpace!==Un&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ct.workingColorSpace}" not supported.`),Zi(s,e),aM(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?tM(s,e.targets,t):s})}var Ki=it,Be={uTime:{value:0},uNight:{value:0},uWet:{value:0},uWind:{value:new ft},uSun:{value:new k(1,.2,0)},uSunCol:{value:new De},uFog:{value:new ft(22e-5,160,.9,0)},uHaze:{value:new De},uHazeSun:{value:new De},uBounce:{value:new De},uGlow:{value:new De},tVis:{value:null},uVis:{value:new ft},tLocal:{value:null},uLocal:{value:new ft(0,0,1/320,0)},tRefl:{value:null},uRefl:{value:new ft(0,1,1,0)}},To=`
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
`;Ki.fog_pars_vertex="";Ki.fog_vertex="";Ki.fog_pars_fragment=To+`
vec3 gWP; float gVis=1.; float gWetMirror=0.; vec3 gLocalN; float gSunMul=1.; float gLocalMul=1.;
float inBox(vec3 c,float m){vec2 q=abs(c.xy-.5);return 1.-smoothstep(.5-m,.5-m*.35,max(q.x,q.y));}
`;Ki.fog_fragment="gl_FragColor.rgb=haze(gl_FragColor.rgb,gWP);";Ki.clipping_planes_fragment=`
#ifdef STANDARD
gWP=cameraPosition+(-vViewPosition)*mat3(viewMatrix);
#endif
`;var t0=/#if \( NUM_DIR_LIGHTS > 0 \) && defined\( RE_Direct \)[\s\S]*?#pragma unroll_loop_end\s*#endif/;t0.test(Ki.lights_fragment_begin)||console.error("light chunk changed");Ki.lights_fragment_begin=Ki.lights_fragment_begin.replace(t0,`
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
#endif`);Ki.lights_fragment_maps=Ki.lights_fragment_maps+`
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
#endif`;var n0=new Set;function ke(s,e,t=""){return n0.add(s),s.fog=!0,s.onBeforeCompile=n=>{Object.assign(n.uniforms,Be),e&&e(n)},s.customProgramCacheKey=()=>t,s}var i0=()=>n0.forEach(s=>s.needsUpdate=!0);var Qc=new URL("./",document.baseURI).href,eh="1798710109",th=s=>Qc+s+"?v="+eh,Jf={got:0};async function Vn(s,e=!1){let t=await fetch(th(s));if(!t.ok)throw new Error(s+" "+t.status);if(e){let i=await t.arrayBuffer();Jf.got+=i.byteLength;let r=new Uint8Array(i,0,2);return r[0]!==31||r[1]!==139?i:new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}let n=await t.arrayBuffer();return Jf.got+=n.byteLength,n}var Ji=async s=>(await fetch(th(s))).json();async function nh(s){let e=await fetch(th(s));if(!e.ok)throw new Error(s);let t=await e.blob();return Jf.got+=t.size,createImageBitmap(t,{premultiplyAlpha:"none",colorSpaceConversion:"none"})}var s0=th,Ce=(s,e,t)=>s<e?e:s>t?t:s,Zt=(s,e,t)=>s+(e-s)*t,vt=(s,e,t,n)=>Zt(s,e,1-Math.exp(-t*n)),ji=(s,e,t)=>(t=Ce((t-s)/(e-s),0,1),t*t*(3-2*t)),pt=s=>{for(;s>Math.PI;)s-=2*Math.PI;for(;s<-Math.PI;)s+=2*Math.PI;return s};var jf=s=>s-Math.floor(s),Qf=new Float32Array(256*4);for(let s=0;s<256;s++){let e=s/255;Qf.set([jf(Math.sin(e*91.7+1)*43758.5453),jf(Math.sin(e*57.3+4)*43758.5453),jf(Math.sin(e*33.1+8)*43758.5453),0],s*4)}var oM=`
attribute vec4 aWall; attribute vec4 aSt; varying vec4 vWall; varying vec3 vP; flat varying vec4 vSt; varying vec3 vWN;`,lM=`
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
}`;function r0(s,e){let t=new Xe({roughness:.8,metalness:0});return ke(t,n=>{let i=new ti(Qf,256,1,rn,mn);i.needsUpdate=!0,Object.assign(n.uniforms,{tWC:{value:s},tWN:{value:e},tSeed:{value:i}}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
`+oM).replace("#include <begin_vertex>",`#include <begin_vertex>
vWall=aWall;vSt=aSt;vP=(modelMatrix*vec4(position,1.)).xyz;vWN=normal;`),n.fragmentShader=n.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
`+lM).replace("#include <map_fragment>",`
        vec3 wn=normalize(vWN),wt=normalize(vec3(wn.z,0.,-wn.x)+vec3(1e-5,0.,0.)),wb=cross(wn,wt); vec3 rv=normalize(gWP-cameraPosition); vec3 vt=vec3(dot(rv,wt),dot(rv,wb),dot(rv,wn)); vec3 fc=vec3(.5); gVis=skyVis(gWP,wn);
        facade(fc,vt,length(vViewPosition)); diffuseColor.rgb=fc; totalEmissiveRadiance+=fEmit;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(fRough,.04,1.);").replace("#include <metalnessmap_fragment>","float metalnessFactor=fMetal;").replace("#include <normal_fragment_maps>","normal=normalize((viewMatrix*vec4(normalize(wt*fN.x+wb*fN.y+wn*fN.z),0.)).xyz);"),n.fragmentShader=n.fragmentShader.replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
material.specularColor=mix(material.specularColor,vec3(.17,.18,.19),fGlass);material.specularColorBlended=mix(material.specularColorBlended,vec3(.17,.18,.19),fGlass);`)},"facade")}var cM=`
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
}`;function a0(s,e){let t=new Xe({side:lt});return ke(t,n=>{Object.assign(n.uniforms,{tGC:{value:s},tGN:{value:e}}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float kind;flat varying float vK;varying vec3 vW;varying vec3 vWN2;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vK=kind;vW=(modelMatrix*vec4(position,1.)).xyz;vWN2=normal;`),n.fragmentShader=n.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
varying vec3 vWN2;
`+cM).replace("#include <map_fragment>","vec3 gc;surf(gc);diffuseColor.rgb=gc;").replace("#include <roughnessmap_fragment>","float roughnessFactor=gR;").replace("#include <normal_fragment_maps>","{vec3 wn=normalize(vWN2);if(dot(wn,gWP-cameraPosition)>0.)wn=-wn;vec3 t=abs(wn.y)>.5?vec3(1.,0.,0.):normalize(vec3(wn.z,0.,-wn.x));vec3 b=cross(t,wn)*sign(wn.y+.001);normal=normalize((viewMatrix*vec4(t*gN.x+b*gN.y+wn*gN.z,0.)).xyz);}")},"ground")}function o0(){let s=new Xe({roughness:.7,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:lt});return ke(s,e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute float kind;flat varying float vK;varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vK=kind;vW=(modelMatrix*vec4(position,1.)).xyz;`),e.fragmentShader=e.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
flat varying float vK;varying vec3 vW;`).replace("#include <map_fragment>","float wr=fbm(vW.xz*1.7)+.35*(vn(vW.xz*19.)-.5);if(wr>.66)discard;diffuseColor.rgb=mix(vec3(.66,.655,.63),vec3(.70,.43,.07),vK)*(.72+.35*fbm(vW.xz*.6))*mix(1.,.72,uWet);").replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(.65,.2,uWet);gWetMirror=uWet*.8*step(vW.y,.4);")},"mark")}function l0(){let s=new Xe({roughness:.06,color:2106911});return ke(s,e=>{e.fragmentShader=e.fragmentShader.replace("#include <map_fragment>","vec2 wp=gWP.xz;float wd=length(vViewPosition);diffuseColor.rgb=mix(vec3(.060,.062,.045),vec3(.035,.05,.055),uNight);").replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(.05,.20,smoothstep(20.,900.,wd));gWetMirror=1.;").replace("#include <normal_fragment_maps>",`{vec2 e=vec2(.18,0.);float t=uTime;
#define WV(q) (vn((q)*.55+vec2(t*.5,t*.22))*.55+vn((q)*1.35-vec2(t*.35,-t*.6))*.28+vn((q)*3.1+vec2(-t*.9,t*.7))*.13+vn((q)*.09+t*.08)*1.6)
float h=WV(wp);vec2 g=vec2(WV(wp+e.xy)-h,WV(wp+e.yx)-h)/e.x;g*=.17/(1.+wd*.006);normal=normalize((viewMatrix*vec4(-g.x,1.,-g.y,0.)).xyz);}`)},"water")}var hM=s=>s===0?0:.13,ua=4;function ai(s,e){let t=Math.abs(e[2])+e[4]+1,n=Math.abs(e[3])+e[4]+1;for(let i=Math.floor((e[0]-t)/ua);i<=Math.floor((e[0]+t)/ua);i++)for(let r=Math.floor((e[1]-n)/ua);r<=Math.floor((e[1]+n)/ua);r++){let o=i*100003+r,l=s.get(o);l?l.push(e):s.set(o,[e])}}var ed=(s,e,t)=>[s,e,Math.cos(t)*.32,-Math.sin(t)*.32,.23],ih=class{extra=new Map;solids(e,t,n,i){let r=Math.floor(e/ua)*100003+Math.floor(t/ua),[o,l]=this.key(e,t);for(let a of[this.tiles.get(o+"_"+l)?.hash,this.extra,e-this.meta.x0-o*400<3?this.tiles.get(o-1+"_"+l)?.hash:null,e-this.meta.x0-o*400>397?this.tiles.get(o+1+"_"+l)?.hash:null,-t-this.meta.y0-l*400<3?this.tiles.get(o+"_"+(l-1))?.hash:null,-t-this.meta.y0-l*400>397?this.tiles.get(o+"_"+(l+1))?.hash:null]){let c=a?.get(r);if(c)for(let h of c){let f=h[2]*h[2]+h[3]*h[3],u=f?Ce(((e-h[0])*h[2]+(t-h[1])*h[3])/f,-1,1):0,d=e-h[0]-h[2]*u,p=t-h[1]-h[3]*u,x=n+h[4],m=d*d+p*p;if(m<x*x){let g=Math.sqrt(m)||.001;i(d/g,p/g,x-g)}}}}constructor(e,t,n,i){Object.assign(this,{scene:e,meta:t,mat:n,mark:i}),this.tiles=new Map,this.queue=[],this.R=1150,this.near=2,this.group=new Wt,e.add(this.group)}key(e,t){return[Math.floor((e-this.meta.x0)/this.meta.ts),Math.floor((-t-this.meta.y0)/this.meta.ts)]}update(e,t){let n=this.meta,[i,r]=this.key(e,t),o=Math.ceil(this.R/n.ts);for(let l=i-o;l<=i+o;l++)for(let a=r-o;a<=r+o;a++){if(l<0||a<0||l>=n.nx||a>=n.ny)continue;let c=l+"_"+a;if(this.tiles.has(c))continue;this.dist(l,a,e,t)<this.R&&(this.tiles.set(c,{i:l,j:a,state:0}),this.queue.push(c))}for(let[l,a]of this.tiles)this.dist(a.i,a.j,e,t)>this.R+260&&(this.drop(a),this.tiles.delete(l));for(this.queue=this.queue.filter(l=>this.tiles.has(l)).sort((l,a)=>{let c=this.tiles.get(l),h=this.tiles.get(a);return this.dist(c.i,c.j,e,t)-this.dist(h.i,h.j,e,t)});this.queue.length&&(this.loading|0)<5;){let l=this.queue.shift();this.load(this.tiles.get(l))}}dist(e,t,n,i){let r=this.meta,o=r.x0+e*r.ts,l=r.y0+t*r.ts,a=-i;return Math.hypot(Math.max(o-n,0,n-o-r.ts),Math.max(l-a,0,a-l-r.ts))}drop(e){for(let t of e.meshes||[])this.group.remove(t),t.geometry.dispose()}pending(e,t,n){for(let i of this.tiles.values())if(i.state<2&&this.dist(i.i,i.j,e,t)<n)return!0;return!1}async load(e){this.loading=(this.loading|0)+1;try{let t=await Vn(`data/t/${e.i}_${e.j}.bin`,!0);this.tiles.get(e.i+"_"+e.j)===e&&this.build(e,t)}catch(t){console.warn("tile",t),e.state=2}this.loading--}build(e,t){let n=this.meta,i=new DataView(t),[r,o,l,a,c]=[0,4,8,12,16].map(F=>i.getUint32(F,!0)),h=20,f=n.x0+e.i*n.ts,u=-(n.y0+e.j*n.ts),d=n.ts/65535,p=new Uint16Array(t,h,r*2);h+=r*4;let x=new Uint32Array(t,h,o);h+=o*4;let m=new Uint8Array(t,h,r);h+=r+(4-r%4)%4;let g=[],v=[],_=[],M=[];for(let F=0;F<r;F++)g.push(p[F*2]*d,hM(m[F]),-p[F*2+1]*d),v.push(0,1,0),_.push(m[F]);for(let F=0;F<o;F++)M.push(x[F]);let w=(F,O,T,P,D,R)=>{let A=g.length/3;g.push(...F,...O,...T,...P);for(let C=0;C<4;C++)v.push(...D),_.push(R);M.push(A,A+1,A+2,A,A+2,A+3)},b=[];for(let F=0;F<l;F++,h+=12){let O=i.getUint16(h,!0)*d,T=-i.getUint16(h+2,!0)*d,P=i.getUint16(h+4,!0)*d,D=-i.getUint16(h+6,!0)*d,R=i.getUint32(h+8,!0),A=Math.hypot(P-O,D-T);if(A<.01)continue;let C=(D-T)/A,U=-(P-O)/A;if(!R)w([O,-.02,T],[P,-.02,D],[P,.135,D],[O,.135,T],[C,0,U],8),w([O,.135,T],[P,.135,D],[P-C*.16,.135,D-U*.16],[O-C*.16,.135,T-U*.16],[0,1,0],8);else{w([O,-3.2,T],[P,-3.2,D],[P,1,D],[O,1,T],[C,0,U],7);let X=-C*.34,J=-U*.34;w([O+X,.1,T+J],[P+X,.1,D+J],[P+X,1,D+J],[O+X,1,T+J],[-C,0,-U],7),w([O,1,T],[P,1,D],[P+X,1,D+J],[O+X,1,T+J],[0,1,0],7),b.push(O+f,T+u,P+f,D+u)}}let y=new rt;y.setAttribute("position",new He(g,3)),y.setAttribute("normal",new He(v,3)),y.setAttribute("kind",new He(_,1)),y.setIndex(M),y.computeBoundingSphere();let S=new tt(y,this.mat);if(S.position.set(f,0,u),S.receiveShadow=!0,S.layers.set(1),S.matrixAutoUpdate=!1,S.updateMatrix(),e.meshes=[S],a){let F=new Float32Array(a*12),O=new Float32Array(a*12),T=new Float32Array(a*4),P=new Uint32Array(a*6);for(let A=0;A<a;A++,h+=36){for(let C=0;C<4;C++)F[A*12+C*3]=i.getInt32(h+C*8,!0)/100,F[A*12+C*3+1]=.006,F[A*12+C*3+2]=-i.getInt32(h+C*8+4,!0)/100,O[A*12+C*3+1]=1,T[A*4+C]=i.getUint32(h+32,!0);P.set([0,1,2,0,2,3].map(C=>C+A*4),A*6)}let D=new rt;D.setAttribute("position",new qe(F,3)),D.setAttribute("normal",new qe(O,3)),D.setAttribute("kind",new qe(T,1)),D.setIndex(new qe(P,1));let R=new tt(D,this.mark);R.position.set(f,0,u),R.receiveShadow=!0,R.layers.set(1),R.matrixAutoUpdate=!1,R.updateMatrix(),e.meshes.push(R)}let I=e.props=new Float32Array(c*5);for(let F=0;F<c;F++,h+=8){let O=i.getUint8(h+4);I[F*5]=f+i.getUint16(h,!0)*d,I[F*5+1]=u-i.getUint16(h+2,!0)*d,I[F*5+2]=O,I[F*5+3]=i.getUint8(h+5)/255*Math.PI*2,I[F*5+4]=i.getUint8(h+6)/150}let E=e.hash=new Map;for(let F=0;F<I.length;F+=5){let[O,T,P,D,R]=I.subarray(F,F+5),A=Math.cos(D),C=-Math.sin(D),U=P===5?[O,T,A*2,C*2,.15]:P===4?[O,T,A,C,.05]:P===7?ed(O,T,D):P===0||P===1?[O,T,0,0,.23*R]:P===2?[O,T,0,0,.13]:P===3?[O,T,0,0,.13]:P===6?[O,T,Math.sin(D+Math.PI/2)*.55,Math.cos(D+Math.PI/2)*.55,.12]:P===9?[O,T,0,0,.36]:null;U&&ai(E,U)}e.raw={V:p.slice(),I:x.slice(),K:m.slice()},e.meshes.forEach(F=>this.group.add(F)),e.state=2,this.dirty=!0}kindAt(e,t){let[n,i]=this.key(e,t),r=this.tiles.get(n+"_"+i);if(!r||!r.raw)return-1;let o=this.meta;if(!r.mask){let f=new OffscreenCanvas(800,800),u=f.getContext("2d",{willReadFrequently:!0});u.fillStyle="#ff0000",u.fillRect(0,0,800,800);let{V:d,I:p,K:x}=r.raw,m=800/65535,g={};for(let _=0;_<p.length;_+=3)(g[x[p[_]]]||=[]).push(_);for(let _ in g){u.fillStyle=u.strokeStyle=`rgb(${_*20},0,0)`,u.lineWidth=.7,u.beginPath();for(let M of g[_]){let[w,b,y]=[p[M],p[M+1],p[M+2]];u.moveTo(d[w*2]*m,d[w*2+1]*m),u.lineTo(d[b*2]*m,d[b*2+1]*m),u.lineTo(d[y*2]*m,d[y*2+1]*m),u.closePath()}u.fill(),u.stroke()}let v=u.getImageData(0,0,800,800).data;r.mask=new Uint8Array(800*800);for(let _=0;_<800*800;_++)r.mask[_]=v[_*4]}let l=Math.min(799,Math.floor((e-o.x0-n*o.ts)/o.ts*800)),a=Math.min(799,Math.floor((-t-o.y0-i*o.ts)/o.ts*800)),c=r.mask[l+a*800];return c>200?255:Math.min(8,Math.round(c/20))}};function c0(s,e,t,n,i){let r=new DataView(s),o=r.getUint32(0,!0),l=r.getUint32(4,!0),a=8,c=[];for(let I=0;I<o;I++){let E=r.getUint16(a,!0),F=r.getUint16(a+2,!0)/100,O=r.getUint8(a+4),T=r.getUint8(a+5),P=r.getUint8(a+6),D=r.getUint8(a+7);a+=8;let R=[];for(let A=0;A<E;A++,a+=10)R.push([r.getInt32(a,!0)/100+e.x0,r.getUint16(a+8,!0)/100,-(r.getInt32(a+4,!0)/100+e.y0)]);c.push({p:R,w:F,cl:O,fl:T,e0:P,e1:D})}let h=24,f=new Map,u=[];c.forEach((I,E)=>{for(let F=0;F<I.p.length-1;F++){let O=I.p[F],T=I.p[F+1],P=u.length;u.push([O[0],O[2],O[1],T[0],T[2],T[1],I.w/2,E,I.cl]);let D=I.w/2+1;for(let R=Math.floor((Math.min(O[0],T[0])-D)/h);R<=Math.floor((Math.max(O[0],T[0])+D)/h);R++)for(let A=Math.floor((Math.min(O[2],T[2])-D)/h);A<=Math.floor((Math.max(O[2],T[2])+D)/h);A++){let C=R+"_"+A,U=f.get(C);U||f.set(C,U=[]),U.push(P)}}});let d=(I,E,F)=>{let O=f.get(Math.floor(I/h)+"_"+Math.floor(E/h));if(O)for(let T of O){let[P,D,R,A,C,U,B,V,X]=u[T],J=A-P,W=C-D,K=J*J+W*W||1,se=((I-P)*J+(E-D)*W)/K;if(se<-.6/Math.sqrt(K)||se>1+.6/Math.sqrt(K))continue;se=Ce(se,0,1);let ue=I-P-J*se,he=E-D-W*se,Ee=Math.hypot(ue,he);Ee<=B+.01&&F(R+(U-R)*se,V,B-Ee,-ue/(Ee||1),-he/(Ee||1),X,(U-R)/Math.sqrt(K),J,W)}},p=new Map,x=(I,E)=>{let F=Math.floor(I/800)+"_"+Math.floor(E/800),O=p.get(F);return O||p.set(F,O={P:[],N:[],K:[],X:[],MP:[],MK:[],MX:[]}),O},m=(I,E,F,O,T,P)=>{let D=[F[0]-E[0],F[1]-E[1],F[2]-E[2]],R=[T[0]-E[0],T[1]-E[1],T[2]-E[2]],A=[D[1]*R[2]-D[2]*R[1],D[2]*R[0]-D[0]*R[2],D[0]*R[1]-D[1]*R[0]],C=Math.hypot(...A)||1;A=A.map(B=>B/C);let U=I.P.length/3;I.P.push(...E,...F,...O,...T);for(let B=0;B<4;B++)I.N.push(...A),I.K.push(P);I.X.push(U,U+1,U+2,U,U+2,U+3)},g=[];c.forEach((I,E)=>{let F=I.p,O=I.w/2,T=I.cl<=5,P=I.cl>10,D=F.map((A,C)=>{let U=F[Math.max(0,C-1)],B=F[Math.min(F.length-1,C+1)],V=B[0]-U[0],X=B[2]-U[2],J=Math.hypot(V,X)||1;V/=J,X/=J;let W=C===0?I.e0:C===F.length-1?I.e1:255;if(W!==255){let K=W/250*Math.PI,se=Math.cos(K),ue=-Math.sin(K);se*V+ue*X<0&&(se=-se,ue=-ue);let he=Math.max(.6,se*V+ue*X);return[-ue/he,se/he]}return[-X,V]}),R=0;for(let A=0;A<F.length-1;A++){let C=F[A],U=F[A+1],B=D[A],V=D[A+1],X=x(C[0],C[2]),J=(re,ze,We,Ue)=>[re[0]+ze[0]*We,re[1]+Ue,re[2]+ze[1]*We],W=Math.hypot(U[0]-C[0],U[2]-C[2]);if(W<.05)continue;let K=Math.min(C[1],U[1]),se=.02,ue=K<2.2?null:T?1.5:.55,he=P?1:0;m(X,J(C,B,-O,se),J(C,B,O,se),J(U,V,O,se),J(U,V,-O,se),he);let Ee=(re,ze)=>ue===null?-re[1]-.2:ze,me=T&&ue?.42:1;for(let re of[-1,1]){m(X,J(C,B,re*O,se),J(U,V,re*O,se),J(U,V,re*O,Ee(U,-.45)),J(C,B,re*O,Ee(C,-.45)),7),ue&&m(X,J(C,B,re*O,-.45),J(U,V,re*O,-.45),J(U,V,re*O*me,-ue),J(C,B,re*O*me,-ue),7);let ze=(C[0]+U[0])/2+(B[0]+V[0])/2*re*(O+.5),We=(C[2]+U[2])/2+(B[1]+V[1])/2*re*(O+.5),Ue=(C[1]+U[1])/2,yt=Ue<.5;if(d(ze,We,(je,Et)=>{Et!==E&&Math.abs(je-Ue)<1.4&&(yt=!0)}),!yt){let je=T?.92:1.1,Et=T?.24:.09,nt=re*O,Rt=re*(O-Et);m(X,J(C,B,nt,se),J(U,V,nt,se),J(U,V,nt,je),J(C,B,nt,je),7),m(X,J(U,V,Rt,se),J(C,B,Rt,se),J(C,B,Rt,je),J(U,V,Rt,je),7),m(X,J(C,B,nt,je),J(U,V,nt,je),J(U,V,Rt,je),J(C,B,Rt,je),8)}}if(ue&&m(X,J(C,B,O*me,-ue),J(C,B,-O*me,-ue),J(U,V,-O*me,-ue),J(U,V,O*me,-ue),7),!P&&I.w>6){let re=Math.max(1,Math.round((I.w-1.4)/3.4)),ze=I.fl&4;for(let We=0;We<=re;We++){let Ue=-O+.7+(I.w-1.4)*We/re,yt=We===0||We===re,je=!ze&&re%2===0&&We===re/2;if(!yt&&!je&&A%2)continue;let Et=.075,nt=yt||je?1:.45,Rt=[U[0]+(C[0]-U[0])*(1-nt),U[1]+(C[1]-U[1])*(1-nt),U[2]+(C[2]-U[2])*(1-nt)],Mt=X.MP.length/3;for(let[gn,Pn,In]of[[C,B,Ue-Et],[C,B,Ue+Et],[Rt,V,Ue+Et],[Rt,V,Ue-Et]])X.MP.push(gn[0]+Pn[0]*In,gn[1]+.032,gn[2]+Pn[1]*In),X.MK.push(je?1:0);X.MX.push(Mt,Mt+1,Mt+2,Mt,Mt+2,Mt+3)}}R+=W,T&&R>32&&K>3&&(R=0,g.push([C[0]+B[0]*(O-.3),C[1],C[2]+B[1]*(O-.3),Math.atan2(-B[0],-B[1])]))}});let v=[new Yt(1,1,1)],_=new _i(v[0],ke(new Xe({color:9276036,roughness:.88}),I=>{I.fragmentShader=I.fragmentShader.replace("#include <map_fragment>","diffuseColor.rgb*=.7+.5*fbm(vec2(gWP.x+gWP.z,gWP.y*.25)*.8);")},"col"),l*2),M=new Ae,w=new ut,b=new k(0,1,0),y=[],S=0;for(let I=0;I<l;I++,a+=16){let E=r.getInt32(a,!0)/100+e.x0,F=-(r.getInt32(a+4,!0)/100+e.y0),O=r.getUint16(a+8,!0)/100,T=r.getInt16(a+10,!0)/1e4,P=r.getUint8(a+12)/8,D=r.getUint8(a+13);w.setFromAxisAngle(b,T);let R=D?1.3:1.9;M.compose(new k(E,(O-1.4)/2,F),w,new k(R*.8,O-1.4,R)),_.setMatrixAt(S++,M),M.compose(new k(E,O-2,F),w,D?new k(1.2,1,1.9):new k(1.7,1.15,P*.62)),_.setMatrixAt(S++,M),y.push([E,F,R*.55])}_.count=S,_.castShadow=_.receiveShadow=!0,_.frustumCulled=!1,i.add(_);for(let I of p.values()){let E=new rt;E.setAttribute("position",new He(I.P,3)),E.setAttribute("normal",new He(I.N,3)),E.setAttribute("kind",new He(I.K,1)),E.setIndex(I.X);let F=new tt(E,t);if(F.castShadow=F.receiveShadow=!0,i.add(F),I.MP.length){let O=new rt;O.setAttribute("position",new He(I.MP,3)),O.setAttribute("normal",new He(I.MP.map((P,D)=>D%3===1?1:0),3)),O.setAttribute("kind",new He(I.MK,1)),O.setIndex(I.MX);let T=new tt(O,n);T.receiveShadow=!0,T.layers.set(1),i.add(T)}}return{query:d,cols:y,strips:c,lamps:g}}var uM=(s,e)=>{let t=Math.sin(Math.floor(s/380)*12.9+Math.floor(e/380)*78.2)*43758.5;return Math.floor((t-Math.floor(t))*3)},d2=new Ae,p2=new ut,m2=new k(0,1,0),g2=new k,x2=new k,Kt=class{constructor(e,t,n,i=!0,r=!1){this.cap=n,this.n=0,this.ms=t.map(([o,l])=>{let a=new _i(o,l,n);return a.frustumCulled=!1,a.castShadow=i,a.receiveShadow=!0,a.instanceMatrix.setUsage(qi),a.count=0,a.layers.set(1),a.userData.lod=0,a.onBeforeShadow=(c,h,f,u)=>{let d=u.right;(d<20&&a.userData.lod>0||d<100&&a.userData.lod>1||d>100&&a.userData.near)&&(a.count=0)},a.onAfterShadow=()=>{a.count=this.n},r&&(a.instanceColor=new Ht(new Float32Array(n*3).fill(1),3)),e.add(a),a}),this.a=this.ms[0].instanceMatrix.array}begin(){this.n=0}add(e,t,n,i,r){if(this.n>=this.cap)return-1;let o=Math.cos(i)*r,l=Math.sin(i)*r,a=this.a,c=this.n*16;return a[c]=o,a[c+1]=0,a[c+2]=-l,a[c+3]=0,a[c+4]=0,a[c+5]=r,a[c+6]=0,a[c+7]=0,a[c+8]=l,a[c+9]=0,a[c+10]=o,a[c+11]=0,a[c+12]=e,a[c+13]=t,a[c+14]=n,a[c+15]=1,this.n++}mat(e){return this.n>=this.cap?-1:(e.toArray(this.a,this.n*16),this.n++)}end(){this.ms.forEach((e,t)=>{t&&e.instanceMatrix.array.set(this.a.subarray(0,this.n*16)),e.count=this.n,e.visible=this.n>0,e.instanceMatrix.clearUpdateRanges(),e.instanceMatrix.addUpdateRange(0,this.n*16),e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0)})}};function fa(s,e){let t=s.getObjectByName(e),n=new Map;if(!t)return console.warn("missing",e),[];t.updateWorldMatrix(!0,!0);let i=t.matrixWorld.clone().invert();return t.traverse(r=>{if(!r.isMesh)return;let o=r.geometry.clone().applyMatrix4(new Ae().multiplyMatrices(i,r.matrixWorld));n.set(r.material,[...n.get(r.material)||[],o])}),[...n].map(([r,o])=>[o.length>1?Nt(o):o[0],r])}var h0=`
vec2 wL=(uWind.xy*mat2(instanceMatrix[0].xz,instanceMatrix[2].xz))/max(dot(instanceMatrix[1],instanceMatrix[1]),1e-4)*.077; float gS=uWind.z*uWind.z;
vec3 ip=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz; float sw=uTime*1.3+ip.x*.13+ip.z*.17; float hh=max(position.y-2.5,0.)*.0045;
transformed.xz+=vec2(sin(sw)+.4*sin(sw*2.7),cos(sw*.8))*hh*1.6*(1.+gS*2.6)+wL*hh*gS*(5.2+2.6*sin(uTime*2.1+ip.x*.3+ip.z*.2)+1.3*sin(uTime*5.3+ip.x)+.5*sin(uTime*9.+position.y*1.7)); transformed+=vec3(sin(uTime*3.1+position.x*2.7+ip.x),sin(uTime*2.6+position.z*2.3),cos(uTime*3.4+position.y*2.9))*LEAFAMP*(1.+gS*3.4);`;async function u0(s){let[e,t]=await Promise.all([Vn("assets/trees.bin",!0),Ji("assets/trees.json")]),n=ke(new Xe({map:s.bark,roughness:.9}),a=>{a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;uniform vec4 uWind;varying float vY;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vY=position.y;`+h0.replace("LEAFAMP","0.")),a.fragmentShader=a.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
varying float vY;`).replace("#include <map_fragment>",`#include <map_fragment>
float pl=smoothstep(.46,.56,fbm(vec2(gWP.x*3.+gWP.z*3.,gWP.y*1.6)));diffuseColor.rgb=mix(diffuseColor.rgb*vec3(1.0,.98,.9),vec3(.60,.58,.46),pl*.55);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.68,.67,.63),(1.-smoothstep(1.12,1.18,vY+.05*vn(gWP.xz*20.)))*.72);`)},"bark"),i=(a,c)=>{let h=new Xe({map:a,roughness:.62,side:lt,alphaTest:.34,alphaToCoverage:!0});return ke(h,f=>{f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;uniform vec4 uWind;attribute float depth_;varying float vD;varying float vTn;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vD=depth_;`+h0.replace("LEAFAMP",".028")+"vTn=fract(sin(dot(ip.xz,vec2(12.9898,78.233)))*43758.5);"),f.fragmentShader=f.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
varying float vD;varying float vTn;`).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb*=mix(vec3(1.),mix(vec3(1.25,1.05,.55),vec3(.85,1.02,.85),vTn),.8)*(.95+1.05*vD);`).replace("#include <normal_fragment_maps>","normal=normalize((viewMatrix*vec4(normalize((vec4(vNormal,0.)*viewMatrix).xyz),0.)).xyz);if(!gl_FrontFacing)normal=normalize(vNormal);").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.indirectDiffuse*=.30+.75*vD;reflectedLight.indirectSpecular*=.16;
#if NUM_DIR_LIGHTS > 0
{vec3 vv=normalize(gWP-cameraPosition);float tr=pow(max(dot(vv,uSun),0.),3.)*.9+.22;reflectedLight.directDiffuse+=directLight.color*diffuseColor.rgb*vec3(1.15,1.2,.45)*tr*(.25+.75*vD)*.55;}
#endif`)},"leaf"+c)},r={plane:i(s.leafPlane,"p"),park:i(s.leafCamphor,"c")},o={plane:[[],[],[]],park:[[],[],[]]},l=(a,c)=>{let h=new rt,f=new Int8Array(e,a.n,a.nv*4);h.setAttribute("position",new qe(new Float32Array(e,a.p,a.nv*3),3));let u=new Int8Array(a.nv*4);if(u.set(f),h.setAttribute("normal",new qe(u,4,!0)),h.setAttribute("uv",new qe(new Float32Array(e,a.u,a.nv*2),2)),c){let d=new Float32Array(a.nv);for(let p=0;p<a.nv;p++)d[p]=f[p*4+3]/127;h.setAttribute("depth_",new qe(d,1))}return h.setIndex(new qe(new Uint32Array(e,a.i,a.ni),1)),h};for(let a of t)o[a.k][a.lod][a.v]=[[l(a.b,!1),n],[l(a.l,!0),r[a.k]]];return o}var sh=class{constructor(e,t,n,i,r,o){this.g=r,this.malls=r.ways.filter(a=>a.c===11),this.pools={tree:{}};let l=(a,c,h)=>new Kt(e,fa(n,a),c,h);for(let a of["plane","park"])this.pools.tree[a]=t[a].map((c,h)=>c.map(f=>{let u=new Kt(e,f,[60,260,1500][h],!0);return u.ms.forEach(d=>d.userData.lod=h),u}));Object.assign(this.pools,{lamp:l("lamp",700,!0),signal:l("signal",160,!0),rail:l("rail",900,!0),bike:l("sharebike",260,!0),bin:["bin_a","bin_b","bin_c"].map(a=>new Kt(e,fa(i,a),40,!0)),ubox:l("ubox",40,!0),wall:l("fence",900,!0),bush:new Kt(e,[t.park[2][0][1]],700,!0)});for(let a of["rail","bike","ubox","wall"])this.pools[a].ms.forEach(c=>c.userData.near=1);this.pools.bin.forEach(a=>a.ms.forEach(c=>c.userData.near=1)),this.pools.lamp.ms.forEach(a=>{a.material.name==="lampglass"&&(a.layers.enable(0),a.castShadow=!1)}),this.pools.signal.ms.forEach(a=>a.layers.enable(0)),this.lamps=[],this.last=[1e9,0,0],this.q=o}addBins(e,t){t.bins=1;let n=t.props,i=[],r=(f,u)=>{for(let[d,p]of[[0,0],[.6,0],[-.6,0],[0,.6],[0,-.6]]){let x=e.kindAt(f+d,u+p);if(x<1||x>5)return!1}for(let d=0;d<n.length;d+=5)if(Math.abs(n[d]-f)<1.35&&Math.abs(n[d+1]-u)<1.35)return!1;return i.every(d=>Math.hypot(d[0]-f,d[1]-u)>25)&&!this.wall?.(f,u)};for(let f=0;f<n.length;f+=5)if(n[f+2]===2&&Math.abs(Math.round(n[f]*7+n[f+1]*13))%4===0){let u=n[f+3],d=Math.cos(u),p=-Math.sin(u);for(let x of[1.7,-1.7]){let m=n[f]-p*x-d*.35,g=n[f+1]+d*x-p*.35;if(r(m,g)){i.push([m,g,7,u+Math.PI/2,1]);break}}}let o=e.meta,l=o.x0+t.i*o.ts,a=-(o.y0+t.j*o.ts),c=this.g;for(let f of this.malls){let u=20;for(let d=0;d<f.n.length-1;d++){let p=f.n[d],x=f.n[d+1],m=c.X[x]-c.X[p],g=c.Z[x]-c.Z[p],v=Math.hypot(m,g)||1;for(;u<v;u+=42){let _=(u|0)%2?1:-1,M=_*Math.max(1.6,Math.min(5,f.w/2-2.2)),w=c.X[p]+m/v*u+g/v*M,b=c.Z[p]+g/v*u-m/v*M;w>l&&w<l+o.ts&&b<a&&b>a-o.ts&&r(w,b)&&i.push([w,b,7,Math.atan2(-g,m),1])}u-=v}}if(!i.length)return;let h=new Float32Array(n.length+i.length*5);h.set(n),i.forEach((f,u)=>{h.set(f,n.length+u*5),ai(t.hash,ed(f[0],f[1],f[3]))}),t.props=h}update(e,t,n,i,r,o){let l=this.last;if(!o&&!e.dirty&&Math.hypot(t-l[0],n-l[1])<7&&Math.abs(Math.sin((i-l[2])/2))<.09)return!1;e.dirty=!1,this.last=[t,n,i];let a=this.pools,c=this.q,h=Math.sin(i),f=Math.cos(i),u=[a.lamp,a.signal,a.rail,a.bike,...a.bin,a.ubox,a.bush,a.wall,...["plane","park"].flatMap(m=>a.tree[m].flat())];u.forEach(m=>m.begin()),this.lamps.length=0;let d=c.treeFar**2,p=c.tree0**2,x=c.tree1**2;for(let m of e.tiles.values()){let g=e.dist(m.i,m.j,t,n);if(!m.props||g>c.treeFar)continue;!m.bins&&m.raw&&g<140&&this.addBins(e,m);let v=m.props;for(let _=0;_<v.length;_+=5){let M=v[_]-t,w=v[_+1]-n,b=M*M+w*w;if(b>d)continue;let y=v[_+2],S=v[_+3],I=v[_+4],E=M*h+w*f,F=b<3600||E>Math.sqrt(b)*.52;if(y===2){b<48400&&this.lamps.push(v[_],0,v[_+1],S+Math.PI/2),F&&b<25e4&&a.lamp.add(v[_],.13,v[_+1],S+Math.PI/2,1);continue}if(F)if(y<2){if(this.clear&&b<4e4&&this.clear(v[_],v[_+1]))continue;let O=y?"park":"plane",T=Math.floor(S*7.3)%3,P=b<p?0:b<x?1:2;a.tree[O][P][T].add(v[_],.05,v[_+1],S*3.1,I*(y?.86:.82))}else y===3?b<9e4&&a.signal.add(v[_],.13,v[_+1],S,1):y===4?b<32400&&a.rail.add(v[_],0,v[_+1],S+Math.PI/2,1):y===5?b<62500&&a.wall.add(v[_],.13,v[_+1],S+Math.PI/2,1):y===6?b<12100&&a.bike.add(v[_],.13,v[_+1],S+Math.PI/2,1):y===7?b<14400&&a.bin[uM(v[_],v[_+1])].add(v[_],.13,v[_+1],S,1):y===9?b<14400&&a.ubox.add(v[_],.13,v[_+1],S,1.25):y===8&&b<4e4&&a.bush.add(v[_],-.75*I,v[_+1],S,I*.19)}}for(let m of r.lamps){let g=(m[0]-t)**2+(m[2]-n)**2;g<48400&&this.lamps.push(m[0],m[1],m[2],m[3]),g<25e4&&a.lamp.add(m[0],m[1],m[2],m[3],1)}return u.forEach(m=>m.end()),!0}},rh=class{constructor(){this.size=320,this.rt=new qt(640,640,{type:en,depthBuffer:!1,magFilter:It,minFilter:It}),this.cam=new Si(-160,160,160,-160,-10,10),this.scene=new us;let e=new ar;e.setAttribute("position",new He([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]),this.N=1400,this.a=new Ht(new Float32Array(this.N*4),4),this.c=new Ht(new Float32Array(this.N*4),4),e.setAttribute("a",this.a),e.setAttribute("c",this.c),this.g=e;let t=new sn({depthTest:!1,depthWrite:!1,transparent:!0,blending:tc,blendSrc:co,blendDst:co,side:lt,vertexShader:"attribute vec4 a,c;varying vec2 p;varying vec4 vc;uniform vec2 o;uniform float s;void main(){p=position.xy;vc=c;float e=c.a<0.?1.:1.;vec2 d=vec2(sin(a.w),cos(a.w));vec2 q=position.xy*(c.a>1.5?vec2(4.2,13.):c.a>.5?vec2(a.z*.55+3.,7.):vec2(a.z));vec2 w=a.xy+vec2(d.y,-d.x)*q.x+d*(c.a>1.5?q.y+12.:c.a>.5?q.y+5.:q.y);vec2 u=(w-o)*s*2.;gl_Position=vec4(u.x,u.y,0.,1.);}",fragmentShader:"varying vec2 p;varying vec4 vc;void main(){float f;if(vc.a>1.5){float y=p.y*.5+.5;f=exp(-pow(p.x/(.22+.75*y),2.)*2.2)*smoothstep(0.,.12,y)*pow(1.-y,1.3)*1.6;}else if(vc.a>.5){float y=p.y*.5+.5;f=smoothstep(1.,.6,abs(p.x))*exp(-y*4.2)*(1.-y);}else{float r=dot(p,p);f=pow(max(1.-r,0.),2.)/(1.+r*5.);}gl_FragColor=vec4(vc.rgb*f,1.);}",uniforms:{o:{value:new Ge},s:{value:1/this.size}}});this.m=t;let n=new tt(e,t);n.frustumCulled=!1,this.scene.add(n),Be.tLocal.value=this.rt.texture}render(e,t,n,i){t=Math.round(t/.5)*.5,n=Math.round(n/.5)*.5,this.n=0,i((l,a,c,h,f,u,d,p)=>{if(this.n>=this.N)return;let x=this.n++*4;this.a.array[x]=l,this.a.array[x+1]=a,this.a.array[x+2]=c,this.a.array[x+3]=h,this.c.array[x]=f,this.c.array[x+1]=u,this.c.array[x+2]=d,this.c.array[x+3]=p}),this.g.instanceCount=this.n,this.a.needsUpdate=this.c.needsUpdate=!0,this.m.uniforms.o.value.set(t,n),Be.uLocal.value.set(t,n,1/this.size,0);let o=e.getRenderTarget();e.setRenderTarget(this.rt),e.setClearColor(0,1),e.clear(),e.render(this.scene,this.cam),e.setRenderTarget(o)}};var Ao={day:{sun:[.9,.335,.27],sunCol:[1,.775,.54],sunI:11.5,env:.95,haze:[.62,.6,.62],hazeSun:[1.35,.74,.33],fog:[16e-5,230,.9,1e-5],bounce:[1.25,1.25,1.32],glow:[0,0,0],exposure:1,wet:0,skyGain:1,u:.60718},night:{sun:[-.3,.8,.5],sunCol:[.4,.5,.8],sunI:0,env:.066,haze:[.034,.036,.052],hazeSun:[0,0,0],fog:[45e-5,150,.9,1e-5],bounce:[.05,.042,.038],glow:[.42,.27,.13],exposure:1.28,wet:1,skyGain:.032,u:.59}};Ao.rain={sun:[.3,.85,.25],sunCol:[0,0,0],sunI:0,env:.8,haze:[.46,.5,.55],hazeSun:[0,0,0],fog:[75e-5,120,.9,5e-5],bounce:[.4,.43,.47],glow:[0,0,0],exposure:1,wet:1,skyGain:.62,u:.59,src:"night",nt:.12,floor:.35};Ao.wind={sun:[.62,.82,.3],sunCol:[1,.93,.82],sunI:9.5,env:.62,haze:[.5,.61,.76],hazeSun:[.42,.38,.3],fog:[1e-4,260,.9,0],bounce:[1,1.02,1.08],glow:[0,0,0],exposure:1,wet:0,skyGain:1,u:.59497,nt:0};async function f0(s,e){let t={};for(let r of["day","rain","wind","night"]){let o=Ao[r],l=new Uint16Array(await Vn(`assets/env_${Ao[r].src||r}.bin`)),a=256,c=128,h=new k(...o.sun).normalize(),f=Math.atan2(h.z,h.x)/(2*Math.PI)+.5,u=r==="day"||r==="wind"?o.u-f:0,d=new Uint16Array(a*c*4),p=ea.fromHalfFloat,x=ea.toHalfFloat;for(let v=0;v<c;v++)for(let _=0;_<a;_++){let M=(((_+Math.round(u*a))%a+a)%a+v*a)*3,w=(_+(c-1-v)*a)*4,b=1-v/c*2,y=[p(l[M]),p(l[M+1]),p(l[M+2])];for(let S=0;S<3;S++){let I=Math.min(y[S],30);r==="night"?I=I*[.55,.62,.95][S]*.55+Math.exp(-Math.abs(b)*7)*[3.4,2.1,1.15][S]*(.55+.45*Math.sin(_*.4)*Math.sin(_*.13+2)):b<-.02&&(I=[.55,.46,.38][S]*.9*(o.floor??1)),d[w+S]=x(I)}d[w+3]=x(1)}let m=new ti(d,a,c,rn,en);m.mapping=hr,m.minFilter=m.magFilter=It,m.needsUpdate=!0;let g=new oa(s);t[r]={envT:g.fromEquirectangular(m).texture,sky:e["sky_"+(o.src||r)],shift:u,...o,sunV:h},g.dispose(),m.dispose()}let n=new sn({side:vn,depthWrite:!1,depthTest:!0,uniforms:{...Be,tSky:{value:null},uShift:{value:0},uGain:{value:1}},vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}",fragmentShader:"varying vec3 d;uniform sampler2D tSky;uniform float uShift,uGain;"+To+`void main(){vec3 r=normalize(d);float el=asin(clamp(r.y,-1.,1.));el-=mix(mix(.22,.075,uNight),0.,smoothstep(0.,1.3,el));float v=.5-el/3.14159265;float u=atan(r.z,r.x)/6.2831853+.5+uShift;vec2 uv=vec2(u,1.-v/.54);uv.y=max(uv.y,.004);vec2 gx=dFdx(uv),gy=dFdy(uv);if(abs(gx.x)>.5)gx.x-=sign(gx.x);if(abs(gy.x)>.5)gy.x-=sign(gy.x);vec3 e=textureGrad(tSky,uv,gx,gy).rgb;e*=e;vec3 c=e/(1.004-e)*uGain;
    if(uNight<.5){float l=dot(c,vec3(.3,.5,.2));c=max(mix(vec3(l),c,mix(1.55,.75,uWet)),0.)*vec3(.94,1.,1.08);c*=mix(.72,1.12,smoothstep(.25,1.1,l));}
    if(uNight>.5){c*=vec3(.75,.80,1.15);c+=vec3(.085,.052,.034)*exp(-max(r.y,0.)*5.5)*(.7+.6*fbm(r.xz*3.+uTime*.01));c+=vec3(.03,.02,.026)*exp(-max(r.y,0.)*1.6)*(.5+fbm(r.xz/max(r.y+.25,.1)*1.3+uTime*.006));}
    else{float m=max(dot(r,uSun),0.);c+=uSunCol*(smoothstep(.99962,.99978,m)*60.+pow(m,900.)*1.6);}
    float hz=exp(-max(r.y,0.)*mix(8.,13.,uNight));float m2=max(dot(r,uSun),0.);c=mix(c,uHaze+uHazeSun*(pow(m2,5.)*.45+pow(m2,40.)*.9),hz*.92);gl_FragColor=vec4(c,1.);}`}),i=new tt(new ni(1,48,32),n);return i.frustumCulled=!1,i.renderOrder=10,t.dome=i,t.apply=(r,o,l,a)=>{let c=t[r];return Be.uNight.value=c.nt??(r==="night"?1:0),Be.uWet.value=c.wet,Be.uSun.value.copy(c.sunV),Be.uSunCol.value.setRGB(...c.sunCol),Be.uHaze.value.setRGB(...c.haze),Be.uHazeSun.value.setRGB(...c.hazeSun),Be.uFog.value.set(...c.fog),Be.uBounce.value.setRGB(...c.bounce),Be.uGlow.value.setRGB(...c.glow),n.uniforms.tSky.value=c.sky,n.uniforms.uShift.value=c.shift,n.uniforms.uGain.value=c.skyGain,o.environment=c.envT,o.environmentIntensity=c.env_??Ao[r].env,l.forEach(h=>{h.color.setRGB(...c.sunCol),h.intensity=c.sunI,h.castShadow=c.sunI>0}),c},t}var ah=class{constructor(e,t,n){this.sizes=t,this.lights=t.map((i,r)=>{let o=new rr(16777215,1);o.castShadow=!0,o.shadow.mapSize.set(n,n);let l=o.shadow.camera;return l.left=l.bottom=-i,l.right=l.top=i,l.near=1,l.far=2600,l.updateProjectionMatrix(),o.shadow.bias=[-6e-5,-16e-5,-5e-4][r],o.shadow.normalBias=[.012,.05,.22][r],o.shadow.radius=[2.4,1.5,1.1][r],o.shadow.autoUpdate=!1,e.add(o,o.target),o}),this.f=0,this.last=t.map(()=>new k(1e9))}update(e,t,n,i){let r=n.clone(),o=new k(0,1,0).cross(r).normalize(),l=r.clone().cross(o);this.f++,this.lights.forEach((a,c)=>{let h=this.sizes[c];if(!(i||c===0||(c===1?this.f%2===0:this.f%9===0)))return;let u=e.clone().addScaledVector(t,h*[.55,.62,.6][c]),d=2*h/a.shadow.mapSize.x,p=Math.round(u.dot(o)/d)*d,x=Math.round(u.dot(l)/d)*d,m=u.dot(r),g=o.clone().multiplyScalar(p).addScaledVector(l,x).addScaledVector(r,m);!i&&c===2&&g.distanceTo(this.last[c])<6||(this.last[c].copy(g),a.target.position.copy(g),a.position.copy(g).addScaledVector(r,1500),a.updateMatrixWorld(),a.target.updateMatrixWorld(),a.shadow.needsUpdate=!0)})}};var fM="varying vec2 uv_;void main(){uv_=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",pr=(s,e,t={})=>new sn({vertexShader:fM,fragmentShader:"varying vec2 uv_;"+s,uniforms:e,depthTest:!1,depthWrite:!1,defines:t}),oh=class{constructor(e,t){this.r=e,this.q=t,this.scene=new us,this.cam=new Si(-1,1,1,-1,0,1);let n=new rt;n.setAttribute("position",new He([-1,-1,0,3,-1,0,-1,3,0],3)),this.quad=new tt(n),this.quad.frustumCulled=!1,this.scene.add(this.quad);let i=l=>({value:l}),r={type:en,depthBuffer:!1};this.main=new qt(4,4,{type:en,samples:t.msaa}),this.main.depthTexture=new bi(4,4,$n),this.ao=new qt(4,4,{depthBuffer:!1}),this.ao2=this.ao.clone(),this.ray=new qt(4,4,r),this.mips=[...Array(6)].map(()=>new qt(4,4,r)),this.ups=[...Array(5)].map(()=>new qt(4,4,r)),this.ldr=new qt(4,4,{depthBuffer:!1});let o="uniform vec2 uC;float lz(float d){return uC.x*uC.y/(uC.y-d*(uC.y-uC.x));}";this.uC=i(new Ge),this.mAO=pr(o+`uniform sampler2D tD;uniform vec2 uP,uR;float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}vec3 pos(vec2 u){float z=lz(texture2D(tD,u).r);return vec3((u*2.-1.)/uP*z,-z);}
      void main(){vec3 p=pos(uv_);if(-p.z>220.){gl_FragColor=vec4(1.);return;}vec3 a=pos(uv_+vec2(uR.x,0.))-p,b=p-pos(uv_-vec2(uR.x,0.)),c=pos(uv_+vec2(0.,uR.y))-p,d=p-pos(uv_-vec2(0.,uR.y));vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d));float rad=mix(.7,3.2,smoothstep(4.,60.,-p.z));vec2 sr=clamp(rad*uP/-p.z*.5,vec2(0.),vec2(.12));float ph=ign(gl_FragCoord.xy)*6.2832,o=0.;for(int i=0;i<12;i++){float t=(float(i)+.5)/12.,an=float(i)*2.39996+ph;vec3 s=pos(uv_+vec2(cos(an),sin(an))*sqrt(t)*sr)-p;float l=length(s)+1e-4;o+=max(dot(s/l,n)-.08-.0012*-p.z,0.)*max(1.-l/rad*.8,0.);}gl_FragColor=vec4(vec3(clamp(1.-o/12.*3.4,0.,1.)),1.);}`,{tD:i(null),uC:this.uC,uP:i(new Ge),uR:i(new Ge)}),this.mBl=pr(o+"uniform sampler2D tA,tD;uniform vec2 uR;void main(){float z=lz(texture2D(tD,uv_).r),s=0.,w=0.;for(int i=-2;i<=1;i++)for(int j=-2;j<=1;j++){vec2 u=uv_+(vec2(i,j)+.5)*uR;float q=lz(texture2D(tD,u).r),k=max(0.,1.-abs(q-z)/(.06*z+.05));s+=texture2D(tA,u).r*k;w+=k;}gl_FragColor=vec4(vec3(w>0.?s/w:1.),1.);}",{tA:i(null),tD:i(null),uC:this.uC,uR:i(new Ge)}),this.mRay=pr("uniform sampler2D tC,tD;uniform vec3 uS;void main(){vec2 d=(uS.xy-uv_)/22.;vec2 u=uv_+d*fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))));vec3 a=vec3(0.);float w=1.;for(int i=0;i<22;i++){if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.){float s=step(.99999,texture2D(tD,u).r);a+=min(texture2D(tC,u).rgb,vec3(5.))*s*w;}w*=.94;u+=d;}gl_FragColor=vec4(a/22.*uS.z,1.);}",{tC:i(null),tD:i(null),uS:i(new k)}),this.mDn=pr("uniform sampler2D tC;uniform vec2 uR;uniform float uF;vec3 s(vec2 o){vec3 c=min(texture2D(tC,uv_+o*uR).rgb,vec3(40.));return uF>.5?c/(1.+max(c.r,max(c.g,c.b))*.35):c;}void main(){vec3 c=s(vec2(0.))*.25+(s(vec2(-1.,-1.))+s(vec2(1.,-1.))+s(vec2(-1.,1.))+s(vec2(1.,1.)))*.125+(s(vec2(-2.,0.))+s(vec2(2.,0.))+s(vec2(0.,2.))+s(vec2(0.,-2.)))*.0625;gl_FragColor=vec4(max(c,0.),1.);}",{tC:i(null),uR:i(new Ge),uF:i(0)}),this.mUp=pr("uniform sampler2D tC,tB;uniform vec2 uR;uniform float uK;void main(){vec3 c=vec3(0.);for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)c+=texture2D(tC,uv_+vec2(i,j)*uR).rgb*(i==0?2.:1.)*(j==0?2.:1.);gl_FragColor=vec4(texture2D(tB,uv_).rgb+c/16.*uK,1.);}",{tC:i(null),tB:i(null),uR:i(new Ge),uK:i(1)}),this.mFin=pr(o+`uniform sampler2D tC,tB,tA,tY,tD;uniform sampler2D tM;uniform float uE,uT,uN,uV,uSp,uFade;uniform vec2 uR;
      vec3 agx(vec3 c){const mat3 a=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104);c=a*max(c,1e-6);c=clamp((log2(c)+12.47393)/16.5,0.,1.);vec3 x2=c*c,x4=x2*x2;return 15.5*x4*x2-40.14*x4*c+31.96*x4-6.868*x2*c+.4298*x2+.1191*c-.00232;}
      vec3 agxE(vec3 c){const mat3 m=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116);return m*c;}
      float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
      void main(){vec2 u=uv_;vec2 c0=u-.5;vec3 c;float av=0.;for(int i=0;i<5;i++)for(int j=0;j<4;j++){av+=log(dot(texture2D(tM,vec2((float(i)+.5)/5.,(float(j)+.4)/5.4)).rgb,vec3(.25,.6,.15))+.004);}av=exp(av/20.);float E=uE*clamp(pow(mix(.42,.085,uN)/av,.55),.62,mix(2.1,1.35,uN));if(uSp>.01){vec2 d=c0*dot(c0,c0)*.05*uSp;c=vec3(0.);float j=h(gl_FragCoord.xy+uT);for(int i=0;i<5;i++)c+=texture2D(tC,u-d*(float(i)+j)/5.).rgb;c/=5.;}else c=texture2D(tC,u).rgb;float z=lz(texture2D(tD,u).r);float ao=mix(texture2D(tA,u).r,1.,smoothstep(120.,220.,z));float lu=dot(c,vec3(.25,.6,.15));c*=mix(ao,1.,smoothstep(.6,2.2,lu*E)*.8);
      {vec2 q=uR*5.;c+=(texture2D(tY,u).rgb*2.+texture2D(tY,u+q*vec2(1.,.4)).rgb+texture2D(tY,u+q*vec2(-1.,-.4)).rgb+texture2D(tY,u+q*vec2(-.4,1.)).rgb+texture2D(tY,u+q*vec2(.4,-1.)).rgb+texture2D(tY,u+q*vec2(1.7,-1.5)).rgb+texture2D(tY,u+q*vec2(-1.7,1.5)).rgb)/8.;}vec3 b=texture2D(tB,u).rgb;c=mix(c,b,mix(.028,.075,uN))+b*mix(.008,.045,uN);c*=E*(1.-dot(c0,c0)*.38*uV);c=agx(c);
      float l=dot(c,vec3(.2126,.7152,.0722));vec3 sh=mix(vec3(.985,1.,1.035),vec3(.97,1.,1.06),uN),hi=mix(vec3(1.035,1.0,.955),vec3(1.02,1.,.98),uN);c*=mix(sh,hi,smoothstep(.15,.75,l));c=pow(max(c,0.),vec3(mix(1.56,1.32,uN)));l=dot(c,vec3(.2126,.7152,.0722));c=max(mix(vec3(l),c,mix(1.36,1.34,uN)),0.);c=agxE(c);c+=(h(gl_FragCoord.xy+fract(uT)*91.)-.5)*.018;gl_FragColor=vec4(clamp(c,0.,1.)*uFade,1.);}`,{tC:i(null),tM:i(null),tB:i(null),tA:i(null),tY:i(null),tD:i(null),uC:this.uC,uE:i(1),uT:i(0),uN:Be.uNight,uV:i(1),uSp:i(0),uFade:i(1),uR:i(new Ge)}),this.mFx=pr("uniform sampler2D tC;uniform vec2 uR;float L(vec3 c){return dot(c,vec3(.299,.587,.114));}void main(){vec3 m=texture2D(tC,uv_).rgb;float M=L(m),a=L(texture2D(tC,uv_+vec2(-1.,-1.)*uR).rgb),b=L(texture2D(tC,uv_+vec2(1.,-1.)*uR).rgb),c=L(texture2D(tC,uv_+vec2(-1.,1.)*uR).rgb),d=L(texture2D(tC,uv_+vec2(1.,1.)*uR).rgb);float mn=min(M,min(min(a,b),min(c,d))),mx=max(M,max(max(a,b),max(c,d)));if(mx-mn<max(.04,mx*.13)){vec3 n=(texture2D(tC,uv_+vec2(uR.x,0.)).rgb+texture2D(tC,uv_-vec2(uR.x,0.)).rgb+texture2D(tC,uv_+vec2(0.,uR.y)).rgb+texture2D(tC,uv_-vec2(0.,uR.y)).rgb)*.25;gl_FragColor=vec4(clamp(m+(m-n)*.28,0.,1.),1.);return;}vec2 g=vec2(-((a+b)-(c+d)),(a+c)-(b+d));float r=max((a+b+c+d)*.03125,.0078);float q=1./(min(abs(g.x),abs(g.y))+r);g=clamp(g*q,-8.,8.)*uR;vec3 A=.5*(texture2D(tC,uv_-g*.1667).rgb+texture2D(tC,uv_+g*.1667).rgb),B=A*.5+.25*(texture2D(tC,uv_-g*.5).rgb+texture2D(tC,uv_+g*.5).rgb);float l=L(B);gl_FragColor=vec4(l<mn||l>mx?A:B,1.);}",{tC:i(null),uR:i(new Ge)})}size(e,t){this.w=e,this.h=t,this.main.setSize(e,t);let n=this.q.ao?.5:.25;this.ao.setSize(e*n|0,t*n|0),this.ao2.setSize(e*n|0,t*n|0),this.ray.setSize(e>>2,t>>2),this.mips.forEach((i,r)=>i.setSize(Math.max(2,e>>r+1),Math.max(2,t>>r+1))),this.ups.forEach((i,r)=>i.setSize(Math.max(2,e>>r+1),Math.max(2,t>>r+1))),this.ldr.setSize(e,t)}pass(e,t){this.quad.material=e,this.r.setRenderTarget(t),this.r.render(this.scene,this.cam)}run(e,t){let n=this.main.depthTexture,i=this.main.texture,r=d=>d.uniforms;this.uC.value.set(e.near,e.far),this.q.ao?(r(this.mAO).tD.value=n,r(this.mAO).uP.value.set(e.projectionMatrix.elements[0],e.projectionMatrix.elements[5]),r(this.mAO).uR.value.set(1/this.w,1/this.h),this.pass(this.mAO,this.ao),r(this.mBl).tA.value=this.ao.texture,r(this.mBl).tD.value=n,r(this.mBl).uR.value.set(1/this.ao.width,1/this.ao.height),this.pass(this.mBl,this.ao2)):this.white||(this.white=1,this.r.setRenderTarget(this.ao2),this.r.setClearColor(16777215,1),this.r.clear());let o=Be.uSun.value.clone().multiplyScalar(1e3).add(e.position).project(e),l=new k;e.getWorldDirection(l);let a=Be.uNight.value?0:Math.max(0,l.dot(Be.uSun.value)-.15)*.62;r(this.mRay).uS.value.set(o.x*.5+.5,o.y*.5+.5,a),r(this.mRay).tC.value=i,r(this.mRay).tD.value=n,this.pass(this.mRay,this.ray);let c=i,h=this.w,f=this.h;this.mips.forEach((d,p)=>{r(this.mDn).tC.value=c,r(this.mDn).uR.value.set(1/h,1/f),r(this.mDn).uF.value=p?0:1,this.pass(this.mDn,d),c=d.texture,h=d.width,f=d.height});for(let d=4;d>=0;d--){let p=d===4?this.mips[5]:this.ups[d+1];r(this.mUp).tC.value=p.texture,r(this.mUp).tB.value=this.mips[d].texture,r(this.mUp).uR.value.set(1/p.width,1/p.height),r(this.mUp).uK.value=1,this.pass(this.mUp,this.ups[d])}let u=r(this.mFin);u.tC.value=i,u.tM.value=this.mips[5].texture,u.tB.value=this.ups[0].texture,u.tA.value=this.ao2.texture,u.tY.value=this.ray.texture,u.tD.value=n,u.uE.value=t.exposure,u.uT.value=t.t%100,u.uSp.value=t.speed,u.uFade.value=t.fade,u.uR.value.set(1/this.w,1/this.h),this.pass(this.mFin,this.ldr),r(this.mFx).tC.value=this.ldr.texture,r(this.mFx).uR.value.set(1/this.w,1/this.h),this.pass(this.mFx,null)}},lh=class{constructor(e){this.rt=new qt(4,4,{type:en,generateMipmaps:!0,minFilter:cn}),this.cam=new jt,this.q=e,Be.tRefl.value=this.rt.texture}size(e,t){this.rt.setSize(Math.max(8,e*this.q.mirror|0),Math.max(8,t*this.q.mirror|0)),Be.uRefl.value.set(Be.uRefl.value.x,1/e,1/t,0)}render(e,t,n,i){let r=n.matrixWorld.elements,o=this.cam,l=new k(-r[0],r[1],-r[2]),a=new k(r[4],-r[5],r[6]),c=new k(r[8],-r[9],r[10]);o.matrixAutoUpdate=!1,o.matrix.makeBasis(l,a,c).setPosition(r[12],2*i-r[13],r[14]),o.matrixWorld.copy(o.matrix),o.matrixWorldInverse.copy(o.matrix).invert(),o.matrixWorldAutoUpdate=!1,o.projectionMatrix.copy(n.projectionMatrix),o.projectionMatrixInverse.copy(n.projectionMatrixInverse),o.layers.set(0),o.near=n.near,o.far=n.far;let h=Be.tRefl.value;Be.tRefl.value=null,e.setRenderTarget(this.rt),e.setClearColor(0,1),e.clear(),e.render(t,o),Be.tRefl.value=h}};var Tn=k;function Sn(s,e,t,n,i=!1,r=!0){let o=[],l=[],a=[],c=[],h=[],f=(g,v,_,M,w=0)=>(o.push(...g),l.push(v[0]*127,v[1]*127,v[2]*127,0),a.push(_,M,.2,n),c.push(e+w*16,t,0,0),o.length/3-1),u=s[0].length,d=s.map(g=>{let v=[0];for(let _=0;_<u;_++)v.push(v[_]+Math.hypot(g[(_+1)%u][0]-g[_][0],g[(_+1)%u][2]-g[_][2]));return v}),p=(g,v)=>{let _=new Tn(...s[g][v]),M=new Tn(...s[g][(v+1)%u]),w=new Tn(...s[g+1][v]),b=new Tn(...s[g+1][(v+1)%u]),y=M.clone().add(b).sub(_).sub(w),S=w.clone().add(b).sub(_).sub(M);return y.cross(S).normalize()},x=d[0];for(let g=0;g<s.length-1;g++)for(let v=0;v<u;v++){let _=(v+1)%u,M=p(g,v),w=M;i&&(M=p(g,(v+u-1)%u).add(M).normalize(),w=p(g,v).add(p(g,_)).normalize());let b=i?x[u]:Math.max(.5,x[v+1]-x[v]),y=i?x[v]:0,S=i?x[v+1]:b;if(Math.hypot(s[g][_][0]-s[g][v][0],s[g][_][2]-s[g][v][2])+Math.hypot(s[g+1][_][0]-s[g+1][v][0],s[g+1][_][2]-s[g+1][v][2])<.02)continue;let I=[f(s[g][v],M.toArray(),y,b),f(s[g][_],w.toArray(),S,b),f(s[g+1][_],w.toArray(),S,b),f(s[g+1][v],M.toArray(),y,b)];h.push(I[0],I[1],I[2],I[0],I[2],I[3])}if(r){let g=s[s.length-1],v=g.reduce((w,b)=>[w[0]+b[0]/u,w[1]+b[1]/u,w[2]+b[2]/u],[0,0,0]),_=f(v,[0,1,0],0,1,1),M=g.map(w=>f(w,[0,1,0],w[0],w[2],1));for(let w=0;w<u;w++)h.push(_,M[w],M[(w+1)%u])}let m=new rt;return m.setAttribute("position",new He(o,3)),m.setAttribute("normal",new qe(new Int8Array(l),4,!0)),m.setAttribute("aWall",new He(a,4)),m.setAttribute("aSt",new qe(new Uint8Array(c),4)),m.setIndex(h),m}var dM=(s,e,t)=>[...Array(s)].map((n,i)=>{let r=-i/s*Math.PI*2,[o,l=0]=[].concat(e(i/s*Math.PI*2));return[Math.cos(r+l)*o,typeof t=="function"?t(i/s*Math.PI*2):t,Math.sin(r+l)*o]}),Bt=(s,e,t,n=0,i=0)=>{let r=i?[[s,-e+i],[s,e-i],[s-i,e-i],[s-i,e],[-s+i,e],[-s+i,e-i],[-s,e-i],[-s,-e+i],[-s+i,-e+i],[-s+i,-e],[s-i,-e],[s-i,-e+i]]:[[s,-e],[s,e],[-s,e],[-s,-e]],o=Math.cos(n),l=Math.sin(n);return r.reverse().map(([a,c])=>[a*o-c*l,t,a*l+c*o])};function d0(s,e,t,n){let i=T=>{let P=e.marks[T];return P?[P[0],-P[1]]:null},r=(T,P,D,R,A=0,C=0)=>{let U=new tt(T,P);return U.position.set(D,A,R),U.rotation.y=C,U.castShadow=U.receiveShadow=!0,s.add(U),U},o=(T,P,D,R,A=0)=>{let C=new Xe({color:T,roughness:P,metalness:D});return ke(C,U=>{U.fragmentShader=U.fragmentShader.replace("#include <emissivemap_fragment>",R?`totalEmissiveRadiance+=uNight*vec3(${R.join()})*${A.toFixed(2)}*(.8+.2*sin(gWP.y*.6+uTime*.4));`:"")},"lm"+T+(R||""))},l=o(11775654,.7,0,[.55,.3,.62],.35),a=o(9212310,.4,.8),c=o(14210768,.5,.1,[1,.8,.55],.35),h=o(13223874,.5,.2,[.9,.85,.7],.5),f;if(f=i(2)){let R=[],A=C=>C/72*590;for(let C=0;C<=72;C++){let U=A(C)/632,B=U*2.09,V=46*Math.pow(.545,U*1.05);R.push(dM(96,X=>{let J=Math.cos(3*X),W=Math.exp(-Math.pow(Math.atan2(Math.sin(X-.25),Math.cos(X-.25))/.075,2));return[V*(1+.1*J-.1*W),-B]},C===72?X=>592+40*(.5+.5*Math.cos(X-1.1)):A(C)))}r(Sn(R,3,200,632,!0,!1),t,...f),r(new Ke(17,22,560,32),a,f[0],f[1],280)}if(f=i(3)){let P=(A,C)=>{let U=[],B=[[41,0],[0,41],[-41,0],[0,-41]],V=Math.min(A,41-.01);return[[41,0],[41-V,V],[-(41-V),V],[-41,0],[-(41-V),-V],[41-V,-V]].reverse().map(([J,W])=>[J,C,W])},D=A=>A<40?41:41-33.5*Math.pow((A-40)/452,.92),R=[];for(let A=0;A<=432;A+=24)R.push(P(D(A),A));r(Sn(R,3,41,492),t,...f,0,.82);for(let A of[1,-1]){let C=[],U=B=>25-(B-432)*.1;for(let B=432;B<=474;B+=14){let V=D(B),X=16+(B-432)*.17;C.push([[41,-V*.2],[41,V*.2],[X+6,V],[X,V],[X,-V],[X+6,-V]].map(([J,W])=>[J*A,B,W*A]).reverse())}r(Sn(C,3,41,492),t,...f,0,.82)}r(Sn([P(D(474),474),P(D(492),492)],3,41,492),t,...f,0,.82)}if(f=i(4)){let T=0,P=27,D=[],R=[62,52,46,40,35,30,25,20,16,12,9,7,5];R.forEach((C,U)=>{D.push(Sn([Bt(P,P,T,0,4.5),Bt(P,P,T+C*.86,0,4.5),Bt(P+1.1,P+1.1,T+C,0,4.7)],3,66,421)),T+=C,P-=U<8?1.15:2.3}),D.push(Sn([Bt(4,4,T),Bt(1.4,1.4,T+22),Bt(.3,.3,420.5)],3,66,421)),r(Nt(D),t,...f,0,.25);let A=[];T=0,P=27,R.forEach((C,U)=>{for(let B=0;B<4;B++)for(let V of[-.55,-.2,.2,.55]){let X=new Yt(.5,C,1);X.translate(V*P,T+C/2,P+.4),X.rotateY(B*Math.PI/2),A.push(X)}T+=C,P-=U<8?1.15:2.3}),r(Nt(A),o(11120048,.35,.7,[1,.78,.45],.35),...f,0,.25)}if(f=i(1)){let T=ke(new Xe({roughness:.25,metalness:.35}),A=>{A.vertexShader=A.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position;`),A.fragmentShader=A.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
varying vec3 vO;`).replace("#include <map_fragment>","vec3 o=normalize(vO);float R=length(vO);vec2 g=vec2(atan(o.z,o.x)*R/2.1,asin(o.y)*R/2.1);g.x*=max(cos(asin(o.y)),.2);vec2 q=vec2(g.x+g.y*.5,g.y);vec2 f=abs(fract(q)-.5);float ln=smoothstep(.47-fwidth(q.x),.49,max(f.x,f.y));float band=smoothstep(.10,.08,abs(o.y));vec3 pk=mix(vec3(.52,.10,.17),vec3(.30,.08,.16),h21(floor(q)));diffuseColor.rgb=mix(mix(pk,vec3(.75,.72,.72),ln*.8),vec3(.05,.07,.09),band);totalEmissiveRadiance+=uNight*(mix(vec3(1.,.10,.42),vec3(.42,.16,1.),.5+.5*sin(uTime*.25+o.y*2.))*(.30+.9*step(.72,h21(floor(q)+floor(uTime*.7)))+ln*.9)+band*vec3(1.,.8,.5));")},"pearl"),P=(A,C,U)=>r(new ni(A,64,40),U,...f,C);P(25,93,T),P(22.5,272,T),P(7.5,341,T);let D=[],R=[];for(let A=0;A<3;A++){let C=A*2.0944+.4,U=new Ke(4.5,4.5,286,24);U.translate(Math.cos(C)*9,143,Math.sin(C)*9),D.push(U);let B=new Ke(3.5,3.5,104,18);B.translate(0,0,0);let V=new Tn(-Math.cos(C)*36,88,-Math.sin(C)*36),X=new ut().setFromUnitVectors(new Tn(0,1,0),V.clone().normalize());B.applyQuaternion(X),B.translate(Math.cos(C)*32,45,Math.sin(C)*32),D.push(B);let J=new ni(6,24,16);J.translate(Math.cos(C)*50,5,Math.sin(C)*50),R.push(J)}for(let A of[140,164,188,212,236]){let C=new ni(6,24,16);C.translate(0,A,0),R.push(C)}D.push(new Ke(33,36,9,48).translate(0,4.5,0)),r(Nt(D),l,...f),r(Nt(R),o(9056069,.3,.3,[1,.2,.5],.8),...f),r(Nt([new Ke(3.6,4.2,44,18).translate(0,314,0),new Ke(1.4,2.4,60,12).translate(0,378,0),new Ke(.5,1.1,62,8).translate(0,437,0)]),l,...f)}if(f=i(5)){let T=[Sn([Bt(8.5,8.5,0),Bt(8.5,8.5,52)],5,90,60),Sn([Bt(7,7,52),Bt(7,7,66)],5,90,66),Sn([Bt(5,5,66),Bt(5,5,73)],5,90,73),Sn([Bt(3.2,3.2,73),Bt(2.6,2.6,78)],5,90,79)],P=-.12;r(Nt(T),t,f[0]+6,f[1],0,P);let D=document.createElement("canvas");D.width=D.height=256;let R=D.getContext("2d");R.fillStyle="#efe6cf",R.beginPath(),R.arc(128,128,126,0,7),R.fill(),R.strokeStyle=R.fillStyle="#1c1712",R.lineWidth=7,R.beginPath(),R.arc(128,128,120,0,7),R.stroke();for(let X=0;X<12;X++)R.save(),R.translate(128,128),R.rotate(X*Math.PI/6),R.fillRect(-4,-108,8,24),R.restore();let A=new Date,C=(A.getUTCHours()+8)%12,U=A.getUTCMinutes();for(let[X,J,W]of[[(C+U/60)*Math.PI/6,62,12],[U*Math.PI/30,96,8]])R.save(),R.translate(128,128),R.rotate(X),R.fillRect(-W/2,-J,W,J+14),R.restore();let B=new Mi(D);B.colorSpace=bt;let V=ke(new Xe({map:B,roughness:.5,emissive:16769704,emissiveMap:B,emissiveIntensity:0}),X=>{X.fragmentShader=X.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.85,.55)*uNight*1.6;")},"clock");for(let X=0;X<4;X++){let J=P+X*Math.PI/2,W=r(new Qa(2.9,40),V,f[0]+6+Math.sin(J)*7.06,f[1]+Math.cos(J)*7.06,59.5,J)}}if(n[6]){let T=n[6].P,P=T.reduce((B,V)=>V[0]>B[0]?V:B),D=T.filter(B=>B[0]>P[0]-16),R=D.reduce((B,V)=>B+V[0],0)/D.length-5,A=D.reduce((B,V)=>B+V[1],0)/D.length,C=n[6].H;r(Sn([Bt(9,9,0),Bt(9,9,C+14)],5,120,C+14),t,R,-A,0,-.3);let U=new wi(12.2,19,4,1);U.rotateY(Math.PI/4),r(U,o(4161384,.55,.25,[.35,1,.65],.55),R,-A,C+14+9.5,-.3),r(new Ke(.1,.7,7,8),a,R,-A,C+14+21)}(f=i(8))&&(r(Sn([Bt(9,9,0),Bt(9,9,34)],5,77,34),t,...f,0,.3),r(Sn([Bt(6,6,34),Bt(5.5,5.5,52)],5,77,52),t,...f,0,.3),r(new Ke(.25,3.6,54,12),o(13081148,.3,.9,[1,.7,.25],.7),f[0],f[1],79));let u=T=>{let P=0,D=0;T.forEach((K,se)=>{let ue=T[(se+1)%T.length],he=Math.hypot(ue[0]-K[0],ue[1]-K[1]);he>D&&(D=he,P=se)});let R=T[P],A=T[(P+1)%T.length],C=[(A[0]-R[0])/D,(A[1]-R[1])/D],U=T.map(K=>(K[0]-R[0])*C[0]+(K[1]-R[1])*C[1]),B=T.map(K=>-(K[0]-R[0])*C[1]+(K[1]-R[1])*C[0]),V=Math.min(...U),X=Math.max(...U),J=Math.min(...B),W=Math.max(...B);return{at:(K,se)=>{let ue=V+(X-V)*K,he=J+(W-J)*se;return[R[0]+C[0]*ue-C[1]*he,-(R[1]+C[1]*ue+C[0]*he)]},W:X-V,D:W-J,ry:Math.atan2(C[1],C[0])}},d=(T,P,D=1)=>{let R=T.reduce((A,C)=>[A[0]+C[0]/T.length,A[1]+C[1]/T.length],[0,0]);return T.map(A=>[R[0]+(A[0]-R[0])*D,P,-(R[1]+(A[1]-R[1])*D)])},p=(T,P,D,R,A,C=D)=>Sn([d(T,P),d(T,D)],R,A,C),x=(T,P,D,R,A,C,U,B,V,X,J=1)=>r(Sn([Bt(D,R,A),Bt(D*J,R*J,C)],B,V,X),t,T,P,0,U),m=(T,P,D,R,A,C,U,B)=>r(new Yt(R,A,C),B,T,P,D??0,U),g=(T,P=.7,D=0)=>o(T,P,D),v=(T,P,D,R,A,C,U,B)=>r(new Yt(A,R-D,C),B,T,P,(D+R)/2,U),_=g(13221282),M=g(12169892),w=g(5078892,.6,.2),b=g(3816770,.75),y=o(15000284,.55,0,[1,.9,.7],.3),S=o(13212216,.3,.85,[1,.72,.25],.55),I=(()=>{let T=new Lt({color:2373180,roughness:.08,metalness:.1});return ke(T,P=>{P.fragmentShader=P.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=vec3(1.,.82,.55)*uNight*.5*step(.5,h21(floor(vec2(gWP.x+gWP.z,gWP.y)*.35)));")},"lmglass")})(),E;if(E=n[10]){let T=u(E.P),P=E.H,D=null;for(let[U,B]of[[.5,0],[.5,1],[0,.5],[1,.5]]){let V=T.at(U,B);(!D||V[0]>D[0])&&(D=V)}let R=T.at(.5,.5),A=D[0]+(R[0]-D[0])*.26,C=D[1]+(R[1]-D[1])*.26;x(A,C,13,13,P-1,P+7,T.ry,5,60,P+7),r(new Ke(9.6,10.2,8,40),_,A,C,P+10.5);for(let U=0;U<16;U++){let B=U/16*6.283;r(new Ke(.55,.6,7.4,10),_,A+Math.cos(B)*10.6,C+Math.sin(B)*10.6,P+10.6)}r(new Ke(11.6,11.6,.9,40),_,A,C,P+14.7),r(new ni(9.7,40,20,0,6.3,0,1.571).scale(1,1.02,1),g(9210496,.65),A,C,P+15),r(new Ke(1.3,1.6,3.4,12),_,A,C,P+26),r(new wi(1.7,2.4,12),_,A,C,P+28.8),r(new Ke(.08,.1,9,6),a,A,C,P+34)}if(E=n[11]){let T=u(E.P),P=T.at(.5,.5),D=T.W/2,R=T.D/2;for(let[A,C,U,B]of[[1,1,0,12],[.8,.84,12,52],[.6,.7,52,62],[.46,.56,62,71],[.32,.42,71,78],[.18,.28,78,84]])x(P[0],P[1],D*A,R*C,U,B,T.ry,9,178,200);r(new Ke(.12,.3,16,8),a,P[0],P[1],91)}if(E=n[12]){let T=u(E.P),P=T.at(.5,.5),D=Math.min(T.W,T.D)/2;for(let[R,A,C]of[[1,0,5.5],[.93,5.5,11],[.86,11,15]])v(P[0],P[1],A,C,D*2*R,D*2*R,T.ry,_);r(new Ke(D*.62,D*.6,9,64),M,P[0],P[1],19.5),r(new Ke(D*.8,D*.66,3.6,64),_,P[0],P[1],25.4),r(new Ke(D*.8,D*.8,1.6,64),_,P[0],P[1],28),r(new ni(D*.42,40,12,0,6.3,0,1.2).scale(1,.28,1),I,P[0],P[1],26.6);for(let R=0;R<4;R++){let A=T.ry+R*Math.PI/2;r(new eo(7.4,1.35,10,30,Math.PI),_,P[0]+Math.sin(A)*D*.77,P[1]+Math.cos(A)*D*.77,28).rotation.set(0,A,0);let U=r(new Yt(16,11,.6),I,P[0]+Math.sin(A)*D*1.003,P[1]+Math.cos(A)*D*1.003,5.6);U.rotation.y=A}}if(E=n[13]){let T=u(E.P),P=T.at(.5,.5),D=T.W*.8,R=T.D*.78;v(P[0],P[1],0,18,D*.84,R*.8,T.ry,I),v(P[0],P[1],0,1.6,D,R,T.ry,M),v(P[0],P[1],18,26,D*.52,R*.72,T.ry,y);for(let B of[-1,1])for(let V of[-1,1]){let X=B*D*.33,J=V*R*.3,W=Math.cos(T.ry),K=Math.sin(T.ry);v(P[0]+X*W+J*K,P[1]-X*K+J*W,0,34,7,7,T.ry,y)}let A=24,C=new Yt(D*1.06,3.2,R*.96,A,1,1),U=C.attributes.position;for(let B=0;B<U.count;B++){let V=U.getX(B)/(D*.53);U.setY(B,U.getY(B)*(1-.55*Math.abs(V))+9.5*V*V)}C.computeVertexNormals(),r(C,y,P[0],P[1],31,T.ry)}if(E=n[14]){let T=u(E.P),P=E.H;for(let[D,R]of[[.2,.2],[.8,.2],[.2,.8],[.8,.8]]){let A=T.at(D,R),C=Math.min(T.W,T.D)*.4;v(A[0],A[1],P-1,P+5,C*.3,C*.3,T.ry,y),r(new Ke(C*.74,C*.22,4.6,4).rotateY(Math.PI/4),y,A[0],A[1],P+6.6,T.ry)}}if(E=n[15]){let T=E.P.reduce((V,X)=>X[0]-X[1]<V[0]-V[1]?X:V),P=E.P.reduce((V,X)=>[V[0]+X[0]/E.P.length,V[1]+X[1]/E.P.length],[0,0]),D=Math.hypot(P[0]-T[0],P[1]-T[1]),R=T[0]+(P[0]-T[0])/D*9,A=-(T[1]+(P[1]-T[1])/D*9),C=o(14929818,.7,0,[1,.75,.35],.5),U=E.H,B=8;for(let V of[8.5,7,6,5]){r(new Ke(B*.62,B*.62,V,12),C,R,A,U+V/2);for(let X=0;X<12;X++){let J=X/12*6.283;r(new Ke(.34,.38,V,8),C,R+Math.cos(J)*B*.92,A+Math.sin(J)*B*.92,U+V/2)}r(new Ke(B*1.05,B*1.05,.7,12),C,R,A,U+V),U+=V,B*=.78}r(new wi(B*.9,5,12),C,R,A,U+2.8),r(new Ke(.06,.15,6,6),a,R,A,U+8)}if(E=n[17]){let T=u(E.P),P=T.at(.5,.5),D=T.W/2,R=T.D/2;for(let[A,C,U]of[[1,.55,40],[.8,.75,50],[.62,.92,60],[.46,.98,69],[.26,.8,77]])x(P[0],P[1],D*A,R*C,0,U,T.ry,9,178,200)}if(E=n[18]){let T=E.P.reduce((U,B)=>B[0]+B[1]*-1>U[0]+U[1]*-1?B:U),P=E.P.reduce((U,B)=>[U[0]+B[0]/E.P.length,U[1]+B[1]/E.P.length],[0,0]),D=Math.hypot(P[0]-T[0],P[1]-T[1]),R=T[0]+(P[0]-T[0])/D*11,A=-(T[1]+(P[1]-T[1])/D*11),C=u(E.P).ry;x(R,A,7.5,7.5,E.H-1,E.H+11,C,5,60,70),x(R,A,5,5,E.H+11,E.H+17,C,5,60,70),r(new ni(4.6,24,14,0,6.3,0,1.6).scale(1,1.25,1),w,R,A,E.H+17),r(new Ke(.9,1.2,3,10),w,R,A,E.H+24),r(new wi(.6,5,8),w,R,A,E.H+28)}if(E=n[19]){r(p(E.P,0,26,4,90,26),t,0,0);let T=u(E.P),P=T.at(.5,.5),D=T.ry,R=21;x(P[0],P[1],R,R,0,146,D,3,200,285),x(P[0],P[1],R*.94,R*.94,146,236,D+Math.PI/4,3,200,285,.97);for(let A=0;A<4;A++){let C=new rt,U=A*Math.PI/2,B=49,V=R*.9,X=[[-V,0,V],[V,0,V],[1.2,B,2.4],[-1.2,B,2.4],[-V*.55,0,V*.72],[V*.55,0,V*.72]].map(([W,K,se])=>[W*Math.cos(U)+se*Math.sin(U),K,-W*Math.sin(U)+se*Math.cos(U)]),J=[];for(let W of[[0,1,2],[0,2,3],[1,0,4],[1,4,5],[1,5,2],[4,0,3],[5,4,3],[5,3,2]])for(let K of W)J.push(...X[K]);C.setAttribute("position",new He(J,3)),C.computeVertexNormals(),r(C,a,P[0],P[1],236,D+Math.PI/4)}r(new Ke(.3,.8,14,8),a,P[0],P[1],285)}if(E=n[21]){r(p(E.P,0,48,4,31,48),t,0,0);let T=u(E.P),P=T.at(.62,.5),D=Math.min(23,T.D*.26);r(Sn([Bt(D*1.25,D*.72,0),Bt(D*1.25,D*.72,205),Bt(D*1,D*.55,246)],3,66,333),t,P[0],P[1],0,T.ry);for(let R of[-1,1]){let A=P[0]+Math.cos(T.ry)*R*D*.62,C=P[1]-Math.sin(T.ry)*R*D*.62;r(new Ke(.5,1.7,90,12),a,A,C,288),r(new Ke(2.6,2.6,26,16),a,A,C,246)}}if(E=n[22]){let T=u(E.P),P=T.at(0,.5),D=T.at(1,.5),R=P[0]>D[0]?0:1;for(let A of[.22,.78]){let C=T.at(R?.95:.05,A);x(C[0],C[1],4.6,4.6,0,33,T.ry,9,60,200);for(let[U,B]of[[-1,-1],[1,-1],[1,1],[-1,1]])r(new wi(1,7,6),M,C[0]+(U*Math.cos(T.ry)+B*Math.sin(T.ry))*4.1,C[1]+(-U*Math.sin(T.ry)+B*Math.cos(T.ry))*4.1,36);r(new wi(4.5,27,8),b,C[0],C[1],46.5)}}if(E=n[23]){let T=u(E.P),P=T.at(.5,.5),D=T.W/2,R=T.D/2;x(P[0],P[1],D,R,0,48,T.ry,5,60,90),x(P[0],P[1],D*.8,R*.86,48,60,T.ry,5,60,90);let A=new Ke(.5,1,7,4,5).rotateY(Math.PI/4),C=A.attributes.position;for(let U=0;U<C.count;U++){let B=(C.getY(U)+3.5)/7,V=1.35*(.42+.58*(1-B)**1.7)/(1-.5*B);C.setX(U,C.getX(U)*D*.86*V),C.setZ(U,C.getZ(U)*R*.92*V)}A.computeVertexNormals(),r(A,g(3108732,.4,.15),P[0],P[1],63,T.ry)}if(E=n[24]){let T=u(E.P),P=[[0,0],[1,0],[0,1],[1,1]].map(([U,B])=>T.at(U,B)).sort((U,B)=>U[0]-B[0])[0],D=T.at(.5,.5),R=Math.hypot(D[0]-P[0],D[1]-P[1]),A=P[0]+(D[0]-P[0])/R*7,C=P[1]+(D[1]-P[1])/R*7;x(A,C,4.4,4.4,0,40,T.ry,9,60,200);for(let[U,B]of[[-1,-1],[1,-1],[1,1],[-1,1]])v(A+(U*Math.cos(T.ry)+B*Math.sin(T.ry))*3.9,C+(-U*Math.sin(T.ry)+B*Math.cos(T.ry))*3.9,40,43.5,1.3,1.3,T.ry,M)}{let D=0,R=6.2;for(let A=0;A<5;A++){x(-3186,578,R,R,D,D+6.2,.1,8,200,60);let C=new Ke(R*.72,R*1.95,1.8,4).rotateY(Math.PI/4);r(C,S,-3186,578,D+6.8,.1),D+=7,R*=.9}r(new wi(R*.9,13,16),S,-3186,578,D+7)}let F=(T,P,D,R)=>{let A=D.clone().sub(P),C=A.length(),U=new ut().setFromUnitVectors(new Tn(0,1,0),A.normalize()),B=new Yt(R,C,R);B.applyQuaternion(U),B.translate((P.x+D.x)/2,(P.y+D.y)/2,(P.z+D.z)/2),T.push(B)};{let T=new Tn(1133,0,-1601),P=new Tn(1161,0,-1706),D=P.clone().sub(T),R=D.length();D.normalize();let A=new Tn(-D.z,0,D.x),C=[];for(let U of[-1,1])for(let[B,V]of[[0,.5],[.5,1]]){let J=K=>T.clone().addScaledVector(D,R*(B+(V-B)*K/8)).addScaledVector(A,U*6.6).setY(1.6),W=K=>J(K).setY(1.6+8.4*Math.sin(Math.PI*Math.min(1,Math.max(0,K/8)))**.62);for(let K=0;K<8;K++)F(C,J(K),J(K+1),.55),F(C,W(K),W(K+1),.6),K&&F(C,J(K),W(K),.34),K>0&&K<7&&F(C,K<8/2?W(K):J(K),K<8/2?J(K+1):W(K+1),.26),U===1&&K>1&&K<7&&F(C,W(K),W(K).addScaledVector(A,-13.2),.34)}r(Nt(C),o(7305856,.5,.5,[.35,.55,1],.6),0,0)}let O=(T,P,D,R,A,C)=>{let U=new Tn(T[0],0,-T[1]),B=new Tn(P[0],0,-P[1]),V=B.clone().sub(U),X=V.length();V.normalize();let J=new Tn(-V.z,0,V.x),W=[],K=[];for(let ue of D){let he=U.clone().addScaledVector(V,X*ue),Ee=(me,re)=>he.clone().addScaledVector(J,me).setY(re);for(let me of[-1,1]){F(W,Ee(me*A*.8,0),Ee(me*A,C),6),F(W,Ee(me*A,C),Ee(me*A*.42,R),4.6);for(let re=1;re<=11;re++)for(let ze of[-1,1]){let We=re/11.5*X*(ue<.5?ze<0?ue:.5-ue:ze>0?1-ue:ue-.5)*.98;F(K,Ee(me*A*.45,R-8-(11-re)*3),Ee(me*(A-1.5),C+1).addScaledVector(V,ze*We),.3)}}F(W,Ee(-A,C-4),Ee(A,C-4),4),F(W,Ee(-A*.5,R*.86),Ee(A*.5,R*.86),3.4)}r(Nt(W),c,0,0);let se=r(Nt(K),h,0,0);se.castShadow=!1};O([2230,-2384],[2971,-2695],[.215,.785],150,17,46),O([6110,3275],[6681,2752],[.1,.9],200,18,46);{let T=new Tn(138,0,4003),P=new Tn(379,0,4705),D=P.clone().sub(T),R=D.length();D.normalize();let A=new Tn(-D.z,0,D.x),C=[],U=[],B=34,V=(X,J)=>{let W=X/B,K=Math.sin(Math.PI*W);return T.clone().addScaledVector(D,R*(.1+.8*W)).addScaledVector(A,J*(24-12*K)).setY(4+104*Math.pow(K,.92))};for(let X of[-1,1])for(let J=0;J<B;J++){F(C,V(J,X),V(J+1,X),4.2);let W=V(J,X);W.y>50&&J%1===0&&F(U,W,T.clone().addScaledVector(D,R*(.1+.8*J/B)).addScaledVector(A,X*13.5).setY(46),.32),X>0&&W.y>56&&J%2===0&&F(C,W,V(J,-1),2.2)}r(Nt(C),c,0,0),r(Nt(U),h,0,0)}}var St=k,mr=new St(1,0,0),Eo=new St(0,1,0),vs=new ut,An=new ut,Qi=new St,ch=new St,Ro=new St,p0={bike:{paint:742744,R:.345,sit:[1.008,-.185],up:[1.1,-.02],grip:[.263,.348,-.042],bar:[.115,.005,-.04],palm:-.42,bend:.36,far:[.03,1,-.14],rise:.11},ebike:{paint:14275264,R:.232,sit:[.842,-.205],up:[.842,-.205],grip:[.274,.236,-.124],bar:[.135,-.002,-.043],palm:-.3,bend:.13,far:[.06,.82,-.16],rise:.17,foot:[.092,.409,.155]}},hh=class{constructor(e,t,n,i){this.root=new Wt,this.lean=new Wt,this.pitch=new Wt,this.root.add(this.lean),this.lean.add(this.pitch),e.add(this.root),this.body=t.scene,this.pitch.add(this.body),this.lights=[],this.veh={};for(let[o,l]of[["bike",n],["ebike",i]]){let a=l.scene,c=u=>a.getObjectByName(u)||null,h=this.veh[o]={fit:p0[o],bike:a,steer:c("bike_steer"),wf:c("wheel_front"),wr:c("wheel_rear"),crank:c("crank"),pa:c("pedal_a"),pb:c("pedal_b")},f=null;h.steer.updateMatrixWorld(),h.steer.attach(h.wf),this.pitch.add(a),a.traverse(u=>{if(!u.isMesh)return;u.castShadow=u.receiveShadow=!0,u.layers.set(1),u.layers.enable(0);let d=u.material;if(d.name=d.name.replace(/\.\d+$/,""),d.name==="paint"){let p=new Lt({color:p0[o].paint,roughness:.35,metalness:o==="bike"?.35:.05,clearcoat:1,clearcoatRoughness:.06,name:"paint"});u.material=f||=ke(p,null,"pt")}else if(!d.userData.l){d.userData.l=1;let p=d.name==="taillight"?"vec3(6.,.12,.06)*(.12+uNight)":d.name==="headlight"?"vec3(6.,5.6,4.6)*(.05+uNight)":d.name==="screen"?"vec3(.10,.42,.50)*(.5+uNight)":d.name==="reflector"?"vec3(.9,.25,.02)*uNight*.4":null;ke(d,p&&(x=>{x.fragmentShader=x.fragmentShader.replace("#include <emissivemap_fragment>",`totalEmissiveRadiance+=${p};`)}),"bk"+d.name),d.name==="steel"&&(d.roughness=.3)}})}this.use("bike"),this.body.traverse(o=>{o.isBone&&((this.B||={})[o.name]=o),o.isMesh&&(o.castShadow=o.receiveShadow=!0,o.frustumCulled=!1,o.layers.set(1),o.layers.enable(0),o.material=pM(o.material))}),this.body.updateMatrixWorld(!0),this.rest={},this.restM={};for(let o in this.B){let l=this.B[o];this.restM[o]=l.matrixWorld.clone(),this.rest[o]={q:l.quaternion.clone(),p:l.position.clone(),w:l.getWorldQuaternion(new ut)}}let r=o=>this.B[o].getWorldPosition(new St);this.len={};for(let o of["l","r"])this.len[o]={a:[r("upperarm_"+o).distanceTo(r("lowerarm_"+o)),r("lowerarm_"+o).distanceTo(r("hand_"+o))],g:[r("thigh_"+o).distanceTo(r("calf_"+o)),r("calf_"+o).distanceTo(r("foot_"+o))]};this.sp=this.pitch,this.free=new Xt,this.scene=e,this.pel0=r("pelvis"),this.ck=0,this.stand=0,this.t=0}use(e){let t=this.veh[e];Object.assign(this,t),this.kind=e;for(let n in this.veh)this.veh[n].bike.visible=n===e}rot(e,t,n){let i=this.B[e];i.parent.getWorldQuaternion(An),this.inv.copy(this.pitchQ).invert(),An.premultiply(this.inv),vs.setFromAxisAngle(t,n);let r=An.clone().multiply(i.quaternion).premultiply(vs);i.quaternion.copy(An.invert().multiply(r)),i.updateMatrixWorld(!0)}pos(e,t){return this.sp.worldToLocal(this.B[e].getWorldPosition(t))}aim(e,t,n){this.pos(e,Qi),this.pos(t,ch),ch.sub(Qi).normalize(),Ro.copy(n).sub(Qi).normalize();let i=new ut().setFromUnitVectors(ch,Ro),r=this.B[e];r.parent.getWorldQuaternion(An),this.inv.copy(this.pitchQ).invert(),An.premultiply(this.inv);let o=An.clone().multiply(r.quaternion).premultiply(i);r.quaternion.copy(An.invert().multiply(o)),r.updateMatrixWorld(!0)}limb(e,t,n,i,r,[o,l]){let a=this.pos(e,new St),c=i.clone().sub(a),h=c.length(),f=(o+l)*.998;h>f&&(c.multiplyScalar(f/h),h=f);let u=c.clone().normalize(),d=Ce((o*o+h*h-l*l)/(2*o*h),-1,1),p=r.clone().addScaledVector(u,-r.dot(u)).normalize(),x=a.clone().addScaledVector(u,o*d).addScaledVector(p,o*Math.sqrt(1-d*d));this.aim(e,t,x),this.aim(t,n,a.add(c))}world(e,t,n,i=0){let r=this.B[e];r.parent.getWorldQuaternion(An),this.inv.copy(this.pitchQ).invert(),An.premultiply(this.inv);let o=this.rest[t].w.clone().premultiply(vs.setFromAxisAngle(mr,n)).premultiply(new ut().setFromAxisAngle(Eo,i));r.quaternion.copy(An.invert().multiply(o)),r.updateMatrixWorld(!0)}setClips(e){this.cl=e;let t=[...e.names].sort((n,i)=>this.depth(n)-this.depth(i));this.order=t;for(let n of["walk","getup","idle"])e[n].Q=e[n].q.map(i=>Object.fromEntries(i.map((r,o)=>[e.names[o],new ut(...r)])))}depth(e){let t=0,n=this.B[e];for(;n.parent;)t++,n=n.parent;return t}sample(e,t,n,i){let r=this.cl[e],o=r.Q.length;t=i?(t%1+1)%1*o:Ce(t,0,1)*(o-1);let l=Math.floor(t)%o,a=i?(l+1)%o:Math.min(o-1,l+1),c=t%1,h=new ut().setFromAxisAngle(Eo,n.yaw),f={};for(let d of this.order)f[d]=r.Q[l][d].clone().slerp(r.Q[a][d],c).premultiply(h).multiply(this.rest[d].w);let u=new St(...r.p[l]).lerp(new St(...r.p[a]),c).applyQuaternion(h);return{Q:f,p:u.add(Ro.set(n.x,n.y,n.z))}}grab(){let e={};for(let t of this.order)e[t]=this.B[t].getWorldQuaternion(new ut);return{Q:e,p:this.B.pelvis.getWorldPosition(new St)}}mix(e,t,n){let i={};for(let r of this.order)i[r]=e.Q[r].clone().slerp(t.Q[r],n);return{Q:i,p:e.p.clone().lerp(t.p,n)}}apply(e){for(let n in this.rest)this.B[n].quaternion.copy(this.rest[n].q),this.B[n].position.copy(this.rest[n].p);this.body.updateMatrixWorld(!0);let t=this.B.pelvis;t.position.copy(t.parent.worldToLocal(Qi.copy(e.p)));for(let n of this.order){let i=this.B[n];i.parent.getWorldQuaternion(An),i.quaternion.copy(An.invert().multiply(e.Q[n])),i.updateMatrixWorld(!0)}}handTo(e,t,n){let i=e==="l"?1:-1,r=this.B["hand_"+e].getWorldPosition(new St);this.limb("upperarm_"+e,"lowerarm_"+e,"hand_"+e,r.lerp(t,n),new St(-.2,-1,-.2).add(Qi.set(Math.cos(this.ayaw)*i*.5,0,-Math.sin(this.ayaw)*i*.5)),this.len[e].a)}off(e){e&&this.sp!==this.free?(this.scene.add(this.body),this.body.position.set(0,0,0),this.body.rotation.set(0,0,0),this.sp=this.free):!e&&this.sp!==this.pitch&&(this.pitch.add(this.body),this.sp=this.pitch)}hold(e,t,n,i,r,o=1){if(!this.hf){this.hf={};for(let p of["l","r"]){let x=b=>new St().setFromMatrixPosition(this.restM[b+"_"+p]),m=x("hand"),g=x("pinky_01").sub(x("index_01")).normalize(),v=x("middle_01").sub(m),_=v.clone().addScaledVector(g,-v.dot(g)).normalize(),M=new St().crossVectors(g,_),w=Math.sign(M.y);this.hf[p]={K:g,F:_,U:M,sg:w,c:new St().addScaledVector(_,.079).addScaledVector(M,-.039*w).addScaledVector(g,v.dot(g)+.012)}}}let l=this.hf[e],a=n.clone().normalize(),c=i.clone().addScaledVector(a,-i.dot(a)).normalize(),h=new St().crossVectors(a,c),f=new ut().setFromRotationMatrix(new Ae().makeBasis(a,c,h).multiply(new Ae().makeBasis(l.K,l.F,l.U).transpose())),u=t.clone().sub(l.c.clone().applyQuaternion(f));o<1&&u.lerpVectors(this.pos("hand_"+e,new St),u,o),this.limb("upperarm_"+e,"lowerarm_"+e,"hand_"+e,u,r,this.len[e].a);let d=this.B["hand_"+e];d.parent.getWorldQuaternion(An),this.inv.copy(this.pitchQ).invert(),An.premultiply(this.inv),d.quaternion.slerp(An.invert().multiply(f).multiply(this.rest["hand_"+e].w),o),d.updateMatrixWorld(!0)}onFoot(e,t){let n=t.av,i=t.mode,r=()=>{let a=this.sample("walk",n.ph,n,!0),c=this.sample("idle",0,n);return this.mix(c,a,Ce(Math.abs(n.v)/.55,0,1))};this.ayaw=n.yaw;let o,l=0;if(i!==this.pm&&(this.from=this.last||this.grab(),this.pm=i),i==="fall"){let a=this.sample("getup",0,n),c=ji(0,.62,t.mt);o=this.mix(this.from,a,c),o.p.y+=Math.sin(Math.PI*Ce(t.mt/.62,0,1))*.16+(t.mt>.62?Math.exp(-(t.mt-.62)*9)*Math.abs(Math.sin((t.mt-.62)*16))*.05:0)}else if(i==="getup")o=this.sample("getup",t.mt/t.w.getupTime,n);else if(i==="fetch"){if(o=this.mix(this.from,r(),ji(0,.3,t.mt)),t.lifting!==void 0){let a=t.lifting,c=ji(0,.4,a)*(1-ji(.5,1.25,a));o.p.y-=c*.2;for(let[h,f]of[["spine_01",.28],["spine_02",.3],["spine_03",.25],["neck_01",.1],["pelvis",.35]]){vs.setFromAxisAngle(Qi.set(Math.cos(n.yaw),0,-Math.sin(n.yaw)),c*f*1.3);for(let u of h==="pelvis"?["pelvis"]:[h])o.Q[u].premultiply(vs)}l=ji(.1,.45,a)}}else if(i==="walk"){o=r(),l=1;for(let a of["spine_02","spine_03"])o.Q[a].premultiply(vs.setFromAxisAngle(Eo,-.14))}else{let a=this.ride0,c=r(),h=ji(0,.8,t.mt),f=i==="mount"?h:1-h;o=this.mix(c,a,f),o.p.y+=Math.sin(Math.PI*f)*.13;let u=Math.sin(Math.PI*f)*1.15;vs.setFromAxisAngle(Qi.set(Math.sin(t.yaw),0,Math.cos(t.yaw)),-u);let d=(t.bs||1)>0?"r":"l";d==="l"&&vs.invert();for(let p of["thigh_","calf_","foot_"])o.Q[p+d].premultiply(vs);l=1}if(this.off(!0),this.free.updateMatrixWorld(!0),this.pitchQ=new ut,this.inv=new ut,this.apply(o),this.last={Q:o.Q,p:o.p.clone()},l>0){this.steer.updateWorldMatrix(!0,!1);let a=t.bs||1,c=a>0?"l":"r",h=a>0?"r":"l",f=this.steer.getWorldQuaternion(new ut),u=m=>this.steer.localToWorld(new St(this.fit.grip[0]*m,this.fit.grip[1],this.fit.grip[2])),d=m=>new St(this.fit.bar[0]*m,this.fit.bar[1],this.fit.bar[2]).applyQuaternion(f),p=new St(0,this.fit.palm,1).applyQuaternion(f),x=m=>new St(-.2,-1,-.2).add(Qi.set(Math.cos(this.ayaw)*m*.5,0,-Math.sin(this.ayaw)*m*.5));this.hold(c,u(a),d(a),p,x(a),l),i==="walk"||i==="fetch"?this.handTo(h,this.pitch.localToWorld(new St(...this.fit.far)),l):this.hold(h,u(-a),d(-a),p,x(-a),l)}}pose(e,t){let n=t.b&&t.b.mode!=="ride"&&this.cl;n||(this.off(!1),this.pm=this.last=null),this.t+=e,this.root.position.set(t.x,t.y,t.z),this.root.rotation.y=t.yaw,this.lean.rotation.z=t.lean,this.pitch.rotation.x=-t.pitch;let i=this.fit,r=i.R,o=!this.crank;this.wf.rotation.x+=t.v*e/r,this.wr.rotation.x+=t.v*e/r,t.pedal&&(this.ck+=e*Ce(t.v/3.6*3.6,1.5,9.6)*.92),o?t={...t,pedal:!1,sprint:!1,tuck:0,hop:0}:this.crank.rotation.x=this.ck,this.steer.rotation.set(0,0,0),this.steer.rotateOnAxis(Qi.set(0,.957,-.29).normalize(),-t.steer*1),this.stand=vt(this.stand,t.sprint||t.air||t.hop>0?1:0,6,e);let l=this.stand,a=ch.set(0,.285,0).clone(),c=Math.cos(this.ck),h=Math.sin(this.ck),f=(_,M)=>new St(_*.118,.285+M*c*.17,M*h*.17),u=f(-1,-1),d=f(1,1);if(o||(this.pa.position.copy(u),this.pb.position.copy(d)),this.root.position.y+=Math.sin(Math.min(1.5,Math.abs(t.lean)))**4*i.rise,n&&t.b.mode!=="mount"&&t.b.mode!=="dismount"){this.root.updateMatrixWorld(!0),this.onFoot(e,t.b);return}n&&this.off(!1);for(let _ in this.rest){let M=this.B[_];M.quaternion.copy(this.rest[_].q),M.position.copy(this.rest[_].p)}let p=Math.sin(this.ck*2)*.008*(t.pedal?1:0),x=Math.sin(this.ck)*(t.pedal?Zt(.008,.045,l):0),m=t.hop>0?t.hop*.16:t.air?.06:0;this.body.position.set(x*.6,Zt(i.sit[0],i.up[0],l)-this.pel0.y+p-m-t.bump*.5,Zt(i.sit[1],i.up[1],l)-this.pel0.z-m*.8),this.root.updateMatrixWorld(!0),this.pitchQ=this.pitch.getWorldQuaternion(new ut),this.inv=new ut;let g=Zt(i.bend,i.bend+.26,l)+t.tuck*.26+m,v=Math.sin(this.t*2.2)*.008;this.rot("pelvis",mr,g*.55),this.rot("pelvis",Ro.set(0,0,1),x*.9),this.rot("spine_01",mr,g*.2),this.rot("spine_02",mr,g*.3+v),this.rot("spine_03",mr,g*.3),this.rot("spine_02",Eo,-t.steer*.35-x*.8),this.rot("neck_01",mr,-g*.62-.02),this.rot("head",mr,-g*.55+.03),this.rot("head",Eo,Ce(t.look-t.steer*1.1,-.9,.9)),this.rot("head",Ro.set(0,0,1),-t.lean*.55);for(let[_,M,w]of[["l",1,d],["r",-1,u]]){let b=w.y-.285,y=Ce(-.2+b*1.4*(t.pedal?1:.3),-.6,.3),S=o?new St(M*i.foot[0],i.foot[1],i.foot[2]):w.clone().add(Qi.set(M*-.006,.092+.02*Math.max(0,b)*5,-.105));this.limb("thigh_"+_,"calf_"+_,"foot_"+_,S,o?new St(M*.16,.8,1):new St(M*.1,.25,1),this.len[_].g),this.world("foot_"+_,"foot_"+_,o?0:.12+y*.5,M*(o?.14:.06));let I=this.pitch.worldToLocal(this.steer.localToWorld(new St(M*i.grip[0],i.grip[1],i.grip[2]))),E=this.steer.quaternion;this.hold(_,I,new St(M*i.bar[0],i.bar[1],i.bar[2]).applyQuaternion(E),new St(0,i.palm,1).applyQuaternion(E),new St(M*.42,-.9,-.25))}n&&(this.ride0=this.grab(),this.onFoot(e,t.b))}},td=new Map;function pM(s){if(td.has(s))return td.get(s);let e=s.name,t=/body/i.test(e),n=/suit|bag|strap|padding/i.test(e),i=/short|hair/i.test(e),r=new Lt({map:s.map,normalMap:s.normalMap,color:s.color,roughness:t?.52:n?.88:i?.5:/helmet/.test(e)||/reflective/.test(e)?.3:/shoes/.test(e)?.6:s.roughness,metalness:/steel/.test(e)?.9:0,vertexColors:s.vertexColors,name:e});i&&(r.alphaTest=.35,r.side=lt,r.color.setScalar(.35)),n&&(r.sheen=.4,r.sheenRoughness=.65,r.sheenColor=new De(.45,.45,.45)),/helmet/.test(e)&&(r.clearcoat=.6,r.clearcoatRoughness=.12),s.normalMap&&r.normalScale.set(1.35,1.35),/bag/.test(e)&&r.color.setRGB(.33,.17,.035);let o=/bag/.test(e)?1:/suit/.test(e)?2:/strap/.test(e)?3:0;return ke(r,l=>{l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vR;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vR=position;`),l.fragmentShader=l.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
varying vec3 vR;`),o&&(l.fragmentShader=l.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      {float px=length(fwidth(vR));vec3 q=vR*${o===1?"1500.":o===3?"1900.":"2300."};float k=smoothstep(.0021,.0006,px);float h1=sin(q.x+q.z)*sin(q.y),h2=sin(q.y*1.02+q.z*.7+q.x*.3);normal=normalize(normal+k*${o===1?".16":".09"}*vec3(h1,h2,0.));diffuseColor.rgb*=1.-k*.14*(.5+.5*h1*h2);
      float fz=fbm(vR.xy*vec2(38.,30.)+vR.z*21.);diffuseColor.rgb*=.86+.28*fz;${o===1?"float se=min(abs(fract(vR.y*9.5+.2)-.5),1.);":""}}`)),o===2&&(l.fragmentShader=l.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
if(sampledDiffuseColor.b>sampledDiffuseColor.r*1.12){float L=dot(sampledDiffuseColor.rgb,vec3(.3,.55,.15));diffuseColor.rgb*=.52*pow(L*5.+.12,-.42);}`)),l.fragmentShader=l.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
#ifdef USE_COLOR
reflectedLight.indirectDiffuse*=mix(.45,1.,vColor.r);reflectedLight.indirectSpecular*=vColor.r;
#endif
`+(t?`#if NUM_DIR_LIGHTS > 0
{float nl=dot(gWN,uSun);reflectedLight.directDiffuse+=directLight.color*diffuseColor.rgb*vec3(.09,.024,.013)*smoothstep(-.45,.35,nl)*(1.-smoothstep(.2,.9,nl));}
#endif`:"")),t&&(l.fragmentShader=l.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor=roughness*(.85+.3*vn(vR.xy*900.));diffuseColor.rgb*=vec3(.95,.90,.88);")),e==="Human.shoes06"&&(l.fragmentShader=l.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.33))),diffuseColor.rgb,.2)*.8+.004;`))},"ch"+e),td.set(s,r),r}var m0={bike:{WB:1.07,F:.62,B:-.45,side:.47,fwd:-.02,pr:[[.8,0,.24],[.25,0,.32],[-.55,0,.28]]},ebike:{WB:1.24,F:.68,B:-.56,side:.54,fwd:.17,pr:[[.9,0,.24],[.3,0,.36],[-.68,0,.26]]}},mM=25/3.6,gM=45/3.6,uh=class{constructor(e){this.w=e,Object.assign(this,{x:0,z:0,y:0,yaw:0,v:0,vy:0,steer:0,lean:0,pitch:0,air:!1,hop:0,bump:0,dist:0,stam:1,safe:null,deck:!1,slope:0,kind:0,hit:0,tuck:0,look:0,mode:"ride",mt:0,side:1,veh:"bike",dim:m0.bike,av:{x:0,z:0,y:0,yaw:0,v:0,ph:0}})}get crash(){return this.mode==="fall"||this.mode==="getup"||this.mode==="fetch"?1:0}setVeh(e){this.veh=e,this.dim=m0[e],this.hop=0,this.tuck=0,this.stam=1}place(e,t,n,i){Object.assign(this,{x:e,z:t,yaw:n,v:0,vy:0,steer:0,lean:0,pitch:0,air:!1,hop:0,deck:!1,mode:"ride",mt:0}),this.y=i??0;let r=this.floor(e,t,this.y+.6);this.y=r.h,this.safe=[e,t,n,this.y]}floor(e,t,n,i=.42){let r=-9,o=!1,l=null,a=null;this.w.decks.query(e,t,(f,u,d,p,x)=>{f<n+i?(f>r&&(r=f,o=!0),f>n-1.4&&(!l||d>l[0])&&(l=[d,p,x,f])):f<n+2.35&&(!a||d<a[0])&&(a=[d,p,x])});let c=this.w.ground.kindAt(e,t),h=c===255?-2.4:c===0||c<0?0:.13;return h>r+.02&&!(o&&r>-.5&&c===255)&&(r=h,o=!1),{h:o?r+.02:r,deck:o,k:c,edge:l,side:a}}resolve(e,t,n){let i=this.w,r=Math.sin(this.yaw),o=Math.cos(this.yaw),l=0,a=0,c=0,h=(d,p,x)=>{e+=d*x,t+=p*x;let m=-(r*d+o*p)*this.v;m>l&&(l=m,a=d,c=p)},f=!this.deck||this.y<2.5;if(f)for(let d=0;d<2;d++)for(let[p,x,m]of n)i.walls(e+r*p+o*x,t+o*p-r*x,m,h),i.ground.solids(e+r*p+o*x,t+o*p-r*x,m*.85,h);for(let d of i.movers(e,t)){let p=e-d.x,x=t-d.z,m=Math.sin(d.yaw),g=Math.cos(d.yaw),v=p*m+x*g,_=p*g-x*m,M=d.hl+.5-Math.abs(v),w=d.hw+.32-Math.abs(_);Math.abs(d.y-this.y)<2&&M>0&&w>0&&(w<M?h(g*Math.sign(_),-m*Math.sign(_),w):h(m*Math.sign(v),g*Math.sign(v),M))}if(f)for(let[d,p]of[[0,0],...n]){let x=r*d+o*p,m=o*d-r*p;if(i.cross(this.x+x*.5,this.z+m*.5,e+x,t+m)&&!i.cross(this.x+x*.5,this.z+m*.5,this.x+x,this.z+m)){e=this.x,t=this.z,this.v>l&&(l=this.v*.8,a=-r,c=-o);break}}i.cross(this.x,this.z,e,t)&&f&&(e=this.x,t=this.z);let u=this.floor(e,t,this.y);if(u.side&&!u.deck&&u.side[0]>.45&&u.side[0]<1.3){let[d,p,x]=u.side;e-=p*(d+.02),t-=x*(d+.02);let m=(r*p+o*x)*this.v;m>l&&(l=m,a=-p,c=-x),u=this.floor(e,t,this.y)}if(!u.deck&&u.k===255){let d=!1;for(let p of[.6,-.6,1.2,-1.2,1.57,-1.57]){let x=this.yaw+p,m=this.x+Math.sin(x)*.06,g=this.z+Math.cos(x)*.06,v=this.floor(m,g,this.y);if((v.deck||v.k!==255)&&!i.cross(this.x,this.z,m,g)){e=m,t=g,u=v,d=!0;break}}d||(e=this.x,t=this.z,u=this.floor(e,t,this.y)),l=Math.max(l,Math.min(3,this.v*.5)),this.v*=.9}if(u.deck&&u.edge&&u.edge[0]<.5&&!this.air){let d=.5-u.edge[0],p=this.floor(e-u.edge[1]*.7,t-u.edge[2]*.7,this.y);if(!p.deck&&(u.h>.6||p.k===255)){e+=u.edge[1]*d,t+=u.edge[2]*d;let x=-(r*u.edge[1]+o*u.edge[2])*this.v;if(x>.3){let m=Math.sign(r*u.edge[2]-o*u.edge[1]);this.yaw+=-m*Math.min(.5,x*.06),this.v*=.985,this.hit=Math.max(this.hit,x*.3)}}}return{nx:e,nz:t,f:u,hit:l,hx:a,hz:c}}settle(e,t,n,i){let{F:r,B:o}=this.dim;this.x=e,this.z=t;let l=Math.sin(this.yaw),a=Math.cos(this.yaw),c=this.floor(e+l*r,t+a*r,this.y),h=this.floor(e+l*o,t+a*o,this.y),f=(c.h*-o+h.h*r)/(r-o),u=Math.abs(c.h-h.h)>.7;u&&(f=n.h);let d=u?0:Math.atan2(c.h-h.h,r-o);if(this.air){if(this.vy-=9.81*i,this.y+=this.vy*i,this.pitch=vt(this.pitch,Ce(this.vy*.06,-.25,.2),5,i),this.y<=f){this.air=!1,this.bump=Math.min(.22,-this.vy*.035);let p=-this.vy;this.y=f,this.vy=0,p>3&&this.w.on?.("land",p),p>8.5&&this.mode==="ride"&&this.fall(this.lean>=0?1:-1)}}else{let p=f-this.y;p<-.45?(this.air=!0,this.vy=0):(p>.05&&this.v>2&&!n.deck&&(this.bump=Math.min(.12,p*.7),p>.09&&(this.v*=.965,this.w.on?.("kerb"))),this.y=vt(this.y,f,p>0?26:20,i),Math.abs(this.y-f)<.002&&(this.y=f)),this.pitch=vt(this.pitch,d,14,i),this.slope=vt(this.slope,n.deck?Math.tan(d):0,8,i)}this.bump=vt(this.bump,0,7,i),this.deck=n.deck,this.kind=n.deck?0:n.k,this.hit=vt(this.hit,0,5,i)}fall(e,t=0,n=0){this.mode="fall",this.mt=0,this.side=e||1,this.hop=0;let i=this.av,r=Math.sin(this.yaw),o=Math.cos(this.yaw),l=t*r+n*o<-.4;i.x=this.x,i.z=this.z,i.y=this.y,i.yaw=this.yaw,this.bs=-this.side,i.v=l?-1.3:Ce(this.v*.6,1.7,4.4),this.v=l?-.4:this.v*.5,this.w.on?.("crash")}toggleWalk(){if(!this.air)if(this.mode==="ride"&&Math.abs(this.v)<3.2){this.bs=1,this.w.blocked(...this.besidePos())&&(this.bs=-1),this.mode="dismount",this.mt=0,this.v=0;let e=this.besidePos();Object.assign(this.av,{x:e[0],z:e[1],yaw:this.yaw,v:0})}else this.mode==="walk"&&(this.mode="mount",this.mt=0,this.v=0)}besidePos(){let e=this.dim.side*(this.bs||1);return[this.x+Math.cos(this.yaw)*e+Math.sin(this.yaw)*this.dim.fwd,this.z-Math.sin(this.yaw)*e+Math.cos(this.yaw)*this.dim.fwd]}moveAv(e,t){let n=this.av,i=n.x+e,r=n.z+t,o=(a,c,h)=>{i+=a*h,r+=c*h};for(let a=0;a<2;a++)this.w.walls(i,r,.3,o),this.w.ground.solids(i,r,.24,o);if(this.w.cross(n.x,n.z,i,r))return!1;let l=this.floor(i,r,n.y);return l.k===255&&!l.deck?!1:(n.x=i,n.z=r,!0)}step(e,t){this.mt+=e;let n=this.mode,i=this.av;if(this.sprint=!1,n==="ride")return this.ride(e,t);if(n==="fall"){this.v=vt(this.v,0,3.4,e),i.v=vt(i.v,0,3.8,e);let u=this.resolve(this.x+Math.sin(this.yaw)*this.v*e,this.z+Math.cos(this.yaw)*this.v*e,[[.5,0,.3],[-.45,0,.3]]);this.settle(u.nx,u.nz,u.f,e),this.lean=vt(this.lean,this.side*1.4,7.5,e),this.steer=vt(this.steer,this.side*.5,6,e);let d=Math.sin(i.yaw),p=Math.cos(i.yaw),x=this.mt<.55?this.side*-2.1:0;this.moveAv((d*i.v+p*x)*e,(p*i.v-d*x)*e)||(i.v*=-.2),i.y=this.floor(i.x,i.z,this.y+.3).h,this.mt>1.5&&(this.mode="getup",this.mt=0,this.v=0);return}if(n==="getup"){this.mt>this.w.getupTime&&(this.mode="fetch",this.mt=0),this.settle(this.x,this.z,this.floor(this.x,this.z,this.y),e);return}if(n==="fetch"){let[u,d]=this.besidePos(),p=u-i.x,x=d-i.z,m=Math.hypot(p,x);if(this.lifting===void 0&&m>.1&&this.mt<6){let g=Math.atan2(p,x);i.yaw=pt(i.yaw+Ce(pt(g-i.yaw)*7,-5,5)*e);let v=Math.min(1.45,m*3+.25)*(Math.abs(pt(g-i.yaw))>1?.25:1);i.v=vt(i.v,v,6,e);let _=Math.min(m,i.v*e);this.moveAv(p/m*_,x/m*_)||(i.x=u,i.z=d),i.ph+=i.v*e/this.w.stride,i.y=this.floor(i.x,i.z,this.y+.3).h}else{this.lifting=(this.lifting||0)+e,i.v=vt(i.v,0,10,e),i.x=vt(i.x,u,9,e),i.z=vt(i.z,d,9,e),i.yaw=pt(i.yaw+pt(this.yaw-i.yaw)*(1-Math.exp(-7*e)));let g=ji(.35,1.25,this.lifting);this.lean=this.side*1.4*(1-g),this.steer=vt(this.steer,0,5,e),this.lifting>1.4&&(this.lifting=void 0,this.lean=0,this.mode="mount",this.mt=0)}return}if(n==="dismount"||n==="mount"){this.lean=vt(this.lean,0,8,e),this.steer=vt(this.steer,0,8,e);let u=this.besidePos();i.x=u[0],i.z=u[1],i.yaw=this.yaw,i.y=this.y,i.v=0,this.mt>.85&&(this.mode=n==="mount"?"ride":"walk",this.mt=0);return}let r=t.sprint?2.3:1.35,o=t.pedal*r-t.brake*.75;this.v=vt(this.v,o,6,e),Math.abs(this.v)<.02&&(this.v=0),this.steer=vt(this.steer,t.steer*.4,7,e),this.yaw=pt(this.yaw-t.steer*(1.5-.25*Math.abs(this.v))*e),this.lean=vt(this.lean,.05,6,e);let l=Math.sin(this.yaw),a=Math.cos(this.yaw),c=this.resolve(this.x+l*this.v*e,this.z+a*this.v*e,[[.8,0,.26],[-.6,0,.26],[this.dim.fwd,this.dim.side*(this.bs||1),.27]]);c.hit>.2&&(this.v*=.6);let h=this.y;this.settle(c.nx,c.nz,c.f,e);let f=this.besidePos();i.x=f[0],i.z=f[1],i.yaw=this.yaw,i.y=vt(i.y,this.floor(i.x,i.z,this.y+.2).h,14,e),i.v=this.v,i.ph+=(this.v+Math.abs(t.steer)*.25)*e/this.w.stride,this.dist+=Math.abs(this.v)*e}ride(e,t){let n=this.w,i=this.veh==="ebike",{WB:r}=this.dim;i&&(t={...t,brake:Math.max(t.brake,t.jump&&this.v>.05?1:0),jump:!1});let o=t.sprint&&t.pedal>0&&this.stam>.02;this.stam=Ce(this.stam+(o?i?-.04:-.1:i?.03:.075)*e,0,1);let l=t.pedal*(o?1050:520),c=Math.min(l/Math.max(this.v,2.2)/88,3.6),h=9.81;if(i){let E=(o?gM:mM)+.1;c=t.pedal>0&&!t.brake?Ce((E*t.pedal-this.v)*4,0,o?2.9:2.3):-.25}let f=n.wind||[0,0],u=Math.sin(this.yaw),d=Math.cos(this.yaw),p=(u*f[0]+d*f[1])*.5,x=(d*f[0]-u*f[1])*.5,m=this.v>.5?this.v-p:this.v;c-=.0065*h+.0033*m*Math.abs(m)*(this.tuck>.5?.8:1),c-=h*this.slope/Math.hypot(1,this.slope),this.kind===2&&(c-=.5),c-=t.brake*6.2,this.air&&(c=-.002*this.v*this.v),this.v=Math.max(this.v+c*e,0),this.v<.4&&t.brake>0&&t.pedal===0&&(this.v=-.9*t.brake),this.v<.05&&!t.pedal&&!t.brake&&(this.v=0),this.sprint=o;let g=(n.wet?5:6.6)*(this.kind===2?.7:1),v=Math.min(.62,Math.atan(r*g/Math.max(this.v*this.v,1)));this.steer=vt(this.steer,t.steer*v*(this.air?.2:1),Zt(7,4.4,Ce(this.v/14,0,1)),e);let _=-Math.abs(this.v)*Math.tan(this.steer)/r*Math.sign(this.v||1);Math.abs(this.v)<1.1&&!this.air&&(_-=t.steer*.85*(1-Math.abs(this.v)/1.1)),this.yaw=pt(this.yaw+(_+(this.air?0:x*.0075*Ce(this.v/4,0,1)))*e),this.lean=vt(this.lean,Math.atan(this.v*-_/h)*.96+Ce(x*.013,-.12,.12)*Ce(this.v/3,0,1),8,e),this.tuck=vt(this.tuck,!i&&this.v>10?1:0,2,e),this.dist+=Math.abs(this.v)*e,this.air||(t.jump?this.hop=Math.min(1,this.hop+e*2.6):this.hop>0&&(this.vy=1.7+2.5*this.hop,this.air=!0,this.hop=0,n.on?.("hop")));let{nx:M,nz:w,f:b,hit:y,hx:S,hz:I}=this.resolve(this.x+Math.sin(this.yaw)*this.v*e,this.z+Math.cos(this.yaw)*this.v*e,this.dim.pr);if(y>.2){this.hit=y;let E=Math.sin(this.yaw)*I-Math.cos(this.yaw)*S;if(y>5.6&&!this.air)return this.x=M,this.z=w,this.fall(Math.sign(E)||1,S,I);this.yaw+=Math.sign(-E||1)*Math.min(.35,y*.05),this.v*=1-Math.min(.8,y*.1),y>1.4&&n.on?.("bump",y)}this.settle(M,w,b,e),!this.air&&y<.1&&this.kind!==255&&this.v>1&&(this.st=(this.st||0)+e,this.st>2&&(this.st=0,this.safe=this.next||this.safe,this.next=[this.x,this.z,this.yaw,this.y]))}respawn(){let e=this.safe;this.place(e[0],e[1],e[2],e[3]),this.lifting=void 0,this.next=null}};async function g0(s){let[e,t]=await Promise.all([Vn("data/graph.bin",!0),Ji("data/names.json")]),n=new DataView(e),i=n.getUint32(0,!0),r=n.getUint32(4,!0),o=n.getUint32(8,!0),l=12,a=new Float32Array(i),c=new Float32Array(i),h=new Float32Array(i);for(let v=0;v<i;v++,l+=10)a[v]=n.getInt32(l,!0)/100+s.x0,c[v]=-(n.getInt32(l+4,!0)/100+s.y0),h[v]=n.getUint16(l+8,!0)/100;let f=[],u=Array.from({length:i},()=>[]);for(let v=0;v<r;v++){let _={nm:n.getUint16(l,!0),c:n.getUint8(l+2),one:n.getUint8(l+3),w:n.getUint8(l+5)/8,n:[],id:v},M=n.getUint8(l+4);l+=6;for(let w=0;w<M;w++,l+=4)_.n.push(n.getUint32(l,!0));f.push(_),_.n.forEach((w,b)=>u[w].push([v,b]))}let d=[];for(let v=0;v<o;v++,l+=8)d.push(n.getInt32(l,!0)/100+s.x0,-(n.getInt32(l+4,!0)/100+s.y0));let p=60,x=new Map;f.forEach((v,_)=>{for(let M=0;M<v.n.length-1;M++){let w=v.n[M],b=v.n[M+1];for(let y=Math.floor((Math.min(a[w],a[b])-12)/p);y<=Math.floor((Math.max(a[w],a[b])+12)/p);y++)for(let S=Math.floor((Math.min(c[w],c[b])-12)/p);S<=Math.floor((Math.max(c[w],c[b])+12)/p);S++){let I=y+"_"+S,E=x.get(I);E||x.set(I,E=[]),E.push(_,M)}}});let m=new Set;for(let v=0;v<d.length;v+=2)for(let _=-1;_<=1;_++)for(let M=-1;M<=1;M++)m.add(Math.round(d[v]/25+_)+"_"+Math.round(d[v+1]/25+M));let g={X:a,Z:c,H:h,ways:f,adj:u,names:t,sig:d,cell:(v,_)=>x.get(Math.floor(v/p)+"_"+Math.floor(_/p)),signal:v=>m.has(Math.round(a[v]/25)+"_"+Math.round(c[v]/25)),nearest(v,_,M=()=>!0,w=3,b=0){let y=null,S=1e9,I=Math.floor(v/p),E=Math.floor(_/p);for(let F=0;F<=w;F++){for(let O=I-F;O<=I+F;O++)for(let T=E-F;T<=E+F;T++){if(Math.max(Math.abs(O-I),Math.abs(T-E))!==F)continue;let P=x.get(O+"_"+T);if(P)for(let D=0;D<P.length;D+=2){let R=f[P[D]];if(!M(R))continue;let A=R.n[P[D+1]],C=R.n[P[D+1]+1],U=a[C]-a[A],B=c[C]-c[A],V=Math.max(0,Math.min(1,((v-a[A])*U+(_-c[A])*B)/(U*U+B*B||1))),X=h[A]+(h[C]-h[A])*V,J=Math.hypot(v-a[A]-U*V,_-c[A]-B*V)+Math.abs(X-b)*2;J<S&&(S=J,y={w:R,k:P[D+1],t:V,d:J,x:a[A]+U*V,z:c[A]+B*V,h:X,yaw:Math.atan2(U,B)})}}if(y&&S<F*p)break}return y},route(v){let _=y=>y.c>=2&&y.c<=13&&y.c!==12||y.c===12,M=y=>[9,9,1.05,1.1,1,1.1,.95,1,.95,1,1.25,1,1.5,.95,6][y.c],w=v.map(([y,S])=>{let I=g.nearest(y,S,E=>E.c>=2&&E.c<=11,6);return I.w.n[I.k+(I.t>.5?1:0)]}),b=[];for(let y=0;y<w.length-1;y++){let S=w[y],I=w[y+1],E=new Map([[S,0]]),F=new Map,O=[[0,S]],T=U=>Math.hypot(a[U]-a[I],c[U]-c[I])*.9,P=U=>{O.push(U);let B=O.length-1;for(;B;){let V=B-1>>1;if(O[V][0]<=O[B][0])break;[O[V],O[B]]=[O[B],O[V]],B=V}},D=()=>{let U=O[0],B=O.pop();if(O.length){O[0]=B;let V=0;for(;;){let X=V*2+1;if(X>=O.length||(X+1<O.length&&O[X+1][0]<O[X][0]&&X++,O[V][0]<=O[X][0]))break;[O[X],O[V]]=[O[V],O[X]],V=X}}return U},R=0;for(;O.length&&R++<9e4;){let[U,B]=D();if(B===I)break;let V=E.get(B);if(!(U>V+T(B)+.01))for(let[X,J]of u[B]){let W=f[X];if(!(!_(W)||W.c<2))for(let K of[J-1,J+1]){if(K<0||K>=W.n.length)continue;let se=W.n[K],ue=V+Math.hypot(a[se]-a[B],c[se]-c[B])*M(W)*(W.one&&K<J?1.15:1);ue<(E.get(se)??1e12)&&(E.set(se,ue),F.set(se,B),P([ue+T(se),se]))}}}let A=[],C=I;for(;C!==void 0&&C!==S;)A.push(C),C=F.get(C);if(C===void 0){console.warn("no route",y);continue}A.push(S),A.reverse(),b.push(...b.length?A.slice(1):A)}return b.map(y=>[a[y],h[y],c[y]])}};return g}var fh=(s,e)=>{let t=Math.abs(Math.cos(s))>.707,n=(e+(t?0:22))%44;return n<18?0:n<21?1:2};var x0=[[.78,.78,.77],[.78,.78,.77],[.03,.03,.035],[.04,.04,.045],[.36,.38,.4],[.52,.53,.55],[.05,.12,.26],[.3,.03,.03],[.02,.36,.36],[.8,.52,.04],[.44,.52,.47]],dh=class{constructor(e,t,n,i){this.g=n,this.q=i,this.cars=[],this.r=Math.random;let r={};this.pools={};let o=l=>r[l.name]||=(()=>{let a=l.name;if(a==="carpaint")return ke(new Lt({color:16777215,roughness:.42,metalness:.25,clearcoat:1,clearcoatRoughness:.05}),h=>{h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position;`),h.fragmentShader=h.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
varying vec3 vO;`).replace("#include <color_fragment>",`#include <color_fragment>
float e=fwidth(vO.z)+fwidth(vO.y);float ln=0.;if(abs(vO.x)>.6&&vO.y<1.12&&vO.y>.30&&vO.y<2.)for(int i=0;i<3;i++){float c=-.98+float(i)*1.02;ln=max(ln,1.-smoothstep(.006,.008+e,abs(vO.z+c*-1.)));}float hd=(1.-smoothstep(.015,.018+e,abs(vO.y-.86)))*step(.6,abs(vO.x))*step(abs(fract((vO.z-.70)/1.02)-.5),.09);diffuseColor.rgb*=1.-.8*ln-.35*hd;diffuseColor.rgb*=.80+.20*smoothstep(.25,.7,vO.y);`)},"paint");if(a==="carglass")return ke(new Xe({color:461066,roughness:.04,metalness:0}),null,"cg");l.roughness=a==="rim"?.3:l.roughness;let c=a==="headlight"?"vec3(7.,6.6,5.8)*(.10+.9*uNight)":a==="taillight"?"vec3(5.,.10,.05)*(.06+.5*uNight)":a==="bussign"?"vec3(3.,1.1,.15)*(.3+.5*uNight)*step(.35,h21(floor(gWP.xy*24.)))":null;return ke(l,c&&(h=>{h.fragmentShader=h.fragmentShader.replace("#include <emissivemap_fragment>",`totalEmissiveRadiance+=${c};`)}),"cr"+a)})();for(let l of["sedan","suv","van","bus"])this.pools[l]=[l,l+"_lo"].map((a,c)=>new Kt(e,fa(t,a).map(([h,f])=>[h,o(f)]),c?90:20,!0,!0));for(let l of Object.values(this.pools).flat())l.ms.forEach(a=>a.layers.enable(0));this.t=0}spawn(e,t,n,i,r){let o=this.g;for(let l=0;l<12;l++){let a=this.r()*6.283,c=r+this.r()*215,h=e+Math.cos(a)*c,f=t+Math.sin(a)*c,u=o.nearest(h,f,g=>g.c<=8,1,this.r()<.2?9:0);if(!u||u.d>40||u.w.w<5.5||u.w.c===8&&this.r()<.55||r<100&&Math.hypot(u.x-e,u.z-t)<45)continue;let d=u.w.one||this.r()<.5?1:-1,p=this.r()<.52?"sedan":this.r()<.55?"suv":this.r()<.7?"van":"bus",x={w:u.w,k:u.k,dir:d,s:0,type:p,v:6,x:u.x,z:u.z,y:u.h,yaw:0,hl:{sedan:2.38,suv:2.32,van:2.55,bus:5.8}[p],hw:p==="bus"?1.25:.95,col:p==="bus"?[[.75,.78,.78],[.1,.3,.55],[.55,.08,.08]][this.r()*3|0]:x0[this.r()*x0.length|0],lane:this.r(),cruise:{0:17,1:11,2:13.5,4:12}[u.w.c]||8.5,lx:0};x.cruise*=.8+this.r()*.35,p==="bus"&&u.w.c>6&&(x.type="sedan",x.hl=2.38,x.hw=.95),x.from=u.w.n[d>0?u.k:u.k+1],x.to=u.w.n[d>0?u.k+1:u.k];let m=Math.hypot(o.X[x.to]-o.X[x.from],o.Z[x.to]-o.Z[x.from]);if(x.s=Math.hypot(u.x-o.X[x.from],u.z-o.Z[x.from])/(m||1)*m,this.pos(x,1),!this.cars.some(g=>Math.hypot(g.x-x.x,g.z-x.z)<12)){this.cars.push(x);return}}}off(e){let t=e.w,n=t.c===2||t.c===4?2.6:.4,i=t.one?t.w-n-.6:t.w/2-n-.3,r=Math.max(1,Math.round(i/3.3)),o=Math.min(r-1,Math.floor(e.lane*r)),l=i/r;return t.one?t.w/2-.3-l*(o+.5):-l*(o+.5)-.1}pos(e,t){let n=this.g,i=n.X[e.from],r=n.Z[e.from],o=n.X[e.to],l=n.Z[e.to],a=Math.hypot(o-i,l-r)||1,c=(o-i)/a,h=(l-r)/a,f=Ce(e.s/a,0,1),u=this.off(e),d=i+c*e.s+h*u,p=r+h*e.s-c*u,x=t>=1?1:1-Math.exp(-t*Math.max(2.2,e.v*.55)),m=e.x,g=e.z;e.x=Zt(e.x,d,x),e.z=Zt(e.z,p,x),e.y=Zt(e.y,n.H[e.from]+(n.H[e.to]-n.H[e.from])*f,x);let v=Math.atan2(c,h);e.yaw=t>=1?v:pt(e.yaw+pt(v-e.yaw)*(1-Math.exp(-t*Math.min(6,.4+e.v*.5)))),e.L=a}next(e){let t=this.g,n=[],i=Math.atan2(t.X[e.to]-t.X[e.from],t.Z[e.to]-t.Z[e.from]);for(let[l,a]of t.adj[e.to]){let c=t.ways[l];if(!(c.c>8||c.w<5))for(let h of[a+1,a-1]){if(h<0||h>=c.n.length||c.one&&h<a||c.n[h]===e.from)continue;let f=c.n[h],u=Math.abs(pt(Math.atan2(t.X[f]-t.X[e.to],t.Z[f]-t.Z[e.to])-i));u>2.3||n.push([c,f,u,(c===e.w?4:1)*(u<.4?3:1)*(c.c<=6?1.6:.7)])}}if(!n.length)return!1;let r=this.r()*n.reduce((l,a)=>l+a[3],0),o=n[0];for(o of n)if((r-=o[3])<=0)break;return e.from=e.to,e.to=o[1],e.w=o[0],e.turn=o[2],!0}update(e,t,n,i){let r=this.q.cars,o=this.g;if(this.t+=e,this.cars.length<r)for(let l=0;l<(this.boot?1:90);l++)this.spawn(t.x,t.z,0,0,this.boot?170:40);this.boot=1;for(let l=this.cars.length-1;l>=0;l--){let a=this.cars[l];if(Math.hypot(a.x-t.x,a.z-t.z)>420){this.cars.splice(l,1);continue}let h=a.cruise,f=Math.sin(a.yaw),u=Math.cos(a.yaw),d=(g,v,_,M,w,b=1.15)=>{let y=g-a.x,S=v-a.z,I=y*f+S*u,E=Math.abs(y*u-S*f);if(I>0&&I<34&&E<a.hw+b&&Math.abs(w-a.y)<3){let F=I-_-a.hl-1.6;h=Math.min(h,F<.4?0:Math.min(a.cruise,M+F*.55))}};for(let g of this.cars)g!==a&&Math.abs(g.x-a.x)<40&&Math.abs(g.z-a.z)<40&&Math.abs(pt(g.yaw-a.yaw))<1.2&&d(g.x,g.z,g.hl,g.v,g.y);for(let g of this.bikes||[])Math.abs(g.x-a.x)<24&&Math.abs(g.z-a.z)<24&&d(g.x,g.z,.9,Math.max(0,g.v*Math.cos(pt(g.yaw-a.yaw))),g.y,.42);if(d(t.x,t.z,.9,Math.max(0,t.v*Math.cos(pt(t.yaw-a.yaw))),t.y),Math.abs(t.z-a.z)+Math.abs(t.x-a.x)<30){let g=t.x+Math.sin(t.yaw)*t.v*.8,v=t.z+Math.cos(t.yaw)*t.v*.8;d(g,v,.9,0,t.y)}let p=a.L-a.s;if(o.signal(a.to)&&o.adj[a.to].length>1&&p<38){let g=fh(a.yaw,i),v=12;g>0&&p>v-5&&!(g===1&&p<16)&&(h=Math.min(h,Math.max(0,(p-v)*.6)))}p<14&&this.g.adj[a.to].length>2&&(h=Math.min(h,6.5));let x=h<a.v?-Math.min(7,(a.v-h)*2.6):Math.min(2,(h-a.v)*.9);a.v=Math.max(0,a.v+x*e),a.brk=x<-.7||a.v<.3,a.s+=a.v*e;let m=0;for(;a.s>=a.L&&m++<6;){if(a.s-=a.L,!this.next(a)){a.s=1e9;break}a.L=Math.hypot(o.X[a.to]-o.X[a.from],o.Z[a.to]-o.Z[a.from])||.1}if(a.s>1e8){this.cars.splice(l,1);continue}this.pos(a,e)}for(let l in this.pools)this.pools[l].forEach(a=>a.begin());this.lights=[];for(let l of this.cars){let a=Math.hypot(l.x-n.x,l.z-n.z),c=this.pools[l.type][a<42?0:1],h=c.add(l.x,l.y+(l.y>.3?.02:0),l.z,l.yaw,1);h>=0&&c.ms.forEach(f=>{f.material.isMeshPhysicalMaterial&&f.instanceColor.array.set(l.col,h*3)}),l.y<1.5&&a<170&&this.lights.push(l)}for(let l in this.pools)this.pools[l].forEach(a=>a.end())}};var xM=`
uniform highp sampler2D tB; uniform vec3 uB; attribute vec4 sk4; attribute vec4 sw4; attribute float ao; attribute vec4 anim; varying float vAo; varying vec4 vAn;
mat4 bm(int b,int r){ivec2 p=ivec2(b*3,r); vec4 a=texelFetch(tB,p,0),c=texelFetch(tB,p+ivec2(1,0),0),d=texelFetch(tB,p+ivec2(2,0),0); return mat4(a.x,c.x,d.x,0.,a.y,c.y,d.y,0.,a.z,c.z,d.z,0.,a.w,c.w,d.w,1.);}
vec3 skP,skN; void skin4(vec3 p,vec3 n){float N=uB.y; float f=fract(anim.x)*N; int c=int(anim.y+.5)*int(N); int a=c+int(f),b=c+int(mod(floor(f)+1.,N)); float t=fract(f); mat4 m=mat4(0.);
 for(int i=0;i<4;i++){float w=sw4[i]; if(w>.002){int k=int(sk4[i]+.5); m+=(bm(k,a)*(1.-t)+bm(k,b)*t)*w;}} skP=(m*vec4(p,1.)).xyz; skN=mat3(m)*n;}`,vM=[[.16,.17,.15],[.3,.1,.07],[.08,.1,.16],[.42,.36,.27],[.05,.05,.055],[.55,.53,.49],[.13,.2,.21],[.36,.24,.13],[.24,.25,.27],[.1,.16,.11],[.45,.3,.28],[.62,.58,.5],[.8,.5,.03],[.03,.27,.62]],ph=[[.03,.03,.035],[.04,.07,.15],[.35,.04,.04],[.05,.05,.055],[.55,.52,.46],[.05,.16,.14],[.42,.24,.04],[.2,.21,.23]],Co=class{static load(e,t){return Promise.all(t.map(async n=>{let i=await Vn(`assets/p${n}.bin`,!0),r=new DataView(i),o=[...Array(8)].map((x,m)=>r.getUint32(m*4,!0)),l=[...Array(8)].map((x,m)=>r.getFloat32(32+m*4,!0)),a=64,c=[];for(let[x,m]of[[o[0],o[1]],[o[2],o[3]]]){let g=i.slice(a,a+x*24);a+=x*24;let v=new Uint32Array(i.slice(a,a+m*4));a+=m*4,c.push([g,v,x])}let h=o[4],f=o[5],u=o[6],d=new Uint16Array(i,a,u*f*h*12),p=new Float32Array(i.slice(a+d.byteLength,a+d.byteLength+32));return{id:n,lods:c,nb:h,N:f,C:u,m:d,ex:p,dur:l[0],stride:l[1],hu:[l[2],l[3],l[4]],h5:[l[5],l[6],l[7]],c:e["p"+n+"c"],n:e["p"+n+"n"]}}))}constructor(e,t,n,i,r,o){Object.assign(this,{g:n,q:i,w:r,list:[],D:t,guests:[]}),this.kinds=t.map((_,M)=>{let w=new ti(_.m,_.nb*3,_.N*_.C,rn,en);w.needsUpdate=!0;let b=I=>{I.uniforms.tB={value:w},I.uniforms.uB={value:new k(_.nb,_.N,_.C)},I.vertexShader=I.vertexShader.replace("#include <common>",`#include <common>
`+xM).replace("void main() {",`void main() {
skin4(position*2.1844667,normal);vAo=ao;vAn=anim;`).replace("#include <beginnormal_vertex>","vec3 objectNormal=skN;").replace("#include <begin_vertex>","vec3 transformed=skP;")},y=ke(new Lt({map:_.c,roughness:.85,alphaTest:.45,side:lt,sheen:.35,sheenRoughness:.7,sheenColor:new De(.5,.5,.5)}),I=>{b(I),I.uniforms.tN2={value:_.n},I.uniforms.uTops={value:vM.map(E=>new k(...E))},I.fragmentShader=I.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
uniform sampler2D tN2;uniform vec3 uTops[14];varying float vAo;varying vec4 vAn;float gSkin;`).replace("#include <map_fragment>",`#include <map_fragment>
            vec3 nt=texture2D(tN2,vMapUv).rgb; gSkin=step(vMapUv.x,.5)*step(vMapUv.y,.6667); float l0=dot(diffuseColor.rgb,vec3(.3,.55,.15)); vec3 top=uTops[int(vAn.z+.5)]; diffuseColor.rgb=mix(diffuseColor.rgb,top*(l0/.147)*.95,nt.b); float a0=clamp(vAo*1.12,0.,1.); diffuseColor.rgb*=mix(a0*a0*.35+.65*a0,1.,gSkin*.35);`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(.86,.50,gSkin); if(vMapUv.y>.6667&&vMapUv.x<.25)roughnessFactor=.45; if(vMapUv.y>.6667&&vMapUv.x>.25&&vMapUv.x<.5)roughnessFactor=.42; roughnessFactor=mix(roughnessFactor,roughnessFactor*.75,uWet);").replace("#include <normal_fragment_maps>","{vec3 p1=dFdx(-vViewPosition),p2=dFdy(-vViewPosition);vec2 u1=dFdx(vMapUv),u2=dFdy(vMapUv);vec3 q1=cross(p2,normal),q2=cross(normal,p1);vec3 tt=q1*u1.x+q2*u2.x,bb=q1*u1.y+q2*u2.y;float sc=inversesqrt(max(dot(tt,tt),max(dot(bb,bb),1e-20)));vec2 nm=(nt.rg*2.-1.)*(1.-gSkin)*1.25;nm.x=nm.x;float px2=length(u1)*2048.;float wv=smoothstep(1.2,.25,px2)*(1.-gSkin)*step(vMapUv.y,.6667);vec2 w=vMapUv*vec2(2048.,1536.);nm+=wv*.16*vec2(sin(w.x*2.1+w.y*1.05),sin(w.y*2.1));if(length(u1)+length(u2)>2e-6)normal=normalize(tt*sc*nm.x-bb*sc*nm.y+normal);}").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
float aa=clamp(vAo*1.1,0.,1.);reflectedLight.indirectDiffuse*=aa;reflectedLight.indirectSpecular*=aa*aa;
#if NUM_DIR_LIGHTS > 0
reflectedLight.directDiffuse+=gSkin*directLight.color*diffuseColor.rgb*vec3(.085,.022,.012)*smoothstep(-.45,.35,dot(gWN,uSun))*(1.-smoothstep(.2,.9,dot(gWN,uSun)));
#endif`)},"person"),S=new Ds;return S.onBeforeCompile=b,S.customProgramCacheKey=()=>"persond",{D:_,L:_.lods.map(([I,E,F],O)=>{let T=new rt,P=new yi(new Int8Array(I),24),D=new yi(new Int16Array(I),12),R=new yi(new Uint16Array(I),12),A=new yi(new Uint8Array(I),24);T.setAttribute("position",new Yn(D,3,0,!0)),T.setAttribute("ao",new Yn(D,1,3,!0)),T.setAttribute("normal",new Yn(P,3,8,!0)),T.setAttribute("uv",new Yn(R,2,6,!0)),T.setAttribute("sk4",new Yn(A,4,16,!1)),T.setAttribute("sw4",new Yn(A,4,20,!0)),T.setIndex(new qe(E,1));let C=O?60:16,U=new Ht(new Float32Array(C*4),4);U.setUsage(qi),T.setAttribute("anim",U);let B=new Kt(e,[[T,y]],C,!0);return B.ms[0].customDepthMaterial=S,B.ms[0].userData.near=1,{P:B,an:U}})}});let l=[],a=[],c=[],h=9,f=48,u=.54;for(let _=0;_<=h;_++)for(let M=0;M<=f;M++){let w=M/f*Math.PI*2,b=_/h,y=Math.abs(M/f*8%1-.5)*2,S=u*b*(1-.055*(1-y)*b),I=.6+.2*Math.cos(b*1.45)-.032*(1-y*y)*b*b;if(l.push(Math.cos(w)*S,I,Math.sin(w)*S),c.push(Math.cos(w)*b*.8,1-b*.45,Math.sin(w)*b*.8),_<h&&M<f){let E=_*(f+1)+M;a.push(E,E+f+2,E+1,E,E+f+1,E+f+2)}}let d=new rt;d.setAttribute("position",new He(l,3)),d.setAttribute("normal",new He(c,3)),d.setIndex(a);let p=ke(new Xe({roughness:.38,side:lt}),_=>{_.fragmentShader=_.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
if(!gl_FrontFacing)reflectedLight.indirectDiffuse*=1.5;`)},"umb"),x=ke(new Xe({color:7830142,roughness:.3,metalness:.9}));this.um=new Kt(e,[[d,p],[new Ke(.007,.007,.92,8).translate(0,.37,0),x]],60,!0,!0),this.um.ms.forEach(_=>{_.layers.enable(0),_.userData.near=1}),this.kinds.forEach(_=>_.L[0].P.ms[0].layers.enable(0)),this.M=new Ae,this.e=new Fn;let m=(_,M)=>{let w=new Kt(e,fa(o,_),M,!0);return w.ms.forEach(b=>b.userData.near=1),w};this.pram=m("pram",8),this.broom=m("broom",4),this.piles=[],this.uid=1;let g=new Map(t.map((_,M)=>[_.id,M])),v=_=>_.filter(M=>g.has(M));this.ix=g,this.men=v([0,2,4,6]),this.women=v([1,3,5,7]),this.kids=v([10,11]),this.old=v([12,13]),this.v0=[new k,new k,new k,new k]}party(e,t){let n=c=>c[Math.random()*c.length|0],i=()=>n(Math.random()<.5?this.men:this.women),r=()=>this.old.length&&Math.random()<.5?n(this.old):i(),o=Math.random(),l=n(this.kids),a=Math.random()<.5;if(o<.4)return{m:[[Math.random()<.16&&this.old.length?n(this.old):i(),0,0,Math.random()<.75?1:0]]};if(o<.62){let[c,h]=a?[n(this.men),n(this.women)]:[n(this.women),n(this.men)];return{v:1.02,m:[[c,0,3,5],[h,.575,4,4]]}}return o<.79?{v:.92,m:[[r(),0,3,5],[l,.535,4,4]]}:o<.86?{v:.9,m:[[l,0,7,7],[n(this.women),.535,4,4],[n(this.men),-.535,3,5]]}:o<.92&&!t?{v:.95,pram:1,m:Math.random()<.55?[[i(),0,6,6],[i(),.72,0,0]]:[[i(),0,6,6]]}:e&&o<.955&&this.ix.has(8)?{v:1,m:[[8,0,0,0],[8,.74,0,0]]}:this.old.length>1&&o<.965?{v:.78,m:[[12,0,0,1],[13,.66,0,1]]}:{v:1.05,m:[[i(),0,0,1],[i(),.7,0,1],...e&&Math.random()<.4?[[i(),-.7,0,1]]:[]]}}body(e,t,n,i,r,o){let l=this.kinds[e].L[o<this.q.pedLod?0:1],a=l.P.mat(t);a<0&&(l=this.kinds[e].L[1],a=l.P.mat(t)),a>=0&&l.an.set([n,i,r,0],a*4)}slot(e,t,n=e.yaw){return[e.x+Math.cos(n)*t,e.z-Math.sin(n)*t]}fits(e,t,n,i,r,o){let l={x:e,z:t};for(let a of i){let[c,h]=this.slot(l,a[1],n);if(!this.ok(c,h,r))return!1}return!o||this.ok(e+Math.sin(n)*1.05,t+Math.cos(n)*1.05,.22)}person(e,t){let n=e>=8?.99+Math.random()*.03:(e%2?1.02:1.045)+Math.random()*(t.solo?.05:.02);return{id:e,kind:this.ix.get(e),ph:Math.random(),rate:.93+Math.random()*.14,sc:n,top:Math.random()*12|0,um:Math.random()*ph.length|0,vis:0,yaw:0,...t}}posts(e,t){let n=this.list.filter(l=>l.post),i=this.shops,r=this.boot,o=this.q.peds>30?7:2;if(i&&this.ix.has(8)){let l=n.filter(h=>h.id===8).length,a=Math.floor(e.x/60),c=Math.floor(e.z/60);for(let h=-1;h<=1;h++)for(let f=-1;f<=1;f++)for(let u of i.grid.get(a+h+"_"+(c+f))||[]){if(l>=o||!(u.cat===4?u.k%2===0:u.cat===3?u.k%3===0:u.cat===5&&u.k%11===0)||n.some(v=>v.sid===u.i||Math.hypot(v.x-u.x,v.z-u.z)<14))continue;let d=Math.hypot(u.x-e.x,u.z-e.z);if(d>88||r&&d<26)continue;let p=Math.max(.5,u.w/2-.5),x=u.x+Math.sin(u.yaw)*1.05+Math.cos(u.yaw)*p,m=u.z+Math.cos(u.yaw)*1.05-Math.sin(u.yaw)*p;if(!this.ok(x,m,.18))continue;let g=this.person(8,{post:1,sid:u.i,x,z:m,yaw:u.yaw,clip:2,g:this.uid++});this.list.push(g),n.push(g),l++}}if(!t&&this.ix.has(9)&&!n.some(l=>l.id===9)&&this.trees?.length)for(let l=0;l<6;l++){let a=this.trees[Math.random()*this.trees.length|0],c=Math.hypot(a[1]-e.x,a[2]-e.z),h=Math.random()*6.28,f=a[1]+Math.cos(h)*1.6,u=a[2]+Math.sin(h)*1.6,d=Math.random()*6.28;if(c<(r?24:9)||!this.ok(f,u,.3)||!this.ok(f+Math.sin(d)*.95,u+Math.cos(d)*.95,.3))continue;let p=this.person(9,{post:1,x:f,z:u,yaw:d,clip:2,g:this.uid++});this.list.push(p);break}this.piles=this.list.filter(l=>l.id===9&&l.post).map(l=>({id:l.g,x:l.x+Math.sin(l.yaw+.75)*1.25,z:l.z+Math.cos(l.yaw+.75)*1.25}))}ok(e,t,n=.32){let i=this.w.ground;for(let[l,a]of[[0,0],[n,0],[-n,0],[0,n],[0,-n]]){let c=i.kindAt(e+l,t+a);if(c<=0||c>5)return!1}let r=!1,o=()=>{r=!0};return this.w.walls(e,t,.42,o),i.solids(e,t,.22,o),!r}lane(e,t,n,i,r,o){let l=this.g,a=l.X[n]-l.X[t],c=l.Z[n]-l.Z[t],h=Math.hypot(a,c)||1,f=e.c<=6,u=e.c>=11?(o-.5)*Math.max(1,e.w-1.6):r*(e.w/2+(f?1.85+o*2.1:1.75+o*.95));return[l.X[t]+a*i+c/h*u,l.Z[t]+c*i-a/h*u,a/h,c/h,h]}update(e,t,n,i){let r=this.g,o=Be.uWet.value>.5,l=Be.uWind.value,a=0;if(this.mt=(this.mt||0)-e,this.mt<0){this.mt=1.2;let h=r.nearest(t.x,t.z,f=>f.c>=2&&f.c<=12,1);this.mall=!!h&&h.w.c===11&&h.d<40,this.posts(t,o)}let c=this.q.peds*(this.mall?1.4:1);for(;this.list.length<c&&a++<(this.boot?3:500);){let h=Math.random()*6.283,f=(this.boot?50:7)+Math.random()*70,u=r.nearest(t.x+Math.cos(h)*f,t.z+Math.sin(h)*f,O=>O.c>=2&&O.c<=12&&O.c!==10,1);if(!u||u.d>30||u.h>.2)continue;let d=Math.random()<.5?1:-1,p=Math.random(),x=u.w.n[u.k],m=u.w.n[u.k+1],[g,v,_,M]=this.lane(u.w,x,m,u.t,d,p),w=this.party(u.w.c===11,o),b=Math.random()<.5?1:-1,y=Math.atan2(_*b,M*b);if(Math.hypot(g-t.x,v-t.z)<5||!this.fits(g,v,y,w.m,.3,w.pram)||this.list.some(O=>Math.abs(O.x-g)+Math.abs(O.z-v)<2.2))continue;let S=this.uid++,I=w.m.length===1,E=Math.random()*ph.length|0,F=null;for(let[O,T,P,D]of w.m){let[R,A]=this.slot({x:g,z:v},T,y),C=this.person(O,{solo:I,g:S,x:R,z:A,yaw:y,um:I?E:Math.random()*ph.length|0,day:P,wet:D,clip:o?D:P});F?(C.lead=F,C.off=T,F.mem.push(C)):(F=C,Object.assign(C,{w:u.w,k:u.k,t:u.t,dir:b,sd:d,of:p,v:w.v,pram:w.pram,m:w.m,mem:[],first:1}),I&&Math.random()<.2&&(C.clip=2)),this.list.push(C)}}this.boot=1,this.kinds.forEach(h=>h.L.forEach(f=>f.P.begin()));for(let h of[this.um,this.pram,this.broom])h.begin();for(let h of this.list){let f=this.D[h.kind],u=Math.hypot(h.x-t.x,h.z-t.z)>140;if(h.post){h.ph+=e/(h.id===9?2.5:11),(u||o&&h.id===9)&&(h.dead=1);continue}if(h.lead)continue;if(u){h.dead=1;continue}h.clip!==2&&(h.clip=o?h.wet:h.day);let d=(1-Ce(-(Math.sin(h.yaw)*l.x+Math.cos(h.yaw)*l.y)*.018,-.1,.25))*(h.v||f.stride*h.sc/f.dur*h.rate),p=0;if(h.clip!==2){let m=h.w,[g,v,_,M,w]=this.lane(m,m.n[h.k],m.n[h.k+1],h.t,h.sd,h.of),b=Math.atan2(_*h.dir,M*h.dir);h.first&&(h.yaw=b);let y=g-h.x,S=v-h.z,I=y*M*h.dir-S*_*h.dir,E=b+Ce(I*.35,-.45,.45),F=h.x-t.x,O=h.z-t.z,T=Math.hypot(F,O);T<3.6&&Math.sin(h.yaw)*-F+Math.cos(h.yaw)*-O>0&&(E+=(Math.sin(h.yaw)*O-Math.cos(h.yaw)*F>0?-1:1)*.5*(1-T/3.6));let P=h.mem.length?2.3:1.5;for(let J of this.list)if(J.g!==h.g){let W=J.x-h.x,K=J.z-h.z;if(W>P||W<-P||K>P||K<-P)continue;let se=Math.hypot(W,K);se<P&&se>.01&&(Math.sin(h.yaw)*W+Math.cos(h.yaw)*K)/se>.3&&(E+=(Math.sin(h.yaw)*K-Math.cos(h.yaw)*W>0?-1:1)*.45*(P-se))}let D=pt(E-h.yaw),R=Math.abs(D)>.9?.35:1;h.yaw=pt(h.yaw+Ce(D*3,h.mem.length?-1.5:-2.4,h.mem.length?1.5:2.4)*e);let A=d*R,C=h.x+Math.sin(h.yaw)*A*e,U=h.z+Math.cos(h.yaw)*A*e,B=(J,W,K)=>{C+=J*K,U+=W*K};this.w.walls(C,U,.34,B),this.w.ground.solids(C,U,.26,B);for(let J of h.mem){let[W,K]=this.slot({x:C,z:U},J.off,h.yaw),se=(ue,he,Ee)=>B(ue,he,Math.min(Ee,.03));this.w.walls(W,K,.34,se),this.w.ground.solids(W,K,.26,se)}let V=this.w.cross(h.x,h.z,C,U);h.chk=(h.chk||0)-e;let X=!1;if(h.chk<=0){if(h.chk=.22+Math.random()*.08,X=!this.fits(h.x+Math.sin(b)*1.15,h.z+Math.cos(b)*1.15,b,h.m,.22,h.pram),this.ok(h.x,h.z,.12))h.vis=0;else if(++h.vis>2){h.dead=1;continue}}X&&i-(h.last||-9)>2.5?(h.dir=-h.dir,h.last=i,h.jam=(h.jam||0)+1,h.jam>4&&(h.dead=Math.hypot(h.x-t.x,h.z-t.z)>25?1:0)):X&&i-h.last>1.2?h.mem.length||h.pram?Math.hypot(h.x-t.x,h.z-t.z)>25&&(h.dead=1):(h.clip=2,h.ph=Math.random()):i-(h.last||0)>12&&(h.jam=0),!V&&this.w.ground.kindAt(C,U)>0&&(p=Math.hypot(C-h.x,U-h.z)/e,p=Math.min(p,A),h.x=C,h.z=U,h.t+=(Math.sin(h.yaw)*_+Math.cos(h.yaw)*M)*A*e/w),h.t>1?h.k+2<m.n.length?(h.k++,h.t=0):(h.t=1,h.dir=-1):h.t<0&&(h.k>0?(h.k--,h.t=1):(h.t=0,h.dir=1)),h.ph+=p*e/(f.stride*h.sc)}else h.ph+=e/6.5;if(h.first=0,!e)continue;for(let m of h.mem){let[g,v]=this.slot(h,m.off),_=this.D[m.kind],M=g-m.x,w=v-m.z,b=Math.hypot(M,w),y=(d*1.7+.5)*e;b>y&&(M*=y/b,w*=y/b);let S=m.x+M,I=m.z+w,E=(F,O,T)=>{S+=F*T,I+=O*T};this.w.walls(S,I,.3,E),this.w.ground.solids(S,I,.24,E),!this.w.cross(m.x,m.z,S,I)&&this.w.ground.kindAt(S,I)>0&&(m.ph+=Math.min(Math.hypot(S-m.x,I-m.z),d*1.7*e)/(_.stride*m.sc),m.x=S,m.z=I),m.gap=Math.hypot(g-m.x,v-m.z),m.yaw=pt(m.yaw+Ce(pt(h.yaw-m.yaw)*5,-3,3)*e),m.gap>2.5&&(h.dead=Math.hypot(h.x-t.x,h.z-t.z)>20?1:h.dead)}let x=h.mem.some(m=>m.gap>.22);for(let m of h.mem)m.clip=x&&!(o&&m.wet===1)?0:o?m.wet:m.day;x&&!h.pram&&h.clip>2&&(h.clip=o?1:0)}this.list.some(h=>h.dead||h.lead?.dead)&&(this.list=this.list.filter(h=>!h.dead&&!h.lead?.dead));for(let h of this.list){let f=Math.hypot(h.x-n.x,h.z-n.z),u=this.D[h.kind];if(f<(h.id>9&&h.id<12?1.1:1.5))continue;let d=this.kinds[h.kind].L[f<this.q.pedLod?0:1],p=d.P.add(h.x,.13,h.z,h.yaw,h.sc);if(p<0&&(d=this.kinds[h.kind].L[1],p=d.P.add(h.x,.13,h.z,h.yaw,h.sc)),p>=0&&(d.an.set([h.ph,h.clip,h.top,0],p*4),l.z>.2)){let g=-.0105*(1+.25*Math.sin(i*3.1+h.g)),v=p*16;d.P.a[v+4]=l.x*g,d.P.a[v+6]=l.y*g}let x=Math.sin(h.yaw),m=Math.cos(h.yaw);if(h.clip===1||h.clip===5){let g=h.clip===5,v=g?u.h5:u.hu,_=h.x+(v[0]*m+v[2]*x)*h.sc,M=h.z+(-v[0]*x+v[2]*m)*h.sc;this.e.set(.1+.02*Math.sin(h.ph*12.57),h.yaw,(g?-.3:-.13)+.012*Math.sin(h.ph*6.28),"YXZ"),this.M.makeRotationFromEuler(this.e),g&&this.M.scale(this.v0[0].set(1.32,1.06,1.32)),this.M.setPosition(_,.13+v[1]*h.sc+.012*Math.sin(h.ph*12.57),M);let w=this.um.mat(this.M);w>=0&&this.um.ms[0].instanceColor.array.set(ph[h.um],w*3)}if(h.pram&&this.pram.add(h.x+x*.87*h.sc,.13,h.z+m*.87*h.sc,h.yaw,1),h.id===9&&h.clip===2){let g=h.ph%1*6.28318,v=Math.sin(g),_=Math.max(0,-Math.cos(g)),[M,w,b,y]=this.v0,S=h.sc;M.set(-.14+.05*v,1.3,.16).multiplyScalar(S),w.set(.42*v,.03+.1*_,.86-.1*v*v).multiplyScalar(S),b.copy(M).sub(w);let I=b.length();b.normalize(),y.set(1,0,0).cross(b).normalize();let E=new k().crossVectors(b,y),F=new Ae().makeRotationY(h.yaw);this.M.makeBasis(E,b,y).setPosition(w).premultiply(F),this.M.scale(M.set(1,Math.max(.8,I/1.5),1));let O=this.M.elements;O[12]+=h.x,O[13]+=.13,O[14]+=h.z,this.broom.mat(this.M)}}for(let h of this.guests)h.draw(this,n);this.kinds.forEach(h=>h.L.forEach(f=>{f.P.end(),f.an.needsUpdate=!0}));for(let h of[this.um,this.pram,this.broom])h.end()}};var v0=[[.02,.2,.5],[.74,.46,.02],[.02,.44,.38],[.035,.035,.04],[.5,.5,.5],[.32,.03,.03],[.05,.1,.07],[.55,.5,.4]],yM=[[.72,.72,.7],[.03,.03,.035],[.3,.33,.36],[.42,.02,.02],[.02,.16,.4],[.55,.5,.36],[.24,.45,.42],[.62,.3,.3]],_M=[[.62,.62,.6],[.03,.03,.035],[.4,.02,.02],[.55,.3,.32],[.05,.15,.35],[.3,.32,.34]],MM=[[.03,.1,.32],[.42,.05,.22],[.05,.28,.22],[.5,.4,.04],[.28,.29,.31],[.3,.1,.36]],nd={y:[.8,.5,.03],b:[.02,.22,.56],k:[.05,.05,.055]},bM=s=>{let e=s&32768?-1:1,t=s>>10&31,n=s&1023;return e*(t?2**(t-15)*(1+n/1024):n/1024*2**-14)},wM=s=>s.replace(/\.\d+$/,"");function mh(s,e,t=[0,0,0],n){s.updateWorldMatrix(!0,!0);let i=s.matrixWorld.clone().invert(),r=new Map,o=new Ae().makeTranslation(-t[0],-t[1],-t[2]);for(let h of e)s.getObjectByName(h)?.traverse(f=>{if(!f.isMesh)return;let u=f.geometry.clone().applyMatrix4(new Ae().multiplyMatrices(i,f.matrixWorld).premultiply(o));for(let p in u.attributes)["position","normal","uv"].includes(p)||u.deleteAttribute(p);u.attributes.uv||u.setAttribute("uv",new qe(new Float32Array(u.attributes.position.count*2),2));let d=wM(f.material.name);r.set(d,[...r.get(d)||[],u]),n.src[d]||=f.material});let l=[],a={taillight:1,headlight:2,screen:3,reflector:4,cbulb:5,cember:6};for(let[h,f]of[...r]){let u=n.src[h];if(u.map||u.transparent||h==="cglass"||h==="poncho")continue;r.delete(h);let d=["paint","helmet","dbox"].includes(h),p=d?[1,1,1]:u.color.toArray(),x=[d?h==="dbox"?.7:.28:h==="visor"?.06:u.roughness,d?0:u.metalness,a[h]||0,d?1:0];for(let m of f){let g=m.attributes.position.count,v=new Float32Array(g*3),_=new Float32Array(g*4);for(let M=0;M<g;M++)v.set(p,M*3),_.set(x,M*4);m.setAttribute("col",new qe(v,3)),m.setAttribute("pm",new qe(_,4)),m.deleteAttribute("uv"),l.push((m.index||m.setIndex([...Array(g).keys()]),m))}}let c=[...r].map(([h,f])=>[f.length>1?Nt(f.map(u=>(u.index||u.setIndex([...Array(u.attributes.position.count).keys()]),u))):f[0],n(h)]);return l.length?[[l.length>1?Nt(l):l[0],n.veh()],...c]:c}var y0={taillight:"vec3(6.,.12,.06)*(.12+uNight)",headlight:"vec3(6.,5.6,4.6)*(.05+uNight)",screen:"vec3(.10,.42,.50)*(.5+uNight)",reflector:"vec3(.9,.25,.02)*uNight*.4",cbulb:"vec3(1.,.62,.28)*(.35+9.*uNight)",cartsign:"diffuseColor.rgb*uNight*.55",cember:"vec3(1.,.18,.02)*(.5+1.2*uNight)*(.8+.2*sin(uTime*5.))"};function _0(){let s={},e=t=>s[t]||=(()=>{let n=e.src[t],i=["paint","helmet","dbox","poncho"].includes(t);if(t==="visor")return ke(new Xe({color:461066,roughness:.06,side:lt}),null,"vz");if(t==="cglass")return ke(new Xe({color:10466484,roughness:.05,transparent:!0,opacity:.16,depthWrite:!1}),null,"cgl");let r=i?t==="poncho"?new Lt({roughness:.38,side:lt,clearcoat:.4,clearcoatRoughness:.3}):new Lt({roughness:t==="dbox"?.7:.3,clearcoat:t==="dbox"?0:1,clearcoatRoughness:.08}):n.clone();r.name=t,r.map&&(r.map.anisotropy=8),["ccream","sage","cred","cyel","cblue","cgreen","cdark","cartsign","crepe"].includes(t)&&(r.side=lt);let o=y0[t];return ke(r,o&&(l=>{l.fragmentShader=l.fragmentShader.replace("#include <emissivemap_fragment>",`totalEmissiveRadiance+=${o};`)}),"cy"+t+(r.map?"m":""))})();return e.src={},e.veh=t=>s["veh"+(t||"")]||=ke(new Xe({name:"veh",side:lt}),n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;uniform vec4 uWind;attribute vec3 col;attribute vec4 pm;varying vec3 vCl;varying vec4 vPm;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vCl=col;vPm=pm;`+(t?"vec2 wL=uWind.xy*mat2(instanceMatrix[0].xz,instanceMatrix[2].xz)*.077;float hb=max(position.y-.6,0.);transformed.xz+=wL*uWind.z*hb*hb*(.16+.05*sin(uTime*3.7+position.x*3.))+vec2(sin(uTime*2.3+position.x*9.),cos(uTime*2.+position.z*9.))*.02*hb*(1.+uWind.z*2.);":"")),n.fragmentShader=n.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
varying vec3 vCl;varying vec4 vPm;`).replace("#include <color_fragment>",`diffuseColor.rgb=vCl;
#if defined(USE_COLOR) || defined(USE_COLOR_ALPHA) || defined(USE_INSTANCING_COLOR)
diffuseColor.rgb*=mix(vec3(1.),vColor.rgb,vPm.w);
#endif`).replace("#include <roughnessmap_fragment>","float roughnessFactor=vPm.x;").replace("#include <metalnessmap_fragment>","float metalnessFactor=vPm.y;").replace("#include <emissivemap_fragment>",`int glw=int(vPm.z+.5);if(glw>0)totalEmissiveRadiance+=${["",...["taillight","headlight","screen","reflector","cbulb","cember"].map((i,r)=>`glw==${r+1}?${y0[i]}:`)].join("")}vec3(0.);`)},"cyveh"+(t||"")),e}var Po={bike:{R:.345,f:[0,.345,.62],r:[0,.345,-.45],c:[0,.285,0]},ebike:{R:.232,f:[0,.232,.68],r:[0,.232,-.56]}},gh=class s{constructor(e,t,n,i,r,o,l){Object.assign(this,{g:i,q:r,w:o,list:[],t:0});let a=(d,p,x,m,g=!0)=>{let v=new Kt(e,mh(d,p,m,l),x,!0,g);return v.ms.forEach(_=>{_.userData.near=1,_.layers.enable(0)}),v},[c,h]=t,[f,u]=r.cyc>12?[10,34]:[4,16];this.P={bike:[a(c,["bike_frame","bike_steer"],f),a(n,["bike_lo"],u)],ebike:[a(h,["bike_frame","bike_steer"],f),a(n,["ebike_lo"],u)]},this.W={bike:a(c,["wheel_front"],f*2,Po.bike.f),ebike:a(h,["wheel_front"],f*2,Po.ebike.f)},this.crank=a(c,["crank"],f,Po.bike.c),this.pedal=a(c,["pedal_a"],f*2,[-.118,.115,0]),this.hel=a(n,["helmet"],40),this.box=a(n,["dbox"],20),this.lab={y:a(n,["dlabel_y"],12),b:a(n,["dlabel_b"],12)},this.capes=new Map,mh(n,["poncho"],[0,0,0],l),this.scene=e,this.mat=l,this.all=[...this.P.bike,...this.P.ebike,this.W.bike,this.W.ebike,this.crank,this.pedal,this.hel,this.box,this.lab.y,this.lab.b],this.M=new Ae,this.A=new Ae,this.B=new Ae,this.e=new Fn,this.v=new k,this.heads=new Map}reset(){this.list.length=0,this.boot=0}static ok(e){return e.c>=2&&e.c<=13&&e.c!==11&&e.c!==12&&e.c!==10&&e.w>=3}off(e,t){return t.c<=4?Math.max(1.2,t.w/2-.55-e.of*1.35):Math.max(.5,t.w/2-.5-e.of*.25)}pick(e,t,n){let i=this.g,r=Math.atan2(i.X[t]-i.X[e],i.Z[t]-i.Z[e]),o=[];for(let[a,c]of i.adj[t]){let h=i.ways[a];if(s.ok(h))for(let f of[c+1,c-1]){if(f<0||f>=h.n.length||h.one&&f<c||h.n[f]===e)continue;let u=h.n[f],d=Math.abs(pt(Math.atan2(i.X[u]-i.X[t],i.Z[u]-i.Z[t])-r));d>2.2||o.push([h,u,(h===n?5:1)*(d<.4?3:1)*(h.c===9?.25:1)])}}if(!o.length)return null;let l=Math.random()*o.reduce((a,c)=>a+c[2],0);for(let a of o)if((l-=a[2])<=0)return a;return o[0]}extend(e){let t=this.g,n=this.pick(e.a,e.b,e.w),i=t.X[e.b]-t.X[e.a],r=t.Z[e.b]-t.Z[e.a],o=Math.hypot(i,r)||1,l=i/o,a=r/o,c=this.off(e,e.w),h=t.X[e.b],f=t.Z[e.b],u=t.signal(e.b)&&t.adj[e.b].length>1;if(!n){e.path.push({x:h-a*c,z:f+l*c,h:t.H[e.b],w:e.w,end:1}),e.end=1;return}let d=t.X[n[1]]-h,p=t.Z[n[1]]-f,x=Math.hypot(d,p)||1,m=d/x,g=p/x,v=this.off(e,n[0]),_=l*g-a*m,M,w;if(Math.abs(_)<.3){let b=(c+v)/2,y=-(a+g),S=l+m,I=Math.hypot(y,S)||1;M=h+y/I*b,w=f+S/I*b}else{let b=h-a*c,y=f+l*c,S=h-g*v,I=f+m*v,E=Ce(((S-b)*g-(I-y)*m)/_,-14,14);M=b+l*E,w=y+a*E}e.path.push({x:M,z:w,h:t.H[e.b],w:e.w,sig:u,right:_>.5,turn:Math.abs(_)>.5}),e.a=e.b,e.b=n[1],e.w=n[0]}spawn(e,t,n){let i=this.g;for(let r=0;r<10;r++){let o=Math.random()*6.283,l=t+Math.random()*(n-t),a=i.nearest(e.x+Math.cos(o)*l,e.z+Math.sin(o)*l,s.ok,1);if(!a||a.d>40||a.h>.3)continue;let c=a.w,h=c.one||Math.random()<.5?1:-1,f=Math.random(),u=f<.42?"bike":"ebike",d=u==="ebike"&&Math.random()<.36?Math.random()<.6?"y":"b":null,p=this.peds,x=y=>y[Math.random()*y.length|0];if(c.c===9&&Math.random()<.6)continue;let m=Math.random()<(d?.92:.5),g=u==="bike"&&Math.random()<.14&&p.ix.has(12)?12:x(m?p.men:p.women),v={type:u,id:g,kind:p.ix.get(g),del:d,w:c,of:Math.random(),a:c.n[h>0?a.k:a.k+1],b:c.n[h>0?a.k+1:a.k],path:[],sc:1+Math.random()*.03,ph:Math.random(),wa:0,v:3,yaw:0,lean:0,sh:0,hl:u==="bike"?.85:.8,hw:.3,cruise:u==="bike"?g===12?2.9:3.4+Math.random()*1.9:(d?6.2:5.2)+Math.random()*1.2,top:d?d==="y"?12:13:Math.random()*12|0,col:x(u==="bike"?Math.random()<.55?v0.slice(0,3):v0:yM),hat:u==="ebike"?Math.random()<.96:Math.random()<.12,hc:d?nd[d]:x(_M),cape:Math.random()<(u==="ebike"?.72:.5)?x(MM):null,box:d?nd[d]:u==="ebike"&&Math.random()<.12?nd.k:null,stop:10.5+Math.random()*3,wait:0,free:0,pedal:1},_=i.X[v.b]-i.X[v.a],M=i.Z[v.b]-i.Z[v.a],w=Math.hypot(_,M)||1,b=this.off(v,c);if(v.x=a.x-M/w*b,v.z=a.z+_/w*b,v.y=a.h,v.yaw=Math.atan2(_,M),!(this.w.ground.kindAt(v.x,v.z)>0&&c.c<9)&&!(Math.hypot(v.x-e.x,v.z-e.z)<t*.8||this.list.some(y=>Math.hypot(y.x-v.x,y.z-v.z)<3)||this.cars?.some(y=>Math.hypot(y.x-v.x,y.z-v.z)<y.hl+1.6))){for(v.path.push({x:v.x,z:v.z,h:a.h,w:c});v.path.length<5&&!v.end;)this.extend(v);return v.s=0,v.v=v.cruise*.8,this.list.push(v),v}}}update(e,t,n,i,r){let o=this.q.cyc*(r?.75:1);if(this.list.length<o)for(let l=0;l<(this.boot?1:60);l++)this.list.length<o&&this.spawn(t,this.boot?75:9,this.boot?170:130);this.boot=1,this.night=r;for(let l=this.list.length-1;l>=0;l--){let a=this.list[l],c=a.path,h=Math.sin(a.yaw),f=Math.cos(a.yaw),u=Math.hypot(a.x-t.x,a.z-t.z);if(u>210||a.lost>2&&u>30){this.list.splice(l,1);continue}if(!e)continue;for(;c.length<5&&!a.end;)this.extend(a);let d=c[0],p=c[1];if(!p){this.list.splice(l,1);continue}let x=Math.hypot(p.x-d.x,p.z-d.z)||.01,m=(p.x-d.x)/x,g=(p.z-d.z)/x,v=(a.x-d.x)*m+(a.z-d.z)*g;Math.abs(pt(Math.atan2(m,g)-a.yaw))<.7&&(a.s+=Ce(v-a.s,-a.v*e,a.v*e)*.5);let M=Be.uWind.value,w=h*M.x+f*M.y,b=a.cruise*Ce(1+w*(a.type==="bike"?.022:.008),.62,1.12),y=!1,S=(me,re,ze,We,Ue,yt=.5)=>{let je=me-a.x,Et=re-a.z,nt=je*h+Et*f;if(nt<.1||nt>13)return 0;let Rt=je*f-Et*h;if(Math.abs(Rt)>Ue)return 0;let Mt=nt-ze-a.hl-yt;return b=Math.min(b,Mt<.1?0:Math.min(a.cruise,We+Mt*.8)),Rt||.01},I=null;for(let me of this.list)if(me!==a&&Math.abs(me.x-a.x)<14&&Math.abs(me.z-a.z)<14){let re=Math.abs(pt(me.yaw-a.yaw));re<1.3?S(me.x,me.z,me.hl,me.v*Math.cos(re),.62)&&me.v<a.cruise-.5&&(I=me):re<2.3&&S(me.x,me.z,.5,0,.7)}if(a.wait<6){for(let me of this.cars||[])if(Math.abs(me.x-a.x)<16&&Math.abs(me.z-a.z)<16&&Math.abs(me.y-a.y)<2){let re=Math.abs(pt(me.yaw-a.yaw));S(me.x,me.z,re<.6||re>2.5?me.hl:me.hw+.6,re<1.2?me.v:0,(re<.6||re>2.5?me.hw:me.hl*.8)+.42)}}Math.abs(t.y-a.y)<2&&S(t.x,t.z,.85,Math.max(0,t.v*Math.cos(pt(t.yaw-a.yaw))),.75)&&(I||=t,Math.abs(t.v)<a.cruise-1.2&&u<7&&(y=!0));let E=a.w&&p.w.w>=6&&b>0,F=f,O=-h,T=0;I&&E&&![...this.cars||[],...this.list,t].some(re=>{if(re===a||re===I)return!1;let ze=re.x-a.x,We=re.z-a.z,Ue=ze*h+We*f,yt=ze*F+We*O,je=re.hl||.9;return Ue>-je-7&&Ue<je+9&&yt>.25&&yt<1.75+(re.hw||.3)})&&(T=1.15,a.pass=1.4),a.pass=Math.max(0,(a.pass||0)-e),a.pass&&(T=1.15,a.sh>.6&&(b=Math.max(b,Math.min(a.cruise,(I?.v||0)+1.8)))),a.sh+=Ce(T-a.sh,-.9*e,1.1*e);let P=x-a.s;if(a.free=Math.max(0,a.free-a.v*e),!a.free)for(let me=1,re=P;me<c.length&&re<30;me++){let ze=c[me];if(ze.sig&&!(ze.right&&ze.turn)){let We=fh(a.yaw,i),Ue=re-a.stop;if(re<a.stop-3.5){a.free=32;break}We>0&&!(We===1&&Ue<1.5)&&(b=Math.min(b,Math.max(0,Ue*.7)));break}if(c[me+1])re+=Math.hypot(c[me+1].x-ze.x,c[me+1].z-ze.z);else break}let D=1.3+a.v*.32,R=0,A=a.s+D;for(;R+2<c.length;){let me=Math.hypot(c[R+1].x-c[R].x,c[R+1].z-c[R].z);if(A<=me)break;A-=me,R++}let C=c[R],U=c[R+1],B=Math.hypot(U.x-C.x,U.z-C.z)||.01,V=Math.min(1,A/B),X=(U.x-C.x)/B,J=(U.z-C.z)/B,W=Zt(C.x,U.x,V)+J*a.sh,K=Zt(C.z,U.z,V)-X*a.sh,se=pt(Math.atan2(W-a.x,K-a.z)-a.yaw);b=Math.min(b,a.cruise*Ce(1.25-Math.abs(se)*1.1,.28,1));let ue=b<a.v?Math.max(-4.5,(b-a.v)*2.8):Math.min(a.type==="bike"?.9:1.5,(b-a.v)*1.2);a.v=Math.max(0,a.v+ue*e),a.v<.06&&b<.1&&(a.v=0),a.wait=a.v<.3||a.wait>6&&a.wait<9?a.wait+e:0;let he=Ce(se*2.6,-1.9,1.9)*Ce(a.v/1.6,0,1);a.yaw=pt(a.yaw+he*e),a.lean=Zt(a.lean,Ce(-he*a.v/9.8+(M.x*f-M.y*h)*.009,-.32,.32),1-Math.exp(-6*e)),a.steer=he,a.x+=Math.sin(a.yaw)*a.v*e,a.z+=Math.cos(a.yaw)*a.v*e;for(let me of this.cars||[]){let re=a.x-me.x,ze=a.z-me.z;if(Math.abs(re)>8||Math.abs(ze)>8||Math.abs(me.y-a.y)>2)continue;let We=Math.sin(me.yaw),Ue=Math.cos(me.yaw),yt=re*We+ze*Ue,je=re*Ue-ze*We,Et=me.hl+.5-Math.abs(yt),nt=me.hw+.34-Math.abs(je);if(Et>0&&nt>0){let Rt=Math.min(nt,2.2*e),Mt=Math.min(Et,2.5*e);nt<Et?(a.x+=Ue*Math.sign(je)*Rt,a.z-=We*Math.sign(je)*Rt):(a.x+=We*Math.sign(yt)*Mt,a.z+=Ue*Math.sign(yt)*Mt,a.v*=.9)}}for(a.s+=a.v*e,a.wa+=a.v*e/Po[a.type].R,a.v>.4&&(a.pt=(a.pt||0)-e,a.pt<0&&(a.pedal=Math.random()<.8?1:0,a.pt=a.pedal?4+Math.random()*9:1+Math.random()*2),a.pedal&&ue>-1&&(a.ph+=a.v*e/4.6));a.s>=x&&c.length>2;)a.s-=x,c.shift(),x=Math.hypot(c[1].x-c[0].x,c[1].z-c[0].z)||.01;a.s>=x&&c[1].end&&(a.lost=9,a.v=0),d=c[0],p=c[1];let Ee=Ce(a.s/x,0,1);a.y=Zt(d.h,p.h,Ee),a.dev=Math.abs((a.x-d.x)*(p.z-d.z)/x-(a.z-d.z)*(p.x-d.x)/x),a.lost=a.lost===9?9:a.dev>4.5?(a.lost||0)+e:0,y&&this.ring&&i-(this.rang||-99)>9&&(this.rang=i,this.ring(a.type,Ce(1-u/9,.15,.8)))}}head(e,t,n,i){let r=e.ex[7],o=e.N,l=(n%1+1)%1*o,a=Math.floor(l),c=l-a,h=e.id*1e4+t*100,f=x=>{let m=this.heads.get(h+x);if(!m){m=new Float32Array(12);let g=((t*o+x)*e.nb*3+r*3)*4;for(let v=0;v<12;v++)m[v]=bM(e.m[g+v]);this.heads.set(h+x,m)}return m},u=f(a%o),d=f((a+1)%o),p=x=>u[x]+(d[x]-u[x])*c;return i.set(p(0),p(1),p(2),p(3),p(4),p(5),p(6),p(7),p(8),p(9),p(10),p(11),0,0,0,1)}cape(e,t,n){let i=e.kind+e.type,r=this.capes.get(i);if(r)return r;let o=t.ex,l=e.type==="bike"?o[6]:1,[a,c]=e.type==="bike"?[1.083*l,.413*l]:[1.036,.376];this.head(t,n,0,this.B);let h=new k(o[0],o[1]-.155*o[4]/.1,o[2]-.045).applyMatrix4(this.B),f=h.y,u=h.z,d=e.type==="bike"?-.4*l:-.42,p=[[.078,f+.012,u+.082,f+.022,u-.082],[.115,f-.02,u+.115,f-.012,u-.11],[.225,f-.05,u+.17,f-.05,u-.16],[.285,f-.1,u+.235,f-.13,u-.2],[.36,Math.max(a+.15,(f+a)/2+.02),u+.36,f-.28,Math.min(u-.24,d+.1)],[.425,a+.105,c+.14,f-.42,d-.02],[.44,a+.02,c+.19,f-.53,d-.07],[.45,.74,c+.22,.76,d-.1],[.455,.58,c+.22,.62,d-.12]],x=48,m=[],g=[];p.forEach(([_,M,w,b,y],S)=>{let I=S/8;for(let E=0;E<x;E++){let F=E/x*6.28318,O=Math.sin(F),T=(O+1)/2,P=1+.05*I*I*Math.sin(F*9+S*.4)+.025*I*Math.sin(F*17);if(m.push(Math.cos(F)*_*P,b+(M-b)*(S>2&&S<7?T*T*(3-2*T):T),(w+y)/2+O*(w-y)/2*P),S<8){let D=(E+1)%x,R=S*x;g.push(R+E,R+D,R+x+D,R+E,R+x+D,R+x+E)}}});let v=new rt;if(v.setAttribute("position",new He(m,3)),v.setIndex(g),v.computeVertexNormals(),v.attributes.normal.getY(2*x)<0){let _=v.attributes.normal.array;for(let M=0;M<_.length;M++)_[M]=-_[M];for(let M=0;M<g.length;M+=3)[g[M],g[M+1]]=[g[M+1],g[M]];v.setIndex(g)}return r=new Kt(this.scene,[[v,this.mat("poncho")]],6,!0,!0),r.ms.forEach(_=>{_.userData.near=1,_.layers.enable(0)}),this.capes.set(i,r),r.begin(),r}draw(e,t){for(let a of this.capes.values())a.begin();for(let a of this.all)a.begin();let n=this.M,i=this.A,r=this.B,o=this.q.pedLod*.9+4,l=(a,c,h)=>{if(c>=0)for(let f of a.ms)f.instanceColor&&f.instanceColor.array.set(h,c*3)};this.lights=[];for(let a of this.list){let c=Math.hypot(a.x-t.x,a.z-t.z);if(c>190||c<.9)continue;let h=e.D[a.kind],f=Po[a.type],u=a.type==="bike"?h.ex[6]:1,d=a.sc*u;this.e.set(0,a.yaw,a.lean,"YXZ"),n.makeRotationFromEuler(this.e).setPosition(a.x,a.y+(a.y>.3?.02:0),a.z);let p=-1,x=i.copy(n).scale(this.v.set(d,d,d));if(c<o&&(p=this.P[a.type][0].mat(x),l(this.P[a.type][0],p,a.col),p>=0)){for(let v of[f.f,f.r])r.makeRotationX(a.wa).setPosition(...v).premultiply(x),this.W[a.type].mat(r);if(a.type==="bike"){let v=a.ph*6.28318,_=Math.cos(v),M=Math.sin(v);r.makeRotationX(v).setPosition(...f.c).premultiply(x),this.crank.mat(r);for(let w of[1,-1])r.makeTranslation(.118*w,.285+w*_*.17,w*M*.17).premultiply(x),this.pedal.mat(r)}}p<0&&(p=this.P[a.type][1].mat(x),l(this.P[a.type][1],p,a.col)),a.box&&(r.copy(n).scale(this.v.setScalar(1)),a.type==="ebike"&&(l(this.box,this.box.mat(r),a.box),a.del&&this.lab[a.del].mat(r)));let m=i.copy(n).scale(this.v.setScalar(a.sc)),g=a.type==="bike"?8:9;if(e.body(a.kind,m,a.ph,g,a.top,c),a.hat){this.head(h,g,a.ph,r).premultiply(m);let v=h.ex;r.multiply(new Ae().makeTranslation(v[0],v[1],v[2])).scale(this.v.set(v[3],v[5],v[4])),l(this.hel,this.hel.mat(r),a.hc)}if(this.night&&a.cape){let v=this.cape(a,h,g);l(v,v.mat(m),a.cape)}c<130&&a.y<1.5&&this.lights.push(a)}for(let a of[...this.all,...this.capes.values()])a.end()}};var ys=(s,e,t=0)=>{let n=Math.sin(s*127.1+e*311.7+t*74.7)*43758.5453;return n-Math.floor(n)},Io=[{n:"cart_potato",x0:-.66,x1:1.72,z:.52,v:[-.15,-.8],lamp:[-.05,1.95,.3],steam:[-.2,1.52,0],who:[4,12,9,2]},{n:"cart_haws",x0:-.86,x1:.86,z:.5,v:[.05,-.82],lamp:[0,1.76,.05],who:[13,6,4]},{n:"cart_flowers",x0:-.72,x1:1.8,z:.54,v:[0,-.86],lamp:[0,1.8,0],who:[3,5,7,13]},{n:"cart_coffee",x0:-.82,x1:1.85,z:.62,v:[-.1,-.88],lamp:[0,1.96,.3],who:[0,1,5,2]},{n:"cart_pancake",x0:-.84,x1:1.9,z:.6,v:[-.15,-.86],lamp:[0,1.86,0],steam:[-.34,1.16,.02],who:[7,4,13]},{n:"cart_fruit",x0:-.86,x1:1.92,z:.62,v:[-.1,-.9],lamp:[0,1.95,.3],who:[6,13,12]},{n:"cart_balloons",x0:-.5,x1:.5,z:.45,v:[-.62,-.35],who:[12,5]}],xh=class{constructor(e,t,n,i,r,o,l){Object.assign(this,{g:n,q:i,w:r,peds:o,seen:new Set,list:[],todo:[],last:[1e9,0]});let a=(f,u,d=!0)=>{let p=new Kt(e,mh(t,[f],[0,0,0],l),u,d);return p.ms.forEach(x=>{x.userData.near=1,x.layers.enable(0)}),p};this.P=Io.map(f=>a(f.n,6)),this.P[6].ms.forEach(f=>{f.material.name==="veh"&&(f.material=l.veh(1))}),this.glass=a("haws_glass",6,!1);let c=new xn(1,1),h=ke(new Xe({color:15921388,roughness:1,transparent:!0,depthWrite:!1}),f=>{f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;varying float vT;varying vec2 vQ;varying float vS;`).replace("#include <begin_vertex>","vec3 c0=instanceMatrix[3].xyz;vS=instanceMatrix[0].x;float a=fract(uTime*.22+vS);vT=a;vQ=position.xy;float z=.16+.62*a;vec3 transformed=vec3(0.);").replace("#include <project_vertex>","float wv=sin(uTime*.9+vS*17.+c0.x);vec4 wp4=vec4(c0+vec3(wv*.12*a+.22*a*a,a*1.15,cos(uTime*.7+vS*11.)*.10*a),1.);vec4 mvPosition=viewMatrix*wp4;mvPosition.xy+=position.xy*z;gl_Position=projectionMatrix*mvPosition;").replace("#include <beginnormal_vertex>","vec3 objectNormal=vec3(0.,1.,0.);"),f.fragmentShader=f.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
varying float vT;varying vec2 vQ;varying float vS;`).replace("#include <color_fragment>","float rr=length(vQ)*2.;float nn=fbm(vQ*3.2+vec2(vS*31.,-uTime*.35));diffuseColor.a=smoothstep(1.,.15,rr)*smoothstep(.25,.75,nn)*sin(3.1416*pow(vT,.6))*.34;")},"steam");this.steam=new Kt(e,[[c,h]],48,!1),this.steam.ms.forEach(f=>{f.receiveShadow=!1,f.renderOrder=5,f.layers.set(1)})}fits(e,t,n,i){let r=this.w.ground,o=Math.sin(n),l=Math.cos(n),a=(h,f)=>[e+o*f+l*h,t+l*f-o*h],c=(h,f,u)=>{let[d,p]=a(h,f),x=r.kindAt(d,p);if(x<1||x>5||x===2)return!1;let m=!1,g=()=>{m=!0};return this.w.walls(d,p,u+.25,g),r.solids(d,p,u,g),!m};for(let h=i.x0;h<=i.x1+.01;h+=(i.x1-i.x0)/4)for(let f of[-i.z,0,i.z])if(!c(h,f,.32))return!1;if(!c(i.v[0],i.v[1],.3))return!1;for(let h=i.x0-.3;h<=i.x1+.4;h+=.7)for(let f of[1.05,1.7])if(!c(h,f,.28))return!1;return!0}tryAt(e){let{w:t,k:n,s:i,sd:r,mall:o}=e,l=this.g,a=t.n[n],c=t.n[n+1],h=l.X[c]-l.X[a],f=l.Z[c]-l.Z[a],u=Math.hypot(h,f)||1,d=h/u,p=f/u,x=ys(t.id,n,5),m=!1,g=o?[1,6,0,1,3,2,6,0][x*8|0]:[0,4,2,5,3,0,1,5,4,2][x*10|0],v=Io[g];for(let _ of[0,3,-3,6,-6,9,-9]){let M=i+_;if(!(M<2||M>u-2))for(let w of o?[t.w/2+3.2,t.w/2+2,t.w/2+.9,t.w/2-.2]:[t.w/2+1.55,t.w/2+1.9,t.w/2+2.4,t.w/2+3.2])for(let b of o?[1,-1]:[1]){let y=l.X[a]+d*M-p*w*r,S=l.Z[a]+p*M+d*w*r,I=(o?p:-p)*r*b,E=(o?-d:d)*r*b,F=Math.atan2(I,E);if(!(this.list.some(O=>Math.hypot(O.x-y,O.z-S)<22||O.ty===g&&Math.hypot(O.x-y,O.z-S)<90)||!this.fits(y,S,F,v)))return this.put(g,y,S,F,ys(t.id,n,9)),!0}}return!1}put(e,t,n,i,r){let o=Io[e],l=Math.sin(i),a=Math.cos(i),c=(w,b)=>[t+l*b+a*w,n+a*b-l*w],h=this.peds,f=this.w.ground.extra,u=this.w.ground.extra,d={ty:e,x:t,z:n,yaw:i,ppl:[],solids:[]},p=(o.x0+o.x1)/2,x=(o.x1-o.x0)/2,m=w=>(ai(u,w),w);{let w=c(p,0),b=o.z*.62,y=Math.max(.01,x-b);m([w[0],w[1],a*y,-l*y,b]),o.x1-o.x0<1.9;{let S=c((o.x0+Math.min(o.x1,.85))/2,0),I=(Math.min(o.x1,.85)-o.x0)/2-.2;for(let E of[-o.z+.25,o.z-.25]){let F=c((o.x0+Math.min(o.x1,.85))/2,E);m([F[0],F[1],a*I,-l*I,.22])}}}let g=(w,b,y,S,I,E)=>{let F=h.ix.get(w);if(F===void 0)return;let[O,T]=c(b,y),P=m([O,T,0,0,.24]);d.ppl.push({kind:F,x:O,z:T,yaw:i+S,clip:I,ph:ys(O,T),sc:1,top:ys(T,O)*12|0,cust:E,s:P,rate:1/(I===10?3.2:10+ys(O,T,3)*4)})},v=o.who.filter(w=>h.ix.has(w));v.length&&g(v[r*v.length|0],o.v[0],o.v[1],e===6?.3:0,e===6?2:10);let _=r<.3?0:r<.72?1:2,M=e===1||e===6;for(let w=0;w<_;w++){let b=ys(t,n,w+11),y=M&&w===1&&h.kids.length?h.kids:b<.5?h.men:h.women,S=y[ys(n,t,w+3)*y.length|0];g(S,(w?.45:-.28)+(b-.5)*.2,o.z+.52+b*.14+(w?.06:0),Math.PI+(w?.28:-.18),2,1)}this.list.push(d)}update(e,t,n){let i=this.last,r=this.g;if(Math.hypot(t.x-i[0],t.z-i[1])>18){this.last=[t.x,t.z];let o=new Set;for(let l=-2;l<=2;l++)for(let a=-2;a<=2;a++){let c=r.cell?.(t.x+l*60,t.z+a*60);if(c)for(let h=0;h<c.length;h+=2)o.add(c[h]+"_"+c[h+1])}this.near=o;for(let l of o){if(this.seen.has(l))continue;let[a,c]=l.split("_").map(Number),h=r.ways[a];if(!h||h.c<4||h.c===10||h.c>11){this.seen.add(l);continue}let f=h.n[c],u=h.n[c+1],d=Math.hypot(r.X[u]-r.X[f],r.Z[u]-r.Z[f]),p=(r.X[f]+r.X[u])/2,x=(r.Z[f]+r.Z[u])/2;if(d<14||r.H[f]>.2||r.H[u]>.2){this.seen.add(l);continue}if(this.w.ground.kindAt(p,x)<0||Math.hypot(p-t.x,x-t.z)>150)continue;this.seen.add(l),this.onWay?.(h,c,d,h.c===11);let m=h.c===11,g=m?60:85,v=Math.max(1,Math.round(d/g));for(let _=0;_<v;_++)for(let M of[1,-1])ys(a,c+_*7,M)<(m?.55:.42)&&this.todo.push({w:h,k:c,s:d*(_+.3+.4*ys(a,c,_))/v,sd:M,mall:m})}}for(let o=0;o<(this.boot?1:30)&&this.todo.length;o++)this.tryAt(this.todo.shift());if(this.boot=1,n!==this.night){this.night=n;for(let o of this.list)for(let l of o.ppl)l.cust&&(l.s[4]=n?-9:.24)}for(let o of this.list)for(let l of o.ppl)l.ph+=e*l.rate;this.p=t}draw(e,t){for(let r of[...this.P,this.glass,this.steam])r.begin();this.on=[];let n=new Ae,i=new k(1,1,1);for(let r of this.list){let o=Math.hypot(r.x-t.x,r.z-t.z);if(o>160)continue;let l=Io[r.ty];if(!(this.P[r.ty].add(r.x,.13,r.z,r.yaw,1)<0)){if(r.ty===1&&this.glass.add(r.x,.13,r.z,r.yaw,1),this.on.push(r),l.steam&&o<60){let[a,c,h]=l.steam,f=Math.sin(r.yaw),u=Math.cos(r.yaw);for(let d=0;d<7;d++)n.identity(),n.elements[0]=(d+.5)/7,n.setPosition(r.x+f*h+u*a,.13+c,r.z+u*h-f*a),this.steam.mat(n)}for(let a of r.ppl){if(a.cust&&this.night)continue;let c=Math.hypot(a.x-t.x,a.z-t.z);c>120||c<1.2||(n.makeRotationY(a.yaw).scale(i.setScalar(a.sc)).setPosition(a.x,.13,a.z),e.body(a.kind,n,a.ph,a.clip,a.top,c))}}}for(let r of[...this.P,this.glass,this.steam])r.end()}lamp(e){if(!Io[e.ty].lamp)return null;let n=Math.sin(e.yaw),i=Math.cos(e.yaw);return[e.x+n*.4,e.z+i*.4]}};var Lo={day:{v:1.2,g:.5,rain:0},rain:{v:3.4,g:.45,rain:1},wind:{v:9.5,g:.62,rain:0},night:{v:2.2,g:.4,rain:1}},vh=class{constructor(e,t){this.v=[0,0],this.speed=0,this.gust=0,this.mode=Lo.day;let n=this.n=[2500,7e3,13e3,2e4][t],i=new ar;i.setAttribute("position",new He([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),i.setIndex([0,1,2,0,2,3]);let r=new Float32Array(n*4);for(let l=0;l<r.length;l++)r[l]=Math.random();i.setAttribute("seed",new Ht(r,4)),i.instanceCount=n,this.fall=new k,this.cv=new k,this.last=null;let o=new sn({transparent:!0,depthWrite:!1,side:lt,uniforms:{...Be,uFall:{value:this.fall},uCV:{value:this.cv},uPx:{value:.0012}},vertexShader:`attribute vec4 seed;uniform vec3 uFall,uCV;uniform float uPx;varying vec2 vU;varying vec3 vL;varying float vA;${To}
        void main(){vec3 B=vec3(34.,20.,34.);vec3 vel=vec3(uWind.x*.85,-7.6-2.6*seed.w,uWind.y*.85);vec3 p=seed.xyz*B+uFall*(.75+.25*seed.w)+vec3(0.,-uTime*(7.6+2.6*seed.w),0.);vec3 c=cameraPosition+vec3(0.,3.,0.);p=mod(p-c+B*.5,B)-B*.5+c;
        vec3 rel=vel-uCV;vec3 tail=p-rel*(.040+.026*seed.w);vec3 to=p-cameraPosition;float d=length(to);vec3 side=normalize(cross(rel,to))*max(.0034,d*uPx);vec3 q=mix(p,tail,position.y)+side*position.x;
        vec3 amb=mix(uHaze*1.35+.12,vec3(.045,.05,.065),step(.5,uNight));vL=amb+localLight(p,vec3(0.,1.,0.))*.42*step(.5,uNight);vU=vec2(position.x*2.,position.y);vA=(.20+.24*fract(seed.w*7.))*smoothstep(.7,2.2,d)*(1.-smoothstep(12.,17.,d))*step(.02,p.y);gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}`,fragmentShader:"varying vec2 vU;varying vec3 vL;varying float vA;void main(){float a=vA*(1.-vU.x*vU.x)*smoothstep(0.,.25,vU.y)*smoothstep(1.,.5,vU.y);gl_FragColor=vec4(vL*1.25,a);}"});this.mesh=new tt(i,o),this.mesh.frustumCulled=!1,this.mesh.renderOrder=20,this.mesh.layers.set(1),this.mesh.visible=!1,e.add(this.mesh),this.m=o}set(e){this.mode=Lo[e]||Lo.day,this.mesh.visible=!!this.mode.rain}update(e,t,n,i){let r=this.mode,o=.55+.35*Math.sin(t*.037)+.16*Math.sin(t*.21),l=.5+.5*Math.sin(t*.47+1.3*Math.sin(t*.19)),a=.5+.5*Math.sin(t*1.9+2*Math.sin(t*.61));if(this.gust=l*l*.75+l*a*.25,this.speed=r.v*(1-r.g*.6+r.g*1.7*this.gust),this.v[0]=Math.cos(o)*this.speed,this.v[1]=Math.sin(o)*this.speed,Be.uWind.value.set(this.v[0],this.v[1],Ce(this.speed/13,0,1.3),r.v>6?1:0),!!r.rain){this.fall.x+=this.v[0]*.85*e,this.fall.z+=this.v[1]*.85*e;for(let c of["x","z"])this.fall[c]%=136;this.last&&e>0?(this.cv.lerp(new k().subVectors(n.position,this.last).divideScalar(e).clampLength(0,14),.25),this.last.copy(n.position)):this.last=n.position.clone(),this.m.uniforms.uPx.value=Math.tan(n.fov*Math.PI/360)/i*2.2}}};var _s=(s,e,t=0)=>{let n=Math.sin(s*91.7+e*263.3+t*47.9)*43758.5453;return n-Math.floor(n)},ma=4320,gr=s=>[s%4/4,Math.floor(s/4)*576/ma,.25,576/ma],SM=s=>[s%2/2,(2304+Math.floor(s/2)*384)/ma,.5,384/ma],TM=s=>[s/8,3840/ma,.125,480/ma],AM=1.05,da=20,zs=512,yh=104,dn=(s,e,t,n,i,r)=>new Yt(s,e,t).translate(n,i,r),pa=(s,e,t,n,i)=>new Ke(s,s,e,12).translate(t,n,i),_h=class{constructor(e,t,n,i,r,o,l){Object.assign(this,{g:i,q:r,w:o,shops:l,list:[],todo:[],sd:new Map,ss:Array(da).fill(null),t:0}),t.flipY=!1,t.anisotropy=8,t.needsUpdate=!0;let a=(p,x,m)=>{let g=new xn(1,1),v=new Ht(new Float32Array(x*4),4),_=new Ht(new Float32Array(x*4),4);for(let b of[v,_])b.setUsage(qi);g.setAttribute("cell",v),g.setAttribute("alt",_);let M=ke(new Xe({roughness:.4,color:16777215}),b=>{b.uniforms.tAd={value:p},b.vertexShader=b.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 cell,alt;varying vec4 vC,vA;varying vec2 vP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vC=cell;vA=alt;vP=vec2(uv.x,1.-uv.y);`),b.fragmentShader=b.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
uniform sampler2D tAd;varying vec4 vC,vA;varying vec2 vP;`).replace("#include <map_fragment>","vec2 pq=vP;vec2 b0=vC.xy;vec2 gx=dFdx(vP)*vC.zw,gy=dFdy(vP)*vC.zw;float gap=1.;if(vA.w>0.){float T=9.+4.*fract(vA.w*7.3),c=mod(uTime+vA.w*37.,2.*T),s=c<T?smoothstep(T-.9,T,c):1.+smoothstep(2.*T-.9,2.*T,c);pq.y+=s;float n=floor(pq.y);gap=smoothstep(.0,.006,abs(pq.y-1.))*smoothstep(.0,.006,abs(pq.y-2.));if(mod(n,2.)>.5)b0=vA.xy;pq.y-=n;}pq=clamp(pq,.004,.996);diffuseColor.rgb*=textureGrad(tAd,b0+pq*vC.zw,gx,gy).rgb*gap;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*vA.z*(.10+.90*uNight);")},m),w=new Kt(e,[[g,M]],x,!1);return w.ms.forEach(b=>b.layers.enable(0)),{P:w,cell:v,alt:_}};this.F=a(t,420,"adface"),this.cv=document.createElement("canvas"),this.cv.width=zs*2,this.cv.height=yh*da/2,this.c=this.cv.getContext("2d"),this.nt=new Mi(this.cv),this.nt.colorSpace=bt,this.nt.flipY=!1,this.nt.anisotropy=8,this.N=a(this.nt,da*4,"adname");let c=ke(new Xe({color:2829873,roughness:.42,metalness:.6}),null,"adk"),h=ke(new Xe({color:10132896,roughness:.35,metalness:.8}),null,"ads"),f=ke(new Xe({color:10466484,roughness:.05,transparent:!0,opacity:.16,depthWrite:!1,side:lt}),null,"adg"),u=ke(new Xe({color:5913122,roughness:.6}),null,"adw"),d=(p,x)=>{let m=new Kt(e,p,x,!0);return m.ms.forEach(g=>{g.userData.near=1,g.layers.enable(0)}),m};this.B={box:d([[Nt([dn(1.34,2.06,.2,0,1.4,0),dn(1.02,.4,.13,0,.2,0),dn(1.26,.05,.34,0,.025,0),dn(1.38,.05,.25,0,2.45,0)]),c]],26),stop:d([[Nt([dn(5,.09,1.72,0,2.62,.16),dn(5,.3,.06,0,2.6,1),...[-1.62,1.62].map(p=>dn(1.36,2.02,.18,p,1.34,-.55)),...[-1.62,1.62].map(p=>dn(1.1,.32,.12,p,.17,-.55))]),c],[Nt([...[-2.42,2.42].map(p=>pa(.045,2.6,p,1.3,-.55)),...[-.88,.88].map(p=>pa(.035,2.6,p,1.3,-.55)),dn(1.56,.05,.36,0,.46,-.28),dn(.06,.44,.3,-.6,.22,-.28),dn(.06,.44,.3,.6,.22,-.28)]),h],[dn(1.7,1.75,.012,0,1.45,-.55),f]],6),pole:d([[Nt([pa(.036,2.75,0,1.375,0),pa(.13,.03,0,.015,0),dn(1.3,.3,.035,0,2.52,0)]),h]],10),board:d([[Nt([dn(2.62,1.36,.1,0,1.52,0),...[-1.22,1.22].map(p=>dn(.09,2.3,.13,p,1.15,0)),dn(2.9,.07,.56,0,2.34,0),dn(2.7,.1,.34,0,2.28,0)]),u]],8),arm:d([[Nt([dn(1.46,.028,.028,0,.78,0),dn(1.46,.028,.028,0,-.78,0),pa(.105,.1,0,.78,0),pa(.105,.1,0,-.78,0)]),h]],70),panel:d([[new Yt(1,1,.96),c]],34)},this.stops=new Map,n.forEach((p,x)=>{let m=Math.floor(p[0]/80)+"_"+Math.floor(p[1]/80),g=this.stops.get(m);g||this.stops.set(m,g=[]),g.push({i:x,x:p[0],z:p[1],zh:p[2],en:p[3]})}),this.tried=new Set,this.M=new Ae,this.R=new Ae,this.v=new k}free(e,t,n,i,r,o){let l=Math.sin(n),a=Math.cos(n),c=e+l*r+a*i,h=t+a*r-l*i,f=this.w.ground,u=f.kindAt(c,h);if(u<1||u>5||u===2)return!1;let d=!1,p=()=>{d=!0};return this.w.walls(c,h,o+.2,p),f.solids(c,h,o,p),!d}solid(e,t,n,i,r,o){let l=Math.sin(n),a=Math.cos(n);ai(this.w.ground.extra,[e+a*i,t-l*i,a*r,-l*r,o])}near(e,t,n,i){return this.list.some(r=>(!i||r.ty===i)&&Math.abs(r.x-e)<n&&Math.hypot(r.x-e,r.z-t)<n)}way(e,t,n,i){let r=i?38:75;for(let o=0;o<Math.max(1,Math.round(n/r));o++)for(let l of[1,-1]){let a=_s(e.id,t+o*5,l);a<(i?.8:e.c<=6?.5:.22)&&this.todo.push({w:e,k:t,sd:l,mall:i,ty:!i&&e.c>=8?"board":"box",s:(o+.2+.6*_s(t,o,e.id))*n/Math.max(1,Math.round(n/r)),r:a})}}place(e){let{w:t,k:n,sd:i,mall:r,ty:o}=e,l=this.g,a=t.n[n],c=t.n[n+1],h=l.X[c]-l.X[a],f=l.Z[c]-l.Z[a],u=Math.hypot(h,f)||1,d=h/u,p=f/u,x=o==="box"?.56:1.22;for(let m of[0,2.5,-2.5,5,-5,8]){let g=e.s+m;if(!(g<5||g>u-5))for(let v of r?[t.w/2+3,t.w/2+1.8,t.w/2+.6,t.w/2-.6]:o==="box"?[t.w/2+1.1,t.w/2+1.5]:[t.w/2+.75,t.w/2+1.2,t.w/2+2.2]){let _=l.X[a]+d*g-p*v*i,M=l.Z[a]+p*g+d*v*i,w=o==="box"?Math.atan2(d,p)+(_s(t.id,n,3)-.5)*.06:Math.atan2(p*i,-d*i);if(this.near(_,M,17))continue;let b=!0;for(let E of[-x,0,x])b&&=this.free(_,M,w,E,0,.28);if(b&&o==="box")for(let E of[.95,1.35])b&&=this.free(_,M,w,(r?0:-i)*(x+E),0,.22);else if(b)for(let E of[-1,0,1])b&&=this.free(_,M,w,E,-.95,.2);if(!b)continue;this.solid(_,M,w,0,x-.08,.17);let y=Math.floor(_s(_,M)*16),S={ty:o,x:_,z:M,y:.13,yaw:w,F:[]},I=(E,F,O,T,P,D,R,A,C)=>S.F.push({c:F,x:O,y:T,z:P,w:D,h:R,r:A,al:C});if(o==="box"){let E=_s(M,_)<.45?.05+_s(_,M,2)*.9:0;I(0,gr(y),0,1.4,.104,1.18,1.77,0,E?[gr((y+5)%16),E]:0),I(0,gr((y+7)%16),0,1.4,-.104,1.18,1.77,Math.PI,E?[gr((y+11)%16),E]:0)}else{let E=[12,13,15,8,14,10,11,9];for(let F of[0,Math.PI])for(let O=0;O<3;O++)I(0,gr(E[(y+O*3+(F?1:0))%8]),(O-1)*.82*(F?-1:1),1.52,F?-.054:.054,.76,1.14,F,0);S.dim=1}this.list.push(S);return}}}stop(e){let t=this.g,n=t.nearest(e.x,e.z,p=>p.c>=2&&p.c<=8&&p.w>=5,1);if(!n||n.h>.3||n.d>n.w.w/2+12)return;let i=n.w.n[n.k],r=n.w.n[n.k+1],o=t.X[r]-t.X[i],l=t.Z[r]-t.Z[i],a=Math.hypot(o,l)||1,c=o/a,h=l/a,f=(e.x-n.x)*-h+(e.z-n.z)*c>0?1:-1,u=Math.atan2(h*f,-c*f),d=(p,x,m)=>{let g={ty:p,x,z:m,y:.13,yaw:u,F:[],stop:e};if(p==="stop"){let v=Math.floor(_s(e.x,e.z)*16);[-1.62,1.62].forEach((_,M)=>{for(let w of[0,Math.PI])g.F.push({c:gr((v+M*5+(w?3:0))%16),x:_,y:1.36,z:w?-.644:-.456,w:1.2,h:1.8,r:w,al:0});this.solid(x,m,u,_,.5,.14)})}else ai(this.w.ground.extra,[x,m,0,0,.09]);this.list.push(g)};for(let p of[0,3,-3,6,-6,9,-9,13,-13])for(let x of[1.5,2,2.8]){let m=(n.w.w/2+x)*f,g=n.x+c*p-h*m,v=n.z+h*p+c*m,_=!this.near(g,v,7);for(let M=-2.5;M<2.6;M+=.5)for(let w of[-.55,.1,.75,1.25])_&&=this.free(g,v,u,M,w,.26);if(_)for(let M of[-2,0,2])_&&=this.free(g,v,u,M,-1.35,.2);if(_){d("stop",g,v);return}}for(let p of[0,1.5,-1.5,3,-3]){let x=(n.w.w/2+.65)*f,m=n.x+c*p-h*x,g=n.z+h*p+c*x;if(this.free(m,g,u,0,0,.35)){d("pole",m,g);return}}}facade(e){if(this.sd.set(e.i,0),e.H<e.y+7.5||e.w<5)return;let t=this.g,n=t.nearest(e.x,e.z,v=>v.c>=2&&v.c<=11&&v.c!==10,1);if(!n||n.d>32)return;let i=n.w.c===11;if(e.k%100>=(i?58:n.w.c<=4?16:n.w.c===6?9:3))return;let o=e.H-e.y-1.6,l=(e.k>>>7)%5<2,a,c;if(l?(a=Math.min(e.w-1.6,4.6,o/1.5),c=a*1.5):(a=Math.min(e.w-1.2,i?11:8,o*2),c=a/2),a<2.6)return;let h=-.45,f=e.y+1+c/2+(o-c>3?(e.k>>>4)%3*.9:0),u=e.x+Math.cos(e.yaw)*h+Math.sin(e.yaw)*.52,d=e.z-Math.sin(e.yaw)*h+Math.cos(e.yaw)*.52;if(this.list.some(v=>v.ty==="panel"&&Math.abs(v.x-u)<14&&Math.abs(v.z-d)<14&&Math.hypot(v.x-u,v.z-d)<(v.W+a)/2+.8))return;let p=e.k>>>9,x=l?gr:SM,m=l?12:8,g=i||e.k%3===0;this.list.push({ty:"panel",x:u,z:d,y:f,yaw:e.yaw,W:a,H:c,led:g,F:[{c:x(p%m),x:0,y:0,z:.486,w:a-.16,h:c-.16,r:0,al:g?[x((p+3)%m),.05+e.k%97/103]:0}]})}name(e,t){let n=this.c,i=e%2*zs,r=Math.floor(e/2)*yh;n.fillStyle="#0d4a8f",n.fillRect(i,r,zs,yh),n.fillStyle="#f2b71c",n.fillRect(i,r+yh-9,zs,9),n.fillStyle="#fff",n.textAlign="center",n.textBaseline="middle";let o=56;do n.font=`700 ${o}px "PingFang SC","Microsoft YaHei","Noto Sans SC","Noto Sans CJK SC",sans-serif`;while(n.measureText(t.zh).width>zs-40&&--o>16);if(n.fillText(t.zh,i+zs/2,r+(t.en?36:48)),t.en){let l=23;do n.font=`600 ${l}px Arial,sans-serif`;while(n.measureText(t.en).width>zs-36&&--l>10);n.fillText(t.en,i+zs/2,r+78)}}update(e,t,n){let i=this.w.ground;for(let d=0;d<(this.boot?1:60)&&this.todo.length&&(!n||!this.boot);d++)this.place(this.todo.shift());if(this.t-=e,this.t>0&&this.boot)return;this.t=.6;let r=!this.boot;this.boot=1;let o=Math.floor(t.x/80),l=Math.floor(t.z/80),a=0;for(let d=-2;d<=2;d++)for(let p=-2;p<=2;p++)for(let x of this.stops.get(o+d+"_"+(l+p))||[])!this.tried.has(x.i)&&Math.hypot(x.x-t.x,x.z-t.z)<150&&i.kindAt(x.x,x.z)>=0&&(r||a++<2)&&(this.tried.add(x.i),this.stop(x));let c=this.shops,h=Math.floor(t.x/60),f=Math.floor(t.z/60);for(let d=-4;d<=4;d++)for(let p=-4;p<=4;p++)for(let x of c.grid.get(h+d+"_"+(f+p))||[])this.sd.has(x.i)||this.facade(x);let u=this.list.filter(d=>d.stop&&Math.hypot(d.x-t.x,d.z-t.z)<170).sort((d,p)=>Math.hypot(d.x-t.x,d.z-t.z)-Math.hypot(p.x-t.x,p.z-t.z)).slice(0,da);this.ss.forEach((d,p)=>{d&&!u.includes(d)&&(d.slot=void 0,this.ss[p]=null)});for(let d of u)if(d.slot===void 0){let p=this.ss.indexOf(null);if(p<0)break;this.ss[p]=d,d.slot=p,this.name(p,d.stop),this.nt.needsUpdate=!0}}put(e,t,n,i,r,o,l,a,c,h){this.M.makeRotationY(r).scale(this.v.set(o,l,1)).setPosition(t,n,i);let f=e.P.mat(this.M);f<0||(e.cell.array.set(a,f*4),e.alt.array.set(c?[c[0][0],c[0][1],h,c[1]]:[0,0,h,0],f*4))}draw(e,t){let{F:n,N:i,B:r}=this,o=[n.P,i.P,...Object.values(r)];o.forEach(a=>a.begin()),this.on=[];let l=[];for(let a of this.list){let c=Math.hypot(a.x-e.x,a.z-e.z);c<(a.ty==="panel"?330:150)&&l.push([c,a])}l.sort((a,c)=>a[0]-c[0]);for(let[a,c]of l){let h=Math.sin(c.yaw),f=Math.cos(c.yaw),u=r[c.ty],d;if(c.ty==="panel"?(this.M.makeRotationY(c.yaw).scale(this.v.set(c.W,c.H,1)).setPosition(c.x,c.y,c.z),d=u.mat(this.M)):d=u.add(c.x,c.y,c.z,c.yaw,1),d<0)continue;a<120&&this.on.push(c);let p=c.dim?.25:c.led?2.3:AM;for(let x of c.F)this.put(n,c.x+h*x.z+f*x.x,c.y+x.y,c.z+f*x.z-h*x.x,c.yaw+x.r,x.w,x.h,x.c,x.al,p);if(c.slot!==void 0){let x=[c.slot%2/2,Math.floor(c.slot/2)/(da/2),.5,2/da];if(c.ty==="stop")for(let[m,g]of[[1.032,0],[.968,Math.PI]])this.put(i,c.x+h*m,c.y+2.6,c.z+f*m,c.yaw+g,1.42,.288,x,0,.9);else for(let[m,g]of[[.019,0],[-.019,Math.PI]])this.put(i,c.x+h*m,c.y+2.52,c.z+f*m,c.yaw+g,1.28,.26,x,0,.35)}}for(let a=0;a<t.length;a+=4){let c=t[a],h=t[a+1],f=t[a+2];if(Math.hypot(c-e.x,f-e.z)>110||h>.5)continue;let d=Math.floor(c/260),p=Math.floor(f/260);if(_s(d,p,1)>.5)continue;let m=t[a+3],g=Math.sin(m),v=Math.cos(m),_=m-Math.PI/2;if(r.arm.add(c,4.05,f,_,1)<0)break;let M=Math.floor(_s(d,p,7)*8);for(let w of[1,-1])for(let b of[0,Math.PI]){let y=_+b+w*Math.sin(Be.uTime.value*(2.6+2*Be.uWind.value.z)+c+w)*.3*Be.uWind.value.z;this.put(n,c+g*.42*w+Math.sin(y)*.006,4.05,f+v*.42*w+Math.cos(y)*.006,y,.6,1.5,TM((M+(w>0?0:3))%8),0,.22)}}o.forEach(a=>a.end());for(let a of[n,i])a.cell.needsUpdate=a.alt.needsUpdate=!0}};var M0=s=>()=>(s=s*16807%2147483647)/2147483647,xr=new Fn,id=new ut,ga=new Ae,sd=new k,rd=new k,Mh=class{constructor(e,t,n){this.q=n,this.cache=new Map,this.at=[1e9,0],this.wind=[0,0],this.trees=[];let[i,r,o]=[[2e3,90,90],[8e3,420,240],[18e3,800,420],[26e3,1e3,620]][n];this.per=r;let l=(h,f)=>{let u=new xn(1,1,h,h).rotateX(-Math.PI/2),d=u.attributes.position;for(let p=0;p<d.count;p++){let x=d.getX(p),m=d.getZ(p);d.setY(p,f*(x*x*.75+m*m*.45+x*m*.25))}return u.computeVertexNormals(),u},a=ke(new Xe({map:t,roughness:.72,side:lt,alphaTest:.42}),h=>{h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 leaf;varying vec3 vLf;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv=(uv+vec2(mod(leaf.x,2.),floor(leaf.x*.5)))*.5;vLf=leaf.yzw;`).replace("#include <begin_vertex>","float fd=1.-smoothstep(30.,42.,distance(instanceMatrix[3].xz,cameraPosition.xz));vec3 transformed=position*fd;"),h.fragmentShader=h.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
varying vec3 vLf;`).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb*=vLf*mix(1.,.62,uWet);`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(roughness,.34,uWet);").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
#if NUM_DIR_LIGHTS > 0
reflectedLight.directDiffuse+=directLight.color*diffuseColor.rgb*.22*max(0.,dot(normalize(gWP-cameraPosition),uSun));
#endif`)},"fleaf"),c=(h,f)=>{let u=new Ht(new Float32Array(f*4),4);h.setAttribute("leaf",u);let d=new _i(h,a,f);return d.frustumCulled=!1,d.receiveShadow=!0,d.layers.set(1),d.count=0,d.instanceMatrix.setUsage(qi),u.setUsage(qi),e.add(d),{m:d,a:u,n:f}};this.g=c(l(n>1?2:1,.55),i),this.f=c(l(2,.7),o),this.L=[...Array(o)].map(()=>({on:0,t:Math.random()*4}));for(let h=0;h<o;h++)this.tint(this.f.a.array,h,Math.random)}tint(e,t,n){let i=n()*4|0,r=.72+n()*.5;e[t*4]=i,e[t*4+1]=r*(1+n()*.12),e[t*4+2]=r*(.86+n()*.22),e[t*4+3]=r*(.7+n()*.4)}floor(e,t,n){let i=e.kindAt(t,n);return i<0||i===255||i===6?-1:i===0?.014:.143}drift(e,t,n,i){let r=t+"_"+n,o=this.cache.get(r);if(o)return o;let l=M0(1+Math.abs(Math.round(t*131+n*977))%2147483e3),a=Math.sin(Math.floor(t/70)*41.3+Math.floor(n/70)*17.7)*.5+.5,c=Math.round(this.per*(.5+.5*l()+1.6*a*a)),h=[],f=[];l();let u=Math.cos(l()*6.28)*.9,d=Math.sin(l()*6.28)*.9;for(let p=0;p<c;p++){let x=l()*6.283,m=Math.pow(l(),.7)*7*i,g=t+Math.cos(x)*m+u,v=n+Math.sin(x)*m+d,_=this.floor(e,g,v);if(_<0||_<.1&&l()<.55)continue;let M=.12+l()*.085;xr.set((l()-.5)*.34,l()*6.283,(l()-.5)*.34),ga.compose(sd.set(g,_+.006+l()*.014,v),id.setFromEuler(xr),rd.setScalar(M)),h.push(...ga.elements);let w=[0,0,0,0];this.tint(w,0,l),f.push(...w)}return o=[new Float32Array(h),new Float32Array(f)],this.cache.set(r,o),this.cache.size>900&&this.cache.clear(),o}lay(e,t,n,i){let{m:r,a:o,n:l}=this.g,a=[];for(let f of e.tiles.values())if(f.props&&f.raw&&e.dist(f.i,f.j,t,n)<50){for(let u=0;u<f.props.length;u+=5)if(f.props[u+2]===0){let d=Math.hypot(f.props[u]-t,f.props[u+1]-n);d<47&&a.push([d,f.props[u],f.props[u+1],f.props[u+4]])}}a.sort((f,u)=>f[0]-u[0]),this.trees=a;let c=0,h=f=>{let u=Math.min(l-c,f[1].length/4);r.instanceMatrix.array.set(f[0].subarray(0,u*16),c*16),o.array.set(f[1].subarray(0,u*4),c*4),c+=u};for(let f of i){let u="pile"+f.id,d=this.cache.get(u);if(!d){let p=M0(77+f.id),x=[],m=[];for(let g=0;g<150+this.per*.5;g++){let v=Math.sqrt(p())*.62,_=p()*6.283;xr.set((p()-.5)*1.6,p()*6.283,(p()-.5)*1.6),ga.compose(sd.set(f.x+Math.cos(_)*v,.15+Math.max(0,.2*(1-v/.55))*(.3+.7*p()),f.z+Math.sin(_)*v),id.setFromEuler(xr),rd.setScalar(.12+p()*.06)),x.push(...ga.elements);let M=[0,0,0,0];this.tint(M,0,p),m.push(...M)}this.cache.set(u,d=[new Float32Array(x),new Float32Array(m)])}h(d)}for(let f of a){if(c>=l)break;h(this.drift(e,f[1],f[2],f[3]))}r.count=c,r.visible=c>0,r.instanceMatrix.needsUpdate=o.needsUpdate=!0}update(e,t,n,i,r,o){let l=o.length+(o[0]?.id||0);(Math.hypot(i.x-this.at[0],i.z-this.at[1])>5||l!==this.pk||r-(this.lt||-9)>3)&&(this.at=[i.x,i.z],this.pk=l,this.lt=r,this.lay(t,i.x,i.z,o));let a=.5+.5*Math.sin(r*.31)*Math.sin(r*.13+1),c=r*.021+.8,h=Be.uWind.value;this.wind=h.w>.5?[h.x*.62,h.y*.62]:[Math.cos(c)*(.25+a),Math.sin(c)*(.25+a)],this.live=h.w>.5?this.L.length:this.L.length*.4|0;let f=Be.uWet?.value>.5,u=this.trees.filter(v=>v[0]<34),d=Math.abs(n.v),p=this.f.m.instanceMatrix.array,x=0,m=d>2.5&&u.some(v=>Math.hypot(v[1]-n.x,v[2]-n.z)<5.5)?e*d*2.2:0,g=0;for(let v of this.L){if(g++>=this.live){v.on=0;continue}if(!v.on){if(v.t-=e,v.t>0||!u.length)continue;if(v.i??=Math.random(),v.sp=.75+Math.random()*.55,v.ph=Math.random()*6.28,v.fr=1.6+Math.random()*1.6,v.s=.12+Math.random()*.06,v.ry=Math.random()*6.28,v.vy=0,v.vx=v.vz=0,v.on=1,v.age=0,m>0&&Math.random()<m){m-=1;let M=Math.sin(n.yaw),w=Math.cos(n.yaw),b=(Math.random()-.5)*.9;if(v.x=n.x-M*.6+w*b,v.z=n.z-w*.6-M*b,v.y=this.floor(t,v.x,v.z),v.y<0){v.on=0;continue}v.y+=.03,v.vy=1+Math.random()*.09*d+Math.random(),v.vx=M*d*.28+w*b*1.6,v.vz=w*d*.28-M*b*1.6}else{if(f&&Math.random()<.5){v.on=0,v.t=3;continue}let M=u[Math.random()*Math.min(u.length,22)|0],w=Math.random()*6.28,b=Math.sqrt(Math.random())*3.4*M[3];if(v.x=M[1]+Math.cos(w)*b,v.z=M[2]+Math.sin(w)*b,v.y=4.2+Math.random()*4,h.w>.5){if(Math.random()<.55){let y=4+Math.random()*20,S=Math.random()*6.28;v.x=n.x+Math.cos(S)*y-this.wind[0]*1.2,v.z=n.z+Math.sin(S)*y-this.wind[1]*1.2;let I=this.floor(t,v.x,v.z);if(I<0){v.on=0,v.t=.1;continue}v.y=I+.05+Math.random()*.6,v.vy=.6+Math.random()*1.8}else v.y+=Math.random()*3;v.vx=this.wind[0],v.vz=this.wind[1]}}}if(v.age+=e,v.on===1){this.floorAt(t,v),v.vy+=(-(f?1.9:1)*v.sp-v.vy)*Math.min(1,e*2.4),v.ph+=e*v.fr*2.1;let M=Math.cos(v.ph)*.75;if(v.vx+=(this.wind[0]+M*Math.cos(v.ry)-v.vx)*Math.min(1,e*1.8),v.vz+=(this.wind[1]+M*Math.sin(v.ry)-v.vz)*Math.min(1,e*1.8),v.x+=v.vx*e,v.z+=v.vz*e,v.y+=v.vy*e,v.ry+=e*(.5+v.sp*Math.sin(v.ph*.5)),v.y<=v.fl+.02&&v.vy<0){if(v.fl<0){v.on=0,v.t=Math.random();continue}v.y=v.fl+.012,v.on=2,v.rest=5+Math.random()*9,h.w>.5&&(v.rest=.15+Math.random()*1.1),v.hops=(v.hops||0)+1}xr.set(Math.sin(v.ph)*.95,v.ry,Math.cos(v.ph*.83)*.7)}else{let M=v.x-n.x,w=v.z-n.z;if(d>2.5&&M*M+w*w<1.1&&(v.on=1,v.vy=1+Math.random()*1.2,v.vx=Math.sin(n.yaw)*d*.3,v.vz=Math.cos(n.yaw)*d*.3),v.rest-=e,v.rest<0&&h.w>.5&&v.hops<7&&M*M+w*w<900)v.on=1,v.vy=.7+Math.random()*2.1*h.z,v.vx=this.wind[0]*.8,v.vz=this.wind[1]*.8,v.ry+=Math.random();else if(v.rest<0){v.hops=0,v.on=0,v.t=Math.random()*(f?4:h.w>.5?.4:1.5);continue}xr.set(.06,v.ry,.05)}let _=v.s*Math.min(1,v.age*4)*(v.on===2&&h.w<.5?Ce(v.rest*1.5,0,1):1);ga.compose(sd.set(v.x,v.y,v.z),id.setFromEuler(xr),rd.setScalar(_)),ga.toArray(p,x++*16)}this.f.m.count=x,this.f.m.visible=x>0,this.f.m.instanceMatrix.needsUpdate=!0}floorAt(e,t){(t.y<1.2||t.fl===void 0)&&(t.fl=this.floor(e,t.x,t.z))}};var Ms=48,bh=class{constructor(e,t,n,i){this.w=t,this.scene=e,this.cells=new Map,this.busy=0,[this.r0,this.r1]=[[26,80],[44,130],[62,190],[84,260]][i],this.max=i>1?3:2,this.mat=ke(new Xe({roughness:.8,side:lt}),r=>{r.uniforms.tWC={value:n},r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 col;varying vec3 vCo;varying float vK;varying vec2 vU;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vCo=col.rgb*col.rgb;vK=floor(col.a*255.+.5);vU=uv;`),r.fragmentShader=r.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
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
          diffuseColor.rgb=c; }`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(dR,dR*.7,uWet*step(.3,dR));").replace("#include <metalnessmap_fragment>","float metalnessFactor=dM;")},"relief"),this.dm=new Ds({side:lt}),this.dm.onBeforeCompile=r=>{r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 col;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{float k=floor(col.a*255.+.5);if(k==2.||k==7.||k==8.)transformed=vec3(0.,-90.,0.);}`)},this.dm.customProgramCacheKey=()=>"reliefd"}got({cell:[e,t],lod:n,r:i}){this.busy--;let r=e+"_"+t,o=this.cells.get(r);if(!o||o.want!==n){o&&(o.ask=-1);return}if(o.m&&(this.scene.remove(o.m),o.m.geometry.dispose(),o.m=null),o.have=n,o.ask=-1,!i)return;let l=new rt;l.setAttribute("position",new qe(i.p,3)),l.setAttribute("normal",new qe(i.n,4,!0)),l.setAttribute("col",new qe(i.c,4,!0)),l.setAttribute("uv",new qe(i.u,2)),l.setIndex(new qe(i.i,1)),l.computeBoundingSphere();let a=o.m=new tt(l,this.mat);a.castShadow=a.receiveShadow=!0,a.customDepthMaterial=this.dm,a.matrixAutoUpdate=!1,a.layers.set(1),n===0&&a.layers.enable(0);let c=i.i.length;a.onBeforeShadow=(h,f,u,d)=>{d.right>100&&l.setDrawRange(0,0)},a.onAfterShadow=()=>l.setDrawRange(0,c),this.scene.add(a)}update(e,t){if(this.busy>=this.max)return;let n=Math.ceil(this.r1/Ms),i=Math.floor(e/Ms),r=Math.floor(t/Ms),o=[];if(!(this.key===i+"_"+r+"_"+Math.round(e/8)+"_"+Math.round(t/8)&&!this.pend)){this.key=i+"_"+r+"_"+Math.round(e/8)+"_"+Math.round(t/8),this.pend=!1;for(let l=i-n;l<=i+n;l++)for(let a=r-n;a<=r+n;a++){let c=Math.hypot(Math.max(l*Ms-e,0,e-(l+1)*Ms),Math.max(a*Ms-t,0,t-(a+1)*Ms));if(c>this.r1)continue;let h=l+"_"+a,f=this.cells.get(h),u=c<this.r0||f&&f.want===0&&c<this.r0+18?0:1;f||this.cells.set(h,f={i:l,j:a,have:-1,ask:-1}),f.want=u,f.have!==u&&f.ask!==u&&o.push([c,f])}for(let[l,a]of this.cells)Math.hypot((a.i+.5)*Ms-e,(a.j+.5)*Ms-t)>this.r1+90&&(a.m&&(this.scene.remove(a.m),a.m.geometry.dispose()),this.cells.delete(l));o.sort((l,a)=>l[0]-a[0]);for(let[,l]of o){if(this.busy>=this.max){this.pend=!0;break}this.busy++,l.ask=l.want,this.w.postMessage({cell:[l.i,l.j],lod:l.want})}}}get idle(){return!this.busy&&!this.pend}};var ad='"PingFang SC","Microsoft YaHei","Noto Sans SC","Noto Sans CJK SC","Heiti SC",sans-serif',od='"Songti SC",SimSun,"Noto Serif SC","Noto Serif CJK SC",serif',wh=100,ld=512,vr=80,b0=48,Zn=128,Hn=480,w0=2048,Sh=25*vr,No=Sh+3*Hn,cd=[[["#9c1a16","#ffe9b8"],["#b3261c","#ffffff"],["#1f1a17","#f2c14e"],["#5c1712","#ffd98a"],["#c8621a","#fff6e4"]],[["#1d3b2f","#f5ead2"],["#f1ece1","#3a2418"],["#26211e","#f4efe6"],["#5a3a24","#f6e2b8"]],[["#15131f","#ff6ab4"],["#0f1522","#7fd0ff"],["#1a1210","#ffb347"],["#20102a","#d59bff"]],[["#22262b","#f0d9a0"],["#f0eee9","#5b4320"],["#3b1d1d","#f3d8a2"]],[["#143c78","#ffffff"],["#a3161c","#ffffff"],["#0d5a50","#ffffff"]],[["#f2f1ee","#1c1c1c"],["#1b4f8a","#ffffff"],["#17674a","#ffffff"],["#b8860f","#ffffff"],["#2a2a2c","#ffffff"],["#a8283a","#ffffff"]],[["#e9e7e1","#26364a"],["#24384f","#ffffff"],["#6a6d70","#ffffff"]]],EM=s=>{let e=7;for(let t of s)e=e*31+t.codePointAt(0)|0;return(e^e>>>13)>>>0},S0=[["#3a0610","#ff4a5e","#ffe2d8"],["#050f33","#3f8bff","#e4f0ff"],["#2c0733","#ff58d0","#ffe4f8"],["#062a22","#2ff0b0","#e6fff4"],["#331903","#ffb02e","#fff2cf"],["#5c0a0a","#ffd24a","#fff0c0"]],Do=class{constructor(e,t,n){this.d=t,this.cv=document.createElement("canvas"),this.cv.width=w0,this.cv.height=No,this.c=this.cv.getContext("2d"),this.tex=new Mi(this.cv),this.tex.colorSpace=bt,this.tex.anisotropy=8,this.tex.flipY=!1,this.tex.minFilter=cn;let i=(r,o,l,a,c,h)=>{let f=new Yt(r,o,l).translate(0,0,a),u=f.attributes.normal,d=f.attributes.uv;for(let g=0;g<d.count;g++)c(u,g)||d.setXY(g,.5,.985);let p=ke(new Xe({map:this.tex,roughness:.42}),g=>{g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 cell;varying float vG;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv=cell.xy+vec2(uv.x*.996+.002,1.-uv.y)*`+h+";vG=cell.z;"),g.fragmentShader=g.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
varying float vG;`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*uNight*vG;")},"shop"+h),x=new Ht(new Float32Array(wh*4),4);f.setAttribute("cell",x);let m=new Kt(e,[[f,p]],wh,!0);return m.ms[0].layers.enable(0),m.ms[0].userData.near=1,{P:m,cell:x}};this.F=i(1,.84,.13,.075,(r,o)=>r.getZ(o)>.5,`vec2(${1/4},${vr/No})`),this.U=i(.16,1,.78,.66,(r,o)=>Math.abs(r.getX(o))>.5,`vec2(${Zn/w0},${Hn/No})`),this.grid=new Map,this.sf=Array(wh).fill(null),this.su=Array(b0).fill(null),this.t=0,t.shops.forEach((r,o)=>{let l={i:o,x:r[0],z:r[1],yaw:r[2],w:r[3],y:r[4],cat:r[5],zh:r[6],en:r[7],H:r[8],k:EM(r[6])},a=[...l.zh].length;l.up=a>=2&&a<=6&&l.H>8&&/[\u3400-\u9fff]/.test(l.zh)&&(l.cat<4?l.k%100<62:l.k%100<22);let c=Math.floor(l.x/60)+"_"+Math.floor(l.z/60),h=this.grid.get(c);h||this.grid.set(c,h=[]),h.push(l)}),this.ag=new Map,this.by=t.streets.map(()=>[]),t.addr.forEach(r=>{let o={x:r[0],z:r[1],s:r[2],n:r[3],v:parseInt(r[3])};this.by[o.s].push(o);let l=Math.floor(o.x/60)+"_"+Math.floor(o.z/60),a=this.ag.get(l);a||this.ag.set(l,a=[]),a.push(o)}),this.si=new Map(t.streets.map((r,o)=>[r,o]))}static load(){return Ji("data/places.json")}fascia(e,t){let n=this.c,i=e%4*ld,r=Math.floor(e/4)*vr,[o,l]=cd[t.cat][t.k%cd[t.cat].length],a=Math.max(150,t.w/.84*vr);n.save(),n.beginPath(),n.rect(i,r,ld,vr),n.clip(),n.translate(i,r),n.scale(ld/a,1),n.fillStyle=o,n.fillRect(0,0,a,vr),n.fillStyle=l,n.textBaseline="middle";let c=t.k%5===0?od:ad,h=t.zh,f=t.en,u=50;n.font=`700 ${u}px ${c}`;let d=a-26,p=f&&n.measureText(h).width>d*.62,x=n.measureText(h).width;if(p||!f){u=p?38:50;do n.font=`700 ${u}px ${c}`,x=n.measureText(h).width;while(x>d&&--u>12);if(n.textAlign="center",n.fillText(h,a/2,p?30:42),p){let m=19;do n.font=`600 ${m}px Arial,sans-serif`;while(n.measureText(f).width>d&&--m>8);n.fillText(f,a/2,63)}}else{let m=27;do n.font=`600 ${m}px Arial,sans-serif`;while(n.measureText(f).width>d-x-22&&--m>9);let g=n.measureText(f).width,v=(a-x-g-20)/2;n.textAlign="left",n.fillText(f,v+x+20,46),n.font=`700 ${u}px ${c}`,n.fillText(h,v,42)}n.restore()}upright(e,t){let n=this.c,i=e%16*Zn,r=Sh+Math.floor(e/16)*Hn,o=cd[t.cat],[l,a]=o[(t.k>>>3)%o.length],c=[...t.zh],h=(Hn-44)/c.length,f=Math.min(92,h*.92);n.save(),n.beginPath(),n.rect(i,r,Zn,Hn),n.clip(),n.fillStyle=l,n.fillRect(i,r,Zn,Hn),n.strokeStyle=n.fillStyle=a,n.lineWidth=5,n.beginPath(),n.roundRect(i+8,r+8,Zn-16,Hn-16,12),n.stroke(),n.textAlign="center",n.textBaseline="middle",n.font=`700 ${f}px ${t.k%5===0?od:ad}`,c.forEach((u,d)=>n.fillText(u,i+Zn/2,r+24+h*(d+.5))),n.restore()}mall(e){if(e.mall===void 0){let t=this.g?.nearest(e.x,e.z,i=>i.c===11&&i.w>7,0),n=[...e.zh].length;e.mall=!!t&&t.d<26&&n>=2&&n<=8&&e.H>11&&/[\u3400-\u9fff]/.test(e.zh),e.mall&&(e.up=!0,e.len=Math.min(e.H-e.y-2,1.12*n+1.9),e.len<4&&(e.mall=!1))}return e.mall}neon(e,t){let n=this.c,i=e%16*Zn,r=Sh+Math.floor(e/16)*Hn,[o,l,a]=S0[(t.k>>>5)%S0.length],c=[...t.zh],h=t.len/Hn/(1.42/Zn),f=78/h;n.save(),n.beginPath(),n.rect(i,r,Zn,Hn),n.clip(),n.fillStyle=o,n.fillRect(i,r,Zn,Hn),n.shadowColor=l,n.shadowBlur=9,n.strokeStyle=l;for(let[p,x]of[[7,4],[15,2.5]])n.lineWidth=x,n.beginPath(),n.roundRect(i+p,r+p,Zn-2*p,Hn-2*p,14),n.stroke();n.save(),n.translate(i+Zn/2,r+14+f/2),n.scale(1,1/h);for(let[p,x]of[[29,4],[20,2.5]])n.lineWidth=x,n.beginPath(),n.arc(0,0,p,0,7),n.stroke();n.fillStyle=a,n.beginPath();for(let p=0;p<10;p++){let x=p*Math.PI/5-Math.PI/2,m=p%2?6:14;n.lineTo(Math.cos(x)*m,Math.sin(x)*m)}n.fill(),n.restore();let u=(Hn-30-f)/c.length,d=Math.min(88,u*h*.9);n.fillStyle=a,n.shadowBlur=12,n.textAlign="center",n.textBaseline="middle",n.font=`700 ${d}px ${t.k%3===0?od:ad}`,c.forEach((p,x)=>{n.save(),n.translate(i+Zn/2,r+14+f+u*(x+.5)),n.scale(1,1/h),n.fillText(p,0,0),n.restore()}),n.restore()}update(e,t){if(this.t-=e,this.t>0)return;this.t=.5;let n=[],i=Math.floor(t.x/60),r=Math.floor(t.z/60);for(let u=-3;u<=3;u++)for(let d=-3;d<=3;d++){let p=this.grid.get(i+u+"_"+(r+d));if(p)for(let x of p){let m=Math.hypot(x.x-t.x,x.z-t.z);m<175&&n.push([m,x])}}n.sort((u,d)=>u[0]-d[0]);let o=!1,l=n.slice(0,wh).map(u=>u[1]),a=n.filter(u=>(this.mall(u[1]),u[1].up)).slice(0,b0).map(u=>u[1]);for(let[u,d,p]of[[this.sf,l,"fascia"],[this.su,a,"upright"]]){let x=new Set(d);u.forEach((v,_)=>{v&&!x.has(v)&&(u[_]=null)});let m=new Set(u),g=0;for(let v of d)if(!m.has(v)){let _=u.indexOf(null);if(_<0||(u[_]=v,this[p==="upright"&&v.mall?"neon":p](_,v),o=!0,++g>40))break}}if(!o)return;this.tex.needsUpdate=!0;let c=new Ae,h=new ut,f=new k(0,1,0);this.F.P.begin(),this.sf.forEach((u,d)=>{if(!u)return;c.compose(new k(u.x,u.y,u.z),h.setFromAxisAngle(f,u.yaw),new k(u.w,1,1));let p=this.F.P.mat(c);this.F.cell.array.set([d%4/4,Math.floor(d/4)*vr/No,1.3+(u.cat===2?1.6:u.k%7*.22),0],p*4)}),this.F.P.end(),this.F.cell.needsUpdate=!0,this.U.P.begin(),this.su.forEach((u,d)=>{if(!u)return;let p=u.mall,x=p?u.len:[...u.zh].length*.62+.35,m=u.w*.5-.1;c.compose(new k(u.x+Math.cos(u.yaw)*m,u.y+(p?1.2:.75)+x/2,u.z-Math.sin(u.yaw)*m),h.setFromAxisAngle(f,u.yaw),new k(p?1.7:1,x,p?1.82:1));let g=this.U.P.mat(c);this.U.cell.array.set([d%16/16,(Sh+Math.floor(d/16)*Hn)/No,p?4.2:u.cat<4?3.1:1.8,0],g*4)}),this.U.P.end(),this.U.cell.needsUpdate=!0}here(e,t,n){let i=Math.floor(e/60),r=Math.floor(t/60),o=this.si.get(n),l=null,a=48,c=null,h=17;for(let f=-1;f<=1;f++)for(let u=-1;u<=1;u++){let d=i+f+"_"+(r+u);for(let p of this.ag.get(d)||[])if(p.s===o){let x=Math.hypot(p.x-e,p.z-t);x<a&&(a=x,l=p)}for(let p of this.grid.get(d)||[]){let x=Math.hypot(p.x-e,p.z-t);x<h&&(h=x,c=p)}}return{num:l?.n,shop:c}}ends(e,t,n,i,r){let o=this.by[this.si.get(e)]||[],l=null,a=null,c=190,h=190;for(let f of o){let u=(f.x-t)*i+(f.z-n)*r,d=Math.hypot(f.x-t,f.z-n);u>4&&d<c&&(c=d,l=f),u<-4&&d<h&&(h=d,a=f)}return[a?.n,l?.n]}};var hd='"PingFang SC","Microsoft YaHei","Noto Sans SC","Noto Sans CJK SC","Source Han Sans SC","Heiti SC",sans-serif',Th='Arial,"Helvetica Neue",Helvetica,sans-serif',oi=4,En=512,li=154,ks=288,T0=20,A0=12,RM=2048,Uo=5*li+3*ks;function E0(s){let e=s.trim(),t=e.match(/^(Middle|East|West|South|North|Central)\s+(.*)$/i),n=t?{middle:"M",central:"M",east:"E",west:"W",south:"S",north:"N"}[t[1].toLowerCase()]:"";t&&(e=t[2]);let i=e.match(/\s+No\.?\s*(\d)\s+(?=Road)/i);return i&&(e=e.replace(i[0]," "),n+=i[1]),e=e.replace(/\bRoad\b/i,"Rd.").replace(/\bAvenue\b/i,"Ave.").replace(/\bStreet\b/i,"St.").replace(/\bLane\b/i,"Ln.").replace(/\s+/g," "),n?`${e}(${n})`:e}var R0={N:"\u5317",S:"\u5357",E:"\u4E1C",W:"\u897F"},Ah=class{constructor(e,t,n,i){Object.assign(this,{g:t,ground:n,shops:i}),this.cv=document.createElement("canvas"),this.cv.width=RM,this.cv.height=Uo,this.c=this.cv.getContext("2d"),this.tex=new Mi(this.cv),this.tex.colorSpace=bt,this.tex.anisotropy=16,this.tex.flipY=!1,this.tex.generateMipmaps=!0,this.tex.minFilter=cn,this.face=ke(new Xe({map:this.tex,roughness:.42,metalness:0}),c=>{c.fragmentShader=c.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*uNight*.85;")},"rsf"),this.metal=ke(new Xe({color:10132896,roughness:.42,metalness:.75}),null,"rsm"),this.back=ke(new Xe({color:9409430,roughness:.5,metalness:.5}),null,"rsb");let r=Nt([new Ke(.045,.05,2.34,16).translate(0,1.17,0),new Ke(.115,.05,.15,20).translate(0,2.405,0),new Ke(.12,.12,.02,20).translate(0,2.49,0),new Ke(.085,.1,.05,16).translate(0,.025,0)]);this.plates=[...Array(T0)].map((c,h)=>{let f=new Wt,u=1.5,d=.45,p=d/2,x=new Wt,m=h%oi/oi,g=Math.floor(h/oi)*li/Uo,v=1/oi,_=li/Uo,M=w=>{let b=new xn(u,d),y=b.attributes.uv;for(let S=0;S<4;S++)y.setXY(S,m+(y.getX(S)*.992+.004)*v,g+(1-y.getY(S))*_);return b.translate(0,0,.0222),w&&b.rotateY(Math.PI),b.translate(0,p,0),b};return x.position.y=2.5,f.fc=x,x.add(new tt(M(0),this.face),new tt(M(1),this.face),new tt(new Yt(u+.012,d+.012,.042).translate(0,p,0),this.back)),f.post=new tt(r,this.metal),f.add(x,f.post),this.reg(e,f)});let o=Nt([new Ke(.11,.15,6.9,16).translate(0,3.45,0),new Ke(.055,.085,6.2,12).rotateZ(-Math.PI/2).translate(-3.05,6.45,0),new Ke(.045,.06,6,12).rotateZ(-Math.PI/2).translate(-2.95,5.45,0),new Ke(.24,.26,.06,16).translate(0,.03,0)]);this.boards=[...Array(A0)].map((c,h)=>{let f=new Wt,u=3.75,d=u*ks/En,p=h%oi/oi,x=(5*li+Math.floor(h/oi)*ks)/Uo,m=new xn(u,d),g=m.attributes.uv;for(let v=0;v<4;v++)g.setXY(v,p+(g.getX(v)*.992+.004)/oi,x+(1-g.getY(v))*ks/Uo);return m.translate(-4.15,5.95,.13),f.add(new tt(m,this.face),new tt(new Yt(u+.03,d+.03,.05).translate(-4.15,5.95,.1),this.back),new tt(o,this.metal)),this.reg(e,f)}),this.placed=new Map,this.done=new Set,this.items=[],this.slot={p:Array(T0).fill(null),b:Array(A0).fill(null)},this.t=0,this.cell=new Map;let l=t.X,a=t.Z;t.adj.forEach((c,h)=>{if(c.length<2||t.H[h]>.3)return;let f=new Set,u=[];for(let[x,m]of c){let g=t.ways[x];g.c<2||g.c>11||g.c===10||(t.names[g.nm][0]&&f.add(g.nm),u.push([g,m]))}if(f.size<2)return;let d=Math.floor(l[h]/100)+"_"+Math.floor(a[h]/100),p=this.cell.get(d);p||this.cell.set(d,p=[]),p.push([h,u])})}reg(e,t){return t.traverse(n=>{n.layers.set(1),n.isMesh&&(n.castShadow=!0,n.receiveShadow=!0,n.material===this.face&&n.layers.enable(0))}),t.visible=!1,e.add(t),t}spot(e,t){let n=this.ground.kindAt(e,t);return n===1||n===3||n===4||n===2}near(e,t,n,i,r){return this.items.some(o=>o.ty===r&&o.nm===e&&Math.hypot(o.x-t,o.z-n)<i)}plan(e,t){let n=this.g,i=n.X,r=n.Z,o=i[e],l=r[e],a=t.map(([x,m])=>[x,m]),c=Math.max(...t.map(([x])=>x.w)),h=[];for(let[x,m]of a)for(let g of[1,-1]){let v=m+g;if(v<0||v>=x.n.length)continue;let _=v,M=Math.hypot(i[x.n[v]]-o,r[x.n[v]]-l);for(;M<14&&_+g>=0&&_+g<x.n.length;)M+=Math.hypot(i[x.n[_+g]]-i[x.n[_]],r[x.n[_+g]]-r[x.n[_]]),_+=g;let w=i[x.n[_]]-o,b=r[x.n[_]]-l,y=Math.hypot(w,b)||1;y<5||h.push({w:x,k:m,s:g,dx:w/y,dz:b/y,yaw:Math.atan2(w,b)})}let f=x=>{for(let m of[c/2+3,c/2+6,c/2+10])for(let g of[1,-1])for(let v of[1,1.9,2.8]){let _=g*(x.w.w/2+v),M=o+x.dx*m-x.dz*_,w=l+x.dz*m+x.dx*_;if(this.spot(M,w)&&this.spot(M+.3,w)&&this.spot(M,w+.3))return[M,w]}return null},u=x=>x.c<=6?"B":"C",d=h.find(x=>x.w.c<=5&&n.names[x.w.nm][0]),p=d&&h.find(x=>x.w.c<=5&&x.w.nm!==d.w.nm&&n.names[x.w.nm][0]&&Math.abs(Math.sin(x.yaw-d.yaw))>.5);if(p&&!this.items.some(x=>x.sz==="A"&&Math.hypot(x.x-o,x.z-l)<40)){let x=f(d);x&&(this.push({ty:"p",sz:"A",nm:d.w.nm,x:x[0],z:x[1],yaw:d.yaw+Math.PI/2,up:0}),this.push({ty:"p",sz:"A",nm:p.w.nm,x:x[0],z:x[1],yaw:p.yaw+Math.PI/2,up:1}))}for(let x of h){let m=x.w.nm;if(!n.names[m][0]||this.near(m,o,l,34,"p"))continue;let g=f(x);g&&this.push({ty:"p",sz:u(x.w),nm:m,x:g[0],z:g[1],yaw:x.yaw+Math.PI/2})}for(let x of h){if(x.w.c>6||x.w.w<7||x.w.one&&x.s>0)continue;let m=pt(x.yaw+Math.PI);if(this.items.some(S=>S.ty==="b"&&Math.hypot(S.x-o,S.z-l)<75&&Math.abs(pt(S.hd-m))<.8))continue;let g=(S,I)=>{let E=null;for(let F of h){if(F===x||F.w.one&&F.s<0)continue;let O=pt(F.yaw-m);O>S&&O<I&&n.names[F.w.nm][0]&&(!E||F.w.c<E.w.c)&&(E=F)}return E&&E.w.nm},v=g(-.6,.6),_=g(.6,2.5),M=g(-2.5,-.6);if(_===null&&M===null||!(_??M??0)||[_,M].every(S=>S===null||S===x.w.nm))continue;let w=42,b=-Math.cos(m),y=Math.sin(m);e:for(let S of[w,34,52,26])for(let I of[1,1.8,2.6]){let E=n.nearest(o+x.dx*S,l+x.dz*S,P=>P===x.w||P.nm===x.w.nm,1);if(!E||E.d>7)continue;let F=E.w.w/2+I,O=E.x+b*F,T=E.z+y*F;if(this.spot(O,T)){this.push({ty:"b",nm:x.w.nm,x:O,z:T,hd:m,yaw:m+Math.PI,f:v??x.w.nm,l:_,r:M,ends:v===null});break e}}}}axis(e){if(!this.ax){this.ax=new Map;let t=this.g,n=new Map;for(let i of t.ways){if(!t.names[i.nm][0])continue;let r=n.get(i.nm)||[0,0];for(let o=1;o<i.n.length;o++)r[0]+=Math.abs(t.X[i.n[o]]-t.X[i.n[o-1]]),r[1]+=Math.abs(t.Z[i.n[o]]-t.Z[i.n[o-1]]);n.set(i.nm,r)}for(let[i,r]of n)this.ax.set(i,r[0]/(r[0]+r[1]+.01))}return this.ax.get(e)??.5}drawPlate(e,t){let n=this.c,i=e%oi*En,r=Math.floor(e/oi)*li,[o,l]=this.g.names[t.nm],a=li*.635;n.save(),n.beginPath(),n.rect(i,r,En,li),n.clip();let c=t.sz==="A"?.8:1,h=(S,I,E,F)=>{n.save(),n.translate(I,E),n.scale(c,1),F?n.fillText(S,0,0,F):n.fillText(S,0,0),n.restore()};n.fillStyle="#eef0f0",n.fillRect(i,r,En,li),n.fillStyle="#1766b4",n.fillRect(i+5,r+5,En-10,a-5);let f=Math.cos(t.yaw),u=-Math.sin(t.yaw),d=this.axis(t.nm),p=Math.abs(d-.5)<.1?Math.abs(u)>Math.abs(f):d<.5,x=p?u<0?"N":"S":f>0?"E":"W",m={N:"S",S:"N",E:"W",W:"E"}[x];n.textAlign="center",n.textBaseline="middle",n.fillStyle="#fff";let g=this.shops.ends(o,t.x,t.z,f,u),v=g[0]||g[1];n.font=`600 ${v?33:38}px ${hd}`;let _=v?.34:.53;h(R0[m],i+40,r+a*_),h(R0[x],i+En-40,r+a*_),n.font=`600 25px ${Th}`,g[0]&&h(g[0],i+40,r+a*.74,66),g[1]&&h(g[1],i+En-40,r+a*.74,66);let M=o.length,w=Math.min(84,372/M*.97);n.font=`600 ${w}px ${hd}`;let b=Math.min(w*1.12,384/M);[...o].forEach((S,I)=>h(S,i+En/2+(I-(M-1)/2)*b,r+a*.54)),n.fillStyle="#17191b",n.font=`500 31px ${Th}`,h(m,i+38,r+a+(li-a)*.5),h(x,i+En-38,r+a+(li-a)*.5);let y=E0(l||"");w=31;do n.font=`500 ${w}px ${Th}`;while(n.measureText(y).width>372&&--w>14);h(y,i+En/2,r+a+(li-a)*.5),n.restore()}drawBoard(e,t){let n=this.c,i=e%oi*En,r=5*li+Math.floor(e/oi)*ks,o=this.g.names;n.save(),n.beginPath(),n.rect(i,r,En,ks),n.clip(),n.fillStyle="#1b5fb0",n.fillRect(i,r,En,ks),n.strokeStyle="#fff",n.lineWidth=5,n.beginPath(),n.roundRect(i+9,r+9,En-18,ks-18,16),n.stroke(),n.fillStyle=n.strokeStyle="#fff",n.textAlign="center",n.textBaseline="middle";let l=i+En/2,a=r+196,c=(f,u,d,p,x)=>{let[m,g]=o[f],v=x;do n.font=`600 ${v}px ${hd}`;while(n.measureText(m).width>p&&--v>14);n.fillText(m,u,d);let _=E0(g||"").toUpperCase(),M=Math.round(v*.52);do n.font=`600 ${M}px ${Th}`;while(n.measureText(_).width>p&&--M>9);n.fillText(_,u,d+v*.5+M*.72)},h=(f,u,d)=>{n.save(),n.translate(u,d),n.rotate(f),n.beginPath(),n.moveTo(0,-25),n.lineTo(20,3),n.lineTo(7,0),n.lineTo(7,10),n.lineTo(-7,10),n.lineTo(-7,0),n.lineTo(-20,3),n.closePath(),n.fill(),n.restore()};n.fillRect(l-7,a-(t.ends?0:62),14,(t.ends?0:62)+72),t.l!==null&&(n.fillRect(l-46,a-7,46,14),h(-Math.PI/2,l-52,a),c(t.l,i+116,a-12,178,42)),t.r!==null&&(n.fillRect(l,a-7,46,14),h(Math.PI/2,l+52,a),c(t.r,i+En-116,a-12,178,42)),t.ends||(h(0,l,a-66),c(t.f,l,r+48,420,50)),n.restore()}update(e,t){if(this.t-=e,this.t>0)return;this.t=.4;let n=Math.floor(t.x/100),i=Math.floor(t.z/100),r=14;for(let l=0;l<=2&&r;l++)for(let a=-l;a<=l&&r;a++)for(let c=-l;c<=l&&r;c++){if(Math.max(Math.abs(a),Math.abs(c))!==l)continue;let h=this.cell.get(n+a+"_"+(i+c));if(h)for(let[f,u]of h)this.done.has(f)||!r||this.ground.kindAt(this.g.X[f],this.g.Z[f])<0||(this.done.add(f),r--,this.plan(f,u))}let o=!1;for(let[l,a,c]of[["p",this.plates,130],["b",this.boards,190]]){let h=this.items.filter(u=>u.ty===l).map(u=>[Math.hypot(u.x-t.x,u.z-t.z),u]).filter(u=>u[0]<c).sort((u,d)=>u[0]-d[0]).slice(0,a.length).map(u=>u[1]),f=this.slot[l];f.forEach((u,d)=>{u&&!h.includes(u)&&(f[d]=null,a[d].visible=!1)});for(let u of h){if(f.includes(u))continue;let d=f.indexOf(null);if(d<0)break;f[d]=u;let p=a[d];if(p.position.set(u.x,.13,u.z),p.rotation.y=u.yaw,p.visible=!0,l==="p"){let x={A:[1,.8],B:[1,1],C:[.8,.8]}[u.sz];p.fc.scale.set(x[0],x[1],1),p.fc.position.y=2.5+(u.up?.385:0),p.post.visible=!u.up}l==="p"?this.drawPlate(d,u):this.drawBoard(d,u),o=!0}}o&&(this.tex.needsUpdate=!0)}clear(e,t){for(let n of this.boardsNear||[]){let i=e-n.x,r=t-n.z,o=i*Math.sin(n.yaw)+r*Math.cos(n.yaw),l=i*Math.cos(n.yaw)-r*Math.sin(n.yaw);if(o>-4&&o<30&&l>-11&&l<4)return!0}return!1}push(e){e.ty==="b"&&(this.boardsNear||=[]).push(e),this.items.push(e),this.onAdd?.(e)}};var Eh=class{constructor(){this.vol=.8}start(){if(this.c){this.c.resume();return}let e=this.c=new(window.AudioContext||window.webkitAudioContext);this.out=e.createGain(),this.out.gain.value=this.vol;let t=e.createDynamicsCompressor();this.out.connect(t).connect(e.destination);let n=e.sampleRate*4,i=e.createBuffer(2,n,e.sampleRate);for(let o=0;o<2;o++){let l=i.getChannelData(o),a=0;for(let c=0;c<n;c++){let h=Math.random()*2-1;a=a*.985+h*.06,l[c]=h*.35+a}for(let c=0;c<4e3;c++)l[c]=l[c]*c/4e3+l[n-4e3+c]*(1-c/4e3)}this.nb=i;let r=(o,l,a)=>{let c=e.createBufferSource();c.buffer=i,c.loop=!0,c.loopEnd=3.9;let h=e.createBiquadFilter();h.type=o,h.frequency.value=l,h.Q.value=a;let f=e.createGain();return f.gain.value=0,c.connect(h).connect(f).connect(this.out),c.start(0,Math.random()*3),{b:h,g:f.gain}};this.wind=r("bandpass",420,.5),this.tyre=r("bandpass",900,.7),this.city=r("lowpass",210,.3),this.wet=r("highpass",3200,.4),this.rain=r("bandpass",5200,.3),this.gale=r("bandpass",360,.9),this.rustle=r("highpass",2600,.5),this.car=r("bandpass",320,.5),this.tk=0,this.chirp=3;{let o=e.createGain(),l=e.createBiquadFilter();o.gain.value=0,l.type="lowpass",l.frequency.value=1500,this.motor={g:o.gain,o:[["triangle",1],["sawtooth",2.01],["sine",5.98]].map(([a,c],h)=>{let f=e.createOscillator(),u=e.createGain();return f.type=a,u.gain.value=[.6,.1,.22][h],f.connect(u).connect(l),f.start(),[f,c]})},l.connect(o).connect(this.out)}}click(e,t,n,i="square",r=0,o){let l=this.c,a=l.createOscillator(),c=l.createGain(),h=l.currentTime;a.type=i,a.frequency.setValueAtTime(e,h),o&&a.frequency.exponentialRampToValueAtTime(o,h+t),c.gain.setValueAtTime(n,h),c.gain.exponentialRampToValueAtTime(1e-4,h+t);let f=l.createStereoPanner();f.pan.value=r,a.connect(c).connect(f).connect(this.out),a.start(),a.stop(h+t)}thud(e,t=160){if(!this.c)return;let n=this.c,i=n.createBufferSource(),r=n.createBiquadFilter(),o=n.createGain(),l=n.currentTime;i.buffer=this.nb,r.type="lowpass",r.frequency.value=t*3,o.gain.setValueAtTime(e,l),o.gain.exponentialRampToValueAtTime(.001,l+.22),i.connect(r).connect(o).connect(this.out),i.start(0,Math.random()*3,.25),this.click(t,.14,e*.5,"sine",0,45)}horn(){if(this.c)for(let e of[415,523])this.click(e,.34,.075,"square"),this.click(e*2,.3,.03,"sawtooth")}bell(){if(this.c)for(let[e,t]of[[0,1],[.16,.8]])setTimeout(()=>{for(let[n,i]of[[2350,.1],[3920,.05],[5610,.03]])this.click(n,.9,i*t,"sine")},e*1e3)}pass(e,t){if(this.c)if(e==="bike")for(let n of[0,.15])setTimeout(()=>{for(let[i,r]of[[2050,.06],[3420,.03]])this.click(i,.7,r*t,"sine",-.3)},n*1e3);else for(let n of[0,.2])setTimeout(()=>this.click(470,.13,.05*t,"square",-.3),n*1e3)}ev(e,t=1){e==="kerb"&&this.thud(.3,130),e==="land"&&this.thud(Ce(t*.09,.1,.6),95),e==="bump"&&this.thud(Ce(t*.1,.1,.6),140),e==="crash"&&(this.thud(.9,80),setTimeout(()=>this.thud(.5,220),130)),e==="hop"&&this.thud(.12,260),e==="gate"&&(this.click(880,.35,.09,"sine"),setTimeout(()=>this.click(1320,.5,.09,"sine"),90)),e==="done"&&[660,880,1100,1320].forEach((n,i)=>setTimeout(()=>this.click(n,.8,.09,"sine"),i*130))}update(e,t){if(!this.c)return;let n=Math.abs(t.v),i=(o,l)=>o.setTargetAtTime(l,this.c.currentTime,.08),r=t.live?1:0;i(this.wind.g,r*Ce((n-3)/16,0,1)**1.6*.55),this.wind.b.frequency.value=300+n*42,i(this.tyre.g,r*(t.air?0:Ce(n/14,0,1)*(t.kind===1||t.kind===4?.16:.085))),this.tyre.b.frequency.value=420+n*70,i(this.city.g,t.wet?.16:.2),i(this.wet.g,r*(t.wet&&!t.air?Ce(n/12,0,1)*.055:0)),i(this.rain.g,t.wet?.034:0),i(this.gale.g,t.gale>.3?(t.gale-.2)**1.5*.42:0),this.gale.b.frequency.value=230+t.gale*420,i(this.rustle.g,t.gale>.3?(t.gale-.25)*.035:0),i(this.car.g,Ce(1-t.near/26,0,1)*.5*Ce(t.nearV/9,.12,1)),this.car.b.frequency.value=240+t.nearV*30;{let o=this.motor;i(o.g,r*t.motor*Ce(n/1.5,0,1)*.085);for(let[l,a]of o.o)l.frequency.setTargetAtTime((62+n*31)*a,this.c.currentTime,.05)}if(r&&!t.pedal&&n>1.2&&!t.air&&(this.tk-=e*n*2.1,this.tk<=0&&(this.tk=1,this.click(3100+Math.random()*500,.012,.022))),!t.wet&&t.gale<.3&&(this.chirp-=e,this.chirp<0)){this.chirp=1.5+Math.random()*6;let o=Math.random()*1.6-.8,l=3300+Math.random()*1700,a=1+Math.random()*4|0;for(let c=0;c<a;c++)setTimeout(()=>this.c&&this.click(l,.07,.013,"sine",o,l*1.35),c*110)}}set(e){this.vol=e,this.out&&(this.out.gain.value=e)}};var C0={en:{bike:"Bicycle",ebike:"Electric bike",toebike:"Switch to the electric bike",tobike:"Switch to the bicycle",swap:"Swap bicycle and electric bike (when stopped)",stopfirst:"Stop first, then swap",hinte:"throttle",ride:"Ride",routes:"Timed rides",map:"Map",settings:"Settings",controls:"Controls",back:"Back",sunrise:"Sunrise",windy:"Windy day",rainday:"Rainy day",night:"Rainy night",start:"Start point",loading:["Laying out the streets","Raising sixty-eight thousand buildings","Planting the plane trees","Letting the light in"],first:"The first visit downloads about 50 MB",resume:"Resume",quit:"Main menu",restart:"Restart",paused:"Paused",graphics:"Graphics",q:["Low","Medium","High","Ultra"],volume:"Sound",fov:"Field of view",shake:"Camera shake",lang:"Language",labels:"Street names",on:"On",off:"Off",auto:"Auto resolution",pedal:"Pedal / throttle",brake:"Brake, then reverse",left:"Turn left",right:"Turn right",keytest:"Press a key to check it: it lights up if the game hears it.",sprint:"Sprint (electric bike: up to 45 km/h)",hop:"Hold, let go to hop (electric bike: brake)",look:"Look around",walk:"Get off and walk the bike, or get back on",cam:"Change camera",bell:"Bell / horn",reset:"Unstick: back to the last safe spot",time:"Change the weather",mapk:"Open the map",pause:"Pause",hint1:"to pedal",hint2:"to steer",mapHint:"Click any street to ride there",best:"Best",done:"Ride complete",newBest:"New best time",again:"Ride again",free:"Keep riding",credit:"Map data \xA9 OpenStreetMap contributors \xB7 Places: OpenStreetMap, Overture Maps \xB7 Buildings: OpenStreetMap, 3D-GloBFP (CC BY 4.0)",touch:"Drag to look",gate:"Checkpoint",from:"Start here"},zh:{bike:"\u81EA\u884C\u8F66",ebike:"\u7535\u52A8\u8F66",toebike:"\u6362\u6210\u7535\u52A8\u8F66",tobike:"\u6362\u6210\u81EA\u884C\u8F66",swap:"\u505C\u8F66\u65F6\u6362\u8F66\uFF1A\u81EA\u884C\u8F66 / \u7535\u52A8\u8F66",stopfirst:"\u5148\u505C\u4E0B\uFF0C\u518D\u6362\u8F66",hinte:"\u52A0\u901F",ride:"\u5F00\u59CB\u9A91\u884C",routes:"\u8BA1\u65F6\u8DEF\u7EBF",map:"\u5730\u56FE",settings:"\u8BBE\u7F6E",controls:"\u64CD\u4F5C",back:"\u8FD4\u56DE",sunrise:"\u65E5\u51FA",windy:"\u5927\u98CE\u5929",rainday:"\u4E0B\u96E8\u5929",night:"\u96E8\u591C",start:"\u51FA\u53D1\u5730\u70B9",loading:["\u94FA\u5F00\u8857\u9053","\u7ACB\u8D77\u516D\u4E07\u516B\u5343\u680B\u697C","\u79CD\u4E0B\u68A7\u6850","\u7B49\u7B2C\u4E00\u7F15\u5149"],first:"\u9996\u6B21\u8FDB\u5165\u7EA6\u9700\u4E0B\u8F7D 50 MB",resume:"\u7EE7\u7EED",quit:"\u4E3B\u83DC\u5355",restart:"\u91CD\u65B0\u5F00\u59CB",paused:"\u5DF2\u6682\u505C",graphics:"\u753B\u8D28",q:["\u4F4E","\u4E2D","\u9AD8","\u6781\u9AD8"],volume:"\u97F3\u91CF",fov:"\u89C6\u91CE",shake:"\u955C\u5934\u6643\u52A8",lang:"\u8BED\u8A00",labels:"\u8857\u9053\u540D\u79F0",on:"\u5F00",off:"\u5173",auto:"\u81EA\u52A8\u5206\u8FA8\u7387",pedal:"\u8E29\u8E0F / \u52A0\u901F",brake:"\u5239\u8F66\uFF0C\u505C\u4E0B\u540E\u5012\u9000",left:"\u5DE6\u8F6C",right:"\u53F3\u8F6C",keytest:"\u6309\u4EFB\u610F\u952E\u6D4B\u8BD5\uFF1A\u4EAE\u8D77\u8868\u793A\u6E38\u620F\u6536\u5230\u4E86\u3002",sprint:"\u51B2\u523A\uFF08\u7535\u52A8\u8F66\u6700\u9AD8 45 km/h\uFF09",hop:"\u6309\u4F4F\uFF0C\u677E\u5F00\u8D77\u8DF3\uFF08\u7535\u52A8\u8F66\u4E3A\u5239\u8F66\uFF09",look:"\u73AF\u987E",walk:"\u4E0B\u8F66\u63A8\u884C / \u4E0A\u8F66",cam:"\u5207\u6362\u89C6\u89D2",bell:"\u6309\u94C3 / \u5587\u53ED",reset:"\u56DE\u5230\u4E0A\u4E00\u4E2A\u5B89\u5168\u70B9",time:"\u5207\u6362\u5929\u6C14",mapk:"\u6253\u5F00\u5730\u56FE",pause:"\u6682\u505C",hint1:"\u8E29\u8E0F",hint2:"\u8F6C\u5411",mapHint:"\u70B9\u51FB\u4EFB\u610F\u8857\u9053\u5373\u53EF\u524D\u5F80",best:"\u6700\u4F73",done:"\u9A91\u884C\u5B8C\u6210",newBest:"\u65B0\u7EAA\u5F55",again:"\u518D\u9A91\u4E00\u6B21",free:"\u81EA\u7531\u9A91\u884C",credit:"\u5730\u56FE\u6570\u636E \xA9 OpenStreetMap \u8D21\u732E\u8005 \xB7 \u5E97\u94FA\uFF1AOpenStreetMap\u3001Overture Maps \xB7 \u5EFA\u7B51\uFF1AOpenStreetMap\u30013D-GloBFP (CC BY 4.0)",touch:"\u62D6\u52A8\u73AF\u987E",gate:"\u68C0\u67E5\u70B9",from:"\u4ECE\u8FD9\u91CC\u51FA\u53D1"}},Fo=[{id:"bund",en:"The Bund",zh:"\u5916\u6EE9",p:[121.48655,31.2385],h:5},{id:"lujiazui",en:"Lujiazui",zh:"\u9646\u5BB6\u5634",p:[121.505,31.2372],h:300},{id:"nanjing",en:"Nanjing Road",zh:"\u5357\u4EAC\u8DEF\u6B65\u884C\u8857",p:[121.482,31.2401],h:75},{id:"wukang",en:"Wukang Road",zh:"\u6B66\u5EB7\u8DEF",p:[121.4361,31.2115],h:190},{id:"square",en:"People's Square",zh:"\u4EBA\u6C11\u5E7F\u573A",p:[121.4705,31.23],h:80},{id:"creek",en:"Suzhou Creek",zh:"\u82CF\u5DDE\u6CB3",p:[121.4777,31.2437],h:80},{id:"yuyuan",en:"Yu Garden",zh:"\u8C6B\u56ED",p:[121.491,31.2274],h:280},{id:"jingan",en:"Jing'an Temple",zh:"\u9759\u5B89\u5BFA",p:[121.4449,31.2268],h:60},{id:"hengshan",en:"Hengshan Road",zh:"\u8861\u5C71\u8DEF",p:[121.4373,31.2001],h:40}],Oo=[{id:"bund",en:"Bund Dawn Run",zh:"\u5916\u6EE9\u6668\u9A91",d:{en:"Down the waterfront, over Garden Bridge and along the creek",zh:"\u6CBF\u6C5F\u800C\u884C\uFF0C\u8FC7\u5916\u767D\u6E21\u6865\uFF0C\u6CBF\u82CF\u5DDE\u6CB3\u897F\u53BB"},p:[[121.4884,31.2338],[121.48655,31.2385],[121.4859,31.2453],[121.4777,31.2437],[121.4719,31.2437]]},{id:"plane",en:"Plane Tree Loop",zh:"\u68A7\u6850\u73AF\u7EBF",d:{en:"Wukang, Anfu, Changle and Hengshan roads under the leaves",zh:"\u6B66\u5EB7\u8DEF\u3001\u5B89\u798F\u8DEF\u3001\u957F\u4E50\u8DEF\u3001\u8861\u5C71\u8DEF\uFF0C\u4E00\u8DEF\u6D53\u836B"},p:[[121.4345,31.2052],[121.4362,31.213],[121.448,31.2165],[121.456,31.214],[121.45,31.2075],[121.4405,31.2035]]},{id:"cross",en:"East to West",zh:"\u4E1C\u897F\u7A7F\u57CE",d:{en:"From Nanjing Road across town to Jing'an and Zhongshan Park",zh:"\u5357\u4EAC\u8DEF\u51FA\u53D1\uFF0C\u7ECF\u9759\u5B89\u76F4\u5230\u4E2D\u5C71\u516C\u56ED"},p:[[121.4839,31.2406],[121.4722,31.2337],[121.4623,31.2328],[121.4449,31.2268],[121.4382,31.2251],[121.426,31.2205]]},{id:"pudong",en:"Under the Towers",zh:"\u9AD8\u697C\u4E4B\u4E0B",d:{en:"Century Avenue, Lujiazui and the Pudong riverside",zh:"\u4E16\u7EAA\u5927\u9053\u3001\u9646\u5BB6\u5634\u4E0E\u6EE8\u6C5F"},p:[[121.522,31.229],[121.508,31.236],[121.499,31.24],[121.503,31.245],[121.512,31.247]]}];var kt=s=>document.querySelector(s),On=new URLSearchParams(location.search),Aa=On.has("touch")||matchMedia("(pointer:coarse)").matches;Aa&&document.body.classList.add("tch");var Wo={get(s,e){try{return JSON.parse(localStorage.getItem("shr."+s))??e}catch{return e}},set(s,e){try{localStorage.setItem("shr."+s,JSON.stringify(e))}catch{}}},CM=[{pr:.8,msaa:0,ao:!1,sh:1024,treeFar:330,tree0:14,tree1:48,cars:26,cyc:11,peds:28,pedLod:7,mirror:.25,R:750},{pr:1,msaa:2,ao:!0,sh:1536,treeFar:480,tree0:24,tree1:70,cars:42,cyc:20,peds:58,pedLod:14,mirror:.4,R:950},{pr:1.25,msaa:4,ao:!0,sh:2048,treeFar:640,tree0:36,tree1:90,cars:64,cyc:34,peds:100,pedLod:22,mirror:.5,R:1150},{pr:2,msaa:4,ao:!0,sh:3072,treeFar:800,tree0:52,tree1:125,cars:90,cyc:48,peds:150,pedLod:34,mirror:.7,R:1250}],Pe=Wo.get("opt",{q:Aa?0:2,vol:.8,fov:64,shake:!0,lang:(navigator.language||"").startsWith("zh")?"zh":"en",labels:!0,auto:!0,mode:"day",place:"bund",veh:"bike"});Pe.veh||="bike";On.has("veh")&&(Pe.veh=On.get("veh")==="ebike"?"ebike":"bike");On.has("q")&&(Pe.q=+On.get("q"));On.has("mode")&&(Pe.mode=On.get("mode"));On.has("place")&&(Pe.place=On.get("place"));On.has("lang")&&(Pe.lang=On.get("lang"));var ci=CM[Pe.q],P0=Pe.q?[...Array(14).keys()]:[0,1,4,7,8,10,13],Te=s=>C0[Pe.lang][s],es=()=>Wo.set("opt",Pe),B0=0,xa=(s,e)=>{B0=s,kt("#lb").style.width=s*100+"%",e!==void 0&&(kt("#lm").textContent=Te("loading")[e])},wa=kt("#c"),zt=new Yc({canvas:wa,antialias:!1,powerPreference:"high-performance",stencil:!1});zt.toneMapping=ii;zt.shadowMap.enabled=!0;zt.shadowMap.type=or;zt.autoClear=!0;zt.info.autoReset=!1;var Dt=new us;Dt.fog=new Ha(0,1,2);var At=new jt(Pe.fov,1,.12,14e3);At.layers.enable(1);Dt.add(At);var Q={mode:"load",time:0,camMode:0,orbit:0,orbitP:0,lastLook:-9,shake:0,fov:Pe.fov,fade:0,scale:1},Gs={solid:[],on:null,wet:!1},Kn=new Eh;Kn.vol=Pe.vol;var bs={};async function Ti(s,e,t={}){let n=await nh(e),i=new Qt(n);return i.flipY=!1,i.wrapS=i.wrapT=t.clamp?Dn:vi,i.colorSpace=t.srgb?bt:si,i.anisotropy=t.an??8,i.generateMipmaps=!t.nomip,i.minFilter=t.nomip?It:cn,i.needsUpdate=!0,bs[s]=i}async function Rh(s,e,t,n){let i=ci.pr<1?512:1024,r=new Uint8Array(i*i*4*e),o=new OffscreenCanvas(i,i),l=o.getContext("2d",{willReadFrequently:!0});await Promise.all([...Array(e)].map(async(c,h)=>{let f=await nh(`assets/tex/${s}${h}_${t}.webp`);l.drawImage(f,0,0,i,i),r.set(l.getImageData(0,0,i,i).data,i*i*4*h),f.close()}));let a=new nr(r,i,i,e);return a.format=rn,a.colorSpace=n?bt:si,a.wrapS=a.wrapT=vi,a.minFilter=cn,a.magFilter=It,a.generateMipmaps=!0,a.anisotropy=8,a.needsUpdate=!0,a}var pd=new Kc,Bo=s=>pd.loadAsync(s0(s)),Ch,I0,Ss,Ho,at,Rn,an,Ma,Ts,z0,Uh,bd,qo,zh,Hs,ae,ts,Pi,Fh,Ii,ns,Mr,Xo,Oh,ya,Lh,kh;async function PM(){xa(.03,0),kt("#lf").textContent=Te("first"),at=await Ji("data/meta.json");let s=new Worker(Qc+"cityworker.js?v="+eh),e=new Promise((R,A)=>{s.onmessage=C=>{C.data.cell?Oh.got(C.data):R(C.data)},s.onerror=A});s.postMessage({url:Qc+"data/buildings.bin?v="+eh,meta:at});let t=[],n=(R,A)=>(t.push(R.then(C=>(xa(Math.min(.9,B0+A)),C))),R),i=[n(Rh("g",8,"c",!0),.06),n(Rh("g",8,"n",!1),.06),n(Rh("w",12,"c",!0),.06),n(Rh("w",12,"n",!1),.06),n(g0(at),.06),n(Vn("data/strips.bin",!0),.02),n(Vn("assets/rider.bin",!0).then(R=>pd.parseAsync(R,"")),.06),n(Promise.all([Bo("assets/bike.glb"),Bo("assets/ebike.glb")]),.03),n(Bo("assets/cars.glb"),.05),n(Bo("assets/props.glb"),.05),n(Bo("assets/street.glb"),.02),n(Vn("assets/carts.bin",!0).then(R=>pd.parseAsync(R,"")),.02)];n(Ti("vis","data/sky.webp",{nomip:!0,clamp:!0,an:1}),.03),n(Ti("sky_day","assets/sky_day.webp",{nomip:!0,an:1}),.02),n(Ti("sky_wind","assets/sky_wind.webp",{nomip:!0,an:1}),.01),n(Ti("sky_night","assets/sky_night.webp",{nomip:!0,an:1}),.01),n(Ti("bark","assets/tex/bark_c.webp",{srgb:!0}),.01),n(Ti("leafPlane","assets/tex/leaf_plane.webp",{srgb:!0}),.01),n(Ti("leafCamphor","assets/tex/leaf_camphor.webp",{srgb:!0}),.01),n(Ti("ads","assets/tex/ads.webp",{srgb:!0,clamp:!0}),.01);let r=n(Ji("data/stops.json"),.01);n(Ti("leafFallen","assets/tex/leaf_fallen.webp",{srgb:!0,clamp:!0}),.004);for(let R of P0)n(Ti("p"+R+"c",`assets/p${R}_c.webp`,{srgb:!0,clamp:!0}),.008),n(Ti("p"+R+"n",`assets/p${R}_n.webp`,{clamp:!0}),.004);let o=n(nh("assets/map.webp"),.02),l=n(Ji("assets/riderclips.json"),.01),a=n(Do.load(),.02),[c,h,f,u,d,p,x,m,g,v,_,M]=await Promise.all(i);await Promise.all(t),Rn=d,ya=await o,Ch=await l,I0=await a;for(let R of["sky_day","sky_wind","sky_night"])bs[R].wrapT=Dn;bs.vis.flipY=!1,Be.tVis.value=bs.vis,Be.uVis.value.set(at.x0,-at.y1,1/(at.x1-at.x0),1/(at.y1-at.y0)),xa(.7,1);let w=await e,b=r0(f,u);Oh=new bh(Dt,s,f,Pe.q);for(let R of w.chunks){let A=new rt;A.setAttribute("position",new qe(R.p,3)),A.setAttribute("normal",new qe(R.n,4,!0)),A.setAttribute("aWall",new qe(R.w,4)),A.setAttribute("aSt",new qe(R.s,4)),A.setIndex(new qe(R.i,1)),A.computeBoundingSphere();let C=new tt(A,b);C.castShadow=C.receiveShadow=!0,C.matrixAutoUpdate=!1,Dt.add(C)}kh=w,Lh=new Map;for(let R=0;R<w.shops.length;R+=6){let A=Math.floor(w.shops[R]/80)+"_"+Math.floor(w.shops[R+1]/80),C=Lh.get(A);C||Lh.set(A,C=[]),C.push(R)}let y=a0(c,h),S=o0();an=new ih(Dt,at,y,S),an.R=ci.R,Ma=c0(p,at,y,S,Dt),d0(Dt,at,b,w.lm);let I=new tt(new xn(at.x1-at.x0,at.y1-at.y0),l0());I.rotation.x=-Math.PI/2,I.position.set((at.x0+at.x1)/2,-2.4,-(at.y0+at.y1)/2),I.layers.set(1),I.receiveShadow=!0,Dt.add(I);let E=(at.x0+at.x1)/2,F=-(at.y0+at.y1)/2,O=at.x1-at.x0,T=at.y1-at.y0,P=ke(new Xe({color:4868422,roughness:1}));for(let[R,A,C,U]of[[3e4,12e3,E,F-T/2-6e3],[3e4,12e3,E,F+T/2+6e3],[12e3,T,E-O/2-6e3,F],[12e3,T,E+O/2+6e3,F]]){let B=new tt(new xn(R,A),P);B.rotation.x=-Math.PI/2,B.position.set(C,-.05,U),B.layers.set(1),Dt.add(B)}xa(.8,2);let D=await u0(bs);_.scene.traverse(R=>{R.isMesh&&!R.material.userData.l&&(R.material.userData.l=1,R.material.name==="pramcloth"&&(R.material.side=lt),ke(R.material))}),v.scene.traverse(R=>{if(!R.isMesh)return;let A=R.material;if(A.userData.l)return;A.userData.l=1,A.envMapIntensity=1;let C=A.name,U={sigred:2,sigamber:1,siggreen:0}[C];U!==void 0?(A.color.multiplyScalar(.12),ke(A,B=>{B.vertexShader=B.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;varying float vOn;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float ns=step(.707,abs(instanceMatrix[0].z));float cy=mod(uTime+(1.-ns)*22.,44.);float ph=cy<18.?0.:cy<21.?1.:2.;vOn=1.-step(.5,abs(ph-`+U.toFixed(1)+"));"),B.fragmentShader=B.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
varying float vOn;`).replace("#include <emissivemap_fragment>",`totalEmissiveRadiance+=vec3(${[[".05,1.,.42"],["1.,.55,.05"],["1.,.07,.03"]][U]})*vOn*(5.+5.*uNight);`)},"sg"+U)):C==="lampglass"?ke(A,B=>{B.fragmentShader=B.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=vec3(1.,.74,.44)*14.*uNight;")},"lg"):C==="paint"?(A.color.setRGB(1,1,1),ke(A,B=>{B.vertexShader=B.vertexShader.replace("#include <common>",`#include <common>
varying float vH;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vH=fract(sin(dot(floor(instanceMatrix[3].xz/9.),vec2(12.98,78.23)))*43758.5);`),B.fragmentShader=B.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
varying float vH;`).replace("#include <color_fragment>","diffuseColor.rgb=vH<.4?vec3(.02,.22,.52):vH<.75?vec3(.78,.50,.02):vec3(.02,.48,.42);")},"sb")):ke(A)}),Ts=new sh(Dt,D,v.scene,_.scene,Rn,ci),z0=new rh,ts=new dh(Dt,g.scene,Rn,ci),Pi=new Co(Dt,await Co.load(bs,P0),Rn,ci,Gs,_.scene),Ss=new Do(Dt,I0),Pi.shops=Ss;{let R=_0();Ii=new gh(Dt,[m[0].scene,m[1].scene],M.scene,Rn,ci,Gs,R),Ii.peds=Pi,ns=new xh(Dt,M.scene,Rn,ci,Gs,Pi,R),Pi.guests=[Ii,ns],Ss.g=Rn,Mr=new _h(Dt,bs.ads,await r,Rn,ci,Gs,Ss),ns.onWay=(...A)=>Mr.way(...A)}Fh=new Mh(Dt,bs.leafFallen,Pe.q),Ts.wall=(R,A)=>{let C=!1;return ud(R,A,.8,()=>{C=!0}),C},Ho=new Ah(Dt,Rn,an,Ss),Ts.clear=(R,A)=>Ho.clear(R,A),xa(.92,3),bd=new ah(Dt,[13,75,420],ci.sh),Uh=await f0(zt,bs),Dt.add(Uh.dome),qo=new oh(zt,ci),zh=new lh(ci),Xo=new vh(Dt,Pe.q),Gs.wind=Xo.v,Hs=new hh(Dt,x,...m),Hs.setClips(Ch);for(let R of Ma.cols)ai(an.extra,[R[0],R[1],0,0,R[2]]);for(let[R,A]of[[1,36],[2,45],[3,38],[4,29]]){let C=at.marks[R];C&&ai(an.extra,[C[0],-C[1],0,0,A])}Ho.onAdd=R=>ai(an.extra,[R.x,R.z,0,0,R.ty==="p"?.06:.16]),Object.assign(Gs,{blocked:(R,A)=>{let C=!1,U=()=>{C=!0};return ud(R,A,.3,U),an.solids(R,A,.25,U),C},cross:(R,A,C,U)=>k0(R,A,C,U)<1,stride:Ch.walk.stride,getupTime:Ch.getup.q.length/30/1.12,decks:Ma,ground:an,walls:ud,movers:(R,A)=>[...ts.cars,...Ii.list].filter(C=>Math.abs(C.x-R)<9&&Math.abs(C.z-A)<9),on:(R,A)=>{Kn.ev(R,A),R==="crash"&&(Q.shake=1),(R==="bump"||R==="land")&&(Q.shake=Math.max(Q.shake,Ce((A||2)*.08,0,.6)))}}),ae=new uh(Gs),Ii.ring=(R,A)=>Kn.pass(R,A),Yo(),$o(Pe.mode),Hh(Pe.veh),Zo(Pe.place),addEventListener("resize",Yo),await wd(),xa(1),document.body.className=document.body.className.replace("boot",""),kt("#load").classList.add("gone"),setTimeout(()=>kt("#load").remove(),1500),Ci(),Q.fade=1,yd=performance.now(),On.has("play")&&Ko(),Z0()}var wd=async()=>{let s=performance.now();for(an.update(ae.x,ae.z);an.pending(ae.x,ae.z,420)&&performance.now()-s<25e3;)an.update(ae.x,ae.z),await new Promise(e=>setTimeout(e,40));ae.place(ae.x,ae.z,ae.yaw,Q.py),Ts.update(an,ae.x,ae.z,ae.yaw,Ma,!0)};function ud(s,e,t,n){let i=kh,r=Math.floor((s-i.X0)/i.GS),o=Math.floor((e-i.Z0)/i.GS);if(r<0||o<0||r>=i.gx||o>=i.gz)return;let l=r+o*i.gx,a=i.seg;for(let c=i.start[l];c<i.start[l+1];c++){let h=i.idx[c],f=a[h+2]-a[h],u=a[h+3]-a[h+1],d=Ce(((s-a[h])*f+(e-a[h+1])*u)/(f*f+u*u||1),0,1),p=s-a[h]-f*d,x=e-a[h+1]-u*d,m=Math.hypot(p,x);if(m<t){let g=Math.hypot(f,u)||1,v=-u/g,_=f/g;p*v+x*_<0&&m>.001?n(v,_,t+m>.8?.8:t+m):m>.001?n(p/m,x/m,t-m):n(v,_,t)}}}function k0(s,e,t,n){let i=kh,r=i.seg,o=1,l=Math.ceil(Math.hypot(t-s,n-e)/6)+1,a=new Set;for(let c=0;c<=l;c++){let h=Zt(s,t,c/l),f=Zt(e,n,c/l),u=Math.floor((h-i.X0)/i.GS)+Math.floor((f-i.Z0)/i.GS)*i.gx;if(!(a.has(u)||u<0||u>=i.gx*i.gz)){a.add(u);for(let d=i.start[u];d<i.start[u+1];d++){let p=i.idx[d],x=r[p],m=r[p+1],g=r[p+2]-x,v=r[p+3]-m,_=t-s,M=n-e,w=_*v-M*g;if(Math.abs(w)<1e-6)continue;let b=((x-s)*v-(m-e)*g)/w,y=((x-s)*M-(m-e)*_)/w;b>0&&b<o&&y>=0&&y<=1&&(o=b)}}}return o}function Yo(){let s=innerWidth,e=innerHeight;At.aspect=s/e,At.updateProjectionMatrix(),zt.setPixelRatio(1);let t=Math.min(devicePixelRatio||1,ci.pr)*Q.scale,n=Math.max(320,Math.round(s*t)),i=Math.max(200,Math.round(e*t));zt.setSize(n,i,!1),qo.size(n,i),zh.size(n,i)}var md=["day","wind","rain","night"],G0={day:"sunrise",wind:"windy",rain:"rainday",night:"night"},gd=()=>md[(md.indexOf(Pe.mode)+1)%4],Bh;function $o(s){Lo[s]||(s="day"),Xo.set(s),Bh=Uh.apply(s,Dt,bd.lights,zt),Pe.mode=s,es(),Gs.wet=Bh.wet>0,zt.shadowMap.enabled=!0,Q.force=3,i0()}var Gh=(s,e)=>[(s-at.lon0)*at.kx,-(e-at.lat0)*at.ky];function Vh(s,e,t,n=11){let i=Rn.nearest(s,e,c=>c.c>=2&&c.c<=n,6);if(!i)return;let r=i.yaw;t!==void 0&&Math.abs(pt(r-t))>Math.PI/2&&(r=pt(r+Math.PI));let o=i.w.c>=9?0:(i.w.one,i.w.w/2-1.6),l=-Math.cos(r),a=Math.sin(r);Q.py=i.h,ae.place(i.x+l*o,i.z+a*o,r,i.h),Q.orbit=0,Q.camSnap=!0,Q.force=3,Ts.last[0]=1e9,ts.cars.length=0,ts.boot=0,Pi.list.length=0,Pi.boot=0,Ii.reset(),ns.boot=0,ns.last[0]=1e9,Mr.boot=0,Ss.t=0}function Hh(s){Pe.veh=s,ae.setVeh(s),Hs.use(s),es()}function Sd(){if(!(ae.mode!=="ride"||ae.air)){if(Math.abs(ae.v)>.6)return Y0(Te("stopfirst"));if(Hh(Pe.veh==="bike"?"ebike":"bike"),Tt){let s=Tt.r;hi(()=>Jo(s))}Q.shake=.3,V0()}}var xd=s=>s.id+(Pe.veh==="ebike"?"-e":""),V0=()=>Ed(Pe.veh==="ebike"?`<kbd>W</kbd> ${Te("hinte")} &nbsp; <kbd>Shift</kbd> 45 km/h &nbsp; <kbd>A</kbd><kbd>D</kbd> ${Te("hint2")}`:`<kbd>W</kbd> ${Te("hint1")} &nbsp; <kbd>A</kbd><kbd>D</kbd> ${Te("hint2")}`,7);function Zo(s){let e=Fo.find(i=>i.id===s)||Fo[0];Pe.place=e.id;let[t,n]=Gh(...e.p);Vh(t,n,Math.PI-e.h*Math.PI/180)}var hi=async s=>{Q.fadeT=0,await new Promise(e=>setTimeout(e,330)),s(),an.update(ae.x,ae.z),await wd(),Q.fadeT=1},Ni={},Ri={pedal:0,brake:0,steer:0,sprint:!1,jump:!1},Vs={},Ai=(s,...e)=>e.includes(s.code),L0=0,H0=s=>s.code&&s.code!=="Unidentified"?s.code:/^[a-z]$/i.test(s.key)?"Key"+s.key.toUpperCase():s.key===" "?"Space":s.key,Ph=(...s)=>Math.max(0,...s.map(e=>Ni[e]||_r[e]?.[0]||0)),_r={},IM=s=>Q.mode==="play"&&!s.ctrlKey&&!s.altKey&&!s.metaKey&&!/^F\d|^(Tab|Control|Alt|Meta)/.test(s.code||s.key),vd=kt("#keys"),Td=()=>{!Aa&&Q.mode==="play"&&document.activeElement!==vd&&vd.focus({preventScroll:!0})};vd.addEventListener("blur",()=>setTimeout(Td,0));var W0=(s,e)=>document.querySelectorAll(`kbd[data-c~="${s}"]`).forEach(t=>t.classList.toggle("dn",e));window.__key=s=>{IM(s)&&(s.stopImmediatePropagation(),s.preventDefault()),s.type==="keyup"?NM(s):LM(s)};function LM(s){let e=H0(s);if(W0(e,!0),Q.mode==="play"&&Ai(s,"Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight")&&s.preventDefault(),s.repeat){Ni[e]||(Ni[e]=++L0);return}Ni[e]=++L0,_r[e]=[Ni[e],.1],Q.mode==="play"?(Ai(s,"Escape","KeyP")&&Ta(),Ai(s,"KeyC")&&(Q.camMode=(Q.camMode+1)%4,Q.camSnap=!0),Ai(s,"KeyF")&&ae.toggleWalk(),Ai(s,"KeyB")&&(Pe.veh==="ebike"?Kn.horn():Kn.bell()),Ai(s,"KeyV")&&Sd(),Ai(s,"KeyR")&&(ae.respawn(),Q.camSnap=!0),Ai(s,"KeyT")&&hi(()=>$o(gd())),Ai(s,"KeyM")&&Cd("play"),Ai(s,"Space","ArrowUp","ArrowDown")&&s.preventDefault()):Ai(s,"Escape")&&(Q.mode==="pause"?Li():Q.back&&Q.back())}function NM(s){let e=H0(s);Ni[e]=0,W0(e,!1)}addEventListener("blur",()=>{for(let s in Ni)Ni[s]=0;for(let s in _r)delete _r[s];Q.mode==="play"&&!On.has("play")&&Ta()});var ws=null;wa.addEventListener("pointerdown",s=>{Q.mode==="play"&&(ws=[s.clientX,s.clientY,s.pointerId],wa.setPointerCapture(s.pointerId))});wa.addEventListener("pointermove",s=>{ws&&ws[2]===s.pointerId&&(Q.orbit=pt(Q.orbit-(s.clientX-ws[0])*.005),Q.orbitP=Ce(Q.orbitP+(s.clientY-ws[1])*.003,-.35,.9),ws[0]=s.clientX,ws[1]=s.clientY,Q.lastLook=Q.time)});var q0=()=>{ws=null};wa.addEventListener("pointerup",q0);wa.addEventListener("pointercancel",q0);{let s=kt("#tl"),e=null;s.addEventListener("pointerdown",t=>{e=t.clientX,s.setPointerCapture(t.pointerId)}),s.addEventListener("pointermove",t=>{e!==null&&(Vs.steer=Ce((t.clientX-e)/64,-1,1))});for(let t of["pointerup","pointercancel"])s.addEventListener(t,()=>{e=null,Vs.steer=0});document.querySelectorAll("#tr button").forEach(t=>{t.addEventListener("pointerdown",n=>{n.preventDefault(),Vs[t.dataset.k]=1});for(let n of["pointerup","pointercancel","pointerleave"])t.addEventListener(n,()=>{Vs[t.dataset.k]=0});t.dataset.k==="walk"&&t.addEventListener("click",()=>ae.toggleWalk())}),kt("#tp").addEventListener("click",()=>Ta())}var N0=[];function DM(s){let e=[...navigator.getGamepads?.()||[]].find(Boolean),t=e?.axes||[],n=l=>e?.buttons[l]?.value||0,i=Math.abs(t[0]||0)>.12?t[0]:0;Ri.pedal=Math.max(Ph("KeyW","ArrowUp")?1:0,n(7),Vs.pedal||0),Ri.brake=Math.max(Ph("KeyS","ArrowDown")?1:0,n(6),Vs.brake||0);let r=Ph("KeyD","ArrowRight","KeyE"),o=Ph("KeyA","ArrowLeft","KeyQ");Ri.steer=Ce((r>o?1:o>r?-1:0)+i+(Vs.steer||0),-1,1);for(let l in _r)(_r[l][1]-=s)<=0&&delete _r[l];if(Ri.sprint=!!(Ni.ShiftLeft||Ni.ShiftRight||n(1)>.5),Ri.jump=!!(Ni.Space||n(0)>.5||Vs.jump),e){(Math.abs(t[2]||0)>.15||Math.abs(t[3]||0)>.15)&&(Q.orbit=pt(Q.orbit-t[2]*.05),Q.orbitP=Ce(Q.orbitP+t[3]*.03,-.35,.9),Q.lastLook=Q.time);let l=a=>n(a)>.5&&!N0[a];l(9)&&(Q.mode==="play"?Ta():Q.mode==="pause"&&Li()),l(3)&&(Q.camMode=(Q.camMode+1)%4,Q.camSnap=!0),l(2)&&(Pe.veh==="ebike"?Kn.horn():Kn.bell()),(l(13)||l(1)&&Math.abs(ae.v)<.6)&&ae.toggleWalk(),l(8)&&(ae.respawn(),Q.camSnap=!0),N0=e.buttons.map(a=>a.value>.5)}On.has("auto")&&(Ri.pedal=1)}var _a=kt("#ui"),As=s=>{document.body.classList.remove("menu","panel","play"),s&&document.body.classList.add(...s.split(" "))},br=(s,e={})=>{_a.innerHTML=s,_a.scrollTop=0,_a.querySelectorAll("[data-a]").forEach(n=>n.addEventListener("click",()=>e[n.dataset.a](n.dataset.v,n)));let t=_a.querySelector(".go,.back");t&&!Aa&&t.focus({preventScroll:!0})},Sa=s=>s[Pe.lang],Nh=s=>`${Math.floor(s/60)}:${(s%60).toFixed(1).padStart(4,"0")}`;function Ci(){Q.mode="menu",Q.back=null,Rd(),As("menu"),Q.camMode=0,br(`<div class="home"><h1>SHANGHAI RIDE</h1><h2>\u9A91\u884C\u4E0A\u6D77</h2><div class="pick seg">${md.map(s=>`<button data-a="mode" data-v="${s}" class="${Pe.mode===s?"on":""}">${Te(G0[s])}</button>`).join("")}</div><div class="pick seg">${["bike","ebike"].map(s=>`<button data-a="veh" data-v="${s}" class="${Pe.veh===s?"on":""}">${Te(s)}</button>`).join("")}</div><div class="places seg" role="group" aria-label="${Te("start")}">${Fo.map(s=>`<button data-a="place" data-v="${s.id}" class="${Pe.place===s.id?"on":""}">${Sa(s)}</button>`).join("")}</div><nav><button class="go" data-a="ride">${Te("ride")}</button><button data-a="routes">${Te("routes")}</button><button data-a="map">${Te("map")}</button><button data-a="settings">${Te("settings")}</button><button data-a="controls">${Te("controls")}</button></nav></div><div class="cred">${Te("credit")}</div>`,{ride:Ko,routes:()=>FM(Ci),map:()=>Cd("menu"),settings:()=>Ad(Ci),controls:()=>X0(Ci),veh:s=>{s!==Pe.veh&&(Hh(s),Ci())},mode:s=>s!==Pe.mode&&hi(()=>{$o(s),Ci()}),place:s=>hi(()=>{Zo(s),es(),Ci()})})}function Ko(){Kn.start(),Kn.set(Pe.vol),Q.mode="play",As("play"),_a.innerHTML="",Td(),Q.orbit=0,Q.orbitP=0,Q.camSnap=On.has("play"),Q.hinted||(Q.hinted=1,Aa?Ed(Te("touch"),7):V0())}function Li(){Q.mode="play",As("play"),_a.innerHTML="",Td()}function Ta(){Q.mode="pause",Q.back=Li,As("menu panel"),br(`<div class="home"><h3 style="font-size:46px;margin-bottom:22px">${Te("paused")}</h3><nav><button class="go" data-a="go">${Te("resume")}</button>${Tt?`<button data-a="re">${Te("restart")}</button>`:""}<button data-a="map">${Te("map")}</button><button data-a="tm">${Te(G0[gd()])}</button><button data-a="veh">${Te(Pe.veh==="bike"?"toebike":"tobike")}</button><button data-a="set">${Te("settings")}</button><button data-a="ctl">${Te("controls")}</button><button data-a="quit">${Te("quit")}</button></nav></div>`,{go:Li,re:()=>{let s=Tt.r;Li(),hi(()=>Jo(s))},map:()=>Cd("play"),tm:()=>{Li(),hi(()=>$o(gd()))},veh:()=>{ae.v=0,Li(),Sd()},set:()=>Ad(Ta),ctl:()=>X0(Ta),quit:()=>{hi(()=>{Zo(Pe.place),Ci()})}})}var UM={"\u2191":"ArrowUp","\u2193":"ArrowDown","\u2190":"ArrowLeft","\u2192":"ArrowRight",Shift:"ShiftLeft ShiftRight",Space:"Space",Esc:"Escape",Mouse:"x"};function X0(s){Q.mode="panel",Q.back=s,As("menu panel");let e=(t,n)=>`<div><span>${t.map(i=>`<kbd data-c="${UM[i]||"Key"+i}">${i}</kbd>`).join("")}</span><span>${n}</span></div>`;br(`<div class="panel_"><h3>${Te("controls")}</h3><p class="kt">${Te("keytest")}</p><div class="keys">${e(["W","\u2191"],Te("pedal"))}${e(["S","\u2193"],Te("brake"))}${e(["A","Q","\u2190"],Te("left"))}${e(["D","E","\u2192"],Te("right"))}${e(["Shift"],Te("sprint"))}${e(["Space"],Te("hop"))}${e(["Mouse"],Te("look"))}${e(["F"],Te("walk"))}${e(["C"],Te("cam"))}${e(["B"],Te("bell"))}${e(["V"],Te("swap"))}${e(["M"],Te("mapk"))}${e(["T"],Te("time"))}${e(["R"],Te("reset"))}${e(["Esc"],Te("pause"))}</div><button class="back" data-a="b">${Te("back")}</button></div>`,{b:s})}function Ad(s){Q.mode="panel",Q.back=s,As("menu panel");let e=(r,o,l)=>`<span class="seg">${o.map(([a,c])=>`<button data-a="${r}" data-v="${a}" class="${String(l)===String(a)?"on":""}">${c}</button>`).join("")}</span>`,t=(r,o)=>`<div class="row"><span>${r}</span>${o}</div>`,n=()=>Ad(s),i=[[!0,Te("on")],[!1,Te("off")]];br(`<div class="panel_"><h3>${Te("settings")}</h3>${t(Te("graphics"),e("q",Te("q").map((r,o)=>[o,r]),Pe.q))}${t(Te("auto"),e("auto",i,Pe.auto))}${t(Te("volume"),`<input type="range" id="sv" min="0" max="1" step=".05" value="${Pe.vol}" aria-label="${Te("volume")}">`)}${t(Te("fov"),`<input type="range" id="sf" min="50" max="90" step="1" value="${Pe.fov}" aria-label="${Te("fov")}">`)}${t(Te("shake"),e("shake",i,Pe.shake))}${t(Te("labels"),e("labels",i,Pe.labels))}${t(Te("lang"),e("lang",[["en","English"],["zh","\u4E2D\u6587"]],Pe.lang))}<button class="back" data-a="b">${Te("back")}</button></div>`,{b:s,q:r=>{+r!==Pe.q&&(Pe.q=+r,es(),location.reload())},auto:r=>{Pe.auto=r==="true",Pe.auto||(Q.scale=1,Yo()),es(),n()},shake:r=>{Pe.shake=r==="true",es(),n()},labels:r=>{Pe.labels=r==="true",es(),n()},lang:r=>{Pe.lang=r,document.documentElement.lang=r,es(),n()}}),kt("#sv").oninput=r=>{Pe.vol=+r.target.value,Kn.set(Pe.vol),es()},kt("#sf").oninput=r=>{Pe.fov=+r.target.value,es()}}function FM(s){Q.mode="panel",Q.back=s,As("menu panel"),Oo.forEach(t=>{if(!t.km){let n=Rn.route(t.p.map(r=>Gh(...r))),i=0;for(let r=1;r<n.length;r++)i+=Math.hypot(n[r][0]-n[r-1][0],n[r][2]-n[r-1][2]);t.path=n,t.km=i/1e3}});let e=Wo.get("best",{});br(`<div class="panel_"><h3>${Te("routes")}</h3><div class="rt">${Oo.map((t,n)=>`<button data-a="go" data-v="${n}"><b>${Sa(t)}</b><span>${Sa(t.d)}</span><em>${t.km.toFixed(1)} km${e[xd(t)]?`<br>${Te("best")} ${Nh(e[xd(t)])}`:""}</em></button>`).join("")}</div><button class="back" data-a="b">${Te("back")}</button></div>`,{b:s,go:t=>hi(()=>{Jo(Oo[t]),Ko()})})}var D0,U0;function Ed(s,e){let t=kt("#hint");t.innerHTML=s,t.classList.add("on"),clearTimeout(D0),D0=setTimeout(()=>t.classList.remove("on"),e*1e3)}function Y0(s,e=1.6){let t=kt("#toast");t.textContent=s,t.classList.add("on"),clearTimeout(U0),U0=setTimeout(()=>t.classList.remove("on"),e*1e3)}var Tt=null,yr=new Wt;{let s=new sn({transparent:!0,depthWrite:!1,side:lt,blending:lo,uniforms:{uTime:Be.uTime},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform float uTime;void main(){float a=pow(1.-u.y,2.2)*(.75+.25*sin(u.x*80.+uTime*2.));gl_FragColor=vec4(vec3(1.,.55,.18)*a*1.1,1.);}"});yr.add(new tt(new Ke(6,6,7,48,1,!0).translate(0,3.5,0),s)),yr.children[0].layers.set(1),yr.visible=!1,Dt.add(yr)}function Jo(s){s.path||(s.path=Rn.route(s.p.map(o=>Gh(...o))));let e=s.path,t=[],n=0;for(let o=1;o<e.length;o++)n+=Math.hypot(e[o][0]-e[o-1][0],e[o][2]-e[o-1][2]),n>330&&o<e.length-3&&(t.push(e[o]),n=0);t.push(e[e.length-1]),Tt={r:s,path:e,cp:t,i:0,t:0,on:!1};let i=1;for(;i<e.length-1&&Math.hypot(e[i][0]-e[0][0],e[i][2]-e[0][2])<6;)i++;let r=Math.atan2(e[i][0]-e[0][0],e[i][2]-e[0][2]);Vh(Zt(e[0][0],e[i][0],.5),Zt(e[0][2],e[i][2],.5),r),ae.yaw=r,$0(),Y0(Sa(s),2.6)}function $0(){let s=Tt.cp[Tt.i];yr.visible=!0,yr.position.set(s[0],s[1],s[2])}function Rd(){Tt=null,yr.visible=!1,kt("#timer").innerHTML=""}function OM(s){if(!Tt)return;!Tt.on&&ae.v>.5&&(Tt.on=!0),Tt.on&&(Tt.t+=s);let e=Tt.cp[Tt.i],t=Math.hypot(e[0]-ae.x,e[2]-ae.z);if(kt("#timer").innerHTML=`${Nh(Tt.t)}<small>${Tt.i+1} / ${Tt.cp.length} \xB7 ${t>950?(t/1e3).toFixed(1)+" km":Math.round(t/10)*10+" m"}</small>`,t<11)if(Tt.i++,Tt.i>=Tt.cp.length){Kn.ev("done");let n=Wo.get("best",{}),i=Tt.t,r=Tt.r,o=xd(r),l=!n[o]||i<n[o];l&&(n[o]=i,Wo.set("best",n));let a=n[o];Rd(),Q.mode="panel",Q.back=Li,As("menu panel"),br(`<div class="home"><h3 style="font-size:46px">${Te("done")}</h3><p style="font-size:30px;margin:8px 0 22px;font-variant-numeric:tabular-nums">${Nh(i)} <span style="font-size:19px;opacity:.85">${l?Te("newBest"):Te("best")+" "+Nh(a)}</span></p><nav><button class="go" data-a="a">${Te("again")}</button><button data-a="f">${Te("free")}</button><button data-a="q">${Te("quit")}</button></nav></div>`,{a:()=>{Li(),hi(()=>Jo(r))},f:Li,q:()=>hi(()=>{Zo(Pe.place),Ci()})})}else Kn.ev("gate"),$0()}function Cd(s){let e=Q.mode;Q.mode="map",As("panel menu");let t=()=>s==="play"?Li():Ci();Q.back=t,br(`<canvas id="big"></canvas><div class="mtop"><b>${Te("mapHint")}</b><button data-a="b">${Te("back")}</button></div><div class="cred">${Te("credit")}</div>`,{b:t});let n=kt("#big"),i=n.getContext("2d"),r=Math.min(2,devicePixelRatio||1),o=n.width=innerWidth*r,l=n.height=innerHeight*r,a=Math.max(l/ya.height,.62*r),c=(ae.x-at.x0)/3,h=(ae.z+at.y1)/3,f=()=>{i.fillStyle="#1a1d22",i.fillRect(0,0,o,l),i.imageSmoothingQuality="high",i.drawImage(ya,o/2-c*a,l/2-h*a,ya.width*a,ya.height*a);let x=g=>o/2+((g-at.x0)/3-c)*a,m=g=>l/2+((g+at.y1)/3-h)*a;Tt&&(i.strokeStyle="#ffa647",i.lineWidth=4*r,i.lineJoin="round",i.beginPath(),Tt.path.forEach((g,v)=>v?i.lineTo(x(g[0]),m(g[2])):i.moveTo(x(g[0]),m(g[2]))),i.stroke()),i.font=`600 ${15*r}px UI,"PingFang SC","Microsoft YaHei",sans-serif`;for(let g of Fo){let[v,_]=Gh(...g.p);i.fillStyle="#ffc27a",i.beginPath(),i.arc(x(v),m(_),4.5*r,0,7),i.fill(),i.lineWidth=4*r,i.strokeStyle="rgba(16,14,12,.85)",i.strokeText(Sa(g),x(v)+9*r,m(_)+5*r),i.fillStyle="#fff6e6",i.fillText(Sa(g),x(v)+9*r,m(_)+5*r)}i.save(),i.translate(x(ae.x),m(ae.z)),i.rotate(Math.PI-ae.yaw),i.fillStyle="#ff5a2c",i.strokeStyle="#fff",i.lineWidth=2*r,i.beginPath(),i.moveTo(0,-12*r),i.lineTo(8*r,9*r),i.lineTo(0,4*r),i.lineTo(-8*r,9*r),i.closePath(),i.fill(),i.stroke(),i.restore()};f();let u=null,d=0,p=new Map;n.onpointerdown=x=>{p.set(x.pointerId,[x.clientX,x.clientY]),u=[x.clientX,x.clientY],p.size===1&&(d=0),n.setPointerCapture(x.pointerId)},n.onpointermove=x=>{if(!p.has(x.pointerId))return;let m=p.get(x.pointerId),g=[x.clientX,x.clientY];if(p.size===2){let v=[...p.keys()].find(b=>b!==x.pointerId),_=p.get(v),M=Math.hypot(m[0]-_[0],m[1]-_[1]),w=Math.hypot(g[0]-_[0],g[1]-_[1]);a=Ce(a*w/(M||1),.2,7*r),d=99}else c-=(g[0]-m[0])*r/a,h-=(g[1]-m[1])*r/a,d+=Math.abs(g[0]-m[0])+Math.abs(g[1]-m[1]);p.set(x.pointerId,g),f()},n.onpointerup=x=>{if(p.delete(x.pointerId),d<6){let m=(x.clientX*r-o/2)/a+c,g=(x.clientY*r-l/2)/a+h;hi(()=>{Rd(),Vh(m*3+at.x0,g*3-at.y1),Ko()})}},n.onwheel=x=>{let m=Math.exp(-x.deltaY*.0013),g=(x.clientX*r-o/2)/a,v=(x.clientY*r-l/2)/a,_=Ce(a*m,.2,7*r);c+=g-g*a/_,h+=v-v*a/_,a=_,f()}}var BM=kt("#mini").getContext("2d");function zM(){let s=BM,e=360,t=3.1;s.save(),s.clearRect(0,0,e,e),s.beginPath(),s.arc(e/2,e/2,e/2,0,7),s.clip(),s.fillStyle="#1a1d22",s.fillRect(0,0,e,e),s.translate(e/2,e/2+40),s.rotate(ae.yaw-Math.PI),s.scale(t,t);let n=(ae.x-at.x0)/3,i=(ae.z+at.y1)/3,r=88;s.drawImage(ya,n-r,i-r,r*2,r*2,-r,-r,r*2,r*2),Tt&&(s.strokeStyle="#ffa647",s.lineWidth=2.6,s.lineJoin="round",s.beginPath(),Tt.path.forEach((o,l)=>{let a=(o[0]-ae.x)/3,c=(o[2]-ae.z)/3;l?s.lineTo(a,c):s.moveTo(a,c)}),s.stroke()),s.restore(),s.save(),s.translate(e/2,e/2+40),s.fillStyle="#ff5a2c",s.strokeStyle="#fff",s.lineWidth=3,s.beginPath(),s.moveTo(0,-17),s.lineTo(11,12),s.lineTo(0,6),s.lineTo(-11,12),s.closePath(),s.fill(),s.stroke(),s.restore()}var fd=0,F0="";function kM(s){if(fd-=s,fd>0)return;fd=.35;let e=kt("#street");if(!Pe.labels){e.style.opacity=0;return}let t=Rn.nearest(ae.x,ae.z,a=>Rn.names[a.nm][0],1,ae.y),n=t&&t.d<22?Rn.names[t.w.nm]:null;n&&n[0]!==F0&&(F0=n[0],e.children[0].textContent=n[0],e.children[1].textContent=n[1]),e.style.opacity=n?1:0;let i=Math.abs(ae.v)<1.6,r=i?Ss.here(ae.x,ae.z,n?.[0]||""):{},o=Pe.lang==="zh",l=[];r.shop&&l.push(o?r.shop.zh:r.shop.en||r.shop.zh),r.num&&n&&l.push(o?`${n[0]}${r.num}\u53F7`:`No. ${r.num}, ${n[1]||n[0]}`),kt("#addr").innerHTML="",l.forEach(a=>{let c=document.createElement("div");c.textContent=a,kt("#addr").append(c)}),kt("#addr").style.opacity=l.length?1:0}var dd=new k,Ih=new k,Ei=new k,zo=new k,ko=0,va=4;function GM(s){let e=ae,t=Q.camSnap;Q.camSnap=!1;let n=Q.mode!=="play"&&Q.mode!=="pause"&&!Q.ride,i=Pe.fov;if(n||Q.mode==="menu"){let o=e.yaw+Math.PI-.38+Math.sin(Q.time*.07)*.14;Ei.set(e.x+Math.sin(o)*4.3,e.y+1.35,e.z+Math.cos(o)*4.3);let l=At.aspect,a=l>1.1?1.5:0;zo.set(e.x+Math.sin(e.yaw)*2+Math.cos(o)*a,e.y+1.45+(l<1?-1.1:0),e.z+Math.cos(e.yaw)*2-Math.sin(o)*a),ko=e.yaw,i=50}else{Q.time-Q.lastLook>2.2&&!ws&&e.v>1.2&&(Q.orbit=vt(Q.orbit,0,2.4,s),Q.orbitP=vt(Q.orbitP,0,2.4,s)),ko=t?e.yaw:pt(ko+pt(e.yaw-ko)*(1-Math.exp(-s*(2.6+Math.min(e.v,12)*.28))));let o=Ce(e.v/15,0,1);if(Q.camMode===3&&e.mode==="ride"){let l=e.yaw+Q.orbit,a=1.6;Hs.B.head.getWorldPosition(Ei),Ei.y+=.13,Ei.x+=Math.sin(e.yaw)*.05,Ei.z+=Math.cos(e.yaw)*.05,zo.set(Ei.x+Math.sin(l)*6,Ei.y-1.75-Q.orbitP*6+e.pitch*4,Ei.z+Math.cos(l)*6),i+=14}else{let[l,a,c]=[[3.9,1.72,1.32],[2.5,1.55,1.38],[7.2,3.3,1.2]][Q.camMode],h=ko+Math.PI+Q.orbit,f=l+o*.55,u=f*k0(e.x,e.z,e.x+Math.sin(h)*(f+.4),e.z+Math.cos(h)*(f+.4));u=Math.max(.9,Math.min(f,u-.25)),e.y>3&&(u=f),va=t||u<va?u:vt(va,u,3,s);let d=Q.orbitP;Ei.set(e.x+Math.sin(h)*va*Math.cos(d),e.y+a+Math.sin(d)*va,e.z+Math.cos(h)*va*Math.cos(d));let p=2.6+o*3;zo.set(e.x+Math.sin(h+Math.PI)*p,e.y+c+.02*p-d*.5,e.z+Math.cos(h+Math.PI)*p),i+=o*o*13+(e.sprint?3:0)}}let r=Q.camMode===3&&!n&&e.mode==="ride"?1:1-Math.exp(-s*(n?3:16));if(t?(dd.copy(Ei),Ih.copy(zo)):(dd.lerp(Ei,r),Ih.lerp(zo,r)),At.position.copy(dd),Pe.shake&&!n){let o=Q.shake*.1+Ce(e.v/18,0,1)**2*.006+e.bump*.1;At.position.x+=(Math.sin(Q.time*47)+Math.sin(Q.time*31))*.5*o,At.position.y+=Math.sin(Q.time*53)*o}Q.shake=vt(Q.shake,0,5,s),At.up.set(0,1,0),Q.free&&(At.position.set(...Q.free[0]),Ih.set(...Q.free[1])),At.lookAt(Ih),n||At.rotateZ(-e.lean*(Q.camMode===3?.35:.1)),Q.fov=t?i:vt(Q.fov,i,4,s),Math.abs(At.fov-Q.fov)>.01&&(At.fov=Q.fov,At.updateProjectionMatrix()),At.updateMatrixWorld()}function VM(s){if(Be.uNight.value<.5)return;let e=Ts.lamps,t=Be.uLocal.value.x,n=Be.uLocal.value.y;for(let o=0;o<e.length;o+=4){let l=e[o+3];e[o+1]>1.5||s(e[o]+Math.sin(l)*2.4,e[o+2]+Math.cos(l)*2.4,14.5,0,3.3,2.2,1.22,0)}let i=Math.floor(ae.x/80),r=Math.floor(ae.z/80);for(let o=-2;o<=2;o++)for(let l=-2;l<=2;l++){let a=Lh.get(i+o+"_"+(r+l));if(a)for(let c of a){let h=kh.shops,u=h[c+5]*37%100/100,d=u<.55?[1.5,.92,.5]:u<.75?[1.1,1.15,1.2]:u<.85?[1.5,.28,.34]:u<.93?[.3,.75,1.4]:[.35,1.3,.75],p=1.15;s(h[c],h[c+1],h[c+4],Math.atan2(h[c+2],h[c+3]),d[0]*p,d[1]*p,d[2]*p,1)}}for(let o of ts.lights){let l=Math.sin(o.yaw),a=Math.cos(o.yaw);s(o.x+l*o.hl,o.z+a*o.hl,0,o.yaw,2.6,2.4,2.1,2);let c=o.brk?1.5:.5;s(o.x-l*(o.hl+.8),o.z-a*(o.hl+.8),3.4,0,c,c*.05,c*.03,0)}for(let o of Ii.lights||[])o.type==="ebike"&&s(o.x+Math.sin(o.yaw)*.8,o.z+Math.cos(o.yaw)*.8,0,o.yaw,1.5,1.45,1.3,2);for(let o of Mr.on||[])if(!o.dim&&o.ty!=="pole"){let l=Math.sin(o.yaw),a=Math.cos(o.yaw);if(o.ty==="panel")o.led&&s(o.x+l*5,o.z+a*5,6+o.W,0,1.5,1.35,1.5,0);else for(let c of[1.3,-1.3])s(o.x+l*c,o.z+a*c,4.2,0,1.3,1.25,1.2,0)}for(let o of ns.on||[]){let l=ns.lamp(o);l&&s(l[0],l[1],6.5,0,2.6,1.7,.9,0)}s(ae.x+Math.sin(ae.yaw)*.4,ae.z+Math.cos(ae.yaw)*.4,0,ae.yaw-ae.steer*.5,...Pe.veh==="ebike"?[3.4,3.3,3]:[1.7,1.6,1.4],2)}var yd=0,Dh=16,Go=0,Ws=0,Vo=!1,ba=new k,O0=new k;function _d(s){Q.time+=s,Be.uTime.value=Q.time,Q.mode!=="pause"&&Xo.update(s,Q.time,At,innerHeight),DM(s);let e=Q.mode==="play";if(e){let r=s;for(;r>0;){let o=Math.min(r,.011111111111111112);ae.step(o,Ri),r-=o}OM(s)}else Q.mode==="menu"&&(ae.v=0);Hs.pose(s,{b:ae,x:ae.x,y:ae.y,z:ae.z,yaw:ae.yaw,v:e?ae.v:0,lean:ae.lean,steer:ae.steer,pitch:ae.pitch,pedal:e&&Ri.pedal>.05&&ae.mode==="ride"&&!ae.air,sprint:ae.sprint,air:ae.air,hop:ae.hop,bump:ae.bump,tuck:ae.tuck,look:Q.mode==="menu"?.25*Math.sin(Q.time*.3):Ce(Q.orbit,-1,1)*.3}),Hs.root.visible=!0,Q.mode!=="pause"&&(ts.bikes=Ii.list,ts.update(s,ae,At.position,Q.time),Ii.cars=ts.cars,Ii.update(s,ae,At.position,Q.time,Be.uWet.value>.5),ns.update(s,ae,Be.uWet.value>.5),Mr.update(s,ae,ns.todo.length),Mr.draw(At.position,Ts.lamps),Pi.update(s,ae,At.position,Q.time),Pi.trees=Fh.trees,Fh.update(s,an,ae,At.position,Q.time,Pi.piles)),GM(s);let t=Hs.B.head;Q.camMode===3&&e&&ae.mode==="ride"?t.scale.setScalar(.001):t.scale.setScalar(1),Ws%6===0&&an.update(ae.x,ae.z),Ws%3===0&&Oh.update(ae.x,ae.z),At.getWorldDirection(ba),Ts.update(an,ae.x,ae.z,Math.atan2(ba.x,ba.z),Ma),Ho.update(s,ae),Ss.update(s,ae),(e||Q.mode==="menu")&&(Ws%3===0&&e&&(zM(),kt("#spd b").textContent=Math.round(Math.abs(ae.v)*3.6),kt("#spd u").style.width=ae.stam*100+"%"),e&&(kM(s),Q.idle=Math.abs(ae.v)<.1&&ae.mode==="ride"?(Q.idle||0)+s:0,Q.idle>9&&!Q.fhint&&!Aa&&(Q.fhint=1,Ed(`<kbd>F</kbd> ${Te("walk")}`,6))));let n=1e9,i=0;for(let r of ts.cars){let o=Math.hypot(r.x-ae.x,r.z-ae.z);o<n&&(n=o,i=r.v)}Kn.update(s,{v:ae.v,air:ae.air,kind:ae.kind,pedal:Ri.pedal>.05||ae.mode!=="ride"||Pe.veh==="ebike",motor:Pe.veh==="ebike"&&ae.mode==="ride"?.35+.65*(Ri.pedal>.05?1:0):0,live:e,wet:Be.uWet.value>.5,gale:Be.uWind.value.z*(Be.uWind.value.w?1:.3),near:n,nearV:i}),Q.fade=vt(Q.fade,Q.fadeT??1,9,s)}function Md(){zt.info.reset(),Uh.dome.position.set(0,0,0),z0.render(zt,ae.x,ae.z,VM);let s=Be.uWet.value>.5;if(s)Vo=!0;else if(Ws%20===0||Q.force){Vo=!1;for(let e of an.tiles.values())e.raw&&e.wt===void 0&&(e.wt=!e.raw.K.length||e.meshes[0].geometry.attributes.kind.array.includes(7));if(!s){for(let e of an.tiles.values())if(e.wt&&an.dist(e.i,e.j,At.position.x,At.position.z)<260){Vo=!0;break}}}Bh.sunI>0&&(O0.set(ae.x,ae.y,ae.z),ba.y=0,ba.normalize(),bd.update(O0,ba,Be.uSun.value,Q.force>0)),Q.force>0&&Q.force--,zt.shadowMap.autoUpdate=!1,Be.uRefl.value.x=Vo?1:0,Vo&&zh.render(zt,Dt,At,s?0:-2.4),zt.shadowMap.autoUpdate=!0,zt.setRenderTarget(qo.main),zt.setClearColor(0,1),zt.clear(),zt.render(Dt,At),Q.info=[zt.info.render.calls,zt.info.render.triangles],qo.run(At,{exposure:Bh.exposure,t:Q.time,speed:Q.mode==="play"?ji(9,18,ae.v)*.8:0,fade:Q.fade}),zt.setRenderTarget(null)}var Cn={gl:zt.getContext(),ms:8,q:null};Cn.ext=Cn.gl.getExtension("EXT_disjoint_timer_query_webgl2");function HM(s){let{gl:e,ext:t}=Cn;if(!t)return s();if(Cn.q)return e.getQueryParameter(Cn.q,e.QUERY_RESULT_AVAILABLE)&&(e.getParameter(t.GPU_DISJOINT_EXT)||(Cn.ms=Zt(Cn.ms,e.getQueryParameter(Cn.q,e.QUERY_RESULT)/1e6,.15)),e.deleteQuery(Cn.q),Cn.q=null),s();let n=e.createQuery();e.beginQuery(t.TIME_ELAPSED_EXT,n),s(),e.endQuery(t.TIME_ELAPSED_EXT),Cn.q=n}function Z0(){requestAnimationFrame(Z0);let s=performance.now(),e=s-yd;yd=s,Ws++;let t=Math.min(e/1e3,.05);_d(t),HM(Md),e<200&&(Dh=Zt(Dh,e,.04));let n=Cn.ext?Cn.ms:Dh;Pe.auto&&Ws%60===0&&!document.hidden&&(n>(Cn.ext?15:24)&&Q.scale>.55?++Go>1&&(Q.scale=Math.max(.55,Q.scale-.1),Yo(),Go=0):n<(Cn.ext?9.5:17.5)&&Q.scale<1?--Go<-4&&(Q.scale=Math.min(1,Q.scale+.1),Yo(),Go=0):Go=0)}window.__game={get S(){return{st:Q,bike:ae,roadSigns:Ho,shops:Ss,traffic:ts,peds:Pi,cyc:Ii,stalls:ns,ads:Mr,wx:Xo,leaves:Fh,relief:Oh,ground:an,graph:Rn,props:Ts,decks:Ma,scene:Dt,cam:At,rider:Hs,renderer:zt,post:qo,G:Be,opt:Pe,mirror:zh,get fps(){return 1e3/Dh},gpu:Cn}},tick:_d,render:Md,setMode:$o,goPlace:Zo,putAt:Vh,settle:wd,inp:Ri,setVeh:Hh,swap:Sd,play:Ko,home:Ci,trip:hi,startRoute:s=>Jo(Oo[s]),route:()=>Tt&&Tt.path,step(s=1,e=1/30){for(let t=0;t<s;t++)Ws++,_d(e);Md()},view(s,e,t=!0){let n=ae,i=r=>{let o=Math.sin(n.yaw),l=Math.cos(n.yaw);return t?[n.x+r[2]*o+r[0]*l,n.y+r[1],n.z+r[2]*l-r[0]*o]:r};Q.free=s?[i(s),i(e)]:null},frameInc(){Ws++}};PM().catch(s=>{console.error(s),kt("#lm").textContent=String(s.message||s)});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
