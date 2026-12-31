var Sp=0,wu=1,wp=2;var rr=1,Tp=2,ea=3,Vi=0,vn=1,mt=2,ar=0,ta=1,lo=2,Tu=3,Au=4,Jl=5;var or=100,Ap=101,Ep=102,Rp=103,Cp=104,Pp=200,co=201,Ip=202,Lp=203,Eu=204,Ru=205,Np=206,Dp=207,Up=208,Fp=209,Op=210,Bp=211,zp=212,kp=213,Gp=214,Rl=0,Cl=1,Pl=2,Or=3,Il=4,Ll=5,Nl=6,Dl=7,Cu=0,Vp=1,Hp=2,ii=0,Pu=1,Iu=2,Lu=3,Nu=4,Du=5,Uu=6,Fu=7,fu="attached",Wp="detached",Ou=300,xs=301,Fs=302,lr=303,ho=304,vi=1e3,Dn=1001,Br=1002,Nt=1003,na=1004;var uo=1005;var Ct=1006,jl=1007;var ln=1008;var Gn=1009,Bu=1010,zu=1011,ia=1012,Ql=1013,$n=1014,pn=1015,en=1016,ec=1017,tc=1018,cr=1020,ku=35902,Gu=35899,Vu=1021,Hu=1022,sn=1023,Oi=1026,Hi=1027,nc=1028,ic=1029,Os=1030,sc=1031;var rc=1033,fo=33776,po=33777,mo=33778,go=33779,ac=35840,oc=35841,lc=35842,cc=35843,hc=36196,uc=37492,fc=37496,dc=37488,pc=37489,xo=37490,mc=37491,gc=37808,xc=37809,vc=37810,yc=37811,_c=37812,Mc=37813,bc=37814,Sc=37815,wc=37816,Tc=37817,Ac=37818,Ec=37819,Rc=37820,Cc=37821,Pc=36492,Ic=36494,Lc=36495,Nc=36283,Dc=36284,vo=36285,Uc=36286;var js=2300,Qs=2301,Al=2302,du=2303,pu=2400,mu=2401,gu=2402,qp=2500;var Wu=0,yo=1,sa=2,Xp=3200;var Fc=0,Yp=1,si="",Mt="srgb",Un="srgb-linear",za="linear",bt="srgb";var El=7680;var $p=519,Zp=512,Kp=513,Jp=514,qu=515,jp=516,Qp=517,Xu=518,Yu=519,$u=35044,Wi=35048;var Zu="300 es",Qn=2e3,zr=2001;function Z0(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}var K0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(K0.Float16Array=Float16Array);function J0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function kr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function em(){let s=kr("canvas");return s.style.display="block",s}var Dd={},Gr=null;function ka(...s){let e="THREE."+s.shift();Gr?Gr("log",e,...s):console.log(e,...s)}function tm(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function De(...s){s=tm(s);let e="THREE."+s.shift();if(Gr)Gr("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Ye(...s){s=tm(s);let e="THREE."+s.shift();if(Gr)Gr("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function ei(...s){let e=s.join(" ");e in Dd||(Dd[e]=!0,De(...s))}function nm(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var im={[Rl]:Rl,[Pl]:Nl,[Il]:Il,[Or]:Ll,[Cl]:Cl,[Nl]:Pl,[Dl]:Dl,[Ll]:Or},Bi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ud=1234567,Oa=Math.PI/180,er=180/Math.PI;function qi(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mn[s&255]+Mn[s>>8&255]+Mn[s>>16&255]+Mn[s>>24&255]+"-"+Mn[e&255]+Mn[e>>8&255]+"-"+Mn[e>>16&15|64]+Mn[e>>24&255]+"-"+Mn[t&63|128]+Mn[t>>8&255]+"-"+Mn[t>>16&255]+Mn[t>>24&255]+Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]).toLowerCase()}function ct(s,e,t){return Math.max(e,Math.min(t,s))}function Ku(s,e){return(s%e+e)%e}function j0(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Q0(s,e,t){return s!==e?(t-s)/(e-s):0}function Ba(s,e,t){return(1-t)*s+t*e}function eg(s,e,t,n){return Ba(s,e,1-Math.exp(-t*n))}function tg(s,e=1){return e-Math.abs(Ku(s,e*2)-e)}function ng(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function ig(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function sg(s,e){return s+Math.floor(Math.random()*(e-s+1))}function rg(s,e){return s+Math.random()*(e-s)}function ag(s){return s*(.5-Math.random())}function og(s){s!==void 0&&(Ud=s);let e=Ud+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function lg(s){return s*Oa}function cg(s){return s*er}function hg(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function ug(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function _o(s){return Math.pow(2,Math.floor(Math.log2(s)))}function fg(s,e,t,n,i){let r=Math.cos,o=Math.sin,c=r(t/2),a=o(t/2),l=r((e+n)/2),h=o((e+n)/2),f=r((e-n)/2),u=o((e-n)/2),d=r((n-e)/2),m=o((n-e)/2);switch(i){case"XYX":s.set(c*h,a*f,a*u,c*l);break;case"YZY":s.set(a*u,c*h,a*f,c*l);break;case"ZXZ":s.set(a*f,a*u,c*h,c*l);break;case"XZX":s.set(c*h,a*m,a*d,c*l);break;case"YXY":s.set(a*d,c*h,a*m,c*l);break;case"ZYZ":s.set(a*m,a*d,c*h,c*l);break;default:De("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Oc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ju(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=Oc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function ju(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=Oc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var Bc={DEG2RAD:Oa,RAD2DEG:er,generateUUID:qi,clamp:ct,euclideanModulo:Ku,mapLinear:j0,inverseLerp:Q0,lerp:Ba,damp:eg,pingpong:tg,smoothstep:ng,smootherstep:ig,randInt:sg,randFloat:rg,randFloatSpread:ag,seededRandom:og,degToRad:lg,radToDeg:cg,isPowerOfTwo:hg,ceilPowerOfTwo:ug,floorPowerOfTwo:_o,setQuaternionFromProperEuler:fg,normalize:ju,denormalize:Ju},ze=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ht=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,c){let a=n[i+0],l=n[i+1],h=n[i+2],f=n[i+3],u=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(f!==x||a!==u||l!==d||h!==m){let p=a*u+l*d+h*m+f*x;p<0&&(u=-u,d=-d,m=-m,x=-x,p=-p);let g=1-c;if(p<.9995){let v=Math.acos(p),_=Math.sin(v);g=Math.sin(g*v)/_,c=Math.sin(c*v)/_,a=a*g+u*c,l=l*g+d*c,h=h*g+m*c,f=f*g+x*c}else{a=a*g+u*c,l=l*g+d*c,h=h*g+m*c,f=f*g+x*c;let v=1/Math.sqrt(a*a+l*l+h*h+f*f);a*=v,l*=v,h*=v,f*=v}}e[t]=a,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,i,r,o){let c=n[i],a=n[i+1],l=n[i+2],h=n[i+3],f=r[o],u=r[o+1],d=r[o+2],m=r[o+3];return e[t]=c*m+h*f+a*d-l*u,e[t+1]=a*m+h*u+l*f-c*d,e[t+2]=l*m+h*d+c*u-a*f,e[t+3]=h*m-c*f-a*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,c=Math.cos,a=Math.sin,l=c(n/2),h=c(i/2),f=c(r/2),u=a(n/2),d=a(i/2),m=a(r/2);switch(o){case"XYZ":this._x=u*h*f+l*d*m,this._y=l*d*f-u*h*m,this._z=l*h*m+u*d*f,this._w=l*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+l*d*m,this._y=l*d*f-u*h*m,this._z=l*h*m-u*d*f,this._w=l*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-l*d*m,this._y=l*d*f+u*h*m,this._z=l*h*m+u*d*f,this._w=l*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-l*d*m,this._y=l*d*f+u*h*m,this._z=l*h*m-u*d*f,this._w=l*h*f+u*d*m;break;case"YZX":this._x=u*h*f+l*d*m,this._y=l*d*f+u*h*m,this._z=l*h*m-u*d*f,this._w=l*h*f-u*d*m;break;case"XZY":this._x=u*h*f-l*d*m,this._y=l*d*f-u*h*m,this._z=l*h*m+u*d*f,this._w=l*h*f+u*d*m;break;default:De("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],c=t[5],a=t[9],l=t[2],h=t[6],f=t[10],u=n+c+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-a)*d,this._y=(r-l)*d,this._z=(o-i)*d}else if(n>c&&n>f){let d=2*Math.sqrt(1+n-c-f);this._w=(h-a)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+l)/d}else if(c>f){let d=2*Math.sqrt(1+c-n-f);this._w=(r-l)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(a+h)/d}else{let d=2*Math.sqrt(1+f-n-c);this._w=(o-i)/d,this._x=(r+l)/d,this._y=(a+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,c=t._x,a=t._y,l=t._z,h=t._w;return this._x=n*h+o*c+i*l-r*a,this._y=i*h+o*a+r*c-n*l,this._z=r*h+o*l+n*a-i*c,this._w=o*h-n*c-i*a-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,c=this.dot(e);c<0&&(n=-n,i=-i,r=-r,o=-o,c=-c);let a=1-t;if(c<.9995){let l=Math.acos(c),h=Math.sin(l);a=Math.sin(a*l)/h,t=Math.sin(t*l)/h,this._x=this._x*a+n*t,this._y=this._y*a+i*t,this._z=this._z*a+r*t,this._w=this._w*a+o*t,this._onChangeCallback()}else this._x=this._x*a+n*t,this._y=this._y*a+i*t,this._z=this._z*a+r*t,this._w=this._w*a+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,c=e.z,a=e.w,l=2*(o*i-c*n),h=2*(c*t-r*i),f=2*(r*n-o*t);return this.x=t+a*l+o*f-c*h,this.y=n+a*h+c*l-r*f,this.z=i+a*f+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,c=t.y,a=t.z;return this.x=i*a-r*c,this.y=r*o-n*a,this.z=n*c-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return kh.copy(this).projectOnVector(e),this.sub(kh)}reflect(e){return this.sub(kh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},kh=new G,Fd=new ht,Je=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,o,c,a,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,c,a,l)}set(e,t,n,i,r,o,c,a,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=c,h[3]=t,h[4]=r,h[5]=a,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],c=n[3],a=n[6],l=n[1],h=n[4],f=n[7],u=n[2],d=n[5],m=n[8],x=i[0],p=i[3],g=i[6],v=i[1],_=i[4],M=i[7],S=i[2],b=i[5],y=i[8];return r[0]=o*x+c*v+a*S,r[3]=o*p+c*_+a*b,r[6]=o*g+c*M+a*y,r[1]=l*x+h*v+f*S,r[4]=l*p+h*_+f*b,r[7]=l*g+h*M+f*y,r[2]=u*x+d*v+m*S,r[5]=u*p+d*_+m*b,r[8]=u*g+d*M+m*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],c=e[5],a=e[6],l=e[7],h=e[8];return t*o*h-t*c*l-n*r*h+n*c*a+i*r*l-i*o*a}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],c=e[5],a=e[6],l=e[7],h=e[8],f=h*o-c*l,u=c*a-h*r,d=l*r-o*a,m=t*f+n*u+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=f*x,e[1]=(i*l-h*n)*x,e[2]=(c*n-i*o)*x,e[3]=u*x,e[4]=(h*t-i*a)*x,e[5]=(i*r-c*t)*x,e[6]=d*x,e[7]=(n*a-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,c){let a=Math.cos(r),l=Math.sin(r);return this.set(n*a,n*l,-n*(a*o+l*c)+o+e,-i*l,i*a,-i*(-l*o+a*c)+c+t,0,0,1),this}scale(e,t){return ei("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Gh.makeScale(e,t)),this}rotate(e){return ei("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Gh.makeRotation(-e)),this}translate(e,t){return ei("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Gh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Gh=new Je,Od=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bd=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function dg(){let s={enabled:!0,workingColorSpace:Un,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===bt&&(i.r=hs(i.r),i.g=hs(i.g),i.b=hs(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===bt&&(i.r=Fr(i.r),i.g=Fr(i.g),i.b=Fr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===si?za:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Un]:{primaries:e,whitePoint:n,transfer:za,toXYZ:Od,fromXYZ:Bd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Mt},outputColorSpaceConfig:{drawingBufferColorSpace:Mt}},[Mt]:{primaries:e,whitePoint:n,transfer:bt,toXYZ:Od,fromXYZ:Bd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Mt}}}),s}var lt=dg();function hs(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Fr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var br,Ul=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{br===void 0&&(br=kr("canvas")),br.width=e.width,br.height=e.height;let i=br.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=br}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=kr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=hs(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(hs(t[n]/255)*255):t[n]=hs(t[n]);return{data:t,width:e.width,height:e.height}}else return De("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},pg=0,Vr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:pg++}),this.uuid=qi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,c=i.length;o<c;o++)i[o].isDataTexture?r.push(Vh(i[o].image)):r.push(Vh(i[o]))}else r=Vh(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Vh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ul.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(De("Texture: Unable to serialize Texture."),{})}var mg=0,Hh=new G,Qt=class s extends Bi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Dn,i=Dn,r=Ct,o=ln,c=sn,a=Gn,l=s.DEFAULT_ANISOTROPY,h=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=qi(),this.name="",this.source=new Vr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=c,this.internalFormat=null,this.type=a,this.offset=new ze(0,0),this.repeat=new ze(1,1),this.center=new ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Hh).x}get height(){return this.source.getSize(Hh).y}get depth(){return this.source.getSize(Hh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){De(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){De(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ou)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vi:e.x=e.x-Math.floor(e.x);break;case Dn:e.x=e.x<0?0:1;break;case Br:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vi:e.y=e.y-Math.floor(e.y);break;case Dn:e.y=e.y<0?0:1;break;case Br:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=Ou;Qt.DEFAULT_ANISOTROPY=1;var pt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ct(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,a=e.elements,l=a[0],h=a[4],f=a[8],u=a[1],d=a[5],m=a[9],x=a[2],p=a[6],g=a[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(m+p)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,M=(d+1)/2,S=(g+1)/2,b=(h+u)/4,y=(f+x)/4,T=(m+p)/4;return _>M&&_>S?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=b/n,r=y/n):M>S?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=b/i,r=T/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=y/r,i=T/r),this.set(n,i,r,t),this}let v=Math.sqrt((p-m)*(p-m)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(p-m)/v,this.y=(f-x)/v,this.z=(u-h)/v,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Fl=class extends Bi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ct,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Qt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ct,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let c=this.textures[r],a=c.images?c.images[0]:c.image;a.width=e,a.height=t,a.depth=n,c.isData3DTexture!==!0&&(c.isArrayTexture=a.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Vr(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ht=class extends Fl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},tr=class extends Qt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ol=class extends Qt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ae=class s{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,o,c,a,l,h,f,u,d,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,c,a,l,h,f,u,d,m,x,p)}set(e,t,n,i,r,o,c,a,l,h,f,u,d,m,x,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=c,g[13]=a,g[2]=l,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Sr.setFromMatrixColumn(e,0).length(),r=1/Sr.setFromMatrixColumn(e,1).length(),o=1/Sr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),c=Math.sin(n),a=Math.cos(i),l=Math.sin(i),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=o*h,d=o*f,m=c*h,x=c*f;t[0]=a*h,t[4]=-a*f,t[8]=l,t[1]=d+m*l,t[5]=u-x*l,t[9]=-c*a,t[2]=x-u*l,t[6]=m+d*l,t[10]=o*a}else if(e.order==="YXZ"){let u=a*h,d=a*f,m=l*h,x=l*f;t[0]=u+x*c,t[4]=m*c-d,t[8]=o*l,t[1]=o*f,t[5]=o*h,t[9]=-c,t[2]=d*c-m,t[6]=x+u*c,t[10]=o*a}else if(e.order==="ZXY"){let u=a*h,d=a*f,m=l*h,x=l*f;t[0]=u-x*c,t[4]=-o*f,t[8]=m+d*c,t[1]=d+m*c,t[5]=o*h,t[9]=x-u*c,t[2]=-o*l,t[6]=c,t[10]=o*a}else if(e.order==="ZYX"){let u=o*h,d=o*f,m=c*h,x=c*f;t[0]=a*h,t[4]=m*l-d,t[8]=u*l+x,t[1]=a*f,t[5]=x*l+u,t[9]=d*l-m,t[2]=-l,t[6]=c*a,t[10]=o*a}else if(e.order==="YZX"){let u=o*a,d=o*l,m=c*a,x=c*l;t[0]=a*h,t[4]=x-u*f,t[8]=m*f+d,t[1]=f,t[5]=o*h,t[9]=-c*h,t[2]=-l*h,t[6]=d*f+m,t[10]=u-x*f}else if(e.order==="XZY"){let u=o*a,d=o*l,m=c*a,x=c*l;t[0]=a*h,t[4]=-f,t[8]=l*h,t[1]=u*f+x,t[5]=o*h,t[9]=d*f-m,t[2]=m*f-d,t[6]=c*h,t[10]=x*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gg,e,xg)}lookAt(e,t,n){let i=this.elements;return Wn.subVectors(e,t),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),Rs.crossVectors(n,Wn),Rs.lengthSq()===0&&(Math.abs(n.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),Rs.crossVectors(n,Wn)),Rs.normalize(),Ko.crossVectors(Wn,Rs),i[0]=Rs.x,i[4]=Ko.x,i[8]=Wn.x,i[1]=Rs.y,i[5]=Ko.y,i[9]=Wn.y,i[2]=Rs.z,i[6]=Ko.z,i[10]=Wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],c=n[4],a=n[8],l=n[12],h=n[1],f=n[5],u=n[9],d=n[13],m=n[2],x=n[6],p=n[10],g=n[14],v=n[3],_=n[7],M=n[11],S=n[15],b=i[0],y=i[4],T=i[8],D=i[12],E=i[1],U=i[5],O=i[9],w=i[13],C=i[2],N=i[6],R=i[10],A=i[14],P=i[3],F=i[7],B=i[11],V=i[15];return r[0]=o*b+c*E+a*C+l*P,r[4]=o*y+c*U+a*N+l*F,r[8]=o*T+c*O+a*R+l*B,r[12]=o*D+c*w+a*A+l*V,r[1]=h*b+f*E+u*C+d*P,r[5]=h*y+f*U+u*N+d*F,r[9]=h*T+f*O+u*R+d*B,r[13]=h*D+f*w+u*A+d*V,r[2]=m*b+x*E+p*C+g*P,r[6]=m*y+x*U+p*N+g*F,r[10]=m*T+x*O+p*R+g*B,r[14]=m*D+x*w+p*A+g*V,r[3]=v*b+_*E+M*C+S*P,r[7]=v*y+_*U+M*N+S*F,r[11]=v*T+_*O+M*R+S*B,r[15]=v*D+_*w+M*A+S*V,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],c=e[5],a=e[9],l=e[13],h=e[2],f=e[6],u=e[10],d=e[14],m=e[3],x=e[7],p=e[11],g=e[15],v=a*d-l*u,_=c*d-l*f,M=c*u-a*f,S=o*d-l*h,b=o*u-a*h,y=o*f-c*h;return t*(x*v-p*_+g*M)-n*(m*v-p*S+g*b)+i*(m*_-x*S+g*y)-r*(m*M-x*b+p*y)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],o=e[5],c=e[9],a=e[2],l=e[6],h=e[10];return t*(o*h-c*l)-n*(r*h-c*a)+i*(r*l-o*a)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],c=e[5],a=e[6],l=e[7],h=e[8],f=e[9],u=e[10],d=e[11],m=e[12],x=e[13],p=e[14],g=e[15],v=t*c-n*o,_=t*a-i*o,M=t*l-r*o,S=n*a-i*c,b=n*l-r*c,y=i*l-r*a,T=h*x-f*m,D=h*p-u*m,E=h*g-d*m,U=f*p-u*x,O=f*g-d*x,w=u*g-d*p,C=v*w-_*O+M*U+S*E-b*D+y*T;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/C;return e[0]=(c*w-a*O+l*U)*N,e[1]=(i*O-n*w-r*U)*N,e[2]=(x*y-p*b+g*S)*N,e[3]=(u*b-f*y-d*S)*N,e[4]=(a*E-o*w-l*D)*N,e[5]=(t*w-i*E+r*D)*N,e[6]=(p*M-m*y-g*_)*N,e[7]=(h*y-u*M+d*_)*N,e[8]=(o*O-c*E+l*T)*N,e[9]=(n*E-t*O-r*T)*N,e[10]=(m*b-x*M+g*v)*N,e[11]=(f*M-h*b-d*v)*N,e[12]=(c*D-o*U-a*T)*N,e[13]=(t*U-n*D+i*T)*N,e[14]=(x*_-m*S-p*v)*N,e[15]=(h*S-f*_+u*v)*N,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,c=e.y,a=e.z,l=r*o,h=r*c;return this.set(l*o+n,l*c-i*a,l*a+i*c,0,l*c+i*a,h*c+n,h*a-i*o,0,l*a-i*c,h*a+i*o,r*a*a+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,c=t._z,a=t._w,l=r+r,h=o+o,f=c+c,u=r*l,d=r*h,m=r*f,x=o*h,p=o*f,g=c*f,v=a*l,_=a*h,M=a*f,S=n.x,b=n.y,y=n.z;return i[0]=(1-(x+g))*S,i[1]=(d+M)*S,i[2]=(m-_)*S,i[3]=0,i[4]=(d-M)*b,i[5]=(1-(u+g))*b,i[6]=(p+v)*b,i[7]=0,i[8]=(m+_)*y,i[9]=(p-v)*y,i[10]=(1-(u+x))*y,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Sr.set(i[0],i[1],i[2]).length(),c=Sr.set(i[4],i[5],i[6]).length(),a=Sr.set(i[8],i[9],i[10]).length();r<0&&(o=-o),di.copy(this);let l=1/o,h=1/c,f=1/a;return di.elements[0]*=l,di.elements[1]*=l,di.elements[2]*=l,di.elements[4]*=h,di.elements[5]*=h,di.elements[6]*=h,di.elements[8]*=f,di.elements[9]*=f,di.elements[10]*=f,t.setFromRotationMatrix(di),n.x=o,n.y=c,n.z=a,this}makePerspective(e,t,n,i,r,o,c=Qn,a=!1){let l=this.elements,h=2*r/(t-e),f=2*r/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),m,x;if(a)m=r/(o-r),x=o*r/(o-r);else if(c===Qn)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(c===zr)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,c=Qn,a=!1){let l=this.elements,h=2/(t-e),f=2/(n-i),u=-(t+e)/(t-e),d=-(n+i)/(n-i),m,x;if(a)m=1/(o-r),x=o/(o-r);else if(c===Qn)m=-2/(o-r),x=-(o+r)/(o-r);else if(c===zr)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Sr=new G,di=new Ae,gg=new G(0,0,0),xg=new G(1,1,1),Rs=new G,Ko=new G,Wn=new G,zd=new Ae,kd=new ht,Fn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],c=i[8],a=i[1],l=i[5],h=i[9],f=i[2],u=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(ct(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(c,d),this._z=Math.atan2(a,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-ct(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(c,d));break;case"XZY":this._z=Math.asin(-ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(c,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:De("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return zd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return kd.setFromEuler(this),this.setFromQuaternion(kd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fn.DEFAULT_ORDER="XYZ";var Ga=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},vg=0,Gd=new G,wr=new ht,is=new Ae,Jo=new G,Ea=new G,yg=new G,_g=new ht,Vd=new G(1,0,0),Hd=new G(0,1,0),Wd=new G(0,0,1),qd={type:"added"},Mg={type:"removed"},Tr={type:"childadded",child:null},Wh={type:"childremoved",child:null},qh=!0,Xh=!0,Wt=class s extends Bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vg++}),this.uuid=qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new G,t=new Fn,n=new ht,i=new G(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ae},normalMatrix:{value:new Je}}),this.matrix=new Ae,this.matrixWorld=new Ae,this.matrixAutoUpdate=qh,this.matrixWorldAutoUpdate=Xh,this.matrixWorldNeedsUpdate=!1,this.layers=new Ga,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wr.setFromAxisAngle(e,t),this.quaternion.multiply(wr),this}rotateOnWorldAxis(e,t){return wr.setFromAxisAngle(e,t),this.quaternion.premultiply(wr),this}rotateX(e){return this.rotateOnAxis(Vd,e)}rotateY(e){return this.rotateOnAxis(Hd,e)}rotateZ(e){return this.rotateOnAxis(Wd,e)}translateOnAxis(e,t){return Gd.copy(e).applyQuaternion(this.quaternion),this.position.add(Gd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vd,e)}translateY(e){return this.translateOnAxis(Hd,e)}translateZ(e){return this.translateOnAxis(Wd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(is.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Jo.copy(e):Jo.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?is.lookAt(Ea,Jo,this.up):is.lookAt(Jo,Ea,this.up),this.quaternion.setFromRotationMatrix(is),i&&(is.extractRotation(i.matrixWorld),wr.setFromRotationMatrix(is),this.quaternion.premultiply(wr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ye("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(qd),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null):Ye("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Mg),Wh.child=e,this.dispatchEvent(Wh),Wh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),is.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),is.multiply(e.parent.matrixWorld)),e.applyMatrix4(is),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(qd),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ea,e,yg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ea,_g,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,c=r.length;o<c;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(c=>({...c})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(c,a){return c[a.uuid]===void 0&&(c[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let a=c.shapes;if(Array.isArray(a))for(let l=0,h=a.length;l<h;l++){let f=a[l];r(e.shapes,f)}else r(e.shapes,a)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let a=0,l=this.material.length;a<l;a++)c.push(r(e.materials,this.material[a]));i.material=c}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let c=0;c<this.children.length;c++)i.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let c=0;c<this.animations.length;c++){let a=this.animations[c];i.animations.push(r(e.animations,a))}}if(t){let c=o(e.geometries),a=o(e.materials),l=o(e.textures),h=o(e.images),f=o(e.shapes),u=o(e.skeletons),d=o(e.animations),m=o(e.nodes);c.length>0&&(n.geometries=c),a.length>0&&(n.materials=a),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(c){let a=[];for(let l in c){let h=c[l];delete h.metadata,a.push(h)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),qh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),qh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Xh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Xh=e}};Wt.DEFAULT_UP=new G(0,1,0);var Vt=class extends Wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},bg={type:"move"},Hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,c=this._targetRay,a=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,n),g=this._getHandJoint(l,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,m=.005;l.inputState.pinching&&u>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else a!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:e,target:this})));c!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(c.matrix.fromArray(i.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,i.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(i.linearVelocity)):c.hasLinearVelocity=!1,i.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(i.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(bg)))}return c!==null&&(c.visible=i!==null),a!==null&&(a.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Vt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},sm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},Ys={h:0,s:0,l:0};function Yh(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Le=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=lt.workingColorSpace){if(e=Ku(e,1),t=ct(t,0,1),n=ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Yh(o,r,e+1/3),this.g=Yh(o,r,e),this.b=Yh(o,r,e-1/3)}return lt.colorSpaceToWorking(this,i),this}setStyle(e,t=Mt){function n(r){r!==void 0&&parseFloat(r)<1&&De("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],c=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:De("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);De("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mt){let n=sm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):De("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hs(e.r),this.g=hs(e.g),this.b=hs(e.b),this}copyLinearToSRGB(e){return this.r=Fr(e.r),this.g=Fr(e.g),this.b=Fr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mt){return lt.workingToColorSpace(bn.copy(this),e),Math.round(ct(bn.r*255,0,255))*65536+Math.round(ct(bn.g*255,0,255))*256+Math.round(ct(bn.b*255,0,255))}getHexString(e=Mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(bn.copy(this),t);let n=bn.r,i=bn.g,r=bn.b,o=Math.max(n,i,r),c=Math.min(n,i,r),a,l,h=(c+o)/2;if(c===o)a=0,l=0;else{let f=o-c;switch(l=h<=.5?f/(o+c):f/(2-o-c),o){case n:a=(i-r)/f+(i<r?6:0);break;case i:a=(r-n)/f+2;break;case r:a=(n-i)/f+4;break}a/=6}return e.h=a,e.s=l,e.l=h,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(bn.copy(this),t),e.r=bn.r,e.g=bn.g,e.b=bn.b,e}getStyle(e=Mt){lt.workingToColorSpace(bn.copy(this),e);let t=bn.r,n=bn.g,i=bn.b;return e!==Mt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(pi),this.setHSL(pi.h+e,pi.s+t,pi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(pi),e.getHSL(Ys),pi.s===0&&(pi.h=Ys.h),Ys.s===0&&(Ys.h=pi.h);let n=Ba(pi.h,Ys.h,t),i=Ba(pi.s,Ys.s,t),r=Ba(pi.l,Ys.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new Le;Le.NAMES=sm;var Va=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Le(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},us=class extends Wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},mi=new G,ss=new G,$h=new G,rs=new G,Ar=new G,Er=new G,Xd=new G,Zh=new G,Kh=new G,Jh=new G,jh=new pt,Qh=new pt,eu=new pt,Ha=class s{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),mi.subVectors(e,t),i.cross(mi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){mi.subVectors(i,t),ss.subVectors(n,t),$h.subVectors(e,t);let o=mi.dot(mi),c=mi.dot(ss),a=mi.dot($h),l=ss.dot(ss),h=ss.dot($h),f=o*l-c*c;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(l*a-c*h)*u,m=(o*h-c*a)*u;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,rs)===null?!1:rs.x>=0&&rs.y>=0&&rs.x+rs.y<=1}static getInterpolation(e,t,n,i,r,o,c,a){return this.getBarycoord(e,t,n,i,rs)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,rs.x),a.addScaledVector(o,rs.y),a.addScaledVector(c,rs.z),a)}static getInterpolatedAttribute(e,t,n,i,r,o){return jh.setScalar(0),Qh.setScalar(0),eu.setScalar(0),jh.fromBufferAttribute(e,t),Qh.fromBufferAttribute(e,n),eu.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(jh,r.x),o.addScaledVector(Qh,r.y),o.addScaledVector(eu,r.z),o}static isFrontFacing(e,t,n,i){return mi.subVectors(n,t),ss.subVectors(e,t),mi.cross(ss).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mi.subVectors(this.c,this.b),ss.subVectors(this.a,this.b),mi.cross(ss).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,c;Ar.subVectors(i,n),Er.subVectors(r,n),Zh.subVectors(e,n);let a=Ar.dot(Zh),l=Er.dot(Zh);if(a<=0&&l<=0)return t.copy(n);Kh.subVectors(e,i);let h=Ar.dot(Kh),f=Er.dot(Kh);if(h>=0&&f<=h)return t.copy(i);let u=a*f-h*l;if(u<=0&&a>=0&&h<=0&&a-h>0)return o=a/(a-h),t.copy(n).addScaledVector(Ar,o);Jh.subVectors(e,r);let d=Ar.dot(Jh),m=Er.dot(Jh);if(m>=0&&d<=m)return t.copy(r);let x=d*l-a*m;if(x<=0&&l>=0&&m<=0)return c=l/(l-m),t.copy(n).addScaledVector(Er,c);let p=h*m-d*f;if(p<=0&&f-h>=0&&d-m>=0)return Xd.subVectors(r,i),c=(f-h)/(f-h+(d-m)),t.copy(i).addScaledVector(Xd,c);let g=1/(p+x+u);return o=x*g,c=u*g,t.copy(n).addScaledVector(Ar,o).addScaledVector(Er,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Xn=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,c=r.count;o<c;o++)e.isMesh===!0?e.getVertexPosition(o,gi):gi.fromBufferAttribute(r,o),gi.applyMatrix4(e.matrixWorld),this.expandByPoint(gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),jo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),jo.copy(n.boundingBox)),jo.applyMatrix4(e.matrixWorld),this.union(jo)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,gi),gi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ra),Qo.subVectors(this.max,Ra),Rr.subVectors(e.a,Ra),Cr.subVectors(e.b,Ra),Pr.subVectors(e.c,Ra),!tu(Sg,Rr,Cr,Pr,Qo)))return!1;Cs.subVectors(Cr,Rr),Ps.subVectors(Pr,Cr),$s.subVectors(Rr,Pr);let t=[0,-Cs.z,Cs.y,0,-Ps.z,Ps.y,0,-$s.z,$s.y,Cs.z,0,-Cs.x,Ps.z,0,-Ps.x,$s.z,0,-$s.x,-Cs.y,Cs.x,0,-Ps.y,Ps.x,0,-$s.y,$s.x,0];return tu(t,Rr,Cr,Pr,Qo)?(el.crossVectors(Cs,Ps),t=[el.x,el.y,el.z],tu(t,Rr,Cr,Pr,Qo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(as[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),as[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),as[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),as[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),as[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),as[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),as[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),as[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(as),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},as=[new G,new G,new G,new G,new G,new G,new G,new G],gi=new G,jo=new Xn,Rr=new G,Cr=new G,Pr=new G,Cs=new G,Ps=new G,$s=new G,Ra=new G,Qo=new G,el=new G,Zs=new G,Sg=[1,0,0,0,1,0,0,0,1];function tu(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Zs.fromArray(s,r);let c=i.x*Math.abs(Zs.x)+i.y*Math.abs(Zs.y)+i.z*Math.abs(Zs.z),a=e.dot(Zs),l=t.dot(Zs),h=n.dot(Zs);if(Math.max(-Math.max(a,l,h),Math.min(a,l,h))>c)return!1}return!0}var nn=new G,tl=new ze,wg=0,Ve=class extends Bi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=$u,this.updateRanges=[],this.gpuType=pn,this.version=0,this._normalizationScale=e!==void 0?Oc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)tl.fromBufferAttribute(this,t),tl.applyMatrix3(e),this.setXY(t,tl.x,tl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix3(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ju(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ju(e,this.array)}};var Wr=class extends Ve{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var qr=class extends Ve{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var He=class extends Ve{constructor(e,t,n){super(new Float32Array(e),t,n)}},Tg=new Xn,Ca=new G,nu=new G,Bn=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Tg.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ca.subVectors(e,this.center);let t=Ca.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ca,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(nu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ca.copy(e.center).add(nu)),this.expandByPoint(Ca.copy(e.center).sub(nu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ag=0,jn=new Ae,iu=new Wt,Ir=new G,qn=new Xn,Pa=new Xn,Di=new G,nl=new G,il=new G,rt=class s extends Bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ag++}),this.uuid=qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Z0(e)?qr:Wr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return jn.makeRotationFromQuaternion(e),this.applyMatrix4(jn),this}rotateX(e){return jn.makeRotationX(e),this.applyMatrix4(jn),this}rotateY(e){return jn.makeRotationY(e),this.applyMatrix4(jn),this}rotateZ(e){return jn.makeRotationZ(e),this.applyMatrix4(jn),this}translate(e,t,n){return jn.makeTranslation(e,t,n),this.applyMatrix4(jn),this}scale(e,t,n){return jn.makeScale(e,t,n),this.applyMatrix4(jn),this}lookAt(e){return iu.lookAt(e),iu.updateMatrix(),this.applyMatrix4(iu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ir).negate(),this.translate(Ir.x,Ir.y,Ir.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new He(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&De("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];qn.setFromBufferAttribute(r),this.morphTargetsRelative?(nl.addVectors(this.boundingBox.min,qn.min),il.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(nl),this.boundingBox.expandByPoint(il)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(qn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let c=t[r];Pa.setFromBufferAttribute(c),this.morphTargetsRelative?(nl.addVectors(qn.min,Pa.min),il.addVectors(qn.max,Pa.max),qn.expandByPoint(nl),qn.expandByPoint(il)):(qn.expandByPoint(Pa.min),qn.expandByPoint(Pa.max))}qn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Di.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Di));if(t)for(let r=0,o=t.length;r<o;r++){let c=t[r],a=this.morphTargetsRelative;for(let l=0,h=c.count;l<h;l++)Di.fromBufferAttribute(c,l),a&&(Ir.fromBufferAttribute(e,l),Di.add(Ir)),i=Math.max(i,n.distanceToSquared(Di))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ve(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let c=[],a=[],l=new Uint8Array(n.count);for(let D=0;D<n.count;D++)c[D]=new G,a[D]=new G;let h=new G,f=new G,u=new G,d=new ze,m=new ze,x=new ze,p=new G,g=new G;function v(D,E,U){l[D]=l[E]=l[U]=1,h.fromBufferAttribute(n,D),f.fromBufferAttribute(n,E),u.fromBufferAttribute(n,U),d.fromBufferAttribute(r,D),m.fromBufferAttribute(r,E),x.fromBufferAttribute(r,U),f.sub(h),u.sub(h),m.sub(d),x.sub(d);let O=1/(m.x*x.y-x.x*m.y);isFinite(O)&&(p.copy(f).multiplyScalar(x.y).addScaledVector(u,-m.y).multiplyScalar(O),g.copy(u).multiplyScalar(m.x).addScaledVector(f,-x.x).multiplyScalar(O),c[D].add(p),c[E].add(p),c[U].add(p),a[D].add(g),a[E].add(g),a[U].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let D=0,E=_.length;D<E;++D){let U=_[D],O=U.start,w=U.count;for(let C=O,N=Math.min(e.count,O+w);C<N;C+=3)v(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let M=new G,S=new G,b=new G,y=new G;function T(D){b.fromBufferAttribute(i,D),y.copy(b);let E=c[D];M.copy(E),M.sub(b.multiplyScalar(b.dot(E))).normalize(),M.lengthSq()===0&&(Math.abs(y.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(y,M).normalize()),S.crossVectors(y,E);let O=S.dot(a[D])<0?-1:1;o.setXYZW(D,M.x,M.y,M.z,O)}for(let D=0,E=n.count;D<E;++D)l[D]&&T(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ve(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let i=new G,r=new G,o=new G,c=new G,a=new G,l=new G,h=new G,f=new G;if(e)for(let u=0,d=e.count;u<d;u+=3){let m=e.getX(u+0),x=e.getX(u+1),p=e.getX(u+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),h.subVectors(o,r),f.subVectors(i,r),h.cross(f),c.fromBufferAttribute(n,m),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,p),c.add(h),a.add(h),l.add(h),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,d=t.count;u<d;u+=3)i.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),f.subVectors(i,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Di.fromBufferAttribute(e,t),Di.normalize(),e.setXYZ(t,Di.x,Di.y,Di.z)}toNonIndexed(){function e(c,a){let l=c.array,h=c.itemSize,f=c.normalized,u=new l.constructor(a.length*h),d=0,m=0;for(let x=0,p=a.length;x<p;x++){c.isInterleavedBufferAttribute?d=a[x]*c.data.stride+c.offset:d=a[x]*h;for(let g=0;g<h;g++)u[m++]=l[d++]}return new Ve(u,h,f)}if(this.index===null)return De("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let c in i){let a=i[c],l=e(a,n);t.setAttribute(c,l)}let r=this.morphAttributes;for(let c in r){let a=[],l=r[c];for(let h=0,f=l.length;h<f;h++){let u=l[h],d=e(u,n);a.push(d)}t.morphAttributes[c]=a}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let c=0,a=o.length;c<a;c++){let l=o[c];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let l in a)a[l]!==void 0&&(e[l]=a[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let a in n){let l=n[a];e.data.attributes[a]=l.toJSON(e.data)}let i={},r=!1;for(let a in this.morphAttributes){let l=this.morphAttributes[a],h=[];for(let f=0,u=l.length;f<u;f++){let d=l[f];h.push(d.toJSON(e.data))}h.length>0&&(i[a]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let c=this.boundingSphere;return c!==null&&(e.data.boundingSphere=c.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());let a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},yi=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=$u,this.updateRanges=[],this.version=0,this.uuid=qi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Yd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Yd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Yd(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=qi()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Nn=new G,Yn=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?Oc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.applyMatrix4(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.applyNormalMatrix(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.transformDirection(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ka("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Ve(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ka("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ju(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ju(e,this.data.array)}},su=new G,Eg=new G,Rg=new Je,xi=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=su.subVectors(n,t).cross(Eg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(su),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Rg.getNormalMatrix(e),i=this.coplanarPoint(su).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Cg=0,zn=class extends Bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cg++}),this.uuid=qi(),this.name="",this.type="Material",this.blending=ta,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Eu,this.blendDst=Ru,this.blendEquation=or,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=Or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$p,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=El,this.stencilZFail=El,this.stencilZPass=El,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){De(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){De(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let c in r){let a=r[c];delete a.metadata,o.push(a)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Le().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new xi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ze().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ze().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var os=new G,ru=new G,sl=new G,rl=new G,nr=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,os)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=os.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(os.copy(this.origin).addScaledVector(this.direction,t),os.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){ru.copy(e).add(t).multiplyScalar(.5),sl.copy(t).sub(e).normalize(),rl.copy(this.origin).sub(ru);let r=e.distanceTo(t)*.5,o=-this.direction.dot(sl),c=rl.dot(this.direction),a=-rl.dot(sl),l=rl.lengthSq(),h=Math.abs(1-o*o),f,u,d,m;if(h>0)if(f=o*a-c,u=o*c-a,m=r*h,f>=0)if(u>=-m)if(u<=m){let x=1/h;f*=x,u*=x,d=f*(f+o*u+2*c)+u*(o*f+u+2*a)+l}else u=r,f=Math.max(0,-(o*u+c)),d=-f*f+u*(u+2*a)+l;else u=-r,f=Math.max(0,-(o*u+c)),d=-f*f+u*(u+2*a)+l;else u<=-m?(f=Math.max(0,-(-o*r+c)),u=f>0?-r:Math.min(Math.max(-r,-a),r),d=-f*f+u*(u+2*a)+l):u<=m?(f=0,u=Math.min(Math.max(-r,-a),r),d=u*(u+2*a)+l):(f=Math.max(0,-(o*r+c)),u=f>0?r:Math.min(Math.max(-r,-a),r),d=-f*f+u*(u+2*a)+l);else u=o>0?-r:r,f=Math.max(0,-(o*u+c)),d=-f*f+u*(u+2*a)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(ru).addScaledVector(sl,u),d}intersectSphere(e,t){if(e.radius<0)return null;os.subVectors(e.center,this.origin);let n=os.dot(this.direction),i=os.dot(os)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),c=n-o,a=n+o;return a<0?null:c<0?this.at(a,t):this.at(c,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,c,a,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,i=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,i=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),f>=0?(c=(e.min.z-u.z)*f,a=(e.max.z-u.z)*f):(c=(e.max.z-u.z)*f,a=(e.min.z-u.z)*f),n>a||c>i)||((c>n||n!==n)&&(n=c),(a<i||i!==i)&&(i=a),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,os)!==null}intersectTriangle(e,t,n,i,r){let o=this.origin,c=this.direction,a=c.x,l=c.y,h=c.z,f=e.x-o.x,u=e.y-o.y,d=e.z-o.z,m=t.x-o.x,x=t.y-o.y,p=t.z-o.z,g=n.x-o.x,v=n.y-o.y,_=n.z-o.z,M=Math.abs(a),S=Math.abs(l),b=Math.abs(h),y,T,D,E,U,O,w,C,N,R,A,P;if(M>=S&&M>=b?(D=a,O=f,N=m,P=g,a>=0?(y=l,T=h,E=u,U=d,w=x,C=p,R=v,A=_):(y=h,T=l,E=d,U=u,w=p,C=x,R=_,A=v)):S>=b?(D=l,O=u,N=x,P=v,l>=0?(y=h,T=a,E=d,U=f,w=p,C=m,R=_,A=g):(y=a,T=h,E=f,U=d,w=m,C=p,R=g,A=_)):(D=h,O=d,N=p,P=_,h>=0?(y=a,T=l,E=f,U=u,w=m,C=x,R=g,A=v):(y=l,T=a,E=u,U=f,w=x,C=m,R=v,A=g)),D===0)return null;let F=y/D,B=T/D,V=1/D,X=E-F*O,K=U-B*O,W=w-F*N,J=C-B*N,re=R-F*P,ue=A-B*P,ee=re*J-ue*W,fe=X*ue-K*re,Ge=W*K-J*X;if(i){if(ee<0||fe<0||Ge<0)return null}else if((ee<0||fe<0||Ge<0)&&(ee>0||fe>0||Ge>0))return null;let he=ee+fe+Ge;if(he===0)return null;let Be=V*(ee*O+fe*N+Ge*P);return(he>0?Be<0:Be>0)?null:this.at(Be/he,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},zi=class extends zn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=Cu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},$d=new Ae,Ks=new nr,al=new Bn,Zd=new G,ol=new G,ll=new G,cl=new G,Kd=new G,Jd=new G,jd=new G,hl=new ze,ul=new ze,fl=new ze,au=new pt,dl=new pt,Qd=new G,pl=new G,tt=class extends Wt{constructor(e=new rt,t=new zi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let c=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,r=i.attributes[e],o=i.morphAttributes[e],c=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(o&&a){dl.setScalar(0);for(let l=0,h=o.length;l<h;l++){let f=a[l];f!==0&&(au.fromBufferAttribute(o[l],t),c?dl.addScaledVector(au,f):dl.addScaledVector(au.sub(n),f))}n.add(dl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),al.copy(n.boundingSphere),al.applyMatrix4(r),Ks.copy(e.ray).recast(e.near),!(al.containsPoint(Ks.origin)===!1&&(Ks.intersectSphere(al,Zd)===null||Ks.origin.distanceToSquared(Zd)>(e.far-e.near)**2))&&($d.copy(r).invert(),Ks.copy(e.ray).applyMatrix4($d),!(n.boundingBox!==null&&Ks.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ks)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,c=r.index,a=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(c!==null)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){let p=u[m],g=o[p.materialIndex],v=Math.max(p.start,d.start),_=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let M=v,S=_;M<S;M+=3){let b=c.getX(M),y=c.getX(M+1),T=c.getX(M+2);i=ml(this,g,e,n,l,h,f,b,y,T),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let m=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let p=m,g=x;p<g;p+=3){let v=c.getX(p),_=c.getX(p+1),M=c.getX(p+2);i=ml(this,o,e,n,l,h,f,v,_,M),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(a!==void 0)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){let p=u[m],g=o[p.materialIndex],v=Math.max(p.start,d.start),_=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let M=v,S=_;M<S;M+=3){let b=M,y=M+1,T=M+2;i=ml(this,g,e,n,l,h,f,b,y,T),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let p=m,g=x;p<g;p+=3){let v=p,_=p+1,M=p+2;i=ml(this,o,e,n,l,h,f,v,_,M),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}};function Pg(s,e,t,n,i,r,o,c){let a;if(e.side===vn?a=n.intersectTriangle(o,r,i,!0,c):a=n.intersectTriangle(i,r,o,e.side===Vi,c),a===null)return null;pl.copy(c),pl.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(pl);return l<t.near||l>t.far?null:{distance:l,point:pl.clone(),object:s}}function ml(s,e,t,n,i,r,o,c,a,l){s.getVertexAttribute("position",c,ol),s.getVertexAttribute("position",a,ll),s.getVertexAttribute("position",l,cl);let h=Pg(s,e,t,n,ol,ll,cl,Qd);if(h){let f=new G;Ha.getBarycoord(Qd,ol,ll,cl,f),i&&(s.getVertexAttribute("uv",c,hl),s.getVertexAttribute("uv",a,ul),s.getVertexAttribute("uv",l,fl),h.uv=new ze().addScaledVector(hl,f.x).addScaledVector(ul,f.y).addScaledVector(fl,f.z)),r&&(s.getVertexAttribute("uv1",c,hl),s.getVertexAttribute("uv1",a,ul),s.getVertexAttribute("uv1",l,fl),h.uv1=new ze().addScaledVector(hl,f.x).addScaledVector(ul,f.y).addScaledVector(fl,f.z)),o&&(s.getVertexAttribute("normal",c,Kd),s.getVertexAttribute("normal",a,Jd),s.getVertexAttribute("normal",l,jd),h.normal=new G().addScaledVector(Kd,f.x).addScaledVector(Jd,f.y).addScaledVector(jd,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:c,b:a,c:l,normal:new G,materialIndex:0};Ha.getNormal(ol,ll,cl,u.normal),h.face=u,h.barycoord=f}return h}var Ia=new pt,ep=new pt,tp=new pt,np=new pt,La=new pt,gl=new G,ou=new Bn,ip=new Ae,lu=new nr,Wa=class extends tt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=fu,this.bindMatrix=new Ae,this.bindMatrixInverse=new Ae,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Xn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,gl),this.boundingBox.expandByPoint(gl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Bn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,gl),this.boundingSphere.expandByPoint(gl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ou.copy(this.boundingSphere),ou.applyMatrix4(i),e.ray.intersectsSphere(ou)!==!1&&(ip.copy(i).invert(),lu.copy(e.ray).applyMatrix4(ip),!(this.boundingBox!==null&&lu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,lu)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(La.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,La),n.x=La.x,n.y=La.y,n.z=La.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new pt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===fu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Wp?this.bindMatrixInverse.copy(this.bindMatrix).invert():De("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;ep.fromBufferAttribute(i.attributes.skinIndex,e),tp.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(Ia.copy(t),t.set(0,0,0,0)):(Ia.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ia.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=tp.getComponent(r);if(o!==0){let c=ep.getComponent(r);np.copy(Ia).applyMatrix4(n.boneInverses[c]).applyMatrix4(n.bones[c].matrixWorld),t.addScaledVector(np,o)}}return t.isVector4&&(t.w=Ia.w),t.applyMatrix4(this.bindMatrixInverse)}},Xr=class extends Wt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ti=class extends Qt{constructor(e=null,t=1,n=1,i,r,o,c,a,l=Nt,h=Nt,f,u){super(null,o,c,a,l,h,i,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},sp=new Ae,Ig=new Ae,qa=class s{constructor(e=[],t=[]){this.uuid=qi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){De("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ae)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ae;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let c=e[r]?e[r].matrixWorld:Ig;sp.multiplyMatrices(c,t[r]),sp.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ti(t,e,e,sn,pn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(De("Skeleton: No bone found with UUID:",r),o=new Xr),this.bones.push(o),this.boneInverses.push(new Ae().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let c=n[i];e.boneInverses.push(c.toArray())}return e}},Kt=class extends Ve{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Lr=new Ae,rp=new Ae,xl=[],ap=new Xn,Lg=new Ae,Na=new tt,Da=new Bn,_i=class extends tt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Kt(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Lg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Xn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Lr),ap.copy(e.boundingBox).applyMatrix4(Lr),this.boundingBox.union(ap)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Lr),Da.copy(e.boundingSphere).applyMatrix4(Lr),this.boundingSphere.union(Da)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let c=0;c<n.length;c++)n[c]=i[o+c]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Na.geometry=this.geometry,Na.material=this.material,Na.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Da.copy(this.boundingSphere),Da.applyMatrix4(n),e.ray.intersectsSphere(Da)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Lr),rp.multiplyMatrices(n,Lr),Na.matrixWorld=rp,Na.raycast(e,xl);for(let o=0,c=xl.length;o<c;o++){let a=xl[o];a.instanceId=r,a.object=this,t.push(a)}xl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Kt(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ti(new Float32Array(i*this.count),i,this.count,nc,pn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let c=this.geometry.morphTargetsRelative?1:1-o,a=i*e;return r[a]=c,r.set(n,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Js=new Bn,Ng=new ze(.5,.5),vl=new G,Ns=class{constructor(e=new xi,t=new xi,n=new xi,i=new xi,r=new xi,o=new xi){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(n),c[3].copy(i),c[4].copy(r),c[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Qn,n=!1){let i=this.planes,r=e.elements,o=r[0],c=r[1],a=r[2],l=r[3],h=r[4],f=r[5],u=r[6],d=r[7],m=r[8],x=r[9],p=r[10],g=r[11],v=r[12],_=r[13],M=r[14],S=r[15];if(i[0].setComponents(l-o,d-h,g-m,S-v).normalize(),i[1].setComponents(l+o,d+h,g+m,S+v).normalize(),i[2].setComponents(l+c,d+f,g+x,S+_).normalize(),i[3].setComponents(l-c,d-f,g-x,S-_).normalize(),n)i[4].setComponents(a,u,p,M).normalize(),i[5].setComponents(l-a,d-u,g-p,S-M).normalize();else if(i[4].setComponents(l-a,d-u,g-p,S-M).normalize(),t===Qn)i[5].setComponents(l+a,d+u,g+p,S+M).normalize();else if(t===zr)i[5].setComponents(a,u,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Js.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Js.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Js)}intersectsSprite(e){Js.center.set(0,0,0);let t=Ng.distanceTo(e.center);return Js.radius=.7071067811865476+t,Js.applyMatrix4(e.matrixWorld),this.intersectsSphere(Js)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(vl.x=i.normal.x>0?e.max.x:e.min.x,vl.y=i.normal.y>0?e.max.y:e.min.y,vl.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(vl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},op=new Ae,Bl=class s{constructor(){this.coordinateSystem=Qn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];op.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Ns),n[i].setFromProjectionMatrix(op,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Ns),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var Yr=class extends zn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},zl=new G,kl=new G,lp=new Ae,Ua=new nr,yl=new Bn,cu=new G,cp=new G,ir=class extends Wt{constructor(e=new rt,t=new Yr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)zl.fromBufferAttribute(t,i-1),kl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=zl.distanceTo(kl);e.setAttribute("lineDistance",new He(n,1))}else De("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yl.copy(n.boundingSphere),yl.applyMatrix4(i),yl.radius+=r,e.ray.intersectsSphere(yl)===!1)return;lp.copy(i).invert(),Ua.copy(e.ray).applyMatrix4(lp);let c=r/i.getMaxScaleOnAxis(),a=c*c,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=d,p=m-1;x<p;x+=l){let g=h.getX(x),v=h.getX(x+1),_=_l(this,e,Ua,a,g,v,x);_&&t.push(_)}if(this.isLineLoop){let x=h.getX(m-1),p=h.getX(d),g=_l(this,e,Ua,a,x,p,m-1);g&&t.push(g)}}else{let d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let x=d,p=m-1;x<p;x+=l){let g=_l(this,e,Ua,a,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=_l(this,e,Ua,a,m-1,d,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let c=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}};function _l(s,e,t,n,i,r,o){let c=s.geometry.attributes.position;if(zl.fromBufferAttribute(c,i),kl.fromBufferAttribute(c,r),t.distanceSqToSegment(zl,kl,cu,cp)>n)return;cu.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(cu);if(!(l<e.near||l>e.far))return{distance:l,point:cp.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var hp=new G,up=new G,Xa=class extends ir{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)hp.fromBufferAttribute(t,i),up.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+hp.distanceTo(up);e.setAttribute("lineDistance",new He(n,1))}else De("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ya=class extends ir{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},$r=class extends zn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},fp=new Ae,xu=new nr,Ml=new Bn,bl=new G,$a=class extends Wt{constructor(e=new rt,t=new $r){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ml.copy(n.boundingSphere),Ml.applyMatrix4(i),Ml.radius+=r,e.ray.intersectsSphere(Ml)===!1)return;fp.copy(i).invert(),xu.copy(e.ray).applyMatrix4(fp);let c=r/i.getMaxScaleOnAxis(),a=c*c,l=n.index,f=n.attributes.position;if(l!==null){let u=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=u,x=d;m<x;m++){let p=l.getX(m);bl.fromBufferAttribute(f,p),dp(bl,p,a,i,e,t,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let m=u,x=d;m<x;m++)bl.fromBufferAttribute(f,m),dp(bl,m,a,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let c=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}};function dp(s,e,t,n,i,r,o){let c=xu.distanceSqToPoint(s);if(c<t){let a=new G;xu.closestPointToPoint(s,a),a.applyMatrix4(n);let l=i.ray.origin.distanceTo(a);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(c),point:a,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Za=class extends Qt{constructor(e=[],t=xs,n,i,r,o,c,a,l,h){super(e,t,n,i,r,o,c,a,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Mi=class extends Qt{constructor(e,t,n,i,r,o,c,a,l){super(e,t,n,i,r,o,c,a,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var bi=class extends Qt{constructor(e,t,n=$n,i,r,o,c=Nt,a=Nt,l,h=Oi,f=1){if(h!==Oi&&h!==Hi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,i,r,o,c,a,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Vr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ka=class extends bi{constructor(e,t=$n,n=xs,i,r,o=Nt,c=Nt,a,l=Oi){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,i,r,o,c,a,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ja=class extends Qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},qt=class s extends rt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let c=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let a=[],l=[],h=[],f=[],u=0,d=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,i,o,2),m("x","z","y",1,-1,e,n,-t,i,o,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(a),this.setAttribute("position",new He(l,3)),this.setAttribute("normal",new He(h,3)),this.setAttribute("uv",new He(f,2));function m(x,p,g,v,_,M,S,b,y,T,D){let E=M/y,U=S/T,O=M/2,w=S/2,C=b/2,N=y+1,R=T+1,A=0,P=0,F=new G;for(let B=0;B<R;B++){let V=B*U-w;for(let X=0;X<N;X++){let K=X*E-O;F[x]=K*v,F[p]=V*_,F[g]=C,l.push(F.x,F.y,F.z),F[x]=0,F[p]=0,F[g]=b>0?1:-1,h.push(F.x,F.y,F.z),f.push(X/y),f.push(1-B/T),A+=1}}for(let B=0;B<T;B++)for(let V=0;V<y;V++){let X=u+V+N*B,K=u+V+N*(B+1),W=u+(V+1)+N*(B+1),J=u+(V+1)+N*B;a.push(X,K,J),a.push(K,W,J),P+=6}c.addGroup(d,P,D),d+=P,u+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ja=class s extends rt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],c=[],a=[],l=new G,h=new ze;o.push(0,0,0),c.push(0,0,1),a.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let d=n+f/t*i;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),c.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,a.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new He(o,3)),this.setAttribute("normal",new He(c,3)),this.setAttribute("uv",new He(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},$e=class s extends rt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,c=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:c,thetaLength:a};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],f=[],u=[],d=[],m=0,x=[],p=n/2,g=0;v(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new He(f,3)),this.setAttribute("normal",new He(u,3)),this.setAttribute("uv",new He(d,2));function v(){let M=new G,S=new G,b=0,y=(t-e)/n;for(let T=0;T<=r;T++){let D=[],E=T/r,U=E*(t-e)+e;for(let O=0;O<=i;O++){let w=O/i,C=w*a+c,N=Math.sin(C),R=Math.cos(C);S.x=U*N,S.y=-E*n+p,S.z=U*R,f.push(S.x,S.y,S.z),M.set(N,y,R).normalize(),u.push(M.x,M.y,M.z),d.push(w,1-E),D.push(m++)}x.push(D)}for(let T=0;T<i;T++)for(let D=0;D<r;D++){let E=x[D][T],U=x[D+1][T],O=x[D+1][T+1],w=x[D][T+1];(e>0||D!==0)&&(h.push(E,U,w),b+=3),(t>0||D!==r-1)&&(h.push(U,O,w),b+=3)}l.addGroup(g,b,0),g+=b}function _(M){let S=m,b=new ze,y=new G,T=0,D=M===!0?e:t,E=M===!0?1:-1;for(let O=1;O<=i;O++)f.push(0,p*E,0),u.push(0,E,0),d.push(.5,.5),m++;let U=m;for(let O=0;O<=i;O++){let C=O/i*a+c,N=Math.cos(C),R=Math.sin(C);y.x=D*R,y.y=p*E,y.z=D*N,f.push(y.x,y.y,y.z),u.push(0,E,0),b.x=N*.5+.5,b.y=R*.5*E+.5,d.push(b.x,b.y),m++}for(let O=0;O<i;O++){let w=S+O,C=U+O;M===!0?h.push(C,C+1,w):h.push(C+1,C,w),T+=3}l.addGroup(g,T,M===!0?1:2),g+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Si=class s extends $e{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,c=Math.PI*2){super(0,e,t,n,i,r,o,c),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:c}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var xn=class s extends rt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,c=Math.floor(n),a=Math.floor(i),l=c+1,h=a+1,f=e/c,u=t/a,d=[],m=[],x=[],p=[];for(let g=0;g<h;g++){let v=g*u-o;for(let _=0;_<l;_++){let M=_*f-r;m.push(M,-v,0),x.push(0,0,1),p.push(_/c),p.push(1-g/a)}}for(let g=0;g<a;g++)for(let v=0;v<c;v++){let _=v+l*g,M=v+l*(g+1),S=v+1+l*(g+1),b=v+1+l*g;d.push(_,M,b),d.push(M,S,b)}this.setIndex(d),this.setAttribute("position",new He(m,3)),this.setAttribute("normal",new He(x,3)),this.setAttribute("uv",new He(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var ni=class s extends rt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:c},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let a=Math.min(o+c,Math.PI),l=0,h=[],f=new G,u=new G,d=[],m=[],x=[],p=[];for(let g=0;g<=n;g++){let v=[],_=g/n,M=o+_*c,S=e*Math.cos(M),b=Math.sqrt(e*e-S*S),y=0;g===0&&o===0?y=.5/t:g===n&&a===Math.PI&&(y=-.5/t);for(let T=0;T<=t;T++){let D=T/t,E=i+D*r;f.x=-b*Math.cos(E),f.y=S,f.z=b*Math.sin(E),m.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),p.push(D+y,1-_),v.push(l++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){let _=h[g][v+1],M=h[g][v],S=h[g+1][v],b=h[g+1][v+1];(g!==0||o>0)&&d.push(_,M,b),(g!==n-1||a<Math.PI)&&d.push(M,S,b)}this.setIndex(d),this.setAttribute("position",new He(m,3)),this.setAttribute("normal",new He(x,3)),this.setAttribute("uv",new He(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Qa=class s extends rt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,o=0,c=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:c},n=Math.floor(n),i=Math.floor(i);let a=[],l=[],h=[],f=[],u=new G,d=new G,m=new G;for(let x=0;x<=n;x++){let p=o+x/n*c;for(let g=0;g<=i;g++){let v=g/i*r;d.x=(e+t*Math.cos(p))*Math.cos(v),d.y=(e+t*Math.cos(p))*Math.sin(v),d.z=t*Math.sin(p),l.push(d.x,d.y,d.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),m.subVectors(d,u).normalize(),h.push(m.x,m.y,m.z),f.push(g/i),f.push(x/n)}}for(let x=1;x<=n;x++)for(let p=1;p<=i;p++){let g=(i+1)*x+p-1,v=(i+1)*(x-1)+p-1,_=(i+1)*(x-1)+p,M=(i+1)*x+p;a.push(g,v,M),a.push(v,_,M)}this.setIndex(a),this.setAttribute("position",new He(l,3)),this.setAttribute("normal",new He(h,3)),this.setAttribute("uv",new He(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function hr(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(pp(i))i.isRenderTargetTexture?(De("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(pp(i[0])){let r=[];for(let o=0,c=i.length;o<c;o++)r[o]=i[o].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Sn(s){let e={};for(let t=0;t<s.length;t++){let n=hr(s[t]);for(let i in n)e[i]=n[i]}return e}function pp(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Dg(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Qu(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var rm={clone:hr,merge:Sn},Ug=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dn=class extends zn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ug,this.fragmentShader=Fg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=hr(e.uniforms),this.uniformsGroups=Dg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Le().setHex(i.value);break;case"v2":this.uniforms[n].value=new ze().fromArray(i.value);break;case"v3":this.uniforms[n].value=new G().fromArray(i.value);break;case"v4":this.uniforms[n].value=new pt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Je().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ae().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Gl=class extends dn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},We=class extends zn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fc,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Pt=class extends We{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ze(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Le(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Le(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Le(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return ct(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ei('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ei('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ds=class extends zn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Vl=class extends zn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ls(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Fa(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function Og(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function mp(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let c=t[r]*e;for(let a=0;a!==e;++a)i[o++]=s[c+a]}return i}function Bg(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var ki=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let c=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){let c=t[1];e<c&&(n=2,r=c);for(let a=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let c=n+o>>>1;e<t[c]?o=c:n=c+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Hl=class extends ki{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pu,endingEnd:pu}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,c=i[r],a=i[o];if(c===void 0)switch(this.getSettings_().endingStart){case mu:r=e,c=2*t-n;break;case gu:r=i.length-2,c=t+i[r]-i[r+1];break;default:r=e,c=n}if(a===void 0)switch(this.getSettings_().endingEnd){case mu:o=e,a=2*n-t;break;case gu:o=1,a=n+i[1]-i[0];break;default:o=e-1,a=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-c),this._weightNext=l/(a-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=e*c,l=a-c,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(n-t)/(i-t),x=m*m,p=x*m,g=-u*p+2*u*x-u*m,v=(1+u)*p+(-1.5-2*u)*x+(-.5+u)*m+1,_=(-1-d)*p+(1.5+d)*x+.5*m,M=d*p-d*x;for(let S=0;S!==c;++S)r[S]=g*o[h+S]+v*o[l+S]+_*o[a+S]+M*o[f+S];return r}},Wl=class extends ki{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=e*c,l=a-c,h=(n-t)/(i-t),f=1-h;for(let u=0;u!==c;++u)r[u]=o[l+u]*f+o[a+u]*h;return r}},ql=class extends ki{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Xl=class extends ki{interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=e*c,l=a-c,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(n-t)/(i-t),x=1-m;for(let p=0;p!==c;++p)r[p]=o[l+p]*x+o[a+p]*m;return r}let u=c*2,d=e-1;for(let m=0;m!==c;++m){let x=o[l+m],p=o[a+m],g=d*u+m*2,v=f[g],_=f[g+1],M=e*u+m*2,S=h[M],b=h[M+1],y=kg(n,t,v,S,i);r[m]=am(y,x,_,b,p)}return r}};function am(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function zg(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function kg(s,e,t,n,i){let r=(s-e)/(i-e);for(let o=0;o<8;o++){let c=am(r,e,t,n,i)-s;if(Math.abs(c)<1e-10)break;let a=zg(r,e,t,n,i);if(Math.abs(a)<1e-10)break;r=Math.max(0,Math.min(1,r-c/a))}return r}var kn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ls(t,this.TimeBufferType),this.values=Ls(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ls(e.times,Array),values:Ls(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Fa(e.settings)&&(n.settings={inTangents:Ls(e.settings.inTangents,Array),outTangents:Ls(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ql(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Wl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Hl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Xl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case js:t=this.InterpolantFactoryMethodDiscrete;break;case Qs:t=this.InterpolantFactoryMethodLinear;break;case Al:t=this.InterpolantFactoryMethodSmooth;break;case du:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return De("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return js;case this.InterpolantFactoryMethodLinear:return Qs;case this.InterpolantFactoryMethodSmooth:return Al;case this.InterpolantFactoryMethodBezier:return du}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Fa(this.settings)&&(gp(this.settings.inTangents,e),gp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Fa(this.settings)&&(xp(this.settings.inTangents,e),xp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let c=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*c,o*c)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ye("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Ye("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let c=0;c!==r;c++){let a=n[c];if(typeof a=="number"&&isNaN(a)){Ye("KeyframeTrack: Time is not a valid number.",this,c,a),e=!1;break}if(o!==null&&o>a){Ye("KeyframeTrack: Out of order keys.",this,c,a,o),e=!1;break}o=a}if(i!==void 0&&J0(i))for(let c=0,a=i.length;c!==a;++c){let l=i[c];if(isNaN(l)){Ye("KeyframeTrack: Value is not a valid number.",this,c,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Al,r=e.length-1,o=1;for(let c=1;c<r;++c){let a=!1,l=e[c],h=e[c+1];if(l!==h&&(c!==1||l!==e[0]))if(i)a=!0;else{let f=c*n,u=f-n,d=f+n;for(let m=0;m!==n;++m){let x=t[f+m];if(x!==t[u+m]||x!==t[d+m]){a=!0;break}}}if(a){if(c!==o){e[o]=e[c];let f=c*n,u=o*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let c=r*n,a=o*n,l=0;l!==n;++l)t[a+l]=t[c+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Fa(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function gp(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function xp(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}kn.prototype.ValueTypeName="";kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=Qs;var fs=class extends kn{constructor(e,t,n){super(e,t,n)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=js;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var eo=class extends kn{constructor(e,t,n,i){super(e,t,n,i)}};eo.prototype.ValueTypeName="color";var ds=class extends kn{constructor(e,t,n,i){super(e,t,n,i)}};ds.prototype.ValueTypeName="number";var Yl=class extends ki{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=(n-t)/(i-t),l=e*c;for(let h=l+c;l!==h;l+=4)ht.slerpFlat(r,0,o,l-c,o,l,a);return r}},ps=class extends kn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Yl(this.times,this.values,this.getValueSize(),e)}};ps.prototype.ValueTypeName="quaternion";ps.prototype.InterpolantFactoryMethodSmooth=void 0;var ms=class extends kn{constructor(e,t,n){super(e,t,n)}};ms.prototype.ValueTypeName="string";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=js;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Us=class extends kn{constructor(e,t,n,i){super(e,t,n,i)}};Us.prototype.ValueTypeName="vector";var to=class{constructor(e="",t=-1,n=[],i=qp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=qi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,c=n.length;o!==c;++o)t.push(Vg(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(kn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let c=0;c<r;c++){let a=[],l=[];a.push((c+r-1)%r,c,(c+1)%r),l.push(0,1,0);let h=Og(a);a=mp(a,1,h),l=mp(l,1,h),!i&&a[0]===0&&(a.push(r),l.push(l[0])),o.push(new ds(".morphTargetInfluences["+t[c].name+"]",a,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let c=0,a=e.length;c<a;c++){let l=e[c],h=l.name.match(r);if(h&&h.length>1){let f=h[1],u=i[f];u||(i[f]=u=[]),u.push(l)}}let o=[];for(let c in i)o.push(this.CreateFromMorphTargetSequence(c,i[c],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Gg(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ds;case"vector":case"vector2":case"vector3":case"vector4":return Us;case"color":return eo;case"quaternion":return ps;case"bool":case"boolean":return fs;case"string":return ms}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Vg(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Gg(s.type);if(s.times===void 0){let n=[],i=[];Bg(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),Fa(s.settings)&&(t.settings={inTangents:Ls(s.settings.inTangents,Float32Array),outTangents:Ls(s.settings.outTangents,Float32Array)}),t}var Fi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(vp(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!vp(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function vp(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var $l=class{constructor(e,t,n){let i=this,r=!1,o=0,c=0,a,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){c++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,c),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,c),o===c&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let d=l[f],m=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},om=new $l,Gi=class{constructor(e){this.manager=e!==void 0?e:om,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Gi.DEFAULT_MATERIAL_NAME="__DEFAULT";var ls={},vu=class extends Error{constructor(e,t){super(e),this.response=t}},Zr=class extends Gi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Fi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(ls[e]!==void 0){ls[e].push({onLoad:t,onProgress:n,onError:i});return}ls[e]=[],ls[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),c=this.mimeType,a=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&De("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=ls[e],f=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=u?parseInt(u):0,m=d!==0,x=0,p=new ReadableStream({start(g){v();function v(){f.read().then(({done:_,value:M})=>{if(_)g.close();else{x+=M.byteLength;let S=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:d});for(let b=0,y=h.length;b<y;b++){let T=h[b];T.onProgress&&T.onProgress(S)}g.enqueue(M),v()}},_=>{g.error(_)})}}});return new Response(p)}else throw new vu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(a){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,c));case"json":return l.json();default:if(c==="")return l.text();{let f=/charset="?([^;"\s]*)"?/i.exec(c),u=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(u);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{Fi.add(`file:${e}`,l);let h=ls[e];delete ls[e];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=ls[e];if(h===void 0)throw this.manager.itemError(e),l;delete ls[e];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Nr=new WeakMap,Zl=class extends Gi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Fi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let f=Nr.get(o);f===void 0&&(f=[],Nr.set(o,f)),f.push({onLoad:t,onError:i})}return o}let c=kr("img");function a(){h(),t&&t(this);let f=Nr.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}Nr.delete(this),r.manager.itemEnd(e)}function l(f){h(),i&&i(f),Fi.remove(`image:${e}`);let u=Nr.get(this)||[];for(let d=0;d<u.length;d++){let m=u[d];m.onError&&m.onError(f)}Nr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){c.removeEventListener("load",a,!1),c.removeEventListener("error",l,!1)}return c.addEventListener("load",a,!1),c.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(c.crossOrigin=this.crossOrigin),Fi.add(`image:${e}`,c),r.manager.itemStart(e),c.fetchPriority=this.priority,c.src=e,c}};var no=class extends Gi{constructor(e){super(e)}load(e,t,n,i){let r=new Qt,o=new Zl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(c){r.image=c,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Kr=class extends Wt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var hu=new Ae,yp=new G,_p=new G,Jr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ze(512,512),this.mapType=Gn,this.map=null,this.mapPass=null,this.matrix=new Ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ns,this._frameExtents=new ze(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;yp.setFromMatrixPosition(e.matrixWorld),t.position.copy(yp),_p.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_p),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){hu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(hu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,c=i?i.w/r.y:1,a=i?i.x/r.x:0,l=i?i.y/r.y:0;e.coordinateSystem===zr||e.reversedDepth?t.set(.5*o,0,0,.5*o+a,0,.5*c,0,.5*c+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+a,0,.5*c,0,.5*c+l,0,0,.5,.5,0,0,0,1),t.multiply(hu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Sl=new G,wl=new ht,Ui=new G,io=class extends Wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ae,this.projectionMatrix=new Ae,this.projectionMatrixInverse=new Ae,this.coordinateSystem=Qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Sl,wl,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sl,wl,Ui.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Sl,wl,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sl,wl,Ui.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Is=new G,Mp=new ze,bp=new ze,jt=class extends io{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=er*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Oa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return er*2*Math.atan(Math.tan(Oa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Is.x,Is.y).multiplyScalar(-e/Is.z),Is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Is.x,Is.y).multiplyScalar(-e/Is.z)}getViewSize(e,t){return this.getViewBounds(e,Mp,bp),t.subVectors(bp,Mp)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Oa*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/a,t-=o.offsetY*n/l,i*=o.width/a,n*=o.height/l}let c=this.filmOffset;c!==0&&(r+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},yu=class extends Jr{constructor(){super(new jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=er*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},so=class extends Kr{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.target=new Wt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new yu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},_u=class extends Jr{constructor(){super(new jt(90,1,.5,500)),this.isPointLightShadow=!0}},ro=class extends Kr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new _u}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},wi=class extends io{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,c=i+t,a=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,c-=h*this.view.offsetY,a=c-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,c,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Mu=class extends Jr{constructor(){super(new wi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},sr=class extends Kr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.target=new Wt,this.shadow=new Mu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var gs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},ao=class extends rt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var uu=new WeakMap,oo=class extends Gi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&De("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&De("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Fi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{uu.has(o)===!0?(i&&i(uu.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let c={};c.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",c.headers=this.requestHeader,c.priority=this.priority,c.cache=this.cache,c.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let a=fetch(e,c).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Fi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),uu.set(a,l),Fi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Fi.add(`image-bitmap:${e}`,a),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Dr=-90,Ur=1,jr=class extends Wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new jt(Dr,Ur,e,t);i.layers=this.layers,this.add(i);let r=new jt(Dr,Ur,e,t);r.layers=this.layers,this.add(r);let o=new jt(Dr,Ur,e,t);o.layers=this.layers,this.add(o);let c=new jt(Dr,Ur,e,t);c.layers=this.layers,this.add(c);let a=new jt(Dr,Ur,e,t);a.layers=this.layers,this.add(a);let l=new jt(Dr,Ur,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,c,a]=t;for(let l of t)this.remove(l);if(e===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===zr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,c,a,l,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,3,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,4,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Kl=class extends jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var ef="\\[\\]\\.:\\/",Hg=new RegExp("["+ef+"]","g"),tf="[^"+ef+"]",Wg="[^"+ef.replace("\\.","")+"]",qg=/((?:WC+[\/:])*)/.source.replace("WC",tf),Xg=/(WCOD+)?/.source.replace("WCOD",Wg),Yg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tf),$g=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tf),Zg=new RegExp("^"+qg+Xg+Yg+$g+"$"),Kg=["material","materials","bones","map"],Tl=["__proto__","constructor","prototype"],bu=class{constructor(e,t,n){let i=n||Rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Rt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Hg,"")}static parseTrackName(e){let t=Zg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Kg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let c=r[o];if(c.name===t||c.uuid===t)return c;let a=n(c.children);if(a)return a}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){De("PropertyBinding: No target node found for track: "+this.path+".");return}if(Tl.includes(n)||Tl.includes(t.objectIndex)||Tl.includes(i)||Tl.includes(r)){Ye("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ye("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ye("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ye("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ye("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Ye("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;Ye("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let c=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?c=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Ye("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rt.Composite=bu;Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray];Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var BM=new Float32Array(1);var Su=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};var cs=Jg();function Jg(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let a=0;a<256;++a){let l=a-127;l<-27?(n[a]=0,n[a|256]=32768,i[a]=24,i[a|256]=24):l<-14?(n[a]=1024>>-l-14,n[a|256]=1024>>-l-14|32768,i[a]=-l-1,i[a|256]=-l-1):l<=15?(n[a]=l+15<<10,n[a|256]=l+15<<10|32768,i[a]=13,i[a|256]=13):l<128?(n[a]=31744,n[a|256]=64512,i[a]=24,i[a|256]=24):(n[a]=31744,n[a|256]=64512,i[a]=13,i[a|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),c=new Uint32Array(64);for(let a=1;a<1024;++a){let l=a<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[a]=l|h}for(let a=1024;a<2048;++a)r[a]=939524096+(a-1024<<13);for(let a=1;a<31;++a)o[a]=a<<23;o[31]=1199570944,o[32]=2147483648;for(let a=33;a<63;++a)o[a]=2147483648+(a-32<<23);o[63]=3347054592;for(let a=1;a<64;++a)a!==32&&(c[a]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:c}}function jg(s){Math.abs(s)>65504&&De("DataUtils.toHalfFloat(): Value out of range."),s=ct(s,-65504,65504),cs.floatView[0]=s;let e=cs.uint32View[0],t=e>>23&511;return cs.baseTable[t]+((e&8388607)>>cs.shiftTable[t])}function Qg(s){let e=s>>10;return cs.uint32View[0]=cs.mantissaTable[cs.offsetTable[e]+(s&1023)]+cs.exponentTable[e],cs.floatView[0]}var Qr=class{static toHalfFloat(e){return jg(e)}static fromHalfFloat(e){return Qg(e)}};function nf(s,e,t,n){let i=ex(n);switch(t){case Vu:return s*e;case nc:return s*e/i.components*i.byteLength;case ic:return s*e/i.components*i.byteLength;case Os:return s*e*2/i.components*i.byteLength;case sc:return s*e*2/i.components*i.byteLength;case Hu:return s*e*3/i.components*i.byteLength;case sn:return s*e*4/i.components*i.byteLength;case rc:return s*e*4/i.components*i.byteLength;case fo:case po:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case mo:case go:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case oc:case cc:return Math.max(s,16)*Math.max(e,8)/4;case ac:case lc:return Math.max(s,8)*Math.max(e,8)/2;case hc:case uc:case dc:case pc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case fc:case xo:case mc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case gc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case xc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case vc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case yc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case _c:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Mc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case bc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Sc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case wc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Tc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Ac:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Ec:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Rc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Cc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Pc:case Ic:case Lc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Nc:case Dc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case vo:case Uc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ex(s){switch(s){case Gn:case Bu:return{byteLength:1,components:1};case ia:case zu:case en:return{byteLength:2,components:1};case ec:case tc:return{byteLength:2,components:4};case $n:case Ql:case pn:return{byteLength:4,components:1};case ku:case Gu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?De("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Cm(){let s=null,e=!1,t=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),t(r,o)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function nx(s){let e=new WeakMap;function t(a,l){let h=a.array,f=a.usage,u=h.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,h,f),a.onUploadCallback();let m;if(h instanceof Float32Array)m=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=s.HALF_FLOAT;else if(h instanceof Uint16Array)m=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=s.SHORT;else if(h instanceof Uint32Array)m=s.UNSIGNED_INT;else if(h instanceof Int32Array)m=s.INT;else if(h instanceof Int8Array)m=s.BYTE;else if(h instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,h){let f=l.array,u=l.updateRanges;if(s.bindBuffer(h,a),u.length===0)s.bufferSubData(h,0,f);else{u.sort(i);let d=0;for(let m=1;m<u.length;m++){let x=u[d],p=u[m];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++d,u[d]=p)}u.length=d+1;for(let m=0,x=u.length;m<x;m++){let p=u[m];s.bufferSubData(h,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a,l){return a.start-l.start}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function c(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=e.get(a);if(h===void 0)e.set(a,t(a,l));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,l),h.version=a.version}}return{get:r,remove:o,update:c}}var ix=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sx=`#ifdef USE_ALPHAHASH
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
#endif`,rx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ax=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ox=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cx=`#ifdef USE_AOMAP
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
#endif`,hx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ux=`#ifdef USE_BATCHING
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
#endif`,fx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,px=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gx=`#ifdef USE_IRIDESCENCE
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
#endif`,xx=`#ifdef USE_BUMPMAP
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
#endif`,vx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_x=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Sx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,wx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Tx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ax=`#define PI 3.141592653589793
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
} // validated`,Ex=`vec3 transformedNormal = objectNormal;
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
#endif`,Rx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Px=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ix=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Nx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dx=`#ifdef USE_ENVMAP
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
#endif`,Ux=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Fx=`#ifdef USE_ENVMAP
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
#endif`,Ox=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bx=`#ifdef USE_ENVMAP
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
#endif`,zx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hx=`#ifdef USE_GRADIENTMAP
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
}`,Wx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,$x=`#ifdef USE_ANISOTROPY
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
#endif`,Zx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qx=`PhysicalMaterial material;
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
#endif`,ev=`uniform sampler2D dfgLUT;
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
}`,tv=`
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
#endif`,nv=`#if defined( RE_IndirectDiffuse )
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
#endif`,iv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,rv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,av=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ov=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,uv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fv=`#if defined( USE_POINTS_UV )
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
#endif`,dv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gv=`#if defined( USE_MORPHCOLORS )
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
#endif`,xv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vv=`#ifdef USE_MORPHTARGETS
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
#endif`,yv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_v=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Tv=`#ifdef USE_NORMALMAP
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
#endif`,Av=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ev=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Iv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Lv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Uv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ov=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gv=`float getShadowMask() {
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
}`,Vv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hv=`#ifdef USE_SKINNING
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
#endif`,Wv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qv=`#ifdef USE_SKINNING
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
#endif`,Xv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$v=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kv=`#ifdef USE_TRANSMISSION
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
#endif`,Jv=`#ifdef USE_TRANSMISSION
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
#endif`,jv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ey=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ty=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ny=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,iy=`uniform sampler2D t2D;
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
}`,sy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ry=`uniform float backgroundBlurriness;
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
}`,ay=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,oy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ly=`#include <common>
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
}`,cy=`#if DEPTH_PACKING == 3200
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
}`,hy=`#define DISTANCE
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
}`,uy=`#define DISTANCE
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
}`,fy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,py=`uniform float scale;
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
}`,my=`uniform vec3 diffuse;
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
}`,gy=`#include <common>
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
}`,xy=`uniform vec3 diffuse;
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
}`,vy=`#define LAMBERT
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
}`,yy=`#define LAMBERT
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
}`,_y=`#define MATCAP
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
}`,My=`#define MATCAP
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
}`,by=`#define NORMAL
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
}`,Sy=`#define NORMAL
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
}`,wy=`#define PHONG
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
}`,Ty=`#define PHONG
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
}`,Ay=`#define STANDARD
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
}`,Ey=`#define STANDARD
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
}`,Ry=`#define TOON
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
}`,Cy=`#define TOON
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
}`,Py=`uniform float size;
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
}`,Iy=`uniform vec3 diffuse;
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
}`,Ly=`#include <common>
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
}`,Ny=`uniform vec3 color;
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
}`,Dy=`uniform float rotation;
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
}`,Uy=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:ix,alphahash_pars_fragment:sx,alphamap_fragment:rx,alphamap_pars_fragment:ax,alphatest_fragment:ox,alphatest_pars_fragment:lx,aomap_fragment:cx,aomap_pars_fragment:hx,batching_pars_vertex:ux,batching_vertex:fx,begin_vertex:dx,beginnormal_vertex:px,bsdfs:mx,iridescence_fragment:gx,bumpmap_pars_fragment:xx,clipping_planes_fragment:vx,clipping_planes_pars_fragment:yx,clipping_planes_pars_vertex:_x,clipping_planes_vertex:Mx,color_fragment:bx,color_pars_fragment:Sx,color_pars_vertex:wx,color_vertex:Tx,common:Ax,defaultnormal_vertex:Ex,displacementmap_pars_vertex:Rx,displacementmap_vertex:Cx,emissivemap_fragment:Px,emissivemap_pars_fragment:Ix,colorspace_fragment:Lx,colorspace_pars_fragment:Nx,envmap_fragment:Dx,envmap_common_pars_fragment:Ux,envmap_pars_fragment:Fx,envmap_pars_vertex:Ox,envmap_physical_pars_fragment:$x,envmap_vertex:Bx,fog_vertex:zx,fog_pars_vertex:kx,fog_fragment:Gx,fog_pars_fragment:Vx,gradientmap_pars_fragment:Hx,lightmap_pars_fragment:Wx,lights_lambert_fragment:qx,lights_lambert_pars_fragment:Xx,lights_pars_begin:Yx,lights_toon_fragment:Zx,lights_toon_pars_fragment:Kx,lights_phong_fragment:Jx,lights_phong_pars_fragment:jx,lights_physical_fragment:Qx,lights_physical_pars_fragment:ev,lights_fragment_begin:tv,lights_fragment_maps:nv,lights_fragment_end:iv,lightprobes_pars_fragment:sv,logdepthbuf_fragment:rv,logdepthbuf_pars_fragment:av,logdepthbuf_pars_vertex:ov,logdepthbuf_vertex:lv,map_fragment:cv,map_pars_fragment:hv,map_particle_fragment:uv,map_particle_pars_fragment:fv,metalnessmap_fragment:dv,metalnessmap_pars_fragment:pv,morphinstance_vertex:mv,morphcolor_vertex:gv,morphnormal_vertex:xv,morphtarget_pars_vertex:vv,morphtarget_vertex:yv,normal_fragment_begin:_v,normal_fragment_maps:Mv,normal_pars_fragment:bv,normal_pars_vertex:Sv,normal_vertex:wv,normalmap_pars_fragment:Tv,clearcoat_normal_fragment_begin:Av,clearcoat_normal_fragment_maps:Ev,clearcoat_pars_fragment:Rv,iridescence_pars_fragment:Cv,opaque_fragment:Pv,packing:Iv,premultiplied_alpha_fragment:Lv,project_vertex:Nv,dithering_fragment:Dv,dithering_pars_fragment:Uv,roughnessmap_fragment:Fv,roughnessmap_pars_fragment:Ov,shadowmap_pars_fragment:Bv,shadowmap_pars_vertex:zv,shadowmap_vertex:kv,shadowmask_pars_fragment:Gv,skinbase_vertex:Vv,skinning_pars_vertex:Hv,skinning_vertex:Wv,skinnormal_vertex:qv,specularmap_fragment:Xv,specularmap_pars_fragment:Yv,tonemapping_fragment:$v,tonemapping_pars_fragment:Zv,transmission_fragment:Kv,transmission_pars_fragment:Jv,uv_pars_fragment:jv,uv_pars_vertex:Qv,uv_vertex:ey,worldpos_vertex:ty,background_vert:ny,background_frag:iy,backgroundCube_vert:sy,backgroundCube_frag:ry,cube_vert:ay,cube_frag:oy,depth_vert:ly,depth_frag:cy,distance_vert:hy,distance_frag:uy,equirect_vert:fy,equirect_frag:dy,linedashed_vert:py,linedashed_frag:my,meshbasic_vert:gy,meshbasic_frag:xy,meshlambert_vert:vy,meshlambert_frag:yy,meshmatcap_vert:_y,meshmatcap_frag:My,meshnormal_vert:by,meshnormal_frag:Sy,meshphong_vert:wy,meshphong_frag:Ty,meshphysical_vert:Ay,meshphysical_frag:Ey,meshtoon_vert:Ry,meshtoon_frag:Cy,points_vert:Py,points_frag:Iy,shadow_vert:Ly,shadow_frag:Ny,sprite_vert:Dy,sprite_frag:Uy},So=class extends Ht{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Za(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new qt(5,5,5),r=new dn({name:"CubemapFromEquirect",uniforms:hr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:vn,blending:ar});r.uniforms.tEquirect.value=t;let o=new tt(i,r),c=t.minFilter;return t.minFilter===ln&&(t.minFilter=Ct),new jr(1,10,this).update(e,o),t.minFilter=c,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},Gc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new jr(1,10,null),this._boxMesh=new tt(new qt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===xs||e.mapping===Fs?(this._cubemapMaterial===null&&(this._cubemapMaterial=cm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=lm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Vc(s,e,t){return new So(s,{minFilter:ln,generateMipmaps:e,type:en,colorSpace:Un,depthBuffer:t})}function oa(s,e,t){return new dn({name:s,uniforms:e,vertexShader:nt.cube_vert,fragmentShader:t,side:vn,blending:ar,depthTest:!1,depthWrite:!1})}function lm(s){return oa(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function cm(s){return oa(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Fy=256,hm=256,Oy=512,af=class{constructor(e){this._cubeMapGenerator=new Gc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,o=Math.min(Math.max(_o(6/r),16),Fy),c=Math.min(2*o,hm),a=2/c,l=2/o,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-a*a/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Vc(o,!1,!1),n.texture.minFilter=Ct);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=By());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/c),u.sourceSize.value=c,u.radius.value=o>16?Math.ceil(4*h/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===xs||e.mapping===Fs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(_o(i),hm),Oy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Vc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function By(){return oa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Se={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Yi={basic:{uniforms:Sn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:Sn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Le(0)},envMapIntensity:{value:1}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:Sn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:Sn([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:Sn([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Le(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:Sn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:Sn([Se.points,Se.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:Sn([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:Sn([Se.common,Se.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:Sn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:Sn([Se.sprite,Se.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distance:{uniforms:Sn([Se.common,Se.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distance_vert,fragmentShader:nt.distance_frag},shadow:{uniforms:Sn([Se.lights,Se.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};Yi.physical={uniforms:Sn([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var zc={r:0,b:0,g:0},zy=new Ae,Pm=new Je;Pm.set(-1,0,0,0,1,0,0,0,1);function ky(s,e,t,n,i,r){let o=new Le(0),c=i===!0?0:1,a,l,h=null,f=0,u=null,d=new WeakMap,m=null;function x(S){let b=S.isScene===!0?S.background:null;if(b&&b.isTexture){let y=b.mapping;(y===xs||y===Fs||y===lr||y===ho)&&S.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=p(S):b=e.get(b)}return b}function p(S){let b=S.background,y=d.get(S);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},d.set(S,y));let T=S.backgroundBlurriness;if(y.texture!==b||y.version!==b.pmremVersion||y.blurriness!==T){let D=b.image;if(!(D&&(b.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;m===null&&(m=new af(s)),y.renderTarget=m.fromTexture(b,T,y.renderTarget),y.texture!==b&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),b.addEventListener("dispose",y.onTextureDispose),y.texture=b),y.version=b.pmremVersion,y.blurriness=T}return y.renderTarget.texture}function g(S){let b=!1,y=x(S);y===null?_(o,c):y&&y.isColor&&(_(y,1),b=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(S,b){let y=x(b);y&&y.isCubeTexture?(l===void 0&&(l=new tt(new qt(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:hr(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,D,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(zy.makeRotationFromEuler(b.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Pm),l.material.toneMapped=lt.getTransfer(y.colorSpace)!==bt,(h!==y||f!==y.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=y,f=y.version,u=s.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(a===void 0&&(a=new tt(new xn(2,2),new dn({name:"BackgroundMaterial",uniforms:hr(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=y,a.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,a.material.toneMapped=lt.getTransfer(y.colorSpace)!==bt,y.matrixAutoUpdate===!0&&y.updateMatrix(),a.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||f!==y.version||u!==s.toneMapping)&&(a.material.needsUpdate=!0,h=y,f=y.version,u=s.toneMapping),a.layers.enableAll(),S.unshift(a,a.geometry,a.material,0,0,null))}function _(S,b){S.getRGB(zc,Qu(s)),t.buffers.color.setClear(zc.r,zc.g,zc.b,b,r)}function M(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(S,b=1){o.set(S),c=b,_(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,_(o,c)},render:g,addToRenderList:v,dispose:M}}function Gy(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null),r=i,o=!1;function c(U,O,w,C,N){let R=!1,A=f(U,C,w,O);r!==A&&(r=A,l(r.object)),R=d(U,C,w,N),R&&m(U,C,w,N),N!==null&&e.update(N,s.ELEMENT_ARRAY_BUFFER),(R||o)&&(o=!1,M(U,O,w,C),N!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function a(){return s.createVertexArray()}function l(U){return s.bindVertexArray(U)}function h(U){return s.deleteVertexArray(U)}function f(U,O,w,C){let N=C.wireframe===!0,R=n[O.id];R===void 0&&(R={},n[O.id]=R);let A=U.isInstancedMesh===!0?U.id:0,P=R[A];P===void 0&&(P={},R[A]=P);let F=P[w.id];F===void 0&&(F={},P[w.id]=F);let B=F[N];return B===void 0&&(B=u(a()),F[N]=B),B}function u(U){let O=[],w=[],C=[];for(let N=0;N<t;N++)O[N]=0,w[N]=0,C[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:w,attributeDivisors:C,object:U,attributes:{},index:null}}function d(U,O,w,C){let N=r.attributes,R=O.attributes,A=0,P=w.getAttributes();for(let F in P)if(P[F].location>=0){let V=N[F],X=R[F];if(X===void 0&&(F==="instanceMatrix"&&U.instanceMatrix&&(X=U.instanceMatrix),F==="instanceColor"&&U.instanceColor&&(X=U.instanceColor)),V===void 0||V.attribute!==X||X&&V.data!==X.data)return!0;A++}return r.attributesNum!==A||r.index!==C}function m(U,O,w,C){let N={},R=O.attributes,A=0,P=w.getAttributes();for(let F in P)if(P[F].location>=0){let V=R[F];V===void 0&&(F==="instanceMatrix"&&U.instanceMatrix&&(V=U.instanceMatrix),F==="instanceColor"&&U.instanceColor&&(V=U.instanceColor));let X={};X.attribute=V,V&&V.data&&(X.data=V.data),N[F]=X,A++}r.attributes=N,r.attributesNum=A,r.index=C}function x(){let U=r.newAttributes;for(let O=0,w=U.length;O<w;O++)U[O]=0}function p(U){g(U,0)}function g(U,O){let w=r.newAttributes,C=r.enabledAttributes,N=r.attributeDivisors;w[U]=1,C[U]===0&&(s.enableVertexAttribArray(U),C[U]=1),N[U]!==O&&(s.vertexAttribDivisor(U,O),N[U]=O)}function v(){let U=r.newAttributes,O=r.enabledAttributes;for(let w=0,C=O.length;w<C;w++)O[w]!==U[w]&&(s.disableVertexAttribArray(w),O[w]=0)}function _(U,O,w,C,N,R,A){A===!0?s.vertexAttribIPointer(U,O,w,N,R):s.vertexAttribPointer(U,O,w,C,N,R)}function M(U,O,w,C){x();let N=C.attributes,R=w.getAttributes(),A=O.defaultAttributeValues;for(let P in R){let F=R[P];if(F.location>=0){let B=N[P];if(B===void 0&&(P==="instanceMatrix"&&U.instanceMatrix&&(B=U.instanceMatrix),P==="instanceColor"&&U.instanceColor&&(B=U.instanceColor)),B!==void 0){let V=B.normalized,X=B.itemSize,K=e.get(B);if(K===void 0)continue;let W=K.buffer,J=K.type,re=K.bytesPerElement,ue=J===s.INT||J===s.UNSIGNED_INT||B.gpuType===Ql;if(B.isInterleavedBufferAttribute){let ee=B.data,fe=ee.isInterleavedBuffer===!0?ee.stride:ee.itemSize,Ge=B.offset;if(ee.isInstancedInterleavedBuffer||ee.isInstancedBufferAttribute){for(let he=0;he<F.locationSize;he++)g(F.location+he,ee.meshPerAttribute);U.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let he=0;he<F.locationSize;he++)p(F.location+he);s.bindBuffer(s.ARRAY_BUFFER,W);for(let he=0;he<F.locationSize;he++)_(F.location+he,X/F.locationSize,J,V,fe*re,(Ge+X/F.locationSize*he)*re,ue)}else{if(B.isInstancedBufferAttribute){for(let ee=0;ee<F.locationSize;ee++)g(F.location+ee,B.meshPerAttribute);U.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let ee=0;ee<F.locationSize;ee++)p(F.location+ee);s.bindBuffer(s.ARRAY_BUFFER,W);for(let ee=0;ee<F.locationSize;ee++)_(F.location+ee,X/F.locationSize,J,V,X*re,X/F.locationSize*ee*re,ue)}}else if(A!==void 0){let V=A[P];if(V!==void 0)switch(V.length){case 2:s.vertexAttrib2fv(F.location,V);break;case 3:s.vertexAttrib3fv(F.location,V);break;case 4:s.vertexAttrib4fv(F.location,V);break;default:s.vertexAttrib1fv(F.location,V)}}}}v()}function S(){D();for(let U in n){let O=n[U];for(let w in O){let C=O[w];for(let N in C){let R=C[N];for(let A in R)h(R[A].object),delete R[A];delete C[N]}}delete n[U]}}function b(U){if(n[U.id]===void 0)return;let O=n[U.id];for(let w in O){let C=O[w];for(let N in C){let R=C[N];for(let A in R)h(R[A].object),delete R[A];delete C[N]}}delete n[U.id]}function y(U){for(let O in n){let w=n[O];for(let C in w){let N=w[C];if(N[U.id]===void 0)continue;let R=N[U.id];for(let A in R)h(R[A].object),delete R[A];delete N[U.id]}}}function T(U){for(let O in n){let w=n[O],C=U.isInstancedMesh===!0?U.id:0,N=w[C];if(N!==void 0){for(let R in N){let A=N[R];for(let P in A)h(A[P].object),delete A[P];delete N[R]}delete w[C],Object.keys(w).length===0&&delete n[O]}}}function D(){E(),o=!0,r!==i&&(r=i,l(r.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:c,reset:D,resetDefaultState:E,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfObject:T,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function Vy(s,e,t){let n;function i(a){n=a}function r(a,l){s.drawArrays(n,a,l),t.update(l,n,1)}function o(a,l,h){h!==0&&(s.drawArraysInstanced(n,a,l,h),t.update(l,n,h))}function c(a,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,a,0,l,0,h);let u=0;for(let d=0;d<h;d++)u+=l[d];t.update(u,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=c}function Hy(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(y){return!(y!==sn&&n.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(y){let T=y===en&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Gn&&y!==pn&&!T&&n.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function a(y){if(y==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=a(l);h!==l&&(De("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&De("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&De("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=s.getParameter(s.MAX_SAMPLES),b=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:c,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:M,maxSamples:S,samples:b}}function Wy(s){let e=this,t=null,n=0,i=!1,r=!1,o=new xi,c=new Je,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||i;return i=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let m=f.clippingPlanes,x=f.clipIntersection,p=f.clipShadows,g=s.get(f);if(!i||m===null||m.length===0||r&&!p)r?h(null):l();else{let v=r?0:n,_=v*4,M=g.clippingState||null;a.value=M,M=h(m,u,_,d);for(let S=0;S!==_;++S)M[S]=t[S];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){a.value!==t&&(a.value=t,a.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,m){let x=f!==null?f.length:0,p=null;if(x!==0){if(p=a.value,m!==!0||p===null){let g=d+x*4,v=u.matrixWorldInverse;c.getNormalMatrix(v),(p===null||p.length<g)&&(p=new Float32Array(g));for(let _=0,M=d;_!==x;++_,M+=4)o.copy(f[_]).applyMatrix4(v,c),o.normal.toArray(p,M),p[M+3]=o.constant}a.value=p,a.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}var um=256,qy=3,Xy=20,Im=256,Lm=16,Yy=3,$y=new G,Zy=new Le,aa=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Gc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:c=$y}=r,a=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=a.autoClear,u=a.autoClearColor,d=a.autoClearDepth,m=a.autoClearStencil,x=e.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,x===null&&(e.background=a.getClearColor(Zy));let p=new jr(n,i,h);return p.position.copy(c),p.update(a,e),a.autoClear=f,a.autoClearColor=u,a.autoClearDepth=d,a.autoClearStencil=m,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(um,_o(e))}_fromTexture(e,t){e.mapping===xs||e.mapping===Fs?this._setSize(e.image.length===0?um:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Vc(e,!1,!1),n=Math.log2(e)-qy;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Vc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Ky(),this._integrationMaterial=Jy());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Lm);for(let o=0;o<=n;o++){let c=s.lodToRoughness(o,n);if(o>n-Yy)r.roughness.value=c,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let a=c>0?Math.log2(t)+.5*Math.log2(6/(Im*Math.pow(c,4)))+.5:0;i.roughness.value=c,i.lodBias.value=a,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=jy());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Ky(){return oa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Im}u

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
	`)}function Jy(){return oa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Lm}},`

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
	`)}function jy(){return oa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Xy}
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
	`)}function Qy(s){let e=new WeakMap,t=new WeakMap,n=null;function i(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===lr||d===ho)if(e.has(u)){let m=e.get(u).texture;return c(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let x=new So(m.height);return x.fromEquirectangularTexture(s,u),e.set(u,x),u.addEventListener("dispose",l),c(x.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,m=d===lr||d===ho,x=d===xs||d===Fs;if(m||x){let p=t.get(u),g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new aa(s)),p=m?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let v=u.image;return m&&v&&v.height>0||x&&v&&a(v)?(n===null&&(n=new aa(s)),p=m?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function c(u,d){return d===lr?u.mapping=xs:d===ho&&(u.mapping=Fs),u}function a(u){let d=0,m=6;for(let x=0;x<m;x++)u[x]!==void 0&&d++;return d===m}function l(u){let d=u.target;d.removeEventListener("dispose",l);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:f}}function e_(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&ei("WebGLRenderer: "+n+" extension not supported."),i}}}function t_(s,e,t,n){let i={},r=new WeakMap,o=new FinalizationRegistry(m=>delete i[m]);function c(m){a(m.target)}function a(m){m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",c),delete i[m.id],o.unregister(m);let x=r.get(m);x&&(e.remove(x),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(m,x){return i[x.id]!==void 0||(x.addEventListener("dispose",c),i[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function h(m){let x=m.attributes;for(let p in x)e.update(x[p],s.ARRAY_BUFFER)}function f(m){let x=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let v=x!==null?x.count:p.count-1,_=p.count>=65535?qr:Wr,M=new _(Math.ceil(v/3)*6,1),S=M.array;if(x!==null){let y=x.array;g=x.version;for(let T=0,D=0;T<v;T+=3){let E=y[T+0],U=y[T+1],O=y[T+2];S[D++]=E,S[D++]=U,S[D++]=U,S[D++]=O,S[D++]=O,S[D++]=E}}else{g=p.version;for(let y=0,T=0;y<v;y+=3){let D=y+0,E=y+1,U=y+2;S[T++]=D,S[T++]=E,S[T++]=E,S[T++]=U,S[T++]=U,S[T++]=D}}M.version=g;let b=r.get(m);b&&e.remove(b),r.set(m,M)}function u(m){let x=r.get(m);if(x){let p=m.index;p!==null&&x.version<p.version&&f(m)}else f(m);return r.get(m)}function d(){for(let m in i){let x=i[m].deref();x!==void 0&&a(x)}}return{get:l,update:h,getWireframeAttribute:u,dispose:d}}function n_(s,e,t){let n;function i(f){n=f}let r,o;function c(f){r=f.type,o=f.bytesPerElement}function a(f,u){s.drawElements(n,u,r,f*o),t.update(u,n,1)}function l(f,u,d){d!==0&&(s.drawElementsInstanced(n,u,r,f*o,d),t.update(u,n,d))}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let x=0;for(let p=0;p<d;p++)x+=u[p];t.update(x,n,1)}this.setMode=i,this.setIndex=c,this.render=a,this.renderInstances=l,this.renderMultiDraw=h}function i_(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,c){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=c*(r/3);break;case s.LINES:t.lines+=c*(r/2);break;case s.LINE_STRIP:t.lines+=c*(r-1);break;case s.LINE_LOOP:t.lines+=c*r;break;case s.POINTS:t.points+=c*r;break;default:Ye("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function s_(s,e,t){let n=new WeakMap,i=new pt;function r(o,c,a){let l=o.morphTargetInfluences,h=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(c);if(u===void 0||u.count!==f){let D=function(){y.dispose(),n.delete(c),c.removeEventListener("dispose",D)};u!==void 0&&u.texture.dispose();let d=c.morphAttributes.position!==void 0,m=c.morphAttributes.normal!==void 0,x=c.morphAttributes.color!==void 0,p=c.morphAttributes.position||[],g=c.morphAttributes.normal||[],v=c.morphAttributes.color||[],_=0;d===!0&&(_=1),m===!0&&(_=2),x===!0&&(_=3);let M=c.attributes.position.count*_,S=1;M>e.maxTextureSize&&(S=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let b=new Float32Array(M*S*4*f),y=new tr(b,M,S,f);y.type=pn,y.needsUpdate=!0;let T=_*4;for(let E=0;E<f;E++){let U=p[E],O=g[E],w=v[E],C=M*S*4*E;for(let N=0;N<U.count;N++){let R=N*T;d===!0&&(i.fromBufferAttribute(U,N),b[C+R+0]=i.x,b[C+R+1]=i.y,b[C+R+2]=i.z,b[C+R+3]=0),m===!0&&(i.fromBufferAttribute(O,N),b[C+R+4]=i.x,b[C+R+5]=i.y,b[C+R+6]=i.z,b[C+R+7]=0),x===!0&&(i.fromBufferAttribute(w,N),b[C+R+8]=i.x,b[C+R+9]=i.y,b[C+R+10]=i.z,b[C+R+11]=w.itemSize===4?i.w:1)}}u={count:f,texture:y,size:new ze(M,S)},n.set(c,u),c.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let m=c.morphTargetsRelative?1:1-d;a.getUniforms().setValue(s,"morphTargetBaseInfluence",m),a.getUniforms().setValue(s,"morphTargetInfluences",l)}a.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),a.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function r_(s,e,t,n,i){let r=new WeakMap;function o(l){let h=i.render.frame,f=l.geometry,u=e.get(l,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==h&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function c(){r=new WeakMap}function a(l){let h=l.target;h.removeEventListener("dispose",a),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:c}}var a_={[Pu]:"LINEAR_TONE_MAPPING",[Iu]:"REINHARD_TONE_MAPPING",[Lu]:"CINEON_TONE_MAPPING",[Nu]:"ACES_FILMIC_TONE_MAPPING",[Uu]:"AGX_TONE_MAPPING",[Fu]:"NEUTRAL_TONE_MAPPING",[Du]:"CUSTOM_TONE_MAPPING"};function o_(s,e,t,n,i,r){let o=new Ht(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,a=null,l=null,h=new rt;h.setAttribute("position",new He([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new He([0,2,0,0,2,0],2));let f=new Gl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new tt(h,f),d=new wi(-1,1,1,-1,0,1),m=null,x=null,p=!1,g,v=null,_=[],M=!1,S=performance.now();this.setSize=function(b,y){o.setSize(b,y),c!==null&&c.setSize(b,y),a!==null&&a.setSize(b,y);for(let T=0;T<_.length;T++){let D=_[T];D.setSize&&D.setSize(b,y)}},this.setEffects=function(b){_=b,M=_.length>0&&_[0].isRenderPass===!0;let y=o.width,T=o.height;_.length>0&&c===null&&(c=new Ht(y,T,{type:en,depthBuffer:!1,stencilBuffer:!1}),a=new Ht(y,T,{type:en,depthBuffer:!1,stencilBuffer:!1}));let D=i===!0&&_.some(E=>E.needsDepthTexture===!0);D!==(o.depthTexture!==null)&&(D===!0&&l===null&&(l=new bi(y,T),r===!0&&(l.format=Hi,l.type=cr)),o.dispose(),o.depthTexture=D?l:null,o.resolveDepthBuffer=D,o.storeMultisampledDepthBuffer=D);for(let E=0;E<_.length;E++){let U=_[E];U.setSize&&U.setSize(y,T),D&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(l)}},this.begin=function(b,y){if(p||b.toneMapping===ii&&_.length===0)return!1;if(v=y,y!==null){let T=y.width,D=y.height;(o.width!==T||o.height!==D)&&this.setSize(T,D)}return M===!1&&b.setRenderTarget(o),g=b.toneMapping,b.toneMapping=ii,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=g,p=!0;let y=performance.now(),T=(y-S)/1e3;S=y;let D=o,E=c;for(let U=0;U<_.length;U++){let O=_[U];O.enabled!==!1&&(O.render(b,E,D,T),O.needsSwap!==!1&&(D=E,E=E===c?a:c))}if(m!==b.outputColorSpace||x!==b.toneMapping){m=b.outputColorSpace,x=b.toneMapping,f.defines={},lt.getTransfer(m)===bt&&(f.defines.SRGB_TRANSFER="");let U=a_[x];U&&(f.defines[U]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=D.texture,b.setRenderTarget(v),b.render(u,d),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),c!==null&&c.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var Nm=new Qt,Dm=new bi(1,1),Um=new Ka(1),Fm=new tr,Om=new Ol,Bm=new Za,fm=[],dm=[],pm=new Float32Array(16),mm=new Float32Array(9),gm=new Float32Array(4);function la(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=fm[i];if(r===void 0&&(r=new Float32Array(i),fm[i]=r),e!==0){n.toArray(r,0);for(let o=1,c=0;o!==e;++o)c+=t,s[o].toArray(r,c)}return r}function cn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function hn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Wc(s,e){let t=dm[e];t===void 0&&(t=new Int32Array(e),dm[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function l_(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function c_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;s.uniform2fv(this.addr,e),hn(t,e)}}function h_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(cn(t,e))return;s.uniform3fv(this.addr,e),hn(t,e)}}function u_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;s.uniform4fv(this.addr,e),hn(t,e)}}function f_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),hn(t,e)}else{if(cn(t,n))return;gm.set(n),s.uniformMatrix2fv(this.addr,!1,gm),hn(t,n)}}function d_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),hn(t,e)}else{if(cn(t,n))return;mm.set(n),s.uniformMatrix3fv(this.addr,!1,mm),hn(t,n)}}function p_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),hn(t,e)}else{if(cn(t,n))return;pm.set(n),s.uniformMatrix4fv(this.addr,!1,pm),hn(t,n)}}function m_(s,e){let t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function g_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;s.uniform2iv(this.addr,e),hn(t,e)}}function x_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;s.uniform3iv(this.addr,e),hn(t,e)}}function v_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;s.uniform4iv(this.addr,e),hn(t,e)}}function y_(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function __(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;s.uniform2uiv(this.addr,e),hn(t,e)}}function M_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;s.uniform3uiv(this.addr,e),hn(t,e)}}function b_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;s.uniform4uiv(this.addr,e),hn(t,e)}}function qc(s){return s.version===0&&(s.compareFunction=Yu,s.needsUpdate=!0),s}function S_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=qc(Dm):r=Nm,t.setTexture2D(e||r,i)}function w_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Om,i)}function T_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=qc(Um):r=Bm,t.setTextureCube(e||r,i)}function A_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Fm,i)}function E_(s){switch(s){case 5126:return l_;case 35664:return c_;case 35665:return h_;case 35666:return u_;case 35674:return f_;case 35675:return d_;case 35676:return p_;case 5124:case 35670:return m_;case 35667:case 35671:return g_;case 35668:case 35672:return x_;case 35669:case 35673:return v_;case 5125:return y_;case 36294:return __;case 36295:return M_;case 36296:return b_;case 35678:case 36198:case 36298:case 36306:case 35682:return S_;case 35679:case 36299:case 36307:return w_;case 35680:case 36300:case 36308:case 36293:return T_;case 36289:case 36303:case 36311:case 36292:return A_}}function R_(s,e){s.uniform1fv(this.addr,e)}function C_(s,e){let t=la(e,this.size,2);s.uniform2fv(this.addr,t)}function P_(s,e){let t=la(e,this.size,3);s.uniform3fv(this.addr,t)}function I_(s,e){let t=la(e,this.size,4);s.uniform4fv(this.addr,t)}function L_(s,e){let t=la(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function N_(s,e){let t=la(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function D_(s,e){let t=la(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function U_(s,e){s.uniform1iv(this.addr,e)}function F_(s,e){s.uniform2iv(this.addr,e)}function O_(s,e){s.uniform3iv(this.addr,e)}function B_(s,e){s.uniform4iv(this.addr,e)}function z_(s,e){s.uniform1uiv(this.addr,e)}function k_(s,e){s.uniform2uiv(this.addr,e)}function G_(s,e){s.uniform3uiv(this.addr,e)}function V_(s,e){s.uniform4uiv(this.addr,e)}function H_(s,e,t){let n=this.cache,i=e.length,r=Wc(t,i);cn(n,r)||(s.uniform1iv(this.addr,r),hn(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=qc(Dm):o=Nm;for(let c=0;c!==i;++c)t.setTexture2D(e[c]||o,r[c])}function W_(s,e,t){let n=this.cache,i=e.length,r=Wc(t,i);cn(n,r)||(s.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Om,r[o])}function q_(s,e,t){let n=this.cache,i=e.length,r=Wc(t,i);cn(n,r)||(s.uniform1iv(this.addr,r),hn(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=qc(Um):o=Bm;for(let c=0;c!==i;++c)t.setTextureCube(e[c]||o,r[c])}function X_(s,e,t){let n=this.cache,i=e.length,r=Wc(t,i);cn(n,r)||(s.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Fm,r[o])}function Y_(s){switch(s){case 5126:return R_;case 35664:return C_;case 35665:return P_;case 35666:return I_;case 35674:return L_;case 35675:return N_;case 35676:return D_;case 5124:case 35670:return U_;case 35667:case 35671:return F_;case 35668:case 35672:return O_;case 35669:case 35673:return B_;case 5125:return z_;case 36294:return k_;case 36295:return G_;case 36296:return V_;case 35678:case 36198:case 36298:case 36306:case 35682:return H_;case 35679:case 36299:case 36307:return W_;case 35680:case 36300:case 36308:case 36293:return q_;case 36289:case 36303:case 36311:case 36292:return X_}}var of=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=E_(t.type)}},lf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Y_(t.type)}},cf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let c=i[r];c.setValue(e,t[c.id],n)}}},sf=/(\w+)(\])?(\[|\.)?/g;function xm(s,e){s.seq.push(e),s.map[e.id]=e}function $_(s,e,t){let n=s.name,i=n.length;for(sf.lastIndex=0;;){let r=sf.exec(n),o=sf.lastIndex,c=r[1],a=r[2]==="]",l=r[3];if(a&&(c=c|0),l===void 0||l==="["&&o+2===i){xm(t,l===void 0?new of(c,s,e):new lf(c,s,e));break}else{let f=t.map[c];f===void 0&&(f=new cf(c),xm(t,f)),t=f}}}var ra=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let c=e.getActiveUniform(t,o),a=e.getUniformLocation(t,c.name);$_(c,a,this)}let i=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let c=t[r],a=n[c.id];a.needsUpdate!==!1&&c.setValue(e,a.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function vm(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Z_=37297,K_=0;function J_(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let c=o+1;n.push(`${c===e?">":" "} ${c}: ${t[o]}`)}return n.join(`
`)}var ym=new Je;function j_(s){lt._getMatrix(ym,lt.workingColorSpace,s);let e=`mat3( ${ym.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(s)){case za:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return De("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function _m(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let c=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+J_(s.getShaderSource(e),c)}else return r}function Q_(s,e){let t=j_(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var e1={[Pu]:"Linear",[Iu]:"Reinhard",[Lu]:"Cineon",[Nu]:"ACESFilmic",[Uu]:"AgX",[Fu]:"Neutral",[Du]:"Custom"};function t1(s,e){let t=e1[e];return t===void 0?(De("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var kc=new G;function n1(){lt.getLuminanceCoefficients(kc);let s=kc.x.toFixed(4),e=kc.y.toFixed(4),t=kc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function i1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bo).join(`
`)}function s1(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function r1(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,c=1;r.type===s.FLOAT_MAT2&&(c=2),r.type===s.FLOAT_MAT3&&(c=3),r.type===s.FLOAT_MAT4&&(c=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:c}}return t}function bo(s){return s!==""}function Mm(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function bm(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var a1=/^[ \t]*#include +<([\w\d./]+)>/gm;function hf(s){return s.replace(a1,o1)}function o1(s,e){let t=nt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return hf(t)}var l1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sm(s){return s.replace(l1,c1)}function c1(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function wm(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}var h1={[rr]:"SHADOWMAP_TYPE_PCF",[ea]:"SHADOWMAP_TYPE_VSM"};function u1(s){return h1[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var f1={[Fs]:"ENVMAP_MODE_REFRACTION"};function d1(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":f1[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var p1={[Cu]:"ENVMAP_BLENDING_MULTIPLY",[Vp]:"ENVMAP_BLENDING_MIX",[Hp]:"ENVMAP_BLENDING_ADD"};function m1(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":p1[s.combine]||"ENVMAP_BLENDING_NONE"}function g1(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,c=t.fragmentShader,a=u1(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=d1(t),f=m1(t),u=i1(t),d=s1(r),m=i.createProgram(),x,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(bo).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(bo).join(`
`),p.length>0&&(p+=`
`)):(x=[wm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bo).join(`
`),p=[wm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ii?"#define TONE_MAPPING":"",t.toneMapping!==ii?nt.tonemapping_pars_fragment:"",t.toneMapping!==ii?t1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,Q_("linearToOutputTexel",t.outputColorSpace),n1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(bo).join(`
`)),o=hf(o),o=Mm(o,t),o=bm(o,t),c=hf(c),c=Mm(c,t),c=bm(c,t),o=Sm(o),c=Sm(c),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===Zu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=g+x+o,_=g+p+c,M=vm(i,i.VERTEX_SHADER,v),S=vm(i,i.FRAGMENT_SHADER,_);i.attachShader(m,M),i.attachShader(m,S),t.index0AttributeName!==void 0?i.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function b(E){if(s.debug.checkShaderErrors){let U=i.getProgramInfoLog(m)||"",O=i.getShaderInfoLog(M)||"",w=i.getShaderInfoLog(S)||"",C=U.trim(),N=O.trim(),R=w.trim(),A=!0,P=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(A=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,M,S);else{let F=_m(i,M,"vertex"),B=_m(i,S,"fragment");Ye("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+C+`
`+F+`
`+B)}else C!==""?De("WebGLProgram: Program Info Log:",C):(N===""||R==="")&&(P=!1);P&&(E.diagnostics={runnable:A,programLog:C,vertexShader:{log:N,prefix:x},fragmentShader:{log:R,prefix:p}})}i.deleteShader(M),i.deleteShader(S),y=new ra(i,m),T=r1(i,m)}let y;this.getUniforms=function(){return y===void 0&&b(this),y};let T;this.getAttributes=function(){return T===void 0&&b(this),T};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=i.getProgramParameter(m,Z_)),D},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=K_++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=S,this}var x1=0,uf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ff(e),t.set(e,n)),n}},ff=class{constructor(e){this.id=x1++,this.code=e,this.usedTimes=0}};function v1(s){return s===Os||s===xo||s===vo}function y1(s,e,t,n,i,r){let o=new Ga,c=new uf,a=new Set,l=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(y){return a.add(y),y===0?"uv":`uv${y}`}function m(y,T,D,E,U,O){let w=E.fog,C=U.geometry,N=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?E.environment:null,R=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,A=e.get(y.envMap||N,R),P=u[y.type],F=n.precision;y.precision!==null&&(F=n.getMaxPrecision(y.precision),F!==y.precision&&De("WebGLProgram.getParameters:",y.precision,"not supported, using",F,"instead."));let B=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,V=B!==void 0?B.length:0,X=0;C.morphAttributes.position!==void 0&&(X=1),C.morphAttributes.normal!==void 0&&(X=2),C.morphAttributes.color!==void 0&&(X=3);let K,W,J,re;if(P){let be=Yi[P];K=be.vertexShader,W=be.fragmentShader}else{K=y.vertexShader,W=y.fragmentShader;let be=c.getVertexShaderStage(y),ot=c.getFragmentShaderStage(y);c.update(y,be,ot),J=be.id,re=ot.id}let ue=s.getRenderTarget(),ee=s.state.buffers.depth.getReversed(),fe=U.isInstancedMesh===!0,Ge=U.isBatchedMesh===!0,he=!!y.map,Be=!!y.matcap,Ke=!!A,Oe=Ke&&A.isPMREMTexture===!0,_t=!!y.aoMap,je=!!y.lightMap,At=!!y.bumpMap&&y.wireframe===!1,it=!!y.normalMap,Jt=!!y.displacementMap,zt=!!y.emissiveMap,gn=!!y.metalnessMap,Pn=!!y.roughnessMap,In=y.anisotropy>0,q=y.clearcoat>0,Jn=y.diffuseRoughness>0,kt=y.dispersion>0,Gt=y.retroreflectivity>0,ge=y.iridescence>0,an=y.sheen>0,qe=y.transmission>0,Qe=In&&!!y.anisotropyMap,z=q&&!!y.clearcoatMap,I=q&&!!y.clearcoatNormalMap,Y=q&&!!y.clearcoatRoughnessMap,oe=Jn&&!!y.diffuseRoughnessMap,se=ge&&!!y.iridescenceMap,pe=ge&&!!y.iridescenceThicknessMap,xe=an&&!!y.sheenColorMap,ne=an&&!!y.sheenRoughnessMap,ie=!!y.specularMap,me=!!y.specularColorMap,Re=!!y.specularIntensityMap,k=qe&&!!y.transmissionMap,te=qe&&!!y.thicknessMap,le=!!y.gradientMap,de=!!y.alphaMap,_e=y.alphaTest>0,Me=!!y.alphaHash,Xe=!!y.extensions,ce=ii;y.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(ce=s.toneMapping);let st=Oe?A.isCompressedCubeTexture?A.image[0].mipmaps:A.mipmaps:null,Ne={shaderID:P,shaderType:y.type,shaderName:y.name,vertexShader:K,fragmentShader:W,defines:y.defines,customVertexShaderID:J,customFragmentShaderID:re,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:F,batching:Ge,batchingColor:Ge&&U._colorsTexture!==null,instancing:fe,instancingColor:fe&&U.instanceColor!==null,instancingMorph:fe&&U.morphTexture!==null,outputColorSpace:ue===null?s.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:lt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:he,matcap:Be,envMap:Ke,envMapMode:Ke&&A.mapping,envMapPMREM:Oe,envMapMaxLod:Oe?st.length-1:null,envMapSize:Oe?st[0].width:null,aoMap:_t,lightMap:je,bumpMap:At,normalMap:it,displacementMap:Jt,emissiveMap:zt,normalMapObjectSpace:it&&y.normalMapType===Yp,normalMapTangentSpace:it&&y.normalMapType===Fc,packedNormalMap:it&&y.normalMapType===Fc&&v1(y.normalMap.format),metalnessMap:gn,roughnessMap:Pn,anisotropy:In,anisotropyMap:Qe,clearcoat:q,clearcoatMap:z,clearcoatNormalMap:I,clearcoatRoughnessMap:Y,diffuseRoughness:Jn,diffuseRoughnessMap:oe,dispersion:kt,retroreflection:Gt,iridescence:ge,iridescenceMap:se,iridescenceThicknessMap:pe,sheen:an,sheenColorMap:xe,sheenRoughnessMap:ne,specularMap:ie,specularColorMap:me,specularIntensityMap:Re,transmission:qe,transmissionMap:k,thicknessMap:te,gradientMap:le,opaque:y.transparent===!1&&y.blending===ta&&y.alphaToCoverage===!1,alphaMap:de,alphaTest:_e,alphaHash:Me,combine:y.combine,mapUv:he&&d(y.map.channel),aoMapUv:_t&&d(y.aoMap.channel),lightMapUv:je&&d(y.lightMap.channel),bumpMapUv:At&&d(y.bumpMap.channel),normalMapUv:it&&d(y.normalMap.channel),displacementMapUv:Jt&&d(y.displacementMap.channel),emissiveMapUv:zt&&d(y.emissiveMap.channel),metalnessMapUv:gn&&d(y.metalnessMap.channel),roughnessMapUv:Pn&&d(y.roughnessMap.channel),anisotropyMapUv:Qe&&d(y.anisotropyMap.channel),clearcoatMapUv:z&&d(y.clearcoatMap.channel),clearcoatNormalMapUv:I&&d(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&d(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&d(y.diffuseRoughnessMap.channel),iridescenceMapUv:se&&d(y.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&d(y.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&d(y.sheenColorMap.channel),sheenRoughnessMapUv:ne&&d(y.sheenRoughnessMap.channel),specularMapUv:ie&&d(y.specularMap.channel),specularColorMapUv:me&&d(y.specularColorMap.channel),specularIntensityMapUv:Re&&d(y.specularIntensityMap.channel),transmissionMapUv:k&&d(y.transmissionMap.channel),thicknessMapUv:te&&d(y.thicknessMap.channel),alphaMapUv:de&&d(y.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(it||In),vertexNormals:!!C.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!C.attributes.uv&&(he||de),fog:!!w,useFog:y.fog===!0,fogExp2:!!w&&w.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||C.attributes.normal===void 0&&it===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ee,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:X,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(be=>be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&D.length>0,shadowMapType:s.shadowMap.type,toneMapping:ce,decodeVideoTexture:he&&y.map.isVideoTexture===!0&&lt.getTransfer(y.map.colorSpace)===bt,decodeVideoTextureEmissive:zt&&y.emissiveMap.isVideoTexture===!0&&lt.getTransfer(y.emissiveMap.colorSpace)===bt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===mt,flipSided:y.side===vn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Xe&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&y.extensions.multiDraw===!0||Ge)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ne.vertexUv1s=a.has(1),Ne.vertexUv2s=a.has(2),Ne.vertexUv3s=a.has(3),a.clear(),Ne}function x(y){let T=[];if(y.shaderID?T.push(y.shaderID):(T.push(y.customVertexShaderID),T.push(y.customFragmentShaderID)),y.defines!==void 0)for(let D in y.defines)T.push(D),T.push(y.defines[D]);return y.isRawShaderMaterial===!1&&(p(T,y),g(T,y)),T.push(y.customProgramCacheKey),T.join()}function p(y,T){y.push(T.precision),y.push(T.outputColorSpace),y.push(T.envMapMode),y.push(T.envMapPMREM),y.push(T.envMapMaxLod),y.push(T.envMapSize),y.push(T.mapUv),y.push(T.alphaMapUv),y.push(T.lightMapUv),y.push(T.aoMapUv),y.push(T.bumpMapUv),y.push(T.normalMapUv),y.push(T.displacementMapUv),y.push(T.emissiveMapUv),y.push(T.metalnessMapUv),y.push(T.roughnessMapUv),y.push(T.anisotropyMapUv),y.push(T.clearcoatMapUv),y.push(T.clearcoatNormalMapUv),y.push(T.clearcoatRoughnessMapUv),y.push(T.diffuseRoughnessMapUv),y.push(T.iridescenceMapUv),y.push(T.iridescenceThicknessMapUv),y.push(T.sheenColorMapUv),y.push(T.sheenRoughnessMapUv),y.push(T.specularMapUv),y.push(T.specularColorMapUv),y.push(T.specularIntensityMapUv),y.push(T.transmissionMapUv),y.push(T.thicknessMapUv),y.push(T.combine),y.push(T.fogExp2),y.push(T.sizeAttenuation),y.push(T.morphTargetsCount),y.push(T.numSunLights),y.push(T.numDirLights),y.push(T.numPointLights),y.push(T.numSpotLights),y.push(T.numSpotLightMaps),y.push(T.numHemiLights),y.push(T.numRectAreaLights),y.push(T.numSunLightShadows),y.push(T.numDirLightShadows),y.push(T.numPointLightShadows),y.push(T.numSpotLightShadows),y.push(T.numSpotLightShadowsWithMaps),y.push(T.numLightProbeGrids),y.push(T.shadowMapType),y.push(T.toneMapping),y.push(T.numClippingPlanes),y.push(T.numClipIntersection),y.push(T.depthPacking)}function g(y,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function v(y){let T=u[y.type],D;if(T){let E=Yi[T];D=rm.clone(E.uniforms)}else D=y.uniforms;return D}function _(y,T){let D=h.get(T);return D!==void 0?++D.usedTimes:(D=new g1(s,T,y,i),l.push(D),h.set(T,D)),D}function M(y){if(--y.usedTimes===0){let T=l.indexOf(y);l[T]=l[l.length-1],l.pop(),h.delete(y.cacheKey),y.destroy()}}function S(y){c.remove(y)}function b(){c.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:v,acquireProgram:_,releaseProgram:M,releaseShaderCache:S,programs:l,dispose:b}}function _1(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let c=s.get(o);return c===void 0&&(c={},s.set(o,c)),c}function n(o){s.delete(o)}function i(o,c,a){s.get(o)[c]=a}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function M1(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Tm(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Am(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function c(u,d,m,x,p,g){let v=s[e];return v===void 0?(v={id:u.id,object:u,geometry:d,material:m,materialVariant:o(u),groupOrder:x,renderOrder:u.renderOrder,z:p,group:g},s[e]=v):(v.id=u.id,v.object=u,v.geometry=d,v.material=m,v.materialVariant=o(u),v.groupOrder=x,v.renderOrder=u.renderOrder,v.z=p,v.group=g),e++,v}function a(u,d,m,x,p,g,v){v.reversedDepth===!0&&(p=-p);let _=c(u,d,m,x,p,g);m.transmission>0?n.push(_):m.transparent===!0?i.push(_):t.push(_)}function l(u,d,m,x,p,g){let v=c(u,d,m,x,p,g);m.transmission>0?n.unshift(v):m.transparent===!0?i.unshift(v):t.unshift(v)}function h(u,d){t.length>1&&t.sort(u||M1),n.length>1&&n.sort(d||Tm),i.length>1&&i.sort(d||Tm)}function f(){for(let u=e,d=s.length;u<d;u++){let m=s[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:f,sort:h}}function b1(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new Am,s.set(n,[o])):i>=r.length?(o=new Am,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function S1(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new G,color:new Le};break;case"SpotLight":t={position:new G,direction:new G,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new G,halfWidth:new G,halfHeight:new G};break}return s[e.id]=t,t}}}function w1(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var T1=0;function A1(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function E1(s){let e=new S1,t=w1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new G,r=new Ae,o=new Ae;function c(l){let h=0,f=0,u=0,d=0,m=0,x=0,p=0,g=0,v=0,_=0,M=0,S=0,b=0,y=0,T=0,D=0;l.sort(A1);for(let U=0,O=l.length;U<O;U++){let w=l[U],C=w.color,N=w.intensity,R=w.distance,A=null;if(w.shadow&&w.shadow.map&&(w.shadow.map.texture.format===Os?A=w.shadow.map.texture:A=w.shadow.map.depthTexture||w.shadow.map.texture),w.isAmbientLight)h+=C.r*N,f+=C.g*N,u+=C.b*N;else if(w.isSunLight){let P=e.get(w);if(P.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let F=w.shadow,B=t.get(w);B.shadowIntensity=F.intensity,B.shadowBias=F.bias,B.shadowNormalBias=F.normalBias,B.shadowRadius=F.radius,B.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),n.sunShadow[m]=B,n.sunShadowMap[m]=A;let V=F.getViewportCount();for(let X=0;X<V;X++)n.sunShadowMatrix[x+X]=F.getMatrix(X),n.sunShadowCascade[x+X]=F._cascadeData[X];x+=V,m++}n.sun[d]=P,d++}else if(w.isDirectionalLight){let P=e.get(w);if(P.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let F=w.shadow,B=t.get(w);B.shadowIntensity=F.intensity,B.shadowBias=F.bias,B.shadowNormalBias=F.normalBias,B.shadowRadius=F.radius,B.shadowMapSize=F.mapSize,n.directionalShadow[p]=B,n.directionalShadowMap[p]=A,n.directionalShadowMatrix[p]=w.shadow.matrix,S++}n.directional[p]=P,p++}else if(w.isSpotLight){let P=e.get(w);P.position.setFromMatrixPosition(w.matrixWorld),P.color.copy(C).multiplyScalar(N),P.distance=R,P.coneCos=Math.cos(w.angle),P.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),P.decay=w.decay,n.spot[v]=P;let F=w.shadow;if(w.map&&(n.spotLightMap[T]=w.map,T++,F.updateMatrices(w),w.castShadow&&D++),n.spotLightMatrix[v]=F.matrix,w.castShadow){let B=t.get(w);B.shadowIntensity=F.intensity,B.shadowBias=F.bias,B.shadowNormalBias=F.normalBias,B.shadowRadius=F.radius,B.shadowMapSize=F.mapSize,n.spotShadow[v]=B,n.spotShadowMap[v]=A,y++}v++}else if(w.isRectAreaLight){let P=e.get(w);P.color.copy(C).multiplyScalar(N),P.halfWidth.set(w.width*.5,0,0),P.halfHeight.set(0,w.height*.5,0),n.rectArea[_]=P,_++}else if(w.isPointLight){let P=e.get(w);if(P.color.copy(w.color).multiplyScalar(w.intensity),P.distance=w.distance,P.decay=w.decay,w.castShadow){let F=w.shadow,B=t.get(w);B.shadowIntensity=F.intensity,B.shadowBias=F.bias,B.shadowNormalBias=F.normalBias,B.shadowRadius=F.radius,B.shadowMapSize=F.mapSize,B.shadowCameraNear=F.camera.near,B.shadowCameraFar=F.camera.far,n.pointShadow[g]=B,n.pointShadowMap[g]=A,n.pointShadowMatrix[g]=w.shadow.matrix,b++}n.point[g]=P,g++}else if(w.isHemisphereLight){let P=e.get(w);P.skyColor.copy(w.color).multiplyScalar(N),P.groundColor.copy(w.groundColor).multiplyScalar(N),n.hemi[M]=P,M++}}_>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_FLOAT_1,n.rectAreaLTC2=Se.LTC_FLOAT_2):(n.rectAreaLTC1=Se.LTC_HALF_1,n.rectAreaLTC2=Se.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let E=n.hash;(E.sunLength!==d||E.directionalLength!==p||E.pointLength!==g||E.spotLength!==v||E.rectAreaLength!==_||E.hemiLength!==M||E.numSunShadows!==m||E.numDirectionalShadows!==S||E.numPointShadows!==b||E.numSpotShadows!==y||E.numSpotMaps!==T)&&(n.sun.length=d,n.directional.length=p,n.spot.length=v,n.rectArea.length=_,n.point.length=g,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+T-D,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=D,E.sunLength=d,E.directionalLength=p,E.pointLength=g,E.spotLength=v,E.rectAreaLength=_,E.hemiLength=M,E.numSunShadows=m,E.numDirectionalShadows=S,E.numPointShadows=b,E.numSpotShadows=y,E.numSpotMaps=T,n.version=T1++)}function a(l,h){let f=0,u=0,d=0,m=0,x=0,p=0,g=h.matrixWorldInverse;for(let v=0,_=l.length;v<_;v++){let M=l[v];if(M.isSunLight){let S=n.sun[f];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(g),f++}else if(M.isDirectionalLight){let S=n.directional[u];S.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(g),u++}else if(M.isSpotLight){let S=n.spot[m];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(g),m++}else if(M.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let S=n.point[d];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let S=n.hemi[p];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(g),p++}}}return{setup:c,setupView:a,state:n}}function Em(s){let e=new E1(s),t=[],n=[],i=[];function r(f){h.camera=f,t.length=0,n.length=0,i.length=0}function o(f){f.isLightProbeGrid?i.push(f):t.push(f)}function c(f){n.push(f)}function a(){e.setup(t),i.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function l(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:c}}function R1(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),c;return o===void 0?(c=new Em(s),e.set(i,[c])):r>=o.length?(c=new Em(s),o.push(c)):c=o[r],c}function n(){e=new WeakMap}return{get:t,dispose:n}}var C1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,P1=`uniform sampler2D shadow_pass;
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
}`,I1=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],L1=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Rm=new Ae,Mo=new G,rf=new G;function N1(s,e,t){let n=new Ns,i=new ze,r=new ze,o=new pt,c=new Ds,a=new Vl,l={},h=t.maxTextureSize,f={[Vi]:vn,[vn]:Vi,[mt]:mt},u=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ze},radius:{value:4}},vertexShader:C1,fragmentShader:P1}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new rt;m.setAttribute("position",new Ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new tt(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rr;let g=this.type;this.render=function(b,y,T){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===Tp&&(De("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=rr);let D=s.getRenderTarget(),E=s.getActiveCubeFace(),U=s.getActiveMipmapLevel(),O=s.state;O.setBlending(ar),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let w=g!==this.type;w&&y.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(N=>N.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,N=b.length;C<N;C++){let R=b[C],A=R.shadow;if(A===void 0){De("WebGLShadowMap:",R,"has no shadow.");continue}if(A.autoUpdate===!1&&A.needsUpdate===!1)continue;i.copy(A.mapSize);let P=A.getFrameExtents();i.multiply(P),r.copy(A.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/P.x),i.x=r.x*P.x,A.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/P.y),i.y=r.y*P.y,A.mapSize.y=r.y));let F=s.state.buffers.depth.getReversed();if(A.camera._reversedDepth=F,A.map===null||w===!0){if(A.map!==null&&(A.map.depthTexture!==null&&(A.map.depthTexture.dispose(),A.map.depthTexture=null),A.map.dispose()),this.type===ea){if(R.isPointLight){De("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}A.map=new Ht(i.x,i.y,{format:Os,type:en,minFilter:Ct,magFilter:Ct,generateMipmaps:!1}),A.map.texture.name=R.name+".shadowMap",A.map.depthTexture=new bi(i.x,i.y,pn),A.map.depthTexture.name=R.name+".shadowMapDepth",A.map.depthTexture.format=Oi,A.map.depthTexture.compareFunction=null,A.map.depthTexture.minFilter=Nt,A.map.depthTexture.magFilter=Nt}else R.isPointLight?(A.map=new So(i.x),A.map.depthTexture=new Ka(i.x,$n)):(A.map=new Ht(i.x,i.y),A.map.depthTexture=new bi(i.x,i.y,$n)),A.map.depthTexture.name=R.name+".shadowMap",A.map.depthTexture.format=Oi,this.type===rr?(A.map.depthTexture.compareFunction=F?Xu:qu,A.map.depthTexture.minFilter=Ct,A.map.depthTexture.magFilter=Ct):(A.map.depthTexture.compareFunction=null,A.map.depthTexture.minFilter=Nt,A.map.depthTexture.magFilter=Nt);A.camera.updateProjectionMatrix()}A.map.isWebGLCubeRenderTarget!==!0&&(A.map.width!==i.x||A.map.height!==i.y)&&A.map.setSize(i.x,i.y);let B=A.map.isWebGLCubeRenderTarget?6:A.getViewportCount();R.isPointLight!==!0&&A.updateMatrices(R,T);let V=(A.camera.layers.mask&4294967294)!==0?A.camera.layers:T.layers;for(let X=0;X<B;X++){let K=A.getCamera(X);if(R.isPointLight){let W=A.camera,J=A.matrix,re=R.distance||W.far;re!==W.far&&(W.far=re,W.updateProjectionMatrix()),Mo.setFromMatrixPosition(R.matrixWorld),W.position.copy(Mo),rf.copy(W.position),rf.add(I1[X]),W.up.copy(L1[X]),W.lookAt(rf),W.updateMatrixWorld(),J.makeTranslation(-Mo.x,-Mo.y,-Mo.z),Rm.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),A._frustum.setFromProjectionMatrix(Rm,W.coordinateSystem,W.reversedDepth)}if(A.map.isWebGLCubeRenderTarget)s.setRenderTarget(A.map,X),s.clear();else{X===0&&(s.setRenderTarget(A.map),s.clear());let W=A.getViewport(X);o.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),O.viewport(o)}n=A.getFrustum(X),M(y,T,K,R,V,this.type)}A.isPointLightShadow!==!0&&this.type===ea&&v(A,T),A.needsUpdate=!1}g=this.type,p.needsUpdate=!1,s.setRenderTarget(D,E,U)};function v(b,y){let T=e.update(x);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new Ht(i.x,i.y,{format:Os,type:en}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(y,null,T,u,x,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(y,null,T,d,x,null)}function _(b,y,T,D){let E=null,U=T.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(U!==void 0)E=U;else if(E=T.isPointLight===!0?a:c,s.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let O=E.uuid,w=y.uuid,C=l[O];C===void 0&&(C={},l[O]=C);let N=C[w];N===void 0&&(N=E.clone(),C[w]=N,y.addEventListener("dispose",S)),E=N}if(E.visible=y.visible,E.wireframe=y.wireframe,D===ea?E.side=y.shadowSide!==null?y.shadowSide:y.side:E.side=y.shadowSide!==null?y.shadowSide:f[y.side],E.alphaMap=y.alphaMap,E.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,E.map=y.map,E.clipShadows=y.clipShadows,E.clippingPlanes=y.clippingPlanes,E.clipIntersection=y.clipIntersection,E.displacementMap=y.displacementMap,E.displacementScale=y.displacementScale,E.displacementBias=y.displacementBias,E.wireframeLinewidth=y.wireframeLinewidth,E.linewidth=y.linewidth,T.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let O=s.properties.get(E);O.light=T}return E}function M(b,y,T,D,E,U){if(b.visible===!1)return;if(b.layers.test(E)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&U===ea)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,b.matrixWorld);let C=e.update(b),N=b.material;if(Array.isArray(N)){let R=C.groups;for(let A=0,P=R.length;A<P;A++){let F=R[A],B=N[F.materialIndex];if(B&&B.visible){let V=_(b,B,D,U);b.onBeforeShadow(s,b,y,T,C,V,F),s.renderBufferDirect(T,null,C,V,b,F),b.onAfterShadow(s,b,y,T,C,V,F)}}}else if(N.visible){let R=_(b,N,D,U);b.onBeforeShadow(s,b,y,T,C,R,null),s.renderBufferDirect(T,null,C,R,b,null),b.onAfterShadow(s,b,y,T,C,R,null)}}let w=b.children;for(let C=0,N=w.length;C<N;C++)M(w[C],y,T,D,E,U)}function S(b){b.target.removeEventListener("dispose",S);for(let T in l){let D=l[T],E=b.target.uuid;E in D&&(D[E].dispose(),delete D[E])}}}function D1(s,e){function t(){let k=!1,te=new pt,le=null,de=new pt(0,0,0,0);return{setMask:function(_e){le!==_e&&!k&&(s.colorMask(_e,_e,_e,_e),le=_e)},setLocked:function(_e){k=_e},setClear:function(_e,Me,Xe,ce,st){st===!0&&(_e*=ce,Me*=ce,Xe*=ce),te.set(_e,Me,Xe,ce),de.equals(te)===!1&&(s.clearColor(_e,Me,Xe,ce),de.copy(te))},reset:function(){k=!1,le=null,de.set(-1,0,0,0)}}}function n(){let k=!1,te=!1,le=null,de=null,_e=null;return{setReversed:function(Me){if(te!==Me){let Xe=e.get("EXT_clip_control");Me?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT),te=Me;let ce=_e;_e=null,this.setClear(ce)}},getReversed:function(){return te},setTest:function(Me){Me?ee(s.DEPTH_TEST):fe(s.DEPTH_TEST)},setMask:function(Me){le!==Me&&!k&&(s.depthMask(Me),le=Me)},setFunc:function(Me){if(te&&(Me=im[Me]),de!==Me){switch(Me){case Rl:s.depthFunc(s.NEVER);break;case Cl:s.depthFunc(s.ALWAYS);break;case Pl:s.depthFunc(s.LESS);break;case Or:s.depthFunc(s.LEQUAL);break;case Il:s.depthFunc(s.EQUAL);break;case Ll:s.depthFunc(s.GEQUAL);break;case Nl:s.depthFunc(s.GREATER);break;case Dl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}de=Me}},setLocked:function(Me){k=Me},setClear:function(Me){_e!==Me&&(_e=Me,te&&(Me=1-Me),s.clearDepth(Me))},reset:function(){k=!1,le=null,de=null,_e=null,te=!1}}}function i(){let k=!1,te=null,le=null,de=null,_e=null,Me=null,Xe=null,ce=null,st=null;return{setTest:function(Ne){k||(Ne?ee(s.STENCIL_TEST):fe(s.STENCIL_TEST))},setMask:function(Ne){te!==Ne&&!k&&(s.stencilMask(Ne),te=Ne)},setFunc:function(Ne,be,ot){(le!==Ne||de!==be||_e!==ot)&&(s.stencilFunc(Ne,be,ot),le=Ne,de=be,_e=ot)},setOp:function(Ne,be,ot){(Me!==Ne||Xe!==be||ce!==ot)&&(s.stencilOp(Ne,be,ot),Me=Ne,Xe=be,ce=ot)},setLocked:function(Ne){k=Ne},setClear:function(Ne){st!==Ne&&(s.clearStencil(Ne),st=Ne)},reset:function(){k=!1,te=null,le=null,de=null,_e=null,Me=null,Xe=null,ce=null,st=null}}}let r=new t,o=new n,c=new i,a={},l=new WeakMap,h={},f={},u={},d=new WeakMap,m=[],x=null,p=!1,g=null,v=null,_=null,M=null,S=null,b=null,y=null,T=new Le(0,0,0),D=0,E=!1,U=null,O=null,w=null,C=null,N=null,R=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,P=0,F=s.getParameter(s.VERSION);F.indexOf("WebGL")!==-1?(P=parseFloat(/^WebGL (\d)/.exec(F)[1]),A=P>=1):F.indexOf("OpenGL ES")!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),A=P>=2);let B=null,V={},X=s.getParameter(s.SCISSOR_BOX),K=s.getParameter(s.VIEWPORT),W=new pt().fromArray(X),J=new pt().fromArray(K);function re(k,te,le,de){let _e=new Uint8Array(4),Me=s.createTexture();s.bindTexture(k,Me),s.texParameteri(k,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(k,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Xe=0;Xe<le;Xe++)k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY?s.texImage3D(te,0,s.RGBA,1,1,de,0,s.RGBA,s.UNSIGNED_BYTE,_e):s.texImage2D(te+Xe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,_e);return Me}let ue={};ue[s.TEXTURE_2D]=re(s.TEXTURE_2D,s.TEXTURE_2D,1),ue[s.TEXTURE_CUBE_MAP]=re(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[s.TEXTURE_2D_ARRAY]=re(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ue[s.TEXTURE_3D]=re(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),c.setClear(0),ee(s.DEPTH_TEST),o.setFunc(Or),it(!1),Jt(wu),ee(s.CULL_FACE),je(ar);function ee(k){h[k]!==!0&&(s.enable(k),h[k]=!0)}function fe(k){h[k]!==!1&&(s.disable(k),h[k]=!1)}function Ge(k,te){return k===s.FRAMEBUFFER?u[s.DRAW_FRAMEBUFFER]===te&&u[s.READ_FRAMEBUFFER]===te?!1:(s.bindFramebuffer(s.FRAMEBUFFER,te),u[s.DRAW_FRAMEBUFFER]=te,u[s.READ_FRAMEBUFFER]=te,!0):u[k]===te?!1:(s.bindFramebuffer(k,te),u[k]=te,!0)}function he(k){return k===s.FRAMEBUFFER&&(k=s.DRAW_FRAMEBUFFER),u[k]||null}function Be(k,te){let le=m,de=!1;if(k){le=d.get(te),le===void 0&&(le=[],d.set(te,le));let _e=k.textures;if(le.length!==_e.length||le[0]!==s.COLOR_ATTACHMENT0){for(let Me=0,Xe=_e.length;Me<Xe;Me++)le[Me]=s.COLOR_ATTACHMENT0+Me;le.length=_e.length,de=!0}}else le[0]!==s.BACK&&(le[0]=s.BACK,de=!0);de&&s.drawBuffers(le)}function Ke(k){return x!==k?(s.useProgram(k),x=k,!0):!1}let Oe={[or]:s.FUNC_ADD,[Ap]:s.FUNC_SUBTRACT,[Ep]:s.FUNC_REVERSE_SUBTRACT};Oe[Rp]=s.MIN,Oe[Cp]=s.MAX;let _t={[Pp]:s.ZERO,[co]:s.ONE,[Ip]:s.SRC_COLOR,[Eu]:s.SRC_ALPHA,[Op]:s.SRC_ALPHA_SATURATE,[Up]:s.DST_COLOR,[Np]:s.DST_ALPHA,[Lp]:s.ONE_MINUS_SRC_COLOR,[Ru]:s.ONE_MINUS_SRC_ALPHA,[Fp]:s.ONE_MINUS_DST_COLOR,[Dp]:s.ONE_MINUS_DST_ALPHA,[Bp]:s.CONSTANT_COLOR,[zp]:s.ONE_MINUS_CONSTANT_COLOR,[kp]:s.CONSTANT_ALPHA,[Gp]:s.ONE_MINUS_CONSTANT_ALPHA};function je(k,te,le,de,_e,Me,Xe,ce,st,Ne){if(k===ar){p===!0&&(fe(s.BLEND),p=!1);return}if(p===!1&&(ee(s.BLEND),p=!0),k!==Jl){if(k!==g||Ne!==E){if((v!==or||S!==or)&&(s.blendEquation(s.FUNC_ADD),v=or,S=or),Ne)switch(k){case ta:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case lo:s.blendFunc(s.ONE,s.ONE);break;case Tu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Au:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Ye("WebGLState: Invalid blending: ",k);break}else switch(k){case ta:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case lo:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Tu:Ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Au:Ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ye("WebGLState: Invalid blending: ",k);break}_=null,M=null,b=null,y=null,T.set(0,0,0),D=0,g=k,E=Ne}return}_e=_e||te,Me=Me||le,Xe=Xe||de,(te!==v||_e!==S)&&(s.blendEquationSeparate(Oe[te],Oe[_e]),v=te,S=_e),(le!==_||de!==M||Me!==b||Xe!==y)&&(s.blendFuncSeparate(_t[le],_t[de],_t[Me],_t[Xe]),_=le,M=de,b=Me,y=Xe),(ce.equals(T)===!1||st!==D)&&(s.blendColor(ce.r,ce.g,ce.b,st),T.copy(ce),D=st),g=k,E=!1}function At(k,te){k.side===mt?fe(s.CULL_FACE):ee(s.CULL_FACE);let le=k.side===vn;te&&(le=!le),it(le),k.blending===ta&&k.transparent===!1?je(ar):je(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let de=k.stencilWrite;c.setTest(de),de&&(c.setMask(k.stencilWriteMask),c.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),c.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),gn(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ee(s.SAMPLE_ALPHA_TO_COVERAGE):fe(s.SAMPLE_ALPHA_TO_COVERAGE)}function it(k){U!==k&&(k?s.frontFace(s.CW):s.frontFace(s.CCW),U=k)}function Jt(k){k!==Sp?(ee(s.CULL_FACE),k!==O&&(k===wu?s.cullFace(s.BACK):k===wp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):fe(s.CULL_FACE),O=k}function zt(k){k!==w&&(A&&s.lineWidth(k),w=k)}function gn(k,te,le){k?(ee(s.POLYGON_OFFSET_FILL),(C!==te||N!==le)&&(C=te,N=le,o.getReversed()&&(te=-te,le=-le),s.polygonOffset(te,le))):fe(s.POLYGON_OFFSET_FILL)}function Pn(k){k?ee(s.SCISSOR_TEST):fe(s.SCISSOR_TEST)}function In(k){k===void 0&&(k=s.TEXTURE0+R-1),B!==k&&(s.activeTexture(k),B=k)}function q(k,te,le){le===void 0&&(B===null?le=s.TEXTURE0+R-1:le=B);let de=V[le];de===void 0&&(de={type:void 0,texture:void 0},V[le]=de),(de.type!==k||de.texture!==te)&&(B!==le&&(s.activeTexture(le),B=le),s.bindTexture(k,te||ue[k]),de.type=k,de.texture=te)}function Jn(){let k=V[B];k!==void 0&&k.type!==void 0&&(s.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function kt(){try{s.compressedTexImage2D(...arguments)}catch(k){Ye("WebGLState:",k)}}function Gt(){try{s.compressedTexImage3D(...arguments)}catch(k){Ye("WebGLState:",k)}}function ge(){try{s.texSubImage2D(...arguments)}catch(k){Ye("WebGLState:",k)}}function an(){try{s.texSubImage3D(...arguments)}catch(k){Ye("WebGLState:",k)}}function qe(){try{s.compressedTexSubImage2D(...arguments)}catch(k){Ye("WebGLState:",k)}}function Qe(){try{s.compressedTexSubImage3D(...arguments)}catch(k){Ye("WebGLState:",k)}}function z(){try{s.texStorage2D(...arguments)}catch(k){Ye("WebGLState:",k)}}function I(){try{s.texStorage3D(...arguments)}catch(k){Ye("WebGLState:",k)}}function Y(){try{s.texImage2D(...arguments)}catch(k){Ye("WebGLState:",k)}}function oe(){try{s.texImage3D(...arguments)}catch(k){Ye("WebGLState:",k)}}function se(k){return f[k]!==void 0?f[k]:s.getParameter(k)}function pe(k,te){f[k]!==te&&(s.pixelStorei(k,te),f[k]=te)}function xe(k){W.equals(k)===!1&&(s.scissor(k.x,k.y,k.z,k.w),W.copy(k))}function ne(k){J.equals(k)===!1&&(s.viewport(k.x,k.y,k.z,k.w),J.copy(k))}function ie(k,te){let le=l.get(te);le===void 0&&(le=new WeakMap,l.set(te,le));let de=le.get(k);de===void 0&&(de=s.getUniformBlockIndex(te,k.name),s.uniformBlockBinding(te,de,de),le.set(k,de))}function me(k,te,le){let _e=l.get(te).get(k);a[_e]!==le&&(s.bindBufferBase(s.UNIFORM_BUFFER,_e,le),a[_e]=le)}function Re(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},f={},B=null,V={},u={},a={},d=new WeakMap,m=[],x=null,p=!1,g=null,v=null,_=null,M=null,S=null,b=null,y=null,T=new Le(0,0,0),D=0,E=!1,U=null,O=null,w=null,C=null,N=null,W.set(0,0,s.canvas.width,s.canvas.height),J.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),c.reset()}return{buffers:{color:r,depth:o,stencil:c},enable:ee,disable:fe,bindFramebuffer:Ge,getBoundFramebuffer:he,drawBuffers:Be,useProgram:Ke,setBlending:je,setMaterial:At,setFlipSided:it,setCullFace:Jt,setLineWidth:zt,setPolygonOffset:gn,setScissorTest:Pn,activeTexture:In,bindTexture:q,unbindTexture:Jn,compressedTexImage2D:kt,compressedTexImage3D:Gt,texImage2D:Y,texImage3D:oe,pixelStorei:pe,getParameter:se,updateUBOMapping:ie,uniformBlockBinding:me,texStorage2D:z,texStorage3D:I,texSubImage2D:ge,texSubImage3D:an,compressedTexSubImage2D:qe,compressedTexSubImage3D:Qe,scissor:xe,viewport:ne,reset:Re}}function U1(s,e,t,n,i,r,o){let c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ze,h=new WeakMap,f=new Set,u,d=new WeakMap,m=new Set,x=new FinalizationRegistry(z=>m.delete(z)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(z,I){return p?new OffscreenCanvas(z,I):kr("canvas")}function v(z,I,Y){let oe=1,se=Qe(z);if((se.width>Y||se.height>Y)&&(oe=Y/Math.max(se.width,se.height)),oe<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let pe=Math.floor(oe*se.width),xe=Math.floor(oe*se.height);u===void 0&&(u=g(pe,xe));let ne=I?g(pe,xe):u;return ne.width=pe,ne.height=xe,ne.getContext("2d").drawImage(z,0,0,pe,xe),De("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+pe+"x"+xe+")."),ne}else return"data"in z&&De("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),z;return z}function _(z){return z.type===pn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:z.generateMipmaps}function M(z){s.generateMipmap(z)}function S(z){return z.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?s.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(z,I,Y,oe,se,pe=!1){if(z!==null){if(s[z]!==void 0)return s[z];De("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let xe;oe&&(xe=e.get("EXT_texture_norm16"),xe||De("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=I;if(I===s.RED&&(Y===s.FLOAT&&(ne=s.R32F),Y===s.HALF_FLOAT&&(ne=s.R16F),Y===s.UNSIGNED_BYTE&&(ne=s.R8),Y===s.UNSIGNED_SHORT&&xe&&(ne=xe.R16_EXT),Y===s.SHORT&&xe&&(ne=xe.R16_SNORM_EXT)),I===s.RED_INTEGER&&(Y===s.UNSIGNED_BYTE&&(ne=s.R8UI),Y===s.UNSIGNED_SHORT&&(ne=s.R16UI),Y===s.UNSIGNED_INT&&(ne=s.R32UI),Y===s.BYTE&&(ne=s.R8I),Y===s.SHORT&&(ne=s.R16I),Y===s.INT&&(ne=s.R32I)),I===s.RG&&(Y===s.FLOAT&&(ne=s.RG32F),Y===s.HALF_FLOAT&&(ne=s.RG16F),Y===s.UNSIGNED_BYTE&&(ne=s.RG8),Y===s.UNSIGNED_SHORT&&xe&&(ne=xe.RG16_EXT),Y===s.SHORT&&xe&&(ne=xe.RG16_SNORM_EXT)),I===s.RG_INTEGER&&(Y===s.UNSIGNED_BYTE&&(ne=s.RG8UI),Y===s.UNSIGNED_SHORT&&(ne=s.RG16UI),Y===s.UNSIGNED_INT&&(ne=s.RG32UI),Y===s.BYTE&&(ne=s.RG8I),Y===s.SHORT&&(ne=s.RG16I),Y===s.INT&&(ne=s.RG32I)),I===s.RGB_INTEGER&&(Y===s.UNSIGNED_BYTE&&(ne=s.RGB8UI),Y===s.UNSIGNED_SHORT&&(ne=s.RGB16UI),Y===s.UNSIGNED_INT&&(ne=s.RGB32UI),Y===s.BYTE&&(ne=s.RGB8I),Y===s.SHORT&&(ne=s.RGB16I),Y===s.INT&&(ne=s.RGB32I)),I===s.RGBA_INTEGER&&(Y===s.UNSIGNED_BYTE&&(ne=s.RGBA8UI),Y===s.UNSIGNED_SHORT&&(ne=s.RGBA16UI),Y===s.UNSIGNED_INT&&(ne=s.RGBA32UI),Y===s.BYTE&&(ne=s.RGBA8I),Y===s.SHORT&&(ne=s.RGBA16I),Y===s.INT&&(ne=s.RGBA32I)),I===s.RGB&&(Y===s.UNSIGNED_SHORT&&xe&&(ne=xe.RGB16_EXT),Y===s.SHORT&&xe&&(ne=xe.RGB16_SNORM_EXT),Y===s.UNSIGNED_INT_5_9_9_9_REV&&(ne=s.RGB9_E5),Y===s.UNSIGNED_INT_10F_11F_11F_REV&&(ne=s.R11F_G11F_B10F)),I===s.RGBA){let ie=pe?za:lt.getTransfer(se);Y===s.FLOAT&&(ne=s.RGBA32F),Y===s.HALF_FLOAT&&(ne=s.RGBA16F),Y===s.UNSIGNED_BYTE&&(ne=ie===bt?s.SRGB8_ALPHA8:s.RGBA8),Y===s.UNSIGNED_SHORT&&xe&&(ne=xe.RGBA16_EXT),Y===s.SHORT&&xe&&(ne=xe.RGBA16_SNORM_EXT),Y===s.UNSIGNED_SHORT_4_4_4_4&&(ne=s.RGBA4),Y===s.UNSIGNED_SHORT_5_5_5_1&&(ne=s.RGB5_A1)}return(ne===s.R16F||ne===s.R32F||ne===s.RG16F||ne===s.RG32F||ne===s.RGBA16F||ne===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function y(z,I){let Y;return z?I===null||I===$n||I===cr?Y=s.DEPTH24_STENCIL8:I===pn?Y=s.DEPTH32F_STENCIL8:I===ia&&(Y=s.DEPTH24_STENCIL8,De("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===$n||I===cr?Y=s.DEPTH_COMPONENT24:I===pn?Y=s.DEPTH_COMPONENT32F:I===ia&&(Y=s.DEPTH_COMPONENT16),Y}function T(z,I){return _(z)===!0||z.isFramebufferTexture&&z.minFilter!==Nt&&z.minFilter!==Ct?Math.log2(Math.max(I.width,I.height))+1:z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?I.mipmaps.length:1}function D(z){let I=new WeakRef(z);n.get(z).__ref=I,m.add(I),x.register(z,I,I)}function E(z){let I=n.get(z).__ref;I!==void 0&&(m.delete(I),x.unregister(I))}function U(z){w(z.target)}function O(z){C(z.target)}function w(z){z.removeEventListener("dispose",U),E(z),R(z),z.isVideoTexture&&h.delete(z),z.isHTMLTexture&&f.delete(z)}function C(z){z.removeEventListener("dispose",O),E(z),P(z)}function N(){for(let z of m){let I=z.deref();I!==void 0&&(I.isRenderTarget===!0?C(I):w(I))}m.clear(),f.clear()}function R(z){let I=n.get(z);if(I.__webglInit===void 0)return;let Y=z.source,oe=d.get(Y);if(oe){let se=oe[I.__cacheKey];se.usedTimes--,se.usedTimes===0&&A(z),Object.keys(oe).length===0&&d.delete(Y)}n.remove(z)}function A(z){let I=n.get(z);s.deleteTexture(I.__webglTexture);let Y=z.source,oe=d.get(Y);delete oe[I.__cacheKey],o.memory.textures--}function P(z){let I=n.get(z);I.__depthDisposeCallback&&I.__depthDisposeCallback();let Y=z.depthTexture;if(Y&&Y.renderTarget===z&&w(Y),z.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(I.__webglFramebuffer[se]))for(let pe=0;pe<I.__webglFramebuffer[se].length;pe++)s.deleteFramebuffer(I.__webglFramebuffer[se][pe]);else s.deleteFramebuffer(I.__webglFramebuffer[se]);I.__webglDepthbuffer&&s.deleteRenderbuffer(I.__webglDepthbuffer[se])}else{if(Array.isArray(I.__webglFramebuffer))for(let se=0;se<I.__webglFramebuffer.length;se++)s.deleteFramebuffer(I.__webglFramebuffer[se]);else s.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&s.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&s.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let se=0;se<I.__webglColorRenderbuffer.length;se++)I.__webglColorRenderbuffer[se]&&s.deleteRenderbuffer(I.__webglColorRenderbuffer[se]);I.__webglDepthRenderbuffer&&s.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let oe=z.textures;for(let se=0,pe=oe.length;se<pe;se++){let xe=n.get(oe[se]);xe.__webglTexture&&(s.deleteTexture(xe.__webglTexture),o.memory.textures--),n.remove(oe[se])}n.remove(z)}let F=0;function B(){F=0}function V(){return F}function X(z){F=z}function K(){let z=F;return z>=i.maxTextures&&De("WebGLTextures: Trying to use "+(z+1)+" texture units while this GPU supports only "+i.maxTextures),F+=1,z}function W(z){let I=[];return I.push(z.wrapS),I.push(z.wrapT),I.push(z.wrapR||0),I.push(z.magFilter),I.push(z.minFilter),I.push(z.anisotropy),I.push(z.internalFormat),I.push(z.format),I.push(z.type),I.push(z.generateMipmaps),I.push(z.mipmapsAutoUpdate),I.push(z.premultiplyAlpha),I.push(z.flipY),I.push(z.unpackAlignment),I.push(z.colorSpace),I.join()}function J(z,I){let Y=n.get(z);if(z.isVideoTexture&&an(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&Y.__version!==z.version){let oe=z.image;if(oe===null)De("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)De("WebGLRenderer: Texture marked for update but image is incomplete");else{je(Y,z,I);return}}else z.isExternalTexture&&(Y.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,Y.__webglTexture,s.TEXTURE0+I)}function re(z,I){let Y=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&Y.__version!==z.version){je(Y,z,I);return}else z.isExternalTexture&&(Y.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,Y.__webglTexture,s.TEXTURE0+I)}function ue(z,I){let Y=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&Y.__version!==z.version){je(Y,z,I);return}t.bindTexture(s.TEXTURE_3D,Y.__webglTexture,s.TEXTURE0+I)}function ee(z,I){let Y=n.get(z);if(z.version>0&&Y.__version!==z.version){At(Y,z,I);return}t.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture,s.TEXTURE0+I)}let fe={[vi]:s.REPEAT,[Dn]:s.CLAMP_TO_EDGE,[Br]:s.MIRRORED_REPEAT},Ge={[Nt]:s.NEAREST,[na]:s.NEAREST_MIPMAP_NEAREST,[uo]:s.NEAREST_MIPMAP_LINEAR,[Ct]:s.LINEAR,[jl]:s.LINEAR_MIPMAP_NEAREST,[ln]:s.LINEAR_MIPMAP_LINEAR},he={[Zp]:s.NEVER,[Yu]:s.ALWAYS,[Kp]:s.LESS,[qu]:s.LEQUAL,[Jp]:s.EQUAL,[Xu]:s.GEQUAL,[jp]:s.GREATER,[Qp]:s.NOTEQUAL};function Be(z,I){let Y=I.magFilter,oe=I.minFilter;if(I.type===pn&&I.format!==Oi&&I.format!==Hi&&e.has("OES_texture_float_linear")===!1&&((Y!==Nt||oe!==Nt&&oe!==na)&&ei("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=Nt,oe=oe!==Nt&&oe!==Ct&&I.mipmaps.length>0?na:Nt),s.texParameteri(z,s.TEXTURE_WRAP_S,fe[I.wrapS]),s.texParameteri(z,s.TEXTURE_WRAP_T,fe[I.wrapT]),(z===s.TEXTURE_3D||z===s.TEXTURE_2D_ARRAY)&&s.texParameteri(z,s.TEXTURE_WRAP_R,fe[I.wrapR]),s.texParameteri(z,s.TEXTURE_MAG_FILTER,Ge[Y]),s.texParameteri(z,s.TEXTURE_MIN_FILTER,Ge[oe]),I.compareFunction&&(s.texParameteri(z,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(z,s.TEXTURE_COMPARE_FUNC,he[I.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===Nt||I.minFilter!==uo&&I.minFilter!==ln||I.type===pn&&e.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||n.get(I).__currentAnisotropy){let se=e.get("EXT_texture_filter_anisotropic");s.texParameterf(z,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,i.getMaxAnisotropy())),n.get(I).__currentAnisotropy=I.anisotropy}}}function Ke(z,I){let Y=!1;z.__webglInit===void 0&&(z.__webglInit=!0,I.addEventListener("dispose",U),D(I));let oe=I.source,se=d.get(oe);se===void 0&&(se={},d.set(oe,se));let pe=W(I);if(pe!==z.__cacheKey){se[pe]===void 0&&(se[pe]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),se[pe].usedTimes++;let xe=se[z.__cacheKey];xe!==void 0&&(se[z.__cacheKey].usedTimes--,xe.usedTimes===0&&A(I)),z.__cacheKey=pe,z.__webglTexture=se[pe].texture}return Y}function Oe(z,I,Y){return Math.floor(Math.floor(z/Y)/I)}function _t(z,I,Y,oe){let pe=z.updateRanges;if(pe.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,I.width,I.height,Y,oe,I.data);else{pe.sort((Re,k)=>Re.start-k.start);let xe=0;for(let Re=1;Re<pe.length;Re++){let k=pe[xe],te=pe[Re],le=k.start+k.count,de=Oe(te.start,I.width,4),_e=Oe(k.start,I.width,4);te.start<=le+1&&de===_e&&Oe(te.start+te.count-1,I.width,4)===de?k.count=Math.max(k.count,te.start+te.count-k.start):(++xe,pe[xe]=te)}pe.length=xe+1;let ne=t.getParameter(s.UNPACK_ROW_LENGTH),ie=t.getParameter(s.UNPACK_SKIP_PIXELS),me=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,I.width);for(let Re=0,k=pe.length;Re<k;Re++){let te=pe[Re],le=Math.floor(te.start/4),de=Math.ceil(te.count/4),_e=le%I.width,Me=Math.floor(le/I.width),Xe=de,ce=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,_e),t.pixelStorei(s.UNPACK_SKIP_ROWS,Me),t.texSubImage2D(s.TEXTURE_2D,0,_e,Me,Xe,ce,Y,oe,I.data)}z.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,ne),t.pixelStorei(s.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(s.UNPACK_SKIP_ROWS,me)}}function je(z,I,Y){let oe=s.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(oe=s.TEXTURE_2D_ARRAY),I.isData3DTexture&&(oe=s.TEXTURE_3D);let se=Ke(z,I),pe=I.source;t.bindTexture(oe,z.__webglTexture,s.TEXTURE0+Y);let xe=n.get(pe);if(pe.version!==xe.__version||se===!0){if(t.activeTexture(s.TEXTURE0+Y),(typeof ImageBitmap<"u"&&I.image instanceof ImageBitmap)===!1){let ce=lt.getPrimaries(lt.workingColorSpace),st=I.colorSpace===si?null:lt.getPrimaries(I.colorSpace),Ne=I.colorSpace===si||ce===st?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,I.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne)}t.pixelStorei(s.UNPACK_ALIGNMENT,I.unpackAlignment);let ie=v(I.image,!1,i.maxTextureSize);ie=qe(I,ie);let me=r.convert(I.format,I.colorSpace),Re=r.convert(I.type),k=b(I.internalFormat,me,Re,I.normalized,I.colorSpace,I.isVideoTexture);Be(oe,I);let te,le=I.mipmaps,de=I.isVideoTexture!==!0,_e=xe.__version===void 0||se===!0,Me=pe.dataReady,Xe=T(I,ie);if(I.isDepthTexture)k=y(I.format===Hi,I.type),_e&&(de?t.texStorage2D(s.TEXTURE_2D,1,k,ie.width,ie.height):t.texImage2D(s.TEXTURE_2D,0,k,ie.width,ie.height,0,me,Re,null));else if(I.isDataTexture)if(le.length>0){de&&_e&&t.texStorage2D(s.TEXTURE_2D,Xe,k,le[0].width,le[0].height);for(let ce=0,st=le.length;ce<st;ce++)te=le[ce],de?Me&&t.texSubImage2D(s.TEXTURE_2D,ce,0,0,te.width,te.height,me,Re,te.data):t.texImage2D(s.TEXTURE_2D,ce,k,te.width,te.height,0,me,Re,te.data);I.generateMipmaps=!1}else de?(_e&&t.texStorage2D(s.TEXTURE_2D,Xe,k,ie.width,ie.height),Me&&_t(I,ie,me,Re)):t.texImage2D(s.TEXTURE_2D,0,k,ie.width,ie.height,0,me,Re,ie.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){de&&_e&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Xe,k,le[0].width,le[0].height,ie.depth);for(let ce=0,st=le.length;ce<st;ce++)if(te=le[ce],I.format!==sn)if(me!==null)if(de){if(Me)if(I.layerUpdates.size>0){let Ne=nf(te.width,te.height,I.format,I.type);for(let be of I.layerUpdates){let ot=te.data.subarray(be*Ne/te.data.BYTES_PER_ELEMENT,(be+1)*Ne/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ce,0,0,be,te.width,te.height,1,me,ot)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ce,0,0,0,te.width,te.height,ie.depth,me,te.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ce,k,te.width,te.height,ie.depth,0,te.data,0,0);else De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?Me&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ce,0,0,0,te.width,te.height,ie.depth,me,Re,te.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ce,k,te.width,te.height,ie.depth,0,me,Re,te.data);I.layerUpdates.size>0&&I.clearLayerUpdates()}else{de&&_e&&t.texStorage2D(s.TEXTURE_2D,Xe,k,le[0].width,le[0].height);for(let ce=0,st=le.length;ce<st;ce++)te=le[ce],I.format!==sn?me!==null?de?Me&&t.compressedTexSubImage2D(s.TEXTURE_2D,ce,0,0,te.width,te.height,me,te.data):t.compressedTexImage2D(s.TEXTURE_2D,ce,k,te.width,te.height,0,te.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?Me&&t.texSubImage2D(s.TEXTURE_2D,ce,0,0,te.width,te.height,me,Re,te.data):t.texImage2D(s.TEXTURE_2D,ce,k,te.width,te.height,0,me,Re,te.data)}else if(I.isDataArrayTexture)if(de){if(_e&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Xe,k,ie.width,ie.height,ie.depth),Me)if(I.layerUpdates.size>0){let ce=nf(ie.width,ie.height,I.format,I.type);for(let st of I.layerUpdates){let Ne=ie.data.subarray(st*ce/ie.data.BYTES_PER_ELEMENT,(st+1)*ce/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,st,ie.width,ie.height,1,me,Re,Ne)}I.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,me,Re,ie.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,k,ie.width,ie.height,ie.depth,0,me,Re,ie.data);else if(I.isData3DTexture)de?(_e&&t.texStorage3D(s.TEXTURE_3D,Xe,k,ie.width,ie.height,ie.depth),Me&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,me,Re,ie.data)):t.texImage3D(s.TEXTURE_3D,0,k,ie.width,ie.height,ie.depth,0,me,Re,ie.data);else if(I.isFramebufferTexture){if(_e)if(de)t.texStorage2D(s.TEXTURE_2D,Xe,k,ie.width,ie.height);else{let ce=ie.width,st=ie.height;for(let Ne=0;Ne<Xe;Ne++)t.texImage2D(s.TEXTURE_2D,Ne,k,ce,st,0,me,Re,null),ce>>=1,st>>=1}}else if(I.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let ce=s.canvas;if(ce.getAttribute("content")!=="drawable"&&ce.setAttribute("content","drawable"),ie.hasAttribute("drawable")||ie.setAttribute("drawable",""),ie.parentNode!==ce){ce.appendChild(ie),f.add(I),ce.onpaint=ot=>{let tn=ot.changedElements;for(let ui of f)tn.includes(ui.image)&&(ui.needsUpdate=!0)},ce.requestPaint();return}let st;try{st=ce.getElementImageDefaultSize(ie)}catch(ot){if(ot.name!=="InvalidStateError")throw ot;ce.requestPaint();return}let Ne=Math.ceil(st.width),be=Math.ceil(st.height);if(Ne===0||be===0)return;(_e||z.__width!==Ne||z.__height!==be)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Ne,be,0,s.RGBA,s.UNSIGNED_BYTE,null),z.__width=Ne,z.__height=be),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,ie,{width:Ne,height:be}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(le.length>0){if(de&&_e){let ce=Qe(le[0]);t.texStorage2D(s.TEXTURE_2D,Xe,k,ce.width,ce.height)}for(let ce=0,st=le.length;ce<st;ce++)te=le[ce],de?Me&&t.texSubImage2D(s.TEXTURE_2D,ce,0,0,me,Re,te):t.texImage2D(s.TEXTURE_2D,ce,k,me,Re,te);I.generateMipmaps=!1}else if(de){if(_e){let ce=Qe(ie);t.texStorage2D(s.TEXTURE_2D,Xe,k,ce.width,ce.height)}Me&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,me,Re,ie)}else t.texImage2D(s.TEXTURE_2D,0,k,me,Re,ie);_(I)&&I.mipmapsAutoUpdate===!0&&M(oe),xe.__version=pe.version,I.onUpdate&&I.onUpdate(I)}z.__version=I.version}function At(z,I,Y){if(I.image.length!==6)return;let oe=Ke(z,I),se=I.source;t.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+Y);let pe=n.get(se);if(se.version!==pe.__version||oe===!0){t.activeTexture(s.TEXTURE0+Y);let xe=lt.getPrimaries(lt.workingColorSpace),ne=I.colorSpace===si?null:lt.getPrimaries(I.colorSpace),ie=I.colorSpace===si||xe===ne?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,I.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,I.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let me=I.isCompressedTexture||I.image[0].isCompressedTexture,Re=I.image[0]&&I.image[0].isDataTexture,k=[];for(let be=0;be<6;be++)!me&&!Re?k[be]=v(I.image[be],!0,i.maxCubemapSize):k[be]=Re?I.image[be].image:I.image[be],k[be]=qe(I,k[be]);let te=k[0],le=r.convert(I.format,I.colorSpace),de=r.convert(I.type),_e=b(I.internalFormat,le,de,I.normalized,I.colorSpace),Me=I.isVideoTexture!==!0,Xe=pe.__version===void 0||oe===!0,ce=se.dataReady,st=T(I,te);Be(s.TEXTURE_CUBE_MAP,I);let Ne;if(I.isDepthTexture){if(_e=y(I.format===Hi,I.type),Xe)if(Me)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,_e,te.width,te.height);else for(let be=0;be<6;be++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,_e,te.width,te.height,0,le,de,null)}else if(me){Me&&Xe&&t.texStorage2D(s.TEXTURE_CUBE_MAP,st,_e,te.width,te.height);for(let be=0;be<6;be++){Ne=k[be].mipmaps;for(let ot=0;ot<Ne.length;ot++){let tn=Ne[ot];I.format!==sn?le!==null?Me?ce&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,ot,0,0,tn.width,tn.height,le,tn.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,ot,_e,tn.width,tn.height,0,tn.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Me?ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,ot,0,0,tn.width,tn.height,le,de,tn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,ot,_e,tn.width,tn.height,0,le,de,tn.data)}}}else{if(Ne=I.mipmaps,Me&&Xe){Ne.length>0&&st++;let be=Qe(k[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,st,_e,be.width,be.height)}for(let be=0;be<6;be++)if(Re){Me?ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,k[be].width,k[be].height,le,de,k[be].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,_e,k[be].width,k[be].height,0,le,de,k[be].data);for(let ot=0;ot<Ne.length;ot++){let ui=Ne[ot].image[be].image;Me?ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,ot+1,0,0,ui.width,ui.height,le,de,ui.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,ot+1,_e,ui.width,ui.height,0,le,de,ui.data)}}else{Me?ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,le,de,k[be]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,_e,le,de,k[be]);for(let ot=0;ot<Ne.length;ot++){let tn=Ne[ot];Me?ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,ot+1,0,0,le,de,tn.image[be]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,ot+1,_e,le,de,tn.image[be])}}}_(I)&&I.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),pe.__version=se.version,I.onUpdate&&I.onUpdate(I)}z.__version=I.version}function it(z,I,Y,oe,se,pe){let xe=r.convert(Y.format,Y.colorSpace),ne=r.convert(Y.type),ie=b(Y.internalFormat,xe,ne,Y.normalized,Y.colorSpace),me=n.get(I),Re=n.get(Y);if(Re.__renderTarget=I,!me.__hasExternalTextures){let k=Math.max(1,I.width>>pe),te=Math.max(1,I.height>>pe);se===s.TEXTURE_3D||se===s.TEXTURE_2D_ARRAY?t.texImage3D(se,pe,ie,k,te,I.depth,0,xe,ne,null):t.texImage2D(se,pe,ie,k,te,0,xe,ne,null)}t.bindFramebuffer(s.FRAMEBUFFER,z),ge(I)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,oe,se,Re.__webglTexture,0,Gt(I)):(se===s.TEXTURE_2D||se>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,oe,se,Re.__webglTexture,pe),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Jt(z,I,Y){if(s.bindRenderbuffer(s.RENDERBUFFER,z),I.depthBuffer){let oe=I.depthTexture,se=oe&&oe.isDepthTexture?oe.type:null,pe=y(I.stencilBuffer,se),xe=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ge(I)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Gt(I),pe,I.width,I.height):Y?s.renderbufferStorageMultisample(s.RENDERBUFFER,Gt(I),pe,I.width,I.height):s.renderbufferStorage(s.RENDERBUFFER,pe,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,xe,s.RENDERBUFFER,z)}else{let oe=I.textures;for(let se=0;se<oe.length;se++){let pe=oe[se],xe=r.convert(pe.format,pe.colorSpace),ne=r.convert(pe.type),ie=b(pe.internalFormat,xe,ne,pe.normalized,pe.colorSpace);ge(I)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Gt(I),ie,I.width,I.height):Y?s.renderbufferStorageMultisample(s.RENDERBUFFER,Gt(I),ie,I.width,I.height):s.renderbufferStorage(s.RENDERBUFFER,ie,I.width,I.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function zt(z,I,Y){let oe=I.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,z),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let se=n.get(I.depthTexture);se.__renderTarget=I;let pe=oe?I.depthTexture.image[0]:I.depthTexture.image;(!se.__webglTexture||pe.width!==I.width||pe.height!==I.height)&&(pe.width=I.width,pe.height=I.height,I.depthTexture.needsUpdate=!0),oe?ee(I.depthTexture,0):J(I.depthTexture,0);let xe=se.__webglTexture,ne=Gt(I),ie=oe?s.TEXTURE_CUBE_MAP_POSITIVE_X+Y:s.TEXTURE_2D,me=I.depthTexture.format===Hi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(I.depthTexture.format===Oi)ge(I)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,me,ie,xe,0,ne):s.framebufferTexture2D(s.FRAMEBUFFER,me,ie,xe,0);else if(I.depthTexture.format===Hi)ge(I)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,me,ie,xe,0,ne):s.framebufferTexture2D(s.FRAMEBUFFER,me,ie,xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function gn(z){let I=n.get(z),Y=z.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==z.depthTexture){let oe=z.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),oe){let se=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,oe.removeEventListener("dispose",se)};oe.addEventListener("dispose",se),I.__depthDisposeCallback=se}I.__boundDepthTexture=oe}if(z.depthTexture&&!I.__autoAllocateDepthBuffer)if(Y)for(let oe=0;oe<6;oe++)zt(I.__webglFramebuffer[oe],z,oe);else z.texture.mipmaps.length>0?zt(I.__webglFramebuffer[0],z,0):zt(I.__webglFramebuffer,z,0);else if(Y){I.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(s.FRAMEBUFFER,I.__webglFramebuffer[oe]),I.__webglDepthbuffer[oe]===void 0)I.__webglDepthbuffer[oe]=s.createRenderbuffer(),Jt(I.__webglDepthbuffer[oe],z,!1);else{let se=z.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pe=I.__webglDepthbuffer[oe];s.bindRenderbuffer(s.RENDERBUFFER,pe),s.framebufferRenderbuffer(s.FRAMEBUFFER,se,s.RENDERBUFFER,pe)}}else if(z.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,I.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=s.createRenderbuffer(),Jt(I.__webglDepthbuffer,z,!1);else{let se=z.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pe=I.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,pe),s.framebufferRenderbuffer(s.FRAMEBUFFER,se,s.RENDERBUFFER,pe)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Pn(z,I,Y){let oe=n.get(z);I!==void 0&&it(oe.__webglFramebuffer,z,z.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Y!==void 0&&gn(z)}function In(z){let I=z.texture,Y=n.get(z),oe=n.get(I);z.addEventListener("dispose",O),D(z);let se=z.textures,pe=z.isWebGLCubeRenderTarget===!0,xe=se.length>1;if(xe||(oe.__webglTexture===void 0&&(oe.__webglTexture=s.createTexture()),oe.__version=I.version,o.memory.textures++),pe){Y.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(I.mipmaps.length>0){Y.__webglFramebuffer[ne]=[];for(let ie=0;ie<I.mipmaps.length;ie++)Y.__webglFramebuffer[ne][ie]=s.createFramebuffer()}else Y.__webglFramebuffer[ne]=s.createFramebuffer()}else{if(I.mipmaps.length>0){Y.__webglFramebuffer=[];for(let ne=0;ne<I.mipmaps.length;ne++)Y.__webglFramebuffer[ne]=s.createFramebuffer()}else Y.__webglFramebuffer=s.createFramebuffer();if(xe)for(let ne=0,ie=se.length;ne<ie;ne++){let me=n.get(se[ne]);me.__webglTexture===void 0&&(me.__webglTexture=s.createTexture(),o.memory.textures++)}if(z.samples>0&&ge(z)===!1){Y.__webglMultisampledFramebuffer=s.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let ne=0;ne<se.length;ne++){let ie=se[ne];Y.__webglColorRenderbuffer[ne]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Y.__webglColorRenderbuffer[ne]);let me=r.convert(ie.format,ie.colorSpace),Re=r.convert(ie.type),k=b(ie.internalFormat,me,Re,ie.normalized,ie.colorSpace,z.isXRRenderTarget===!0),te=Gt(z);s.renderbufferStorageMultisample(s.RENDERBUFFER,te,k,z.width,z.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ne,s.RENDERBUFFER,Y.__webglColorRenderbuffer[ne])}s.bindRenderbuffer(s.RENDERBUFFER,null),z.depthBuffer&&(Y.__webglDepthRenderbuffer=s.createRenderbuffer(),Jt(Y.__webglDepthRenderbuffer,z,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(pe){t.bindTexture(s.TEXTURE_CUBE_MAP,oe.__webglTexture),Be(s.TEXTURE_CUBE_MAP,I);for(let ne=0;ne<6;ne++)if(I.mipmaps.length>0)for(let ie=0;ie<I.mipmaps.length;ie++)it(Y.__webglFramebuffer[ne][ie],z,I,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ie);else it(Y.__webglFramebuffer[ne],z,I,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);_(I)?M(s.TEXTURE_CUBE_MAP):I.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),t.unbindTexture()}else if(xe){for(let ne=0,ie=se.length;ne<ie;ne++){let me=se[ne],Re=n.get(me),k=s.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(k=z.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(k,Re.__webglTexture),Be(k,me),it(Y.__webglFramebuffer,z,me,s.COLOR_ATTACHMENT0+ne,k,0),_(me)&&M(k)}t.unbindTexture()}else{let ne=s.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(ne=z.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ne,oe.__webglTexture),Be(ne,I),I.mipmaps.length>0)for(let ie=0;ie<I.mipmaps.length;ie++)it(Y.__webglFramebuffer[ie],z,I,s.COLOR_ATTACHMENT0,ne,ie);else it(Y.__webglFramebuffer,z,I,s.COLOR_ATTACHMENT0,ne,0);_(I)?M(ne):I.mipmaps.length>0&&s.texParameteri(ne,s.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),t.unbindTexture()}z.depthBuffer&&gn(z)}function q(z){let I=z.textures;for(let Y=0,oe=I.length;Y<oe;Y++){let se=I[Y];if(_(se)&&se.mipmapsAutoUpdate===!0){let pe=S(z),xe=n.get(se).__webglTexture;t.bindTexture(pe,xe),M(pe),t.unbindTexture()}}}let Jn=[];function kt(z){if(z.samples>0){if(ge(z)===!1){let I=z.textures,Y=z.width,oe=z.height,se=s.COLOR_BUFFER_BIT,pe=z.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xe=n.get(z),ne=I.length>1;if(ne)for(let me=0;me<I.length;me++)t.bindFramebuffer(s.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,xe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),z.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let me=0;me<I.length;me++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(se|=s.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(se|=s.STENCIL_BUFFER_BIT)),ne){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,xe.__webglColorRenderbuffer[me]);let Re=n.get(I[me]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Re,0)}s.blitFramebuffer(0,0,Y,oe,0,0,Y,oe,se,s.NEAREST),a===!0&&(Jn.length=0,Jn.push(s.COLOR_ATTACHMENT0+me),z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&Jn.push(pe),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Jn))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ne)for(let me=0;me<I.length;me++){t.bindFramebuffer(s.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.RENDERBUFFER,xe.__webglColorRenderbuffer[me]);let Re=n.get(I[me]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,xe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.TEXTURE_2D,Re,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&a){let I=z.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[I])}}}function Gt(z){return Math.min(i.maxSamples,z.samples)}function ge(z){let I=n.get(z);return z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function an(z){let I=o.render.frame;h.get(z)!==I&&(h.set(z,I),z.update())}function qe(z,I){let Y=z.colorSpace,oe=z.format,se=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||Y!==Un&&Y!==si&&(lt.getTransfer(Y)===bt?(oe!==sn||se!==Gn)&&De("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ye("WebGLTextures: Unsupported texture color space:",Y)),I}function Qe(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(l.width=z.naturalWidth||z.width,l.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(l.width=z.displayWidth,l.height=z.displayHeight):(l.width=z.width,l.height=z.height),l}this.allocateTextureUnit=K,this.resetTextureUnits=B,this.getTextureUnits=V,this.setTextureUnits=X,this.setTexture2D=J,this.setTexture2DArray=re,this.setTexture3D=ue,this.setTextureCube=ee,this.rebindTextures=Pn,this.setupRenderTarget=In,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=kt,this.setupDepthRenderbuffer=gn,this.setupFrameBufferTexture=it,this.useMultisampledRTT=ge,this.dispose=N}function F1(s,e){function t(n,i=si){let r,o=lt.getTransfer(i);if(n===Gn)return s.UNSIGNED_BYTE;if(n===ec)return s.UNSIGNED_SHORT_4_4_4_4;if(n===tc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===ku)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Gu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bu)return s.BYTE;if(n===zu)return s.SHORT;if(n===ia)return s.UNSIGNED_SHORT;if(n===Ql)return s.INT;if(n===$n)return s.UNSIGNED_INT;if(n===pn)return s.FLOAT;if(n===en)return s.HALF_FLOAT;if(n===Vu)return s.ALPHA;if(n===Hu)return s.RGB;if(n===sn)return s.RGBA;if(n===Oi)return s.DEPTH_COMPONENT;if(n===Hi)return s.DEPTH_STENCIL;if(n===nc)return s.RED;if(n===ic)return s.RED_INTEGER;if(n===Os)return s.RG;if(n===sc)return s.RG_INTEGER;if(n===rc)return s.RGBA_INTEGER;if(n===fo||n===po||n===mo||n===go)if(o===bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===fo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===fo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===go)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ac||n===oc||n===lc||n===cc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ac)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===lc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===cc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===hc||n===uc||n===fc||n===dc||n===pc||n===xo||n===mc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===hc||n===uc)return o===bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===dc)return r.COMPRESSED_R11_EAC;if(n===pc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===xo)return r.COMPRESSED_RG11_EAC;if(n===mc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===gc||n===xc||n===vc||n===yc||n===_c||n===Mc||n===bc||n===Sc||n===wc||n===Tc||n===Ac||n===Ec||n===Rc||n===Cc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===gc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===vc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===yc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_c)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Mc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===bc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Sc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Tc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ac)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ec)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Rc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Cc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Pc||n===Ic||n===Lc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Pc)return o===bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ic)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Lc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Nc||n===Dc||n===vo||n===Uc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Nc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Dc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===vo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Uc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===cr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var O1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,B1=`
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

}`,df=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ja(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new dn({vertexShader:O1,fragmentShader:B1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tt(new xn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pf=class extends Bi{constructor(e,t){super();let n=this,i=null,r=1,o=null,c="local-floor",a=1,l=null,h=null,f=null,u=null,d=null,m=null,x=typeof XRWebGLBinding<"u",p=new df,g={},v=t.getContextAttributes(),_=null,M=null,S=[],b=[],y=new ze,T=null,D=null,E=new jt;E.viewport=new pt;let U=new jt;U.viewport=new pt;let O=[E,U],w=new Kl,C=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let J=S[W];return J===void 0&&(J=new Hr,S[W]=J),J.getTargetRaySpace()},this.getControllerGrip=function(W){let J=S[W];return J===void 0&&(J=new Hr,S[W]=J),J.getGripSpace()},this.getHand=function(W){let J=S[W];return J===void 0&&(J=new Hr,S[W]=J),J.getHandSpace()};function R(W){let J=b.indexOf(W.inputSource);if(J===-1)return;let re=S[J];re!==void 0&&(re.update(W.inputSource,W.frame,l||o),re.dispatchEvent({type:W.type,data:W.inputSource}))}function A(){i.removeEventListener("select",R),i.removeEventListener("selectstart",R),i.removeEventListener("selectend",R),i.removeEventListener("squeeze",R),i.removeEventListener("squeezestart",R),i.removeEventListener("squeezeend",R),i.removeEventListener("end",A),i.removeEventListener("inputsourceschange",P);for(let W=0;W<S.length;W++){let J=b[W];J!==null&&(b[W]=null,S[W].disconnect(J))}C=null,N=null,p.reset();for(let W in g)delete g[W];if(e.setRenderTarget(_),d=null,u=null,f=null,i=null,M=null,K.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(y.width,y.height,!1),D!==null){let W=D.camera;W.fov=D.fov,W.zoom=D.zoom,W.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&De("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){c=W,n.isPresenting===!0&&De("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(i,t)),f},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(W){if(i=W,i!==null){if(_=e.getRenderTarget(),i.addEventListener("select",R),i.addEventListener("selectstart",R),i.addEventListener("selectend",R),i.addEventListener("squeeze",R),i.addEventListener("squeezestart",R),i.addEventListener("squeezeend",R),i.addEventListener("end",A),i.addEventListener("inputsourceschange",P),v.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,ue=null,ee=null;v.depth&&(ee=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=v.stencil?Hi:Oi,ue=v.stencil?cr:$n);let fe={colorFormat:t.RGBA8,depthFormat:ee,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(fe),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new Ht(u.textureWidth,u.textureHeight,{format:sn,type:Gn,depthTexture:new bi(u.textureWidth,u.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let re={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,re),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Ht(d.framebufferWidth,d.framebufferHeight,{format:sn,type:Gn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(a),l=null,o=await i.requestReferenceSpace(c),K.setContext(i),K.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function P(W){for(let J=0;J<W.removed.length;J++){let re=W.removed[J],ue=b.indexOf(re);ue>=0&&(b[ue]=null,S[ue].disconnect(re))}for(let J=0;J<W.added.length;J++){let re=W.added[J],ue=b.indexOf(re);if(ue===-1){for(let fe=0;fe<S.length;fe++)if(fe>=b.length){b.push(re),ue=fe;break}else if(b[fe]===null){b[fe]=re,ue=fe;break}if(ue===-1)break}let ee=S[ue];ee&&ee.connect(re)}}function F(W,J){J===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(J.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(i===null)return;let J=W.near,re=W.far;p.texture!==null&&(p.depthNear>0&&(J=p.depthNear),p.depthFar>0&&(re=p.depthFar)),w.near=U.near=E.near=J,w.far=U.far=E.far=re,(C!==w.near||N!==w.far)&&(i.updateRenderState({depthNear:w.near,depthFar:w.far}),C=w.near,N=w.far),w.layers.mask=W.layers.mask|6,E.layers.mask=w.layers.mask&-5,U.layers.mask=w.layers.mask&-3;let ue=W.parent,ee=w.cameras;F(w,ue);for(let fe=0;fe<ee.length;fe++)F(ee[fe],ue);w.projectionMatrix.copy(E.projectionMatrix),w.projectionMatrixInverse.copy(E.projectionMatrixInverse),D===null&&W.isPerspectiveCamera&&(D={camera:W,fov:W.fov,zoom:W.zoom}),B(W,w,ue)};function B(W,J,re){re===null?W.matrix.copy(J.matrixWorld):(W.matrix.copy(re.matrixWorld),W.matrix.invert(),W.matrix.multiply(J.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(J.projectionMatrix),W.projectionMatrixInverse.copy(J.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=er*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(u===null&&d===null))return a},this.setFoveation=function(W){a=W,u!==null&&(u.fixedFoveation=W),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=W)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(w)},this.getCameraTexture=function(W){return g[W]};let V=null;function X(W,J){if(h=J.getViewerPose(l||o),m=J,h!==null){let re=h.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let ue=!1;re.length!==w.cameras.length&&(w.cameras.length=0,ue=!0);for(let he=0;he<re.length;he++){let Be=re[he],Ke=null;if(d!==null)Ke=d.getViewport(Be);else{let _t=f.getViewSubImage(u,Be);Ke=_t.viewport,he===0&&(e.setRenderTargetTextures(M,_t.colorTexture,_t.depthStencilTexture),e.setRenderTarget(M))}let Oe=O[he];Oe===void 0&&(Oe=new jt,Oe.layers.enable(he),Oe.viewport=new pt,O[he]=Oe),Oe.matrix.fromArray(Be.transform.matrix),Oe.matrix.decompose(Oe.position,Oe.quaternion,Oe.scale),Oe.projectionMatrix.fromArray(Be.projectionMatrix),Oe.projectionMatrixInverse.copy(Oe.projectionMatrix).invert(),Oe.viewport.set(Ke.x,Ke.y,Ke.width,Ke.height),he===0&&(w.matrix.copy(Oe.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),ue===!0&&w.cameras.push(Oe)}let ee=i.enabledFeatures;if(ee&&ee.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let he=f.getDepthInformation(re[0]);he&&he.isValid&&he.texture&&p.init(he,i.renderState)}if(ee&&ee.includes("camera-access")&&x){e.state.unbindTexture(),f=n.getBinding();for(let he=0;he<re.length;he++){let Be=re[he].camera;if(Be){let Ke=g[Be];Ke||(Ke=new Ja,g[Be]=Ke);let Oe=f.getCameraImage(Be);Ke.sourceTexture=Oe}}}}for(let re=0;re<S.length;re++){let ue=b[re],ee=S[re];ue!==null&&ee!==void 0&&ee.update(ue,J,l||o)}V&&V(W,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),m=null}let K=new Cm;K.setAnimationLoop(X),this.setAnimationLoop=function(W){V=W},this.dispose=function(){}}},z1=new Ae,zm=new Je;zm.set(-1,0,0,0,1,0,0,0,1);function k1(s,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Qu(s)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function i(p,g,v,_,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),f(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),u(p,g),g.isMeshPhysicalMaterial&&d(p,g,M)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&c(p,g)):g.isPointsMaterial?a(p,g,v,_):g.isSpriteMaterial?l(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===vn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===vn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let v=e.get(g),_=v.envMap,M=v.envMapRotation;_&&(p.envMap.value=_,p.envMapRotation.value.setFromMatrix4(z1.makeRotationFromEuler(M)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(zm),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function c(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function a(p,g,v,_){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*v,p.scale.value=_*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function l(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function f(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,v){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===vn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let v=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function G1(s,e,t,n){let i={},r={};function o(v,_){let M=_.program;n.uniformBlockBinding(v,M,i[v.id])}function c(v,_){let M=i[v.id];M===void 0&&(m(v),M=a(v),i[v.id]=M,v.addEventListener("dispose",p));let S=_.program;n.updateUBOMapping(v,S);let b=e.render.frame;r[v.id]!==b&&(l(v),r[v.id]=b)}function a(v){let _=s.createBuffer(),M=v.__size,S=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,M,S),s.bindBuffer(s.UNIFORM_BUFFER,null),_}function l(v){let _=i[v.id],M=v.uniforms,S=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let b=0,y=M.length;b<y;b++){let T=M[b];if(Array.isArray(T))for(let D=0,E=T.length;D<E;D++)h(T[D],b,D,S);else h(T,b,0,S)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,_,M,S){if(u(v,_,M,S)===!0){let b=v.__offset,y=v.value;if(Array.isArray(y)){let T=0;for(let D=0;D<y.length;D++){let E=y[D],U=x(E,!0);f(E,v.__data,T),T+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else f(y,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,b,v.__data)}}function f(v,_,M){typeof v=="number"||typeof v=="boolean"?_[M]=v:v.isMatrix3?(_[M]=v.elements[0],_[M+1]=v.elements[1],_[M+2]=v.elements[2],_[M+3]=0,_[M+4]=v.elements[3],_[M+5]=v.elements[4],_[M+6]=v.elements[5],_[M+7]=0,_[M+8]=v.elements[6],_[M+9]=v.elements[7],_[M+10]=v.elements[8],_[M+11]=0):ArrayBuffer.isView(v)?_.set(v.subarray(0,_.length-M),M):v.toArray(_,M)}function u(v,_,M,S){let b=v.value,y=_+"_"+M;if(Array.isArray(b)){S[y]===void 0&&(S[y]=[]);let T=S[y],D=!1;for(let E=0;E<b.length;E++)d(b[E],T,E)===!0&&(D=!0);return D}return d(b,S,y)}function d(v,_,M){if(_[M]===void 0)return typeof v=="number"||typeof v=="boolean"?_[M]=v:ArrayBuffer.isView(v)?_[M]=v.slice():_[M]=v.clone(),!0;{let S=_[M];if(typeof v=="number"||typeof v=="boolean"){if(S!==v)return _[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(S.equals(v)===!1)return S.copy(v),!0}}return!1}function m(v){let _=v.uniforms,M=0,S=16;for(let y=0,T=_.length;y<T;y++){let D=Array.isArray(_[y])?_[y]:[_[y]];for(let E=0,U=D.length;E<U;E++){let O=D[E],w=Array.isArray(O.value)?O.value:[O.value],C=Array.isArray(_[y])||Array.isArray(O.value),N=M;for(let A=0,P=w.length;A<P;A++){let F=w[A],B=x(F,C),V=M%S,X=V%B.boundary,K=V+X;M+=X,K!==0&&S-K<B.storage&&(M+=S-K),A===0&&(N=M),M+=B.storage}let R=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new R((M-N)/Float32Array.BYTES_PER_ELEMENT),O.__offset=N}}let b=M%S;return b>0&&(M+=S-b),v.__size=M,v.__cache={},this}function x(v,_){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?De("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):De("WebGLRenderer: Unsupported uniform value type.",v),_===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(v){let _=v.target;_.removeEventListener("dispose",p),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function g(){for(let v in i)s.deleteBuffer(i[v]);i={},r={}}return{bind:o,update:c,dispose:g}}var V1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Xi=null;function H1(){return Xi===null&&(Xi=new ti(V1,16,16,Os,en),Xi.name="DFG_LUT",Xi.minFilter=Ct,Xi.magFilter=Ct,Xi.wrapS=Dn,Xi.wrapT=Dn,Xi.generateMipmaps=!1,Xi.needsUpdate=!0),Xi}var Hc=class{constructor(e={}){let{canvas:t=em(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:c=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Gn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let x=d,p=new Set([rc,sc,ic]),g=new Set([Gn,$n,ia,cr,ec,tc]),v=new Uint32Array(4),_=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,b=null,y=[],T=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,U=!1,O=null,w=null,C=null,N=null;this._outputColorSpace=Mt;let R=0,A=0,P=null,F=-1,B=null,V=new pt,X=new pt,K=null,W=new Le(0),J=0,re=t.width,ue=t.height,ee=1,fe=null,Ge=null,he=new pt(0,0,re,ue),Be=new pt(0,0,re,ue),Ke=!1,Oe=new Ns,_t=new Bl,je=!1,At=!1,it=new Ae,Jt=new G,zt=new pt,gn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pn=!1;function In(){return P===null?ee:1}let q=n;function Jn(L,H){return t.getContext(L,H)}let kt,Gt,ge,an,qe,Qe,z,I,Y,oe,se,pe,xe,ne,ie,me,Re,k,te,le,de,_e,Me;try{let L={alpha:!0,depth:i,stencil:r,antialias:c,premultipliedAlpha:a,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",st,!1),t.addEventListener("webglcontextrestored",Ne,!1),t.addEventListener("webglcontextcreationerror",be,!1),q===null){let H="webgl2";if(q=Jn(H,L),q===null)throw Jn(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xe()}catch(L){throw t.removeEventListener("webglcontextlost",st,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",be,!1),Ye("WebGLRenderer: "+L.message),L}function Xe(){kt=new e_(q),kt.init(),de=new F1(q,kt),Gt=new Hy(q,kt,e,de),ge=new D1(q,kt),Gt.reversedDepthBuffer&&u&&ge.buffers.depth.setReversed(!0),w=q.createFramebuffer(),C=q.createFramebuffer(),N=q.createFramebuffer(),an=new i_(q),qe=new _1,Qe=new U1(q,kt,ge,qe,Gt,de,an),z=new Qy(E),I=new nx(q),_e=new Gy(q,I),Y=new t_(q,I,an,_e),oe=new r_(q,Y,I,_e,an),k=new s_(q,Gt,Qe),ie=new Wy(qe),se=new y1(E,z,kt,Gt,_e,ie),pe=new k1(E,qe),xe=new b1,ne=new R1(kt),Re=new ky(E,z,ge,oe,m,a),me=new N1(E,oe,Gt),Me=new G1(q,an,Gt,ge),te=new Vy(q,kt,an),le=new n_(q,kt,an),an.programs=se.programs,E.capabilities=Gt,E.extensions=kt,E.properties=qe,E.renderLists=xe,E.shadowMap=me,E.state=ge,E.info=an}x!==Gn&&(D=new o_(x,t.width,t.height,c,i,r));let ce=new pf(E,q);this.xr=ce,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let L=kt.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=kt.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(L){L===void 0||L===ee||(ee=L,this.setSize(re,ue,!1))},this.getSize=function(L){return L.set(re,ue)},this.setSize=function(L,H,j=!0){if(ce.isPresenting){De("WebGLRenderer: Can't change size while VR device is presenting.");return}re=L,ue=H,t.width=Math.floor(L*ee),t.height=Math.floor(H*ee),j===!0&&(t.style.width=L+"px",t.style.height=H+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,L,H)},this.getDrawingBufferSize=function(L){return L.set(re*ee,ue*ee).floor()},this.setDrawingBufferSize=function(L,H,j){re=L,ue=H,ee=j,t.width=Math.floor(L*j),t.height=Math.floor(H*j),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,L,H)},this.setEffects=function(L){if(x===Gn){Ye("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let H=0;H<L.length;H++)if(L[H].isOutputPass===!0){De("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(V)},this.getViewport=function(L){return L.copy(he)},this.setViewport=function(L,H,j,$){L.isVector4?he.set(L.x,L.y,L.z,L.w):he.set(L,H,j,$),ge.viewport(V.copy(he).multiplyScalar(In()).round())},this.getScissor=function(L){return L.copy(Be)},this.setScissor=function(L,H,j,$){L.isVector4?Be.set(L.x,L.y,L.z,L.w):Be.set(L,H,j,$),ge.scissor(X.copy(Be).multiplyScalar(In()).round())},this.getScissorTest=function(){return Ke},this.setScissorTest=function(L){ge.setScissorTest(Ke=L)},this.setOpaqueSort=function(L){fe=L},this.setTransparentSort=function(L){Ge=L},this.getClearColor=function(L){return L.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(L=!0,H=!0,j=!0){let $=0;if(L){let Z=!1;if(P!==null){let ve=P.texture.format;Z=p.has(ve)}if(Z){let ve=P.texture.type,Ce=g.has(ve),ye=Re.getClearColor(),we=Re.getClearAlpha(),ke=ye.r,Ze=ye.g,gt=ye.b;Ce?(v[0]=ke,v[1]=Ze,v[2]=gt,v[3]=we,q.clearBufferuiv(q.COLOR,0,v)):(_[0]=ke,_[1]=Ze,_[2]=gt,_[3]=we,q.clearBufferiv(q.COLOR,0,_))}else $|=q.COLOR_BUFFER_BIT}H&&($|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&($|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&q.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),O=L},this.dispose=function(){t.removeEventListener("webglcontextlost",st,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",be,!1),D!==null&&D.dispose(),Re.dispose(),xe.dispose(),ne.dispose(),Qe.dispose(),qe.dispose(),z.dispose(),oe.dispose(),Y.dispose(),_e.dispose(),Me.dispose(),se.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",wd),ce.removeEventListener("sessionend",Td),Ws.stop()};function st(L){L.preventDefault(),ka("WebGLRenderer: Context Lost."),U=!0}function Ne(){ka("WebGLRenderer: Context Restored."),U=!1;let L=an.autoReset,H=me.enabled,j=me.autoUpdate,$=me.needsUpdate,Z=me.type;Xe(),an.autoReset=L,me.enabled=H,me.autoUpdate=j,me.needsUpdate=$,me.type=Z}function be(L){Ye("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function ot(L){let H=L.target;H.removeEventListener("dispose",ot),tn(H)}function tn(L){ui(L),qe.remove(L)}function ui(L){let H=qe.get(L).programs;H!==void 0&&(H.forEach(function(j){se.releaseProgram(j)}),(L.isShaderMaterial||L.isNodeMaterial)&&se.releaseShaderCache(L))}this.renderBufferDirect=function(L,H,j,$,Z,ve){H===null&&(H=gn);let Ce=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,ye=X0(L,H,j,$,Z);ge.setMaterial($,Ce);let we=j.index,ke=1;if($.wireframe===!0){if(we=Y.getWireframeAttribute(j),we===void 0)return;ke=2}let Ze=j.drawRange,gt=j.attributes.position,Ie=Ze.start*ke,dt=(Ze.start+Ze.count)*ke;ve!==null&&(Ie=Math.max(Ie,ve.start*ke),dt=Math.min(dt,(ve.start+ve.count)*ke)),we!==null?(Ie=Math.max(Ie,0),dt=Math.min(dt,we.count)):gt!=null&&(Ie=Math.max(Ie,0),dt=Math.min(dt,gt.count));let Zt=dt-Ie;if(Zt<0||Zt===1/0)return;_e.setup(Z,$,ye,j,we);let Lt,Et=te;if(we!==null&&(Lt=I.get(we),Et=le,Et.setIndex(Lt)),Z.isMesh)$.wireframe===!0?(ge.setLineWidth($.wireframeLinewidth*In()),Et.setMode(q.LINES)):Et.setMode(q.TRIANGLES);else if(Z.isLine){let yn=$.linewidth;yn===void 0&&(yn=1),ge.setLineWidth(yn*In()),Z.isLineSegments?Et.setMode(q.LINES):Z.isLineLoop?Et.setMode(q.LINE_LOOP):Et.setMode(q.LINE_STRIP)}else Z.isPoints?Et.setMode(q.POINTS):Z.isSprite&&Et.setMode(q.TRIANGLES);if(Z.isBatchedMesh)if(kt.get("WEBGL_multi_draw"))Et.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let yn=Z._multiDrawStarts,Pe=Z._multiDrawCounts,Ln=Z._multiDrawCount,yt=we?I.get(we).bytesPerElement:1,qs=qe.get($).currentProgram.getUniforms();for(let _n=0;_n<Ln;_n++)qs.setValue(q,"_gl_DrawID",_n),Et.render(yn[_n]/yt,Pe[_n])}else if(Z.isInstancedMesh)Et.renderInstances(Ie,Zt,Z.count);else if(j.isInstancedBufferGeometry){let yn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Pe=Math.min(j.instanceCount,yn);Et.renderInstances(Ie,Zt,Pe)}else Et.render(Ie,Zt)};function Sd(L,H,j,$){O!==null&&L.isNodeMaterial&&O.setObject($,L),je===!0&&ie.setState(L,j,!1),L.transparent===!0&&L.side===mt&&L.forceSinglePass===!1?(L.side=vn,L.needsUpdate=!0,Aa(L,H,$),L.side=Vi,L.needsUpdate=!0,Aa(L,H,$),L.side=mt):Aa(L,H,$)}this.compile=function(L,H,j=null){j===null&&(j=L),O!==null&&O.renderStart(L,H,j),b=ne.get(j),b.init(H),T.push(b),j.traverseVisible(function(Z){Z.isLight&&Z.layers.test(H.layers)&&(b.pushLight(Z),Z.castShadow&&b.pushShadow(Z))}),L!==j&&L.traverseVisible(function(Z){Z.isLight&&Z.layers.test(H.layers)&&(b.pushLight(Z),Z.castShadow&&b.pushShadow(Z))}),b.setupLights(),O!==null&&O.updateLights(b.state.lightsArray),At=this.localClippingEnabled,je=ie.init(this.clippingPlanes,At),je===!0&&ie.setGlobalState(this.clippingPlanes,H),O!==null&&me.render(b.state.shadowsArray,j,H);let $=new Set;return L.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let ve=Z.material;if(ve)if(Array.isArray(ve))for(let Ce=0;Ce<ve.length;Ce++){let ye=ve[Ce];Sd(ye,j,H,Z),$.add(ye)}else Sd(ve,j,H,Z),$.add(ve)}),b=T.pop(),O!==null&&O.renderEnd(),$},this.compileAsync=function(L,H,j=null){let $=this.compile(L,H,j);return new Promise(Z=>{function ve(){if($.forEach(function(Ce){let we=qe.get(Ce).currentProgram;(we===void 0||we.isReady())&&$.delete(Ce)}),$.size===0){Z(L);return}setTimeout(ve,10)}kt.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let Bh=null;function W0(L){Bh&&Bh(L)}function wd(){Ws.stop()}function Td(){Ws.start()}let Ws=new Cm;Ws.setAnimationLoop(W0),typeof self<"u"&&Ws.setContext(self),this.setAnimationLoop=function(L){Bh=L,ce.setAnimationLoop(L),L===null?Ws.stop():Ws.start()},ce.addEventListener("sessionstart",wd),ce.addEventListener("sessionend",Td),this.render=function(L,H){if(H!==void 0&&H.isCamera!==!0){Ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;O!==null&&O.renderStart(L,H);let j=ce.enabled===!0&&ce.isPresenting===!0,$=D!==null&&(P===null||j)&&D.begin(E,P);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(H),H=ce.getCamera()),L.isScene===!0&&L.onBeforeRender(E,L,H,P),b=ne.get(L,T.length),b.init(H),b.state.textureUnits=Qe.getTextureUnits(),T.push(b),it.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?_t.setFromArrayCamera(H):Oe.setFromProjectionMatrix(it,Qn,H.reversedDepth),At=this.localClippingEnabled,je=ie.init(this.clippingPlanes,At),S=xe.get(L,y.length),S.init(),y.push(S),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){let Ce=E.xr.getDepthSensingMesh();Ce!==null&&zh(Ce,H,-1/0,E.sortObjects)}zh(L,H,0,E.sortObjects),S.finish(),O!==null&&O.updateLights(b.state.lightsArray),E.sortObjects===!0&&S.sort(fe,Ge),Pn=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,Pn&&Re.addToRenderList(S,L),this.info.autoReset===!0&&this.info.reset(),je===!0&&ie.beginShadows();let Z=b.state.shadowsArray;if(me.render(Z,L,H),je===!0&&ie.endShadows(),($&&D.hasRenderPass())===!1){let Ce=S.opaque,ye=S.transmissive;if(b.setupLights(),H.isArrayCamera){let we=H.cameras;if(ye.length>0)for(let ke=0,Ze=we.length;ke<Ze;ke++){let gt=we[ke];Ed(Ce,ye,L,gt)}Pn&&Re.render(L);for(let ke=0,Ze=we.length;ke<Ze;ke++){let gt=we[ke];Ad(S,L,gt,gt.viewport)}}else ye.length>0&&Ed(Ce,ye,L,H),Pn&&Re.render(L),Ad(S,L,H)}P!==null&&A===0&&(Qe.updateMultisampleRenderTarget(P),Qe.updateRenderTargetMipmap(P)),$&&D.end(E),L.isScene===!0&&L.onAfterRender(E,L,H),_e.resetDefaultState(),F=-1,B=null,T.pop(),T.length>0?(b=T[T.length-1],Qe.setTextureUnits(b.state.textureUnits),je===!0&&ie.setGlobalState(E.clippingPlanes,b.state.camera)):b=null,y.pop(),y.length>0?S=y[y.length-1]:S=null,O!==null&&O.renderEnd()};function zh(L,H,j,$){if(L.visible===!1)return;if(L.layers.test(H.layers)){if(L.isGroup)j=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(H);else if(L.isLight)b.pushLight(L),L.castShadow&&b.pushShadow(L);else if(L.isSprite){let Ce=H.isArrayCamera?_t:Oe;if(!L.frustumCulled||L.intersectsFrustum(Ce)){$&&zt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(it);let ye=oe.update(L),we=L.material;we.visible&&S.push(L,ye,we,j,zt.z,null,H)}}else if(L.isMesh||L.isLine||L.isPoints){let Ce=H.isArrayCamera?_t:Oe;if(!L.frustumCulled||L.intersectsFrustum(Ce)){let ye=oe.update(L),we=L.material;if($&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),zt.copy(L.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),zt.copy(ye.boundingSphere.center)),zt.applyMatrix4(L.matrixWorld).applyMatrix4(it)),Array.isArray(we)){let ke=ye.groups;for(let Ze=0,gt=ke.length;Ze<gt;Ze++){let Ie=ke[Ze],dt=we[Ie.materialIndex];dt&&dt.visible&&S.push(L,ye,dt,j,zt.z,Ie,H)}}else we.visible&&S.push(L,ye,we,j,zt.z,null,H)}}}let ve=L.children;for(let Ce=0,ye=ve.length;Ce<ye;Ce++)zh(ve[Ce],H,j,$)}function Ad(L,H,j,$){let{opaque:Z,transmissive:ve,transparent:Ce}=L;b.setupLightsView(j),je===!0&&ie.setGlobalState(E.clippingPlanes,j),$&&ge.viewport(V.copy($)),Z.length>0&&$o(Z,H,j),ve.length>0&&$o(ve,H,j),Ce.length>0&&$o(Ce,H,j),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function Ed(L,H,j,$){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[$.id]===void 0){let Ie=kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[$.id]=new Ht(1,1,{generateMipmaps:!0,type:Ie?en:Gn,minFilter:ln,samples:Math.max(4,Gt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:lt.workingColorSpace})}let ve=b.state.transmissionRenderTarget[$.id],Ce=$.viewport||V;ve.setSize(Ce.z*E.transmissionResolutionScale,Ce.w*E.transmissionResolutionScale);let ye=E.getRenderTarget(),we=E.getActiveCubeFace(),ke=E.getActiveMipmapLevel();E.setRenderTarget(ve),E.getClearColor(W),J=E.getClearAlpha(),J<1&&E.setClearColor(16777215,.5),E.clear(),Pn&&Re.render(j);let Ze=E.toneMapping;E.toneMapping=ii;let gt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),b.setupLightsView($),je===!0&&ie.setGlobalState(E.clippingPlanes,$),$o(L,j,$),Qe.updateMultisampleRenderTarget(ve),Qe.updateRenderTargetMipmap(ve),kt.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let dt=0,Zt=H.length;dt<Zt;dt++){let Lt=H[dt],{object:Et,geometry:yn,material:Pe,group:Ln}=Lt;if(Pe.side===mt&&Et.layers.test($.layers)){let yt=Pe.side;Pe.side=vn,Pe.needsUpdate=!0,Rd(Et,j,$,yn,Pe,Ln),Pe.side=yt,Pe.needsUpdate=!0,Ie=!0}}Ie===!0&&(Qe.updateMultisampleRenderTarget(ve),Qe.updateRenderTargetMipmap(ve))}E.setRenderTarget(ye,we,ke),E.setClearColor(W,J),gt!==void 0&&($.viewport=gt),E.toneMapping=Ze}function $o(L,H,j){let $=H.isScene===!0?H.overrideMaterial:null;for(let Z=0,ve=L.length;Z<ve;Z++){let Ce=L[Z],{object:ye,geometry:we,group:ke}=Ce,Ze=Ce.material;Ze.allowOverride===!0&&$!==null&&(Ze=$),ye.layers.test(j.layers)&&Rd(ye,H,j,we,Ze,ke)}}function Rd(L,H,j,$,Z,ve){O!==null&&Z.isNodeMaterial&&O.setObject(L,Z),L.onBeforeRender(E,H,j,$,Z,ve),L.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),Z.onBeforeRender(E,H,j,$,L,ve),Z.transparent===!0&&Z.side===mt&&Z.forceSinglePass===!1?(Z.side=vn,Z.needsUpdate=!0,E.renderBufferDirect(j,H,$,Z,L,ve),Z.side=Vi,Z.needsUpdate=!0,E.renderBufferDirect(j,H,$,Z,L,ve),Z.side=mt):E.renderBufferDirect(j,H,$,Z,L,ve),L.onAfterRender(E,H,j,$,Z,ve)}function Cd(L){let H=0;for(let j of L)j.texture!==null&&H++;return H}function Aa(L,H,j){H.isScene!==!0&&(H=gn);let $=qe.get(L),Z=b.state.lights,ve=b.state.shadowsArray,Ce=Z.state.version,ye=se.getParameters(L,Z.state,ve,H,j,b.state.lightProbeGridArray),we=se.getProgramCacheKey(ye),ke=$.programs;$.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?H.environment:null,$.fog=H.fog;let Ze=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;$.envMap=z.get(L.envMap||$.environment,Ze),$.envMapRotation=$.environment!==null&&L.envMap===null?H.environmentRotation:L.envMapRotation,ke===void 0&&(L.addEventListener("dispose",ot),ke=new Map,$.programs=ke,$.programVariants=new Map);let gt=ke.get(we);if(gt!==void 0){if($.currentProgram===gt&&$.lightsStateVersion===Ce)return Id(L,ye),gt}else ye.uniforms=se.getUniforms(L),O!==null&&L.isNodeMaterial&&O.build(L,j,ye),L.onBeforeCompile(ye,E),gt=se.acquireProgram(ye,we),ke.set(we,gt),$.uniforms=ye.uniforms;let Ie=$.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Ie.clippingPlanes=ie.uniform),Id(L,ye),$.needsLights=$0(L),$.lightsStateVersion=Ce,$.needsLights&&(Ie.ambientLightColor.value=Z.state.ambient,Ie.sunLights.value=Z.state.sun,Ie.sunLightShadows.value=Z.state.sunShadow,Ie.directionalLights.value=Z.state.directional,Ie.directionalLightShadows.value=Z.state.directionalShadow,Ie.spotLights.value=Z.state.spot,Ie.spotLightShadows.value=Z.state.spotShadow,Ie.rectAreaLights.value=Z.state.rectArea,Ie.ltc_1.value=Z.state.rectAreaLTC1,Ie.ltc_2.value=Z.state.rectAreaLTC2,Ie.pointLights.value=Z.state.point,Ie.pointLightShadows.value=Z.state.pointShadow,Ie.hemisphereLights.value=Z.state.hemi,Ie.sunShadowMatrix.value=Z.state.sunShadowMatrix,Ie.sunShadowCascade.value=Z.state.sunShadowCascade,Ie.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ie.spotLightMatrix.value=Z.state.spotLightMatrix,Ie.spotLightMap.value=Z.state.spotLightMap,Ie.pointShadowMatrix.value=Z.state.pointShadowMatrix),$.numLightProbeGrids=Cd(b.state.lightProbeGridArray),$.currentProgram=gt,$.uniformsList=null,gt}function q0(L,H,j,$,Z){let ve=qe.get(L),Ce=ve.currentProgram.id+","+$+","+Z,ye=ve.programVariants.get(Ce);return ye===void 0?(ye=Aa(L,H,j),ve.programVariants.set(Ce,ye)):(ve.currentProgram=ye,ve.uniformsList=null,ve.outputColorSpace=$,ve.toneMapping=Z),ye}function Pd(L){if(L.uniformsList===null){let H=L.currentProgram.getUniforms();L.uniformsList=ra.seqWithValue(H.seq,L.uniforms)}return L.uniformsList}function Id(L,H){let j=qe.get(L);j.outputColorSpace=H.outputColorSpace,j.batching=H.batching,j.batchingColor=H.batchingColor,j.instancing=H.instancing,j.instancingColor=H.instancingColor,j.instancingMorph=H.instancingMorph,j.skinning=H.skinning,j.morphTargets=H.morphTargets,j.morphNormals=H.morphNormals,j.morphColors=H.morphColors,j.morphTargetsCount=H.morphTargetsCount,j.numClippingPlanes=H.numClippingPlanes,j.numIntersection=H.numClipIntersection,j.vertexAlphas=H.vertexAlphas,j.vertexTangents=H.vertexTangents,j.toneMapping=H.toneMapping}function X0(L,H,j,$,Z){H.isScene!==!0&&(H=gn),Qe.resetTextureUnits();let ve=H.fog,Ce=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?H.environment:null,ye=P===null?E.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:lt.workingColorSpace,we=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,ke=z.get($.envMap||Ce,we),Ze=$.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,gt=!!j.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ie=!!j.morphAttributes.position,dt=!!j.morphAttributes.normal,Zt=!!j.morphAttributes.color,Lt=ii;$.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Lt=E.toneMapping);let Et=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,yn=Et!==void 0?Et.length:0,Pe=qe.get($),Ln=b.state.lights;if(je===!0&&(At===!0||L!==B)){let Ut=L===B&&$.id===F;ie.setState($,L,Ut)}let yt=!1,qs=!1;$.version===Pe.__version?Pe.needsLights&&Pe.lightsStateVersion!==Ln.state.version||Z.isBatchedMesh&&Pe.batching===!1||!Z.isBatchedMesh&&Pe.batching===!0||Z.isBatchedMesh&&Pe.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Pe.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Pe.instancing===!1||!Z.isInstancedMesh&&Pe.instancing===!0||Z.isSkinnedMesh&&Pe.skinning===!1||!Z.isSkinnedMesh&&Pe.skinning===!0||Z.isInstancedMesh&&Pe.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Pe.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Pe.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Pe.instancingMorph===!1&&Z.morphTexture!==null||Pe.envMap!==ke||$.fog===!0&&Pe.fog!==ve||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==ie.numPlanes||Pe.numIntersection!==ie.numIntersection)||Pe.vertexAlphas!==Ze||Pe.vertexTangents!==gt||Pe.morphTargets!==Ie||Pe.morphNormals!==dt||Pe.morphColors!==Zt||Pe.morphTargetsCount!==yn||Pe.numLightProbeGrids!==Cd(b.state.lightProbeGridArray)?yt=!0:(Pe.outputColorSpace!==ye||Pe.toneMapping!==Lt)&&(qs=!0):(yt=!0,Pe.__version=$.version);let _n=Pe.currentProgram;(yt===!0||qs===!0)&&(_n=qs===!0?q0($,H,Z,ye,Lt):Aa($,H,Z),O&&$.isNodeMaterial&&O.onUpdateProgram($,_n,Pe));let Zo=!1,Es=!1,Xs=!1,xt=_n.getUniforms(),fn=Pe.uniforms;if(ge.useProgram(_n.program)&&(Zo=!0,Es=!0,Xs=!0),$.id!==F&&(F=$.id,Es=!0),Zo||B!==L){ge.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),xt.setValue(q,"projectionMatrix",L.projectionMatrix),xt.setValue(q,"viewMatrix",L.matrixWorldInverse);let on=xt.map.cameraPosition;on!==void 0&&on.setValue(q,Jt.setFromMatrixPosition(L.matrixWorld)),Gt.logarithmicDepthBuffer&&xt.setValue(q,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&xt.setValue(q,"isOrthographic",L.isOrthographicCamera===!0),B!==L&&(B=L,Es=!0,Xs=!0)}if(Pe.needsLights&&(Ln.state.sunShadowMap.length>0&&xt.setValue(q,"sunShadowMap",Ln.state.sunShadowMap,Qe),Ln.state.directionalShadowMap.length>0&&xt.setValue(q,"directionalShadowMap",Ln.state.directionalShadowMap,Qe),Ln.state.spotShadowMap.length>0&&xt.setValue(q,"spotShadowMap",Ln.state.spotShadowMap,Qe),Ln.state.pointShadowMap.length>0&&xt.setValue(q,"pointShadowMap",Ln.state.pointShadowMap,Qe)),Z.isSkinnedMesh){xt.setOptional(q,Z,"bindMatrix"),xt.setOptional(q,Z,"bindMatrixInverse");let Ut=Z.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),xt.setValue(q,"boneTexture",Ut.boneTexture,Qe))}Z.isBatchedMesh&&(xt.setOptional(q,Z,"batchingTexture"),xt.setValue(q,"batchingTexture",Z._matricesTexture,Qe),xt.setOptional(q,Z,"batchingIdTexture"),xt.setValue(q,"batchingIdTexture",Z._indirectTexture,Qe),xt.setOptional(q,Z,"batchingColorTexture"),Z._colorsTexture!==null&&xt.setValue(q,"batchingColorTexture",Z._colorsTexture,Qe));let fi=j.morphAttributes;if((fi.position!==void 0||fi.normal!==void 0||fi.color!==void 0)&&k.update(Z,j,_n),(Es||Pe.receiveShadow!==Z.receiveShadow)&&(Pe.receiveShadow=Z.receiveShadow,xt.setValue(q,"receiveShadow",Z.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&H.environment!==null&&(fn.envMapIntensity.value=H.environmentIntensity),fn.dfgLUT!==void 0&&(fn.dfgLUT.value=H1()),Es){if(xt.setValue(q,"toneMappingExposure",E.toneMappingExposure),Pe.needsLights&&Y0(fn,Xs),ve&&$.fog===!0&&pe.refreshFogUniforms(fn,ve),pe.refreshMaterialUniforms(fn,$,ee,ue,b.state.transmissionRenderTarget[L.id]),Pe.needsLights&&Pe.numLightProbeGrids>0){let Ut=M,on=0;for(let Ni of b.state.lightProbeGridArray)Ni.texture!==null&&(Ut.textures[on]=Ni.texture,Ut.min[on]=Ni.boundingBox.min,Ut.max[on]=Ni.boundingBox.max,Ut.resolution[on]=Ni.resolution,Ut.intensity[on]=Ni.intensity,on++);for(let Ni in Ut)Ut[Ni].length=on;fn.probesSH.value=Ut.textures,fn.probesMin.value=Ut.min,fn.probesMax.value=Ut.max,fn.probesResolution.value=Ut.resolution,fn.probesIntensity.value=Ut.intensity}ra.upload(q,Pd(Pe),fn,Qe)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(ra.upload(q,Pd(Pe),fn,Qe),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&xt.setValue(q,"center",Z.center),xt.setValue(q,"modelViewMatrix",Z.modelViewMatrix),xt.setValue(q,"normalMatrix",Z.normalMatrix),xt.setValue(q,"modelMatrix",Z.matrixWorld),$.uniformsGroups!==void 0){let Ut=$.uniformsGroups;for(let on=0,Ni=Ut.length;on<Ni;on++){let Nd=Ut[on];Me.update(Nd,_n),Me.bind(Nd,_n)}}return _n}function Y0(L,H){L.ambientLightColor.needsUpdate=H,L.sunLights.needsUpdate=H,L.sunLightShadows.needsUpdate=H,L.directionalLights.needsUpdate=H,L.directionalLightShadows.needsUpdate=H,L.pointLights.needsUpdate=H,L.pointLightShadows.needsUpdate=H,L.spotLights.needsUpdate=H,L.spotLightShadows.needsUpdate=H,L.rectAreaLights.needsUpdate=H,L.hemisphereLights.needsUpdate=H}function $0(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(L,H,j){let $=qe.get(L);$.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),qe.get(L.texture).__webglTexture=H,qe.get(L.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:j,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,H){let j=qe.get(L);j.__webglFramebuffer=H,j.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(L,H=0,j=0){P=L,R=H,A=j;let $=null,Z=!1,ve=!1;if(L){let ye=qe.get(L);if(ye.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(q.FRAMEBUFFER,ye.__webglFramebuffer),V.copy(L.viewport),X.copy(L.scissor),K=L.scissorTest,ge.viewport(V),ge.scissor(X),ge.setScissorTest(K),F=-1;return}else if(ye.__webglFramebuffer===void 0)Qe.setupRenderTarget(L);else if(ye.__hasExternalTextures)Qe.rebindTextures(L,qe.get(L.texture).__webglTexture,qe.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let Ze=L.depthTexture;if(ye.__boundDepthTexture!==Ze){if(Ze!==null&&qe.has(Ze)&&(L.width!==Ze.image.width||L.height!==Ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qe.setupDepthRenderbuffer(L)}}let we=L.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(ve=!0);let ke=qe.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(ke[H])?$=ke[H][j]:$=ke[H],Z=!0):L.samples>0&&Qe.useMultisampledRTT(L)===!1?$=qe.get(L).__webglMultisampledFramebuffer:Array.isArray(ke)?$=ke[j]:$=ke,V.copy(L.viewport),X.copy(L.scissor),K=L.scissorTest}else V.copy(he).multiplyScalar(ee).round(),X.copy(Be).multiplyScalar(ee).round(),K=Ke;if(j!==0&&($=w),ge.bindFramebuffer(q.FRAMEBUFFER,$)&&ge.drawBuffers(L,$),ge.viewport(V),ge.scissor(X),ge.setScissorTest(K),Z){let ye=qe.get(L.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+H,ye.__webglTexture,j)}else if(ve){let ye=H;for(let we=0;we<L.textures.length;we++){let ke=qe.get(L.textures[we]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+we,ke.__webglTexture,j,ye)}}else if(L!==null&&j!==0){let ye=qe.get(L.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,ye.__webglTexture,j)}F=-1};function Ld(L){let H=qe.get(L);return(H.__readFormat!==L.format||H.__readType!==L.type)&&(H.__readFormat=L.format,H.__readType=L.type,H.__formatReadable=Gt.textureFormatReadable(L.format),H.__typeReadable=Gt.textureTypeReadable(L.type)),H}this.readRenderTargetPixels=function(L,H,j,$,Z,ve,Ce,ye=0){if(!(L&&L.isWebGLRenderTarget)){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=qe.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ce!==void 0&&(we=we[Ce]),Array.isArray(we)&&(we=we[0]),we){let ke=ge.getBoundFramebuffer(q.READ_FRAMEBUFFER);ge.bindFramebuffer(q.READ_FRAMEBUFFER,we);try{let Ze=L.textures[ye],gt=Ze.format,Ie=Ze.type;L.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+ye);let dt=Ld(Ze);if(dt.__formatReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(dt.__typeReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=L.width-$&&j>=0&&j<=L.height-Z&&q.readPixels(H,j,$,Z,de.convert(gt),de.convert(Ie),ve)}finally{ge.bindFramebuffer(q.READ_FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(L,H,j,$,Z,ve,Ce,ye=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=qe.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ce!==void 0&&(we=we[Ce]),Array.isArray(we)&&(we=we[0]),we)if(H>=0&&H<=L.width-$&&j>=0&&j<=L.height-Z){let ke=ge.getBoundFramebuffer(q.READ_FRAMEBUFFER);ge.bindFramebuffer(q.READ_FRAMEBUFFER,we);let Ze=L.textures[ye],gt=Ze.format,Ie=Ze.type;L.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+ye);let dt=Ld(Ze);if(dt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(dt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Zt=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,Zt),q.bufferData(q.PIXEL_PACK_BUFFER,ve.byteLength,q.STREAM_READ),q.readPixels(H,j,$,Z,de.convert(gt),de.convert(Ie),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),ge.bindFramebuffer(q.READ_FRAMEBUFFER,ke);let Lt=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await nm(q,Lt,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,Zt),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,ve),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(Zt),q.deleteSync(Lt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,H=null,j=0){let $=Math.pow(2,-j),Z=Math.floor(L.image.width*$),ve=Math.floor(L.image.height*$),Ce=H!==null?H.x:0,ye=H!==null?H.y:0;Qe.setTexture2D(L,0),ge.activeTexture(q.TEXTURE0),q.copyTexSubImage2D(q.TEXTURE_2D,j,0,0,Ce,ye,Z,ve),ge.unbindTexture()},this.copyTextureToTexture=function(L,H,j=null,$=null,Z=0,ve=0){let Ce,ye,we,ke,Ze,gt,Ie,dt,Zt,Lt=L.isCompressedTexture?L.mipmaps[ve]:L.image;if(j!==null)Ce=j.max.x-j.min.x,ye=j.max.y-j.min.y,we=j.isBox3?j.max.z-j.min.z:1,ke=j.min.x,Ze=j.min.y,gt=j.isBox3?j.min.z:0;else{let xt=Math.pow(2,-Z);Ce=Math.floor(L.width*xt),ye=Math.floor(L.height*xt),L.isDataArrayTexture?we=Lt.depth:L.isData3DTexture?we=Math.floor(Lt.depth*xt):we=1,ke=0,Ze=0,gt=0}$!==null?(Ie=$.x,dt=$.y,Zt=$.z):(Ie=0,dt=0,Zt=0);let Et=de.convert(H.format),yn=de.convert(H.type),Pe;H.isData3DTexture?(Qe.setTexture3D(H,0),Pe=q.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Qe.setTexture2DArray(H,0),Pe=q.TEXTURE_2D_ARRAY):(Qe.setTexture2D(H,0),Pe=q.TEXTURE_2D),ge.activeTexture(q.TEXTURE0),ge.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,H.flipY),ge.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),ge.pixelStorei(q.UNPACK_ALIGNMENT,H.unpackAlignment);let Ln=ge.getParameter(q.UNPACK_ROW_LENGTH),yt=ge.getParameter(q.UNPACK_IMAGE_HEIGHT),qs=ge.getParameter(q.UNPACK_SKIP_PIXELS),_n=ge.getParameter(q.UNPACK_SKIP_ROWS),Zo=ge.getParameter(q.UNPACK_SKIP_IMAGES);ge.pixelStorei(q.UNPACK_ROW_LENGTH,Lt.width),ge.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Lt.height),ge.pixelStorei(q.UNPACK_SKIP_PIXELS,ke),ge.pixelStorei(q.UNPACK_SKIP_ROWS,Ze),ge.pixelStorei(q.UNPACK_SKIP_IMAGES,gt);let Es=L.isDataArrayTexture||L.isData3DTexture,Xs=H.isDataArrayTexture||H.isData3DTexture;if(L.isDepthTexture){let xt=qe.get(L),fn=qe.get(H),fi=qe.get(xt.__renderTarget),Ut=qe.get(fn.__renderTarget);ge.bindFramebuffer(q.READ_FRAMEBUFFER,fi.__webglFramebuffer),ge.bindFramebuffer(q.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let on=0;on<we;on++)Es&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,qe.get(L).__webglTexture,Z,gt+on),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,qe.get(H).__webglTexture,ve,Zt+on)),q.blitFramebuffer(ke,Ze,ke+Ce,Ze+ye,Ie,dt,Ie+Ce,dt+ye,q.DEPTH_BUFFER_BIT,q.NEAREST);ge.bindFramebuffer(q.READ_FRAMEBUFFER,null),ge.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(Z!==0||L.isRenderTargetTexture||qe.has(L)){let xt=qe.get(L),fn=qe.get(H);ge.bindFramebuffer(q.READ_FRAMEBUFFER,C),ge.bindFramebuffer(q.DRAW_FRAMEBUFFER,N);for(let fi=0;fi<we;fi++)Es?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,xt.__webglTexture,Z,gt+fi):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,xt.__webglTexture,Z),Xs?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,fn.__webglTexture,ve,Zt+fi):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,fn.__webglTexture,ve),Z!==0?q.blitFramebuffer(ke,Ze,ke+Ce,Ze+ye,Ie,dt,Ie+Ce,dt+ye,q.COLOR_BUFFER_BIT,q.NEAREST):Xs?q.copyTexSubImage3D(Pe,ve,Ie,dt,Zt+fi,ke,Ze,Ce,ye):q.copyTexSubImage2D(Pe,ve,Ie,dt,ke,Ze,Ce,ye);ge.bindFramebuffer(q.READ_FRAMEBUFFER,null),ge.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Xs?L.isDataTexture||L.isData3DTexture?q.texSubImage3D(Pe,ve,Ie,dt,Zt,Ce,ye,we,Et,yn,Lt.data):H.isCompressedArrayTexture?q.compressedTexSubImage3D(Pe,ve,Ie,dt,Zt,Lt.width,Lt.height,we,Et,Lt.data):q.texSubImage3D(Pe,ve,Ie,dt,Zt,Ce,ye,we,Et,yn,Lt):L.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,ve,Ie,dt,Ce,ye,Et,yn,Lt.data):L.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,ve,Ie,dt,Lt.width,Lt.height,Et,Lt.data):q.texSubImage2D(q.TEXTURE_2D,ve,Ie,dt,Ce,ye,Et,yn,Lt);ge.pixelStorei(q.UNPACK_ROW_LENGTH,Ln),ge.pixelStorei(q.UNPACK_IMAGE_HEIGHT,yt),ge.pixelStorei(q.UNPACK_SKIP_PIXELS,qs),ge.pixelStorei(q.UNPACK_SKIP_ROWS,_n),ge.pixelStorei(q.UNPACK_SKIP_IMAGES,Zo),ve===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&q.generateMipmap(Pe),ge.unbindTexture()},this.initRenderTarget=function(L){qe.get(L).__webglFramebuffer===void 0&&Qe.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?Qe.setTextureCube(L,0):L.isData3DTexture?Qe.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?Qe.setTexture2DArray(L,0):Qe.setTexture2D(L,0),ge.unbindTexture()},this.resetState=function(){R=0,A=0,P=null,ge.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};function It(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},c=s[0].morphTargetsRelative,a=new rt;a.morphTargetsRelative=c;let l=0;for(let h=0;h<s.length;++h){let f=s[h],u=0,d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in f.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(c!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in f.morphAttributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[m].length!==s[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(f.morphAttributes[m]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;a.addGroup(l,m,h),l+=m}}if(t){let h=0,f=[];for(let u=0;u<s.length;++u){let d=s[u].index;for(let m=0;m<d.count;++m)f.push(d.getX(m)+h);h+=s[u].attributes.position.count}a.setIndex(f)}for(let h in r){let f=km(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;a.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){a.morphAttributes=a.morphAttributes||{},a.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][u]);let m=km(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;a.morphAttributes[h].push(m)}}}return a}function km(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){let h=s[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?pn:h.gpuType;if(i===-1&&(i=f),i!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),c=new Ve(o,t,n),a=0;for(let l=0;l<s.length;++l){let h=s[l];if(h.isInterleavedBufferAttribute){let f=a/t;for(let u=0,d=h.count;u<d;u++)for(let m=0;m<t;m++){let x=h.getComponent(u,m);c.setComponent(u+f,m,x)}}else o.set(h.array,a);a+=h.count*t}return i!==void 0&&(c.gpuType=i),c}var W1=new Float64Array(1),zw=new Int32Array(W1.buffer);function mf(s,e){if(e===Wu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===sa||e===yo){let t=s.getIndex();if(t===null){let r=[],o=s.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)r.push(c);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===sa)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function Gm(s){let e=new Map,t=new Map,n=s.clone();return Vm(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,o=e.get(i),c=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=c.map(function(a){return t.get(a)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Vm(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)Vm(s.children[n],e.children[n],t)}var Xc=class extends Gi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new bf(t)}),this.register(function(t){return new Sf(t)}),this.register(function(t){return new wf(t)}),this.register(function(t){return new Nf(t)}),this.register(function(t){return new Df(t)}),this.register(function(t){return new Uf(t)}),this.register(function(t){return new Af(t)}),this.register(function(t){return new Ef(t)}),this.register(function(t){return new Rf(t)}),this.register(function(t){return new Cf(t)}),this.register(function(t){return new Mf(t)}),this.register(function(t){return new Pf(t)}),this.register(function(t){return new Tf(t)}),this.register(function(t){return new Lf(t)}),this.register(function(t){return new If(t)}),this.register(function(t){return new yf(t)}),this.register(function(t){return new Yc(t,ut.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Yc(t,ut.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Ff(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=gs.extractUrlBase(e);o=gs.resolveURL(l,this.path)}else o=gs.extractUrlBase(e);this.manager.itemStart(e);let c=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},a=new Zr(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},c)}catch(h){c(h)}},n,c)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},c={},a=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(a.decode(new Uint8Array(e,0,4))===Ym){try{o[ut.KHR_BINARY_GLTF]=new Of(e)}catch(f){i&&i(f);return}r=JSON.parse(o[ut.KHR_BINARY_GLTF].content)}else r=JSON.parse(a.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Wf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let f=this.pluginCallbacks[h](l);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),c[f.name]=f,o[f.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let f=r.extensionsUsed[h],u=r.extensionsRequired||[];switch(f){case ut.KHR_MATERIALS_UNLIT:o[f]=new _f;break;case ut.KHR_DRACO_MESH_COMPRESSION:o[f]=new Bf(r,this.dracoLoader);break;case ut.KHR_TEXTURE_TRANSFORM:o[f]=new zf;break;case ut.KHR_MESH_QUANTIZATION:o[f]=new kf;break;default:u.indexOf(f)>=0&&c[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}l.setExtensions(o),l.setPlugins(c),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function q1(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function Xt(s,e,t){let n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var ut={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},yf=class{constructor(e){this.parser=e,this.name=ut.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,a=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Le(16777215);a.color!==void 0&&h.setRGB(a.color[0],a.color[1],a.color[2],Un);let f=a.range!==void 0?a.range:0;switch(a.type){case"directional":l=new sr(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new ro(h),l.distance=f;break;case"spot":l=new so(h),l.distance=f,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle!==void 0?a.spot.innerConeAngle:0,a.spot.outerConeAngle=a.spot.outerConeAngle!==void 0?a.spot.outerConeAngle:Math.PI/4,l.angle=a.spot.outerConeAngle,l.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+a.type)}return l.position.set(0,0,0),$i(l,a),a.intensity!==void 0&&(l.intensity=a.intensity),l.name=t.createUniqueName(a.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],c=(r.extensions&&r.extensions[this.name]||{}).light;return c===void 0?null:this._loadLight(c).then(function(a){return n._getNodeRef(t.cache,c,a)})}},_f=class{constructor(){this.name=ut.KHR_MATERIALS_UNLIT}getMaterialType(){return zi}extendParams(e,t,n){let i=[];e.color=new Le(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Un),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Mt))}return Promise.all(i)}},Mf=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Xt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},bf=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Xt(this.parser,e,this.name)!==null?Pt:null}extendMaterialParams(e,t){let n=Xt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ze(r,r)}return Promise.all(i)}},Sf=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Xt(this.parser,e,this.name)!==null?Pt:null}extendMaterialParams(e,t){let n=Xt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},wf=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Xt(this.parser,e,this.name)!==null?Pt:null}extendMaterialParams(e,t){let n=Xt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Tf=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Xt(this.parser,e,this.name)!==null?Pt:null}extendMaterialParams(e,t){let n=Xt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},Af=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_SHEEN}getMaterialType(e){return Xt(this.parser,e,this.name)!==null?Pt:null}extendMaterialParams(e,t){let n=Xt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new Le(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Un)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Mt)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},Ef=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Xt(this.parser,e,this.name)!==null?Pt:null}extendMaterialParams(e,t){let n=Xt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},Rf=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_VOLUME}getMaterialType(e){return Xt(this.parser,e,this.name)!==null?Pt:null}extendMaterialParams(e,t){let n=Xt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Le().setRGB(r[0],r[1],r[2],Un),Promise.all(i)}},Cf=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_IOR}getMaterialType(e){return Xt(this.parser,e,this.name)!==null?Pt:null}extendMaterialParams(e,t){let n=Xt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Pf=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Xt(this.parser,e,this.name)!==null?Pt:null}extendMaterialParams(e,t){let n=Xt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Le().setRGB(r[0],r[1],r[2],Un),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Mt)),Promise.all(i)}},If=class{constructor(e){this.parser=e,this.name=ut.EXT_MATERIALS_BUMP}getMaterialType(e){return Xt(this.parser,e,this.name)!==null?Pt:null}extendMaterialParams(e,t){let n=Xt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},Lf=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Xt(this.parser,e,this.name)!==null?Pt:null}extendMaterialParams(e,t){let n=Xt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},Nf=class{constructor(e){this.parser=e,this.name=ut.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Df=class{constructor(e){this.parser=e,this.name=ut.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],c=i.images[o.source],a=n.textureLoader;if(c.uri){let l=n.options.manager.getHandler(c.uri);l!==null&&(a=l)}return n.loadTextureImage(e,o.source,a)}},Uf=class{constructor(e){this.parser=e,this.name=ut.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],c=i.images[o.source],a=n.textureLoader;if(c.uri){let l=n.options.manager.getHandler(c.uri);l!==null&&(a=l)}return n.loadTextureImage(e,o.source,a)}},Yc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(c){let a=i.byteOffset||0,l=i.byteLength||0,h=i.count,f=i.byteStride,u=new Uint8Array(c,a,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,f,u,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*f);return o.decodeGltfBuffer(new Uint8Array(d),h,f,u,i.mode,i.filter),d})})}else return null}},Ff=class{constructor(e){this.name=ut.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==ri.TRIANGLES&&l.mode!==ri.TRIANGLE_STRIP&&l.mode!==ri.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,c=[],a={};for(let l in o)c.push(this.parser.getDependency("accessor",o[l]).then(h=>(a[l]=h,a[l])));return c.length<1?null:(c.push(this.parser.createNodeMesh(e)),Promise.all(c).then(l=>{let h=l.pop(),f=h.isGroup?h.children:[h],u=l[0].count,d=[];for(let m of f){let x=new Ae,p=new G,g=new ht,v=new G(1,1,1),_=new _i(m.geometry,m.material,u);for(let S=0;S<u;S++)a.TRANSLATION&&p.fromBufferAttribute(a.TRANSLATION,S),a.ROTATION&&g.fromBufferAttribute(a.ROTATION,S),a.SCALE&&v.fromBufferAttribute(a.SCALE,S),_.setMatrixAt(S,x.compose(p,g,v));let M=null;for(let S in a)if(S==="_COLOR_0"){let b=a[S];_.instanceColor=new Kt(b.array,b.itemSize,b.normalized)}else if(S!=="TRANSLATION"&&S!=="ROTATION"&&S!=="SCALE"){if(M===null){let y=_.geometry;M=new rt,M.name=y.name;for(let T in y.attributes)M.setAttribute(T,y.attributes[T]);for(let T in y.morphAttributes)M.morphAttributes[T]=y.morphAttributes[T];y.index!==null&&M.setIndex(y.index),M.morphTargetsRelative=y.morphTargetsRelative;for(let T of y.groups)M.addGroup(T.start,T.count,T.materialIndex);y.boundingBox!==null&&(M.boundingBox=y.boundingBox.clone()),y.boundingSphere!==null&&(M.boundingSphere=y.boundingSphere.clone()),M.drawRange.start=y.drawRange.start,M.drawRange.count=y.drawRange.count,M.userData=Object.assign({},y.userData),_.geometry=M}let b=a[S];M.setAttribute(S,new Kt(b.array,b.itemSize,b.normalized))}Wt.prototype.copy.call(_,m),this.parser.assignFinalMaterial(_),d.push(_)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Ym="glTF",wo=12,Hm={JSON:1313821514,BIN:5130562},Of=class{constructor(e){this.name=ut.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,wo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Ym)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-wo,r=new DataView(e,wo),o=0;for(;o<i;){let c=r.getUint32(o,!0);o+=4;let a=r.getUint32(o,!0);if(o+=4,a===Hm.JSON){let l=new Uint8Array(e,wo+o,c);this.content=n.decode(l)}else if(a===Hm.BIN){let l=wo+o;this.body=e.slice(l,l+c)}o+=c}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Bf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ut.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,c={},a={},l={};for(let h in o){let f=Vf[h]||h.toLowerCase();c[f]=o[h]}for(let h in e.attributes){let f=Vf[h]||h.toLowerCase();if(o[h]!==void 0){let u=n.accessors[e.attributes[h]],d=ca[u.componentType];l[f]=d.name,a[f]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(f,u){i.decodeDracoFile(h,function(d){for(let m in d.attributes){let x=d.attributes[m],p=a[m];p!==void 0&&(x.normalized=p)}f(d)},c,l,Un,u)})})}},zf=class{constructor(){this.name=ut.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},kf=class{constructor(){this.name=ut.KHR_MESH_QUANTIZATION}},$c=class extends ki{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=c*2,l=c*3,h=i-t,f=(n-t)/h,u=f*f,d=u*f,m=e*l,x=m-l,p=-2*d+3*u,g=d-u,v=1-p,_=g-u+f;for(let M=0;M!==c;M++){let S=o[x+M+c],b=o[x+M+a]*h,y=o[m+M+c],T=o[m+M]*h;r[M]=v*S+_*b+p*y+g*T}return r}},X1=new ht,Gf=class extends $c{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return X1.fromArray(r).normalize().toArray(r),r}},ri={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ca={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Wm={9728:Nt,9729:Ct,9984:na,9985:jl,9986:uo,9987:ln},qm={33071:Dn,33648:Br,10497:vi},gf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Vf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Bs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Y1={CUBICSPLINE:void 0,LINEAR:Qs,STEP:js},xf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function $1(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new We({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Vi})),s.DefaultMaterial}function ur(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function $i(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Z1(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let f=e[l];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(i=!0),f.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],c=[],a=[];for(let l=0,h=e.length;l<h;l++){let f=e[l];if(n){let u=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):s.attributes.position;o.push(u)}if(i){let u=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):s.attributes.normal;c.push(u)}if(r){let u=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):s.attributes.color;a.push(u)}}return Promise.all([Promise.all(o),Promise.all(c),Promise.all(a)]).then(function(l){let h=l[0],f=l[1],u=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=f),r&&(s.morphAttributes.color=u),s.morphTargetsRelative=!0,s})}function K1(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function J1(s){let e,t=s.extensions&&s.extensions[ut.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+vf(t.attributes):e=s.indices+":"+vf(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+vf(s.targets[n]);return e}function vf(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Hf(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function j1(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Q1=new Ae,Wf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new q1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let c=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(c)===!0;let a=c.match(/Version\/(\d+)/);i=n&&a?parseInt(a[1],10):-1,r=c.indexOf("Firefox")>-1,o=r?c.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?(this.textureLoader=new no(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new oo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Zr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let c={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return ur(r,c,i),$i(c,i),Promise.all(n._invokeAll(function(a){return a.afterRoot&&a.afterRoot(c)})).then(function(){for(let a of c.scenes)a.updateMatrixWorld();e(c)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let c=0,a=o.length;c<a;c++)e[o[c]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,c)=>{let a=this.associations.get(o);a!=null&&this.associations.set(c,a);for(let[l,h]of o.children.entries())r(h,c.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ut.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(gs.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=gf[i.type],c=ca[i.componentType],a=i.normalized===!0,l=new c(i.count*o);return Promise.resolve(new Ve(l,o,a))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let c=o[0],a=gf[i.type],l=ca[i.componentType],h=l.BYTES_PER_ELEMENT,f=h*a,u=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0,x,p;if(d&&d!==f){let g=Math.floor(u/d),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+g+":"+i.count,_=t.cache.get(v);_||(x=new l(c,g*d,i.count*d/h),_=new yi(x,d/h),t.cache.add(v,_)),p=new Yn(_,a,u%d/h,m)}else c===null?x=new l(i.count*a):x=new l(c,u,i.count*a),p=new Ve(x,a,m);if(i.sparse!==void 0){let g=gf.SCALAR,v=ca[i.sparse.indices.componentType],_=i.sparse.indices.byteOffset||0,M=i.sparse.values.byteOffset||0,S=new v(o[1],_,i.sparse.count*g),b=new l(o[2],M,i.sparse.count*a);c!==null&&(p=new Ve(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let y=0,T=S.length;y<T;y++){let D=S[y];if(p.setX(D,b[y*a]),a>=2&&p.setY(D,b[y*a+1]),a>=3&&p.setZ(D,b[y*a+2]),a>=4&&p.setW(D,b[y*a+3]),a>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=m}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],c=this.textureLoader;if(o.uri){let a=n.manager.getHandler(o.uri);a!==null&&(c=a)}return this.loadTextureImage(e,r,c)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],c=r.images[t],a=(c.uri||c.bufferView)+":"+o.sampler;if(this.textureCache[a])return this.textureCache[a];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||c.name||"",h.name===""&&typeof c.uri=="string"&&c.uri.startsWith("data:image/")===!1&&(h.name=c.uri);let u=(r.samplers||{})[o.sampler]||{};return h.magFilter=Wm[u.magFilter]||Ct,h.minFilter=Wm[u.minFilter]||ln,h.wrapS=qm[u.wrapS]||vi,h.wrapT=qm[u.wrapT]||vi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Nt&&h.minFilter!==Ct,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[a]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=i.images[e],c=self.URL||self.webkitURL,a=o.uri||"",l=!1,h;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)h=n.getDependency("bufferView",o.bufferView).then(function(u){return new Promise(function(d,m){t.parse(u,d,m)})});else{if(o.bufferView!==void 0)a=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:o.mimeType});return a=c.createObjectURL(d),a});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(a).then(function(u){return new Promise(function(d,m){let x=d;t.isImageBitmapLoader===!0&&(x=function(p){let g=new Qt(p);g.needsUpdate=!0,d(g)}),t.load(gs.resolveURL(u,r.path),x,void 0,m)})})}let f=h.then(function(u){return l===!0&&c.revokeObjectURL(a),$i(u,o),u.userData.mimeType=o.mimeType||j1(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",a),u});return this.sourceCache[e]=f,f}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ut.KHR_TEXTURE_TRANSFORM]){let c=n.extensions!==void 0?n.extensions[ut.KHR_TEXTURE_TRANSFORM]:void 0;if(c){let a=r.associations.get(o);o=r.extensions[ut.KHR_TEXTURE_TRANSFORM].extendTexture(o,c),r.associations.set(o,a)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let c="PointsMaterial:"+n.uuid,a=this.cache.get(c);a||(a=new $r,zn.prototype.copy.call(a,n),a.color.copy(n.color),a.map=n.map,a.sizeAttenuation=!1,this.cache.add(c,a)),n=a}else if(e.isLine){let c="LineBasicMaterial:"+n.uuid,a=this.cache.get(c);a||(a=new Yr,zn.prototype.copy.call(a,n),a.color.copy(n.color),a.map=n.map,this.cache.add(c,a)),n=a}if(i||r||o){let c="ClonedMaterial:"+n.uuid+":";i&&(c+="derivative-tangents:"),r&&(c+="vertex-colors:"),o&&(c+="flat-shading:");let a=this.cache.get(c);a||(a=n.clone(),r&&(a.vertexColors=!0),o&&(a.flatShading=!0),i&&(a.normalScale&&(a.normalScale.y*=-1),a.clearcoatNormalScale&&(a.clearcoatNormalScale.y*=-1)),this.cache.add(c,a),this.associations.set(a,this.associations.get(n))),n=a}e.material=n}getMaterialType(){return We}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,c={},a=r.extensions||{},l=[];if(a[ut.KHR_MATERIALS_UNLIT]){let f=i[ut.KHR_MATERIALS_UNLIT];o=f.getMaterialType(),l.push(f.extendParams(c,r,t))}else{let f=r.pbrMetallicRoughness||{};if(c.color=new Le(1,1,1),c.opacity=1,Array.isArray(f.baseColorFactor)){let u=f.baseColorFactor;c.color.setRGB(u[0],u[1],u[2],Un),c.opacity=u[3]}f.baseColorTexture!==void 0&&l.push(t.assignTexture(c,"map",f.baseColorTexture,Mt)),c.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,c.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(c,"metalnessMap",f.metallicRoughnessTexture)),l.push(t.assignTexture(c,"roughnessMap",f.metallicRoughnessTexture))),o=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,c)})))}r.doubleSided===!0&&(c.side=mt);let h=r.alphaMode||xf.OPAQUE;if(h===xf.BLEND?(c.transparent=!0,c.depthWrite=!1):(c.transparent=!1,h===xf.MASK&&(c.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==zi&&(l.push(t.assignTexture(c,"normalMap",r.normalTexture)),c.normalScale=new ze(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;c.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&o!==zi&&(l.push(t.assignTexture(c,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(c.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==zi){let f=r.emissiveFactor;c.emissive=new Le().setRGB(f[0],f[1],f[2],Un)}return r.emissiveTexture!==void 0&&o!==zi&&l.push(t.assignTexture(c,"emissiveMap",r.emissiveTexture,Mt)),Promise.all(l).then(function(){let f=new o(c);return r.name&&(f.name=r.name),$i(f,r),t.associations.set(f,{materials:e}),r.extensions&&ur(i,f,r),f})}createUniqueName(e){let t=Rt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(c){return n[ut.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(c,t).then(function(a){return Xm(a,c,t)})}let o=[];for(let c=0,a=e.length;c<a;c++){let l=e[c],h=J1(l),f=i[h];if(f)o.push(f.promise);else{let u;l.extensions&&l.extensions[ut.KHR_DRACO_MESH_COMPRESSION]?u=r(l):u=Xm(new rt,l,t),l.mode===ri.TRIANGLE_STRIP?u=u.then(d=>mf(d,yo)):l.mode===ri.TRIANGLE_FAN&&(u=u.then(d=>mf(d,sa))),i[h]={primitive:l,promise:u},o.push(u)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,c=[];for(let a=0,l=o.length;a<l;a++){let h=o[a].material===void 0?$1(this.cache):this.getDependency("material",o[a].material);c.push(h)}return c.push(t.loadGeometries(o)),Promise.all(c).then(async function(a){let l=a.slice(0,a.length-1),h=a[a.length-1],f=[];for(let d=0,m=h.length;d<m;d++){let x=h[d],p=o[d],g,v=l[d];if(p.mode===ri.TRIANGLES||p.mode===ri.TRIANGLE_STRIP||p.mode===ri.TRIANGLE_FAN||p.mode===void 0){let _=r.isSkinnedMesh===!0,M=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");_&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=_&&M?new Wa(x,v):new tt(x,v),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(p.mode===ri.LINES)g=new Xa(x,v);else if(p.mode===ri.LINE_STRIP)g=new ir(x,v);else if(p.mode===ri.LINE_LOOP)g=new Ya(x,v);else if(p.mode===ri.POINTS)g=new $a(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(g.geometry.morphAttributes).length>0&&K1(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),$i(g,r),p.extensions&&ur(i,g,p),t.assignFinalMaterial(g),f.push(g)}for(let d=0,m=f.length;d<m;d++)t.associations.set(f[d],{meshes:e,primitives:d});if(f.length===1)return r.extensions&&ur(i,f[0],r),f[0];let u=new Vt;r.extensions&&ur(i,u,r),t.associations.set(u,{meshes:e});for(let d=0,m=f.length;d<m;d++)u.add(f[d]);return u})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new jt(Bc.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new wi(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),$i(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,c=[],a=[];for(let l=0,h=o.length;l<h;l++){let f=o[l];if(f){c.push(f);let u=new Ae;r!==null&&u.fromArray(r.array,l*16),a.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new qa(c,a)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],c=[],a=[],l=[],h=[];for(let f=0,u=i.channels.length;f<u;f++){let d=i.channels[f],m=i.samplers[d.sampler],x=d.target,p=x.node,g=i.parameters!==void 0?i.parameters[m.input]:m.input,v=i.parameters!==void 0?i.parameters[m.output]:m.output;x.node!==void 0&&(o.push(this.getDependency("node",p)),c.push(this.getDependency("accessor",g)),a.push(this.getDependency("accessor",v)),l.push(m),h.push(x))}return Promise.all([Promise.all(o),Promise.all(c),Promise.all(a),Promise.all(l),Promise.all(h)]).then(function(f){let u=f[0],d=f[1],m=f[2],x=f[3],p=f[4],g=[];for(let _=0,M=u.length;_<M;_++){let S=u[_],b=d[_],y=m[_],T=x[_],D=p[_];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let E=n._createAnimationTracks(S,b,y,T,D);if(E)for(let U=0;U<E.length;U++)g.push(E[U])}let v=new to(r,void 0,g);return $i(v,i),v})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(c){if(c.isMesh)for(let a=0,l=i.weights.length;a<l;a++)c.morphTargetInfluences[a]=i.weights[a]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],c=i.children||[];for(let l=0,h=c.length;l<h;l++)o.push(n.getDependency("node",c[l]));let a=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),a]).then(function(l){let h=l[0],f=l[1],u=l[2];u!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(u,Q1)});for(let d=0,m=f.length;d<m;d++)h.add(f[d]);if(h.userData.pivot!==void 0&&f.length>0){let d=h.userData.pivot,m=f[0];h.pivot=new G().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],m.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",c=[],a=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return a&&c.push(a),r.camera!==void 0&&c.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){c.push(l)}),this.nodeCache[e]=Promise.all(c).then(function(l){let h;if(r.isBone===!0?h=new Xr:l.length>1?h=new Vt:l.length===1?h=l[0]:h=new Wt,h!==l[0])for(let f=0,u=l.length;f<u;f++)h.add(l[f]);if(r.name&&(h.userData.name=r.name,h.name=o),$i(h,r),r.extensions&&ur(n,h,r),r.matrix!==void 0){let f=new Ae;f.fromArray(r.matrix),h.applyMatrix4(f)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let f=i.associations.get(h);i.associations.set(h,{...f})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Vt;n.name&&(r.name=i.createUniqueName(n.name)),$i(r,n),n.extensions&&ur(t,r,n);let o=n.nodes||[],c=[];for(let a=0,l=o.length;a<l;a++)c.push(i.getDependency("node",o[a]));return Promise.all(c).then(function(a){for(let h=0,f=a.length;h<f;h++){let u=a[h];u.parent!==null?r.add(Gm(u)):r.add(u)}let l=h=>{let f=new Map;for(let[u,d]of i.associations)(u instanceof zn||u instanceof Qt)&&f.set(u,d);return h.traverse(u=>{let d=i.associations.get(u);d!=null&&f.set(u,d)}),f};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],c=e.name?e.name:e.uuid,a=[];function l(d){d.morphTargetInfluences&&a.push(d.name?d.name:d.uuid)}Bs[r.path]===Bs.weights?(l(e),e.isGroup&&e.children.forEach(l)):a.push(c);let h;switch(Bs[r.path]){case Bs.weights:h=ds;break;case Bs.rotation:h=ps;break;case Bs.translation:case Bs.scale:h=Us;break;default:n.itemSize===1?h=ds:h=Us;break}let f=i.interpolation!==void 0?Y1[i.interpolation]:Qs,u=this._getArrayFromAccessor(n);for(let d=0,m=a.length;d<m;d++){let x=new h(a[d]+"."+Bs[r.path],t.array,u,f);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Hf(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof ps?Gf:$c;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function eM(s,e,t){let n=e.attributes,i=new Xn;if(n.POSITION!==void 0){let c=t.json.accessors[n.POSITION],a=c.min,l=c.max;if(a!==void 0&&l!==void 0){if(i.set(new G(a[0],a[1],a[2]),new G(l[0],l[1],l[2])),c.normalized){let h=Hf(ca[c.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let c=new G,a=new G;for(let l=0,h=r.length;l<h;l++){let f=r[l];if(f.POSITION!==void 0){let u=t.json.accessors[f.POSITION],d=u.min,m=u.max;if(d!==void 0&&m!==void 0){if(a.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),a.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),a.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),u.normalized){let x=Hf(ca[u.componentType]);a.multiplyScalar(x)}c.max(a)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(c)}s.boundingBox=i;let o=new Bn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Xm(s,e,t){let n=e.attributes,i=[];function r(o,c){return t.getDependency("accessor",o).then(function(a){s.setAttribute(c,a)})}for(let o in n){let c=Vf[o]||o.toLowerCase();c in s.attributes||i.push(r(n[o],c))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(c){s.setIndex(c)});i.push(o)}return lt.workingColorSpace!==Un&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${lt.workingColorSpace}" not supported.`),$i(s,e),eM(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Z1(s,e.targets,t):s})}var Zi=nt,et={uTime:{value:0},uNight:{value:0},uWet:{value:0},uSun:{value:new G(1,.2,0)},uSunCol:{value:new Le},uFog:{value:new pt(22e-5,160,.9,0)},uHaze:{value:new Le},uHazeSun:{value:new Le},uBounce:{value:new Le},uGlow:{value:new Le},tVis:{value:null},uVis:{value:new pt},tLocal:{value:null},uLocal:{value:new pt(0,0,1/320,0)},tRefl:{value:null},uRefl:{value:new pt(0,1,1,0)}},qf=`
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
`;Zi.fog_pars_vertex="";Zi.fog_vertex="";Zi.fog_pars_fragment=qf+`
vec3 gWP; float gVis=1.; float gWetMirror=0.; vec3 gLocalN; float gSunMul=1.; float gLocalMul=1.;
float inBox(vec3 c,float m){vec2 q=abs(c.xy-.5);return 1.-smoothstep(.5-m,.5-m*.35,max(q.x,q.y));}
`;Zi.fog_fragment="gl_FragColor.rgb=haze(gl_FragColor.rgb,gWP);";Zi.clipping_planes_fragment=`
#ifdef STANDARD
gWP=cameraPosition+(-vViewPosition)*mat3(viewMatrix);
#endif
`;var $m=/#if \( NUM_DIR_LIGHTS > 0 \) && defined\( RE_Direct \)[\s\S]*?#pragma unroll_loop_end\s*#endif/;$m.test(Zi.lights_fragment_begin)||console.error("light chunk changed");Zi.lights_fragment_begin=Zi.lights_fragment_begin.replace($m,`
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
#endif`);Zi.lights_fragment_maps=Zi.lights_fragment_maps+`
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
#endif`;var Zm=new Set;function Ue(s,e,t=""){return Zm.add(s),s.fog=!0,s.onBeforeCompile=n=>{Object.assign(n.uniforms,et),e&&e(n)},s.customProgramCacheKey=()=>t,s}var Km=()=>Zm.forEach(s=>s.needsUpdate=!0);var Zc=new URL("./",document.baseURI).href,Kc="1798705921",Jc=s=>Zc+s+"?v="+Kc,Xf={got:0};async function Vn(s,e=!1){let t=await fetch(Jc(s));if(!t.ok)throw new Error(s+" "+t.status);if(e){let i=await t.arrayBuffer();Xf.got+=i.byteLength;let r=new Uint8Array(i,0,2);return r[0]!==31||r[1]!==139?i:new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}let n=await t.arrayBuffer();return Xf.got+=n.byteLength,n}var Ki=async s=>(await fetch(Jc(s))).json();async function jc(s){let e=await fetch(Jc(s));if(!e.ok)throw new Error(s);let t=await e.blob();return Xf.got+=t.size,createImageBitmap(t,{premultiplyAlpha:"none",colorSpaceConversion:"none"})}var Jm=Jc,Fe=(s,e,t)=>s<e?e:s>t?t:s,Yt=(s,e,t)=>s+(e-s)*t,vt=(s,e,t,n)=>Yt(s,e,1-Math.exp(-t*n)),Ji=(s,e,t)=>(t=Fe((t-s)/(e-s),0,1),t*t*(3-2*t)),ft=s=>{for(;s>Math.PI;)s-=2*Math.PI;for(;s<-Math.PI;)s+=2*Math.PI;return s};var Yf=s=>s-Math.floor(s),$f=new Float32Array(256*4);for(let s=0;s<256;s++){let e=s/255;$f.set([Yf(Math.sin(e*91.7+1)*43758.5453),Yf(Math.sin(e*57.3+4)*43758.5453),Yf(Math.sin(e*33.1+8)*43758.5453),0],s*4)}var tM=`
attribute vec4 aWall; attribute vec4 aSt; varying vec4 vWall; varying vec3 vP; flat varying vec4 vSt; varying vec3 vWN;`,nM=`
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
}`;function jm(s,e){let t=new We({roughness:.8,metalness:0});return Ue(t,n=>{let i=new ti($f,256,1,sn,pn);i.needsUpdate=!0,Object.assign(n.uniforms,{tWC:{value:s},tWN:{value:e},tSeed:{value:i}}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
`+tM).replace("#include <begin_vertex>",`#include <begin_vertex>
vWall=aWall;vSt=aSt;vP=(modelMatrix*vec4(position,1.)).xyz;vWN=normal;`),n.fragmentShader=n.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
`+nM).replace("#include <map_fragment>",`
        vec3 wn=normalize(vWN),wt=normalize(vec3(wn.z,0.,-wn.x)+vec3(1e-5,0.,0.)),wb=cross(wn,wt); vec3 rv=normalize(gWP-cameraPosition); vec3 vt=vec3(dot(rv,wt),dot(rv,wb),dot(rv,wn)); vec3 fc=vec3(.5); gVis=skyVis(gWP,wn);
        facade(fc,vt,length(vViewPosition)); diffuseColor.rgb=fc; totalEmissiveRadiance+=fEmit;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(fRough,.04,1.);").replace("#include <metalnessmap_fragment>","float metalnessFactor=fMetal;").replace("#include <normal_fragment_maps>","normal=normalize((viewMatrix*vec4(normalize(wt*fN.x+wb*fN.y+wn*fN.z),0.)).xyz);"),n.fragmentShader=n.fragmentShader.replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
material.specularColor=mix(material.specularColor,vec3(.17,.18,.19),fGlass);material.specularColorBlended=mix(material.specularColorBlended,vec3(.17,.18,.19),fGlass);`)},"facade")}var iM=`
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
}`;function Qm(s,e){let t=new We({side:mt});return Ue(t,n=>{Object.assign(n.uniforms,{tGC:{value:s},tGN:{value:e}}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float kind;flat varying float vK;varying vec3 vW;varying vec3 vWN2;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vK=kind;vW=(modelMatrix*vec4(position,1.)).xyz;vWN2=normal;`),n.fragmentShader=n.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
varying vec3 vWN2;
`+iM).replace("#include <map_fragment>","vec3 gc;surf(gc);diffuseColor.rgb=gc;").replace("#include <roughnessmap_fragment>","float roughnessFactor=gR;").replace("#include <normal_fragment_maps>","{vec3 wn=normalize(vWN2);if(dot(wn,gWP-cameraPosition)>0.)wn=-wn;vec3 t=abs(wn.y)>.5?vec3(1.,0.,0.):normalize(vec3(wn.z,0.,-wn.x));vec3 b=cross(t,wn)*sign(wn.y+.001);normal=normalize((viewMatrix*vec4(t*gN.x+b*gN.y+wn*gN.z,0.)).xyz);}")},"ground")}function e0(){let s=new We({roughness:.7,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:mt});return Ue(s,e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute float kind;flat varying float vK;varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vK=kind;vW=(modelMatrix*vec4(position,1.)).xyz;`),e.fragmentShader=e.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
flat varying float vK;varying vec3 vW;`).replace("#include <map_fragment>","float wr=fbm(vW.xz*1.7)+.35*(vn(vW.xz*19.)-.5);if(wr>.66)discard;diffuseColor.rgb=mix(vec3(.66,.655,.63),vec3(.70,.43,.07),vK)*(.72+.35*fbm(vW.xz*.6))*mix(1.,.72,uWet);").replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(.65,.2,uWet);gWetMirror=uWet*.8*step(vW.y,.4);")},"mark")}function t0(){let s=new We({roughness:.06,color:2106911});return Ue(s,e=>{e.fragmentShader=e.fragmentShader.replace("#include <map_fragment>","vec2 wp=gWP.xz;float wd=length(vViewPosition);diffuseColor.rgb=mix(vec3(.060,.062,.045),vec3(.035,.05,.055),uNight);").replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(.05,.20,smoothstep(20.,900.,wd));gWetMirror=1.;").replace("#include <normal_fragment_maps>",`{vec2 e=vec2(.18,0.);float t=uTime;
#define WV(q) (vn((q)*.55+vec2(t*.5,t*.22))*.55+vn((q)*1.35-vec2(t*.35,-t*.6))*.28+vn((q)*3.1+vec2(-t*.9,t*.7))*.13+vn((q)*.09+t*.08)*1.6)
float h=WV(wp);vec2 g=vec2(WV(wp+e.xy)-h,WV(wp+e.yx)-h)/e.x;g*=.17/(1.+wd*.006);normal=normalize((viewMatrix*vec4(-g.x,1.,-g.y,0.)).xyz);}`)},"water")}var sM=s=>s===0?0:.13,ha=4;function ai(s,e){let t=Math.abs(e[2])+e[4]+1,n=Math.abs(e[3])+e[4]+1;for(let i=Math.floor((e[0]-t)/ha);i<=Math.floor((e[0]+t)/ha);i++)for(let r=Math.floor((e[1]-n)/ha);r<=Math.floor((e[1]+n)/ha);r++){let o=i*100003+r,c=s.get(o);c?c.push(e):s.set(o,[e])}}var Zf=(s,e,t)=>[s,e,Math.cos(t)*.32,-Math.sin(t)*.32,.23],Qc=class{extra=new Map;solids(e,t,n,i){let r=Math.floor(e/ha)*100003+Math.floor(t/ha),[o,c]=this.key(e,t);for(let a of[this.tiles.get(o+"_"+c)?.hash,this.extra,e-this.meta.x0-o*400<3?this.tiles.get(o-1+"_"+c)?.hash:null,e-this.meta.x0-o*400>397?this.tiles.get(o+1+"_"+c)?.hash:null,-t-this.meta.y0-c*400<3?this.tiles.get(o+"_"+(c-1))?.hash:null,-t-this.meta.y0-c*400>397?this.tiles.get(o+"_"+(c+1))?.hash:null]){let l=a?.get(r);if(l)for(let h of l){let f=h[2]*h[2]+h[3]*h[3],u=f?Fe(((e-h[0])*h[2]+(t-h[1])*h[3])/f,-1,1):0,d=e-h[0]-h[2]*u,m=t-h[1]-h[3]*u,x=n+h[4],p=d*d+m*m;if(p<x*x){let g=Math.sqrt(p)||.001;i(d/g,m/g,x-g)}}}}constructor(e,t,n,i){Object.assign(this,{scene:e,meta:t,mat:n,mark:i}),this.tiles=new Map,this.queue=[],this.R=1150,this.near=2,this.group=new Vt,e.add(this.group)}key(e,t){return[Math.floor((e-this.meta.x0)/this.meta.ts),Math.floor((-t-this.meta.y0)/this.meta.ts)]}update(e,t){let n=this.meta,[i,r]=this.key(e,t),o=Math.ceil(this.R/n.ts);for(let c=i-o;c<=i+o;c++)for(let a=r-o;a<=r+o;a++){if(c<0||a<0||c>=n.nx||a>=n.ny)continue;let l=c+"_"+a;if(this.tiles.has(l))continue;this.dist(c,a,e,t)<this.R&&(this.tiles.set(l,{i:c,j:a,state:0}),this.queue.push(l))}for(let[c,a]of this.tiles)this.dist(a.i,a.j,e,t)>this.R+260&&(this.drop(a),this.tiles.delete(c));for(this.queue=this.queue.filter(c=>this.tiles.has(c)).sort((c,a)=>{let l=this.tiles.get(c),h=this.tiles.get(a);return this.dist(l.i,l.j,e,t)-this.dist(h.i,h.j,e,t)});this.queue.length&&(this.loading|0)<5;){let c=this.queue.shift();this.load(this.tiles.get(c))}}dist(e,t,n,i){let r=this.meta,o=r.x0+e*r.ts,c=r.y0+t*r.ts,a=-i;return Math.hypot(Math.max(o-n,0,n-o-r.ts),Math.max(c-a,0,a-c-r.ts))}drop(e){for(let t of e.meshes||[])this.group.remove(t),t.geometry.dispose()}pending(e,t,n){for(let i of this.tiles.values())if(i.state<2&&this.dist(i.i,i.j,e,t)<n)return!0;return!1}async load(e){this.loading=(this.loading|0)+1;try{let t=await Vn(`data/t/${e.i}_${e.j}.bin`,!0);this.tiles.get(e.i+"_"+e.j)===e&&this.build(e,t)}catch(t){console.warn("tile",t),e.state=2}this.loading--}build(e,t){let n=this.meta,i=new DataView(t),[r,o,c,a,l]=[0,4,8,12,16].map(U=>i.getUint32(U,!0)),h=20,f=n.x0+e.i*n.ts,u=-(n.y0+e.j*n.ts),d=n.ts/65535,m=new Uint16Array(t,h,r*2);h+=r*4;let x=new Uint32Array(t,h,o);h+=o*4;let p=new Uint8Array(t,h,r);h+=r+(4-r%4)%4;let g=[],v=[],_=[],M=[];for(let U=0;U<r;U++)g.push(m[U*2]*d,sM(p[U]),-m[U*2+1]*d),v.push(0,1,0),_.push(p[U]);for(let U=0;U<o;U++)M.push(x[U]);let S=(U,O,w,C,N,R)=>{let A=g.length/3;g.push(...U,...O,...w,...C);for(let P=0;P<4;P++)v.push(...N),_.push(R);M.push(A,A+1,A+2,A,A+2,A+3)},b=[];for(let U=0;U<c;U++,h+=12){let O=i.getUint16(h,!0)*d,w=-i.getUint16(h+2,!0)*d,C=i.getUint16(h+4,!0)*d,N=-i.getUint16(h+6,!0)*d,R=i.getUint32(h+8,!0),A=Math.hypot(C-O,N-w);if(A<.01)continue;let P=(N-w)/A,F=-(C-O)/A;if(!R)S([O,-.02,w],[C,-.02,N],[C,.135,N],[O,.135,w],[P,0,F],8),S([O,.135,w],[C,.135,N],[C-P*.16,.135,N-F*.16],[O-P*.16,.135,w-F*.16],[0,1,0],8);else{S([O,-3.2,w],[C,-3.2,N],[C,1,N],[O,1,w],[P,0,F],7);let X=-P*.34,K=-F*.34;S([O+X,.1,w+K],[C+X,.1,N+K],[C+X,1,N+K],[O+X,1,w+K],[-P,0,-F],7),S([O,1,w],[C,1,N],[C+X,1,N+K],[O+X,1,w+K],[0,1,0],7),b.push(O+f,w+u,C+f,N+u)}}let y=new rt;y.setAttribute("position",new He(g,3)),y.setAttribute("normal",new He(v,3)),y.setAttribute("kind",new He(_,1)),y.setIndex(M),y.computeBoundingSphere();let T=new tt(y,this.mat);if(T.position.set(f,0,u),T.receiveShadow=!0,T.layers.set(1),T.matrixAutoUpdate=!1,T.updateMatrix(),e.meshes=[T],a){let U=new Float32Array(a*12),O=new Float32Array(a*12),w=new Float32Array(a*4),C=new Uint32Array(a*6);for(let A=0;A<a;A++,h+=36){for(let P=0;P<4;P++)U[A*12+P*3]=i.getInt32(h+P*8,!0)/100,U[A*12+P*3+1]=.006,U[A*12+P*3+2]=-i.getInt32(h+P*8+4,!0)/100,O[A*12+P*3+1]=1,w[A*4+P]=i.getUint32(h+32,!0);C.set([0,1,2,0,2,3].map(P=>P+A*4),A*6)}let N=new rt;N.setAttribute("position",new Ve(U,3)),N.setAttribute("normal",new Ve(O,3)),N.setAttribute("kind",new Ve(w,1)),N.setIndex(new Ve(C,1));let R=new tt(N,this.mark);R.position.set(f,0,u),R.receiveShadow=!0,R.layers.set(1),R.matrixAutoUpdate=!1,R.updateMatrix(),e.meshes.push(R)}let D=e.props=new Float32Array(l*5);for(let U=0;U<l;U++,h+=8){let O=i.getUint8(h+4);D[U*5]=f+i.getUint16(h,!0)*d,D[U*5+1]=u-i.getUint16(h+2,!0)*d,D[U*5+2]=O,D[U*5+3]=i.getUint8(h+5)/255*Math.PI*2,D[U*5+4]=i.getUint8(h+6)/150}let E=e.hash=new Map;for(let U=0;U<D.length;U+=5){let[O,w,C,N,R]=D.subarray(U,U+5),A=Math.cos(N),P=-Math.sin(N),F=C===5?[O,w,A*2,P*2,.15]:C===4?[O,w,A,P,.05]:C===7?Zf(O,w,N):C===0||C===1?[O,w,0,0,.23*R]:C===2?[O,w,0,0,.13]:C===3?[O,w,0,0,.13]:C===6?[O,w,Math.sin(N+Math.PI/2)*.55,Math.cos(N+Math.PI/2)*.55,.12]:C===9?[O,w,0,0,.36]:null;F&&ai(E,F)}e.raw={V:m.slice(),I:x.slice(),K:p.slice()},e.meshes.forEach(U=>this.group.add(U)),e.state=2,this.dirty=!0}kindAt(e,t){let[n,i]=this.key(e,t),r=this.tiles.get(n+"_"+i);if(!r||!r.raw)return-1;let o=this.meta;if(!r.mask){let f=new OffscreenCanvas(800,800),u=f.getContext("2d",{willReadFrequently:!0});u.fillStyle="#ff0000",u.fillRect(0,0,800,800);let{V:d,I:m,K:x}=r.raw,p=800/65535,g={};for(let _=0;_<m.length;_+=3)(g[x[m[_]]]||=[]).push(_);for(let _ in g){u.fillStyle=u.strokeStyle=`rgb(${_*20},0,0)`,u.lineWidth=.7,u.beginPath();for(let M of g[_]){let[S,b,y]=[m[M],m[M+1],m[M+2]];u.moveTo(d[S*2]*p,d[S*2+1]*p),u.lineTo(d[b*2]*p,d[b*2+1]*p),u.lineTo(d[y*2]*p,d[y*2+1]*p),u.closePath()}u.fill(),u.stroke()}let v=u.getImageData(0,0,800,800).data;r.mask=new Uint8Array(800*800);for(let _=0;_<800*800;_++)r.mask[_]=v[_*4]}let c=Math.min(799,Math.floor((e-o.x0-n*o.ts)/o.ts*800)),a=Math.min(799,Math.floor((-t-o.y0-i*o.ts)/o.ts*800)),l=r.mask[c+a*800];return l>200?255:Math.min(8,Math.round(l/20))}};function n0(s,e,t,n,i){let r=new DataView(s),o=r.getUint32(0,!0),c=r.getUint32(4,!0),a=8,l=[];for(let D=0;D<o;D++){let E=r.getUint16(a,!0),U=r.getUint16(a+2,!0)/100,O=r.getUint8(a+4),w=r.getUint8(a+5),C=r.getUint8(a+6),N=r.getUint8(a+7);a+=8;let R=[];for(let A=0;A<E;A++,a+=10)R.push([r.getInt32(a,!0)/100+e.x0,r.getUint16(a+8,!0)/100,-(r.getInt32(a+4,!0)/100+e.y0)]);l.push({p:R,w:U,cl:O,fl:w,e0:C,e1:N})}let h=24,f=new Map,u=[];l.forEach((D,E)=>{for(let U=0;U<D.p.length-1;U++){let O=D.p[U],w=D.p[U+1],C=u.length;u.push([O[0],O[2],O[1],w[0],w[2],w[1],D.w/2,E,D.cl]);let N=D.w/2+1;for(let R=Math.floor((Math.min(O[0],w[0])-N)/h);R<=Math.floor((Math.max(O[0],w[0])+N)/h);R++)for(let A=Math.floor((Math.min(O[2],w[2])-N)/h);A<=Math.floor((Math.max(O[2],w[2])+N)/h);A++){let P=R+"_"+A,F=f.get(P);F||f.set(P,F=[]),F.push(C)}}});let d=(D,E,U)=>{let O=f.get(Math.floor(D/h)+"_"+Math.floor(E/h));if(O)for(let w of O){let[C,N,R,A,P,F,B,V,X]=u[w],K=A-C,W=P-N,J=K*K+W*W||1,re=((D-C)*K+(E-N)*W)/J;if(re<-.6/Math.sqrt(J)||re>1+.6/Math.sqrt(J))continue;re=Fe(re,0,1);let ue=D-C-K*re,ee=E-N-W*re,fe=Math.hypot(ue,ee);fe<=B+.01&&U(R+(F-R)*re,V,B-fe,-ue/(fe||1),-ee/(fe||1),X,(F-R)/Math.sqrt(J),K,W)}},m=new Map,x=(D,E)=>{let U=Math.floor(D/800)+"_"+Math.floor(E/800),O=m.get(U);return O||m.set(U,O={P:[],N:[],K:[],X:[],MP:[],MK:[],MX:[]}),O},p=(D,E,U,O,w,C)=>{let N=[U[0]-E[0],U[1]-E[1],U[2]-E[2]],R=[w[0]-E[0],w[1]-E[1],w[2]-E[2]],A=[N[1]*R[2]-N[2]*R[1],N[2]*R[0]-N[0]*R[2],N[0]*R[1]-N[1]*R[0]],P=Math.hypot(...A)||1;A=A.map(B=>B/P);let F=D.P.length/3;D.P.push(...E,...U,...O,...w);for(let B=0;B<4;B++)D.N.push(...A),D.K.push(C);D.X.push(F,F+1,F+2,F,F+2,F+3)},g=[];l.forEach((D,E)=>{let U=D.p,O=D.w/2,w=D.cl<=5,C=D.cl>10,N=U.map((A,P)=>{let F=U[Math.max(0,P-1)],B=U[Math.min(U.length-1,P+1)],V=B[0]-F[0],X=B[2]-F[2],K=Math.hypot(V,X)||1;V/=K,X/=K;let W=P===0?D.e0:P===U.length-1?D.e1:255;if(W!==255){let J=W/250*Math.PI,re=Math.cos(J),ue=-Math.sin(J);re*V+ue*X<0&&(re=-re,ue=-ue);let ee=Math.max(.6,re*V+ue*X);return[-ue/ee,re/ee]}return[-X,V]}),R=0;for(let A=0;A<U.length-1;A++){let P=U[A],F=U[A+1],B=N[A],V=N[A+1],X=x(P[0],P[2]),K=(he,Be,Ke,Oe)=>[he[0]+Be[0]*Ke,he[1]+Oe,he[2]+Be[1]*Ke],W=Math.hypot(F[0]-P[0],F[2]-P[2]);if(W<.05)continue;let J=Math.min(P[1],F[1]),re=.02,ue=J<2.2?null:w?1.5:.55,ee=C?1:0;p(X,K(P,B,-O,re),K(P,B,O,re),K(F,V,O,re),K(F,V,-O,re),ee);let fe=(he,Be)=>ue===null?-he[1]-.2:Be,Ge=w&&ue?.42:1;for(let he of[-1,1]){p(X,K(P,B,he*O,re),K(F,V,he*O,re),K(F,V,he*O,fe(F,-.45)),K(P,B,he*O,fe(P,-.45)),7),ue&&p(X,K(P,B,he*O,-.45),K(F,V,he*O,-.45),K(F,V,he*O*Ge,-ue),K(P,B,he*O*Ge,-ue),7);let Be=(P[0]+F[0])/2+(B[0]+V[0])/2*he*(O+.5),Ke=(P[2]+F[2])/2+(B[1]+V[1])/2*he*(O+.5),Oe=(P[1]+F[1])/2,_t=Oe<.5;if(d(Be,Ke,(je,At)=>{At!==E&&Math.abs(je-Oe)<1.4&&(_t=!0)}),!_t){let je=w?.92:1.1,At=w?.24:.09,it=he*O,Jt=he*(O-At);p(X,K(P,B,it,re),K(F,V,it,re),K(F,V,it,je),K(P,B,it,je),7),p(X,K(F,V,Jt,re),K(P,B,Jt,re),K(P,B,Jt,je),K(F,V,Jt,je),7),p(X,K(P,B,it,je),K(F,V,it,je),K(F,V,Jt,je),K(P,B,Jt,je),8)}}if(ue&&p(X,K(P,B,O*Ge,-ue),K(P,B,-O*Ge,-ue),K(F,V,-O*Ge,-ue),K(F,V,O*Ge,-ue),7),!C&&D.w>6){let he=Math.max(1,Math.round((D.w-1.4)/3.4)),Be=D.fl&4;for(let Ke=0;Ke<=he;Ke++){let Oe=-O+.7+(D.w-1.4)*Ke/he,_t=Ke===0||Ke===he,je=!Be&&he%2===0&&Ke===he/2;if(!_t&&!je&&A%2)continue;let At=.075,it=_t||je?1:.45,Jt=[F[0]+(P[0]-F[0])*(1-it),F[1]+(P[1]-F[1])*(1-it),F[2]+(P[2]-F[2])*(1-it)],zt=X.MP.length/3;for(let[gn,Pn,In]of[[P,B,Oe-At],[P,B,Oe+At],[Jt,V,Oe+At],[Jt,V,Oe-At]])X.MP.push(gn[0]+Pn[0]*In,gn[1]+.032,gn[2]+Pn[1]*In),X.MK.push(je?1:0);X.MX.push(zt,zt+1,zt+2,zt,zt+2,zt+3)}}R+=W,w&&R>32&&J>3&&(R=0,g.push([P[0]+B[0]*(O-.3),P[1],P[2]+B[1]*(O-.3),Math.atan2(-B[0],-B[1])]))}});let v=[new qt(1,1,1)],_=new _i(v[0],Ue(new We({color:9276036,roughness:.88}),D=>{D.fragmentShader=D.fragmentShader.replace("#include <map_fragment>","diffuseColor.rgb*=.7+.5*fbm(vec2(gWP.x+gWP.z,gWP.y*.25)*.8);")},"col"),c*2),M=new Ae,S=new ht,b=new G(0,1,0),y=[],T=0;for(let D=0;D<c;D++,a+=16){let E=r.getInt32(a,!0)/100+e.x0,U=-(r.getInt32(a+4,!0)/100+e.y0),O=r.getUint16(a+8,!0)/100,w=r.getInt16(a+10,!0)/1e4,C=r.getUint8(a+12)/8,N=r.getUint8(a+13);S.setFromAxisAngle(b,w);let R=N?1.3:1.9;M.compose(new G(E,(O-1.4)/2,U),S,new G(R*.8,O-1.4,R)),_.setMatrixAt(T++,M),M.compose(new G(E,O-2,U),S,N?new G(1.2,1,1.9):new G(1.7,1.15,C*.62)),_.setMatrixAt(T++,M),y.push([E,U,R*.55])}_.count=T,_.castShadow=_.receiveShadow=!0,_.frustumCulled=!1,i.add(_);for(let D of m.values()){let E=new rt;E.setAttribute("position",new He(D.P,3)),E.setAttribute("normal",new He(D.N,3)),E.setAttribute("kind",new He(D.K,1)),E.setIndex(D.X);let U=new tt(E,t);if(U.castShadow=U.receiveShadow=!0,i.add(U),D.MP.length){let O=new rt;O.setAttribute("position",new He(D.MP,3)),O.setAttribute("normal",new He(D.MP.map((C,N)=>N%3===1?1:0),3)),O.setAttribute("kind",new He(D.MK,1)),O.setIndex(D.MX);let w=new tt(O,n);w.receiveShadow=!0,w.layers.set(1),i.add(w)}}return{query:d,cols:y,strips:l,lamps:g}}var rM=(s,e)=>{let t=Math.sin(Math.floor(s/380)*12.9+Math.floor(e/380)*78.2)*43758.5;return Math.floor((t-Math.floor(t))*3)},o2=new Ae,l2=new ht,c2=new G(0,1,0),h2=new G,u2=new G,$t=class{constructor(e,t,n,i=!0,r=!1){this.cap=n,this.n=0,this.ms=t.map(([o,c])=>{let a=new _i(o,c,n);return a.frustumCulled=!1,a.castShadow=i,a.receiveShadow=!0,a.instanceMatrix.setUsage(Wi),a.count=0,a.layers.set(1),a.userData.lod=0,a.onBeforeShadow=(l,h,f,u)=>{let d=u.right;(d<20&&a.userData.lod>0||d<100&&a.userData.lod>1||d>100&&a.userData.near)&&(a.count=0)},a.onAfterShadow=()=>{a.count=this.n},r&&(a.instanceColor=new Kt(new Float32Array(n*3).fill(1),3)),e.add(a),a}),this.a=this.ms[0].instanceMatrix.array}begin(){this.n=0}add(e,t,n,i,r){if(this.n>=this.cap)return-1;let o=Math.cos(i)*r,c=Math.sin(i)*r,a=this.a,l=this.n*16;return a[l]=o,a[l+1]=0,a[l+2]=-c,a[l+3]=0,a[l+4]=0,a[l+5]=r,a[l+6]=0,a[l+7]=0,a[l+8]=c,a[l+9]=0,a[l+10]=o,a[l+11]=0,a[l+12]=e,a[l+13]=t,a[l+14]=n,a[l+15]=1,this.n++}mat(e){return this.n>=this.cap?-1:(e.toArray(this.a,this.n*16),this.n++)}end(){this.ms.forEach((e,t)=>{t&&e.instanceMatrix.array.set(this.a.subarray(0,this.n*16)),e.count=this.n,e.visible=this.n>0,e.instanceMatrix.clearUpdateRanges(),e.instanceMatrix.addUpdateRange(0,this.n*16),e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0)})}};function ua(s,e){let t=s.getObjectByName(e),n=new Map;if(!t)return console.warn("missing",e),[];t.updateWorldMatrix(!0,!0);let i=t.matrixWorld.clone().invert();return t.traverse(r=>{if(!r.isMesh)return;let o=r.geometry.clone().applyMatrix4(new Ae().multiplyMatrices(i,r.matrixWorld));n.set(r.material,[...n.get(r.material)||[],o])}),[...n].map(([r,o])=>[o.length>1?It(o):o[0],r])}var i0=`
vec3 ip=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz; float sw=uTime*1.3+ip.x*.13+ip.z*.17; float hh=max(position.y-2.5,0.)*.0045;
transformed.xz+=vec2(sin(sw)+.4*sin(sw*2.7),cos(sw*.8))*hh*1.6; transformed+=vec3(sin(uTime*3.1+position.x*2.7+ip.x),sin(uTime*2.6+position.z*2.3),cos(uTime*3.4+position.y*2.9))*LEAFAMP;`;async function s0(s){let[e,t]=await Promise.all([Vn("assets/trees.bin",!0),Ki("assets/trees.json")]),n=Ue(new We({map:s.bark,roughness:.9}),a=>{a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;varying float vY;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vY=position.y;`+i0.replace("LEAFAMP","0.")),a.fragmentShader=a.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
varying float vY;`).replace("#include <map_fragment>",`#include <map_fragment>
float pl=smoothstep(.46,.56,fbm(vec2(gWP.x*3.+gWP.z*3.,gWP.y*1.6)));diffuseColor.rgb=mix(diffuseColor.rgb*vec3(1.0,.98,.9),vec3(.60,.58,.46),pl*.55);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.68,.67,.63),(1.-smoothstep(1.12,1.18,vY+.05*vn(gWP.xz*20.)))*.72);`)},"bark"),i=(a,l)=>{let h=new We({map:a,roughness:.62,side:mt,alphaTest:.34,alphaToCoverage:!0});return Ue(h,f=>{f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;attribute float depth_;varying float vD;varying float vTn;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vD=depth_;`+i0.replace("LEAFAMP",".028")+"vTn=fract(sin(dot(ip.xz,vec2(12.9898,78.233)))*43758.5);"),f.fragmentShader=f.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
varying float vD;varying float vTn;`).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb*=mix(vec3(1.),mix(vec3(1.25,1.05,.55),vec3(.85,1.02,.85),vTn),.8)*(.95+1.05*vD);`).replace("#include <normal_fragment_maps>","normal=normalize((viewMatrix*vec4(normalize((vec4(vNormal,0.)*viewMatrix).xyz),0.)).xyz);if(!gl_FrontFacing)normal=normalize(vNormal);").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.indirectDiffuse*=.30+.75*vD;
#if NUM_DIR_LIGHTS > 0
{vec3 vv=normalize(gWP-cameraPosition);float tr=pow(max(dot(vv,uSun),0.),3.)*.9+.22;reflectedLight.directDiffuse+=directLight.color*diffuseColor.rgb*vec3(1.15,1.2,.45)*tr*(.25+.75*vD)*.55;}
#endif`)},"leaf"+l)},r={plane:i(s.leafPlane,"p"),park:i(s.leafCamphor,"c")},o={plane:[[],[],[]],park:[[],[],[]]},c=(a,l)=>{let h=new rt,f=new Int8Array(e,a.n,a.nv*4);h.setAttribute("position",new Ve(new Float32Array(e,a.p,a.nv*3),3));let u=new Int8Array(a.nv*4);if(u.set(f),h.setAttribute("normal",new Ve(u,4,!0)),h.setAttribute("uv",new Ve(new Float32Array(e,a.u,a.nv*2),2)),l){let d=new Float32Array(a.nv);for(let m=0;m<a.nv;m++)d[m]=f[m*4+3]/127;h.setAttribute("depth_",new Ve(d,1))}return h.setIndex(new Ve(new Uint32Array(e,a.i,a.ni),1)),h};for(let a of t)o[a.k][a.lod][a.v]=[[c(a.b,!1),n],[c(a.l,!0),r[a.k]]];return o}var eh=class{constructor(e,t,n,i,r,o){this.g=r,this.malls=r.ways.filter(a=>a.c===11),this.pools={tree:{}};let c=(a,l,h)=>new $t(e,ua(n,a),l,h);for(let a of["plane","park"])this.pools.tree[a]=t[a].map((l,h)=>l.map(f=>{let u=new $t(e,f,[60,260,1500][h],!0);return u.ms.forEach(d=>d.userData.lod=h),u}));Object.assign(this.pools,{lamp:c("lamp",700,!0),signal:c("signal",160,!0),rail:c("rail",900,!0),bike:c("sharebike",260,!0),bin:["bin_a","bin_b","bin_c"].map(a=>new $t(e,ua(i,a),40,!0)),ubox:c("ubox",40,!0),wall:c("fence",900,!0),bush:new $t(e,[t.park[2][0][1]],700,!0)});for(let a of["rail","bike","ubox","wall"])this.pools[a].ms.forEach(l=>l.userData.near=1);this.pools.bin.forEach(a=>a.ms.forEach(l=>l.userData.near=1)),this.pools.lamp.ms.forEach(a=>{a.material.name==="lampglass"&&(a.layers.enable(0),a.castShadow=!1)}),this.pools.signal.ms.forEach(a=>a.layers.enable(0)),this.lamps=[],this.last=[1e9,0,0],this.q=o}addBins(e,t){t.bins=1;let n=t.props,i=[],r=(f,u)=>{for(let[d,m]of[[0,0],[.6,0],[-.6,0],[0,.6],[0,-.6]]){let x=e.kindAt(f+d,u+m);if(x<1||x>5)return!1}for(let d=0;d<n.length;d+=5)if(Math.abs(n[d]-f)<1.35&&Math.abs(n[d+1]-u)<1.35)return!1;return i.every(d=>Math.hypot(d[0]-f,d[1]-u)>25)&&!this.wall?.(f,u)};for(let f=0;f<n.length;f+=5)if(n[f+2]===2&&Math.abs(Math.round(n[f]*7+n[f+1]*13))%4===0){let u=n[f+3],d=Math.cos(u),m=-Math.sin(u);for(let x of[1.7,-1.7]){let p=n[f]-m*x-d*.35,g=n[f+1]+d*x-m*.35;if(r(p,g)){i.push([p,g,7,u+Math.PI/2,1]);break}}}let o=e.meta,c=o.x0+t.i*o.ts,a=-(o.y0+t.j*o.ts),l=this.g;for(let f of this.malls){let u=20;for(let d=0;d<f.n.length-1;d++){let m=f.n[d],x=f.n[d+1],p=l.X[x]-l.X[m],g=l.Z[x]-l.Z[m],v=Math.hypot(p,g)||1;for(;u<v;u+=42){let _=(u|0)%2?1:-1,M=_*Math.max(1.6,Math.min(5,f.w/2-2.2)),S=l.X[m]+p/v*u+g/v*M,b=l.Z[m]+g/v*u-p/v*M;S>c&&S<c+o.ts&&b<a&&b>a-o.ts&&r(S,b)&&i.push([S,b,7,Math.atan2(-g,p),1])}u-=v}}if(!i.length)return;let h=new Float32Array(n.length+i.length*5);h.set(n),i.forEach((f,u)=>{h.set(f,n.length+u*5),ai(t.hash,Zf(f[0],f[1],f[3]))}),t.props=h}update(e,t,n,i,r,o){let c=this.last;if(!o&&!e.dirty&&Math.hypot(t-c[0],n-c[1])<7&&Math.abs(Math.sin((i-c[2])/2))<.09)return!1;e.dirty=!1,this.last=[t,n,i];let a=this.pools,l=this.q,h=Math.sin(i),f=Math.cos(i),u=[a.lamp,a.signal,a.rail,a.bike,...a.bin,a.ubox,a.bush,a.wall,...["plane","park"].flatMap(p=>a.tree[p].flat())];u.forEach(p=>p.begin()),this.lamps.length=0;let d=l.treeFar**2,m=l.tree0**2,x=l.tree1**2;for(let p of e.tiles.values()){let g=e.dist(p.i,p.j,t,n);if(!p.props||g>l.treeFar)continue;!p.bins&&p.raw&&g<140&&this.addBins(e,p);let v=p.props;for(let _=0;_<v.length;_+=5){let M=v[_]-t,S=v[_+1]-n,b=M*M+S*S;if(b>d)continue;let y=v[_+2],T=v[_+3],D=v[_+4],E=M*h+S*f,U=b<3600||E>Math.sqrt(b)*.52;if(y===2){b<48400&&this.lamps.push(v[_],0,v[_+1],T+Math.PI/2),U&&b<25e4&&a.lamp.add(v[_],.13,v[_+1],T+Math.PI/2,1);continue}if(U)if(y<2){if(this.clear&&b<4e4&&this.clear(v[_],v[_+1]))continue;let O=y?"park":"plane",w=Math.floor(T*7.3)%3,C=b<m?0:b<x?1:2;a.tree[O][C][w].add(v[_],.05,v[_+1],T*3.1,D*(y?.86:.82))}else y===3?b<9e4&&a.signal.add(v[_],.13,v[_+1],T,1):y===4?b<32400&&a.rail.add(v[_],0,v[_+1],T+Math.PI/2,1):y===5?b<62500&&a.wall.add(v[_],.13,v[_+1],T+Math.PI/2,1):y===6?b<12100&&a.bike.add(v[_],.13,v[_+1],T+Math.PI/2,1):y===7?b<14400&&a.bin[rM(v[_],v[_+1])].add(v[_],.13,v[_+1],T,1):y===9?b<14400&&a.ubox.add(v[_],.13,v[_+1],T,1.25):y===8&&b<4e4&&a.bush.add(v[_],-.75*D,v[_+1],T,D*.19)}}for(let p of r.lamps){let g=(p[0]-t)**2+(p[2]-n)**2;g<48400&&this.lamps.push(p[0],p[1],p[2],p[3]),g<25e4&&a.lamp.add(p[0],p[1],p[2],p[3],1)}return u.forEach(p=>p.end()),!0}},th=class{constructor(){this.size=320,this.rt=new Ht(640,640,{type:en,depthBuffer:!1,magFilter:Ct,minFilter:Ct}),this.cam=new wi(-160,160,160,-160,-10,10),this.scene=new us;let e=new ao;e.setAttribute("position",new He([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]),this.N=1400,this.a=new Kt(new Float32Array(this.N*4),4),this.c=new Kt(new Float32Array(this.N*4),4),e.setAttribute("a",this.a),e.setAttribute("c",this.c),this.g=e;let t=new dn({depthTest:!1,depthWrite:!1,transparent:!0,blending:Jl,blendSrc:co,blendDst:co,side:mt,vertexShader:"attribute vec4 a,c;varying vec2 p;varying vec4 vc;uniform vec2 o;uniform float s;void main(){p=position.xy;vc=c;float e=c.a<0.?1.:1.;vec2 d=vec2(sin(a.w),cos(a.w));vec2 q=position.xy*(c.a>1.5?vec2(4.2,13.):c.a>.5?vec2(a.z*.55+3.,7.):vec2(a.z));vec2 w=a.xy+vec2(d.y,-d.x)*q.x+d*(c.a>1.5?q.y+12.:c.a>.5?q.y+5.:q.y);vec2 u=(w-o)*s*2.;gl_Position=vec4(u.x,u.y,0.,1.);}",fragmentShader:"varying vec2 p;varying vec4 vc;void main(){float f;if(vc.a>1.5){float y=p.y*.5+.5;f=exp(-pow(p.x/(.22+.75*y),2.)*2.2)*smoothstep(0.,.12,y)*pow(1.-y,1.3)*1.6;}else if(vc.a>.5){float y=p.y*.5+.5;f=smoothstep(1.,.6,abs(p.x))*exp(-y*4.2)*(1.-y);}else{float r=dot(p,p);f=pow(max(1.-r,0.),2.)/(1.+r*5.);}gl_FragColor=vec4(vc.rgb*f,1.);}",uniforms:{o:{value:new ze},s:{value:1/this.size}}});this.m=t;let n=new tt(e,t);n.frustumCulled=!1,this.scene.add(n),et.tLocal.value=this.rt.texture}render(e,t,n,i){t=Math.round(t/.5)*.5,n=Math.round(n/.5)*.5,this.n=0,i((c,a,l,h,f,u,d,m)=>{if(this.n>=this.N)return;let x=this.n++*4;this.a.array[x]=c,this.a.array[x+1]=a,this.a.array[x+2]=l,this.a.array[x+3]=h,this.c.array[x]=f,this.c.array[x+1]=u,this.c.array[x+2]=d,this.c.array[x+3]=m}),this.g.instanceCount=this.n,this.a.needsUpdate=this.c.needsUpdate=!0,this.m.uniforms.o.value.set(t,n),et.uLocal.value.set(t,n,1/this.size,0);let o=e.getRenderTarget();e.setRenderTarget(this.rt),e.setClearColor(0,1),e.clear(),e.render(this.scene,this.cam),e.setRenderTarget(o)}};var r0={day:{sun:[.9,.335,.27],sunCol:[1,.775,.54],sunI:11.5,env:3,haze:[.62,.6,.62],hazeSun:[1.35,.74,.33],fog:[16e-5,230,.9,1e-5],bounce:[1.25,1.25,1.32],glow:[0,0,0],exposure:1,wet:0,skyGain:1,u:.60718},night:{sun:[-.3,.8,.5],sunCol:[.4,.5,.8],sunI:0,env:.085,haze:[.034,.036,.052],hazeSun:[0,0,0],fog:[45e-5,150,.9,1e-5],bounce:[.05,.042,.038],glow:[.42,.27,.13],exposure:1.28,wet:1,skyGain:.032,u:.59}};async function a0(s,e){let t={};for(let r of["day","night"]){let o=r0[r],c=new Uint16Array(await Vn(`assets/env_${r}.bin`)),a=256,l=128,h=new G(...o.sun).normalize(),f=Math.atan2(h.z,h.x)/(2*Math.PI)+.5,u=r==="day"?o.u-f:0,d=new Uint16Array(a*l*4),m=Qr.fromHalfFloat,x=Qr.toHalfFloat;for(let v=0;v<l;v++)for(let _=0;_<a;_++){let M=(((_+Math.round(u*a))%a+a)%a+v*a)*3,S=(_+(l-1-v)*a)*4,b=1-v/l*2,y=[m(c[M]),m(c[M+1]),m(c[M+2])];for(let T=0;T<3;T++){let D=Math.min(y[T],30);r==="night"?D=D*[.55,.62,.95][T]*.55+Math.exp(-Math.abs(b)*7)*[3.4,2.1,1.15][T]*(.55+.45*Math.sin(_*.4)*Math.sin(_*.13+2)):b<-.02&&(D=[.55,.46,.38][T]*.9),d[S+T]=x(D)}d[S+3]=x(1)}let p=new ti(d,a,l,sn,en);p.mapping=lr,p.minFilter=p.magFilter=Ct,p.needsUpdate=!0;let g=new aa(s);t[r]={env:g.fromEquirectangular(p).texture,sky:e["sky_"+r],shift:u,...o,sunV:h},g.dispose(),p.dispose()}let n=new dn({side:vn,depthWrite:!1,depthTest:!0,uniforms:{...et,tSky:{value:null},uShift:{value:0},uGain:{value:1}},vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}",fragmentShader:"varying vec3 d;uniform sampler2D tSky;uniform float uShift,uGain;"+qf+`void main(){vec3 r=normalize(d);float el=asin(clamp(r.y,-1.,1.));el-=mix(mix(.22,.075,uNight),0.,smoothstep(0.,1.3,el));float v=.5-el/3.14159265;float u=atan(r.z,r.x)/6.2831853+.5+uShift;vec2 uv=vec2(u,1.-v/.54);uv.y=max(uv.y,.004);vec2 gx=dFdx(uv),gy=dFdy(uv);if(abs(gx.x)>.5)gx.x-=sign(gx.x);if(abs(gy.x)>.5)gy.x-=sign(gy.x);vec3 e=textureGrad(tSky,uv,gx,gy).rgb;e*=e;vec3 c=e/(1.004-e)*uGain;
    if(uNight<.5){float l=dot(c,vec3(.3,.5,.2));c=max(mix(vec3(l),c,1.55),0.)*vec3(.94,1.,1.08);c*=mix(.72,1.12,smoothstep(.25,1.1,l));}
    if(uNight>.5){c*=vec3(.75,.80,1.15);c+=vec3(.085,.052,.034)*exp(-max(r.y,0.)*5.5)*(.7+.6*fbm(r.xz*3.+uTime*.01));c+=vec3(.03,.02,.026)*exp(-max(r.y,0.)*1.6)*(.5+fbm(r.xz/max(r.y+.25,.1)*1.3+uTime*.006));}
    else{float m=max(dot(r,uSun),0.);c+=uSunCol*(smoothstep(.99962,.99978,m)*60.+pow(m,900.)*1.6);}
    float hz=exp(-max(r.y,0.)*mix(8.,13.,uNight));float m2=max(dot(r,uSun),0.);c=mix(c,uHaze+uHazeSun*(pow(m2,5.)*.45+pow(m2,40.)*.9),hz*.92);gl_FragColor=vec4(c,1.);}`}),i=new tt(new ni(1,48,32),n);return i.frustumCulled=!1,i.renderOrder=10,t.dome=i,t.apply=(r,o,c,a)=>{let l=t[r];return et.uNight.value=r==="night"?1:0,et.uWet.value=l.wet,et.uSun.value.copy(l.sunV),et.uSunCol.value.setRGB(...l.sunCol),et.uHaze.value.setRGB(...l.haze),et.uHazeSun.value.setRGB(...l.hazeSun),et.uFog.value.set(...l.fog),et.uBounce.value.setRGB(...l.bounce),et.uGlow.value.setRGB(...l.glow),n.uniforms.tSky.value=l.sky,n.uniforms.uShift.value=l.shift,n.uniforms.uGain.value=l.skyGain,o.environment=l.env,o.environmentIntensity=l.env_??r0[r].env,c.forEach(h=>{h.color.setRGB(...l.sunCol),h.intensity=l.sunI,h.castShadow=l.sunI>0}),l},t}var nh=class{constructor(e,t,n){this.sizes=t,this.lights=t.map((i,r)=>{let o=new sr(16777215,1);o.castShadow=!0,o.shadow.mapSize.set(n,n);let c=o.shadow.camera;return c.left=c.bottom=-i,c.right=c.top=i,c.near=1,c.far=2600,c.updateProjectionMatrix(),o.shadow.bias=[-6e-5,-16e-5,-5e-4][r],o.shadow.normalBias=[.012,.05,.22][r],o.shadow.radius=[2.4,1.5,1.1][r],o.shadow.autoUpdate=!1,e.add(o,o.target),o}),this.f=0,this.last=t.map(()=>new G(1e9))}update(e,t,n,i){let r=n.clone(),o=new G(0,1,0).cross(r).normalize(),c=r.clone().cross(o);this.f++,this.lights.forEach((a,l)=>{let h=this.sizes[l];if(!(i||l===0||(l===1?this.f%2===0:this.f%9===0)))return;let u=e.clone().addScaledVector(t,h*[.55,.62,.6][l]),d=2*h/a.shadow.mapSize.x,m=Math.round(u.dot(o)/d)*d,x=Math.round(u.dot(c)/d)*d,p=u.dot(r),g=o.clone().multiplyScalar(m).addScaledVector(c,x).addScaledVector(r,p);!i&&l===2&&g.distanceTo(this.last[l])<6||(this.last[l].copy(g),a.target.position.copy(g),a.position.copy(g).addScaledVector(r,1500),a.updateMatrixWorld(),a.target.updateMatrixWorld(),a.shadow.needsUpdate=!0)})}};var aM="varying vec2 uv_;void main(){uv_=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",fr=(s,e,t={})=>new dn({vertexShader:aM,fragmentShader:"varying vec2 uv_;"+s,uniforms:e,depthTest:!1,depthWrite:!1,defines:t}),ih=class{constructor(e,t){this.r=e,this.q=t,this.scene=new us,this.cam=new wi(-1,1,1,-1,0,1);let n=new rt;n.setAttribute("position",new He([-1,-1,0,3,-1,0,-1,3,0],3)),this.quad=new tt(n),this.quad.frustumCulled=!1,this.scene.add(this.quad);let i=c=>({value:c}),r={type:en,depthBuffer:!1};this.main=new Ht(4,4,{type:en,samples:t.msaa}),this.main.depthTexture=new bi(4,4,$n),this.ao=new Ht(4,4,{depthBuffer:!1}),this.ao2=this.ao.clone(),this.ray=new Ht(4,4,r),this.mips=[...Array(6)].map(()=>new Ht(4,4,r)),this.ups=[...Array(5)].map(()=>new Ht(4,4,r)),this.ldr=new Ht(4,4,{depthBuffer:!1});let o="uniform vec2 uC;float lz(float d){return uC.x*uC.y/(uC.y-d*(uC.y-uC.x));}";this.uC=i(new ze),this.mAO=fr(o+`uniform sampler2D tD;uniform vec2 uP,uR;float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}vec3 pos(vec2 u){float z=lz(texture2D(tD,u).r);return vec3((u*2.-1.)/uP*z,-z);}
      void main(){vec3 p=pos(uv_);if(-p.z>220.){gl_FragColor=vec4(1.);return;}vec3 a=pos(uv_+vec2(uR.x,0.))-p,b=p-pos(uv_-vec2(uR.x,0.)),c=pos(uv_+vec2(0.,uR.y))-p,d=p-pos(uv_-vec2(0.,uR.y));vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d));float rad=mix(.7,3.2,smoothstep(4.,60.,-p.z));vec2 sr=clamp(rad*uP/-p.z*.5,vec2(0.),vec2(.12));float ph=ign(gl_FragCoord.xy)*6.2832,o=0.;for(int i=0;i<12;i++){float t=(float(i)+.5)/12.,an=float(i)*2.39996+ph;vec3 s=pos(uv_+vec2(cos(an),sin(an))*sqrt(t)*sr)-p;float l=length(s)+1e-4;o+=max(dot(s/l,n)-.08-.0012*-p.z,0.)*max(1.-l/rad*.8,0.);}gl_FragColor=vec4(vec3(clamp(1.-o/12.*3.4,0.,1.)),1.);}`,{tD:i(null),uC:this.uC,uP:i(new ze),uR:i(new ze)}),this.mBl=fr(o+"uniform sampler2D tA,tD;uniform vec2 uR;void main(){float z=lz(texture2D(tD,uv_).r),s=0.,w=0.;for(int i=-2;i<=1;i++)for(int j=-2;j<=1;j++){vec2 u=uv_+(vec2(i,j)+.5)*uR;float q=lz(texture2D(tD,u).r),k=max(0.,1.-abs(q-z)/(.06*z+.05));s+=texture2D(tA,u).r*k;w+=k;}gl_FragColor=vec4(vec3(w>0.?s/w:1.),1.);}",{tA:i(null),tD:i(null),uC:this.uC,uR:i(new ze)}),this.mRay=fr("uniform sampler2D tC,tD;uniform vec3 uS;void main(){vec2 d=(uS.xy-uv_)/22.;vec2 u=uv_+d*fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))));vec3 a=vec3(0.);float w=1.;for(int i=0;i<22;i++){if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.){float s=step(.99999,texture2D(tD,u).r);a+=min(texture2D(tC,u).rgb,vec3(5.))*s*w;}w*=.94;u+=d;}gl_FragColor=vec4(a/22.*uS.z,1.);}",{tC:i(null),tD:i(null),uS:i(new G)}),this.mDn=fr("uniform sampler2D tC;uniform vec2 uR;uniform float uF;vec3 s(vec2 o){vec3 c=min(texture2D(tC,uv_+o*uR).rgb,vec3(40.));return uF>.5?c/(1.+max(c.r,max(c.g,c.b))*.35):c;}void main(){vec3 c=s(vec2(0.))*.25+(s(vec2(-1.,-1.))+s(vec2(1.,-1.))+s(vec2(-1.,1.))+s(vec2(1.,1.)))*.125+(s(vec2(-2.,0.))+s(vec2(2.,0.))+s(vec2(0.,2.))+s(vec2(0.,-2.)))*.0625;gl_FragColor=vec4(max(c,0.),1.);}",{tC:i(null),uR:i(new ze),uF:i(0)}),this.mUp=fr("uniform sampler2D tC,tB;uniform vec2 uR;uniform float uK;void main(){vec3 c=vec3(0.);for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)c+=texture2D(tC,uv_+vec2(i,j)*uR).rgb*(i==0?2.:1.)*(j==0?2.:1.);gl_FragColor=vec4(texture2D(tB,uv_).rgb+c/16.*uK,1.);}",{tC:i(null),tB:i(null),uR:i(new ze),uK:i(1)}),this.mFin=fr(o+`uniform sampler2D tC,tB,tA,tY,tD;uniform sampler2D tM;uniform float uE,uT,uN,uV,uSp,uFade;uniform vec2 uR;
      vec3 agx(vec3 c){const mat3 a=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104);c=a*max(c,1e-6);c=clamp((log2(c)+12.47393)/16.5,0.,1.);vec3 x2=c*c,x4=x2*x2;return 15.5*x4*x2-40.14*x4*c+31.96*x4-6.868*x2*c+.4298*x2+.1191*c-.00232;}
      vec3 agxE(vec3 c){const mat3 m=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116);return m*c;}
      float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
      void main(){vec2 u=uv_;vec2 c0=u-.5;vec3 c;float av=0.;for(int i=0;i<5;i++)for(int j=0;j<4;j++){av+=log(dot(texture2D(tM,vec2((float(i)+.5)/5.,(float(j)+.4)/5.4)).rgb,vec3(.25,.6,.15))+.004);}av=exp(av/20.);float E=uE*clamp(pow(mix(.42,.085,uN)/av,.55),.62,mix(2.1,1.35,uN));if(uSp>.01){vec2 d=c0*dot(c0,c0)*.05*uSp;c=vec3(0.);float j=h(gl_FragCoord.xy+uT);for(int i=0;i<5;i++)c+=texture2D(tC,u-d*(float(i)+j)/5.).rgb;c/=5.;}else c=texture2D(tC,u).rgb;float z=lz(texture2D(tD,u).r);float ao=mix(texture2D(tA,u).r,1.,smoothstep(120.,220.,z));float lu=dot(c,vec3(.25,.6,.15));c*=mix(ao,1.,smoothstep(.6,2.2,lu*E)*.8);
      {vec2 q=uR*5.;c+=(texture2D(tY,u).rgb*2.+texture2D(tY,u+q*vec2(1.,.4)).rgb+texture2D(tY,u+q*vec2(-1.,-.4)).rgb+texture2D(tY,u+q*vec2(-.4,1.)).rgb+texture2D(tY,u+q*vec2(.4,-1.)).rgb+texture2D(tY,u+q*vec2(1.7,-1.5)).rgb+texture2D(tY,u+q*vec2(-1.7,1.5)).rgb)/8.;}vec3 b=texture2D(tB,u).rgb;c=mix(c,b,mix(.028,.075,uN))+b*mix(.008,.045,uN);c*=E*(1.-dot(c0,c0)*.38*uV);c=agx(c);
      float l=dot(c,vec3(.2126,.7152,.0722));vec3 sh=mix(vec3(.985,1.,1.035),vec3(.97,1.,1.06),uN),hi=mix(vec3(1.035,1.0,.955),vec3(1.02,1.,.98),uN);c*=mix(sh,hi,smoothstep(.15,.75,l));c=pow(max(c,0.),vec3(mix(1.34,1.28,uN)));l=dot(c,vec3(.2126,.7152,.0722));c=max(mix(vec3(l),c,mix(1.36,1.34,uN)),0.);c=agxE(c);c+=(h(gl_FragCoord.xy+fract(uT)*91.)-.5)*.018;gl_FragColor=vec4(clamp(c,0.,1.)*uFade,1.);}`,{tC:i(null),tM:i(null),tB:i(null),tA:i(null),tY:i(null),tD:i(null),uC:this.uC,uE:i(1),uT:i(0),uN:et.uNight,uV:i(1),uSp:i(0),uFade:i(1),uR:i(new ze)}),this.mFx=fr("uniform sampler2D tC;uniform vec2 uR;float L(vec3 c){return dot(c,vec3(.299,.587,.114));}void main(){vec3 m=texture2D(tC,uv_).rgb;float M=L(m),a=L(texture2D(tC,uv_+vec2(-1.,-1.)*uR).rgb),b=L(texture2D(tC,uv_+vec2(1.,-1.)*uR).rgb),c=L(texture2D(tC,uv_+vec2(-1.,1.)*uR).rgb),d=L(texture2D(tC,uv_+vec2(1.,1.)*uR).rgb);float mn=min(M,min(min(a,b),min(c,d))),mx=max(M,max(max(a,b),max(c,d)));if(mx-mn<max(.04,mx*.13)){vec3 n=(texture2D(tC,uv_+vec2(uR.x,0.)).rgb+texture2D(tC,uv_-vec2(uR.x,0.)).rgb+texture2D(tC,uv_+vec2(0.,uR.y)).rgb+texture2D(tC,uv_-vec2(0.,uR.y)).rgb)*.25;gl_FragColor=vec4(clamp(m+(m-n)*.28,0.,1.),1.);return;}vec2 g=vec2(-((a+b)-(c+d)),(a+c)-(b+d));float r=max((a+b+c+d)*.03125,.0078);float q=1./(min(abs(g.x),abs(g.y))+r);g=clamp(g*q,-8.,8.)*uR;vec3 A=.5*(texture2D(tC,uv_-g*.1667).rgb+texture2D(tC,uv_+g*.1667).rgb),B=A*.5+.25*(texture2D(tC,uv_-g*.5).rgb+texture2D(tC,uv_+g*.5).rgb);float l=L(B);gl_FragColor=vec4(l<mn||l>mx?A:B,1.);}",{tC:i(null),uR:i(new ze)})}size(e,t){this.w=e,this.h=t,this.main.setSize(e,t);let n=this.q.ao?.5:.25;this.ao.setSize(e*n|0,t*n|0),this.ao2.setSize(e*n|0,t*n|0),this.ray.setSize(e>>2,t>>2),this.mips.forEach((i,r)=>i.setSize(Math.max(2,e>>r+1),Math.max(2,t>>r+1))),this.ups.forEach((i,r)=>i.setSize(Math.max(2,e>>r+1),Math.max(2,t>>r+1))),this.ldr.setSize(e,t)}pass(e,t){this.quad.material=e,this.r.setRenderTarget(t),this.r.render(this.scene,this.cam)}run(e,t){let n=this.main.depthTexture,i=this.main.texture,r=d=>d.uniforms;this.uC.value.set(e.near,e.far),this.q.ao?(r(this.mAO).tD.value=n,r(this.mAO).uP.value.set(e.projectionMatrix.elements[0],e.projectionMatrix.elements[5]),r(this.mAO).uR.value.set(1/this.w,1/this.h),this.pass(this.mAO,this.ao),r(this.mBl).tA.value=this.ao.texture,r(this.mBl).tD.value=n,r(this.mBl).uR.value.set(1/this.ao.width,1/this.ao.height),this.pass(this.mBl,this.ao2)):this.white||(this.white=1,this.r.setRenderTarget(this.ao2),this.r.setClearColor(16777215,1),this.r.clear());let o=et.uSun.value.clone().multiplyScalar(1e3).add(e.position).project(e),c=new G;e.getWorldDirection(c);let a=et.uNight.value?0:Math.max(0,c.dot(et.uSun.value)-.15)*.62;r(this.mRay).uS.value.set(o.x*.5+.5,o.y*.5+.5,a),r(this.mRay).tC.value=i,r(this.mRay).tD.value=n,this.pass(this.mRay,this.ray);let l=i,h=this.w,f=this.h;this.mips.forEach((d,m)=>{r(this.mDn).tC.value=l,r(this.mDn).uR.value.set(1/h,1/f),r(this.mDn).uF.value=m?0:1,this.pass(this.mDn,d),l=d.texture,h=d.width,f=d.height});for(let d=4;d>=0;d--){let m=d===4?this.mips[5]:this.ups[d+1];r(this.mUp).tC.value=m.texture,r(this.mUp).tB.value=this.mips[d].texture,r(this.mUp).uR.value.set(1/m.width,1/m.height),r(this.mUp).uK.value=1,this.pass(this.mUp,this.ups[d])}let u=r(this.mFin);u.tC.value=i,u.tM.value=this.mips[5].texture,u.tB.value=this.ups[0].texture,u.tA.value=this.ao2.texture,u.tY.value=this.ray.texture,u.tD.value=n,u.uE.value=t.exposure,u.uT.value=t.t%100,u.uSp.value=t.speed,u.uFade.value=t.fade,u.uR.value.set(1/this.w,1/this.h),this.pass(this.mFin,this.ldr),r(this.mFx).tC.value=this.ldr.texture,r(this.mFx).uR.value.set(1/this.w,1/this.h),this.pass(this.mFx,null)}},sh=class{constructor(e){this.rt=new Ht(4,4,{type:en,generateMipmaps:!0,minFilter:ln}),this.cam=new jt,this.q=e,et.tRefl.value=this.rt.texture}size(e,t){this.rt.setSize(Math.max(8,e*this.q.mirror|0),Math.max(8,t*this.q.mirror|0)),et.uRefl.value.set(et.uRefl.value.x,1/e,1/t,0)}render(e,t,n,i){let r=n.matrixWorld.elements,o=this.cam,c=new G(-r[0],r[1],-r[2]),a=new G(r[4],-r[5],r[6]),l=new G(r[8],-r[9],r[10]);o.matrixAutoUpdate=!1,o.matrix.makeBasis(c,a,l).setPosition(r[12],2*i-r[13],r[14]),o.matrixWorld.copy(o.matrix),o.matrixWorldInverse.copy(o.matrix).invert(),o.matrixWorldAutoUpdate=!1,o.projectionMatrix.copy(n.projectionMatrix),o.projectionMatrixInverse.copy(n.projectionMatrixInverse),o.layers.set(0),o.near=n.near,o.far=n.far;let h=et.tRefl.value;et.tRefl.value=null,e.setRenderTarget(this.rt),e.setClearColor(0,1),e.clear(),e.render(t,o),et.tRefl.value=h}};var Tn=G;function wn(s,e,t,n,i=!1,r=!0){let o=[],c=[],a=[],l=[],h=[],f=(g,v,_,M,S=0)=>(o.push(...g),c.push(v[0]*127,v[1]*127,v[2]*127,0),a.push(_,M,.2,n),l.push(e+S*16,t,0,0),o.length/3-1),u=s[0].length,d=s.map(g=>{let v=[0];for(let _=0;_<u;_++)v.push(v[_]+Math.hypot(g[(_+1)%u][0]-g[_][0],g[(_+1)%u][2]-g[_][2]));return v}),m=(g,v)=>{let _=new Tn(...s[g][v]),M=new Tn(...s[g][(v+1)%u]),S=new Tn(...s[g+1][v]),b=new Tn(...s[g+1][(v+1)%u]),y=M.clone().add(b).sub(_).sub(S),T=S.clone().add(b).sub(_).sub(M);return y.cross(T).normalize()},x=d[0];for(let g=0;g<s.length-1;g++)for(let v=0;v<u;v++){let _=(v+1)%u,M=m(g,v),S=M;i&&(M=m(g,(v+u-1)%u).add(M).normalize(),S=m(g,v).add(m(g,_)).normalize());let b=i?x[u]:Math.max(.5,x[v+1]-x[v]),y=i?x[v]:0,T=i?x[v+1]:b;if(Math.hypot(s[g][_][0]-s[g][v][0],s[g][_][2]-s[g][v][2])+Math.hypot(s[g+1][_][0]-s[g+1][v][0],s[g+1][_][2]-s[g+1][v][2])<.02)continue;let D=[f(s[g][v],M.toArray(),y,b),f(s[g][_],S.toArray(),T,b),f(s[g+1][_],S.toArray(),T,b),f(s[g+1][v],M.toArray(),y,b)];h.push(D[0],D[1],D[2],D[0],D[2],D[3])}if(r){let g=s[s.length-1],v=g.reduce((S,b)=>[S[0]+b[0]/u,S[1]+b[1]/u,S[2]+b[2]/u],[0,0,0]),_=f(v,[0,1,0],0,1,1),M=g.map(S=>f(S,[0,1,0],S[0],S[2],1));for(let S=0;S<u;S++)h.push(_,M[S],M[(S+1)%u])}let p=new rt;return p.setAttribute("position",new He(o,3)),p.setAttribute("normal",new Ve(new Int8Array(c),4,!0)),p.setAttribute("aWall",new He(a,4)),p.setAttribute("aSt",new Ve(new Uint8Array(l),4)),p.setIndex(h),p}var oM=(s,e,t)=>[...Array(s)].map((n,i)=>{let r=-i/s*Math.PI*2,[o,c=0]=[].concat(e(i/s*Math.PI*2));return[Math.cos(r+c)*o,typeof t=="function"?t(i/s*Math.PI*2):t,Math.sin(r+c)*o]}),Ft=(s,e,t,n=0,i=0)=>{let r=i?[[s,-e+i],[s,e-i],[s-i,e-i],[s-i,e],[-s+i,e],[-s+i,e-i],[-s,e-i],[-s,-e+i],[-s+i,-e+i],[-s+i,-e],[s-i,-e],[s-i,-e+i]]:[[s,-e],[s,e],[-s,e],[-s,-e]],o=Math.cos(n),c=Math.sin(n);return r.reverse().map(([a,l])=>[a*o-l*c,t,a*c+l*o])};function o0(s,e,t,n){let i=w=>{let C=e.marks[w];return C?[C[0],-C[1]]:null},r=(w,C,N,R,A=0,P=0)=>{let F=new tt(w,C);return F.position.set(N,A,R),F.rotation.y=P,F.castShadow=F.receiveShadow=!0,s.add(F),F},o=(w,C,N,R,A=0)=>{let P=new We({color:w,roughness:C,metalness:N});return Ue(P,F=>{F.fragmentShader=F.fragmentShader.replace("#include <emissivemap_fragment>",R?`totalEmissiveRadiance+=uNight*vec3(${R.join()})*${A.toFixed(2)}*(.8+.2*sin(gWP.y*.6+uTime*.4));`:"")},"lm"+w+(R||""))},c=o(11775654,.7,0,[.55,.3,.62],.35),a=o(9212310,.4,.8),l=o(14210768,.5,.1,[1,.8,.55],.35),h=o(13223874,.5,.2,[.9,.85,.7],.5),f;if(f=i(2)){let R=[],A=P=>P/72*590;for(let P=0;P<=72;P++){let F=A(P)/632,B=F*2.09,V=46*Math.pow(.545,F*1.05);R.push(oM(96,X=>{let K=Math.cos(3*X),W=Math.exp(-Math.pow(Math.atan2(Math.sin(X-.25),Math.cos(X-.25))/.075,2));return[V*(1+.1*K-.1*W),-B]},P===72?X=>592+40*(.5+.5*Math.cos(X-1.1)):A(P)))}r(wn(R,3,200,632,!0,!1),t,...f),r(new $e(17,22,560,32),a,f[0],f[1],280)}if(f=i(3)){let C=(A,P)=>{let F=[],B=[[41,0],[0,41],[-41,0],[0,-41]],V=Math.min(A,41-.01);return[[41,0],[41-V,V],[-(41-V),V],[-41,0],[-(41-V),-V],[41-V,-V]].reverse().map(([K,W])=>[K,P,W])},N=A=>A<40?41:41-33.5*Math.pow((A-40)/452,.92),R=[];for(let A=0;A<=432;A+=24)R.push(C(N(A),A));r(wn(R,3,41,492),t,...f,0,.82);for(let A of[1,-1]){let P=[],F=B=>25-(B-432)*.1;for(let B=432;B<=474;B+=14){let V=N(B),X=16+(B-432)*.17;P.push([[41,-V*.2],[41,V*.2],[X+6,V],[X,V],[X,-V],[X+6,-V]].map(([K,W])=>[K*A,B,W*A]).reverse())}r(wn(P,3,41,492),t,...f,0,.82)}r(wn([C(N(474),474),C(N(492),492)],3,41,492),t,...f,0,.82)}if(f=i(4)){let w=0,C=27,N=[],R=[62,52,46,40,35,30,25,20,16,12,9,7,5];R.forEach((P,F)=>{N.push(wn([Ft(C,C,w,0,4.5),Ft(C,C,w+P*.86,0,4.5),Ft(C+1.1,C+1.1,w+P,0,4.7)],3,66,421)),w+=P,C-=F<8?1.15:2.3}),N.push(wn([Ft(4,4,w),Ft(1.4,1.4,w+22),Ft(.3,.3,420.5)],3,66,421)),r(It(N),t,...f,0,.25);let A=[];w=0,C=27,R.forEach((P,F)=>{for(let B=0;B<4;B++)for(let V of[-.55,-.2,.2,.55]){let X=new qt(.5,P,1);X.translate(V*C,w+P/2,C+.4),X.rotateY(B*Math.PI/2),A.push(X)}w+=P,C-=F<8?1.15:2.3}),r(It(A),o(11120048,.35,.7,[1,.78,.45],.35),...f,0,.25)}if(f=i(1)){let w=Ue(new We({roughness:.25,metalness:.35}),A=>{A.vertexShader=A.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position;`),A.fragmentShader=A.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
varying vec3 vO;`).replace("#include <map_fragment>","vec3 o=normalize(vO);float R=length(vO);vec2 g=vec2(atan(o.z,o.x)*R/2.1,asin(o.y)*R/2.1);g.x*=max(cos(asin(o.y)),.2);vec2 q=vec2(g.x+g.y*.5,g.y);vec2 f=abs(fract(q)-.5);float ln=smoothstep(.47-fwidth(q.x),.49,max(f.x,f.y));float band=smoothstep(.10,.08,abs(o.y));vec3 pk=mix(vec3(.52,.10,.17),vec3(.30,.08,.16),h21(floor(q)));diffuseColor.rgb=mix(mix(pk,vec3(.75,.72,.72),ln*.8),vec3(.05,.07,.09),band);totalEmissiveRadiance+=uNight*(mix(vec3(1.,.10,.42),vec3(.42,.16,1.),.5+.5*sin(uTime*.25+o.y*2.))*(.30+.9*step(.72,h21(floor(q)+floor(uTime*.7)))+ln*.9)+band*vec3(1.,.8,.5));")},"pearl"),C=(A,P,F)=>r(new ni(A,64,40),F,...f,P);C(25,93,w),C(22.5,272,w),C(7.5,341,w);let N=[],R=[];for(let A=0;A<3;A++){let P=A*2.0944+.4,F=new $e(4.5,4.5,286,24);F.translate(Math.cos(P)*9,143,Math.sin(P)*9),N.push(F);let B=new $e(3.5,3.5,104,18);B.translate(0,0,0);let V=new Tn(-Math.cos(P)*36,88,-Math.sin(P)*36),X=new ht().setFromUnitVectors(new Tn(0,1,0),V.clone().normalize());B.applyQuaternion(X),B.translate(Math.cos(P)*32,45,Math.sin(P)*32),N.push(B);let K=new ni(6,24,16);K.translate(Math.cos(P)*50,5,Math.sin(P)*50),R.push(K)}for(let A of[140,164,188,212,236]){let P=new ni(6,24,16);P.translate(0,A,0),R.push(P)}N.push(new $e(33,36,9,48).translate(0,4.5,0)),r(It(N),c,...f),r(It(R),o(9056069,.3,.3,[1,.2,.5],.8),...f),r(It([new $e(3.6,4.2,44,18).translate(0,314,0),new $e(1.4,2.4,60,12).translate(0,378,0),new $e(.5,1.1,62,8).translate(0,437,0)]),c,...f)}if(f=i(5)){let w=[wn([Ft(8.5,8.5,0),Ft(8.5,8.5,52)],5,90,60),wn([Ft(7,7,52),Ft(7,7,66)],5,90,66),wn([Ft(5,5,66),Ft(5,5,73)],5,90,73),wn([Ft(3.2,3.2,73),Ft(2.6,2.6,78)],5,90,79)],C=-.12;r(It(w),t,f[0]+6,f[1],0,C);let N=document.createElement("canvas");N.width=N.height=256;let R=N.getContext("2d");R.fillStyle="#efe6cf",R.beginPath(),R.arc(128,128,126,0,7),R.fill(),R.strokeStyle=R.fillStyle="#1c1712",R.lineWidth=7,R.beginPath(),R.arc(128,128,120,0,7),R.stroke();for(let X=0;X<12;X++)R.save(),R.translate(128,128),R.rotate(X*Math.PI/6),R.fillRect(-4,-108,8,24),R.restore();let A=new Date,P=(A.getUTCHours()+8)%12,F=A.getUTCMinutes();for(let[X,K,W]of[[(P+F/60)*Math.PI/6,62,12],[F*Math.PI/30,96,8]])R.save(),R.translate(128,128),R.rotate(X),R.fillRect(-W/2,-K,W,K+14),R.restore();let B=new Mi(N);B.colorSpace=Mt;let V=Ue(new We({map:B,roughness:.5,emissive:16769704,emissiveMap:B,emissiveIntensity:0}),X=>{X.fragmentShader=X.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.85,.55)*uNight*1.6;")},"clock");for(let X=0;X<4;X++){let K=C+X*Math.PI/2,W=r(new ja(2.9,40),V,f[0]+6+Math.sin(K)*7.06,f[1]+Math.cos(K)*7.06,59.5,K)}}if(n[6]){let w=n[6].P,C=w.reduce((B,V)=>V[0]>B[0]?V:B),N=w.filter(B=>B[0]>C[0]-16),R=N.reduce((B,V)=>B+V[0],0)/N.length-5,A=N.reduce((B,V)=>B+V[1],0)/N.length,P=n[6].H;r(wn([Ft(9,9,0),Ft(9,9,P+14)],5,120,P+14),t,R,-A,0,-.3);let F=new Si(12.2,19,4,1);F.rotateY(Math.PI/4),r(F,o(4161384,.55,.25,[.35,1,.65],.55),R,-A,P+14+9.5,-.3),r(new $e(.1,.7,7,8),a,R,-A,P+14+21)}(f=i(8))&&(r(wn([Ft(9,9,0),Ft(9,9,34)],5,77,34),t,...f,0,.3),r(wn([Ft(6,6,34),Ft(5.5,5.5,52)],5,77,52),t,...f,0,.3),r(new $e(.25,3.6,54,12),o(13081148,.3,.9,[1,.7,.25],.7),f[0],f[1],79));let u=w=>{let C=0,N=0;w.forEach((J,re)=>{let ue=w[(re+1)%w.length],ee=Math.hypot(ue[0]-J[0],ue[1]-J[1]);ee>N&&(N=ee,C=re)});let R=w[C],A=w[(C+1)%w.length],P=[(A[0]-R[0])/N,(A[1]-R[1])/N],F=w.map(J=>(J[0]-R[0])*P[0]+(J[1]-R[1])*P[1]),B=w.map(J=>-(J[0]-R[0])*P[1]+(J[1]-R[1])*P[0]),V=Math.min(...F),X=Math.max(...F),K=Math.min(...B),W=Math.max(...B);return{at:(J,re)=>{let ue=V+(X-V)*J,ee=K+(W-K)*re;return[R[0]+P[0]*ue-P[1]*ee,-(R[1]+P[1]*ue+P[0]*ee)]},W:X-V,D:W-K,ry:Math.atan2(P[1],P[0])}},d=(w,C,N=1)=>{let R=w.reduce((A,P)=>[A[0]+P[0]/w.length,A[1]+P[1]/w.length],[0,0]);return w.map(A=>[R[0]+(A[0]-R[0])*N,C,-(R[1]+(A[1]-R[1])*N)])},m=(w,C,N,R,A,P=N)=>wn([d(w,C),d(w,N)],R,A,P),x=(w,C,N,R,A,P,F,B,V,X,K=1)=>r(wn([Ft(N,R,A),Ft(N*K,R*K,P)],B,V,X),t,w,C,0,F),p=(w,C,N,R,A,P,F,B)=>r(new qt(R,A,P),B,w,C,N??0,F),g=(w,C=.7,N=0)=>o(w,C,N),v=(w,C,N,R,A,P,F,B)=>r(new qt(A,R-N,P),B,w,C,(N+R)/2,F),_=g(13221282),M=g(12169892),S=g(5078892,.6,.2),b=g(3816770,.75),y=o(15000284,.55,0,[1,.9,.7],.3),T=o(13212216,.3,.85,[1,.72,.25],.55),D=(()=>{let w=new Pt({color:2373180,roughness:.08,metalness:.1});return Ue(w,C=>{C.fragmentShader=C.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=vec3(1.,.82,.55)*uNight*.5*step(.5,h21(floor(vec2(gWP.x+gWP.z,gWP.y)*.35)));")},"lmglass")})(),E;if(E=n[10]){let w=u(E.P),C=E.H,N=null;for(let[F,B]of[[.5,0],[.5,1],[0,.5],[1,.5]]){let V=w.at(F,B);(!N||V[0]>N[0])&&(N=V)}let R=w.at(.5,.5),A=N[0]+(R[0]-N[0])*.26,P=N[1]+(R[1]-N[1])*.26;x(A,P,13,13,C-1,C+7,w.ry,5,60,C+7),r(new $e(9.6,10.2,8,40),_,A,P,C+10.5);for(let F=0;F<16;F++){let B=F/16*6.283;r(new $e(.55,.6,7.4,10),_,A+Math.cos(B)*10.6,P+Math.sin(B)*10.6,C+10.6)}r(new $e(11.6,11.6,.9,40),_,A,P,C+14.7),r(new ni(9.7,40,20,0,6.3,0,1.571).scale(1,1.02,1),g(9210496,.65),A,P,C+15),r(new $e(1.3,1.6,3.4,12),_,A,P,C+26),r(new Si(1.7,2.4,12),_,A,P,C+28.8),r(new $e(.08,.1,9,6),a,A,P,C+34)}if(E=n[11]){let w=u(E.P),C=w.at(.5,.5),N=w.W/2,R=w.D/2;for(let[A,P,F,B]of[[1,1,0,12],[.8,.84,12,52],[.6,.7,52,62],[.46,.56,62,71],[.32,.42,71,78],[.18,.28,78,84]])x(C[0],C[1],N*A,R*P,F,B,w.ry,9,178,200);r(new $e(.12,.3,16,8),a,C[0],C[1],91)}if(E=n[12]){let w=u(E.P),C=w.at(.5,.5),N=Math.min(w.W,w.D)/2;for(let[R,A,P]of[[1,0,5.5],[.93,5.5,11],[.86,11,15]])v(C[0],C[1],A,P,N*2*R,N*2*R,w.ry,_);r(new $e(N*.62,N*.6,9,64),M,C[0],C[1],19.5),r(new $e(N*.8,N*.66,3.6,64),_,C[0],C[1],25.4),r(new $e(N*.8,N*.8,1.6,64),_,C[0],C[1],28),r(new ni(N*.42,40,12,0,6.3,0,1.2).scale(1,.28,1),D,C[0],C[1],26.6);for(let R=0;R<4;R++){let A=w.ry+R*Math.PI/2;r(new Qa(7.4,1.35,10,30,Math.PI),_,C[0]+Math.sin(A)*N*.77,C[1]+Math.cos(A)*N*.77,28).rotation.set(0,A,0);let F=r(new qt(16,11,.6),D,C[0]+Math.sin(A)*N*1.003,C[1]+Math.cos(A)*N*1.003,5.6);F.rotation.y=A}}if(E=n[13]){let w=u(E.P),C=w.at(.5,.5),N=w.W*.8,R=w.D*.78;v(C[0],C[1],0,18,N*.84,R*.8,w.ry,D),v(C[0],C[1],0,1.6,N,R,w.ry,M),v(C[0],C[1],18,26,N*.52,R*.72,w.ry,y);for(let B of[-1,1])for(let V of[-1,1]){let X=B*N*.33,K=V*R*.3,W=Math.cos(w.ry),J=Math.sin(w.ry);v(C[0]+X*W+K*J,C[1]-X*J+K*W,0,34,7,7,w.ry,y)}let A=24,P=new qt(N*1.06,3.2,R*.96,A,1,1),F=P.attributes.position;for(let B=0;B<F.count;B++){let V=F.getX(B)/(N*.53);F.setY(B,F.getY(B)*(1-.55*Math.abs(V))+9.5*V*V)}P.computeVertexNormals(),r(P,y,C[0],C[1],31,w.ry)}if(E=n[14]){let w=u(E.P),C=E.H;for(let[N,R]of[[.2,.2],[.8,.2],[.2,.8],[.8,.8]]){let A=w.at(N,R),P=Math.min(w.W,w.D)*.4;v(A[0],A[1],C-1,C+5,P*.3,P*.3,w.ry,y),r(new $e(P*.74,P*.22,4.6,4).rotateY(Math.PI/4),y,A[0],A[1],C+6.6,w.ry)}}if(E=n[15]){let w=E.P.reduce((V,X)=>X[0]-X[1]<V[0]-V[1]?X:V),C=E.P.reduce((V,X)=>[V[0]+X[0]/E.P.length,V[1]+X[1]/E.P.length],[0,0]),N=Math.hypot(C[0]-w[0],C[1]-w[1]),R=w[0]+(C[0]-w[0])/N*9,A=-(w[1]+(C[1]-w[1])/N*9),P=o(14929818,.7,0,[1,.75,.35],.5),F=E.H,B=8;for(let V of[8.5,7,6,5]){r(new $e(B*.62,B*.62,V,12),P,R,A,F+V/2);for(let X=0;X<12;X++){let K=X/12*6.283;r(new $e(.34,.38,V,8),P,R+Math.cos(K)*B*.92,A+Math.sin(K)*B*.92,F+V/2)}r(new $e(B*1.05,B*1.05,.7,12),P,R,A,F+V),F+=V,B*=.78}r(new Si(B*.9,5,12),P,R,A,F+2.8),r(new $e(.06,.15,6,6),a,R,A,F+8)}if(E=n[17]){let w=u(E.P),C=w.at(.5,.5),N=w.W/2,R=w.D/2;for(let[A,P,F]of[[1,.55,40],[.8,.75,50],[.62,.92,60],[.46,.98,69],[.26,.8,77]])x(C[0],C[1],N*A,R*P,0,F,w.ry,9,178,200)}if(E=n[18]){let w=E.P.reduce((F,B)=>B[0]+B[1]*-1>F[0]+F[1]*-1?B:F),C=E.P.reduce((F,B)=>[F[0]+B[0]/E.P.length,F[1]+B[1]/E.P.length],[0,0]),N=Math.hypot(C[0]-w[0],C[1]-w[1]),R=w[0]+(C[0]-w[0])/N*11,A=-(w[1]+(C[1]-w[1])/N*11),P=u(E.P).ry;x(R,A,7.5,7.5,E.H-1,E.H+11,P,5,60,70),x(R,A,5,5,E.H+11,E.H+17,P,5,60,70),r(new ni(4.6,24,14,0,6.3,0,1.6).scale(1,1.25,1),S,R,A,E.H+17),r(new $e(.9,1.2,3,10),S,R,A,E.H+24),r(new Si(.6,5,8),S,R,A,E.H+28)}if(E=n[19]){r(m(E.P,0,26,4,90,26),t,0,0);let w=u(E.P),C=w.at(.5,.5),N=w.ry,R=21;x(C[0],C[1],R,R,0,146,N,3,200,285),x(C[0],C[1],R*.94,R*.94,146,236,N+Math.PI/4,3,200,285,.97);for(let A=0;A<4;A++){let P=new rt,F=A*Math.PI/2,B=49,V=R*.9,X=[[-V,0,V],[V,0,V],[1.2,B,2.4],[-1.2,B,2.4],[-V*.55,0,V*.72],[V*.55,0,V*.72]].map(([W,J,re])=>[W*Math.cos(F)+re*Math.sin(F),J,-W*Math.sin(F)+re*Math.cos(F)]),K=[];for(let W of[[0,1,2],[0,2,3],[1,0,4],[1,4,5],[1,5,2],[4,0,3],[5,4,3],[5,3,2]])for(let J of W)K.push(...X[J]);P.setAttribute("position",new He(K,3)),P.computeVertexNormals(),r(P,a,C[0],C[1],236,N+Math.PI/4)}r(new $e(.3,.8,14,8),a,C[0],C[1],285)}if(E=n[21]){r(m(E.P,0,48,4,31,48),t,0,0);let w=u(E.P),C=w.at(.62,.5),N=Math.min(23,w.D*.26);r(wn([Ft(N*1.25,N*.72,0),Ft(N*1.25,N*.72,205),Ft(N*1,N*.55,246)],3,66,333),t,C[0],C[1],0,w.ry);for(let R of[-1,1]){let A=C[0]+Math.cos(w.ry)*R*N*.62,P=C[1]-Math.sin(w.ry)*R*N*.62;r(new $e(.5,1.7,90,12),a,A,P,288),r(new $e(2.6,2.6,26,16),a,A,P,246)}}if(E=n[22]){let w=u(E.P),C=w.at(0,.5),N=w.at(1,.5),R=C[0]>N[0]?0:1;for(let A of[.22,.78]){let P=w.at(R?.95:.05,A);x(P[0],P[1],4.6,4.6,0,33,w.ry,9,60,200);for(let[F,B]of[[-1,-1],[1,-1],[1,1],[-1,1]])r(new Si(1,7,6),M,P[0]+(F*Math.cos(w.ry)+B*Math.sin(w.ry))*4.1,P[1]+(-F*Math.sin(w.ry)+B*Math.cos(w.ry))*4.1,36);r(new Si(4.5,27,8),b,P[0],P[1],46.5)}}if(E=n[23]){let w=u(E.P),C=w.at(.5,.5),N=w.W/2,R=w.D/2;x(C[0],C[1],N,R,0,48,w.ry,5,60,90),x(C[0],C[1],N*.8,R*.86,48,60,w.ry,5,60,90);let A=new $e(.5,1,7,4,5).rotateY(Math.PI/4),P=A.attributes.position;for(let F=0;F<P.count;F++){let B=(P.getY(F)+3.5)/7,V=1.35*(.42+.58*(1-B)**1.7)/(1-.5*B);P.setX(F,P.getX(F)*N*.86*V),P.setZ(F,P.getZ(F)*R*.92*V)}A.computeVertexNormals(),r(A,g(3108732,.4,.15),C[0],C[1],63,w.ry)}if(E=n[24]){let w=u(E.P),C=[[0,0],[1,0],[0,1],[1,1]].map(([F,B])=>w.at(F,B)).sort((F,B)=>F[0]-B[0])[0],N=w.at(.5,.5),R=Math.hypot(N[0]-C[0],N[1]-C[1]),A=C[0]+(N[0]-C[0])/R*7,P=C[1]+(N[1]-C[1])/R*7;x(A,P,4.4,4.4,0,40,w.ry,9,60,200);for(let[F,B]of[[-1,-1],[1,-1],[1,1],[-1,1]])v(A+(F*Math.cos(w.ry)+B*Math.sin(w.ry))*3.9,P+(-F*Math.sin(w.ry)+B*Math.cos(w.ry))*3.9,40,43.5,1.3,1.3,w.ry,M)}{let N=0,R=6.2;for(let A=0;A<5;A++){x(-3186,578,R,R,N,N+6.2,.1,8,200,60);let P=new $e(R*.72,R*1.95,1.8,4).rotateY(Math.PI/4);r(P,T,-3186,578,N+6.8,.1),N+=7,R*=.9}r(new Si(R*.9,13,16),T,-3186,578,N+7)}let U=(w,C,N,R)=>{let A=N.clone().sub(C),P=A.length(),F=new ht().setFromUnitVectors(new Tn(0,1,0),A.normalize()),B=new qt(R,P,R);B.applyQuaternion(F),B.translate((C.x+N.x)/2,(C.y+N.y)/2,(C.z+N.z)/2),w.push(B)};{let w=new Tn(1133,0,-1601),C=new Tn(1161,0,-1706),N=C.clone().sub(w),R=N.length();N.normalize();let A=new Tn(-N.z,0,N.x),P=[];for(let F of[-1,1])for(let[B,V]of[[0,.5],[.5,1]]){let K=J=>w.clone().addScaledVector(N,R*(B+(V-B)*J/8)).addScaledVector(A,F*6.6).setY(1.6),W=J=>K(J).setY(1.6+8.4*Math.sin(Math.PI*Math.min(1,Math.max(0,J/8)))**.62);for(let J=0;J<8;J++)U(P,K(J),K(J+1),.55),U(P,W(J),W(J+1),.6),J&&U(P,K(J),W(J),.34),J>0&&J<7&&U(P,J<8/2?W(J):K(J),J<8/2?K(J+1):W(J+1),.26),F===1&&J>1&&J<7&&U(P,W(J),W(J).addScaledVector(A,-13.2),.34)}r(It(P),o(7305856,.5,.5,[.35,.55,1],.6),0,0)}let O=(w,C,N,R,A,P)=>{let F=new Tn(w[0],0,-w[1]),B=new Tn(C[0],0,-C[1]),V=B.clone().sub(F),X=V.length();V.normalize();let K=new Tn(-V.z,0,V.x),W=[],J=[];for(let ue of N){let ee=F.clone().addScaledVector(V,X*ue),fe=(Ge,he)=>ee.clone().addScaledVector(K,Ge).setY(he);for(let Ge of[-1,1]){U(W,fe(Ge*A*.8,0),fe(Ge*A,P),6),U(W,fe(Ge*A,P),fe(Ge*A*.42,R),4.6);for(let he=1;he<=11;he++)for(let Be of[-1,1]){let Ke=he/11.5*X*(ue<.5?Be<0?ue:.5-ue:Be>0?1-ue:ue-.5)*.98;U(J,fe(Ge*A*.45,R-8-(11-he)*3),fe(Ge*(A-1.5),P+1).addScaledVector(V,Be*Ke),.3)}}U(W,fe(-A,P-4),fe(A,P-4),4),U(W,fe(-A*.5,R*.86),fe(A*.5,R*.86),3.4)}r(It(W),l,0,0);let re=r(It(J),h,0,0);re.castShadow=!1};O([2230,-2384],[2971,-2695],[.215,.785],150,17,46),O([6110,3275],[6681,2752],[.1,.9],200,18,46);{let w=new Tn(138,0,4003),C=new Tn(379,0,4705),N=C.clone().sub(w),R=N.length();N.normalize();let A=new Tn(-N.z,0,N.x),P=[],F=[],B=34,V=(X,K)=>{let W=X/B,J=Math.sin(Math.PI*W);return w.clone().addScaledVector(N,R*(.1+.8*W)).addScaledVector(A,K*(24-12*J)).setY(4+104*Math.pow(J,.92))};for(let X of[-1,1])for(let K=0;K<B;K++){U(P,V(K,X),V(K+1,X),4.2);let W=V(K,X);W.y>50&&K%1===0&&U(F,W,w.clone().addScaledVector(N,R*(.1+.8*K/B)).addScaledVector(A,X*13.5).setY(46),.32),X>0&&W.y>56&&K%2===0&&U(P,W,V(K,-1),2.2)}r(It(P),l,0,0),r(It(F),h,0,0)}}var St=G,dr=new St(1,0,0),To=new St(0,1,0),vs=new ht,An=new ht,ji=new St,rh=new St,Ao=new St,l0={bike:{paint:742744,R:.345,sit:[1.008,-.185],up:[1.1,-.02],grip:[.263,.348,-.042],bar:[.115,.005,-.04],palm:-.42,bend:.36,far:[.03,1,-.14],rise:.11},ebike:{paint:14275264,R:.232,sit:[.842,-.205],up:[.842,-.205],grip:[.274,.236,-.124],bar:[.135,-.002,-.043],palm:-.3,bend:.13,far:[.06,.82,-.16],rise:.17,foot:[.092,.409,.155]}},ah=class{constructor(e,t,n,i){this.root=new Vt,this.lean=new Vt,this.pitch=new Vt,this.root.add(this.lean),this.lean.add(this.pitch),e.add(this.root),this.body=t.scene,this.pitch.add(this.body),this.lights=[],this.veh={};for(let[o,c]of[["bike",n],["ebike",i]]){let a=c.scene,l=u=>a.getObjectByName(u)||null,h=this.veh[o]={fit:l0[o],bike:a,steer:l("bike_steer"),wf:l("wheel_front"),wr:l("wheel_rear"),crank:l("crank"),pa:l("pedal_a"),pb:l("pedal_b")},f=null;h.steer.updateMatrixWorld(),h.steer.attach(h.wf),this.pitch.add(a),a.traverse(u=>{if(!u.isMesh)return;u.castShadow=u.receiveShadow=!0,u.layers.set(1),u.layers.enable(0);let d=u.material;if(d.name=d.name.replace(/\.\d+$/,""),d.name==="paint"){let m=new Pt({color:l0[o].paint,roughness:.35,metalness:o==="bike"?.35:.05,clearcoat:1,clearcoatRoughness:.06,name:"paint"});u.material=f||=Ue(m,null,"pt")}else if(!d.userData.l){d.userData.l=1;let m=d.name==="taillight"?"vec3(6.,.12,.06)*(.12+uNight)":d.name==="headlight"?"vec3(6.,5.6,4.6)*(.05+uNight)":d.name==="screen"?"vec3(.10,.42,.50)*(.5+uNight)":d.name==="reflector"?"vec3(.9,.25,.02)*uNight*.4":null;Ue(d,m&&(x=>{x.fragmentShader=x.fragmentShader.replace("#include <emissivemap_fragment>",`totalEmissiveRadiance+=${m};`)}),"bk"+d.name),d.name==="steel"&&(d.roughness=.3)}})}this.use("bike"),this.body.traverse(o=>{o.isBone&&((this.B||={})[o.name]=o),o.isMesh&&(o.castShadow=o.receiveShadow=!0,o.frustumCulled=!1,o.layers.set(1),o.layers.enable(0),o.material=lM(o.material))}),this.body.updateMatrixWorld(!0),this.rest={},this.restM={};for(let o in this.B){let c=this.B[o];this.restM[o]=c.matrixWorld.clone(),this.rest[o]={q:c.quaternion.clone(),p:c.position.clone(),w:c.getWorldQuaternion(new ht)}}let r=o=>this.B[o].getWorldPosition(new St);this.len={};for(let o of["l","r"])this.len[o]={a:[r("upperarm_"+o).distanceTo(r("lowerarm_"+o)),r("lowerarm_"+o).distanceTo(r("hand_"+o))],g:[r("thigh_"+o).distanceTo(r("calf_"+o)),r("calf_"+o).distanceTo(r("foot_"+o))]};this.sp=this.pitch,this.free=new Wt,this.scene=e,this.pel0=r("pelvis"),this.ck=0,this.stand=0,this.t=0}use(e){let t=this.veh[e];Object.assign(this,t),this.kind=e;for(let n in this.veh)this.veh[n].bike.visible=n===e}rot(e,t,n){let i=this.B[e];i.parent.getWorldQuaternion(An),this.inv.copy(this.pitchQ).invert(),An.premultiply(this.inv),vs.setFromAxisAngle(t,n);let r=An.clone().multiply(i.quaternion).premultiply(vs);i.quaternion.copy(An.invert().multiply(r)),i.updateMatrixWorld(!0)}pos(e,t){return this.sp.worldToLocal(this.B[e].getWorldPosition(t))}aim(e,t,n){this.pos(e,ji),this.pos(t,rh),rh.sub(ji).normalize(),Ao.copy(n).sub(ji).normalize();let i=new ht().setFromUnitVectors(rh,Ao),r=this.B[e];r.parent.getWorldQuaternion(An),this.inv.copy(this.pitchQ).invert(),An.premultiply(this.inv);let o=An.clone().multiply(r.quaternion).premultiply(i);r.quaternion.copy(An.invert().multiply(o)),r.updateMatrixWorld(!0)}limb(e,t,n,i,r,[o,c]){let a=this.pos(e,new St),l=i.clone().sub(a),h=l.length(),f=(o+c)*.998;h>f&&(l.multiplyScalar(f/h),h=f);let u=l.clone().normalize(),d=Fe((o*o+h*h-c*c)/(2*o*h),-1,1),m=r.clone().addScaledVector(u,-r.dot(u)).normalize(),x=a.clone().addScaledVector(u,o*d).addScaledVector(m,o*Math.sqrt(1-d*d));this.aim(e,t,x),this.aim(t,n,a.add(l))}world(e,t,n,i=0){let r=this.B[e];r.parent.getWorldQuaternion(An),this.inv.copy(this.pitchQ).invert(),An.premultiply(this.inv);let o=this.rest[t].w.clone().premultiply(vs.setFromAxisAngle(dr,n)).premultiply(new ht().setFromAxisAngle(To,i));r.quaternion.copy(An.invert().multiply(o)),r.updateMatrixWorld(!0)}setClips(e){this.cl=e;let t=[...e.names].sort((n,i)=>this.depth(n)-this.depth(i));this.order=t;for(let n of["walk","getup","idle"])e[n].Q=e[n].q.map(i=>Object.fromEntries(i.map((r,o)=>[e.names[o],new ht(...r)])))}depth(e){let t=0,n=this.B[e];for(;n.parent;)t++,n=n.parent;return t}sample(e,t,n,i){let r=this.cl[e],o=r.Q.length;t=i?(t%1+1)%1*o:Fe(t,0,1)*(o-1);let c=Math.floor(t)%o,a=i?(c+1)%o:Math.min(o-1,c+1),l=t%1,h=new ht().setFromAxisAngle(To,n.yaw),f={};for(let d of this.order)f[d]=r.Q[c][d].clone().slerp(r.Q[a][d],l).premultiply(h).multiply(this.rest[d].w);let u=new St(...r.p[c]).lerp(new St(...r.p[a]),l).applyQuaternion(h);return{Q:f,p:u.add(Ao.set(n.x,n.y,n.z))}}grab(){let e={};for(let t of this.order)e[t]=this.B[t].getWorldQuaternion(new ht);return{Q:e,p:this.B.pelvis.getWorldPosition(new St)}}mix(e,t,n){let i={};for(let r of this.order)i[r]=e.Q[r].clone().slerp(t.Q[r],n);return{Q:i,p:e.p.clone().lerp(t.p,n)}}apply(e){for(let n in this.rest)this.B[n].quaternion.copy(this.rest[n].q),this.B[n].position.copy(this.rest[n].p);this.body.updateMatrixWorld(!0);let t=this.B.pelvis;t.position.copy(t.parent.worldToLocal(ji.copy(e.p)));for(let n of this.order){let i=this.B[n];i.parent.getWorldQuaternion(An),i.quaternion.copy(An.invert().multiply(e.Q[n])),i.updateMatrixWorld(!0)}}handTo(e,t,n){let i=e==="l"?1:-1,r=this.B["hand_"+e].getWorldPosition(new St);this.limb("upperarm_"+e,"lowerarm_"+e,"hand_"+e,r.lerp(t,n),new St(-.2,-1,-.2).add(ji.set(Math.cos(this.ayaw)*i*.5,0,-Math.sin(this.ayaw)*i*.5)),this.len[e].a)}off(e){e&&this.sp!==this.free?(this.scene.add(this.body),this.body.position.set(0,0,0),this.body.rotation.set(0,0,0),this.sp=this.free):!e&&this.sp!==this.pitch&&(this.pitch.add(this.body),this.sp=this.pitch)}hold(e,t,n,i,r,o=1){if(!this.hf){this.hf={};for(let m of["l","r"]){let x=b=>new St().setFromMatrixPosition(this.restM[b+"_"+m]),p=x("hand"),g=x("pinky_01").sub(x("index_01")).normalize(),v=x("middle_01").sub(p),_=v.clone().addScaledVector(g,-v.dot(g)).normalize(),M=new St().crossVectors(g,_),S=Math.sign(M.y);this.hf[m]={K:g,F:_,U:M,sg:S,c:new St().addScaledVector(_,.079).addScaledVector(M,-.039*S).addScaledVector(g,v.dot(g)+.012)}}}let c=this.hf[e],a=n.clone().normalize(),l=i.clone().addScaledVector(a,-i.dot(a)).normalize(),h=new St().crossVectors(a,l),f=new ht().setFromRotationMatrix(new Ae().makeBasis(a,l,h).multiply(new Ae().makeBasis(c.K,c.F,c.U).transpose())),u=t.clone().sub(c.c.clone().applyQuaternion(f));o<1&&u.lerpVectors(this.pos("hand_"+e,new St),u,o),this.limb("upperarm_"+e,"lowerarm_"+e,"hand_"+e,u,r,this.len[e].a);let d=this.B["hand_"+e];d.parent.getWorldQuaternion(An),this.inv.copy(this.pitchQ).invert(),An.premultiply(this.inv),d.quaternion.slerp(An.invert().multiply(f).multiply(this.rest["hand_"+e].w),o),d.updateMatrixWorld(!0)}onFoot(e,t){let n=t.av,i=t.mode,r=()=>{let a=this.sample("walk",n.ph,n,!0),l=this.sample("idle",0,n);return this.mix(l,a,Fe(Math.abs(n.v)/.55,0,1))};this.ayaw=n.yaw;let o,c=0;if(i!==this.pm&&(this.from=this.last||this.grab(),this.pm=i),i==="fall"){let a=this.sample("getup",0,n),l=Ji(0,.62,t.mt);o=this.mix(this.from,a,l),o.p.y+=Math.sin(Math.PI*Fe(t.mt/.62,0,1))*.16+(t.mt>.62?Math.exp(-(t.mt-.62)*9)*Math.abs(Math.sin((t.mt-.62)*16))*.05:0)}else if(i==="getup")o=this.sample("getup",t.mt/t.w.getupTime,n);else if(i==="fetch"){if(o=this.mix(this.from,r(),Ji(0,.3,t.mt)),t.lifting!==void 0){let a=t.lifting,l=Ji(0,.4,a)*(1-Ji(.5,1.25,a));o.p.y-=l*.2;for(let[h,f]of[["spine_01",.28],["spine_02",.3],["spine_03",.25],["neck_01",.1],["pelvis",.35]]){vs.setFromAxisAngle(ji.set(Math.cos(n.yaw),0,-Math.sin(n.yaw)),l*f*1.3);for(let u of h==="pelvis"?["pelvis"]:[h])o.Q[u].premultiply(vs)}c=Ji(.1,.45,a)}}else if(i==="walk"){o=r(),c=1;for(let a of["spine_02","spine_03"])o.Q[a].premultiply(vs.setFromAxisAngle(To,-.14))}else{let a=this.ride0,l=r(),h=Ji(0,.8,t.mt),f=i==="mount"?h:1-h;o=this.mix(l,a,f),o.p.y+=Math.sin(Math.PI*f)*.13;let u=Math.sin(Math.PI*f)*1.15;vs.setFromAxisAngle(ji.set(Math.sin(t.yaw),0,Math.cos(t.yaw)),-u);let d=(t.bs||1)>0?"r":"l";d==="l"&&vs.invert();for(let m of["thigh_","calf_","foot_"])o.Q[m+d].premultiply(vs);c=1}if(this.off(!0),this.free.updateMatrixWorld(!0),this.pitchQ=new ht,this.inv=new ht,this.apply(o),this.last={Q:o.Q,p:o.p.clone()},c>0){this.steer.updateWorldMatrix(!0,!1);let a=t.bs||1,l=a>0?"l":"r",h=a>0?"r":"l",f=this.steer.getWorldQuaternion(new ht),u=p=>this.steer.localToWorld(new St(this.fit.grip[0]*p,this.fit.grip[1],this.fit.grip[2])),d=p=>new St(this.fit.bar[0]*p,this.fit.bar[1],this.fit.bar[2]).applyQuaternion(f),m=new St(0,this.fit.palm,1).applyQuaternion(f),x=p=>new St(-.2,-1,-.2).add(ji.set(Math.cos(this.ayaw)*p*.5,0,-Math.sin(this.ayaw)*p*.5));this.hold(l,u(a),d(a),m,x(a),c),i==="walk"||i==="fetch"?this.handTo(h,this.pitch.localToWorld(new St(...this.fit.far)),c):this.hold(h,u(-a),d(-a),m,x(-a),c)}}pose(e,t){let n=t.b&&t.b.mode!=="ride"&&this.cl;n||(this.off(!1),this.pm=this.last=null),this.t+=e,this.root.position.set(t.x,t.y,t.z),this.root.rotation.y=t.yaw,this.lean.rotation.z=t.lean,this.pitch.rotation.x=-t.pitch;let i=this.fit,r=i.R,o=!this.crank;this.wf.rotation.x+=t.v*e/r,this.wr.rotation.x+=t.v*e/r,t.pedal&&(this.ck+=e*Fe(t.v/3.6*3.6,1.5,9.6)*.92),o?t={...t,pedal:!1,sprint:!1,tuck:0,hop:0}:this.crank.rotation.x=this.ck,this.steer.rotation.set(0,0,0),this.steer.rotateOnAxis(ji.set(0,.957,-.29).normalize(),-t.steer*1),this.stand=vt(this.stand,t.sprint||t.air||t.hop>0?1:0,6,e);let c=this.stand,a=rh.set(0,.285,0).clone(),l=Math.cos(this.ck),h=Math.sin(this.ck),f=(_,M)=>new St(_*.118,.285+M*l*.17,M*h*.17),u=f(-1,-1),d=f(1,1);if(o||(this.pa.position.copy(u),this.pb.position.copy(d)),this.root.position.y+=Math.sin(Math.min(1.5,Math.abs(t.lean)))**4*i.rise,n&&t.b.mode!=="mount"&&t.b.mode!=="dismount"){this.root.updateMatrixWorld(!0),this.onFoot(e,t.b);return}n&&this.off(!1);for(let _ in this.rest){let M=this.B[_];M.quaternion.copy(this.rest[_].q),M.position.copy(this.rest[_].p)}let m=Math.sin(this.ck*2)*.008*(t.pedal?1:0),x=Math.sin(this.ck)*(t.pedal?Yt(.008,.045,c):0),p=t.hop>0?t.hop*.16:t.air?.06:0;this.body.position.set(x*.6,Yt(i.sit[0],i.up[0],c)-this.pel0.y+m-p-t.bump*.5,Yt(i.sit[1],i.up[1],c)-this.pel0.z-p*.8),this.root.updateMatrixWorld(!0),this.pitchQ=this.pitch.getWorldQuaternion(new ht),this.inv=new ht;let g=Yt(i.bend,i.bend+.26,c)+t.tuck*.26+p,v=Math.sin(this.t*2.2)*.008;this.rot("pelvis",dr,g*.55),this.rot("pelvis",Ao.set(0,0,1),x*.9),this.rot("spine_01",dr,g*.2),this.rot("spine_02",dr,g*.3+v),this.rot("spine_03",dr,g*.3),this.rot("spine_02",To,-t.steer*.35-x*.8),this.rot("neck_01",dr,-g*.62-.02),this.rot("head",dr,-g*.55+.03),this.rot("head",To,Fe(t.look-t.steer*1.1,-.9,.9)),this.rot("head",Ao.set(0,0,1),-t.lean*.55);for(let[_,M,S]of[["l",1,d],["r",-1,u]]){let b=S.y-.285,y=Fe(-.2+b*1.4*(t.pedal?1:.3),-.6,.3),T=o?new St(M*i.foot[0],i.foot[1],i.foot[2]):S.clone().add(ji.set(M*-.006,.092+.02*Math.max(0,b)*5,-.105));this.limb("thigh_"+_,"calf_"+_,"foot_"+_,T,o?new St(M*.16,.8,1):new St(M*.1,.25,1),this.len[_].g),this.world("foot_"+_,"foot_"+_,o?0:.12+y*.5,M*(o?.14:.06));let D=this.pitch.worldToLocal(this.steer.localToWorld(new St(M*i.grip[0],i.grip[1],i.grip[2]))),E=this.steer.quaternion;this.hold(_,D,new St(M*i.bar[0],i.bar[1],i.bar[2]).applyQuaternion(E),new St(0,i.palm,1).applyQuaternion(E),new St(M*.42,-.9,-.25))}n&&(this.ride0=this.grab(),this.onFoot(e,t.b))}},Kf=new Map;function lM(s){if(Kf.has(s))return Kf.get(s);let e=s.name,t=/body/i.test(e),n=/suit|bag|strap|padding/i.test(e),i=/short|hair/i.test(e),r=new Pt({map:s.map,normalMap:s.normalMap,color:s.color,roughness:t?.52:n?.88:i?.5:/helmet/.test(e)||/reflective/.test(e)?.3:/shoes/.test(e)?.6:s.roughness,metalness:/steel/.test(e)?.9:0,vertexColors:s.vertexColors,name:e});i&&(r.alphaTest=.35,r.side=mt,r.color.setScalar(.35)),n&&(r.sheen=.4,r.sheenRoughness=.65,r.sheenColor=new Le(.45,.45,.45)),/helmet/.test(e)&&(r.clearcoat=.6,r.clearcoatRoughness=.12),s.normalMap&&r.normalScale.set(1.35,1.35),/bag/.test(e)&&r.color.setRGB(.33,.17,.035);let o=/bag/.test(e)?1:/suit/.test(e)?2:/strap/.test(e)?3:0;return Ue(r,c=>{c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vR;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vR=position;`),c.fragmentShader=c.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
varying vec3 vR;`),o&&(c.fragmentShader=c.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      {float px=length(fwidth(vR));vec3 q=vR*${o===1?"1500.":o===3?"1900.":"2300."};float k=smoothstep(.0021,.0006,px);float h1=sin(q.x+q.z)*sin(q.y),h2=sin(q.y*1.02+q.z*.7+q.x*.3);normal=normalize(normal+k*${o===1?".16":".09"}*vec3(h1,h2,0.));diffuseColor.rgb*=1.-k*.14*(.5+.5*h1*h2);
      float fz=fbm(vR.xy*vec2(38.,30.)+vR.z*21.);diffuseColor.rgb*=.86+.28*fz;${o===1?"float se=min(abs(fract(vR.y*9.5+.2)-.5),1.);":""}}`)),o===2&&(c.fragmentShader=c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
if(sampledDiffuseColor.b>sampledDiffuseColor.r*1.12){float L=dot(sampledDiffuseColor.rgb,vec3(.3,.55,.15));diffuseColor.rgb*=.52*pow(L*5.+.12,-.42);}`)),c.fragmentShader=c.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
#ifdef USE_COLOR
reflectedLight.indirectDiffuse*=mix(.45,1.,vColor.r);reflectedLight.indirectSpecular*=vColor.r;
#endif
`+(t?`#if NUM_DIR_LIGHTS > 0
{float nl=dot(gWN,uSun);reflectedLight.directDiffuse+=directLight.color*diffuseColor.rgb*vec3(.09,.024,.013)*smoothstep(-.45,.35,nl)*(1.-smoothstep(.2,.9,nl));}
#endif`:"")),t&&(c.fragmentShader=c.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor=roughness*(.85+.3*vn(vR.xy*900.));diffuseColor.rgb*=vec3(.95,.90,.88);")),e==="Human.shoes06"&&(c.fragmentShader=c.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.33))),diffuseColor.rgb,.2)*.8+.004;`))},"ch"+e),Kf.set(s,r),r}var c0={bike:{WB:1.07,F:.62,B:-.45,side:.47,fwd:-.02,pr:[[.8,0,.24],[.25,0,.32],[-.55,0,.28]]},ebike:{WB:1.24,F:.68,B:-.56,side:.54,fwd:.17,pr:[[.9,0,.24],[.3,0,.36],[-.68,0,.26]]}},cM=25/3.6,hM=45/3.6,oh=class{constructor(e){this.w=e,Object.assign(this,{x:0,z:0,y:0,yaw:0,v:0,vy:0,steer:0,lean:0,pitch:0,air:!1,hop:0,bump:0,dist:0,stam:1,safe:null,deck:!1,slope:0,kind:0,hit:0,tuck:0,look:0,mode:"ride",mt:0,side:1,veh:"bike",dim:c0.bike,av:{x:0,z:0,y:0,yaw:0,v:0,ph:0}})}get crash(){return this.mode==="fall"||this.mode==="getup"||this.mode==="fetch"?1:0}setVeh(e){this.veh=e,this.dim=c0[e],this.hop=0,this.tuck=0,this.stam=1}place(e,t,n,i){Object.assign(this,{x:e,z:t,yaw:n,v:0,vy:0,steer:0,lean:0,pitch:0,air:!1,hop:0,deck:!1,mode:"ride",mt:0}),this.y=i??0;let r=this.floor(e,t,this.y+.6);this.y=r.h,this.safe=[e,t,n,this.y]}floor(e,t,n,i=.42){let r=-9,o=!1,c=null,a=null;this.w.decks.query(e,t,(f,u,d,m,x)=>{f<n+i?(f>r&&(r=f,o=!0),f>n-1.4&&(!c||d>c[0])&&(c=[d,m,x,f])):f<n+2.35&&(!a||d<a[0])&&(a=[d,m,x])});let l=this.w.ground.kindAt(e,t),h=l===255?-2.4:l===0||l<0?0:.13;return h>r+.02&&!(o&&r>-.5&&l===255)&&(r=h,o=!1),{h:o?r+.02:r,deck:o,k:l,edge:c,side:a}}resolve(e,t,n){let i=this.w,r=Math.sin(this.yaw),o=Math.cos(this.yaw),c=0,a=0,l=0,h=(d,m,x)=>{e+=d*x,t+=m*x;let p=-(r*d+o*m)*this.v;p>c&&(c=p,a=d,l=m)},f=!this.deck||this.y<2.5;if(f)for(let d=0;d<2;d++)for(let[m,x,p]of n)i.walls(e+r*m+o*x,t+o*m-r*x,p,h),i.ground.solids(e+r*m+o*x,t+o*m-r*x,p*.85,h);for(let d of i.movers(e,t)){let m=e-d.x,x=t-d.z,p=Math.sin(d.yaw),g=Math.cos(d.yaw),v=m*p+x*g,_=m*g-x*p,M=d.hl+.5-Math.abs(v),S=d.hw+.32-Math.abs(_);Math.abs(d.y-this.y)<2&&M>0&&S>0&&(S<M?h(g*Math.sign(_),-p*Math.sign(_),S):h(p*Math.sign(v),g*Math.sign(v),M))}if(f)for(let[d,m]of[[0,0],...n]){let x=r*d+o*m,p=o*d-r*m;if(i.cross(this.x+x*.5,this.z+p*.5,e+x,t+p)&&!i.cross(this.x+x*.5,this.z+p*.5,this.x+x,this.z+p)){e=this.x,t=this.z,this.v>c&&(c=this.v*.8,a=-r,l=-o);break}}i.cross(this.x,this.z,e,t)&&f&&(e=this.x,t=this.z);let u=this.floor(e,t,this.y);if(u.side&&!u.deck&&u.side[0]>.45&&u.side[0]<1.3){let[d,m,x]=u.side;e-=m*(d+.02),t-=x*(d+.02);let p=(r*m+o*x)*this.v;p>c&&(c=p,a=-m,l=-x),u=this.floor(e,t,this.y)}if(!u.deck&&u.k===255){let d=!1;for(let m of[.6,-.6,1.2,-1.2,1.57,-1.57]){let x=this.yaw+m,p=this.x+Math.sin(x)*.06,g=this.z+Math.cos(x)*.06,v=this.floor(p,g,this.y);if((v.deck||v.k!==255)&&!i.cross(this.x,this.z,p,g)){e=p,t=g,u=v,d=!0;break}}d||(e=this.x,t=this.z,u=this.floor(e,t,this.y)),c=Math.max(c,Math.min(3,this.v*.5)),this.v*=.9}if(u.deck&&u.edge&&u.edge[0]<.5&&!this.air){let d=.5-u.edge[0],m=this.floor(e-u.edge[1]*.7,t-u.edge[2]*.7,this.y);if(!m.deck&&(u.h>.6||m.k===255)){e+=u.edge[1]*d,t+=u.edge[2]*d;let x=-(r*u.edge[1]+o*u.edge[2])*this.v;if(x>.3){let p=Math.sign(r*u.edge[2]-o*u.edge[1]);this.yaw+=-p*Math.min(.5,x*.06),this.v*=.985,this.hit=Math.max(this.hit,x*.3)}}}return{nx:e,nz:t,f:u,hit:c,hx:a,hz:l}}settle(e,t,n,i){let{F:r,B:o}=this.dim;this.x=e,this.z=t;let c=Math.sin(this.yaw),a=Math.cos(this.yaw),l=this.floor(e+c*r,t+a*r,this.y),h=this.floor(e+c*o,t+a*o,this.y),f=(l.h*-o+h.h*r)/(r-o),u=Math.abs(l.h-h.h)>.7;u&&(f=n.h);let d=u?0:Math.atan2(l.h-h.h,r-o);if(this.air){if(this.vy-=9.81*i,this.y+=this.vy*i,this.pitch=vt(this.pitch,Fe(this.vy*.06,-.25,.2),5,i),this.y<=f){this.air=!1,this.bump=Math.min(.22,-this.vy*.035);let m=-this.vy;this.y=f,this.vy=0,m>3&&this.w.on?.("land",m),m>8.5&&this.mode==="ride"&&this.fall(this.lean>=0?1:-1)}}else{let m=f-this.y;m<-.45?(this.air=!0,this.vy=0):(m>.05&&this.v>2&&!n.deck&&(this.bump=Math.min(.12,m*.7),m>.09&&(this.v*=.965,this.w.on?.("kerb"))),this.y=vt(this.y,f,m>0?26:20,i),Math.abs(this.y-f)<.002&&(this.y=f)),this.pitch=vt(this.pitch,d,14,i),this.slope=vt(this.slope,n.deck?Math.tan(d):0,8,i)}this.bump=vt(this.bump,0,7,i),this.deck=n.deck,this.kind=n.deck?0:n.k,this.hit=vt(this.hit,0,5,i)}fall(e,t=0,n=0){this.mode="fall",this.mt=0,this.side=e||1,this.hop=0;let i=this.av,r=Math.sin(this.yaw),o=Math.cos(this.yaw),c=t*r+n*o<-.4;i.x=this.x,i.z=this.z,i.y=this.y,i.yaw=this.yaw,this.bs=-this.side,i.v=c?-1.3:Fe(this.v*.6,1.7,4.4),this.v=c?-.4:this.v*.5,this.w.on?.("crash")}toggleWalk(){if(!this.air)if(this.mode==="ride"&&Math.abs(this.v)<3.2){this.bs=1,this.w.blocked(...this.besidePos())&&(this.bs=-1),this.mode="dismount",this.mt=0,this.v=0;let e=this.besidePos();Object.assign(this.av,{x:e[0],z:e[1],yaw:this.yaw,v:0})}else this.mode==="walk"&&(this.mode="mount",this.mt=0,this.v=0)}besidePos(){let e=this.dim.side*(this.bs||1);return[this.x+Math.cos(this.yaw)*e+Math.sin(this.yaw)*this.dim.fwd,this.z-Math.sin(this.yaw)*e+Math.cos(this.yaw)*this.dim.fwd]}moveAv(e,t){let n=this.av,i=n.x+e,r=n.z+t,o=(a,l,h)=>{i+=a*h,r+=l*h};for(let a=0;a<2;a++)this.w.walls(i,r,.3,o),this.w.ground.solids(i,r,.24,o);if(this.w.cross(n.x,n.z,i,r))return!1;let c=this.floor(i,r,n.y);return c.k===255&&!c.deck?!1:(n.x=i,n.z=r,!0)}step(e,t){this.mt+=e;let n=this.mode,i=this.av;if(this.sprint=!1,n==="ride")return this.ride(e,t);if(n==="fall"){this.v=vt(this.v,0,3.4,e),i.v=vt(i.v,0,3.8,e);let u=this.resolve(this.x+Math.sin(this.yaw)*this.v*e,this.z+Math.cos(this.yaw)*this.v*e,[[.5,0,.3],[-.45,0,.3]]);this.settle(u.nx,u.nz,u.f,e),this.lean=vt(this.lean,this.side*1.4,7.5,e),this.steer=vt(this.steer,this.side*.5,6,e);let d=Math.sin(i.yaw),m=Math.cos(i.yaw),x=this.mt<.55?this.side*-2.1:0;this.moveAv((d*i.v+m*x)*e,(m*i.v-d*x)*e)||(i.v*=-.2),i.y=this.floor(i.x,i.z,this.y+.3).h,this.mt>1.5&&(this.mode="getup",this.mt=0,this.v=0);return}if(n==="getup"){this.mt>this.w.getupTime&&(this.mode="fetch",this.mt=0),this.settle(this.x,this.z,this.floor(this.x,this.z,this.y),e);return}if(n==="fetch"){let[u,d]=this.besidePos(),m=u-i.x,x=d-i.z,p=Math.hypot(m,x);if(this.lifting===void 0&&p>.1&&this.mt<6){let g=Math.atan2(m,x);i.yaw=ft(i.yaw+Fe(ft(g-i.yaw)*7,-5,5)*e);let v=Math.min(1.45,p*3+.25)*(Math.abs(ft(g-i.yaw))>1?.25:1);i.v=vt(i.v,v,6,e);let _=Math.min(p,i.v*e);this.moveAv(m/p*_,x/p*_)||(i.x=u,i.z=d),i.ph+=i.v*e/this.w.stride,i.y=this.floor(i.x,i.z,this.y+.3).h}else{this.lifting=(this.lifting||0)+e,i.v=vt(i.v,0,10,e),i.x=vt(i.x,u,9,e),i.z=vt(i.z,d,9,e),i.yaw=ft(i.yaw+ft(this.yaw-i.yaw)*(1-Math.exp(-7*e)));let g=Ji(.35,1.25,this.lifting);this.lean=this.side*1.4*(1-g),this.steer=vt(this.steer,0,5,e),this.lifting>1.4&&(this.lifting=void 0,this.lean=0,this.mode="mount",this.mt=0)}return}if(n==="dismount"||n==="mount"){this.lean=vt(this.lean,0,8,e),this.steer=vt(this.steer,0,8,e);let u=this.besidePos();i.x=u[0],i.z=u[1],i.yaw=this.yaw,i.y=this.y,i.v=0,this.mt>.85&&(this.mode=n==="mount"?"ride":"walk",this.mt=0);return}let r=t.sprint?2.3:1.35,o=t.pedal*r-t.brake*.75;this.v=vt(this.v,o,6,e),Math.abs(this.v)<.02&&(this.v=0),this.steer=vt(this.steer,t.steer*.4,7,e),this.yaw=ft(this.yaw-t.steer*(1.5-.25*Math.abs(this.v))*e),this.lean=vt(this.lean,.05,6,e);let c=Math.sin(this.yaw),a=Math.cos(this.yaw),l=this.resolve(this.x+c*this.v*e,this.z+a*this.v*e,[[.8,0,.26],[-.6,0,.26],[this.dim.fwd,this.dim.side*(this.bs||1),.27]]);l.hit>.2&&(this.v*=.6);let h=this.y;this.settle(l.nx,l.nz,l.f,e);let f=this.besidePos();i.x=f[0],i.z=f[1],i.yaw=this.yaw,i.y=vt(i.y,this.floor(i.x,i.z,this.y+.2).h,14,e),i.v=this.v,i.ph+=(this.v+Math.abs(t.steer)*.25)*e/this.w.stride,this.dist+=Math.abs(this.v)*e}ride(e,t){let n=this.w,i=this.veh==="ebike",{WB:r}=this.dim;i&&(t={...t,brake:Math.max(t.brake,t.jump&&this.v>.05?1:0),jump:!1});let o=t.sprint&&t.pedal>0&&this.stam>.02;this.stam=Fe(this.stam+(o?i?-.04:-.1:i?.03:.075)*e,0,1);let c=t.pedal*(o?1050:520),l=Math.min(c/Math.max(this.v,2.2)/88,3.6),h=9.81;if(i){let M=(o?hM:cM)+.1;l=t.pedal>0&&!t.brake?Fe((M*t.pedal-this.v)*4,0,o?2.9:2.3):-.25}l-=.0065*h+.0033*this.v*this.v*(this.tuck>.5?.8:1),l-=h*this.slope/Math.hypot(1,this.slope),this.kind===2&&(l-=.5),l-=t.brake*6.2,this.air&&(l=-.002*this.v*this.v),this.v=Math.max(this.v+l*e,0),this.v<.4&&t.brake>0&&t.pedal===0&&(this.v=-.9*t.brake),this.v<.05&&!t.pedal&&!t.brake&&(this.v=0),this.sprint=o;let f=(n.wet?5:6.6)*(this.kind===2?.7:1),u=Math.min(.62,Math.atan(r*f/Math.max(this.v*this.v,1)));this.steer=vt(this.steer,t.steer*u*(this.air?.2:1),Yt(7,4.4,Fe(this.v/14,0,1)),e);let d=-Math.abs(this.v)*Math.tan(this.steer)/r*Math.sign(this.v||1);Math.abs(this.v)<1.1&&!this.air&&(d-=t.steer*.85*(1-Math.abs(this.v)/1.1)),this.yaw=ft(this.yaw+d*e),this.lean=vt(this.lean,Math.atan(this.v*-d/h)*.96,8,e),this.tuck=vt(this.tuck,!i&&this.v>10?1:0,2,e),this.dist+=Math.abs(this.v)*e,this.air||(t.jump?this.hop=Math.min(1,this.hop+e*2.6):this.hop>0&&(this.vy=1.7+2.5*this.hop,this.air=!0,this.hop=0,n.on?.("hop")));let{nx:m,nz:x,f:p,hit:g,hx:v,hz:_}=this.resolve(this.x+Math.sin(this.yaw)*this.v*e,this.z+Math.cos(this.yaw)*this.v*e,this.dim.pr);if(g>.2){this.hit=g;let M=Math.sin(this.yaw)*_-Math.cos(this.yaw)*v;if(g>5.6&&!this.air)return this.x=m,this.z=x,this.fall(Math.sign(M)||1,v,_);this.yaw+=Math.sign(-M||1)*Math.min(.35,g*.05),this.v*=1-Math.min(.8,g*.1),g>1.4&&n.on?.("bump",g)}this.settle(m,x,p,e),!this.air&&g<.1&&this.kind!==255&&this.v>1&&(this.st=(this.st||0)+e,this.st>2&&(this.st=0,this.safe=this.next||this.safe,this.next=[this.x,this.z,this.yaw,this.y]))}respawn(){let e=this.safe;this.place(e[0],e[1],e[2],e[3]),this.lifting=void 0,this.next=null}};async function h0(s){let[e,t]=await Promise.all([Vn("data/graph.bin",!0),Ki("data/names.json")]),n=new DataView(e),i=n.getUint32(0,!0),r=n.getUint32(4,!0),o=n.getUint32(8,!0),c=12,a=new Float32Array(i),l=new Float32Array(i),h=new Float32Array(i);for(let v=0;v<i;v++,c+=10)a[v]=n.getInt32(c,!0)/100+s.x0,l[v]=-(n.getInt32(c+4,!0)/100+s.y0),h[v]=n.getUint16(c+8,!0)/100;let f=[],u=Array.from({length:i},()=>[]);for(let v=0;v<r;v++){let _={nm:n.getUint16(c,!0),c:n.getUint8(c+2),one:n.getUint8(c+3),w:n.getUint8(c+5)/8,n:[],id:v},M=n.getUint8(c+4);c+=6;for(let S=0;S<M;S++,c+=4)_.n.push(n.getUint32(c,!0));f.push(_),_.n.forEach((S,b)=>u[S].push([v,b]))}let d=[];for(let v=0;v<o;v++,c+=8)d.push(n.getInt32(c,!0)/100+s.x0,-(n.getInt32(c+4,!0)/100+s.y0));let m=60,x=new Map;f.forEach((v,_)=>{for(let M=0;M<v.n.length-1;M++){let S=v.n[M],b=v.n[M+1];for(let y=Math.floor((Math.min(a[S],a[b])-12)/m);y<=Math.floor((Math.max(a[S],a[b])+12)/m);y++)for(let T=Math.floor((Math.min(l[S],l[b])-12)/m);T<=Math.floor((Math.max(l[S],l[b])+12)/m);T++){let D=y+"_"+T,E=x.get(D);E||x.set(D,E=[]),E.push(_,M)}}});let p=new Set;for(let v=0;v<d.length;v+=2)for(let _=-1;_<=1;_++)for(let M=-1;M<=1;M++)p.add(Math.round(d[v]/25+_)+"_"+Math.round(d[v+1]/25+M));let g={X:a,Z:l,H:h,ways:f,adj:u,names:t,sig:d,cell:(v,_)=>x.get(Math.floor(v/m)+"_"+Math.floor(_/m)),signal:v=>p.has(Math.round(a[v]/25)+"_"+Math.round(l[v]/25)),nearest(v,_,M=()=>!0,S=3,b=0){let y=null,T=1e9,D=Math.floor(v/m),E=Math.floor(_/m);for(let U=0;U<=S;U++){for(let O=D-U;O<=D+U;O++)for(let w=E-U;w<=E+U;w++){if(Math.max(Math.abs(O-D),Math.abs(w-E))!==U)continue;let C=x.get(O+"_"+w);if(C)for(let N=0;N<C.length;N+=2){let R=f[C[N]];if(!M(R))continue;let A=R.n[C[N+1]],P=R.n[C[N+1]+1],F=a[P]-a[A],B=l[P]-l[A],V=Math.max(0,Math.min(1,((v-a[A])*F+(_-l[A])*B)/(F*F+B*B||1))),X=h[A]+(h[P]-h[A])*V,K=Math.hypot(v-a[A]-F*V,_-l[A]-B*V)+Math.abs(X-b)*2;K<T&&(T=K,y={w:R,k:C[N+1],t:V,d:K,x:a[A]+F*V,z:l[A]+B*V,h:X,yaw:Math.atan2(F,B)})}}if(y&&T<U*m)break}return y},route(v){let _=y=>y.c>=2&&y.c<=13&&y.c!==12||y.c===12,M=y=>[9,9,1.05,1.1,1,1.1,.95,1,.95,1,1.25,1,1.5,.95,6][y.c],S=v.map(([y,T])=>{let D=g.nearest(y,T,E=>E.c>=2&&E.c<=11,6);return D.w.n[D.k+(D.t>.5?1:0)]}),b=[];for(let y=0;y<S.length-1;y++){let T=S[y],D=S[y+1],E=new Map([[T,0]]),U=new Map,O=[[0,T]],w=F=>Math.hypot(a[F]-a[D],l[F]-l[D])*.9,C=F=>{O.push(F);let B=O.length-1;for(;B;){let V=B-1>>1;if(O[V][0]<=O[B][0])break;[O[V],O[B]]=[O[B],O[V]],B=V}},N=()=>{let F=O[0],B=O.pop();if(O.length){O[0]=B;let V=0;for(;;){let X=V*2+1;if(X>=O.length||(X+1<O.length&&O[X+1][0]<O[X][0]&&X++,O[V][0]<=O[X][0]))break;[O[X],O[V]]=[O[V],O[X]],V=X}}return F},R=0;for(;O.length&&R++<9e4;){let[F,B]=N();if(B===D)break;let V=E.get(B);if(!(F>V+w(B)+.01))for(let[X,K]of u[B]){let W=f[X];if(!(!_(W)||W.c<2))for(let J of[K-1,K+1]){if(J<0||J>=W.n.length)continue;let re=W.n[J],ue=V+Math.hypot(a[re]-a[B],l[re]-l[B])*M(W)*(W.one&&J<K?1.15:1);ue<(E.get(re)??1e12)&&(E.set(re,ue),U.set(re,B),C([ue+w(re),re]))}}}let A=[],P=D;for(;P!==void 0&&P!==T;)A.push(P),P=U.get(P);if(P===void 0){console.warn("no route",y);continue}A.push(T),A.reverse(),b.push(...b.length?A.slice(1):A)}return b.map(y=>[a[y],h[y],l[y]])}};return g}var lh=(s,e)=>{let t=Math.abs(Math.cos(s))>.707,n=(e+(t?0:22))%44;return n<18?0:n<21?1:2};var u0=[[.78,.78,.77],[.78,.78,.77],[.03,.03,.035],[.04,.04,.045],[.36,.38,.4],[.52,.53,.55],[.05,.12,.26],[.3,.03,.03],[.02,.36,.36],[.8,.52,.04],[.44,.52,.47]],ch=class{constructor(e,t,n,i){this.g=n,this.q=i,this.cars=[],this.r=Math.random;let r={};this.pools={};let o=c=>r[c.name]||=(()=>{let a=c.name;if(a==="carpaint")return Ue(new Pt({color:16777215,roughness:.42,metalness:.25,clearcoat:1,clearcoatRoughness:.05}),h=>{h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position;`),h.fragmentShader=h.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
varying vec3 vO;`).replace("#include <color_fragment>",`#include <color_fragment>
float e=fwidth(vO.z)+fwidth(vO.y);float ln=0.;if(abs(vO.x)>.6&&vO.y<1.12&&vO.y>.30&&vO.y<2.)for(int i=0;i<3;i++){float c=-.98+float(i)*1.02;ln=max(ln,1.-smoothstep(.006,.008+e,abs(vO.z+c*-1.)));}float hd=(1.-smoothstep(.015,.018+e,abs(vO.y-.86)))*step(.6,abs(vO.x))*step(abs(fract((vO.z-.70)/1.02)-.5),.09);diffuseColor.rgb*=1.-.8*ln-.35*hd;diffuseColor.rgb*=.80+.20*smoothstep(.25,.7,vO.y);`)},"paint");if(a==="carglass")return Ue(new We({color:461066,roughness:.04,metalness:0}),null,"cg");c.roughness=a==="rim"?.3:c.roughness;let l=a==="headlight"?"vec3(7.,6.6,5.8)*(.10+.9*uNight)":a==="taillight"?"vec3(5.,.10,.05)*(.06+.5*uNight)":a==="bussign"?"vec3(3.,1.1,.15)*(.3+.5*uNight)*step(.35,h21(floor(gWP.xy*24.)))":null;return Ue(c,l&&(h=>{h.fragmentShader=h.fragmentShader.replace("#include <emissivemap_fragment>",`totalEmissiveRadiance+=${l};`)}),"cr"+a)})();for(let c of["sedan","suv","van","bus"])this.pools[c]=[c,c+"_lo"].map((a,l)=>new $t(e,ua(t,a).map(([h,f])=>[h,o(f)]),l?90:14,!0,!0));for(let c of Object.values(this.pools).flat())c.ms.forEach(a=>a.layers.enable(0));this.t=0}spawn(e,t,n,i,r){let o=this.g;for(let c=0;c<12;c++){let a=this.r()*6.283,l=r+this.r()*260,h=e+Math.cos(a)*l,f=t+Math.sin(a)*l,u=o.nearest(h,f,g=>g.c<=8,1,this.r()<.2?9:0);if(!u||u.d>40||u.w.w<5.5||u.w.c===8&&this.r()<.55||r<100&&Math.hypot(u.x-e,u.z-t)<45)continue;let d=u.w.one||this.r()<.5?1:-1,m=this.r()<.52?"sedan":this.r()<.55?"suv":this.r()<.7?"van":"bus",x={w:u.w,k:u.k,dir:d,s:0,type:m,v:6,x:u.x,z:u.z,y:u.h,yaw:0,hl:{sedan:2.38,suv:2.32,van:2.55,bus:5.8}[m],hw:m==="bus"?1.25:.95,col:m==="bus"?[[.75,.78,.78],[.1,.3,.55],[.55,.08,.08]][this.r()*3|0]:u0[this.r()*u0.length|0],lane:this.r(),cruise:{0:17,1:11,2:13.5,4:12}[u.w.c]||8.5,lx:0};x.cruise*=.8+this.r()*.35,m==="bus"&&u.w.c>6&&(x.type="sedan",x.hl=2.38,x.hw=.95),x.from=u.w.n[d>0?u.k:u.k+1],x.to=u.w.n[d>0?u.k+1:u.k];let p=Math.hypot(o.X[x.to]-o.X[x.from],o.Z[x.to]-o.Z[x.from]);if(x.s=Math.hypot(u.x-o.X[x.from],u.z-o.Z[x.from])/(p||1)*p,this.pos(x,1),!this.cars.some(g=>Math.hypot(g.x-x.x,g.z-x.z)<12)){this.cars.push(x);return}}}off(e){let t=e.w,n=t.c===2||t.c===4?2.6:.4,i=t.one?t.w-n-.6:t.w/2-n-.3,r=Math.max(1,Math.round(i/3.3)),o=Math.min(r-1,Math.floor(e.lane*r)),c=i/r;return t.one?t.w/2-.3-c*(o+.5):-c*(o+.5)-.1}pos(e,t){let n=this.g,i=n.X[e.from],r=n.Z[e.from],o=n.X[e.to],c=n.Z[e.to],a=Math.hypot(o-i,c-r)||1,l=(o-i)/a,h=(c-r)/a,f=Fe(e.s/a,0,1),u=this.off(e),d=i+l*e.s+h*u,m=r+h*e.s-l*u,x=t>=1?1:1-Math.exp(-t*Math.max(2.2,e.v*.55)),p=e.x,g=e.z;e.x=Yt(e.x,d,x),e.z=Yt(e.z,m,x),e.y=Yt(e.y,n.H[e.from]+(n.H[e.to]-n.H[e.from])*f,x);let v=Math.atan2(l,h);e.yaw=t>=1?v:ft(e.yaw+ft(v-e.yaw)*(1-Math.exp(-t*Math.min(6,.4+e.v*.5)))),e.L=a}next(e){let t=this.g,n=[],i=Math.atan2(t.X[e.to]-t.X[e.from],t.Z[e.to]-t.Z[e.from]);for(let[c,a]of t.adj[e.to]){let l=t.ways[c];if(!(l.c>8||l.w<5))for(let h of[a+1,a-1]){if(h<0||h>=l.n.length||l.one&&h<a||l.n[h]===e.from)continue;let f=l.n[h],u=Math.abs(ft(Math.atan2(t.X[f]-t.X[e.to],t.Z[f]-t.Z[e.to])-i));u>2.3||n.push([l,f,u,(l===e.w?4:1)*(u<.4?3:1)*(l.c<=6?1.6:.7)])}}if(!n.length)return!1;let r=this.r()*n.reduce((c,a)=>c+a[3],0),o=n[0];for(o of n)if((r-=o[3])<=0)break;return e.from=e.to,e.to=o[1],e.w=o[0],e.turn=o[2],!0}update(e,t,n,i){let r=this.q.cars,o=this.g;if(this.t+=e,this.cars.length<r)for(let c=0;c<(this.boot?1:40);c++)this.spawn(t.x,t.z,0,0,this.boot?170:40);this.boot=1;for(let c=this.cars.length-1;c>=0;c--){let a=this.cars[c];if(Math.hypot(a.x-t.x,a.z-t.z)>470){this.cars.splice(c,1);continue}let h=a.cruise,f=Math.sin(a.yaw),u=Math.cos(a.yaw),d=(g,v,_,M,S,b=1.15)=>{let y=g-a.x,T=v-a.z,D=y*f+T*u,E=Math.abs(y*u-T*f);if(D>0&&D<34&&E<a.hw+b&&Math.abs(S-a.y)<3){let U=D-_-a.hl-1.6;h=Math.min(h,U<.4?0:Math.min(a.cruise,M+U*.55))}};for(let g of this.cars)g!==a&&Math.abs(g.x-a.x)<40&&Math.abs(g.z-a.z)<40&&Math.abs(ft(g.yaw-a.yaw))<1.2&&d(g.x,g.z,g.hl,g.v,g.y);for(let g of this.bikes||[])Math.abs(g.x-a.x)<24&&Math.abs(g.z-a.z)<24&&d(g.x,g.z,.9,Math.max(0,g.v*Math.cos(ft(g.yaw-a.yaw))),g.y,.42);if(d(t.x,t.z,.9,Math.max(0,t.v*Math.cos(ft(t.yaw-a.yaw))),t.y),Math.abs(t.z-a.z)+Math.abs(t.x-a.x)<30){let g=t.x+Math.sin(t.yaw)*t.v*.8,v=t.z+Math.cos(t.yaw)*t.v*.8;d(g,v,.9,0,t.y)}let m=a.L-a.s;if(o.signal(a.to)&&o.adj[a.to].length>1&&m<38){let g=lh(a.yaw,i),v=12;g>0&&m>v-5&&!(g===1&&m<16)&&(h=Math.min(h,Math.max(0,(m-v)*.6)))}m<14&&this.g.adj[a.to].length>2&&(h=Math.min(h,6.5));let x=h<a.v?-Math.min(7,(a.v-h)*2.6):Math.min(2,(h-a.v)*.9);a.v=Math.max(0,a.v+x*e),a.brk=x<-.7||a.v<.3,a.s+=a.v*e;let p=0;for(;a.s>=a.L&&p++<6;){if(a.s-=a.L,!this.next(a)){a.s=1e9;break}a.L=Math.hypot(o.X[a.to]-o.X[a.from],o.Z[a.to]-o.Z[a.from])||.1}if(a.s>1e8){this.cars.splice(c,1);continue}this.pos(a,e)}for(let c in this.pools)this.pools[c].forEach(a=>a.begin());this.lights=[];for(let c of this.cars){let a=Math.hypot(c.x-n.x,c.z-n.z),l=this.pools[c.type][a<42?0:1],h=l.add(c.x,c.y+(c.y>.3?.02:0),c.z,c.yaw,1);h>=0&&l.ms.forEach(f=>{f.material.isMeshPhysicalMaterial&&f.instanceColor.array.set(c.col,h*3)}),c.y<1.5&&a<170&&this.lights.push(c)}for(let c in this.pools)this.pools[c].forEach(a=>a.end())}};var uM=`
uniform highp sampler2D tB; uniform vec3 uB; attribute vec4 sk4; attribute vec4 sw4; attribute float ao; attribute vec4 anim; varying float vAo; varying vec4 vAn;
mat4 bm(int b,int r){ivec2 p=ivec2(b*3,r); vec4 a=texelFetch(tB,p,0),c=texelFetch(tB,p+ivec2(1,0),0),d=texelFetch(tB,p+ivec2(2,0),0); return mat4(a.x,c.x,d.x,0.,a.y,c.y,d.y,0.,a.z,c.z,d.z,0.,a.w,c.w,d.w,1.);}
vec3 skP,skN; void skin4(vec3 p,vec3 n){float N=uB.y; float f=fract(anim.x)*N; int c=int(anim.y+.5)*int(N); int a=c+int(f),b=c+int(mod(floor(f)+1.,N)); float t=fract(f); mat4 m=mat4(0.);
 for(int i=0;i<4;i++){float w=sw4[i]; if(w>.002){int k=int(sk4[i]+.5); m+=(bm(k,a)*(1.-t)+bm(k,b)*t)*w;}} skP=(m*vec4(p,1.)).xyz; skN=mat3(m)*n;}`,fM=[[.16,.17,.15],[.3,.1,.07],[.08,.1,.16],[.42,.36,.27],[.05,.05,.055],[.55,.53,.49],[.13,.2,.21],[.36,.24,.13],[.24,.25,.27],[.1,.16,.11],[.45,.3,.28],[.62,.58,.5],[.8,.5,.03],[.03,.27,.62]],hh=[[.03,.03,.035],[.04,.07,.15],[.35,.04,.04],[.05,.05,.055],[.55,.52,.46],[.05,.16,.14],[.42,.24,.04],[.2,.21,.23]],Eo=class{static load(e,t){return Promise.all(t.map(async n=>{let i=await Vn(`assets/p${n}.bin`,!0),r=new DataView(i),o=[...Array(8)].map((x,p)=>r.getUint32(p*4,!0)),c=[...Array(8)].map((x,p)=>r.getFloat32(32+p*4,!0)),a=64,l=[];for(let[x,p]of[[o[0],o[1]],[o[2],o[3]]]){let g=i.slice(a,a+x*24);a+=x*24;let v=new Uint32Array(i.slice(a,a+p*4));a+=p*4,l.push([g,v,x])}let h=o[4],f=o[5],u=o[6],d=new Uint16Array(i,a,u*f*h*12),m=new Float32Array(i.slice(a+d.byteLength,a+d.byteLength+32));return{id:n,lods:l,nb:h,N:f,C:u,m:d,ex:m,dur:c[0],stride:c[1],hu:[c[2],c[3],c[4]],h5:[c[5],c[6],c[7]],c:e["p"+n+"c"],n:e["p"+n+"n"]}}))}constructor(e,t,n,i,r,o){Object.assign(this,{g:n,q:i,w:r,list:[],D:t,guests:[]}),this.kinds=t.map((_,M)=>{let S=new ti(_.m,_.nb*3,_.N*_.C,sn,en);S.needsUpdate=!0;let b=D=>{D.uniforms.tB={value:S},D.uniforms.uB={value:new G(_.nb,_.N,_.C)},D.vertexShader=D.vertexShader.replace("#include <common>",`#include <common>
`+uM).replace("void main() {",`void main() {
skin4(position*2.1844667,normal);vAo=ao;vAn=anim;`).replace("#include <beginnormal_vertex>","vec3 objectNormal=skN;").replace("#include <begin_vertex>","vec3 transformed=skP;")},y=Ue(new Pt({map:_.c,roughness:.85,alphaTest:.45,side:mt,sheen:.35,sheenRoughness:.7,sheenColor:new Le(.5,.5,.5)}),D=>{b(D),D.uniforms.tN2={value:_.n},D.uniforms.uTops={value:fM.map(E=>new G(...E))},D.fragmentShader=D.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
uniform sampler2D tN2;uniform vec3 uTops[14];varying float vAo;varying vec4 vAn;float gSkin;`).replace("#include <map_fragment>",`#include <map_fragment>
            vec3 nt=texture2D(tN2,vMapUv).rgb; gSkin=step(vMapUv.x,.5)*step(vMapUv.y,.6667); float l0=dot(diffuseColor.rgb,vec3(.3,.55,.15)); vec3 top=uTops[int(vAn.z+.5)]; diffuseColor.rgb=mix(diffuseColor.rgb,top*(l0/.147)*.95,nt.b); float a0=clamp(vAo*1.12,0.,1.); diffuseColor.rgb*=mix(a0*a0*.35+.65*a0,1.,gSkin*.35);`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(.86,.50,gSkin); if(vMapUv.y>.6667&&vMapUv.x<.25)roughnessFactor=.45; if(vMapUv.y>.6667&&vMapUv.x>.25&&vMapUv.x<.5)roughnessFactor=.42; roughnessFactor=mix(roughnessFactor,roughnessFactor*.75,uWet);").replace("#include <normal_fragment_maps>","{vec3 p1=dFdx(-vViewPosition),p2=dFdy(-vViewPosition);vec2 u1=dFdx(vMapUv),u2=dFdy(vMapUv);vec3 q1=cross(p2,normal),q2=cross(normal,p1);vec3 tt=q1*u1.x+q2*u2.x,bb=q1*u1.y+q2*u2.y;float sc=inversesqrt(max(dot(tt,tt),max(dot(bb,bb),1e-20)));vec2 nm=(nt.rg*2.-1.)*(1.-gSkin)*1.25;nm.x=nm.x;float px2=length(u1)*2048.;float wv=smoothstep(1.2,.25,px2)*(1.-gSkin)*step(vMapUv.y,.6667);vec2 w=vMapUv*vec2(2048.,1536.);nm+=wv*.16*vec2(sin(w.x*2.1+w.y*1.05),sin(w.y*2.1));if(length(u1)+length(u2)>2e-6)normal=normalize(tt*sc*nm.x-bb*sc*nm.y+normal);}").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
float aa=clamp(vAo*1.1,0.,1.);reflectedLight.indirectDiffuse*=aa;reflectedLight.indirectSpecular*=aa*aa;
#if NUM_DIR_LIGHTS > 0
reflectedLight.directDiffuse+=gSkin*directLight.color*diffuseColor.rgb*vec3(.085,.022,.012)*smoothstep(-.45,.35,dot(gWN,uSun))*(1.-smoothstep(.2,.9,dot(gWN,uSun)));
#endif`)},"person"),T=new Ds;return T.onBeforeCompile=b,T.customProgramCacheKey=()=>"persond",{D:_,L:_.lods.map(([D,E,U],O)=>{let w=new rt,C=new yi(new Int8Array(D),24),N=new yi(new Int16Array(D),12),R=new yi(new Uint16Array(D),12),A=new yi(new Uint8Array(D),24);w.setAttribute("position",new Yn(N,3,0,!0)),w.setAttribute("ao",new Yn(N,1,3,!0)),w.setAttribute("normal",new Yn(C,3,8,!0)),w.setAttribute("uv",new Yn(R,2,6,!0)),w.setAttribute("sk4",new Yn(A,4,16,!1)),w.setAttribute("sw4",new Yn(A,4,20,!0)),w.setIndex(new Ve(E,1));let P=O?36:12,F=new Kt(new Float32Array(P*4),4);F.setUsage(Wi),w.setAttribute("anim",F);let B=new $t(e,[[w,y]],P,!0);return B.ms[0].customDepthMaterial=T,B.ms[0].userData.near=1,{P:B,an:F}})}});let c=[],a=[],l=[],h=9,f=48,u=.54;for(let _=0;_<=h;_++)for(let M=0;M<=f;M++){let S=M/f*Math.PI*2,b=_/h,y=Math.abs(M/f*8%1-.5)*2,T=u*b*(1-.055*(1-y)*b),D=.6+.2*Math.cos(b*1.45)-.032*(1-y*y)*b*b;if(c.push(Math.cos(S)*T,D,Math.sin(S)*T),l.push(Math.cos(S)*b*.8,1-b*.45,Math.sin(S)*b*.8),_<h&&M<f){let E=_*(f+1)+M;a.push(E,E+f+2,E+1,E,E+f+1,E+f+2)}}let d=new rt;d.setAttribute("position",new He(c,3)),d.setAttribute("normal",new He(l,3)),d.setIndex(a);let m=Ue(new We({roughness:.38,side:mt}),_=>{_.fragmentShader=_.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
if(!gl_FrontFacing)reflectedLight.indirectDiffuse*=1.5;`)},"umb"),x=Ue(new We({color:7830142,roughness:.3,metalness:.9}));this.um=new $t(e,[[d,m],[new $e(.007,.007,.92,8).translate(0,.37,0),x]],60,!0,!0),this.um.ms.forEach(_=>{_.layers.enable(0),_.userData.near=1}),this.kinds.forEach(_=>_.L[0].P.ms[0].layers.enable(0)),this.M=new Ae,this.e=new Fn;let p=(_,M)=>{let S=new $t(e,ua(o,_),M,!0);return S.ms.forEach(b=>b.userData.near=1),S};this.pram=p("pram",8),this.broom=p("broom",4),this.piles=[],this.uid=1;let g=new Map(t.map((_,M)=>[_.id,M])),v=_=>_.filter(M=>g.has(M));this.ix=g,this.men=v([0,2,4,6]),this.women=v([1,3,5,7]),this.kids=v([10,11]),this.old=v([12,13]),this.v0=[new G,new G,new G,new G]}party(e,t){let n=l=>l[Math.random()*l.length|0],i=()=>n(Math.random()<.5?this.men:this.women),r=()=>this.old.length&&Math.random()<.5?n(this.old):i(),o=Math.random(),c=n(this.kids),a=Math.random()<.5;if(o<.4)return{m:[[Math.random()<.16&&this.old.length?n(this.old):i(),0,0,Math.random()<.75?1:0]]};if(o<.62){let[l,h]=a?[n(this.men),n(this.women)]:[n(this.women),n(this.men)];return{v:1.02,m:[[l,0,3,5],[h,.575,4,4]]}}return o<.79?{v:.92,m:[[r(),0,3,5],[c,.535,4,4]]}:o<.86?{v:.9,m:[[c,0,7,7],[n(this.women),.535,4,4],[n(this.men),-.535,3,5]]}:o<.92&&!t?{v:.95,pram:1,m:Math.random()<.55?[[i(),0,6,6],[i(),.72,0,0]]:[[i(),0,6,6]]}:e&&o<.955&&this.ix.has(8)?{v:1,m:[[8,0,0,0],[8,.74,0,0]]}:this.old.length>1&&o<.965?{v:.78,m:[[12,0,0,1],[13,.66,0,1]]}:{v:1.05,m:[[i(),0,0,1],[i(),.7,0,1],...e&&Math.random()<.4?[[i(),-.7,0,1]]:[]]}}body(e,t,n,i,r,o){let c=this.kinds[e].L[o<this.q.pedLod?0:1],a=c.P.mat(t);a<0&&(c=this.kinds[e].L[1],a=c.P.mat(t)),a>=0&&c.an.set([n,i,r,0],a*4)}slot(e,t,n=e.yaw){return[e.x+Math.cos(n)*t,e.z-Math.sin(n)*t]}fits(e,t,n,i,r,o){let c={x:e,z:t};for(let a of i){let[l,h]=this.slot(c,a[1],n);if(!this.ok(l,h,r))return!1}return!o||this.ok(e+Math.sin(n)*1.05,t+Math.cos(n)*1.05,.22)}person(e,t){let n=e>=8?.99+Math.random()*.03:(e%2?1.02:1.045)+Math.random()*(t.solo?.05:.02);return{id:e,kind:this.ix.get(e),ph:Math.random(),rate:.93+Math.random()*.14,sc:n,top:Math.random()*12|0,um:Math.random()*hh.length|0,vis:0,yaw:0,...t}}posts(e,t){let n=this.list.filter(c=>c.post),i=this.shops,r=this.boot,o=this.q.peds>30?7:2;if(i&&this.ix.has(8)){let c=n.filter(h=>h.id===8).length,a=Math.floor(e.x/60),l=Math.floor(e.z/60);for(let h=-1;h<=1;h++)for(let f=-1;f<=1;f++)for(let u of i.grid.get(a+h+"_"+(l+f))||[]){if(c>=o||!(u.cat===4?u.k%2===0:u.cat===3?u.k%3===0:u.cat===5&&u.k%11===0)||n.some(v=>v.sid===u.i||Math.hypot(v.x-u.x,v.z-u.z)<14))continue;let d=Math.hypot(u.x-e.x,u.z-e.z);if(d>88||r&&d<26)continue;let m=Math.max(.5,u.w/2-.5),x=u.x+Math.sin(u.yaw)*1.05+Math.cos(u.yaw)*m,p=u.z+Math.cos(u.yaw)*1.05-Math.sin(u.yaw)*m;if(!this.ok(x,p,.18))continue;let g=this.person(8,{post:1,sid:u.i,x,z:p,yaw:u.yaw,clip:2,g:this.uid++});this.list.push(g),n.push(g),c++}}if(!t&&this.ix.has(9)&&!n.some(c=>c.id===9)&&this.trees?.length)for(let c=0;c<6;c++){let a=this.trees[Math.random()*this.trees.length|0],l=Math.hypot(a[1]-e.x,a[2]-e.z),h=Math.random()*6.28,f=a[1]+Math.cos(h)*1.6,u=a[2]+Math.sin(h)*1.6,d=Math.random()*6.28;if(l<(r?24:9)||!this.ok(f,u,.3)||!this.ok(f+Math.sin(d)*.95,u+Math.cos(d)*.95,.3))continue;let m=this.person(9,{post:1,x:f,z:u,yaw:d,clip:2,g:this.uid++});this.list.push(m);break}this.piles=this.list.filter(c=>c.id===9&&c.post).map(c=>({id:c.g,x:c.x+Math.sin(c.yaw+.75)*1.25,z:c.z+Math.cos(c.yaw+.75)*1.25}))}ok(e,t,n=.32){let i=this.w.ground;for(let[c,a]of[[0,0],[n,0],[-n,0],[0,n],[0,-n]]){let l=i.kindAt(e+c,t+a);if(l<=0||l>5)return!1}let r=!1,o=()=>{r=!0};return this.w.walls(e,t,.42,o),i.solids(e,t,.22,o),!r}lane(e,t,n,i,r,o){let c=this.g,a=c.X[n]-c.X[t],l=c.Z[n]-c.Z[t],h=Math.hypot(a,l)||1,f=e.c<=6,u=e.c>=11?(o-.5)*Math.max(1,e.w-1.6):r*(e.w/2+(f?1.85+o*2.1:1.75+o*.95));return[c.X[t]+a*i+l/h*u,c.Z[t]+l*i-a/h*u,a/h,l/h,h]}update(e,t,n,i){let r=this.g,o=et.uNight.value>0,c=0;if(this.mt=(this.mt||0)-e,this.mt<0){this.mt=1.2;let l=r.nearest(t.x,t.z,h=>h.c>=2&&h.c<=12,1);this.mall=!!l&&l.w.c===11&&l.d<40,this.posts(t,o)}let a=this.q.peds*(this.mall?1.4:1);for(;this.list.length<a&&c++<(this.boot?3:500);){let l=Math.random()*6.283,h=(this.boot?50:7)+Math.random()*70,f=r.nearest(t.x+Math.cos(l)*h,t.z+Math.sin(l)*h,U=>U.c>=2&&U.c<=12&&U.c!==10,1);if(!f||f.d>30||f.h>.2)continue;let u=Math.random()<.5?1:-1,d=Math.random(),m=f.w.n[f.k],x=f.w.n[f.k+1],[p,g,v,_]=this.lane(f.w,m,x,f.t,u,d),M=this.party(f.w.c===11,o),S=Math.random()<.5?1:-1,b=Math.atan2(v*S,_*S);if(Math.hypot(p-t.x,g-t.z)<5||!this.fits(p,g,b,M.m,.3,M.pram)||this.list.some(U=>Math.abs(U.x-p)+Math.abs(U.z-g)<2.2))continue;let y=this.uid++,T=M.m.length===1,D=Math.random()*hh.length|0,E=null;for(let[U,O,w,C]of M.m){let[N,R]=this.slot({x:p,z:g},O,b),A=this.person(U,{solo:T,g:y,x:N,z:R,yaw:b,um:T?D:Math.random()*hh.length|0,day:w,wet:C,clip:o?C:w});E?(A.lead=E,A.off=O,E.mem.push(A)):(E=A,Object.assign(A,{w:f.w,k:f.k,t:f.t,dir:S,sd:u,of:d,v:M.v,pram:M.pram,m:M.m,mem:[],first:1}),T&&Math.random()<.2&&(A.clip=2)),this.list.push(A)}}this.boot=1,this.kinds.forEach(l=>l.L.forEach(h=>h.P.begin()));for(let l of[this.um,this.pram,this.broom])l.begin();for(let l of this.list){let h=this.D[l.kind],f=Math.hypot(l.x-t.x,l.z-t.z)>140;if(l.post){l.ph+=e/(l.id===9?2.5:11),(f||o&&l.id===9)&&(l.dead=1);continue}if(l.lead)continue;if(f){l.dead=1;continue}l.clip!==2&&(l.clip=o?l.wet:l.day);let u=l.v||h.stride*l.sc/h.dur*l.rate,d=0;if(l.clip!==2){let x=l.w,[p,g,v,_,M]=this.lane(x,x.n[l.k],x.n[l.k+1],l.t,l.sd,l.of),S=Math.atan2(v*l.dir,_*l.dir);l.first&&(l.yaw=S);let b=p-l.x,y=g-l.z,T=b*_*l.dir-y*v*l.dir,D=S+Fe(T*.35,-.45,.45),E=l.x-t.x,U=l.z-t.z,O=Math.hypot(E,U);O<3.6&&Math.sin(l.yaw)*-E+Math.cos(l.yaw)*-U>0&&(D+=(Math.sin(l.yaw)*U-Math.cos(l.yaw)*E>0?-1:1)*.5*(1-O/3.6));let w=l.mem.length?2.3:1.5;for(let X of this.list)if(X.g!==l.g){let K=X.x-l.x,W=X.z-l.z;if(K>w||K<-w||W>w||W<-w)continue;let J=Math.hypot(K,W);J<w&&J>.01&&(Math.sin(l.yaw)*K+Math.cos(l.yaw)*W)/J>.3&&(D+=(Math.sin(l.yaw)*W-Math.cos(l.yaw)*K>0?-1:1)*.45*(w-J))}let C=ft(D-l.yaw),N=Math.abs(C)>.9?.35:1;l.yaw=ft(l.yaw+Fe(C*3,l.mem.length?-1.5:-2.4,l.mem.length?1.5:2.4)*e);let R=u*N,A=l.x+Math.sin(l.yaw)*R*e,P=l.z+Math.cos(l.yaw)*R*e,F=(X,K,W)=>{A+=X*W,P+=K*W};this.w.walls(A,P,.34,F),this.w.ground.solids(A,P,.26,F);for(let X of l.mem){let[K,W]=this.slot({x:A,z:P},X.off,l.yaw),J=(re,ue,ee)=>F(re,ue,Math.min(ee,.03));this.w.walls(K,W,.34,J),this.w.ground.solids(K,W,.26,J)}let B=this.w.cross(l.x,l.z,A,P);l.chk=(l.chk||0)-e;let V=!1;if(l.chk<=0){if(l.chk=.22+Math.random()*.08,V=!this.fits(l.x+Math.sin(S)*1.15,l.z+Math.cos(S)*1.15,S,l.m,.22,l.pram),this.ok(l.x,l.z,.12))l.vis=0;else if(++l.vis>2){l.dead=1;continue}}V&&i-(l.last||-9)>2.5?(l.dir=-l.dir,l.last=i,l.jam=(l.jam||0)+1,l.jam>4&&(l.dead=Math.hypot(l.x-t.x,l.z-t.z)>25?1:0)):V&&i-l.last>1.2?l.mem.length||l.pram?Math.hypot(l.x-t.x,l.z-t.z)>25&&(l.dead=1):(l.clip=2,l.ph=Math.random()):i-(l.last||0)>12&&(l.jam=0),!B&&this.w.ground.kindAt(A,P)>0&&(d=Math.hypot(A-l.x,P-l.z)/e,d=Math.min(d,R),l.x=A,l.z=P,l.t+=(Math.sin(l.yaw)*v+Math.cos(l.yaw)*_)*R*e/M),l.t>1?l.k+2<x.n.length?(l.k++,l.t=0):(l.t=1,l.dir=-1):l.t<0&&(l.k>0?(l.k--,l.t=1):(l.t=0,l.dir=1)),l.ph+=d*e/(h.stride*l.sc)}else l.ph+=e/6.5;if(l.first=0,!e)continue;for(let x of l.mem){let[p,g]=this.slot(l,x.off),v=this.D[x.kind],_=p-x.x,M=g-x.z,S=Math.hypot(_,M),b=(u*1.7+.5)*e;S>b&&(_*=b/S,M*=b/S);let y=x.x+_,T=x.z+M,D=(E,U,O)=>{y+=E*O,T+=U*O};this.w.walls(y,T,.3,D),this.w.ground.solids(y,T,.24,D),!this.w.cross(x.x,x.z,y,T)&&this.w.ground.kindAt(y,T)>0&&(x.ph+=Math.min(Math.hypot(y-x.x,T-x.z),u*1.7*e)/(v.stride*x.sc),x.x=y,x.z=T),x.gap=Math.hypot(p-x.x,g-x.z),x.yaw=ft(x.yaw+Fe(ft(l.yaw-x.yaw)*5,-3,3)*e),x.gap>2.5&&(l.dead=Math.hypot(l.x-t.x,l.z-t.z)>20?1:l.dead)}let m=l.mem.some(x=>x.gap>.22);for(let x of l.mem)x.clip=m&&!(o&&x.wet===1)?0:o?x.wet:x.day;m&&!l.pram&&l.clip>2&&(l.clip=o?1:0)}this.list.some(l=>l.dead||l.lead?.dead)&&(this.list=this.list.filter(l=>!l.dead&&!l.lead?.dead));for(let l of this.list){let h=Math.hypot(l.x-n.x,l.z-n.z),f=this.D[l.kind];if(h<(l.id>9&&l.id<12?1.1:1.5))continue;let u=this.kinds[l.kind].L[h<this.q.pedLod?0:1],d=u.P.add(l.x,.13,l.z,l.yaw,l.sc);d<0&&(u=this.kinds[l.kind].L[1],d=u.P.add(l.x,.13,l.z,l.yaw,l.sc)),d>=0&&u.an.set([l.ph,l.clip,l.top,0],d*4);let m=Math.sin(l.yaw),x=Math.cos(l.yaw);if(l.clip===1||l.clip===5){let p=l.clip===5,g=p?f.h5:f.hu,v=l.x+(g[0]*x+g[2]*m)*l.sc,_=l.z+(-g[0]*m+g[2]*x)*l.sc;this.e.set(.1+.02*Math.sin(l.ph*12.57),l.yaw,(p?-.3:-.13)+.012*Math.sin(l.ph*6.28),"YXZ"),this.M.makeRotationFromEuler(this.e),p&&this.M.scale(this.v0[0].set(1.32,1.06,1.32)),this.M.setPosition(v,.13+g[1]*l.sc+.012*Math.sin(l.ph*12.57),_);let M=this.um.mat(this.M);M>=0&&this.um.ms[0].instanceColor.array.set(hh[l.um],M*3)}if(l.pram&&this.pram.add(l.x+m*.87*l.sc,.13,l.z+x*.87*l.sc,l.yaw,1),l.id===9&&l.clip===2){let p=l.ph%1*6.28318,g=Math.sin(p),v=Math.max(0,-Math.cos(p)),[_,M,S,b]=this.v0,y=l.sc;_.set(-.14+.05*g,1.3,.16).multiplyScalar(y),M.set(.42*g,.03+.1*v,.86-.1*g*g).multiplyScalar(y),S.copy(_).sub(M);let T=S.length();S.normalize(),b.set(1,0,0).cross(S).normalize();let D=new G().crossVectors(S,b),E=new Ae().makeRotationY(l.yaw);this.M.makeBasis(D,S,b).setPosition(M).premultiply(E),this.M.scale(_.set(1,Math.max(.8,T/1.5),1));let U=this.M.elements;U[12]+=l.x,U[13]+=.13,U[14]+=l.z,this.broom.mat(this.M)}}for(let l of this.guests)l.draw(this,n);this.kinds.forEach(l=>l.L.forEach(h=>{h.P.end(),h.an.needsUpdate=!0}));for(let l of[this.um,this.pram,this.broom])l.end()}};var f0=[[.02,.2,.5],[.74,.46,.02],[.02,.44,.38],[.035,.035,.04],[.5,.5,.5],[.32,.03,.03],[.05,.1,.07],[.55,.5,.4]],dM=[[.72,.72,.7],[.03,.03,.035],[.3,.33,.36],[.42,.02,.02],[.02,.16,.4],[.55,.5,.36],[.24,.45,.42],[.62,.3,.3]],pM=[[.62,.62,.6],[.03,.03,.035],[.4,.02,.02],[.55,.3,.32],[.05,.15,.35],[.3,.32,.34]],mM=[[.03,.1,.32],[.42,.05,.22],[.05,.28,.22],[.5,.4,.04],[.28,.29,.31],[.3,.1,.36]],Jf={y:[.8,.5,.03],b:[.02,.22,.56],k:[.05,.05,.055]},gM=s=>{let e=s&32768?-1:1,t=s>>10&31,n=s&1023;return e*(t?2**(t-15)*(1+n/1024):n/1024*2**-14)},xM=s=>s.replace(/\.\d+$/,"");function uh(s,e,t=[0,0,0],n){s.updateWorldMatrix(!0,!0);let i=s.matrixWorld.clone().invert(),r=new Map,o=new Ae().makeTranslation(-t[0],-t[1],-t[2]);for(let h of e)s.getObjectByName(h)?.traverse(f=>{if(!f.isMesh)return;let u=f.geometry.clone().applyMatrix4(new Ae().multiplyMatrices(i,f.matrixWorld).premultiply(o));for(let m in u.attributes)["position","normal","uv"].includes(m)||u.deleteAttribute(m);u.attributes.uv||u.setAttribute("uv",new Ve(new Float32Array(u.attributes.position.count*2),2));let d=xM(f.material.name);r.set(d,[...r.get(d)||[],u]),n.src[d]||=f.material});let c=[],a={taillight:1,headlight:2,screen:3,reflector:4,cbulb:5,cember:6};for(let[h,f]of[...r]){let u=n.src[h];if(u.map||u.transparent||h==="cglass"||h==="poncho")continue;r.delete(h);let d=["paint","helmet","dbox"].includes(h),m=d?[1,1,1]:u.color.toArray(),x=[d?h==="dbox"?.7:.28:h==="visor"?.06:u.roughness,d?0:u.metalness,a[h]||0,d?1:0];for(let p of f){let g=p.attributes.position.count,v=new Float32Array(g*3),_=new Float32Array(g*4);for(let M=0;M<g;M++)v.set(m,M*3),_.set(x,M*4);p.setAttribute("col",new Ve(v,3)),p.setAttribute("pm",new Ve(_,4)),p.deleteAttribute("uv"),c.push((p.index||p.setIndex([...Array(g).keys()]),p))}}let l=[...r].map(([h,f])=>[f.length>1?It(f.map(u=>(u.index||u.setIndex([...Array(u.attributes.position.count).keys()]),u))):f[0],n(h)]);return c.length?[[c.length>1?It(c):c[0],n.veh()],...l]:l}var d0={taillight:"vec3(6.,.12,.06)*(.12+uNight)",headlight:"vec3(6.,5.6,4.6)*(.05+uNight)",screen:"vec3(.10,.42,.50)*(.5+uNight)",reflector:"vec3(.9,.25,.02)*uNight*.4",cbulb:"vec3(1.,.62,.28)*(.35+9.*uNight)",cartsign:"diffuseColor.rgb*uNight*.55",cember:"vec3(1.,.18,.02)*(.5+1.2*uNight)*(.8+.2*sin(uTime*5.))"};function p0(){let s={},e=t=>s[t]||=(()=>{let n=e.src[t],i=["paint","helmet","dbox","poncho"].includes(t);if(t==="visor")return Ue(new We({color:461066,roughness:.06,side:mt}),null,"vz");if(t==="cglass")return Ue(new We({color:10466484,roughness:.05,transparent:!0,opacity:.16,depthWrite:!1}),null,"cgl");let r=i?t==="poncho"?new Pt({roughness:.38,side:mt,clearcoat:.4,clearcoatRoughness:.3}):new Pt({roughness:t==="dbox"?.7:.3,clearcoat:t==="dbox"?0:1,clearcoatRoughness:.08}):n.clone();r.name=t,r.map&&(r.map.anisotropy=8),["ccream","sage","cred","cyel","cblue","cgreen","cdark","cartsign","crepe"].includes(t)&&(r.side=mt);let o=d0[t];return Ue(r,o&&(c=>{c.fragmentShader=c.fragmentShader.replace("#include <emissivemap_fragment>",`totalEmissiveRadiance+=${o};`)}),"cy"+t+(r.map?"m":""))})();return e.src={},e.veh=()=>s.veh||=Ue(new We({name:"veh",side:mt}),t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 col;attribute vec4 pm;varying vec3 vCl;varying vec4 vPm;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vCl=col;vPm=pm;`),t.fragmentShader=t.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
varying vec3 vCl;varying vec4 vPm;`).replace("#include <color_fragment>",`diffuseColor.rgb=vCl;
#if defined(USE_COLOR) || defined(USE_COLOR_ALPHA) || defined(USE_INSTANCING_COLOR)
diffuseColor.rgb*=mix(vec3(1.),vColor.rgb,vPm.w);
#endif`).replace("#include <roughnessmap_fragment>","float roughnessFactor=vPm.x;").replace("#include <metalnessmap_fragment>","float metalnessFactor=vPm.y;").replace("#include <emissivemap_fragment>",`int glw=int(vPm.z+.5);if(glw>0)totalEmissiveRadiance+=${["",...["taillight","headlight","screen","reflector","cbulb","cember"].map((n,i)=>`glw==${i+1}?${d0[n]}:`)].join("")}vec3(0.);`)},"cyveh"),e}var Ro={bike:{R:.345,f:[0,.345,.62],r:[0,.345,-.45],c:[0,.285,0]},ebike:{R:.232,f:[0,.232,.68],r:[0,.232,-.56]}},fh=class s{constructor(e,t,n,i,r,o,c){Object.assign(this,{g:i,q:r,w:o,list:[],t:0});let a=(d,m,x,p,g=!0)=>{let v=new $t(e,uh(d,m,p,c),x,!0,g);return v.ms.forEach(_=>{_.userData.near=1,_.layers.enable(0)}),v},[l,h]=t,[f,u]=r.cyc>12?[10,34]:[4,16];this.P={bike:[a(l,["bike_frame","bike_steer"],f),a(n,["bike_lo"],u)],ebike:[a(h,["bike_frame","bike_steer"],f),a(n,["ebike_lo"],u)]},this.W={bike:a(l,["wheel_front"],f*2,Ro.bike.f),ebike:a(h,["wheel_front"],f*2,Ro.ebike.f)},this.crank=a(l,["crank"],f,Ro.bike.c),this.pedal=a(l,["pedal_a"],f*2,[-.118,.115,0]),this.hel=a(n,["helmet"],40),this.box=a(n,["dbox"],20),this.lab={y:a(n,["dlabel_y"],12),b:a(n,["dlabel_b"],12)},this.capes=new Map,uh(n,["poncho"],[0,0,0],c),this.scene=e,this.mat=c,this.all=[...this.P.bike,...this.P.ebike,this.W.bike,this.W.ebike,this.crank,this.pedal,this.hel,this.box,this.lab.y,this.lab.b],this.M=new Ae,this.A=new Ae,this.B=new Ae,this.e=new Fn,this.v=new G,this.heads=new Map}reset(){this.list.length=0,this.boot=0}static ok(e){return e.c>=2&&e.c<=13&&e.c!==11&&e.c!==12&&e.c!==10&&e.w>=3}off(e,t){return t.c<=4?Math.max(1.2,t.w/2-.55-e.of*1.35):Math.max(.5,t.w/2-.5-e.of*.25)}pick(e,t,n){let i=this.g,r=Math.atan2(i.X[t]-i.X[e],i.Z[t]-i.Z[e]),o=[];for(let[a,l]of i.adj[t]){let h=i.ways[a];if(s.ok(h))for(let f of[l+1,l-1]){if(f<0||f>=h.n.length||h.one&&f<l||h.n[f]===e)continue;let u=h.n[f],d=Math.abs(ft(Math.atan2(i.X[u]-i.X[t],i.Z[u]-i.Z[t])-r));d>2.2||o.push([h,u,(h===n?5:1)*(d<.4?3:1)*(h.c===9?.25:1)])}}if(!o.length)return null;let c=Math.random()*o.reduce((a,l)=>a+l[2],0);for(let a of o)if((c-=a[2])<=0)return a;return o[0]}extend(e){let t=this.g,n=this.pick(e.a,e.b,e.w),i=t.X[e.b]-t.X[e.a],r=t.Z[e.b]-t.Z[e.a],o=Math.hypot(i,r)||1,c=i/o,a=r/o,l=this.off(e,e.w),h=t.X[e.b],f=t.Z[e.b],u=t.signal(e.b)&&t.adj[e.b].length>1;if(!n){e.path.push({x:h-a*l,z:f+c*l,h:t.H[e.b],w:e.w,end:1}),e.end=1;return}let d=t.X[n[1]]-h,m=t.Z[n[1]]-f,x=Math.hypot(d,m)||1,p=d/x,g=m/x,v=this.off(e,n[0]),_=c*g-a*p,M,S;if(Math.abs(_)<.3){let b=(l+v)/2,y=-(a+g),T=c+p,D=Math.hypot(y,T)||1;M=h+y/D*b,S=f+T/D*b}else{let b=h-a*l,y=f+c*l,T=h-g*v,D=f+p*v,E=Fe(((T-b)*g-(D-y)*p)/_,-14,14);M=b+c*E,S=y+a*E}e.path.push({x:M,z:S,h:t.H[e.b],w:e.w,sig:u,right:_>.5,turn:Math.abs(_)>.5}),e.a=e.b,e.b=n[1],e.w=n[0]}spawn(e,t,n){let i=this.g;for(let r=0;r<10;r++){let o=Math.random()*6.283,c=t+Math.random()*(n-t),a=i.nearest(e.x+Math.cos(o)*c,e.z+Math.sin(o)*c,s.ok,1);if(!a||a.d>40||a.h>.3)continue;let l=a.w,h=l.one||Math.random()<.5?1:-1,f=Math.random(),u=f<.42?"bike":"ebike",d=u==="ebike"&&Math.random()<.36?Math.random()<.6?"y":"b":null,m=this.peds,x=y=>y[Math.random()*y.length|0];if(l.c===9&&Math.random()<.6)continue;let p=Math.random()<(d?.92:.5),g=u==="bike"&&Math.random()<.14&&m.ix.has(12)?12:x(p?m.men:m.women),v={type:u,id:g,kind:m.ix.get(g),del:d,w:l,of:Math.random(),a:l.n[h>0?a.k:a.k+1],b:l.n[h>0?a.k+1:a.k],path:[],sc:1+Math.random()*.03,ph:Math.random(),wa:0,v:3,yaw:0,lean:0,sh:0,hl:u==="bike"?.85:.8,hw:.3,cruise:u==="bike"?g===12?2.9:3.4+Math.random()*1.9:(d?6.2:5.2)+Math.random()*1.2,top:d?d==="y"?12:13:Math.random()*12|0,col:x(u==="bike"?Math.random()<.55?f0.slice(0,3):f0:dM),hat:u==="ebike"?Math.random()<.96:Math.random()<.12,hc:d?Jf[d]:x(pM),cape:Math.random()<(u==="ebike"?.72:.5)?x(mM):null,box:d?Jf[d]:u==="ebike"&&Math.random()<.12?Jf.k:null,stop:10.5+Math.random()*3,wait:0,free:0,pedal:1},_=i.X[v.b]-i.X[v.a],M=i.Z[v.b]-i.Z[v.a],S=Math.hypot(_,M)||1,b=this.off(v,l);if(v.x=a.x-M/S*b,v.z=a.z+_/S*b,v.y=a.h,v.yaw=Math.atan2(_,M),!(this.w.ground.kindAt(v.x,v.z)>0&&l.c<9)&&!(Math.hypot(v.x-e.x,v.z-e.z)<t*.8||this.list.some(y=>Math.hypot(y.x-v.x,y.z-v.z)<3)||this.cars?.some(y=>Math.hypot(y.x-v.x,y.z-v.z)<y.hl+1.6))){for(v.path.push({x:v.x,z:v.z,h:a.h,w:l});v.path.length<5&&!v.end;)this.extend(v);return v.s=0,v.v=v.cruise*.8,this.list.push(v),v}}}update(e,t,n,i,r){let o=this.q.cyc*(r?.75:1);if(this.list.length<o)for(let c=0;c<(this.boot?1:60);c++)this.list.length<o&&this.spawn(t,this.boot?75:9,this.boot?170:130);this.boot=1,this.night=r;for(let c=this.list.length-1;c>=0;c--){let a=this.list[c],l=a.path,h=Math.sin(a.yaw),f=Math.cos(a.yaw),u=Math.hypot(a.x-t.x,a.z-t.z);if(u>210||a.lost>2&&u>30){this.list.splice(c,1);continue}if(!e)continue;for(;l.length<5&&!a.end;)this.extend(a);let d=l[0],m=l[1];if(!m){this.list.splice(c,1);continue}let x=Math.hypot(m.x-d.x,m.z-d.z)||.01,p=(m.x-d.x)/x,g=(m.z-d.z)/x,v=(a.x-d.x)*p+(a.z-d.z)*g;Math.abs(ft(Math.atan2(p,g)-a.yaw))<.7&&(a.s+=Fe(v-a.s,-a.v*e,a.v*e)*.5);let M=a.cruise,S=!1,b=(ee,fe,Ge,he,Be,Ke=.5)=>{let Oe=ee-a.x,_t=fe-a.z,je=Oe*h+_t*f;if(je<.1||je>13)return 0;let At=Oe*f-_t*h;if(Math.abs(At)>Be)return 0;let it=je-Ge-a.hl-Ke;return M=Math.min(M,it<.1?0:Math.min(a.cruise,he+it*.8)),At||.01},y=null;for(let ee of this.list)if(ee!==a&&Math.abs(ee.x-a.x)<14&&Math.abs(ee.z-a.z)<14){let fe=Math.abs(ft(ee.yaw-a.yaw));fe<1.3?b(ee.x,ee.z,ee.hl,ee.v*Math.cos(fe),.62)&&ee.v<a.cruise-.5&&(y=ee):fe<2.3&&b(ee.x,ee.z,.5,0,.7)}if(a.wait<6){for(let ee of this.cars||[])if(Math.abs(ee.x-a.x)<16&&Math.abs(ee.z-a.z)<16&&Math.abs(ee.y-a.y)<2){let fe=Math.abs(ft(ee.yaw-a.yaw));b(ee.x,ee.z,fe<.6||fe>2.5?ee.hl:ee.hw+.6,fe<1.2?ee.v:0,(fe<.6||fe>2.5?ee.hw:ee.hl*.8)+.42)}}Math.abs(t.y-a.y)<2&&b(t.x,t.z,.85,Math.max(0,t.v*Math.cos(ft(t.yaw-a.yaw))),.75)&&(y||=t,Math.abs(t.v)<a.cruise-1.2&&u<7&&(S=!0));let T=a.w&&m.w.w>=6&&M>0,D=f,E=-h,U=0;y&&T&&![...this.cars||[],...this.list,t].some(fe=>{if(fe===a||fe===y)return!1;let Ge=fe.x-a.x,he=fe.z-a.z,Be=Ge*h+he*f,Ke=Ge*D+he*E,Oe=fe.hl||.9;return Be>-Oe-7&&Be<Oe+9&&Ke>.25&&Ke<1.75+(fe.hw||.3)})&&(U=1.15,a.pass=1.4),a.pass=Math.max(0,(a.pass||0)-e),a.pass&&(U=1.15,a.sh>.6&&(M=Math.max(M,Math.min(a.cruise,(y?.v||0)+1.8)))),a.sh+=Fe(U-a.sh,-.9*e,1.1*e);let O=x-a.s;if(a.free=Math.max(0,a.free-a.v*e),!a.free)for(let ee=1,fe=O;ee<l.length&&fe<30;ee++){let Ge=l[ee];if(Ge.sig&&!(Ge.right&&Ge.turn)){let he=lh(a.yaw,i),Be=fe-a.stop;if(fe<a.stop-3.5){a.free=32;break}he>0&&!(he===1&&Be<1.5)&&(M=Math.min(M,Math.max(0,Be*.7)));break}if(l[ee+1])fe+=Math.hypot(l[ee+1].x-Ge.x,l[ee+1].z-Ge.z);else break}let w=1.3+a.v*.32,C=0,N=a.s+w;for(;C+2<l.length;){let ee=Math.hypot(l[C+1].x-l[C].x,l[C+1].z-l[C].z);if(N<=ee)break;N-=ee,C++}let R=l[C],A=l[C+1],P=Math.hypot(A.x-R.x,A.z-R.z)||.01,F=Math.min(1,N/P),B=(A.x-R.x)/P,V=(A.z-R.z)/P,X=Yt(R.x,A.x,F)+V*a.sh,K=Yt(R.z,A.z,F)-B*a.sh,W=ft(Math.atan2(X-a.x,K-a.z)-a.yaw);M=Math.min(M,a.cruise*Fe(1.25-Math.abs(W)*1.1,.28,1));let J=M<a.v?Math.max(-4.5,(M-a.v)*2.8):Math.min(a.type==="bike"?.9:1.5,(M-a.v)*1.2);a.v=Math.max(0,a.v+J*e),a.v<.06&&M<.1&&(a.v=0),a.wait=a.v<.3||a.wait>6&&a.wait<9?a.wait+e:0;let re=Fe(W*2.6,-1.9,1.9)*Fe(a.v/1.6,0,1);a.yaw=ft(a.yaw+re*e),a.lean=Yt(a.lean,Fe(-re*a.v/9.8,-.32,.32),1-Math.exp(-6*e)),a.steer=re,a.x+=Math.sin(a.yaw)*a.v*e,a.z+=Math.cos(a.yaw)*a.v*e;for(let ee of this.cars||[]){let fe=a.x-ee.x,Ge=a.z-ee.z;if(Math.abs(fe)>8||Math.abs(Ge)>8||Math.abs(ee.y-a.y)>2)continue;let he=Math.sin(ee.yaw),Be=Math.cos(ee.yaw),Ke=fe*he+Ge*Be,Oe=fe*Be-Ge*he,_t=ee.hl+.5-Math.abs(Ke),je=ee.hw+.34-Math.abs(Oe);if(_t>0&&je>0){let At=Math.min(je,2.2*e),it=Math.min(_t,2.5*e);je<_t?(a.x+=Be*Math.sign(Oe)*At,a.z-=he*Math.sign(Oe)*At):(a.x+=he*Math.sign(Ke)*it,a.z+=Be*Math.sign(Ke)*it,a.v*=.9)}}for(a.s+=a.v*e,a.wa+=a.v*e/Ro[a.type].R,a.v>.4&&(a.pt=(a.pt||0)-e,a.pt<0&&(a.pedal=Math.random()<.8?1:0,a.pt=a.pedal?4+Math.random()*9:1+Math.random()*2),a.pedal&&J>-1&&(a.ph+=a.v*e/4.6));a.s>=x&&l.length>2;)a.s-=x,l.shift(),x=Math.hypot(l[1].x-l[0].x,l[1].z-l[0].z)||.01;a.s>=x&&l[1].end&&(a.lost=9,a.v=0),d=l[0],m=l[1];let ue=Fe(a.s/x,0,1);a.y=Yt(d.h,m.h,ue),a.dev=Math.abs((a.x-d.x)*(m.z-d.z)/x-(a.z-d.z)*(m.x-d.x)/x),a.lost=a.lost===9?9:a.dev>4.5?(a.lost||0)+e:0,S&&this.ring&&i-(this.rang||-99)>9&&(this.rang=i,this.ring(a.type,Fe(1-u/9,.15,.8)))}}head(e,t,n,i){let r=e.ex[7],o=e.N,c=(n%1+1)%1*o,a=Math.floor(c),l=c-a,h=e.id*1e4+t*100,f=x=>{let p=this.heads.get(h+x);if(!p){p=new Float32Array(12);let g=((t*o+x)*e.nb*3+r*3)*4;for(let v=0;v<12;v++)p[v]=gM(e.m[g+v]);this.heads.set(h+x,p)}return p},u=f(a%o),d=f((a+1)%o),m=x=>u[x]+(d[x]-u[x])*l;return i.set(m(0),m(1),m(2),m(3),m(4),m(5),m(6),m(7),m(8),m(9),m(10),m(11),0,0,0,1)}cape(e,t,n){let i=e.kind+e.type,r=this.capes.get(i);if(r)return r;let o=t.ex,c=e.type==="bike"?o[6]:1,[a,l]=e.type==="bike"?[1.083*c,.413*c]:[1.036,.376];this.head(t,n,0,this.B);let h=new G(o[0],o[1]-.155*o[4]/.1,o[2]-.045).applyMatrix4(this.B),f=h.y,u=h.z,d=e.type==="bike"?-.4*c:-.42,m=[[.078,f+.012,u+.082,f+.022,u-.082],[.115,f-.02,u+.115,f-.012,u-.11],[.225,f-.05,u+.17,f-.05,u-.16],[.285,f-.1,u+.235,f-.13,u-.2],[.36,Math.max(a+.15,(f+a)/2+.02),u+.36,f-.28,Math.min(u-.24,d+.1)],[.425,a+.105,l+.14,f-.42,d-.02],[.44,a+.02,l+.19,f-.53,d-.07],[.45,.74,l+.22,.76,d-.1],[.455,.58,l+.22,.62,d-.12]],x=48,p=[],g=[];m.forEach(([_,M,S,b,y],T)=>{let D=T/8;for(let E=0;E<x;E++){let U=E/x*6.28318,O=Math.sin(U),w=(O+1)/2,C=1+.05*D*D*Math.sin(U*9+T*.4)+.025*D*Math.sin(U*17);if(p.push(Math.cos(U)*_*C,b+(M-b)*(T>2&&T<7?w*w*(3-2*w):w),(S+y)/2+O*(S-y)/2*C),T<8){let N=(E+1)%x,R=T*x;g.push(R+E,R+N,R+x+N,R+E,R+x+N,R+x+E)}}});let v=new rt;if(v.setAttribute("position",new He(p,3)),v.setIndex(g),v.computeVertexNormals(),v.attributes.normal.getY(2*x)<0){let _=v.attributes.normal.array;for(let M=0;M<_.length;M++)_[M]=-_[M];for(let M=0;M<g.length;M+=3)[g[M],g[M+1]]=[g[M+1],g[M]];v.setIndex(g)}return r=new $t(this.scene,[[v,this.mat("poncho")]],6,!0,!0),r.ms.forEach(_=>{_.userData.near=1,_.layers.enable(0)}),this.capes.set(i,r),r.begin(),r}draw(e,t){for(let a of this.capes.values())a.begin();for(let a of this.all)a.begin();let n=this.M,i=this.A,r=this.B,o=this.q.pedLod*.9+4,c=(a,l,h)=>{if(l>=0)for(let f of a.ms)f.instanceColor&&f.instanceColor.array.set(h,l*3)};this.lights=[];for(let a of this.list){let l=Math.hypot(a.x-t.x,a.z-t.z);if(l>190||l<.9)continue;let h=e.D[a.kind],f=Ro[a.type],u=a.type==="bike"?h.ex[6]:1,d=a.sc*u;this.e.set(0,a.yaw,a.lean,"YXZ"),n.makeRotationFromEuler(this.e).setPosition(a.x,a.y+(a.y>.3?.02:0),a.z);let m=-1,x=i.copy(n).scale(this.v.set(d,d,d));if(l<o&&(m=this.P[a.type][0].mat(x),c(this.P[a.type][0],m,a.col),m>=0)){for(let v of[f.f,f.r])r.makeRotationX(a.wa).setPosition(...v).premultiply(x),this.W[a.type].mat(r);if(a.type==="bike"){let v=a.ph*6.28318,_=Math.cos(v),M=Math.sin(v);r.makeRotationX(v).setPosition(...f.c).premultiply(x),this.crank.mat(r);for(let S of[1,-1])r.makeTranslation(.118*S,.285+S*_*.17,S*M*.17).premultiply(x),this.pedal.mat(r)}}m<0&&(m=this.P[a.type][1].mat(x),c(this.P[a.type][1],m,a.col)),a.box&&(r.copy(n).scale(this.v.setScalar(1)),a.type==="ebike"&&(c(this.box,this.box.mat(r),a.box),a.del&&this.lab[a.del].mat(r)));let p=i.copy(n).scale(this.v.setScalar(a.sc)),g=a.type==="bike"?8:9;if(e.body(a.kind,p,a.ph,g,a.top,l),a.hat){this.head(h,g,a.ph,r).premultiply(p);let v=h.ex;r.multiply(new Ae().makeTranslation(v[0],v[1],v[2])).scale(this.v.set(v[3],v[5],v[4])),c(this.hel,this.hel.mat(r),a.hc)}if(this.night&&a.cape){let v=this.cape(a,h,g);c(v,v.mat(p),a.cape)}l<130&&a.y<1.5&&this.lights.push(a)}for(let a of[...this.all,...this.capes.values()])a.end()}};var ys=(s,e,t=0)=>{let n=Math.sin(s*127.1+e*311.7+t*74.7)*43758.5453;return n-Math.floor(n)},Co=[{n:"cart_potato",x0:-.66,x1:1.72,z:.52,v:[-.15,-.8],lamp:[-.05,1.95,.3],steam:[-.2,1.52,0],who:[4,12,9,2]},{n:"cart_haws",x0:-.86,x1:.86,z:.5,v:[.05,-.82],lamp:[0,1.76,.05],who:[13,6,4]},{n:"cart_flowers",x0:-.72,x1:1.8,z:.54,v:[0,-.86],lamp:[0,1.8,0],who:[3,5,7,13]},{n:"cart_coffee",x0:-.82,x1:1.85,z:.62,v:[-.1,-.88],lamp:[0,1.96,.3],who:[0,1,5,2]},{n:"cart_pancake",x0:-.84,x1:1.9,z:.6,v:[-.15,-.86],lamp:[0,1.86,0],steam:[-.34,1.16,.02],who:[7,4,13]},{n:"cart_fruit",x0:-.86,x1:1.92,z:.62,v:[-.1,-.9],lamp:[0,1.95,.3],who:[6,13,12]},{n:"cart_balloons",x0:-.5,x1:.5,z:.45,v:[-.62,-.35],who:[12,5]}],dh=class{constructor(e,t,n,i,r,o,c){Object.assign(this,{g:n,q:i,w:r,peds:o,seen:new Set,list:[],todo:[],last:[1e9,0]});let a=(f,u,d=!0)=>{let m=new $t(e,uh(t,[f],[0,0,0],c),u,d);return m.ms.forEach(x=>{x.userData.near=1,x.layers.enable(0)}),m};this.P=Co.map(f=>a(f.n,6)),this.glass=a("haws_glass",6,!1);let l=new xn(1,1),h=Ue(new We({color:15921388,roughness:1,transparent:!0,depthWrite:!1}),f=>{f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;varying float vT;varying vec2 vQ;varying float vS;`).replace("#include <begin_vertex>","vec3 c0=instanceMatrix[3].xyz;vS=instanceMatrix[0].x;float a=fract(uTime*.22+vS);vT=a;vQ=position.xy;float z=.16+.62*a;vec3 transformed=vec3(0.);").replace("#include <project_vertex>","float wv=sin(uTime*.9+vS*17.+c0.x);vec4 wp4=vec4(c0+vec3(wv*.12*a+.22*a*a,a*1.15,cos(uTime*.7+vS*11.)*.10*a),1.);vec4 mvPosition=viewMatrix*wp4;mvPosition.xy+=position.xy*z;gl_Position=projectionMatrix*mvPosition;").replace("#include <beginnormal_vertex>","vec3 objectNormal=vec3(0.,1.,0.);"),f.fragmentShader=f.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
varying float vT;varying vec2 vQ;varying float vS;`).replace("#include <color_fragment>","float rr=length(vQ)*2.;float nn=fbm(vQ*3.2+vec2(vS*31.,-uTime*.35));diffuseColor.a=smoothstep(1.,.15,rr)*smoothstep(.25,.75,nn)*sin(3.1416*pow(vT,.6))*.34;")},"steam");this.steam=new $t(e,[[l,h]],48,!1),this.steam.ms.forEach(f=>{f.receiveShadow=!1,f.renderOrder=5,f.layers.set(1)})}fits(e,t,n,i){let r=this.w.ground,o=Math.sin(n),c=Math.cos(n),a=(h,f)=>[e+o*f+c*h,t+c*f-o*h],l=(h,f,u)=>{let[d,m]=a(h,f),x=r.kindAt(d,m);if(x<1||x>5||x===2)return!1;let p=!1,g=()=>{p=!0};return this.w.walls(d,m,u+.25,g),r.solids(d,m,u,g),!p};for(let h=i.x0;h<=i.x1+.01;h+=(i.x1-i.x0)/4)for(let f of[-i.z,0,i.z])if(!l(h,f,.32))return!1;if(!l(i.v[0],i.v[1],.3))return!1;for(let h=i.x0-.3;h<=i.x1+.4;h+=.7)for(let f of[1.05,1.7])if(!l(h,f,.28))return!1;return!0}tryAt(e){let{w:t,k:n,s:i,sd:r,mall:o}=e,c=this.g,a=t.n[n],l=t.n[n+1],h=c.X[l]-c.X[a],f=c.Z[l]-c.Z[a],u=Math.hypot(h,f)||1,d=h/u,m=f/u,x=ys(t.id,n,5),p=!1,g=o?[1,6,0,1,3,2,6,0][x*8|0]:[0,4,2,5,3,0,1,5,4,2][x*10|0],v=Co[g];for(let _ of[0,3,-3,6,-6,9,-9]){let M=i+_;if(!(M<2||M>u-2))for(let S of o?[t.w/2+3.2,t.w/2+2,t.w/2+.9,t.w/2-.2]:[t.w/2+1.55,t.w/2+1.9,t.w/2+2.4,t.w/2+3.2])for(let b of o?[1,-1]:[1]){let y=c.X[a]+d*M-m*S*r,T=c.Z[a]+m*M+d*S*r,D=(o?m:-m)*r*b,E=(o?-d:d)*r*b,U=Math.atan2(D,E);if(!(this.list.some(O=>Math.hypot(O.x-y,O.z-T)<22||O.ty===g&&Math.hypot(O.x-y,O.z-T)<90)||!this.fits(y,T,U,v)))return this.put(g,y,T,U,ys(t.id,n,9)),!0}}return!1}put(e,t,n,i,r){let o=Co[e],c=Math.sin(i),a=Math.cos(i),l=(S,b)=>[t+c*b+a*S,n+a*b-c*S],h=this.peds,f=this.w.ground.extra,u=this.w.ground.extra,d={ty:e,x:t,z:n,yaw:i,ppl:[],solids:[]},m=(o.x0+o.x1)/2,x=(o.x1-o.x0)/2,p=S=>(ai(u,S),S);{let S=l(m,0),b=o.z*.62,y=Math.max(.01,x-b);p([S[0],S[1],a*y,-c*y,b]),o.x1-o.x0<1.9;{let T=l((o.x0+Math.min(o.x1,.85))/2,0),D=(Math.min(o.x1,.85)-o.x0)/2-.2;for(let E of[-o.z+.25,o.z-.25]){let U=l((o.x0+Math.min(o.x1,.85))/2,E);p([U[0],U[1],a*D,-c*D,.22])}}}let g=(S,b,y,T,D,E)=>{let U=h.ix.get(S);if(U===void 0)return;let[O,w]=l(b,y),C=p([O,w,0,0,.24]);d.ppl.push({kind:U,x:O,z:w,yaw:i+T,clip:D,ph:ys(O,w),sc:1,top:ys(w,O)*12|0,cust:E,s:C,rate:1/(D===10?3.2:10+ys(O,w,3)*4)})},v=o.who.filter(S=>h.ix.has(S));v.length&&g(v[r*v.length|0],o.v[0],o.v[1],e===6?.3:0,e===6?2:10);let _=r<.3?0:r<.72?1:2,M=e===1||e===6;for(let S=0;S<_;S++){let b=ys(t,n,S+11),y=M&&S===1&&h.kids.length?h.kids:b<.5?h.men:h.women,T=y[ys(n,t,S+3)*y.length|0];g(T,(S?.45:-.28)+(b-.5)*.2,o.z+.52+b*.14+(S?.06:0),Math.PI+(S?.28:-.18),2,1)}this.list.push(d)}update(e,t,n){let i=this.last,r=this.g;if(Math.hypot(t.x-i[0],t.z-i[1])>18){this.last=[t.x,t.z];let o=new Set;for(let c=-2;c<=2;c++)for(let a=-2;a<=2;a++){let l=r.cell?.(t.x+c*60,t.z+a*60);if(l)for(let h=0;h<l.length;h+=2)o.add(l[h]+"_"+l[h+1])}this.near=o;for(let c of o){if(this.seen.has(c))continue;let[a,l]=c.split("_").map(Number),h=r.ways[a];if(!h||h.c<4||h.c===10||h.c>11){this.seen.add(c);continue}let f=h.n[l],u=h.n[l+1],d=Math.hypot(r.X[u]-r.X[f],r.Z[u]-r.Z[f]),m=(r.X[f]+r.X[u])/2,x=(r.Z[f]+r.Z[u])/2;if(d<14||r.H[f]>.2||r.H[u]>.2){this.seen.add(c);continue}if(this.w.ground.kindAt(m,x)<0||Math.hypot(m-t.x,x-t.z)>150)continue;this.seen.add(c),this.onWay?.(h,l,d,h.c===11);let p=h.c===11,g=p?60:85,v=Math.max(1,Math.round(d/g));for(let _=0;_<v;_++)for(let M of[1,-1])ys(a,l+_*7,M)<(p?.55:.42)&&this.todo.push({w:h,k:l,s:d*(_+.3+.4*ys(a,l,_))/v,sd:M,mall:p})}}for(let o=0;o<(this.boot?1:30)&&this.todo.length;o++)this.tryAt(this.todo.shift());if(this.boot=1,n!==this.night){this.night=n;for(let o of this.list)for(let c of o.ppl)c.cust&&(c.s[4]=n?-9:.24)}for(let o of this.list)for(let c of o.ppl)c.ph+=e*c.rate;this.p=t}draw(e,t){for(let r of[...this.P,this.glass,this.steam])r.begin();this.on=[];let n=new Ae,i=new G(1,1,1);for(let r of this.list){let o=Math.hypot(r.x-t.x,r.z-t.z);if(o>160)continue;let c=Co[r.ty];if(!(this.P[r.ty].add(r.x,.13,r.z,r.yaw,1)<0)){if(r.ty===1&&this.glass.add(r.x,.13,r.z,r.yaw,1),this.on.push(r),c.steam&&o<60){let[a,l,h]=c.steam,f=Math.sin(r.yaw),u=Math.cos(r.yaw);for(let d=0;d<7;d++)n.identity(),n.elements[0]=(d+.5)/7,n.setPosition(r.x+f*h+u*a,.13+l,r.z+u*h-f*a),this.steam.mat(n)}for(let a of r.ppl){if(a.cust&&this.night)continue;let l=Math.hypot(a.x-t.x,a.z-t.z);l>120||l<1.2||(n.makeRotationY(a.yaw).scale(i.setScalar(a.sc)).setPosition(a.x,.13,a.z),e.body(a.kind,n,a.ph,a.clip,a.top,l))}}}for(let r of[...this.P,this.glass,this.steam])r.end()}lamp(e){if(!Co[e.ty].lamp)return null;let n=Math.sin(e.yaw),i=Math.cos(e.yaw);return[e.x+n*.4,e.z+i*.4]}};var _s=(s,e,t=0)=>{let n=Math.sin(s*91.7+e*263.3+t*47.9)*43758.5453;return n-Math.floor(n)},pa=4320,pr=s=>[s%4/4,Math.floor(s/4)*576/pa,.25,576/pa],vM=s=>[s%2/2,(2304+Math.floor(s/2)*384)/pa,.5,384/pa],yM=s=>[s/8,3840/pa,.125,480/pa],_M=1.05,fa=20,zs=512,ph=104,un=(s,e,t,n,i,r)=>new qt(s,e,t).translate(n,i,r),da=(s,e,t,n,i)=>new $e(s,s,e,12).translate(t,n,i),mh=class{constructor(e,t,n,i,r,o,c){Object.assign(this,{g:i,q:r,w:o,shops:c,list:[],todo:[],sd:new Map,ss:Array(fa).fill(null),t:0}),t.flipY=!1,t.anisotropy=8,t.needsUpdate=!0;let a=(m,x,p)=>{let g=new xn(1,1),v=new Kt(new Float32Array(x*4),4),_=new Kt(new Float32Array(x*4),4);for(let b of[v,_])b.setUsage(Wi);g.setAttribute("cell",v),g.setAttribute("alt",_);let M=Ue(new We({roughness:.4,color:16777215}),b=>{b.uniforms.tAd={value:m},b.vertexShader=b.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 cell,alt;varying vec4 vC,vA;varying vec2 vP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vC=cell;vA=alt;vP=vec2(uv.x,1.-uv.y);`),b.fragmentShader=b.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
uniform sampler2D tAd;varying vec4 vC,vA;varying vec2 vP;`).replace("#include <map_fragment>","vec2 pq=vP;vec2 b0=vC.xy;vec2 gx=dFdx(vP)*vC.zw,gy=dFdy(vP)*vC.zw;float gap=1.;if(vA.w>0.){float T=9.+4.*fract(vA.w*7.3),c=mod(uTime+vA.w*37.,2.*T),s=c<T?smoothstep(T-.9,T,c):1.+smoothstep(2.*T-.9,2.*T,c);pq.y+=s;float n=floor(pq.y);gap=smoothstep(.0,.006,abs(pq.y-1.))*smoothstep(.0,.006,abs(pq.y-2.));if(mod(n,2.)>.5)b0=vA.xy;pq.y-=n;}pq=clamp(pq,.004,.996);diffuseColor.rgb*=textureGrad(tAd,b0+pq*vC.zw,gx,gy).rgb*gap;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*vA.z*(.10+.90*uNight);")},p),S=new $t(e,[[g,M]],x,!1);return S.ms.forEach(b=>b.layers.enable(0)),{P:S,cell:v,alt:_}};this.F=a(t,420,"adface"),this.cv=document.createElement("canvas"),this.cv.width=zs*2,this.cv.height=ph*fa/2,this.c=this.cv.getContext("2d"),this.nt=new Mi(this.cv),this.nt.colorSpace=Mt,this.nt.flipY=!1,this.nt.anisotropy=8,this.N=a(this.nt,fa*4,"adname");let l=Ue(new We({color:2829873,roughness:.42,metalness:.6}),null,"adk"),h=Ue(new We({color:10132896,roughness:.35,metalness:.8}),null,"ads"),f=Ue(new We({color:10466484,roughness:.05,transparent:!0,opacity:.16,depthWrite:!1,side:mt}),null,"adg"),u=Ue(new We({color:5913122,roughness:.6}),null,"adw"),d=(m,x)=>{let p=new $t(e,m,x,!0);return p.ms.forEach(g=>{g.userData.near=1,g.layers.enable(0)}),p};this.B={box:d([[It([un(1.34,2.06,.2,0,1.4,0),un(1.02,.4,.13,0,.2,0),un(1.26,.05,.34,0,.025,0),un(1.38,.05,.25,0,2.45,0)]),l]],26),stop:d([[It([un(5,.09,1.72,0,2.62,.16),un(5,.3,.06,0,2.6,1),...[-1.62,1.62].map(m=>un(1.36,2.02,.18,m,1.34,-.55)),...[-1.62,1.62].map(m=>un(1.1,.32,.12,m,.17,-.55))]),l],[It([...[-2.42,2.42].map(m=>da(.045,2.6,m,1.3,-.55)),...[-.88,.88].map(m=>da(.035,2.6,m,1.3,-.55)),un(1.56,.05,.36,0,.46,-.28),un(.06,.44,.3,-.6,.22,-.28),un(.06,.44,.3,.6,.22,-.28)]),h],[un(1.7,1.75,.012,0,1.45,-.55),f]],6),pole:d([[It([da(.036,2.75,0,1.375,0),da(.13,.03,0,.015,0),un(1.3,.3,.035,0,2.52,0)]),h]],10),board:d([[It([un(2.62,1.36,.1,0,1.52,0),...[-1.22,1.22].map(m=>un(.09,2.3,.13,m,1.15,0)),un(2.9,.07,.56,0,2.34,0),un(2.7,.1,.34,0,2.28,0)]),u]],8),arm:d([[It([un(1.46,.028,.028,0,.78,0),un(1.46,.028,.028,0,-.78,0),da(.105,.1,0,.78,0),da(.105,.1,0,-.78,0)]),h]],70),panel:d([[new qt(1,1,.96),l]],34)},this.stops=new Map,n.forEach((m,x)=>{let p=Math.floor(m[0]/80)+"_"+Math.floor(m[1]/80),g=this.stops.get(p);g||this.stops.set(p,g=[]),g.push({i:x,x:m[0],z:m[1],zh:m[2],en:m[3]})}),this.tried=new Set,this.M=new Ae,this.R=new Ae,this.v=new G}free(e,t,n,i,r,o){let c=Math.sin(n),a=Math.cos(n),l=e+c*r+a*i,h=t+a*r-c*i,f=this.w.ground,u=f.kindAt(l,h);if(u<1||u>5||u===2)return!1;let d=!1,m=()=>{d=!0};return this.w.walls(l,h,o+.2,m),f.solids(l,h,o,m),!d}solid(e,t,n,i,r,o){let c=Math.sin(n),a=Math.cos(n);ai(this.w.ground.extra,[e+a*i,t-c*i,a*r,-c*r,o])}near(e,t,n,i){return this.list.some(r=>(!i||r.ty===i)&&Math.abs(r.x-e)<n&&Math.hypot(r.x-e,r.z-t)<n)}way(e,t,n,i){let r=i?38:75;for(let o=0;o<Math.max(1,Math.round(n/r));o++)for(let c of[1,-1]){let a=_s(e.id,t+o*5,c);a<(i?.8:e.c<=6?.5:.22)&&this.todo.push({w:e,k:t,sd:c,mall:i,ty:!i&&e.c>=8?"board":"box",s:(o+.2+.6*_s(t,o,e.id))*n/Math.max(1,Math.round(n/r)),r:a})}}place(e){let{w:t,k:n,sd:i,mall:r,ty:o}=e,c=this.g,a=t.n[n],l=t.n[n+1],h=c.X[l]-c.X[a],f=c.Z[l]-c.Z[a],u=Math.hypot(h,f)||1,d=h/u,m=f/u,x=o==="box"?.56:1.22;for(let p of[0,2.5,-2.5,5,-5,8]){let g=e.s+p;if(!(g<5||g>u-5))for(let v of r?[t.w/2+3,t.w/2+1.8,t.w/2+.6,t.w/2-.6]:o==="box"?[t.w/2+1.1,t.w/2+1.5]:[t.w/2+.75,t.w/2+1.2,t.w/2+2.2]){let _=c.X[a]+d*g-m*v*i,M=c.Z[a]+m*g+d*v*i,S=o==="box"?Math.atan2(d,m)+(_s(t.id,n,3)-.5)*.06:Math.atan2(m*i,-d*i);if(this.near(_,M,17))continue;let b=!0;for(let E of[-x,0,x])b&&=this.free(_,M,S,E,0,.28);if(b&&o==="box")for(let E of[.95,1.35])b&&=this.free(_,M,S,(r?0:-i)*(x+E),0,.22);else if(b)for(let E of[-1,0,1])b&&=this.free(_,M,S,E,-.95,.2);if(!b)continue;this.solid(_,M,S,0,x-.08,.17);let y=Math.floor(_s(_,M)*16),T={ty:o,x:_,z:M,y:.13,yaw:S,F:[]},D=(E,U,O,w,C,N,R,A,P)=>T.F.push({c:U,x:O,y:w,z:C,w:N,h:R,r:A,al:P});if(o==="box"){let E=_s(M,_)<.45?.05+_s(_,M,2)*.9:0;D(0,pr(y),0,1.4,.104,1.18,1.77,0,E?[pr((y+5)%16),E]:0),D(0,pr((y+7)%16),0,1.4,-.104,1.18,1.77,Math.PI,E?[pr((y+11)%16),E]:0)}else{let E=[12,13,15,8,14,10,11,9];for(let U of[0,Math.PI])for(let O=0;O<3;O++)D(0,pr(E[(y+O*3+(U?1:0))%8]),(O-1)*.82*(U?-1:1),1.52,U?-.054:.054,.76,1.14,U,0);T.dim=1}this.list.push(T);return}}}stop(e){let t=this.g,n=t.nearest(e.x,e.z,m=>m.c>=2&&m.c<=8&&m.w>=5,1);if(!n||n.h>.3||n.d>n.w.w/2+12)return;let i=n.w.n[n.k],r=n.w.n[n.k+1],o=t.X[r]-t.X[i],c=t.Z[r]-t.Z[i],a=Math.hypot(o,c)||1,l=o/a,h=c/a,f=(e.x-n.x)*-h+(e.z-n.z)*l>0?1:-1,u=Math.atan2(h*f,-l*f),d=(m,x,p)=>{let g={ty:m,x,z:p,y:.13,yaw:u,F:[],stop:e};if(m==="stop"){let v=Math.floor(_s(e.x,e.z)*16);[-1.62,1.62].forEach((_,M)=>{for(let S of[0,Math.PI])g.F.push({c:pr((v+M*5+(S?3:0))%16),x:_,y:1.36,z:S?-.644:-.456,w:1.2,h:1.8,r:S,al:0});this.solid(x,p,u,_,.5,.14)})}else ai(this.w.ground.extra,[x,p,0,0,.09]);this.list.push(g)};for(let m of[0,3,-3,6,-6,9,-9,13,-13])for(let x of[1.5,2,2.8]){let p=(n.w.w/2+x)*f,g=n.x+l*m-h*p,v=n.z+h*m+l*p,_=!this.near(g,v,7);for(let M=-2.5;M<2.6;M+=.5)for(let S of[-.55,.1,.75,1.25])_&&=this.free(g,v,u,M,S,.26);if(_)for(let M of[-2,0,2])_&&=this.free(g,v,u,M,-1.35,.2);if(_){d("stop",g,v);return}}for(let m of[0,1.5,-1.5,3,-3]){let x=(n.w.w/2+.65)*f,p=n.x+l*m-h*x,g=n.z+h*m+l*x;if(this.free(p,g,u,0,0,.35)){d("pole",p,g);return}}}facade(e){if(this.sd.set(e.i,0),e.H<e.y+7.5||e.w<5)return;let t=this.g,n=t.nearest(e.x,e.z,v=>v.c>=2&&v.c<=11&&v.c!==10,1);if(!n||n.d>32)return;let i=n.w.c===11;if(e.k%100>=(i?58:n.w.c<=4?16:n.w.c===6?9:3))return;let o=e.H-e.y-1.6,c=(e.k>>>7)%5<2,a,l;if(c?(a=Math.min(e.w-1.6,4.6,o/1.5),l=a*1.5):(a=Math.min(e.w-1.2,i?11:8,o*2),l=a/2),a<2.6)return;let h=-.45,f=e.y+1+l/2+(o-l>3?(e.k>>>4)%3*.9:0),u=e.x+Math.cos(e.yaw)*h+Math.sin(e.yaw)*.52,d=e.z-Math.sin(e.yaw)*h+Math.cos(e.yaw)*.52;if(this.list.some(v=>v.ty==="panel"&&Math.abs(v.x-u)<14&&Math.abs(v.z-d)<14&&Math.hypot(v.x-u,v.z-d)<(v.W+a)/2+.8))return;let m=e.k>>>9,x=c?pr:vM,p=c?12:8,g=i||e.k%3===0;this.list.push({ty:"panel",x:u,z:d,y:f,yaw:e.yaw,W:a,H:l,led:g,F:[{c:x(m%p),x:0,y:0,z:.486,w:a-.16,h:l-.16,r:0,al:g?[x((m+3)%p),.05+e.k%97/103]:0}]})}name(e,t){let n=this.c,i=e%2*zs,r=Math.floor(e/2)*ph;n.fillStyle="#0d4a8f",n.fillRect(i,r,zs,ph),n.fillStyle="#f2b71c",n.fillRect(i,r+ph-9,zs,9),n.fillStyle="#fff",n.textAlign="center",n.textBaseline="middle";let o=56;do n.font=`700 ${o}px "PingFang SC","Microsoft YaHei","Noto Sans SC","Noto Sans CJK SC",sans-serif`;while(n.measureText(t.zh).width>zs-40&&--o>16);if(n.fillText(t.zh,i+zs/2,r+(t.en?36:48)),t.en){let c=23;do n.font=`600 ${c}px Arial,sans-serif`;while(n.measureText(t.en).width>zs-36&&--c>10);n.fillText(t.en,i+zs/2,r+78)}}update(e,t,n){let i=this.w.ground;for(let d=0;d<(this.boot?1:60)&&this.todo.length&&(!n||!this.boot);d++)this.place(this.todo.shift());if(this.t-=e,this.t>0&&this.boot)return;this.t=.6;let r=!this.boot;this.boot=1;let o=Math.floor(t.x/80),c=Math.floor(t.z/80),a=0;for(let d=-2;d<=2;d++)for(let m=-2;m<=2;m++)for(let x of this.stops.get(o+d+"_"+(c+m))||[])!this.tried.has(x.i)&&Math.hypot(x.x-t.x,x.z-t.z)<150&&i.kindAt(x.x,x.z)>=0&&(r||a++<2)&&(this.tried.add(x.i),this.stop(x));let l=this.shops,h=Math.floor(t.x/60),f=Math.floor(t.z/60);for(let d=-4;d<=4;d++)for(let m=-4;m<=4;m++)for(let x of l.grid.get(h+d+"_"+(f+m))||[])this.sd.has(x.i)||this.facade(x);let u=this.list.filter(d=>d.stop&&Math.hypot(d.x-t.x,d.z-t.z)<170).sort((d,m)=>Math.hypot(d.x-t.x,d.z-t.z)-Math.hypot(m.x-t.x,m.z-t.z)).slice(0,fa);this.ss.forEach((d,m)=>{d&&!u.includes(d)&&(d.slot=void 0,this.ss[m]=null)});for(let d of u)if(d.slot===void 0){let m=this.ss.indexOf(null);if(m<0)break;this.ss[m]=d,d.slot=m,this.name(m,d.stop),this.nt.needsUpdate=!0}}put(e,t,n,i,r,o,c,a,l,h){this.M.makeRotationY(r).scale(this.v.set(o,c,1)).setPosition(t,n,i);let f=e.P.mat(this.M);f<0||(e.cell.array.set(a,f*4),e.alt.array.set(l?[l[0][0],l[0][1],h,l[1]]:[0,0,h,0],f*4))}draw(e,t){let{F:n,N:i,B:r}=this,o=[n.P,i.P,...Object.values(r)];o.forEach(a=>a.begin()),this.on=[];let c=[];for(let a of this.list){let l=Math.hypot(a.x-e.x,a.z-e.z);l<(a.ty==="panel"?330:150)&&c.push([l,a])}c.sort((a,l)=>a[0]-l[0]);for(let[a,l]of c){let h=Math.sin(l.yaw),f=Math.cos(l.yaw),u=r[l.ty],d;if(l.ty==="panel"?(this.M.makeRotationY(l.yaw).scale(this.v.set(l.W,l.H,1)).setPosition(l.x,l.y,l.z),d=u.mat(this.M)):d=u.add(l.x,l.y,l.z,l.yaw,1),d<0)continue;a<120&&this.on.push(l);let m=l.dim?.25:l.led?2.3:_M;for(let x of l.F)this.put(n,l.x+h*x.z+f*x.x,l.y+x.y,l.z+f*x.z-h*x.x,l.yaw+x.r,x.w,x.h,x.c,x.al,m);if(l.slot!==void 0){let x=[l.slot%2/2,Math.floor(l.slot/2)/(fa/2),.5,2/fa];if(l.ty==="stop")for(let[p,g]of[[1.032,0],[.968,Math.PI]])this.put(i,l.x+h*p,l.y+2.6,l.z+f*p,l.yaw+g,1.42,.288,x,0,.9);else for(let[p,g]of[[.019,0],[-.019,Math.PI]])this.put(i,l.x+h*p,l.y+2.52,l.z+f*p,l.yaw+g,1.28,.26,x,0,.35)}}for(let a=0;a<t.length;a+=4){let l=t[a],h=t[a+1],f=t[a+2];if(Math.hypot(l-e.x,f-e.z)>110||h>.5)continue;let d=Math.floor(l/260),m=Math.floor(f/260);if(_s(d,m,1)>.5)continue;let p=t[a+3],g=Math.sin(p),v=Math.cos(p),_=p-Math.PI/2;if(r.arm.add(l,4.05,f,_,1)<0)break;let M=Math.floor(_s(d,m,7)*8);for(let S of[1,-1])for(let b of[0,Math.PI]){let y=_+b;this.put(n,l+g*.42*S+Math.sin(y)*.006,4.05,f+v*.42*S+Math.cos(y)*.006,y,.6,1.5,yM((M+(S>0?0:3))%8),0,.22)}}o.forEach(a=>a.end());for(let a of[n,i])a.cell.needsUpdate=a.alt.needsUpdate=!0}};var m0=s=>()=>(s=s*16807%2147483647)/2147483647,mr=new Fn,jf=new ht,ma=new Ae,Qf=new G,ed=new G,gh=class{constructor(e,t,n){this.q=n,this.cache=new Map,this.at=[1e9,0],this.wind=[0,0],this.trees=[];let[i,r,o]=[[2e3,90,40],[8e3,420,100],[18e3,800,170],[26e3,1e3,240]][n];this.per=r;let c=(h,f)=>{let u=new xn(1,1,h,h).rotateX(-Math.PI/2),d=u.attributes.position;for(let m=0;m<d.count;m++){let x=d.getX(m),p=d.getZ(m);d.setY(m,f*(x*x*.75+p*p*.45+x*p*.25))}return u.computeVertexNormals(),u},a=Ue(new We({map:t,roughness:.72,side:mt,alphaTest:.42}),h=>{h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 leaf;varying vec3 vLf;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv=(uv+vec2(mod(leaf.x,2.),floor(leaf.x*.5)))*.5;vLf=leaf.yzw;`).replace("#include <begin_vertex>","float fd=1.-smoothstep(30.,42.,distance(instanceMatrix[3].xz,cameraPosition.xz));vec3 transformed=position*fd;"),h.fragmentShader=h.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
varying vec3 vLf;`).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb*=vLf*mix(1.,.62,uWet);`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(roughness,.34,uWet);").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
#if NUM_DIR_LIGHTS > 0
reflectedLight.directDiffuse+=directLight.color*diffuseColor.rgb*.22*max(0.,dot(normalize(gWP-cameraPosition),uSun));
#endif`)},"fleaf"),l=(h,f)=>{let u=new Kt(new Float32Array(f*4),4);h.setAttribute("leaf",u);let d=new _i(h,a,f);return d.frustumCulled=!1,d.receiveShadow=!0,d.layers.set(1),d.count=0,d.instanceMatrix.setUsage(Wi),u.setUsage(Wi),e.add(d),{m:d,a:u,n:f}};this.g=l(c(n>1?2:1,.55),i),this.f=l(c(2,.7),o),this.L=[...Array(o)].map(()=>({on:0,t:Math.random()*4}));for(let h=0;h<o;h++)this.tint(this.f.a.array,h,Math.random)}tint(e,t,n){let i=n()*4|0,r=.72+n()*.5;e[t*4]=i,e[t*4+1]=r*(1+n()*.12),e[t*4+2]=r*(.86+n()*.22),e[t*4+3]=r*(.7+n()*.4)}floor(e,t,n){let i=e.kindAt(t,n);return i<0||i===255||i===6?-1:i===0?.014:.143}drift(e,t,n,i){let r=t+"_"+n,o=this.cache.get(r);if(o)return o;let c=m0(1+Math.abs(Math.round(t*131+n*977))%2147483e3),a=Math.sin(Math.floor(t/70)*41.3+Math.floor(n/70)*17.7)*.5+.5,l=Math.round(this.per*(.5+.5*c()+1.6*a*a)),h=[],f=[];c();let u=Math.cos(c()*6.28)*.9,d=Math.sin(c()*6.28)*.9;for(let m=0;m<l;m++){let x=c()*6.283,p=Math.pow(c(),.7)*7*i,g=t+Math.cos(x)*p+u,v=n+Math.sin(x)*p+d,_=this.floor(e,g,v);if(_<0||_<.1&&c()<.55)continue;let M=.12+c()*.085;mr.set((c()-.5)*.34,c()*6.283,(c()-.5)*.34),ma.compose(Qf.set(g,_+.006+c()*.014,v),jf.setFromEuler(mr),ed.setScalar(M)),h.push(...ma.elements);let S=[0,0,0,0];this.tint(S,0,c),f.push(...S)}return o=[new Float32Array(h),new Float32Array(f)],this.cache.set(r,o),this.cache.size>900&&this.cache.clear(),o}lay(e,t,n,i){let{m:r,a:o,n:c}=this.g,a=[];for(let f of e.tiles.values())if(f.props&&f.raw&&e.dist(f.i,f.j,t,n)<50){for(let u=0;u<f.props.length;u+=5)if(f.props[u+2]===0){let d=Math.hypot(f.props[u]-t,f.props[u+1]-n);d<47&&a.push([d,f.props[u],f.props[u+1],f.props[u+4]])}}a.sort((f,u)=>f[0]-u[0]),this.trees=a;let l=0,h=f=>{let u=Math.min(c-l,f[1].length/4);r.instanceMatrix.array.set(f[0].subarray(0,u*16),l*16),o.array.set(f[1].subarray(0,u*4),l*4),l+=u};for(let f of i){let u="pile"+f.id,d=this.cache.get(u);if(!d){let m=m0(77+f.id),x=[],p=[];for(let g=0;g<150+this.per*.5;g++){let v=Math.sqrt(m())*.62,_=m()*6.283;mr.set((m()-.5)*1.6,m()*6.283,(m()-.5)*1.6),ma.compose(Qf.set(f.x+Math.cos(_)*v,.15+Math.max(0,.2*(1-v/.55))*(.3+.7*m()),f.z+Math.sin(_)*v),jf.setFromEuler(mr),ed.setScalar(.12+m()*.06)),x.push(...ma.elements);let M=[0,0,0,0];this.tint(M,0,m),p.push(...M)}this.cache.set(u,d=[new Float32Array(x),new Float32Array(p)])}h(d)}for(let f of a){if(l>=c)break;h(this.drift(e,f[1],f[2],f[3]))}r.count=l,r.visible=l>0,r.instanceMatrix.needsUpdate=o.needsUpdate=!0}update(e,t,n,i,r,o){let c=o.length+(o[0]?.id||0);(Math.hypot(i.x-this.at[0],i.z-this.at[1])>5||c!==this.pk||r-(this.lt||-9)>3)&&(this.at=[i.x,i.z],this.pk=c,this.lt=r,this.lay(t,i.x,i.z,o));let a=.5+.5*Math.sin(r*.31)*Math.sin(r*.13+1),l=r*.021+.8;this.wind=[Math.cos(l)*(.25+a),Math.sin(l)*(.25+a)];let h=et.uWet?.value>.5,f=this.trees.filter(p=>p[0]<34),u=Math.abs(n.v),d=this.f.m.instanceMatrix.array,m=0,x=u>2.5&&f.some(p=>Math.hypot(p[1]-n.x,p[2]-n.z)<5.5)?e*u*2.2:0;for(let p of this.L){if(!p.on){if(p.t-=e,p.t>0||!f.length)continue;if(p.i??=Math.random(),p.sp=.75+Math.random()*.55,p.ph=Math.random()*6.28,p.fr=1.6+Math.random()*1.6,p.s=.12+Math.random()*.06,p.ry=Math.random()*6.28,p.vy=0,p.vx=p.vz=0,p.on=1,p.age=0,x>0&&Math.random()<x){x-=1;let v=Math.sin(n.yaw),_=Math.cos(n.yaw),M=(Math.random()-.5)*.9;if(p.x=n.x-v*.6+_*M,p.z=n.z-_*.6-v*M,p.y=this.floor(t,p.x,p.z),p.y<0){p.on=0;continue}p.y+=.03,p.vy=1+Math.random()*.09*u+Math.random(),p.vx=v*u*.28+_*M*1.6,p.vz=_*u*.28-v*M*1.6}else{if(h&&Math.random()<.5){p.on=0,p.t=3;continue}let v=f[Math.random()*Math.min(f.length,22)|0],_=Math.random()*6.28,M=Math.sqrt(Math.random())*3.4*v[3];p.x=v[1]+Math.cos(_)*M,p.z=v[2]+Math.sin(_)*M,p.y=4.2+Math.random()*4}}if(p.age+=e,p.on===1){this.floorAt(t,p),p.vy+=(-(h?1.9:1)*p.sp-p.vy)*Math.min(1,e*2.4),p.ph+=e*p.fr*2.1;let v=Math.cos(p.ph)*.75;if(p.vx+=(this.wind[0]+v*Math.cos(p.ry)-p.vx)*Math.min(1,e*1.8),p.vz+=(this.wind[1]+v*Math.sin(p.ry)-p.vz)*Math.min(1,e*1.8),p.x+=p.vx*e,p.z+=p.vz*e,p.y+=p.vy*e,p.ry+=e*(.5+p.sp*Math.sin(p.ph*.5)),p.y<=p.fl+.02&&p.vy<0){if(p.fl<0){p.on=0,p.t=Math.random();continue}p.y=p.fl+.012,p.on=2,p.rest=5+Math.random()*9}mr.set(Math.sin(p.ph)*.95,p.ry,Math.cos(p.ph*.83)*.7)}else{let v=p.x-n.x,_=p.z-n.z;if(u>2.5&&v*v+_*_<1.1&&(p.on=1,p.vy=1+Math.random()*1.2,p.vx=Math.sin(n.yaw)*u*.3,p.vz=Math.cos(n.yaw)*u*.3),p.rest-=e,p.rest<0){p.on=0,p.t=Math.random()*(h?4:1.5);continue}mr.set(.06,p.ry,.05)}let g=p.s*Math.min(1,p.age*4)*(p.on===2?Fe(p.rest*1.5,0,1):1);ma.compose(Qf.set(p.x,p.y,p.z),jf.setFromEuler(mr),ed.setScalar(g)),ma.toArray(d,m++*16)}this.f.m.count=m,this.f.m.visible=m>0,this.f.m.instanceMatrix.needsUpdate=!0}floorAt(e,t){(t.y<1.2||t.fl===void 0)&&(t.fl=this.floor(e,t.x,t.z))}};var Ms=48,xh=class{constructor(e,t,n,i){this.w=t,this.scene=e,this.cells=new Map,this.busy=0,[this.r0,this.r1]=[[26,80],[44,130],[62,190],[84,260]][i],this.max=i>1?3:2,this.mat=Ue(new We({roughness:.8,side:mt}),r=>{r.uniforms.tWC={value:n},r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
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
          diffuseColor.rgb=c; }`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(dR,dR*.7,uWet*step(.3,dR));").replace("#include <metalnessmap_fragment>","float metalnessFactor=dM;")},"relief"),this.dm=new Ds({side:mt}),this.dm.onBeforeCompile=r=>{r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 col;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{float k=floor(col.a*255.+.5);if(k==2.||k==7.||k==8.)transformed=vec3(0.,-90.,0.);}`)},this.dm.customProgramCacheKey=()=>"reliefd"}got({cell:[e,t],lod:n,r:i}){this.busy--;let r=e+"_"+t,o=this.cells.get(r);if(!o||o.want!==n){o&&(o.ask=-1);return}if(o.m&&(this.scene.remove(o.m),o.m.geometry.dispose(),o.m=null),o.have=n,o.ask=-1,!i)return;let c=new rt;c.setAttribute("position",new Ve(i.p,3)),c.setAttribute("normal",new Ve(i.n,4,!0)),c.setAttribute("col",new Ve(i.c,4,!0)),c.setAttribute("uv",new Ve(i.u,2)),c.setIndex(new Ve(i.i,1)),c.computeBoundingSphere();let a=o.m=new tt(c,this.mat);a.castShadow=a.receiveShadow=!0,a.customDepthMaterial=this.dm,a.matrixAutoUpdate=!1,a.layers.set(1),n===0&&a.layers.enable(0);let l=i.i.length;a.onBeforeShadow=(h,f,u,d)=>{d.right>100&&c.setDrawRange(0,0)},a.onAfterShadow=()=>c.setDrawRange(0,l),this.scene.add(a)}update(e,t){if(this.busy>=this.max)return;let n=Math.ceil(this.r1/Ms),i=Math.floor(e/Ms),r=Math.floor(t/Ms),o=[];if(!(this.key===i+"_"+r+"_"+Math.round(e/8)+"_"+Math.round(t/8)&&!this.pend)){this.key=i+"_"+r+"_"+Math.round(e/8)+"_"+Math.round(t/8),this.pend=!1;for(let c=i-n;c<=i+n;c++)for(let a=r-n;a<=r+n;a++){let l=Math.hypot(Math.max(c*Ms-e,0,e-(c+1)*Ms),Math.max(a*Ms-t,0,t-(a+1)*Ms));if(l>this.r1)continue;let h=c+"_"+a,f=this.cells.get(h),u=l<this.r0||f&&f.want===0&&l<this.r0+18?0:1;f||this.cells.set(h,f={i:c,j:a,have:-1,ask:-1}),f.want=u,f.have!==u&&f.ask!==u&&o.push([l,f])}for(let[c,a]of this.cells)Math.hypot((a.i+.5)*Ms-e,(a.j+.5)*Ms-t)>this.r1+90&&(a.m&&(this.scene.remove(a.m),a.m.geometry.dispose()),this.cells.delete(c));o.sort((c,a)=>c[0]-a[0]);for(let[,c]of o){if(this.busy>=this.max){this.pend=!0;break}this.busy++,c.ask=c.want,this.w.postMessage({cell:[c.i,c.j],lod:c.want})}}}get idle(){return!this.busy&&!this.pend}};var td='"PingFang SC","Microsoft YaHei","Noto Sans SC","Noto Sans CJK SC","Heiti SC",sans-serif',nd='"Songti SC",SimSun,"Noto Serif SC","Noto Serif CJK SC",serif',vh=100,id=512,gr=80,g0=48,Zn=128,Hn=480,x0=2048,yh=25*gr,Po=yh+3*Hn,sd=[[["#9c1a16","#ffe9b8"],["#b3261c","#ffffff"],["#1f1a17","#f2c14e"],["#5c1712","#ffd98a"],["#c8621a","#fff6e4"]],[["#1d3b2f","#f5ead2"],["#f1ece1","#3a2418"],["#26211e","#f4efe6"],["#5a3a24","#f6e2b8"]],[["#15131f","#ff6ab4"],["#0f1522","#7fd0ff"],["#1a1210","#ffb347"],["#20102a","#d59bff"]],[["#22262b","#f0d9a0"],["#f0eee9","#5b4320"],["#3b1d1d","#f3d8a2"]],[["#143c78","#ffffff"],["#a3161c","#ffffff"],["#0d5a50","#ffffff"]],[["#f2f1ee","#1c1c1c"],["#1b4f8a","#ffffff"],["#17674a","#ffffff"],["#b8860f","#ffffff"],["#2a2a2c","#ffffff"],["#a8283a","#ffffff"]],[["#e9e7e1","#26364a"],["#24384f","#ffffff"],["#6a6d70","#ffffff"]]],MM=s=>{let e=7;for(let t of s)e=e*31+t.codePointAt(0)|0;return(e^e>>>13)>>>0},v0=[["#3a0610","#ff4a5e","#ffe2d8"],["#050f33","#3f8bff","#e4f0ff"],["#2c0733","#ff58d0","#ffe4f8"],["#062a22","#2ff0b0","#e6fff4"],["#331903","#ffb02e","#fff2cf"],["#5c0a0a","#ffd24a","#fff0c0"]],Io=class{constructor(e,t,n){this.d=t,this.cv=document.createElement("canvas"),this.cv.width=x0,this.cv.height=Po,this.c=this.cv.getContext("2d"),this.tex=new Mi(this.cv),this.tex.colorSpace=Mt,this.tex.anisotropy=8,this.tex.flipY=!1,this.tex.minFilter=ln;let i=(r,o,c,a,l,h)=>{let f=new qt(r,o,c).translate(0,0,a),u=f.attributes.normal,d=f.attributes.uv;for(let g=0;g<d.count;g++)l(u,g)||d.setXY(g,.5,.985);let m=Ue(new We({map:this.tex,roughness:.42}),g=>{g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 cell;varying float vG;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv=cell.xy+vec2(uv.x*.996+.002,1.-uv.y)*`+h+";vG=cell.z;"),g.fragmentShader=g.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
varying float vG;`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*uNight*vG;")},"shop"+h),x=new Kt(new Float32Array(vh*4),4);f.setAttribute("cell",x);let p=new $t(e,[[f,m]],vh,!0);return p.ms[0].layers.enable(0),p.ms[0].userData.near=1,{P:p,cell:x}};this.F=i(1,.84,.13,.075,(r,o)=>r.getZ(o)>.5,`vec2(${1/4},${gr/Po})`),this.U=i(.16,1,.78,.66,(r,o)=>Math.abs(r.getX(o))>.5,`vec2(${Zn/x0},${Hn/Po})`),this.grid=new Map,this.sf=Array(vh).fill(null),this.su=Array(g0).fill(null),this.t=0,t.shops.forEach((r,o)=>{let c={i:o,x:r[0],z:r[1],yaw:r[2],w:r[3],y:r[4],cat:r[5],zh:r[6],en:r[7],H:r[8],k:MM(r[6])},a=[...c.zh].length;c.up=a>=2&&a<=6&&c.H>8&&/[\u3400-\u9fff]/.test(c.zh)&&(c.cat<4?c.k%100<62:c.k%100<22);let l=Math.floor(c.x/60)+"_"+Math.floor(c.z/60),h=this.grid.get(l);h||this.grid.set(l,h=[]),h.push(c)}),this.ag=new Map,this.by=t.streets.map(()=>[]),t.addr.forEach(r=>{let o={x:r[0],z:r[1],s:r[2],n:r[3],v:parseInt(r[3])};this.by[o.s].push(o);let c=Math.floor(o.x/60)+"_"+Math.floor(o.z/60),a=this.ag.get(c);a||this.ag.set(c,a=[]),a.push(o)}),this.si=new Map(t.streets.map((r,o)=>[r,o]))}static load(){return Ki("data/places.json")}fascia(e,t){let n=this.c,i=e%4*id,r=Math.floor(e/4)*gr,[o,c]=sd[t.cat][t.k%sd[t.cat].length],a=Math.max(150,t.w/.84*gr);n.save(),n.beginPath(),n.rect(i,r,id,gr),n.clip(),n.translate(i,r),n.scale(id/a,1),n.fillStyle=o,n.fillRect(0,0,a,gr),n.fillStyle=c,n.textBaseline="middle";let l=t.k%5===0?nd:td,h=t.zh,f=t.en,u=50;n.font=`700 ${u}px ${l}`;let d=a-26,m=f&&n.measureText(h).width>d*.62,x=n.measureText(h).width;if(m||!f){u=m?38:50;do n.font=`700 ${u}px ${l}`,x=n.measureText(h).width;while(x>d&&--u>12);if(n.textAlign="center",n.fillText(h,a/2,m?30:42),m){let p=19;do n.font=`600 ${p}px Arial,sans-serif`;while(n.measureText(f).width>d&&--p>8);n.fillText(f,a/2,63)}}else{let p=27;do n.font=`600 ${p}px Arial,sans-serif`;while(n.measureText(f).width>d-x-22&&--p>9);let g=n.measureText(f).width,v=(a-x-g-20)/2;n.textAlign="left",n.fillText(f,v+x+20,46),n.font=`700 ${u}px ${l}`,n.fillText(h,v,42)}n.restore()}upright(e,t){let n=this.c,i=e%16*Zn,r=yh+Math.floor(e/16)*Hn,o=sd[t.cat],[c,a]=o[(t.k>>>3)%o.length],l=[...t.zh],h=(Hn-44)/l.length,f=Math.min(92,h*.92);n.save(),n.beginPath(),n.rect(i,r,Zn,Hn),n.clip(),n.fillStyle=c,n.fillRect(i,r,Zn,Hn),n.strokeStyle=n.fillStyle=a,n.lineWidth=5,n.beginPath(),n.roundRect(i+8,r+8,Zn-16,Hn-16,12),n.stroke(),n.textAlign="center",n.textBaseline="middle",n.font=`700 ${f}px ${t.k%5===0?nd:td}`,l.forEach((u,d)=>n.fillText(u,i+Zn/2,r+24+h*(d+.5))),n.restore()}mall(e){if(e.mall===void 0){let t=this.g?.nearest(e.x,e.z,i=>i.c===11&&i.w>7,0),n=[...e.zh].length;e.mall=!!t&&t.d<26&&n>=2&&n<=8&&e.H>11&&/[\u3400-\u9fff]/.test(e.zh),e.mall&&(e.up=!0,e.len=Math.min(e.H-e.y-2,1.12*n+1.9),e.len<4&&(e.mall=!1))}return e.mall}neon(e,t){let n=this.c,i=e%16*Zn,r=yh+Math.floor(e/16)*Hn,[o,c,a]=v0[(t.k>>>5)%v0.length],l=[...t.zh],h=t.len/Hn/(1.42/Zn),f=78/h;n.save(),n.beginPath(),n.rect(i,r,Zn,Hn),n.clip(),n.fillStyle=o,n.fillRect(i,r,Zn,Hn),n.shadowColor=c,n.shadowBlur=9,n.strokeStyle=c;for(let[m,x]of[[7,4],[15,2.5]])n.lineWidth=x,n.beginPath(),n.roundRect(i+m,r+m,Zn-2*m,Hn-2*m,14),n.stroke();n.save(),n.translate(i+Zn/2,r+14+f/2),n.scale(1,1/h);for(let[m,x]of[[29,4],[20,2.5]])n.lineWidth=x,n.beginPath(),n.arc(0,0,m,0,7),n.stroke();n.fillStyle=a,n.beginPath();for(let m=0;m<10;m++){let x=m*Math.PI/5-Math.PI/2,p=m%2?6:14;n.lineTo(Math.cos(x)*p,Math.sin(x)*p)}n.fill(),n.restore();let u=(Hn-30-f)/l.length,d=Math.min(88,u*h*.9);n.fillStyle=a,n.shadowBlur=12,n.textAlign="center",n.textBaseline="middle",n.font=`700 ${d}px ${t.k%3===0?nd:td}`,l.forEach((m,x)=>{n.save(),n.translate(i+Zn/2,r+14+f+u*(x+.5)),n.scale(1,1/h),n.fillText(m,0,0),n.restore()}),n.restore()}update(e,t){if(this.t-=e,this.t>0)return;this.t=.5;let n=[],i=Math.floor(t.x/60),r=Math.floor(t.z/60);for(let u=-3;u<=3;u++)for(let d=-3;d<=3;d++){let m=this.grid.get(i+u+"_"+(r+d));if(m)for(let x of m){let p=Math.hypot(x.x-t.x,x.z-t.z);p<175&&n.push([p,x])}}n.sort((u,d)=>u[0]-d[0]);let o=!1,c=n.slice(0,vh).map(u=>u[1]),a=n.filter(u=>(this.mall(u[1]),u[1].up)).slice(0,g0).map(u=>u[1]);for(let[u,d,m]of[[this.sf,c,"fascia"],[this.su,a,"upright"]]){let x=new Set(d);u.forEach((v,_)=>{v&&!x.has(v)&&(u[_]=null)});let p=new Set(u),g=0;for(let v of d)if(!p.has(v)){let _=u.indexOf(null);if(_<0||(u[_]=v,this[m==="upright"&&v.mall?"neon":m](_,v),o=!0,++g>40))break}}if(!o)return;this.tex.needsUpdate=!0;let l=new Ae,h=new ht,f=new G(0,1,0);this.F.P.begin(),this.sf.forEach((u,d)=>{if(!u)return;l.compose(new G(u.x,u.y,u.z),h.setFromAxisAngle(f,u.yaw),new G(u.w,1,1));let m=this.F.P.mat(l);this.F.cell.array.set([d%4/4,Math.floor(d/4)*gr/Po,1.3+(u.cat===2?1.6:u.k%7*.22),0],m*4)}),this.F.P.end(),this.F.cell.needsUpdate=!0,this.U.P.begin(),this.su.forEach((u,d)=>{if(!u)return;let m=u.mall,x=m?u.len:[...u.zh].length*.62+.35,p=u.w*.5-.1;l.compose(new G(u.x+Math.cos(u.yaw)*p,u.y+(m?1.2:.75)+x/2,u.z-Math.sin(u.yaw)*p),h.setFromAxisAngle(f,u.yaw),new G(m?1.7:1,x,m?1.82:1));let g=this.U.P.mat(l);this.U.cell.array.set([d%16/16,(yh+Math.floor(d/16)*Hn)/Po,m?4.2:u.cat<4?3.1:1.8,0],g*4)}),this.U.P.end(),this.U.cell.needsUpdate=!0}here(e,t,n){let i=Math.floor(e/60),r=Math.floor(t/60),o=this.si.get(n),c=null,a=48,l=null,h=17;for(let f=-1;f<=1;f++)for(let u=-1;u<=1;u++){let d=i+f+"_"+(r+u);for(let m of this.ag.get(d)||[])if(m.s===o){let x=Math.hypot(m.x-e,m.z-t);x<a&&(a=x,c=m)}for(let m of this.grid.get(d)||[]){let x=Math.hypot(m.x-e,m.z-t);x<h&&(h=x,l=m)}}return{num:c?.n,shop:l}}ends(e,t,n,i,r){let o=this.by[this.si.get(e)]||[],c=null,a=null,l=190,h=190;for(let f of o){let u=(f.x-t)*i+(f.z-n)*r,d=Math.hypot(f.x-t,f.z-n);u>4&&d<l&&(l=d,c=f),u<-4&&d<h&&(h=d,a=f)}return[a?.n,c?.n]}};var rd='"PingFang SC","Microsoft YaHei","Noto Sans SC","Noto Sans CJK SC","Source Han Sans SC","Heiti SC",sans-serif',_h='Arial,"Helvetica Neue",Helvetica,sans-serif',oi=4,En=512,li=154,ks=288,y0=20,_0=12,bM=2048,Lo=5*li+3*ks;function M0(s){let e=s.trim(),t=e.match(/^(Middle|East|West|South|North|Central)\s+(.*)$/i),n=t?{middle:"M",central:"M",east:"E",west:"W",south:"S",north:"N"}[t[1].toLowerCase()]:"";t&&(e=t[2]);let i=e.match(/\s+No\.?\s*(\d)\s+(?=Road)/i);return i&&(e=e.replace(i[0]," "),n+=i[1]),e=e.replace(/\bRoad\b/i,"Rd.").replace(/\bAvenue\b/i,"Ave.").replace(/\bStreet\b/i,"St.").replace(/\bLane\b/i,"Ln.").replace(/\s+/g," "),n?`${e}(${n})`:e}var b0={N:"\u5317",S:"\u5357",E:"\u4E1C",W:"\u897F"},Mh=class{constructor(e,t,n,i){Object.assign(this,{g:t,ground:n,shops:i}),this.cv=document.createElement("canvas"),this.cv.width=bM,this.cv.height=Lo,this.c=this.cv.getContext("2d"),this.tex=new Mi(this.cv),this.tex.colorSpace=Mt,this.tex.anisotropy=16,this.tex.flipY=!1,this.tex.generateMipmaps=!0,this.tex.minFilter=ln,this.face=Ue(new We({map:this.tex,roughness:.42,metalness:0}),l=>{l.fragmentShader=l.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*uNight*.85;")},"rsf"),this.metal=Ue(new We({color:10132896,roughness:.42,metalness:.75}),null,"rsm"),this.back=Ue(new We({color:9409430,roughness:.5,metalness:.5}),null,"rsb");let r=It([new $e(.045,.05,2.34,16).translate(0,1.17,0),new $e(.115,.05,.15,20).translate(0,2.405,0),new $e(.12,.12,.02,20).translate(0,2.49,0),new $e(.085,.1,.05,16).translate(0,.025,0)]);this.plates=[...Array(y0)].map((l,h)=>{let f=new Vt,u=1.5,d=.45,m=d/2,x=new Vt,p=h%oi/oi,g=Math.floor(h/oi)*li/Lo,v=1/oi,_=li/Lo,M=S=>{let b=new xn(u,d),y=b.attributes.uv;for(let T=0;T<4;T++)y.setXY(T,p+(y.getX(T)*.992+.004)*v,g+(1-y.getY(T))*_);return b.translate(0,0,.0222),S&&b.rotateY(Math.PI),b.translate(0,m,0),b};return x.position.y=2.5,f.fc=x,x.add(new tt(M(0),this.face),new tt(M(1),this.face),new tt(new qt(u+.012,d+.012,.042).translate(0,m,0),this.back)),f.post=new tt(r,this.metal),f.add(x,f.post),this.reg(e,f)});let o=It([new $e(.11,.15,6.9,16).translate(0,3.45,0),new $e(.055,.085,6.2,12).rotateZ(-Math.PI/2).translate(-3.05,6.45,0),new $e(.045,.06,6,12).rotateZ(-Math.PI/2).translate(-2.95,5.45,0),new $e(.24,.26,.06,16).translate(0,.03,0)]);this.boards=[...Array(_0)].map((l,h)=>{let f=new Vt,u=3.75,d=u*ks/En,m=h%oi/oi,x=(5*li+Math.floor(h/oi)*ks)/Lo,p=new xn(u,d),g=p.attributes.uv;for(let v=0;v<4;v++)g.setXY(v,m+(g.getX(v)*.992+.004)/oi,x+(1-g.getY(v))*ks/Lo);return p.translate(-4.15,5.95,.13),f.add(new tt(p,this.face),new tt(new qt(u+.03,d+.03,.05).translate(-4.15,5.95,.1),this.back),new tt(o,this.metal)),this.reg(e,f)}),this.placed=new Map,this.done=new Set,this.items=[],this.slot={p:Array(y0).fill(null),b:Array(_0).fill(null)},this.t=0,this.cell=new Map;let c=t.X,a=t.Z;t.adj.forEach((l,h)=>{if(l.length<2||t.H[h]>.3)return;let f=new Set,u=[];for(let[x,p]of l){let g=t.ways[x];g.c<2||g.c>11||g.c===10||(t.names[g.nm][0]&&f.add(g.nm),u.push([g,p]))}if(f.size<2)return;let d=Math.floor(c[h]/100)+"_"+Math.floor(a[h]/100),m=this.cell.get(d);m||this.cell.set(d,m=[]),m.push([h,u])})}reg(e,t){return t.traverse(n=>{n.layers.set(1),n.isMesh&&(n.castShadow=!0,n.receiveShadow=!0,n.material===this.face&&n.layers.enable(0))}),t.visible=!1,e.add(t),t}spot(e,t){let n=this.ground.kindAt(e,t);return n===1||n===3||n===4||n===2}near(e,t,n,i,r){return this.items.some(o=>o.ty===r&&o.nm===e&&Math.hypot(o.x-t,o.z-n)<i)}plan(e,t){let n=this.g,i=n.X,r=n.Z,o=i[e],c=r[e],a=t.map(([x,p])=>[x,p]),l=Math.max(...t.map(([x])=>x.w)),h=[];for(let[x,p]of a)for(let g of[1,-1]){let v=p+g;if(v<0||v>=x.n.length)continue;let _=v,M=Math.hypot(i[x.n[v]]-o,r[x.n[v]]-c);for(;M<14&&_+g>=0&&_+g<x.n.length;)M+=Math.hypot(i[x.n[_+g]]-i[x.n[_]],r[x.n[_+g]]-r[x.n[_]]),_+=g;let S=i[x.n[_]]-o,b=r[x.n[_]]-c,y=Math.hypot(S,b)||1;y<5||h.push({w:x,k:p,s:g,dx:S/y,dz:b/y,yaw:Math.atan2(S,b)})}let f=x=>{for(let p of[l/2+3,l/2+6,l/2+10])for(let g of[1,-1])for(let v of[1,1.9,2.8]){let _=g*(x.w.w/2+v),M=o+x.dx*p-x.dz*_,S=c+x.dz*p+x.dx*_;if(this.spot(M,S)&&this.spot(M+.3,S)&&this.spot(M,S+.3))return[M,S]}return null},u=x=>x.c<=6?"B":"C",d=h.find(x=>x.w.c<=5&&n.names[x.w.nm][0]),m=d&&h.find(x=>x.w.c<=5&&x.w.nm!==d.w.nm&&n.names[x.w.nm][0]&&Math.abs(Math.sin(x.yaw-d.yaw))>.5);if(m&&!this.items.some(x=>x.sz==="A"&&Math.hypot(x.x-o,x.z-c)<40)){let x=f(d);x&&(this.push({ty:"p",sz:"A",nm:d.w.nm,x:x[0],z:x[1],yaw:d.yaw+Math.PI/2,up:0}),this.push({ty:"p",sz:"A",nm:m.w.nm,x:x[0],z:x[1],yaw:m.yaw+Math.PI/2,up:1}))}for(let x of h){let p=x.w.nm;if(!n.names[p][0]||this.near(p,o,c,34,"p"))continue;let g=f(x);g&&this.push({ty:"p",sz:u(x.w),nm:p,x:g[0],z:g[1],yaw:x.yaw+Math.PI/2})}for(let x of h){if(x.w.c>6||x.w.w<7||x.w.one&&x.s>0)continue;let p=ft(x.yaw+Math.PI);if(this.items.some(T=>T.ty==="b"&&Math.hypot(T.x-o,T.z-c)<75&&Math.abs(ft(T.hd-p))<.8))continue;let g=(T,D)=>{let E=null;for(let U of h){if(U===x||U.w.one&&U.s<0)continue;let O=ft(U.yaw-p);O>T&&O<D&&n.names[U.w.nm][0]&&(!E||U.w.c<E.w.c)&&(E=U)}return E&&E.w.nm},v=g(-.6,.6),_=g(.6,2.5),M=g(-2.5,-.6);if(_===null&&M===null||!(_??M??0)||[_,M].every(T=>T===null||T===x.w.nm))continue;let S=42,b=-Math.cos(p),y=Math.sin(p);e:for(let T of[S,34,52,26])for(let D of[1,1.8,2.6]){let E=n.nearest(o+x.dx*T,c+x.dz*T,C=>C===x.w||C.nm===x.w.nm,1);if(!E||E.d>7)continue;let U=E.w.w/2+D,O=E.x+b*U,w=E.z+y*U;if(this.spot(O,w)){this.push({ty:"b",nm:x.w.nm,x:O,z:w,hd:p,yaw:p+Math.PI,f:v??x.w.nm,l:_,r:M,ends:v===null});break e}}}}axis(e){if(!this.ax){this.ax=new Map;let t=this.g,n=new Map;for(let i of t.ways){if(!t.names[i.nm][0])continue;let r=n.get(i.nm)||[0,0];for(let o=1;o<i.n.length;o++)r[0]+=Math.abs(t.X[i.n[o]]-t.X[i.n[o-1]]),r[1]+=Math.abs(t.Z[i.n[o]]-t.Z[i.n[o-1]]);n.set(i.nm,r)}for(let[i,r]of n)this.ax.set(i,r[0]/(r[0]+r[1]+.01))}return this.ax.get(e)??.5}drawPlate(e,t){let n=this.c,i=e%oi*En,r=Math.floor(e/oi)*li,[o,c]=this.g.names[t.nm],a=li*.635;n.save(),n.beginPath(),n.rect(i,r,En,li),n.clip();let l=t.sz==="A"?.8:1,h=(T,D,E,U)=>{n.save(),n.translate(D,E),n.scale(l,1),U?n.fillText(T,0,0,U):n.fillText(T,0,0),n.restore()};n.fillStyle="#eef0f0",n.fillRect(i,r,En,li),n.fillStyle="#1766b4",n.fillRect(i+5,r+5,En-10,a-5);let f=Math.cos(t.yaw),u=-Math.sin(t.yaw),d=this.axis(t.nm),m=Math.abs(d-.5)<.1?Math.abs(u)>Math.abs(f):d<.5,x=m?u<0?"N":"S":f>0?"E":"W",p={N:"S",S:"N",E:"W",W:"E"}[x];n.textAlign="center",n.textBaseline="middle",n.fillStyle="#fff";let g=this.shops.ends(o,t.x,t.z,f,u),v=g[0]||g[1];n.font=`600 ${v?33:38}px ${rd}`;let _=v?.34:.53;h(b0[p],i+40,r+a*_),h(b0[x],i+En-40,r+a*_),n.font=`600 25px ${_h}`,g[0]&&h(g[0],i+40,r+a*.74,66),g[1]&&h(g[1],i+En-40,r+a*.74,66);let M=o.length,S=Math.min(84,372/M*.97);n.font=`600 ${S}px ${rd}`;let b=Math.min(S*1.12,384/M);[...o].forEach((T,D)=>h(T,i+En/2+(D-(M-1)/2)*b,r+a*.54)),n.fillStyle="#17191b",n.font=`500 31px ${_h}`,h(p,i+38,r+a+(li-a)*.5),h(x,i+En-38,r+a+(li-a)*.5);let y=M0(c||"");S=31;do n.font=`500 ${S}px ${_h}`;while(n.measureText(y).width>372&&--S>14);h(y,i+En/2,r+a+(li-a)*.5),n.restore()}drawBoard(e,t){let n=this.c,i=e%oi*En,r=5*li+Math.floor(e/oi)*ks,o=this.g.names;n.save(),n.beginPath(),n.rect(i,r,En,ks),n.clip(),n.fillStyle="#1b5fb0",n.fillRect(i,r,En,ks),n.strokeStyle="#fff",n.lineWidth=5,n.beginPath(),n.roundRect(i+9,r+9,En-18,ks-18,16),n.stroke(),n.fillStyle=n.strokeStyle="#fff",n.textAlign="center",n.textBaseline="middle";let c=i+En/2,a=r+196,l=(f,u,d,m,x)=>{let[p,g]=o[f],v=x;do n.font=`600 ${v}px ${rd}`;while(n.measureText(p).width>m&&--v>14);n.fillText(p,u,d);let _=M0(g||"").toUpperCase(),M=Math.round(v*.52);do n.font=`600 ${M}px ${_h}`;while(n.measureText(_).width>m&&--M>9);n.fillText(_,u,d+v*.5+M*.72)},h=(f,u,d)=>{n.save(),n.translate(u,d),n.rotate(f),n.beginPath(),n.moveTo(0,-25),n.lineTo(20,3),n.lineTo(7,0),n.lineTo(7,10),n.lineTo(-7,10),n.lineTo(-7,0),n.lineTo(-20,3),n.closePath(),n.fill(),n.restore()};n.fillRect(c-7,a-(t.ends?0:62),14,(t.ends?0:62)+72),t.l!==null&&(n.fillRect(c-46,a-7,46,14),h(-Math.PI/2,c-52,a),l(t.l,i+116,a-12,178,42)),t.r!==null&&(n.fillRect(c,a-7,46,14),h(Math.PI/2,c+52,a),l(t.r,i+En-116,a-12,178,42)),t.ends||(h(0,c,a-66),l(t.f,c,r+48,420,50)),n.restore()}update(e,t){if(this.t-=e,this.t>0)return;this.t=.4;let n=Math.floor(t.x/100),i=Math.floor(t.z/100),r=14;for(let c=0;c<=2&&r;c++)for(let a=-c;a<=c&&r;a++)for(let l=-c;l<=c&&r;l++){if(Math.max(Math.abs(a),Math.abs(l))!==c)continue;let h=this.cell.get(n+a+"_"+(i+l));if(h)for(let[f,u]of h)this.done.has(f)||!r||this.ground.kindAt(this.g.X[f],this.g.Z[f])<0||(this.done.add(f),r--,this.plan(f,u))}let o=!1;for(let[c,a,l]of[["p",this.plates,130],["b",this.boards,190]]){let h=this.items.filter(u=>u.ty===c).map(u=>[Math.hypot(u.x-t.x,u.z-t.z),u]).filter(u=>u[0]<l).sort((u,d)=>u[0]-d[0]).slice(0,a.length).map(u=>u[1]),f=this.slot[c];f.forEach((u,d)=>{u&&!h.includes(u)&&(f[d]=null,a[d].visible=!1)});for(let u of h){if(f.includes(u))continue;let d=f.indexOf(null);if(d<0)break;f[d]=u;let m=a[d];if(m.position.set(u.x,.13,u.z),m.rotation.y=u.yaw,m.visible=!0,c==="p"){let x={A:[1,.8],B:[1,1],C:[.8,.8]}[u.sz];m.fc.scale.set(x[0],x[1],1),m.fc.position.y=2.5+(u.up?.385:0),m.post.visible=!u.up}c==="p"?this.drawPlate(d,u):this.drawBoard(d,u),o=!0}}o&&(this.tex.needsUpdate=!0)}clear(e,t){for(let n of this.boardsNear||[]){let i=e-n.x,r=t-n.z,o=i*Math.sin(n.yaw)+r*Math.cos(n.yaw),c=i*Math.cos(n.yaw)-r*Math.sin(n.yaw);if(o>-4&&o<30&&c>-11&&c<4)return!0}return!1}push(e){e.ty==="b"&&(this.boardsNear||=[]).push(e),this.items.push(e),this.onAdd?.(e)}};var bh=class{constructor(){this.vol=.8}start(){if(this.c){this.c.resume();return}let e=this.c=new(window.AudioContext||window.webkitAudioContext);this.out=e.createGain(),this.out.gain.value=this.vol;let t=e.createDynamicsCompressor();this.out.connect(t).connect(e.destination);let n=e.sampleRate*4,i=e.createBuffer(2,n,e.sampleRate);for(let o=0;o<2;o++){let c=i.getChannelData(o),a=0;for(let l=0;l<n;l++){let h=Math.random()*2-1;a=a*.985+h*.06,c[l]=h*.35+a}for(let l=0;l<4e3;l++)c[l]=c[l]*l/4e3+c[n-4e3+l]*(1-l/4e3)}this.nb=i;let r=(o,c,a)=>{let l=e.createBufferSource();l.buffer=i,l.loop=!0,l.loopEnd=3.9;let h=e.createBiquadFilter();h.type=o,h.frequency.value=c,h.Q.value=a;let f=e.createGain();return f.gain.value=0,l.connect(h).connect(f).connect(this.out),l.start(0,Math.random()*3),{b:h,g:f.gain}};this.wind=r("bandpass",420,.5),this.tyre=r("bandpass",900,.7),this.city=r("lowpass",210,.3),this.wet=r("highpass",3200,.4),this.rain=r("bandpass",5200,.3),this.car=r("bandpass",320,.5),this.tk=0,this.chirp=3;{let o=e.createGain(),c=e.createBiquadFilter();o.gain.value=0,c.type="lowpass",c.frequency.value=1500,this.motor={g:o.gain,o:[["triangle",1],["sawtooth",2.01],["sine",5.98]].map(([a,l],h)=>{let f=e.createOscillator(),u=e.createGain();return f.type=a,u.gain.value=[.6,.1,.22][h],f.connect(u).connect(c),f.start(),[f,l]})},c.connect(o).connect(this.out)}}click(e,t,n,i="square",r=0,o){let c=this.c,a=c.createOscillator(),l=c.createGain(),h=c.currentTime;a.type=i,a.frequency.setValueAtTime(e,h),o&&a.frequency.exponentialRampToValueAtTime(o,h+t),l.gain.setValueAtTime(n,h),l.gain.exponentialRampToValueAtTime(1e-4,h+t);let f=c.createStereoPanner();f.pan.value=r,a.connect(l).connect(f).connect(this.out),a.start(),a.stop(h+t)}thud(e,t=160){if(!this.c)return;let n=this.c,i=n.createBufferSource(),r=n.createBiquadFilter(),o=n.createGain(),c=n.currentTime;i.buffer=this.nb,r.type="lowpass",r.frequency.value=t*3,o.gain.setValueAtTime(e,c),o.gain.exponentialRampToValueAtTime(.001,c+.22),i.connect(r).connect(o).connect(this.out),i.start(0,Math.random()*3,.25),this.click(t,.14,e*.5,"sine",0,45)}horn(){if(this.c)for(let e of[415,523])this.click(e,.34,.075,"square"),this.click(e*2,.3,.03,"sawtooth")}bell(){if(this.c)for(let[e,t]of[[0,1],[.16,.8]])setTimeout(()=>{for(let[n,i]of[[2350,.1],[3920,.05],[5610,.03]])this.click(n,.9,i*t,"sine")},e*1e3)}pass(e,t){if(this.c)if(e==="bike")for(let n of[0,.15])setTimeout(()=>{for(let[i,r]of[[2050,.06],[3420,.03]])this.click(i,.7,r*t,"sine",-.3)},n*1e3);else for(let n of[0,.2])setTimeout(()=>this.click(470,.13,.05*t,"square",-.3),n*1e3)}ev(e,t=1){e==="kerb"&&this.thud(.3,130),e==="land"&&this.thud(Fe(t*.09,.1,.6),95),e==="bump"&&this.thud(Fe(t*.1,.1,.6),140),e==="crash"&&(this.thud(.9,80),setTimeout(()=>this.thud(.5,220),130)),e==="hop"&&this.thud(.12,260),e==="gate"&&(this.click(880,.35,.09,"sine"),setTimeout(()=>this.click(1320,.5,.09,"sine"),90)),e==="done"&&[660,880,1100,1320].forEach((n,i)=>setTimeout(()=>this.click(n,.8,.09,"sine"),i*130))}update(e,t){if(!this.c)return;let n=Math.abs(t.v),i=(o,c)=>o.setTargetAtTime(c,this.c.currentTime,.08),r=t.live?1:0;i(this.wind.g,r*Fe((n-3)/16,0,1)**1.6*.55),this.wind.b.frequency.value=300+n*42,i(this.tyre.g,r*(t.air?0:Fe(n/14,0,1)*(t.kind===1||t.kind===4?.16:.085))),this.tyre.b.frequency.value=420+n*70,i(this.city.g,t.night?.16:.2),i(this.wet.g,r*(t.night&&!t.air?Fe(n/12,0,1)*.055:0)),i(this.rain.g,t.night?.018:0),i(this.car.g,Fe(1-t.near/26,0,1)*.5*Fe(t.nearV/9,.12,1)),this.car.b.frequency.value=240+t.nearV*30;{let o=this.motor;i(o.g,r*t.motor*Fe(n/1.5,0,1)*.085);for(let[c,a]of o.o)c.frequency.setTargetAtTime((62+n*31)*a,this.c.currentTime,.05)}if(r&&!t.pedal&&n>1.2&&!t.air&&(this.tk-=e*n*2.1,this.tk<=0&&(this.tk=1,this.click(3100+Math.random()*500,.012,.022))),!t.night&&(this.chirp-=e,this.chirp<0)){this.chirp=1.5+Math.random()*6;let o=Math.random()*1.6-.8,c=3300+Math.random()*1700,a=1+Math.random()*4|0;for(let l=0;l<a;l++)setTimeout(()=>this.c&&this.click(c,.07,.013,"sine",o,c*1.35),l*110)}}set(e){this.vol=e,this.out&&(this.out.gain.value=e)}};var S0={en:{bike:"Bicycle",ebike:"Electric bike",toebike:"Switch to the electric bike",tobike:"Switch to the bicycle",swap:"Swap bicycle and electric bike (when stopped)",stopfirst:"Stop first, then swap",hinte:"throttle",ride:"Ride",routes:"Timed rides",map:"Map",settings:"Settings",controls:"Controls",back:"Back",sunrise:"Sunrise",night:"Rainy night",start:"Start point",loading:["Laying out the streets","Raising sixty-eight thousand buildings","Planting the plane trees","Letting the light in"],first:"The first visit downloads about 45 MB",resume:"Resume",quit:"Main menu",restart:"Restart",paused:"Paused",graphics:"Graphics",q:["Low","Medium","High","Ultra"],volume:"Sound",fov:"Field of view",shake:"Camera shake",lang:"Language",labels:"Street names",on:"On",off:"Off",auto:"Auto resolution",pedal:"Pedal / throttle",brake:"Brake, then reverse",left:"Turn left",right:"Turn right",keytest:"Press a key to check it: it lights up if the game hears it.",sprint:"Sprint (electric bike: up to 45 km/h)",hop:"Hold, let go to hop (electric bike: brake)",look:"Look around",walk:"Get off and walk the bike, or get back on",cam:"Change camera",bell:"Bell / horn",reset:"Unstick: back to the last safe spot",time:"Switch sunrise and night",mapk:"Open the map",pause:"Pause",hint1:"to pedal",hint2:"to steer",mapHint:"Click any street to ride there",best:"Best",done:"Ride complete",newBest:"New best time",again:"Ride again",free:"Keep riding",credit:"Map data \xA9 OpenStreetMap contributors \xB7 Places: OpenStreetMap, Overture Maps \xB7 Buildings: OpenStreetMap, 3D-GloBFP (CC BY 4.0)",touch:"Drag to look",gate:"Checkpoint",from:"Start here"},zh:{bike:"\u81EA\u884C\u8F66",ebike:"\u7535\u52A8\u8F66",toebike:"\u6362\u6210\u7535\u52A8\u8F66",tobike:"\u6362\u6210\u81EA\u884C\u8F66",swap:"\u505C\u8F66\u65F6\u6362\u8F66\uFF1A\u81EA\u884C\u8F66 / \u7535\u52A8\u8F66",stopfirst:"\u5148\u505C\u4E0B\uFF0C\u518D\u6362\u8F66",hinte:"\u52A0\u901F",ride:"\u5F00\u59CB\u9A91\u884C",routes:"\u8BA1\u65F6\u8DEF\u7EBF",map:"\u5730\u56FE",settings:"\u8BBE\u7F6E",controls:"\u64CD\u4F5C",back:"\u8FD4\u56DE",sunrise:"\u65E5\u51FA",night:"\u96E8\u591C",start:"\u51FA\u53D1\u5730\u70B9",loading:["\u94FA\u5F00\u8857\u9053","\u7ACB\u8D77\u516D\u4E07\u516B\u5343\u680B\u697C","\u79CD\u4E0B\u68A7\u6850","\u7B49\u7B2C\u4E00\u7F15\u5149"],first:"\u9996\u6B21\u8FDB\u5165\u7EA6\u9700\u4E0B\u8F7D 45 MB",resume:"\u7EE7\u7EED",quit:"\u4E3B\u83DC\u5355",restart:"\u91CD\u65B0\u5F00\u59CB",paused:"\u5DF2\u6682\u505C",graphics:"\u753B\u8D28",q:["\u4F4E","\u4E2D","\u9AD8","\u6781\u9AD8"],volume:"\u97F3\u91CF",fov:"\u89C6\u91CE",shake:"\u955C\u5934\u6643\u52A8",lang:"\u8BED\u8A00",labels:"\u8857\u9053\u540D\u79F0",on:"\u5F00",off:"\u5173",auto:"\u81EA\u52A8\u5206\u8FA8\u7387",pedal:"\u8E29\u8E0F / \u52A0\u901F",brake:"\u5239\u8F66\uFF0C\u505C\u4E0B\u540E\u5012\u9000",left:"\u5DE6\u8F6C",right:"\u53F3\u8F6C",keytest:"\u6309\u4EFB\u610F\u952E\u6D4B\u8BD5\uFF1A\u4EAE\u8D77\u8868\u793A\u6E38\u620F\u6536\u5230\u4E86\u3002",sprint:"\u51B2\u523A\uFF08\u7535\u52A8\u8F66\u6700\u9AD8 45 km/h\uFF09",hop:"\u6309\u4F4F\uFF0C\u677E\u5F00\u8D77\u8DF3\uFF08\u7535\u52A8\u8F66\u4E3A\u5239\u8F66\uFF09",look:"\u73AF\u987E",walk:"\u4E0B\u8F66\u63A8\u884C / \u4E0A\u8F66",cam:"\u5207\u6362\u89C6\u89D2",bell:"\u6309\u94C3 / \u5587\u53ED",reset:"\u56DE\u5230\u4E0A\u4E00\u4E2A\u5B89\u5168\u70B9",time:"\u5207\u6362\u65E5\u51FA\u4E0E\u96E8\u591C",mapk:"\u6253\u5F00\u5730\u56FE",pause:"\u6682\u505C",hint1:"\u8E29\u8E0F",hint2:"\u8F6C\u5411",mapHint:"\u70B9\u51FB\u4EFB\u610F\u8857\u9053\u5373\u53EF\u524D\u5F80",best:"\u6700\u4F73",done:"\u9A91\u884C\u5B8C\u6210",newBest:"\u65B0\u7EAA\u5F55",again:"\u518D\u9A91\u4E00\u6B21",free:"\u81EA\u7531\u9A91\u884C",credit:"\u5730\u56FE\u6570\u636E \xA9 OpenStreetMap \u8D21\u732E\u8005 \xB7 \u5E97\u94FA\uFF1AOpenStreetMap\u3001Overture Maps \xB7 \u5EFA\u7B51\uFF1AOpenStreetMap\u30013D-GloBFP (CC BY 4.0)",touch:"\u62D6\u52A8\u73AF\u987E",gate:"\u68C0\u67E5\u70B9",from:"\u4ECE\u8FD9\u91CC\u51FA\u53D1"}},No=[{id:"bund",en:"The Bund",zh:"\u5916\u6EE9",p:[121.48655,31.2385],h:5},{id:"lujiazui",en:"Lujiazui",zh:"\u9646\u5BB6\u5634",p:[121.505,31.2372],h:300},{id:"nanjing",en:"Nanjing Road",zh:"\u5357\u4EAC\u8DEF\u6B65\u884C\u8857",p:[121.482,31.2401],h:75},{id:"wukang",en:"Wukang Road",zh:"\u6B66\u5EB7\u8DEF",p:[121.4361,31.2115],h:190},{id:"square",en:"People's Square",zh:"\u4EBA\u6C11\u5E7F\u573A",p:[121.4705,31.23],h:80},{id:"creek",en:"Suzhou Creek",zh:"\u82CF\u5DDE\u6CB3",p:[121.4777,31.2437],h:80},{id:"yuyuan",en:"Yu Garden",zh:"\u8C6B\u56ED",p:[121.491,31.2274],h:280},{id:"jingan",en:"Jing'an Temple",zh:"\u9759\u5B89\u5BFA",p:[121.4449,31.2268],h:60},{id:"hengshan",en:"Hengshan Road",zh:"\u8861\u5C71\u8DEF",p:[121.4373,31.2001],h:40}],Do=[{id:"bund",en:"Bund Dawn Run",zh:"\u5916\u6EE9\u6668\u9A91",d:{en:"Down the waterfront, over Garden Bridge and along the creek",zh:"\u6CBF\u6C5F\u800C\u884C\uFF0C\u8FC7\u5916\u767D\u6E21\u6865\uFF0C\u6CBF\u82CF\u5DDE\u6CB3\u897F\u53BB"},p:[[121.4884,31.2338],[121.48655,31.2385],[121.4859,31.2453],[121.4777,31.2437],[121.4719,31.2437]]},{id:"plane",en:"Plane Tree Loop",zh:"\u68A7\u6850\u73AF\u7EBF",d:{en:"Wukang, Anfu, Changle and Hengshan roads under the leaves",zh:"\u6B66\u5EB7\u8DEF\u3001\u5B89\u798F\u8DEF\u3001\u957F\u4E50\u8DEF\u3001\u8861\u5C71\u8DEF\uFF0C\u4E00\u8DEF\u6D53\u836B"},p:[[121.4345,31.2052],[121.4362,31.213],[121.448,31.2165],[121.456,31.214],[121.45,31.2075],[121.4405,31.2035]]},{id:"cross",en:"East to West",zh:"\u4E1C\u897F\u7A7F\u57CE",d:{en:"From Nanjing Road across town to Jing'an and Zhongshan Park",zh:"\u5357\u4EAC\u8DEF\u51FA\u53D1\uFF0C\u7ECF\u9759\u5B89\u76F4\u5230\u4E2D\u5C71\u516C\u56ED"},p:[[121.4839,31.2406],[121.4722,31.2337],[121.4623,31.2328],[121.4449,31.2268],[121.4382,31.2251],[121.426,31.2205]]},{id:"pudong",en:"Under the Towers",zh:"\u9AD8\u697C\u4E4B\u4E0B",d:{en:"Century Avenue, Lujiazui and the Pudong riverside",zh:"\u4E16\u7EAA\u5927\u9053\u3001\u9646\u5BB6\u5634\u4E0E\u6EE8\u6C5F"},p:[[121.522,31.229],[121.508,31.236],[121.499,31.24],[121.503,31.245],[121.512,31.247]]}];var Bt=s=>document.querySelector(s),On=new URLSearchParams(location.search),Ta=On.has("touch")||matchMedia("(pointer:coarse)").matches;Ta&&document.body.classList.add("tch");var Go={get(s,e){try{return JSON.parse(localStorage.getItem("shr."+s))??e}catch{return e}},set(s,e){try{localStorage.setItem("shr."+s,JSON.stringify(e))}catch{}}},SM=[{pr:.8,msaa:0,ao:!1,sh:1024,treeFar:330,tree0:14,tree1:48,cars:18,cyc:7,peds:16,pedLod:7,mirror:.25,R:750},{pr:1,msaa:2,ao:!0,sh:1536,treeFar:480,tree0:24,tree1:70,cars:28,cyc:13,peds:34,pedLod:14,mirror:.4,R:950},{pr:1.25,msaa:4,ao:!0,sh:2048,treeFar:640,tree0:36,tree1:90,cars:40,cyc:22,peds:56,pedLod:22,mirror:.5,R:1150},{pr:2,msaa:4,ao:!0,sh:3072,treeFar:800,tree0:52,tree1:125,cars:56,cyc:32,peds:84,pedLod:34,mirror:.7,R:1250}],Ee=Go.get("opt",{q:Ta?0:2,vol:.8,fov:64,shake:!0,lang:(navigator.language||"").startsWith("zh")?"zh":"en",labels:!0,auto:!0,mode:"day",place:"bund",veh:"bike"});Ee.veh||="bike";On.has("veh")&&(Ee.veh=On.get("veh")==="ebike"?"ebike":"bike");On.has("q")&&(Ee.q=+On.get("q"));On.has("mode")&&(Ee.mode=On.get("mode"));On.has("place")&&(Ee.place=On.get("place"));On.has("lang")&&(Ee.lang=On.get("lang"));var ci=SM[Ee.q],w0=Ee.q?[...Array(14).keys()]:[0,1,4,7,8,10,13],Te=s=>S0[Ee.lang][s],es=()=>Go.set("opt",Ee),L0=0,ga=(s,e)=>{L0=s,Bt("#lb").style.width=s*100+"%",e!==void 0&&(Bt("#lm").textContent=Te("loading")[e])},ba=Bt("#c"),Ot=new Hc({canvas:ba,antialias:!1,powerPreference:"high-performance",stencil:!1});Ot.toneMapping=ii;Ot.shadowMap.enabled=!0;Ot.shadowMap.type=rr;Ot.autoClear=!0;Ot.info.autoReset=!1;var Dt=new us;Dt.fog=new Va(0,1,2);var Tt=new jt(Ee.fov,1,.12,14e3);Tt.layers.enable(1);Dt.add(Tt);var Q={mode:"load",time:0,camMode:0,orbit:0,orbitP:0,lastLook:-9,shake:0,fov:Ee.fov,fade:0,scale:1},xr={solid:[],on:null,wet:!1},Kn=new bh;Kn.vol=Ee.vol;var bs={};async function Qi(s,e,t={}){let n=await jc(e),i=new Qt(n);return i.flipY=!1,i.wrapS=i.wrapT=t.clamp?Dn:vi,i.colorSpace=t.srgb?Mt:si,i.anisotropy=t.an??8,i.generateMipmaps=!t.nomip,i.minFilter=t.nomip?Ct:ln,i.needsUpdate=!0,bs[s]=i}async function Sh(s,e,t,n){let i=ci.pr<1?512:1024,r=new Uint8Array(i*i*4*e),o=new OffscreenCanvas(i,i),c=o.getContext("2d",{willReadFrequently:!0});await Promise.all([...Array(e)].map(async(l,h)=>{let f=await jc(`assets/tex/${s}${h}_${t}.webp`);c.drawImage(f,0,0,i,i),r.set(c.getImageData(0,0,i,i).data,i*i*4*h),f.close()}));let a=new tr(r,i,i,e);return a.format=sn,a.colorSpace=n?Mt:si,a.wrapS=a.wrapT=vi,a.minFilter=ln,a.magFilter=Ct,a.generateMipmaps=!0,a.anisotropy=8,a.needsUpdate=!0,a}var cd=new Xc,Uo=s=>cd.loadAsync(Jm(s)),wh,T0,ws,ko,at,Rn,rn,_a,Ts,N0,Ph,md,Vo,Nh,Vs,ae,ts,Ci,Ih,Pi,ns,_r,Lh,va,Eh,Dh;async function wM(){ga(.03,0),Bt("#lf").textContent=Te("first"),at=await Ki("data/meta.json");let s=new Worker(Zc+"cityworker.js?v="+Kc),e=new Promise((R,A)=>{s.onmessage=P=>{P.data.cell?Lh.got(P.data):R(P.data)},s.onerror=A});s.postMessage({url:Zc+"data/buildings.bin?v="+Kc,meta:at});let t=[],n=(R,A)=>(t.push(R.then(P=>(ga(Math.min(.9,L0+A)),P))),R),i=[n(Sh("g",8,"c",!0),.06),n(Sh("g",8,"n",!1),.06),n(Sh("w",12,"c",!0),.06),n(Sh("w",12,"n",!1),.06),n(h0(at),.06),n(Vn("data/strips.bin",!0),.02),n(Vn("assets/rider.bin",!0).then(R=>cd.parseAsync(R,"")),.06),n(Promise.all([Uo("assets/bike.glb"),Uo("assets/ebike.glb")]),.03),n(Uo("assets/cars.glb"),.05),n(Uo("assets/props.glb"),.05),n(Uo("assets/street.glb"),.02),n(Vn("assets/carts.bin",!0).then(R=>cd.parseAsync(R,"")),.02)];n(Qi("vis","data/sky.webp",{nomip:!0,clamp:!0,an:1}),.03),n(Qi("sky_day","assets/sky_day.webp",{nomip:!0,an:1}),.02),n(Qi("sky_night","assets/sky_night.webp",{nomip:!0,an:1}),.01),n(Qi("bark","assets/tex/bark_c.webp",{srgb:!0}),.01),n(Qi("leafPlane","assets/tex/leaf_plane.webp",{srgb:!0}),.01),n(Qi("leafCamphor","assets/tex/leaf_camphor.webp",{srgb:!0}),.01),n(Qi("ads","assets/tex/ads.webp",{srgb:!0,clamp:!0}),.01);let r=n(Ki("data/stops.json"),.01);n(Qi("leafFallen","assets/tex/leaf_fallen.webp",{srgb:!0,clamp:!0}),.004);for(let R of w0)n(Qi("p"+R+"c",`assets/p${R}_c.webp`,{srgb:!0,clamp:!0}),.008),n(Qi("p"+R+"n",`assets/p${R}_n.webp`,{clamp:!0}),.004);let o=n(jc("assets/map.webp"),.02),c=n(Ki("assets/riderclips.json"),.01),a=n(Io.load(),.02),[l,h,f,u,d,m,x,p,g,v,_,M]=await Promise.all(i);await Promise.all(t),Rn=d,va=await o,wh=await c,T0=await a;for(let R of["sky_day","sky_night"])bs[R].wrapT=Dn;bs.vis.flipY=!1,et.tVis.value=bs.vis,et.uVis.value.set(at.x0,-at.y1,1/(at.x1-at.x0),1/(at.y1-at.y0)),ga(.7,1);let S=await e,b=jm(f,u);Lh=new xh(Dt,s,f,Ee.q);for(let R of S.chunks){let A=new rt;A.setAttribute("position",new Ve(R.p,3)),A.setAttribute("normal",new Ve(R.n,4,!0)),A.setAttribute("aWall",new Ve(R.w,4)),A.setAttribute("aSt",new Ve(R.s,4)),A.setIndex(new Ve(R.i,1)),A.computeBoundingSphere();let P=new tt(A,b);P.castShadow=P.receiveShadow=!0,P.matrixAutoUpdate=!1,Dt.add(P)}Dh=S,Eh=new Map;for(let R=0;R<S.shops.length;R+=6){let A=Math.floor(S.shops[R]/80)+"_"+Math.floor(S.shops[R+1]/80),P=Eh.get(A);P||Eh.set(A,P=[]),P.push(R)}let y=Qm(l,h),T=e0();rn=new Qc(Dt,at,y,T),rn.R=ci.R,_a=n0(m,at,y,T,Dt),o0(Dt,at,b,S.lm);let D=new tt(new xn(at.x1-at.x0,at.y1-at.y0),t0());D.rotation.x=-Math.PI/2,D.position.set((at.x0+at.x1)/2,-2.4,-(at.y0+at.y1)/2),D.layers.set(1),D.receiveShadow=!0,Dt.add(D);let E=(at.x0+at.x1)/2,U=-(at.y0+at.y1)/2,O=at.x1-at.x0,w=at.y1-at.y0,C=Ue(new We({color:4868422,roughness:1}));for(let[R,A,P,F]of[[3e4,12e3,E,U-w/2-6e3],[3e4,12e3,E,U+w/2+6e3],[12e3,w,E-O/2-6e3,U],[12e3,w,E+O/2+6e3,U]]){let B=new tt(new xn(R,A),C);B.rotation.x=-Math.PI/2,B.position.set(P,-.05,F),B.layers.set(1),Dt.add(B)}ga(.8,2);let N=await s0(bs);_.scene.traverse(R=>{R.isMesh&&!R.material.userData.l&&(R.material.userData.l=1,R.material.name==="pramcloth"&&(R.material.side=mt),Ue(R.material))}),v.scene.traverse(R=>{if(!R.isMesh)return;let A=R.material;if(A.userData.l)return;A.userData.l=1,A.envMapIntensity=1;let P=A.name,F={sigred:2,sigamber:1,siggreen:0}[P];F!==void 0?(A.color.multiplyScalar(.12),Ue(A,B=>{B.vertexShader=B.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;varying float vOn;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float ns=step(.707,abs(instanceMatrix[0].z));float cy=mod(uTime+(1.-ns)*22.,44.);float ph=cy<18.?0.:cy<21.?1.:2.;vOn=1.-step(.5,abs(ph-`+F.toFixed(1)+"));"),B.fragmentShader=B.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
varying float vOn;`).replace("#include <emissivemap_fragment>",`totalEmissiveRadiance+=vec3(${[[".05,1.,.42"],["1.,.55,.05"],["1.,.07,.03"]][F]})*vOn*(5.+5.*uNight);`)},"sg"+F)):P==="lampglass"?Ue(A,B=>{B.fragmentShader=B.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=vec3(1.,.74,.44)*14.*uNight;")},"lg"):P==="paint"?(A.color.setRGB(1,1,1),Ue(A,B=>{B.vertexShader=B.vertexShader.replace("#include <common>",`#include <common>
varying float vH;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vH=fract(sin(dot(floor(instanceMatrix[3].xz/9.),vec2(12.98,78.23)))*43758.5);`),B.fragmentShader=B.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
varying float vH;`).replace("#include <color_fragment>","diffuseColor.rgb=vH<.4?vec3(.02,.22,.52):vH<.75?vec3(.78,.50,.02):vec3(.02,.48,.42);")},"sb")):Ue(A)}),Ts=new eh(Dt,N,v.scene,_.scene,Rn,ci),N0=new th,ts=new ch(Dt,g.scene,Rn,ci),Ci=new Eo(Dt,await Eo.load(bs,w0),Rn,ci,xr,_.scene),ws=new Io(Dt,T0),Ci.shops=ws;{let R=p0();Pi=new fh(Dt,[p[0].scene,p[1].scene],M.scene,Rn,ci,xr,R),Pi.peds=Ci,ns=new dh(Dt,M.scene,Rn,ci,xr,Ci,R),Ci.guests=[Pi,ns],ws.g=Rn,_r=new mh(Dt,bs.ads,await r,Rn,ci,xr,ws),ns.onWay=(...A)=>_r.way(...A)}Ih=new gh(Dt,bs.leafFallen,Ee.q),Ts.wall=(R,A)=>{let P=!1;return ad(R,A,.8,()=>{P=!0}),P},ko=new Mh(Dt,Rn,rn,ws),Ts.clear=(R,A)=>ko.clear(R,A),ga(.92,3),md=new nh(Dt,[13,75,420],ci.sh),Ph=await a0(Ot,bs),Dt.add(Ph.dome),Vo=new ih(Ot,ci),Nh=new sh(ci),Vs=new ah(Dt,x,...p),Vs.setClips(wh);for(let R of _a.cols)ai(rn.extra,[R[0],R[1],0,0,R[2]]);for(let[R,A]of[[1,36],[2,45],[3,38],[4,29]]){let P=at.marks[R];P&&ai(rn.extra,[P[0],-P[1],0,0,A])}ko.onAdd=R=>ai(rn.extra,[R.x,R.z,0,0,R.ty==="p"?.06:.16]),Object.assign(xr,{blocked:(R,A)=>{let P=!1,F=()=>{P=!0};return ad(R,A,.3,F),rn.solids(R,A,.25,F),P},cross:(R,A,P,F)=>D0(R,A,P,F)<1,stride:wh.walk.stride,getupTime:wh.getup.q.length/30/1.12,decks:_a,ground:rn,walls:ad,movers:(R,A)=>[...ts.cars,...Pi.list].filter(P=>Math.abs(P.x-R)<9&&Math.abs(P.z-A)<9),on:(R,A)=>{Kn.ev(R,A),R==="crash"&&(Q.shake=1),(R==="bump"||R==="land")&&(Q.shake=Math.max(Q.shake,Fe((A||2)*.08,0,.6)))}}),ae=new oh(xr),Pi.ring=(R,A)=>Kn.pass(R,A),Ho(),Wo(Ee.mode),Oh(Ee.veh),qo(Ee.place),addEventListener("resize",Ho),await gd(),ga(1),document.body.className=document.body.className.replace("boot",""),Bt("#load").classList.add("gone"),setTimeout(()=>Bt("#load").remove(),1500),Ri(),Q.fade=1,fd=performance.now(),On.has("play")&&Xo(),H0()}var gd=async()=>{let s=performance.now();for(rn.update(ae.x,ae.z);rn.pending(ae.x,ae.z,420)&&performance.now()-s<25e3;)rn.update(ae.x,ae.z),await new Promise(e=>setTimeout(e,40));ae.place(ae.x,ae.z,ae.yaw,Q.py),Ts.update(rn,ae.x,ae.z,ae.yaw,_a,!0)};function ad(s,e,t,n){let i=Dh,r=Math.floor((s-i.X0)/i.GS),o=Math.floor((e-i.Z0)/i.GS);if(r<0||o<0||r>=i.gx||o>=i.gz)return;let c=r+o*i.gx,a=i.seg;for(let l=i.start[c];l<i.start[c+1];l++){let h=i.idx[l],f=a[h+2]-a[h],u=a[h+3]-a[h+1],d=Fe(((s-a[h])*f+(e-a[h+1])*u)/(f*f+u*u||1),0,1),m=s-a[h]-f*d,x=e-a[h+1]-u*d,p=Math.hypot(m,x);if(p<t){let g=Math.hypot(f,u)||1,v=-u/g,_=f/g;m*v+x*_<0&&p>.001?n(v,_,t+p>.8?.8:t+p):p>.001?n(m/p,x/p,t-p):n(v,_,t)}}}function D0(s,e,t,n){let i=Dh,r=i.seg,o=1,c=Math.ceil(Math.hypot(t-s,n-e)/6)+1,a=new Set;for(let l=0;l<=c;l++){let h=Yt(s,t,l/c),f=Yt(e,n,l/c),u=Math.floor((h-i.X0)/i.GS)+Math.floor((f-i.Z0)/i.GS)*i.gx;if(!(a.has(u)||u<0||u>=i.gx*i.gz)){a.add(u);for(let d=i.start[u];d<i.start[u+1];d++){let m=i.idx[d],x=r[m],p=r[m+1],g=r[m+2]-x,v=r[m+3]-p,_=t-s,M=n-e,S=_*v-M*g;if(Math.abs(S)<1e-6)continue;let b=((x-s)*v-(p-e)*g)/S,y=((x-s)*M-(p-e)*_)/S;b>0&&b<o&&y>=0&&y<=1&&(o=b)}}}return o}function Ho(){let s=innerWidth,e=innerHeight;Tt.aspect=s/e,Tt.updateProjectionMatrix(),Ot.setPixelRatio(1);let t=Math.min(devicePixelRatio||1,ci.pr)*Q.scale,n=Math.max(320,Math.round(s*t)),i=Math.max(200,Math.round(e*t));Ot.setSize(n,i,!1),Vo.size(n,i),Nh.size(n,i)}var U0;function Wo(s){U0=Ph.apply(s,Dt,md.lights,Ot),Ee.mode=s,es(),xr.wet=s==="night",Ot.shadowMap.enabled=!0,Q.force=3,Km()}var Uh=(s,e)=>[(s-at.lon0)*at.kx,-(e-at.lat0)*at.ky];function Fh(s,e,t,n=11){let i=Rn.nearest(s,e,l=>l.c>=2&&l.c<=n,6);if(!i)return;let r=i.yaw;t!==void 0&&Math.abs(ft(r-t))>Math.PI/2&&(r=ft(r+Math.PI));let o=i.w.c>=9?0:(i.w.one,i.w.w/2-1.6),c=-Math.cos(r),a=Math.sin(r);Q.py=i.h,ae.place(i.x+c*o,i.z+a*o,r,i.h),Q.orbit=0,Q.camSnap=!0,Q.force=3,Ts.last[0]=1e9,ts.cars.length=0,ts.boot=0,Ci.list.length=0,Ci.boot=0,Pi.reset(),ns.boot=0,ns.last[0]=1e9,_r.boot=0,ws.t=0}function Oh(s){Ee.veh=s,ae.setVeh(s),Vs.use(s),es()}function xd(){if(!(ae.mode!=="ride"||ae.air)){if(Math.abs(ae.v)>.6)return G0(Te("stopfirst"));if(Oh(Ee.veh==="bike"?"ebike":"bike"),wt){let s=wt.r;hi(()=>Yo(s))}Q.shake=.3,F0()}}var hd=s=>s.id+(Ee.veh==="ebike"?"-e":""),F0=()=>_d(Ee.veh==="ebike"?`<kbd>W</kbd> ${Te("hinte")} &nbsp; <kbd>Shift</kbd> 45 km/h &nbsp; <kbd>A</kbd><kbd>D</kbd> ${Te("hint2")}`:`<kbd>W</kbd> ${Te("hint1")} &nbsp; <kbd>A</kbd><kbd>D</kbd> ${Te("hint2")}`,7);function qo(s){let e=No.find(i=>i.id===s)||No[0];Ee.place=e.id;let[t,n]=Uh(...e.p);Fh(t,n,Math.PI-e.h*Math.PI/180)}var hi=async s=>{Q.fadeT=0,await new Promise(e=>setTimeout(e,330)),s(),rn.update(ae.x,ae.z),await gd(),Q.fadeT=1},Li={},Ei={pedal:0,brake:0,steer:0,sprint:!1,jump:!1},Gs={},Ti=(s,...e)=>e.includes(s.code),A0=0,O0=s=>s.code&&s.code!=="Unidentified"?s.code:/^[a-z]$/i.test(s.key)?"Key"+s.key.toUpperCase():s.key===" "?"Space":s.key,Th=(...s)=>Math.max(0,...s.map(e=>Li[e]||yr[e]?.[0]||0)),yr={},TM=s=>Q.mode==="play"&&!s.ctrlKey&&!s.altKey&&!s.metaKey&&!/^F\d|^(Tab|Control|Alt|Meta)/.test(s.code||s.key),ud=Bt("#keys"),vd=()=>{!Ta&&Q.mode==="play"&&document.activeElement!==ud&&ud.focus({preventScroll:!0})};ud.addEventListener("blur",()=>setTimeout(vd,0));var B0=(s,e)=>document.querySelectorAll(`kbd[data-c~="${s}"]`).forEach(t=>t.classList.toggle("dn",e));window.__key=s=>{TM(s)&&(s.stopImmediatePropagation(),s.preventDefault()),s.type==="keyup"?EM(s):AM(s)};function AM(s){let e=O0(s);if(B0(e,!0),Q.mode==="play"&&Ti(s,"Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight")&&s.preventDefault(),s.repeat){Li[e]||(Li[e]=++A0);return}Li[e]=++A0,yr[e]=[Li[e],.1],Q.mode==="play"?(Ti(s,"Escape","KeyP")&&wa(),Ti(s,"KeyC")&&(Q.camMode=(Q.camMode+1)%4,Q.camSnap=!0),Ti(s,"KeyF")&&ae.toggleWalk(),Ti(s,"KeyB")&&(Ee.veh==="ebike"?Kn.horn():Kn.bell()),Ti(s,"KeyV")&&xd(),Ti(s,"KeyR")&&(ae.respawn(),Q.camSnap=!0),Ti(s,"KeyT")&&hi(()=>Wo(Ee.mode==="day"?"night":"day")),Ti(s,"KeyM")&&bd("play"),Ti(s,"Space","ArrowUp","ArrowDown")&&s.preventDefault()):Ti(s,"Escape")&&(Q.mode==="pause"?Ii():Q.back&&Q.back())}function EM(s){let e=O0(s);Li[e]=0,B0(e,!1)}addEventListener("blur",()=>{for(let s in Li)Li[s]=0;for(let s in yr)delete yr[s];Q.mode==="play"&&!On.has("play")&&wa()});var Ss=null;ba.addEventListener("pointerdown",s=>{Q.mode==="play"&&(Ss=[s.clientX,s.clientY,s.pointerId],ba.setPointerCapture(s.pointerId))});ba.addEventListener("pointermove",s=>{Ss&&Ss[2]===s.pointerId&&(Q.orbit=ft(Q.orbit-(s.clientX-Ss[0])*.005),Q.orbitP=Fe(Q.orbitP+(s.clientY-Ss[1])*.003,-.35,.9),Ss[0]=s.clientX,Ss[1]=s.clientY,Q.lastLook=Q.time)});var z0=()=>{Ss=null};ba.addEventListener("pointerup",z0);ba.addEventListener("pointercancel",z0);{let s=Bt("#tl"),e=null;s.addEventListener("pointerdown",t=>{e=t.clientX,s.setPointerCapture(t.pointerId)}),s.addEventListener("pointermove",t=>{e!==null&&(Gs.steer=Fe((t.clientX-e)/64,-1,1))});for(let t of["pointerup","pointercancel"])s.addEventListener(t,()=>{e=null,Gs.steer=0});document.querySelectorAll("#tr button").forEach(t=>{t.addEventListener("pointerdown",n=>{n.preventDefault(),Gs[t.dataset.k]=1});for(let n of["pointerup","pointercancel","pointerleave"])t.addEventListener(n,()=>{Gs[t.dataset.k]=0});t.dataset.k==="walk"&&t.addEventListener("click",()=>ae.toggleWalk())}),Bt("#tp").addEventListener("click",()=>wa())}var E0=[];function RM(s){let e=[...navigator.getGamepads?.()||[]].find(Boolean),t=e?.axes||[],n=c=>e?.buttons[c]?.value||0,i=Math.abs(t[0]||0)>.12?t[0]:0;Ei.pedal=Math.max(Th("KeyW","ArrowUp")?1:0,n(7),Gs.pedal||0),Ei.brake=Math.max(Th("KeyS","ArrowDown")?1:0,n(6),Gs.brake||0);let r=Th("KeyD","ArrowRight","KeyE"),o=Th("KeyA","ArrowLeft","KeyQ");Ei.steer=Fe((r>o?1:o>r?-1:0)+i+(Gs.steer||0),-1,1);for(let c in yr)(yr[c][1]-=s)<=0&&delete yr[c];if(Ei.sprint=!!(Li.ShiftLeft||Li.ShiftRight||n(1)>.5),Ei.jump=!!(Li.Space||n(0)>.5||Gs.jump),e){(Math.abs(t[2]||0)>.15||Math.abs(t[3]||0)>.15)&&(Q.orbit=ft(Q.orbit-t[2]*.05),Q.orbitP=Fe(Q.orbitP+t[3]*.03,-.35,.9),Q.lastLook=Q.time);let c=a=>n(a)>.5&&!E0[a];c(9)&&(Q.mode==="play"?wa():Q.mode==="pause"&&Ii()),c(3)&&(Q.camMode=(Q.camMode+1)%4,Q.camSnap=!0),c(2)&&(Ee.veh==="ebike"?Kn.horn():Kn.bell()),(c(13)||c(1)&&Math.abs(ae.v)<.6)&&ae.toggleWalk(),c(8)&&(ae.respawn(),Q.camSnap=!0),E0=e.buttons.map(a=>a.value>.5)}On.has("auto")&&(Ei.pedal=1)}var ya=Bt("#ui"),As=s=>{document.body.classList.remove("menu","panel","play"),s&&document.body.classList.add(...s.split(" "))},Mr=(s,e={})=>{ya.innerHTML=s,ya.scrollTop=0,ya.querySelectorAll("[data-a]").forEach(n=>n.addEventListener("click",()=>e[n.dataset.a](n.dataset.v,n)));let t=ya.querySelector(".go,.back");t&&!Ta&&t.focus({preventScroll:!0})},Sa=s=>s[Ee.lang],Rh=s=>`${Math.floor(s/60)}:${(s%60).toFixed(1).padStart(4,"0")}`;function Ri(){Q.mode="menu",Q.back=null,Md(),As("menu"),Q.camMode=0,Mr(`<div class="home"><h1>SHANGHAI RIDE</h1><h2>\u9A91\u884C\u4E0A\u6D77</h2><div class="pick seg">${["day","night"].map(s=>`<button data-a="mode" data-v="${s}" class="${Ee.mode===s?"on":""}">${Te(s==="day"?"sunrise":"night")}</button>`).join("")}</div><div class="pick seg">${["bike","ebike"].map(s=>`<button data-a="veh" data-v="${s}" class="${Ee.veh===s?"on":""}">${Te(s)}</button>`).join("")}</div><div class="places seg" role="group" aria-label="${Te("start")}">${No.map(s=>`<button data-a="place" data-v="${s.id}" class="${Ee.place===s.id?"on":""}">${Sa(s)}</button>`).join("")}</div><nav><button class="go" data-a="ride">${Te("ride")}</button><button data-a="routes">${Te("routes")}</button><button data-a="map">${Te("map")}</button><button data-a="settings">${Te("settings")}</button><button data-a="controls">${Te("controls")}</button></nav></div><div class="cred">${Te("credit")}</div>`,{ride:Xo,routes:()=>PM(Ri),map:()=>bd("menu"),settings:()=>yd(Ri),controls:()=>k0(Ri),veh:s=>{s!==Ee.veh&&(Oh(s),Ri())},mode:s=>s!==Ee.mode&&hi(()=>{Wo(s),Ri()}),place:s=>hi(()=>{qo(s),es(),Ri()})})}function Xo(){Kn.start(),Kn.set(Ee.vol),Q.mode="play",As("play"),ya.innerHTML="",vd(),Q.orbit=0,Q.orbitP=0,Q.camSnap=On.has("play"),Q.hinted||(Q.hinted=1,Ta?_d(Te("touch"),7):F0())}function Ii(){Q.mode="play",As("play"),ya.innerHTML="",vd()}function wa(){Q.mode="pause",Q.back=Ii,As("menu panel"),Mr(`<div class="home"><h3 style="font-size:46px;margin-bottom:22px">${Te("paused")}</h3><nav><button class="go" data-a="go">${Te("resume")}</button>${wt?`<button data-a="re">${Te("restart")}</button>`:""}<button data-a="map">${Te("map")}</button><button data-a="tm">${Te(Ee.mode==="day"?"night":"sunrise")}</button><button data-a="veh">${Te(Ee.veh==="bike"?"toebike":"tobike")}</button><button data-a="set">${Te("settings")}</button><button data-a="ctl">${Te("controls")}</button><button data-a="quit">${Te("quit")}</button></nav></div>`,{go:Ii,re:()=>{let s=wt.r;Ii(),hi(()=>Yo(s))},map:()=>bd("play"),tm:()=>{Ii(),hi(()=>Wo(Ee.mode==="day"?"night":"day"))},veh:()=>{ae.v=0,Ii(),xd()},set:()=>yd(wa),ctl:()=>k0(wa),quit:()=>{hi(()=>{qo(Ee.place),Ri()})}})}var CM={"\u2191":"ArrowUp","\u2193":"ArrowDown","\u2190":"ArrowLeft","\u2192":"ArrowRight",Shift:"ShiftLeft ShiftRight",Space:"Space",Esc:"Escape",Mouse:"x"};function k0(s){Q.mode="panel",Q.back=s,As("menu panel");let e=(t,n)=>`<div><span>${t.map(i=>`<kbd data-c="${CM[i]||"Key"+i}">${i}</kbd>`).join("")}</span><span>${n}</span></div>`;Mr(`<div class="panel_"><h3>${Te("controls")}</h3><p class="kt">${Te("keytest")}</p><div class="keys">${e(["W","\u2191"],Te("pedal"))}${e(["S","\u2193"],Te("brake"))}${e(["A","Q","\u2190"],Te("left"))}${e(["D","E","\u2192"],Te("right"))}${e(["Shift"],Te("sprint"))}${e(["Space"],Te("hop"))}${e(["Mouse"],Te("look"))}${e(["F"],Te("walk"))}${e(["C"],Te("cam"))}${e(["B"],Te("bell"))}${e(["V"],Te("swap"))}${e(["M"],Te("mapk"))}${e(["T"],Te("time"))}${e(["R"],Te("reset"))}${e(["Esc"],Te("pause"))}</div><button class="back" data-a="b">${Te("back")}</button></div>`,{b:s})}function yd(s){Q.mode="panel",Q.back=s,As("menu panel");let e=(r,o,c)=>`<span class="seg">${o.map(([a,l])=>`<button data-a="${r}" data-v="${a}" class="${String(c)===String(a)?"on":""}">${l}</button>`).join("")}</span>`,t=(r,o)=>`<div class="row"><span>${r}</span>${o}</div>`,n=()=>yd(s),i=[[!0,Te("on")],[!1,Te("off")]];Mr(`<div class="panel_"><h3>${Te("settings")}</h3>${t(Te("graphics"),e("q",Te("q").map((r,o)=>[o,r]),Ee.q))}${t(Te("auto"),e("auto",i,Ee.auto))}${t(Te("volume"),`<input type="range" id="sv" min="0" max="1" step=".05" value="${Ee.vol}" aria-label="${Te("volume")}">`)}${t(Te("fov"),`<input type="range" id="sf" min="50" max="90" step="1" value="${Ee.fov}" aria-label="${Te("fov")}">`)}${t(Te("shake"),e("shake",i,Ee.shake))}${t(Te("labels"),e("labels",i,Ee.labels))}${t(Te("lang"),e("lang",[["en","English"],["zh","\u4E2D\u6587"]],Ee.lang))}<button class="back" data-a="b">${Te("back")}</button></div>`,{b:s,q:r=>{+r!==Ee.q&&(Ee.q=+r,es(),location.reload())},auto:r=>{Ee.auto=r==="true",Ee.auto||(Q.scale=1,Ho()),es(),n()},shake:r=>{Ee.shake=r==="true",es(),n()},labels:r=>{Ee.labels=r==="true",es(),n()},lang:r=>{Ee.lang=r,document.documentElement.lang=r,es(),n()}}),Bt("#sv").oninput=r=>{Ee.vol=+r.target.value,Kn.set(Ee.vol),es()},Bt("#sf").oninput=r=>{Ee.fov=+r.target.value,es()}}function PM(s){Q.mode="panel",Q.back=s,As("menu panel"),Do.forEach(t=>{if(!t.km){let n=Rn.route(t.p.map(r=>Uh(...r))),i=0;for(let r=1;r<n.length;r++)i+=Math.hypot(n[r][0]-n[r-1][0],n[r][2]-n[r-1][2]);t.path=n,t.km=i/1e3}});let e=Go.get("best",{});Mr(`<div class="panel_"><h3>${Te("routes")}</h3><div class="rt">${Do.map((t,n)=>`<button data-a="go" data-v="${n}"><b>${Sa(t)}</b><span>${Sa(t.d)}</span><em>${t.km.toFixed(1)} km${e[hd(t)]?`<br>${Te("best")} ${Rh(e[hd(t)])}`:""}</em></button>`).join("")}</div><button class="back" data-a="b">${Te("back")}</button></div>`,{b:s,go:t=>hi(()=>{Yo(Do[t]),Xo()})})}var R0,C0;function _d(s,e){let t=Bt("#hint");t.innerHTML=s,t.classList.add("on"),clearTimeout(R0),R0=setTimeout(()=>t.classList.remove("on"),e*1e3)}function G0(s,e=1.6){let t=Bt("#toast");t.textContent=s,t.classList.add("on"),clearTimeout(C0),C0=setTimeout(()=>t.classList.remove("on"),e*1e3)}var wt=null,vr=new Vt;{let s=new dn({transparent:!0,depthWrite:!1,side:mt,blending:lo,uniforms:{uTime:et.uTime},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform float uTime;void main(){float a=pow(1.-u.y,2.2)*(.75+.25*sin(u.x*80.+uTime*2.));gl_FragColor=vec4(vec3(1.,.55,.18)*a*1.1,1.);}"});vr.add(new tt(new $e(6,6,7,48,1,!0).translate(0,3.5,0),s)),vr.children[0].layers.set(1),vr.visible=!1,Dt.add(vr)}function Yo(s){s.path||(s.path=Rn.route(s.p.map(o=>Uh(...o))));let e=s.path,t=[],n=0;for(let o=1;o<e.length;o++)n+=Math.hypot(e[o][0]-e[o-1][0],e[o][2]-e[o-1][2]),n>330&&o<e.length-3&&(t.push(e[o]),n=0);t.push(e[e.length-1]),wt={r:s,path:e,cp:t,i:0,t:0,on:!1};let i=1;for(;i<e.length-1&&Math.hypot(e[i][0]-e[0][0],e[i][2]-e[0][2])<6;)i++;let r=Math.atan2(e[i][0]-e[0][0],e[i][2]-e[0][2]);Fh(Yt(e[0][0],e[i][0],.5),Yt(e[0][2],e[i][2],.5),r),ae.yaw=r,V0(),G0(Sa(s),2.6)}function V0(){let s=wt.cp[wt.i];vr.visible=!0,vr.position.set(s[0],s[1],s[2])}function Md(){wt=null,vr.visible=!1,Bt("#timer").innerHTML=""}function IM(s){if(!wt)return;!wt.on&&ae.v>.5&&(wt.on=!0),wt.on&&(wt.t+=s);let e=wt.cp[wt.i],t=Math.hypot(e[0]-ae.x,e[2]-ae.z);if(Bt("#timer").innerHTML=`${Rh(wt.t)}<small>${wt.i+1} / ${wt.cp.length} \xB7 ${t>950?(t/1e3).toFixed(1)+" km":Math.round(t/10)*10+" m"}</small>`,t<11)if(wt.i++,wt.i>=wt.cp.length){Kn.ev("done");let n=Go.get("best",{}),i=wt.t,r=wt.r,o=hd(r),c=!n[o]||i<n[o];c&&(n[o]=i,Go.set("best",n));let a=n[o];Md(),Q.mode="panel",Q.back=Ii,As("menu panel"),Mr(`<div class="home"><h3 style="font-size:46px">${Te("done")}</h3><p style="font-size:30px;margin:8px 0 22px;font-variant-numeric:tabular-nums">${Rh(i)} <span style="font-size:19px;opacity:.85">${c?Te("newBest"):Te("best")+" "+Rh(a)}</span></p><nav><button class="go" data-a="a">${Te("again")}</button><button data-a="f">${Te("free")}</button><button data-a="q">${Te("quit")}</button></nav></div>`,{a:()=>{Ii(),hi(()=>Yo(r))},f:Ii,q:()=>hi(()=>{qo(Ee.place),Ri()})})}else Kn.ev("gate"),V0()}function bd(s){let e=Q.mode;Q.mode="map",As("panel menu");let t=()=>s==="play"?Ii():Ri();Q.back=t,Mr(`<canvas id="big"></canvas><div class="mtop"><b>${Te("mapHint")}</b><button data-a="b">${Te("back")}</button></div><div class="cred">${Te("credit")}</div>`,{b:t});let n=Bt("#big"),i=n.getContext("2d"),r=Math.min(2,devicePixelRatio||1),o=n.width=innerWidth*r,c=n.height=innerHeight*r,a=Math.max(c/va.height,.62*r),l=(ae.x-at.x0)/3,h=(ae.z+at.y1)/3,f=()=>{i.fillStyle="#1a1d22",i.fillRect(0,0,o,c),i.imageSmoothingQuality="high",i.drawImage(va,o/2-l*a,c/2-h*a,va.width*a,va.height*a);let x=g=>o/2+((g-at.x0)/3-l)*a,p=g=>c/2+((g+at.y1)/3-h)*a;wt&&(i.strokeStyle="#ffa647",i.lineWidth=4*r,i.lineJoin="round",i.beginPath(),wt.path.forEach((g,v)=>v?i.lineTo(x(g[0]),p(g[2])):i.moveTo(x(g[0]),p(g[2]))),i.stroke()),i.font=`600 ${15*r}px UI,"PingFang SC","Microsoft YaHei",sans-serif`;for(let g of No){let[v,_]=Uh(...g.p);i.fillStyle="#ffc27a",i.beginPath(),i.arc(x(v),p(_),4.5*r,0,7),i.fill(),i.lineWidth=4*r,i.strokeStyle="rgba(16,14,12,.85)",i.strokeText(Sa(g),x(v)+9*r,p(_)+5*r),i.fillStyle="#fff6e6",i.fillText(Sa(g),x(v)+9*r,p(_)+5*r)}i.save(),i.translate(x(ae.x),p(ae.z)),i.rotate(Math.PI-ae.yaw),i.fillStyle="#ff5a2c",i.strokeStyle="#fff",i.lineWidth=2*r,i.beginPath(),i.moveTo(0,-12*r),i.lineTo(8*r,9*r),i.lineTo(0,4*r),i.lineTo(-8*r,9*r),i.closePath(),i.fill(),i.stroke(),i.restore()};f();let u=null,d=0,m=new Map;n.onpointerdown=x=>{m.set(x.pointerId,[x.clientX,x.clientY]),u=[x.clientX,x.clientY],m.size===1&&(d=0),n.setPointerCapture(x.pointerId)},n.onpointermove=x=>{if(!m.has(x.pointerId))return;let p=m.get(x.pointerId),g=[x.clientX,x.clientY];if(m.size===2){let v=[...m.keys()].find(b=>b!==x.pointerId),_=m.get(v),M=Math.hypot(p[0]-_[0],p[1]-_[1]),S=Math.hypot(g[0]-_[0],g[1]-_[1]);a=Fe(a*S/(M||1),.2,7*r),d=99}else l-=(g[0]-p[0])*r/a,h-=(g[1]-p[1])*r/a,d+=Math.abs(g[0]-p[0])+Math.abs(g[1]-p[1]);m.set(x.pointerId,g),f()},n.onpointerup=x=>{if(m.delete(x.pointerId),d<6){let p=(x.clientX*r-o/2)/a+l,g=(x.clientY*r-c/2)/a+h;hi(()=>{Md(),Fh(p*3+at.x0,g*3-at.y1),Xo()})}},n.onwheel=x=>{let p=Math.exp(-x.deltaY*.0013),g=(x.clientX*r-o/2)/a,v=(x.clientY*r-c/2)/a,_=Fe(a*p,.2,7*r);l+=g-g*a/_,h+=v-v*a/_,a=_,f()}}var LM=Bt("#mini").getContext("2d");function NM(){let s=LM,e=360,t=3.1;s.save(),s.clearRect(0,0,e,e),s.beginPath(),s.arc(e/2,e/2,e/2,0,7),s.clip(),s.fillStyle="#1a1d22",s.fillRect(0,0,e,e),s.translate(e/2,e/2+40),s.rotate(ae.yaw-Math.PI),s.scale(t,t);let n=(ae.x-at.x0)/3,i=(ae.z+at.y1)/3,r=88;s.drawImage(va,n-r,i-r,r*2,r*2,-r,-r,r*2,r*2),wt&&(s.strokeStyle="#ffa647",s.lineWidth=2.6,s.lineJoin="round",s.beginPath(),wt.path.forEach((o,c)=>{let a=(o[0]-ae.x)/3,l=(o[2]-ae.z)/3;c?s.lineTo(a,l):s.moveTo(a,l)}),s.stroke()),s.restore(),s.save(),s.translate(e/2,e/2+40),s.fillStyle="#ff5a2c",s.strokeStyle="#fff",s.lineWidth=3,s.beginPath(),s.moveTo(0,-17),s.lineTo(11,12),s.lineTo(0,6),s.lineTo(-11,12),s.closePath(),s.fill(),s.stroke(),s.restore()}var od=0,P0="";function DM(s){if(od-=s,od>0)return;od=.35;let e=Bt("#street");if(!Ee.labels){e.style.opacity=0;return}let t=Rn.nearest(ae.x,ae.z,a=>Rn.names[a.nm][0],1,ae.y),n=t&&t.d<22?Rn.names[t.w.nm]:null;n&&n[0]!==P0&&(P0=n[0],e.children[0].textContent=n[0],e.children[1].textContent=n[1]),e.style.opacity=n?1:0;let i=Math.abs(ae.v)<1.6,r=i?ws.here(ae.x,ae.z,n?.[0]||""):{},o=Ee.lang==="zh",c=[];r.shop&&c.push(o?r.shop.zh:r.shop.en||r.shop.zh),r.num&&n&&c.push(o?`${n[0]}${r.num}\u53F7`:`No. ${r.num}, ${n[1]||n[0]}`),Bt("#addr").innerHTML="",c.forEach(a=>{let l=document.createElement("div");l.textContent=a,Bt("#addr").append(l)}),Bt("#addr").style.opacity=c.length?1:0}var ld=new G,Ah=new G,Ai=new G,Fo=new G,Oo=0,xa=4;function UM(s){let e=ae,t=Q.camSnap;Q.camSnap=!1;let n=Q.mode!=="play"&&Q.mode!=="pause"&&!Q.ride,i=Ee.fov;if(n||Q.mode==="menu"){let o=e.yaw+Math.PI-.38+Math.sin(Q.time*.07)*.14;Ai.set(e.x+Math.sin(o)*4.3,e.y+1.35,e.z+Math.cos(o)*4.3);let c=Tt.aspect,a=c>1.1?1.5:0;Fo.set(e.x+Math.sin(e.yaw)*2+Math.cos(o)*a,e.y+1.45+(c<1?-1.1:0),e.z+Math.cos(e.yaw)*2-Math.sin(o)*a),Oo=e.yaw,i=50}else{Q.time-Q.lastLook>2.2&&!Ss&&e.v>1.2&&(Q.orbit=vt(Q.orbit,0,2.4,s),Q.orbitP=vt(Q.orbitP,0,2.4,s)),Oo=t?e.yaw:ft(Oo+ft(e.yaw-Oo)*(1-Math.exp(-s*(2.6+Math.min(e.v,12)*.28))));let o=Fe(e.v/15,0,1);if(Q.camMode===3&&e.mode==="ride"){let c=e.yaw+Q.orbit,a=1.6;Vs.B.head.getWorldPosition(Ai),Ai.y+=.13,Ai.x+=Math.sin(e.yaw)*.05,Ai.z+=Math.cos(e.yaw)*.05,Fo.set(Ai.x+Math.sin(c)*6,Ai.y-1.75-Q.orbitP*6+e.pitch*4,Ai.z+Math.cos(c)*6),i+=14}else{let[c,a,l]=[[3.9,1.72,1.32],[2.5,1.55,1.38],[7.2,3.3,1.2]][Q.camMode],h=Oo+Math.PI+Q.orbit,f=c+o*.55,u=f*D0(e.x,e.z,e.x+Math.sin(h)*(f+.4),e.z+Math.cos(h)*(f+.4));u=Math.max(.9,Math.min(f,u-.25)),e.y>3&&(u=f),xa=t||u<xa?u:vt(xa,u,3,s);let d=Q.orbitP;Ai.set(e.x+Math.sin(h)*xa*Math.cos(d),e.y+a+Math.sin(d)*xa,e.z+Math.cos(h)*xa*Math.cos(d));let m=2.6+o*3;Fo.set(e.x+Math.sin(h+Math.PI)*m,e.y+l+.02*m-d*.5,e.z+Math.cos(h+Math.PI)*m),i+=o*o*13+(e.sprint?3:0)}}let r=Q.camMode===3&&!n&&e.mode==="ride"?1:1-Math.exp(-s*(n?3:16));if(t?(ld.copy(Ai),Ah.copy(Fo)):(ld.lerp(Ai,r),Ah.lerp(Fo,r)),Tt.position.copy(ld),Ee.shake&&!n){let o=Q.shake*.1+Fe(e.v/18,0,1)**2*.006+e.bump*.1;Tt.position.x+=(Math.sin(Q.time*47)+Math.sin(Q.time*31))*.5*o,Tt.position.y+=Math.sin(Q.time*53)*o}Q.shake=vt(Q.shake,0,5,s),Tt.up.set(0,1,0),Q.free&&(Tt.position.set(...Q.free[0]),Ah.set(...Q.free[1])),Tt.lookAt(Ah),n||Tt.rotateZ(-e.lean*(Q.camMode===3?.35:.1)),Q.fov=t?i:vt(Q.fov,i,4,s),Math.abs(Tt.fov-Q.fov)>.01&&(Tt.fov=Q.fov,Tt.updateProjectionMatrix()),Tt.updateMatrixWorld()}function FM(s){if(!et.uNight.value)return;let e=Ts.lamps,t=et.uLocal.value.x,n=et.uLocal.value.y;for(let o=0;o<e.length;o+=4){let c=e[o+3];e[o+1]>1.5||s(e[o]+Math.sin(c)*2.4,e[o+2]+Math.cos(c)*2.4,14.5,0,3.3,2.2,1.22,0)}let i=Math.floor(ae.x/80),r=Math.floor(ae.z/80);for(let o=-2;o<=2;o++)for(let c=-2;c<=2;c++){let a=Eh.get(i+o+"_"+(r+c));if(a)for(let l of a){let h=Dh.shops,u=h[l+5]*37%100/100,d=u<.55?[1.5,.92,.5]:u<.75?[1.1,1.15,1.2]:u<.85?[1.5,.28,.34]:u<.93?[.3,.75,1.4]:[.35,1.3,.75],m=1.15;s(h[l],h[l+1],h[l+4],Math.atan2(h[l+2],h[l+3]),d[0]*m,d[1]*m,d[2]*m,1)}}for(let o of ts.lights){let c=Math.sin(o.yaw),a=Math.cos(o.yaw);s(o.x+c*o.hl,o.z+a*o.hl,0,o.yaw,2.6,2.4,2.1,2);let l=o.brk?1.5:.5;s(o.x-c*(o.hl+.8),o.z-a*(o.hl+.8),3.4,0,l,l*.05,l*.03,0)}for(let o of Pi.lights||[])o.type==="ebike"&&s(o.x+Math.sin(o.yaw)*.8,o.z+Math.cos(o.yaw)*.8,0,o.yaw,1.5,1.45,1.3,2);for(let o of _r.on||[])if(!o.dim&&o.ty!=="pole"){let c=Math.sin(o.yaw),a=Math.cos(o.yaw);if(o.ty==="panel")o.led&&s(o.x+c*5,o.z+a*5,6+o.W,0,1.5,1.35,1.5,0);else for(let l of[1.3,-1.3])s(o.x+c*l,o.z+a*l,4.2,0,1.3,1.25,1.2,0)}for(let o of ns.on||[]){let c=ns.lamp(o);c&&s(c[0],c[1],6.5,0,2.6,1.7,.9,0)}s(ae.x+Math.sin(ae.yaw)*.4,ae.z+Math.cos(ae.yaw)*.4,0,ae.yaw-ae.steer*.5,...Ee.veh==="ebike"?[3.4,3.3,3]:[1.7,1.6,1.4],2)}var fd=0,Ch=16,Bo=0,Hs=0,zo=!1,Ma=new G,I0=new G;function dd(s){Q.time+=s,et.uTime.value=Q.time,RM(s);let e=Q.mode==="play";if(e){let r=s;for(;r>0;){let o=Math.min(r,.011111111111111112);ae.step(o,Ei),r-=o}IM(s)}else Q.mode==="menu"&&(ae.v=0);Vs.pose(s,{b:ae,x:ae.x,y:ae.y,z:ae.z,yaw:ae.yaw,v:e?ae.v:0,lean:ae.lean,steer:ae.steer,pitch:ae.pitch,pedal:e&&Ei.pedal>.05&&ae.mode==="ride"&&!ae.air,sprint:ae.sprint,air:ae.air,hop:ae.hop,bump:ae.bump,tuck:ae.tuck,look:Q.mode==="menu"?.25*Math.sin(Q.time*.3):Fe(Q.orbit,-1,1)*.3}),Vs.root.visible=!0,Q.mode!=="pause"&&(ts.bikes=Pi.list,ts.update(s,ae,Tt.position,Q.time),Pi.cars=ts.cars,Pi.update(s,ae,Tt.position,Q.time,et.uNight.value>0),ns.update(s,ae,et.uNight.value>0),_r.update(s,ae,ns.todo.length),_r.draw(Tt.position,Ts.lamps),Ci.update(s,ae,Tt.position,Q.time),Ci.trees=Ih.trees,Ih.update(s,rn,ae,Tt.position,Q.time,Ci.piles)),UM(s);let t=Vs.B.head;Q.camMode===3&&e&&ae.mode==="ride"?t.scale.setScalar(.001):t.scale.setScalar(1),Hs%6===0&&rn.update(ae.x,ae.z),Hs%3===0&&Lh.update(ae.x,ae.z),Tt.getWorldDirection(Ma),Ts.update(rn,ae.x,ae.z,Math.atan2(Ma.x,Ma.z),_a),ko.update(s,ae),ws.update(s,ae),(e||Q.mode==="menu")&&(Hs%3===0&&e&&(NM(),Bt("#spd b").textContent=Math.round(Math.abs(ae.v)*3.6),Bt("#spd u").style.width=ae.stam*100+"%"),e&&(DM(s),Q.idle=Math.abs(ae.v)<.1&&ae.mode==="ride"?(Q.idle||0)+s:0,Q.idle>9&&!Q.fhint&&!Ta&&(Q.fhint=1,_d(`<kbd>F</kbd> ${Te("walk")}`,6))));let n=1e9,i=0;for(let r of ts.cars){let o=Math.hypot(r.x-ae.x,r.z-ae.z);o<n&&(n=o,i=r.v)}Kn.update(s,{v:ae.v,air:ae.air,kind:ae.kind,pedal:Ei.pedal>.05||ae.mode!=="ride"||Ee.veh==="ebike",motor:Ee.veh==="ebike"&&ae.mode==="ride"?.35+.65*(Ei.pedal>.05?1:0):0,live:e,night:et.uNight.value>0,near:n,nearV:i}),Q.fade=vt(Q.fade,Q.fadeT??1,9,s)}function pd(){Ot.info.reset(),Ph.dome.position.set(0,0,0),N0.render(Ot,ae.x,ae.z,FM);let s=et.uNight.value>0;if(s)zo=!0;else if(Hs%20===0||Q.force){zo=!1;for(let e of rn.tiles.values())e.raw&&e.wt===void 0&&(e.wt=!e.raw.K.length||e.meshes[0].geometry.attributes.kind.array.includes(7));if(!s){for(let e of rn.tiles.values())if(e.wt&&rn.dist(e.i,e.j,Tt.position.x,Tt.position.z)<260){zo=!0;break}}}s||(I0.set(ae.x,ae.y,ae.z),Ma.y=0,Ma.normalize(),md.update(I0,Ma,et.uSun.value,Q.force>0)),Q.force>0&&Q.force--,Ot.shadowMap.autoUpdate=!1,et.uRefl.value.x=zo?1:0,zo&&Nh.render(Ot,Dt,Tt,s?0:-2.4),Ot.shadowMap.autoUpdate=!0,Ot.setRenderTarget(Vo.main),Ot.setClearColor(0,1),Ot.clear(),Ot.render(Dt,Tt),Q.info=[Ot.info.render.calls,Ot.info.render.triangles],Vo.run(Tt,{exposure:U0.exposure,t:Q.time,speed:Q.mode==="play"?Ji(9,18,ae.v)*.8:0,fade:Q.fade}),Ot.setRenderTarget(null)}var Cn={gl:Ot.getContext(),ms:8,q:null};Cn.ext=Cn.gl.getExtension("EXT_disjoint_timer_query_webgl2");function OM(s){let{gl:e,ext:t}=Cn;if(!t)return s();if(Cn.q)return e.getQueryParameter(Cn.q,e.QUERY_RESULT_AVAILABLE)&&(e.getParameter(t.GPU_DISJOINT_EXT)||(Cn.ms=Yt(Cn.ms,e.getQueryParameter(Cn.q,e.QUERY_RESULT)/1e6,.15)),e.deleteQuery(Cn.q),Cn.q=null),s();let n=e.createQuery();e.beginQuery(t.TIME_ELAPSED_EXT,n),s(),e.endQuery(t.TIME_ELAPSED_EXT),Cn.q=n}function H0(){requestAnimationFrame(H0);let s=performance.now(),e=s-fd;fd=s,Hs++;let t=Math.min(e/1e3,.05);dd(t),OM(pd),e<200&&(Ch=Yt(Ch,e,.04));let n=Cn.ext?Cn.ms:Ch;Ee.auto&&Hs%60===0&&!document.hidden&&(n>(Cn.ext?15:24)&&Q.scale>.55?++Bo>1&&(Q.scale=Math.max(.55,Q.scale-.1),Ho(),Bo=0):n<(Cn.ext?9.5:17.5)&&Q.scale<1?--Bo<-4&&(Q.scale=Math.min(1,Q.scale+.1),Ho(),Bo=0):Bo=0)}window.__game={get S(){return{st:Q,bike:ae,roadSigns:ko,shops:ws,traffic:ts,peds:Ci,cyc:Pi,stalls:ns,ads:_r,leaves:Ih,relief:Lh,ground:rn,graph:Rn,props:Ts,decks:_a,scene:Dt,cam:Tt,rider:Vs,renderer:Ot,post:Vo,G:et,opt:Ee,mirror:Nh,get fps(){return 1e3/Ch},gpu:Cn}},tick:dd,render:pd,setMode:Wo,goPlace:qo,putAt:Fh,settle:gd,inp:Ei,setVeh:Oh,swap:xd,play:Xo,home:Ri,trip:hi,startRoute:s=>Yo(Do[s]),route:()=>wt&&wt.path,step(s=1,e=1/30){for(let t=0;t<s;t++)Hs++,dd(e);pd()},view(s,e,t=!0){let n=ae,i=r=>{let o=Math.sin(n.yaw),c=Math.cos(n.yaw);return t?[n.x+r[2]*o+r[0]*c,n.y+r[1],n.z+r[2]*c-r[0]*o]:r};Q.free=s?[i(s),i(e)]:null},frameInc(){Hs++}};wM().catch(s=>{console.error(s),Bt("#lm").textContent=String(s.message||s)});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
