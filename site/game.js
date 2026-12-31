var Sp=0,wu=1,wp=2;var rr=1,Tp=2,ta=3,Vi=0,vn=1,me=2,ar=0,ea=1,lo=2,Tu=3,Au=4,Jl=5;var or=100,Ap=101,Ep=102,Rp=103,Cp=104,Pp=200,co=201,Ip=202,Lp=203,Eu=204,Ru=205,Np=206,Dp=207,Up=208,Fp=209,Op=210,Bp=211,zp=212,kp=213,Gp=214,Rl=0,Cl=1,Pl=2,Or=3,Il=4,Ll=5,Nl=6,Dl=7,Cu=0,Vp=1,Hp=2,ii=0,Pu=1,Iu=2,Lu=3,Nu=4,Du=5,Uu=6,Fu=7,fu="attached",Wp="detached",Ou=300,xs=301,Fs=302,lr=303,ho=304,vi=1e3,Dn=1001,Br=1002,Le=1003,na=1004;var uo=1005;var Ce=1006,jl=1007;var ln=1008;var Gn=1009,Bu=1010,zu=1011,ia=1012,Ql=1013,$n=1014,pn=1015,tn=1016,tc=1017,ec=1018,cr=1020,ku=35902,Gu=35899,Vu=1021,Hu=1022,sn=1023,Oi=1026,Hi=1027,nc=1028,ic=1029,Os=1030,sc=1031;var rc=1033,fo=33776,po=33777,mo=33778,go=33779,ac=35840,oc=35841,lc=35842,cc=35843,hc=36196,uc=37492,fc=37496,dc=37488,pc=37489,xo=37490,mc=37491,gc=37808,xc=37809,vc=37810,yc=37811,_c=37812,Mc=37813,bc=37814,Sc=37815,wc=37816,Tc=37817,Ac=37818,Ec=37819,Rc=37820,Cc=37821,Pc=36492,Ic=36494,Lc=36495,Nc=36283,Dc=36284,vo=36285,Uc=36286;var js=2300,Qs=2301,Al=2302,du=2303,pu=2400,mu=2401,gu=2402,qp=2500;var Wu=0,yo=1,sa=2,Xp=3200;var Fc=0,Yp=1,si="",Me="srgb",Un="srgb-linear",za="linear",be="srgb";var El=7680;var $p=519,Zp=512,Kp=513,Jp=514,qu=515,jp=516,Qp=517,Xu=518,Yu=519,$u=35044,Wi=35048;var Zu="300 es",Qn=2e3,zr=2001;function $0(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var Z0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Z0.Float16Array=Float16Array);function K0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function kr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function tm(){let s=kr("canvas");return s.style.display="block",s}var Dd={},Gr=null;function ka(...s){let t="THREE."+s.shift();Gr?Gr("log",t,...s):console.log(t,...s)}function em(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Dt(...s){s=em(s);let t="THREE."+s.shift();if(Gr)Gr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function qt(...s){s=em(s);let t="THREE."+s.shift();if(Gr)Gr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function ti(...s){let t=s.join(" ");t in Dd||(Dd[t]=!0,Dt(...s))}function nm(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var im={[Rl]:Rl,[Pl]:Nl,[Il]:Il,[Or]:Ll,[Cl]:Cl,[Nl]:Pl,[Dl]:Dl,[Ll]:Or},Bi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ud=1234567,Oa=Math.PI/180,tr=180/Math.PI;function qi(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mn[s&255]+Mn[s>>8&255]+Mn[s>>16&255]+Mn[s>>24&255]+"-"+Mn[t&255]+Mn[t>>8&255]+"-"+Mn[t>>16&15|64]+Mn[t>>24&255]+"-"+Mn[e&63|128]+Mn[e>>8&255]+"-"+Mn[e>>16&255]+Mn[e>>24&255]+Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]).toLowerCase()}function ce(s,t,e){return Math.max(t,Math.min(e,s))}function Ku(s,t){return(s%t+t)%t}function J0(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function j0(s,t,e){return s!==t?(e-s)/(t-s):0}function Ba(s,t,e){return(1-e)*s+e*t}function Q0(s,t,e,n){return Ba(s,t,1-Math.exp(-e*n))}function tg(s,t=1){return t-Math.abs(Ku(s,t*2)-t)}function eg(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function ng(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function ig(s,t){return s+Math.floor(Math.random()*(t-s+1))}function sg(s,t){return s+Math.random()*(t-s)}function rg(s){return s*(.5-Math.random())}function ag(s){s!==void 0&&(Ud=s);let t=Ud+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function og(s){return s*Oa}function lg(s){return s*tr}function cg(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function hg(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function _o(s){return Math.pow(2,Math.floor(Math.log2(s)))}function ug(s,t,e,n,i){let r=Math.cos,o=Math.sin,c=r(e/2),a=o(e/2),l=r((t+n)/2),h=o((t+n)/2),f=r((t-n)/2),u=o((t-n)/2),d=r((n-t)/2),m=o((n-t)/2);switch(i){case"XYX":s.set(c*h,a*f,a*u,c*l);break;case"YZY":s.set(a*u,c*h,a*f,c*l);break;case"ZXZ":s.set(a*f,a*u,c*h,c*l);break;case"XZX":s.set(c*h,a*m,a*d,c*l);break;case"YXY":s.set(a*d,c*h,a*m,c*l);break;case"ZYZ":s.set(a*m,a*d,c*h,c*l);break;default:Dt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Oc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ju(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Oc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function ju(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Oc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Bc={DEG2RAD:Oa,RAD2DEG:tr,generateUUID:qi,clamp:ce,euclideanModulo:Ku,mapLinear:J0,inverseLerp:j0,lerp:Ba,damp:Q0,pingpong:tg,smoothstep:eg,smootherstep:ng,randInt:ig,randFloat:sg,randFloatSpread:rg,seededRandom:ag,degToRad:og,radToDeg:lg,isPowerOfTwo:cg,ceilPowerOfTwo:hg,floorPowerOfTwo:_o,setQuaternionFromProperEuler:ug,normalize:ju,denormalize:Ju},zt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},he=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,c){let a=n[i+0],l=n[i+1],h=n[i+2],f=n[i+3],u=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(f!==x||a!==u||l!==d||h!==m){let p=a*u+l*d+h*m+f*x;p<0&&(u=-u,d=-d,m=-m,x=-x,p=-p);let g=1-c;if(p<.9995){let v=Math.acos(p),_=Math.sin(v);g=Math.sin(g*v)/_,c=Math.sin(c*v)/_,a=a*g+u*c,l=l*g+d*c,h=h*g+m*c,f=f*g+x*c}else{a=a*g+u*c,l=l*g+d*c,h=h*g+m*c,f=f*g+x*c;let v=1/Math.sqrt(a*a+l*l+h*h+f*f);a*=v,l*=v,h*=v,f*=v}}t[e]=a,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,r,o){let c=n[i],a=n[i+1],l=n[i+2],h=n[i+3],f=r[o],u=r[o+1],d=r[o+2],m=r[o+3];return t[e]=c*m+h*f+a*d-l*u,t[e+1]=a*m+h*u+l*f-c*d,t[e+2]=l*m+h*d+c*u-a*f,t[e+3]=h*m-c*f-a*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,c=Math.cos,a=Math.sin,l=c(n/2),h=c(i/2),f=c(r/2),u=a(n/2),d=a(i/2),m=a(r/2);switch(o){case"XYZ":this._x=u*h*f+l*d*m,this._y=l*d*f-u*h*m,this._z=l*h*m+u*d*f,this._w=l*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+l*d*m,this._y=l*d*f-u*h*m,this._z=l*h*m-u*d*f,this._w=l*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-l*d*m,this._y=l*d*f+u*h*m,this._z=l*h*m+u*d*f,this._w=l*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-l*d*m,this._y=l*d*f+u*h*m,this._z=l*h*m-u*d*f,this._w=l*h*f+u*d*m;break;case"YZX":this._x=u*h*f+l*d*m,this._y=l*d*f+u*h*m,this._z=l*h*m-u*d*f,this._w=l*h*f-u*d*m;break;case"XZY":this._x=u*h*f-l*d*m,this._y=l*d*f-u*h*m,this._z=l*h*m+u*d*f,this._w=l*h*f+u*d*m;break;default:Dt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],c=e[5],a=e[9],l=e[2],h=e[6],f=e[10],u=n+c+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-a)*d,this._y=(r-l)*d,this._z=(o-i)*d}else if(n>c&&n>f){let d=2*Math.sqrt(1+n-c-f);this._w=(h-a)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+l)/d}else if(c>f){let d=2*Math.sqrt(1+c-n-f);this._w=(r-l)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(a+h)/d}else{let d=2*Math.sqrt(1+f-n-c);this._w=(o-i)/d,this._x=(r+l)/d,this._y=(a+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,c=e._x,a=e._y,l=e._z,h=e._w;return this._x=n*h+o*c+i*l-r*a,this._y=i*h+o*a+r*c-n*l,this._z=r*h+o*l+n*a-i*c,this._w=o*h-n*c-i*a-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,c=this.dot(t);c<0&&(n=-n,i=-i,r=-r,o=-o,c=-c);let a=1-e;if(c<.9995){let l=Math.acos(c),h=Math.sin(l);a=Math.sin(a*l)/h,e=Math.sin(e*l)/h,this._x=this._x*a+n*e,this._y=this._y*a+i*e,this._z=this._z*a+r*e,this._w=this._w*a+o*e,this._onChangeCallback()}else this._x=this._x*a+n*e,this._y=this._y*a+i*e,this._z=this._z*a+r*e,this._w=this._w*a+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Fd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Fd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,c=t.z,a=t.w,l=2*(o*i-c*n),h=2*(c*e-r*i),f=2*(r*n-o*e);return this.x=e+a*l+o*f-c*h,this.y=n+a*h+c*l-r*f,this.z=i+a*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,c=e.y,a=e.z;return this.x=i*a-r*c,this.y=r*o-n*a,this.z=n*c-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return kh.copy(this).projectOnVector(t),this.sub(kh)}reflect(t){return this.sub(kh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},kh=new G,Fd=new he,Jt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,r,o,c,a,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,c,a,l)}set(t,e,n,i,r,o,c,a,l){let h=this.elements;return h[0]=t,h[1]=i,h[2]=c,h[3]=e,h[4]=r,h[5]=a,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],c=n[3],a=n[6],l=n[1],h=n[4],f=n[7],u=n[2],d=n[5],m=n[8],x=i[0],p=i[3],g=i[6],v=i[1],_=i[4],M=i[7],S=i[2],b=i[5],y=i[8];return r[0]=o*x+c*v+a*S,r[3]=o*p+c*_+a*b,r[6]=o*g+c*M+a*y,r[1]=l*x+h*v+f*S,r[4]=l*p+h*_+f*b,r[7]=l*g+h*M+f*y,r[2]=u*x+d*v+m*S,r[5]=u*p+d*_+m*b,r[8]=u*g+d*M+m*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],c=t[5],a=t[6],l=t[7],h=t[8];return e*o*h-e*c*l-n*r*h+n*c*a+i*r*l-i*o*a}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],c=t[5],a=t[6],l=t[7],h=t[8],f=h*o-c*l,u=c*a-h*r,d=l*r-o*a,m=e*f+n*u+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=f*x,t[1]=(i*l-h*n)*x,t[2]=(c*n-i*o)*x,t[3]=u*x,t[4]=(h*e-i*a)*x,t[5]=(i*r-c*e)*x,t[6]=d*x,t[7]=(n*a-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,c){let a=Math.cos(r),l=Math.sin(r);return this.set(n*a,n*l,-n*(a*o+l*c)+o+t,-i*l,i*a,-i*(-l*o+a*c)+c+e,0,0,1),this}scale(t,e){return ti("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Gh.makeScale(t,e)),this}rotate(t){return ti("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Gh.makeRotation(-t)),this}translate(t,e){return ti("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Gh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Gh=new Jt,Od=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bd=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fg(){let s={enabled:!0,workingColorSpace:Un,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===be&&(i.r=hs(i.r),i.g=hs(i.g),i.b=hs(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===be&&(i.r=Fr(i.r),i.g=Fr(i.g),i.b=Fr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===si?za:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Un]:{primaries:t,whitePoint:n,transfer:za,toXYZ:Od,fromXYZ:Bd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Me},outputColorSpaceConfig:{drawingBufferColorSpace:Me}},[Me]:{primaries:t,whitePoint:n,transfer:be,toXYZ:Od,fromXYZ:Bd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Me}}}),s}var le=fg();function hs(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Fr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var br,Ul=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{br===void 0&&(br=kr("canvas")),br.width=t.width,br.height=t.height;let i=br.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=br}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=kr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=hs(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(hs(e[n]/255)*255):e[n]=hs(e[n]);return{data:e,width:t.width,height:t.height}}else return Dt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},dg=0,Vr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=qi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,c=i.length;o<c;o++)i[o].isDataTexture?r.push(Vh(i[o].image)):r.push(Vh(i[o]))}else r=Vh(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Vh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ul.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Dt("Texture: Unable to serialize Texture."),{})}var pg=0,Hh=new G,Qe=class s extends Bi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Dn,i=Dn,r=Ce,o=ln,c=sn,a=Gn,l=s.DEFAULT_ANISOTROPY,h=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pg++}),this.uuid=qi(),this.name="",this.source=new Vr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=c,this.internalFormat=null,this.type=a,this.offset=new zt(0,0),this.repeat=new zt(1,1),this.center=new zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Hh).x}get height(){return this.source.getSize(Hh).y}get depth(){return this.source.getSize(Hh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Dt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Dt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ou)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case vi:t.x=t.x-Math.floor(t.x);break;case Dn:t.x=t.x<0?0:1;break;case Br:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case vi:t.y=t.y-Math.floor(t.y);break;case Dn:t.y=t.y<0?0:1;break;case Br:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Qe.DEFAULT_IMAGE=null;Qe.DEFAULT_MAPPING=Ou;Qe.DEFAULT_ANISOTROPY=1;var pe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ce(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,a=t.elements,l=a[0],h=a[4],f=a[8],u=a[1],d=a[5],m=a[9],x=a[2],p=a[6],g=a[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(m+p)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,M=(d+1)/2,S=(g+1)/2,b=(h+u)/4,y=(f+x)/4,T=(m+p)/4;return _>M&&_>S?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=b/n,r=y/n):M>S?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=b/i,r=T/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=y/r,i=T/r),this.set(n,i,r,e),this}let v=Math.sqrt((p-m)*(p-m)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(p-m)/v,this.y=(f-x)/v,this.z=(u-h)/v,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Fl=class extends Bi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ce,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Qe({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ce,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let c=this.textures[r],a=c.images?c.images[0]:c.image;a.width=t,a.height=e,a.depth=n,c.isData3DTexture!==!0&&(c.isArrayTexture=a.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Vr(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},He=class extends Fl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},er=class extends Qe{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Le,this.minFilter=Le,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ol=class extends Qe{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Le,this.minFilter=Le,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var At=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,r,o,c,a,l,h,f,u,d,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,c,a,l,h,f,u,d,m,x,p)}set(t,e,n,i,r,o,c,a,l,h,f,u,d,m,x,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=c,g[13]=a,g[2]=l,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Sr.setFromMatrixColumn(t,0).length(),r=1/Sr.setFromMatrixColumn(t,1).length(),o=1/Sr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),c=Math.sin(n),a=Math.cos(i),l=Math.sin(i),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,m=c*h,x=c*f;e[0]=a*h,e[4]=-a*f,e[8]=l,e[1]=d+m*l,e[5]=u-x*l,e[9]=-c*a,e[2]=x-u*l,e[6]=m+d*l,e[10]=o*a}else if(t.order==="YXZ"){let u=a*h,d=a*f,m=l*h,x=l*f;e[0]=u+x*c,e[4]=m*c-d,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-c,e[2]=d*c-m,e[6]=x+u*c,e[10]=o*a}else if(t.order==="ZXY"){let u=a*h,d=a*f,m=l*h,x=l*f;e[0]=u-x*c,e[4]=-o*f,e[8]=m+d*c,e[1]=d+m*c,e[5]=o*h,e[9]=x-u*c,e[2]=-o*l,e[6]=c,e[10]=o*a}else if(t.order==="ZYX"){let u=o*h,d=o*f,m=c*h,x=c*f;e[0]=a*h,e[4]=m*l-d,e[8]=u*l+x,e[1]=a*f,e[5]=x*l+u,e[9]=d*l-m,e[2]=-l,e[6]=c*a,e[10]=o*a}else if(t.order==="YZX"){let u=o*a,d=o*l,m=c*a,x=c*l;e[0]=a*h,e[4]=x-u*f,e[8]=m*f+d,e[1]=f,e[5]=o*h,e[9]=-c*h,e[2]=-l*h,e[6]=d*f+m,e[10]=u-x*f}else if(t.order==="XZY"){let u=o*a,d=o*l,m=c*a,x=c*l;e[0]=a*h,e[4]=-f,e[8]=l*h,e[1]=u*f+x,e[5]=o*h,e[9]=d*f-m,e[2]=m*f-d,e[6]=c*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(mg,t,gg)}lookAt(t,e,n){let i=this.elements;return Wn.subVectors(t,e),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),Rs.crossVectors(n,Wn),Rs.lengthSq()===0&&(Math.abs(n.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),Rs.crossVectors(n,Wn)),Rs.normalize(),Ko.crossVectors(Wn,Rs),i[0]=Rs.x,i[4]=Ko.x,i[8]=Wn.x,i[1]=Rs.y,i[5]=Ko.y,i[9]=Wn.y,i[2]=Rs.z,i[6]=Ko.z,i[10]=Wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],c=n[4],a=n[8],l=n[12],h=n[1],f=n[5],u=n[9],d=n[13],m=n[2],x=n[6],p=n[10],g=n[14],v=n[3],_=n[7],M=n[11],S=n[15],b=i[0],y=i[4],T=i[8],D=i[12],E=i[1],U=i[5],O=i[9],w=i[13],C=i[2],N=i[6],R=i[10],A=i[14],P=i[3],F=i[7],B=i[11],V=i[15];return r[0]=o*b+c*E+a*C+l*P,r[4]=o*y+c*U+a*N+l*F,r[8]=o*T+c*O+a*R+l*B,r[12]=o*D+c*w+a*A+l*V,r[1]=h*b+f*E+u*C+d*P,r[5]=h*y+f*U+u*N+d*F,r[9]=h*T+f*O+u*R+d*B,r[13]=h*D+f*w+u*A+d*V,r[2]=m*b+x*E+p*C+g*P,r[6]=m*y+x*U+p*N+g*F,r[10]=m*T+x*O+p*R+g*B,r[14]=m*D+x*w+p*A+g*V,r[3]=v*b+_*E+M*C+S*P,r[7]=v*y+_*U+M*N+S*F,r[11]=v*T+_*O+M*R+S*B,r[15]=v*D+_*w+M*A+S*V,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],c=t[5],a=t[9],l=t[13],h=t[2],f=t[6],u=t[10],d=t[14],m=t[3],x=t[7],p=t[11],g=t[15],v=a*d-l*u,_=c*d-l*f,M=c*u-a*f,S=o*d-l*h,b=o*u-a*h,y=o*f-c*h;return e*(x*v-p*_+g*M)-n*(m*v-p*S+g*b)+i*(m*_-x*S+g*y)-r*(m*M-x*b+p*y)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],o=t[5],c=t[9],a=t[2],l=t[6],h=t[10];return e*(o*h-c*l)-n*(r*h-c*a)+i*(r*l-o*a)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],c=t[5],a=t[6],l=t[7],h=t[8],f=t[9],u=t[10],d=t[11],m=t[12],x=t[13],p=t[14],g=t[15],v=e*c-n*o,_=e*a-i*o,M=e*l-r*o,S=n*a-i*c,b=n*l-r*c,y=i*l-r*a,T=h*x-f*m,D=h*p-u*m,E=h*g-d*m,U=f*p-u*x,O=f*g-d*x,w=u*g-d*p,C=v*w-_*O+M*U+S*E-b*D+y*T;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/C;return t[0]=(c*w-a*O+l*U)*N,t[1]=(i*O-n*w-r*U)*N,t[2]=(x*y-p*b+g*S)*N,t[3]=(u*b-f*y-d*S)*N,t[4]=(a*E-o*w-l*D)*N,t[5]=(e*w-i*E+r*D)*N,t[6]=(p*M-m*y-g*_)*N,t[7]=(h*y-u*M+d*_)*N,t[8]=(o*O-c*E+l*T)*N,t[9]=(n*E-e*O-r*T)*N,t[10]=(m*b-x*M+g*v)*N,t[11]=(f*M-h*b-d*v)*N,t[12]=(c*D-o*U-a*T)*N,t[13]=(e*U-n*D+i*T)*N,t[14]=(x*_-m*S-p*v)*N,t[15]=(h*S-f*_+u*v)*N,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,c=t.y,a=t.z,l=r*o,h=r*c;return this.set(l*o+n,l*c-i*a,l*a+i*c,0,l*c+i*a,h*c+n,h*a-i*o,0,l*a-i*c,h*a+i*o,r*a*a+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,c=e._z,a=e._w,l=r+r,h=o+o,f=c+c,u=r*l,d=r*h,m=r*f,x=o*h,p=o*f,g=c*f,v=a*l,_=a*h,M=a*f,S=n.x,b=n.y,y=n.z;return i[0]=(1-(x+g))*S,i[1]=(d+M)*S,i[2]=(m-_)*S,i[3]=0,i[4]=(d-M)*b,i[5]=(1-(u+g))*b,i[6]=(p+v)*b,i[7]=0,i[8]=(m+_)*y,i[9]=(p-v)*y,i[10]=(1-(u+x))*y,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Sr.set(i[0],i[1],i[2]).length(),c=Sr.set(i[4],i[5],i[6]).length(),a=Sr.set(i[8],i[9],i[10]).length();r<0&&(o=-o),di.copy(this);let l=1/o,h=1/c,f=1/a;return di.elements[0]*=l,di.elements[1]*=l,di.elements[2]*=l,di.elements[4]*=h,di.elements[5]*=h,di.elements[6]*=h,di.elements[8]*=f,di.elements[9]*=f,di.elements[10]*=f,e.setFromRotationMatrix(di),n.x=o,n.y=c,n.z=a,this}makePerspective(t,e,n,i,r,o,c=Qn,a=!1){let l=this.elements,h=2*r/(e-t),f=2*r/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i),m,x;if(a)m=r/(o-r),x=o*r/(o-r);else if(c===Qn)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(c===zr)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,o,c=Qn,a=!1){let l=this.elements,h=2/(e-t),f=2/(n-i),u=-(e+t)/(e-t),d=-(n+i)/(n-i),m,x;if(a)m=1/(o-r),x=o/(o-r);else if(c===Qn)m=-2/(o-r),x=-(o+r)/(o-r);else if(c===zr)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Sr=new G,di=new At,mg=new G(0,0,0),gg=new G(1,1,1),Rs=new G,Ko=new G,Wn=new G,zd=new At,kd=new he,Fn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],c=i[8],a=i[1],l=i[5],h=i[9],f=i[2],u=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(ce(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(c,d),this._z=Math.atan2(a,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ce(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-ce(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(c,d));break;case"XZY":this._z=Math.asin(-ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(c,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Dt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return zd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return kd.setFromEuler(this),this.setFromQuaternion(kd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fn.DEFAULT_ORDER="XYZ";var Ga=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},xg=0,Gd=new G,wr=new he,is=new At,Jo=new G,Ea=new G,vg=new G,yg=new he,Vd=new G(1,0,0),Hd=new G(0,1,0),Wd=new G(0,0,1),qd={type:"added"},_g={type:"removed"},Tr={type:"childadded",child:null},Wh={type:"childremoved",child:null},qh=!0,Xh=!0,We=class s extends Bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xg++}),this.uuid=qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new G,e=new Fn,n=new he,i=new G(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new At},normalMatrix:{value:new Jt}}),this.matrix=new At,this.matrixWorld=new At,this.matrixAutoUpdate=qh,this.matrixWorldAutoUpdate=Xh,this.matrixWorldNeedsUpdate=!1,this.layers=new Ga,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return wr.setFromAxisAngle(t,e),this.quaternion.multiply(wr),this}rotateOnWorldAxis(t,e){return wr.setFromAxisAngle(t,e),this.quaternion.premultiply(wr),this}rotateX(t){return this.rotateOnAxis(Vd,t)}rotateY(t){return this.rotateOnAxis(Hd,t)}rotateZ(t){return this.rotateOnAxis(Wd,t)}translateOnAxis(t,e){return Gd.copy(t).applyQuaternion(this.quaternion),this.position.add(Gd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Vd,t)}translateY(t){return this.translateOnAxis(Hd,t)}translateZ(t){return this.translateOnAxis(Wd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(is.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Jo.copy(t):Jo.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?is.lookAt(Ea,Jo,this.up):is.lookAt(Jo,Ea,this.up),this.quaternion.setFromRotationMatrix(is),i&&(is.extractRotation(i.matrixWorld),wr.setFromRotationMatrix(is),this.quaternion.premultiply(wr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(qd),Tr.child=t,this.dispatchEvent(Tr),Tr.child=null):qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(_g),Wh.child=t,this.dispatchEvent(Wh),Wh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),is.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),is.multiply(t.parent.matrixWorld)),t.applyMatrix4(is),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(qd),Tr.child=t,this.dispatchEvent(Tr),Tr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ea,t,vg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ea,yg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,c=r.length;o<c;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(c=>({...c})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(c,a){return c[a.uuid]===void 0&&(c[a.uuid]=a.toJSON(t)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let a=c.shapes;if(Array.isArray(a))for(let l=0,h=a.length;l<h;l++){let f=a[l];r(t.shapes,f)}else r(t.shapes,a)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let a=0,l=this.material.length;a<l;a++)c.push(r(t.materials,this.material[a]));i.material=c}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let c=0;c<this.children.length;c++)i.children.push(this.children[c].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let c=0;c<this.animations.length;c++){let a=this.animations[c];i.animations.push(r(t.animations,a))}}if(e){let c=o(t.geometries),a=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),m=o(t.nodes);c.length>0&&(n.geometries=c),a.length>0&&(n.materials=a),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(c){let a=[];for(let l in c){let h=c[l];delete h.metadata,a.push(h)}return a}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ti('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),qh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ti('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),qh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ti('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Xh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ti('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Xh=t}};We.DEFAULT_UP=new G(0,1,0);var Ve=class extends We{constructor(){super(),this.isGroup=!0,this.type="Group"}},Mg={type:"move"},Hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,c=this._targetRay,a=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),g=this._getHandJoint(l,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,m=.005;l.inputState.pinching&&u>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else a!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:t,target:this})));c!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(c.matrix.fromArray(i.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,i.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(i.linearVelocity)):c.hasLinearVelocity=!1,i.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(i.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(Mg)))}return c!==null&&(c.visible=i!==null),a!==null&&(a.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ve;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},sm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},Ys={h:0,s:0,l:0};function Yh(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Lt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Me){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=le.workingColorSpace){if(t=Ku(t,1),e=ce(e,0,1),n=ce(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Yh(o,r,t+1/3),this.g=Yh(o,r,t),this.b=Yh(o,r,t-1/3)}return le.colorSpaceToWorking(this,i),this}setStyle(t,e=Me){function n(r){r!==void 0&&parseFloat(r)<1&&Dt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],c=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Dt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Dt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Me){let n=sm[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Dt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=hs(t.r),this.g=hs(t.g),this.b=hs(t.b),this}copyLinearToSRGB(t){return this.r=Fr(t.r),this.g=Fr(t.g),this.b=Fr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Me){return le.workingToColorSpace(bn.copy(this),t),Math.round(ce(bn.r*255,0,255))*65536+Math.round(ce(bn.g*255,0,255))*256+Math.round(ce(bn.b*255,0,255))}getHexString(t=Me){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(bn.copy(this),e);let n=bn.r,i=bn.g,r=bn.b,o=Math.max(n,i,r),c=Math.min(n,i,r),a,l,h=(c+o)/2;if(c===o)a=0,l=0;else{let f=o-c;switch(l=h<=.5?f/(o+c):f/(2-o-c),o){case n:a=(i-r)/f+(i<r?6:0);break;case i:a=(r-n)/f+2;break;case r:a=(n-i)/f+4;break}a/=6}return t.h=a,t.s=l,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(bn.copy(this),e),t.r=bn.r,t.g=bn.g,t.b=bn.b,t}getStyle(t=Me){le.workingToColorSpace(bn.copy(this),t);let e=bn.r,n=bn.g,i=bn.b;return t!==Me?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(pi),this.setHSL(pi.h+t,pi.s+e,pi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(pi),t.getHSL(Ys),pi.s===0&&(pi.h=Ys.h),Ys.s===0&&(Ys.h=pi.h);let n=Ba(pi.h,Ys.h,e),i=Ba(pi.s,Ys.s,e),r=Ba(pi.l,Ys.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new Lt;Lt.NAMES=sm;var Va=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Lt(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},us=class extends We{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},mi=new G,ss=new G,$h=new G,rs=new G,Ar=new G,Er=new G,Xd=new G,Zh=new G,Kh=new G,Jh=new G,jh=new pe,Qh=new pe,tu=new pe,Ha=class s{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),mi.subVectors(t,e),i.cross(mi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){mi.subVectors(i,e),ss.subVectors(n,e),$h.subVectors(t,e);let o=mi.dot(mi),c=mi.dot(ss),a=mi.dot($h),l=ss.dot(ss),h=ss.dot($h),f=o*l-c*c;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(l*a-c*h)*u,m=(o*h-c*a)*u;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,rs)===null?!1:rs.x>=0&&rs.y>=0&&rs.x+rs.y<=1}static getInterpolation(t,e,n,i,r,o,c,a){return this.getBarycoord(t,e,n,i,rs)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,rs.x),a.addScaledVector(o,rs.y),a.addScaledVector(c,rs.z),a)}static getInterpolatedAttribute(t,e,n,i,r,o){return jh.setScalar(0),Qh.setScalar(0),tu.setScalar(0),jh.fromBufferAttribute(t,e),Qh.fromBufferAttribute(t,n),tu.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(jh,r.x),o.addScaledVector(Qh,r.y),o.addScaledVector(tu,r.z),o}static isFrontFacing(t,e,n,i){return mi.subVectors(n,e),ss.subVectors(t,e),mi.cross(ss).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mi.subVectors(this.c,this.b),ss.subVectors(this.a,this.b),mi.cross(ss).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,c;Ar.subVectors(i,n),Er.subVectors(r,n),Zh.subVectors(t,n);let a=Ar.dot(Zh),l=Er.dot(Zh);if(a<=0&&l<=0)return e.copy(n);Kh.subVectors(t,i);let h=Ar.dot(Kh),f=Er.dot(Kh);if(h>=0&&f<=h)return e.copy(i);let u=a*f-h*l;if(u<=0&&a>=0&&h<=0&&a-h>0)return o=a/(a-h),e.copy(n).addScaledVector(Ar,o);Jh.subVectors(t,r);let d=Ar.dot(Jh),m=Er.dot(Jh);if(m>=0&&d<=m)return e.copy(r);let x=d*l-a*m;if(x<=0&&l>=0&&m<=0)return c=l/(l-m),e.copy(n).addScaledVector(Er,c);let p=h*m-d*f;if(p<=0&&f-h>=0&&d-m>=0)return Xd.subVectors(r,i),c=(f-h)/(f-h+(d-m)),e.copy(i).addScaledVector(Xd,c);let g=1/(p+x+u);return o=x*g,c=u*g,e.copy(n).addScaledVector(Ar,o).addScaledVector(Er,c)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Xn=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(gi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(gi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=gi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,c=r.count;o<c;o++)t.isMesh===!0?t.getVertexPosition(o,gi):gi.fromBufferAttribute(r,o),gi.applyMatrix4(t.matrixWorld),this.expandByPoint(gi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),jo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),jo.copy(n.boundingBox)),jo.applyMatrix4(t.matrixWorld),this.union(jo)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,gi),gi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ra),Qo.subVectors(this.max,Ra),Rr.subVectors(t.a,Ra),Cr.subVectors(t.b,Ra),Pr.subVectors(t.c,Ra),!eu(bg,Rr,Cr,Pr,Qo)))return!1;Cs.subVectors(Cr,Rr),Ps.subVectors(Pr,Cr),$s.subVectors(Rr,Pr);let e=[0,-Cs.z,Cs.y,0,-Ps.z,Ps.y,0,-$s.z,$s.y,Cs.z,0,-Cs.x,Ps.z,0,-Ps.x,$s.z,0,-$s.x,-Cs.y,Cs.x,0,-Ps.y,Ps.x,0,-$s.y,$s.x,0];return eu(e,Rr,Cr,Pr,Qo)?(tl.crossVectors(Cs,Ps),e=[tl.x,tl.y,tl.z],eu(e,Rr,Cr,Pr,Qo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(as[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),as[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),as[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),as[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),as[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),as[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),as[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),as[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(as),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},as=[new G,new G,new G,new G,new G,new G,new G,new G],gi=new G,jo=new Xn,Rr=new G,Cr=new G,Pr=new G,Cs=new G,Ps=new G,$s=new G,Ra=new G,Qo=new G,tl=new G,Zs=new G,bg=[1,0,0,0,1,0,0,0,1];function eu(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Zs.fromArray(s,r);let c=i.x*Math.abs(Zs.x)+i.y*Math.abs(Zs.y)+i.z*Math.abs(Zs.z),a=t.dot(Zs),l=e.dot(Zs),h=n.dot(Zs);if(Math.max(-Math.max(a,l,h),Math.min(a,l,h))>c)return!1}return!0}var nn=new G,el=new zt,Sg=0,Zt=class extends Bi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=$u,this.updateRanges=[],this.gpuType=pn,this.version=0,this._normalizationScale=t!==void 0?Oc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)el.fromBufferAttribute(this,e),el.applyMatrix3(t),this.setXY(e,el.x,el.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix3(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ju(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ju(t,this.array)}};var Wr=class extends Zt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var qr=class extends Zt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Vt=class extends Zt{constructor(t,e,n){super(new Float32Array(t),e,n)}},wg=new Xn,Ca=new G,nu=new G,Bn=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):wg.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ca.subVectors(t,this.center);let e=Ca.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ca,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(nu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ca.copy(t.center).add(nu)),this.expandByPoint(Ca.copy(t.center).sub(nu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Tg=0,jn=new At,iu=new We,Ir=new G,qn=new Xn,Pa=new Xn,Di=new G,nl=new G,il=new G,re=class s extends Bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new($0(t)?qr:Wr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return jn.makeRotationFromQuaternion(t),this.applyMatrix4(jn),this}rotateX(t){return jn.makeRotationX(t),this.applyMatrix4(jn),this}rotateY(t){return jn.makeRotationY(t),this.applyMatrix4(jn),this}rotateZ(t){return jn.makeRotationZ(t),this.applyMatrix4(jn),this}translate(t,e,n){return jn.makeTranslation(t,e,n),this.applyMatrix4(jn),this}scale(t,e,n){return jn.makeScale(t,e,n),this.applyMatrix4(jn),this}lookAt(t){return iu.lookAt(t),iu.updateMatrix(),this.applyMatrix4(iu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ir).negate(),this.translate(Ir.x,Ir.y,Ir.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Vt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Dt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];qn.setFromBufferAttribute(r),this.morphTargetsRelative?(nl.addVectors(this.boundingBox.min,qn.min),il.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(nl),this.boundingBox.expandByPoint(il)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(qn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let c=e[r];Pa.setFromBufferAttribute(c),this.morphTargetsRelative?(nl.addVectors(qn.min,Pa.min),il.addVectors(qn.max,Pa.max),qn.expandByPoint(nl),qn.expandByPoint(il)):(qn.expandByPoint(Pa.min),qn.expandByPoint(Pa.max))}qn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Di.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Di));if(e)for(let r=0,o=e.length;r<o;r++){let c=e[r],a=this.morphTargetsRelative;for(let l=0,h=c.count;l<h;l++)Di.fromBufferAttribute(c,l),a&&(Ir.fromBufferAttribute(t,l),Di.add(Ir)),i=Math.max(i,n.distanceToSquared(Di))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Zt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let c=[],a=[],l=new Uint8Array(n.count);for(let D=0;D<n.count;D++)c[D]=new G,a[D]=new G;let h=new G,f=new G,u=new G,d=new zt,m=new zt,x=new zt,p=new G,g=new G;function v(D,E,U){l[D]=l[E]=l[U]=1,h.fromBufferAttribute(n,D),f.fromBufferAttribute(n,E),u.fromBufferAttribute(n,U),d.fromBufferAttribute(r,D),m.fromBufferAttribute(r,E),x.fromBufferAttribute(r,U),f.sub(h),u.sub(h),m.sub(d),x.sub(d);let O=1/(m.x*x.y-x.x*m.y);isFinite(O)&&(p.copy(f).multiplyScalar(x.y).addScaledVector(u,-m.y).multiplyScalar(O),g.copy(u).multiplyScalar(m.x).addScaledVector(f,-x.x).multiplyScalar(O),c[D].add(p),c[E].add(p),c[U].add(p),a[D].add(g),a[E].add(g),a[U].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let D=0,E=_.length;D<E;++D){let U=_[D],O=U.start,w=U.count;for(let C=O,N=Math.min(t.count,O+w);C<N;C+=3)v(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let M=new G,S=new G,b=new G,y=new G;function T(D){b.fromBufferAttribute(i,D),y.copy(b);let E=c[D];M.copy(E),M.sub(b.multiplyScalar(b.dot(E))).normalize(),M.lengthSq()===0&&(Math.abs(y.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(y,M).normalize()),S.crossVectors(y,E);let O=S.dot(a[D])<0?-1:1;o.setXYZW(D,M.x,M.y,M.z,O)}for(let D=0,E=n.count;D<E;++D)l[D]&&T(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Zt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let i=new G,r=new G,o=new G,c=new G,a=new G,l=new G,h=new G,f=new G;if(t)for(let u=0,d=t.count;u<d;u+=3){let m=t.getX(u+0),x=t.getX(u+1),p=t.getX(u+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),h.subVectors(o,r),f.subVectors(i,r),h.cross(f),c.fromBufferAttribute(n,m),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,p),c.add(h),a.add(h),l.add(h),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(i,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Di.fromBufferAttribute(t,e),Di.normalize(),t.setXYZ(e,Di.x,Di.y,Di.z)}toNonIndexed(){function t(c,a){let l=c.array,h=c.itemSize,f=c.normalized,u=new l.constructor(a.length*h),d=0,m=0;for(let x=0,p=a.length;x<p;x++){c.isInterleavedBufferAttribute?d=a[x]*c.data.stride+c.offset:d=a[x]*h;for(let g=0;g<h;g++)u[m++]=l[d++]}return new Zt(u,h,f)}if(this.index===null)return Dt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let c in i){let a=i[c],l=t(a,n);e.setAttribute(c,l)}let r=this.morphAttributes;for(let c in r){let a=[],l=r[c];for(let h=0,f=l.length;h<f;h++){let u=l[h],d=t(u,n);a.push(d)}e.morphAttributes[c]=a}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let c=0,a=o.length;c<a;c++){let l=o[c];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let l in a)a[l]!==void 0&&(t[l]=a[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let a in n){let l=n[a];t.data.attributes[a]=l.toJSON(t.data)}let i={},r=!1;for(let a in this.morphAttributes){let l=this.morphAttributes[a],h=[];for(let f=0,u=l.length;f<u;f++){let d=l[f];h.push(d.toJSON(t.data))}h.length>0&&(i[a]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let c=this.boundingSphere;return c!==null&&(t.data.boundingSphere=c.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let c=t.boundingBox;c!==null&&(this.boundingBox=c.clone());let a=t.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},yi=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=$u,this.updateRanges=[],this.version=0,this.uuid=qi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Yd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Yd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Yd(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=qi()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Nn=new G,Yn=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?Oc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.applyMatrix4(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.applyNormalMatrix(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.transformDirection(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ka("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Zt(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ka("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ju(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ju(t,this.data.array)}},su=new G,Ag=new G,Eg=new Jt,xi=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=su.subVectors(n,e).cross(Ag.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(su),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Eg.getNormalMatrix(t),i=this.coplanarPoint(su).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Rg=0,zn=class extends Bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=qi(),this.name="",this.type="Material",this.blending=ea,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Eu,this.blendDst=Ru,this.blendEquation=or,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=Or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$p,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=El,this.stencilZFail=El,this.stencilZPass=El,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Dt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Dt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let c in r){let a=r[c];delete a.metadata,o.push(a)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Lt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new xi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new zt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new zt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var os=new G,ru=new G,sl=new G,rl=new G,nr=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,os)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=os.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(os.copy(this.origin).addScaledVector(this.direction,e),os.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){ru.copy(t).add(e).multiplyScalar(.5),sl.copy(e).sub(t).normalize(),rl.copy(this.origin).sub(ru);let r=t.distanceTo(e)*.5,o=-this.direction.dot(sl),c=rl.dot(this.direction),a=-rl.dot(sl),l=rl.lengthSq(),h=Math.abs(1-o*o),f,u,d,m;if(h>0)if(f=o*a-c,u=o*c-a,m=r*h,f>=0)if(u>=-m)if(u<=m){let x=1/h;f*=x,u*=x,d=f*(f+o*u+2*c)+u*(o*f+u+2*a)+l}else u=r,f=Math.max(0,-(o*u+c)),d=-f*f+u*(u+2*a)+l;else u=-r,f=Math.max(0,-(o*u+c)),d=-f*f+u*(u+2*a)+l;else u<=-m?(f=Math.max(0,-(-o*r+c)),u=f>0?-r:Math.min(Math.max(-r,-a),r),d=-f*f+u*(u+2*a)+l):u<=m?(f=0,u=Math.min(Math.max(-r,-a),r),d=u*(u+2*a)+l):(f=Math.max(0,-(o*r+c)),u=f>0?r:Math.min(Math.max(-r,-a),r),d=-f*f+u*(u+2*a)+l);else u=o>0?-r:r,f=Math.max(0,-(o*u+c)),d=-f*f+u*(u+2*a)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(ru).addScaledVector(sl,u),d}intersectSphere(t,e){if(t.radius<0)return null;os.subVectors(t.center,this.origin);let n=os.dot(this.direction),i=os.dot(os)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),c=n-o,a=n+o;return a<0?null:c<0?this.at(a,e):this.at(c,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,c,a,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,i=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,i=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),f>=0?(c=(t.min.z-u.z)*f,a=(t.max.z-u.z)*f):(c=(t.max.z-u.z)*f,a=(t.min.z-u.z)*f),n>a||c>i)||((c>n||n!==n)&&(n=c),(a<i||i!==i)&&(i=a),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,os)!==null}intersectTriangle(t,e,n,i,r){let o=this.origin,c=this.direction,a=c.x,l=c.y,h=c.z,f=t.x-o.x,u=t.y-o.y,d=t.z-o.z,m=e.x-o.x,x=e.y-o.y,p=e.z-o.z,g=n.x-o.x,v=n.y-o.y,_=n.z-o.z,M=Math.abs(a),S=Math.abs(l),b=Math.abs(h),y,T,D,E,U,O,w,C,N,R,A,P;if(M>=S&&M>=b?(D=a,O=f,N=m,P=g,a>=0?(y=l,T=h,E=u,U=d,w=x,C=p,R=v,A=_):(y=h,T=l,E=d,U=u,w=p,C=x,R=_,A=v)):S>=b?(D=l,O=u,N=x,P=v,l>=0?(y=h,T=a,E=d,U=f,w=p,C=m,R=_,A=g):(y=a,T=h,E=f,U=d,w=m,C=p,R=g,A=_)):(D=h,O=d,N=p,P=_,h>=0?(y=a,T=l,E=f,U=u,w=m,C=x,R=g,A=v):(y=l,T=a,E=u,U=f,w=x,C=m,R=v,A=g)),D===0)return null;let F=y/D,B=T/D,V=1/D,X=E-F*O,K=U-B*O,W=w-F*N,J=C-B*N,rt=R-F*P,ut=A-B*P,tt=rt*J-ut*W,ft=X*ut-K*rt,Gt=W*K-J*X;if(i){if(tt<0||ft<0||Gt<0)return null}else if((tt<0||ft<0||Gt<0)&&(tt>0||ft>0||Gt>0))return null;let ht=tt+ft+Gt;if(ht===0)return null;let Bt=V*(tt*O+ft*N+Gt*P);return(ht>0?Bt<0:Bt>0)?null:this.at(Bt/ht,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},zi=class extends zn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=Cu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},$d=new At,Ks=new nr,al=new Bn,Zd=new G,ol=new G,ll=new G,cl=new G,Kd=new G,Jd=new G,jd=new G,hl=new zt,ul=new zt,fl=new zt,au=new pe,dl=new pe,Qd=new G,pl=new G,ee=class extends We{constructor(t=new re,e=new zi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let c=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],o=i.morphAttributes[t],c=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(o&&a){dl.setScalar(0);for(let l=0,h=o.length;l<h;l++){let f=a[l];f!==0&&(au.fromBufferAttribute(o[l],e),c?dl.addScaledVector(au,f):dl.addScaledVector(au.sub(n),f))}n.add(dl)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),al.copy(n.boundingSphere),al.applyMatrix4(r),Ks.copy(t.ray).recast(t.near),!(al.containsPoint(Ks.origin)===!1&&(Ks.intersectSphere(al,Zd)===null||Ks.origin.distanceToSquared(Zd)>(t.far-t.near)**2))&&($d.copy(r).invert(),Ks.copy(t.ray).applyMatrix4($d),!(n.boundingBox!==null&&Ks.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ks)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,c=r.index,a=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(c!==null)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){let p=u[m],g=o[p.materialIndex],v=Math.max(p.start,d.start),_=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let M=v,S=_;M<S;M+=3){let b=c.getX(M),y=c.getX(M+1),T=c.getX(M+2);i=ml(this,g,t,n,l,h,f,b,y,T),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let m=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let p=m,g=x;p<g;p+=3){let v=c.getX(p),_=c.getX(p+1),M=c.getX(p+2);i=ml(this,o,t,n,l,h,f,v,_,M),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(a!==void 0)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){let p=u[m],g=o[p.materialIndex],v=Math.max(p.start,d.start),_=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let M=v,S=_;M<S;M+=3){let b=M,y=M+1,T=M+2;i=ml(this,g,t,n,l,h,f,b,y,T),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let p=m,g=x;p<g;p+=3){let v=p,_=p+1,M=p+2;i=ml(this,o,t,n,l,h,f,v,_,M),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}};function Cg(s,t,e,n,i,r,o,c){let a;if(t.side===vn?a=n.intersectTriangle(o,r,i,!0,c):a=n.intersectTriangle(i,r,o,t.side===Vi,c),a===null)return null;pl.copy(c),pl.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(pl);return l<e.near||l>e.far?null:{distance:l,point:pl.clone(),object:s}}function ml(s,t,e,n,i,r,o,c,a,l){s.getVertexAttribute("position",c,ol),s.getVertexAttribute("position",a,ll),s.getVertexAttribute("position",l,cl);let h=Cg(s,t,e,n,ol,ll,cl,Qd);if(h){let f=new G;Ha.getBarycoord(Qd,ol,ll,cl,f),i&&(s.getVertexAttribute("uv",c,hl),s.getVertexAttribute("uv",a,ul),s.getVertexAttribute("uv",l,fl),h.uv=new zt().addScaledVector(hl,f.x).addScaledVector(ul,f.y).addScaledVector(fl,f.z)),r&&(s.getVertexAttribute("uv1",c,hl),s.getVertexAttribute("uv1",a,ul),s.getVertexAttribute("uv1",l,fl),h.uv1=new zt().addScaledVector(hl,f.x).addScaledVector(ul,f.y).addScaledVector(fl,f.z)),o&&(s.getVertexAttribute("normal",c,Kd),s.getVertexAttribute("normal",a,Jd),s.getVertexAttribute("normal",l,jd),h.normal=new G().addScaledVector(Kd,f.x).addScaledVector(Jd,f.y).addScaledVector(jd,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:c,b:a,c:l,normal:new G,materialIndex:0};Ha.getNormal(ol,ll,cl,u.normal),h.face=u,h.barycoord=f}return h}var Ia=new pe,tp=new pe,ep=new pe,np=new pe,La=new pe,gl=new G,ou=new Bn,ip=new At,lu=new nr,Wa=class extends ee{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=fu,this.bindMatrix=new At,this.bindMatrixInverse=new At,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Xn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,gl),this.boundingBox.expandByPoint(gl)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Bn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,gl),this.boundingSphere.expandByPoint(gl)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ou.copy(this.boundingSphere),ou.applyMatrix4(i),t.ray.intersectsSphere(ou)!==!1&&(ip.copy(i).invert(),lu.copy(t.ray).applyMatrix4(ip),!(this.boundingBox!==null&&lu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,lu)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(La.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,La),n.x=La.x,n.y=La.y,n.z=La.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new pe,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===fu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Wp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Dt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;tp.fromBufferAttribute(i.attributes.skinIndex,t),ep.fromBufferAttribute(i.attributes.skinWeight,t),e.isVector4?(Ia.copy(e),e.set(0,0,0,0)):(Ia.set(e.x,e.y,e.z,1),e.set(0,0,0)),Ia.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=ep.getComponent(r);if(o!==0){let c=tp.getComponent(r);np.copy(Ia).applyMatrix4(n.boneInverses[c]).applyMatrix4(n.bones[c].matrixWorld),e.addScaledVector(np,o)}}return e.isVector4&&(e.w=Ia.w),e.applyMatrix4(this.bindMatrixInverse)}},Xr=class extends We{constructor(){super(),this.isBone=!0,this.type="Bone"}},ei=class extends Qe{constructor(t=null,e=1,n=1,i,r,o,c,a,l=Le,h=Le,f,u){super(null,o,c,a,l,h,i,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},sp=new At,Pg=new At,qa=class s{constructor(t=[],e=[]){this.uuid=qi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Dt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new At)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new At;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let c=t[r]?t[r].matrixWorld:Pg;sp.multiplyMatrices(c,e[r]),sp.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new ei(e,t,t,sn,pn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],o=e[r];o===void 0&&(Dt("Skeleton: No bone found with UUID:",r),o=new Xr),this.bones.push(o),this.boneInverses.push(new At().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let o=e[i];t.bones.push(o.uuid);let c=n[i];t.boneInverses.push(c.toArray())}return t}},Ke=class extends Zt{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Lr=new At,rp=new At,xl=[],ap=new Xn,Ig=new At,Na=new ee,Da=new Bn,_i=class extends ee{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ke(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Ig)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Xn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Lr),ap.copy(t.boundingBox).applyMatrix4(Lr),this.boundingBox.union(ap)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Lr),Da.copy(t.boundingSphere).applyMatrix4(Lr),this.boundingSphere.union(Da)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let c=0;c<n.length;c++)n[c]=i[o+c]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Na.geometry=this.geometry,Na.material=this.material,Na.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Da.copy(this.boundingSphere),Da.applyMatrix4(n),t.ray.intersectsSphere(Da)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Lr),rp.multiplyMatrices(n,Lr),Na.matrixWorld=rp,Na.raycast(t,xl);for(let o=0,c=xl.length;o<c;o++){let a=xl[o];a.instanceId=r,a.object=this,e.push(a)}xl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ke(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ei(new Float32Array(i*this.count),i,this.count,nc,pn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let c=this.geometry.morphTargetsRelative?1:1-o,a=i*t;return r[a]=c,r.set(n,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Js=new Bn,Lg=new zt(.5,.5),vl=new G,Ns=class{constructor(t=new xi,e=new xi,n=new xi,i=new xi,r=new xi,o=new xi){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let c=this.planes;return c[0].copy(t),c[1].copy(e),c[2].copy(n),c[3].copy(i),c[4].copy(r),c[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Qn,n=!1){let i=this.planes,r=t.elements,o=r[0],c=r[1],a=r[2],l=r[3],h=r[4],f=r[5],u=r[6],d=r[7],m=r[8],x=r[9],p=r[10],g=r[11],v=r[12],_=r[13],M=r[14],S=r[15];if(i[0].setComponents(l-o,d-h,g-m,S-v).normalize(),i[1].setComponents(l+o,d+h,g+m,S+v).normalize(),i[2].setComponents(l+c,d+f,g+x,S+_).normalize(),i[3].setComponents(l-c,d-f,g-x,S-_).normalize(),n)i[4].setComponents(a,u,p,M).normalize(),i[5].setComponents(l-a,d-u,g-p,S-M).normalize();else if(i[4].setComponents(l-a,d-u,g-p,S-M).normalize(),e===Qn)i[5].setComponents(l+a,d+u,g+p,S+M).normalize();else if(e===zr)i[5].setComponents(a,u,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Js.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Js.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Js)}intersectsSprite(t){Js.center.set(0,0,0);let e=Lg.distanceTo(t.center);return Js.radius=.7071067811865476+e,Js.applyMatrix4(t.matrixWorld),this.intersectsSphere(Js)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(vl.x=i.normal.x>0?t.max.x:t.min.x,vl.y=i.normal.y>0?t.max.y:t.min.y,vl.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(vl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},op=new At,Bl=class s{constructor(){this.coordinateSystem=Qn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];op.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Ns),n[i].setFromProjectionMatrix(op,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Ns),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Yr=class extends zn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Lt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},zl=new G,kl=new G,lp=new At,Ua=new nr,yl=new Bn,cu=new G,cp=new G,ir=class extends We{constructor(t=new re,e=new Yr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)zl.fromBufferAttribute(e,i-1),kl.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=zl.distanceTo(kl);t.setAttribute("lineDistance",new Vt(n,1))}else Dt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yl.copy(n.boundingSphere),yl.applyMatrix4(i),yl.radius+=r,t.ray.intersectsSphere(yl)===!1)return;lp.copy(i).invert(),Ua.copy(t.ray).applyMatrix4(lp);let c=r/i.getMaxScaleOnAxis(),a=c*c,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=d,p=m-1;x<p;x+=l){let g=h.getX(x),v=h.getX(x+1),_=_l(this,t,Ua,a,g,v,x);_&&e.push(_)}if(this.isLineLoop){let x=h.getX(m-1),p=h.getX(d),g=_l(this,t,Ua,a,x,p,m-1);g&&e.push(g)}}else{let d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let x=d,p=m-1;x<p;x+=l){let g=_l(this,t,Ua,a,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=_l(this,t,Ua,a,m-1,d,m-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let c=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}};function _l(s,t,e,n,i,r,o){let c=s.geometry.attributes.position;if(zl.fromBufferAttribute(c,i),kl.fromBufferAttribute(c,r),e.distanceSqToSegment(zl,kl,cu,cp)>n)return;cu.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(cu);if(!(l<t.near||l>t.far))return{distance:l,point:cp.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var hp=new G,up=new G,Xa=class extends ir{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)hp.fromBufferAttribute(e,i),up.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+hp.distanceTo(up);t.setAttribute("lineDistance",new Vt(n,1))}else Dt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ya=class extends ir{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},$r=class extends zn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},fp=new At,xu=new nr,Ml=new Bn,bl=new G,$a=class extends We{constructor(t=new re,e=new $r){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ml.copy(n.boundingSphere),Ml.applyMatrix4(i),Ml.radius+=r,t.ray.intersectsSphere(Ml)===!1)return;fp.copy(i).invert(),xu.copy(t.ray).applyMatrix4(fp);let c=r/i.getMaxScaleOnAxis(),a=c*c,l=n.index,f=n.attributes.position;if(l!==null){let u=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=u,x=d;m<x;m++){let p=l.getX(m);bl.fromBufferAttribute(f,p),dp(bl,p,a,i,t,e,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let m=u,x=d;m<x;m++)bl.fromBufferAttribute(f,m),dp(bl,m,a,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let c=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}};function dp(s,t,e,n,i,r,o){let c=xu.distanceSqToPoint(s);if(c<e){let a=new G;xu.closestPointToPoint(s,a),a.applyMatrix4(n);let l=i.ray.origin.distanceTo(a);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(c),point:a,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Za=class extends Qe{constructor(t=[],e=xs,n,i,r,o,c,a,l,h){super(t,e,n,i,r,o,c,a,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Mi=class extends Qe{constructor(t,e,n,i,r,o,c,a,l){super(t,e,n,i,r,o,c,a,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var bi=class extends Qe{constructor(t,e,n=$n,i,r,o,c=Le,a=Le,l,h=Oi,f=1){if(h!==Oi&&h!==Hi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,i,r,o,c,a,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Vr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ka=class extends bi{constructor(t,e=$n,n=xs,i,r,o=Le,c=Le,a,l=Oi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,i,r,o,c,a,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ja=class extends Qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},qe=class s extends re{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let c=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let a=[],l=[],h=[],f=[],u=0,d=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,i,o,2),m("x","z","y",1,-1,t,n,-e,i,o,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(a),this.setAttribute("position",new Vt(l,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(f,2));function m(x,p,g,v,_,M,S,b,y,T,D){let E=M/y,U=S/T,O=M/2,w=S/2,C=b/2,N=y+1,R=T+1,A=0,P=0,F=new G;for(let B=0;B<R;B++){let V=B*U-w;for(let X=0;X<N;X++){let K=X*E-O;F[x]=K*v,F[p]=V*_,F[g]=C,l.push(F.x,F.y,F.z),F[x]=0,F[p]=0,F[g]=b>0?1:-1,h.push(F.x,F.y,F.z),f.push(X/y),f.push(1-B/T),A+=1}}for(let B=0;B<T;B++)for(let V=0;V<y;V++){let X=u+V+N*B,K=u+V+N*(B+1),W=u+(V+1)+N*(B+1),J=u+(V+1)+N*B;a.push(X,K,J),a.push(K,W,J),P+=6}c.addGroup(d,P,D),d+=P,u+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ja=class s extends re{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],c=[],a=[],l=new G,h=new zt;o.push(0,0,0),c.push(0,0,1),a.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*i;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),c.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,a.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Vt(o,3)),this.setAttribute("normal",new Vt(c,3)),this.setAttribute("uv",new Vt(a,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Xt=class s extends re{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,c=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:c,thetaLength:a};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],f=[],u=[],d=[],m=0,x=[],p=n/2,g=0;v(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Vt(f,3)),this.setAttribute("normal",new Vt(u,3)),this.setAttribute("uv",new Vt(d,2));function v(){let M=new G,S=new G,b=0,y=(e-t)/n;for(let T=0;T<=r;T++){let D=[],E=T/r,U=E*(e-t)+t;for(let O=0;O<=i;O++){let w=O/i,C=w*a+c,N=Math.sin(C),R=Math.cos(C);S.x=U*N,S.y=-E*n+p,S.z=U*R,f.push(S.x,S.y,S.z),M.set(N,y,R).normalize(),u.push(M.x,M.y,M.z),d.push(w,1-E),D.push(m++)}x.push(D)}for(let T=0;T<i;T++)for(let D=0;D<r;D++){let E=x[D][T],U=x[D+1][T],O=x[D+1][T+1],w=x[D][T+1];(t>0||D!==0)&&(h.push(E,U,w),b+=3),(e>0||D!==r-1)&&(h.push(U,O,w),b+=3)}l.addGroup(g,b,0),g+=b}function _(M){let S=m,b=new zt,y=new G,T=0,D=M===!0?t:e,E=M===!0?1:-1;for(let O=1;O<=i;O++)f.push(0,p*E,0),u.push(0,E,0),d.push(.5,.5),m++;let U=m;for(let O=0;O<=i;O++){let C=O/i*a+c,N=Math.cos(C),R=Math.sin(C);y.x=D*R,y.y=p*E,y.z=D*N,f.push(y.x,y.y,y.z),u.push(0,E,0),b.x=N*.5+.5,b.y=R*.5*E+.5,d.push(b.x,b.y),m++}for(let O=0;O<i;O++){let w=S+O,C=U+O;M===!0?h.push(C,C+1,w):h.push(C+1,C,w),T+=3}l.addGroup(g,T,M===!0?1:2),g+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Si=class s extends Xt{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,c=Math.PI*2){super(0,t,e,n,i,r,o,c),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:c}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var xn=class s extends re{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,c=Math.floor(n),a=Math.floor(i),l=c+1,h=a+1,f=t/c,u=e/a,d=[],m=[],x=[],p=[];for(let g=0;g<h;g++){let v=g*u-o;for(let _=0;_<l;_++){let M=_*f-r;m.push(M,-v,0),x.push(0,0,1),p.push(_/c),p.push(1-g/a)}}for(let g=0;g<a;g++)for(let v=0;v<c;v++){let _=v+l*g,M=v+l*(g+1),S=v+1+l*(g+1),b=v+1+l*g;d.push(_,M,b),d.push(M,S,b)}this.setIndex(d),this.setAttribute("position",new Vt(m,3)),this.setAttribute("normal",new Vt(x,3)),this.setAttribute("uv",new Vt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var ni=class s extends re{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:c},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let a=Math.min(o+c,Math.PI),l=0,h=[],f=new G,u=new G,d=[],m=[],x=[],p=[];for(let g=0;g<=n;g++){let v=[],_=g/n,M=o+_*c,S=t*Math.cos(M),b=Math.sqrt(t*t-S*S),y=0;g===0&&o===0?y=.5/e:g===n&&a===Math.PI&&(y=-.5/e);for(let T=0;T<=e;T++){let D=T/e,E=i+D*r;f.x=-b*Math.cos(E),f.y=S,f.z=b*Math.sin(E),m.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),p.push(D+y,1-_),v.push(l++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let _=h[g][v+1],M=h[g][v],S=h[g+1][v],b=h[g+1][v+1];(g!==0||o>0)&&d.push(_,M,b),(g!==n-1||a<Math.PI)&&d.push(M,S,b)}this.setIndex(d),this.setAttribute("position",new Vt(m,3)),this.setAttribute("normal",new Vt(x,3)),this.setAttribute("uv",new Vt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Qa=class s extends re{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,o=0,c=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:c},n=Math.floor(n),i=Math.floor(i);let a=[],l=[],h=[],f=[],u=new G,d=new G,m=new G;for(let x=0;x<=n;x++){let p=o+x/n*c;for(let g=0;g<=i;g++){let v=g/i*r;d.x=(t+e*Math.cos(p))*Math.cos(v),d.y=(t+e*Math.cos(p))*Math.sin(v),d.z=e*Math.sin(p),l.push(d.x,d.y,d.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),m.subVectors(d,u).normalize(),h.push(m.x,m.y,m.z),f.push(g/i),f.push(x/n)}}for(let x=1;x<=n;x++)for(let p=1;p<=i;p++){let g=(i+1)*x+p-1,v=(i+1)*(x-1)+p-1,_=(i+1)*(x-1)+p,M=(i+1)*x+p;a.push(g,v,M),a.push(v,_,M)}this.setIndex(a),this.setAttribute("position",new Vt(l,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function hr(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(pp(i))i.isRenderTargetTexture?(Dt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(pp(i[0])){let r=[];for(let o=0,c=i.length;o<c;o++)r[o]=i[o].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Sn(s){let t={};for(let e=0;e<s.length;e++){let n=hr(s[e]);for(let i in n)t[i]=n[i]}return t}function pp(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Ng(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Qu(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}var rm={clone:hr,merge:Sn},Dg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ug=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dn=class extends zn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dg,this.fragmentShader=Ug,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=hr(t.uniforms),this.uniformsGroups=Ng(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Lt().setHex(i.value);break;case"v2":this.uniforms[n].value=new zt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new G().fromArray(i.value);break;case"v4":this.uniforms[n].value=new pe().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Jt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new At().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Gl=class extends dn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Yt=class extends zn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fc,this.normalScale=new zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Pe=class extends Yt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new zt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Lt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Lt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Lt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return ce(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return ti('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){ti('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Ds=class extends zn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Vl=class extends zn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ls(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Fa(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function Fg(s){function t(i,r){return s[i]-s[r]}let e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function mp(s,t,e){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let c=e[r]*t;for(let a=0;a!==t;++a)i[o++]=s[c+a]}return i}function Og(s,t,e,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=s[i++];while(r!==void 0)}var ki=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<i)){for(let c=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(r=i,i=e[++n],t<i)break e}o=e.length;break n}if(!(t>=r)){let c=e[1];t<c&&(n=2,r=c);for(let a=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(i=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){let c=n+o>>>1;t<e[c]?o=c:n=c+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Hl=class extends ki{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pu,endingEnd:pu}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,c=i[r],a=i[o];if(c===void 0)switch(this.getSettings_().endingStart){case mu:r=t,c=2*e-n;break;case gu:r=i.length-2,c=e+i[r]-i[r+1];break;default:r=t,c=n}if(a===void 0)switch(this.getSettings_().endingEnd){case mu:o=t,a=2*n-e;break;case gu:o=1,a=n+i[1]-i[0];break;default:o=t-1,a=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-c),this._weightNext=l/(a-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=t*c,l=a-c,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(n-e)/(i-e),x=m*m,p=x*m,g=-u*p+2*u*x-u*m,v=(1+u)*p+(-1.5-2*u)*x+(-.5+u)*m+1,_=(-1-d)*p+(1.5+d)*x+.5*m,M=d*p-d*x;for(let S=0;S!==c;++S)r[S]=g*o[h+S]+v*o[l+S]+_*o[a+S]+M*o[f+S];return r}},Wl=class extends ki{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=t*c,l=a-c,h=(n-e)/(i-e),f=1-h;for(let u=0;u!==c;++u)r[u]=o[l+u]*f+o[a+u]*h;return r}},ql=class extends ki{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Xl=class extends ki{interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=t*c,l=a-c,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(n-e)/(i-e),x=1-m;for(let p=0;p!==c;++p)r[p]=o[l+p]*x+o[a+p]*m;return r}let u=c*2,d=t-1;for(let m=0;m!==c;++m){let x=o[l+m],p=o[a+m],g=d*u+m*2,v=f[g],_=f[g+1],M=t*u+m*2,S=h[M],b=h[M+1],y=zg(n,e,v,S,i);r[m]=am(y,x,_,b,p)}return r}};function am(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function Bg(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function zg(s,t,e,n,i){let r=(s-t)/(i-t);for(let o=0;o<8;o++){let c=am(r,t,e,n,i)-s;if(Math.abs(c)<1e-10)break;let a=Bg(r,t,e,n,i);if(Math.abs(a)<1e-10)break;r=Math.max(0,Math.min(1,r-c/a))}return r}var kn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ls(e,this.TimeBufferType),this.values=Ls(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ls(t.times,Array),values:Ls(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Fa(t.settings)&&(n.settings={inTangents:Ls(t.settings.inTangents,Array),outTangents:Ls(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ql(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Hl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Xl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case js:e=this.InterpolantFactoryMethodDiscrete;break;case Qs:e=this.InterpolantFactoryMethodLinear;break;case Al:e=this.InterpolantFactoryMethodSmooth;break;case du:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Dt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return js;case this.InterpolantFactoryMethodLinear:return Qs;case this.InterpolantFactoryMethodSmooth:return Al;case this.InterpolantFactoryMethodBezier:return du}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Fa(this.settings)&&(gp(this.settings.inTangents,t),gp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Fa(this.settings)&&(xp(this.settings.inTangents,t),xp(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let c=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*c,o*c)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(qt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let c=0;c!==r;c++){let a=n[c];if(typeof a=="number"&&isNaN(a)){qt("KeyframeTrack: Time is not a valid number.",this,c,a),t=!1;break}if(o!==null&&o>a){qt("KeyframeTrack: Out of order keys.",this,c,a,o),t=!1;break}o=a}if(i!==void 0&&K0(i))for(let c=0,a=i.length;c!==a;++c){let l=i[c];if(isNaN(l)){qt("KeyframeTrack: Value is not a valid number.",this,c,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Al,r=t.length-1,o=1;for(let c=1;c<r;++c){let a=!1,l=t[c],h=t[c+1];if(l!==h&&(c!==1||l!==t[0]))if(i)a=!0;else{let f=c*n,u=f-n,d=f+n;for(let m=0;m!==n;++m){let x=e[f+m];if(x!==e[u+m]||x!==e[d+m]){a=!0;break}}}if(a){if(c!==o){t[o]=t[c];let f=c*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let c=r*n,a=o*n,l=0;l!==n;++l)e[a+l]=e[c+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Fa(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function gp(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function xp(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}kn.prototype.ValueTypeName="";kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=Qs;var fs=class extends kn{constructor(t,e,n){super(t,e,n)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=js;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var to=class extends kn{constructor(t,e,n,i){super(t,e,n,i)}};to.prototype.ValueTypeName="color";var ds=class extends kn{constructor(t,e,n,i){super(t,e,n,i)}};ds.prototype.ValueTypeName="number";var Yl=class extends ki{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=(n-e)/(i-e),l=t*c;for(let h=l+c;l!==h;l+=4)he.slerpFlat(r,0,o,l-c,o,l,a);return r}},ps=class extends kn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Yl(this.times,this.values,this.getValueSize(),t)}};ps.prototype.ValueTypeName="quaternion";ps.prototype.InterpolantFactoryMethodSmooth=void 0;var ms=class extends kn{constructor(t,e,n){super(t,e,n)}};ms.prototype.ValueTypeName="string";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=js;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Us=class extends kn{constructor(t,e,n,i){super(t,e,n,i)}};Us.prototype.ValueTypeName="vector";var eo=class{constructor(t="",e=-1,n=[],i=qp){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=qi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,c=n.length;o!==c;++o)e.push(Gg(n[o]).scale(i));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){let e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,o=n.length;r!==o;++r)e.push(kn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(t,e,n,i){let r=e.length,o=[];for(let c=0;c<r;c++){let a=[],l=[];a.push((c+r-1)%r,c,(c+1)%r),l.push(0,1,0);let h=Fg(a);a=mp(a,1,h),l=mp(l,1,h),!i&&a[0]===0&&(a.push(r),l.push(l[0])),o.push(new ds(".morphTargetInfluences["+e[c].name+"]",a,l).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let c=0,a=t.length;c<a;c++){let l=t[c],h=l.name.match(r);if(h&&h.length>1){let f=h[1],u=i[f];u||(i[f]=u=[]),u.push(l)}}let o=[];for(let c in i)o.push(this.CreateFromMorphTargetSequence(c,i[c],e,n));return o}resetDuration(){let t=this.tracks,e=0;for(let n=0,i=t.length;n!==i;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function kg(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ds;case"vector":case"vector2":case"vector3":case"vector4":return Us;case"color":return to;case"quaternion":return ps;case"bool":case"boolean":return fs;case"string":return ms}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Gg(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=kg(s.type);if(s.times===void 0){let n=[],i=[];Og(s.keys,n,i,"value"),s.times=n,s.values=i}let e;return t.parse!==void 0?e=t.parse(s):e=new t(s.name,s.times,s.values,s.interpolation),Fa(s.settings)&&(e.settings={inTangents:Ls(s.settings.inTangents,Float32Array),outTangents:Ls(s.settings.outTangents,Float32Array)}),e}var Fi={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(vp(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!vp(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function vp(s){try{let t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var $l=class{constructor(t,e,n){let i=this,r=!1,o=0,c=0,a,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){c++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,c),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,c),o===c&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let d=l[f],m=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},om=new $l,Gi=class{constructor(t){this.manager=t!==void 0?t:om,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Gi.DEFAULT_MATERIAL_NAME="__DEFAULT";var ls={},vu=class extends Error{constructor(t,e){super(t),this.response=e}},Zr=class extends Gi{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Fi.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(ls[t]!==void 0){ls[t].push({onLoad:e,onProgress:n,onError:i});return}ls[t]=[],ls[t].push({onLoad:e,onProgress:n,onError:i});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),c=this.mimeType,a=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Dt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=ls[t],f=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=u?parseInt(u):0,m=d!==0,x=0,p=new ReadableStream({start(g){v();function v(){f.read().then(({done:_,value:M})=>{if(_)g.close();else{x+=M.byteLength;let S=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:d});for(let b=0,y=h.length;b<y;b++){let T=h[b];T.onProgress&&T.onProgress(S)}g.enqueue(M),v()}},_=>{g.error(_)})}}});return new Response(p)}else throw new vu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(a){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,c));case"json":return l.json();default:if(c==="")return l.text();{let f=/charset="?([^;"\s]*)"?/i.exec(c),u=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(u);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{Fi.add(`file:${t}`,l);let h=ls[t];delete ls[t];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=ls[t];if(h===void 0)throw this.manager.itemError(t),l;delete ls[t];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onError&&d.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Nr=new WeakMap,Zl=class extends Gi{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Fi.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let f=Nr.get(o);f===void 0&&(f=[],Nr.set(o,f)),f.push({onLoad:e,onError:i})}return o}let c=kr("img");function a(){h(),e&&e(this);let f=Nr.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}Nr.delete(this),r.manager.itemEnd(t)}function l(f){h(),i&&i(f),Fi.remove(`image:${t}`);let u=Nr.get(this)||[];for(let d=0;d<u.length;d++){let m=u[d];m.onError&&m.onError(f)}Nr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){c.removeEventListener("load",a,!1),c.removeEventListener("error",l,!1)}return c.addEventListener("load",a,!1),c.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(c.crossOrigin=this.crossOrigin),Fi.add(`image:${t}`,c),r.manager.itemStart(t),c.fetchPriority=this.priority,c.src=t,c}};var no=class extends Gi{constructor(t){super(t)}load(t,e,n,i){let r=new Qe,o=new Zl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(c){r.image=c,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}},Kr=class extends We{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var hu=new At,yp=new G,_p=new G,Jr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new zt(512,512),this.mapType=Gn,this.map=null,this.mapPass=null,this.matrix=new At,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ns,this._frameExtents=new zt(1,1),this._viewportCount=1,this._viewports=[new pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;yp.setFromMatrixPosition(t.matrixWorld),e.position.copy(yp),_p.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(_p),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){hu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(hu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,c=i?i.w/r.y:1,a=i?i.x/r.x:0,l=i?i.y/r.y:0;t.coordinateSystem===zr||t.reversedDepth?e.set(.5*o,0,0,.5*o+a,0,.5*c,0,.5*c+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+a,0,.5*c,0,.5*c+l,0,0,.5,.5,0,0,0,1),e.multiply(hu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Sl=new G,wl=new he,Ui=new G,io=class extends We{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new At,this.projectionMatrix=new At,this.projectionMatrixInverse=new At,this.coordinateSystem=Qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Sl,wl,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sl,wl,Ui.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Sl,wl,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sl,wl,Ui.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Is=new G,Mp=new zt,bp=new zt,je=class extends io{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=tr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Oa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return tr*2*Math.atan(Math.tan(Oa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Is.x,Is.y).multiplyScalar(-t/Is.z),Is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Is.x,Is.y).multiplyScalar(-t/Is.z)}getViewSize(t,e){return this.getViewBounds(t,Mp,bp),e.subVectors(bp,Mp)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Oa*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/a,e-=o.offsetY*n/l,i*=o.width/a,n*=o.height/l}let c=this.filmOffset;c!==0&&(r+=t*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},yu=class extends Jr{constructor(){super(new je(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=tr*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},so=class extends Kr{constructor(t,e,n=0,i=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.target=new We,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new yu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},_u=class extends Jr{constructor(){super(new je(90,1,.5,500)),this.isPointLightShadow=!0}},ro=class extends Kr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new _u}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},wi=class extends io{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,c=i+e,a=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,c-=h*this.view.offsetY,a=c-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,c,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Mu=class extends Jr{constructor(){super(new wi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},sr=class extends Kr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.target=new We,this.shadow=new Mu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var gs=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},ao=class extends re{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var uu=new WeakMap,oo=class extends Gi{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Dt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Dt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Fi.get(`image-bitmap:${t}`);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(l=>{uu.has(o)===!0?(i&&i(uu.get(o)),r.manager.itemError(t),r.manager.itemEnd(t)):(e&&e(l),r.manager.itemEnd(t))});return}setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);return}let c={};c.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",c.headers=this.requestHeader,c.priority=this.priority,c.cache=this.cache,c.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let a=fetch(t,c).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Fi.add(`image-bitmap:${t}`,l),e&&e(l),r.manager.itemEnd(t),l}).catch(function(l){i&&i(l),uu.set(a,l),Fi.remove(`image-bitmap:${t}`),r.manager.itemError(t),r.manager.itemEnd(t)});Fi.add(`image-bitmap:${t}`,a),r.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Dr=-90,Ur=1,jr=class extends We{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new je(Dr,Ur,t,e);i.layers=this.layers,this.add(i);let r=new je(Dr,Ur,t,e);r.layers=this.layers,this.add(r);let o=new je(Dr,Ur,t,e);o.layers=this.layers,this.add(o);let c=new je(Dr,Ur,t,e);c.layers=this.layers,this.add(c);let a=new je(Dr,Ur,t,e);a.layers=this.layers,this.add(a);let l=new je(Dr,Ur,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,c,a]=e;for(let l of e)this.remove(l);if(t===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(t===zr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,c,a,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,3,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,4,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Kl=class extends je{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var tf="\\[\\]\\.:\\/",Vg=new RegExp("["+tf+"]","g"),ef="[^"+tf+"]",Hg="[^"+tf.replace("\\.","")+"]",Wg=/((?:WC+[\/:])*)/.source.replace("WC",ef),qg=/(WCOD+)?/.source.replace("WCOD",Hg),Xg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ef),Yg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ef),$g=new RegExp("^"+Wg+qg+Xg+Yg+"$"),Zg=["material","materials","bones","map"],Tl=["__proto__","constructor","prototype"],bu=class{constructor(t,e,n){let i=n||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Re=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Vg,"")}static parseTrackName(t){let e=$g.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Zg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let c=r[o];if(c.name===e||c.uuid===e)return c;let a=n(c.children);if(a)return a}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Dt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Tl.includes(n)||Tl.includes(e.objectIndex)||Tl.includes(i)||Tl.includes(r)){qt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[i];if(o===void 0){let l=e.nodeName;qt("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let c=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?c=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){qt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=bu;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var BM=new Float32Array(1);var Su=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};var cs=Kg();function Kg(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let a=0;a<256;++a){let l=a-127;l<-27?(n[a]=0,n[a|256]=32768,i[a]=24,i[a|256]=24):l<-14?(n[a]=1024>>-l-14,n[a|256]=1024>>-l-14|32768,i[a]=-l-1,i[a|256]=-l-1):l<=15?(n[a]=l+15<<10,n[a|256]=l+15<<10|32768,i[a]=13,i[a|256]=13):l<128?(n[a]=31744,n[a|256]=64512,i[a]=24,i[a|256]=24):(n[a]=31744,n[a|256]=64512,i[a]=13,i[a|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),c=new Uint32Array(64);for(let a=1;a<1024;++a){let l=a<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[a]=l|h}for(let a=1024;a<2048;++a)r[a]=939524096+(a-1024<<13);for(let a=1;a<31;++a)o[a]=a<<23;o[31]=1199570944,o[32]=2147483648;for(let a=33;a<63;++a)o[a]=2147483648+(a-32<<23);o[63]=3347054592;for(let a=1;a<64;++a)a!==32&&(c[a]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:c}}function Jg(s){Math.abs(s)>65504&&Dt("DataUtils.toHalfFloat(): Value out of range."),s=ce(s,-65504,65504),cs.floatView[0]=s;let t=cs.uint32View[0],e=t>>23&511;return cs.baseTable[e]+((t&8388607)>>cs.shiftTable[e])}function jg(s){let t=s>>10;return cs.uint32View[0]=cs.mantissaTable[cs.offsetTable[t]+(s&1023)]+cs.exponentTable[t],cs.floatView[0]}var Qr=class{static toHalfFloat(t){return Jg(t)}static fromHalfFloat(t){return jg(t)}};function nf(s,t,e,n){let i=Qg(n);switch(e){case Vu:return s*t;case nc:return s*t/i.components*i.byteLength;case ic:return s*t/i.components*i.byteLength;case Os:return s*t*2/i.components*i.byteLength;case sc:return s*t*2/i.components*i.byteLength;case Hu:return s*t*3/i.components*i.byteLength;case sn:return s*t*4/i.components*i.byteLength;case rc:return s*t*4/i.components*i.byteLength;case fo:case po:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case mo:case go:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case oc:case cc:return Math.max(s,16)*Math.max(t,8)/4;case ac:case lc:return Math.max(s,8)*Math.max(t,8)/2;case hc:case uc:case dc:case pc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case fc:case xo:case mc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case gc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case xc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case vc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case yc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case _c:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Mc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case bc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Sc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case wc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Tc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Ac:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Ec:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Rc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Cc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Pc:case Ic:case Lc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Nc:case Dc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case vo:case Uc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Qg(s){switch(s){case Gn:case Bu:return{byteLength:1,components:1};case ia:case zu:case tn:return{byteLength:2,components:1};case tc:case ec:return{byteLength:2,components:4};case $n:case Ql:case pn:return{byteLength:4,components:1};case ku:case Gu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Dt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Cm(){let s=null,t=!1,e=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function ex(s){let t=new WeakMap;function e(a,l){let h=a.array,f=a.usage,u=h.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,h,f),a.onUploadCallback();let m;if(h instanceof Float32Array)m=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=s.HALF_FLOAT;else if(h instanceof Uint16Array)m=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=s.SHORT;else if(h instanceof Uint32Array)m=s.UNSIGNED_INT;else if(h instanceof Int32Array)m=s.INT;else if(h instanceof Int8Array)m=s.BYTE;else if(h instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,h){let f=l.array,u=l.updateRanges;if(s.bindBuffer(h,a),u.length===0)s.bufferSubData(h,0,f);else{u.sort(i);let d=0;for(let m=1;m<u.length;m++){let x=u[d],p=u[m];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++d,u[d]=p)}u.length=d+1;for(let m=0,x=u.length;m<x;m++){let p=u[m];s.bufferSubData(h,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a,l){return a.start-l.start}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function c(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=t.get(a);(!f||f.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,l));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,l),h.version=a.version}}return{get:r,remove:o,update:c}}var nx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ix=`#ifdef USE_ALPHAHASH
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
#endif`,sx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ax=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ox=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lx=`#ifdef USE_AOMAP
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
#endif`,cx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hx=`#ifdef USE_BATCHING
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
#endif`,ux=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,px=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mx=`#ifdef USE_IRIDESCENCE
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
#endif`,gx=`#ifdef USE_BUMPMAP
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
#endif`,xx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_x=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,bx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Sx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,wx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Tx=`#define PI 3.141592653589793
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
} // validated`,Ax=`vec3 transformedNormal = objectNormal;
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
#endif`,Ex=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Px=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ix="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Nx=`#ifdef USE_ENVMAP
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
#endif`,Dx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ux=`#ifdef USE_ENVMAP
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
#endif`,Fx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ox=`#ifdef USE_ENVMAP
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
#endif`,Bx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vx=`#ifdef USE_GRADIENTMAP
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
}`,Hx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Yx=`#ifdef USE_ANISOTROPY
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
#endif`,$x=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jx=`PhysicalMaterial material;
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
#endif`,Qx=`uniform sampler2D dfgLUT;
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
#endif`,ev=`#if defined( RE_IndirectDiffuse )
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
#endif`,nv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,iv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,sv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,av=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ov=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,uv=`#if defined( USE_POINTS_UV )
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
#endif`,fv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mv=`#if defined( USE_MORPHCOLORS )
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
#endif`,gv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xv=`#ifdef USE_MORPHTARGETS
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
#endif`,vv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_v=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Mv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,wv=`#ifdef USE_NORMALMAP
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
#endif`,Tv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Av=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ev=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Iv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Nv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Uv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ov=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,kv=`float getShadowMask() {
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
}`,Gv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vv=`#ifdef USE_SKINNING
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
#endif`,Hv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wv=`#ifdef USE_SKINNING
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
#endif`,qv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$v=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zv=`#ifdef USE_TRANSMISSION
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
#endif`,Kv=`#ifdef USE_TRANSMISSION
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
#endif`,Jv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ey=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ny=`uniform sampler2D t2D;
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
}`,iy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sy=`uniform float backgroundBlurriness;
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
}`,ry=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ay=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,oy=`#include <common>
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
}`,ly=`#if DEPTH_PACKING == 3200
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
}`,cy=`#define DISTANCE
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
}`,hy=`#define DISTANCE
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
}`,uy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dy=`uniform float scale;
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
}`,py=`uniform vec3 diffuse;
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
}`,my=`#include <common>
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
}`,gy=`uniform vec3 diffuse;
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
}`,xy=`#define LAMBERT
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
}`,vy=`#define LAMBERT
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
}`,yy=`#define MATCAP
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
}`,_y=`#define MATCAP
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
}`,My=`#define NORMAL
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
}`,by=`#define NORMAL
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
}`,Sy=`#define PHONG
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
}`,wy=`#define PHONG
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
}`,Ty=`#define STANDARD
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
}`,Ay=`#define STANDARD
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
}`,Ey=`#define TOON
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
}`,Ry=`#define TOON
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
}`,Cy=`uniform float size;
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
}`,Py=`uniform vec3 diffuse;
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
}`,Iy=`#include <common>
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
}`,Ly=`uniform vec3 color;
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
}`,Ny=`uniform float rotation;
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
}`,Dy=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:nx,alphahash_pars_fragment:ix,alphamap_fragment:sx,alphamap_pars_fragment:rx,alphatest_fragment:ax,alphatest_pars_fragment:ox,aomap_fragment:lx,aomap_pars_fragment:cx,batching_pars_vertex:hx,batching_vertex:ux,begin_vertex:fx,beginnormal_vertex:dx,bsdfs:px,iridescence_fragment:mx,bumpmap_pars_fragment:gx,clipping_planes_fragment:xx,clipping_planes_pars_fragment:vx,clipping_planes_pars_vertex:yx,clipping_planes_vertex:_x,color_fragment:Mx,color_pars_fragment:bx,color_pars_vertex:Sx,color_vertex:wx,common:Tx,defaultnormal_vertex:Ax,displacementmap_pars_vertex:Ex,displacementmap_vertex:Rx,emissivemap_fragment:Cx,emissivemap_pars_fragment:Px,colorspace_fragment:Ix,colorspace_pars_fragment:Lx,envmap_fragment:Nx,envmap_common_pars_fragment:Dx,envmap_pars_fragment:Ux,envmap_pars_vertex:Fx,envmap_physical_pars_fragment:Yx,envmap_vertex:Ox,fog_vertex:Bx,fog_pars_vertex:zx,fog_fragment:kx,fog_pars_fragment:Gx,gradientmap_pars_fragment:Vx,lightmap_pars_fragment:Hx,lights_lambert_fragment:Wx,lights_lambert_pars_fragment:qx,lights_pars_begin:Xx,lights_toon_fragment:$x,lights_toon_pars_fragment:Zx,lights_phong_fragment:Kx,lights_phong_pars_fragment:Jx,lights_physical_fragment:jx,lights_physical_pars_fragment:Qx,lights_fragment_begin:tv,lights_fragment_maps:ev,lights_fragment_end:nv,lightprobes_pars_fragment:iv,logdepthbuf_fragment:sv,logdepthbuf_pars_fragment:rv,logdepthbuf_pars_vertex:av,logdepthbuf_vertex:ov,map_fragment:lv,map_pars_fragment:cv,map_particle_fragment:hv,map_particle_pars_fragment:uv,metalnessmap_fragment:fv,metalnessmap_pars_fragment:dv,morphinstance_vertex:pv,morphcolor_vertex:mv,morphnormal_vertex:gv,morphtarget_pars_vertex:xv,morphtarget_vertex:vv,normal_fragment_begin:yv,normal_fragment_maps:_v,normal_pars_fragment:Mv,normal_pars_vertex:bv,normal_vertex:Sv,normalmap_pars_fragment:wv,clearcoat_normal_fragment_begin:Tv,clearcoat_normal_fragment_maps:Av,clearcoat_pars_fragment:Ev,iridescence_pars_fragment:Rv,opaque_fragment:Cv,packing:Pv,premultiplied_alpha_fragment:Iv,project_vertex:Lv,dithering_fragment:Nv,dithering_pars_fragment:Dv,roughnessmap_fragment:Uv,roughnessmap_pars_fragment:Fv,shadowmap_pars_fragment:Ov,shadowmap_pars_vertex:Bv,shadowmap_vertex:zv,shadowmask_pars_fragment:kv,skinbase_vertex:Gv,skinning_pars_vertex:Vv,skinning_vertex:Hv,skinnormal_vertex:Wv,specularmap_fragment:qv,specularmap_pars_fragment:Xv,tonemapping_fragment:Yv,tonemapping_pars_fragment:$v,transmission_fragment:Zv,transmission_pars_fragment:Kv,uv_pars_fragment:Jv,uv_pars_vertex:jv,uv_vertex:Qv,worldpos_vertex:ty,background_vert:ey,background_frag:ny,backgroundCube_vert:iy,backgroundCube_frag:sy,cube_vert:ry,cube_frag:ay,depth_vert:oy,depth_frag:ly,distance_vert:cy,distance_frag:hy,equirect_vert:uy,equirect_frag:fy,linedashed_vert:dy,linedashed_frag:py,meshbasic_vert:my,meshbasic_frag:gy,meshlambert_vert:xy,meshlambert_frag:vy,meshmatcap_vert:yy,meshmatcap_frag:_y,meshnormal_vert:My,meshnormal_frag:by,meshphong_vert:Sy,meshphong_frag:wy,meshphysical_vert:Ty,meshphysical_frag:Ay,meshtoon_vert:Ey,meshtoon_frag:Ry,points_vert:Cy,points_frag:Py,shadow_vert:Iy,shadow_frag:Ly,sprite_vert:Ny,sprite_frag:Dy},So=class extends He{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Za(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new qe(5,5,5),r=new dn({name:"CubemapFromEquirect",uniforms:hr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:vn,blending:ar});r.uniforms.tEquirect.value=e;let o=new ee(i,r),c=e.minFilter;return e.minFilter===ln&&(e.minFilter=Ce),new jr(1,10,this).update(t,o),e.minFilter=c,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},Gc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new jr(1,10,null),this._boxMesh=new ee(new qe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===xs||t.mapping===Fs?(this._cubemapMaterial===null&&(this._cubemapMaterial=cm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=lm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Vc(s,t,e){return new So(s,{minFilter:ln,generateMipmaps:t,type:tn,colorSpace:Un,depthBuffer:e})}function oa(s,t,e){return new dn({name:s,uniforms:t,vertexShader:ne.cube_vert,fragmentShader:e,side:vn,blending:ar,depthTest:!1,depthWrite:!1})}function lm(s){return oa(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}var Uy=256,hm=256,Fy=512,af=class{constructor(t){this._cubeMapGenerator=new Gc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,o=Math.min(Math.max(_o(6/r),16),Uy),c=Math.min(2*o,hm),a=2/c,l=2/o,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-a*a/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Vc(o,!1,!1),n.texture.minFilter=Ce);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Oy());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/c),u.sourceSize.value=c,u.radius.value=o>16?Math.ceil(4*h/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===xs||t.mapping===Fs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(_o(i),hm),Fy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Vc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Oy(){return oa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var St={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},Yi={basic:{uniforms:Sn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:Sn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Lt(0)},envMapIntensity:{value:1}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:Sn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:Sn([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:Sn([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new Lt(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:Sn([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:Sn([St.points,St.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:Sn([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:Sn([St.common,St.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:Sn([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:Sn([St.sprite,St.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distance:{uniforms:Sn([St.common,St.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distance_vert,fragmentShader:ne.distance_frag},shadow:{uniforms:Sn([St.lights,St.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};Yi.physical={uniforms:Sn([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};var zc={r:0,b:0,g:0},By=new At,Pm=new Jt;Pm.set(-1,0,0,0,1,0,0,0,1);function zy(s,t,e,n,i,r){let o=new Lt(0),c=i===!0?0:1,a,l,h=null,f=0,u=null,d=new WeakMap,m=null;function x(S){let b=S.isScene===!0?S.background:null;if(b&&b.isTexture){let y=b.mapping;(y===xs||y===Fs||y===lr||y===ho)&&S.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=p(S):b=t.get(b)}return b}function p(S){let b=S.background,y=d.get(S);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},d.set(S,y));let T=S.backgroundBlurriness;if(y.texture!==b||y.version!==b.pmremVersion||y.blurriness!==T){let D=b.image;if(!(D&&(b.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;m===null&&(m=new af(s)),y.renderTarget=m.fromTexture(b,T,y.renderTarget),y.texture!==b&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),b.addEventListener("dispose",y.onTextureDispose),y.texture=b),y.version=b.pmremVersion,y.blurriness=T}return y.renderTarget.texture}function g(S){let b=!1,y=x(S);y===null?_(o,c):y&&y.isColor&&(_(y,1),b=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(S,b){let y=x(b);y&&y.isCubeTexture?(l===void 0&&(l=new ee(new qe(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:hr(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,D,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(By.makeRotationFromEuler(b.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Pm),l.material.toneMapped=le.getTransfer(y.colorSpace)!==be,(h!==y||f!==y.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=y,f=y.version,u=s.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(a===void 0&&(a=new ee(new xn(2,2),new dn({name:"BackgroundMaterial",uniforms:hr(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=y,a.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,a.material.toneMapped=le.getTransfer(y.colorSpace)!==be,y.matrixAutoUpdate===!0&&y.updateMatrix(),a.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||f!==y.version||u!==s.toneMapping)&&(a.material.needsUpdate=!0,h=y,f=y.version,u=s.toneMapping),a.layers.enableAll(),S.unshift(a,a.geometry,a.material,0,0,null))}function _(S,b){S.getRGB(zc,Qu(s)),e.buffers.color.setClear(zc.r,zc.g,zc.b,b,r)}function M(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(S,b=1){o.set(S),c=b,_(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,_(o,c)},render:g,addToRenderList:v,dispose:M}}function ky(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null),r=i,o=!1;function c(U,O,w,C,N){let R=!1,A=f(U,C,w,O);r!==A&&(r=A,l(r.object)),R=d(U,C,w,N),R&&m(U,C,w,N),N!==null&&t.update(N,s.ELEMENT_ARRAY_BUFFER),(R||o)&&(o=!1,M(U,O,w,C),N!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function a(){return s.createVertexArray()}function l(U){return s.bindVertexArray(U)}function h(U){return s.deleteVertexArray(U)}function f(U,O,w,C){let N=C.wireframe===!0,R=n[O.id];R===void 0&&(R={},n[O.id]=R);let A=U.isInstancedMesh===!0?U.id:0,P=R[A];P===void 0&&(P={},R[A]=P);let F=P[w.id];F===void 0&&(F={},P[w.id]=F);let B=F[N];return B===void 0&&(B=u(a()),F[N]=B),B}function u(U){let O=[],w=[],C=[];for(let N=0;N<e;N++)O[N]=0,w[N]=0,C[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:w,attributeDivisors:C,object:U,attributes:{},index:null}}function d(U,O,w,C){let N=r.attributes,R=O.attributes,A=0,P=w.getAttributes();for(let F in P)if(P[F].location>=0){let V=N[F],X=R[F];if(X===void 0&&(F==="instanceMatrix"&&U.instanceMatrix&&(X=U.instanceMatrix),F==="instanceColor"&&U.instanceColor&&(X=U.instanceColor)),V===void 0||V.attribute!==X||X&&V.data!==X.data)return!0;A++}return r.attributesNum!==A||r.index!==C}function m(U,O,w,C){let N={},R=O.attributes,A=0,P=w.getAttributes();for(let F in P)if(P[F].location>=0){let V=R[F];V===void 0&&(F==="instanceMatrix"&&U.instanceMatrix&&(V=U.instanceMatrix),F==="instanceColor"&&U.instanceColor&&(V=U.instanceColor));let X={};X.attribute=V,V&&V.data&&(X.data=V.data),N[F]=X,A++}r.attributes=N,r.attributesNum=A,r.index=C}function x(){let U=r.newAttributes;for(let O=0,w=U.length;O<w;O++)U[O]=0}function p(U){g(U,0)}function g(U,O){let w=r.newAttributes,C=r.enabledAttributes,N=r.attributeDivisors;w[U]=1,C[U]===0&&(s.enableVertexAttribArray(U),C[U]=1),N[U]!==O&&(s.vertexAttribDivisor(U,O),N[U]=O)}function v(){let U=r.newAttributes,O=r.enabledAttributes;for(let w=0,C=O.length;w<C;w++)O[w]!==U[w]&&(s.disableVertexAttribArray(w),O[w]=0)}function _(U,O,w,C,N,R,A){A===!0?s.vertexAttribIPointer(U,O,w,N,R):s.vertexAttribPointer(U,O,w,C,N,R)}function M(U,O,w,C){x();let N=C.attributes,R=w.getAttributes(),A=O.defaultAttributeValues;for(let P in R){let F=R[P];if(F.location>=0){let B=N[P];if(B===void 0&&(P==="instanceMatrix"&&U.instanceMatrix&&(B=U.instanceMatrix),P==="instanceColor"&&U.instanceColor&&(B=U.instanceColor)),B!==void 0){let V=B.normalized,X=B.itemSize,K=t.get(B);if(K===void 0)continue;let W=K.buffer,J=K.type,rt=K.bytesPerElement,ut=J===s.INT||J===s.UNSIGNED_INT||B.gpuType===Ql;if(B.isInterleavedBufferAttribute){let tt=B.data,ft=tt.isInterleavedBuffer===!0?tt.stride:tt.itemSize,Gt=B.offset;if(tt.isInstancedInterleavedBuffer||tt.isInstancedBufferAttribute){for(let ht=0;ht<F.locationSize;ht++)g(F.location+ht,tt.meshPerAttribute);U.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let ht=0;ht<F.locationSize;ht++)p(F.location+ht);s.bindBuffer(s.ARRAY_BUFFER,W);for(let ht=0;ht<F.locationSize;ht++)_(F.location+ht,X/F.locationSize,J,V,ft*rt,(Gt+X/F.locationSize*ht)*rt,ut)}else{if(B.isInstancedBufferAttribute){for(let tt=0;tt<F.locationSize;tt++)g(F.location+tt,B.meshPerAttribute);U.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let tt=0;tt<F.locationSize;tt++)p(F.location+tt);s.bindBuffer(s.ARRAY_BUFFER,W);for(let tt=0;tt<F.locationSize;tt++)_(F.location+tt,X/F.locationSize,J,V,X*rt,X/F.locationSize*tt*rt,ut)}}else if(A!==void 0){let V=A[P];if(V!==void 0)switch(V.length){case 2:s.vertexAttrib2fv(F.location,V);break;case 3:s.vertexAttrib3fv(F.location,V);break;case 4:s.vertexAttrib4fv(F.location,V);break;default:s.vertexAttrib1fv(F.location,V)}}}}v()}function S(){D();for(let U in n){let O=n[U];for(let w in O){let C=O[w];for(let N in C){let R=C[N];for(let A in R)h(R[A].object),delete R[A];delete C[N]}}delete n[U]}}function b(U){if(n[U.id]===void 0)return;let O=n[U.id];for(let w in O){let C=O[w];for(let N in C){let R=C[N];for(let A in R)h(R[A].object),delete R[A];delete C[N]}}delete n[U.id]}function y(U){for(let O in n){let w=n[O];for(let C in w){let N=w[C];if(N[U.id]===void 0)continue;let R=N[U.id];for(let A in R)h(R[A].object),delete R[A];delete N[U.id]}}}function T(U){for(let O in n){let w=n[O],C=U.isInstancedMesh===!0?U.id:0,N=w[C];if(N!==void 0){for(let R in N){let A=N[R];for(let P in A)h(A[P].object),delete A[P];delete N[R]}delete w[C],Object.keys(w).length===0&&delete n[O]}}}function D(){E(),o=!0,r!==i&&(r=i,l(r.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:c,reset:D,resetDefaultState:E,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfObject:T,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function Gy(s,t,e){let n;function i(a){n=a}function r(a,l){s.drawArrays(n,a,l),e.update(l,n,1)}function o(a,l,h){h!==0&&(s.drawArraysInstanced(n,a,l,h),e.update(l,n,h))}function c(a,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,a,0,l,0,h);let u=0;for(let d=0;d<h;d++)u+=l[d];e.update(u,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=c}function Vy(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(y){return!(y!==sn&&n.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(y){let T=y===tn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==Gn&&y!==pn&&!T&&n.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function a(y){if(y==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=a(l);h!==l&&(Dt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Dt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Dt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=s.getParameter(s.MAX_SAMPLES),b=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:c,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:M,maxSamples:S,samples:b}}function Hy(s){let t=this,e=null,n=0,i=!1,r=!1,o=new xi,c=new Jt,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||i;return i=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let m=f.clippingPlanes,x=f.clipIntersection,p=f.clipShadows,g=s.get(f);if(!i||m===null||m.length===0||r&&!p)r?h(null):l();else{let v=r?0:n,_=v*4,M=g.clippingState||null;a.value=M,M=h(m,u,_,d);for(let S=0;S!==_;++S)M[S]=e[S];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){a.value!==e&&(a.value=e,a.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,m){let x=f!==null?f.length:0,p=null;if(x!==0){if(p=a.value,m!==!0||p===null){let g=d+x*4,v=u.matrixWorldInverse;c.getNormalMatrix(v),(p===null||p.length<g)&&(p=new Float32Array(g));for(let _=0,M=d;_!==x;++_,M+=4)o.copy(f[_]).applyMatrix4(v,c),o.normal.toArray(p,M),p[M+3]=o.constant}a.value=p,a.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var um=256,Wy=3,qy=20,Im=256,Lm=16,Xy=3,Yy=new G,$y=new Lt,aa=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Gc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:o=256,position:c=Yy}=r,a=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=a.autoClear,u=a.autoClearColor,d=a.autoClearDepth,m=a.autoClearStencil,x=t.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,x===null&&(t.background=a.getClearColor($y));let p=new jr(n,i,h);return p.position.copy(c),p.update(a,t),a.autoClear=f,a.autoClearColor=u,a.autoClearDepth=d,a.autoClearStencil=m,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(um,_o(t))}_fromTexture(t,e){t.mapping===xs||t.mapping===Fs?this._setSize(t.image.length===0?um:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Vc(t,!1,!1),n=Math.log2(t)-Wy;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Vc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Zy(),this._integrationMaterial=Ky());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Lm);for(let o=0;o<=n;o++){let c=s.lodToRoughness(o,n);if(o>n-Xy)r.roughness.value=c,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let a=c>0?Math.log2(e)+.5*Math.log2(6/(Im*Math.pow(c,4)))+.5:0;i.roughness.value=c,i.lodBias.value=a,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Jy());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Zy(){return oa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function Ky(){return oa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Lm}},`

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
	`)}function Jy(){return oa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${qy}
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
	`)}function jy(s){let t=new WeakMap,e=new WeakMap,n=null;function i(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===lr||d===ho)if(t.has(u)){let m=t.get(u).texture;return c(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let x=new So(m.height);return x.fromEquirectangularTexture(s,u),t.set(u,x),u.addEventListener("dispose",l),c(x.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,m=d===lr||d===ho,x=d===xs||d===Fs;if(m||x){let p=e.get(u),g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new aa(s)),p=m?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let v=u.image;return m&&v&&v.height>0||x&&v&&a(v)?(n===null&&(n=new aa(s)),p=m?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function c(u,d){return d===lr?u.mapping=xs:d===ho&&(u.mapping=Fs),u}function a(u){let d=0,m=6;for(let x=0;x<m;x++)u[x]!==void 0&&d++;return d===m}function l(u){let d=u.target;d.removeEventListener("dispose",l);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:f}}function Qy(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&ti("WebGLRenderer: "+n+" extension not supported."),i}}}function t1(s,t,e,n){let i={},r=new WeakMap,o=new FinalizationRegistry(m=>delete i[m]);function c(m){a(m.target)}function a(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",c),delete i[m.id],o.unregister(m);let x=r.get(m);x&&(t.remove(x),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function l(m,x){return i[x.id]!==void 0||(x.addEventListener("dispose",c),i[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(m){let x=m.attributes;for(let p in x)t.update(x[p],s.ARRAY_BUFFER)}function f(m){let x=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let v=x!==null?x.count:p.count-1,_=p.count>=65535?qr:Wr,M=new _(Math.ceil(v/3)*6,1),S=M.array;if(x!==null){let y=x.array;g=x.version;for(let T=0,D=0;T<v;T+=3){let E=y[T+0],U=y[T+1],O=y[T+2];S[D++]=E,S[D++]=U,S[D++]=U,S[D++]=O,S[D++]=O,S[D++]=E}}else{g=p.version;for(let y=0,T=0;y<v;y+=3){let D=y+0,E=y+1,U=y+2;S[T++]=D,S[T++]=E,S[T++]=E,S[T++]=U,S[T++]=U,S[T++]=D}}M.version=g;let b=r.get(m);b&&t.remove(b),r.set(m,M)}function u(m){let x=r.get(m);if(x){let p=m.index;p!==null&&x.version<p.version&&f(m)}else f(m);return r.get(m)}function d(){for(let m in i){let x=i[m].deref();x!==void 0&&a(x)}}return{get:l,update:h,getWireframeAttribute:u,dispose:d}}function e1(s,t,e){let n;function i(f){n=f}let r,o;function c(f){r=f.type,o=f.bytesPerElement}function a(f,u){s.drawElements(n,u,r,f*o),e.update(u,n,1)}function l(f,u,d){d!==0&&(s.drawElementsInstanced(n,u,r,f*o,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let x=0;for(let p=0;p<d;p++)x+=u[p];e.update(x,n,1)}this.setMode=i,this.setIndex=c,this.render=a,this.renderInstances=l,this.renderMultiDraw=h}function n1(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,c){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=c*(r/3);break;case s.LINES:e.lines+=c*(r/2);break;case s.LINE_STRIP:e.lines+=c*(r-1);break;case s.LINE_LOOP:e.lines+=c*r;break;case s.POINTS:e.points+=c*r;break;default:qt("WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function i1(s,t,e){let n=new WeakMap,i=new pe;function r(o,c,a){let l=o.morphTargetInfluences,h=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(c);if(u===void 0||u.count!==f){let D=function(){y.dispose(),n.delete(c),c.removeEventListener("dispose",D)};u!==void 0&&u.texture.dispose();let d=c.morphAttributes.position!==void 0,m=c.morphAttributes.normal!==void 0,x=c.morphAttributes.color!==void 0,p=c.morphAttributes.position||[],g=c.morphAttributes.normal||[],v=c.morphAttributes.color||[],_=0;d===!0&&(_=1),m===!0&&(_=2),x===!0&&(_=3);let M=c.attributes.position.count*_,S=1;M>t.maxTextureSize&&(S=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*S*4*f),y=new er(b,M,S,f);y.type=pn,y.needsUpdate=!0;let T=_*4;for(let E=0;E<f;E++){let U=p[E],O=g[E],w=v[E],C=M*S*4*E;for(let N=0;N<U.count;N++){let R=N*T;d===!0&&(i.fromBufferAttribute(U,N),b[C+R+0]=i.x,b[C+R+1]=i.y,b[C+R+2]=i.z,b[C+R+3]=0),m===!0&&(i.fromBufferAttribute(O,N),b[C+R+4]=i.x,b[C+R+5]=i.y,b[C+R+6]=i.z,b[C+R+7]=0),x===!0&&(i.fromBufferAttribute(w,N),b[C+R+8]=i.x,b[C+R+9]=i.y,b[C+R+10]=i.z,b[C+R+11]=w.itemSize===4?i.w:1)}}u={count:f,texture:y,size:new zt(M,S)},n.set(c,u),c.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let m=c.morphTargetsRelative?1:1-d;a.getUniforms().setValue(s,"morphTargetBaseInfluence",m),a.getUniforms().setValue(s,"morphTargetInfluences",l)}a.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),a.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function s1(s,t,e,n,i){let r=new WeakMap;function o(l){let h=i.render.frame,f=l.geometry,u=t.get(l,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==h&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function c(){r=new WeakMap}function a(l){let h=l.target;h.removeEventListener("dispose",a),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:c}}var r1={[Pu]:"LINEAR_TONE_MAPPING",[Iu]:"REINHARD_TONE_MAPPING",[Lu]:"CINEON_TONE_MAPPING",[Nu]:"ACES_FILMIC_TONE_MAPPING",[Uu]:"AGX_TONE_MAPPING",[Fu]:"NEUTRAL_TONE_MAPPING",[Du]:"CUSTOM_TONE_MAPPING"};function a1(s,t,e,n,i,r){let o=new He(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,a=null,l=null,h=new re;h.setAttribute("position",new Vt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Vt([0,2,0,0,2,0],2));let f=new Gl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ee(h,f),d=new wi(-1,1,1,-1,0,1),m=null,x=null,p=!1,g,v=null,_=[],M=!1,S=performance.now();this.setSize=function(b,y){o.setSize(b,y),c!==null&&c.setSize(b,y),a!==null&&a.setSize(b,y);for(let T=0;T<_.length;T++){let D=_[T];D.setSize&&D.setSize(b,y)}},this.setEffects=function(b){_=b,M=_.length>0&&_[0].isRenderPass===!0;let y=o.width,T=o.height;_.length>0&&c===null&&(c=new He(y,T,{type:tn,depthBuffer:!1,stencilBuffer:!1}),a=new He(y,T,{type:tn,depthBuffer:!1,stencilBuffer:!1}));let D=i===!0&&_.some(E=>E.needsDepthTexture===!0);D!==(o.depthTexture!==null)&&(D===!0&&l===null&&(l=new bi(y,T),r===!0&&(l.format=Hi,l.type=cr)),o.dispose(),o.depthTexture=D?l:null,o.resolveDepthBuffer=D,o.storeMultisampledDepthBuffer=D);for(let E=0;E<_.length;E++){let U=_[E];U.setSize&&U.setSize(y,T),D&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(l)}},this.begin=function(b,y){if(p||b.toneMapping===ii&&_.length===0)return!1;if(v=y,y!==null){let T=y.width,D=y.height;(o.width!==T||o.height!==D)&&this.setSize(T,D)}return M===!1&&b.setRenderTarget(o),g=b.toneMapping,b.toneMapping=ii,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=g,p=!0;let y=performance.now(),T=(y-S)/1e3;S=y;let D=o,E=c;for(let U=0;U<_.length;U++){let O=_[U];O.enabled!==!1&&(O.render(b,E,D,T),O.needsSwap!==!1&&(D=E,E=E===c?a:c))}if(m!==b.outputColorSpace||x!==b.toneMapping){m=b.outputColorSpace,x=b.toneMapping,f.defines={},le.getTransfer(m)===be&&(f.defines.SRGB_TRANSFER="");let U=r1[x];U&&(f.defines[U]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=D.texture,b.setRenderTarget(v),b.render(u,d),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),c!==null&&c.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var Nm=new Qe,Dm=new bi(1,1),Um=new Ka(1),Fm=new er,Om=new Ol,Bm=new Za,fm=[],dm=[],pm=new Float32Array(16),mm=new Float32Array(9),gm=new Float32Array(4);function la(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=fm[i];if(r===void 0&&(r=new Float32Array(i),fm[i]=r),t!==0){n.toArray(r,0);for(let o=1,c=0;o!==t;++o)c+=e,s[o].toArray(r,c)}return r}function cn(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function hn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Wc(s,t){let e=dm[t];e===void 0&&(e=new Int32Array(t),dm[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function o1(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function l1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;s.uniform2fv(this.addr,t),hn(e,t)}}function c1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(cn(e,t))return;s.uniform3fv(this.addr,t),hn(e,t)}}function h1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;s.uniform4fv(this.addr,t),hn(e,t)}}function u1(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;gm.set(n),s.uniformMatrix2fv(this.addr,!1,gm),hn(e,n)}}function f1(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;mm.set(n),s.uniformMatrix3fv(this.addr,!1,mm),hn(e,n)}}function d1(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;pm.set(n),s.uniformMatrix4fv(this.addr,!1,pm),hn(e,n)}}function p1(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function m1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;s.uniform2iv(this.addr,t),hn(e,t)}}function g1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;s.uniform3iv(this.addr,t),hn(e,t)}}function x1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;s.uniform4iv(this.addr,t),hn(e,t)}}function v1(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function y1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;s.uniform2uiv(this.addr,t),hn(e,t)}}function _1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;s.uniform3uiv(this.addr,t),hn(e,t)}}function M1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;s.uniform4uiv(this.addr,t),hn(e,t)}}function qc(s){return s.version===0&&(s.compareFunction=Yu,s.needsUpdate=!0),s}function b1(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=qc(Dm):r=Nm,e.setTexture2D(t||r,i)}function S1(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Om,i)}function w1(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=qc(Um):r=Bm,e.setTextureCube(t||r,i)}function T1(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Fm,i)}function A1(s){switch(s){case 5126:return o1;case 35664:return l1;case 35665:return c1;case 35666:return h1;case 35674:return u1;case 35675:return f1;case 35676:return d1;case 5124:case 35670:return p1;case 35667:case 35671:return m1;case 35668:case 35672:return g1;case 35669:case 35673:return x1;case 5125:return v1;case 36294:return y1;case 36295:return _1;case 36296:return M1;case 35678:case 36198:case 36298:case 36306:case 35682:return b1;case 35679:case 36299:case 36307:return S1;case 35680:case 36300:case 36308:case 36293:return w1;case 36289:case 36303:case 36311:case 36292:return T1}}function E1(s,t){s.uniform1fv(this.addr,t)}function R1(s,t){let e=la(t,this.size,2);s.uniform2fv(this.addr,e)}function C1(s,t){let e=la(t,this.size,3);s.uniform3fv(this.addr,e)}function P1(s,t){let e=la(t,this.size,4);s.uniform4fv(this.addr,e)}function I1(s,t){let e=la(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function L1(s,t){let e=la(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function N1(s,t){let e=la(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function D1(s,t){s.uniform1iv(this.addr,t)}function U1(s,t){s.uniform2iv(this.addr,t)}function F1(s,t){s.uniform3iv(this.addr,t)}function O1(s,t){s.uniform4iv(this.addr,t)}function B1(s,t){s.uniform1uiv(this.addr,t)}function z1(s,t){s.uniform2uiv(this.addr,t)}function k1(s,t){s.uniform3uiv(this.addr,t)}function G1(s,t){s.uniform4uiv(this.addr,t)}function V1(s,t,e){let n=this.cache,i=t.length,r=Wc(e,i);cn(n,r)||(s.uniform1iv(this.addr,r),hn(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=qc(Dm):o=Nm;for(let c=0;c!==i;++c)e.setTexture2D(t[c]||o,r[c])}function H1(s,t,e){let n=this.cache,i=t.length,r=Wc(e,i);cn(n,r)||(s.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Om,r[o])}function W1(s,t,e){let n=this.cache,i=t.length,r=Wc(e,i);cn(n,r)||(s.uniform1iv(this.addr,r),hn(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=qc(Um):o=Bm;for(let c=0;c!==i;++c)e.setTextureCube(t[c]||o,r[c])}function q1(s,t,e){let n=this.cache,i=t.length,r=Wc(e,i);cn(n,r)||(s.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Fm,r[o])}function X1(s){switch(s){case 5126:return E1;case 35664:return R1;case 35665:return C1;case 35666:return P1;case 35674:return I1;case 35675:return L1;case 35676:return N1;case 5124:case 35670:return D1;case 35667:case 35671:return U1;case 35668:case 35672:return F1;case 35669:case 35673:return O1;case 5125:return B1;case 36294:return z1;case 36295:return k1;case 36296:return G1;case 35678:case 36198:case 36298:case 36306:case 35682:return V1;case 35679:case 36299:case 36307:return H1;case 35680:case 36300:case 36308:case 36293:return W1;case 36289:case 36303:case 36311:case 36292:return q1}}var of=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=A1(e.type)}},lf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=X1(e.type)}},cf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let c=i[r];c.setValue(t,e[c.id],n)}}},sf=/(\w+)(\])?(\[|\.)?/g;function xm(s,t){s.seq.push(t),s.map[t.id]=t}function Y1(s,t,e){let n=s.name,i=n.length;for(sf.lastIndex=0;;){let r=sf.exec(n),o=sf.lastIndex,c=r[1],a=r[2]==="]",l=r[3];if(a&&(c=c|0),l===void 0||l==="["&&o+2===i){xm(e,l===void 0?new of(c,s,t):new lf(c,s,t));break}else{let f=e.map[c];f===void 0&&(f=new cf(c),xm(e,f)),e=f}}}var ra=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let c=t.getActiveUniform(e,o),a=t.getUniformLocation(e,c.name);Y1(c,a,this)}let i=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let c=e[r],a=n[c.id];a.needsUpdate!==!1&&c.setValue(t,a.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function vm(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var $1=37297,Z1=0;function K1(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let c=o+1;n.push(`${c===t?">":" "} ${c}: ${e[o]}`)}return n.join(`
`)}var ym=new Jt;function J1(s){le._getMatrix(ym,le.workingColorSpace,s);let t=`mat3( ${ym.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(s)){case za:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return Dt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function _m(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let c=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+K1(s.getShaderSource(t),c)}else return r}function j1(s,t){let e=J1(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Q1={[Pu]:"Linear",[Iu]:"Reinhard",[Lu]:"Cineon",[Nu]:"ACESFilmic",[Uu]:"AgX",[Fu]:"Neutral",[Du]:"Custom"};function t_(s,t){let e=Q1[t];return e===void 0?(Dt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var kc=new G;function e_(){le.getLuminanceCoefficients(kc);let s=kc.x.toFixed(4),t=kc.y.toFixed(4),e=kc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function n_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bo).join(`
`)}function i_(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function s_(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,c=1;r.type===s.FLOAT_MAT2&&(c=2),r.type===s.FLOAT_MAT3&&(c=3),r.type===s.FLOAT_MAT4&&(c=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:c}}return e}function bo(s){return s!==""}function Mm(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function bm(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var r_=/^[ \t]*#include +<([\w\d./]+)>/gm;function hf(s){return s.replace(r_,a_)}function a_(s,t){let e=ne[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return hf(e)}var o_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sm(s){return s.replace(o_,l_)}function l_(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function wm(s){let t=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var c_={[rr]:"SHADOWMAP_TYPE_PCF",[ta]:"SHADOWMAP_TYPE_VSM"};function h_(s){return c_[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var u_={[Fs]:"ENVMAP_MODE_REFRACTION"};function f_(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":u_[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var d_={[Cu]:"ENVMAP_BLENDING_MULTIPLY",[Vp]:"ENVMAP_BLENDING_MIX",[Hp]:"ENVMAP_BLENDING_ADD"};function p_(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":d_[s.combine]||"ENVMAP_BLENDING_NONE"}function m_(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,c=e.fragmentShader,a=h_(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=f_(e),f=p_(e),u=n_(e),d=i_(r),m=i.createProgram(),x,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(bo).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(bo).join(`
`),p.length>0&&(p+=`
`)):(x=[wm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bo).join(`
`),p=[wm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ii?"#define TONE_MAPPING":"",e.toneMapping!==ii?ne.tonemapping_pars_fragment:"",e.toneMapping!==ii?t_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,j1("linearToOutputTexel",e.outputColorSpace),e_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(bo).join(`
`)),o=hf(o),o=Mm(o,e),o=bm(o,e),c=hf(c),c=Mm(c,e),c=bm(c,e),o=Sm(o),c=Sm(c),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===Zu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Zu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=g+x+o,_=g+p+c,M=vm(i,i.VERTEX_SHADER,v),S=vm(i,i.FRAGMENT_SHADER,_);i.attachShader(m,M),i.attachShader(m,S),e.index0AttributeName!==void 0?i.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function b(E){if(s.debug.checkShaderErrors){let U=i.getProgramInfoLog(m)||"",O=i.getShaderInfoLog(M)||"",w=i.getShaderInfoLog(S)||"",C=U.trim(),N=O.trim(),R=w.trim(),A=!0,P=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(A=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,M,S);else{let F=_m(i,M,"vertex"),B=_m(i,S,"fragment");qt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+C+`
`+F+`
`+B)}else C!==""?Dt("WebGLProgram: Program Info Log:",C):(N===""||R==="")&&(P=!1);P&&(E.diagnostics={runnable:A,programLog:C,vertexShader:{log:N,prefix:x},fragmentShader:{log:R,prefix:p}})}i.deleteShader(M),i.deleteShader(S),y=new ra(i,m),T=s_(i,m)}let y;this.getUniforms=function(){return y===void 0&&b(this),y};let T;this.getAttributes=function(){return T===void 0&&b(this),T};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=i.getProgramParameter(m,$1)),D},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Z1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=S,this}var g_=0,uf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ff(t),e.set(t,n)),n}},ff=class{constructor(t){this.id=g_++,this.code=t,this.usedTimes=0}};function x_(s){return s===Os||s===xo||s===vo}function v_(s,t,e,n,i,r){let o=new Ga,c=new uf,a=new Set,l=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(y){return a.add(y),y===0?"uv":`uv${y}`}function m(y,T,D,E,U,O){let w=E.fog,C=U.geometry,N=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?E.environment:null,R=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,A=t.get(y.envMap||N,R),P=u[y.type],F=n.precision;y.precision!==null&&(F=n.getMaxPrecision(y.precision),F!==y.precision&&Dt("WebGLProgram.getParameters:",y.precision,"not supported, using",F,"instead."));let B=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,V=B!==void 0?B.length:0,X=0;C.morphAttributes.position!==void 0&&(X=1),C.morphAttributes.normal!==void 0&&(X=2),C.morphAttributes.color!==void 0&&(X=3);let K,W,J,rt;if(P){let bt=Yi[P];K=bt.vertexShader,W=bt.fragmentShader}else{K=y.vertexShader,W=y.fragmentShader;let bt=c.getVertexShaderStage(y),oe=c.getFragmentShaderStage(y);c.update(y,bt,oe),J=bt.id,rt=oe.id}let ut=s.getRenderTarget(),tt=s.state.buffers.depth.getReversed(),ft=U.isInstancedMesh===!0,Gt=U.isBatchedMesh===!0,ht=!!y.map,Bt=!!y.matcap,Kt=!!A,Ft=Kt&&A.isPMREMTexture===!0,_e=!!y.aoMap,jt=!!y.lightMap,Ae=!!y.bumpMap&&y.wireframe===!1,ie=!!y.normalMap,Je=!!y.displacementMap,ze=!!y.emissiveMap,gn=!!y.metalnessMap,Pn=!!y.roughnessMap,In=y.anisotropy>0,q=y.clearcoat>0,Jn=y.diffuseRoughness>0,ke=y.dispersion>0,Ge=y.retroreflectivity>0,gt=y.iridescence>0,an=y.sheen>0,Ht=y.transmission>0,Qt=In&&!!y.anisotropyMap,z=q&&!!y.clearcoatMap,I=q&&!!y.clearcoatNormalMap,Y=q&&!!y.clearcoatRoughnessMap,ot=Jn&&!!y.diffuseRoughnessMap,st=gt&&!!y.iridescenceMap,pt=gt&&!!y.iridescenceThicknessMap,xt=an&&!!y.sheenColorMap,nt=an&&!!y.sheenRoughnessMap,it=!!y.specularMap,mt=!!y.specularColorMap,Rt=!!y.specularIntensityMap,k=Ht&&!!y.transmissionMap,et=Ht&&!!y.thicknessMap,lt=!!y.gradientMap,dt=!!y.alphaMap,_t=y.alphaTest>0,Mt=!!y.alphaHash,Wt=!!y.extensions,ct=ii;y.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(ct=s.toneMapping);let se=Ft?A.isCompressedCubeTexture?A.image[0].mipmaps:A.mipmaps:null,Nt={shaderID:P,shaderType:y.type,shaderName:y.name,vertexShader:K,fragmentShader:W,defines:y.defines,customVertexShaderID:J,customFragmentShaderID:rt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:F,batching:Gt,batchingColor:Gt&&U._colorsTexture!==null,instancing:ft,instancingColor:ft&&U.instanceColor!==null,instancingMorph:ft&&U.morphTexture!==null,outputColorSpace:ut===null?s.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:le.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:ht,matcap:Bt,envMap:Kt,envMapMode:Kt&&A.mapping,envMapPMREM:Ft,envMapMaxLod:Ft?se.length-1:null,envMapSize:Ft?se[0].width:null,aoMap:_e,lightMap:jt,bumpMap:Ae,normalMap:ie,displacementMap:Je,emissiveMap:ze,normalMapObjectSpace:ie&&y.normalMapType===Yp,normalMapTangentSpace:ie&&y.normalMapType===Fc,packedNormalMap:ie&&y.normalMapType===Fc&&x_(y.normalMap.format),metalnessMap:gn,roughnessMap:Pn,anisotropy:In,anisotropyMap:Qt,clearcoat:q,clearcoatMap:z,clearcoatNormalMap:I,clearcoatRoughnessMap:Y,diffuseRoughness:Jn,diffuseRoughnessMap:ot,dispersion:ke,retroreflection:Ge,iridescence:gt,iridescenceMap:st,iridescenceThicknessMap:pt,sheen:an,sheenColorMap:xt,sheenRoughnessMap:nt,specularMap:it,specularColorMap:mt,specularIntensityMap:Rt,transmission:Ht,transmissionMap:k,thicknessMap:et,gradientMap:lt,opaque:y.transparent===!1&&y.blending===ea&&y.alphaToCoverage===!1,alphaMap:dt,alphaTest:_t,alphaHash:Mt,combine:y.combine,mapUv:ht&&d(y.map.channel),aoMapUv:_e&&d(y.aoMap.channel),lightMapUv:jt&&d(y.lightMap.channel),bumpMapUv:Ae&&d(y.bumpMap.channel),normalMapUv:ie&&d(y.normalMap.channel),displacementMapUv:Je&&d(y.displacementMap.channel),emissiveMapUv:ze&&d(y.emissiveMap.channel),metalnessMapUv:gn&&d(y.metalnessMap.channel),roughnessMapUv:Pn&&d(y.roughnessMap.channel),anisotropyMapUv:Qt&&d(y.anisotropyMap.channel),clearcoatMapUv:z&&d(y.clearcoatMap.channel),clearcoatNormalMapUv:I&&d(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&d(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&d(y.diffuseRoughnessMap.channel),iridescenceMapUv:st&&d(y.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&d(y.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&d(y.sheenColorMap.channel),sheenRoughnessMapUv:nt&&d(y.sheenRoughnessMap.channel),specularMapUv:it&&d(y.specularMap.channel),specularColorMapUv:mt&&d(y.specularColorMap.channel),specularIntensityMapUv:Rt&&d(y.specularIntensityMap.channel),transmissionMapUv:k&&d(y.transmissionMap.channel),thicknessMapUv:et&&d(y.thicknessMap.channel),alphaMapUv:dt&&d(y.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(ie||In),vertexNormals:!!C.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!C.attributes.uv&&(ht||dt),fog:!!w,useFog:y.fog===!0,fogExp2:!!w&&w.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||C.attributes.normal===void 0&&ie===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:tt,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:X,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(bt=>bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&D.length>0,shadowMapType:s.shadowMap.type,toneMapping:ct,decodeVideoTexture:ht&&y.map.isVideoTexture===!0&&le.getTransfer(y.map.colorSpace)===be,decodeVideoTextureEmissive:ze&&y.emissiveMap.isVideoTexture===!0&&le.getTransfer(y.emissiveMap.colorSpace)===be,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===me,flipSided:y.side===vn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Wt&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&y.extensions.multiDraw===!0||Gt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Nt.vertexUv1s=a.has(1),Nt.vertexUv2s=a.has(2),Nt.vertexUv3s=a.has(3),a.clear(),Nt}function x(y){let T=[];if(y.shaderID?T.push(y.shaderID):(T.push(y.customVertexShaderID),T.push(y.customFragmentShaderID)),y.defines!==void 0)for(let D in y.defines)T.push(D),T.push(y.defines[D]);return y.isRawShaderMaterial===!1&&(p(T,y),g(T,y)),T.push(y.customProgramCacheKey),T.join()}function p(y,T){y.push(T.precision),y.push(T.outputColorSpace),y.push(T.envMapMode),y.push(T.envMapPMREM),y.push(T.envMapMaxLod),y.push(T.envMapSize),y.push(T.mapUv),y.push(T.alphaMapUv),y.push(T.lightMapUv),y.push(T.aoMapUv),y.push(T.bumpMapUv),y.push(T.normalMapUv),y.push(T.displacementMapUv),y.push(T.emissiveMapUv),y.push(T.metalnessMapUv),y.push(T.roughnessMapUv),y.push(T.anisotropyMapUv),y.push(T.clearcoatMapUv),y.push(T.clearcoatNormalMapUv),y.push(T.clearcoatRoughnessMapUv),y.push(T.diffuseRoughnessMapUv),y.push(T.iridescenceMapUv),y.push(T.iridescenceThicknessMapUv),y.push(T.sheenColorMapUv),y.push(T.sheenRoughnessMapUv),y.push(T.specularMapUv),y.push(T.specularColorMapUv),y.push(T.specularIntensityMapUv),y.push(T.transmissionMapUv),y.push(T.thicknessMapUv),y.push(T.combine),y.push(T.fogExp2),y.push(T.sizeAttenuation),y.push(T.morphTargetsCount),y.push(T.numSunLights),y.push(T.numDirLights),y.push(T.numPointLights),y.push(T.numSpotLights),y.push(T.numSpotLightMaps),y.push(T.numHemiLights),y.push(T.numRectAreaLights),y.push(T.numSunLightShadows),y.push(T.numDirLightShadows),y.push(T.numPointLightShadows),y.push(T.numSpotLightShadows),y.push(T.numSpotLightShadowsWithMaps),y.push(T.numLightProbeGrids),y.push(T.shadowMapType),y.push(T.toneMapping),y.push(T.numClippingPlanes),y.push(T.numClipIntersection),y.push(T.depthPacking)}function g(y,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function v(y){let T=u[y.type],D;if(T){let E=Yi[T];D=rm.clone(E.uniforms)}else D=y.uniforms;return D}function _(y,T){let D=h.get(T);return D!==void 0?++D.usedTimes:(D=new m_(s,T,y,i),l.push(D),h.set(T,D)),D}function M(y){if(--y.usedTimes===0){let T=l.indexOf(y);l[T]=l[l.length-1],l.pop(),h.delete(y.cacheKey),y.destroy()}}function S(y){c.remove(y)}function b(){c.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:v,acquireProgram:_,releaseProgram:M,releaseShaderCache:S,programs:l,dispose:b}}function y_(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let c=s.get(o);return c===void 0&&(c={},s.set(o,c)),c}function n(o){s.delete(o)}function i(o,c,a){s.get(o)[c]=a}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function __(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Tm(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Am(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function c(u,d,m,x,p,g){let v=s[t];return v===void 0?(v={id:u.id,object:u,geometry:d,material:m,materialVariant:o(u),groupOrder:x,renderOrder:u.renderOrder,z:p,group:g},s[t]=v):(v.id=u.id,v.object=u,v.geometry=d,v.material=m,v.materialVariant=o(u),v.groupOrder=x,v.renderOrder=u.renderOrder,v.z=p,v.group=g),t++,v}function a(u,d,m,x,p,g,v){v.reversedDepth===!0&&(p=-p);let _=c(u,d,m,x,p,g);m.transmission>0?n.push(_):m.transparent===!0?i.push(_):e.push(_)}function l(u,d,m,x,p,g){let v=c(u,d,m,x,p,g);m.transmission>0?n.unshift(v):m.transparent===!0?i.unshift(v):e.unshift(v)}function h(u,d){e.length>1&&e.sort(u||__),n.length>1&&n.sort(d||Tm),i.length>1&&i.sort(d||Tm)}function f(){for(let u=t,d=s.length;u<d;u++){let m=s[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:f,sort:h}}function M_(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new Am,s.set(n,[o])):i>=r.length?(o=new Am,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function b_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new G,color:new Lt};break;case"SpotLight":e={position:new G,direction:new G,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new G,halfWidth:new G,halfHeight:new G};break}return s[t.id]=e,e}}}function S_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var w_=0;function T_(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function A_(s){let t=new b_,e=S_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new G,r=new At,o=new At;function c(l){let h=0,f=0,u=0,d=0,m=0,x=0,p=0,g=0,v=0,_=0,M=0,S=0,b=0,y=0,T=0,D=0;l.sort(T_);for(let U=0,O=l.length;U<O;U++){let w=l[U],C=w.color,N=w.intensity,R=w.distance,A=null;if(w.shadow&&w.shadow.map&&(w.shadow.map.texture.format===Os?A=w.shadow.map.texture:A=w.shadow.map.depthTexture||w.shadow.map.texture),w.isAmbientLight)h+=C.r*N,f+=C.g*N,u+=C.b*N;else if(w.isSunLight){let P=t.get(w);if(P.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let F=w.shadow,B=e.get(w);B.shadowIntensity=F.intensity,B.shadowBias=F.bias,B.shadowNormalBias=F.normalBias,B.shadowRadius=F.radius,B.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),n.sunShadow[m]=B,n.sunShadowMap[m]=A;let V=F.getViewportCount();for(let X=0;X<V;X++)n.sunShadowMatrix[x+X]=F.getMatrix(X),n.sunShadowCascade[x+X]=F._cascadeData[X];x+=V,m++}n.sun[d]=P,d++}else if(w.isDirectionalLight){let P=t.get(w);if(P.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let F=w.shadow,B=e.get(w);B.shadowIntensity=F.intensity,B.shadowBias=F.bias,B.shadowNormalBias=F.normalBias,B.shadowRadius=F.radius,B.shadowMapSize=F.mapSize,n.directionalShadow[p]=B,n.directionalShadowMap[p]=A,n.directionalShadowMatrix[p]=w.shadow.matrix,S++}n.directional[p]=P,p++}else if(w.isSpotLight){let P=t.get(w);P.position.setFromMatrixPosition(w.matrixWorld),P.color.copy(C).multiplyScalar(N),P.distance=R,P.coneCos=Math.cos(w.angle),P.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),P.decay=w.decay,n.spot[v]=P;let F=w.shadow;if(w.map&&(n.spotLightMap[T]=w.map,T++,F.updateMatrices(w),w.castShadow&&D++),n.spotLightMatrix[v]=F.matrix,w.castShadow){let B=e.get(w);B.shadowIntensity=F.intensity,B.shadowBias=F.bias,B.shadowNormalBias=F.normalBias,B.shadowRadius=F.radius,B.shadowMapSize=F.mapSize,n.spotShadow[v]=B,n.spotShadowMap[v]=A,y++}v++}else if(w.isRectAreaLight){let P=t.get(w);P.color.copy(C).multiplyScalar(N),P.halfWidth.set(w.width*.5,0,0),P.halfHeight.set(0,w.height*.5,0),n.rectArea[_]=P,_++}else if(w.isPointLight){let P=t.get(w);if(P.color.copy(w.color).multiplyScalar(w.intensity),P.distance=w.distance,P.decay=w.decay,w.castShadow){let F=w.shadow,B=e.get(w);B.shadowIntensity=F.intensity,B.shadowBias=F.bias,B.shadowNormalBias=F.normalBias,B.shadowRadius=F.radius,B.shadowMapSize=F.mapSize,B.shadowCameraNear=F.camera.near,B.shadowCameraFar=F.camera.far,n.pointShadow[g]=B,n.pointShadowMap[g]=A,n.pointShadowMatrix[g]=w.shadow.matrix,b++}n.point[g]=P,g++}else if(w.isHemisphereLight){let P=t.get(w);P.skyColor.copy(w.color).multiplyScalar(N),P.groundColor.copy(w.groundColor).multiplyScalar(N),n.hemi[M]=P,M++}}_>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=St.LTC_FLOAT_1,n.rectAreaLTC2=St.LTC_FLOAT_2):(n.rectAreaLTC1=St.LTC_HALF_1,n.rectAreaLTC2=St.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let E=n.hash;(E.sunLength!==d||E.directionalLength!==p||E.pointLength!==g||E.spotLength!==v||E.rectAreaLength!==_||E.hemiLength!==M||E.numSunShadows!==m||E.numDirectionalShadows!==S||E.numPointShadows!==b||E.numSpotShadows!==y||E.numSpotMaps!==T)&&(n.sun.length=d,n.directional.length=p,n.spot.length=v,n.rectArea.length=_,n.point.length=g,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+T-D,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=D,E.sunLength=d,E.directionalLength=p,E.pointLength=g,E.spotLength=v,E.rectAreaLength=_,E.hemiLength=M,E.numSunShadows=m,E.numDirectionalShadows=S,E.numPointShadows=b,E.numSpotShadows=y,E.numSpotMaps=T,n.version=w_++)}function a(l,h){let f=0,u=0,d=0,m=0,x=0,p=0,g=h.matrixWorldInverse;for(let v=0,_=l.length;v<_;v++){let M=l[v];if(M.isSunLight){let S=n.sun[f];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(g),f++}else if(M.isDirectionalLight){let S=n.directional[u];S.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(g),u++}else if(M.isSpotLight){let S=n.spot[m];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(g),m++}else if(M.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let S=n.point[d];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let S=n.hemi[p];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(g),p++}}}return{setup:c,setupView:a,state:n}}function Em(s){let t=new A_(s),e=[],n=[],i=[];function r(f){h.camera=f,e.length=0,n.length=0,i.length=0}function o(f){f.isLightProbeGrid?i.push(f):e.push(f)}function c(f){n.push(f)}function a(){t.setup(e),i.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function l(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:c}}function E_(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),c;return o===void 0?(c=new Em(s),t.set(i,[c])):r>=o.length?(c=new Em(s),o.push(c)):c=o[r],c}function n(){t=new WeakMap}return{get:e,dispose:n}}var R_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,C_=`uniform sampler2D shadow_pass;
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
}`,P_=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],I_=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Rm=new At,Mo=new G,rf=new G;function L_(s,t,e){let n=new Ns,i=new zt,r=new zt,o=new pe,c=new Ds,a=new Vl,l={},h=e.maxTextureSize,f={[Vi]:vn,[vn]:Vi,[me]:me},u=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new zt},radius:{value:4}},vertexShader:R_,fragmentShader:C_}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new re;m.setAttribute("position",new Zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ee(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rr;let g=this.type;this.render=function(b,y,T){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===Tp&&(Dt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=rr);let D=s.getRenderTarget(),E=s.getActiveCubeFace(),U=s.getActiveMipmapLevel(),O=s.state;O.setBlending(ar),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let w=g!==this.type;w&&y.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(N=>N.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,N=b.length;C<N;C++){let R=b[C],A=R.shadow;if(A===void 0){Dt("WebGLShadowMap:",R,"has no shadow.");continue}if(A.autoUpdate===!1&&A.needsUpdate===!1)continue;i.copy(A.mapSize);let P=A.getFrameExtents();i.multiply(P),r.copy(A.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/P.x),i.x=r.x*P.x,A.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/P.y),i.y=r.y*P.y,A.mapSize.y=r.y));let F=s.state.buffers.depth.getReversed();if(A.camera._reversedDepth=F,A.map===null||w===!0){if(A.map!==null&&(A.map.depthTexture!==null&&(A.map.depthTexture.dispose(),A.map.depthTexture=null),A.map.dispose()),this.type===ta){if(R.isPointLight){Dt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}A.map=new He(i.x,i.y,{format:Os,type:tn,minFilter:Ce,magFilter:Ce,generateMipmaps:!1}),A.map.texture.name=R.name+".shadowMap",A.map.depthTexture=new bi(i.x,i.y,pn),A.map.depthTexture.name=R.name+".shadowMapDepth",A.map.depthTexture.format=Oi,A.map.depthTexture.compareFunction=null,A.map.depthTexture.minFilter=Le,A.map.depthTexture.magFilter=Le}else R.isPointLight?(A.map=new So(i.x),A.map.depthTexture=new Ka(i.x,$n)):(A.map=new He(i.x,i.y),A.map.depthTexture=new bi(i.x,i.y,$n)),A.map.depthTexture.name=R.name+".shadowMap",A.map.depthTexture.format=Oi,this.type===rr?(A.map.depthTexture.compareFunction=F?Xu:qu,A.map.depthTexture.minFilter=Ce,A.map.depthTexture.magFilter=Ce):(A.map.depthTexture.compareFunction=null,A.map.depthTexture.minFilter=Le,A.map.depthTexture.magFilter=Le);A.camera.updateProjectionMatrix()}A.map.isWebGLCubeRenderTarget!==!0&&(A.map.width!==i.x||A.map.height!==i.y)&&A.map.setSize(i.x,i.y);let B=A.map.isWebGLCubeRenderTarget?6:A.getViewportCount();R.isPointLight!==!0&&A.updateMatrices(R,T);let V=(A.camera.layers.mask&4294967294)!==0?A.camera.layers:T.layers;for(let X=0;X<B;X++){let K=A.getCamera(X);if(R.isPointLight){let W=A.camera,J=A.matrix,rt=R.distance||W.far;rt!==W.far&&(W.far=rt,W.updateProjectionMatrix()),Mo.setFromMatrixPosition(R.matrixWorld),W.position.copy(Mo),rf.copy(W.position),rf.add(P_[X]),W.up.copy(I_[X]),W.lookAt(rf),W.updateMatrixWorld(),J.makeTranslation(-Mo.x,-Mo.y,-Mo.z),Rm.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),A._frustum.setFromProjectionMatrix(Rm,W.coordinateSystem,W.reversedDepth)}if(A.map.isWebGLCubeRenderTarget)s.setRenderTarget(A.map,X),s.clear();else{X===0&&(s.setRenderTarget(A.map),s.clear());let W=A.getViewport(X);o.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),O.viewport(o)}n=A.getFrustum(X),M(y,T,K,R,V,this.type)}A.isPointLightShadow!==!0&&this.type===ta&&v(A,T),A.needsUpdate=!1}g=this.type,p.needsUpdate=!1,s.setRenderTarget(D,E,U)};function v(b,y){let T=t.update(x);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new He(i.x,i.y,{format:Os,type:tn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(y,null,T,u,x,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(y,null,T,d,x,null)}function _(b,y,T,D){let E=null,U=T.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(U!==void 0)E=U;else if(E=T.isPointLight===!0?a:c,s.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let O=E.uuid,w=y.uuid,C=l[O];C===void 0&&(C={},l[O]=C);let N=C[w];N===void 0&&(N=E.clone(),C[w]=N,y.addEventListener("dispose",S)),E=N}if(E.visible=y.visible,E.wireframe=y.wireframe,D===ta?E.side=y.shadowSide!==null?y.shadowSide:y.side:E.side=y.shadowSide!==null?y.shadowSide:f[y.side],E.alphaMap=y.alphaMap,E.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,E.map=y.map,E.clipShadows=y.clipShadows,E.clippingPlanes=y.clippingPlanes,E.clipIntersection=y.clipIntersection,E.displacementMap=y.displacementMap,E.displacementScale=y.displacementScale,E.displacementBias=y.displacementBias,E.wireframeLinewidth=y.wireframeLinewidth,E.linewidth=y.linewidth,T.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let O=s.properties.get(E);O.light=T}return E}function M(b,y,T,D,E,U){if(b.visible===!1)return;if(b.layers.test(E)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&U===ta)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,b.matrixWorld);let C=t.update(b),N=b.material;if(Array.isArray(N)){let R=C.groups;for(let A=0,P=R.length;A<P;A++){let F=R[A],B=N[F.materialIndex];if(B&&B.visible){let V=_(b,B,D,U);b.onBeforeShadow(s,b,y,T,C,V,F),s.renderBufferDirect(T,null,C,V,b,F),b.onAfterShadow(s,b,y,T,C,V,F)}}}else if(N.visible){let R=_(b,N,D,U);b.onBeforeShadow(s,b,y,T,C,R,null),s.renderBufferDirect(T,null,C,R,b,null),b.onAfterShadow(s,b,y,T,C,R,null)}}let w=b.children;for(let C=0,N=w.length;C<N;C++)M(w[C],y,T,D,E,U)}function S(b){b.target.removeEventListener("dispose",S);for(let T in l){let D=l[T],E=b.target.uuid;E in D&&(D[E].dispose(),delete D[E])}}}function N_(s,t){function e(){let k=!1,et=new pe,lt=null,dt=new pe(0,0,0,0);return{setMask:function(_t){lt!==_t&&!k&&(s.colorMask(_t,_t,_t,_t),lt=_t)},setLocked:function(_t){k=_t},setClear:function(_t,Mt,Wt,ct,se){se===!0&&(_t*=ct,Mt*=ct,Wt*=ct),et.set(_t,Mt,Wt,ct),dt.equals(et)===!1&&(s.clearColor(_t,Mt,Wt,ct),dt.copy(et))},reset:function(){k=!1,lt=null,dt.set(-1,0,0,0)}}}function n(){let k=!1,et=!1,lt=null,dt=null,_t=null;return{setReversed:function(Mt){if(et!==Mt){let Wt=t.get("EXT_clip_control");Mt?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT),et=Mt;let ct=_t;_t=null,this.setClear(ct)}},getReversed:function(){return et},setTest:function(Mt){Mt?tt(s.DEPTH_TEST):ft(s.DEPTH_TEST)},setMask:function(Mt){lt!==Mt&&!k&&(s.depthMask(Mt),lt=Mt)},setFunc:function(Mt){if(et&&(Mt=im[Mt]),dt!==Mt){switch(Mt){case Rl:s.depthFunc(s.NEVER);break;case Cl:s.depthFunc(s.ALWAYS);break;case Pl:s.depthFunc(s.LESS);break;case Or:s.depthFunc(s.LEQUAL);break;case Il:s.depthFunc(s.EQUAL);break;case Ll:s.depthFunc(s.GEQUAL);break;case Nl:s.depthFunc(s.GREATER);break;case Dl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}dt=Mt}},setLocked:function(Mt){k=Mt},setClear:function(Mt){_t!==Mt&&(_t=Mt,et&&(Mt=1-Mt),s.clearDepth(Mt))},reset:function(){k=!1,lt=null,dt=null,_t=null,et=!1}}}function i(){let k=!1,et=null,lt=null,dt=null,_t=null,Mt=null,Wt=null,ct=null,se=null;return{setTest:function(Nt){k||(Nt?tt(s.STENCIL_TEST):ft(s.STENCIL_TEST))},setMask:function(Nt){et!==Nt&&!k&&(s.stencilMask(Nt),et=Nt)},setFunc:function(Nt,bt,oe){(lt!==Nt||dt!==bt||_t!==oe)&&(s.stencilFunc(Nt,bt,oe),lt=Nt,dt=bt,_t=oe)},setOp:function(Nt,bt,oe){(Mt!==Nt||Wt!==bt||ct!==oe)&&(s.stencilOp(Nt,bt,oe),Mt=Nt,Wt=bt,ct=oe)},setLocked:function(Nt){k=Nt},setClear:function(Nt){se!==Nt&&(s.clearStencil(Nt),se=Nt)},reset:function(){k=!1,et=null,lt=null,dt=null,_t=null,Mt=null,Wt=null,ct=null,se=null}}}let r=new e,o=new n,c=new i,a={},l=new WeakMap,h={},f={},u={},d=new WeakMap,m=[],x=null,p=!1,g=null,v=null,_=null,M=null,S=null,b=null,y=null,T=new Lt(0,0,0),D=0,E=!1,U=null,O=null,w=null,C=null,N=null,R=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,P=0,F=s.getParameter(s.VERSION);F.indexOf("WebGL")!==-1?(P=parseFloat(/^WebGL (\d)/.exec(F)[1]),A=P>=1):F.indexOf("OpenGL ES")!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),A=P>=2);let B=null,V={},X=s.getParameter(s.SCISSOR_BOX),K=s.getParameter(s.VIEWPORT),W=new pe().fromArray(X),J=new pe().fromArray(K);function rt(k,et,lt,dt){let _t=new Uint8Array(4),Mt=s.createTexture();s.bindTexture(k,Mt),s.texParameteri(k,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(k,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Wt=0;Wt<lt;Wt++)k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY?s.texImage3D(et,0,s.RGBA,1,1,dt,0,s.RGBA,s.UNSIGNED_BYTE,_t):s.texImage2D(et+Wt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,_t);return Mt}let ut={};ut[s.TEXTURE_2D]=rt(s.TEXTURE_2D,s.TEXTURE_2D,1),ut[s.TEXTURE_CUBE_MAP]=rt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ut[s.TEXTURE_2D_ARRAY]=rt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ut[s.TEXTURE_3D]=rt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),c.setClear(0),tt(s.DEPTH_TEST),o.setFunc(Or),ie(!1),Je(wu),tt(s.CULL_FACE),jt(ar);function tt(k){h[k]!==!0&&(s.enable(k),h[k]=!0)}function ft(k){h[k]!==!1&&(s.disable(k),h[k]=!1)}function Gt(k,et){return k===s.FRAMEBUFFER?u[s.DRAW_FRAMEBUFFER]===et&&u[s.READ_FRAMEBUFFER]===et?!1:(s.bindFramebuffer(s.FRAMEBUFFER,et),u[s.DRAW_FRAMEBUFFER]=et,u[s.READ_FRAMEBUFFER]=et,!0):u[k]===et?!1:(s.bindFramebuffer(k,et),u[k]=et,!0)}function ht(k){return k===s.FRAMEBUFFER&&(k=s.DRAW_FRAMEBUFFER),u[k]||null}function Bt(k,et){let lt=m,dt=!1;if(k){lt=d.get(et),lt===void 0&&(lt=[],d.set(et,lt));let _t=k.textures;if(lt.length!==_t.length||lt[0]!==s.COLOR_ATTACHMENT0){for(let Mt=0,Wt=_t.length;Mt<Wt;Mt++)lt[Mt]=s.COLOR_ATTACHMENT0+Mt;lt.length=_t.length,dt=!0}}else lt[0]!==s.BACK&&(lt[0]=s.BACK,dt=!0);dt&&s.drawBuffers(lt)}function Kt(k){return x!==k?(s.useProgram(k),x=k,!0):!1}let Ft={[or]:s.FUNC_ADD,[Ap]:s.FUNC_SUBTRACT,[Ep]:s.FUNC_REVERSE_SUBTRACT};Ft[Rp]=s.MIN,Ft[Cp]=s.MAX;let _e={[Pp]:s.ZERO,[co]:s.ONE,[Ip]:s.SRC_COLOR,[Eu]:s.SRC_ALPHA,[Op]:s.SRC_ALPHA_SATURATE,[Up]:s.DST_COLOR,[Np]:s.DST_ALPHA,[Lp]:s.ONE_MINUS_SRC_COLOR,[Ru]:s.ONE_MINUS_SRC_ALPHA,[Fp]:s.ONE_MINUS_DST_COLOR,[Dp]:s.ONE_MINUS_DST_ALPHA,[Bp]:s.CONSTANT_COLOR,[zp]:s.ONE_MINUS_CONSTANT_COLOR,[kp]:s.CONSTANT_ALPHA,[Gp]:s.ONE_MINUS_CONSTANT_ALPHA};function jt(k,et,lt,dt,_t,Mt,Wt,ct,se,Nt){if(k===ar){p===!0&&(ft(s.BLEND),p=!1);return}if(p===!1&&(tt(s.BLEND),p=!0),k!==Jl){if(k!==g||Nt!==E){if((v!==or||S!==or)&&(s.blendEquation(s.FUNC_ADD),v=or,S=or),Nt)switch(k){case ea:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case lo:s.blendFunc(s.ONE,s.ONE);break;case Tu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Au:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:qt("WebGLState: Invalid blending: ",k);break}else switch(k){case ea:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case lo:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Tu:qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Au:qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qt("WebGLState: Invalid blending: ",k);break}_=null,M=null,b=null,y=null,T.set(0,0,0),D=0,g=k,E=Nt}return}_t=_t||et,Mt=Mt||lt,Wt=Wt||dt,(et!==v||_t!==S)&&(s.blendEquationSeparate(Ft[et],Ft[_t]),v=et,S=_t),(lt!==_||dt!==M||Mt!==b||Wt!==y)&&(s.blendFuncSeparate(_e[lt],_e[dt],_e[Mt],_e[Wt]),_=lt,M=dt,b=Mt,y=Wt),(ct.equals(T)===!1||se!==D)&&(s.blendColor(ct.r,ct.g,ct.b,se),T.copy(ct),D=se),g=k,E=!1}function Ae(k,et){k.side===me?ft(s.CULL_FACE):tt(s.CULL_FACE);let lt=k.side===vn;et&&(lt=!lt),ie(lt),k.blending===ea&&k.transparent===!1?jt(ar):jt(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let dt=k.stencilWrite;c.setTest(dt),dt&&(c.setMask(k.stencilWriteMask),c.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),c.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),gn(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?tt(s.SAMPLE_ALPHA_TO_COVERAGE):ft(s.SAMPLE_ALPHA_TO_COVERAGE)}function ie(k){U!==k&&(k?s.frontFace(s.CW):s.frontFace(s.CCW),U=k)}function Je(k){k!==Sp?(tt(s.CULL_FACE),k!==O&&(k===wu?s.cullFace(s.BACK):k===wp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ft(s.CULL_FACE),O=k}function ze(k){k!==w&&(A&&s.lineWidth(k),w=k)}function gn(k,et,lt){k?(tt(s.POLYGON_OFFSET_FILL),(C!==et||N!==lt)&&(C=et,N=lt,o.getReversed()&&(et=-et,lt=-lt),s.polygonOffset(et,lt))):ft(s.POLYGON_OFFSET_FILL)}function Pn(k){k?tt(s.SCISSOR_TEST):ft(s.SCISSOR_TEST)}function In(k){k===void 0&&(k=s.TEXTURE0+R-1),B!==k&&(s.activeTexture(k),B=k)}function q(k,et,lt){lt===void 0&&(B===null?lt=s.TEXTURE0+R-1:lt=B);let dt=V[lt];dt===void 0&&(dt={type:void 0,texture:void 0},V[lt]=dt),(dt.type!==k||dt.texture!==et)&&(B!==lt&&(s.activeTexture(lt),B=lt),s.bindTexture(k,et||ut[k]),dt.type=k,dt.texture=et)}function Jn(){let k=V[B];k!==void 0&&k.type!==void 0&&(s.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function ke(){try{s.compressedTexImage2D(...arguments)}catch(k){qt("WebGLState:",k)}}function Ge(){try{s.compressedTexImage3D(...arguments)}catch(k){qt("WebGLState:",k)}}function gt(){try{s.texSubImage2D(...arguments)}catch(k){qt("WebGLState:",k)}}function an(){try{s.texSubImage3D(...arguments)}catch(k){qt("WebGLState:",k)}}function Ht(){try{s.compressedTexSubImage2D(...arguments)}catch(k){qt("WebGLState:",k)}}function Qt(){try{s.compressedTexSubImage3D(...arguments)}catch(k){qt("WebGLState:",k)}}function z(){try{s.texStorage2D(...arguments)}catch(k){qt("WebGLState:",k)}}function I(){try{s.texStorage3D(...arguments)}catch(k){qt("WebGLState:",k)}}function Y(){try{s.texImage2D(...arguments)}catch(k){qt("WebGLState:",k)}}function ot(){try{s.texImage3D(...arguments)}catch(k){qt("WebGLState:",k)}}function st(k){return f[k]!==void 0?f[k]:s.getParameter(k)}function pt(k,et){f[k]!==et&&(s.pixelStorei(k,et),f[k]=et)}function xt(k){W.equals(k)===!1&&(s.scissor(k.x,k.y,k.z,k.w),W.copy(k))}function nt(k){J.equals(k)===!1&&(s.viewport(k.x,k.y,k.z,k.w),J.copy(k))}function it(k,et){let lt=l.get(et);lt===void 0&&(lt=new WeakMap,l.set(et,lt));let dt=lt.get(k);dt===void 0&&(dt=s.getUniformBlockIndex(et,k.name),s.uniformBlockBinding(et,dt,dt),lt.set(k,dt))}function mt(k,et,lt){let _t=l.get(et).get(k);a[_t]!==lt&&(s.bindBufferBase(s.UNIFORM_BUFFER,_t,lt),a[_t]=lt)}function Rt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},f={},B=null,V={},u={},a={},d=new WeakMap,m=[],x=null,p=!1,g=null,v=null,_=null,M=null,S=null,b=null,y=null,T=new Lt(0,0,0),D=0,E=!1,U=null,O=null,w=null,C=null,N=null,W.set(0,0,s.canvas.width,s.canvas.height),J.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),c.reset()}return{buffers:{color:r,depth:o,stencil:c},enable:tt,disable:ft,bindFramebuffer:Gt,getBoundFramebuffer:ht,drawBuffers:Bt,useProgram:Kt,setBlending:jt,setMaterial:Ae,setFlipSided:ie,setCullFace:Je,setLineWidth:ze,setPolygonOffset:gn,setScissorTest:Pn,activeTexture:In,bindTexture:q,unbindTexture:Jn,compressedTexImage2D:ke,compressedTexImage3D:Ge,texImage2D:Y,texImage3D:ot,pixelStorei:pt,getParameter:st,updateUBOMapping:it,uniformBlockBinding:mt,texStorage2D:z,texStorage3D:I,texSubImage2D:gt,texSubImage3D:an,compressedTexSubImage2D:Ht,compressedTexSubImage3D:Qt,scissor:xt,viewport:nt,reset:Rt}}function D_(s,t,e,n,i,r,o){let c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new zt,h=new WeakMap,f=new Set,u,d=new WeakMap,m=new Set,x=new FinalizationRegistry(z=>m.delete(z)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(z,I){return p?new OffscreenCanvas(z,I):kr("canvas")}function v(z,I,Y){let ot=1,st=Qt(z);if((st.width>Y||st.height>Y)&&(ot=Y/Math.max(st.width,st.height)),ot<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let pt=Math.floor(ot*st.width),xt=Math.floor(ot*st.height);u===void 0&&(u=g(pt,xt));let nt=I?g(pt,xt):u;return nt.width=pt,nt.height=xt,nt.getContext("2d").drawImage(z,0,0,pt,xt),Dt("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+pt+"x"+xt+")."),nt}else return"data"in z&&Dt("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),z;return z}function _(z){return z.type===pn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:z.generateMipmaps}function M(z){s.generateMipmap(z)}function S(z){return z.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?s.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(z,I,Y,ot,st,pt=!1){if(z!==null){if(s[z]!==void 0)return s[z];Dt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let xt;ot&&(xt=t.get("EXT_texture_norm16"),xt||Dt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=I;if(I===s.RED&&(Y===s.FLOAT&&(nt=s.R32F),Y===s.HALF_FLOAT&&(nt=s.R16F),Y===s.UNSIGNED_BYTE&&(nt=s.R8),Y===s.UNSIGNED_SHORT&&xt&&(nt=xt.R16_EXT),Y===s.SHORT&&xt&&(nt=xt.R16_SNORM_EXT)),I===s.RED_INTEGER&&(Y===s.UNSIGNED_BYTE&&(nt=s.R8UI),Y===s.UNSIGNED_SHORT&&(nt=s.R16UI),Y===s.UNSIGNED_INT&&(nt=s.R32UI),Y===s.BYTE&&(nt=s.R8I),Y===s.SHORT&&(nt=s.R16I),Y===s.INT&&(nt=s.R32I)),I===s.RG&&(Y===s.FLOAT&&(nt=s.RG32F),Y===s.HALF_FLOAT&&(nt=s.RG16F),Y===s.UNSIGNED_BYTE&&(nt=s.RG8),Y===s.UNSIGNED_SHORT&&xt&&(nt=xt.RG16_EXT),Y===s.SHORT&&xt&&(nt=xt.RG16_SNORM_EXT)),I===s.RG_INTEGER&&(Y===s.UNSIGNED_BYTE&&(nt=s.RG8UI),Y===s.UNSIGNED_SHORT&&(nt=s.RG16UI),Y===s.UNSIGNED_INT&&(nt=s.RG32UI),Y===s.BYTE&&(nt=s.RG8I),Y===s.SHORT&&(nt=s.RG16I),Y===s.INT&&(nt=s.RG32I)),I===s.RGB_INTEGER&&(Y===s.UNSIGNED_BYTE&&(nt=s.RGB8UI),Y===s.UNSIGNED_SHORT&&(nt=s.RGB16UI),Y===s.UNSIGNED_INT&&(nt=s.RGB32UI),Y===s.BYTE&&(nt=s.RGB8I),Y===s.SHORT&&(nt=s.RGB16I),Y===s.INT&&(nt=s.RGB32I)),I===s.RGBA_INTEGER&&(Y===s.UNSIGNED_BYTE&&(nt=s.RGBA8UI),Y===s.UNSIGNED_SHORT&&(nt=s.RGBA16UI),Y===s.UNSIGNED_INT&&(nt=s.RGBA32UI),Y===s.BYTE&&(nt=s.RGBA8I),Y===s.SHORT&&(nt=s.RGBA16I),Y===s.INT&&(nt=s.RGBA32I)),I===s.RGB&&(Y===s.UNSIGNED_SHORT&&xt&&(nt=xt.RGB16_EXT),Y===s.SHORT&&xt&&(nt=xt.RGB16_SNORM_EXT),Y===s.UNSIGNED_INT_5_9_9_9_REV&&(nt=s.RGB9_E5),Y===s.UNSIGNED_INT_10F_11F_11F_REV&&(nt=s.R11F_G11F_B10F)),I===s.RGBA){let it=pt?za:le.getTransfer(st);Y===s.FLOAT&&(nt=s.RGBA32F),Y===s.HALF_FLOAT&&(nt=s.RGBA16F),Y===s.UNSIGNED_BYTE&&(nt=it===be?s.SRGB8_ALPHA8:s.RGBA8),Y===s.UNSIGNED_SHORT&&xt&&(nt=xt.RGBA16_EXT),Y===s.SHORT&&xt&&(nt=xt.RGBA16_SNORM_EXT),Y===s.UNSIGNED_SHORT_4_4_4_4&&(nt=s.RGBA4),Y===s.UNSIGNED_SHORT_5_5_5_1&&(nt=s.RGB5_A1)}return(nt===s.R16F||nt===s.R32F||nt===s.RG16F||nt===s.RG32F||nt===s.RGBA16F||nt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function y(z,I){let Y;return z?I===null||I===$n||I===cr?Y=s.DEPTH24_STENCIL8:I===pn?Y=s.DEPTH32F_STENCIL8:I===ia&&(Y=s.DEPTH24_STENCIL8,Dt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===$n||I===cr?Y=s.DEPTH_COMPONENT24:I===pn?Y=s.DEPTH_COMPONENT32F:I===ia&&(Y=s.DEPTH_COMPONENT16),Y}function T(z,I){return _(z)===!0||z.isFramebufferTexture&&z.minFilter!==Le&&z.minFilter!==Ce?Math.log2(Math.max(I.width,I.height))+1:z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?I.mipmaps.length:1}function D(z){let I=new WeakRef(z);n.get(z).__ref=I,m.add(I),x.register(z,I,I)}function E(z){let I=n.get(z).__ref;I!==void 0&&(m.delete(I),x.unregister(I))}function U(z){w(z.target)}function O(z){C(z.target)}function w(z){z.removeEventListener("dispose",U),E(z),R(z),z.isVideoTexture&&h.delete(z),z.isHTMLTexture&&f.delete(z)}function C(z){z.removeEventListener("dispose",O),E(z),P(z)}function N(){for(let z of m){let I=z.deref();I!==void 0&&(I.isRenderTarget===!0?C(I):w(I))}m.clear(),f.clear()}function R(z){let I=n.get(z);if(I.__webglInit===void 0)return;let Y=z.source,ot=d.get(Y);if(ot){let st=ot[I.__cacheKey];st.usedTimes--,st.usedTimes===0&&A(z),Object.keys(ot).length===0&&d.delete(Y)}n.remove(z)}function A(z){let I=n.get(z);s.deleteTexture(I.__webglTexture);let Y=z.source,ot=d.get(Y);delete ot[I.__cacheKey],o.memory.textures--}function P(z){let I=n.get(z);I.__depthDisposeCallback&&I.__depthDisposeCallback();let Y=z.depthTexture;if(Y&&Y.renderTarget===z&&w(Y),z.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(I.__webglFramebuffer[st]))for(let pt=0;pt<I.__webglFramebuffer[st].length;pt++)s.deleteFramebuffer(I.__webglFramebuffer[st][pt]);else s.deleteFramebuffer(I.__webglFramebuffer[st]);I.__webglDepthbuffer&&s.deleteRenderbuffer(I.__webglDepthbuffer[st])}else{if(Array.isArray(I.__webglFramebuffer))for(let st=0;st<I.__webglFramebuffer.length;st++)s.deleteFramebuffer(I.__webglFramebuffer[st]);else s.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&s.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&s.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let st=0;st<I.__webglColorRenderbuffer.length;st++)I.__webglColorRenderbuffer[st]&&s.deleteRenderbuffer(I.__webglColorRenderbuffer[st]);I.__webglDepthRenderbuffer&&s.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let ot=z.textures;for(let st=0,pt=ot.length;st<pt;st++){let xt=n.get(ot[st]);xt.__webglTexture&&(s.deleteTexture(xt.__webglTexture),o.memory.textures--),n.remove(ot[st])}n.remove(z)}let F=0;function B(){F=0}function V(){return F}function X(z){F=z}function K(){let z=F;return z>=i.maxTextures&&Dt("WebGLTextures: Trying to use "+(z+1)+" texture units while this GPU supports only "+i.maxTextures),F+=1,z}function W(z){let I=[];return I.push(z.wrapS),I.push(z.wrapT),I.push(z.wrapR||0),I.push(z.magFilter),I.push(z.minFilter),I.push(z.anisotropy),I.push(z.internalFormat),I.push(z.format),I.push(z.type),I.push(z.generateMipmaps),I.push(z.mipmapsAutoUpdate),I.push(z.premultiplyAlpha),I.push(z.flipY),I.push(z.unpackAlignment),I.push(z.colorSpace),I.join()}function J(z,I){let Y=n.get(z);if(z.isVideoTexture&&an(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&Y.__version!==z.version){let ot=z.image;if(ot===null)Dt("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)Dt("WebGLRenderer: Texture marked for update but image is incomplete");else{jt(Y,z,I);return}}else z.isExternalTexture&&(Y.__webglTexture=z.sourceTexture?z.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,Y.__webglTexture,s.TEXTURE0+I)}function rt(z,I){let Y=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&Y.__version!==z.version){jt(Y,z,I);return}else z.isExternalTexture&&(Y.__webglTexture=z.sourceTexture?z.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,Y.__webglTexture,s.TEXTURE0+I)}function ut(z,I){let Y=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&Y.__version!==z.version){jt(Y,z,I);return}e.bindTexture(s.TEXTURE_3D,Y.__webglTexture,s.TEXTURE0+I)}function tt(z,I){let Y=n.get(z);if(z.version>0&&Y.__version!==z.version){Ae(Y,z,I);return}e.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture,s.TEXTURE0+I)}let ft={[vi]:s.REPEAT,[Dn]:s.CLAMP_TO_EDGE,[Br]:s.MIRRORED_REPEAT},Gt={[Le]:s.NEAREST,[na]:s.NEAREST_MIPMAP_NEAREST,[uo]:s.NEAREST_MIPMAP_LINEAR,[Ce]:s.LINEAR,[jl]:s.LINEAR_MIPMAP_NEAREST,[ln]:s.LINEAR_MIPMAP_LINEAR},ht={[Zp]:s.NEVER,[Yu]:s.ALWAYS,[Kp]:s.LESS,[qu]:s.LEQUAL,[Jp]:s.EQUAL,[Xu]:s.GEQUAL,[jp]:s.GREATER,[Qp]:s.NOTEQUAL};function Bt(z,I){let Y=I.magFilter,ot=I.minFilter;if(I.type===pn&&I.format!==Oi&&I.format!==Hi&&t.has("OES_texture_float_linear")===!1&&((Y!==Le||ot!==Le&&ot!==na)&&ti("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=Le,ot=ot!==Le&&ot!==Ce&&I.mipmaps.length>0?na:Le),s.texParameteri(z,s.TEXTURE_WRAP_S,ft[I.wrapS]),s.texParameteri(z,s.TEXTURE_WRAP_T,ft[I.wrapT]),(z===s.TEXTURE_3D||z===s.TEXTURE_2D_ARRAY)&&s.texParameteri(z,s.TEXTURE_WRAP_R,ft[I.wrapR]),s.texParameteri(z,s.TEXTURE_MAG_FILTER,Gt[Y]),s.texParameteri(z,s.TEXTURE_MIN_FILTER,Gt[ot]),I.compareFunction&&(s.texParameteri(z,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(z,s.TEXTURE_COMPARE_FUNC,ht[I.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===Le||I.minFilter!==uo&&I.minFilter!==ln||I.type===pn&&t.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||n.get(I).__currentAnisotropy){let st=t.get("EXT_texture_filter_anisotropic");s.texParameterf(z,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,i.getMaxAnisotropy())),n.get(I).__currentAnisotropy=I.anisotropy}}}function Kt(z,I){let Y=!1;z.__webglInit===void 0&&(z.__webglInit=!0,I.addEventListener("dispose",U),D(I));let ot=I.source,st=d.get(ot);st===void 0&&(st={},d.set(ot,st));let pt=W(I);if(pt!==z.__cacheKey){st[pt]===void 0&&(st[pt]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),st[pt].usedTimes++;let xt=st[z.__cacheKey];xt!==void 0&&(st[z.__cacheKey].usedTimes--,xt.usedTimes===0&&A(I)),z.__cacheKey=pt,z.__webglTexture=st[pt].texture}return Y}function Ft(z,I,Y){return Math.floor(Math.floor(z/Y)/I)}function _e(z,I,Y,ot){let pt=z.updateRanges;if(pt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,I.width,I.height,Y,ot,I.data);else{pt.sort((Rt,k)=>Rt.start-k.start);let xt=0;for(let Rt=1;Rt<pt.length;Rt++){let k=pt[xt],et=pt[Rt],lt=k.start+k.count,dt=Ft(et.start,I.width,4),_t=Ft(k.start,I.width,4);et.start<=lt+1&&dt===_t&&Ft(et.start+et.count-1,I.width,4)===dt?k.count=Math.max(k.count,et.start+et.count-k.start):(++xt,pt[xt]=et)}pt.length=xt+1;let nt=e.getParameter(s.UNPACK_ROW_LENGTH),it=e.getParameter(s.UNPACK_SKIP_PIXELS),mt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,I.width);for(let Rt=0,k=pt.length;Rt<k;Rt++){let et=pt[Rt],lt=Math.floor(et.start/4),dt=Math.ceil(et.count/4),_t=lt%I.width,Mt=Math.floor(lt/I.width),Wt=dt,ct=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,_t),e.pixelStorei(s.UNPACK_SKIP_ROWS,Mt),e.texSubImage2D(s.TEXTURE_2D,0,_t,Mt,Wt,ct,Y,ot,I.data)}z.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,nt),e.pixelStorei(s.UNPACK_SKIP_PIXELS,it),e.pixelStorei(s.UNPACK_SKIP_ROWS,mt)}}function jt(z,I,Y){let ot=s.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(ot=s.TEXTURE_2D_ARRAY),I.isData3DTexture&&(ot=s.TEXTURE_3D);let st=Kt(z,I),pt=I.source;e.bindTexture(ot,z.__webglTexture,s.TEXTURE0+Y);let xt=n.get(pt);if(pt.version!==xt.__version||st===!0){if(e.activeTexture(s.TEXTURE0+Y),(typeof ImageBitmap<"u"&&I.image instanceof ImageBitmap)===!1){let ct=le.getPrimaries(le.workingColorSpace),se=I.colorSpace===si?null:le.getPrimaries(I.colorSpace),Nt=I.colorSpace===si||ct===se?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,I.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt)}e.pixelStorei(s.UNPACK_ALIGNMENT,I.unpackAlignment);let it=v(I.image,!1,i.maxTextureSize);it=Ht(I,it);let mt=r.convert(I.format,I.colorSpace),Rt=r.convert(I.type),k=b(I.internalFormat,mt,Rt,I.normalized,I.colorSpace,I.isVideoTexture);Bt(ot,I);let et,lt=I.mipmaps,dt=I.isVideoTexture!==!0,_t=xt.__version===void 0||st===!0,Mt=pt.dataReady,Wt=T(I,it);if(I.isDepthTexture)k=y(I.format===Hi,I.type),_t&&(dt?e.texStorage2D(s.TEXTURE_2D,1,k,it.width,it.height):e.texImage2D(s.TEXTURE_2D,0,k,it.width,it.height,0,mt,Rt,null));else if(I.isDataTexture)if(lt.length>0){dt&&_t&&e.texStorage2D(s.TEXTURE_2D,Wt,k,lt[0].width,lt[0].height);for(let ct=0,se=lt.length;ct<se;ct++)et=lt[ct],dt?Mt&&e.texSubImage2D(s.TEXTURE_2D,ct,0,0,et.width,et.height,mt,Rt,et.data):e.texImage2D(s.TEXTURE_2D,ct,k,et.width,et.height,0,mt,Rt,et.data);I.generateMipmaps=!1}else dt?(_t&&e.texStorage2D(s.TEXTURE_2D,Wt,k,it.width,it.height),Mt&&_e(I,it,mt,Rt)):e.texImage2D(s.TEXTURE_2D,0,k,it.width,it.height,0,mt,Rt,it.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){dt&&_t&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Wt,k,lt[0].width,lt[0].height,it.depth);for(let ct=0,se=lt.length;ct<se;ct++)if(et=lt[ct],I.format!==sn)if(mt!==null)if(dt){if(Mt)if(I.layerUpdates.size>0){let Nt=nf(et.width,et.height,I.format,I.type);for(let bt of I.layerUpdates){let oe=et.data.subarray(bt*Nt/et.data.BYTES_PER_ELEMENT,(bt+1)*Nt/et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ct,0,0,bt,et.width,et.height,1,mt,oe)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ct,0,0,0,et.width,et.height,it.depth,mt,et.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ct,k,et.width,et.height,it.depth,0,et.data,0,0);else Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?Mt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ct,0,0,0,et.width,et.height,it.depth,mt,Rt,et.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ct,k,et.width,et.height,it.depth,0,mt,Rt,et.data);I.layerUpdates.size>0&&I.clearLayerUpdates()}else{dt&&_t&&e.texStorage2D(s.TEXTURE_2D,Wt,k,lt[0].width,lt[0].height);for(let ct=0,se=lt.length;ct<se;ct++)et=lt[ct],I.format!==sn?mt!==null?dt?Mt&&e.compressedTexSubImage2D(s.TEXTURE_2D,ct,0,0,et.width,et.height,mt,et.data):e.compressedTexImage2D(s.TEXTURE_2D,ct,k,et.width,et.height,0,et.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?Mt&&e.texSubImage2D(s.TEXTURE_2D,ct,0,0,et.width,et.height,mt,Rt,et.data):e.texImage2D(s.TEXTURE_2D,ct,k,et.width,et.height,0,mt,Rt,et.data)}else if(I.isDataArrayTexture)if(dt){if(_t&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Wt,k,it.width,it.height,it.depth),Mt)if(I.layerUpdates.size>0){let ct=nf(it.width,it.height,I.format,I.type);for(let se of I.layerUpdates){let Nt=it.data.subarray(se*ct/it.data.BYTES_PER_ELEMENT,(se+1)*ct/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,se,it.width,it.height,1,mt,Rt,Nt)}I.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,mt,Rt,it.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,k,it.width,it.height,it.depth,0,mt,Rt,it.data);else if(I.isData3DTexture)dt?(_t&&e.texStorage3D(s.TEXTURE_3D,Wt,k,it.width,it.height,it.depth),Mt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,mt,Rt,it.data)):e.texImage3D(s.TEXTURE_3D,0,k,it.width,it.height,it.depth,0,mt,Rt,it.data);else if(I.isFramebufferTexture){if(_t)if(dt)e.texStorage2D(s.TEXTURE_2D,Wt,k,it.width,it.height);else{let ct=it.width,se=it.height;for(let Nt=0;Nt<Wt;Nt++)e.texImage2D(s.TEXTURE_2D,Nt,k,ct,se,0,mt,Rt,null),ct>>=1,se>>=1}}else if(I.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let ct=s.canvas;if(ct.getAttribute("content")!=="drawable"&&ct.setAttribute("content","drawable"),it.hasAttribute("drawable")||it.setAttribute("drawable",""),it.parentNode!==ct){ct.appendChild(it),f.add(I),ct.onpaint=oe=>{let en=oe.changedElements;for(let ui of f)en.includes(ui.image)&&(ui.needsUpdate=!0)},ct.requestPaint();return}let se;try{se=ct.getElementImageDefaultSize(it)}catch(oe){if(oe.name!=="InvalidStateError")throw oe;ct.requestPaint();return}let Nt=Math.ceil(se.width),bt=Math.ceil(se.height);if(Nt===0||bt===0)return;(_t||z.__width!==Nt||z.__height!==bt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Nt,bt,0,s.RGBA,s.UNSIGNED_BYTE,null),z.__width=Nt,z.__height=bt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,it,{width:Nt,height:bt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(lt.length>0){if(dt&&_t){let ct=Qt(lt[0]);e.texStorage2D(s.TEXTURE_2D,Wt,k,ct.width,ct.height)}for(let ct=0,se=lt.length;ct<se;ct++)et=lt[ct],dt?Mt&&e.texSubImage2D(s.TEXTURE_2D,ct,0,0,mt,Rt,et):e.texImage2D(s.TEXTURE_2D,ct,k,mt,Rt,et);I.generateMipmaps=!1}else if(dt){if(_t){let ct=Qt(it);e.texStorage2D(s.TEXTURE_2D,Wt,k,ct.width,ct.height)}Mt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,mt,Rt,it)}else e.texImage2D(s.TEXTURE_2D,0,k,mt,Rt,it);_(I)&&I.mipmapsAutoUpdate===!0&&M(ot),xt.__version=pt.version,I.onUpdate&&I.onUpdate(I)}z.__version=I.version}function Ae(z,I,Y){if(I.image.length!==6)return;let ot=Kt(z,I),st=I.source;e.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+Y);let pt=n.get(st);if(st.version!==pt.__version||ot===!0){e.activeTexture(s.TEXTURE0+Y);let xt=le.getPrimaries(le.workingColorSpace),nt=I.colorSpace===si?null:le.getPrimaries(I.colorSpace),it=I.colorSpace===si||xt===nt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,I.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,I.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let mt=I.isCompressedTexture||I.image[0].isCompressedTexture,Rt=I.image[0]&&I.image[0].isDataTexture,k=[];for(let bt=0;bt<6;bt++)!mt&&!Rt?k[bt]=v(I.image[bt],!0,i.maxCubemapSize):k[bt]=Rt?I.image[bt].image:I.image[bt],k[bt]=Ht(I,k[bt]);let et=k[0],lt=r.convert(I.format,I.colorSpace),dt=r.convert(I.type),_t=b(I.internalFormat,lt,dt,I.normalized,I.colorSpace),Mt=I.isVideoTexture!==!0,Wt=pt.__version===void 0||ot===!0,ct=st.dataReady,se=T(I,et);Bt(s.TEXTURE_CUBE_MAP,I);let Nt;if(I.isDepthTexture){if(_t=y(I.format===Hi,I.type),Wt)if(Mt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,_t,et.width,et.height);else for(let bt=0;bt<6;bt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,_t,et.width,et.height,0,lt,dt,null)}else if(mt){Mt&&Wt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,se,_t,et.width,et.height);for(let bt=0;bt<6;bt++){Nt=k[bt].mipmaps;for(let oe=0;oe<Nt.length;oe++){let en=Nt[oe];I.format!==sn?lt!==null?Mt?ct&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,oe,0,0,en.width,en.height,lt,en.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,oe,_t,en.width,en.height,0,en.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Mt?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,oe,0,0,en.width,en.height,lt,dt,en.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,oe,_t,en.width,en.height,0,lt,dt,en.data)}}}else{if(Nt=I.mipmaps,Mt&&Wt){Nt.length>0&&se++;let bt=Qt(k[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,se,_t,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(Rt){Mt?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,k[bt].width,k[bt].height,lt,dt,k[bt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,_t,k[bt].width,k[bt].height,0,lt,dt,k[bt].data);for(let oe=0;oe<Nt.length;oe++){let ui=Nt[oe].image[bt].image;Mt?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,oe+1,0,0,ui.width,ui.height,lt,dt,ui.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,oe+1,_t,ui.width,ui.height,0,lt,dt,ui.data)}}else{Mt?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,lt,dt,k[bt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,_t,lt,dt,k[bt]);for(let oe=0;oe<Nt.length;oe++){let en=Nt[oe];Mt?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,oe+1,0,0,lt,dt,en.image[bt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,oe+1,_t,lt,dt,en.image[bt])}}}_(I)&&I.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),pt.__version=st.version,I.onUpdate&&I.onUpdate(I)}z.__version=I.version}function ie(z,I,Y,ot,st,pt){let xt=r.convert(Y.format,Y.colorSpace),nt=r.convert(Y.type),it=b(Y.internalFormat,xt,nt,Y.normalized,Y.colorSpace),mt=n.get(I),Rt=n.get(Y);if(Rt.__renderTarget=I,!mt.__hasExternalTextures){let k=Math.max(1,I.width>>pt),et=Math.max(1,I.height>>pt);st===s.TEXTURE_3D||st===s.TEXTURE_2D_ARRAY?e.texImage3D(st,pt,it,k,et,I.depth,0,xt,nt,null):e.texImage2D(st,pt,it,k,et,0,xt,nt,null)}e.bindFramebuffer(s.FRAMEBUFFER,z),gt(I)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ot,st,Rt.__webglTexture,0,Ge(I)):(st===s.TEXTURE_2D||st>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ot,st,Rt.__webglTexture,pt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Je(z,I,Y){if(s.bindRenderbuffer(s.RENDERBUFFER,z),I.depthBuffer){let ot=I.depthTexture,st=ot&&ot.isDepthTexture?ot.type:null,pt=y(I.stencilBuffer,st),xt=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;gt(I)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ge(I),pt,I.width,I.height):Y?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ge(I),pt,I.width,I.height):s.renderbufferStorage(s.RENDERBUFFER,pt,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,xt,s.RENDERBUFFER,z)}else{let ot=I.textures;for(let st=0;st<ot.length;st++){let pt=ot[st],xt=r.convert(pt.format,pt.colorSpace),nt=r.convert(pt.type),it=b(pt.internalFormat,xt,nt,pt.normalized,pt.colorSpace);gt(I)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ge(I),it,I.width,I.height):Y?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ge(I),it,I.width,I.height):s.renderbufferStorage(s.RENDERBUFFER,it,I.width,I.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ze(z,I,Y){let ot=I.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,z),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=n.get(I.depthTexture);st.__renderTarget=I;let pt=ot?I.depthTexture.image[0]:I.depthTexture.image;(!st.__webglTexture||pt.width!==I.width||pt.height!==I.height)&&(pt.width=I.width,pt.height=I.height,I.depthTexture.needsUpdate=!0),ot?tt(I.depthTexture,0):J(I.depthTexture,0);let xt=st.__webglTexture,nt=Ge(I),it=ot?s.TEXTURE_CUBE_MAP_POSITIVE_X+Y:s.TEXTURE_2D,mt=I.depthTexture.format===Hi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(I.depthTexture.format===Oi)gt(I)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,mt,it,xt,0,nt):s.framebufferTexture2D(s.FRAMEBUFFER,mt,it,xt,0);else if(I.depthTexture.format===Hi)gt(I)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,mt,it,xt,0,nt):s.framebufferTexture2D(s.FRAMEBUFFER,mt,it,xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function gn(z){let I=n.get(z),Y=z.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==z.depthTexture){let ot=z.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),ot){let st=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,ot.removeEventListener("dispose",st)};ot.addEventListener("dispose",st),I.__depthDisposeCallback=st}I.__boundDepthTexture=ot}if(z.depthTexture&&!I.__autoAllocateDepthBuffer)if(Y)for(let ot=0;ot<6;ot++)ze(I.__webglFramebuffer[ot],z,ot);else z.texture.mipmaps.length>0?ze(I.__webglFramebuffer[0],z,0):ze(I.__webglFramebuffer,z,0);else if(Y){I.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(s.FRAMEBUFFER,I.__webglFramebuffer[ot]),I.__webglDepthbuffer[ot]===void 0)I.__webglDepthbuffer[ot]=s.createRenderbuffer(),Je(I.__webglDepthbuffer[ot],z,!1);else{let st=z.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pt=I.__webglDepthbuffer[ot];s.bindRenderbuffer(s.RENDERBUFFER,pt),s.framebufferRenderbuffer(s.FRAMEBUFFER,st,s.RENDERBUFFER,pt)}}else if(z.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,I.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=s.createRenderbuffer(),Je(I.__webglDepthbuffer,z,!1);else{let st=z.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pt=I.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,pt),s.framebufferRenderbuffer(s.FRAMEBUFFER,st,s.RENDERBUFFER,pt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Pn(z,I,Y){let ot=n.get(z);I!==void 0&&ie(ot.__webglFramebuffer,z,z.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Y!==void 0&&gn(z)}function In(z){let I=z.texture,Y=n.get(z),ot=n.get(I);z.addEventListener("dispose",O),D(z);let st=z.textures,pt=z.isWebGLCubeRenderTarget===!0,xt=st.length>1;if(xt||(ot.__webglTexture===void 0&&(ot.__webglTexture=s.createTexture()),ot.__version=I.version,o.memory.textures++),pt){Y.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(I.mipmaps.length>0){Y.__webglFramebuffer[nt]=[];for(let it=0;it<I.mipmaps.length;it++)Y.__webglFramebuffer[nt][it]=s.createFramebuffer()}else Y.__webglFramebuffer[nt]=s.createFramebuffer()}else{if(I.mipmaps.length>0){Y.__webglFramebuffer=[];for(let nt=0;nt<I.mipmaps.length;nt++)Y.__webglFramebuffer[nt]=s.createFramebuffer()}else Y.__webglFramebuffer=s.createFramebuffer();if(xt)for(let nt=0,it=st.length;nt<it;nt++){let mt=n.get(st[nt]);mt.__webglTexture===void 0&&(mt.__webglTexture=s.createTexture(),o.memory.textures++)}if(z.samples>0&&gt(z)===!1){Y.__webglMultisampledFramebuffer=s.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let nt=0;nt<st.length;nt++){let it=st[nt];Y.__webglColorRenderbuffer[nt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Y.__webglColorRenderbuffer[nt]);let mt=r.convert(it.format,it.colorSpace),Rt=r.convert(it.type),k=b(it.internalFormat,mt,Rt,it.normalized,it.colorSpace,z.isXRRenderTarget===!0),et=Ge(z);s.renderbufferStorageMultisample(s.RENDERBUFFER,et,k,z.width,z.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+nt,s.RENDERBUFFER,Y.__webglColorRenderbuffer[nt])}s.bindRenderbuffer(s.RENDERBUFFER,null),z.depthBuffer&&(Y.__webglDepthRenderbuffer=s.createRenderbuffer(),Je(Y.__webglDepthRenderbuffer,z,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(pt){e.bindTexture(s.TEXTURE_CUBE_MAP,ot.__webglTexture),Bt(s.TEXTURE_CUBE_MAP,I);for(let nt=0;nt<6;nt++)if(I.mipmaps.length>0)for(let it=0;it<I.mipmaps.length;it++)ie(Y.__webglFramebuffer[nt][it],z,I,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,it);else ie(Y.__webglFramebuffer[nt],z,I,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);_(I)?M(s.TEXTURE_CUBE_MAP):I.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),e.unbindTexture()}else if(xt){for(let nt=0,it=st.length;nt<it;nt++){let mt=st[nt],Rt=n.get(mt),k=s.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(k=z.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(k,Rt.__webglTexture),Bt(k,mt),ie(Y.__webglFramebuffer,z,mt,s.COLOR_ATTACHMENT0+nt,k,0),_(mt)&&M(k)}e.unbindTexture()}else{let nt=s.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(nt=z.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(nt,ot.__webglTexture),Bt(nt,I),I.mipmaps.length>0)for(let it=0;it<I.mipmaps.length;it++)ie(Y.__webglFramebuffer[it],z,I,s.COLOR_ATTACHMENT0,nt,it);else ie(Y.__webglFramebuffer,z,I,s.COLOR_ATTACHMENT0,nt,0);_(I)?M(nt):I.mipmaps.length>0&&s.texParameteri(nt,s.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),e.unbindTexture()}z.depthBuffer&&gn(z)}function q(z){let I=z.textures;for(let Y=0,ot=I.length;Y<ot;Y++){let st=I[Y];if(_(st)&&st.mipmapsAutoUpdate===!0){let pt=S(z),xt=n.get(st).__webglTexture;e.bindTexture(pt,xt),M(pt),e.unbindTexture()}}}let Jn=[];function ke(z){if(z.samples>0){if(gt(z)===!1){let I=z.textures,Y=z.width,ot=z.height,st=s.COLOR_BUFFER_BIT,pt=z.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xt=n.get(z),nt=I.length>1;if(nt)for(let mt=0;mt<I.length;mt++)e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),z.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let mt=0;mt<I.length;mt++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(st|=s.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(st|=s.STENCIL_BUFFER_BIT)),nt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,xt.__webglColorRenderbuffer[mt]);let Rt=n.get(I[mt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Rt,0)}s.blitFramebuffer(0,0,Y,ot,0,0,Y,ot,st,s.NEAREST),a===!0&&(Jn.length=0,Jn.push(s.COLOR_ATTACHMENT0+mt),z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&Jn.push(pt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Jn))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),nt)for(let mt=0;mt<I.length;mt++){e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.RENDERBUFFER,xt.__webglColorRenderbuffer[mt]);let Rt=n.get(I[mt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.TEXTURE_2D,Rt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&a){let I=z.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[I])}}}function Ge(z){return Math.min(i.maxSamples,z.samples)}function gt(z){let I=n.get(z);return z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function an(z){let I=o.render.frame;h.get(z)!==I&&(h.set(z,I),z.update())}function Ht(z,I){let Y=z.colorSpace,ot=z.format,st=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||Y!==Un&&Y!==si&&(le.getTransfer(Y)===be?(ot!==sn||st!==Gn)&&Dt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qt("WebGLTextures: Unsupported texture color space:",Y)),I}function Qt(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(l.width=z.naturalWidth||z.width,l.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(l.width=z.displayWidth,l.height=z.displayHeight):(l.width=z.width,l.height=z.height),l}this.allocateTextureUnit=K,this.resetTextureUnits=B,this.getTextureUnits=V,this.setTextureUnits=X,this.setTexture2D=J,this.setTexture2DArray=rt,this.setTexture3D=ut,this.setTextureCube=tt,this.rebindTextures=Pn,this.setupRenderTarget=In,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=ke,this.setupDepthRenderbuffer=gn,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=gt,this.dispose=N}function U_(s,t){function e(n,i=si){let r,o=le.getTransfer(i);if(n===Gn)return s.UNSIGNED_BYTE;if(n===tc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===ec)return s.UNSIGNED_SHORT_5_5_5_1;if(n===ku)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Gu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bu)return s.BYTE;if(n===zu)return s.SHORT;if(n===ia)return s.UNSIGNED_SHORT;if(n===Ql)return s.INT;if(n===$n)return s.UNSIGNED_INT;if(n===pn)return s.FLOAT;if(n===tn)return s.HALF_FLOAT;if(n===Vu)return s.ALPHA;if(n===Hu)return s.RGB;if(n===sn)return s.RGBA;if(n===Oi)return s.DEPTH_COMPONENT;if(n===Hi)return s.DEPTH_STENCIL;if(n===nc)return s.RED;if(n===ic)return s.RED_INTEGER;if(n===Os)return s.RG;if(n===sc)return s.RG_INTEGER;if(n===rc)return s.RGBA_INTEGER;if(n===fo||n===po||n===mo||n===go)if(o===be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===fo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===fo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===go)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ac||n===oc||n===lc||n===cc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ac)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===lc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===cc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===hc||n===uc||n===fc||n===dc||n===pc||n===xo||n===mc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===hc||n===uc)return o===be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===dc)return r.COMPRESSED_R11_EAC;if(n===pc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===xo)return r.COMPRESSED_RG11_EAC;if(n===mc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===gc||n===xc||n===vc||n===yc||n===_c||n===Mc||n===bc||n===Sc||n===wc||n===Tc||n===Ac||n===Ec||n===Rc||n===Cc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===gc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===vc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===yc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_c)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Mc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===bc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Sc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Tc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ac)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ec)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Rc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Cc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Pc||n===Ic||n===Lc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Pc)return o===be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ic)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Lc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Nc||n===Dc||n===vo||n===Uc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Nc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Dc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===vo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Uc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===cr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var F_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,O_=`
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

}`,df=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ja(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new dn({vertexShader:F_,fragmentShader:O_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ee(new xn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pf=class extends Bi{constructor(t,e){super();let n=this,i=null,r=1,o=null,c="local-floor",a=1,l=null,h=null,f=null,u=null,d=null,m=null,x=typeof XRWebGLBinding<"u",p=new df,g={},v=e.getContextAttributes(),_=null,M=null,S=[],b=[],y=new zt,T=null,D=null,E=new je;E.viewport=new pe;let U=new je;U.viewport=new pe;let O=[E,U],w=new Kl,C=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let J=S[W];return J===void 0&&(J=new Hr,S[W]=J),J.getTargetRaySpace()},this.getControllerGrip=function(W){let J=S[W];return J===void 0&&(J=new Hr,S[W]=J),J.getGripSpace()},this.getHand=function(W){let J=S[W];return J===void 0&&(J=new Hr,S[W]=J),J.getHandSpace()};function R(W){let J=b.indexOf(W.inputSource);if(J===-1)return;let rt=S[J];rt!==void 0&&(rt.update(W.inputSource,W.frame,l||o),rt.dispatchEvent({type:W.type,data:W.inputSource}))}function A(){i.removeEventListener("select",R),i.removeEventListener("selectstart",R),i.removeEventListener("selectend",R),i.removeEventListener("squeeze",R),i.removeEventListener("squeezestart",R),i.removeEventListener("squeezeend",R),i.removeEventListener("end",A),i.removeEventListener("inputsourceschange",P);for(let W=0;W<S.length;W++){let J=b[W];J!==null&&(b[W]=null,S[W].disconnect(J))}C=null,N=null,p.reset();for(let W in g)delete g[W];if(t.setRenderTarget(_),d=null,u=null,f=null,i=null,M=null,K.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(y.width,y.height,!1),D!==null){let W=D.camera;W.fov=D.fov,W.zoom=D.zoom,W.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&Dt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){c=W,n.isPresenting===!0&&Dt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(i,e)),f},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(W){if(i=W,i!==null){if(_=t.getRenderTarget(),i.addEventListener("select",R),i.addEventListener("selectstart",R),i.addEventListener("selectend",R),i.addEventListener("squeeze",R),i.addEventListener("squeezestart",R),i.addEventListener("squeezeend",R),i.addEventListener("end",A),i.addEventListener("inputsourceschange",P),v.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let rt=null,ut=null,tt=null;v.depth&&(tt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=v.stencil?Hi:Oi,ut=v.stencil?cr:$n);let ft={colorFormat:e.RGBA8,depthFormat:tt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(ft),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new He(u.textureWidth,u.textureHeight,{format:sn,type:Gn,depthTexture:new bi(u.textureWidth,u.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let rt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,rt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new He(d.framebufferWidth,d.framebufferHeight,{format:sn,type:Gn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(a),l=null,o=await i.requestReferenceSpace(c),K.setContext(i),K.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function P(W){for(let J=0;J<W.removed.length;J++){let rt=W.removed[J],ut=b.indexOf(rt);ut>=0&&(b[ut]=null,S[ut].disconnect(rt))}for(let J=0;J<W.added.length;J++){let rt=W.added[J],ut=b.indexOf(rt);if(ut===-1){for(let ft=0;ft<S.length;ft++)if(ft>=b.length){b.push(rt),ut=ft;break}else if(b[ft]===null){b[ft]=rt,ut=ft;break}if(ut===-1)break}let tt=S[ut];tt&&tt.connect(rt)}}function F(W,J){J===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(J.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(i===null)return;let J=W.near,rt=W.far;p.texture!==null&&(p.depthNear>0&&(J=p.depthNear),p.depthFar>0&&(rt=p.depthFar)),w.near=U.near=E.near=J,w.far=U.far=E.far=rt,(C!==w.near||N!==w.far)&&(i.updateRenderState({depthNear:w.near,depthFar:w.far}),C=w.near,N=w.far),w.layers.mask=W.layers.mask|6,E.layers.mask=w.layers.mask&-5,U.layers.mask=w.layers.mask&-3;let ut=W.parent,tt=w.cameras;F(w,ut);for(let ft=0;ft<tt.length;ft++)F(tt[ft],ut);w.projectionMatrix.copy(E.projectionMatrix),w.projectionMatrixInverse.copy(E.projectionMatrixInverse),D===null&&W.isPerspectiveCamera&&(D={camera:W,fov:W.fov,zoom:W.zoom}),B(W,w,ut)};function B(W,J,rt){rt===null?W.matrix.copy(J.matrixWorld):(W.matrix.copy(rt.matrixWorld),W.matrix.invert(),W.matrix.multiply(J.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(J.projectionMatrix),W.projectionMatrixInverse.copy(J.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=tr*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(u===null&&d===null))return a},this.setFoveation=function(W){a=W,u!==null&&(u.fixedFoveation=W),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=W)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(w)},this.getCameraTexture=function(W){return g[W]};let V=null;function X(W,J){if(h=J.getViewerPose(l||o),m=J,h!==null){let rt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let ut=!1;rt.length!==w.cameras.length&&(w.cameras.length=0,ut=!0);for(let ht=0;ht<rt.length;ht++){let Bt=rt[ht],Kt=null;if(d!==null)Kt=d.getViewport(Bt);else{let _e=f.getViewSubImage(u,Bt);Kt=_e.viewport,ht===0&&(t.setRenderTargetTextures(M,_e.colorTexture,_e.depthStencilTexture),t.setRenderTarget(M))}let Ft=O[ht];Ft===void 0&&(Ft=new je,Ft.layers.enable(ht),Ft.viewport=new pe,O[ht]=Ft),Ft.matrix.fromArray(Bt.transform.matrix),Ft.matrix.decompose(Ft.position,Ft.quaternion,Ft.scale),Ft.projectionMatrix.fromArray(Bt.projectionMatrix),Ft.projectionMatrixInverse.copy(Ft.projectionMatrix).invert(),Ft.viewport.set(Kt.x,Kt.y,Kt.width,Kt.height),ht===0&&(w.matrix.copy(Ft.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),ut===!0&&w.cameras.push(Ft)}let tt=i.enabledFeatures;if(tt&&tt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let ht=f.getDepthInformation(rt[0]);ht&&ht.isValid&&ht.texture&&p.init(ht,i.renderState)}if(tt&&tt.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let ht=0;ht<rt.length;ht++){let Bt=rt[ht].camera;if(Bt){let Kt=g[Bt];Kt||(Kt=new Ja,g[Bt]=Kt);let Ft=f.getCameraImage(Bt);Kt.sourceTexture=Ft}}}}for(let rt=0;rt<S.length;rt++){let ut=b[rt],tt=S[rt];ut!==null&&tt!==void 0&&tt.update(ut,J,l||o)}V&&V(W,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),m=null}let K=new Cm;K.setAnimationLoop(X),this.setAnimationLoop=function(W){V=W},this.dispose=function(){}}},B_=new At,zm=new Jt;zm.set(-1,0,0,0,1,0,0,0,1);function z_(s,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Qu(s)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function i(p,g,v,_,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),f(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),u(p,g),g.isMeshPhysicalMaterial&&d(p,g,M)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&c(p,g)):g.isPointsMaterial?a(p,g,v,_):g.isSpriteMaterial?l(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===vn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===vn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let v=t.get(g),_=v.envMap,M=v.envMapRotation;_&&(p.envMap.value=_,p.envMapRotation.value.setFromMatrix4(B_.makeRotationFromEuler(M)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(zm),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function c(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function a(p,g,v,_){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*v,p.scale.value=_*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function l(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function f(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,v){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===vn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let v=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function k_(s,t,e,n){let i={},r={};function o(v,_){let M=_.program;n.uniformBlockBinding(v,M,i[v.id])}function c(v,_){let M=i[v.id];M===void 0&&(m(v),M=a(v),i[v.id]=M,v.addEventListener("dispose",p));let S=_.program;n.updateUBOMapping(v,S);let b=t.render.frame;r[v.id]!==b&&(l(v),r[v.id]=b)}function a(v){let _=s.createBuffer(),M=v.__size,S=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,M,S),s.bindBuffer(s.UNIFORM_BUFFER,null),_}function l(v){let _=i[v.id],M=v.uniforms,S=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let b=0,y=M.length;b<y;b++){let T=M[b];if(Array.isArray(T))for(let D=0,E=T.length;D<E;D++)h(T[D],b,D,S);else h(T,b,0,S)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,_,M,S){if(u(v,_,M,S)===!0){let b=v.__offset,y=v.value;if(Array.isArray(y)){let T=0;for(let D=0;D<y.length;D++){let E=y[D],U=x(E,!0);f(E,v.__data,T),T+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else f(y,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,b,v.__data)}}function f(v,_,M){typeof v=="number"||typeof v=="boolean"?_[M]=v:v.isMatrix3?(_[M]=v.elements[0],_[M+1]=v.elements[1],_[M+2]=v.elements[2],_[M+3]=0,_[M+4]=v.elements[3],_[M+5]=v.elements[4],_[M+6]=v.elements[5],_[M+7]=0,_[M+8]=v.elements[6],_[M+9]=v.elements[7],_[M+10]=v.elements[8],_[M+11]=0):ArrayBuffer.isView(v)?_.set(v.subarray(0,_.length-M),M):v.toArray(_,M)}function u(v,_,M,S){let b=v.value,y=_+"_"+M;if(Array.isArray(b)){S[y]===void 0&&(S[y]=[]);let T=S[y],D=!1;for(let E=0;E<b.length;E++)d(b[E],T,E)===!0&&(D=!0);return D}return d(b,S,y)}function d(v,_,M){if(_[M]===void 0)return typeof v=="number"||typeof v=="boolean"?_[M]=v:ArrayBuffer.isView(v)?_[M]=v.slice():_[M]=v.clone(),!0;{let S=_[M];if(typeof v=="number"||typeof v=="boolean"){if(S!==v)return _[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(S.equals(v)===!1)return S.copy(v),!0}}return!1}function m(v){let _=v.uniforms,M=0,S=16;for(let y=0,T=_.length;y<T;y++){let D=Array.isArray(_[y])?_[y]:[_[y]];for(let E=0,U=D.length;E<U;E++){let O=D[E],w=Array.isArray(O.value)?O.value:[O.value],C=Array.isArray(_[y])||Array.isArray(O.value),N=M;for(let A=0,P=w.length;A<P;A++){let F=w[A],B=x(F,C),V=M%S,X=V%B.boundary,K=V+X;M+=X,K!==0&&S-K<B.storage&&(M+=S-K),A===0&&(N=M),M+=B.storage}let R=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new R((M-N)/Float32Array.BYTES_PER_ELEMENT),O.__offset=N}}let b=M%S;return b>0&&(M+=S-b),v.__size=M,v.__cache={},this}function x(v,_){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Dt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Dt("WebGLRenderer: Unsupported uniform value type.",v),_===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(v){let _=v.target;_.removeEventListener("dispose",p),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function g(){for(let v in i)s.deleteBuffer(i[v]);i={},r={}}return{bind:o,update:c,dispose:g}}var G_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Xi=null;function V_(){return Xi===null&&(Xi=new ei(G_,16,16,Os,tn),Xi.name="DFG_LUT",Xi.minFilter=Ce,Xi.magFilter=Ce,Xi.wrapS=Dn,Xi.wrapT=Dn,Xi.generateMipmaps=!1,Xi.needsUpdate=!0),Xi}var Hc=class{constructor(t={}){let{canvas:e=tm(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:c=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Gn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let x=d,p=new Set([rc,sc,ic]),g=new Set([Gn,$n,ia,cr,tc,ec]),v=new Uint32Array(4),_=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,b=null,y=[],T=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,U=!1,O=null,w=null,C=null,N=null;this._outputColorSpace=Me;let R=0,A=0,P=null,F=-1,B=null,V=new pe,X=new pe,K=null,W=new Lt(0),J=0,rt=e.width,ut=e.height,tt=1,ft=null,Gt=null,ht=new pe(0,0,rt,ut),Bt=new pe(0,0,rt,ut),Kt=!1,Ft=new Ns,_e=new Bl,jt=!1,Ae=!1,ie=new At,Je=new G,ze=new pe,gn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pn=!1;function In(){return P===null?tt:1}let q=n;function Jn(L,H){return e.getContext(L,H)}let ke,Ge,gt,an,Ht,Qt,z,I,Y,ot,st,pt,xt,nt,it,mt,Rt,k,et,lt,dt,_t,Mt;try{let L={alpha:!0,depth:i,stencil:r,antialias:c,premultipliedAlpha:a,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",se,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",bt,!1),q===null){let H="webgl2";if(q=Jn(H,L),q===null)throw Jn(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Wt()}catch(L){throw e.removeEventListener("webglcontextlost",se,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),qt("WebGLRenderer: "+L.message),L}function Wt(){ke=new Qy(q),ke.init(),dt=new U_(q,ke),Ge=new Vy(q,ke,t,dt),gt=new N_(q,ke),Ge.reversedDepthBuffer&&u&&gt.buffers.depth.setReversed(!0),w=q.createFramebuffer(),C=q.createFramebuffer(),N=q.createFramebuffer(),an=new n1(q),Ht=new y_,Qt=new D_(q,ke,gt,Ht,Ge,dt,an),z=new jy(E),I=new ex(q),_t=new ky(q,I),Y=new t1(q,I,an,_t),ot=new s1(q,Y,I,_t,an),k=new i1(q,Ge,Qt),it=new Hy(Ht),st=new v_(E,z,ke,Ge,_t,it),pt=new z_(E,Ht),xt=new M_,nt=new E_(ke),Rt=new zy(E,z,gt,ot,m,a),mt=new L_(E,ot,Ge),Mt=new k_(q,an,Ge,gt),et=new Gy(q,ke,an),lt=new e1(q,ke,an),an.programs=st.programs,E.capabilities=Ge,E.extensions=ke,E.properties=Ht,E.renderLists=xt,E.shadowMap=mt,E.state=gt,E.info=an}x!==Gn&&(D=new a1(x,e.width,e.height,c,i,r));let ct=new pf(E,q);this.xr=ct,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let L=ke.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=ke.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return tt},this.setPixelRatio=function(L){L===void 0||L===tt||(tt=L,this.setSize(rt,ut,!1))},this.getSize=function(L){return L.set(rt,ut)},this.setSize=function(L,H,j=!0){if(ct.isPresenting){Dt("WebGLRenderer: Can't change size while VR device is presenting.");return}rt=L,ut=H,e.width=Math.floor(L*tt),e.height=Math.floor(H*tt),j===!0&&(e.style.width=L+"px",e.style.height=H+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,L,H)},this.getDrawingBufferSize=function(L){return L.set(rt*tt,ut*tt).floor()},this.setDrawingBufferSize=function(L,H,j){rt=L,ut=H,tt=j,e.width=Math.floor(L*j),e.height=Math.floor(H*j),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,L,H)},this.setEffects=function(L){if(x===Gn){qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let H=0;H<L.length;H++)if(L[H].isOutputPass===!0){Dt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(V)},this.getViewport=function(L){return L.copy(ht)},this.setViewport=function(L,H,j,$){L.isVector4?ht.set(L.x,L.y,L.z,L.w):ht.set(L,H,j,$),gt.viewport(V.copy(ht).multiplyScalar(In()).round())},this.getScissor=function(L){return L.copy(Bt)},this.setScissor=function(L,H,j,$){L.isVector4?Bt.set(L.x,L.y,L.z,L.w):Bt.set(L,H,j,$),gt.scissor(X.copy(Bt).multiplyScalar(In()).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(L){gt.setScissorTest(Kt=L)},this.setOpaqueSort=function(L){ft=L},this.setTransparentSort=function(L){Gt=L},this.getClearColor=function(L){return L.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(L=!0,H=!0,j=!0){let $=0;if(L){let Z=!1;if(P!==null){let vt=P.texture.format;Z=p.has(vt)}if(Z){let vt=P.texture.type,Ct=g.has(vt),yt=Rt.getClearColor(),wt=Rt.getClearAlpha(),kt=yt.r,$t=yt.g,ge=yt.b;Ct?(v[0]=kt,v[1]=$t,v[2]=ge,v[3]=wt,q.clearBufferuiv(q.COLOR,0,v)):(_[0]=kt,_[1]=$t,_[2]=ge,_[3]=wt,q.clearBufferiv(q.COLOR,0,_))}else $|=q.COLOR_BUFFER_BIT}H&&($|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&($|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&q.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),O=L},this.dispose=function(){e.removeEventListener("webglcontextlost",se,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),D!==null&&D.dispose(),Rt.dispose(),xt.dispose(),nt.dispose(),Qt.dispose(),Ht.dispose(),z.dispose(),ot.dispose(),Y.dispose(),_t.dispose(),Mt.dispose(),st.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",wd),ct.removeEventListener("sessionend",Td),Ws.stop()};function se(L){L.preventDefault(),ka("WebGLRenderer: Context Lost."),U=!0}function Nt(){ka("WebGLRenderer: Context Restored."),U=!1;let L=an.autoReset,H=mt.enabled,j=mt.autoUpdate,$=mt.needsUpdate,Z=mt.type;Wt(),an.autoReset=L,mt.enabled=H,mt.autoUpdate=j,mt.needsUpdate=$,mt.type=Z}function bt(L){qt("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function oe(L){let H=L.target;H.removeEventListener("dispose",oe),en(H)}function en(L){ui(L),Ht.remove(L)}function ui(L){let H=Ht.get(L).programs;H!==void 0&&(H.forEach(function(j){st.releaseProgram(j)}),(L.isShaderMaterial||L.isNodeMaterial)&&st.releaseShaderCache(L))}this.renderBufferDirect=function(L,H,j,$,Z,vt){H===null&&(H=gn);let Ct=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,yt=q0(L,H,j,$,Z);gt.setMaterial($,Ct);let wt=j.index,kt=1;if($.wireframe===!0){if(wt=Y.getWireframeAttribute(j),wt===void 0)return;kt=2}let $t=j.drawRange,ge=j.attributes.position,It=$t.start*kt,de=($t.start+$t.count)*kt;vt!==null&&(It=Math.max(It,vt.start*kt),de=Math.min(de,(vt.start+vt.count)*kt)),wt!==null?(It=Math.max(It,0),de=Math.min(de,wt.count)):ge!=null&&(It=Math.max(It,0),de=Math.min(de,ge.count));let Ze=de-It;if(Ze<0||Ze===1/0)return;_t.setup(Z,$,yt,j,wt);let Ie,Ee=et;if(wt!==null&&(Ie=I.get(wt),Ee=lt,Ee.setIndex(Ie)),Z.isMesh)$.wireframe===!0?(gt.setLineWidth($.wireframeLinewidth*In()),Ee.setMode(q.LINES)):Ee.setMode(q.TRIANGLES);else if(Z.isLine){let yn=$.linewidth;yn===void 0&&(yn=1),gt.setLineWidth(yn*In()),Z.isLineSegments?Ee.setMode(q.LINES):Z.isLineLoop?Ee.setMode(q.LINE_LOOP):Ee.setMode(q.LINE_STRIP)}else Z.isPoints?Ee.setMode(q.POINTS):Z.isSprite&&Ee.setMode(q.TRIANGLES);if(Z.isBatchedMesh)if(ke.get("WEBGL_multi_draw"))Ee.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let yn=Z._multiDrawStarts,Pt=Z._multiDrawCounts,Ln=Z._multiDrawCount,ye=wt?I.get(wt).bytesPerElement:1,qs=Ht.get($).currentProgram.getUniforms();for(let _n=0;_n<Ln;_n++)qs.setValue(q,"_gl_DrawID",_n),Ee.render(yn[_n]/ye,Pt[_n])}else if(Z.isInstancedMesh)Ee.renderInstances(It,Ze,Z.count);else if(j.isInstancedBufferGeometry){let yn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Pt=Math.min(j.instanceCount,yn);Ee.renderInstances(It,Ze,Pt)}else Ee.render(It,Ze)};function Sd(L,H,j,$){O!==null&&L.isNodeMaterial&&O.setObject($,L),jt===!0&&it.setState(L,j,!1),L.transparent===!0&&L.side===me&&L.forceSinglePass===!1?(L.side=vn,L.needsUpdate=!0,Aa(L,H,$),L.side=Vi,L.needsUpdate=!0,Aa(L,H,$),L.side=me):Aa(L,H,$)}this.compile=function(L,H,j=null){j===null&&(j=L),O!==null&&O.renderStart(L,H,j),b=nt.get(j),b.init(H),T.push(b),j.traverseVisible(function(Z){Z.isLight&&Z.layers.test(H.layers)&&(b.pushLight(Z),Z.castShadow&&b.pushShadow(Z))}),L!==j&&L.traverseVisible(function(Z){Z.isLight&&Z.layers.test(H.layers)&&(b.pushLight(Z),Z.castShadow&&b.pushShadow(Z))}),b.setupLights(),O!==null&&O.updateLights(b.state.lightsArray),Ae=this.localClippingEnabled,jt=it.init(this.clippingPlanes,Ae),jt===!0&&it.setGlobalState(this.clippingPlanes,H),O!==null&&mt.render(b.state.shadowsArray,j,H);let $=new Set;return L.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let vt=Z.material;if(vt)if(Array.isArray(vt))for(let Ct=0;Ct<vt.length;Ct++){let yt=vt[Ct];Sd(yt,j,H,Z),$.add(yt)}else Sd(vt,j,H,Z),$.add(vt)}),b=T.pop(),O!==null&&O.renderEnd(),$},this.compileAsync=function(L,H,j=null){let $=this.compile(L,H,j);return new Promise(Z=>{function vt(){if($.forEach(function(Ct){let wt=Ht.get(Ct).currentProgram;(wt===void 0||wt.isReady())&&$.delete(Ct)}),$.size===0){Z(L);return}setTimeout(vt,10)}ke.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let Bh=null;function H0(L){Bh&&Bh(L)}function wd(){Ws.stop()}function Td(){Ws.start()}let Ws=new Cm;Ws.setAnimationLoop(H0),typeof self<"u"&&Ws.setContext(self),this.setAnimationLoop=function(L){Bh=L,ct.setAnimationLoop(L),L===null?Ws.stop():Ws.start()},ct.addEventListener("sessionstart",wd),ct.addEventListener("sessionend",Td),this.render=function(L,H){if(H!==void 0&&H.isCamera!==!0){qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;O!==null&&O.renderStart(L,H);let j=ct.enabled===!0&&ct.isPresenting===!0,$=D!==null&&(P===null||j)&&D.begin(E,P);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(H),H=ct.getCamera()),L.isScene===!0&&L.onBeforeRender(E,L,H,P),b=nt.get(L,T.length),b.init(H),b.state.textureUnits=Qt.getTextureUnits(),T.push(b),ie.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?_e.setFromArrayCamera(H):Ft.setFromProjectionMatrix(ie,Qn,H.reversedDepth),Ae=this.localClippingEnabled,jt=it.init(this.clippingPlanes,Ae),S=xt.get(L,y.length),S.init(),y.push(S),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let Ct=E.xr.getDepthSensingMesh();Ct!==null&&zh(Ct,H,-1/0,E.sortObjects)}zh(L,H,0,E.sortObjects),S.finish(),O!==null&&O.updateLights(b.state.lightsArray),E.sortObjects===!0&&S.sort(ft,Gt),Pn=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,Pn&&Rt.addToRenderList(S,L),this.info.autoReset===!0&&this.info.reset(),jt===!0&&it.beginShadows();let Z=b.state.shadowsArray;if(mt.render(Z,L,H),jt===!0&&it.endShadows(),($&&D.hasRenderPass())===!1){let Ct=S.opaque,yt=S.transmissive;if(b.setupLights(),H.isArrayCamera){let wt=H.cameras;if(yt.length>0)for(let kt=0,$t=wt.length;kt<$t;kt++){let ge=wt[kt];Ed(Ct,yt,L,ge)}Pn&&Rt.render(L);for(let kt=0,$t=wt.length;kt<$t;kt++){let ge=wt[kt];Ad(S,L,ge,ge.viewport)}}else yt.length>0&&Ed(Ct,yt,L,H),Pn&&Rt.render(L),Ad(S,L,H)}P!==null&&A===0&&(Qt.updateMultisampleRenderTarget(P),Qt.updateRenderTargetMipmap(P)),$&&D.end(E),L.isScene===!0&&L.onAfterRender(E,L,H),_t.resetDefaultState(),F=-1,B=null,T.pop(),T.length>0?(b=T[T.length-1],Qt.setTextureUnits(b.state.textureUnits),jt===!0&&it.setGlobalState(E.clippingPlanes,b.state.camera)):b=null,y.pop(),y.length>0?S=y[y.length-1]:S=null,O!==null&&O.renderEnd()};function zh(L,H,j,$){if(L.visible===!1)return;if(L.layers.test(H.layers)){if(L.isGroup)j=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(H);else if(L.isLight)b.pushLight(L),L.castShadow&&b.pushShadow(L);else if(L.isSprite){let Ct=H.isArrayCamera?_e:Ft;if(!L.frustumCulled||L.intersectsFrustum(Ct)){$&&ze.setFromMatrixPosition(L.matrixWorld).applyMatrix4(ie);let yt=ot.update(L),wt=L.material;wt.visible&&S.push(L,yt,wt,j,ze.z,null,H)}}else if(L.isMesh||L.isLine||L.isPoints){let Ct=H.isArrayCamera?_e:Ft;if(!L.frustumCulled||L.intersectsFrustum(Ct)){let yt=ot.update(L),wt=L.material;if($&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),ze.copy(L.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),ze.copy(yt.boundingSphere.center)),ze.applyMatrix4(L.matrixWorld).applyMatrix4(ie)),Array.isArray(wt)){let kt=yt.groups;for(let $t=0,ge=kt.length;$t<ge;$t++){let It=kt[$t],de=wt[It.materialIndex];de&&de.visible&&S.push(L,yt,de,j,ze.z,It,H)}}else wt.visible&&S.push(L,yt,wt,j,ze.z,null,H)}}}let vt=L.children;for(let Ct=0,yt=vt.length;Ct<yt;Ct++)zh(vt[Ct],H,j,$)}function Ad(L,H,j,$){let{opaque:Z,transmissive:vt,transparent:Ct}=L;b.setupLightsView(j),jt===!0&&it.setGlobalState(E.clippingPlanes,j),$&&gt.viewport(V.copy($)),Z.length>0&&$o(Z,H,j),vt.length>0&&$o(vt,H,j),Ct.length>0&&$o(Ct,H,j),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function Ed(L,H,j,$){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[$.id]===void 0){let It=ke.has("EXT_color_buffer_half_float")||ke.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[$.id]=new He(1,1,{generateMipmaps:!0,type:It?tn:Gn,minFilter:ln,samples:Math.max(4,Ge.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:le.workingColorSpace})}let vt=b.state.transmissionRenderTarget[$.id],Ct=$.viewport||V;vt.setSize(Ct.z*E.transmissionResolutionScale,Ct.w*E.transmissionResolutionScale);let yt=E.getRenderTarget(),wt=E.getActiveCubeFace(),kt=E.getActiveMipmapLevel();E.setRenderTarget(vt),E.getClearColor(W),J=E.getClearAlpha(),J<1&&E.setClearColor(16777215,.5),E.clear(),Pn&&Rt.render(j);let $t=E.toneMapping;E.toneMapping=ii;let ge=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),b.setupLightsView($),jt===!0&&it.setGlobalState(E.clippingPlanes,$),$o(L,j,$),Qt.updateMultisampleRenderTarget(vt),Qt.updateRenderTargetMipmap(vt),ke.has("WEBGL_multisampled_render_to_texture")===!1){let It=!1;for(let de=0,Ze=H.length;de<Ze;de++){let Ie=H[de],{object:Ee,geometry:yn,material:Pt,group:Ln}=Ie;if(Pt.side===me&&Ee.layers.test($.layers)){let ye=Pt.side;Pt.side=vn,Pt.needsUpdate=!0,Rd(Ee,j,$,yn,Pt,Ln),Pt.side=ye,Pt.needsUpdate=!0,It=!0}}It===!0&&(Qt.updateMultisampleRenderTarget(vt),Qt.updateRenderTargetMipmap(vt))}E.setRenderTarget(yt,wt,kt),E.setClearColor(W,J),ge!==void 0&&($.viewport=ge),E.toneMapping=$t}function $o(L,H,j){let $=H.isScene===!0?H.overrideMaterial:null;for(let Z=0,vt=L.length;Z<vt;Z++){let Ct=L[Z],{object:yt,geometry:wt,group:kt}=Ct,$t=Ct.material;$t.allowOverride===!0&&$!==null&&($t=$),yt.layers.test(j.layers)&&Rd(yt,H,j,wt,$t,kt)}}function Rd(L,H,j,$,Z,vt){O!==null&&Z.isNodeMaterial&&O.setObject(L,Z),L.onBeforeRender(E,H,j,$,Z,vt),L.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),Z.onBeforeRender(E,H,j,$,L,vt),Z.transparent===!0&&Z.side===me&&Z.forceSinglePass===!1?(Z.side=vn,Z.needsUpdate=!0,E.renderBufferDirect(j,H,$,Z,L,vt),Z.side=Vi,Z.needsUpdate=!0,E.renderBufferDirect(j,H,$,Z,L,vt),Z.side=me):E.renderBufferDirect(j,H,$,Z,L,vt),L.onAfterRender(E,H,j,$,Z,vt)}function Cd(L){let H=0;for(let j of L)j.texture!==null&&H++;return H}function Aa(L,H,j){H.isScene!==!0&&(H=gn);let $=Ht.get(L),Z=b.state.lights,vt=b.state.shadowsArray,Ct=Z.state.version,yt=st.getParameters(L,Z.state,vt,H,j,b.state.lightProbeGridArray),wt=st.getProgramCacheKey(yt),kt=$.programs;$.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?H.environment:null,$.fog=H.fog;let $t=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;$.envMap=z.get(L.envMap||$.environment,$t),$.envMapRotation=$.environment!==null&&L.envMap===null?H.environmentRotation:L.envMapRotation,kt===void 0&&(L.addEventListener("dispose",oe),kt=new Map,$.programs=kt,$.programVariants=new Map);let ge=kt.get(wt);if(ge!==void 0){if($.currentProgram===ge&&$.lightsStateVersion===Ct)return Id(L,yt),ge}else yt.uniforms=st.getUniforms(L),O!==null&&L.isNodeMaterial&&O.build(L,j,yt),L.onBeforeCompile(yt,E),ge=st.acquireProgram(yt,wt),kt.set(wt,ge),$.uniforms=yt.uniforms;let It=$.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(It.clippingPlanes=it.uniform),Id(L,yt),$.needsLights=Y0(L),$.lightsStateVersion=Ct,$.needsLights&&(It.ambientLightColor.value=Z.state.ambient,It.sunLights.value=Z.state.sun,It.sunLightShadows.value=Z.state.sunShadow,It.directionalLights.value=Z.state.directional,It.directionalLightShadows.value=Z.state.directionalShadow,It.spotLights.value=Z.state.spot,It.spotLightShadows.value=Z.state.spotShadow,It.rectAreaLights.value=Z.state.rectArea,It.ltc_1.value=Z.state.rectAreaLTC1,It.ltc_2.value=Z.state.rectAreaLTC2,It.pointLights.value=Z.state.point,It.pointLightShadows.value=Z.state.pointShadow,It.hemisphereLights.value=Z.state.hemi,It.sunShadowMatrix.value=Z.state.sunShadowMatrix,It.sunShadowCascade.value=Z.state.sunShadowCascade,It.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,It.spotLightMatrix.value=Z.state.spotLightMatrix,It.spotLightMap.value=Z.state.spotLightMap,It.pointShadowMatrix.value=Z.state.pointShadowMatrix),$.numLightProbeGrids=Cd(b.state.lightProbeGridArray),$.currentProgram=ge,$.uniformsList=null,ge}function W0(L,H,j,$,Z){let vt=Ht.get(L),Ct=vt.currentProgram.id+","+$+","+Z,yt=vt.programVariants.get(Ct);return yt===void 0?(yt=Aa(L,H,j),vt.programVariants.set(Ct,yt)):(vt.currentProgram=yt,vt.uniformsList=null,vt.outputColorSpace=$,vt.toneMapping=Z),yt}function Pd(L){if(L.uniformsList===null){let H=L.currentProgram.getUniforms();L.uniformsList=ra.seqWithValue(H.seq,L.uniforms)}return L.uniformsList}function Id(L,H){let j=Ht.get(L);j.outputColorSpace=H.outputColorSpace,j.batching=H.batching,j.batchingColor=H.batchingColor,j.instancing=H.instancing,j.instancingColor=H.instancingColor,j.instancingMorph=H.instancingMorph,j.skinning=H.skinning,j.morphTargets=H.morphTargets,j.morphNormals=H.morphNormals,j.morphColors=H.morphColors,j.morphTargetsCount=H.morphTargetsCount,j.numClippingPlanes=H.numClippingPlanes,j.numIntersection=H.numClipIntersection,j.vertexAlphas=H.vertexAlphas,j.vertexTangents=H.vertexTangents,j.toneMapping=H.toneMapping}function q0(L,H,j,$,Z){H.isScene!==!0&&(H=gn),Qt.resetTextureUnits();let vt=H.fog,Ct=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?H.environment:null,yt=P===null?E.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:le.workingColorSpace,wt=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,kt=z.get($.envMap||Ct,wt),$t=$.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,ge=!!j.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),It=!!j.morphAttributes.position,de=!!j.morphAttributes.normal,Ze=!!j.morphAttributes.color,Ie=ii;$.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Ie=E.toneMapping);let Ee=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,yn=Ee!==void 0?Ee.length:0,Pt=Ht.get($),Ln=b.state.lights;if(jt===!0&&(Ae===!0||L!==B)){let Ue=L===B&&$.id===F;it.setState($,L,Ue)}let ye=!1,qs=!1;$.version===Pt.__version?Pt.needsLights&&Pt.lightsStateVersion!==Ln.state.version||Z.isBatchedMesh&&Pt.batching===!1||!Z.isBatchedMesh&&Pt.batching===!0||Z.isBatchedMesh&&Pt.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Pt.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Pt.instancing===!1||!Z.isInstancedMesh&&Pt.instancing===!0||Z.isSkinnedMesh&&Pt.skinning===!1||!Z.isSkinnedMesh&&Pt.skinning===!0||Z.isInstancedMesh&&Pt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Pt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Pt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Pt.instancingMorph===!1&&Z.morphTexture!==null||Pt.envMap!==kt||$.fog===!0&&Pt.fog!==vt||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==it.numPlanes||Pt.numIntersection!==it.numIntersection)||Pt.vertexAlphas!==$t||Pt.vertexTangents!==ge||Pt.morphTargets!==It||Pt.morphNormals!==de||Pt.morphColors!==Ze||Pt.morphTargetsCount!==yn||Pt.numLightProbeGrids!==Cd(b.state.lightProbeGridArray)?ye=!0:(Pt.outputColorSpace!==yt||Pt.toneMapping!==Ie)&&(qs=!0):(ye=!0,Pt.__version=$.version);let _n=Pt.currentProgram;(ye===!0||qs===!0)&&(_n=qs===!0?W0($,H,Z,yt,Ie):Aa($,H,Z),O&&$.isNodeMaterial&&O.onUpdateProgram($,_n,Pt));let Zo=!1,Es=!1,Xs=!1,xe=_n.getUniforms(),fn=Pt.uniforms;if(gt.useProgram(_n.program)&&(Zo=!0,Es=!0,Xs=!0),$.id!==F&&(F=$.id,Es=!0),Zo||B!==L){gt.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),xe.setValue(q,"projectionMatrix",L.projectionMatrix),xe.setValue(q,"viewMatrix",L.matrixWorldInverse);let on=xe.map.cameraPosition;on!==void 0&&on.setValue(q,Je.setFromMatrixPosition(L.matrixWorld)),Ge.logarithmicDepthBuffer&&xe.setValue(q,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&xe.setValue(q,"isOrthographic",L.isOrthographicCamera===!0),B!==L&&(B=L,Es=!0,Xs=!0)}if(Pt.needsLights&&(Ln.state.sunShadowMap.length>0&&xe.setValue(q,"sunShadowMap",Ln.state.sunShadowMap,Qt),Ln.state.directionalShadowMap.length>0&&xe.setValue(q,"directionalShadowMap",Ln.state.directionalShadowMap,Qt),Ln.state.spotShadowMap.length>0&&xe.setValue(q,"spotShadowMap",Ln.state.spotShadowMap,Qt),Ln.state.pointShadowMap.length>0&&xe.setValue(q,"pointShadowMap",Ln.state.pointShadowMap,Qt)),Z.isSkinnedMesh){xe.setOptional(q,Z,"bindMatrix"),xe.setOptional(q,Z,"bindMatrixInverse");let Ue=Z.skeleton;Ue&&(Ue.boneTexture===null&&Ue.computeBoneTexture(),xe.setValue(q,"boneTexture",Ue.boneTexture,Qt))}Z.isBatchedMesh&&(xe.setOptional(q,Z,"batchingTexture"),xe.setValue(q,"batchingTexture",Z._matricesTexture,Qt),xe.setOptional(q,Z,"batchingIdTexture"),xe.setValue(q,"batchingIdTexture",Z._indirectTexture,Qt),xe.setOptional(q,Z,"batchingColorTexture"),Z._colorsTexture!==null&&xe.setValue(q,"batchingColorTexture",Z._colorsTexture,Qt));let fi=j.morphAttributes;if((fi.position!==void 0||fi.normal!==void 0||fi.color!==void 0)&&k.update(Z,j,_n),(Es||Pt.receiveShadow!==Z.receiveShadow)&&(Pt.receiveShadow=Z.receiveShadow,xe.setValue(q,"receiveShadow",Z.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&H.environment!==null&&(fn.envMapIntensity.value=H.environmentIntensity),fn.dfgLUT!==void 0&&(fn.dfgLUT.value=V_()),Es){if(xe.setValue(q,"toneMappingExposure",E.toneMappingExposure),Pt.needsLights&&X0(fn,Xs),vt&&$.fog===!0&&pt.refreshFogUniforms(fn,vt),pt.refreshMaterialUniforms(fn,$,tt,ut,b.state.transmissionRenderTarget[L.id]),Pt.needsLights&&Pt.numLightProbeGrids>0){let Ue=M,on=0;for(let Ni of b.state.lightProbeGridArray)Ni.texture!==null&&(Ue.textures[on]=Ni.texture,Ue.min[on]=Ni.boundingBox.min,Ue.max[on]=Ni.boundingBox.max,Ue.resolution[on]=Ni.resolution,Ue.intensity[on]=Ni.intensity,on++);for(let Ni in Ue)Ue[Ni].length=on;fn.probesSH.value=Ue.textures,fn.probesMin.value=Ue.min,fn.probesMax.value=Ue.max,fn.probesResolution.value=Ue.resolution,fn.probesIntensity.value=Ue.intensity}ra.upload(q,Pd(Pt),fn,Qt)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(ra.upload(q,Pd(Pt),fn,Qt),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&xe.setValue(q,"center",Z.center),xe.setValue(q,"modelViewMatrix",Z.modelViewMatrix),xe.setValue(q,"normalMatrix",Z.normalMatrix),xe.setValue(q,"modelMatrix",Z.matrixWorld),$.uniformsGroups!==void 0){let Ue=$.uniformsGroups;for(let on=0,Ni=Ue.length;on<Ni;on++){let Nd=Ue[on];Mt.update(Nd,_n),Mt.bind(Nd,_n)}}return _n}function X0(L,H){L.ambientLightColor.needsUpdate=H,L.sunLights.needsUpdate=H,L.sunLightShadows.needsUpdate=H,L.directionalLights.needsUpdate=H,L.directionalLightShadows.needsUpdate=H,L.pointLights.needsUpdate=H,L.pointLightShadows.needsUpdate=H,L.spotLights.needsUpdate=H,L.spotLightShadows.needsUpdate=H,L.rectAreaLights.needsUpdate=H,L.hemisphereLights.needsUpdate=H}function Y0(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(L,H,j){let $=Ht.get(L);$.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Ht.get(L.texture).__webglTexture=H,Ht.get(L.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:j,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,H){let j=Ht.get(L);j.__webglFramebuffer=H,j.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(L,H=0,j=0){P=L,R=H,A=j;let $=null,Z=!1,vt=!1;if(L){let yt=Ht.get(L);if(yt.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(q.FRAMEBUFFER,yt.__webglFramebuffer),V.copy(L.viewport),X.copy(L.scissor),K=L.scissorTest,gt.viewport(V),gt.scissor(X),gt.setScissorTest(K),F=-1;return}else if(yt.__webglFramebuffer===void 0)Qt.setupRenderTarget(L);else if(yt.__hasExternalTextures)Qt.rebindTextures(L,Ht.get(L.texture).__webglTexture,Ht.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let $t=L.depthTexture;if(yt.__boundDepthTexture!==$t){if($t!==null&&Ht.has($t)&&(L.width!==$t.image.width||L.height!==$t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qt.setupDepthRenderbuffer(L)}}let wt=L.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(vt=!0);let kt=Ht.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(kt[H])?$=kt[H][j]:$=kt[H],Z=!0):L.samples>0&&Qt.useMultisampledRTT(L)===!1?$=Ht.get(L).__webglMultisampledFramebuffer:Array.isArray(kt)?$=kt[j]:$=kt,V.copy(L.viewport),X.copy(L.scissor),K=L.scissorTest}else V.copy(ht).multiplyScalar(tt).round(),X.copy(Bt).multiplyScalar(tt).round(),K=Kt;if(j!==0&&($=w),gt.bindFramebuffer(q.FRAMEBUFFER,$)&&gt.drawBuffers(L,$),gt.viewport(V),gt.scissor(X),gt.setScissorTest(K),Z){let yt=Ht.get(L.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+H,yt.__webglTexture,j)}else if(vt){let yt=H;for(let wt=0;wt<L.textures.length;wt++){let kt=Ht.get(L.textures[wt]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+wt,kt.__webglTexture,j,yt)}}else if(L!==null&&j!==0){let yt=Ht.get(L.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,yt.__webglTexture,j)}F=-1};function Ld(L){let H=Ht.get(L);return(H.__readFormat!==L.format||H.__readType!==L.type)&&(H.__readFormat=L.format,H.__readType=L.type,H.__formatReadable=Ge.textureFormatReadable(L.format),H.__typeReadable=Ge.textureTypeReadable(L.type)),H}this.readRenderTargetPixels=function(L,H,j,$,Z,vt,Ct,yt=0){if(!(L&&L.isWebGLRenderTarget)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Ht.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ct!==void 0&&(wt=wt[Ct]),Array.isArray(wt)&&(wt=wt[0]),wt){let kt=gt.getBoundFramebuffer(q.READ_FRAMEBUFFER);gt.bindFramebuffer(q.READ_FRAMEBUFFER,wt);try{let $t=L.textures[yt],ge=$t.format,It=$t.type;L.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+yt);let de=Ld($t);if(de.__formatReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(de.__typeReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=L.width-$&&j>=0&&j<=L.height-Z&&q.readPixels(H,j,$,Z,dt.convert(ge),dt.convert(It),vt)}finally{gt.bindFramebuffer(q.READ_FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(L,H,j,$,Z,vt,Ct,yt=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Ht.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ct!==void 0&&(wt=wt[Ct]),Array.isArray(wt)&&(wt=wt[0]),wt)if(H>=0&&H<=L.width-$&&j>=0&&j<=L.height-Z){let kt=gt.getBoundFramebuffer(q.READ_FRAMEBUFFER);gt.bindFramebuffer(q.READ_FRAMEBUFFER,wt);let $t=L.textures[yt],ge=$t.format,It=$t.type;L.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+yt);let de=Ld($t);if(de.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(de.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ze=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,Ze),q.bufferData(q.PIXEL_PACK_BUFFER,vt.byteLength,q.STREAM_READ),q.readPixels(H,j,$,Z,dt.convert(ge),dt.convert(It),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),gt.bindFramebuffer(q.READ_FRAMEBUFFER,kt);let Ie=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await nm(q,Ie,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,Ze),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,vt),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(Ze),q.deleteSync(Ie),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,H=null,j=0){let $=Math.pow(2,-j),Z=Math.floor(L.image.width*$),vt=Math.floor(L.image.height*$),Ct=H!==null?H.x:0,yt=H!==null?H.y:0;Qt.setTexture2D(L,0),gt.activeTexture(q.TEXTURE0),q.copyTexSubImage2D(q.TEXTURE_2D,j,0,0,Ct,yt,Z,vt),gt.unbindTexture()},this.copyTextureToTexture=function(L,H,j=null,$=null,Z=0,vt=0){let Ct,yt,wt,kt,$t,ge,It,de,Ze,Ie=L.isCompressedTexture?L.mipmaps[vt]:L.image;if(j!==null)Ct=j.max.x-j.min.x,yt=j.max.y-j.min.y,wt=j.isBox3?j.max.z-j.min.z:1,kt=j.min.x,$t=j.min.y,ge=j.isBox3?j.min.z:0;else{let xe=Math.pow(2,-Z);Ct=Math.floor(L.width*xe),yt=Math.floor(L.height*xe),L.isDataArrayTexture?wt=Ie.depth:L.isData3DTexture?wt=Math.floor(Ie.depth*xe):wt=1,kt=0,$t=0,ge=0}$!==null?(It=$.x,de=$.y,Ze=$.z):(It=0,de=0,Ze=0);let Ee=dt.convert(H.format),yn=dt.convert(H.type),Pt;H.isData3DTexture?(Qt.setTexture3D(H,0),Pt=q.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Qt.setTexture2DArray(H,0),Pt=q.TEXTURE_2D_ARRAY):(Qt.setTexture2D(H,0),Pt=q.TEXTURE_2D),gt.activeTexture(q.TEXTURE0),gt.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,H.flipY),gt.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),gt.pixelStorei(q.UNPACK_ALIGNMENT,H.unpackAlignment);let Ln=gt.getParameter(q.UNPACK_ROW_LENGTH),ye=gt.getParameter(q.UNPACK_IMAGE_HEIGHT),qs=gt.getParameter(q.UNPACK_SKIP_PIXELS),_n=gt.getParameter(q.UNPACK_SKIP_ROWS),Zo=gt.getParameter(q.UNPACK_SKIP_IMAGES);gt.pixelStorei(q.UNPACK_ROW_LENGTH,Ie.width),gt.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Ie.height),gt.pixelStorei(q.UNPACK_SKIP_PIXELS,kt),gt.pixelStorei(q.UNPACK_SKIP_ROWS,$t),gt.pixelStorei(q.UNPACK_SKIP_IMAGES,ge);let Es=L.isDataArrayTexture||L.isData3DTexture,Xs=H.isDataArrayTexture||H.isData3DTexture;if(L.isDepthTexture){let xe=Ht.get(L),fn=Ht.get(H),fi=Ht.get(xe.__renderTarget),Ue=Ht.get(fn.__renderTarget);gt.bindFramebuffer(q.READ_FRAMEBUFFER,fi.__webglFramebuffer),gt.bindFramebuffer(q.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let on=0;on<wt;on++)Es&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ht.get(L).__webglTexture,Z,ge+on),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ht.get(H).__webglTexture,vt,Ze+on)),q.blitFramebuffer(kt,$t,kt+Ct,$t+yt,It,de,It+Ct,de+yt,q.DEPTH_BUFFER_BIT,q.NEAREST);gt.bindFramebuffer(q.READ_FRAMEBUFFER,null),gt.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(Z!==0||L.isRenderTargetTexture||Ht.has(L)){let xe=Ht.get(L),fn=Ht.get(H);gt.bindFramebuffer(q.READ_FRAMEBUFFER,C),gt.bindFramebuffer(q.DRAW_FRAMEBUFFER,N);for(let fi=0;fi<wt;fi++)Es?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,xe.__webglTexture,Z,ge+fi):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,xe.__webglTexture,Z),Xs?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,fn.__webglTexture,vt,Ze+fi):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,fn.__webglTexture,vt),Z!==0?q.blitFramebuffer(kt,$t,kt+Ct,$t+yt,It,de,It+Ct,de+yt,q.COLOR_BUFFER_BIT,q.NEAREST):Xs?q.copyTexSubImage3D(Pt,vt,It,de,Ze+fi,kt,$t,Ct,yt):q.copyTexSubImage2D(Pt,vt,It,de,kt,$t,Ct,yt);gt.bindFramebuffer(q.READ_FRAMEBUFFER,null),gt.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Xs?L.isDataTexture||L.isData3DTexture?q.texSubImage3D(Pt,vt,It,de,Ze,Ct,yt,wt,Ee,yn,Ie.data):H.isCompressedArrayTexture?q.compressedTexSubImage3D(Pt,vt,It,de,Ze,Ie.width,Ie.height,wt,Ee,Ie.data):q.texSubImage3D(Pt,vt,It,de,Ze,Ct,yt,wt,Ee,yn,Ie):L.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,vt,It,de,Ct,yt,Ee,yn,Ie.data):L.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,vt,It,de,Ie.width,Ie.height,Ee,Ie.data):q.texSubImage2D(q.TEXTURE_2D,vt,It,de,Ct,yt,Ee,yn,Ie);gt.pixelStorei(q.UNPACK_ROW_LENGTH,Ln),gt.pixelStorei(q.UNPACK_IMAGE_HEIGHT,ye),gt.pixelStorei(q.UNPACK_SKIP_PIXELS,qs),gt.pixelStorei(q.UNPACK_SKIP_ROWS,_n),gt.pixelStorei(q.UNPACK_SKIP_IMAGES,Zo),vt===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&q.generateMipmap(Pt),gt.unbindTexture()},this.initRenderTarget=function(L){Ht.get(L).__webglFramebuffer===void 0&&Qt.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?Qt.setTextureCube(L,0):L.isData3DTexture?Qt.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?Qt.setTexture2DArray(L,0):Qt.setTexture2D(L,0),gt.unbindTexture()},this.resetState=function(){R=0,A=0,P=null,gt.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}};function Ne(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},c=s[0].morphTargetsRelative,a=new re;a.morphTargetsRelative=c;let l=0;for(let h=0;h<s.length;++h){let f=s[h],u=0,d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in f.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(c!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in f.morphAttributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[m].length!==s[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(f.morphAttributes[m]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;a.addGroup(l,m,h),l+=m}}if(e){let h=0,f=[];for(let u=0;u<s.length;++u){let d=s[u].index;for(let m=0;m<d.count;++m)f.push(d.getX(m)+h);h+=s[u].attributes.position.count}a.setIndex(f)}for(let h in r){let f=km(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;a.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){a.morphAttributes=a.morphAttributes||{},a.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][u]);let m=km(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;a.morphAttributes[h].push(m)}}}return a}function km(s){let t,e,n,i=-1,r=0;for(let l=0;l<s.length;++l){let h=s[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?pn:h.gpuType;if(i===-1&&(i=f),i!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),c=new Zt(o,e,n),a=0;for(let l=0;l<s.length;++l){let h=s[l];if(h.isInterleavedBufferAttribute){let f=a/e;for(let u=0,d=h.count;u<d;u++)for(let m=0;m<e;m++){let x=h.getComponent(u,m);c.setComponent(u+f,m,x)}}else o.set(h.array,a);a+=h.count*e}return i!==void 0&&(c.gpuType=i),c}var H_=new Float64Array(1),zw=new Int32Array(H_.buffer);function mf(s,t){if(t===Wu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(t===sa||t===yo){let e=s.getIndex();if(e===null){let r=[],o=s.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)r.push(c);s.setIndex(r),e=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=e.count-2,i=[];if(t===sa)for(let r=1;r<=n;r++)i.push(e.getX(0)),i.push(e.getX(r)),i.push(e.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(e.getX(r)),i.push(e.getX(r+1)),i.push(e.getX(r+2))):(i.push(e.getX(r+2)),i.push(e.getX(r+1)),i.push(e.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),s}function Gm(s){let t=new Map,e=new Map,n=s.clone();return Vm(s,n,function(i,r){t.set(r,i),e.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,o=t.get(i),c=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=c.map(function(a){return e.get(a)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Vm(s,t,e){e(s,t);for(let n=0;n<s.children.length;n++)Vm(s.children[n],t.children[n],e)}var Xc=class extends Gi{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new bf(e)}),this.register(function(e){return new Sf(e)}),this.register(function(e){return new wf(e)}),this.register(function(e){return new Nf(e)}),this.register(function(e){return new Df(e)}),this.register(function(e){return new Uf(e)}),this.register(function(e){return new Af(e)}),this.register(function(e){return new Ef(e)}),this.register(function(e){return new Rf(e)}),this.register(function(e){return new Cf(e)}),this.register(function(e){return new Mf(e)}),this.register(function(e){return new Pf(e)}),this.register(function(e){return new Tf(e)}),this.register(function(e){return new Lf(e)}),this.register(function(e){return new If(e)}),this.register(function(e){return new yf(e)}),this.register(function(e){return new Yc(e,ue.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new Yc(e,ue.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new Ff(e)})}load(t,e,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=gs.extractUrlBase(t);o=gs.resolveURL(l,this.path)}else o=gs.extractUrlBase(t);this.manager.itemStart(t);let c=function(l){i?i(l):console.error(l),r.manager.itemError(t),r.manager.itemEnd(t)},a=new Zr(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,function(l){try{r.parse(l,o,function(h){e(h),r.manager.itemEnd(t)},c)}catch(h){c(h)}},n,c)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let r,o={},c={},a=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(a.decode(new Uint8Array(t,0,4))===Ym){try{o[ue.KHR_BINARY_GLTF]=new Of(t)}catch(f){i&&i(f);return}r=JSON.parse(o[ue.KHR_BINARY_GLTF].content)}else r=JSON.parse(a.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Wf(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let f=this.pluginCallbacks[h](l);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),c[f.name]=f,o[f.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let f=r.extensionsUsed[h],u=r.extensionsRequired||[];switch(f){case ue.KHR_MATERIALS_UNLIT:o[f]=new _f;break;case ue.KHR_DRACO_MESH_COMPRESSION:o[f]=new Bf(r,this.dracoLoader);break;case ue.KHR_TEXTURE_TRANSFORM:o[f]=new zf;break;case ue.KHR_MESH_QUANTIZATION:o[f]=new kf;break;default:u.indexOf(f)>=0&&c[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}l.setExtensions(o),l.setPlugins(c),l.parse(n,i)}parseAsync(t,e){let n=this;return new Promise(function(i,r){n.parse(t,e,i,r)})}};function W_(){let s={};return{get:function(t){return s[t]},add:function(t,e){s[t]=e},remove:function(t){delete s[t]},removeAll:function(){s={}}}}function Xe(s,t,e){let n=s.json.materials[t];return n.extensions&&n.extensions[e]?n.extensions[e]:null}var ue={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},yf=class{constructor(t){this.parser=t,this.name=ue.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){let r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){let e=this.parser,n="light:"+t,i=e.cache.get(n);if(i)return i;let r=e.json,a=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t],l,h=new Lt(16777215);a.color!==void 0&&h.setRGB(a.color[0],a.color[1],a.color[2],Un);let f=a.range!==void 0?a.range:0;switch(a.type){case"directional":l=new sr(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new ro(h),l.distance=f;break;case"spot":l=new so(h),l.distance=f,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle!==void 0?a.spot.innerConeAngle:0,a.spot.outerConeAngle=a.spot.outerConeAngle!==void 0?a.spot.outerConeAngle:Math.PI/4,l.angle=a.spot.outerConeAngle,l.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+a.type)}return l.position.set(0,0,0),$i(l,a),a.intensity!==void 0&&(l.intensity=a.intensity),l.name=e.createUniqueName(a.name||"light_"+t),i=Promise.resolve(l),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,n=this.parser,r=n.json.nodes[t],c=(r.extensions&&r.extensions[this.name]||{}).light;return c===void 0?null:this._loadLight(c).then(function(a){return n._getNodeRef(e.cache,c,a)})}},_f=class{constructor(){this.name=ue.KHR_MATERIALS_UNLIT}getMaterialType(){return zi}extendParams(t,e,n){let i=[];t.color=new Lt(1,1,1),t.opacity=1;let r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],Un),t.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",r.baseColorTexture,Me))}return Promise.all(i)}},Mf=class{constructor(t){this.parser=t,this.name=ue.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let n=Xe(this.parser,t,this.name);return n===null||n.emissiveStrength!==void 0&&(e.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},bf=class{constructor(t){this.parser=t,this.name=ue.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){return Xe(this.parser,t,this.name)!==null?Pe:null}extendMaterialParams(t,e){let n=Xe(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(e.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(e,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(e,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(e,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new zt(r,r)}return Promise.all(i)}},Sf=class{constructor(t){this.parser=t,this.name=ue.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(t){return Xe(this.parser,t,this.name)!==null?Pe:null}extendMaterialParams(t,e){let n=Xe(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];return e.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(e,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},wf=class{constructor(t){this.parser=t,this.name=ue.KHR_MATERIALS_DISPERSION}getMaterialType(t){return Xe(this.parser,t,this.name)!==null?Pe:null}extendMaterialParams(t,e){let n=Xe(this.parser,t,this.name);return n===null||(e.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Tf=class{constructor(t){this.parser=t,this.name=ue.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){return Xe(this.parser,t,this.name)!==null?Pe:null}extendMaterialParams(t,e){let n=Xe(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(e.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(e,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(e.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(e,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},Af=class{constructor(t){this.parser=t,this.name=ue.KHR_MATERIALS_SHEEN}getMaterialType(t){return Xe(this.parser,t,this.name)!==null?Pe:null}extendMaterialParams(t,e){let n=Xe(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];if(e.sheenColor=new Lt(0,0,0),e.sheenRoughness=0,e.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;e.sheenColor.setRGB(r[0],r[1],r[2],Un)}return n.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(e,"sheenColorMap",n.sheenColorTexture,Me)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(e,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},Ef=class{constructor(t){this.parser=t,this.name=ue.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){return Xe(this.parser,t,this.name)!==null?Pe:null}extendMaterialParams(t,e){let n=Xe(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(e.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(e,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},Rf=class{constructor(t){this.parser=t,this.name=ue.KHR_MATERIALS_VOLUME}getMaterialType(t){return Xe(this.parser,t,this.name)!==null?Pe:null}extendMaterialParams(t,e){let n=Xe(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];e.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(e,"thicknessMap",n.thicknessTexture)),e.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return e.attenuationColor=new Lt().setRGB(r[0],r[1],r[2],Un),Promise.all(i)}},Cf=class{constructor(t){this.parser=t,this.name=ue.KHR_MATERIALS_IOR}getMaterialType(t){return Xe(this.parser,t,this.name)!==null?Pe:null}extendMaterialParams(t,e){let n=Xe(this.parser,t,this.name);return n===null||(e.ior=n.ior!==void 0?n.ior:1.5,e.ior===0&&(e.ior=1e3)),Promise.resolve()}},Pf=class{constructor(t){this.parser=t,this.name=ue.KHR_MATERIALS_SPECULAR}getMaterialType(t){return Xe(this.parser,t,this.name)!==null?Pe:null}extendMaterialParams(t,e){let n=Xe(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];e.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(e,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return e.specularColor=new Lt().setRGB(r[0],r[1],r[2],Un),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(e,"specularColorMap",n.specularColorTexture,Me)),Promise.all(i)}},If=class{constructor(t){this.parser=t,this.name=ue.EXT_MATERIALS_BUMP}getMaterialType(t){return Xe(this.parser,t,this.name)!==null?Pe:null}extendMaterialParams(t,e){let n=Xe(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];return e.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(e,"bumpMap",n.bumpTexture)),Promise.all(i)}},Lf=class{constructor(t){this.parser=t,this.name=ue.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){return Xe(this.parser,t,this.name)!==null?Pe:null}extendMaterialParams(t,e){let n=Xe(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(e.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(e.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(e,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},Nf=class{constructor(t){this.parser=t,this.name=ue.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,o)}},Df=class{constructor(t){this.parser=t,this.name=ue.EXT_TEXTURE_WEBP}loadTexture(t){let e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;let o=r.extensions[e],c=i.images[o.source],a=n.textureLoader;if(c.uri){let l=n.options.manager.getHandler(c.uri);l!==null&&(a=l)}return n.loadTextureImage(t,o.source,a)}},Uf=class{constructor(t){this.parser=t,this.name=ue.EXT_TEXTURE_AVIF}loadTexture(t){let e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;let o=r.extensions[e],c=i.images[o.source],a=n.textureLoader;if(c.uri){let l=n.options.manager.getHandler(c.uri);l!==null&&(a=l)}return n.loadTextureImage(t,o.source,a)}},Yc=class{constructor(t,e){this.name=e,this.parser=t}loadBufferView(t){let e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(c){let a=i.byteOffset||0,l=i.byteLength||0,h=i.count,f=i.byteStride,u=new Uint8Array(c,a,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,f,u,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*f);return o.decodeGltfBuffer(new Uint8Array(d),h,f,u,i.mode,i.filter),d})})}else return null}},Ff=class{constructor(t){this.name=ue.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=e.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==ri.TRIANGLES&&l.mode!==ri.TRIANGLE_STRIP&&l.mode!==ri.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,c=[],a={};for(let l in o)c.push(this.parser.getDependency("accessor",o[l]).then(h=>(a[l]=h,a[l])));return c.length<1?null:(c.push(this.parser.createNodeMesh(t)),Promise.all(c).then(l=>{let h=l.pop(),f=h.isGroup?h.children:[h],u=l[0].count,d=[];for(let m of f){let x=new At,p=new G,g=new he,v=new G(1,1,1),_=new _i(m.geometry,m.material,u);for(let S=0;S<u;S++)a.TRANSLATION&&p.fromBufferAttribute(a.TRANSLATION,S),a.ROTATION&&g.fromBufferAttribute(a.ROTATION,S),a.SCALE&&v.fromBufferAttribute(a.SCALE,S),_.setMatrixAt(S,x.compose(p,g,v));let M=null;for(let S in a)if(S==="_COLOR_0"){let b=a[S];_.instanceColor=new Ke(b.array,b.itemSize,b.normalized)}else if(S!=="TRANSLATION"&&S!=="ROTATION"&&S!=="SCALE"){if(M===null){let y=_.geometry;M=new re,M.name=y.name;for(let T in y.attributes)M.setAttribute(T,y.attributes[T]);for(let T in y.morphAttributes)M.morphAttributes[T]=y.morphAttributes[T];y.index!==null&&M.setIndex(y.index),M.morphTargetsRelative=y.morphTargetsRelative;for(let T of y.groups)M.addGroup(T.start,T.count,T.materialIndex);y.boundingBox!==null&&(M.boundingBox=y.boundingBox.clone()),y.boundingSphere!==null&&(M.boundingSphere=y.boundingSphere.clone()),M.drawRange.start=y.drawRange.start,M.drawRange.count=y.drawRange.count,M.userData=Object.assign({},y.userData),_.geometry=M}let b=a[S];M.setAttribute(S,new Ke(b.array,b.itemSize,b.normalized))}We.prototype.copy.call(_,m),this.parser.assignFinalMaterial(_),d.push(_)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Ym="glTF",wo=12,Hm={JSON:1313821514,BIN:5130562},Of=class{constructor(t){this.name=ue.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,wo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Ym)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-wo,r=new DataView(t,wo),o=0;for(;o<i;){let c=r.getUint32(o,!0);o+=4;let a=r.getUint32(o,!0);if(o+=4,a===Hm.JSON){let l=new Uint8Array(t,wo+o,c);this.content=n.decode(l)}else if(a===Hm.BIN){let l=wo+o;this.body=t.slice(l,l+c)}o+=c}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Bf=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ue.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let n=this.json,i=this.dracoLoader,r=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,c={},a={},l={};for(let h in o){let f=Vf[h]||h.toLowerCase();c[f]=o[h]}for(let h in t.attributes){let f=Vf[h]||h.toLowerCase();if(o[h]!==void 0){let u=n.accessors[t.attributes[h]],d=ca[u.componentType];l[f]=d.name,a[f]=u.normalized===!0}}return e.getDependency("bufferView",r).then(function(h){return new Promise(function(f,u){i.decodeDracoFile(h,function(d){for(let m in d.attributes){let x=d.attributes[m],p=a[m];p!==void 0&&(x.normalized=p)}f(d)},c,l,Un,u)})})}},zf=class{constructor(){this.name=ue.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){if((e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0)return t;if(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),e.rotation!==void 0){let n=Math.cos(t.rotation),i=Math.sin(t.rotation);t.matrix.set(t.repeat.x*n,t.repeat.y*i,t.offset.x,-t.repeat.x*i,t.repeat.y*n,t.offset.y,0,0,1),t.matrixAutoUpdate=!1}return t.needsUpdate=!0,t}},kf=class{constructor(){this.name=ue.KHR_MESH_QUANTIZATION}},$c=class extends ki{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i*3+i;for(let o=0;o!==i;o++)e[o]=n[r+o];return e}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=c*2,l=c*3,h=i-e,f=(n-e)/h,u=f*f,d=u*f,m=t*l,x=m-l,p=-2*d+3*u,g=d-u,v=1-p,_=g-u+f;for(let M=0;M!==c;M++){let S=o[x+M+c],b=o[x+M+a]*h,y=o[m+M+c],T=o[m+M]*h;r[M]=v*S+_*b+p*y+g*T}return r}},q_=new he,Gf=class extends $c{interpolate_(t,e,n,i){let r=super.interpolate_(t,e,n,i);return q_.fromArray(r).normalize().toArray(r),r}},ri={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ca={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Wm={9728:Le,9729:Ce,9984:na,9985:jl,9986:uo,9987:ln},qm={33071:Dn,33648:Br,10497:vi},gf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Vf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Bs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},X_={CUBICSPLINE:void 0,LINEAR:Qs,STEP:js},xf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Y_(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Yt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Vi})),s.DefaultMaterial}function ur(s,t,e){for(let n in e.extensions)s[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function $i(s,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(s.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function $_(s,t,e){let n=!1,i=!1,r=!1;for(let l=0,h=t.length;l<h;l++){let f=t[l];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(i=!0),f.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],c=[],a=[];for(let l=0,h=t.length;l<h;l++){let f=t[l];if(n){let u=f.POSITION!==void 0?e.getDependency("accessor",f.POSITION):s.attributes.position;o.push(u)}if(i){let u=f.NORMAL!==void 0?e.getDependency("accessor",f.NORMAL):s.attributes.normal;c.push(u)}if(r){let u=f.COLOR_0!==void 0?e.getDependency("accessor",f.COLOR_0):s.attributes.color;a.push(u)}}return Promise.all([Promise.all(o),Promise.all(c),Promise.all(a)]).then(function(l){let h=l[0],f=l[1],u=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=f),r&&(s.morphAttributes.color=u),s.morphTargetsRelative=!0,s})}function Z_(s,t){if(s.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)s.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(s.morphTargetInfluences.length===e.length){s.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)s.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function K_(s){let t,e=s.extensions&&s.extensions[ue.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+vf(e.attributes):t=s.indices+":"+vf(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)t+=":"+vf(s.targets[n]);return t}function vf(s){let t="",e=Object.keys(s).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+s[e[n]]+";";return t}function Hf(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function J_(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var j_=new At,Wf=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new W_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let c=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(c)===!0;let a=c.match(/Version\/(\d+)/);i=n&&a?parseInt(a[1],10):-1,r=c.indexOf("Firefox")>-1,o=r?c.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?(this.textureLoader=new no(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new oo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Zr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let c={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return ur(r,c,i),$i(c,i),Promise.all(n._invokeAll(function(a){return a.afterRoot&&a.afterRoot(c)})).then(function(){for(let a of c.scenes)a.updateMatrixWorld();t(c)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=e.length;i<r;i++){let o=e[i].joints;for(let c=0,a=o.length;c<a;c++)t[o[c]].isBone=!0}for(let i=0,r=t.length;i<r;i++){let o=t[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;let i=n.clone(),r=(o,c)=>{let a=this.associations.get(o);a!=null&&this.associations.set(c,a);for(let[l,h]of o.children.entries())r(h,c.children[l])};return r(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){let i=t(e[n]);if(i)return i}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let n=[];for(let i=0;i<e.length;i++){let r=t(e[i]);r&&n.push(r)}return n}getDependency(t,e){let n=t+":"+e,i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){let n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(r,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[ue.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(gs.resolveURL(e.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){let i=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(t){let e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){let o=gf[i.type],c=ca[i.componentType],a=i.normalized===!0,l=new c(i.count*o);return Promise.resolve(new Zt(l,o,a))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let c=o[0],a=gf[i.type],l=ca[i.componentType],h=l.BYTES_PER_ELEMENT,f=h*a,u=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0,x,p;if(d&&d!==f){let g=Math.floor(u/d),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+g+":"+i.count,_=e.cache.get(v);_||(x=new l(c,g*d,i.count*d/h),_=new yi(x,d/h),e.cache.add(v,_)),p=new Yn(_,a,u%d/h,m)}else c===null?x=new l(i.count*a):x=new l(c,u,i.count*a),p=new Zt(x,a,m);if(i.sparse!==void 0){let g=gf.SCALAR,v=ca[i.sparse.indices.componentType],_=i.sparse.indices.byteOffset||0,M=i.sparse.values.byteOffset||0,S=new v(o[1],_,i.sparse.count*g),b=new l(o[2],M,i.sparse.count*a);c!==null&&(p=new Zt(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let y=0,T=S.length;y<T;y++){let D=S[y];if(p.setX(D,b[y*a]),a>=2&&p.setY(D,b[y*a+1]),a>=3&&p.setZ(D,b[y*a+2]),a>=4&&p.setW(D,b[y*a+3]),a>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=m}return p})}loadTexture(t){let e=this.json,n=this.options,r=e.textures[t].source,o=e.images[r],c=this.textureLoader;if(o.uri){let a=n.manager.getHandler(o.uri);a!==null&&(c=a)}return this.loadTextureImage(t,r,c)}loadTextureImage(t,e,n){let i=this,r=this.json,o=r.textures[t],c=r.images[e],a=(c.uri||c.bufferView)+":"+o.sampler;if(this.textureCache[a])return this.textureCache[a];let l=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||c.name||"",h.name===""&&typeof c.uri=="string"&&c.uri.startsWith("data:image/")===!1&&(h.name=c.uri);let u=(r.samplers||{})[o.sampler]||{};return h.magFilter=Wm[u.magFilter]||Ce,h.minFilter=Wm[u.minFilter]||ln,h.wrapS=qm[u.wrapS]||vi,h.wrapT=qm[u.wrapT]||vi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Le&&h.minFilter!==Ce,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[a]=l,l}loadImageSource(t,e){let n=this,i=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());let o=i.images[t],c=self.URL||self.webkitURL,a=o.uri||"",l=!1,h;if(e.isKTX2Loader===!0&&o.bufferView!==void 0)h=n.getDependency("bufferView",o.bufferView).then(function(u){return new Promise(function(d,m){e.parse(u,d,m)})});else{if(o.bufferView!==void 0)a=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:o.mimeType});return a=c.createObjectURL(d),a});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");h=Promise.resolve(a).then(function(u){return new Promise(function(d,m){let x=d;e.isImageBitmapLoader===!0&&(x=function(p){let g=new Qe(p);g.needsUpdate=!0,d(g)}),e.load(gs.resolveURL(u,r.path),x,void 0,m)})})}let f=h.then(function(u){return l===!0&&c.revokeObjectURL(a),$i(u,o),u.userData.mimeType=o.mimeType||J_(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",a),u});return this.sourceCache[t]=f,f}assignTexture(t,e,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ue.KHR_TEXTURE_TRANSFORM]){let c=n.extensions!==void 0?n.extensions[ue.KHR_TEXTURE_TRANSFORM]:void 0;if(c){let a=r.associations.get(o);o=r.extensions[ue.KHR_TEXTURE_TRANSFORM].extendTexture(o,c),r.associations.set(o,a)}}return i!==void 0&&(o.colorSpace=i),t[e]=o,o})}assignFinalMaterial(t){let e=t.geometry,n=t.material,i=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){let c="PointsMaterial:"+n.uuid,a=this.cache.get(c);a||(a=new $r,zn.prototype.copy.call(a,n),a.color.copy(n.color),a.map=n.map,a.sizeAttenuation=!1,this.cache.add(c,a)),n=a}else if(t.isLine){let c="LineBasicMaterial:"+n.uuid,a=this.cache.get(c);a||(a=new Yr,zn.prototype.copy.call(a,n),a.color.copy(n.color),a.map=n.map,this.cache.add(c,a)),n=a}if(i||r||o){let c="ClonedMaterial:"+n.uuid+":";i&&(c+="derivative-tangents:"),r&&(c+="vertex-colors:"),o&&(c+="flat-shading:");let a=this.cache.get(c);a||(a=n.clone(),r&&(a.vertexColors=!0),o&&(a.flatShading=!0),i&&(a.normalScale&&(a.normalScale.y*=-1),a.clearcoatNormalScale&&(a.clearcoatNormalScale.y*=-1)),this.cache.add(c,a),this.associations.set(a,this.associations.get(n))),n=a}t.material=n}getMaterialType(){return Yt}loadMaterial(t){let e=this,n=this.json,i=this.extensions,r=n.materials[t],o,c={},a=r.extensions||{},l=[];if(a[ue.KHR_MATERIALS_UNLIT]){let f=i[ue.KHR_MATERIALS_UNLIT];o=f.getMaterialType(),l.push(f.extendParams(c,r,e))}else{let f=r.pbrMetallicRoughness||{};if(c.color=new Lt(1,1,1),c.opacity=1,Array.isArray(f.baseColorFactor)){let u=f.baseColorFactor;c.color.setRGB(u[0],u[1],u[2],Un),c.opacity=u[3]}f.baseColorTexture!==void 0&&l.push(e.assignTexture(c,"map",f.baseColorTexture,Me)),c.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,c.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(l.push(e.assignTexture(c,"metalnessMap",f.metallicRoughnessTexture)),l.push(e.assignTexture(c,"roughnessMap",f.metallicRoughnessTexture))),o=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(t)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(t,c)})))}r.doubleSided===!0&&(c.side=me);let h=r.alphaMode||xf.OPAQUE;if(h===xf.BLEND?(c.transparent=!0,c.depthWrite=!1):(c.transparent=!1,h===xf.MASK&&(c.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==zi&&(l.push(e.assignTexture(c,"normalMap",r.normalTexture)),c.normalScale=new zt(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;c.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&o!==zi&&(l.push(e.assignTexture(c,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(c.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==zi){let f=r.emissiveFactor;c.emissive=new Lt().setRGB(f[0],f[1],f[2],Un)}return r.emissiveTexture!==void 0&&o!==zi&&l.push(e.assignTexture(c,"emissiveMap",r.emissiveTexture,Me)),Promise.all(l).then(function(){let f=new o(c);return r.name&&(f.name=r.name),$i(f,r),e.associations.set(f,{materials:t}),r.extensions&&ur(i,f,r),f})}createUniqueName(t){let e=Re.sanitizeNodeName(t||"");if(this.nodeNamesUsed.has(e)){let n=this.nodeNamesUsed.get(e)+1;return this.nodeNamesUsed.set(e,n),e+"_"+n}else return this.nodeNamesUsed.set(e,0),e}loadGeometries(t){let e=this,n=this.extensions,i=this.primitiveCache;function r(c){return n[ue.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(c,e).then(function(a){return Xm(a,c,e)})}let o=[];for(let c=0,a=t.length;c<a;c++){let l=t[c],h=K_(l),f=i[h];if(f)o.push(f.promise);else{let u;l.extensions&&l.extensions[ue.KHR_DRACO_MESH_COMPRESSION]?u=r(l):u=Xm(new re,l,e),l.mode===ri.TRIANGLE_STRIP?u=u.then(d=>mf(d,yo)):l.mode===ri.TRIANGLE_FAN&&(u=u.then(d=>mf(d,sa))),i[h]={primitive:l,promise:u},o.push(u)}}return Promise.all(o)}loadMesh(t){let e=this,n=this.json,i=this.extensions,r=n.meshes[t],o=r.primitives,c=[];for(let a=0,l=o.length;a<l;a++){let h=o[a].material===void 0?Y_(this.cache):this.getDependency("material",o[a].material);c.push(h)}return c.push(e.loadGeometries(o)),Promise.all(c).then(async function(a){let l=a.slice(0,a.length-1),h=a[a.length-1],f=[];for(let d=0,m=h.length;d<m;d++){let x=h[d],p=o[d],g,v=l[d];if(p.mode===ri.TRIANGLES||p.mode===ri.TRIANGLE_STRIP||p.mode===ri.TRIANGLE_FAN||p.mode===void 0){let _=r.isSkinnedMesh===!0,M=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");_&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=_&&M?new Wa(x,v):new ee(x,v),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(p.mode===ri.LINES)g=new Xa(x,v);else if(p.mode===ri.LINE_STRIP)g=new ir(x,v);else if(p.mode===ri.LINE_LOOP)g=new Ya(x,v);else if(p.mode===ri.POINTS)g=new $a(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(g.geometry.morphAttributes).length>0&&Z_(g,r),g.name=e.createUniqueName(r.name||"mesh_"+t),$i(g,r),p.extensions&&ur(i,g,p),e.assignFinalMaterial(g),f.push(g)}for(let d=0,m=f.length;d<m;d++)e.associations.set(f[d],{meshes:t,primitives:d});if(f.length===1)return r.extensions&&ur(i,f[0],r),f[0];let u=new Ve;r.extensions&&ur(i,u,r),e.associations.set(u,{meshes:t});for(let d=0,m=f.length;d<m;d++)u.add(f[d]);return u})}loadCamera(t){let e,n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new je(Bc.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new wi(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),$i(e,n),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],n=[];for(let i=0,r=e.joints.length;i<r;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,c=[],a=[];for(let l=0,h=o.length;l<h;l++){let f=o[l];if(f){c.push(f);let u=new At;r!==null&&u.fromArray(r.array,l*16),a.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[l])}return new qa(c,a)})}loadAnimation(t){let e=this.json,n=this,i=e.animations[t],r=i.name?i.name:"animation_"+t,o=[],c=[],a=[],l=[],h=[];for(let f=0,u=i.channels.length;f<u;f++){let d=i.channels[f],m=i.samplers[d.sampler],x=d.target,p=x.node,g=i.parameters!==void 0?i.parameters[m.input]:m.input,v=i.parameters!==void 0?i.parameters[m.output]:m.output;x.node!==void 0&&(o.push(this.getDependency("node",p)),c.push(this.getDependency("accessor",g)),a.push(this.getDependency("accessor",v)),l.push(m),h.push(x))}return Promise.all([Promise.all(o),Promise.all(c),Promise.all(a),Promise.all(l),Promise.all(h)]).then(function(f){let u=f[0],d=f[1],m=f[2],x=f[3],p=f[4],g=[];for(let _=0,M=u.length;_<M;_++){let S=u[_],b=d[_],y=m[_],T=x[_],D=p[_];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let E=n._createAnimationTracks(S,b,y,T,D);if(E)for(let U=0;U<E.length;U++)g.push(E[U])}let v=new eo(r,void 0,g);return $i(v,i),v})}createNodeMesh(t){let e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(c){if(c.isMesh)for(let a=0,l=i.weights.length;a<l;a++)c.morphTargetInfluences[a]=i.weights[a]}),o})}loadNode(t){let e=this.json,n=this,i=e.nodes[t],r=n._loadNodeShallow(t),o=[],c=i.children||[];for(let l=0,h=c.length;l<h;l++)o.push(n.getDependency("node",c[l]));let a=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),a]).then(function(l){let h=l[0],f=l[1],u=l[2];u!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(u,j_)});for(let d=0,m=f.length;d<m;d++)h.add(f[d]);if(h.userData.pivot!==void 0&&f.length>0){let d=h.userData.pivot,m=f[0];h.pivot=new G().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],m.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(t){let e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let r=e.nodes[t],o=r.name?i.createUniqueName(r.name):"",c=[],a=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(t)});return a&&c.push(a),r.camera!==void 0&&c.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(t)}).forEach(function(l){c.push(l)}),this.nodeCache[t]=Promise.all(c).then(function(l){let h;if(r.isBone===!0?h=new Xr:l.length>1?h=new Ve:l.length===1?h=l[0]:h=new We,h!==l[0])for(let f=0,u=l.length;f<u;f++)h.add(l[f]);if(r.name&&(h.userData.name=r.name,h.name=o),$i(h,r),r.extensions&&ur(n,h,r),r.matrix!==void 0){let f=new At;f.fromArray(r.matrix),h.applyMatrix4(f)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let f=i.associations.get(h);i.associations.set(h,{...f})}return i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){let e=this.extensions,n=this.json.scenes[t],i=this,r=new Ve;n.name&&(r.name=i.createUniqueName(n.name)),$i(r,n),n.extensions&&ur(e,r,n);let o=n.nodes||[],c=[];for(let a=0,l=o.length;a<l;a++)c.push(i.getDependency("node",o[a]));return Promise.all(c).then(function(a){for(let h=0,f=a.length;h<f;h++){let u=a[h];u.parent!==null?r.add(Gm(u)):r.add(u)}let l=h=>{let f=new Map;for(let[u,d]of i.associations)(u instanceof zn||u instanceof Qe)&&f.set(u,d);return h.traverse(u=>{let d=i.associations.get(u);d!=null&&f.set(u,d)}),f};return i.associations=l(r),r})}_createAnimationTracks(t,e,n,i,r){let o=[],c=t.name?t.name:t.uuid,a=[];function l(d){d.morphTargetInfluences&&a.push(d.name?d.name:d.uuid)}Bs[r.path]===Bs.weights?(l(t),t.isGroup&&t.children.forEach(l)):a.push(c);let h;switch(Bs[r.path]){case Bs.weights:h=ds;break;case Bs.rotation:h=ps;break;case Bs.translation:case Bs.scale:h=Us;break;default:n.itemSize===1?h=ds:h=Us;break}let f=i.interpolation!==void 0?X_[i.interpolation]:Qs,u=this._getArrayFromAccessor(n);for(let d=0,m=a.length;d<m;d++){let x=new h(a[d]+"."+Bs[r.path],e.array,u,f);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let n=Hf(e.constructor),i=new Float32Array(e.length);for(let r=0,o=e.length;r<o;r++)i[r]=e[r]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){let i=this instanceof ps?Gf:$c;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Q_(s,t,e){let n=t.attributes,i=new Xn;if(n.POSITION!==void 0){let c=e.json.accessors[n.POSITION],a=c.min,l=c.max;if(a!==void 0&&l!==void 0){if(i.set(new G(a[0],a[1],a[2]),new G(l[0],l[1],l[2])),c.normalized){let h=Hf(ca[c.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=t.targets;if(r!==void 0){let c=new G,a=new G;for(let l=0,h=r.length;l<h;l++){let f=r[l];if(f.POSITION!==void 0){let u=e.json.accessors[f.POSITION],d=u.min,m=u.max;if(d!==void 0&&m!==void 0){if(a.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),a.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),a.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),u.normalized){let x=Hf(ca[u.componentType]);a.multiplyScalar(x)}c.max(a)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(c)}s.boundingBox=i;let o=new Bn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Xm(s,t,e){let n=t.attributes,i=[];function r(o,c){return e.getDependency("accessor",o).then(function(a){s.setAttribute(c,a)})}for(let o in n){let c=Vf[o]||o.toLowerCase();c in s.attributes||i.push(r(n[o],c))}if(t.indices!==void 0&&!s.index){let o=e.getDependency("accessor",t.indices).then(function(c){s.setIndex(c)});i.push(o)}return le.workingColorSpace!==Un&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${le.workingColorSpace}" not supported.`),$i(s,t),Q_(s,t,e),Promise.all(i).then(function(){return t.targets!==void 0?$_(s,t.targets,e):s})}var Zi=ne,te={uTime:{value:0},uNight:{value:0},uWet:{value:0},uSun:{value:new G(1,.2,0)},uSunCol:{value:new Lt},uFog:{value:new pe(22e-5,160,.9,0)},uHaze:{value:new Lt},uHazeSun:{value:new Lt},uBounce:{value:new Lt},uGlow:{value:new Lt},tVis:{value:null},uVis:{value:new pe},tLocal:{value:null},uLocal:{value:new pe(0,0,1/320,0)},tRefl:{value:null},uRefl:{value:new pe(0,1,1,0)}},qf=`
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
#endif`;var Zm=new Set;function Ot(s,t,e=""){return Zm.add(s),s.fog=!0,s.onBeforeCompile=n=>{Object.assign(n.uniforms,te),t&&t(n)},s.customProgramCacheKey=()=>e,s}var Km=()=>Zm.forEach(s=>s.needsUpdate=!0);var Zc=new URL("./",document.baseURI).href,Kc="1798705408",Jc=s=>Zc+s+"?v="+Kc,Xf={got:0};async function Vn(s,t=!1){let e=await fetch(Jc(s));if(!e.ok)throw new Error(s+" "+e.status);if(t){let i=await e.arrayBuffer();Xf.got+=i.byteLength;let r=new Uint8Array(i,0,2);return r[0]!==31||r[1]!==139?i:new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}let n=await e.arrayBuffer();return Xf.got+=n.byteLength,n}var Ki=async s=>(await fetch(Jc(s))).json();async function jc(s){let t=await fetch(Jc(s));if(!t.ok)throw new Error(s);let e=await t.blob();return Xf.got+=e.size,createImageBitmap(e,{premultiplyAlpha:"none",colorSpaceConversion:"none"})}var Jm=Jc,Ut=(s,t,e)=>s<t?t:s>e?e:s,Ye=(s,t,e)=>s+(t-s)*e,ve=(s,t,e,n)=>Ye(s,t,1-Math.exp(-e*n)),Ji=(s,t,e)=>(e=Ut((e-s)/(t-s),0,1),e*e*(3-2*e)),fe=s=>{for(;s>Math.PI;)s-=2*Math.PI;for(;s<-Math.PI;)s+=2*Math.PI;return s};var Yf=s=>s-Math.floor(s),$f=new Float32Array(256*4);for(let s=0;s<256;s++){let t=s/255;$f.set([Yf(Math.sin(t*91.7+1)*43758.5453),Yf(Math.sin(t*57.3+4)*43758.5453),Yf(Math.sin(t*33.1+8)*43758.5453),0],s*4)}var tM=`
attribute vec4 aWall; attribute vec4 aSt; varying vec4 vWall; varying vec3 vP; flat varying vec4 vSt; varying vec3 vWN;`,eM=`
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
}`;function jm(s,t){let e=new Yt({roughness:.8,metalness:0});return Ot(e,n=>{let i=new ei($f,256,1,sn,pn);i.needsUpdate=!0,Object.assign(n.uniforms,{tWC:{value:s},tWN:{value:t},tSeed:{value:i}}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
`+tM).replace("#include <begin_vertex>",`#include <begin_vertex>
vWall=aWall;vSt=aSt;vP=(modelMatrix*vec4(position,1.)).xyz;vWN=normal;`),n.fragmentShader=n.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
`+eM).replace("#include <map_fragment>",`
        vec3 wn=normalize(vWN),wt=normalize(vec3(wn.z,0.,-wn.x)+vec3(1e-5,0.,0.)),wb=cross(wn,wt); vec3 rv=normalize(gWP-cameraPosition); vec3 vt=vec3(dot(rv,wt),dot(rv,wb),dot(rv,wn)); vec3 fc=vec3(.5); gVis=skyVis(gWP,wn);
        facade(fc,vt,length(vViewPosition)); diffuseColor.rgb=fc; totalEmissiveRadiance+=fEmit;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(fRough,.04,1.);").replace("#include <metalnessmap_fragment>","float metalnessFactor=fMetal;").replace("#include <normal_fragment_maps>","normal=normalize((viewMatrix*vec4(normalize(wt*fN.x+wb*fN.y+wn*fN.z),0.)).xyz);"),n.fragmentShader=n.fragmentShader.replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
material.specularColor=mix(material.specularColor,vec3(.17,.18,.19),fGlass);material.specularColorBlended=mix(material.specularColorBlended,vec3(.17,.18,.19),fGlass);`)},"facade")}var nM=`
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
}`;function Qm(s,t){let e=new Yt({side:me});return Ot(e,n=>{Object.assign(n.uniforms,{tGC:{value:s},tGN:{value:t}}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float kind;flat varying float vK;varying vec3 vW;varying vec3 vWN2;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vK=kind;vW=(modelMatrix*vec4(position,1.)).xyz;vWN2=normal;`),n.fragmentShader=n.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
varying vec3 vWN2;
`+nM).replace("#include <map_fragment>","vec3 gc;surf(gc);diffuseColor.rgb=gc;").replace("#include <roughnessmap_fragment>","float roughnessFactor=gR;").replace("#include <normal_fragment_maps>","{vec3 wn=normalize(vWN2);if(dot(wn,gWP-cameraPosition)>0.)wn=-wn;vec3 t=abs(wn.y)>.5?vec3(1.,0.,0.):normalize(vec3(wn.z,0.,-wn.x));vec3 b=cross(t,wn)*sign(wn.y+.001);normal=normalize((viewMatrix*vec4(t*gN.x+b*gN.y+wn*gN.z,0.)).xyz);}")},"ground")}function t0(){let s=new Yt({roughness:.7,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:me});return Ot(s,t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute float kind;flat varying float vK;varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vK=kind;vW=(modelMatrix*vec4(position,1.)).xyz;`),t.fragmentShader=t.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
flat varying float vK;varying vec3 vW;`).replace("#include <map_fragment>","float wr=fbm(vW.xz*1.7)+.35*(vn(vW.xz*19.)-.5);if(wr>.66)discard;diffuseColor.rgb=mix(vec3(.66,.655,.63),vec3(.70,.43,.07),vK)*(.72+.35*fbm(vW.xz*.6))*mix(1.,.72,uWet);").replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(.65,.2,uWet);gWetMirror=uWet*.8*step(vW.y,.4);")},"mark")}function e0(){let s=new Yt({roughness:.06,color:2106911});return Ot(s,t=>{t.fragmentShader=t.fragmentShader.replace("#include <map_fragment>","vec2 wp=gWP.xz;float wd=length(vViewPosition);diffuseColor.rgb=mix(vec3(.060,.062,.045),vec3(.035,.05,.055),uNight);").replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(.05,.20,smoothstep(20.,900.,wd));gWetMirror=1.;").replace("#include <normal_fragment_maps>",`{vec2 e=vec2(.18,0.);float t=uTime;
#define WV(q) (vn((q)*.55+vec2(t*.5,t*.22))*.55+vn((q)*1.35-vec2(t*.35,-t*.6))*.28+vn((q)*3.1+vec2(-t*.9,t*.7))*.13+vn((q)*.09+t*.08)*1.6)
float h=WV(wp);vec2 g=vec2(WV(wp+e.xy)-h,WV(wp+e.yx)-h)/e.x;g*=.17/(1.+wd*.006);normal=normalize((viewMatrix*vec4(-g.x,1.,-g.y,0.)).xyz);}`)},"water")}var iM=s=>s===0?0:.13,ha=4;function ai(s,t){let e=Math.abs(t[2])+t[4]+1,n=Math.abs(t[3])+t[4]+1;for(let i=Math.floor((t[0]-e)/ha);i<=Math.floor((t[0]+e)/ha);i++)for(let r=Math.floor((t[1]-n)/ha);r<=Math.floor((t[1]+n)/ha);r++){let o=i*100003+r,c=s.get(o);c?c.push(t):s.set(o,[t])}}var Zf=(s,t,e)=>[s,t,Math.cos(e)*.32,-Math.sin(e)*.32,.23],Qc=class{extra=new Map;solids(t,e,n,i){let r=Math.floor(t/ha)*100003+Math.floor(e/ha),[o,c]=this.key(t,e);for(let a of[this.tiles.get(o+"_"+c)?.hash,this.extra,t-this.meta.x0-o*400<3?this.tiles.get(o-1+"_"+c)?.hash:null,t-this.meta.x0-o*400>397?this.tiles.get(o+1+"_"+c)?.hash:null,-e-this.meta.y0-c*400<3?this.tiles.get(o+"_"+(c-1))?.hash:null,-e-this.meta.y0-c*400>397?this.tiles.get(o+"_"+(c+1))?.hash:null]){let l=a?.get(r);if(l)for(let h of l){let f=h[2]*h[2]+h[3]*h[3],u=f?Ut(((t-h[0])*h[2]+(e-h[1])*h[3])/f,-1,1):0,d=t-h[0]-h[2]*u,m=e-h[1]-h[3]*u,x=n+h[4],p=d*d+m*m;if(p<x*x){let g=Math.sqrt(p)||.001;i(d/g,m/g,x-g)}}}}constructor(t,e,n,i){Object.assign(this,{scene:t,meta:e,mat:n,mark:i}),this.tiles=new Map,this.queue=[],this.R=1150,this.near=2,this.group=new Ve,t.add(this.group)}key(t,e){return[Math.floor((t-this.meta.x0)/this.meta.ts),Math.floor((-e-this.meta.y0)/this.meta.ts)]}update(t,e){let n=this.meta,[i,r]=this.key(t,e),o=Math.ceil(this.R/n.ts);for(let c=i-o;c<=i+o;c++)for(let a=r-o;a<=r+o;a++){if(c<0||a<0||c>=n.nx||a>=n.ny)continue;let l=c+"_"+a;if(this.tiles.has(l))continue;this.dist(c,a,t,e)<this.R&&(this.tiles.set(l,{i:c,j:a,state:0}),this.queue.push(l))}for(let[c,a]of this.tiles)this.dist(a.i,a.j,t,e)>this.R+260&&(this.drop(a),this.tiles.delete(c));for(this.queue=this.queue.filter(c=>this.tiles.has(c)).sort((c,a)=>{let l=this.tiles.get(c),h=this.tiles.get(a);return this.dist(l.i,l.j,t,e)-this.dist(h.i,h.j,t,e)});this.queue.length&&(this.loading|0)<5;){let c=this.queue.shift();this.load(this.tiles.get(c))}}dist(t,e,n,i){let r=this.meta,o=r.x0+t*r.ts,c=r.y0+e*r.ts,a=-i;return Math.hypot(Math.max(o-n,0,n-o-r.ts),Math.max(c-a,0,a-c-r.ts))}drop(t){for(let e of t.meshes||[])this.group.remove(e),e.geometry.dispose()}pending(t,e,n){for(let i of this.tiles.values())if(i.state<2&&this.dist(i.i,i.j,t,e)<n)return!0;return!1}async load(t){this.loading=(this.loading|0)+1;try{let e=await Vn(`data/t/${t.i}_${t.j}.bin`,!0);this.tiles.get(t.i+"_"+t.j)===t&&this.build(t,e)}catch(e){console.warn("tile",e),t.state=2}this.loading--}build(t,e){let n=this.meta,i=new DataView(e),[r,o,c,a,l]=[0,4,8,12,16].map(U=>i.getUint32(U,!0)),h=20,f=n.x0+t.i*n.ts,u=-(n.y0+t.j*n.ts),d=n.ts/65535,m=new Uint16Array(e,h,r*2);h+=r*4;let x=new Uint32Array(e,h,o);h+=o*4;let p=new Uint8Array(e,h,r);h+=r+(4-r%4)%4;let g=[],v=[],_=[],M=[];for(let U=0;U<r;U++)g.push(m[U*2]*d,iM(p[U]),-m[U*2+1]*d),v.push(0,1,0),_.push(p[U]);for(let U=0;U<o;U++)M.push(x[U]);let S=(U,O,w,C,N,R)=>{let A=g.length/3;g.push(...U,...O,...w,...C);for(let P=0;P<4;P++)v.push(...N),_.push(R);M.push(A,A+1,A+2,A,A+2,A+3)},b=[];for(let U=0;U<c;U++,h+=12){let O=i.getUint16(h,!0)*d,w=-i.getUint16(h+2,!0)*d,C=i.getUint16(h+4,!0)*d,N=-i.getUint16(h+6,!0)*d,R=i.getUint32(h+8,!0),A=Math.hypot(C-O,N-w);if(A<.01)continue;let P=(N-w)/A,F=-(C-O)/A;if(!R)S([O,-.02,w],[C,-.02,N],[C,.135,N],[O,.135,w],[P,0,F],8),S([O,.135,w],[C,.135,N],[C-P*.16,.135,N-F*.16],[O-P*.16,.135,w-F*.16],[0,1,0],8);else{S([O,-3.2,w],[C,-3.2,N],[C,1,N],[O,1,w],[P,0,F],7);let X=-P*.34,K=-F*.34;S([O+X,.1,w+K],[C+X,.1,N+K],[C+X,1,N+K],[O+X,1,w+K],[-P,0,-F],7),S([O,1,w],[C,1,N],[C+X,1,N+K],[O+X,1,w+K],[0,1,0],7),b.push(O+f,w+u,C+f,N+u)}}let y=new re;y.setAttribute("position",new Vt(g,3)),y.setAttribute("normal",new Vt(v,3)),y.setAttribute("kind",new Vt(_,1)),y.setIndex(M),y.computeBoundingSphere();let T=new ee(y,this.mat);if(T.position.set(f,0,u),T.receiveShadow=!0,T.layers.set(1),T.matrixAutoUpdate=!1,T.updateMatrix(),t.meshes=[T],a){let U=new Float32Array(a*12),O=new Float32Array(a*12),w=new Float32Array(a*4),C=new Uint32Array(a*6);for(let A=0;A<a;A++,h+=36){for(let P=0;P<4;P++)U[A*12+P*3]=i.getInt32(h+P*8,!0)/100,U[A*12+P*3+1]=.006,U[A*12+P*3+2]=-i.getInt32(h+P*8+4,!0)/100,O[A*12+P*3+1]=1,w[A*4+P]=i.getUint32(h+32,!0);C.set([0,1,2,0,2,3].map(P=>P+A*4),A*6)}let N=new re;N.setAttribute("position",new Zt(U,3)),N.setAttribute("normal",new Zt(O,3)),N.setAttribute("kind",new Zt(w,1)),N.setIndex(new Zt(C,1));let R=new ee(N,this.mark);R.position.set(f,0,u),R.receiveShadow=!0,R.layers.set(1),R.matrixAutoUpdate=!1,R.updateMatrix(),t.meshes.push(R)}let D=t.props=new Float32Array(l*5);for(let U=0;U<l;U++,h+=8){let O=i.getUint8(h+4);D[U*5]=f+i.getUint16(h,!0)*d,D[U*5+1]=u-i.getUint16(h+2,!0)*d,D[U*5+2]=O,D[U*5+3]=i.getUint8(h+5)/255*Math.PI*2,D[U*5+4]=i.getUint8(h+6)/150}let E=t.hash=new Map;for(let U=0;U<D.length;U+=5){let[O,w,C,N,R]=D.subarray(U,U+5),A=Math.cos(N),P=-Math.sin(N),F=C===5?[O,w,A*2,P*2,.15]:C===4?[O,w,A,P,.05]:C===7?Zf(O,w,N):C===0||C===1?[O,w,0,0,.23*R]:C===2?[O,w,0,0,.13]:C===3?[O,w,0,0,.13]:C===6?[O,w,Math.sin(N+Math.PI/2)*.55,Math.cos(N+Math.PI/2)*.55,.12]:C===9?[O,w,0,0,.36]:null;F&&ai(E,F)}t.raw={V:m.slice(),I:x.slice(),K:p.slice()},t.meshes.forEach(U=>this.group.add(U)),t.state=2,this.dirty=!0}kindAt(t,e){let[n,i]=this.key(t,e),r=this.tiles.get(n+"_"+i);if(!r||!r.raw)return-1;let o=this.meta;if(!r.mask){let f=new OffscreenCanvas(800,800),u=f.getContext("2d",{willReadFrequently:!0});u.fillStyle="#ff0000",u.fillRect(0,0,800,800);let{V:d,I:m,K:x}=r.raw,p=800/65535,g={};for(let _=0;_<m.length;_+=3)(g[x[m[_]]]||=[]).push(_);for(let _ in g){u.fillStyle=u.strokeStyle=`rgb(${_*20},0,0)`,u.lineWidth=.7,u.beginPath();for(let M of g[_]){let[S,b,y]=[m[M],m[M+1],m[M+2]];u.moveTo(d[S*2]*p,d[S*2+1]*p),u.lineTo(d[b*2]*p,d[b*2+1]*p),u.lineTo(d[y*2]*p,d[y*2+1]*p),u.closePath()}u.fill(),u.stroke()}let v=u.getImageData(0,0,800,800).data;r.mask=new Uint8Array(800*800);for(let _=0;_<800*800;_++)r.mask[_]=v[_*4]}let c=Math.min(799,Math.floor((t-o.x0-n*o.ts)/o.ts*800)),a=Math.min(799,Math.floor((-e-o.y0-i*o.ts)/o.ts*800)),l=r.mask[c+a*800];return l>200?255:Math.min(8,Math.round(l/20))}};function n0(s,t,e,n,i){let r=new DataView(s),o=r.getUint32(0,!0),c=r.getUint32(4,!0),a=8,l=[];for(let D=0;D<o;D++){let E=r.getUint16(a,!0),U=r.getUint16(a+2,!0)/100,O=r.getUint8(a+4),w=r.getUint8(a+5),C=r.getUint8(a+6),N=r.getUint8(a+7);a+=8;let R=[];for(let A=0;A<E;A++,a+=10)R.push([r.getInt32(a,!0)/100+t.x0,r.getUint16(a+8,!0)/100,-(r.getInt32(a+4,!0)/100+t.y0)]);l.push({p:R,w:U,cl:O,fl:w,e0:C,e1:N})}let h=24,f=new Map,u=[];l.forEach((D,E)=>{for(let U=0;U<D.p.length-1;U++){let O=D.p[U],w=D.p[U+1],C=u.length;u.push([O[0],O[2],O[1],w[0],w[2],w[1],D.w/2,E,D.cl]);let N=D.w/2+1;for(let R=Math.floor((Math.min(O[0],w[0])-N)/h);R<=Math.floor((Math.max(O[0],w[0])+N)/h);R++)for(let A=Math.floor((Math.min(O[2],w[2])-N)/h);A<=Math.floor((Math.max(O[2],w[2])+N)/h);A++){let P=R+"_"+A,F=f.get(P);F||f.set(P,F=[]),F.push(C)}}});let d=(D,E,U)=>{let O=f.get(Math.floor(D/h)+"_"+Math.floor(E/h));if(O)for(let w of O){let[C,N,R,A,P,F,B,V,X]=u[w],K=A-C,W=P-N,J=K*K+W*W||1,rt=((D-C)*K+(E-N)*W)/J;if(rt<-.6/Math.sqrt(J)||rt>1+.6/Math.sqrt(J))continue;rt=Ut(rt,0,1);let ut=D-C-K*rt,tt=E-N-W*rt,ft=Math.hypot(ut,tt);ft<=B+.01&&U(R+(F-R)*rt,V,B-ft,-ut/(ft||1),-tt/(ft||1),X,(F-R)/Math.sqrt(J),K,W)}},m=new Map,x=(D,E)=>{let U=Math.floor(D/800)+"_"+Math.floor(E/800),O=m.get(U);return O||m.set(U,O={P:[],N:[],K:[],X:[],MP:[],MK:[],MX:[]}),O},p=(D,E,U,O,w,C)=>{let N=[U[0]-E[0],U[1]-E[1],U[2]-E[2]],R=[w[0]-E[0],w[1]-E[1],w[2]-E[2]],A=[N[1]*R[2]-N[2]*R[1],N[2]*R[0]-N[0]*R[2],N[0]*R[1]-N[1]*R[0]],P=Math.hypot(...A)||1;A=A.map(B=>B/P);let F=D.P.length/3;D.P.push(...E,...U,...O,...w);for(let B=0;B<4;B++)D.N.push(...A),D.K.push(C);D.X.push(F,F+1,F+2,F,F+2,F+3)},g=[];l.forEach((D,E)=>{let U=D.p,O=D.w/2,w=D.cl<=5,C=D.cl>10,N=U.map((A,P)=>{let F=U[Math.max(0,P-1)],B=U[Math.min(U.length-1,P+1)],V=B[0]-F[0],X=B[2]-F[2],K=Math.hypot(V,X)||1;V/=K,X/=K;let W=P===0?D.e0:P===U.length-1?D.e1:255;if(W!==255){let J=W/250*Math.PI,rt=Math.cos(J),ut=-Math.sin(J);rt*V+ut*X<0&&(rt=-rt,ut=-ut);let tt=Math.max(.6,rt*V+ut*X);return[-ut/tt,rt/tt]}return[-X,V]}),R=0;for(let A=0;A<U.length-1;A++){let P=U[A],F=U[A+1],B=N[A],V=N[A+1],X=x(P[0],P[2]),K=(ht,Bt,Kt,Ft)=>[ht[0]+Bt[0]*Kt,ht[1]+Ft,ht[2]+Bt[1]*Kt],W=Math.hypot(F[0]-P[0],F[2]-P[2]);if(W<.05)continue;let J=Math.min(P[1],F[1]),rt=.02,ut=J<2.2?null:w?1.5:.55,tt=C?1:0;p(X,K(P,B,-O,rt),K(P,B,O,rt),K(F,V,O,rt),K(F,V,-O,rt),tt);let ft=(ht,Bt)=>ut===null?-ht[1]-.2:Bt,Gt=w&&ut?.42:1;for(let ht of[-1,1]){p(X,K(P,B,ht*O,rt),K(F,V,ht*O,rt),K(F,V,ht*O,ft(F,-.45)),K(P,B,ht*O,ft(P,-.45)),7),ut&&p(X,K(P,B,ht*O,-.45),K(F,V,ht*O,-.45),K(F,V,ht*O*Gt,-ut),K(P,B,ht*O*Gt,-ut),7);let Bt=(P[0]+F[0])/2+(B[0]+V[0])/2*ht*(O+.5),Kt=(P[2]+F[2])/2+(B[1]+V[1])/2*ht*(O+.5),Ft=(P[1]+F[1])/2,_e=Ft<.5;if(d(Bt,Kt,(jt,Ae)=>{Ae!==E&&Math.abs(jt-Ft)<1.4&&(_e=!0)}),!_e){let jt=w?.92:1.1,Ae=w?.24:.09,ie=ht*O,Je=ht*(O-Ae);p(X,K(P,B,ie,rt),K(F,V,ie,rt),K(F,V,ie,jt),K(P,B,ie,jt),7),p(X,K(F,V,Je,rt),K(P,B,Je,rt),K(P,B,Je,jt),K(F,V,Je,jt),7),p(X,K(P,B,ie,jt),K(F,V,ie,jt),K(F,V,Je,jt),K(P,B,Je,jt),8)}}if(ut&&p(X,K(P,B,O*Gt,-ut),K(P,B,-O*Gt,-ut),K(F,V,-O*Gt,-ut),K(F,V,O*Gt,-ut),7),!C&&D.w>6){let ht=Math.max(1,Math.round((D.w-1.4)/3.4)),Bt=D.fl&4;for(let Kt=0;Kt<=ht;Kt++){let Ft=-O+.7+(D.w-1.4)*Kt/ht,_e=Kt===0||Kt===ht,jt=!Bt&&ht%2===0&&Kt===ht/2;if(!_e&&!jt&&A%2)continue;let Ae=.075,ie=_e||jt?1:.45,Je=[F[0]+(P[0]-F[0])*(1-ie),F[1]+(P[1]-F[1])*(1-ie),F[2]+(P[2]-F[2])*(1-ie)],ze=X.MP.length/3;for(let[gn,Pn,In]of[[P,B,Ft-Ae],[P,B,Ft+Ae],[Je,V,Ft+Ae],[Je,V,Ft-Ae]])X.MP.push(gn[0]+Pn[0]*In,gn[1]+.032,gn[2]+Pn[1]*In),X.MK.push(jt?1:0);X.MX.push(ze,ze+1,ze+2,ze,ze+2,ze+3)}}R+=W,w&&R>32&&J>3&&(R=0,g.push([P[0]+B[0]*(O-.3),P[1],P[2]+B[1]*(O-.3),Math.atan2(-B[0],-B[1])]))}});let v=[new qe(1,1,1)],_=new _i(v[0],Ot(new Yt({color:9276036,roughness:.88}),D=>{D.fragmentShader=D.fragmentShader.replace("#include <map_fragment>","diffuseColor.rgb*=.7+.5*fbm(vec2(gWP.x+gWP.z,gWP.y*.25)*.8);")},"col"),c*2),M=new At,S=new he,b=new G(0,1,0),y=[],T=0;for(let D=0;D<c;D++,a+=16){let E=r.getInt32(a,!0)/100+t.x0,U=-(r.getInt32(a+4,!0)/100+t.y0),O=r.getUint16(a+8,!0)/100,w=r.getInt16(a+10,!0)/1e4,C=r.getUint8(a+12)/8,N=r.getUint8(a+13);S.setFromAxisAngle(b,w);let R=N?1.3:1.9;M.compose(new G(E,(O-1.4)/2,U),S,new G(R*.8,O-1.4,R)),_.setMatrixAt(T++,M),M.compose(new G(E,O-2,U),S,N?new G(1.2,1,1.9):new G(1.7,1.15,C*.62)),_.setMatrixAt(T++,M),y.push([E,U,R*.55])}_.count=T,_.castShadow=_.receiveShadow=!0,_.frustumCulled=!1,i.add(_);for(let D of m.values()){let E=new re;E.setAttribute("position",new Vt(D.P,3)),E.setAttribute("normal",new Vt(D.N,3)),E.setAttribute("kind",new Vt(D.K,1)),E.setIndex(D.X);let U=new ee(E,e);if(U.castShadow=U.receiveShadow=!0,i.add(U),D.MP.length){let O=new re;O.setAttribute("position",new Vt(D.MP,3)),O.setAttribute("normal",new Vt(D.MP.map((C,N)=>N%3===1?1:0),3)),O.setAttribute("kind",new Vt(D.MK,1)),O.setIndex(D.MX);let w=new ee(O,n);w.receiveShadow=!0,w.layers.set(1),i.add(w)}}return{query:d,cols:y,strips:l,lamps:g}}var sM=(s,t)=>{let e=Math.sin(Math.floor(s/380)*12.9+Math.floor(t/380)*78.2)*43758.5;return Math.floor((e-Math.floor(e))*3)},o2=new At,l2=new he,c2=new G(0,1,0),h2=new G,u2=new G,$e=class{constructor(t,e,n,i=!0,r=!1){this.cap=n,this.n=0,this.ms=e.map(([o,c])=>{let a=new _i(o,c,n);return a.frustumCulled=!1,a.castShadow=i,a.receiveShadow=!0,a.instanceMatrix.setUsage(Wi),a.count=0,a.layers.set(1),a.userData.lod=0,a.onBeforeShadow=(l,h,f,u)=>{let d=u.right;(d<20&&a.userData.lod>0||d<100&&a.userData.lod>1||d>100&&a.userData.near)&&(a.count=0)},a.onAfterShadow=()=>{a.count=this.n},r&&(a.instanceColor=new Ke(new Float32Array(n*3).fill(1),3)),t.add(a),a}),this.a=this.ms[0].instanceMatrix.array}begin(){this.n=0}add(t,e,n,i,r){if(this.n>=this.cap)return-1;let o=Math.cos(i)*r,c=Math.sin(i)*r,a=this.a,l=this.n*16;return a[l]=o,a[l+1]=0,a[l+2]=-c,a[l+3]=0,a[l+4]=0,a[l+5]=r,a[l+6]=0,a[l+7]=0,a[l+8]=c,a[l+9]=0,a[l+10]=o,a[l+11]=0,a[l+12]=t,a[l+13]=e,a[l+14]=n,a[l+15]=1,this.n++}mat(t){return this.n>=this.cap?-1:(t.toArray(this.a,this.n*16),this.n++)}end(){this.ms.forEach((t,e)=>{e&&t.instanceMatrix.array.set(this.a.subarray(0,this.n*16)),t.count=this.n,t.visible=this.n>0,t.instanceMatrix.clearUpdateRanges(),t.instanceMatrix.addUpdateRange(0,this.n*16),t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0)})}};function ua(s,t){let e=s.getObjectByName(t),n=new Map;if(!e)return console.warn("missing",t),[];e.updateWorldMatrix(!0,!0);let i=e.matrixWorld.clone().invert();return e.traverse(r=>{if(!r.isMesh)return;let o=r.geometry.clone().applyMatrix4(new At().multiplyMatrices(i,r.matrixWorld));n.set(r.material,[...n.get(r.material)||[],o])}),[...n].map(([r,o])=>[o.length>1?Ne(o):o[0],r])}var i0=`
vec3 ip=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz; float sw=uTime*1.3+ip.x*.13+ip.z*.17; float hh=max(position.y-2.5,0.)*.0045;
transformed.xz+=vec2(sin(sw)+.4*sin(sw*2.7),cos(sw*.8))*hh*1.6; transformed+=vec3(sin(uTime*3.1+position.x*2.7+ip.x),sin(uTime*2.6+position.z*2.3),cos(uTime*3.4+position.y*2.9))*LEAFAMP;`;async function s0(s){let[t,e]=await Promise.all([Vn("assets/trees.bin",!0),Ki("assets/trees.json")]),n=Ot(new Yt({map:s.bark,roughness:.9}),a=>{a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;varying float vY;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vY=position.y;`+i0.replace("LEAFAMP","0.")),a.fragmentShader=a.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
varying float vY;`).replace("#include <map_fragment>",`#include <map_fragment>
float pl=smoothstep(.46,.56,fbm(vec2(gWP.x*3.+gWP.z*3.,gWP.y*1.6)));diffuseColor.rgb=mix(diffuseColor.rgb*vec3(1.0,.98,.9),vec3(.60,.58,.46),pl*.55);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.68,.67,.63),(1.-smoothstep(1.12,1.18,vY+.05*vn(gWP.xz*20.)))*.72);`)},"bark"),i=(a,l)=>{let h=new Yt({map:a,roughness:.62,side:me,alphaTest:.34,alphaToCoverage:!0});return Ot(h,f=>{f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;attribute float depth_;varying float vD;varying float vTn;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vD=depth_;`+i0.replace("LEAFAMP",".028")+"vTn=fract(sin(dot(ip.xz,vec2(12.9898,78.233)))*43758.5);"),f.fragmentShader=f.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
varying float vD;varying float vTn;`).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb*=mix(vec3(1.),mix(vec3(1.25,1.05,.55),vec3(.85,1.02,.85),vTn),.8)*(.95+1.05*vD);`).replace("#include <normal_fragment_maps>","normal=normalize((viewMatrix*vec4(normalize((vec4(vNormal,0.)*viewMatrix).xyz),0.)).xyz);if(!gl_FrontFacing)normal=normalize(vNormal);").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.indirectDiffuse*=.30+.75*vD;
#if NUM_DIR_LIGHTS > 0
{vec3 vv=normalize(gWP-cameraPosition);float tr=pow(max(dot(vv,uSun),0.),3.)*.9+.22;reflectedLight.directDiffuse+=directLight.color*diffuseColor.rgb*vec3(1.15,1.2,.45)*tr*(.25+.75*vD)*.55;}
#endif`)},"leaf"+l)},r={plane:i(s.leafPlane,"p"),park:i(s.leafCamphor,"c")},o={plane:[[],[],[]],park:[[],[],[]]},c=(a,l)=>{let h=new re,f=new Int8Array(t,a.n,a.nv*4);h.setAttribute("position",new Zt(new Float32Array(t,a.p,a.nv*3),3));let u=new Int8Array(a.nv*4);if(u.set(f),h.setAttribute("normal",new Zt(u,4,!0)),h.setAttribute("uv",new Zt(new Float32Array(t,a.u,a.nv*2),2)),l){let d=new Float32Array(a.nv);for(let m=0;m<a.nv;m++)d[m]=f[m*4+3]/127;h.setAttribute("depth_",new Zt(d,1))}return h.setIndex(new Zt(new Uint32Array(t,a.i,a.ni),1)),h};for(let a of e)o[a.k][a.lod][a.v]=[[c(a.b,!1),n],[c(a.l,!0),r[a.k]]];return o}var th=class{constructor(t,e,n,i,r,o){this.g=r,this.malls=r.ways.filter(a=>a.c===11),this.pools={tree:{}};let c=(a,l,h)=>new $e(t,ua(n,a),l,h);for(let a of["plane","park"])this.pools.tree[a]=e[a].map((l,h)=>l.map(f=>{let u=new $e(t,f,[60,260,1500][h],!0);return u.ms.forEach(d=>d.userData.lod=h),u}));Object.assign(this.pools,{lamp:c("lamp",700,!0),signal:c("signal",160,!0),rail:c("rail",900,!0),bike:c("sharebike",260,!0),bin:["bin_a","bin_b","bin_c"].map(a=>new $e(t,ua(i,a),40,!0)),ubox:c("ubox",40,!0),wall:c("fence",900,!0),bush:new $e(t,[e.park[2][0][1]],700,!0)});for(let a of["rail","bike","ubox","wall"])this.pools[a].ms.forEach(l=>l.userData.near=1);this.pools.bin.forEach(a=>a.ms.forEach(l=>l.userData.near=1)),this.pools.lamp.ms.forEach(a=>{a.material.name==="lampglass"&&(a.layers.enable(0),a.castShadow=!1)}),this.pools.signal.ms.forEach(a=>a.layers.enable(0)),this.lamps=[],this.last=[1e9,0,0],this.q=o}addBins(t,e){e.bins=1;let n=e.props,i=[],r=(f,u)=>{for(let[d,m]of[[0,0],[.6,0],[-.6,0],[0,.6],[0,-.6]]){let x=t.kindAt(f+d,u+m);if(x<1||x>5)return!1}for(let d=0;d<n.length;d+=5)if(Math.abs(n[d]-f)<1.35&&Math.abs(n[d+1]-u)<1.35)return!1;return i.every(d=>Math.hypot(d[0]-f,d[1]-u)>25)&&!this.wall?.(f,u)};for(let f=0;f<n.length;f+=5)if(n[f+2]===2&&Math.abs(Math.round(n[f]*7+n[f+1]*13))%4===0){let u=n[f+3],d=Math.cos(u),m=-Math.sin(u);for(let x of[1.7,-1.7]){let p=n[f]-m*x-d*.35,g=n[f+1]+d*x-m*.35;if(r(p,g)){i.push([p,g,7,u+Math.PI/2,1]);break}}}let o=t.meta,c=o.x0+e.i*o.ts,a=-(o.y0+e.j*o.ts),l=this.g;for(let f of this.malls){let u=20;for(let d=0;d<f.n.length-1;d++){let m=f.n[d],x=f.n[d+1],p=l.X[x]-l.X[m],g=l.Z[x]-l.Z[m],v=Math.hypot(p,g)||1;for(;u<v;u+=42){let _=(u|0)%2?1:-1,M=_*Math.max(1.6,Math.min(5,f.w/2-2.2)),S=l.X[m]+p/v*u+g/v*M,b=l.Z[m]+g/v*u-p/v*M;S>c&&S<c+o.ts&&b<a&&b>a-o.ts&&r(S,b)&&i.push([S,b,7,Math.atan2(-g,p),1])}u-=v}}if(!i.length)return;let h=new Float32Array(n.length+i.length*5);h.set(n),i.forEach((f,u)=>{h.set(f,n.length+u*5),ai(e.hash,Zf(f[0],f[1],f[3]))}),e.props=h}update(t,e,n,i,r,o){let c=this.last;if(!o&&!t.dirty&&Math.hypot(e-c[0],n-c[1])<7&&Math.abs(Math.sin((i-c[2])/2))<.09)return!1;t.dirty=!1,this.last=[e,n,i];let a=this.pools,l=this.q,h=Math.sin(i),f=Math.cos(i),u=[a.lamp,a.signal,a.rail,a.bike,...a.bin,a.ubox,a.bush,a.wall,...["plane","park"].flatMap(p=>a.tree[p].flat())];u.forEach(p=>p.begin()),this.lamps.length=0;let d=l.treeFar**2,m=l.tree0**2,x=l.tree1**2;for(let p of t.tiles.values()){let g=t.dist(p.i,p.j,e,n);if(!p.props||g>l.treeFar)continue;!p.bins&&p.raw&&g<140&&this.addBins(t,p);let v=p.props;for(let _=0;_<v.length;_+=5){let M=v[_]-e,S=v[_+1]-n,b=M*M+S*S;if(b>d)continue;let y=v[_+2],T=v[_+3],D=v[_+4],E=M*h+S*f,U=b<3600||E>Math.sqrt(b)*.52;if(y===2){b<48400&&this.lamps.push(v[_],0,v[_+1],T+Math.PI/2),U&&b<25e4&&a.lamp.add(v[_],.13,v[_+1],T+Math.PI/2,1);continue}if(U)if(y<2){if(this.clear&&b<4e4&&this.clear(v[_],v[_+1]))continue;let O=y?"park":"plane",w=Math.floor(T*7.3)%3,C=b<m?0:b<x?1:2;a.tree[O][C][w].add(v[_],.05,v[_+1],T*3.1,D*(y?.86:.82))}else y===3?b<9e4&&a.signal.add(v[_],.13,v[_+1],T,1):y===4?b<32400&&a.rail.add(v[_],0,v[_+1],T+Math.PI/2,1):y===5?b<62500&&a.wall.add(v[_],.13,v[_+1],T+Math.PI/2,1):y===6?b<12100&&a.bike.add(v[_],.13,v[_+1],T+Math.PI/2,1):y===7?b<14400&&a.bin[sM(v[_],v[_+1])].add(v[_],.13,v[_+1],T,1):y===9?b<14400&&a.ubox.add(v[_],.13,v[_+1],T,1.25):y===8&&b<4e4&&a.bush.add(v[_],-.75*D,v[_+1],T,D*.19)}}for(let p of r.lamps){let g=(p[0]-e)**2+(p[2]-n)**2;g<48400&&this.lamps.push(p[0],p[1],p[2],p[3]),g<25e4&&a.lamp.add(p[0],p[1],p[2],p[3],1)}return u.forEach(p=>p.end()),!0}},eh=class{constructor(){this.size=320,this.rt=new He(640,640,{type:tn,depthBuffer:!1,magFilter:Ce,minFilter:Ce}),this.cam=new wi(-160,160,160,-160,-10,10),this.scene=new us;let t=new ao;t.setAttribute("position",new Vt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]),this.N=1400,this.a=new Ke(new Float32Array(this.N*4),4),this.c=new Ke(new Float32Array(this.N*4),4),t.setAttribute("a",this.a),t.setAttribute("c",this.c),this.g=t;let e=new dn({depthTest:!1,depthWrite:!1,transparent:!0,blending:Jl,blendSrc:co,blendDst:co,side:me,vertexShader:"attribute vec4 a,c;varying vec2 p;varying vec4 vc;uniform vec2 o;uniform float s;void main(){p=position.xy;vc=c;float e=c.a<0.?1.:1.;vec2 d=vec2(sin(a.w),cos(a.w));vec2 q=position.xy*(c.a>1.5?vec2(4.2,13.):c.a>.5?vec2(a.z*.55+3.,7.):vec2(a.z));vec2 w=a.xy+vec2(d.y,-d.x)*q.x+d*(c.a>1.5?q.y+12.:c.a>.5?q.y+5.:q.y);vec2 u=(w-o)*s*2.;gl_Position=vec4(u.x,u.y,0.,1.);}",fragmentShader:"varying vec2 p;varying vec4 vc;void main(){float f;if(vc.a>1.5){float y=p.y*.5+.5;f=exp(-pow(p.x/(.22+.75*y),2.)*2.2)*smoothstep(0.,.12,y)*pow(1.-y,1.3)*1.6;}else if(vc.a>.5){float y=p.y*.5+.5;f=smoothstep(1.,.6,abs(p.x))*exp(-y*4.2)*(1.-y);}else{float r=dot(p,p);f=pow(max(1.-r,0.),2.)/(1.+r*5.);}gl_FragColor=vec4(vc.rgb*f,1.);}",uniforms:{o:{value:new zt},s:{value:1/this.size}}});this.m=e;let n=new ee(t,e);n.frustumCulled=!1,this.scene.add(n),te.tLocal.value=this.rt.texture}render(t,e,n,i){e=Math.round(e/.5)*.5,n=Math.round(n/.5)*.5,this.n=0,i((c,a,l,h,f,u,d,m)=>{if(this.n>=this.N)return;let x=this.n++*4;this.a.array[x]=c,this.a.array[x+1]=a,this.a.array[x+2]=l,this.a.array[x+3]=h,this.c.array[x]=f,this.c.array[x+1]=u,this.c.array[x+2]=d,this.c.array[x+3]=m}),this.g.instanceCount=this.n,this.a.needsUpdate=this.c.needsUpdate=!0,this.m.uniforms.o.value.set(e,n),te.uLocal.value.set(e,n,1/this.size,0);let o=t.getRenderTarget();t.setRenderTarget(this.rt),t.setClearColor(0,1),t.clear(),t.render(this.scene,this.cam),t.setRenderTarget(o)}};var r0={day:{sun:[.9,.335,.27],sunCol:[1,.775,.54],sunI:11.5,env:3,haze:[.62,.6,.62],hazeSun:[1.35,.74,.33],fog:[16e-5,230,.9,1e-5],bounce:[1.25,1.25,1.32],glow:[0,0,0],exposure:1,wet:0,skyGain:1,u:.60718},night:{sun:[-.3,.8,.5],sunCol:[.4,.5,.8],sunI:0,env:.085,haze:[.034,.036,.052],hazeSun:[0,0,0],fog:[45e-5,150,.9,1e-5],bounce:[.05,.042,.038],glow:[.42,.27,.13],exposure:1.28,wet:1,skyGain:.032,u:.59}};async function a0(s,t){let e={};for(let r of["day","night"]){let o=r0[r],c=new Uint16Array(await Vn(`assets/env_${r}.bin`)),a=256,l=128,h=new G(...o.sun).normalize(),f=Math.atan2(h.z,h.x)/(2*Math.PI)+.5,u=r==="day"?o.u-f:0,d=new Uint16Array(a*l*4),m=Qr.fromHalfFloat,x=Qr.toHalfFloat;for(let v=0;v<l;v++)for(let _=0;_<a;_++){let M=(((_+Math.round(u*a))%a+a)%a+v*a)*3,S=(_+(l-1-v)*a)*4,b=1-v/l*2,y=[m(c[M]),m(c[M+1]),m(c[M+2])];for(let T=0;T<3;T++){let D=Math.min(y[T],30);r==="night"?D=D*[.55,.62,.95][T]*.55+Math.exp(-Math.abs(b)*7)*[3.4,2.1,1.15][T]*(.55+.45*Math.sin(_*.4)*Math.sin(_*.13+2)):b<-.02&&(D=[.55,.46,.38][T]*.9),d[S+T]=x(D)}d[S+3]=x(1)}let p=new ei(d,a,l,sn,tn);p.mapping=lr,p.minFilter=p.magFilter=Ce,p.needsUpdate=!0;let g=new aa(s);e[r]={env:g.fromEquirectangular(p).texture,sky:t["sky_"+r],shift:u,...o,sunV:h},g.dispose(),p.dispose()}let n=new dn({side:vn,depthWrite:!1,depthTest:!0,uniforms:{...te,tSky:{value:null},uShift:{value:0},uGain:{value:1}},vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}",fragmentShader:"varying vec3 d;uniform sampler2D tSky;uniform float uShift,uGain;"+qf+`void main(){vec3 r=normalize(d);float el=asin(clamp(r.y,-1.,1.));el-=mix(mix(.22,.075,uNight),0.,smoothstep(0.,1.3,el));float v=.5-el/3.14159265;float u=atan(r.z,r.x)/6.2831853+.5+uShift;vec2 uv=vec2(u,1.-v/.54);uv.y=max(uv.y,.004);vec2 gx=dFdx(uv),gy=dFdy(uv);if(abs(gx.x)>.5)gx.x-=sign(gx.x);if(abs(gy.x)>.5)gy.x-=sign(gy.x);vec3 e=textureGrad(tSky,uv,gx,gy).rgb;e*=e;vec3 c=e/(1.004-e)*uGain;
    if(uNight<.5){float l=dot(c,vec3(.3,.5,.2));c=max(mix(vec3(l),c,1.55),0.)*vec3(.94,1.,1.08);c*=mix(.72,1.12,smoothstep(.25,1.1,l));}
    if(uNight>.5){c*=vec3(.75,.80,1.15);c+=vec3(.085,.052,.034)*exp(-max(r.y,0.)*5.5)*(.7+.6*fbm(r.xz*3.+uTime*.01));c+=vec3(.03,.02,.026)*exp(-max(r.y,0.)*1.6)*(.5+fbm(r.xz/max(r.y+.25,.1)*1.3+uTime*.006));}
    else{float m=max(dot(r,uSun),0.);c+=uSunCol*(smoothstep(.99962,.99978,m)*60.+pow(m,900.)*1.6);}
    float hz=exp(-max(r.y,0.)*mix(8.,13.,uNight));float m2=max(dot(r,uSun),0.);c=mix(c,uHaze+uHazeSun*(pow(m2,5.)*.45+pow(m2,40.)*.9),hz*.92);gl_FragColor=vec4(c,1.);}`}),i=new ee(new ni(1,48,32),n);return i.frustumCulled=!1,i.renderOrder=10,e.dome=i,e.apply=(r,o,c,a)=>{let l=e[r];return te.uNight.value=r==="night"?1:0,te.uWet.value=l.wet,te.uSun.value.copy(l.sunV),te.uSunCol.value.setRGB(...l.sunCol),te.uHaze.value.setRGB(...l.haze),te.uHazeSun.value.setRGB(...l.hazeSun),te.uFog.value.set(...l.fog),te.uBounce.value.setRGB(...l.bounce),te.uGlow.value.setRGB(...l.glow),n.uniforms.tSky.value=l.sky,n.uniforms.uShift.value=l.shift,n.uniforms.uGain.value=l.skyGain,o.environment=l.env,o.environmentIntensity=l.env_??r0[r].env,c.forEach(h=>{h.color.setRGB(...l.sunCol),h.intensity=l.sunI,h.castShadow=l.sunI>0}),l},e}var nh=class{constructor(t,e,n){this.sizes=e,this.lights=e.map((i,r)=>{let o=new sr(16777215,1);o.castShadow=!0,o.shadow.mapSize.set(n,n);let c=o.shadow.camera;return c.left=c.bottom=-i,c.right=c.top=i,c.near=1,c.far=2600,c.updateProjectionMatrix(),o.shadow.bias=[-6e-5,-16e-5,-5e-4][r],o.shadow.normalBias=[.012,.05,.22][r],o.shadow.radius=[2.4,1.5,1.1][r],o.shadow.autoUpdate=!1,t.add(o,o.target),o}),this.f=0,this.last=e.map(()=>new G(1e9))}update(t,e,n,i){let r=n.clone(),o=new G(0,1,0).cross(r).normalize(),c=r.clone().cross(o);this.f++,this.lights.forEach((a,l)=>{let h=this.sizes[l];if(!(i||l===0||(l===1?this.f%2===0:this.f%9===0)))return;let u=t.clone().addScaledVector(e,h*[.55,.62,.6][l]),d=2*h/a.shadow.mapSize.x,m=Math.round(u.dot(o)/d)*d,x=Math.round(u.dot(c)/d)*d,p=u.dot(r),g=o.clone().multiplyScalar(m).addScaledVector(c,x).addScaledVector(r,p);!i&&l===2&&g.distanceTo(this.last[l])<6||(this.last[l].copy(g),a.target.position.copy(g),a.position.copy(g).addScaledVector(r,1500),a.updateMatrixWorld(),a.target.updateMatrixWorld(),a.shadow.needsUpdate=!0)})}};var rM="varying vec2 uv_;void main(){uv_=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",fr=(s,t,e={})=>new dn({vertexShader:rM,fragmentShader:"varying vec2 uv_;"+s,uniforms:t,depthTest:!1,depthWrite:!1,defines:e}),ih=class{constructor(t,e){this.r=t,this.q=e,this.scene=new us,this.cam=new wi(-1,1,1,-1,0,1);let n=new re;n.setAttribute("position",new Vt([-1,-1,0,3,-1,0,-1,3,0],3)),this.quad=new ee(n),this.quad.frustumCulled=!1,this.scene.add(this.quad);let i=c=>({value:c}),r={type:tn,depthBuffer:!1};this.main=new He(4,4,{type:tn,samples:e.msaa}),this.main.depthTexture=new bi(4,4,$n),this.ao=new He(4,4,{depthBuffer:!1}),this.ao2=this.ao.clone(),this.ray=new He(4,4,r),this.mips=[...Array(6)].map(()=>new He(4,4,r)),this.ups=[...Array(5)].map(()=>new He(4,4,r)),this.ldr=new He(4,4,{depthBuffer:!1});let o="uniform vec2 uC;float lz(float d){return uC.x*uC.y/(uC.y-d*(uC.y-uC.x));}";this.uC=i(new zt),this.mAO=fr(o+`uniform sampler2D tD;uniform vec2 uP,uR;float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}vec3 pos(vec2 u){float z=lz(texture2D(tD,u).r);return vec3((u*2.-1.)/uP*z,-z);}
      void main(){vec3 p=pos(uv_);if(-p.z>220.){gl_FragColor=vec4(1.);return;}vec3 a=pos(uv_+vec2(uR.x,0.))-p,b=p-pos(uv_-vec2(uR.x,0.)),c=pos(uv_+vec2(0.,uR.y))-p,d=p-pos(uv_-vec2(0.,uR.y));vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d));float rad=mix(.7,3.2,smoothstep(4.,60.,-p.z));vec2 sr=clamp(rad*uP/-p.z*.5,vec2(0.),vec2(.12));float ph=ign(gl_FragCoord.xy)*6.2832,o=0.;for(int i=0;i<12;i++){float t=(float(i)+.5)/12.,an=float(i)*2.39996+ph;vec3 s=pos(uv_+vec2(cos(an),sin(an))*sqrt(t)*sr)-p;float l=length(s)+1e-4;o+=max(dot(s/l,n)-.08-.0012*-p.z,0.)*max(1.-l/rad*.8,0.);}gl_FragColor=vec4(vec3(clamp(1.-o/12.*3.4,0.,1.)),1.);}`,{tD:i(null),uC:this.uC,uP:i(new zt),uR:i(new zt)}),this.mBl=fr(o+"uniform sampler2D tA,tD;uniform vec2 uR;void main(){float z=lz(texture2D(tD,uv_).r),s=0.,w=0.;for(int i=-2;i<=1;i++)for(int j=-2;j<=1;j++){vec2 u=uv_+(vec2(i,j)+.5)*uR;float q=lz(texture2D(tD,u).r),k=max(0.,1.-abs(q-z)/(.06*z+.05));s+=texture2D(tA,u).r*k;w+=k;}gl_FragColor=vec4(vec3(w>0.?s/w:1.),1.);}",{tA:i(null),tD:i(null),uC:this.uC,uR:i(new zt)}),this.mRay=fr("uniform sampler2D tC,tD;uniform vec3 uS;void main(){vec2 d=(uS.xy-uv_)/22.;vec2 u=uv_+d*fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))));vec3 a=vec3(0.);float w=1.;for(int i=0;i<22;i++){if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.){float s=step(.99999,texture2D(tD,u).r);a+=min(texture2D(tC,u).rgb,vec3(5.))*s*w;}w*=.94;u+=d;}gl_FragColor=vec4(a/22.*uS.z,1.);}",{tC:i(null),tD:i(null),uS:i(new G)}),this.mDn=fr("uniform sampler2D tC;uniform vec2 uR;uniform float uF;vec3 s(vec2 o){vec3 c=min(texture2D(tC,uv_+o*uR).rgb,vec3(40.));return uF>.5?c/(1.+max(c.r,max(c.g,c.b))*.35):c;}void main(){vec3 c=s(vec2(0.))*.25+(s(vec2(-1.,-1.))+s(vec2(1.,-1.))+s(vec2(-1.,1.))+s(vec2(1.,1.)))*.125+(s(vec2(-2.,0.))+s(vec2(2.,0.))+s(vec2(0.,2.))+s(vec2(0.,-2.)))*.0625;gl_FragColor=vec4(max(c,0.),1.);}",{tC:i(null),uR:i(new zt),uF:i(0)}),this.mUp=fr("uniform sampler2D tC,tB;uniform vec2 uR;uniform float uK;void main(){vec3 c=vec3(0.);for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)c+=texture2D(tC,uv_+vec2(i,j)*uR).rgb*(i==0?2.:1.)*(j==0?2.:1.);gl_FragColor=vec4(texture2D(tB,uv_).rgb+c/16.*uK,1.);}",{tC:i(null),tB:i(null),uR:i(new zt),uK:i(1)}),this.mFin=fr(o+`uniform sampler2D tC,tB,tA,tY,tD;uniform sampler2D tM;uniform float uE,uT,uN,uV,uSp,uFade;uniform vec2 uR;
      vec3 agx(vec3 c){const mat3 a=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104);c=a*max(c,1e-6);c=clamp((log2(c)+12.47393)/16.5,0.,1.);vec3 x2=c*c,x4=x2*x2;return 15.5*x4*x2-40.14*x4*c+31.96*x4-6.868*x2*c+.4298*x2+.1191*c-.00232;}
      vec3 agxE(vec3 c){const mat3 m=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116);return m*c;}
      float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
      void main(){vec2 u=uv_;vec2 c0=u-.5;vec3 c;float av=0.;for(int i=0;i<5;i++)for(int j=0;j<4;j++){av+=log(dot(texture2D(tM,vec2((float(i)+.5)/5.,(float(j)+.4)/5.4)).rgb,vec3(.25,.6,.15))+.004);}av=exp(av/20.);float E=uE*clamp(pow(mix(.42,.085,uN)/av,.55),.62,mix(2.1,1.35,uN));if(uSp>.01){vec2 d=c0*dot(c0,c0)*.05*uSp;c=vec3(0.);float j=h(gl_FragCoord.xy+uT);for(int i=0;i<5;i++)c+=texture2D(tC,u-d*(float(i)+j)/5.).rgb;c/=5.;}else c=texture2D(tC,u).rgb;float z=lz(texture2D(tD,u).r);float ao=mix(texture2D(tA,u).r,1.,smoothstep(120.,220.,z));float lu=dot(c,vec3(.25,.6,.15));c*=mix(ao,1.,smoothstep(.6,2.2,lu*E)*.8);
      {vec2 q=uR*5.;c+=(texture2D(tY,u).rgb*2.+texture2D(tY,u+q*vec2(1.,.4)).rgb+texture2D(tY,u+q*vec2(-1.,-.4)).rgb+texture2D(tY,u+q*vec2(-.4,1.)).rgb+texture2D(tY,u+q*vec2(.4,-1.)).rgb+texture2D(tY,u+q*vec2(1.7,-1.5)).rgb+texture2D(tY,u+q*vec2(-1.7,1.5)).rgb)/8.;}vec3 b=texture2D(tB,u).rgb;c=mix(c,b,mix(.028,.075,uN))+b*mix(.008,.045,uN);c*=E*(1.-dot(c0,c0)*.38*uV);c=agx(c);
      float l=dot(c,vec3(.2126,.7152,.0722));vec3 sh=mix(vec3(.985,1.,1.035),vec3(.97,1.,1.06),uN),hi=mix(vec3(1.035,1.0,.955),vec3(1.02,1.,.98),uN);c*=mix(sh,hi,smoothstep(.15,.75,l));c=pow(max(c,0.),vec3(mix(1.34,1.28,uN)));l=dot(c,vec3(.2126,.7152,.0722));c=max(mix(vec3(l),c,mix(1.36,1.34,uN)),0.);c=agxE(c);c+=(h(gl_FragCoord.xy+fract(uT)*91.)-.5)*.018;gl_FragColor=vec4(clamp(c,0.,1.)*uFade,1.);}`,{tC:i(null),tM:i(null),tB:i(null),tA:i(null),tY:i(null),tD:i(null),uC:this.uC,uE:i(1),uT:i(0),uN:te.uNight,uV:i(1),uSp:i(0),uFade:i(1),uR:i(new zt)}),this.mFx=fr("uniform sampler2D tC;uniform vec2 uR;float L(vec3 c){return dot(c,vec3(.299,.587,.114));}void main(){vec3 m=texture2D(tC,uv_).rgb;float M=L(m),a=L(texture2D(tC,uv_+vec2(-1.,-1.)*uR).rgb),b=L(texture2D(tC,uv_+vec2(1.,-1.)*uR).rgb),c=L(texture2D(tC,uv_+vec2(-1.,1.)*uR).rgb),d=L(texture2D(tC,uv_+vec2(1.,1.)*uR).rgb);float mn=min(M,min(min(a,b),min(c,d))),mx=max(M,max(max(a,b),max(c,d)));if(mx-mn<max(.04,mx*.13)){vec3 n=(texture2D(tC,uv_+vec2(uR.x,0.)).rgb+texture2D(tC,uv_-vec2(uR.x,0.)).rgb+texture2D(tC,uv_+vec2(0.,uR.y)).rgb+texture2D(tC,uv_-vec2(0.,uR.y)).rgb)*.25;gl_FragColor=vec4(clamp(m+(m-n)*.28,0.,1.),1.);return;}vec2 g=vec2(-((a+b)-(c+d)),(a+c)-(b+d));float r=max((a+b+c+d)*.03125,.0078);float q=1./(min(abs(g.x),abs(g.y))+r);g=clamp(g*q,-8.,8.)*uR;vec3 A=.5*(texture2D(tC,uv_-g*.1667).rgb+texture2D(tC,uv_+g*.1667).rgb),B=A*.5+.25*(texture2D(tC,uv_-g*.5).rgb+texture2D(tC,uv_+g*.5).rgb);float l=L(B);gl_FragColor=vec4(l<mn||l>mx?A:B,1.);}",{tC:i(null),uR:i(new zt)})}size(t,e){this.w=t,this.h=e,this.main.setSize(t,e);let n=this.q.ao?.5:.25;this.ao.setSize(t*n|0,e*n|0),this.ao2.setSize(t*n|0,e*n|0),this.ray.setSize(t>>2,e>>2),this.mips.forEach((i,r)=>i.setSize(Math.max(2,t>>r+1),Math.max(2,e>>r+1))),this.ups.forEach((i,r)=>i.setSize(Math.max(2,t>>r+1),Math.max(2,e>>r+1))),this.ldr.setSize(t,e)}pass(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.scene,this.cam)}run(t,e){let n=this.main.depthTexture,i=this.main.texture,r=d=>d.uniforms;this.uC.value.set(t.near,t.far),this.q.ao?(r(this.mAO).tD.value=n,r(this.mAO).uP.value.set(t.projectionMatrix.elements[0],t.projectionMatrix.elements[5]),r(this.mAO).uR.value.set(1/this.w,1/this.h),this.pass(this.mAO,this.ao),r(this.mBl).tA.value=this.ao.texture,r(this.mBl).tD.value=n,r(this.mBl).uR.value.set(1/this.ao.width,1/this.ao.height),this.pass(this.mBl,this.ao2)):this.white||(this.white=1,this.r.setRenderTarget(this.ao2),this.r.setClearColor(16777215,1),this.r.clear());let o=te.uSun.value.clone().multiplyScalar(1e3).add(t.position).project(t),c=new G;t.getWorldDirection(c);let a=te.uNight.value?0:Math.max(0,c.dot(te.uSun.value)-.15)*.62;r(this.mRay).uS.value.set(o.x*.5+.5,o.y*.5+.5,a),r(this.mRay).tC.value=i,r(this.mRay).tD.value=n,this.pass(this.mRay,this.ray);let l=i,h=this.w,f=this.h;this.mips.forEach((d,m)=>{r(this.mDn).tC.value=l,r(this.mDn).uR.value.set(1/h,1/f),r(this.mDn).uF.value=m?0:1,this.pass(this.mDn,d),l=d.texture,h=d.width,f=d.height});for(let d=4;d>=0;d--){let m=d===4?this.mips[5]:this.ups[d+1];r(this.mUp).tC.value=m.texture,r(this.mUp).tB.value=this.mips[d].texture,r(this.mUp).uR.value.set(1/m.width,1/m.height),r(this.mUp).uK.value=1,this.pass(this.mUp,this.ups[d])}let u=r(this.mFin);u.tC.value=i,u.tM.value=this.mips[5].texture,u.tB.value=this.ups[0].texture,u.tA.value=this.ao2.texture,u.tY.value=this.ray.texture,u.tD.value=n,u.uE.value=e.exposure,u.uT.value=e.t%100,u.uSp.value=e.speed,u.uFade.value=e.fade,u.uR.value.set(1/this.w,1/this.h),this.pass(this.mFin,this.ldr),r(this.mFx).tC.value=this.ldr.texture,r(this.mFx).uR.value.set(1/this.w,1/this.h),this.pass(this.mFx,null)}},sh=class{constructor(t){this.rt=new He(4,4,{type:tn,generateMipmaps:!0,minFilter:ln}),this.cam=new je,this.q=t,te.tRefl.value=this.rt.texture}size(t,e){this.rt.setSize(Math.max(8,t*this.q.mirror|0),Math.max(8,e*this.q.mirror|0)),te.uRefl.value.set(te.uRefl.value.x,1/t,1/e,0)}render(t,e,n,i){let r=n.matrixWorld.elements,o=this.cam,c=new G(-r[0],r[1],-r[2]),a=new G(r[4],-r[5],r[6]),l=new G(r[8],-r[9],r[10]);o.matrixAutoUpdate=!1,o.matrix.makeBasis(c,a,l).setPosition(r[12],2*i-r[13],r[14]),o.matrixWorld.copy(o.matrix),o.matrixWorldInverse.copy(o.matrix).invert(),o.matrixWorldAutoUpdate=!1,o.projectionMatrix.copy(n.projectionMatrix),o.projectionMatrixInverse.copy(n.projectionMatrixInverse),o.layers.set(0),o.near=n.near,o.far=n.far;let h=te.tRefl.value;te.tRefl.value=null,t.setRenderTarget(this.rt),t.setClearColor(0,1),t.clear(),t.render(e,o),te.tRefl.value=h}};var Tn=G;function wn(s,t,e,n,i=!1,r=!0){let o=[],c=[],a=[],l=[],h=[],f=(g,v,_,M,S=0)=>(o.push(...g),c.push(v[0]*127,v[1]*127,v[2]*127,0),a.push(_,M,.2,n),l.push(t+S*16,e,0,0),o.length/3-1),u=s[0].length,d=s.map(g=>{let v=[0];for(let _=0;_<u;_++)v.push(v[_]+Math.hypot(g[(_+1)%u][0]-g[_][0],g[(_+1)%u][2]-g[_][2]));return v}),m=(g,v)=>{let _=new Tn(...s[g][v]),M=new Tn(...s[g][(v+1)%u]),S=new Tn(...s[g+1][v]),b=new Tn(...s[g+1][(v+1)%u]),y=M.clone().add(b).sub(_).sub(S),T=S.clone().add(b).sub(_).sub(M);return y.cross(T).normalize()},x=d[0];for(let g=0;g<s.length-1;g++)for(let v=0;v<u;v++){let _=(v+1)%u,M=m(g,v),S=M;i&&(M=m(g,(v+u-1)%u).add(M).normalize(),S=m(g,v).add(m(g,_)).normalize());let b=i?x[u]:Math.max(.5,x[v+1]-x[v]),y=i?x[v]:0,T=i?x[v+1]:b;if(Math.hypot(s[g][_][0]-s[g][v][0],s[g][_][2]-s[g][v][2])+Math.hypot(s[g+1][_][0]-s[g+1][v][0],s[g+1][_][2]-s[g+1][v][2])<.02)continue;let D=[f(s[g][v],M.toArray(),y,b),f(s[g][_],S.toArray(),T,b),f(s[g+1][_],S.toArray(),T,b),f(s[g+1][v],M.toArray(),y,b)];h.push(D[0],D[1],D[2],D[0],D[2],D[3])}if(r){let g=s[s.length-1],v=g.reduce((S,b)=>[S[0]+b[0]/u,S[1]+b[1]/u,S[2]+b[2]/u],[0,0,0]),_=f(v,[0,1,0],0,1,1),M=g.map(S=>f(S,[0,1,0],S[0],S[2],1));for(let S=0;S<u;S++)h.push(_,M[S],M[(S+1)%u])}let p=new re;return p.setAttribute("position",new Vt(o,3)),p.setAttribute("normal",new Zt(new Int8Array(c),4,!0)),p.setAttribute("aWall",new Vt(a,4)),p.setAttribute("aSt",new Zt(new Uint8Array(l),4)),p.setIndex(h),p}var aM=(s,t,e)=>[...Array(s)].map((n,i)=>{let r=-i/s*Math.PI*2,[o,c=0]=[].concat(t(i/s*Math.PI*2));return[Math.cos(r+c)*o,typeof e=="function"?e(i/s*Math.PI*2):e,Math.sin(r+c)*o]}),Fe=(s,t,e,n=0,i=0)=>{let r=i?[[s,-t+i],[s,t-i],[s-i,t-i],[s-i,t],[-s+i,t],[-s+i,t-i],[-s,t-i],[-s,-t+i],[-s+i,-t+i],[-s+i,-t],[s-i,-t],[s-i,-t+i]]:[[s,-t],[s,t],[-s,t],[-s,-t]],o=Math.cos(n),c=Math.sin(n);return r.reverse().map(([a,l])=>[a*o-l*c,e,a*c+l*o])};function o0(s,t,e,n){let i=w=>{let C=t.marks[w];return C?[C[0],-C[1]]:null},r=(w,C,N,R,A=0,P=0)=>{let F=new ee(w,C);return F.position.set(N,A,R),F.rotation.y=P,F.castShadow=F.receiveShadow=!0,s.add(F),F},o=(w,C,N,R,A=0)=>{let P=new Yt({color:w,roughness:C,metalness:N});return Ot(P,F=>{F.fragmentShader=F.fragmentShader.replace("#include <emissivemap_fragment>",R?`totalEmissiveRadiance+=uNight*vec3(${R.join()})*${A.toFixed(2)}*(.8+.2*sin(gWP.y*.6+uTime*.4));`:"")},"lm"+w+(R||""))},c=o(11775654,.7,0,[.55,.3,.62],.35),a=o(9212310,.4,.8),l=o(14210768,.5,.1,[1,.8,.55],.35),h=o(13223874,.5,.2,[.9,.85,.7],.5),f;if(f=i(2)){let R=[],A=P=>P/72*590;for(let P=0;P<=72;P++){let F=A(P)/632,B=F*2.09,V=46*Math.pow(.545,F*1.05);R.push(aM(96,X=>{let K=Math.cos(3*X),W=Math.exp(-Math.pow(Math.atan2(Math.sin(X-.25),Math.cos(X-.25))/.075,2));return[V*(1+.1*K-.1*W),-B]},P===72?X=>592+40*(.5+.5*Math.cos(X-1.1)):A(P)))}r(wn(R,3,200,632,!0,!1),e,...f),r(new Xt(17,22,560,32),a,f[0],f[1],280)}if(f=i(3)){let C=(A,P)=>{let F=[],B=[[41,0],[0,41],[-41,0],[0,-41]],V=Math.min(A,41-.01);return[[41,0],[41-V,V],[-(41-V),V],[-41,0],[-(41-V),-V],[41-V,-V]].reverse().map(([K,W])=>[K,P,W])},N=A=>A<40?41:41-33.5*Math.pow((A-40)/452,.92),R=[];for(let A=0;A<=432;A+=24)R.push(C(N(A),A));r(wn(R,3,41,492),e,...f,0,.82);for(let A of[1,-1]){let P=[],F=B=>25-(B-432)*.1;for(let B=432;B<=474;B+=14){let V=N(B),X=16+(B-432)*.17;P.push([[41,-V*.2],[41,V*.2],[X+6,V],[X,V],[X,-V],[X+6,-V]].map(([K,W])=>[K*A,B,W*A]).reverse())}r(wn(P,3,41,492),e,...f,0,.82)}r(wn([C(N(474),474),C(N(492),492)],3,41,492),e,...f,0,.82)}if(f=i(4)){let w=0,C=27,N=[],R=[62,52,46,40,35,30,25,20,16,12,9,7,5];R.forEach((P,F)=>{N.push(wn([Fe(C,C,w,0,4.5),Fe(C,C,w+P*.86,0,4.5),Fe(C+1.1,C+1.1,w+P,0,4.7)],3,66,421)),w+=P,C-=F<8?1.15:2.3}),N.push(wn([Fe(4,4,w),Fe(1.4,1.4,w+22),Fe(.3,.3,420.5)],3,66,421)),r(Ne(N),e,...f,0,.25);let A=[];w=0,C=27,R.forEach((P,F)=>{for(let B=0;B<4;B++)for(let V of[-.55,-.2,.2,.55]){let X=new qe(.5,P,1);X.translate(V*C,w+P/2,C+.4),X.rotateY(B*Math.PI/2),A.push(X)}w+=P,C-=F<8?1.15:2.3}),r(Ne(A),o(11120048,.35,.7,[1,.78,.45],.35),...f,0,.25)}if(f=i(1)){let w=Ot(new Yt({roughness:.25,metalness:.35}),A=>{A.vertexShader=A.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position;`),A.fragmentShader=A.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
varying vec3 vO;`).replace("#include <map_fragment>","vec3 o=normalize(vO);float R=length(vO);vec2 g=vec2(atan(o.z,o.x)*R/2.1,asin(o.y)*R/2.1);g.x*=max(cos(asin(o.y)),.2);vec2 q=vec2(g.x+g.y*.5,g.y);vec2 f=abs(fract(q)-.5);float ln=smoothstep(.47-fwidth(q.x),.49,max(f.x,f.y));float band=smoothstep(.10,.08,abs(o.y));vec3 pk=mix(vec3(.52,.10,.17),vec3(.30,.08,.16),h21(floor(q)));diffuseColor.rgb=mix(mix(pk,vec3(.75,.72,.72),ln*.8),vec3(.05,.07,.09),band);totalEmissiveRadiance+=uNight*(mix(vec3(1.,.10,.42),vec3(.42,.16,1.),.5+.5*sin(uTime*.25+o.y*2.))*(.30+.9*step(.72,h21(floor(q)+floor(uTime*.7)))+ln*.9)+band*vec3(1.,.8,.5));")},"pearl"),C=(A,P,F)=>r(new ni(A,64,40),F,...f,P);C(25,93,w),C(22.5,272,w),C(7.5,341,w);let N=[],R=[];for(let A=0;A<3;A++){let P=A*2.0944+.4,F=new Xt(4.5,4.5,286,24);F.translate(Math.cos(P)*9,143,Math.sin(P)*9),N.push(F);let B=new Xt(3.5,3.5,104,18);B.translate(0,0,0);let V=new Tn(-Math.cos(P)*36,88,-Math.sin(P)*36),X=new he().setFromUnitVectors(new Tn(0,1,0),V.clone().normalize());B.applyQuaternion(X),B.translate(Math.cos(P)*32,45,Math.sin(P)*32),N.push(B);let K=new ni(6,24,16);K.translate(Math.cos(P)*50,5,Math.sin(P)*50),R.push(K)}for(let A of[140,164,188,212,236]){let P=new ni(6,24,16);P.translate(0,A,0),R.push(P)}N.push(new Xt(33,36,9,48).translate(0,4.5,0)),r(Ne(N),c,...f),r(Ne(R),o(9056069,.3,.3,[1,.2,.5],.8),...f),r(Ne([new Xt(3.6,4.2,44,18).translate(0,314,0),new Xt(1.4,2.4,60,12).translate(0,378,0),new Xt(.5,1.1,62,8).translate(0,437,0)]),c,...f)}if(f=i(5)){let w=[wn([Fe(8.5,8.5,0),Fe(8.5,8.5,52)],5,90,60),wn([Fe(7,7,52),Fe(7,7,66)],5,90,66),wn([Fe(5,5,66),Fe(5,5,73)],5,90,73),wn([Fe(3.2,3.2,73),Fe(2.6,2.6,78)],5,90,79)],C=-.12;r(Ne(w),e,f[0]+6,f[1],0,C);let N=document.createElement("canvas");N.width=N.height=256;let R=N.getContext("2d");R.fillStyle="#efe6cf",R.beginPath(),R.arc(128,128,126,0,7),R.fill(),R.strokeStyle=R.fillStyle="#1c1712",R.lineWidth=7,R.beginPath(),R.arc(128,128,120,0,7),R.stroke();for(let X=0;X<12;X++)R.save(),R.translate(128,128),R.rotate(X*Math.PI/6),R.fillRect(-4,-108,8,24),R.restore();let A=new Date,P=(A.getUTCHours()+8)%12,F=A.getUTCMinutes();for(let[X,K,W]of[[(P+F/60)*Math.PI/6,62,12],[F*Math.PI/30,96,8]])R.save(),R.translate(128,128),R.rotate(X),R.fillRect(-W/2,-K,W,K+14),R.restore();let B=new Mi(N);B.colorSpace=Me;let V=Ot(new Yt({map:B,roughness:.5,emissive:16769704,emissiveMap:B,emissiveIntensity:0}),X=>{X.fragmentShader=X.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.85,.55)*uNight*1.6;")},"clock");for(let X=0;X<4;X++){let K=C+X*Math.PI/2,W=r(new ja(2.9,40),V,f[0]+6+Math.sin(K)*7.06,f[1]+Math.cos(K)*7.06,59.5,K)}}if(n[6]){let w=n[6].P,C=w.reduce((B,V)=>V[0]>B[0]?V:B),N=w.filter(B=>B[0]>C[0]-16),R=N.reduce((B,V)=>B+V[0],0)/N.length-5,A=N.reduce((B,V)=>B+V[1],0)/N.length,P=n[6].H;r(wn([Fe(9,9,0),Fe(9,9,P+14)],5,120,P+14),e,R,-A,0,-.3);let F=new Si(12.2,19,4,1);F.rotateY(Math.PI/4),r(F,o(4161384,.55,.25,[.35,1,.65],.55),R,-A,P+14+9.5,-.3),r(new Xt(.1,.7,7,8),a,R,-A,P+14+21)}(f=i(8))&&(r(wn([Fe(9,9,0),Fe(9,9,34)],5,77,34),e,...f,0,.3),r(wn([Fe(6,6,34),Fe(5.5,5.5,52)],5,77,52),e,...f,0,.3),r(new Xt(.25,3.6,54,12),o(13081148,.3,.9,[1,.7,.25],.7),f[0],f[1],79));let u=w=>{let C=0,N=0;w.forEach((J,rt)=>{let ut=w[(rt+1)%w.length],tt=Math.hypot(ut[0]-J[0],ut[1]-J[1]);tt>N&&(N=tt,C=rt)});let R=w[C],A=w[(C+1)%w.length],P=[(A[0]-R[0])/N,(A[1]-R[1])/N],F=w.map(J=>(J[0]-R[0])*P[0]+(J[1]-R[1])*P[1]),B=w.map(J=>-(J[0]-R[0])*P[1]+(J[1]-R[1])*P[0]),V=Math.min(...F),X=Math.max(...F),K=Math.min(...B),W=Math.max(...B);return{at:(J,rt)=>{let ut=V+(X-V)*J,tt=K+(W-K)*rt;return[R[0]+P[0]*ut-P[1]*tt,-(R[1]+P[1]*ut+P[0]*tt)]},W:X-V,D:W-K,ry:Math.atan2(P[1],P[0])}},d=(w,C,N=1)=>{let R=w.reduce((A,P)=>[A[0]+P[0]/w.length,A[1]+P[1]/w.length],[0,0]);return w.map(A=>[R[0]+(A[0]-R[0])*N,C,-(R[1]+(A[1]-R[1])*N)])},m=(w,C,N,R,A,P=N)=>wn([d(w,C),d(w,N)],R,A,P),x=(w,C,N,R,A,P,F,B,V,X,K=1)=>r(wn([Fe(N,R,A),Fe(N*K,R*K,P)],B,V,X),e,w,C,0,F),p=(w,C,N,R,A,P,F,B)=>r(new qe(R,A,P),B,w,C,N??0,F),g=(w,C=.7,N=0)=>o(w,C,N),v=(w,C,N,R,A,P,F,B)=>r(new qe(A,R-N,P),B,w,C,(N+R)/2,F),_=g(13221282),M=g(12169892),S=g(5078892,.6,.2),b=g(3816770,.75),y=o(15000284,.55,0,[1,.9,.7],.3),T=o(13212216,.3,.85,[1,.72,.25],.55),D=(()=>{let w=new Pe({color:2373180,roughness:.08,metalness:.1});return Ot(w,C=>{C.fragmentShader=C.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=vec3(1.,.82,.55)*uNight*.5*step(.5,h21(floor(vec2(gWP.x+gWP.z,gWP.y)*.35)));")},"lmglass")})(),E;if(E=n[10]){let w=u(E.P),C=E.H,N=null;for(let[F,B]of[[.5,0],[.5,1],[0,.5],[1,.5]]){let V=w.at(F,B);(!N||V[0]>N[0])&&(N=V)}let R=w.at(.5,.5),A=N[0]+(R[0]-N[0])*.26,P=N[1]+(R[1]-N[1])*.26;x(A,P,13,13,C-1,C+7,w.ry,5,60,C+7),r(new Xt(9.6,10.2,8,40),_,A,P,C+10.5);for(let F=0;F<16;F++){let B=F/16*6.283;r(new Xt(.55,.6,7.4,10),_,A+Math.cos(B)*10.6,P+Math.sin(B)*10.6,C+10.6)}r(new Xt(11.6,11.6,.9,40),_,A,P,C+14.7),r(new ni(9.7,40,20,0,6.3,0,1.571).scale(1,1.02,1),g(9210496,.65),A,P,C+15),r(new Xt(1.3,1.6,3.4,12),_,A,P,C+26),r(new Si(1.7,2.4,12),_,A,P,C+28.8),r(new Xt(.08,.1,9,6),a,A,P,C+34)}if(E=n[11]){let w=u(E.P),C=w.at(.5,.5),N=w.W/2,R=w.D/2;for(let[A,P,F,B]of[[1,1,0,12],[.8,.84,12,52],[.6,.7,52,62],[.46,.56,62,71],[.32,.42,71,78],[.18,.28,78,84]])x(C[0],C[1],N*A,R*P,F,B,w.ry,9,178,200);r(new Xt(.12,.3,16,8),a,C[0],C[1],91)}if(E=n[12]){let w=u(E.P),C=w.at(.5,.5),N=Math.min(w.W,w.D)/2;for(let[R,A,P]of[[1,0,5.5],[.93,5.5,11],[.86,11,15]])v(C[0],C[1],A,P,N*2*R,N*2*R,w.ry,_);r(new Xt(N*.62,N*.6,9,64),M,C[0],C[1],19.5),r(new Xt(N*.8,N*.66,3.6,64),_,C[0],C[1],25.4),r(new Xt(N*.8,N*.8,1.6,64),_,C[0],C[1],28),r(new ni(N*.42,40,12,0,6.3,0,1.2).scale(1,.28,1),D,C[0],C[1],26.6);for(let R=0;R<4;R++){let A=w.ry+R*Math.PI/2;r(new Qa(7.4,1.35,10,30,Math.PI),_,C[0]+Math.sin(A)*N*.77,C[1]+Math.cos(A)*N*.77,28).rotation.set(0,A,0);let F=r(new qe(16,11,.6),D,C[0]+Math.sin(A)*N*1.003,C[1]+Math.cos(A)*N*1.003,5.6);F.rotation.y=A}}if(E=n[13]){let w=u(E.P),C=w.at(.5,.5),N=w.W*.8,R=w.D*.78;v(C[0],C[1],0,18,N*.84,R*.8,w.ry,D),v(C[0],C[1],0,1.6,N,R,w.ry,M),v(C[0],C[1],18,26,N*.52,R*.72,w.ry,y);for(let B of[-1,1])for(let V of[-1,1]){let X=B*N*.33,K=V*R*.3,W=Math.cos(w.ry),J=Math.sin(w.ry);v(C[0]+X*W+K*J,C[1]-X*J+K*W,0,34,7,7,w.ry,y)}let A=24,P=new qe(N*1.06,3.2,R*.96,A,1,1),F=P.attributes.position;for(let B=0;B<F.count;B++){let V=F.getX(B)/(N*.53);F.setY(B,F.getY(B)*(1-.55*Math.abs(V))+9.5*V*V)}P.computeVertexNormals(),r(P,y,C[0],C[1],31,w.ry)}if(E=n[14]){let w=u(E.P),C=E.H;for(let[N,R]of[[.2,.2],[.8,.2],[.2,.8],[.8,.8]]){let A=w.at(N,R),P=Math.min(w.W,w.D)*.4;v(A[0],A[1],C-1,C+5,P*.3,P*.3,w.ry,y),r(new Xt(P*.74,P*.22,4.6,4).rotateY(Math.PI/4),y,A[0],A[1],C+6.6,w.ry)}}if(E=n[15]){let w=E.P.reduce((V,X)=>X[0]-X[1]<V[0]-V[1]?X:V),C=E.P.reduce((V,X)=>[V[0]+X[0]/E.P.length,V[1]+X[1]/E.P.length],[0,0]),N=Math.hypot(C[0]-w[0],C[1]-w[1]),R=w[0]+(C[0]-w[0])/N*9,A=-(w[1]+(C[1]-w[1])/N*9),P=o(14929818,.7,0,[1,.75,.35],.5),F=E.H,B=8;for(let V of[8.5,7,6,5]){r(new Xt(B*.62,B*.62,V,12),P,R,A,F+V/2);for(let X=0;X<12;X++){let K=X/12*6.283;r(new Xt(.34,.38,V,8),P,R+Math.cos(K)*B*.92,A+Math.sin(K)*B*.92,F+V/2)}r(new Xt(B*1.05,B*1.05,.7,12),P,R,A,F+V),F+=V,B*=.78}r(new Si(B*.9,5,12),P,R,A,F+2.8),r(new Xt(.06,.15,6,6),a,R,A,F+8)}if(E=n[17]){let w=u(E.P),C=w.at(.5,.5),N=w.W/2,R=w.D/2;for(let[A,P,F]of[[1,.55,40],[.8,.75,50],[.62,.92,60],[.46,.98,69],[.26,.8,77]])x(C[0],C[1],N*A,R*P,0,F,w.ry,9,178,200)}if(E=n[18]){let w=E.P.reduce((F,B)=>B[0]+B[1]*-1>F[0]+F[1]*-1?B:F),C=E.P.reduce((F,B)=>[F[0]+B[0]/E.P.length,F[1]+B[1]/E.P.length],[0,0]),N=Math.hypot(C[0]-w[0],C[1]-w[1]),R=w[0]+(C[0]-w[0])/N*11,A=-(w[1]+(C[1]-w[1])/N*11),P=u(E.P).ry;x(R,A,7.5,7.5,E.H-1,E.H+11,P,5,60,70),x(R,A,5,5,E.H+11,E.H+17,P,5,60,70),r(new ni(4.6,24,14,0,6.3,0,1.6).scale(1,1.25,1),S,R,A,E.H+17),r(new Xt(.9,1.2,3,10),S,R,A,E.H+24),r(new Si(.6,5,8),S,R,A,E.H+28)}if(E=n[19]){r(m(E.P,0,26,4,90,26),e,0,0);let w=u(E.P),C=w.at(.5,.5),N=w.ry,R=21;x(C[0],C[1],R,R,0,146,N,3,200,285),x(C[0],C[1],R*.94,R*.94,146,236,N+Math.PI/4,3,200,285,.97);for(let A=0;A<4;A++){let P=new re,F=A*Math.PI/2,B=49,V=R*.9,X=[[-V,0,V],[V,0,V],[1.2,B,2.4],[-1.2,B,2.4],[-V*.55,0,V*.72],[V*.55,0,V*.72]].map(([W,J,rt])=>[W*Math.cos(F)+rt*Math.sin(F),J,-W*Math.sin(F)+rt*Math.cos(F)]),K=[];for(let W of[[0,1,2],[0,2,3],[1,0,4],[1,4,5],[1,5,2],[4,0,3],[5,4,3],[5,3,2]])for(let J of W)K.push(...X[J]);P.setAttribute("position",new Vt(K,3)),P.computeVertexNormals(),r(P,a,C[0],C[1],236,N+Math.PI/4)}r(new Xt(.3,.8,14,8),a,C[0],C[1],285)}if(E=n[21]){r(m(E.P,0,48,4,31,48),e,0,0);let w=u(E.P),C=w.at(.62,.5),N=Math.min(23,w.D*.26);r(wn([Fe(N*1.25,N*.72,0),Fe(N*1.25,N*.72,205),Fe(N*1,N*.55,246)],3,66,333),e,C[0],C[1],0,w.ry);for(let R of[-1,1]){let A=C[0]+Math.cos(w.ry)*R*N*.62,P=C[1]-Math.sin(w.ry)*R*N*.62;r(new Xt(.5,1.7,90,12),a,A,P,288),r(new Xt(2.6,2.6,26,16),a,A,P,246)}}if(E=n[22]){let w=u(E.P),C=w.at(0,.5),N=w.at(1,.5),R=C[0]>N[0]?0:1;for(let A of[.22,.78]){let P=w.at(R?.95:.05,A);x(P[0],P[1],4.6,4.6,0,33,w.ry,9,60,200);for(let[F,B]of[[-1,-1],[1,-1],[1,1],[-1,1]])r(new Si(1,7,6),M,P[0]+(F*Math.cos(w.ry)+B*Math.sin(w.ry))*4.1,P[1]+(-F*Math.sin(w.ry)+B*Math.cos(w.ry))*4.1,36);r(new Si(4.5,27,8),b,P[0],P[1],46.5)}}if(E=n[23]){let w=u(E.P),C=w.at(.5,.5),N=w.W/2,R=w.D/2;x(C[0],C[1],N,R,0,48,w.ry,5,60,90),x(C[0],C[1],N*.8,R*.86,48,60,w.ry,5,60,90);let A=new Xt(.5,1,7,4,5).rotateY(Math.PI/4),P=A.attributes.position;for(let F=0;F<P.count;F++){let B=(P.getY(F)+3.5)/7,V=1.35*(.42+.58*(1-B)**1.7)/(1-.5*B);P.setX(F,P.getX(F)*N*.86*V),P.setZ(F,P.getZ(F)*R*.92*V)}A.computeVertexNormals(),r(A,g(3108732,.4,.15),C[0],C[1],63,w.ry)}if(E=n[24]){let w=u(E.P),C=[[0,0],[1,0],[0,1],[1,1]].map(([F,B])=>w.at(F,B)).sort((F,B)=>F[0]-B[0])[0],N=w.at(.5,.5),R=Math.hypot(N[0]-C[0],N[1]-C[1]),A=C[0]+(N[0]-C[0])/R*7,P=C[1]+(N[1]-C[1])/R*7;x(A,P,4.4,4.4,0,40,w.ry,9,60,200);for(let[F,B]of[[-1,-1],[1,-1],[1,1],[-1,1]])v(A+(F*Math.cos(w.ry)+B*Math.sin(w.ry))*3.9,P+(-F*Math.sin(w.ry)+B*Math.cos(w.ry))*3.9,40,43.5,1.3,1.3,w.ry,M)}{let N=0,R=6.2;for(let A=0;A<5;A++){x(-3186,578,R,R,N,N+6.2,.1,8,200,60);let P=new Xt(R*.72,R*1.95,1.8,4).rotateY(Math.PI/4);r(P,T,-3186,578,N+6.8,.1),N+=7,R*=.9}r(new Si(R*.9,13,16),T,-3186,578,N+7)}let U=(w,C,N,R)=>{let A=N.clone().sub(C),P=A.length(),F=new he().setFromUnitVectors(new Tn(0,1,0),A.normalize()),B=new qe(R,P,R);B.applyQuaternion(F),B.translate((C.x+N.x)/2,(C.y+N.y)/2,(C.z+N.z)/2),w.push(B)};{let w=new Tn(1133,0,-1601),C=new Tn(1161,0,-1706),N=C.clone().sub(w),R=N.length();N.normalize();let A=new Tn(-N.z,0,N.x),P=[];for(let F of[-1,1])for(let[B,V]of[[0,.5],[.5,1]]){let K=J=>w.clone().addScaledVector(N,R*(B+(V-B)*J/8)).addScaledVector(A,F*6.6).setY(1.6),W=J=>K(J).setY(1.6+8.4*Math.sin(Math.PI*Math.min(1,Math.max(0,J/8)))**.62);for(let J=0;J<8;J++)U(P,K(J),K(J+1),.55),U(P,W(J),W(J+1),.6),J&&U(P,K(J),W(J),.34),J>0&&J<7&&U(P,J<8/2?W(J):K(J),J<8/2?K(J+1):W(J+1),.26),F===1&&J>1&&J<7&&U(P,W(J),W(J).addScaledVector(A,-13.2),.34)}r(Ne(P),o(7305856,.5,.5,[.35,.55,1],.6),0,0)}let O=(w,C,N,R,A,P)=>{let F=new Tn(w[0],0,-w[1]),B=new Tn(C[0],0,-C[1]),V=B.clone().sub(F),X=V.length();V.normalize();let K=new Tn(-V.z,0,V.x),W=[],J=[];for(let ut of N){let tt=F.clone().addScaledVector(V,X*ut),ft=(Gt,ht)=>tt.clone().addScaledVector(K,Gt).setY(ht);for(let Gt of[-1,1]){U(W,ft(Gt*A*.8,0),ft(Gt*A,P),6),U(W,ft(Gt*A,P),ft(Gt*A*.42,R),4.6);for(let ht=1;ht<=11;ht++)for(let Bt of[-1,1]){let Kt=ht/11.5*X*(ut<.5?Bt<0?ut:.5-ut:Bt>0?1-ut:ut-.5)*.98;U(J,ft(Gt*A*.45,R-8-(11-ht)*3),ft(Gt*(A-1.5),P+1).addScaledVector(V,Bt*Kt),.3)}}U(W,ft(-A,P-4),ft(A,P-4),4),U(W,ft(-A*.5,R*.86),ft(A*.5,R*.86),3.4)}r(Ne(W),l,0,0);let rt=r(Ne(J),h,0,0);rt.castShadow=!1};O([2230,-2384],[2971,-2695],[.215,.785],150,17,46),O([6110,3275],[6681,2752],[.1,.9],200,18,46);{let w=new Tn(138,0,4003),C=new Tn(379,0,4705),N=C.clone().sub(w),R=N.length();N.normalize();let A=new Tn(-N.z,0,N.x),P=[],F=[],B=34,V=(X,K)=>{let W=X/B,J=Math.sin(Math.PI*W);return w.clone().addScaledVector(N,R*(.1+.8*W)).addScaledVector(A,K*(24-12*J)).setY(4+104*Math.pow(J,.92))};for(let X of[-1,1])for(let K=0;K<B;K++){U(P,V(K,X),V(K+1,X),4.2);let W=V(K,X);W.y>50&&K%1===0&&U(F,W,w.clone().addScaledVector(N,R*(.1+.8*K/B)).addScaledVector(A,X*13.5).setY(46),.32),X>0&&W.y>56&&K%2===0&&U(P,W,V(K,-1),2.2)}r(Ne(P),l,0,0),r(Ne(F),h,0,0)}}var Se=G,dr=new Se(1,0,0),To=new Se(0,1,0),vs=new he,An=new he,ji=new Se,rh=new Se,Ao=new Se,l0={bike:{paint:742744,R:.345,sit:[1.008,-.185],up:[1.1,-.02],grip:[.263,.348,-.042],bar:[.115,.005,-.04],palm:-.42,bend:.36,far:[.03,1,-.14],rise:.11},ebike:{paint:14275264,R:.232,sit:[.842,-.205],up:[.842,-.205],grip:[.274,.236,-.124],bar:[.135,-.002,-.043],palm:-.3,bend:.13,far:[.06,.82,-.16],rise:.17,foot:[.092,.409,.155]}},ah=class{constructor(t,e,n,i){this.root=new Ve,this.lean=new Ve,this.pitch=new Ve,this.root.add(this.lean),this.lean.add(this.pitch),t.add(this.root),this.body=e.scene,this.pitch.add(this.body),this.lights=[],this.veh={};for(let[o,c]of[["bike",n],["ebike",i]]){let a=c.scene,l=u=>a.getObjectByName(u)||null,h=this.veh[o]={fit:l0[o],bike:a,steer:l("bike_steer"),wf:l("wheel_front"),wr:l("wheel_rear"),crank:l("crank"),pa:l("pedal_a"),pb:l("pedal_b")},f=null;h.steer.updateMatrixWorld(),h.steer.attach(h.wf),this.pitch.add(a),a.traverse(u=>{if(!u.isMesh)return;u.castShadow=u.receiveShadow=!0,u.layers.set(1),u.layers.enable(0);let d=u.material;if(d.name=d.name.replace(/\.\d+$/,""),d.name==="paint"){let m=new Pe({color:l0[o].paint,roughness:.35,metalness:o==="bike"?.35:.05,clearcoat:1,clearcoatRoughness:.06,name:"paint"});u.material=f||=Ot(m,null,"pt")}else if(!d.userData.l){d.userData.l=1;let m=d.name==="taillight"?"vec3(6.,.12,.06)*(.12+uNight)":d.name==="headlight"?"vec3(6.,5.6,4.6)*(.05+uNight)":d.name==="screen"?"vec3(.10,.42,.50)*(.5+uNight)":d.name==="reflector"?"vec3(.9,.25,.02)*uNight*.4":null;Ot(d,m&&(x=>{x.fragmentShader=x.fragmentShader.replace("#include <emissivemap_fragment>",`totalEmissiveRadiance+=${m};`)}),"bk"+d.name),d.name==="steel"&&(d.roughness=.3)}})}this.use("bike"),this.body.traverse(o=>{o.isBone&&((this.B||={})[o.name]=o),o.isMesh&&(o.castShadow=o.receiveShadow=!0,o.frustumCulled=!1,o.layers.set(1),o.layers.enable(0),o.material=oM(o.material))}),this.body.updateMatrixWorld(!0),this.rest={},this.restM={};for(let o in this.B){let c=this.B[o];this.restM[o]=c.matrixWorld.clone(),this.rest[o]={q:c.quaternion.clone(),p:c.position.clone(),w:c.getWorldQuaternion(new he)}}let r=o=>this.B[o].getWorldPosition(new Se);this.len={};for(let o of["l","r"])this.len[o]={a:[r("upperarm_"+o).distanceTo(r("lowerarm_"+o)),r("lowerarm_"+o).distanceTo(r("hand_"+o))],g:[r("thigh_"+o).distanceTo(r("calf_"+o)),r("calf_"+o).distanceTo(r("foot_"+o))]};this.sp=this.pitch,this.free=new We,this.scene=t,this.pel0=r("pelvis"),this.ck=0,this.stand=0,this.t=0}use(t){let e=this.veh[t];Object.assign(this,e),this.kind=t;for(let n in this.veh)this.veh[n].bike.visible=n===t}rot(t,e,n){let i=this.B[t];i.parent.getWorldQuaternion(An),this.inv.copy(this.pitchQ).invert(),An.premultiply(this.inv),vs.setFromAxisAngle(e,n);let r=An.clone().multiply(i.quaternion).premultiply(vs);i.quaternion.copy(An.invert().multiply(r)),i.updateMatrixWorld(!0)}pos(t,e){return this.sp.worldToLocal(this.B[t].getWorldPosition(e))}aim(t,e,n){this.pos(t,ji),this.pos(e,rh),rh.sub(ji).normalize(),Ao.copy(n).sub(ji).normalize();let i=new he().setFromUnitVectors(rh,Ao),r=this.B[t];r.parent.getWorldQuaternion(An),this.inv.copy(this.pitchQ).invert(),An.premultiply(this.inv);let o=An.clone().multiply(r.quaternion).premultiply(i);r.quaternion.copy(An.invert().multiply(o)),r.updateMatrixWorld(!0)}limb(t,e,n,i,r,[o,c]){let a=this.pos(t,new Se),l=i.clone().sub(a),h=l.length(),f=(o+c)*.998;h>f&&(l.multiplyScalar(f/h),h=f);let u=l.clone().normalize(),d=Ut((o*o+h*h-c*c)/(2*o*h),-1,1),m=r.clone().addScaledVector(u,-r.dot(u)).normalize(),x=a.clone().addScaledVector(u,o*d).addScaledVector(m,o*Math.sqrt(1-d*d));this.aim(t,e,x),this.aim(e,n,a.add(l))}world(t,e,n,i=0){let r=this.B[t];r.parent.getWorldQuaternion(An),this.inv.copy(this.pitchQ).invert(),An.premultiply(this.inv);let o=this.rest[e].w.clone().premultiply(vs.setFromAxisAngle(dr,n)).premultiply(new he().setFromAxisAngle(To,i));r.quaternion.copy(An.invert().multiply(o)),r.updateMatrixWorld(!0)}setClips(t){this.cl=t;let e=[...t.names].sort((n,i)=>this.depth(n)-this.depth(i));this.order=e;for(let n of["walk","getup","idle"])t[n].Q=t[n].q.map(i=>Object.fromEntries(i.map((r,o)=>[t.names[o],new he(...r)])))}depth(t){let e=0,n=this.B[t];for(;n.parent;)e++,n=n.parent;return e}sample(t,e,n,i){let r=this.cl[t],o=r.Q.length;e=i?(e%1+1)%1*o:Ut(e,0,1)*(o-1);let c=Math.floor(e)%o,a=i?(c+1)%o:Math.min(o-1,c+1),l=e%1,h=new he().setFromAxisAngle(To,n.yaw),f={};for(let d of this.order)f[d]=r.Q[c][d].clone().slerp(r.Q[a][d],l).premultiply(h).multiply(this.rest[d].w);let u=new Se(...r.p[c]).lerp(new Se(...r.p[a]),l).applyQuaternion(h);return{Q:f,p:u.add(Ao.set(n.x,n.y,n.z))}}grab(){let t={};for(let e of this.order)t[e]=this.B[e].getWorldQuaternion(new he);return{Q:t,p:this.B.pelvis.getWorldPosition(new Se)}}mix(t,e,n){let i={};for(let r of this.order)i[r]=t.Q[r].clone().slerp(e.Q[r],n);return{Q:i,p:t.p.clone().lerp(e.p,n)}}apply(t){for(let n in this.rest)this.B[n].quaternion.copy(this.rest[n].q),this.B[n].position.copy(this.rest[n].p);this.body.updateMatrixWorld(!0);let e=this.B.pelvis;e.position.copy(e.parent.worldToLocal(ji.copy(t.p)));for(let n of this.order){let i=this.B[n];i.parent.getWorldQuaternion(An),i.quaternion.copy(An.invert().multiply(t.Q[n])),i.updateMatrixWorld(!0)}}handTo(t,e,n){let i=t==="l"?1:-1,r=this.B["hand_"+t].getWorldPosition(new Se);this.limb("upperarm_"+t,"lowerarm_"+t,"hand_"+t,r.lerp(e,n),new Se(-.2,-1,-.2).add(ji.set(Math.cos(this.ayaw)*i*.5,0,-Math.sin(this.ayaw)*i*.5)),this.len[t].a)}off(t){t&&this.sp!==this.free?(this.scene.add(this.body),this.body.position.set(0,0,0),this.body.rotation.set(0,0,0),this.sp=this.free):!t&&this.sp!==this.pitch&&(this.pitch.add(this.body),this.sp=this.pitch)}hold(t,e,n,i,r,o=1){if(!this.hf){this.hf={};for(let m of["l","r"]){let x=b=>new Se().setFromMatrixPosition(this.restM[b+"_"+m]),p=x("hand"),g=x("pinky_01").sub(x("index_01")).normalize(),v=x("middle_01").sub(p),_=v.clone().addScaledVector(g,-v.dot(g)).normalize(),M=new Se().crossVectors(g,_),S=Math.sign(M.y);this.hf[m]={K:g,F:_,U:M,sg:S,c:new Se().addScaledVector(_,.079).addScaledVector(M,-.039*S).addScaledVector(g,v.dot(g)+.012)}}}let c=this.hf[t],a=n.clone().normalize(),l=i.clone().addScaledVector(a,-i.dot(a)).normalize(),h=new Se().crossVectors(a,l),f=new he().setFromRotationMatrix(new At().makeBasis(a,l,h).multiply(new At().makeBasis(c.K,c.F,c.U).transpose())),u=e.clone().sub(c.c.clone().applyQuaternion(f));o<1&&u.lerpVectors(this.pos("hand_"+t,new Se),u,o),this.limb("upperarm_"+t,"lowerarm_"+t,"hand_"+t,u,r,this.len[t].a);let d=this.B["hand_"+t];d.parent.getWorldQuaternion(An),this.inv.copy(this.pitchQ).invert(),An.premultiply(this.inv),d.quaternion.slerp(An.invert().multiply(f).multiply(this.rest["hand_"+t].w),o),d.updateMatrixWorld(!0)}onFoot(t,e){let n=e.av,i=e.mode,r=()=>{let a=this.sample("walk",n.ph,n,!0),l=this.sample("idle",0,n);return this.mix(l,a,Ut(Math.abs(n.v)/.55,0,1))};this.ayaw=n.yaw;let o,c=0;if(i!==this.pm&&(this.from=this.last||this.grab(),this.pm=i),i==="fall"){let a=this.sample("getup",0,n),l=Ji(0,.62,e.mt);o=this.mix(this.from,a,l),o.p.y+=Math.sin(Math.PI*Ut(e.mt/.62,0,1))*.16+(e.mt>.62?Math.exp(-(e.mt-.62)*9)*Math.abs(Math.sin((e.mt-.62)*16))*.05:0)}else if(i==="getup")o=this.sample("getup",e.mt/e.w.getupTime,n);else if(i==="fetch"){if(o=this.mix(this.from,r(),Ji(0,.3,e.mt)),e.lifting!==void 0){let a=e.lifting,l=Ji(0,.4,a)*(1-Ji(.5,1.25,a));o.p.y-=l*.2;for(let[h,f]of[["spine_01",.28],["spine_02",.3],["spine_03",.25],["neck_01",.1],["pelvis",.35]]){vs.setFromAxisAngle(ji.set(Math.cos(n.yaw),0,-Math.sin(n.yaw)),l*f*1.3);for(let u of h==="pelvis"?["pelvis"]:[h])o.Q[u].premultiply(vs)}c=Ji(.1,.45,a)}}else if(i==="walk"){o=r(),c=1;for(let a of["spine_02","spine_03"])o.Q[a].premultiply(vs.setFromAxisAngle(To,-.14))}else{let a=this.ride0,l=r(),h=Ji(0,.8,e.mt),f=i==="mount"?h:1-h;o=this.mix(l,a,f),o.p.y+=Math.sin(Math.PI*f)*.13;let u=Math.sin(Math.PI*f)*1.15;vs.setFromAxisAngle(ji.set(Math.sin(e.yaw),0,Math.cos(e.yaw)),-u);let d=(e.bs||1)>0?"r":"l";d==="l"&&vs.invert();for(let m of["thigh_","calf_","foot_"])o.Q[m+d].premultiply(vs);c=1}if(this.off(!0),this.free.updateMatrixWorld(!0),this.pitchQ=new he,this.inv=new he,this.apply(o),this.last={Q:o.Q,p:o.p.clone()},c>0){this.steer.updateWorldMatrix(!0,!1);let a=e.bs||1,l=a>0?"l":"r",h=a>0?"r":"l",f=this.steer.getWorldQuaternion(new he),u=p=>this.steer.localToWorld(new Se(this.fit.grip[0]*p,this.fit.grip[1],this.fit.grip[2])),d=p=>new Se(this.fit.bar[0]*p,this.fit.bar[1],this.fit.bar[2]).applyQuaternion(f),m=new Se(0,this.fit.palm,1).applyQuaternion(f),x=p=>new Se(-.2,-1,-.2).add(ji.set(Math.cos(this.ayaw)*p*.5,0,-Math.sin(this.ayaw)*p*.5));this.hold(l,u(a),d(a),m,x(a),c),i==="walk"||i==="fetch"?this.handTo(h,this.pitch.localToWorld(new Se(...this.fit.far)),c):this.hold(h,u(-a),d(-a),m,x(-a),c)}}pose(t,e){let n=e.b&&e.b.mode!=="ride"&&this.cl;n||(this.off(!1),this.pm=this.last=null),this.t+=t,this.root.position.set(e.x,e.y,e.z),this.root.rotation.y=e.yaw,this.lean.rotation.z=e.lean,this.pitch.rotation.x=-e.pitch;let i=this.fit,r=i.R,o=!this.crank;this.wf.rotation.x+=e.v*t/r,this.wr.rotation.x+=e.v*t/r,e.pedal&&(this.ck+=t*Ut(e.v/3.6*3.6,1.5,9.6)*.92),o?e={...e,pedal:!1,sprint:!1,tuck:0,hop:0}:this.crank.rotation.x=this.ck,this.steer.rotation.set(0,0,0),this.steer.rotateOnAxis(ji.set(0,.957,-.29).normalize(),-e.steer*1),this.stand=ve(this.stand,e.sprint||e.air||e.hop>0?1:0,6,t);let c=this.stand,a=rh.set(0,.285,0).clone(),l=Math.cos(this.ck),h=Math.sin(this.ck),f=(_,M)=>new Se(_*.118,.285+M*l*.17,M*h*.17),u=f(-1,-1),d=f(1,1);if(o||(this.pa.position.copy(u),this.pb.position.copy(d)),this.root.position.y+=Math.sin(Math.min(1.5,Math.abs(e.lean)))**4*i.rise,n&&e.b.mode!=="mount"&&e.b.mode!=="dismount"){this.root.updateMatrixWorld(!0),this.onFoot(t,e.b);return}n&&this.off(!1);for(let _ in this.rest){let M=this.B[_];M.quaternion.copy(this.rest[_].q),M.position.copy(this.rest[_].p)}let m=Math.sin(this.ck*2)*.008*(e.pedal?1:0),x=Math.sin(this.ck)*(e.pedal?Ye(.008,.045,c):0),p=e.hop>0?e.hop*.16:e.air?.06:0;this.body.position.set(x*.6,Ye(i.sit[0],i.up[0],c)-this.pel0.y+m-p-e.bump*.5,Ye(i.sit[1],i.up[1],c)-this.pel0.z-p*.8),this.root.updateMatrixWorld(!0),this.pitchQ=this.pitch.getWorldQuaternion(new he),this.inv=new he;let g=Ye(i.bend,i.bend+.26,c)+e.tuck*.26+p,v=Math.sin(this.t*2.2)*.008;this.rot("pelvis",dr,g*.55),this.rot("pelvis",Ao.set(0,0,1),x*.9),this.rot("spine_01",dr,g*.2),this.rot("spine_02",dr,g*.3+v),this.rot("spine_03",dr,g*.3),this.rot("spine_02",To,-e.steer*.35-x*.8),this.rot("neck_01",dr,-g*.62-.02),this.rot("head",dr,-g*.55+.03),this.rot("head",To,Ut(e.look-e.steer*1.1,-.9,.9)),this.rot("head",Ao.set(0,0,1),-e.lean*.55);for(let[_,M,S]of[["l",1,d],["r",-1,u]]){let b=S.y-.285,y=Ut(-.2+b*1.4*(e.pedal?1:.3),-.6,.3),T=o?new Se(M*i.foot[0],i.foot[1],i.foot[2]):S.clone().add(ji.set(M*-.006,.092+.02*Math.max(0,b)*5,-.105));this.limb("thigh_"+_,"calf_"+_,"foot_"+_,T,o?new Se(M*.16,.8,1):new Se(M*.1,.25,1),this.len[_].g),this.world("foot_"+_,"foot_"+_,o?0:.12+y*.5,M*(o?.14:.06));let D=this.pitch.worldToLocal(this.steer.localToWorld(new Se(M*i.grip[0],i.grip[1],i.grip[2]))),E=this.steer.quaternion;this.hold(_,D,new Se(M*i.bar[0],i.bar[1],i.bar[2]).applyQuaternion(E),new Se(0,i.palm,1).applyQuaternion(E),new Se(M*.42,-.9,-.25))}n&&(this.ride0=this.grab(),this.onFoot(t,e.b))}},Kf=new Map;function oM(s){if(Kf.has(s))return Kf.get(s);let t=s.name,e=/body/i.test(t),n=/suit|bag|strap|padding/i.test(t),i=/short|hair/i.test(t),r=new Pe({map:s.map,normalMap:s.normalMap,color:s.color,roughness:e?.52:n?.88:i?.5:/helmet/.test(t)||/reflective/.test(t)?.3:/shoes/.test(t)?.6:s.roughness,metalness:/steel/.test(t)?.9:0,vertexColors:s.vertexColors,name:t});i&&(r.alphaTest=.35,r.side=me,r.color.setScalar(.35)),n&&(r.sheen=.4,r.sheenRoughness=.65,r.sheenColor=new Lt(.45,.45,.45)),/helmet/.test(t)&&(r.clearcoat=.6,r.clearcoatRoughness=.12),s.normalMap&&r.normalScale.set(1.35,1.35),/bag/.test(t)&&r.color.setRGB(.33,.17,.035);let o=/bag/.test(t)?1:/suit/.test(t)?2:/strap/.test(t)?3:0;return Ot(r,c=>{c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vR;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vR=position;`),c.fragmentShader=c.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
varying vec3 vR;`),o&&(c.fragmentShader=c.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      {float px=length(fwidth(vR));vec3 q=vR*${o===1?"1500.":o===3?"1900.":"2300."};float k=smoothstep(.0021,.0006,px);float h1=sin(q.x+q.z)*sin(q.y),h2=sin(q.y*1.02+q.z*.7+q.x*.3);normal=normalize(normal+k*${o===1?".16":".09"}*vec3(h1,h2,0.));diffuseColor.rgb*=1.-k*.14*(.5+.5*h1*h2);
      float fz=fbm(vR.xy*vec2(38.,30.)+vR.z*21.);diffuseColor.rgb*=.86+.28*fz;${o===1?"float se=min(abs(fract(vR.y*9.5+.2)-.5),1.);":""}}`)),o===2&&(c.fragmentShader=c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
if(sampledDiffuseColor.b>sampledDiffuseColor.r*1.12){float L=dot(sampledDiffuseColor.rgb,vec3(.3,.55,.15));diffuseColor.rgb*=.52*pow(L*5.+.12,-.42);}`)),c.fragmentShader=c.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
#ifdef USE_COLOR
reflectedLight.indirectDiffuse*=mix(.45,1.,vColor.r);reflectedLight.indirectSpecular*=vColor.r;
#endif
`+(e?`#if NUM_DIR_LIGHTS > 0
{float nl=dot(gWN,uSun);reflectedLight.directDiffuse+=directLight.color*diffuseColor.rgb*vec3(.09,.024,.013)*smoothstep(-.45,.35,nl)*(1.-smoothstep(.2,.9,nl));}
#endif`:"")),e&&(c.fragmentShader=c.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor=roughness*(.85+.3*vn(vR.xy*900.));diffuseColor.rgb*=vec3(.95,.90,.88);")),t==="Human.shoes06"&&(c.fragmentShader=c.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.33))),diffuseColor.rgb,.2)*.8+.004;`))},"ch"+t),Kf.set(s,r),r}var c0={bike:{WB:1.07,F:.62,B:-.45,side:.47,fwd:-.02,pr:[[.8,0,.24],[.25,0,.32],[-.55,0,.28]]},ebike:{WB:1.24,F:.68,B:-.56,side:.54,fwd:.17,pr:[[.9,0,.24],[.3,0,.36],[-.68,0,.26]]}},lM=25/3.6,cM=45/3.6,oh=class{constructor(t){this.w=t,Object.assign(this,{x:0,z:0,y:0,yaw:0,v:0,vy:0,steer:0,lean:0,pitch:0,air:!1,hop:0,bump:0,dist:0,stam:1,safe:null,deck:!1,slope:0,kind:0,hit:0,tuck:0,look:0,mode:"ride",mt:0,side:1,veh:"bike",dim:c0.bike,av:{x:0,z:0,y:0,yaw:0,v:0,ph:0}})}get crash(){return this.mode==="fall"||this.mode==="getup"||this.mode==="fetch"?1:0}setVeh(t){this.veh=t,this.dim=c0[t],this.hop=0,this.tuck=0,this.stam=1}place(t,e,n,i){Object.assign(this,{x:t,z:e,yaw:n,v:0,vy:0,steer:0,lean:0,pitch:0,air:!1,hop:0,deck:!1,mode:"ride",mt:0}),this.y=i??0;let r=this.floor(t,e,this.y+.6);this.y=r.h,this.safe=[t,e,n,this.y]}floor(t,e,n,i=.42){let r=-9,o=!1,c=null,a=null;this.w.decks.query(t,e,(f,u,d,m,x)=>{f<n+i?(f>r&&(r=f,o=!0),f>n-1.4&&(!c||d>c[0])&&(c=[d,m,x,f])):f<n+2.35&&(!a||d<a[0])&&(a=[d,m,x])});let l=this.w.ground.kindAt(t,e),h=l===255?-2.4:l===0||l<0?0:.13;return h>r+.02&&!(o&&r>-.5&&l===255)&&(r=h,o=!1),{h:o?r+.02:r,deck:o,k:l,edge:c,side:a}}resolve(t,e,n){let i=this.w,r=Math.sin(this.yaw),o=Math.cos(this.yaw),c=0,a=0,l=0,h=(d,m,x)=>{t+=d*x,e+=m*x;let p=-(r*d+o*m)*this.v;p>c&&(c=p,a=d,l=m)},f=!this.deck||this.y<2.5;if(f)for(let d=0;d<2;d++)for(let[m,x,p]of n)i.walls(t+r*m+o*x,e+o*m-r*x,p,h),i.ground.solids(t+r*m+o*x,e+o*m-r*x,p*.85,h);for(let d of i.movers(t,e)){let m=t-d.x,x=e-d.z,p=Math.sin(d.yaw),g=Math.cos(d.yaw),v=m*p+x*g,_=m*g-x*p,M=d.hl+.5-Math.abs(v),S=d.hw+.32-Math.abs(_);Math.abs(d.y-this.y)<2&&M>0&&S>0&&(S<M?h(g*Math.sign(_),-p*Math.sign(_),S):h(p*Math.sign(v),g*Math.sign(v),M))}if(f)for(let[d,m]of[[0,0],...n]){let x=r*d+o*m,p=o*d-r*m;if(i.cross(this.x+x*.5,this.z+p*.5,t+x,e+p)&&!i.cross(this.x+x*.5,this.z+p*.5,this.x+x,this.z+p)){t=this.x,e=this.z,this.v>c&&(c=this.v*.8,a=-r,l=-o);break}}i.cross(this.x,this.z,t,e)&&f&&(t=this.x,e=this.z);let u=this.floor(t,e,this.y);if(u.side&&!u.deck&&u.side[0]>.45&&u.side[0]<1.3){let[d,m,x]=u.side;t-=m*(d+.02),e-=x*(d+.02);let p=(r*m+o*x)*this.v;p>c&&(c=p,a=-m,l=-x),u=this.floor(t,e,this.y)}if(!u.deck&&u.k===255){let d=!1;for(let m of[.6,-.6,1.2,-1.2,1.57,-1.57]){let x=this.yaw+m,p=this.x+Math.sin(x)*.06,g=this.z+Math.cos(x)*.06,v=this.floor(p,g,this.y);if((v.deck||v.k!==255)&&!i.cross(this.x,this.z,p,g)){t=p,e=g,u=v,d=!0;break}}d||(t=this.x,e=this.z,u=this.floor(t,e,this.y)),c=Math.max(c,Math.min(3,this.v*.5)),this.v*=.9}if(u.deck&&u.edge&&u.edge[0]<.5&&!this.air){let d=.5-u.edge[0],m=this.floor(t-u.edge[1]*.7,e-u.edge[2]*.7,this.y);if(!m.deck&&(u.h>.6||m.k===255)){t+=u.edge[1]*d,e+=u.edge[2]*d;let x=-(r*u.edge[1]+o*u.edge[2])*this.v;if(x>.3){let p=Math.sign(r*u.edge[2]-o*u.edge[1]);this.yaw+=-p*Math.min(.5,x*.06),this.v*=.985,this.hit=Math.max(this.hit,x*.3)}}}return{nx:t,nz:e,f:u,hit:c,hx:a,hz:l}}settle(t,e,n,i){let{F:r,B:o}=this.dim;this.x=t,this.z=e;let c=Math.sin(this.yaw),a=Math.cos(this.yaw),l=this.floor(t+c*r,e+a*r,this.y),h=this.floor(t+c*o,e+a*o,this.y),f=(l.h*-o+h.h*r)/(r-o),u=Math.abs(l.h-h.h)>.7;u&&(f=n.h);let d=u?0:Math.atan2(l.h-h.h,r-o);if(this.air){if(this.vy-=9.81*i,this.y+=this.vy*i,this.pitch=ve(this.pitch,Ut(this.vy*.06,-.25,.2),5,i),this.y<=f){this.air=!1,this.bump=Math.min(.22,-this.vy*.035);let m=-this.vy;this.y=f,this.vy=0,m>3&&this.w.on?.("land",m),m>8.5&&this.mode==="ride"&&this.fall(this.lean>=0?1:-1)}}else{let m=f-this.y;m<-.45?(this.air=!0,this.vy=0):(m>.05&&this.v>2&&!n.deck&&(this.bump=Math.min(.12,m*.7),m>.09&&(this.v*=.965,this.w.on?.("kerb"))),this.y=ve(this.y,f,m>0?26:20,i),Math.abs(this.y-f)<.002&&(this.y=f)),this.pitch=ve(this.pitch,d,14,i),this.slope=ve(this.slope,n.deck?Math.tan(d):0,8,i)}this.bump=ve(this.bump,0,7,i),this.deck=n.deck,this.kind=n.deck?0:n.k,this.hit=ve(this.hit,0,5,i)}fall(t,e=0,n=0){this.mode="fall",this.mt=0,this.side=t||1,this.hop=0;let i=this.av,r=Math.sin(this.yaw),o=Math.cos(this.yaw),c=e*r+n*o<-.4;i.x=this.x,i.z=this.z,i.y=this.y,i.yaw=this.yaw,this.bs=-this.side,i.v=c?-1.3:Ut(this.v*.6,1.7,4.4),this.v=c?-.4:this.v*.5,this.w.on?.("crash")}toggleWalk(){if(!this.air)if(this.mode==="ride"&&Math.abs(this.v)<3.2){this.bs=1,this.w.blocked(...this.besidePos())&&(this.bs=-1),this.mode="dismount",this.mt=0,this.v=0;let t=this.besidePos();Object.assign(this.av,{x:t[0],z:t[1],yaw:this.yaw,v:0})}else this.mode==="walk"&&(this.mode="mount",this.mt=0,this.v=0)}besidePos(){let t=this.dim.side*(this.bs||1);return[this.x+Math.cos(this.yaw)*t+Math.sin(this.yaw)*this.dim.fwd,this.z-Math.sin(this.yaw)*t+Math.cos(this.yaw)*this.dim.fwd]}moveAv(t,e){let n=this.av,i=n.x+t,r=n.z+e,o=(a,l,h)=>{i+=a*h,r+=l*h};for(let a=0;a<2;a++)this.w.walls(i,r,.3,o),this.w.ground.solids(i,r,.24,o);if(this.w.cross(n.x,n.z,i,r))return!1;let c=this.floor(i,r,n.y);return c.k===255&&!c.deck?!1:(n.x=i,n.z=r,!0)}step(t,e){this.mt+=t;let n=this.mode,i=this.av;if(this.sprint=!1,n==="ride")return this.ride(t,e);if(n==="fall"){this.v=ve(this.v,0,3.4,t),i.v=ve(i.v,0,3.8,t);let u=this.resolve(this.x+Math.sin(this.yaw)*this.v*t,this.z+Math.cos(this.yaw)*this.v*t,[[.5,0,.3],[-.45,0,.3]]);this.settle(u.nx,u.nz,u.f,t),this.lean=ve(this.lean,this.side*1.4,7.5,t),this.steer=ve(this.steer,this.side*.5,6,t);let d=Math.sin(i.yaw),m=Math.cos(i.yaw),x=this.mt<.55?this.side*-2.1:0;this.moveAv((d*i.v+m*x)*t,(m*i.v-d*x)*t)||(i.v*=-.2),i.y=this.floor(i.x,i.z,this.y+.3).h,this.mt>1.5&&(this.mode="getup",this.mt=0,this.v=0);return}if(n==="getup"){this.mt>this.w.getupTime&&(this.mode="fetch",this.mt=0),this.settle(this.x,this.z,this.floor(this.x,this.z,this.y),t);return}if(n==="fetch"){let[u,d]=this.besidePos(),m=u-i.x,x=d-i.z,p=Math.hypot(m,x);if(this.lifting===void 0&&p>.1&&this.mt<6){let g=Math.atan2(m,x);i.yaw=fe(i.yaw+Ut(fe(g-i.yaw)*7,-5,5)*t);let v=Math.min(1.45,p*3+.25)*(Math.abs(fe(g-i.yaw))>1?.25:1);i.v=ve(i.v,v,6,t);let _=Math.min(p,i.v*t);this.moveAv(m/p*_,x/p*_)||(i.x=u,i.z=d),i.ph+=i.v*t/this.w.stride,i.y=this.floor(i.x,i.z,this.y+.3).h}else{this.lifting=(this.lifting||0)+t,i.v=ve(i.v,0,10,t),i.x=ve(i.x,u,9,t),i.z=ve(i.z,d,9,t),i.yaw=fe(i.yaw+fe(this.yaw-i.yaw)*(1-Math.exp(-7*t)));let g=Ji(.35,1.25,this.lifting);this.lean=this.side*1.4*(1-g),this.steer=ve(this.steer,0,5,t),this.lifting>1.4&&(this.lifting=void 0,this.lean=0,this.mode="mount",this.mt=0)}return}if(n==="dismount"||n==="mount"){this.lean=ve(this.lean,0,8,t),this.steer=ve(this.steer,0,8,t);let u=this.besidePos();i.x=u[0],i.z=u[1],i.yaw=this.yaw,i.y=this.y,i.v=0,this.mt>.85&&(this.mode=n==="mount"?"ride":"walk",this.mt=0);return}let r=e.sprint?2.3:1.35,o=e.pedal*r-e.brake*.75;this.v=ve(this.v,o,6,t),Math.abs(this.v)<.02&&(this.v=0),this.steer=ve(this.steer,e.steer*.4,7,t),this.yaw=fe(this.yaw-e.steer*(1.5-.25*Math.abs(this.v))*t),this.lean=ve(this.lean,.05,6,t);let c=Math.sin(this.yaw),a=Math.cos(this.yaw),l=this.resolve(this.x+c*this.v*t,this.z+a*this.v*t,[[.8,0,.26],[-.6,0,.26],[this.dim.fwd,this.dim.side*(this.bs||1),.27]]);l.hit>.2&&(this.v*=.6);let h=this.y;this.settle(l.nx,l.nz,l.f,t);let f=this.besidePos();i.x=f[0],i.z=f[1],i.yaw=this.yaw,i.y=ve(i.y,this.floor(i.x,i.z,this.y+.2).h,14,t),i.v=this.v,i.ph+=(this.v+Math.abs(e.steer)*.25)*t/this.w.stride,this.dist+=Math.abs(this.v)*t}ride(t,e){let n=this.w,i=this.veh==="ebike",{WB:r}=this.dim;i&&(e={...e,brake:Math.max(e.brake,e.jump&&this.v>.05?1:0),jump:!1});let o=e.sprint&&e.pedal>0&&this.stam>.02;this.stam=Ut(this.stam+(o?i?-.04:-.1:i?.03:.075)*t,0,1);let c=e.pedal*(o?1050:520),l=Math.min(c/Math.max(this.v,2.2)/88,3.6),h=9.81;if(i){let M=(o?cM:lM)+.1;l=e.pedal>0&&!e.brake?Ut((M*e.pedal-this.v)*4,0,o?2.9:2.3):-.25}l-=.0065*h+.0033*this.v*this.v*(this.tuck>.5?.8:1),l-=h*this.slope/Math.hypot(1,this.slope),this.kind===2&&(l-=.5),l-=e.brake*6.2,this.air&&(l=-.002*this.v*this.v),this.v=Math.max(this.v+l*t,0),this.v<.4&&e.brake>0&&e.pedal===0&&(this.v=-.9*e.brake),this.v<.05&&!e.pedal&&!e.brake&&(this.v=0),this.sprint=o;let f=(n.wet?5:6.6)*(this.kind===2?.7:1),u=Math.min(.62,Math.atan(r*f/Math.max(this.v*this.v,1)));this.steer=ve(this.steer,e.steer*u*(this.air?.2:1),Ye(7,4.4,Ut(this.v/14,0,1)),t);let d=-Math.abs(this.v)*Math.tan(this.steer)/r*Math.sign(this.v||1);Math.abs(this.v)<1.1&&!this.air&&(d-=e.steer*.85*(1-Math.abs(this.v)/1.1)),this.yaw=fe(this.yaw+d*t),this.lean=ve(this.lean,Math.atan(this.v*-d/h)*.96,8,t),this.tuck=ve(this.tuck,!i&&this.v>10?1:0,2,t),this.dist+=Math.abs(this.v)*t,this.air||(e.jump?this.hop=Math.min(1,this.hop+t*2.6):this.hop>0&&(this.vy=1.7+2.5*this.hop,this.air=!0,this.hop=0,n.on?.("hop")));let{nx:m,nz:x,f:p,hit:g,hx:v,hz:_}=this.resolve(this.x+Math.sin(this.yaw)*this.v*t,this.z+Math.cos(this.yaw)*this.v*t,this.dim.pr);if(g>.2){this.hit=g;let M=Math.sin(this.yaw)*_-Math.cos(this.yaw)*v;if(g>5.6&&!this.air)return this.x=m,this.z=x,this.fall(Math.sign(M)||1,v,_);this.yaw+=Math.sign(-M||1)*Math.min(.35,g*.05),this.v*=1-Math.min(.8,g*.1),g>1.4&&n.on?.("bump",g)}this.settle(m,x,p,t),!this.air&&g<.1&&this.kind!==255&&this.v>1&&(this.st=(this.st||0)+t,this.st>2&&(this.st=0,this.safe=this.next||this.safe,this.next=[this.x,this.z,this.yaw,this.y]))}respawn(){let t=this.safe;this.place(t[0],t[1],t[2],t[3]),this.lifting=void 0,this.next=null}};async function h0(s){let[t,e]=await Promise.all([Vn("data/graph.bin",!0),Ki("data/names.json")]),n=new DataView(t),i=n.getUint32(0,!0),r=n.getUint32(4,!0),o=n.getUint32(8,!0),c=12,a=new Float32Array(i),l=new Float32Array(i),h=new Float32Array(i);for(let v=0;v<i;v++,c+=10)a[v]=n.getInt32(c,!0)/100+s.x0,l[v]=-(n.getInt32(c+4,!0)/100+s.y0),h[v]=n.getUint16(c+8,!0)/100;let f=[],u=Array.from({length:i},()=>[]);for(let v=0;v<r;v++){let _={nm:n.getUint16(c,!0),c:n.getUint8(c+2),one:n.getUint8(c+3),w:n.getUint8(c+5)/8,n:[],id:v},M=n.getUint8(c+4);c+=6;for(let S=0;S<M;S++,c+=4)_.n.push(n.getUint32(c,!0));f.push(_),_.n.forEach((S,b)=>u[S].push([v,b]))}let d=[];for(let v=0;v<o;v++,c+=8)d.push(n.getInt32(c,!0)/100+s.x0,-(n.getInt32(c+4,!0)/100+s.y0));let m=60,x=new Map;f.forEach((v,_)=>{for(let M=0;M<v.n.length-1;M++){let S=v.n[M],b=v.n[M+1];for(let y=Math.floor((Math.min(a[S],a[b])-12)/m);y<=Math.floor((Math.max(a[S],a[b])+12)/m);y++)for(let T=Math.floor((Math.min(l[S],l[b])-12)/m);T<=Math.floor((Math.max(l[S],l[b])+12)/m);T++){let D=y+"_"+T,E=x.get(D);E||x.set(D,E=[]),E.push(_,M)}}});let p=new Set;for(let v=0;v<d.length;v+=2)for(let _=-1;_<=1;_++)for(let M=-1;M<=1;M++)p.add(Math.round(d[v]/25+_)+"_"+Math.round(d[v+1]/25+M));let g={X:a,Z:l,H:h,ways:f,adj:u,names:e,sig:d,cell:(v,_)=>x.get(Math.floor(v/m)+"_"+Math.floor(_/m)),signal:v=>p.has(Math.round(a[v]/25)+"_"+Math.round(l[v]/25)),nearest(v,_,M=()=>!0,S=3,b=0){let y=null,T=1e9,D=Math.floor(v/m),E=Math.floor(_/m);for(let U=0;U<=S;U++){for(let O=D-U;O<=D+U;O++)for(let w=E-U;w<=E+U;w++){if(Math.max(Math.abs(O-D),Math.abs(w-E))!==U)continue;let C=x.get(O+"_"+w);if(C)for(let N=0;N<C.length;N+=2){let R=f[C[N]];if(!M(R))continue;let A=R.n[C[N+1]],P=R.n[C[N+1]+1],F=a[P]-a[A],B=l[P]-l[A],V=Math.max(0,Math.min(1,((v-a[A])*F+(_-l[A])*B)/(F*F+B*B||1))),X=h[A]+(h[P]-h[A])*V,K=Math.hypot(v-a[A]-F*V,_-l[A]-B*V)+Math.abs(X-b)*2;K<T&&(T=K,y={w:R,k:C[N+1],t:V,d:K,x:a[A]+F*V,z:l[A]+B*V,h:X,yaw:Math.atan2(F,B)})}}if(y&&T<U*m)break}return y},route(v){let _=y=>y.c>=2&&y.c<=13&&y.c!==12||y.c===12,M=y=>[9,9,1.05,1.1,1,1.1,.95,1,.95,1,1.25,1,1.5,.95,6][y.c],S=v.map(([y,T])=>{let D=g.nearest(y,T,E=>E.c>=2&&E.c<=11,6);return D.w.n[D.k+(D.t>.5?1:0)]}),b=[];for(let y=0;y<S.length-1;y++){let T=S[y],D=S[y+1],E=new Map([[T,0]]),U=new Map,O=[[0,T]],w=F=>Math.hypot(a[F]-a[D],l[F]-l[D])*.9,C=F=>{O.push(F);let B=O.length-1;for(;B;){let V=B-1>>1;if(O[V][0]<=O[B][0])break;[O[V],O[B]]=[O[B],O[V]],B=V}},N=()=>{let F=O[0],B=O.pop();if(O.length){O[0]=B;let V=0;for(;;){let X=V*2+1;if(X>=O.length||(X+1<O.length&&O[X+1][0]<O[X][0]&&X++,O[V][0]<=O[X][0]))break;[O[X],O[V]]=[O[V],O[X]],V=X}}return F},R=0;for(;O.length&&R++<9e4;){let[F,B]=N();if(B===D)break;let V=E.get(B);if(!(F>V+w(B)+.01))for(let[X,K]of u[B]){let W=f[X];if(!(!_(W)||W.c<2))for(let J of[K-1,K+1]){if(J<0||J>=W.n.length)continue;let rt=W.n[J],ut=V+Math.hypot(a[rt]-a[B],l[rt]-l[B])*M(W)*(W.one&&J<K?1.15:1);ut<(E.get(rt)??1e12)&&(E.set(rt,ut),U.set(rt,B),C([ut+w(rt),rt]))}}}let A=[],P=D;for(;P!==void 0&&P!==T;)A.push(P),P=U.get(P);if(P===void 0){console.warn("no route",y);continue}A.push(T),A.reverse(),b.push(...b.length?A.slice(1):A)}return b.map(y=>[a[y],h[y],l[y]])}};return g}var lh=(s,t)=>{let e=Math.abs(Math.cos(s))>.707,n=(t+(e?0:22))%44;return n<18?0:n<21?1:2};var u0=[[.78,.78,.77],[.78,.78,.77],[.03,.03,.035],[.04,.04,.045],[.36,.38,.4],[.52,.53,.55],[.05,.12,.26],[.3,.03,.03],[.02,.36,.36],[.8,.52,.04],[.44,.52,.47]],ch=class{constructor(t,e,n,i){this.g=n,this.q=i,this.cars=[],this.r=Math.random;let r={};this.pools={};let o=c=>r[c.name]||=(()=>{let a=c.name;if(a==="carpaint")return Ot(new Pe({color:16777215,roughness:.42,metalness:.25,clearcoat:1,clearcoatRoughness:.05}),h=>{h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position;`),h.fragmentShader=h.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
varying vec3 vO;`).replace("#include <color_fragment>",`#include <color_fragment>
float e=fwidth(vO.z)+fwidth(vO.y);float ln=0.;if(abs(vO.x)>.6&&vO.y<1.12&&vO.y>.30&&vO.y<2.)for(int i=0;i<3;i++){float c=-.98+float(i)*1.02;ln=max(ln,1.-smoothstep(.006,.008+e,abs(vO.z+c*-1.)));}float hd=(1.-smoothstep(.015,.018+e,abs(vO.y-.86)))*step(.6,abs(vO.x))*step(abs(fract((vO.z-.70)/1.02)-.5),.09);diffuseColor.rgb*=1.-.8*ln-.35*hd;diffuseColor.rgb*=.80+.20*smoothstep(.25,.7,vO.y);`)},"paint");if(a==="carglass")return Ot(new Yt({color:461066,roughness:.04,metalness:0}),null,"cg");c.roughness=a==="rim"?.3:c.roughness;let l=a==="headlight"?"vec3(7.,6.6,5.8)*(.10+.9*uNight)":a==="taillight"?"vec3(5.,.10,.05)*(.06+.5*uNight)":a==="bussign"?"vec3(3.,1.1,.15)*(.3+.5*uNight)*step(.35,h21(floor(gWP.xy*24.)))":null;return Ot(c,l&&(h=>{h.fragmentShader=h.fragmentShader.replace("#include <emissivemap_fragment>",`totalEmissiveRadiance+=${l};`)}),"cr"+a)})();for(let c of["sedan","suv","van","bus"])this.pools[c]=[c,c+"_lo"].map((a,l)=>new $e(t,ua(e,a).map(([h,f])=>[h,o(f)]),l?90:14,!0,!0));for(let c of Object.values(this.pools).flat())c.ms.forEach(a=>a.layers.enable(0));this.t=0}spawn(t,e,n,i,r){let o=this.g;for(let c=0;c<12;c++){let a=this.r()*6.283,l=r+this.r()*260,h=t+Math.cos(a)*l,f=e+Math.sin(a)*l,u=o.nearest(h,f,g=>g.c<=8,1,this.r()<.2?9:0);if(!u||u.d>40||u.w.w<5.5||u.w.c===8&&this.r()<.55||r<100&&Math.hypot(u.x-t,u.z-e)<45)continue;let d=u.w.one||this.r()<.5?1:-1,m=this.r()<.52?"sedan":this.r()<.55?"suv":this.r()<.7?"van":"bus",x={w:u.w,k:u.k,dir:d,s:0,type:m,v:6,x:u.x,z:u.z,y:u.h,yaw:0,hl:{sedan:2.38,suv:2.32,van:2.55,bus:5.8}[m],hw:m==="bus"?1.25:.95,col:m==="bus"?[[.75,.78,.78],[.1,.3,.55],[.55,.08,.08]][this.r()*3|0]:u0[this.r()*u0.length|0],lane:this.r(),cruise:{0:17,1:11,2:13.5,4:12}[u.w.c]||8.5,lx:0};x.cruise*=.8+this.r()*.35,m==="bus"&&u.w.c>6&&(x.type="sedan",x.hl=2.38,x.hw=.95),x.from=u.w.n[d>0?u.k:u.k+1],x.to=u.w.n[d>0?u.k+1:u.k];let p=Math.hypot(o.X[x.to]-o.X[x.from],o.Z[x.to]-o.Z[x.from]);if(x.s=Math.hypot(u.x-o.X[x.from],u.z-o.Z[x.from])/(p||1)*p,this.pos(x,1),!this.cars.some(g=>Math.hypot(g.x-x.x,g.z-x.z)<12)){this.cars.push(x);return}}}off(t){let e=t.w,n=e.c===2||e.c===4?2.6:.4,i=e.one?e.w-n-.6:e.w/2-n-.3,r=Math.max(1,Math.round(i/3.3)),o=Math.min(r-1,Math.floor(t.lane*r)),c=i/r;return e.one?e.w/2-.3-c*(o+.5):-c*(o+.5)-.1}pos(t,e){let n=this.g,i=n.X[t.from],r=n.Z[t.from],o=n.X[t.to],c=n.Z[t.to],a=Math.hypot(o-i,c-r)||1,l=(o-i)/a,h=(c-r)/a,f=Ut(t.s/a,0,1),u=this.off(t),d=i+l*t.s+h*u,m=r+h*t.s-l*u,x=e>=1?1:1-Math.exp(-e*Math.max(2.2,t.v*.55)),p=t.x,g=t.z;t.x=Ye(t.x,d,x),t.z=Ye(t.z,m,x),t.y=Ye(t.y,n.H[t.from]+(n.H[t.to]-n.H[t.from])*f,x);let v=Math.atan2(l,h);t.yaw=e>=1?v:fe(t.yaw+fe(v-t.yaw)*(1-Math.exp(-e*Math.min(6,.4+t.v*.5)))),t.L=a}next(t){let e=this.g,n=[],i=Math.atan2(e.X[t.to]-e.X[t.from],e.Z[t.to]-e.Z[t.from]);for(let[c,a]of e.adj[t.to]){let l=e.ways[c];if(!(l.c>8||l.w<5))for(let h of[a+1,a-1]){if(h<0||h>=l.n.length||l.one&&h<a||l.n[h]===t.from)continue;let f=l.n[h],u=Math.abs(fe(Math.atan2(e.X[f]-e.X[t.to],e.Z[f]-e.Z[t.to])-i));u>2.3||n.push([l,f,u,(l===t.w?4:1)*(u<.4?3:1)*(l.c<=6?1.6:.7)])}}if(!n.length)return!1;let r=this.r()*n.reduce((c,a)=>c+a[3],0),o=n[0];for(o of n)if((r-=o[3])<=0)break;return t.from=t.to,t.to=o[1],t.w=o[0],t.turn=o[2],!0}update(t,e,n,i){let r=this.q.cars,o=this.g;if(this.t+=t,this.cars.length<r)for(let c=0;c<(this.boot?1:40);c++)this.spawn(e.x,e.z,0,0,this.boot?170:40);this.boot=1;for(let c=this.cars.length-1;c>=0;c--){let a=this.cars[c];if(Math.hypot(a.x-e.x,a.z-e.z)>470){this.cars.splice(c,1);continue}let h=a.cruise,f=Math.sin(a.yaw),u=Math.cos(a.yaw),d=(g,v,_,M,S,b=1.15)=>{let y=g-a.x,T=v-a.z,D=y*f+T*u,E=Math.abs(y*u-T*f);if(D>0&&D<34&&E<a.hw+b&&Math.abs(S-a.y)<3){let U=D-_-a.hl-1.6;h=Math.min(h,U<.4?0:Math.min(a.cruise,M+U*.55))}};for(let g of this.cars)g!==a&&Math.abs(g.x-a.x)<40&&Math.abs(g.z-a.z)<40&&Math.abs(fe(g.yaw-a.yaw))<1.2&&d(g.x,g.z,g.hl,g.v,g.y);for(let g of this.bikes||[])Math.abs(g.x-a.x)<24&&Math.abs(g.z-a.z)<24&&d(g.x,g.z,.9,Math.max(0,g.v*Math.cos(fe(g.yaw-a.yaw))),g.y,.42);if(d(e.x,e.z,.9,Math.max(0,e.v*Math.cos(fe(e.yaw-a.yaw))),e.y),Math.abs(e.z-a.z)+Math.abs(e.x-a.x)<30){let g=e.x+Math.sin(e.yaw)*e.v*.8,v=e.z+Math.cos(e.yaw)*e.v*.8;d(g,v,.9,0,e.y)}let m=a.L-a.s;if(o.signal(a.to)&&o.adj[a.to].length>1&&m<38){let g=lh(a.yaw,i),v=12;g>0&&m>v-5&&!(g===1&&m<16)&&(h=Math.min(h,Math.max(0,(m-v)*.6)))}m<14&&this.g.adj[a.to].length>2&&(h=Math.min(h,6.5));let x=h<a.v?-Math.min(7,(a.v-h)*2.6):Math.min(2,(h-a.v)*.9);a.v=Math.max(0,a.v+x*t),a.brk=x<-.7||a.v<.3,a.s+=a.v*t;let p=0;for(;a.s>=a.L&&p++<6;){if(a.s-=a.L,!this.next(a)){a.s=1e9;break}a.L=Math.hypot(o.X[a.to]-o.X[a.from],o.Z[a.to]-o.Z[a.from])||.1}if(a.s>1e8){this.cars.splice(c,1);continue}this.pos(a,t)}for(let c in this.pools)this.pools[c].forEach(a=>a.begin());this.lights=[];for(let c of this.cars){let a=Math.hypot(c.x-n.x,c.z-n.z),l=this.pools[c.type][a<42?0:1],h=l.add(c.x,c.y+(c.y>.3?.02:0),c.z,c.yaw,1);h>=0&&l.ms.forEach(f=>{f.material.isMeshPhysicalMaterial&&f.instanceColor.array.set(c.col,h*3)}),c.y<1.5&&a<170&&this.lights.push(c)}for(let c in this.pools)this.pools[c].forEach(a=>a.end())}};var hM=`
uniform highp sampler2D tB; uniform vec3 uB; attribute vec4 sk4; attribute vec4 sw4; attribute float ao; attribute vec4 anim; varying float vAo; varying vec4 vAn;
mat4 bm(int b,int r){ivec2 p=ivec2(b*3,r); vec4 a=texelFetch(tB,p,0),c=texelFetch(tB,p+ivec2(1,0),0),d=texelFetch(tB,p+ivec2(2,0),0); return mat4(a.x,c.x,d.x,0.,a.y,c.y,d.y,0.,a.z,c.z,d.z,0.,a.w,c.w,d.w,1.);}
vec3 skP,skN; void skin4(vec3 p,vec3 n){float N=uB.y; float f=fract(anim.x)*N; int c=int(anim.y+.5)*int(N); int a=c+int(f),b=c+int(mod(floor(f)+1.,N)); float t=fract(f); mat4 m=mat4(0.);
 for(int i=0;i<4;i++){float w=sw4[i]; if(w>.002){int k=int(sk4[i]+.5); m+=(bm(k,a)*(1.-t)+bm(k,b)*t)*w;}} skP=(m*vec4(p,1.)).xyz; skN=mat3(m)*n;}`,uM=[[.16,.17,.15],[.3,.1,.07],[.08,.1,.16],[.42,.36,.27],[.05,.05,.055],[.55,.53,.49],[.13,.2,.21],[.36,.24,.13],[.24,.25,.27],[.1,.16,.11],[.45,.3,.28],[.62,.58,.5],[.8,.5,.03],[.03,.27,.62]],hh=[[.03,.03,.035],[.04,.07,.15],[.35,.04,.04],[.05,.05,.055],[.55,.52,.46],[.05,.16,.14],[.42,.24,.04],[.2,.21,.23]],Eo=class{static load(t,e){return Promise.all(e.map(async n=>{let i=await Vn(`assets/p${n}.bin`,!0),r=new DataView(i),o=[...Array(8)].map((x,p)=>r.getUint32(p*4,!0)),c=[...Array(8)].map((x,p)=>r.getFloat32(32+p*4,!0)),a=64,l=[];for(let[x,p]of[[o[0],o[1]],[o[2],o[3]]]){let g=i.slice(a,a+x*24);a+=x*24;let v=new Uint32Array(i.slice(a,a+p*4));a+=p*4,l.push([g,v,x])}let h=o[4],f=o[5],u=o[6],d=new Uint16Array(i,a,u*f*h*12),m=new Float32Array(i.slice(a+d.byteLength,a+d.byteLength+32));return{id:n,lods:l,nb:h,N:f,C:u,m:d,ex:m,dur:c[0],stride:c[1],hu:[c[2],c[3],c[4]],h5:[c[5],c[6],c[7]],c:t["p"+n+"c"],n:t["p"+n+"n"]}}))}constructor(t,e,n,i,r,o){Object.assign(this,{g:n,q:i,w:r,list:[],D:e,guests:[]}),this.kinds=e.map((_,M)=>{let S=new ei(_.m,_.nb*3,_.N*_.C,sn,tn);S.needsUpdate=!0;let b=D=>{D.uniforms.tB={value:S},D.uniforms.uB={value:new G(_.nb,_.N,_.C)},D.vertexShader=D.vertexShader.replace("#include <common>",`#include <common>
`+hM).replace("void main() {",`void main() {
skin4(position*2.1844667,normal);vAo=ao;vAn=anim;`).replace("#include <beginnormal_vertex>","vec3 objectNormal=skN;").replace("#include <begin_vertex>","vec3 transformed=skP;")},y=Ot(new Pe({map:_.c,roughness:.85,alphaTest:.45,side:me,sheen:.35,sheenRoughness:.7,sheenColor:new Lt(.5,.5,.5)}),D=>{b(D),D.uniforms.tN2={value:_.n},D.uniforms.uTops={value:uM.map(E=>new G(...E))},D.fragmentShader=D.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
uniform sampler2D tN2;uniform vec3 uTops[14];varying float vAo;varying vec4 vAn;float gSkin;`).replace("#include <map_fragment>",`#include <map_fragment>
            vec3 nt=texture2D(tN2,vMapUv).rgb; gSkin=step(vMapUv.x,.5)*step(vMapUv.y,.6667); float l0=dot(diffuseColor.rgb,vec3(.3,.55,.15)); vec3 top=uTops[int(vAn.z+.5)]; diffuseColor.rgb=mix(diffuseColor.rgb,top*(l0/.147)*.95,nt.b); float a0=clamp(vAo*1.12,0.,1.); diffuseColor.rgb*=mix(a0*a0*.35+.65*a0,1.,gSkin*.35);`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(.86,.50,gSkin); if(vMapUv.y>.6667&&vMapUv.x<.25)roughnessFactor=.45; if(vMapUv.y>.6667&&vMapUv.x>.25&&vMapUv.x<.5)roughnessFactor=.42; roughnessFactor=mix(roughnessFactor,roughnessFactor*.75,uWet);").replace("#include <normal_fragment_maps>","{vec3 p1=dFdx(-vViewPosition),p2=dFdy(-vViewPosition);vec2 u1=dFdx(vMapUv),u2=dFdy(vMapUv);vec3 q1=cross(p2,normal),q2=cross(normal,p1);vec3 tt=q1*u1.x+q2*u2.x,bb=q1*u1.y+q2*u2.y;float sc=inversesqrt(max(dot(tt,tt),max(dot(bb,bb),1e-20)));vec2 nm=(nt.rg*2.-1.)*(1.-gSkin)*1.25;nm.x=nm.x;float px2=length(u1)*2048.;float wv=smoothstep(1.2,.25,px2)*(1.-gSkin)*step(vMapUv.y,.6667);vec2 w=vMapUv*vec2(2048.,1536.);nm+=wv*.16*vec2(sin(w.x*2.1+w.y*1.05),sin(w.y*2.1));if(length(u1)+length(u2)>2e-6)normal=normalize(tt*sc*nm.x-bb*sc*nm.y+normal);}").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
float aa=clamp(vAo*1.1,0.,1.);reflectedLight.indirectDiffuse*=aa;reflectedLight.indirectSpecular*=aa*aa;
#if NUM_DIR_LIGHTS > 0
reflectedLight.directDiffuse+=gSkin*directLight.color*diffuseColor.rgb*vec3(.085,.022,.012)*smoothstep(-.45,.35,dot(gWN,uSun))*(1.-smoothstep(.2,.9,dot(gWN,uSun)));
#endif`)},"person"),T=new Ds;return T.onBeforeCompile=b,T.customProgramCacheKey=()=>"persond",{D:_,L:_.lods.map(([D,E,U],O)=>{let w=new re,C=new yi(new Int8Array(D),24),N=new yi(new Int16Array(D),12),R=new yi(new Uint16Array(D),12),A=new yi(new Uint8Array(D),24);w.setAttribute("position",new Yn(N,3,0,!0)),w.setAttribute("ao",new Yn(N,1,3,!0)),w.setAttribute("normal",new Yn(C,3,8,!0)),w.setAttribute("uv",new Yn(R,2,6,!0)),w.setAttribute("sk4",new Yn(A,4,16,!1)),w.setAttribute("sw4",new Yn(A,4,20,!0)),w.setIndex(new Zt(E,1));let P=O?36:12,F=new Ke(new Float32Array(P*4),4);F.setUsage(Wi),w.setAttribute("anim",F);let B=new $e(t,[[w,y]],P,!0);return B.ms[0].customDepthMaterial=T,B.ms[0].userData.near=1,{P:B,an:F}})}});let c=[],a=[],l=[],h=9,f=48,u=.54;for(let _=0;_<=h;_++)for(let M=0;M<=f;M++){let S=M/f*Math.PI*2,b=_/h,y=Math.abs(M/f*8%1-.5)*2,T=u*b*(1-.055*(1-y)*b),D=.6+.2*Math.cos(b*1.45)-.032*(1-y*y)*b*b;if(c.push(Math.cos(S)*T,D,Math.sin(S)*T),l.push(Math.cos(S)*b*.8,1-b*.45,Math.sin(S)*b*.8),_<h&&M<f){let E=_*(f+1)+M;a.push(E,E+f+2,E+1,E,E+f+1,E+f+2)}}let d=new re;d.setAttribute("position",new Vt(c,3)),d.setAttribute("normal",new Vt(l,3)),d.setIndex(a);let m=Ot(new Yt({roughness:.38,side:me}),_=>{_.fragmentShader=_.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
if(!gl_FrontFacing)reflectedLight.indirectDiffuse*=1.5;`)},"umb"),x=Ot(new Yt({color:7830142,roughness:.3,metalness:.9}));this.um=new $e(t,[[d,m],[new Xt(.007,.007,.92,8).translate(0,.37,0),x]],60,!0,!0),this.um.ms.forEach(_=>{_.layers.enable(0),_.userData.near=1}),this.kinds.forEach(_=>_.L[0].P.ms[0].layers.enable(0)),this.M=new At,this.e=new Fn;let p=(_,M)=>{let S=new $e(t,ua(o,_),M,!0);return S.ms.forEach(b=>b.userData.near=1),S};this.pram=p("pram",8),this.broom=p("broom",4),this.piles=[],this.uid=1;let g=new Map(e.map((_,M)=>[_.id,M])),v=_=>_.filter(M=>g.has(M));this.ix=g,this.men=v([0,2,4,6]),this.women=v([1,3,5,7]),this.kids=v([10,11]),this.old=v([12,13]),this.v0=[new G,new G,new G,new G]}party(t,e){let n=l=>l[Math.random()*l.length|0],i=()=>n(Math.random()<.5?this.men:this.women),r=()=>this.old.length&&Math.random()<.5?n(this.old):i(),o=Math.random(),c=n(this.kids),a=Math.random()<.5;if(o<.4)return{m:[[Math.random()<.16&&this.old.length?n(this.old):i(),0,0,Math.random()<.75?1:0]]};if(o<.62){let[l,h]=a?[n(this.men),n(this.women)]:[n(this.women),n(this.men)];return{v:1.02,m:[[l,0,3,5],[h,.575,4,4]]}}return o<.79?{v:.92,m:[[r(),0,3,5],[c,.535,4,4]]}:o<.86?{v:.9,m:[[c,0,7,7],[n(this.women),.535,4,4],[n(this.men),-.535,3,5]]}:o<.92&&!e?{v:.95,pram:1,m:Math.random()<.55?[[i(),0,6,6],[i(),.72,0,0]]:[[i(),0,6,6]]}:t&&o<.955&&this.ix.has(8)?{v:1,m:[[8,0,0,0],[8,.74,0,0]]}:this.old.length>1&&o<.965?{v:.78,m:[[12,0,0,1],[13,.66,0,1]]}:{v:1.05,m:[[i(),0,0,1],[i(),.7,0,1],...t&&Math.random()<.4?[[i(),-.7,0,1]]:[]]}}body(t,e,n,i,r,o){let c=this.kinds[t].L[o<this.q.pedLod?0:1],a=c.P.mat(e);a<0&&(c=this.kinds[t].L[1],a=c.P.mat(e)),a>=0&&c.an.set([n,i,r,0],a*4)}slot(t,e,n=t.yaw){return[t.x+Math.cos(n)*e,t.z-Math.sin(n)*e]}fits(t,e,n,i,r,o){let c={x:t,z:e};for(let a of i){let[l,h]=this.slot(c,a[1],n);if(!this.ok(l,h,r))return!1}return!o||this.ok(t+Math.sin(n)*1.05,e+Math.cos(n)*1.05,.22)}person(t,e){let n=t>=8?.99+Math.random()*.03:(t%2?1.02:1.045)+Math.random()*(e.solo?.05:.02);return{id:t,kind:this.ix.get(t),ph:Math.random(),rate:.93+Math.random()*.14,sc:n,top:Math.random()*12|0,um:Math.random()*hh.length|0,vis:0,yaw:0,...e}}posts(t,e){let n=this.list.filter(c=>c.post),i=this.shops,r=this.boot,o=this.q.peds>30?7:2;if(i&&this.ix.has(8)){let c=n.filter(h=>h.id===8).length,a=Math.floor(t.x/60),l=Math.floor(t.z/60);for(let h=-1;h<=1;h++)for(let f=-1;f<=1;f++)for(let u of i.grid.get(a+h+"_"+(l+f))||[]){if(c>=o||!(u.cat===4?u.k%2===0:u.cat===3?u.k%3===0:u.cat===5&&u.k%11===0)||n.some(v=>v.sid===u.i||Math.hypot(v.x-u.x,v.z-u.z)<14))continue;let d=Math.hypot(u.x-t.x,u.z-t.z);if(d>88||r&&d<26)continue;let m=Math.max(.5,u.w/2-.5),x=u.x+Math.sin(u.yaw)*1.05+Math.cos(u.yaw)*m,p=u.z+Math.cos(u.yaw)*1.05-Math.sin(u.yaw)*m;if(!this.ok(x,p,.18))continue;let g=this.person(8,{post:1,sid:u.i,x,z:p,yaw:u.yaw,clip:2,g:this.uid++});this.list.push(g),n.push(g),c++}}if(!e&&this.ix.has(9)&&!n.some(c=>c.id===9)&&this.trees?.length)for(let c=0;c<6;c++){let a=this.trees[Math.random()*this.trees.length|0],l=Math.hypot(a[1]-t.x,a[2]-t.z),h=Math.random()*6.28,f=a[1]+Math.cos(h)*1.6,u=a[2]+Math.sin(h)*1.6,d=Math.random()*6.28;if(l<(r?24:9)||!this.ok(f,u,.3)||!this.ok(f+Math.sin(d)*.95,u+Math.cos(d)*.95,.3))continue;let m=this.person(9,{post:1,x:f,z:u,yaw:d,clip:2,g:this.uid++});this.list.push(m);break}this.piles=this.list.filter(c=>c.id===9&&c.post).map(c=>({id:c.g,x:c.x+Math.sin(c.yaw+.75)*1.25,z:c.z+Math.cos(c.yaw+.75)*1.25}))}ok(t,e,n=.32){let i=this.w.ground;for(let[c,a]of[[0,0],[n,0],[-n,0],[0,n],[0,-n]]){let l=i.kindAt(t+c,e+a);if(l<=0||l>5)return!1}let r=!1,o=()=>{r=!0};return this.w.walls(t,e,.42,o),i.solids(t,e,.22,o),!r}lane(t,e,n,i,r,o){let c=this.g,a=c.X[n]-c.X[e],l=c.Z[n]-c.Z[e],h=Math.hypot(a,l)||1,f=t.c<=6,u=t.c>=11?(o-.5)*Math.max(1,t.w-1.6):r*(t.w/2+(f?1.85+o*2.1:1.75+o*.95));return[c.X[e]+a*i+l/h*u,c.Z[e]+l*i-a/h*u,a/h,l/h,h]}update(t,e,n,i){let r=this.g,o=te.uNight.value>0,c=0;if(this.mt=(this.mt||0)-t,this.mt<0){this.mt=1.2;let l=r.nearest(e.x,e.z,h=>h.c>=2&&h.c<=12,1);this.mall=!!l&&l.w.c===11&&l.d<40,this.posts(e,o)}let a=this.q.peds*(this.mall?1.4:1);for(;this.list.length<a&&c++<(this.boot?3:500);){let l=Math.random()*6.283,h=(this.boot?50:7)+Math.random()*70,f=r.nearest(e.x+Math.cos(l)*h,e.z+Math.sin(l)*h,U=>U.c>=2&&U.c<=12&&U.c!==10,1);if(!f||f.d>30||f.h>.2)continue;let u=Math.random()<.5?1:-1,d=Math.random(),m=f.w.n[f.k],x=f.w.n[f.k+1],[p,g,v,_]=this.lane(f.w,m,x,f.t,u,d),M=this.party(f.w.c===11,o),S=Math.random()<.5?1:-1,b=Math.atan2(v*S,_*S);if(Math.hypot(p-e.x,g-e.z)<5||!this.fits(p,g,b,M.m,.3,M.pram)||this.list.some(U=>Math.abs(U.x-p)+Math.abs(U.z-g)<2.2))continue;let y=this.uid++,T=M.m.length===1,D=Math.random()*hh.length|0,E=null;for(let[U,O,w,C]of M.m){let[N,R]=this.slot({x:p,z:g},O,b),A=this.person(U,{solo:T,g:y,x:N,z:R,yaw:b,um:T?D:Math.random()*hh.length|0,day:w,wet:C,clip:o?C:w});E?(A.lead=E,A.off=O,E.mem.push(A)):(E=A,Object.assign(A,{w:f.w,k:f.k,t:f.t,dir:S,sd:u,of:d,v:M.v,pram:M.pram,m:M.m,mem:[],first:1}),T&&Math.random()<.2&&(A.clip=2)),this.list.push(A)}}this.boot=1,this.kinds.forEach(l=>l.L.forEach(h=>h.P.begin()));for(let l of[this.um,this.pram,this.broom])l.begin();for(let l of this.list){let h=this.D[l.kind],f=Math.hypot(l.x-e.x,l.z-e.z)>140;if(l.post){l.ph+=t/(l.id===9?2.5:11),(f||o&&l.id===9)&&(l.dead=1);continue}if(l.lead)continue;if(f){l.dead=1;continue}l.clip!==2&&(l.clip=o?l.wet:l.day);let u=l.v||h.stride*l.sc/h.dur*l.rate,d=0;if(l.clip!==2){let x=l.w,[p,g,v,_,M]=this.lane(x,x.n[l.k],x.n[l.k+1],l.t,l.sd,l.of),S=Math.atan2(v*l.dir,_*l.dir);l.first&&(l.yaw=S);let b=p-l.x,y=g-l.z,T=b*_*l.dir-y*v*l.dir,D=S+Ut(T*.35,-.45,.45),E=l.x-e.x,U=l.z-e.z,O=Math.hypot(E,U);O<3.6&&Math.sin(l.yaw)*-E+Math.cos(l.yaw)*-U>0&&(D+=(Math.sin(l.yaw)*U-Math.cos(l.yaw)*E>0?-1:1)*.5*(1-O/3.6));let w=l.mem.length?2.3:1.5;for(let X of this.list)if(X.g!==l.g){let K=X.x-l.x,W=X.z-l.z;if(K>w||K<-w||W>w||W<-w)continue;let J=Math.hypot(K,W);J<w&&J>.01&&(Math.sin(l.yaw)*K+Math.cos(l.yaw)*W)/J>.3&&(D+=(Math.sin(l.yaw)*W-Math.cos(l.yaw)*K>0?-1:1)*.45*(w-J))}let C=fe(D-l.yaw),N=Math.abs(C)>.9?.35:1;l.yaw=fe(l.yaw+Ut(C*3,l.mem.length?-1.5:-2.4,l.mem.length?1.5:2.4)*t);let R=u*N,A=l.x+Math.sin(l.yaw)*R*t,P=l.z+Math.cos(l.yaw)*R*t,F=(X,K,W)=>{A+=X*W,P+=K*W};this.w.walls(A,P,.34,F),this.w.ground.solids(A,P,.26,F);for(let X of l.mem){let[K,W]=this.slot({x:A,z:P},X.off,l.yaw),J=(rt,ut,tt)=>F(rt,ut,Math.min(tt,.03));this.w.walls(K,W,.34,J),this.w.ground.solids(K,W,.26,J)}let B=this.w.cross(l.x,l.z,A,P);l.chk=(l.chk||0)-t;let V=!1;if(l.chk<=0){if(l.chk=.22+Math.random()*.08,V=!this.fits(l.x+Math.sin(S)*1.15,l.z+Math.cos(S)*1.15,S,l.m,.22,l.pram),this.ok(l.x,l.z,.12))l.vis=0;else if(++l.vis>2){l.dead=1;continue}}V&&i-(l.last||-9)>2.5?(l.dir=-l.dir,l.last=i,l.jam=(l.jam||0)+1,l.jam>4&&(l.dead=Math.hypot(l.x-e.x,l.z-e.z)>25?1:0)):V&&i-l.last>1.2?l.mem.length||l.pram?Math.hypot(l.x-e.x,l.z-e.z)>25&&(l.dead=1):(l.clip=2,l.ph=Math.random()):i-(l.last||0)>12&&(l.jam=0),!B&&this.w.ground.kindAt(A,P)>0&&(d=Math.hypot(A-l.x,P-l.z)/t,d=Math.min(d,R),l.x=A,l.z=P,l.t+=(Math.sin(l.yaw)*v+Math.cos(l.yaw)*_)*R*t/M),l.t>1?l.k+2<x.n.length?(l.k++,l.t=0):(l.t=1,l.dir=-1):l.t<0&&(l.k>0?(l.k--,l.t=1):(l.t=0,l.dir=1)),l.ph+=d*t/(h.stride*l.sc)}else l.ph+=t/6.5;if(l.first=0,!t)continue;for(let x of l.mem){let[p,g]=this.slot(l,x.off),v=this.D[x.kind],_=p-x.x,M=g-x.z,S=Math.hypot(_,M),b=(u*1.7+.5)*t;S>b&&(_*=b/S,M*=b/S);let y=x.x+_,T=x.z+M,D=(E,U,O)=>{y+=E*O,T+=U*O};this.w.walls(y,T,.3,D),this.w.ground.solids(y,T,.24,D),!this.w.cross(x.x,x.z,y,T)&&this.w.ground.kindAt(y,T)>0&&(x.ph+=Math.min(Math.hypot(y-x.x,T-x.z),u*1.7*t)/(v.stride*x.sc),x.x=y,x.z=T),x.gap=Math.hypot(p-x.x,g-x.z),x.yaw=fe(x.yaw+Ut(fe(l.yaw-x.yaw)*5,-3,3)*t),x.gap>2.5&&(l.dead=Math.hypot(l.x-e.x,l.z-e.z)>20?1:l.dead)}let m=l.mem.some(x=>x.gap>.22);for(let x of l.mem)x.clip=m&&!(o&&x.wet===1)?0:o?x.wet:x.day;m&&!l.pram&&l.clip>2&&(l.clip=o?1:0)}this.list.some(l=>l.dead||l.lead?.dead)&&(this.list=this.list.filter(l=>!l.dead&&!l.lead?.dead));for(let l of this.list){let h=Math.hypot(l.x-n.x,l.z-n.z),f=this.D[l.kind];if(h<(l.id>9&&l.id<12?1.1:1.5))continue;let u=this.kinds[l.kind].L[h<this.q.pedLod?0:1],d=u.P.add(l.x,.13,l.z,l.yaw,l.sc);d<0&&(u=this.kinds[l.kind].L[1],d=u.P.add(l.x,.13,l.z,l.yaw,l.sc)),d>=0&&u.an.set([l.ph,l.clip,l.top,0],d*4);let m=Math.sin(l.yaw),x=Math.cos(l.yaw);if(l.clip===1||l.clip===5){let p=l.clip===5,g=p?f.h5:f.hu,v=l.x+(g[0]*x+g[2]*m)*l.sc,_=l.z+(-g[0]*m+g[2]*x)*l.sc;this.e.set(.1+.02*Math.sin(l.ph*12.57),l.yaw,(p?-.3:-.13)+.012*Math.sin(l.ph*6.28),"YXZ"),this.M.makeRotationFromEuler(this.e),p&&this.M.scale(this.v0[0].set(1.32,1.06,1.32)),this.M.setPosition(v,.13+g[1]*l.sc+.012*Math.sin(l.ph*12.57),_);let M=this.um.mat(this.M);M>=0&&this.um.ms[0].instanceColor.array.set(hh[l.um],M*3)}if(l.pram&&this.pram.add(l.x+m*.87*l.sc,.13,l.z+x*.87*l.sc,l.yaw,1),l.id===9&&l.clip===2){let p=l.ph%1*6.28318,g=Math.sin(p),v=Math.max(0,-Math.cos(p)),[_,M,S,b]=this.v0,y=l.sc;_.set(-.14+.05*g,1.3,.16).multiplyScalar(y),M.set(.42*g,.03+.1*v,.86-.1*g*g).multiplyScalar(y),S.copy(_).sub(M);let T=S.length();S.normalize(),b.set(1,0,0).cross(S).normalize();let D=new G().crossVectors(S,b),E=new At().makeRotationY(l.yaw);this.M.makeBasis(D,S,b).setPosition(M).premultiply(E),this.M.scale(_.set(1,Math.max(.8,T/1.5),1));let U=this.M.elements;U[12]+=l.x,U[13]+=.13,U[14]+=l.z,this.broom.mat(this.M)}}for(let l of this.guests)l.draw(this,n);this.kinds.forEach(l=>l.L.forEach(h=>{h.P.end(),h.an.needsUpdate=!0}));for(let l of[this.um,this.pram,this.broom])l.end()}};var f0=[[.02,.2,.5],[.74,.46,.02],[.02,.44,.38],[.035,.035,.04],[.5,.5,.5],[.32,.03,.03],[.05,.1,.07],[.55,.5,.4]],fM=[[.72,.72,.7],[.03,.03,.035],[.3,.33,.36],[.42,.02,.02],[.02,.16,.4],[.55,.5,.36],[.24,.45,.42],[.62,.3,.3]],dM=[[.62,.62,.6],[.03,.03,.035],[.4,.02,.02],[.55,.3,.32],[.05,.15,.35],[.3,.32,.34]],pM=[[.03,.1,.32],[.42,.05,.22],[.05,.28,.22],[.5,.4,.04],[.28,.29,.31],[.3,.1,.36]],Jf={y:[.8,.5,.03],b:[.02,.22,.56],k:[.05,.05,.055]},mM=s=>{let t=s&32768?-1:1,e=s>>10&31,n=s&1023;return t*(e?2**(e-15)*(1+n/1024):n/1024*2**-14)},gM=s=>s.replace(/\.\d+$/,"");function uh(s,t,e=[0,0,0],n){s.updateWorldMatrix(!0,!0);let i=s.matrixWorld.clone().invert(),r=new Map,o=new At().makeTranslation(-e[0],-e[1],-e[2]);for(let c of t)s.getObjectByName(c)?.traverse(a=>{if(!a.isMesh)return;let l=a.geometry.clone().applyMatrix4(new At().multiplyMatrices(i,a.matrixWorld).premultiply(o));for(let f in l.attributes)["position","normal","uv"].includes(f)||l.deleteAttribute(f);l.attributes.uv||l.setAttribute("uv",new Zt(new Float32Array(l.attributes.position.count*2),2));let h=gM(a.material.name);r.set(h,[...r.get(h)||[],l]),n.src[h]||=a.material});return[...r].map(([c,a])=>[a.length>1?Ne(a.map(l=>(l.index||l.setIndex([...Array(l.attributes.position.count).keys()]),l))):a[0],n(c)])}var xM={taillight:"vec3(6.,.12,.06)*(.12+uNight)",headlight:"vec3(6.,5.6,4.6)*(.05+uNight)",screen:"vec3(.10,.42,.50)*(.5+uNight)",reflector:"vec3(.9,.25,.02)*uNight*.4",cbulb:"vec3(1.,.62,.28)*(.35+9.*uNight)",cartsign:"diffuseColor.rgb*uNight*.55",cember:"vec3(1.,.18,.02)*(.5+1.2*uNight)*(.8+.2*sin(uTime*5.))"};function d0(){let s={},t=e=>s[e]||=(()=>{let n=t.src[e],i=["paint","helmet","dbox","poncho"].includes(e);if(e==="visor")return Ot(new Yt({color:461066,roughness:.06,side:me}),null,"vz");if(e==="cglass")return Ot(new Yt({color:10466484,roughness:.05,transparent:!0,opacity:.16,depthWrite:!1}),null,"cgl");let r=i?e==="poncho"?new Pe({roughness:.38,side:me,clearcoat:.4,clearcoatRoughness:.3}):new Pe({roughness:e==="dbox"?.7:.3,clearcoat:e==="dbox"?0:1,clearcoatRoughness:.08}):n.clone();r.name=e,r.map&&(r.map.anisotropy=8),["ccream","sage","cred","cyel","cblue","cgreen","cdark","cartsign","crepe"].includes(e)&&(r.side=me);let o=xM[e];return Ot(r,o&&(c=>{c.fragmentShader=c.fragmentShader.replace("#include <emissivemap_fragment>",`totalEmissiveRadiance+=${o};`)}),"cy"+e+(r.map?"m":""))})();return t.src={},t}var Ro={bike:{R:.345,f:[0,.345,.62],r:[0,.345,-.45],c:[0,.285,0]},ebike:{R:.232,f:[0,.232,.68],r:[0,.232,-.56]}},fh=class s{constructor(t,e,n,i,r,o,c){Object.assign(this,{g:i,q:r,w:o,list:[],t:0});let a=(d,m,x,p,g=!0)=>{let v=new $e(t,uh(d,m,p,c),x,!0,g);return v.ms.forEach(_=>{_.userData.near=1,_.layers.enable(0)}),v},[l,h]=e,[f,u]=r.cyc>12?[10,34]:[4,16];this.P={bike:[a(l,["bike_frame","bike_steer"],f),a(n,["bike_lo"],u)],ebike:[a(h,["bike_frame","bike_steer"],f),a(n,["ebike_lo"],u)]},this.W={bike:a(l,["wheel_front"],f*2,Ro.bike.f),ebike:a(h,["wheel_front"],f*2,Ro.ebike.f)},this.crank=a(l,["crank"],f,Ro.bike.c),this.pedal=a(l,["pedal_a"],f*2,[-.118,.115,0]),this.hel=a(n,["helmet"],40),this.box=a(n,["dbox"],20),this.lab={y:a(n,["dlabel_y"],12),b:a(n,["dlabel_b"],12)},this.capes=new Map,uh(n,["poncho"],[0,0,0],c),this.scene=t,this.mat=c,this.all=[...this.P.bike,...this.P.ebike,this.W.bike,this.W.ebike,this.crank,this.pedal,this.hel,this.box,this.lab.y,this.lab.b],this.M=new At,this.A=new At,this.B=new At,this.e=new Fn,this.v=new G,this.heads=new Map}reset(){this.list.length=0,this.boot=0}static ok(t){return t.c>=2&&t.c<=13&&t.c!==11&&t.c!==12&&t.c!==10&&t.w>=3}off(t,e){return e.c<=4?Math.max(1.2,e.w/2-.55-t.of*1.35):Math.max(.5,e.w/2-.5-t.of*.25)}pick(t,e,n){let i=this.g,r=Math.atan2(i.X[e]-i.X[t],i.Z[e]-i.Z[t]),o=[];for(let[a,l]of i.adj[e]){let h=i.ways[a];if(s.ok(h))for(let f of[l+1,l-1]){if(f<0||f>=h.n.length||h.one&&f<l||h.n[f]===t)continue;let u=h.n[f],d=Math.abs(fe(Math.atan2(i.X[u]-i.X[e],i.Z[u]-i.Z[e])-r));d>2.2||o.push([h,u,(h===n?5:1)*(d<.4?3:1)*(h.c===9?.25:1)])}}if(!o.length)return null;let c=Math.random()*o.reduce((a,l)=>a+l[2],0);for(let a of o)if((c-=a[2])<=0)return a;return o[0]}extend(t){let e=this.g,n=this.pick(t.a,t.b,t.w),i=e.X[t.b]-e.X[t.a],r=e.Z[t.b]-e.Z[t.a],o=Math.hypot(i,r)||1,c=i/o,a=r/o,l=this.off(t,t.w),h=e.X[t.b],f=e.Z[t.b],u=e.signal(t.b)&&e.adj[t.b].length>1;if(!n){t.path.push({x:h-a*l,z:f+c*l,h:e.H[t.b],w:t.w,end:1}),t.end=1;return}let d=e.X[n[1]]-h,m=e.Z[n[1]]-f,x=Math.hypot(d,m)||1,p=d/x,g=m/x,v=this.off(t,n[0]),_=c*g-a*p,M,S;if(Math.abs(_)<.3){let b=(l+v)/2,y=-(a+g),T=c+p,D=Math.hypot(y,T)||1;M=h+y/D*b,S=f+T/D*b}else{let b=h-a*l,y=f+c*l,T=h-g*v,D=f+p*v,E=Ut(((T-b)*g-(D-y)*p)/_,-14,14);M=b+c*E,S=y+a*E}t.path.push({x:M,z:S,h:e.H[t.b],w:t.w,sig:u,right:_>.5,turn:Math.abs(_)>.5}),t.a=t.b,t.b=n[1],t.w=n[0]}spawn(t,e,n){let i=this.g;for(let r=0;r<10;r++){let o=Math.random()*6.283,c=e+Math.random()*(n-e),a=i.nearest(t.x+Math.cos(o)*c,t.z+Math.sin(o)*c,s.ok,1);if(!a||a.d>40||a.h>.3)continue;let l=a.w,h=l.one||Math.random()<.5?1:-1,f=Math.random(),u=f<.42?"bike":"ebike",d=u==="ebike"&&Math.random()<.36?Math.random()<.6?"y":"b":null,m=this.peds,x=y=>y[Math.random()*y.length|0];if(l.c===9&&Math.random()<.6)continue;let p=Math.random()<(d?.92:.5),g=u==="bike"&&Math.random()<.14&&m.ix.has(12)?12:x(p?m.men:m.women),v={type:u,id:g,kind:m.ix.get(g),del:d,w:l,of:Math.random(),a:l.n[h>0?a.k:a.k+1],b:l.n[h>0?a.k+1:a.k],path:[],sc:1+Math.random()*.03,ph:Math.random(),wa:0,v:3,yaw:0,lean:0,sh:0,hl:u==="bike"?.85:.8,hw:.3,cruise:u==="bike"?g===12?2.9:3.4+Math.random()*1.9:(d?6.2:5.2)+Math.random()*1.2,top:d?d==="y"?12:13:Math.random()*12|0,col:x(u==="bike"?Math.random()<.55?f0.slice(0,3):f0:fM),hat:u==="ebike"?Math.random()<.96:Math.random()<.12,hc:d?Jf[d]:x(dM),cape:Math.random()<(u==="ebike"?.72:.5)?x(pM):null,box:d?Jf[d]:u==="ebike"&&Math.random()<.12?Jf.k:null,stop:10.5+Math.random()*3,wait:0,free:0,pedal:1},_=i.X[v.b]-i.X[v.a],M=i.Z[v.b]-i.Z[v.a],S=Math.hypot(_,M)||1,b=this.off(v,l);if(v.x=a.x-M/S*b,v.z=a.z+_/S*b,v.y=a.h,v.yaw=Math.atan2(_,M),!(this.w.ground.kindAt(v.x,v.z)>0&&l.c<9)&&!(Math.hypot(v.x-t.x,v.z-t.z)<e*.8||this.list.some(y=>Math.hypot(y.x-v.x,y.z-v.z)<3)||this.cars?.some(y=>Math.hypot(y.x-v.x,y.z-v.z)<y.hl+1.6))){for(v.path.push({x:v.x,z:v.z,h:a.h,w:l});v.path.length<5&&!v.end;)this.extend(v);return v.s=0,v.v=v.cruise*.8,this.list.push(v),v}}}update(t,e,n,i,r){let o=this.q.cyc*(r?.75:1);if(this.list.length<o)for(let c=0;c<(this.boot?1:60);c++)this.list.length<o&&this.spawn(e,this.boot?75:9,this.boot?170:130);this.boot=1,this.night=r;for(let c=this.list.length-1;c>=0;c--){let a=this.list[c],l=a.path,h=Math.sin(a.yaw),f=Math.cos(a.yaw),u=Math.hypot(a.x-e.x,a.z-e.z);if(u>210||a.lost>2&&u>30){this.list.splice(c,1);continue}if(!t)continue;for(;l.length<5&&!a.end;)this.extend(a);let d=l[0],m=l[1];if(!m){this.list.splice(c,1);continue}let x=Math.hypot(m.x-d.x,m.z-d.z)||.01,p=(m.x-d.x)/x,g=(m.z-d.z)/x,v=(a.x-d.x)*p+(a.z-d.z)*g;Math.abs(fe(Math.atan2(p,g)-a.yaw))<.7&&(a.s+=Ut(v-a.s,-a.v*t,a.v*t)*.5);let M=a.cruise,S=!1,b=(tt,ft,Gt,ht,Bt,Kt=.5)=>{let Ft=tt-a.x,_e=ft-a.z,jt=Ft*h+_e*f;if(jt<.1||jt>13)return 0;let Ae=Ft*f-_e*h;if(Math.abs(Ae)>Bt)return 0;let ie=jt-Gt-a.hl-Kt;return M=Math.min(M,ie<.1?0:Math.min(a.cruise,ht+ie*.8)),Ae||.01},y=null;for(let tt of this.list)if(tt!==a&&Math.abs(tt.x-a.x)<14&&Math.abs(tt.z-a.z)<14){let ft=Math.abs(fe(tt.yaw-a.yaw));ft<1.3?b(tt.x,tt.z,tt.hl,tt.v*Math.cos(ft),.62)&&tt.v<a.cruise-.5&&(y=tt):ft<2.3&&b(tt.x,tt.z,.5,0,.7)}if(a.wait<6){for(let tt of this.cars||[])if(Math.abs(tt.x-a.x)<16&&Math.abs(tt.z-a.z)<16&&Math.abs(tt.y-a.y)<2){let ft=Math.abs(fe(tt.yaw-a.yaw));b(tt.x,tt.z,ft<.6||ft>2.5?tt.hl:tt.hw+.6,ft<1.2?tt.v:0,(ft<.6||ft>2.5?tt.hw:tt.hl*.8)+.42)}}Math.abs(e.y-a.y)<2&&b(e.x,e.z,.85,Math.max(0,e.v*Math.cos(fe(e.yaw-a.yaw))),.75)&&(y||=e,Math.abs(e.v)<a.cruise-1.2&&u<7&&(S=!0));let T=a.w&&m.w.w>=6&&M>0,D=f,E=-h,U=0;y&&T&&![...this.cars||[],...this.list,e].some(ft=>{if(ft===a||ft===y)return!1;let Gt=ft.x-a.x,ht=ft.z-a.z,Bt=Gt*h+ht*f,Kt=Gt*D+ht*E,Ft=ft.hl||.9;return Bt>-Ft-7&&Bt<Ft+9&&Kt>.25&&Kt<1.75+(ft.hw||.3)})&&(U=1.15,a.pass=1.4),a.pass=Math.max(0,(a.pass||0)-t),a.pass&&(U=1.15,a.sh>.6&&(M=Math.max(M,Math.min(a.cruise,(y?.v||0)+1.8)))),a.sh+=Ut(U-a.sh,-.9*t,1.1*t);let O=x-a.s;if(a.free=Math.max(0,a.free-a.v*t),!a.free)for(let tt=1,ft=O;tt<l.length&&ft<30;tt++){let Gt=l[tt];if(Gt.sig&&!(Gt.right&&Gt.turn)){let ht=lh(a.yaw,i),Bt=ft-a.stop;if(ft<a.stop-3.5){a.free=32;break}ht>0&&!(ht===1&&Bt<1.5)&&(M=Math.min(M,Math.max(0,Bt*.7)));break}if(l[tt+1])ft+=Math.hypot(l[tt+1].x-Gt.x,l[tt+1].z-Gt.z);else break}let w=1.3+a.v*.32,C=0,N=a.s+w;for(;C+2<l.length;){let tt=Math.hypot(l[C+1].x-l[C].x,l[C+1].z-l[C].z);if(N<=tt)break;N-=tt,C++}let R=l[C],A=l[C+1],P=Math.hypot(A.x-R.x,A.z-R.z)||.01,F=Math.min(1,N/P),B=(A.x-R.x)/P,V=(A.z-R.z)/P,X=Ye(R.x,A.x,F)+V*a.sh,K=Ye(R.z,A.z,F)-B*a.sh,W=fe(Math.atan2(X-a.x,K-a.z)-a.yaw);M=Math.min(M,a.cruise*Ut(1.25-Math.abs(W)*1.1,.28,1));let J=M<a.v?Math.max(-4.5,(M-a.v)*2.8):Math.min(a.type==="bike"?.9:1.5,(M-a.v)*1.2);a.v=Math.max(0,a.v+J*t),a.v<.06&&M<.1&&(a.v=0),a.wait=a.v<.3||a.wait>6&&a.wait<9?a.wait+t:0;let rt=Ut(W*2.6,-1.9,1.9)*Ut(a.v/1.6,0,1);a.yaw=fe(a.yaw+rt*t),a.lean=Ye(a.lean,Ut(-rt*a.v/9.8,-.32,.32),1-Math.exp(-6*t)),a.steer=rt,a.x+=Math.sin(a.yaw)*a.v*t,a.z+=Math.cos(a.yaw)*a.v*t;for(let tt of this.cars||[]){let ft=a.x-tt.x,Gt=a.z-tt.z;if(Math.abs(ft)>8||Math.abs(Gt)>8||Math.abs(tt.y-a.y)>2)continue;let ht=Math.sin(tt.yaw),Bt=Math.cos(tt.yaw),Kt=ft*ht+Gt*Bt,Ft=ft*Bt-Gt*ht,_e=tt.hl+.5-Math.abs(Kt),jt=tt.hw+.34-Math.abs(Ft);if(_e>0&&jt>0){let Ae=Math.min(jt,2.2*t),ie=Math.min(_e,2.5*t);jt<_e?(a.x+=Bt*Math.sign(Ft)*Ae,a.z-=ht*Math.sign(Ft)*Ae):(a.x+=ht*Math.sign(Kt)*ie,a.z+=Bt*Math.sign(Kt)*ie,a.v*=.9)}}for(a.s+=a.v*t,a.wa+=a.v*t/Ro[a.type].R,a.v>.4&&(a.pt=(a.pt||0)-t,a.pt<0&&(a.pedal=Math.random()<.8?1:0,a.pt=a.pedal?4+Math.random()*9:1+Math.random()*2),a.pedal&&J>-1&&(a.ph+=a.v*t/4.6));a.s>=x&&l.length>2;)a.s-=x,l.shift(),x=Math.hypot(l[1].x-l[0].x,l[1].z-l[0].z)||.01;a.s>=x&&l[1].end&&(a.lost=9,a.v=0),d=l[0],m=l[1];let ut=Ut(a.s/x,0,1);a.y=Ye(d.h,m.h,ut),a.dev=Math.abs((a.x-d.x)*(m.z-d.z)/x-(a.z-d.z)*(m.x-d.x)/x),a.lost=a.lost===9?9:a.dev>4.5?(a.lost||0)+t:0,S&&this.ring&&i-(this.rang||-99)>9&&(this.rang=i,this.ring(a.type,Ut(1-u/9,.15,.8)))}}head(t,e,n,i){let r=t.ex[7],o=t.N,c=(n%1+1)%1*o,a=Math.floor(c),l=c-a,h=t.id*1e4+e*100,f=x=>{let p=this.heads.get(h+x);if(!p){p=new Float32Array(12);let g=((e*o+x)*t.nb*3+r*3)*4;for(let v=0;v<12;v++)p[v]=mM(t.m[g+v]);this.heads.set(h+x,p)}return p},u=f(a%o),d=f((a+1)%o),m=x=>u[x]+(d[x]-u[x])*l;return i.set(m(0),m(1),m(2),m(3),m(4),m(5),m(6),m(7),m(8),m(9),m(10),m(11),0,0,0,1)}cape(t,e,n){let i=t.kind+t.type,r=this.capes.get(i);if(r)return r;let o=e.ex,c=t.type==="bike"?o[6]:1,[a,l]=t.type==="bike"?[1.083*c,.413*c]:[1.036,.376];this.head(e,n,0,this.B);let h=new G(o[0],o[1]-.155*o[4]/.1,o[2]-.045).applyMatrix4(this.B),f=h.y,u=h.z,d=t.type==="bike"?-.4*c:-.42,m=[[.078,f+.012,u+.082,f+.022,u-.082],[.115,f-.02,u+.115,f-.012,u-.11],[.225,f-.05,u+.17,f-.05,u-.16],[.285,f-.1,u+.235,f-.13,u-.2],[.36,Math.max(a+.15,(f+a)/2+.02),u+.36,f-.28,Math.min(u-.24,d+.1)],[.425,a+.105,l+.14,f-.42,d-.02],[.44,a+.02,l+.19,f-.53,d-.07],[.45,.74,l+.22,.76,d-.1],[.455,.58,l+.22,.62,d-.12]],x=48,p=[],g=[];m.forEach(([_,M,S,b,y],T)=>{let D=T/8;for(let E=0;E<x;E++){let U=E/x*6.28318,O=Math.sin(U),w=(O+1)/2,C=1+.05*D*D*Math.sin(U*9+T*.4)+.025*D*Math.sin(U*17);if(p.push(Math.cos(U)*_*C,b+(M-b)*(T>2&&T<7?w*w*(3-2*w):w),(S+y)/2+O*(S-y)/2*C),T<8){let N=(E+1)%x,R=T*x;g.push(R+E,R+N,R+x+N,R+E,R+x+N,R+x+E)}}});let v=new re;if(v.setAttribute("position",new Vt(p,3)),v.setIndex(g),v.computeVertexNormals(),v.attributes.normal.getY(2*x)<0){let _=v.attributes.normal.array;for(let M=0;M<_.length;M++)_[M]=-_[M];for(let M=0;M<g.length;M+=3)[g[M],g[M+1]]=[g[M+1],g[M]];v.setIndex(g)}return r=new $e(this.scene,[[v,this.mat("poncho")]],6,!0,!0),r.ms.forEach(_=>{_.userData.near=1,_.layers.enable(0)}),this.capes.set(i,r),r.begin(),r}draw(t,e){for(let a of this.capes.values())a.begin();for(let a of this.all)a.begin();let n=this.M,i=this.A,r=this.B,o=this.q.pedLod*.9+4,c=(a,l,h)=>{if(l>=0)for(let f of a.ms)["paint","helmet","dbox","poncho"].includes(f.material.name)&&f.instanceColor.array.set(h,l*3)};this.lights=[];for(let a of this.list){let l=Math.hypot(a.x-e.x,a.z-e.z);if(l>190||l<.9)continue;let h=t.D[a.kind],f=Ro[a.type],u=a.type==="bike"?h.ex[6]:1,d=a.sc*u;this.e.set(0,a.yaw,a.lean,"YXZ"),n.makeRotationFromEuler(this.e).setPosition(a.x,a.y+(a.y>.3?.02:0),a.z);let m=-1,x=i.copy(n).scale(this.v.set(d,d,d));if(l<o&&(m=this.P[a.type][0].mat(x),c(this.P[a.type][0],m,a.col),m>=0)){for(let v of[f.f,f.r])r.makeRotationX(a.wa).setPosition(...v).premultiply(x),this.W[a.type].mat(r);if(a.type==="bike"){let v=a.ph*6.28318,_=Math.cos(v),M=Math.sin(v);r.makeRotationX(v).setPosition(...f.c).premultiply(x),this.crank.mat(r);for(let S of[1,-1])r.makeTranslation(.118*S,.285+S*_*.17,S*M*.17).premultiply(x),this.pedal.mat(r)}}m<0&&(m=this.P[a.type][1].mat(x),c(this.P[a.type][1],m,a.col)),a.box&&(r.copy(n).scale(this.v.setScalar(1)),a.type==="ebike"&&(c(this.box,this.box.mat(r),a.box),a.del&&this.lab[a.del].mat(r)));let p=i.copy(n).scale(this.v.setScalar(a.sc)),g=a.type==="bike"?8:9;if(t.body(a.kind,p,a.ph,g,a.top,l),a.hat){this.head(h,g,a.ph,r).premultiply(p);let v=h.ex;r.multiply(new At().makeTranslation(v[0],v[1],v[2])).scale(this.v.set(v[3],v[5],v[4])),c(this.hel,this.hel.mat(r),a.hc)}if(this.night&&a.cape){let v=this.cape(a,h,g);c(v,v.mat(p),a.cape)}l<130&&a.y<1.5&&this.lights.push(a)}for(let a of[...this.all,...this.capes.values()])a.end()}};var ys=(s,t,e=0)=>{let n=Math.sin(s*127.1+t*311.7+e*74.7)*43758.5453;return n-Math.floor(n)},Co=[{n:"cart_potato",x0:-.66,x1:1.72,z:.52,v:[-.15,-.8],lamp:[-.05,1.95,.3],steam:[-.2,1.52,0],who:[4,12,9,2]},{n:"cart_haws",x0:-.86,x1:.86,z:.5,v:[.05,-.82],lamp:[0,1.76,.05],who:[13,6,4]},{n:"cart_flowers",x0:-.72,x1:1.8,z:.54,v:[0,-.86],lamp:[0,1.8,0],who:[3,5,7,13]},{n:"cart_coffee",x0:-.82,x1:1.85,z:.62,v:[-.1,-.88],lamp:[0,1.96,.3],who:[0,1,5,2]},{n:"cart_pancake",x0:-.84,x1:1.9,z:.6,v:[-.15,-.86],lamp:[0,1.86,0],steam:[-.34,1.16,.02],who:[7,4,13]},{n:"cart_fruit",x0:-.86,x1:1.92,z:.62,v:[-.1,-.9],lamp:[0,1.95,.3],who:[6,13,12]},{n:"cart_balloons",x0:-.5,x1:.5,z:.45,v:[-.62,-.35],who:[12,5]}],dh=class{constructor(t,e,n,i,r,o,c){Object.assign(this,{g:n,q:i,w:r,peds:o,seen:new Set,list:[],todo:[],last:[1e9,0]});let a=(f,u,d=!0)=>{let m=new $e(t,uh(e,[f],[0,0,0],c),u,d);return m.ms.forEach(x=>{x.userData.near=1,x.layers.enable(0)}),m};this.P=Co.map(f=>a(f.n,6)),this.glass=a("haws_glass",6,!1);let l=new xn(1,1),h=Ot(new Yt({color:15921388,roughness:1,transparent:!0,depthWrite:!1}),f=>{f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;varying float vT;varying vec2 vQ;varying float vS;`).replace("#include <begin_vertex>","vec3 c0=instanceMatrix[3].xyz;vS=instanceMatrix[0].x;float a=fract(uTime*.22+vS);vT=a;vQ=position.xy;float z=.16+.62*a;vec3 transformed=vec3(0.);").replace("#include <project_vertex>","float wv=sin(uTime*.9+vS*17.+c0.x);vec4 wp4=vec4(c0+vec3(wv*.12*a+.22*a*a,a*1.15,cos(uTime*.7+vS*11.)*.10*a),1.);vec4 mvPosition=viewMatrix*wp4;mvPosition.xy+=position.xy*z;gl_Position=projectionMatrix*mvPosition;").replace("#include <beginnormal_vertex>","vec3 objectNormal=vec3(0.,1.,0.);"),f.fragmentShader=f.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
varying float vT;varying vec2 vQ;varying float vS;`).replace("#include <color_fragment>","float rr=length(vQ)*2.;float nn=fbm(vQ*3.2+vec2(vS*31.,-uTime*.35));diffuseColor.a=smoothstep(1.,.15,rr)*smoothstep(.25,.75,nn)*sin(3.1416*pow(vT,.6))*.34;")},"steam");this.steam=new $e(t,[[l,h]],48,!1),this.steam.ms.forEach(f=>{f.receiveShadow=!1,f.renderOrder=5,f.layers.set(1)})}fits(t,e,n,i){let r=this.w.ground,o=Math.sin(n),c=Math.cos(n),a=(h,f)=>[t+o*f+c*h,e+c*f-o*h],l=(h,f,u)=>{let[d,m]=a(h,f),x=r.kindAt(d,m);if(x<1||x>5||x===2)return!1;let p=!1,g=()=>{p=!0};return this.w.walls(d,m,u+.25,g),r.solids(d,m,u,g),!p};for(let h=i.x0;h<=i.x1+.01;h+=(i.x1-i.x0)/4)for(let f of[-i.z,0,i.z])if(!l(h,f,.32))return!1;if(!l(i.v[0],i.v[1],.3))return!1;for(let h=i.x0-.3;h<=i.x1+.4;h+=.7)for(let f of[1.05,1.7])if(!l(h,f,.28))return!1;return!0}tryAt(t){let{w:e,k:n,s:i,sd:r,mall:o}=t,c=this.g,a=e.n[n],l=e.n[n+1],h=c.X[l]-c.X[a],f=c.Z[l]-c.Z[a],u=Math.hypot(h,f)||1,d=h/u,m=f/u,x=ys(e.id,n,5),p=!1,g=o?[1,6,0,1,3,2,6,0][x*8|0]:[0,4,2,5,3,0,1,5,4,2][x*10|0],v=Co[g];for(let _ of[0,3,-3,6,-6,9,-9]){let M=i+_;if(!(M<2||M>u-2))for(let S of o?[e.w/2+3.2,e.w/2+2,e.w/2+.9,e.w/2-.2]:[e.w/2+1.55,e.w/2+1.9,e.w/2+2.4,e.w/2+3.2])for(let b of o?[1,-1]:[1]){let y=c.X[a]+d*M-m*S*r,T=c.Z[a]+m*M+d*S*r,D=(o?m:-m)*r*b,E=(o?-d:d)*r*b,U=Math.atan2(D,E);if(!(this.list.some(O=>Math.hypot(O.x-y,O.z-T)<22||O.ty===g&&Math.hypot(O.x-y,O.z-T)<90)||!this.fits(y,T,U,v)))return this.put(g,y,T,U,ys(e.id,n,9)),!0}}return!1}put(t,e,n,i,r){let o=Co[t],c=Math.sin(i),a=Math.cos(i),l=(S,b)=>[e+c*b+a*S,n+a*b-c*S],h=this.peds,f=this.w.ground.extra,u=this.w.ground.extra,d={ty:t,x:e,z:n,yaw:i,ppl:[],solids:[]},m=(o.x0+o.x1)/2,x=(o.x1-o.x0)/2,p=S=>(ai(u,S),S);{let S=l(m,0),b=o.z*.62,y=Math.max(.01,x-b);p([S[0],S[1],a*y,-c*y,b]),o.x1-o.x0<1.9;{let T=l((o.x0+Math.min(o.x1,.85))/2,0),D=(Math.min(o.x1,.85)-o.x0)/2-.2;for(let E of[-o.z+.25,o.z-.25]){let U=l((o.x0+Math.min(o.x1,.85))/2,E);p([U[0],U[1],a*D,-c*D,.22])}}}let g=(S,b,y,T,D,E)=>{let U=h.ix.get(S);if(U===void 0)return;let[O,w]=l(b,y),C=p([O,w,0,0,.24]);d.ppl.push({kind:U,x:O,z:w,yaw:i+T,clip:D,ph:ys(O,w),sc:1,top:ys(w,O)*12|0,cust:E,s:C,rate:1/(D===10?3.2:10+ys(O,w,3)*4)})},v=o.who.filter(S=>h.ix.has(S));v.length&&g(v[r*v.length|0],o.v[0],o.v[1],t===6?.3:0,t===6?2:10);let _=r<.3?0:r<.72?1:2,M=t===1||t===6;for(let S=0;S<_;S++){let b=ys(e,n,S+11),y=M&&S===1&&h.kids.length?h.kids:b<.5?h.men:h.women,T=y[ys(n,e,S+3)*y.length|0];g(T,(S?.45:-.28)+(b-.5)*.2,o.z+.52+b*.14+(S?.06:0),Math.PI+(S?.28:-.18),2,1)}this.list.push(d)}update(t,e,n){let i=this.last,r=this.g;if(Math.hypot(e.x-i[0],e.z-i[1])>18){this.last=[e.x,e.z];let o=new Set;for(let c=-2;c<=2;c++)for(let a=-2;a<=2;a++){let l=r.cell?.(e.x+c*60,e.z+a*60);if(l)for(let h=0;h<l.length;h+=2)o.add(l[h]+"_"+l[h+1])}this.near=o;for(let c of o){if(this.seen.has(c))continue;let[a,l]=c.split("_").map(Number),h=r.ways[a];if(!h||h.c<4||h.c===10||h.c>11){this.seen.add(c);continue}let f=h.n[l],u=h.n[l+1],d=Math.hypot(r.X[u]-r.X[f],r.Z[u]-r.Z[f]),m=(r.X[f]+r.X[u])/2,x=(r.Z[f]+r.Z[u])/2;if(d<14||r.H[f]>.2||r.H[u]>.2){this.seen.add(c);continue}if(this.w.ground.kindAt(m,x)<0||Math.hypot(m-e.x,x-e.z)>150)continue;this.seen.add(c),this.onWay?.(h,l,d,h.c===11);let p=h.c===11,g=p?60:85,v=Math.max(1,Math.round(d/g));for(let _=0;_<v;_++)for(let M of[1,-1])ys(a,l+_*7,M)<(p?.55:.42)&&this.todo.push({w:h,k:l,s:d*(_+.3+.4*ys(a,l,_))/v,sd:M,mall:p})}}for(let o=0;o<(this.boot?1:30)&&this.todo.length;o++)this.tryAt(this.todo.shift());if(this.boot=1,n!==this.night){this.night=n;for(let o of this.list)for(let c of o.ppl)c.cust&&(c.s[4]=n?-9:.24)}for(let o of this.list)for(let c of o.ppl)c.ph+=t*c.rate;this.p=e}draw(t,e){for(let r of[...this.P,this.glass,this.steam])r.begin();this.on=[];let n=new At,i=new G(1,1,1);for(let r of this.list){let o=Math.hypot(r.x-e.x,r.z-e.z);if(o>160)continue;let c=Co[r.ty];if(!(this.P[r.ty].add(r.x,.13,r.z,r.yaw,1)<0)){if(r.ty===1&&this.glass.add(r.x,.13,r.z,r.yaw,1),this.on.push(r),c.steam&&o<60){let[a,l,h]=c.steam,f=Math.sin(r.yaw),u=Math.cos(r.yaw);for(let d=0;d<7;d++)n.identity(),n.elements[0]=(d+.5)/7,n.setPosition(r.x+f*h+u*a,.13+l,r.z+u*h-f*a),this.steam.mat(n)}for(let a of r.ppl){if(a.cust&&this.night)continue;let l=Math.hypot(a.x-e.x,a.z-e.z);l>120||l<1.2||(n.makeRotationY(a.yaw).scale(i.setScalar(a.sc)).setPosition(a.x,.13,a.z),t.body(a.kind,n,a.ph,a.clip,a.top,l))}}}for(let r of[...this.P,this.glass,this.steam])r.end()}lamp(t){if(!Co[t.ty].lamp)return null;let n=Math.sin(t.yaw),i=Math.cos(t.yaw);return[t.x+n*.4,t.z+i*.4]}};var _s=(s,t,e=0)=>{let n=Math.sin(s*91.7+t*263.3+e*47.9)*43758.5453;return n-Math.floor(n)},pa=4320,pr=s=>[s%4/4,Math.floor(s/4)*576/pa,.25,576/pa],vM=s=>[s%2/2,(2304+Math.floor(s/2)*384)/pa,.5,384/pa],yM=s=>[s/8,3840/pa,.125,480/pa],_M=1.05,fa=20,zs=512,ph=104,un=(s,t,e,n,i,r)=>new qe(s,t,e).translate(n,i,r),da=(s,t,e,n,i)=>new Xt(s,s,t,12).translate(e,n,i),mh=class{constructor(t,e,n,i,r,o,c){Object.assign(this,{g:i,q:r,w:o,shops:c,list:[],todo:[],sd:new Map,ss:Array(fa).fill(null),t:0}),e.flipY=!1,e.anisotropy=8,e.needsUpdate=!0;let a=(m,x,p)=>{let g=new xn(1,1),v=new Ke(new Float32Array(x*4),4),_=new Ke(new Float32Array(x*4),4);for(let b of[v,_])b.setUsage(Wi);g.setAttribute("cell",v),g.setAttribute("alt",_);let M=Ot(new Yt({roughness:.4,color:16777215}),b=>{b.uniforms.tAd={value:m},b.vertexShader=b.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 cell,alt;varying vec4 vC,vA;varying vec2 vP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vC=cell;vA=alt;vP=vec2(uv.x,1.-uv.y);`),b.fragmentShader=b.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
uniform sampler2D tAd;varying vec4 vC,vA;varying vec2 vP;`).replace("#include <map_fragment>","vec2 pq=vP;vec2 b0=vC.xy;vec2 gx=dFdx(vP)*vC.zw,gy=dFdy(vP)*vC.zw;float gap=1.;if(vA.w>0.){float T=9.+4.*fract(vA.w*7.3),c=mod(uTime+vA.w*37.,2.*T),s=c<T?smoothstep(T-.9,T,c):1.+smoothstep(2.*T-.9,2.*T,c);pq.y+=s;float n=floor(pq.y);gap=smoothstep(.0,.006,abs(pq.y-1.))*smoothstep(.0,.006,abs(pq.y-2.));if(mod(n,2.)>.5)b0=vA.xy;pq.y-=n;}pq=clamp(pq,.004,.996);diffuseColor.rgb*=textureGrad(tAd,b0+pq*vC.zw,gx,gy).rgb*gap;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*vA.z*(.10+.90*uNight);")},p),S=new $e(t,[[g,M]],x,!1);return S.ms.forEach(b=>b.layers.enable(0)),{P:S,cell:v,alt:_}};this.F=a(e,420,"adface"),this.cv=document.createElement("canvas"),this.cv.width=zs*2,this.cv.height=ph*fa/2,this.c=this.cv.getContext("2d"),this.nt=new Mi(this.cv),this.nt.colorSpace=Me,this.nt.flipY=!1,this.nt.anisotropy=8,this.N=a(this.nt,fa*4,"adname");let l=Ot(new Yt({color:2829873,roughness:.42,metalness:.6}),null,"adk"),h=Ot(new Yt({color:10132896,roughness:.35,metalness:.8}),null,"ads"),f=Ot(new Yt({color:10466484,roughness:.05,transparent:!0,opacity:.16,depthWrite:!1,side:me}),null,"adg"),u=Ot(new Yt({color:5913122,roughness:.6}),null,"adw"),d=(m,x)=>{let p=new $e(t,m,x,!0);return p.ms.forEach(g=>{g.userData.near=1,g.layers.enable(0)}),p};this.B={box:d([[Ne([un(1.34,2.06,.2,0,1.4,0),un(1.02,.4,.13,0,.2,0),un(1.26,.05,.34,0,.025,0),un(1.38,.05,.25,0,2.45,0)]),l]],26),stop:d([[Ne([un(5,.09,1.72,0,2.62,.16),un(5,.3,.06,0,2.6,1),...[-1.62,1.62].map(m=>un(1.36,2.02,.18,m,1.34,-.55)),...[-1.62,1.62].map(m=>un(1.1,.32,.12,m,.17,-.55))]),l],[Ne([...[-2.42,2.42].map(m=>da(.045,2.6,m,1.3,-.55)),...[-.88,.88].map(m=>da(.035,2.6,m,1.3,-.55)),un(1.56,.05,.36,0,.46,-.28),un(.06,.44,.3,-.6,.22,-.28),un(.06,.44,.3,.6,.22,-.28)]),h],[un(1.7,1.75,.012,0,1.45,-.55),f]],6),pole:d([[Ne([da(.036,2.75,0,1.375,0),da(.13,.03,0,.015,0),un(1.3,.3,.035,0,2.52,0)]),h]],10),board:d([[Ne([un(2.62,1.36,.1,0,1.52,0),...[-1.22,1.22].map(m=>un(.09,2.3,.13,m,1.15,0)),un(2.9,.07,.56,0,2.34,0),un(2.7,.1,.34,0,2.28,0)]),u]],8),arm:d([[Ne([un(1.46,.028,.028,0,.78,0),un(1.46,.028,.028,0,-.78,0),da(.105,.1,0,.78,0),da(.105,.1,0,-.78,0)]),h]],70),panel:d([[new qe(1,1,.96),l]],34)},this.stops=new Map,n.forEach((m,x)=>{let p=Math.floor(m[0]/80)+"_"+Math.floor(m[1]/80),g=this.stops.get(p);g||this.stops.set(p,g=[]),g.push({i:x,x:m[0],z:m[1],zh:m[2],en:m[3]})}),this.tried=new Set,this.M=new At,this.R=new At,this.v=new G}free(t,e,n,i,r,o){let c=Math.sin(n),a=Math.cos(n),l=t+c*r+a*i,h=e+a*r-c*i,f=this.w.ground,u=f.kindAt(l,h);if(u<1||u>5||u===2)return!1;let d=!1,m=()=>{d=!0};return this.w.walls(l,h,o+.2,m),f.solids(l,h,o,m),!d}solid(t,e,n,i,r,o){let c=Math.sin(n),a=Math.cos(n);ai(this.w.ground.extra,[t+a*i,e-c*i,a*r,-c*r,o])}near(t,e,n,i){return this.list.some(r=>(!i||r.ty===i)&&Math.abs(r.x-t)<n&&Math.hypot(r.x-t,r.z-e)<n)}way(t,e,n,i){let r=i?38:75;for(let o=0;o<Math.max(1,Math.round(n/r));o++)for(let c of[1,-1]){let a=_s(t.id,e+o*5,c);a<(i?.8:t.c<=6?.5:.22)&&this.todo.push({w:t,k:e,sd:c,mall:i,ty:!i&&t.c>=8?"board":"box",s:(o+.2+.6*_s(e,o,t.id))*n/Math.max(1,Math.round(n/r)),r:a})}}place(t){let{w:e,k:n,sd:i,mall:r,ty:o}=t,c=this.g,a=e.n[n],l=e.n[n+1],h=c.X[l]-c.X[a],f=c.Z[l]-c.Z[a],u=Math.hypot(h,f)||1,d=h/u,m=f/u,x=o==="box"?.56:1.22;for(let p of[0,2.5,-2.5,5,-5,8]){let g=t.s+p;if(!(g<5||g>u-5))for(let v of r?[e.w/2+3,e.w/2+1.8,e.w/2+.6,e.w/2-.6]:o==="box"?[e.w/2+1.1,e.w/2+1.5]:[e.w/2+.75,e.w/2+1.2,e.w/2+2.2]){let _=c.X[a]+d*g-m*v*i,M=c.Z[a]+m*g+d*v*i,S=o==="box"?Math.atan2(d,m)+(_s(e.id,n,3)-.5)*.06:Math.atan2(m*i,-d*i);if(this.near(_,M,17))continue;let b=!0;for(let E of[-x,0,x])b&&=this.free(_,M,S,E,0,.28);if(b&&o==="box")for(let E of[.95,1.35])b&&=this.free(_,M,S,(r?0:-i)*(x+E),0,.22);else if(b)for(let E of[-1,0,1])b&&=this.free(_,M,S,E,-.95,.2);if(!b)continue;this.solid(_,M,S,0,x-.08,.17);let y=Math.floor(_s(_,M)*16),T={ty:o,x:_,z:M,y:.13,yaw:S,F:[]},D=(E,U,O,w,C,N,R,A,P)=>T.F.push({c:U,x:O,y:w,z:C,w:N,h:R,r:A,al:P});if(o==="box"){let E=_s(M,_)<.45?.05+_s(_,M,2)*.9:0;D(0,pr(y),0,1.4,.104,1.18,1.77,0,E?[pr((y+5)%16),E]:0),D(0,pr((y+7)%16),0,1.4,-.104,1.18,1.77,Math.PI,E?[pr((y+11)%16),E]:0)}else{let E=[12,13,15,8,14,10,11,9];for(let U of[0,Math.PI])for(let O=0;O<3;O++)D(0,pr(E[(y+O*3+(U?1:0))%8]),(O-1)*.82*(U?-1:1),1.52,U?-.054:.054,.76,1.14,U,0);T.dim=1}this.list.push(T);return}}}stop(t){let e=this.g,n=e.nearest(t.x,t.z,m=>m.c>=2&&m.c<=8&&m.w>=5,1);if(!n||n.h>.3||n.d>n.w.w/2+12)return;let i=n.w.n[n.k],r=n.w.n[n.k+1],o=e.X[r]-e.X[i],c=e.Z[r]-e.Z[i],a=Math.hypot(o,c)||1,l=o/a,h=c/a,f=(t.x-n.x)*-h+(t.z-n.z)*l>0?1:-1,u=Math.atan2(h*f,-l*f),d=(m,x,p)=>{let g={ty:m,x,z:p,y:.13,yaw:u,F:[],stop:t};if(m==="stop"){let v=Math.floor(_s(t.x,t.z)*16);[-1.62,1.62].forEach((_,M)=>{for(let S of[0,Math.PI])g.F.push({c:pr((v+M*5+(S?3:0))%16),x:_,y:1.36,z:S?-.644:-.456,w:1.2,h:1.8,r:S,al:0});this.solid(x,p,u,_,.5,.14)})}else ai(this.w.ground.extra,[x,p,0,0,.09]);this.list.push(g)};for(let m of[0,3,-3,6,-6,9,-9,13,-13])for(let x of[1.5,2,2.8]){let p=(n.w.w/2+x)*f,g=n.x+l*m-h*p,v=n.z+h*m+l*p,_=!this.near(g,v,7);for(let M=-2.5;M<2.6;M+=.5)for(let S of[-.55,.1,.75,1.25])_&&=this.free(g,v,u,M,S,.26);if(_)for(let M of[-2,0,2])_&&=this.free(g,v,u,M,-1.35,.2);if(_){d("stop",g,v);return}}for(let m of[0,1.5,-1.5,3,-3]){let x=(n.w.w/2+.65)*f,p=n.x+l*m-h*x,g=n.z+h*m+l*x;if(this.free(p,g,u,0,0,.35)){d("pole",p,g);return}}}facade(t){if(this.sd.set(t.i,0),t.H<t.y+7.5||t.w<5)return;let e=this.g,n=e.nearest(t.x,t.z,v=>v.c>=2&&v.c<=11&&v.c!==10,1);if(!n||n.d>32)return;let i=n.w.c===11;if(t.k%100>=(i?58:n.w.c<=4?16:n.w.c===6?9:3))return;let o=t.H-t.y-1.6,c=(t.k>>>7)%5<2,a,l;if(c?(a=Math.min(t.w-1.6,4.6,o/1.5),l=a*1.5):(a=Math.min(t.w-1.2,i?11:8,o*2),l=a/2),a<2.6)return;let h=-.45,f=t.y+1+l/2+(o-l>3?(t.k>>>4)%3*.9:0),u=t.x+Math.cos(t.yaw)*h+Math.sin(t.yaw)*.52,d=t.z-Math.sin(t.yaw)*h+Math.cos(t.yaw)*.52;if(this.list.some(v=>v.ty==="panel"&&Math.abs(v.x-u)<14&&Math.abs(v.z-d)<14&&Math.hypot(v.x-u,v.z-d)<(v.W+a)/2+.8))return;let m=t.k>>>9,x=c?pr:vM,p=c?12:8,g=i||t.k%3===0;this.list.push({ty:"panel",x:u,z:d,y:f,yaw:t.yaw,W:a,H:l,led:g,F:[{c:x(m%p),x:0,y:0,z:.486,w:a-.16,h:l-.16,r:0,al:g?[x((m+3)%p),.05+t.k%97/103]:0}]})}name(t,e){let n=this.c,i=t%2*zs,r=Math.floor(t/2)*ph;n.fillStyle="#0d4a8f",n.fillRect(i,r,zs,ph),n.fillStyle="#f2b71c",n.fillRect(i,r+ph-9,zs,9),n.fillStyle="#fff",n.textAlign="center",n.textBaseline="middle";let o=56;do n.font=`700 ${o}px "PingFang SC","Microsoft YaHei","Noto Sans SC","Noto Sans CJK SC",sans-serif`;while(n.measureText(e.zh).width>zs-40&&--o>16);if(n.fillText(e.zh,i+zs/2,r+(e.en?36:48)),e.en){let c=23;do n.font=`600 ${c}px Arial,sans-serif`;while(n.measureText(e.en).width>zs-36&&--c>10);n.fillText(e.en,i+zs/2,r+78)}}update(t,e,n){let i=this.w.ground;for(let d=0;d<(this.boot?1:60)&&this.todo.length&&(!n||!this.boot);d++)this.place(this.todo.shift());if(this.t-=t,this.t>0&&this.boot)return;this.t=.6;let r=!this.boot;this.boot=1;let o=Math.floor(e.x/80),c=Math.floor(e.z/80),a=0;for(let d=-2;d<=2;d++)for(let m=-2;m<=2;m++)for(let x of this.stops.get(o+d+"_"+(c+m))||[])!this.tried.has(x.i)&&Math.hypot(x.x-e.x,x.z-e.z)<150&&i.kindAt(x.x,x.z)>=0&&(r||a++<2)&&(this.tried.add(x.i),this.stop(x));let l=this.shops,h=Math.floor(e.x/60),f=Math.floor(e.z/60);for(let d=-4;d<=4;d++)for(let m=-4;m<=4;m++)for(let x of l.grid.get(h+d+"_"+(f+m))||[])this.sd.has(x.i)||this.facade(x);let u=this.list.filter(d=>d.stop&&Math.hypot(d.x-e.x,d.z-e.z)<170).sort((d,m)=>Math.hypot(d.x-e.x,d.z-e.z)-Math.hypot(m.x-e.x,m.z-e.z)).slice(0,fa);this.ss.forEach((d,m)=>{d&&!u.includes(d)&&(d.slot=void 0,this.ss[m]=null)});for(let d of u)if(d.slot===void 0){let m=this.ss.indexOf(null);if(m<0)break;this.ss[m]=d,d.slot=m,this.name(m,d.stop),this.nt.needsUpdate=!0}}put(t,e,n,i,r,o,c,a,l,h){this.M.makeRotationY(r).scale(this.v.set(o,c,1)).setPosition(e,n,i);let f=t.P.mat(this.M);f<0||(t.cell.array.set(a,f*4),t.alt.array.set(l?[l[0][0],l[0][1],h,l[1]]:[0,0,h,0],f*4))}draw(t,e){let{F:n,N:i,B:r}=this,o=[n.P,i.P,...Object.values(r)];o.forEach(a=>a.begin()),this.on=[];let c=[];for(let a of this.list){let l=Math.hypot(a.x-t.x,a.z-t.z);l<(a.ty==="panel"?330:150)&&c.push([l,a])}c.sort((a,l)=>a[0]-l[0]);for(let[a,l]of c){let h=Math.sin(l.yaw),f=Math.cos(l.yaw),u=r[l.ty],d;if(l.ty==="panel"?(this.M.makeRotationY(l.yaw).scale(this.v.set(l.W,l.H,1)).setPosition(l.x,l.y,l.z),d=u.mat(this.M)):d=u.add(l.x,l.y,l.z,l.yaw,1),d<0)continue;a<120&&this.on.push(l);let m=l.dim?.25:l.led?2.3:_M;for(let x of l.F)this.put(n,l.x+h*x.z+f*x.x,l.y+x.y,l.z+f*x.z-h*x.x,l.yaw+x.r,x.w,x.h,x.c,x.al,m);if(l.slot!==void 0){let x=[l.slot%2/2,Math.floor(l.slot/2)/(fa/2),.5,2/fa];if(l.ty==="stop")for(let[p,g]of[[1.032,0],[.968,Math.PI]])this.put(i,l.x+h*p,l.y+2.6,l.z+f*p,l.yaw+g,1.42,.288,x,0,.9);else for(let[p,g]of[[.019,0],[-.019,Math.PI]])this.put(i,l.x+h*p,l.y+2.52,l.z+f*p,l.yaw+g,1.28,.26,x,0,.35)}}for(let a=0;a<e.length;a+=4){let l=e[a],h=e[a+1],f=e[a+2];if(Math.hypot(l-t.x,f-t.z)>110||h>.5)continue;let d=Math.floor(l/260),m=Math.floor(f/260);if(_s(d,m,1)>.5)continue;let p=e[a+3],g=Math.sin(p),v=Math.cos(p),_=p-Math.PI/2;if(r.arm.add(l,4.05,f,_,1)<0)break;let M=Math.floor(_s(d,m,7)*8);for(let S of[1,-1])for(let b of[0,Math.PI]){let y=_+b;this.put(n,l+g*.42*S+Math.sin(y)*.006,4.05,f+v*.42*S+Math.cos(y)*.006,y,.6,1.5,yM((M+(S>0?0:3))%8),0,.22)}}o.forEach(a=>a.end());for(let a of[n,i])a.cell.needsUpdate=a.alt.needsUpdate=!0}};var p0=s=>()=>(s=s*16807%2147483647)/2147483647,mr=new Fn,jf=new he,ma=new At,Qf=new G,td=new G,gh=class{constructor(t,e,n){this.q=n,this.cache=new Map,this.at=[1e9,0],this.wind=[0,0],this.trees=[];let[i,r,o]=[[2e3,90,40],[8e3,420,100],[18e3,800,170],[26e3,1e3,240]][n];this.per=r;let c=(h,f)=>{let u=new xn(1,1,h,h).rotateX(-Math.PI/2),d=u.attributes.position;for(let m=0;m<d.count;m++){let x=d.getX(m),p=d.getZ(m);d.setY(m,f*(x*x*.75+p*p*.45+x*p*.25))}return u.computeVertexNormals(),u},a=Ot(new Yt({map:e,roughness:.72,side:me,alphaTest:.42}),h=>{h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 leaf;varying vec3 vLf;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv=(uv+vec2(mod(leaf.x,2.),floor(leaf.x*.5)))*.5;vLf=leaf.yzw;`).replace("#include <begin_vertex>","float fd=1.-smoothstep(30.,42.,distance(instanceMatrix[3].xz,cameraPosition.xz));vec3 transformed=position*fd;"),h.fragmentShader=h.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
varying vec3 vLf;`).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb*=vLf*mix(1.,.62,uWet);`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(roughness,.34,uWet);").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
#if NUM_DIR_LIGHTS > 0
reflectedLight.directDiffuse+=directLight.color*diffuseColor.rgb*.22*max(0.,dot(normalize(gWP-cameraPosition),uSun));
#endif`)},"fleaf"),l=(h,f)=>{let u=new Ke(new Float32Array(f*4),4);h.setAttribute("leaf",u);let d=new _i(h,a,f);return d.frustumCulled=!1,d.receiveShadow=!0,d.layers.set(1),d.count=0,d.instanceMatrix.setUsage(Wi),u.setUsage(Wi),t.add(d),{m:d,a:u,n:f}};this.g=l(c(n>1?2:1,.55),i),this.f=l(c(2,.7),o),this.L=[...Array(o)].map(()=>({on:0,t:Math.random()*4}));for(let h=0;h<o;h++)this.tint(this.f.a.array,h,Math.random)}tint(t,e,n){let i=n()*4|0,r=.72+n()*.5;t[e*4]=i,t[e*4+1]=r*(1+n()*.12),t[e*4+2]=r*(.86+n()*.22),t[e*4+3]=r*(.7+n()*.4)}floor(t,e,n){let i=t.kindAt(e,n);return i<0||i===255||i===6?-1:i===0?.014:.143}drift(t,e,n,i){let r=e+"_"+n,o=this.cache.get(r);if(o)return o;let c=p0(1+Math.abs(Math.round(e*131+n*977))%2147483e3),a=Math.sin(Math.floor(e/70)*41.3+Math.floor(n/70)*17.7)*.5+.5,l=Math.round(this.per*(.5+.5*c()+1.6*a*a)),h=[],f=[];c();let u=Math.cos(c()*6.28)*.9,d=Math.sin(c()*6.28)*.9;for(let m=0;m<l;m++){let x=c()*6.283,p=Math.pow(c(),.7)*7*i,g=e+Math.cos(x)*p+u,v=n+Math.sin(x)*p+d,_=this.floor(t,g,v);if(_<0||_<.1&&c()<.55)continue;let M=.12+c()*.085;mr.set((c()-.5)*.34,c()*6.283,(c()-.5)*.34),ma.compose(Qf.set(g,_+.006+c()*.014,v),jf.setFromEuler(mr),td.setScalar(M)),h.push(...ma.elements);let S=[0,0,0,0];this.tint(S,0,c),f.push(...S)}return o=[new Float32Array(h),new Float32Array(f)],this.cache.set(r,o),this.cache.size>900&&this.cache.clear(),o}lay(t,e,n,i){let{m:r,a:o,n:c}=this.g,a=[];for(let f of t.tiles.values())if(f.props&&f.raw&&t.dist(f.i,f.j,e,n)<50){for(let u=0;u<f.props.length;u+=5)if(f.props[u+2]===0){let d=Math.hypot(f.props[u]-e,f.props[u+1]-n);d<47&&a.push([d,f.props[u],f.props[u+1],f.props[u+4]])}}a.sort((f,u)=>f[0]-u[0]),this.trees=a;let l=0,h=f=>{let u=Math.min(c-l,f[1].length/4);r.instanceMatrix.array.set(f[0].subarray(0,u*16),l*16),o.array.set(f[1].subarray(0,u*4),l*4),l+=u};for(let f of i){let u="pile"+f.id,d=this.cache.get(u);if(!d){let m=p0(77+f.id),x=[],p=[];for(let g=0;g<150+this.per*.5;g++){let v=Math.sqrt(m())*.62,_=m()*6.283;mr.set((m()-.5)*1.6,m()*6.283,(m()-.5)*1.6),ma.compose(Qf.set(f.x+Math.cos(_)*v,.15+Math.max(0,.2*(1-v/.55))*(.3+.7*m()),f.z+Math.sin(_)*v),jf.setFromEuler(mr),td.setScalar(.12+m()*.06)),x.push(...ma.elements);let M=[0,0,0,0];this.tint(M,0,m),p.push(...M)}this.cache.set(u,d=[new Float32Array(x),new Float32Array(p)])}h(d)}for(let f of a){if(l>=c)break;h(this.drift(t,f[1],f[2],f[3]))}r.count=l,r.visible=l>0,r.instanceMatrix.needsUpdate=o.needsUpdate=!0}update(t,e,n,i,r,o){let c=o.length+(o[0]?.id||0);(Math.hypot(i.x-this.at[0],i.z-this.at[1])>5||c!==this.pk||r-(this.lt||-9)>3)&&(this.at=[i.x,i.z],this.pk=c,this.lt=r,this.lay(e,i.x,i.z,o));let a=.5+.5*Math.sin(r*.31)*Math.sin(r*.13+1),l=r*.021+.8;this.wind=[Math.cos(l)*(.25+a),Math.sin(l)*(.25+a)];let h=te.uWet?.value>.5,f=this.trees.filter(p=>p[0]<34),u=Math.abs(n.v),d=this.f.m.instanceMatrix.array,m=0,x=u>2.5&&f.some(p=>Math.hypot(p[1]-n.x,p[2]-n.z)<5.5)?t*u*2.2:0;for(let p of this.L){if(!p.on){if(p.t-=t,p.t>0||!f.length)continue;if(p.i??=Math.random(),p.sp=.75+Math.random()*.55,p.ph=Math.random()*6.28,p.fr=1.6+Math.random()*1.6,p.s=.12+Math.random()*.06,p.ry=Math.random()*6.28,p.vy=0,p.vx=p.vz=0,p.on=1,p.age=0,x>0&&Math.random()<x){x-=1;let v=Math.sin(n.yaw),_=Math.cos(n.yaw),M=(Math.random()-.5)*.9;if(p.x=n.x-v*.6+_*M,p.z=n.z-_*.6-v*M,p.y=this.floor(e,p.x,p.z),p.y<0){p.on=0;continue}p.y+=.03,p.vy=1+Math.random()*.09*u+Math.random(),p.vx=v*u*.28+_*M*1.6,p.vz=_*u*.28-v*M*1.6}else{if(h&&Math.random()<.5){p.on=0,p.t=3;continue}let v=f[Math.random()*Math.min(f.length,22)|0],_=Math.random()*6.28,M=Math.sqrt(Math.random())*3.4*v[3];p.x=v[1]+Math.cos(_)*M,p.z=v[2]+Math.sin(_)*M,p.y=4.2+Math.random()*4}}if(p.age+=t,p.on===1){this.floorAt(e,p),p.vy+=(-(h?1.9:1)*p.sp-p.vy)*Math.min(1,t*2.4),p.ph+=t*p.fr*2.1;let v=Math.cos(p.ph)*.75;if(p.vx+=(this.wind[0]+v*Math.cos(p.ry)-p.vx)*Math.min(1,t*1.8),p.vz+=(this.wind[1]+v*Math.sin(p.ry)-p.vz)*Math.min(1,t*1.8),p.x+=p.vx*t,p.z+=p.vz*t,p.y+=p.vy*t,p.ry+=t*(.5+p.sp*Math.sin(p.ph*.5)),p.y<=p.fl+.02&&p.vy<0){if(p.fl<0){p.on=0,p.t=Math.random();continue}p.y=p.fl+.012,p.on=2,p.rest=5+Math.random()*9}mr.set(Math.sin(p.ph)*.95,p.ry,Math.cos(p.ph*.83)*.7)}else{let v=p.x-n.x,_=p.z-n.z;if(u>2.5&&v*v+_*_<1.1&&(p.on=1,p.vy=1+Math.random()*1.2,p.vx=Math.sin(n.yaw)*u*.3,p.vz=Math.cos(n.yaw)*u*.3),p.rest-=t,p.rest<0){p.on=0,p.t=Math.random()*(h?4:1.5);continue}mr.set(.06,p.ry,.05)}let g=p.s*Math.min(1,p.age*4)*(p.on===2?Ut(p.rest*1.5,0,1):1);ma.compose(Qf.set(p.x,p.y,p.z),jf.setFromEuler(mr),td.setScalar(g)),ma.toArray(d,m++*16)}this.f.m.count=m,this.f.m.visible=m>0,this.f.m.instanceMatrix.needsUpdate=!0}floorAt(t,e){(e.y<1.2||e.fl===void 0)&&(e.fl=this.floor(t,e.x,e.z))}};var Ms=48,xh=class{constructor(t,e,n,i){this.w=e,this.scene=t,this.cells=new Map,this.busy=0,[this.r0,this.r1]=[[26,80],[44,130],[62,190],[84,260]][i],this.max=i>1?3:2,this.mat=Ot(new Yt({roughness:.8,side:me}),r=>{r.uniforms.tWC={value:n},r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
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
          diffuseColor.rgb=c; }`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(dR,dR*.7,uWet*step(.3,dR));").replace("#include <metalnessmap_fragment>","float metalnessFactor=dM;")},"relief"),this.dm=new Ds({side:me}),this.dm.onBeforeCompile=r=>{r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 col;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{float k=floor(col.a*255.+.5);if(k==2.||k==7.||k==8.)transformed=vec3(0.,-90.,0.);}`)},this.dm.customProgramCacheKey=()=>"reliefd"}got({cell:[t,e],lod:n,r:i}){this.busy--;let r=t+"_"+e,o=this.cells.get(r);if(!o||o.want!==n){o&&(o.ask=-1);return}if(o.m&&(this.scene.remove(o.m),o.m.geometry.dispose(),o.m=null),o.have=n,o.ask=-1,!i)return;let c=new re;c.setAttribute("position",new Zt(i.p,3)),c.setAttribute("normal",new Zt(i.n,4,!0)),c.setAttribute("col",new Zt(i.c,4,!0)),c.setAttribute("uv",new Zt(i.u,2)),c.setIndex(new Zt(i.i,1)),c.computeBoundingSphere();let a=o.m=new ee(c,this.mat);a.castShadow=a.receiveShadow=!0,a.customDepthMaterial=this.dm,a.matrixAutoUpdate=!1,a.layers.set(1),n===0&&a.layers.enable(0);let l=i.i.length;a.onBeforeShadow=(h,f,u,d)=>{d.right>100&&c.setDrawRange(0,0)},a.onAfterShadow=()=>c.setDrawRange(0,l),this.scene.add(a)}update(t,e){if(this.busy>=this.max)return;let n=Math.ceil(this.r1/Ms),i=Math.floor(t/Ms),r=Math.floor(e/Ms),o=[];if(!(this.key===i+"_"+r+"_"+Math.round(t/8)+"_"+Math.round(e/8)&&!this.pend)){this.key=i+"_"+r+"_"+Math.round(t/8)+"_"+Math.round(e/8),this.pend=!1;for(let c=i-n;c<=i+n;c++)for(let a=r-n;a<=r+n;a++){let l=Math.hypot(Math.max(c*Ms-t,0,t-(c+1)*Ms),Math.max(a*Ms-e,0,e-(a+1)*Ms));if(l>this.r1)continue;let h=c+"_"+a,f=this.cells.get(h),u=l<this.r0||f&&f.want===0&&l<this.r0+18?0:1;f||this.cells.set(h,f={i:c,j:a,have:-1,ask:-1}),f.want=u,f.have!==u&&f.ask!==u&&o.push([l,f])}for(let[c,a]of this.cells)Math.hypot((a.i+.5)*Ms-t,(a.j+.5)*Ms-e)>this.r1+90&&(a.m&&(this.scene.remove(a.m),a.m.geometry.dispose()),this.cells.delete(c));o.sort((c,a)=>c[0]-a[0]);for(let[,c]of o){if(this.busy>=this.max){this.pend=!0;break}this.busy++,c.ask=c.want,this.w.postMessage({cell:[c.i,c.j],lod:c.want})}}}get idle(){return!this.busy&&!this.pend}};var ed='"PingFang SC","Microsoft YaHei","Noto Sans SC","Noto Sans CJK SC","Heiti SC",sans-serif',nd='"Songti SC",SimSun,"Noto Serif SC","Noto Serif CJK SC",serif',vh=100,id=512,gr=80,m0=48,Zn=128,Hn=480,g0=2048,yh=25*gr,Po=yh+3*Hn,sd=[[["#9c1a16","#ffe9b8"],["#b3261c","#ffffff"],["#1f1a17","#f2c14e"],["#5c1712","#ffd98a"],["#c8621a","#fff6e4"]],[["#1d3b2f","#f5ead2"],["#f1ece1","#3a2418"],["#26211e","#f4efe6"],["#5a3a24","#f6e2b8"]],[["#15131f","#ff6ab4"],["#0f1522","#7fd0ff"],["#1a1210","#ffb347"],["#20102a","#d59bff"]],[["#22262b","#f0d9a0"],["#f0eee9","#5b4320"],["#3b1d1d","#f3d8a2"]],[["#143c78","#ffffff"],["#a3161c","#ffffff"],["#0d5a50","#ffffff"]],[["#f2f1ee","#1c1c1c"],["#1b4f8a","#ffffff"],["#17674a","#ffffff"],["#b8860f","#ffffff"],["#2a2a2c","#ffffff"],["#a8283a","#ffffff"]],[["#e9e7e1","#26364a"],["#24384f","#ffffff"],["#6a6d70","#ffffff"]]],MM=s=>{let t=7;for(let e of s)t=t*31+e.codePointAt(0)|0;return(t^t>>>13)>>>0},x0=[["#3a0610","#ff4a5e","#ffe2d8"],["#050f33","#3f8bff","#e4f0ff"],["#2c0733","#ff58d0","#ffe4f8"],["#062a22","#2ff0b0","#e6fff4"],["#331903","#ffb02e","#fff2cf"],["#5c0a0a","#ffd24a","#fff0c0"]],Io=class{constructor(t,e,n){this.d=e,this.cv=document.createElement("canvas"),this.cv.width=g0,this.cv.height=Po,this.c=this.cv.getContext("2d"),this.tex=new Mi(this.cv),this.tex.colorSpace=Me,this.tex.anisotropy=8,this.tex.flipY=!1,this.tex.minFilter=ln;let i=(r,o,c,a,l,h)=>{let f=new qe(r,o,c).translate(0,0,a),u=f.attributes.normal,d=f.attributes.uv;for(let g=0;g<d.count;g++)l(u,g)||d.setXY(g,.5,.985);let m=Ot(new Yt({map:this.tex,roughness:.42}),g=>{g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 cell;varying float vG;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv=cell.xy+vec2(uv.x*.996+.002,1.-uv.y)*`+h+";vG=cell.z;"),g.fragmentShader=g.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
varying float vG;`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*uNight*vG;")},"shop"+h),x=new Ke(new Float32Array(vh*4),4);f.setAttribute("cell",x);let p=new $e(t,[[f,m]],vh,!0);return p.ms[0].layers.enable(0),p.ms[0].userData.near=1,{P:p,cell:x}};this.F=i(1,.84,.13,.075,(r,o)=>r.getZ(o)>.5,`vec2(${1/4},${gr/Po})`),this.U=i(.16,1,.78,.66,(r,o)=>Math.abs(r.getX(o))>.5,`vec2(${Zn/g0},${Hn/Po})`),this.grid=new Map,this.sf=Array(vh).fill(null),this.su=Array(m0).fill(null),this.t=0,e.shops.forEach((r,o)=>{let c={i:o,x:r[0],z:r[1],yaw:r[2],w:r[3],y:r[4],cat:r[5],zh:r[6],en:r[7],H:r[8],k:MM(r[6])},a=[...c.zh].length;c.up=a>=2&&a<=6&&c.H>8&&/[\u3400-\u9fff]/.test(c.zh)&&(c.cat<4?c.k%100<62:c.k%100<22);let l=Math.floor(c.x/60)+"_"+Math.floor(c.z/60),h=this.grid.get(l);h||this.grid.set(l,h=[]),h.push(c)}),this.ag=new Map,this.by=e.streets.map(()=>[]),e.addr.forEach(r=>{let o={x:r[0],z:r[1],s:r[2],n:r[3],v:parseInt(r[3])};this.by[o.s].push(o);let c=Math.floor(o.x/60)+"_"+Math.floor(o.z/60),a=this.ag.get(c);a||this.ag.set(c,a=[]),a.push(o)}),this.si=new Map(e.streets.map((r,o)=>[r,o]))}static load(){return Ki("data/places.json")}fascia(t,e){let n=this.c,i=t%4*id,r=Math.floor(t/4)*gr,[o,c]=sd[e.cat][e.k%sd[e.cat].length],a=Math.max(150,e.w/.84*gr);n.save(),n.beginPath(),n.rect(i,r,id,gr),n.clip(),n.translate(i,r),n.scale(id/a,1),n.fillStyle=o,n.fillRect(0,0,a,gr),n.fillStyle=c,n.textBaseline="middle";let l=e.k%5===0?nd:ed,h=e.zh,f=e.en,u=50;n.font=`700 ${u}px ${l}`;let d=a-26,m=f&&n.measureText(h).width>d*.62,x=n.measureText(h).width;if(m||!f){u=m?38:50;do n.font=`700 ${u}px ${l}`,x=n.measureText(h).width;while(x>d&&--u>12);if(n.textAlign="center",n.fillText(h,a/2,m?30:42),m){let p=19;do n.font=`600 ${p}px Arial,sans-serif`;while(n.measureText(f).width>d&&--p>8);n.fillText(f,a/2,63)}}else{let p=27;do n.font=`600 ${p}px Arial,sans-serif`;while(n.measureText(f).width>d-x-22&&--p>9);let g=n.measureText(f).width,v=(a-x-g-20)/2;n.textAlign="left",n.fillText(f,v+x+20,46),n.font=`700 ${u}px ${l}`,n.fillText(h,v,42)}n.restore()}upright(t,e){let n=this.c,i=t%16*Zn,r=yh+Math.floor(t/16)*Hn,o=sd[e.cat],[c,a]=o[(e.k>>>3)%o.length],l=[...e.zh],h=(Hn-44)/l.length,f=Math.min(92,h*.92);n.save(),n.beginPath(),n.rect(i,r,Zn,Hn),n.clip(),n.fillStyle=c,n.fillRect(i,r,Zn,Hn),n.strokeStyle=n.fillStyle=a,n.lineWidth=5,n.beginPath(),n.roundRect(i+8,r+8,Zn-16,Hn-16,12),n.stroke(),n.textAlign="center",n.textBaseline="middle",n.font=`700 ${f}px ${e.k%5===0?nd:ed}`,l.forEach((u,d)=>n.fillText(u,i+Zn/2,r+24+h*(d+.5))),n.restore()}mall(t){if(t.mall===void 0){let e=this.g?.nearest(t.x,t.z,i=>i.c===11&&i.w>7,0),n=[...t.zh].length;t.mall=!!e&&e.d<26&&n>=2&&n<=8&&t.H>11&&/[\u3400-\u9fff]/.test(t.zh),t.mall&&(t.up=!0,t.len=Math.min(t.H-t.y-2,1.12*n+1.9),t.len<4&&(t.mall=!1))}return t.mall}neon(t,e){let n=this.c,i=t%16*Zn,r=yh+Math.floor(t/16)*Hn,[o,c,a]=x0[(e.k>>>5)%x0.length],l=[...e.zh],h=e.len/Hn/(1.42/Zn),f=78/h;n.save(),n.beginPath(),n.rect(i,r,Zn,Hn),n.clip(),n.fillStyle=o,n.fillRect(i,r,Zn,Hn),n.shadowColor=c,n.shadowBlur=9,n.strokeStyle=c;for(let[m,x]of[[7,4],[15,2.5]])n.lineWidth=x,n.beginPath(),n.roundRect(i+m,r+m,Zn-2*m,Hn-2*m,14),n.stroke();n.save(),n.translate(i+Zn/2,r+14+f/2),n.scale(1,1/h);for(let[m,x]of[[29,4],[20,2.5]])n.lineWidth=x,n.beginPath(),n.arc(0,0,m,0,7),n.stroke();n.fillStyle=a,n.beginPath();for(let m=0;m<10;m++){let x=m*Math.PI/5-Math.PI/2,p=m%2?6:14;n.lineTo(Math.cos(x)*p,Math.sin(x)*p)}n.fill(),n.restore();let u=(Hn-30-f)/l.length,d=Math.min(88,u*h*.9);n.fillStyle=a,n.shadowBlur=12,n.textAlign="center",n.textBaseline="middle",n.font=`700 ${d}px ${e.k%3===0?nd:ed}`,l.forEach((m,x)=>{n.save(),n.translate(i+Zn/2,r+14+f+u*(x+.5)),n.scale(1,1/h),n.fillText(m,0,0),n.restore()}),n.restore()}update(t,e){if(this.t-=t,this.t>0)return;this.t=.5;let n=[],i=Math.floor(e.x/60),r=Math.floor(e.z/60);for(let u=-3;u<=3;u++)for(let d=-3;d<=3;d++){let m=this.grid.get(i+u+"_"+(r+d));if(m)for(let x of m){let p=Math.hypot(x.x-e.x,x.z-e.z);p<175&&n.push([p,x])}}n.sort((u,d)=>u[0]-d[0]);let o=!1,c=n.slice(0,vh).map(u=>u[1]),a=n.filter(u=>(this.mall(u[1]),u[1].up)).slice(0,m0).map(u=>u[1]);for(let[u,d,m]of[[this.sf,c,"fascia"],[this.su,a,"upright"]]){let x=new Set(d);u.forEach((v,_)=>{v&&!x.has(v)&&(u[_]=null)});let p=new Set(u),g=0;for(let v of d)if(!p.has(v)){let _=u.indexOf(null);if(_<0||(u[_]=v,this[m==="upright"&&v.mall?"neon":m](_,v),o=!0,++g>40))break}}if(!o)return;this.tex.needsUpdate=!0;let l=new At,h=new he,f=new G(0,1,0);this.F.P.begin(),this.sf.forEach((u,d)=>{if(!u)return;l.compose(new G(u.x,u.y,u.z),h.setFromAxisAngle(f,u.yaw),new G(u.w,1,1));let m=this.F.P.mat(l);this.F.cell.array.set([d%4/4,Math.floor(d/4)*gr/Po,1.3+(u.cat===2?1.6:u.k%7*.22),0],m*4)}),this.F.P.end(),this.F.cell.needsUpdate=!0,this.U.P.begin(),this.su.forEach((u,d)=>{if(!u)return;let m=u.mall,x=m?u.len:[...u.zh].length*.62+.35,p=u.w*.5-.1;l.compose(new G(u.x+Math.cos(u.yaw)*p,u.y+(m?1.2:.75)+x/2,u.z-Math.sin(u.yaw)*p),h.setFromAxisAngle(f,u.yaw),new G(m?1.7:1,x,m?1.82:1));let g=this.U.P.mat(l);this.U.cell.array.set([d%16/16,(yh+Math.floor(d/16)*Hn)/Po,m?4.2:u.cat<4?3.1:1.8,0],g*4)}),this.U.P.end(),this.U.cell.needsUpdate=!0}here(t,e,n){let i=Math.floor(t/60),r=Math.floor(e/60),o=this.si.get(n),c=null,a=48,l=null,h=17;for(let f=-1;f<=1;f++)for(let u=-1;u<=1;u++){let d=i+f+"_"+(r+u);for(let m of this.ag.get(d)||[])if(m.s===o){let x=Math.hypot(m.x-t,m.z-e);x<a&&(a=x,c=m)}for(let m of this.grid.get(d)||[]){let x=Math.hypot(m.x-t,m.z-e);x<h&&(h=x,l=m)}}return{num:c?.n,shop:l}}ends(t,e,n,i,r){let o=this.by[this.si.get(t)]||[],c=null,a=null,l=190,h=190;for(let f of o){let u=(f.x-e)*i+(f.z-n)*r,d=Math.hypot(f.x-e,f.z-n);u>4&&d<l&&(l=d,c=f),u<-4&&d<h&&(h=d,a=f)}return[a?.n,c?.n]}};var rd='"PingFang SC","Microsoft YaHei","Noto Sans SC","Noto Sans CJK SC","Source Han Sans SC","Heiti SC",sans-serif',_h='Arial,"Helvetica Neue",Helvetica,sans-serif',oi=4,En=512,li=154,ks=288,v0=20,y0=12,bM=2048,Lo=5*li+3*ks;function _0(s){let t=s.trim(),e=t.match(/^(Middle|East|West|South|North|Central)\s+(.*)$/i),n=e?{middle:"M",central:"M",east:"E",west:"W",south:"S",north:"N"}[e[1].toLowerCase()]:"";e&&(t=e[2]);let i=t.match(/\s+No\.?\s*(\d)\s+(?=Road)/i);return i&&(t=t.replace(i[0]," "),n+=i[1]),t=t.replace(/\bRoad\b/i,"Rd.").replace(/\bAvenue\b/i,"Ave.").replace(/\bStreet\b/i,"St.").replace(/\bLane\b/i,"Ln.").replace(/\s+/g," "),n?`${t}(${n})`:t}var M0={N:"\u5317",S:"\u5357",E:"\u4E1C",W:"\u897F"},Mh=class{constructor(t,e,n,i){Object.assign(this,{g:e,ground:n,shops:i}),this.cv=document.createElement("canvas"),this.cv.width=bM,this.cv.height=Lo,this.c=this.cv.getContext("2d"),this.tex=new Mi(this.cv),this.tex.colorSpace=Me,this.tex.anisotropy=16,this.tex.flipY=!1,this.tex.generateMipmaps=!0,this.tex.minFilter=ln,this.face=Ot(new Yt({map:this.tex,roughness:.42,metalness:0}),l=>{l.fragmentShader=l.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*uNight*.85;")},"rsf"),this.metal=Ot(new Yt({color:10132896,roughness:.42,metalness:.75}),null,"rsm"),this.back=Ot(new Yt({color:9409430,roughness:.5,metalness:.5}),null,"rsb");let r=Ne([new Xt(.045,.05,2.34,16).translate(0,1.17,0),new Xt(.115,.05,.15,20).translate(0,2.405,0),new Xt(.12,.12,.02,20).translate(0,2.49,0),new Xt(.085,.1,.05,16).translate(0,.025,0)]);this.plates=[...Array(v0)].map((l,h)=>{let f=new Ve,u=1.5,d=.45,m=d/2,x=new Ve,p=h%oi/oi,g=Math.floor(h/oi)*li/Lo,v=1/oi,_=li/Lo,M=S=>{let b=new xn(u,d),y=b.attributes.uv;for(let T=0;T<4;T++)y.setXY(T,p+(y.getX(T)*.992+.004)*v,g+(1-y.getY(T))*_);return b.translate(0,0,.0222),S&&b.rotateY(Math.PI),b.translate(0,m,0),b};return x.position.y=2.5,f.fc=x,x.add(new ee(M(0),this.face),new ee(M(1),this.face),new ee(new qe(u+.012,d+.012,.042).translate(0,m,0),this.back)),f.post=new ee(r,this.metal),f.add(x,f.post),this.reg(t,f)});let o=Ne([new Xt(.11,.15,6.9,16).translate(0,3.45,0),new Xt(.055,.085,6.2,12).rotateZ(-Math.PI/2).translate(-3.05,6.45,0),new Xt(.045,.06,6,12).rotateZ(-Math.PI/2).translate(-2.95,5.45,0),new Xt(.24,.26,.06,16).translate(0,.03,0)]);this.boards=[...Array(y0)].map((l,h)=>{let f=new Ve,u=3.75,d=u*ks/En,m=h%oi/oi,x=(5*li+Math.floor(h/oi)*ks)/Lo,p=new xn(u,d),g=p.attributes.uv;for(let v=0;v<4;v++)g.setXY(v,m+(g.getX(v)*.992+.004)/oi,x+(1-g.getY(v))*ks/Lo);return p.translate(-4.15,5.95,.13),f.add(new ee(p,this.face),new ee(new qe(u+.03,d+.03,.05).translate(-4.15,5.95,.1),this.back),new ee(o,this.metal)),this.reg(t,f)}),this.placed=new Map,this.done=new Set,this.items=[],this.slot={p:Array(v0).fill(null),b:Array(y0).fill(null)},this.t=0,this.cell=new Map;let c=e.X,a=e.Z;e.adj.forEach((l,h)=>{if(l.length<2||e.H[h]>.3)return;let f=new Set,u=[];for(let[x,p]of l){let g=e.ways[x];g.c<2||g.c>11||g.c===10||(e.names[g.nm][0]&&f.add(g.nm),u.push([g,p]))}if(f.size<2)return;let d=Math.floor(c[h]/100)+"_"+Math.floor(a[h]/100),m=this.cell.get(d);m||this.cell.set(d,m=[]),m.push([h,u])})}reg(t,e){return e.traverse(n=>{n.layers.set(1),n.isMesh&&(n.castShadow=!0,n.receiveShadow=!0,n.material===this.face&&n.layers.enable(0))}),e.visible=!1,t.add(e),e}spot(t,e){let n=this.ground.kindAt(t,e);return n===1||n===3||n===4||n===2}near(t,e,n,i,r){return this.items.some(o=>o.ty===r&&o.nm===t&&Math.hypot(o.x-e,o.z-n)<i)}plan(t,e){let n=this.g,i=n.X,r=n.Z,o=i[t],c=r[t],a=e.map(([x,p])=>[x,p]),l=Math.max(...e.map(([x])=>x.w)),h=[];for(let[x,p]of a)for(let g of[1,-1]){let v=p+g;if(v<0||v>=x.n.length)continue;let _=v,M=Math.hypot(i[x.n[v]]-o,r[x.n[v]]-c);for(;M<14&&_+g>=0&&_+g<x.n.length;)M+=Math.hypot(i[x.n[_+g]]-i[x.n[_]],r[x.n[_+g]]-r[x.n[_]]),_+=g;let S=i[x.n[_]]-o,b=r[x.n[_]]-c,y=Math.hypot(S,b)||1;y<5||h.push({w:x,k:p,s:g,dx:S/y,dz:b/y,yaw:Math.atan2(S,b)})}let f=x=>{for(let p of[l/2+3,l/2+6,l/2+10])for(let g of[1,-1])for(let v of[1,1.9,2.8]){let _=g*(x.w.w/2+v),M=o+x.dx*p-x.dz*_,S=c+x.dz*p+x.dx*_;if(this.spot(M,S)&&this.spot(M+.3,S)&&this.spot(M,S+.3))return[M,S]}return null},u=x=>x.c<=6?"B":"C",d=h.find(x=>x.w.c<=5&&n.names[x.w.nm][0]),m=d&&h.find(x=>x.w.c<=5&&x.w.nm!==d.w.nm&&n.names[x.w.nm][0]&&Math.abs(Math.sin(x.yaw-d.yaw))>.5);if(m&&!this.items.some(x=>x.sz==="A"&&Math.hypot(x.x-o,x.z-c)<40)){let x=f(d);x&&(this.push({ty:"p",sz:"A",nm:d.w.nm,x:x[0],z:x[1],yaw:d.yaw+Math.PI/2,up:0}),this.push({ty:"p",sz:"A",nm:m.w.nm,x:x[0],z:x[1],yaw:m.yaw+Math.PI/2,up:1}))}for(let x of h){let p=x.w.nm;if(!n.names[p][0]||this.near(p,o,c,34,"p"))continue;let g=f(x);g&&this.push({ty:"p",sz:u(x.w),nm:p,x:g[0],z:g[1],yaw:x.yaw+Math.PI/2})}for(let x of h){if(x.w.c>6||x.w.w<7||x.w.one&&x.s>0)continue;let p=fe(x.yaw+Math.PI);if(this.items.some(T=>T.ty==="b"&&Math.hypot(T.x-o,T.z-c)<75&&Math.abs(fe(T.hd-p))<.8))continue;let g=(T,D)=>{let E=null;for(let U of h){if(U===x||U.w.one&&U.s<0)continue;let O=fe(U.yaw-p);O>T&&O<D&&n.names[U.w.nm][0]&&(!E||U.w.c<E.w.c)&&(E=U)}return E&&E.w.nm},v=g(-.6,.6),_=g(.6,2.5),M=g(-2.5,-.6);if(_===null&&M===null||!(_??M??0)||[_,M].every(T=>T===null||T===x.w.nm))continue;let S=42,b=-Math.cos(p),y=Math.sin(p);t:for(let T of[S,34,52,26])for(let D of[1,1.8,2.6]){let E=n.nearest(o+x.dx*T,c+x.dz*T,C=>C===x.w||C.nm===x.w.nm,1);if(!E||E.d>7)continue;let U=E.w.w/2+D,O=E.x+b*U,w=E.z+y*U;if(this.spot(O,w)){this.push({ty:"b",nm:x.w.nm,x:O,z:w,hd:p,yaw:p+Math.PI,f:v??x.w.nm,l:_,r:M,ends:v===null});break t}}}}axis(t){if(!this.ax){this.ax=new Map;let e=this.g,n=new Map;for(let i of e.ways){if(!e.names[i.nm][0])continue;let r=n.get(i.nm)||[0,0];for(let o=1;o<i.n.length;o++)r[0]+=Math.abs(e.X[i.n[o]]-e.X[i.n[o-1]]),r[1]+=Math.abs(e.Z[i.n[o]]-e.Z[i.n[o-1]]);n.set(i.nm,r)}for(let[i,r]of n)this.ax.set(i,r[0]/(r[0]+r[1]+.01))}return this.ax.get(t)??.5}drawPlate(t,e){let n=this.c,i=t%oi*En,r=Math.floor(t/oi)*li,[o,c]=this.g.names[e.nm],a=li*.635;n.save(),n.beginPath(),n.rect(i,r,En,li),n.clip();let l=e.sz==="A"?.8:1,h=(T,D,E,U)=>{n.save(),n.translate(D,E),n.scale(l,1),U?n.fillText(T,0,0,U):n.fillText(T,0,0),n.restore()};n.fillStyle="#eef0f0",n.fillRect(i,r,En,li),n.fillStyle="#1766b4",n.fillRect(i+5,r+5,En-10,a-5);let f=Math.cos(e.yaw),u=-Math.sin(e.yaw),d=this.axis(e.nm),m=Math.abs(d-.5)<.1?Math.abs(u)>Math.abs(f):d<.5,x=m?u<0?"N":"S":f>0?"E":"W",p={N:"S",S:"N",E:"W",W:"E"}[x];n.textAlign="center",n.textBaseline="middle",n.fillStyle="#fff";let g=this.shops.ends(o,e.x,e.z,f,u),v=g[0]||g[1];n.font=`600 ${v?33:38}px ${rd}`;let _=v?.34:.53;h(M0[p],i+40,r+a*_),h(M0[x],i+En-40,r+a*_),n.font=`600 25px ${_h}`,g[0]&&h(g[0],i+40,r+a*.74,66),g[1]&&h(g[1],i+En-40,r+a*.74,66);let M=o.length,S=Math.min(84,372/M*.97);n.font=`600 ${S}px ${rd}`;let b=Math.min(S*1.12,384/M);[...o].forEach((T,D)=>h(T,i+En/2+(D-(M-1)/2)*b,r+a*.54)),n.fillStyle="#17191b",n.font=`500 31px ${_h}`,h(p,i+38,r+a+(li-a)*.5),h(x,i+En-38,r+a+(li-a)*.5);let y=_0(c||"");S=31;do n.font=`500 ${S}px ${_h}`;while(n.measureText(y).width>372&&--S>14);h(y,i+En/2,r+a+(li-a)*.5),n.restore()}drawBoard(t,e){let n=this.c,i=t%oi*En,r=5*li+Math.floor(t/oi)*ks,o=this.g.names;n.save(),n.beginPath(),n.rect(i,r,En,ks),n.clip(),n.fillStyle="#1b5fb0",n.fillRect(i,r,En,ks),n.strokeStyle="#fff",n.lineWidth=5,n.beginPath(),n.roundRect(i+9,r+9,En-18,ks-18,16),n.stroke(),n.fillStyle=n.strokeStyle="#fff",n.textAlign="center",n.textBaseline="middle";let c=i+En/2,a=r+196,l=(f,u,d,m,x)=>{let[p,g]=o[f],v=x;do n.font=`600 ${v}px ${rd}`;while(n.measureText(p).width>m&&--v>14);n.fillText(p,u,d);let _=_0(g||"").toUpperCase(),M=Math.round(v*.52);do n.font=`600 ${M}px ${_h}`;while(n.measureText(_).width>m&&--M>9);n.fillText(_,u,d+v*.5+M*.72)},h=(f,u,d)=>{n.save(),n.translate(u,d),n.rotate(f),n.beginPath(),n.moveTo(0,-25),n.lineTo(20,3),n.lineTo(7,0),n.lineTo(7,10),n.lineTo(-7,10),n.lineTo(-7,0),n.lineTo(-20,3),n.closePath(),n.fill(),n.restore()};n.fillRect(c-7,a-(e.ends?0:62),14,(e.ends?0:62)+72),e.l!==null&&(n.fillRect(c-46,a-7,46,14),h(-Math.PI/2,c-52,a),l(e.l,i+116,a-12,178,42)),e.r!==null&&(n.fillRect(c,a-7,46,14),h(Math.PI/2,c+52,a),l(e.r,i+En-116,a-12,178,42)),e.ends||(h(0,c,a-66),l(e.f,c,r+48,420,50)),n.restore()}update(t,e){if(this.t-=t,this.t>0)return;this.t=.4;let n=Math.floor(e.x/100),i=Math.floor(e.z/100),r=14;for(let c=0;c<=2&&r;c++)for(let a=-c;a<=c&&r;a++)for(let l=-c;l<=c&&r;l++){if(Math.max(Math.abs(a),Math.abs(l))!==c)continue;let h=this.cell.get(n+a+"_"+(i+l));if(h)for(let[f,u]of h)this.done.has(f)||!r||this.ground.kindAt(this.g.X[f],this.g.Z[f])<0||(this.done.add(f),r--,this.plan(f,u))}let o=!1;for(let[c,a,l]of[["p",this.plates,130],["b",this.boards,190]]){let h=this.items.filter(u=>u.ty===c).map(u=>[Math.hypot(u.x-e.x,u.z-e.z),u]).filter(u=>u[0]<l).sort((u,d)=>u[0]-d[0]).slice(0,a.length).map(u=>u[1]),f=this.slot[c];f.forEach((u,d)=>{u&&!h.includes(u)&&(f[d]=null,a[d].visible=!1)});for(let u of h){if(f.includes(u))continue;let d=f.indexOf(null);if(d<0)break;f[d]=u;let m=a[d];if(m.position.set(u.x,.13,u.z),m.rotation.y=u.yaw,m.visible=!0,c==="p"){let x={A:[1,.8],B:[1,1],C:[.8,.8]}[u.sz];m.fc.scale.set(x[0],x[1],1),m.fc.position.y=2.5+(u.up?.385:0),m.post.visible=!u.up}c==="p"?this.drawPlate(d,u):this.drawBoard(d,u),o=!0}}o&&(this.tex.needsUpdate=!0)}clear(t,e){for(let n of this.boardsNear||[]){let i=t-n.x,r=e-n.z,o=i*Math.sin(n.yaw)+r*Math.cos(n.yaw),c=i*Math.cos(n.yaw)-r*Math.sin(n.yaw);if(o>-4&&o<30&&c>-11&&c<4)return!0}return!1}push(t){t.ty==="b"&&(this.boardsNear||=[]).push(t),this.items.push(t),this.onAdd?.(t)}};var bh=class{constructor(){this.vol=.8}start(){if(this.c){this.c.resume();return}let t=this.c=new(window.AudioContext||window.webkitAudioContext);this.out=t.createGain(),this.out.gain.value=this.vol;let e=t.createDynamicsCompressor();this.out.connect(e).connect(t.destination);let n=t.sampleRate*4,i=t.createBuffer(2,n,t.sampleRate);for(let o=0;o<2;o++){let c=i.getChannelData(o),a=0;for(let l=0;l<n;l++){let h=Math.random()*2-1;a=a*.985+h*.06,c[l]=h*.35+a}for(let l=0;l<4e3;l++)c[l]=c[l]*l/4e3+c[n-4e3+l]*(1-l/4e3)}this.nb=i;let r=(o,c,a)=>{let l=t.createBufferSource();l.buffer=i,l.loop=!0,l.loopEnd=3.9;let h=t.createBiquadFilter();h.type=o,h.frequency.value=c,h.Q.value=a;let f=t.createGain();return f.gain.value=0,l.connect(h).connect(f).connect(this.out),l.start(0,Math.random()*3),{b:h,g:f.gain}};this.wind=r("bandpass",420,.5),this.tyre=r("bandpass",900,.7),this.city=r("lowpass",210,.3),this.wet=r("highpass",3200,.4),this.rain=r("bandpass",5200,.3),this.car=r("bandpass",320,.5),this.tk=0,this.chirp=3;{let o=t.createGain(),c=t.createBiquadFilter();o.gain.value=0,c.type="lowpass",c.frequency.value=1500,this.motor={g:o.gain,o:[["triangle",1],["sawtooth",2.01],["sine",5.98]].map(([a,l],h)=>{let f=t.createOscillator(),u=t.createGain();return f.type=a,u.gain.value=[.6,.1,.22][h],f.connect(u).connect(c),f.start(),[f,l]})},c.connect(o).connect(this.out)}}click(t,e,n,i="square",r=0,o){let c=this.c,a=c.createOscillator(),l=c.createGain(),h=c.currentTime;a.type=i,a.frequency.setValueAtTime(t,h),o&&a.frequency.exponentialRampToValueAtTime(o,h+e),l.gain.setValueAtTime(n,h),l.gain.exponentialRampToValueAtTime(1e-4,h+e);let f=c.createStereoPanner();f.pan.value=r,a.connect(l).connect(f).connect(this.out),a.start(),a.stop(h+e)}thud(t,e=160){if(!this.c)return;let n=this.c,i=n.createBufferSource(),r=n.createBiquadFilter(),o=n.createGain(),c=n.currentTime;i.buffer=this.nb,r.type="lowpass",r.frequency.value=e*3,o.gain.setValueAtTime(t,c),o.gain.exponentialRampToValueAtTime(.001,c+.22),i.connect(r).connect(o).connect(this.out),i.start(0,Math.random()*3,.25),this.click(e,.14,t*.5,"sine",0,45)}horn(){if(this.c)for(let t of[415,523])this.click(t,.34,.075,"square"),this.click(t*2,.3,.03,"sawtooth")}bell(){if(this.c)for(let[t,e]of[[0,1],[.16,.8]])setTimeout(()=>{for(let[n,i]of[[2350,.1],[3920,.05],[5610,.03]])this.click(n,.9,i*e,"sine")},t*1e3)}pass(t,e){if(this.c)if(t==="bike")for(let n of[0,.15])setTimeout(()=>{for(let[i,r]of[[2050,.06],[3420,.03]])this.click(i,.7,r*e,"sine",-.3)},n*1e3);else for(let n of[0,.2])setTimeout(()=>this.click(470,.13,.05*e,"square",-.3),n*1e3)}ev(t,e=1){t==="kerb"&&this.thud(.3,130),t==="land"&&this.thud(Ut(e*.09,.1,.6),95),t==="bump"&&this.thud(Ut(e*.1,.1,.6),140),t==="crash"&&(this.thud(.9,80),setTimeout(()=>this.thud(.5,220),130)),t==="hop"&&this.thud(.12,260),t==="gate"&&(this.click(880,.35,.09,"sine"),setTimeout(()=>this.click(1320,.5,.09,"sine"),90)),t==="done"&&[660,880,1100,1320].forEach((n,i)=>setTimeout(()=>this.click(n,.8,.09,"sine"),i*130))}update(t,e){if(!this.c)return;let n=Math.abs(e.v),i=(o,c)=>o.setTargetAtTime(c,this.c.currentTime,.08),r=e.live?1:0;i(this.wind.g,r*Ut((n-3)/16,0,1)**1.6*.55),this.wind.b.frequency.value=300+n*42,i(this.tyre.g,r*(e.air?0:Ut(n/14,0,1)*(e.kind===1||e.kind===4?.16:.085))),this.tyre.b.frequency.value=420+n*70,i(this.city.g,e.night?.16:.2),i(this.wet.g,r*(e.night&&!e.air?Ut(n/12,0,1)*.055:0)),i(this.rain.g,e.night?.018:0),i(this.car.g,Ut(1-e.near/26,0,1)*.5*Ut(e.nearV/9,.12,1)),this.car.b.frequency.value=240+e.nearV*30;{let o=this.motor;i(o.g,r*e.motor*Ut(n/1.5,0,1)*.085);for(let[c,a]of o.o)c.frequency.setTargetAtTime((62+n*31)*a,this.c.currentTime,.05)}if(r&&!e.pedal&&n>1.2&&!e.air&&(this.tk-=t*n*2.1,this.tk<=0&&(this.tk=1,this.click(3100+Math.random()*500,.012,.022))),!e.night&&(this.chirp-=t,this.chirp<0)){this.chirp=1.5+Math.random()*6;let o=Math.random()*1.6-.8,c=3300+Math.random()*1700,a=1+Math.random()*4|0;for(let l=0;l<a;l++)setTimeout(()=>this.c&&this.click(c,.07,.013,"sine",o,c*1.35),l*110)}}set(t){this.vol=t,this.out&&(this.out.gain.value=t)}};var b0={en:{bike:"Bicycle",ebike:"Electric bike",toebike:"Switch to the electric bike",tobike:"Switch to the bicycle",swap:"Swap bicycle and electric bike (when stopped)",stopfirst:"Stop first, then swap",hinte:"throttle",ride:"Ride",routes:"Timed rides",map:"Map",settings:"Settings",controls:"Controls",back:"Back",sunrise:"Sunrise",night:"Rainy night",start:"Start point",loading:["Laying out the streets","Raising sixty-eight thousand buildings","Planting the plane trees","Letting the light in"],first:"The first visit downloads about 45 MB",resume:"Resume",quit:"Main menu",restart:"Restart",paused:"Paused",graphics:"Graphics",q:["Low","Medium","High","Ultra"],volume:"Sound",fov:"Field of view",shake:"Camera shake",lang:"Language",labels:"Street names",on:"On",off:"Off",auto:"Auto resolution",pedal:"Pedal / throttle",brake:"Brake, then reverse",left:"Turn left",right:"Turn right",keytest:"Press a key to check it: it lights up if the game hears it.",sprint:"Sprint (electric bike: up to 45 km/h)",hop:"Hold, let go to hop (electric bike: brake)",look:"Look around",walk:"Get off and walk the bike, or get back on",cam:"Change camera",bell:"Bell / horn",reset:"Unstick: back to the last safe spot",time:"Switch sunrise and night",mapk:"Open the map",pause:"Pause",hint1:"to pedal",hint2:"to steer",mapHint:"Click any street to ride there",best:"Best",done:"Ride complete",newBest:"New best time",again:"Ride again",free:"Keep riding",credit:"Map data \xA9 OpenStreetMap contributors \xB7 Places: OpenStreetMap, Overture Maps \xB7 Buildings: OpenStreetMap, 3D-GloBFP (CC BY 4.0)",touch:"Drag to look",gate:"Checkpoint",from:"Start here"},zh:{bike:"\u81EA\u884C\u8F66",ebike:"\u7535\u52A8\u8F66",toebike:"\u6362\u6210\u7535\u52A8\u8F66",tobike:"\u6362\u6210\u81EA\u884C\u8F66",swap:"\u505C\u8F66\u65F6\u6362\u8F66\uFF1A\u81EA\u884C\u8F66 / \u7535\u52A8\u8F66",stopfirst:"\u5148\u505C\u4E0B\uFF0C\u518D\u6362\u8F66",hinte:"\u52A0\u901F",ride:"\u5F00\u59CB\u9A91\u884C",routes:"\u8BA1\u65F6\u8DEF\u7EBF",map:"\u5730\u56FE",settings:"\u8BBE\u7F6E",controls:"\u64CD\u4F5C",back:"\u8FD4\u56DE",sunrise:"\u65E5\u51FA",night:"\u96E8\u591C",start:"\u51FA\u53D1\u5730\u70B9",loading:["\u94FA\u5F00\u8857\u9053","\u7ACB\u8D77\u516D\u4E07\u516B\u5343\u680B\u697C","\u79CD\u4E0B\u68A7\u6850","\u7B49\u7B2C\u4E00\u7F15\u5149"],first:"\u9996\u6B21\u8FDB\u5165\u7EA6\u9700\u4E0B\u8F7D 45 MB",resume:"\u7EE7\u7EED",quit:"\u4E3B\u83DC\u5355",restart:"\u91CD\u65B0\u5F00\u59CB",paused:"\u5DF2\u6682\u505C",graphics:"\u753B\u8D28",q:["\u4F4E","\u4E2D","\u9AD8","\u6781\u9AD8"],volume:"\u97F3\u91CF",fov:"\u89C6\u91CE",shake:"\u955C\u5934\u6643\u52A8",lang:"\u8BED\u8A00",labels:"\u8857\u9053\u540D\u79F0",on:"\u5F00",off:"\u5173",auto:"\u81EA\u52A8\u5206\u8FA8\u7387",pedal:"\u8E29\u8E0F / \u52A0\u901F",brake:"\u5239\u8F66\uFF0C\u505C\u4E0B\u540E\u5012\u9000",left:"\u5DE6\u8F6C",right:"\u53F3\u8F6C",keytest:"\u6309\u4EFB\u610F\u952E\u6D4B\u8BD5\uFF1A\u4EAE\u8D77\u8868\u793A\u6E38\u620F\u6536\u5230\u4E86\u3002",sprint:"\u51B2\u523A\uFF08\u7535\u52A8\u8F66\u6700\u9AD8 45 km/h\uFF09",hop:"\u6309\u4F4F\uFF0C\u677E\u5F00\u8D77\u8DF3\uFF08\u7535\u52A8\u8F66\u4E3A\u5239\u8F66\uFF09",look:"\u73AF\u987E",walk:"\u4E0B\u8F66\u63A8\u884C / \u4E0A\u8F66",cam:"\u5207\u6362\u89C6\u89D2",bell:"\u6309\u94C3 / \u5587\u53ED",reset:"\u56DE\u5230\u4E0A\u4E00\u4E2A\u5B89\u5168\u70B9",time:"\u5207\u6362\u65E5\u51FA\u4E0E\u96E8\u591C",mapk:"\u6253\u5F00\u5730\u56FE",pause:"\u6682\u505C",hint1:"\u8E29\u8E0F",hint2:"\u8F6C\u5411",mapHint:"\u70B9\u51FB\u4EFB\u610F\u8857\u9053\u5373\u53EF\u524D\u5F80",best:"\u6700\u4F73",done:"\u9A91\u884C\u5B8C\u6210",newBest:"\u65B0\u7EAA\u5F55",again:"\u518D\u9A91\u4E00\u6B21",free:"\u81EA\u7531\u9A91\u884C",credit:"\u5730\u56FE\u6570\u636E \xA9 OpenStreetMap \u8D21\u732E\u8005 \xB7 \u5E97\u94FA\uFF1AOpenStreetMap\u3001Overture Maps \xB7 \u5EFA\u7B51\uFF1AOpenStreetMap\u30013D-GloBFP (CC BY 4.0)",touch:"\u62D6\u52A8\u73AF\u987E",gate:"\u68C0\u67E5\u70B9",from:"\u4ECE\u8FD9\u91CC\u51FA\u53D1"}},No=[{id:"bund",en:"The Bund",zh:"\u5916\u6EE9",p:[121.48655,31.2385],h:5},{id:"lujiazui",en:"Lujiazui",zh:"\u9646\u5BB6\u5634",p:[121.505,31.2372],h:300},{id:"nanjing",en:"Nanjing Road",zh:"\u5357\u4EAC\u8DEF\u6B65\u884C\u8857",p:[121.482,31.2401],h:75},{id:"wukang",en:"Wukang Road",zh:"\u6B66\u5EB7\u8DEF",p:[121.4361,31.2115],h:190},{id:"square",en:"People's Square",zh:"\u4EBA\u6C11\u5E7F\u573A",p:[121.4705,31.23],h:80},{id:"creek",en:"Suzhou Creek",zh:"\u82CF\u5DDE\u6CB3",p:[121.4777,31.2437],h:80},{id:"yuyuan",en:"Yu Garden",zh:"\u8C6B\u56ED",p:[121.491,31.2274],h:280},{id:"jingan",en:"Jing'an Temple",zh:"\u9759\u5B89\u5BFA",p:[121.4449,31.2268],h:60},{id:"hengshan",en:"Hengshan Road",zh:"\u8861\u5C71\u8DEF",p:[121.4373,31.2001],h:40}],Do=[{id:"bund",en:"Bund Dawn Run",zh:"\u5916\u6EE9\u6668\u9A91",d:{en:"Down the waterfront, over Garden Bridge and along the creek",zh:"\u6CBF\u6C5F\u800C\u884C\uFF0C\u8FC7\u5916\u767D\u6E21\u6865\uFF0C\u6CBF\u82CF\u5DDE\u6CB3\u897F\u53BB"},p:[[121.4884,31.2338],[121.48655,31.2385],[121.4859,31.2453],[121.4777,31.2437],[121.4719,31.2437]]},{id:"plane",en:"Plane Tree Loop",zh:"\u68A7\u6850\u73AF\u7EBF",d:{en:"Wukang, Anfu, Changle and Hengshan roads under the leaves",zh:"\u6B66\u5EB7\u8DEF\u3001\u5B89\u798F\u8DEF\u3001\u957F\u4E50\u8DEF\u3001\u8861\u5C71\u8DEF\uFF0C\u4E00\u8DEF\u6D53\u836B"},p:[[121.4345,31.2052],[121.4362,31.213],[121.448,31.2165],[121.456,31.214],[121.45,31.2075],[121.4405,31.2035]]},{id:"cross",en:"East to West",zh:"\u4E1C\u897F\u7A7F\u57CE",d:{en:"From Nanjing Road across town to Jing'an and Zhongshan Park",zh:"\u5357\u4EAC\u8DEF\u51FA\u53D1\uFF0C\u7ECF\u9759\u5B89\u76F4\u5230\u4E2D\u5C71\u516C\u56ED"},p:[[121.4839,31.2406],[121.4722,31.2337],[121.4623,31.2328],[121.4449,31.2268],[121.4382,31.2251],[121.426,31.2205]]},{id:"pudong",en:"Under the Towers",zh:"\u9AD8\u697C\u4E4B\u4E0B",d:{en:"Century Avenue, Lujiazui and the Pudong riverside",zh:"\u4E16\u7EAA\u5927\u9053\u3001\u9646\u5BB6\u5634\u4E0E\u6EE8\u6C5F"},p:[[121.522,31.229],[121.508,31.236],[121.499,31.24],[121.503,31.245],[121.512,31.247]]}];var Be=s=>document.querySelector(s),On=new URLSearchParams(location.search),Ta=On.has("touch")||matchMedia("(pointer:coarse)").matches;Ta&&document.body.classList.add("tch");var Go={get(s,t){try{return JSON.parse(localStorage.getItem("shr."+s))??t}catch{return t}},set(s,t){try{localStorage.setItem("shr."+s,JSON.stringify(t))}catch{}}},SM=[{pr:.8,msaa:0,ao:!1,sh:1024,treeFar:330,tree0:14,tree1:48,cars:18,cyc:7,peds:16,pedLod:7,mirror:.25,R:750},{pr:1,msaa:2,ao:!0,sh:1536,treeFar:480,tree0:24,tree1:70,cars:28,cyc:13,peds:34,pedLod:14,mirror:.4,R:950},{pr:1.25,msaa:4,ao:!0,sh:2048,treeFar:640,tree0:36,tree1:90,cars:40,cyc:22,peds:56,pedLod:22,mirror:.5,R:1150},{pr:2,msaa:4,ao:!0,sh:3072,treeFar:800,tree0:52,tree1:125,cars:56,cyc:32,peds:84,pedLod:34,mirror:.7,R:1250}],Et=Go.get("opt",{q:Ta?0:2,vol:.8,fov:64,shake:!0,lang:(navigator.language||"").startsWith("zh")?"zh":"en",labels:!0,auto:!0,mode:"day",place:"bund",veh:"bike"});Et.veh||="bike";On.has("veh")&&(Et.veh=On.get("veh")==="ebike"?"ebike":"bike");On.has("q")&&(Et.q=+On.get("q"));On.has("mode")&&(Et.mode=On.get("mode"));On.has("place")&&(Et.place=On.get("place"));On.has("lang")&&(Et.lang=On.get("lang"));var ci=SM[Et.q],S0=Et.q?[...Array(14).keys()]:[0,1,4,7,8,10,13],Tt=s=>b0[Et.lang][s],ts=()=>Go.set("opt",Et),I0=0,ga=(s,t)=>{I0=s,Be("#lb").style.width=s*100+"%",t!==void 0&&(Be("#lm").textContent=Tt("loading")[t])},ba=Be("#c"),Oe=new Hc({canvas:ba,antialias:!1,powerPreference:"high-performance",stencil:!1});Oe.toneMapping=ii;Oe.shadowMap.enabled=!0;Oe.shadowMap.type=rr;Oe.autoClear=!0;Oe.info.autoReset=!1;var De=new us;De.fog=new Va(0,1,2);var Te=new je(Et.fov,1,.12,14e3);Te.layers.enable(1);De.add(Te);var Q={mode:"load",time:0,camMode:0,orbit:0,orbitP:0,lastLook:-9,shake:0,fov:Et.fov,fade:0,scale:1},xr={solid:[],on:null,wet:!1},Kn=new bh;Kn.vol=Et.vol;var bs={};async function Qi(s,t,e={}){let n=await jc(t),i=new Qe(n);return i.flipY=!1,i.wrapS=i.wrapT=e.clamp?Dn:vi,i.colorSpace=e.srgb?Me:si,i.anisotropy=e.an??8,i.generateMipmaps=!e.nomip,i.minFilter=e.nomip?Ce:ln,i.needsUpdate=!0,bs[s]=i}async function Sh(s,t,e,n){let i=ci.pr<1?512:1024,r=new Uint8Array(i*i*4*t),o=new OffscreenCanvas(i,i),c=o.getContext("2d",{willReadFrequently:!0});await Promise.all([...Array(t)].map(async(l,h)=>{let f=await jc(`assets/tex/${s}${h}_${e}.webp`);c.drawImage(f,0,0,i,i),r.set(c.getImageData(0,0,i,i).data,i*i*4*h),f.close()}));let a=new er(r,i,i,t);return a.format=sn,a.colorSpace=n?Me:si,a.wrapS=a.wrapT=vi,a.minFilter=ln,a.magFilter=Ce,a.generateMipmaps=!0,a.anisotropy=8,a.needsUpdate=!0,a}var cd=new Xc,Uo=s=>cd.loadAsync(Jm(s)),wh,w0,ws,ko,ae,Rn,rn,_a,Ts,L0,Ph,md,Vo,Nh,Vs,at,es,Ci,Ih,Pi,ns,_r,Lh,va,Eh,Dh;async function wM(){ga(.03,0),Be("#lf").textContent=Tt("first"),ae=await Ki("data/meta.json");let s=new Worker(Zc+"cityworker.js?v="+Kc),t=new Promise((R,A)=>{s.onmessage=P=>{P.data.cell?Lh.got(P.data):R(P.data)},s.onerror=A});s.postMessage({url:Zc+"data/buildings.bin?v="+Kc,meta:ae});let e=[],n=(R,A)=>(e.push(R.then(P=>(ga(Math.min(.9,I0+A)),P))),R),i=[n(Sh("g",8,"c",!0),.06),n(Sh("g",8,"n",!1),.06),n(Sh("w",12,"c",!0),.06),n(Sh("w",12,"n",!1),.06),n(h0(ae),.06),n(Vn("data/strips.bin",!0),.02),n(Vn("assets/rider.bin",!0).then(R=>cd.parseAsync(R,"")),.06),n(Promise.all([Uo("assets/bike.glb"),Uo("assets/ebike.glb")]),.03),n(Uo("assets/cars.glb"),.05),n(Uo("assets/props.glb"),.05),n(Uo("assets/street.glb"),.02),n(Vn("assets/carts.bin",!0).then(R=>cd.parseAsync(R,"")),.02)];n(Qi("vis","data/sky.webp",{nomip:!0,clamp:!0,an:1}),.03),n(Qi("sky_day","assets/sky_day.webp",{nomip:!0,an:1}),.02),n(Qi("sky_night","assets/sky_night.webp",{nomip:!0,an:1}),.01),n(Qi("bark","assets/tex/bark_c.webp",{srgb:!0}),.01),n(Qi("leafPlane","assets/tex/leaf_plane.webp",{srgb:!0}),.01),n(Qi("leafCamphor","assets/tex/leaf_camphor.webp",{srgb:!0}),.01),n(Qi("ads","assets/tex/ads.webp",{srgb:!0,clamp:!0}),.01);let r=n(Ki("data/stops.json"),.01);n(Qi("leafFallen","assets/tex/leaf_fallen.webp",{srgb:!0,clamp:!0}),.004);for(let R of S0)n(Qi("p"+R+"c",`assets/p${R}_c.webp`,{srgb:!0,clamp:!0}),.008),n(Qi("p"+R+"n",`assets/p${R}_n.webp`,{clamp:!0}),.004);let o=n(jc("assets/map.webp"),.02),c=n(Ki("assets/riderclips.json"),.01),a=n(Io.load(),.02),[l,h,f,u,d,m,x,p,g,v,_,M]=await Promise.all(i);await Promise.all(e),Rn=d,va=await o,wh=await c,w0=await a;for(let R of["sky_day","sky_night"])bs[R].wrapT=Dn;bs.vis.flipY=!1,te.tVis.value=bs.vis,te.uVis.value.set(ae.x0,-ae.y1,1/(ae.x1-ae.x0),1/(ae.y1-ae.y0)),ga(.7,1);let S=await t,b=jm(f,u);Lh=new xh(De,s,f,Et.q);for(let R of S.chunks){let A=new re;A.setAttribute("position",new Zt(R.p,3)),A.setAttribute("normal",new Zt(R.n,4,!0)),A.setAttribute("aWall",new Zt(R.w,4)),A.setAttribute("aSt",new Zt(R.s,4)),A.setIndex(new Zt(R.i,1)),A.computeBoundingSphere();let P=new ee(A,b);P.castShadow=P.receiveShadow=!0,P.matrixAutoUpdate=!1,De.add(P)}Dh=S,Eh=new Map;for(let R=0;R<S.shops.length;R+=6){let A=Math.floor(S.shops[R]/80)+"_"+Math.floor(S.shops[R+1]/80),P=Eh.get(A);P||Eh.set(A,P=[]),P.push(R)}let y=Qm(l,h),T=t0();rn=new Qc(De,ae,y,T),rn.R=ci.R,_a=n0(m,ae,y,T,De),o0(De,ae,b,S.lm);let D=new ee(new xn(ae.x1-ae.x0,ae.y1-ae.y0),e0());D.rotation.x=-Math.PI/2,D.position.set((ae.x0+ae.x1)/2,-2.4,-(ae.y0+ae.y1)/2),D.layers.set(1),D.receiveShadow=!0,De.add(D);let E=(ae.x0+ae.x1)/2,U=-(ae.y0+ae.y1)/2,O=ae.x1-ae.x0,w=ae.y1-ae.y0,C=Ot(new Yt({color:4868422,roughness:1}));for(let[R,A,P,F]of[[3e4,12e3,E,U-w/2-6e3],[3e4,12e3,E,U+w/2+6e3],[12e3,w,E-O/2-6e3,U],[12e3,w,E+O/2+6e3,U]]){let B=new ee(new xn(R,A),C);B.rotation.x=-Math.PI/2,B.position.set(P,-.05,F),B.layers.set(1),De.add(B)}ga(.8,2);let N=await s0(bs);_.scene.traverse(R=>{R.isMesh&&!R.material.userData.l&&(R.material.userData.l=1,R.material.name==="pramcloth"&&(R.material.side=me),Ot(R.material))}),v.scene.traverse(R=>{if(!R.isMesh)return;let A=R.material;if(A.userData.l)return;A.userData.l=1,A.envMapIntensity=1;let P=A.name,F={sigred:2,sigamber:1,siggreen:0}[P];F!==void 0?(A.color.multiplyScalar(.12),Ot(A,B=>{B.vertexShader=B.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;varying float vOn;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float ns=step(.707,abs(instanceMatrix[0].z));float cy=mod(uTime+(1.-ns)*22.,44.);float ph=cy<18.?0.:cy<21.?1.:2.;vOn=1.-step(.5,abs(ph-`+F.toFixed(1)+"));"),B.fragmentShader=B.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
varying float vOn;`).replace("#include <emissivemap_fragment>",`totalEmissiveRadiance+=vec3(${[[".05,1.,.42"],["1.,.55,.05"],["1.,.07,.03"]][F]})*vOn*(5.+5.*uNight);`)},"sg"+F)):P==="lampglass"?Ot(A,B=>{B.fragmentShader=B.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=vec3(1.,.74,.44)*14.*uNight;")},"lg"):P==="paint"?(A.color.setRGB(1,1,1),Ot(A,B=>{B.vertexShader=B.vertexShader.replace("#include <common>",`#include <common>
varying float vH;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vH=fract(sin(dot(floor(instanceMatrix[3].xz/9.),vec2(12.98,78.23)))*43758.5);`),B.fragmentShader=B.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
varying float vH;`).replace("#include <color_fragment>","diffuseColor.rgb=vH<.4?vec3(.02,.22,.52):vH<.75?vec3(.78,.50,.02):vec3(.02,.48,.42);")},"sb")):Ot(A)}),Ts=new th(De,N,v.scene,_.scene,Rn,ci),L0=new eh,es=new ch(De,g.scene,Rn,ci),Ci=new Eo(De,await Eo.load(bs,S0),Rn,ci,xr,_.scene),ws=new Io(De,w0),Ci.shops=ws;{let R=d0();Pi=new fh(De,[p[0].scene,p[1].scene],M.scene,Rn,ci,xr,R),Pi.peds=Ci,ns=new dh(De,M.scene,Rn,ci,xr,Ci,R),Ci.guests=[Pi,ns],ws.g=Rn,_r=new mh(De,bs.ads,await r,Rn,ci,xr,ws),ns.onWay=(...A)=>_r.way(...A)}Ih=new gh(De,bs.leafFallen,Et.q),Ts.wall=(R,A)=>{let P=!1;return ad(R,A,.8,()=>{P=!0}),P},ko=new Mh(De,Rn,rn,ws),Ts.clear=(R,A)=>ko.clear(R,A),ga(.92,3),md=new nh(De,[13,75,420],ci.sh),Ph=await a0(Oe,bs),De.add(Ph.dome),Vo=new ih(Oe,ci),Nh=new sh(ci),Vs=new ah(De,x,...p),Vs.setClips(wh);for(let R of _a.cols)ai(rn.extra,[R[0],R[1],0,0,R[2]]);for(let[R,A]of[[1,36],[2,45],[3,38],[4,29]]){let P=ae.marks[R];P&&ai(rn.extra,[P[0],-P[1],0,0,A])}ko.onAdd=R=>ai(rn.extra,[R.x,R.z,0,0,R.ty==="p"?.06:.16]),Object.assign(xr,{blocked:(R,A)=>{let P=!1,F=()=>{P=!0};return ad(R,A,.3,F),rn.solids(R,A,.25,F),P},cross:(R,A,P,F)=>N0(R,A,P,F)<1,stride:wh.walk.stride,getupTime:wh.getup.q.length/30/1.12,decks:_a,ground:rn,walls:ad,movers:(R,A)=>[...es.cars,...Pi.list].filter(P=>Math.abs(P.x-R)<9&&Math.abs(P.z-A)<9),on:(R,A)=>{Kn.ev(R,A),R==="crash"&&(Q.shake=1),(R==="bump"||R==="land")&&(Q.shake=Math.max(Q.shake,Ut((A||2)*.08,0,.6)))}}),at=new oh(xr),Pi.ring=(R,A)=>Kn.pass(R,A),Ho(),Wo(Et.mode),Oh(Et.veh),qo(Et.place),addEventListener("resize",Ho),await gd(),ga(1),document.body.className=document.body.className.replace("boot",""),Be("#load").classList.add("gone"),setTimeout(()=>Be("#load").remove(),1500),Ri(),Q.fade=1,fd=performance.now(),On.has("play")&&Xo(),V0()}var gd=async()=>{let s=performance.now();for(rn.update(at.x,at.z);rn.pending(at.x,at.z,420)&&performance.now()-s<25e3;)rn.update(at.x,at.z),await new Promise(t=>setTimeout(t,40));at.place(at.x,at.z,at.yaw,Q.py),Ts.update(rn,at.x,at.z,at.yaw,_a,!0)};function ad(s,t,e,n){let i=Dh,r=Math.floor((s-i.X0)/i.GS),o=Math.floor((t-i.Z0)/i.GS);if(r<0||o<0||r>=i.gx||o>=i.gz)return;let c=r+o*i.gx,a=i.seg;for(let l=i.start[c];l<i.start[c+1];l++){let h=i.idx[l],f=a[h+2]-a[h],u=a[h+3]-a[h+1],d=Ut(((s-a[h])*f+(t-a[h+1])*u)/(f*f+u*u||1),0,1),m=s-a[h]-f*d,x=t-a[h+1]-u*d,p=Math.hypot(m,x);if(p<e){let g=Math.hypot(f,u)||1,v=-u/g,_=f/g;m*v+x*_<0&&p>.001?n(v,_,e+p>.8?.8:e+p):p>.001?n(m/p,x/p,e-p):n(v,_,e)}}}function N0(s,t,e,n){let i=Dh,r=i.seg,o=1,c=Math.ceil(Math.hypot(e-s,n-t)/6)+1,a=new Set;for(let l=0;l<=c;l++){let h=Ye(s,e,l/c),f=Ye(t,n,l/c),u=Math.floor((h-i.X0)/i.GS)+Math.floor((f-i.Z0)/i.GS)*i.gx;if(!(a.has(u)||u<0||u>=i.gx*i.gz)){a.add(u);for(let d=i.start[u];d<i.start[u+1];d++){let m=i.idx[d],x=r[m],p=r[m+1],g=r[m+2]-x,v=r[m+3]-p,_=e-s,M=n-t,S=_*v-M*g;if(Math.abs(S)<1e-6)continue;let b=((x-s)*v-(p-t)*g)/S,y=((x-s)*M-(p-t)*_)/S;b>0&&b<o&&y>=0&&y<=1&&(o=b)}}}return o}function Ho(){let s=innerWidth,t=innerHeight;Te.aspect=s/t,Te.updateProjectionMatrix(),Oe.setPixelRatio(1);let e=Math.min(devicePixelRatio||1,ci.pr)*Q.scale,n=Math.max(320,Math.round(s*e)),i=Math.max(200,Math.round(t*e));Oe.setSize(n,i,!1),Vo.size(n,i),Nh.size(n,i)}var D0;function Wo(s){D0=Ph.apply(s,De,md.lights,Oe),Et.mode=s,ts(),xr.wet=s==="night",Oe.shadowMap.enabled=!0,Q.force=3,Km()}var Uh=(s,t)=>[(s-ae.lon0)*ae.kx,-(t-ae.lat0)*ae.ky];function Fh(s,t,e,n=11){let i=Rn.nearest(s,t,l=>l.c>=2&&l.c<=n,6);if(!i)return;let r=i.yaw;e!==void 0&&Math.abs(fe(r-e))>Math.PI/2&&(r=fe(r+Math.PI));let o=i.w.c>=9?0:(i.w.one,i.w.w/2-1.6),c=-Math.cos(r),a=Math.sin(r);Q.py=i.h,at.place(i.x+c*o,i.z+a*o,r,i.h),Q.orbit=0,Q.camSnap=!0,Q.force=3,Ts.last[0]=1e9,es.cars.length=0,es.boot=0,Ci.list.length=0,Ci.boot=0,Pi.reset(),ns.boot=0,ns.last[0]=1e9,_r.boot=0,ws.t=0}function Oh(s){Et.veh=s,at.setVeh(s),Vs.use(s),ts()}function xd(){if(!(at.mode!=="ride"||at.air)){if(Math.abs(at.v)>.6)return k0(Tt("stopfirst"));if(Oh(Et.veh==="bike"?"ebike":"bike"),we){let s=we.r;hi(()=>Yo(s))}Q.shake=.3,U0()}}var hd=s=>s.id+(Et.veh==="ebike"?"-e":""),U0=()=>_d(Et.veh==="ebike"?`<kbd>W</kbd> ${Tt("hinte")} &nbsp; <kbd>Shift</kbd> 45 km/h &nbsp; <kbd>A</kbd><kbd>D</kbd> ${Tt("hint2")}`:`<kbd>W</kbd> ${Tt("hint1")} &nbsp; <kbd>A</kbd><kbd>D</kbd> ${Tt("hint2")}`,7);function qo(s){let t=No.find(i=>i.id===s)||No[0];Et.place=t.id;let[e,n]=Uh(...t.p);Fh(e,n,Math.PI-t.h*Math.PI/180)}var hi=async s=>{Q.fadeT=0,await new Promise(t=>setTimeout(t,330)),s(),rn.update(at.x,at.z),await gd(),Q.fadeT=1},Li={},Ei={pedal:0,brake:0,steer:0,sprint:!1,jump:!1},Gs={},Ti=(s,...t)=>t.includes(s.code),T0=0,F0=s=>s.code&&s.code!=="Unidentified"?s.code:/^[a-z]$/i.test(s.key)?"Key"+s.key.toUpperCase():s.key===" "?"Space":s.key,Th=(...s)=>Math.max(0,...s.map(t=>Li[t]||yr[t]?.[0]||0)),yr={},TM=s=>Q.mode==="play"&&!s.ctrlKey&&!s.altKey&&!s.metaKey&&!/^F\d|^(Tab|Control|Alt|Meta)/.test(s.code||s.key),ud=Be("#keys"),vd=()=>{!Ta&&Q.mode==="play"&&document.activeElement!==ud&&ud.focus({preventScroll:!0})};ud.addEventListener("blur",()=>setTimeout(vd,0));var O0=(s,t)=>document.querySelectorAll(`kbd[data-c~="${s}"]`).forEach(e=>e.classList.toggle("dn",t));window.__key=s=>{TM(s)&&(s.stopImmediatePropagation(),s.preventDefault()),s.type==="keyup"?EM(s):AM(s)};function AM(s){let t=F0(s);if(O0(t,!0),Q.mode==="play"&&Ti(s,"Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight")&&s.preventDefault(),s.repeat){Li[t]||(Li[t]=++T0);return}Li[t]=++T0,yr[t]=[Li[t],.1],Q.mode==="play"?(Ti(s,"Escape","KeyP")&&wa(),Ti(s,"KeyC")&&(Q.camMode=(Q.camMode+1)%4,Q.camSnap=!0),Ti(s,"KeyF")&&at.toggleWalk(),Ti(s,"KeyB")&&(Et.veh==="ebike"?Kn.horn():Kn.bell()),Ti(s,"KeyV")&&xd(),Ti(s,"KeyR")&&(at.respawn(),Q.camSnap=!0),Ti(s,"KeyT")&&hi(()=>Wo(Et.mode==="day"?"night":"day")),Ti(s,"KeyM")&&bd("play"),Ti(s,"Space","ArrowUp","ArrowDown")&&s.preventDefault()):Ti(s,"Escape")&&(Q.mode==="pause"?Ii():Q.back&&Q.back())}function EM(s){let t=F0(s);Li[t]=0,O0(t,!1)}addEventListener("blur",()=>{for(let s in Li)Li[s]=0;for(let s in yr)delete yr[s];Q.mode==="play"&&!On.has("play")&&wa()});var Ss=null;ba.addEventListener("pointerdown",s=>{Q.mode==="play"&&(Ss=[s.clientX,s.clientY,s.pointerId],ba.setPointerCapture(s.pointerId))});ba.addEventListener("pointermove",s=>{Ss&&Ss[2]===s.pointerId&&(Q.orbit=fe(Q.orbit-(s.clientX-Ss[0])*.005),Q.orbitP=Ut(Q.orbitP+(s.clientY-Ss[1])*.003,-.35,.9),Ss[0]=s.clientX,Ss[1]=s.clientY,Q.lastLook=Q.time)});var B0=()=>{Ss=null};ba.addEventListener("pointerup",B0);ba.addEventListener("pointercancel",B0);{let s=Be("#tl"),t=null;s.addEventListener("pointerdown",e=>{t=e.clientX,s.setPointerCapture(e.pointerId)}),s.addEventListener("pointermove",e=>{t!==null&&(Gs.steer=Ut((e.clientX-t)/64,-1,1))});for(let e of["pointerup","pointercancel"])s.addEventListener(e,()=>{t=null,Gs.steer=0});document.querySelectorAll("#tr button").forEach(e=>{e.addEventListener("pointerdown",n=>{n.preventDefault(),Gs[e.dataset.k]=1});for(let n of["pointerup","pointercancel","pointerleave"])e.addEventListener(n,()=>{Gs[e.dataset.k]=0});e.dataset.k==="walk"&&e.addEventListener("click",()=>at.toggleWalk())}),Be("#tp").addEventListener("click",()=>wa())}var A0=[];function RM(s){let t=[...navigator.getGamepads?.()||[]].find(Boolean),e=t?.axes||[],n=c=>t?.buttons[c]?.value||0,i=Math.abs(e[0]||0)>.12?e[0]:0;Ei.pedal=Math.max(Th("KeyW","ArrowUp")?1:0,n(7),Gs.pedal||0),Ei.brake=Math.max(Th("KeyS","ArrowDown")?1:0,n(6),Gs.brake||0);let r=Th("KeyD","ArrowRight","KeyE"),o=Th("KeyA","ArrowLeft","KeyQ");Ei.steer=Ut((r>o?1:o>r?-1:0)+i+(Gs.steer||0),-1,1);for(let c in yr)(yr[c][1]-=s)<=0&&delete yr[c];if(Ei.sprint=!!(Li.ShiftLeft||Li.ShiftRight||n(1)>.5),Ei.jump=!!(Li.Space||n(0)>.5||Gs.jump),t){(Math.abs(e[2]||0)>.15||Math.abs(e[3]||0)>.15)&&(Q.orbit=fe(Q.orbit-e[2]*.05),Q.orbitP=Ut(Q.orbitP+e[3]*.03,-.35,.9),Q.lastLook=Q.time);let c=a=>n(a)>.5&&!A0[a];c(9)&&(Q.mode==="play"?wa():Q.mode==="pause"&&Ii()),c(3)&&(Q.camMode=(Q.camMode+1)%4,Q.camSnap=!0),c(2)&&(Et.veh==="ebike"?Kn.horn():Kn.bell()),(c(13)||c(1)&&Math.abs(at.v)<.6)&&at.toggleWalk(),c(8)&&(at.respawn(),Q.camSnap=!0),A0=t.buttons.map(a=>a.value>.5)}On.has("auto")&&(Ei.pedal=1)}var ya=Be("#ui"),As=s=>{document.body.classList.remove("menu","panel","play"),s&&document.body.classList.add(...s.split(" "))},Mr=(s,t={})=>{ya.innerHTML=s,ya.scrollTop=0,ya.querySelectorAll("[data-a]").forEach(n=>n.addEventListener("click",()=>t[n.dataset.a](n.dataset.v,n)));let e=ya.querySelector(".go,.back");e&&!Ta&&e.focus({preventScroll:!0})},Sa=s=>s[Et.lang],Rh=s=>`${Math.floor(s/60)}:${(s%60).toFixed(1).padStart(4,"0")}`;function Ri(){Q.mode="menu",Q.back=null,Md(),As("menu"),Q.camMode=0,Mr(`<div class="home"><h1>SHANGHAI RIDE</h1><h2>\u9A91\u884C\u4E0A\u6D77</h2><div class="pick seg">${["day","night"].map(s=>`<button data-a="mode" data-v="${s}" class="${Et.mode===s?"on":""}">${Tt(s==="day"?"sunrise":"night")}</button>`).join("")}</div><div class="pick seg">${["bike","ebike"].map(s=>`<button data-a="veh" data-v="${s}" class="${Et.veh===s?"on":""}">${Tt(s)}</button>`).join("")}</div><div class="places seg" role="group" aria-label="${Tt("start")}">${No.map(s=>`<button data-a="place" data-v="${s.id}" class="${Et.place===s.id?"on":""}">${Sa(s)}</button>`).join("")}</div><nav><button class="go" data-a="ride">${Tt("ride")}</button><button data-a="routes">${Tt("routes")}</button><button data-a="map">${Tt("map")}</button><button data-a="settings">${Tt("settings")}</button><button data-a="controls">${Tt("controls")}</button></nav></div><div class="cred">${Tt("credit")}</div>`,{ride:Xo,routes:()=>PM(Ri),map:()=>bd("menu"),settings:()=>yd(Ri),controls:()=>z0(Ri),veh:s=>{s!==Et.veh&&(Oh(s),Ri())},mode:s=>s!==Et.mode&&hi(()=>{Wo(s),Ri()}),place:s=>hi(()=>{qo(s),ts(),Ri()})})}function Xo(){Kn.start(),Kn.set(Et.vol),Q.mode="play",As("play"),ya.innerHTML="",vd(),Q.orbit=0,Q.orbitP=0,Q.camSnap=On.has("play"),Q.hinted||(Q.hinted=1,Ta?_d(Tt("touch"),7):U0())}function Ii(){Q.mode="play",As("play"),ya.innerHTML="",vd()}function wa(){Q.mode="pause",Q.back=Ii,As("menu panel"),Mr(`<div class="home"><h3 style="font-size:46px;margin-bottom:22px">${Tt("paused")}</h3><nav><button class="go" data-a="go">${Tt("resume")}</button>${we?`<button data-a="re">${Tt("restart")}</button>`:""}<button data-a="map">${Tt("map")}</button><button data-a="tm">${Tt(Et.mode==="day"?"night":"sunrise")}</button><button data-a="veh">${Tt(Et.veh==="bike"?"toebike":"tobike")}</button><button data-a="set">${Tt("settings")}</button><button data-a="ctl">${Tt("controls")}</button><button data-a="quit">${Tt("quit")}</button></nav></div>`,{go:Ii,re:()=>{let s=we.r;Ii(),hi(()=>Yo(s))},map:()=>bd("play"),tm:()=>{Ii(),hi(()=>Wo(Et.mode==="day"?"night":"day"))},veh:()=>{at.v=0,Ii(),xd()},set:()=>yd(wa),ctl:()=>z0(wa),quit:()=>{hi(()=>{qo(Et.place),Ri()})}})}var CM={"\u2191":"ArrowUp","\u2193":"ArrowDown","\u2190":"ArrowLeft","\u2192":"ArrowRight",Shift:"ShiftLeft ShiftRight",Space:"Space",Esc:"Escape",Mouse:"x"};function z0(s){Q.mode="panel",Q.back=s,As("menu panel");let t=(e,n)=>`<div><span>${e.map(i=>`<kbd data-c="${CM[i]||"Key"+i}">${i}</kbd>`).join("")}</span><span>${n}</span></div>`;Mr(`<div class="panel_"><h3>${Tt("controls")}</h3><p class="kt">${Tt("keytest")}</p><div class="keys">${t(["W","\u2191"],Tt("pedal"))}${t(["S","\u2193"],Tt("brake"))}${t(["A","Q","\u2190"],Tt("left"))}${t(["D","E","\u2192"],Tt("right"))}${t(["Shift"],Tt("sprint"))}${t(["Space"],Tt("hop"))}${t(["Mouse"],Tt("look"))}${t(["F"],Tt("walk"))}${t(["C"],Tt("cam"))}${t(["B"],Tt("bell"))}${t(["V"],Tt("swap"))}${t(["M"],Tt("mapk"))}${t(["T"],Tt("time"))}${t(["R"],Tt("reset"))}${t(["Esc"],Tt("pause"))}</div><button class="back" data-a="b">${Tt("back")}</button></div>`,{b:s})}function yd(s){Q.mode="panel",Q.back=s,As("menu panel");let t=(r,o,c)=>`<span class="seg">${o.map(([a,l])=>`<button data-a="${r}" data-v="${a}" class="${String(c)===String(a)?"on":""}">${l}</button>`).join("")}</span>`,e=(r,o)=>`<div class="row"><span>${r}</span>${o}</div>`,n=()=>yd(s),i=[[!0,Tt("on")],[!1,Tt("off")]];Mr(`<div class="panel_"><h3>${Tt("settings")}</h3>${e(Tt("graphics"),t("q",Tt("q").map((r,o)=>[o,r]),Et.q))}${e(Tt("auto"),t("auto",i,Et.auto))}${e(Tt("volume"),`<input type="range" id="sv" min="0" max="1" step=".05" value="${Et.vol}" aria-label="${Tt("volume")}">`)}${e(Tt("fov"),`<input type="range" id="sf" min="50" max="90" step="1" value="${Et.fov}" aria-label="${Tt("fov")}">`)}${e(Tt("shake"),t("shake",i,Et.shake))}${e(Tt("labels"),t("labels",i,Et.labels))}${e(Tt("lang"),t("lang",[["en","English"],["zh","\u4E2D\u6587"]],Et.lang))}<button class="back" data-a="b">${Tt("back")}</button></div>`,{b:s,q:r=>{+r!==Et.q&&(Et.q=+r,ts(),location.reload())},auto:r=>{Et.auto=r==="true",Et.auto||(Q.scale=1,Ho()),ts(),n()},shake:r=>{Et.shake=r==="true",ts(),n()},labels:r=>{Et.labels=r==="true",ts(),n()},lang:r=>{Et.lang=r,document.documentElement.lang=r,ts(),n()}}),Be("#sv").oninput=r=>{Et.vol=+r.target.value,Kn.set(Et.vol),ts()},Be("#sf").oninput=r=>{Et.fov=+r.target.value,ts()}}function PM(s){Q.mode="panel",Q.back=s,As("menu panel"),Do.forEach(e=>{if(!e.km){let n=Rn.route(e.p.map(r=>Uh(...r))),i=0;for(let r=1;r<n.length;r++)i+=Math.hypot(n[r][0]-n[r-1][0],n[r][2]-n[r-1][2]);e.path=n,e.km=i/1e3}});let t=Go.get("best",{});Mr(`<div class="panel_"><h3>${Tt("routes")}</h3><div class="rt">${Do.map((e,n)=>`<button data-a="go" data-v="${n}"><b>${Sa(e)}</b><span>${Sa(e.d)}</span><em>${e.km.toFixed(1)} km${t[hd(e)]?`<br>${Tt("best")} ${Rh(t[hd(e)])}`:""}</em></button>`).join("")}</div><button class="back" data-a="b">${Tt("back")}</button></div>`,{b:s,go:e=>hi(()=>{Yo(Do[e]),Xo()})})}var E0,R0;function _d(s,t){let e=Be("#hint");e.innerHTML=s,e.classList.add("on"),clearTimeout(E0),E0=setTimeout(()=>e.classList.remove("on"),t*1e3)}function k0(s,t=1.6){let e=Be("#toast");e.textContent=s,e.classList.add("on"),clearTimeout(R0),R0=setTimeout(()=>e.classList.remove("on"),t*1e3)}var we=null,vr=new Ve;{let s=new dn({transparent:!0,depthWrite:!1,side:me,blending:lo,uniforms:{uTime:te.uTime},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform float uTime;void main(){float a=pow(1.-u.y,2.2)*(.75+.25*sin(u.x*80.+uTime*2.));gl_FragColor=vec4(vec3(1.,.55,.18)*a*1.1,1.);}"});vr.add(new ee(new Xt(6,6,7,48,1,!0).translate(0,3.5,0),s)),vr.children[0].layers.set(1),vr.visible=!1,De.add(vr)}function Yo(s){s.path||(s.path=Rn.route(s.p.map(o=>Uh(...o))));let t=s.path,e=[],n=0;for(let o=1;o<t.length;o++)n+=Math.hypot(t[o][0]-t[o-1][0],t[o][2]-t[o-1][2]),n>330&&o<t.length-3&&(e.push(t[o]),n=0);e.push(t[t.length-1]),we={r:s,path:t,cp:e,i:0,t:0,on:!1};let i=1;for(;i<t.length-1&&Math.hypot(t[i][0]-t[0][0],t[i][2]-t[0][2])<6;)i++;let r=Math.atan2(t[i][0]-t[0][0],t[i][2]-t[0][2]);Fh(Ye(t[0][0],t[i][0],.5),Ye(t[0][2],t[i][2],.5),r),at.yaw=r,G0(),k0(Sa(s),2.6)}function G0(){let s=we.cp[we.i];vr.visible=!0,vr.position.set(s[0],s[1],s[2])}function Md(){we=null,vr.visible=!1,Be("#timer").innerHTML=""}function IM(s){if(!we)return;!we.on&&at.v>.5&&(we.on=!0),we.on&&(we.t+=s);let t=we.cp[we.i],e=Math.hypot(t[0]-at.x,t[2]-at.z);if(Be("#timer").innerHTML=`${Rh(we.t)}<small>${we.i+1} / ${we.cp.length} \xB7 ${e>950?(e/1e3).toFixed(1)+" km":Math.round(e/10)*10+" m"}</small>`,e<11)if(we.i++,we.i>=we.cp.length){Kn.ev("done");let n=Go.get("best",{}),i=we.t,r=we.r,o=hd(r),c=!n[o]||i<n[o];c&&(n[o]=i,Go.set("best",n));let a=n[o];Md(),Q.mode="panel",Q.back=Ii,As("menu panel"),Mr(`<div class="home"><h3 style="font-size:46px">${Tt("done")}</h3><p style="font-size:30px;margin:8px 0 22px;font-variant-numeric:tabular-nums">${Rh(i)} <span style="font-size:19px;opacity:.85">${c?Tt("newBest"):Tt("best")+" "+Rh(a)}</span></p><nav><button class="go" data-a="a">${Tt("again")}</button><button data-a="f">${Tt("free")}</button><button data-a="q">${Tt("quit")}</button></nav></div>`,{a:()=>{Ii(),hi(()=>Yo(r))},f:Ii,q:()=>hi(()=>{qo(Et.place),Ri()})})}else Kn.ev("gate"),G0()}function bd(s){let t=Q.mode;Q.mode="map",As("panel menu");let e=()=>s==="play"?Ii():Ri();Q.back=e,Mr(`<canvas id="big"></canvas><div class="mtop"><b>${Tt("mapHint")}</b><button data-a="b">${Tt("back")}</button></div><div class="cred">${Tt("credit")}</div>`,{b:e});let n=Be("#big"),i=n.getContext("2d"),r=Math.min(2,devicePixelRatio||1),o=n.width=innerWidth*r,c=n.height=innerHeight*r,a=Math.max(c/va.height,.62*r),l=(at.x-ae.x0)/3,h=(at.z+ae.y1)/3,f=()=>{i.fillStyle="#1a1d22",i.fillRect(0,0,o,c),i.imageSmoothingQuality="high",i.drawImage(va,o/2-l*a,c/2-h*a,va.width*a,va.height*a);let x=g=>o/2+((g-ae.x0)/3-l)*a,p=g=>c/2+((g+ae.y1)/3-h)*a;we&&(i.strokeStyle="#ffa647",i.lineWidth=4*r,i.lineJoin="round",i.beginPath(),we.path.forEach((g,v)=>v?i.lineTo(x(g[0]),p(g[2])):i.moveTo(x(g[0]),p(g[2]))),i.stroke()),i.font=`600 ${15*r}px UI,"PingFang SC","Microsoft YaHei",sans-serif`;for(let g of No){let[v,_]=Uh(...g.p);i.fillStyle="#ffc27a",i.beginPath(),i.arc(x(v),p(_),4.5*r,0,7),i.fill(),i.lineWidth=4*r,i.strokeStyle="rgba(16,14,12,.85)",i.strokeText(Sa(g),x(v)+9*r,p(_)+5*r),i.fillStyle="#fff6e6",i.fillText(Sa(g),x(v)+9*r,p(_)+5*r)}i.save(),i.translate(x(at.x),p(at.z)),i.rotate(Math.PI-at.yaw),i.fillStyle="#ff5a2c",i.strokeStyle="#fff",i.lineWidth=2*r,i.beginPath(),i.moveTo(0,-12*r),i.lineTo(8*r,9*r),i.lineTo(0,4*r),i.lineTo(-8*r,9*r),i.closePath(),i.fill(),i.stroke(),i.restore()};f();let u=null,d=0,m=new Map;n.onpointerdown=x=>{m.set(x.pointerId,[x.clientX,x.clientY]),u=[x.clientX,x.clientY],m.size===1&&(d=0),n.setPointerCapture(x.pointerId)},n.onpointermove=x=>{if(!m.has(x.pointerId))return;let p=m.get(x.pointerId),g=[x.clientX,x.clientY];if(m.size===2){let v=[...m.keys()].find(b=>b!==x.pointerId),_=m.get(v),M=Math.hypot(p[0]-_[0],p[1]-_[1]),S=Math.hypot(g[0]-_[0],g[1]-_[1]);a=Ut(a*S/(M||1),.2,7*r),d=99}else l-=(g[0]-p[0])*r/a,h-=(g[1]-p[1])*r/a,d+=Math.abs(g[0]-p[0])+Math.abs(g[1]-p[1]);m.set(x.pointerId,g),f()},n.onpointerup=x=>{if(m.delete(x.pointerId),d<6){let p=(x.clientX*r-o/2)/a+l,g=(x.clientY*r-c/2)/a+h;hi(()=>{Md(),Fh(p*3+ae.x0,g*3-ae.y1),Xo()})}},n.onwheel=x=>{let p=Math.exp(-x.deltaY*.0013),g=(x.clientX*r-o/2)/a,v=(x.clientY*r-c/2)/a,_=Ut(a*p,.2,7*r);l+=g-g*a/_,h+=v-v*a/_,a=_,f()}}var LM=Be("#mini").getContext("2d");function NM(){let s=LM,t=360,e=3.1;s.save(),s.clearRect(0,0,t,t),s.beginPath(),s.arc(t/2,t/2,t/2,0,7),s.clip(),s.fillStyle="#1a1d22",s.fillRect(0,0,t,t),s.translate(t/2,t/2+40),s.rotate(at.yaw-Math.PI),s.scale(e,e);let n=(at.x-ae.x0)/3,i=(at.z+ae.y1)/3,r=88;s.drawImage(va,n-r,i-r,r*2,r*2,-r,-r,r*2,r*2),we&&(s.strokeStyle="#ffa647",s.lineWidth=2.6,s.lineJoin="round",s.beginPath(),we.path.forEach((o,c)=>{let a=(o[0]-at.x)/3,l=(o[2]-at.z)/3;c?s.lineTo(a,l):s.moveTo(a,l)}),s.stroke()),s.restore(),s.save(),s.translate(t/2,t/2+40),s.fillStyle="#ff5a2c",s.strokeStyle="#fff",s.lineWidth=3,s.beginPath(),s.moveTo(0,-17),s.lineTo(11,12),s.lineTo(0,6),s.lineTo(-11,12),s.closePath(),s.fill(),s.stroke(),s.restore()}var od=0,C0="";function DM(s){if(od-=s,od>0)return;od=.35;let t=Be("#street");if(!Et.labels){t.style.opacity=0;return}let e=Rn.nearest(at.x,at.z,a=>Rn.names[a.nm][0],1,at.y),n=e&&e.d<22?Rn.names[e.w.nm]:null;n&&n[0]!==C0&&(C0=n[0],t.children[0].textContent=n[0],t.children[1].textContent=n[1]),t.style.opacity=n?1:0;let i=Math.abs(at.v)<1.6,r=i?ws.here(at.x,at.z,n?.[0]||""):{},o=Et.lang==="zh",c=[];r.shop&&c.push(o?r.shop.zh:r.shop.en||r.shop.zh),r.num&&n&&c.push(o?`${n[0]}${r.num}\u53F7`:`No. ${r.num}, ${n[1]||n[0]}`),Be("#addr").innerHTML="",c.forEach(a=>{let l=document.createElement("div");l.textContent=a,Be("#addr").append(l)}),Be("#addr").style.opacity=c.length?1:0}var ld=new G,Ah=new G,Ai=new G,Fo=new G,Oo=0,xa=4;function UM(s){let t=at,e=Q.camSnap;Q.camSnap=!1;let n=Q.mode!=="play"&&Q.mode!=="pause"&&!Q.ride,i=Et.fov;if(n||Q.mode==="menu"){let o=t.yaw+Math.PI-.38+Math.sin(Q.time*.07)*.14;Ai.set(t.x+Math.sin(o)*4.3,t.y+1.35,t.z+Math.cos(o)*4.3);let c=Te.aspect,a=c>1.1?1.5:0;Fo.set(t.x+Math.sin(t.yaw)*2+Math.cos(o)*a,t.y+1.45+(c<1?-1.1:0),t.z+Math.cos(t.yaw)*2-Math.sin(o)*a),Oo=t.yaw,i=50}else{Q.time-Q.lastLook>2.2&&!Ss&&t.v>1.2&&(Q.orbit=ve(Q.orbit,0,2.4,s),Q.orbitP=ve(Q.orbitP,0,2.4,s)),Oo=e?t.yaw:fe(Oo+fe(t.yaw-Oo)*(1-Math.exp(-s*(2.6+Math.min(t.v,12)*.28))));let o=Ut(t.v/15,0,1);if(Q.camMode===3&&t.mode==="ride"){let c=t.yaw+Q.orbit,a=1.6;Vs.B.head.getWorldPosition(Ai),Ai.y+=.13,Ai.x+=Math.sin(t.yaw)*.05,Ai.z+=Math.cos(t.yaw)*.05,Fo.set(Ai.x+Math.sin(c)*6,Ai.y-1.75-Q.orbitP*6+t.pitch*4,Ai.z+Math.cos(c)*6),i+=14}else{let[c,a,l]=[[3.9,1.72,1.32],[2.5,1.55,1.38],[7.2,3.3,1.2]][Q.camMode],h=Oo+Math.PI+Q.orbit,f=c+o*.55,u=f*N0(t.x,t.z,t.x+Math.sin(h)*(f+.4),t.z+Math.cos(h)*(f+.4));u=Math.max(.9,Math.min(f,u-.25)),t.y>3&&(u=f),xa=e||u<xa?u:ve(xa,u,3,s);let d=Q.orbitP;Ai.set(t.x+Math.sin(h)*xa*Math.cos(d),t.y+a+Math.sin(d)*xa,t.z+Math.cos(h)*xa*Math.cos(d));let m=2.6+o*3;Fo.set(t.x+Math.sin(h+Math.PI)*m,t.y+l+.02*m-d*.5,t.z+Math.cos(h+Math.PI)*m),i+=o*o*13+(t.sprint?3:0)}}let r=Q.camMode===3&&!n&&t.mode==="ride"?1:1-Math.exp(-s*(n?3:16));if(e?(ld.copy(Ai),Ah.copy(Fo)):(ld.lerp(Ai,r),Ah.lerp(Fo,r)),Te.position.copy(ld),Et.shake&&!n){let o=Q.shake*.1+Ut(t.v/18,0,1)**2*.006+t.bump*.1;Te.position.x+=(Math.sin(Q.time*47)+Math.sin(Q.time*31))*.5*o,Te.position.y+=Math.sin(Q.time*53)*o}Q.shake=ve(Q.shake,0,5,s),Te.up.set(0,1,0),Q.free&&(Te.position.set(...Q.free[0]),Ah.set(...Q.free[1])),Te.lookAt(Ah),n||Te.rotateZ(-t.lean*(Q.camMode===3?.35:.1)),Q.fov=e?i:ve(Q.fov,i,4,s),Math.abs(Te.fov-Q.fov)>.01&&(Te.fov=Q.fov,Te.updateProjectionMatrix()),Te.updateMatrixWorld()}function FM(s){if(!te.uNight.value)return;let t=Ts.lamps,e=te.uLocal.value.x,n=te.uLocal.value.y;for(let o=0;o<t.length;o+=4){let c=t[o+3];t[o+1]>1.5||s(t[o]+Math.sin(c)*2.4,t[o+2]+Math.cos(c)*2.4,14.5,0,3.3,2.2,1.22,0)}let i=Math.floor(at.x/80),r=Math.floor(at.z/80);for(let o=-2;o<=2;o++)for(let c=-2;c<=2;c++){let a=Eh.get(i+o+"_"+(r+c));if(a)for(let l of a){let h=Dh.shops,u=h[l+5]*37%100/100,d=u<.55?[1.5,.92,.5]:u<.75?[1.1,1.15,1.2]:u<.85?[1.5,.28,.34]:u<.93?[.3,.75,1.4]:[.35,1.3,.75],m=1.15;s(h[l],h[l+1],h[l+4],Math.atan2(h[l+2],h[l+3]),d[0]*m,d[1]*m,d[2]*m,1)}}for(let o of es.lights){let c=Math.sin(o.yaw),a=Math.cos(o.yaw);s(o.x+c*o.hl,o.z+a*o.hl,0,o.yaw,2.6,2.4,2.1,2);let l=o.brk?1.5:.5;s(o.x-c*(o.hl+.8),o.z-a*(o.hl+.8),3.4,0,l,l*.05,l*.03,0)}for(let o of Pi.lights||[])o.type==="ebike"&&s(o.x+Math.sin(o.yaw)*.8,o.z+Math.cos(o.yaw)*.8,0,o.yaw,1.5,1.45,1.3,2);for(let o of _r.on||[])if(!o.dim&&o.ty!=="pole"){let c=Math.sin(o.yaw),a=Math.cos(o.yaw);if(o.ty==="panel")o.led&&s(o.x+c*5,o.z+a*5,6+o.W,0,1.5,1.35,1.5,0);else for(let l of[1.3,-1.3])s(o.x+c*l,o.z+a*l,4.2,0,1.3,1.25,1.2,0)}for(let o of ns.on||[]){let c=ns.lamp(o);c&&s(c[0],c[1],6.5,0,2.6,1.7,.9,0)}s(at.x+Math.sin(at.yaw)*.4,at.z+Math.cos(at.yaw)*.4,0,at.yaw-at.steer*.5,...Et.veh==="ebike"?[3.4,3.3,3]:[1.7,1.6,1.4],2)}var fd=0,Ch=16,Bo=0,Hs=0,zo=!1,Ma=new G,P0=new G;function dd(s){Q.time+=s,te.uTime.value=Q.time,RM(s);let t=Q.mode==="play";if(t){let r=s;for(;r>0;){let o=Math.min(r,.011111111111111112);at.step(o,Ei),r-=o}IM(s)}else Q.mode==="menu"&&(at.v=0);Vs.pose(s,{b:at,x:at.x,y:at.y,z:at.z,yaw:at.yaw,v:t?at.v:0,lean:at.lean,steer:at.steer,pitch:at.pitch,pedal:t&&Ei.pedal>.05&&at.mode==="ride"&&!at.air,sprint:at.sprint,air:at.air,hop:at.hop,bump:at.bump,tuck:at.tuck,look:Q.mode==="menu"?.25*Math.sin(Q.time*.3):Ut(Q.orbit,-1,1)*.3}),Vs.root.visible=!0,Q.mode!=="pause"&&(es.bikes=Pi.list,es.update(s,at,Te.position,Q.time),Pi.cars=es.cars,Pi.update(s,at,Te.position,Q.time,te.uNight.value>0),ns.update(s,at,te.uNight.value>0),_r.update(s,at,ns.todo.length),_r.draw(Te.position,Ts.lamps),Ci.update(s,at,Te.position,Q.time),Ci.trees=Ih.trees,Ih.update(s,rn,at,Te.position,Q.time,Ci.piles)),UM(s);let e=Vs.B.head;Q.camMode===3&&t&&at.mode==="ride"?e.scale.setScalar(.001):e.scale.setScalar(1),Hs%6===0&&rn.update(at.x,at.z),Hs%3===0&&Lh.update(at.x,at.z),Te.getWorldDirection(Ma),Ts.update(rn,at.x,at.z,Math.atan2(Ma.x,Ma.z),_a),ko.update(s,at),ws.update(s,at),(t||Q.mode==="menu")&&(Hs%3===0&&t&&(NM(),Be("#spd b").textContent=Math.round(Math.abs(at.v)*3.6),Be("#spd u").style.width=at.stam*100+"%"),t&&(DM(s),Q.idle=Math.abs(at.v)<.1&&at.mode==="ride"?(Q.idle||0)+s:0,Q.idle>9&&!Q.fhint&&!Ta&&(Q.fhint=1,_d(`<kbd>F</kbd> ${Tt("walk")}`,6))));let n=1e9,i=0;for(let r of es.cars){let o=Math.hypot(r.x-at.x,r.z-at.z);o<n&&(n=o,i=r.v)}Kn.update(s,{v:at.v,air:at.air,kind:at.kind,pedal:Ei.pedal>.05||at.mode!=="ride"||Et.veh==="ebike",motor:Et.veh==="ebike"&&at.mode==="ride"?.35+.65*(Ei.pedal>.05?1:0):0,live:t,night:te.uNight.value>0,near:n,nearV:i}),Q.fade=ve(Q.fade,Q.fadeT??1,9,s)}function pd(){Oe.info.reset(),Ph.dome.position.set(0,0,0),L0.render(Oe,at.x,at.z,FM);let s=te.uNight.value>0;if(s)zo=!0;else if(Hs%20===0||Q.force){zo=!1;for(let t of rn.tiles.values())t.raw&&t.wt===void 0&&(t.wt=!t.raw.K.length||t.meshes[0].geometry.attributes.kind.array.includes(7));if(!s){for(let t of rn.tiles.values())if(t.wt&&rn.dist(t.i,t.j,Te.position.x,Te.position.z)<260){zo=!0;break}}}s||(P0.set(at.x,at.y,at.z),Ma.y=0,Ma.normalize(),md.update(P0,Ma,te.uSun.value,Q.force>0)),Q.force>0&&Q.force--,Oe.shadowMap.autoUpdate=!1,te.uRefl.value.x=zo?1:0,zo&&Nh.render(Oe,De,Te,s?0:-2.4),Oe.shadowMap.autoUpdate=!0,Oe.setRenderTarget(Vo.main),Oe.setClearColor(0,1),Oe.clear(),Oe.render(De,Te),Q.info=[Oe.info.render.calls,Oe.info.render.triangles],Vo.run(Te,{exposure:D0.exposure,t:Q.time,speed:Q.mode==="play"?Ji(9,18,at.v)*.8:0,fade:Q.fade}),Oe.setRenderTarget(null)}var Cn={gl:Oe.getContext(),ms:8,q:null};Cn.ext=Cn.gl.getExtension("EXT_disjoint_timer_query_webgl2");function OM(s){let{gl:t,ext:e}=Cn;if(!e)return s();if(Cn.q)return t.getQueryParameter(Cn.q,t.QUERY_RESULT_AVAILABLE)&&(t.getParameter(e.GPU_DISJOINT_EXT)||(Cn.ms=Ye(Cn.ms,t.getQueryParameter(Cn.q,t.QUERY_RESULT)/1e6,.15)),t.deleteQuery(Cn.q),Cn.q=null),s();let n=t.createQuery();t.beginQuery(e.TIME_ELAPSED_EXT,n),s(),t.endQuery(e.TIME_ELAPSED_EXT),Cn.q=n}function V0(){requestAnimationFrame(V0);let s=performance.now(),t=s-fd;fd=s,Hs++;let e=Math.min(t/1e3,.05);dd(e),OM(pd),t<200&&(Ch=Ye(Ch,t,.04));let n=Cn.ext?Cn.ms:Ch;Et.auto&&Hs%60===0&&!document.hidden&&(n>(Cn.ext?15:24)&&Q.scale>.55?++Bo>1&&(Q.scale=Math.max(.55,Q.scale-.1),Ho(),Bo=0):n<(Cn.ext?9.5:17.5)&&Q.scale<1?--Bo<-4&&(Q.scale=Math.min(1,Q.scale+.1),Ho(),Bo=0):Bo=0)}window.__game={get S(){return{st:Q,bike:at,roadSigns:ko,shops:ws,traffic:es,peds:Ci,cyc:Pi,stalls:ns,ads:_r,leaves:Ih,relief:Lh,ground:rn,graph:Rn,props:Ts,decks:_a,scene:De,cam:Te,rider:Vs,renderer:Oe,post:Vo,G:te,opt:Et,mirror:Nh,get fps(){return 1e3/Ch},gpu:Cn}},tick:dd,render:pd,setMode:Wo,goPlace:qo,putAt:Fh,settle:gd,inp:Ei,setVeh:Oh,swap:xd,play:Xo,home:Ri,trip:hi,startRoute:s=>Yo(Do[s]),route:()=>we&&we.path,step(s=1,t=1/30){for(let e=0;e<s;e++)Hs++,dd(t);pd()},view(s,t,e=!0){let n=at,i=r=>{let o=Math.sin(n.yaw),c=Math.cos(n.yaw);return e?[n.x+r[2]*o+r[0]*c,n.y+r[1],n.z+r[2]*c-r[0]*o]:r};Q.free=s?[i(s),i(t)]:null},frameInc(){Hs++}};wM().catch(s=>{console.error(s),Be("#lm").textContent=String(s.message||s)});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
