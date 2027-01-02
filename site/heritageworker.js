(()=>{var _i=1;var xi=3;var un=0,dn=1,fn=2,pn=3,mn=4,gn=5,_n=6,xn=7,vi=0,yi=1,Mi=2;var Un=1,On=2,Fn=3,Bn=4,zn=5,kn=6,Gn=7;var Vn=300;var Si=302;var vn=1e3,pe=1001,yn=1002;var bi=1006;var wi=1008;var Ai=1009;var Ti=1023;var _e=2300,Ue=2301,Ne=2302,Mn=2303,Sn=2400,bn=2401,wn=2402;var Hn="",Rt="srgb",An="srgb-linear",Tn="linear",De="srgb";var me=2e3,En=2001;var qi={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(qi.Float16Array=Float16Array);function Xi(a){return ArrayBuffer.isView(a)&&!(a instanceof DataView)}function Rn(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}var ti={},Oe=null;function Ei(a){let t=a[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=a[1];e&&e.isStackTrace?a[0]+=" "+e.getLocation():a[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return a}function mt(...a){a=Ei(a);let t="THREE."+a.shift();if(Oe)Oe("warn",t,...a);else{let e=a[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...a)}}function at(...a){a=Ei(a);let t="THREE."+a.shift();if(Oe)Oe("error",t,...a);else{let e=a[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...a)}}function qt(...a){let t=a.join(" ");t in ti||(ti[t]=!0,mt(...a))}var Yi={[un]:un,[fn]:_n,[mn]:mn,[pn]:gn,[dn]:dn,[_n]:fn,[xn]:xn,[gn]:pn},xe=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,s=i.length;r<s;r++)i[r].call(this,t);t.target=null}}},ft=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var _o=Math.PI/180,Zi=180/Math.PI;function Wn(){let a=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ft[a&255]+ft[a>>8&255]+ft[a>>16&255]+ft[a>>24&255]+"-"+ft[t&255]+ft[t>>8&255]+"-"+ft[t>>16&15|64]+ft[t>>24&255]+"-"+ft[e&63|128]+ft[e>>8&255]+"-"+ft[e>>16&255]+ft[e>>24&255]+ft[n&255]+ft[n>>8&255]+ft[n>>16&255]+ft[n>>24&255]).toLowerCase()}function Q(a,t,e){return Math.max(t,Math.min(e,a))}function Ji(a,t){return(a%t+t)%t}function en(a,t,e){return(1-e)*a+e*t}var St=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Q(this.x,t.x,e.x),this.y=Q(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Q(this.x,t,e),this.y=Q(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Q(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Q(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,s=this.y-t.y;return this.x=r*n-s*i+t.x,this.y=r*i+s*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Vt=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,s,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],f=r[s+0],p=r[s+1],u=r[s+2],g=r[s+3];if(d!==g||l!==f||c!==p||h!==u){let v=l*f+c*p+h*u+d*g;v<0&&(f=-f,p=-p,u=-u,g=-g,v=-v);let _=1-o;if(v<.9995){let M=Math.acos(v),y=Math.sin(M);_=Math.sin(_*M)/y,o=Math.sin(o*M)/y,l=l*_+f*o,c=c*_+p*o,h=h*_+u*o,d=d*_+g*o}else{l=l*_+f*o,c=c*_+p*o,h=h*_+u*o,d=d*_+g*o;let M=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=M,c*=M,h*=M,d*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,s){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=r[s],f=r[s+1],p=r[s+2],u=r[s+3];return t[e]=o*u+h*d+l*p-c*f,t[e+1]=l*u+h*f+c*d-o*p,t[e+2]=c*u+h*p+o*f-l*d,t[e+3]=h*u-o*d-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,s=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(r/2),f=l(n/2),p=l(i/2),u=l(r/2);switch(s){case"XYZ":this._x=f*h*d+c*p*u,this._y=c*p*d-f*h*u,this._z=c*h*u+f*p*d,this._w=c*h*d-f*p*u;break;case"YXZ":this._x=f*h*d+c*p*u,this._y=c*p*d-f*h*u,this._z=c*h*u-f*p*d,this._w=c*h*d+f*p*u;break;case"ZXY":this._x=f*h*d-c*p*u,this._y=c*p*d+f*h*u,this._z=c*h*u+f*p*d,this._w=c*h*d-f*p*u;break;case"ZYX":this._x=f*h*d-c*p*u,this._y=c*p*d+f*h*u,this._z=c*h*u-f*p*d,this._w=c*h*d+f*p*u;break;case"YZX":this._x=f*h*d+c*p*u,this._y=c*p*d+f*h*u,this._z=c*h*u-f*p*d,this._w=c*h*d-f*p*u;break;case"XZY":this._x=f*h*d-c*p*u,this._y=c*p*d-f*h*u,this._z=c*h*u+f*p*d,this._w=c*h*d+f*p*u;break;default:mt("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],s=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=n+o+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(s-i)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(i+s)/p,this._z=(r+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(r-c)/p,this._x=(i+s)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(s-i)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Q(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,s=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+s*o+i*c-r*l,this._y=i*h+s*l+r*o-n*c,this._z=r*h+s*c+n*l-i*o,this._w=s*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,s=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,s=-s,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+s*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+s*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},rt=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ei.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ei.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,s=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*s,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*s,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*s,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,s=t.y,o=t.z,l=t.w,c=2*(s*i-o*n),h=2*(o*e-r*i),d=2*(r*n-s*e);return this.x=e+l*c+s*d-o*h,this.y=n+l*h+o*c-r*d,this.z=i+l*d+r*h-s*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Q(this.x,t.x,e.x),this.y=Q(this.y,t.y,e.y),this.z=Q(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Q(this.x,t,e),this.y=Q(this.y,t,e),this.z=Q(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Q(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,s=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*s-n*l,this.z=n*o-i*s,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return nn.copy(this).projectOnVector(t),this.sub(nn)}reflect(t){return this.sub(nn.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Q(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nn=new rt,ei=new Vt,Z=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,r,s,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,s,o,l,c)}set(t,e,n,i,r,s,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,s=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],p=n[5],u=n[8],g=i[0],v=i[3],_=i[6],M=i[1],y=i[4],x=i[7],b=i[2],T=i[5],R=i[8];return r[0]=s*g+o*M+l*b,r[3]=s*v+o*y+l*T,r[6]=s*_+o*x+l*R,r[1]=c*g+h*M+d*b,r[4]=c*v+h*y+d*T,r[7]=c*_+h*x+d*R,r[2]=f*g+p*M+u*b,r[5]=f*v+p*y+u*T,r[8]=f*_+p*x+u*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*s*h-e*o*c-n*r*h+n*o*l+i*r*c-i*s*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*s-o*c,f=o*l-h*r,p=c*r-s*l,u=e*d+n*f+i*p;if(u===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/u;return t[0]=d*g,t[1]=(i*c-h*n)*g,t[2]=(o*n-i*s)*g,t[3]=f*g,t[4]=(h*e-i*l)*g,t[5]=(i*r-o*e)*g,t[6]=p*g,t[7]=(n*l-c*e)*g,t[8]=(s*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,s,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*s+c*o)+s+t,-i*c,i*l,-i*(-c*s+l*o)+o+e,0,0,1),this}scale(t,e){return qt("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(sn.makeScale(t,e)),this}rotate(t){return qt("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(sn.makeRotation(-t)),this}translate(t,e){return qt("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(sn.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},sn=new Z,ni=new Z().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ii=new Z().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ki(){let a={enabled:!0,workingColorSpace:An,spaces:{},convert:function(i,r,s){return this.enabled===!1||r===s||!r||!s||(this.spaces[r].transfer===De&&(i.r=kt(i.r),i.g=kt(i.g),i.b=kt(i.b)),this.spaces[r].primaries!==this.spaces[s].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===De&&(i.r=se(i.r),i.g=se(i.g),i.b=se(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Hn?Tn:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,s){return i.copy(this.spaces[s].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return a.define({[An]:{primaries:t,whitePoint:n,transfer:Tn,toXYZ:ni,fromXYZ:ii,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Rt},outputColorSpaceConfig:{drawingBufferColorSpace:Rt}},[Rt]:{primaries:t,whitePoint:n,transfer:De,toXYZ:ni,fromXYZ:ii,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Rt}}}),a}var Et=Ki();function kt(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function se(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}var jt,Fe=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{jt===void 0&&(jt=Rn("canvas")),jt.width=t.width,jt.height=t.height;let i=jt.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=jt}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Rn("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let s=0;s<r.length;s++)r[s]=kt(r[s]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(kt(e[n]/255)*255):e[n]=kt(e[n]);return{data:e,width:t.width,height:t.height}}else return mt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},$i=0,Be=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$i++}),this.uuid=Wn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let s=0,o=i.length;s<o;s++)i[s].isDataTexture?r.push(rn(i[s].image)):r.push(rn(i[s]))}else r=rn(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function rn(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?Fe.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(mt("Texture: Unable to serialize Texture."),{})}var Qi=0,an=new rt,re=class a extends xe{constructor(t=a.DEFAULT_IMAGE,e=a.DEFAULT_MAPPING,n=pe,i=pe,r=bi,s=wi,o=Ti,l=Ai,c=a.DEFAULT_ANISOTROPY,h=Hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qi++}),this.uuid=Wn(),this.name="",this.source=new Be(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new St(0,0),this.repeat=new St(1,1),this.center=new St(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Z,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(an).x}get height(){return this.source.getSize(an).y}get depth(){return this.source.getSize(an).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){mt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){mt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Vn)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case vn:t.x=t.x-Math.floor(t.x);break;case pe:t.x=t.x<0?0:1;break;case yn:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case vn:t.y=t.y-Math.floor(t.y);break;case pe:t.y=t.y<0?0:1;break;case yn:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};re.DEFAULT_IMAGE=null;re.DEFAULT_MAPPING=Vn;re.DEFAULT_ANISOTROPY=1;var Cn=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i+s[12]*r,this.y=s[1]*e+s[5]*n+s[9]*i+s[13]*r,this.z=s[2]*e+s[6]*n+s[10]*i+s[14]*r,this.w=s[3]*e+s[7]*n+s[11]*i+s[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Q(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],p=l[5],u=l[9],g=l[2],v=l[6],_=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-g)<.01&&Math.abs(u-v)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+g)<.1&&Math.abs(u+v)<.1&&Math.abs(c+p+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,x=(p+1)/2,b=(_+1)/2,T=(h+f)/4,R=(d+g)/4,I=(u+v)/4;return y>x&&y>b?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=T/n,r=R/n):x>b?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=T/i,r=I/i):b<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(b),n=R/r,i=I/r),this.set(n,i,r,e),this}let M=Math.sqrt((v-u)*(v-u)+(d-g)*(d-g)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(v-u)/M,this.y=(d-g)/M,this.z=(f-h)/M,this.w=Math.acos((c+p+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Q(this.x,t.x,e.x),this.y=Q(this.y,t.y,e.y),this.z=Q(this.z,t.z,e.z),this.w=Q(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Q(this.x,t,e),this.y=Q(this.y,t,e),this.z=Q(this.z,t,e),this.w=Q(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Q(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var Gt=class a{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,r,s,o,l,c,h,d,f,p,u,g,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,s,o,l,c,h,d,f,p,u,g,v)}set(t,e,n,i,r,s,o,l,c,h,d,f,p,u,g,v){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=i,_[1]=r,_[5]=s,_[9]=o,_[13]=l,_[2]=c,_[6]=h,_[10]=d,_[14]=f,_[3]=p,_[7]=u,_[11]=g,_[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new a().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/te.setFromMatrixColumn(t,0).length(),r=1/te.setFromMatrixColumn(t,1).length(),s=1/te.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*s,e[9]=n[9]*s,e[10]=n[10]*s,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,s=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=s*h,p=s*d,u=o*h,g=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=p+u*c,e[5]=f-g*c,e[9]=-o*l,e[2]=g-f*c,e[6]=u+p*c,e[10]=s*l}else if(t.order==="YXZ"){let f=l*h,p=l*d,u=c*h,g=c*d;e[0]=f+g*o,e[4]=u*o-p,e[8]=s*c,e[1]=s*d,e[5]=s*h,e[9]=-o,e[2]=p*o-u,e[6]=g+f*o,e[10]=s*l}else if(t.order==="ZXY"){let f=l*h,p=l*d,u=c*h,g=c*d;e[0]=f-g*o,e[4]=-s*d,e[8]=u+p*o,e[1]=p+u*o,e[5]=s*h,e[9]=g-f*o,e[2]=-s*c,e[6]=o,e[10]=s*l}else if(t.order==="ZYX"){let f=s*h,p=s*d,u=o*h,g=o*d;e[0]=l*h,e[4]=u*c-p,e[8]=f*c+g,e[1]=l*d,e[5]=g*c+f,e[9]=p*c-u,e[2]=-c,e[6]=o*l,e[10]=s*l}else if(t.order==="YZX"){let f=s*l,p=s*c,u=o*l,g=o*c;e[0]=l*h,e[4]=g-f*d,e[8]=u*d+p,e[1]=d,e[5]=s*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*d+u,e[10]=f-g*d}else if(t.order==="XZY"){let f=s*l,p=s*c,u=o*l,g=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+g,e[5]=s*h,e[9]=p*d-u,e[2]=u*d-p,e[6]=o*h,e[10]=g*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ji,t,ts)}lookAt(t,e,n){let i=this.elements;return Mt.subVectors(t,e),Mt.lengthSq()===0&&(Mt.z=1),Mt.normalize(),Wt.crossVectors(n,Mt),Wt.lengthSq()===0&&(Math.abs(n.z)===1?Mt.x+=1e-4:Mt.z+=1e-4,Mt.normalize(),Wt.crossVectors(n,Mt)),Wt.normalize(),Ee.crossVectors(Mt,Wt),i[0]=Wt.x,i[4]=Ee.x,i[8]=Mt.x,i[1]=Wt.y,i[5]=Ee.y,i[9]=Mt.y,i[2]=Wt.z,i[6]=Ee.z,i[10]=Mt.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,s=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],p=n[13],u=n[2],g=n[6],v=n[10],_=n[14],M=n[3],y=n[7],x=n[11],b=n[15],T=i[0],R=i[4],I=i[8],E=i[12],C=i[1],A=i[5],U=i[9],w=i[13],L=i[2],P=i[6],Y=i[10],H=i[14],q=i[3],G=i[7],et=i[11],N=i[15];return r[0]=s*T+o*C+l*L+c*q,r[4]=s*R+o*A+l*P+c*G,r[8]=s*I+o*U+l*Y+c*et,r[12]=s*E+o*w+l*H+c*N,r[1]=h*T+d*C+f*L+p*q,r[5]=h*R+d*A+f*P+p*G,r[9]=h*I+d*U+f*Y+p*et,r[13]=h*E+d*w+f*H+p*N,r[2]=u*T+g*C+v*L+_*q,r[6]=u*R+g*A+v*P+_*G,r[10]=u*I+g*U+v*Y+_*et,r[14]=u*E+g*w+v*H+_*N,r[3]=M*T+y*C+x*L+b*q,r[7]=M*R+y*A+x*P+b*G,r[11]=M*I+y*U+x*Y+b*et,r[15]=M*E+y*w+x*H+b*N,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],s=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],p=t[14],u=t[3],g=t[7],v=t[11],_=t[15],M=l*p-c*f,y=o*p-c*d,x=o*f-l*d,b=s*p-c*h,T=s*f-l*h,R=s*d-o*h;return e*(g*M-v*y+_*x)-n*(u*M-v*b+_*T)+i*(u*y-g*b+_*R)-r*(u*x-g*T+v*R)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],s=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(s*h-o*c)-n*(r*h-o*l)+i*(r*c-s*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],p=t[11],u=t[12],g=t[13],v=t[14],_=t[15],M=e*o-n*s,y=e*l-i*s,x=e*c-r*s,b=n*l-i*o,T=n*c-r*o,R=i*c-r*l,I=h*g-d*u,E=h*v-f*u,C=h*_-p*u,A=d*v-f*g,U=d*_-p*g,w=f*_-p*v,L=M*w-y*U+x*A+b*C-T*E+R*I;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/L;return t[0]=(o*w-l*U+c*A)*P,t[1]=(i*U-n*w-r*A)*P,t[2]=(g*R-v*T+_*b)*P,t[3]=(f*T-d*R-p*b)*P,t[4]=(l*C-s*w-c*E)*P,t[5]=(e*w-i*C+r*E)*P,t[6]=(v*x-u*R-_*y)*P,t[7]=(h*R-f*x+p*y)*P,t[8]=(s*U-o*C+c*I)*P,t[9]=(n*C-e*U-r*I)*P,t[10]=(u*T-g*x+_*M)*P,t[11]=(d*x-h*T-p*M)*P,t[12]=(o*E-s*A-l*I)*P,t[13]=(e*A-n*E+i*I)*P,t[14]=(g*y-u*b-v*M)*P,t[15]=(h*b-d*y+f*M)*P,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,s=t.x,o=t.y,l=t.z,c=r*s,h=r*o;return this.set(c*s+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*s,0,c*l-i*o,h*l+i*s,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,s){return this.set(1,n,r,0,t,1,s,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,s=e._y,o=e._z,l=e._w,c=r+r,h=s+s,d=o+o,f=r*c,p=r*h,u=r*d,g=s*h,v=s*d,_=o*d,M=l*c,y=l*h,x=l*d,b=n.x,T=n.y,R=n.z;return i[0]=(1-(g+_))*b,i[1]=(p+x)*b,i[2]=(u-y)*b,i[3]=0,i[4]=(p-x)*T,i[5]=(1-(f+_))*T,i[6]=(v+M)*T,i[7]=0,i[8]=(u+y)*R,i[9]=(v-M)*R,i[10]=(1-(f+g))*R,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let s=te.set(i[0],i[1],i[2]).length(),o=te.set(i[4],i[5],i[6]).length(),l=te.set(i[8],i[9],i[10]).length();r<0&&(s=-s),Pt.copy(this);let c=1/s,h=1/o,d=1/l;return Pt.elements[0]*=c,Pt.elements[1]*=c,Pt.elements[2]*=c,Pt.elements[4]*=h,Pt.elements[5]*=h,Pt.elements[6]*=h,Pt.elements[8]*=d,Pt.elements[9]*=d,Pt.elements[10]*=d,e.setFromRotationMatrix(Pt),n.x=s,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,s,o=me,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-i),f=(e+t)/(e-t),p=(n+i)/(n-i),u,g;if(l)u=r/(s-r),g=s*r/(s-r);else if(o===me)u=-(s+r)/(s-r),g=-2*s*r/(s-r);else if(o===En)u=-s/(s-r),g=-s*r/(s-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,s,o=me,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-i),f=-(e+t)/(e-t),p=-(n+i)/(n-i),u,g;if(l)u=1/(s-r),g=s/(s-r);else if(o===me)u=-2/(s-r),g=-(s+r)/(s-r);else if(o===En)u=-1/(s-r),g=-r/(s-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=u,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},te=new rt,Pt=new Gt,ji=new rt(0,0,0),ts=new rt(1,1,1),Wt=new rt,Ee=new rt,Mt=new rt,si=new Gt,ri=new Vt,ve=class a{constructor(t=0,e=0,n=0,i=a.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],s=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],f=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(Q(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-s,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Q(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Q(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Q(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(Q(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Q(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:mt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return si.makeRotationFromQuaternion(t),this.setFromRotationMatrix(si,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ri.setFromEuler(this),this.setFromQuaternion(ri,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ve.DEFAULT_ORDER="XYZ";var ze=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},es=0,ai=new rt,ee=new Vt,zt=new Gt,Re=new rt,fe=new rt,ns=new rt,is=new Vt,oi=new rt(1,0,0),li=new rt(0,1,0),ci=new rt(0,0,1),hi={type:"added"},ss={type:"removed"},ne={type:"childadded",child:null},on={type:"childremoved",child:null},ln=!0,cn=!0,ke=class a extends xe{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:es++}),this.uuid=Wn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=a.DEFAULT_UP.clone();let t=new rt,e=new ve,n=new Vt,i=new rt(1,1,1);function r(){n.setFromEuler(e,!1)}function s(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Gt},normalMatrix:{value:new Z}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=ln,this.matrixWorldAutoUpdate=cn,this.matrixWorldNeedsUpdate=!1,this.layers=new ze,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ee.setFromAxisAngle(t,e),this.quaternion.multiply(ee),this}rotateOnWorldAxis(t,e){return ee.setFromAxisAngle(t,e),this.quaternion.premultiply(ee),this}rotateX(t){return this.rotateOnAxis(oi,t)}rotateY(t){return this.rotateOnAxis(li,t)}rotateZ(t){return this.rotateOnAxis(ci,t)}translateOnAxis(t,e){return ai.copy(t).applyQuaternion(this.quaternion),this.position.add(ai.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(oi,t)}translateY(t){return this.translateOnAxis(li,t)}translateZ(t){return this.translateOnAxis(ci,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zt.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Re.copy(t):Re.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),fe.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zt.lookAt(fe,Re,this.up):zt.lookAt(Re,fe,this.up),this.quaternion.setFromRotationMatrix(zt),i&&(zt.extractRotation(i.matrixWorld),ee.setFromRotationMatrix(zt),this.quaternion.premultiply(ee.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(at("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hi),ne.child=t,this.dispatchEvent(ne),ne.child=null):at("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ss),on.child=t,this.dispatchEvent(on),on.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zt.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zt.multiply(t.parent.matrixWorld)),t.applyMatrix4(zt),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hi),ne.child=t,this.dispatchEvent(ne),ne.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let s=this.children[n].getObjectByProperty(t,e);if(s!==void 0)return s}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,s=i.length;r<s;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fe,t,ns),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fe,is,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=s(t.geometries),l=s(t.materials),c=s(t.textures),h=s(t.images),d=s(t.shapes),f=s(t.skeletons),p=s(t.animations),u=s(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),u.length>0&&(n.nodes=u)}return n.object=i,n;function s(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return qt('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ln}static set DEFAULT_MATRIX_AUTO_UPDATE(t){qt('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ln=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return qt('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),cn}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){qt('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),cn=t}};ke.DEFAULT_UP=new rt(0,1,0);var Ri={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Nt={h:0,s:0,l:0},Jt={h:0,s:0,l:0};function hn(a,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?a+(t-a)*6*e:e<1/2?t:e<2/3?a+(t-a)*6*(2/3-e):a}var ht=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Rt){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Et.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Et.workingColorSpace){return this.r=t,this.g=e,this.b=n,Et.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Et.workingColorSpace){if(t=Ji(t,1),e=Q(e,0,1),n=Q(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,s=2*n-r;this.r=hn(s,r,t+1/3),this.g=hn(s,r,t),this.b=hn(s,r,t-1/3)}return Et.colorSpaceToWorking(this,i),this}setStyle(t,e=Rt){function n(r){r!==void 0&&parseFloat(r)<1&&mt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,s=i[1],o=i[2];switch(s){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:mt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],s=r.length;if(s===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(s===6)return this.setHex(parseInt(r,16),e);mt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Rt){let n=Ri[t.toLowerCase()];return n!==void 0?this.setHex(n,e):mt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=kt(t.r),this.g=kt(t.g),this.b=kt(t.b),this}copyLinearToSRGB(t){return this.r=se(t.r),this.g=se(t.g),this.b=se(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Rt){return Et.workingToColorSpace(pt.copy(this),t),Math.round(Q(pt.r*255,0,255))*65536+Math.round(Q(pt.g*255,0,255))*256+Math.round(Q(pt.b*255,0,255))}getHexString(t=Rt){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Et.workingColorSpace){Et.workingToColorSpace(pt.copy(this),e);let n=pt.r,i=pt.g,r=pt.b,s=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+s)/2;if(o===s)l=0,c=0;else{let d=s-o;switch(c=h<=.5?d/(s+o):d/(2-s-o),s){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Et.workingColorSpace){return Et.workingToColorSpace(pt.copy(this),e),t.r=pt.r,t.g=pt.g,t.b=pt.b,t}getStyle(t=Rt){Et.workingToColorSpace(pt.copy(this),t);let e=pt.r,n=pt.g,i=pt.b;return t!==Rt?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Nt),this.setHSL(Nt.h+t,Nt.s+e,Nt.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Nt),t.getHSL(Jt),Nt.s===0&&(Nt.h=Jt.h),Jt.s===0&&(Jt.h=Nt.h);let n=en(Nt.h,Jt.h,e),i=en(Nt.s,Jt.s,e),r=en(Nt.l,Jt.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pt=new ht;ht.NAMES=Ri;function rs(a,t,e=2){let n=t&&t.length,i=n?t[0]*e:a.length,r=Ci(a,0,i,e,!0),s=[];if(!r||r.next===r.prev)return s;let o,l,c;if(n&&(r=hs(a,t,r,e)),a.length>80*e){o=a[0],l=a[1];let h=o,d=l;for(let f=e;f<i;f+=e){let p=a[f],u=a[f+1];p<o&&(o=p),u<l&&(l=u),p>h&&(h=p),u>d&&(d=u)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return ye(r,s,e,o,l,c,0),s}function Ci(a,t,e,n,i){let r;if(i===Ms(a,t,e,n)>0)for(let s=t;s<e;s+=n)r=ui(s/n|0,a[s],a[s+1],r);else for(let s=e-n;s>=t;s-=n)r=ui(s/n|0,a[s],a[s+1],r);return r&&ae(r,r.next)&&(Se(r),r=r.next),r}function Kt(a,t){if(!a)return a;t||(t=a);let e=a,n;do if(n=!1,!e.steiner&&(ae(e,e.next)||st(e.prev,e,e.next)===0)){if(Se(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ye(a,t,e,n,i,r,s){if(!a)return;!s&&r&&ms(a,n,i,r);let o=a;for(;a.prev!==a.next;){let l=a.prev,c=a.next;if(r?os(a,n,i,r):as(a)){t.push(l.i,a.i,c.i),Se(a),a=c.next,o=c.next;continue}if(a=c,a===o){s?s===1?(a=ls(Kt(a),t),ye(a,t,e,n,i,r,2)):s===2&&cs(a,t,e,n,i,r):ye(Kt(a),t,e,n,i,r,1);break}}}function as(a){let t=a.prev,e=a,n=a.next;if(st(t,e,n)>=0)return!1;let i=t.x,r=e.x,s=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(i,r,s),d=Math.min(o,l,c),f=Math.max(i,r,s),p=Math.max(o,l,c),u=n.next;for(;u!==t;){if(u.x>=h&&u.x<=f&&u.y>=d&&u.y<=p&&ge(i,o,r,l,s,c,u.x,u.y)&&st(u.prev,u,u.next)>=0)return!1;u=u.next}return!0}function os(a,t,e,n){let i=a.prev,r=a,s=a.next;if(st(i,r,s)>=0)return!1;let o=i.x,l=r.x,c=s.x,h=i.y,d=r.y,f=s.y,p=Math.min(o,l,c),u=Math.min(h,d,f),g=Math.max(o,l,c),v=Math.max(h,d,f),_=In(p,u,t,e,n),M=In(g,v,t,e,n),y=a.prevZ,x=a.nextZ;for(;y&&y.z>=_&&x&&x.z<=M;){if(y.x>=p&&y.x<=g&&y.y>=u&&y.y<=v&&y!==i&&y!==s&&ge(o,h,l,d,c,f,y.x,y.y)&&st(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=p&&x.x<=g&&x.y>=u&&x.y<=v&&x!==i&&x!==s&&ge(o,h,l,d,c,f,x.x,x.y)&&st(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=g&&y.y>=u&&y.y<=v&&y!==i&&y!==s&&ge(o,h,l,d,c,f,y.x,y.y)&&st(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=M;){if(x.x>=p&&x.x<=g&&x.y>=u&&x.y<=v&&x!==i&&x!==s&&ge(o,h,l,d,c,f,x.x,x.y)&&st(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function ls(a,t){let e=a;do{let n=e.prev,i=e.next.next;!ae(n,i)&&Li(n,e,e.next,i)&&Me(n,i)&&Me(i,n)&&(t.push(n.i,e.i,i.i),Se(e),Se(e.next),e=a=i),e=e.next}while(e!==a);return Kt(e)}function cs(a,t,e,n,i,r){let s=a;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&xs(s,o)){let l=Pi(s,o);s=Kt(s,s.next),l=Kt(l,l.next),ye(s,t,e,n,i,r,0),ye(l,t,e,n,i,r,0);return}o=o.next}s=s.next}while(s!==a)}function hs(a,t,e,n){let i=[];for(let r=0,s=t.length;r<s;r++){let o=t[r]*n,l=r<s-1?t[r+1]*n:a.length,c=Ci(a,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(_s(c))}i.sort(us);for(let r=0;r<i.length;r++)e=ds(i[r],e);return e}function us(a,t){let e=a.x-t.x;if(e===0&&(e=a.y-t.y,e===0)){let n=(a.next.y-a.y)/(a.next.x-a.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function ds(a,t){let e=fs(a,t);if(!e)return t;let n=Pi(e,a);return Kt(n,n.next),Kt(e,e.next)}function fs(a,t){let e=t,n=a.x,i=a.y,r=-1/0,s;if(ae(a,e))return e;do{if(ae(a,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let d=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,s=e.x<e.next.x?e:e.next,d===n))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0;e=s;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Ii(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let d=Math.abs(i-e.y)/(n-e.x);Me(e,a)&&(d<h||d===h&&(e.x>s.x||e.x===s.x&&ps(s,e)))&&(s=e,h=d)}e=e.next}while(e!==o);return s}function ps(a,t){return st(a.prev,a,t.prev)<0&&st(t.next,a,a.next)<0}function ms(a,t,e,n){let i=a;do i.z===0&&(i.z=In(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==a);i.prevZ.nextZ=null,i.prevZ=null,gs(i)}function gs(a){let t,e=1;do{let n=a,i;a=null;let r=null;for(t=0;n;){t++;let s=n,o=0;for(let c=0;c<e&&(o++,s=s.nextZ,!!s);c++);let l=e;for(;o>0||l>0&&s;)o!==0&&(l===0||!s||n.z<=s.z)?(i=n,n=n.nextZ,o--):(i=s,s=s.nextZ,l--),r?r.nextZ=i:a=i,i.prevZ=r,r=i;n=s}r.nextZ=null,e*=2}while(t>1);return a}function In(a,t,e,n,i){return a=(a-e)*i|0,t=(t-n)*i|0,a=(a|a<<8)&16711935,a=(a|a<<4)&252645135,a=(a|a<<2)&858993459,a=(a|a<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,a|t<<1}function _s(a){let t=a,e=a;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==a);return e}function Ii(a,t,e,n,i,r,s,o){return(i-s)*(t-o)>=(a-s)*(r-o)&&(a-s)*(n-o)>=(e-s)*(t-o)&&(e-s)*(r-o)>=(i-s)*(n-o)}function ge(a,t,e,n,i,r,s,o){return!(a===s&&t===o)&&Ii(a,t,e,n,i,r,s,o)}function xs(a,t){return a.next.i!==t.i&&a.prev.i!==t.i&&!vs(a,t)&&(Me(a,t)&&Me(t,a)&&ys(a,t)&&(st(a.prev,a,t.prev)||st(a,t.prev,t))||ae(a,t)&&st(a.prev,a,a.next)>0&&st(t.prev,t,t.next)>0)}function st(a,t,e){return(t.y-a.y)*(e.x-t.x)-(t.x-a.x)*(e.y-t.y)}function ae(a,t){return a.x===t.x&&a.y===t.y}function Li(a,t,e,n){let i=Ie(st(a,t,e)),r=Ie(st(a,t,n)),s=Ie(st(e,n,a)),o=Ie(st(e,n,t));return!!(i!==r&&s!==o||i===0&&Ce(a,e,t)||r===0&&Ce(a,n,t)||s===0&&Ce(e,a,n)||o===0&&Ce(e,t,n))}function Ce(a,t,e){return t.x<=Math.max(a.x,e.x)&&t.x>=Math.min(a.x,e.x)&&t.y<=Math.max(a.y,e.y)&&t.y>=Math.min(a.y,e.y)}function Ie(a){return a>0?1:a<0?-1:0}function vs(a,t){let e=a;do{if(e.i!==a.i&&e.next.i!==a.i&&e.i!==t.i&&e.next.i!==t.i&&Li(e,e.next,a,t))return!0;e=e.next}while(e!==a);return!1}function Me(a,t){return st(a.prev,a,a.next)<0?st(a,t,a.next)>=0&&st(a,a.prev,t)>=0:st(a,t,a.prev)<0||st(a,a.next,t)<0}function ys(a,t){let e=a,n=!1,i=(a.x+t.x)/2,r=(a.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==a);return n}function Pi(a,t){let e=Ln(a.i,a.x,a.y),n=Ln(t.i,t.x,t.y),i=a.next,r=t.prev;return a.next=t,t.prev=a,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function ui(a,t,e,n){let i=Ln(a,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Se(a){a.next.prev=a.prev,a.prev.next=a.next,a.prevZ&&(a.prevZ.nextZ=a.nextZ),a.nextZ&&(a.nextZ.prevZ=a.prevZ)}function Ln(a,t,e){return{i:a,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ms(a,t,e,n){let i=0;for(let r=t,s=e-n;r<e;r+=n)i+=(a[s]-a[r])*(a[r+1]+a[s+1]),s=r;return i}var Pn=class{static triangulate(t,e,n=2){return rs(t,e,n)}},be=class a{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return a.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];di(t),fi(n,t);let s=t.length;e.forEach(di);for(let l=0;l<e.length;l++)i.push(s),s+=e[l].length,fi(n,e[l]);let o=Pn.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function di(a){let t=a.length;t>2&&a[t-1].equals(a[0])&&a.pop()}function fi(a,t){for(let e=0;e<t.length;e++)a.push(t[e].x),a.push(t[e].y)}function Ni(a){let t={};for(let e in a){t[e]={};for(let n in a[e]){let i=a[e][n];if(pi(i))i.isRenderTargetTexture?(mt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(pi(i[0])){let r=[];for(let s=0,o=i.length;s<o;s++)r[s]=i[s].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function gt(a){let t={};for(let e=0;e<a.length;e++){let n=Ni(a[e]);for(let i in n)t[i]=n[i]}return t}function pi(a){return a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)}function ie(a,t){return!a||a.constructor===t?a:typeof t.BYTES_PER_ELEMENT=="number"?new t(a):Array.prototype.slice.call(a)}function Le(a){return a!==void 0&&a.inTangents!==void 0&&a.outTangents!==void 0}var Xt=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let s;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}s=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}s=n,n=0;break e}break n}for(;n<s;){let o=n+s>>>1;t<e[o]?s=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let s=0;s!==i;++s)e[s]=n[r+s];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ge=class extends Xt{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sn,endingEnd:Sn}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,s=t+1,o=i[r],l=i[s];if(o===void 0)switch(this.getSettings_().endingStart){case bn:r=t,o=2*e-n;break;case wn:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case bn:s=t,l=2*n-e;break;case wn:s=1,l=n+i[1]-i[0];break;default:s=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=s*h}interpolate_(t,e,n,i){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,u=(n-e)/(i-e),g=u*u,v=g*u,_=-f*v+2*f*g-f*u,M=(1+f)*v+(-1.5-2*f)*g+(-.5+f)*u+1,y=(-1-p)*v+(1.5+p)*g+.5*u,x=p*v-p*g;for(let b=0;b!==o;++b)r[b]=_*s[h+b]+M*s[c+b]+y*s[l+b]+x*s[d+b];return r}},Ve=class extends Xt{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),d=1-h;for(let f=0;f!==o;++f)r[f]=s[c+f]*d+s[l+f]*h;return r}},He=class extends Xt{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},We=class extends Xt{interpolate_(t,e,n,i){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let u=(n-e)/(i-e),g=1-u;for(let v=0;v!==o;++v)r[v]=s[c+v]*g+s[l+v]*u;return r}let f=o*2,p=t-1;for(let u=0;u!==o;++u){let g=s[c+u],v=s[l+u],_=p*f+u*2,M=d[_],y=d[_+1],x=t*f+u*2,b=h[x],T=h[x+1],R=bs(n,e,M,b,i);r[u]=Di(R,g,y,T,v)}return r}};function Di(a,t,e,n,i){let r=1-a;return r*r*r*t+3*r*r*a*e+3*r*a*a*n+a*a*a*i}function Ss(a,t,e,n,i){let r=1-a;return 3*r*r*(e-t)+6*r*a*(n-e)+3*a*a*(i-n)}function bs(a,t,e,n,i){let r=(a-t)/(i-t);for(let s=0;s<8;s++){let o=Di(r,t,e,n,i)-a;if(Math.abs(o)<1e-10)break;let l=Ss(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var bt=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ie(e,this.TimeBufferType),this.values=ie(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ie(t.times,Array),values:ie(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Le(t.settings)&&(n.settings={inTangents:ie(t.settings.inTangents,Array),outTangents:ie(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new He(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ve(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ge(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new We(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case _e:e=this.InterpolantFactoryMethodDiscrete;break;case Ue:e=this.InterpolantFactoryMethodLinear;break;case Ne:e=this.InterpolantFactoryMethodSmooth;break;case Mn:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return mt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _e;case this.InterpolantFactoryMethodLinear:return Ue;case this.InterpolantFactoryMethodSmooth:return Ne;case this.InterpolantFactoryMethodBezier:return Mn}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Le(this.settings)&&(mi(this.settings.inTangents,t),mi(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Le(this.settings)&&(gi(this.settings.inTangents,t),gi(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,s=i-1;for(;r!==i&&n[r]<t;)++r;for(;s!==-1&&n[s]>e;)--s;if(++s,r!==0||s!==i){r>=s&&(s=Math.max(s,1),r=s-1);let o=this.getValueSize();this.times=n.slice(r,s),this.values=this.values.slice(r*o,s*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(at("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(at("KeyframeTrack: Track is empty.",this),t=!1);let s=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){at("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(s!==null&&s>l){at("KeyframeTrack: Out of order keys.",this,o,l,s),t=!1;break}s=l}if(i!==void 0&&Xi(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){at("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ne,r=t.length-1,s=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let d=o*n,f=d-n,p=d+n;for(let u=0;u!==n;++u){let g=e[d+u];if(g!==e[f+u]||g!==e[p+u]){l=!0;break}}}if(l){if(o!==s){t[s]=t[o];let d=o*n,f=s*n;for(let p=0;p!==n;++p)e[f+p]=e[d+p]}++s}}if(r>0){t[s]=t[r];for(let o=r*n,l=s*n,c=0;c!==n;++c)e[l+c]=e[o+c];++s}return s!==t.length?(this.times=t.slice(0,s),this.values=e.slice(0,s*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Le(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function mi(a,t){for(let e=0,n=a.length;e!==n;e+=2)a[e]+=t}function gi(a,t){for(let e=0,n=a.length;e!==n;e+=2)a[e]*=t}bt.prototype.ValueTypeName="";bt.prototype.TimeBufferType=Float32Array;bt.prototype.ValueBufferType=Float32Array;bt.prototype.DefaultInterpolation=Ue;var Yt=class extends bt{constructor(t,e,n){super(t,e,n)}};Yt.prototype.ValueTypeName="bool";Yt.prototype.ValueBufferType=Array;Yt.prototype.DefaultInterpolation=_e;Yt.prototype.InterpolantFactoryMethodLinear=void 0;Yt.prototype.InterpolantFactoryMethodSmooth=void 0;var qe=class extends bt{constructor(t,e,n,i){super(t,e,n,i)}};qe.prototype.ValueTypeName="color";var Xe=class extends bt{constructor(t,e,n,i){super(t,e,n,i)}};Xe.prototype.ValueTypeName="number";var Ye=class extends Xt{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)Vt.slerpFlat(r,0,s,c-o,s,c,l);return r}},we=class extends bt{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Ye(this.times,this.values,this.getValueSize(),t)}};we.prototype.ValueTypeName="quaternion";we.prototype.InterpolantFactoryMethodSmooth=void 0;var Zt=class extends bt{constructor(t,e,n){super(t,e,n)}};Zt.prototype.ValueTypeName="string";Zt.prototype.ValueBufferType=Array;Zt.prototype.DefaultInterpolation=_e;Zt.prototype.InterpolantFactoryMethodLinear=void 0;Zt.prototype.InterpolantFactoryMethodSmooth=void 0;var Ze=class extends bt{constructor(t,e,n,i){super(t,e,n,i)}};Ze.prototype.ValueTypeName="vector";var Je=class{constructor(t,e,n){let i=this,r=!1,s=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,s,o),r=!0},this.itemEnd=function(h){s++,i.onProgress!==void 0&&i.onProgress(h,s,o),s===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let p=c[d],u=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return u}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ui=new Je,Ke=class{constructor(t){this.manager=t!==void 0?t:Ui,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ke.DEFAULT_MATERIAL_NAME="__DEFAULT";var qn="\\[\\]\\.:\\/",ws=new RegExp("["+qn+"]","g"),Xn="[^"+qn+"]",As="[^"+qn.replace("\\.","")+"]",Ts=/((?:WC+[\/:])*)/.source.replace("WC",Xn),Es=/(WCOD+)?/.source.replace("WCOD",As),Rs=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xn),Cs=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xn),Is=new RegExp("^"+Ts+Es+Rs+Cs+"$"),Ls=["material","materials","bones","map"],Pe=["__proto__","constructor","prototype"],Nn=class{constructor(t,e,n){let i=n||nt.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},nt=class a{constructor(t,e,n){this.path=e,this.parsedPath=n||a.parseTrackName(e),this.node=a.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new a.Composite(t,e,n):new a(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ws,"")}static parseTrackName(t){let e=Is.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Ls.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let s=0;s<r.length;s++){let o=r[s];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=a.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){mt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Pe.includes(n)||Pe.includes(e.objectIndex)||Pe.includes(i)||Pe.includes(r)){at("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){at("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){at("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){at("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){at("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){at("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let s=t[i];if(s===void 0){let c=e.nodeName;at("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(s[r]===void 0){at("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=r}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};nt.Composite=Nn;nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};nt.prototype.GetterByBindingType=[nt.prototype._getValue_direct,nt.prototype._getValue_array,nt.prototype._getValue_arrayElement,nt.prototype._getValue_toArray];nt.prototype.SetterByBindingTypeAndVersioning=[[nt.prototype._setValue_direct,nt.prototype._setValue_direct_setNeedsUpdate,nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[nt.prototype._setValue_array,nt.prototype._setValue_array_setNeedsUpdate,nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[nt.prototype._setValue_arrayElement,nt.prototype._setValue_arrayElement_setNeedsUpdate,nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[nt.prototype._setValue_fromArray,nt.prototype._setValue_fromArray_setNeedsUpdate,nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xo=new Float32Array(1);var Dn=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?mt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");var Ps=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ns=`#ifdef USE_ALPHAHASH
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
#endif`,Ds=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Us=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Os=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fs=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bs=`#ifdef USE_AOMAP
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
#endif`,zs=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ks=`#ifdef USE_BATCHING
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
#endif`,Gs=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vs=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hs=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ws=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qs=`#ifdef USE_IRIDESCENCE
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
#endif`,Xs=`#ifdef USE_BUMPMAP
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
#endif`,Ys=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zs=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Js=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ks=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$s=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Qs=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,js=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,tr=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,er=`#define PI 3.141592653589793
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
} // validated`,nr=`vec3 transformedNormal = objectNormal;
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
#endif`,ir=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sr=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rr=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ar=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,or="gl_FragColor = linearToOutputTexel( gl_FragColor );",lr=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cr=`#ifdef USE_ENVMAP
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
#endif`,hr=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ur=`#ifdef USE_ENVMAP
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
#endif`,dr=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fr=`#ifdef USE_ENVMAP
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
#endif`,pr=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mr=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gr=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_r=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xr=`#ifdef USE_GRADIENTMAP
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
}`,vr=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yr=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mr=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sr=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,br=`#ifdef USE_ANISOTROPY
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
#endif`,wr=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ar=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tr=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Er=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rr=`PhysicalMaterial material;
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
#endif`,Cr=`uniform sampler2D dfgLUT;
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
}`,Ir=`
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
#endif`,Lr=`#if defined( RE_IndirectDiffuse )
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
#endif`,Pr=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Nr=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Dr=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ur=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Or=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fr=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Br=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zr=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kr=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gr=`#if defined( USE_POINTS_UV )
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
#endif`,Vr=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hr=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wr=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qr=`#if defined( USE_MORPHCOLORS )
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
#endif`,Xr=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yr=`#ifdef USE_MORPHTARGETS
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
#endif`,Zr=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jr=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Kr=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$r=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qr=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jr=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ta=`#ifdef USE_NORMALMAP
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
#endif`,ea=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,na=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ia=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sa=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ra=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,aa=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,oa=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,la=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ca=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ha=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ua=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,da=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fa=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pa=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ma=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ga=`float getShadowMask() {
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
}`,_a=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xa=`#ifdef USE_SKINNING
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
#endif`,va=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ya=`#ifdef USE_SKINNING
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
#endif`,Ma=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sa=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ba=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wa=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Aa=`#ifdef USE_TRANSMISSION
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
#endif`,Ta=`#ifdef USE_TRANSMISSION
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
#endif`,Ea=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ra=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ca=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ia=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,La=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Pa=`uniform sampler2D t2D;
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
}`,Na=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Da=`uniform float backgroundBlurriness;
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
}`,Ua=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Oa=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fa=`#include <common>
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
}`,Ba=`#if DEPTH_PACKING == 3200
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
}`,za=`#define DISTANCE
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
}`,ka=`#define DISTANCE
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
}`,Ga=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Va=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ha=`uniform float scale;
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
}`,Wa=`uniform vec3 diffuse;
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
}`,qa=`#include <common>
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
}`,Xa=`uniform vec3 diffuse;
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
}`,Ya=`#define LAMBERT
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
}`,Za=`#define LAMBERT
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
}`,Ja=`#define MATCAP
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
}`,Ka=`#define MATCAP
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
}`,$a=`#define NORMAL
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
}`,Qa=`#define NORMAL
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
}`,ja=`#define PHONG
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
}`,to=`#define PHONG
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
}`,eo=`#define STANDARD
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
}`,no=`#define STANDARD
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
}`,io=`#define TOON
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
}`,so=`#define TOON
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
}`,ro=`uniform float size;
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
}`,ao=`uniform vec3 diffuse;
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
}`,oo=`#include <common>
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
}`,lo=`uniform vec3 color;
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
}`,co=`uniform float rotation;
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
}`,ho=`uniform vec3 diffuse;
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
}`,j={alphahash_fragment:Ps,alphahash_pars_fragment:Ns,alphamap_fragment:Ds,alphamap_pars_fragment:Us,alphatest_fragment:Os,alphatest_pars_fragment:Fs,aomap_fragment:Bs,aomap_pars_fragment:zs,batching_pars_vertex:ks,batching_vertex:Gs,begin_vertex:Vs,beginnormal_vertex:Hs,bsdfs:Ws,iridescence_fragment:qs,bumpmap_pars_fragment:Xs,clipping_planes_fragment:Ys,clipping_planes_pars_fragment:Zs,clipping_planes_pars_vertex:Js,clipping_planes_vertex:Ks,color_fragment:$s,color_pars_fragment:Qs,color_pars_vertex:js,color_vertex:tr,common:er,defaultnormal_vertex:nr,displacementmap_pars_vertex:ir,displacementmap_vertex:sr,emissivemap_fragment:rr,emissivemap_pars_fragment:ar,colorspace_fragment:or,colorspace_pars_fragment:lr,envmap_fragment:cr,envmap_common_pars_fragment:hr,envmap_pars_fragment:ur,envmap_pars_vertex:dr,envmap_physical_pars_fragment:br,envmap_vertex:fr,fog_vertex:pr,fog_pars_vertex:mr,fog_fragment:gr,fog_pars_fragment:_r,gradientmap_pars_fragment:xr,lightmap_pars_fragment:vr,lights_lambert_fragment:yr,lights_lambert_pars_fragment:Mr,lights_pars_begin:Sr,lights_toon_fragment:wr,lights_toon_pars_fragment:Ar,lights_phong_fragment:Tr,lights_phong_pars_fragment:Er,lights_physical_fragment:Rr,lights_physical_pars_fragment:Cr,lights_fragment_begin:Ir,lights_fragment_maps:Lr,lights_fragment_end:Pr,lightprobes_pars_fragment:Nr,logdepthbuf_fragment:Dr,logdepthbuf_pars_fragment:Ur,logdepthbuf_pars_vertex:Or,logdepthbuf_vertex:Fr,map_fragment:Br,map_pars_fragment:zr,map_particle_fragment:kr,map_particle_pars_fragment:Gr,metalnessmap_fragment:Vr,metalnessmap_pars_fragment:Hr,morphinstance_vertex:Wr,morphcolor_vertex:qr,morphnormal_vertex:Xr,morphtarget_pars_vertex:Yr,morphtarget_vertex:Zr,normal_fragment_begin:Jr,normal_fragment_maps:Kr,normal_pars_fragment:$r,normal_pars_vertex:Qr,normal_vertex:jr,normalmap_pars_fragment:ta,clearcoat_normal_fragment_begin:ea,clearcoat_normal_fragment_maps:na,clearcoat_pars_fragment:ia,iridescence_pars_fragment:sa,opaque_fragment:ra,packing:aa,premultiplied_alpha_fragment:oa,project_vertex:la,dithering_fragment:ca,dithering_pars_fragment:ha,roughnessmap_fragment:ua,roughnessmap_pars_fragment:da,shadowmap_pars_fragment:fa,shadowmap_pars_vertex:pa,shadowmap_vertex:ma,shadowmask_pars_fragment:ga,skinbase_vertex:_a,skinning_pars_vertex:xa,skinning_vertex:va,skinnormal_vertex:ya,specularmap_fragment:Ma,specularmap_pars_fragment:Sa,tonemapping_fragment:ba,tonemapping_pars_fragment:wa,transmission_fragment:Aa,transmission_pars_fragment:Ta,uv_pars_fragment:Ea,uv_pars_vertex:Ra,uv_vertex:Ca,worldpos_vertex:Ia,background_vert:La,background_frag:Pa,backgroundCube_vert:Na,backgroundCube_frag:Da,cube_vert:Ua,cube_frag:Oa,depth_vert:Fa,depth_frag:Ba,distance_vert:za,distance_frag:ka,equirect_vert:Ga,equirect_frag:Va,linedashed_vert:Ha,linedashed_frag:Wa,meshbasic_vert:qa,meshbasic_frag:Xa,meshlambert_vert:Ya,meshlambert_frag:Za,meshmatcap_vert:Ja,meshmatcap_frag:Ka,meshnormal_vert:$a,meshnormal_frag:Qa,meshphong_vert:ja,meshphong_frag:to,meshphysical_vert:eo,meshphysical_frag:no,meshtoon_vert:io,meshtoon_frag:so,points_vert:ro,points_frag:ao,shadow_vert:oo,shadow_frag:lo,sprite_vert:co,sprite_frag:ho};var F={common:{diffuse:{value:new ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Z},alphaMap:{value:null},alphaMapTransform:{value:new Z},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Z}},envmap:{envMap:{value:null},envMapRotation:{value:new Z},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Z}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Z}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Z},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Z},normalScale:{value:new St(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Z},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Z}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Z}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Z}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ht(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Z},alphaTest:{value:0},uvTransform:{value:new Z}},sprite:{diffuse:{value:new ht(16777215)},opacity:{value:1},center:{value:new St(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Z},alphaMap:{value:null},alphaMapTransform:{value:new Z},alphaTest:{value:0}}},Oi={basic:{uniforms:gt([F.common,F.specularmap,F.envmap,F.aomap,F.lightmap,F.fog]),vertexShader:j.meshbasic_vert,fragmentShader:j.meshbasic_frag},lambert:{uniforms:gt([F.common,F.specularmap,F.envmap,F.aomap,F.lightmap,F.emissivemap,F.bumpmap,F.normalmap,F.displacementmap,F.fog,F.lights,{emissive:{value:new ht(0)},envMapIntensity:{value:1}}]),vertexShader:j.meshlambert_vert,fragmentShader:j.meshlambert_frag},phong:{uniforms:gt([F.common,F.specularmap,F.envmap,F.aomap,F.lightmap,F.emissivemap,F.bumpmap,F.normalmap,F.displacementmap,F.fog,F.lights,{emissive:{value:new ht(0)},specular:{value:new ht(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:j.meshphong_vert,fragmentShader:j.meshphong_frag},standard:{uniforms:gt([F.common,F.envmap,F.aomap,F.lightmap,F.emissivemap,F.bumpmap,F.normalmap,F.displacementmap,F.roughnessmap,F.metalnessmap,F.fog,F.lights,{emissive:{value:new ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:j.meshphysical_vert,fragmentShader:j.meshphysical_frag},toon:{uniforms:gt([F.common,F.aomap,F.lightmap,F.emissivemap,F.bumpmap,F.normalmap,F.displacementmap,F.gradientmap,F.fog,F.lights,{emissive:{value:new ht(0)}}]),vertexShader:j.meshtoon_vert,fragmentShader:j.meshtoon_frag},matcap:{uniforms:gt([F.common,F.bumpmap,F.normalmap,F.displacementmap,F.fog,{matcap:{value:null}}]),vertexShader:j.meshmatcap_vert,fragmentShader:j.meshmatcap_frag},points:{uniforms:gt([F.points,F.fog]),vertexShader:j.points_vert,fragmentShader:j.points_frag},dashed:{uniforms:gt([F.common,F.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:j.linedashed_vert,fragmentShader:j.linedashed_frag},depth:{uniforms:gt([F.common,F.displacementmap]),vertexShader:j.depth_vert,fragmentShader:j.depth_frag},normal:{uniforms:gt([F.common,F.bumpmap,F.normalmap,F.displacementmap,{opacity:{value:1}}]),vertexShader:j.meshnormal_vert,fragmentShader:j.meshnormal_frag},sprite:{uniforms:gt([F.sprite,F.fog]),vertexShader:j.sprite_vert,fragmentShader:j.sprite_frag},background:{uniforms:{uvTransform:{value:new Z},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:j.background_vert,fragmentShader:j.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Z}},vertexShader:j.backgroundCube_vert,fragmentShader:j.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:j.cube_vert,fragmentShader:j.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:j.equirect_vert,fragmentShader:j.equirect_frag},distance:{uniforms:gt([F.common,F.displacementmap,{referencePosition:{value:new rt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:j.distance_vert,fragmentShader:j.distance_frag},shadow:{uniforms:gt([F.lights,F.fog,{color:{value:new ht(0)},opacity:{value:1}}]),vertexShader:j.shadow_vert,fragmentShader:j.shadow_frag}};Oi.physical={uniforms:gt([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Z},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Z},clearcoatNormalScale:{value:new St(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Z},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Z},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Z},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Z},sheen:{value:0},sheenColor:{value:new ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Z},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Z},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Z},transmissionSamplerSize:{value:new St},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Z},attenuationDistance:{value:0},attenuationColor:{value:new ht(0)},specularColor:{value:new ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Z},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Z},anisotropyVector:{value:new St},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Z}}]),vertexShader:j.meshphysical_vert,fragmentShader:j.meshphysical_frag};var uo=new Z;uo.set(-1,0,0,0,1,0,0,0,1);var sp={[Un]:"LINEAR_TONE_MAPPING",[On]:"REINHARD_TONE_MAPPING",[Fn]:"CINEON_TONE_MAPPING",[Bn]:"ACES_FILMIC_TONE_MAPPING",[kn]:"AGX_TONE_MAPPING",[Gn]:"NEUTRAL_TONE_MAPPING",[zn]:"CUSTOM_TONE_MAPPING"};var rp=new Float32Array(16),ap=new Float32Array(9),op=new Float32Array(4);var lp={[Un]:"Linear",[On]:"Reinhard",[Fn]:"Cineon",[Bn]:"ACESFilmic",[kn]:"AgX",[Gn]:"Neutral",[zn]:"Custom"};var cp={[_i]:"SHADOWMAP_TYPE_PCF",[xi]:"SHADOWMAP_TYPE_VSM"};var hp={[Si]:"ENVMAP_MODE_REFRACTION"};var up={[vi]:"ENVMAP_BLENDING_MULTIPLY",[yi]:"ENVMAP_BLENDING_MIX",[Mi]:"ENVMAP_BLENDING_ADD"};var fo=new Z;fo.set(-1,0,0,0,1,0,0,0,1);var dp=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);var m={ash:0,brick:1,glass:2,plain:3,slate:4,metal:5,rust:6,polish:7,gold:8,sign:9,tile:10,curtain:11,glaze:12,tube:13,drip:14,strip:15,rafter:16,lattice:17,shop:18,lantern:19,lacq:20},Ae=[["\u6C38\u5B89\u767E\u8D27","#ff3a20",4.2],["\u65F6\u88C5\u5546\u5E97","#ffb640",4.2],["\u7B2C\u4E00\u98DF\u54C1","#ff5030",4.2],["\u7B2C\u4E00\u767E\u8D27","#22d07a",4.2],["\u5927\u5149\u660E","#ffd23c",3.2],["\u56FD\u6CF0\u7535\u5F71\u9662","#ff4a2c",5.2],["\u767E\u4E50\u95E8","#39c8ff",3.2],["\u548C\u5E73\u996D\u5E97","#ffcf6a",4.2],["\u91D1\u95E8\u5927\u9152\u5E97","#ffcf6a",5.2],["\u7F8E\u7F57\u57CE","#ff6a2a",3.2],["\u4E0A\u6D77\u97F3\u4E50\u5385","#ffe2a0",5.2],["\u9707\u65E6","#e8352a",2.3],["\u548C\u4E30\u697C","#ffcf62",3.1,"700 K"],["\u5929\u88D5\u697C","#ffcf62",3.1,"700 K"],["\u60A6\u5BBE\u697C","#ffcf62",3.1,"700 K"],["\u7695\u7075\u697C","#ffcf62",3.1,"700 K"],["\u4E0A\u6D77\u8001\u996D\u5E97","#ffcf62",5.2,"700 K"],["\u534E\u5B9D\u697C","#ffcf62",3.1,"700 K"],["\u7AE5\u6DB5\u6625\u5802","#ffcf62",4.2,"700 K"],["\u5C0F\u4E16\u754C\u4F1A\u6240","#ffcf62",5.2,"700 K"],["\u666F\u5BB9\u697C","#ffcf62",3.1,"700 K"],["\u6E56\u5FC3\u4EAD","#ffcf62",3.1,"700 K"],["\u4E09\u7A57\u5802","#ffcf62",3.1,"700 K"],["\u70B9\u6625\u5802","#ffcf62",3.1,"700 K"],["\u5F97\u6708\u697C","#ffcf62",3.1,"700 K"],["\u542C\u6D9B\u9601","#ffcf62",3.1,"700 K"],["\u85CF\u5B9D\u697C","#ffcf62",3.1,"700 K"],["\u57CE\u968D\u5E99","#ffcf62",3.1,"700 K"],["\u8C6B\u56ED","#ffcf62",2.1,"700 K"]],z=[1,0],it=[0,1],ot=[-1,0],X=[0,-1];var wt=(a,t)=>Array(a).fill(t),vt={w:2.7,h:3.4,s:.25,g:3,sur:.16,d:.35},k={w:1.35,h:2.2,s:.95,g:0,sur:.14},J={w:1.5,h:2.7,s:.7,g:2,sur:.16},tt={w:1.05,h:2.05,s:1,n:2,g:0,sur:.12},K={w:2.3,h:3.5,s:.5,g:2,arch:1},oe={w:.95,h:2.1,s:.95,n:3,gap:.22,g:0,sur:.12},Ct={w:1.1,h:1.6,s:1,g:0,sur:.1},S=(a,t)=>({...a,...t}),D=(a,t=m.ash)=>[a,t];var po=[.72,.705,.655],Yn=[1.12,.72,.6];var Zn=[.13,.3,.235],Dt=["pole",.18,9,{c:[.5,.5,.5],k:m.metal,flag:1}],Fi=(a,t,e)=>[["cyl",a*1.15,t*.22,{corn:.2}],["cyl",a*.72,t*.62,{cols:{r:a*.065,o:a*.12},corn:a*.12,win:{w:a*.14,h:t*.4,s:t*.1,g:0,arch:1,key:0}}],["dome",a*.92,t*.42,{c:e,k:m.metal,rib:8,fin:t*.3}]],$t=a=>Math.atan2(a.u[1],a.u[0]),_t=(a,t,e,n,i,r,s,o)=>{let[l,c]=e.xy(n,-i);return a.tower(l,c,r,o??$t(e),s,t)},mo={asia(a,t,e){let n={front:[z,X,it],mat:D([.47,.445,.385]),trim:[.56,.53,.47],fl:[5.4,4.5,4.1,4.1,4.1,4.1,4.1],mats:[D([.45,.425,.37],m.rust),D([.45,.425,.37],m.rust)],bay:3.7,odd:1,row:S(k,{ped:0}),rows:{0:S(K,{w:2.2}),1:k,2:S(k,{ped:3,bal:.25}),3:k,6:S(k,{h:1.9})},frows:{4:S(J,{w:2,d:1}),5:S(J,{w:2,d:1,arch:1})},col:{f0:4,f1:5,n:5,r:.38,t:"ion",ent:.7},pav:{n:2,d:.5},corn:[[1,.55,.5],[3,.45,.4],[5,1.25,1.1]],par:"bal",flood:[0,2,4,6]},i=a.block(t,n,0,e.E);for(let r of[z,X]){let s=O.side(a,t,r);a.box(s,s.L*.5-4.5,s.L*.5+4.5,i,i+3.2,-3,.1,n.mat[0],m.ash,{bk:1}),a.pediment(s,s.L*.5-4.6,s.L*.5+4.6,i+3.2,1.6,.1,n.trim,m.plain)}_t(a,n,O.side(a,t,z),5,4,i,[["sq",5.4,3.4,{win:Ct,corn:.4}],["dome",5.2,2.4,{c:[.35,.33,.29],k:m.plain,fin:1.4}],Dt])},club(a,t,e){let n={front:[z],mat:D(po,m.plain),trim:[.78,.765,.72],fl:[5.2,4.9,4.6,4.4,3.8],mats:[D([.66,.645,.59],m.rust)],bay:4,odd:1,row:S(k,{ped:1}),rows:{0:S(K,{w:2.1}),3:k,4:S(k,{h:1.7})},frows:{1:S(J,{w:1.9,d:.8}),2:S(J,{w:1.9,d:.8,h:2.9}),3:S(J,{w:1.9,d:.8})},col:{f0:1,f1:2,n:5,r:.52,t:"ion",ent:1},pav:{n:1,d:.6},corn:[[0,.5,.45],[2,.9,.8],[4,1,.8]],par:"bal",flood:[0,1,3]},i=a.block(t,n,0,e.E),r=O.side(a,t,z);for(let s of[3.4,r.L-3.4])_t(a,n,r,s,3,i,[["sq",5.2,1.6,{}],...Fi(4.6,6.4,[.62,.6,.54])])},union(a,t,e){let n={front:[z,X,it],mat:D([.49,.47,.42]),trim:[.57,.55,.5],fl:[5.2,4.6,4.2,4.2,4.2,4.2,3.8],mats:[D([.47,.45,.4],m.rust),D([.47,.45,.4],m.rust)],bay:4.1,row:S(oe,{w:.92}),rows:{0:S(K,{w:2.7,h:3.9}),1:S(oe,{}),5:S(K,{w:2.5,h:3.1,s:.6,bal:.35}),6:S(oe,{h:1.7})},pil:{f0:2,f1:4,w:.8,d:.22,cap:1},corn:[[1,.6,.5],[4,.7,.6],[5,1.3,1.1]],par:"bal",flood:[0,2,5]},i=a.block(t,n,0,e.E),[r,s]=O.corner(t,[1,1.1],5.5);a.tower(r,s,i,0,[["sq",7.6,6.2,{n:1,win:S(K,{w:2,h:3.6,s:.6}),cols:{r:.42,n:1,o:.5},corn:.8}],["oct",6,5,{win:S(K,{w:1.1,h:3,s:.6,key:0}),cols:{r:.26,o:.3},corn:.5}],["cyl",3.4,2.4,{corn:.3}],["dome",3.2,2.2,{c:[.48,.46,.41],k:m.plain,fin:7}]],n)},nisshin(a,t,e){let n={front:[z,X],mat:D([.5,.48,.43]),trim:[.57,.55,.49],fl:[5.2,4.5,4.2,4.2,4.2,4.2,3.6],mats:[D([.46,.44,.39],m.rust)],bay:3.5,odd:1,row:k,rows:{0:S(K,{w:2.1}),2:S(k,{ped:3}),6:S(k,{h:1.7})},frows:{4:S(J,{d:.6}),5:S(J,{d:.6})},col:{f0:4,f1:5,n:5,r:.42,t:"cor",ent:.8},pil:{f0:2,f1:3,w:.7,d:.16},corn:[[0,.4,.4],[1,.5,.4],[3,.5,.5],[5,1.1,.9]],ph:1.5,flood:[0,2,4]};a.block(t,n,0,e.E)},tongshang(a,t,e){let n={front:[z,X],mat:D([.64,.635,.6],m.plain),trim:[.74,.735,.7],fl:[5,4.3,4.3,4.1],bay:3.8,odd:1,row:S(tt,{w:1,h:2.3,arch:2}),rows:{0:S(K,{w:2.6,h:3.9}),2:S(tt,{w:1.05,h:2.4})},corn:[[0,.45,.4],[1,.3,.3],[3,.6,.5]],par:"none",roof:{h:5.4,d:4.6,c:[.2,.21,.225],k:m.slate,k2:m.slate}},i=a.block(t,n,0,e.E),r=O.side(a,t,z),s=(o,l,c,h)=>{a.box(r,o-l/2,o+l/2,i,i+h,-4,.25,n.mat[0],m.plain,{bk:1});for(let d of l>5?[-1.5,0,1.5]:[0]){let f=o+d;a.quad(r.at(f-.45,i+.6,.29),r.at(f+.45,i+.6,.29),r.at(f+.45,i+h-.3,.29),r.at(f,i+h+.5,.29),[.03,.034,.036],m.glass,r.N,[[0,0],[1,0],[1,.8],[.5,1]],2,.4),a.quad(r.at(f-.45,i+.6,.29),r.at(f,i+h+.5,.29),r.at(f-.45,i+h-.3,.29),r.at(f-.45,i+h-.3,.29),[.03,.034,.036],m.glass,r.N,[[0,0],[.5,1],[0,.8],[0,.8]],2,.4)}a.gable(r,o,i+h,l+.5,c,-4,.35,n.trim,[.2,.21,.225],m.slate);for(let d of[o-l/2,o+l/2,o]){let[f,p]=r.xy(d,.1),u=d===o?i+h+c:i+h;a.lathe(f,p,u-.3,[[.26,0],[.26,1],[.34,1.1],[.03,2.7]],n.trim,m.plain,6)}};s(r.L/2,7.4,6.4,3);for(let o of[.12,.3,.7,.88])s(r.L*o,2.6,2.6,2.2)},telegraph(a,t,e){let n={front:[z],mat:D([.6,.59,.545],m.plain),trim:[.7,.69,.645],fl:[5,4.6,4.5,4.2],mats:[D([.56,.55,.5],m.rust)],bay:3.5,odd:1,row:S(k,{ped:1}),rows:{0:S(K,{w:2.2,h:3.6}),2:S(k,{ped:2,h:2.4}),3:S(k,{h:2})},col:{f0:1,f1:2,r:.36,t:"ion",two:1,ent:.8},pav:{n:2,d:.7},corn:[[0,.5,.45],[2,.9,.8],[3,.7,.6]],par:"bal",flood:[0,1,3]},i=a.block(t,n,0,e.E),r=O.side(a,t,z);for(let s of[4.6,r.L-4.6])_t(a,n,r,s,4,i,[["sq",7.6,2.6,{win:S(Ct,{arch:1}),corn:.4}],["pyr",7.6,4.4,{t:2.6,bow:-.55,c:[.1,.105,.115],k:m.slate}],["sq",2.6,.5,{c:[.4,.4,.38]}]])},merchants(a,t,e){let n={front:[z],mat:D(Yn,m.brick),trim:[.6,.58,.52],fl:[5,4.7,4.6],mats:[D([.52,.5,.44],m.rust)],bay:3.6,odd:1,row:S(J,{w:1.3}),rows:{0:S(K,{w:2.3,h:3.6})},frows:{1:S(J,{w:1.8,d:1.4}),2:S(J,{w:1.8,d:1.4})},col:[{f0:1,f1:1,r:.3,t:"dor",two:1,ent:.5},{f0:2,f1:2,r:.28,t:"cor",two:1,ent:.5}],corn:[[0,.5,.45],[1,.5,.45],[2,.8,.7]],quoin:1,par:"none",roof:{h:2.6,d:5,ov:.5,c:[.36,.34,.33],k:m.slate,rim:0}},i=a.block(t,n,0,e.E),r=O.side(a,t,z);for(let s of[3.1,r.L-3.1])a.pediment(r,s-3,s+3,i,1.7,.7,n.trim,m.plain)},hsbc(a,t,e){let n={front:[z],mat:D([.6,.575,.5]),trim:[.68,.655,.585],fl:[6.2,4.9,4.8,4.8,4.4],mats:[D([.56,.535,.465],m.rust)],bay:4,odd:1,row:S(J,{w:1.6}),rows:{0:S(J,{w:1.7,h:3.6,s:.8}),1:S(J,{w:1.6,ped:3}),4:S(k,{h:1.9})},frows:{0:(c,h)=>Math.abs(c+.5-h/2)<2?S(K,{w:2.9,h:5,s:.1}):S(J,{w:1.7,h:3.6,s:.8})},mid:{n:7,d:1.6},col:{f0:1,f1:3,n:5,r:.62,t:"cor",ent:1.3,two:0},corn:[[0,.6,.5],[3,1,.9],[4,.8,.7]],par:"bal",flood:[0,1,4]},i=a.block(t,n,0,e.E),r=O.side(a,t,z),s=r.L/2;a.box(r,s-13,s+13,i,i+2,-18,1.2,n.mat[0],m.ash,{bk:1}),a.pediment(r,s-10,s+10,i+1.2,3,1.4,n.trim,m.plain);let[o,l]=r.xy(s,-14);a.tower(o,l,i+1.5,$t(r),[["sq",27,3.4,{corn:.6}],["cyl",21,8.4,{cols:{r:.5,o:.9},win:S(J,{w:1.5,h:5,s:1.2}),corn:1.3,ct:1}],["cyl",18.6,1.8,{corn:.3}],["dome",18,10.5,{c:[.58,.555,.48],k:m.plain,rib:16,fin:5}]],n)},customs(a,t,e){let n={front:[z],mat:D([.5,.47,.405]),trim:[.57,.54,.475],fl:[6.8,5,4.6,4.5,4.5,4.5,4.4,4.2],mats:[D([.47,.44,.38],m.rust),D([.47,.44,.38],m.rust)],bay:4,odd:1,row:k,rows:{0:S(J,{w:1.8,h:4.4}),7:S(k,{h:1.8})},pil:{f0:2,f1:6,w:1,d:.35},corn:[[1,.9,.8],[6,1,.9],[7,.8,.6]],ph:1.4,flood:[0,2,7]},i=a.block(t,n,0,e.E),r=O.side(a,t,z),s=r.L/2;for(let f of[-7.2,-2.5,2.5,7.2])a.column(r,s+f,1.9,.2,9.6,.85,n.trim,m.plain,"dor");a.box(r,s-9,s+9,9.6,11.8,0,3.1,n.trim,m.plain);let[o,l]=O.mid(t),c=$t(r),h=S(k,{h:2.4}),d=r.xy(s,-11);a.tower(d[0],d[1],i,c,[["sq",19,7.5,{n:5,win:h,corn:.8}],["sq",14.5,7,{n:3,win:h,corn:.7}],["sq",11.6,12,{clock:3,cy:.55,corn:.9,ct:.9}],["sq",9,5.4,{n:2,win:S(J,{w:1.5,h:3.8,s:.6}),corn:.6}],["sq",6.6,3.6,{n:1,win:S(J,{w:1.3,h:2.5,s:.5}),corn:.5}],["pyr",5.2,3.4,{t:1}],["pole",.25,8,{c:[.5,.5,.5],k:m.metal,flag:1}]],n)},comm(a,t,e){let n={front:[z,X,it],mat:D([.76,.75,.7],m.plain),trim:[.8,.79,.745],fl:[5.8,4.2,4.2,4.2,4.2,4.2],bay:3.5,odd:1,row:S(k,{w:1.5,h:2.2,sur:0}),rows:{0:S(J,{w:1.4,h:3.4,sur:0})},pil:{f0:0,f1:5,w:1,d:.55},corn:[],ph:1.6,flood:[0]},i=a.block(t,n,0,e.E),r=O.side(a,t,z),s=r.L/2;[[12.5,2.6],[8.6,4.4],[4.6,6.4]].forEach(([o,l],c)=>a.box(r,s-o/2,s+o/2,i,i+l,-2.4,.6+c*.12,n.mat[0],m.plain,{bk:1})),a.box(r,s-5.6,s+5.6,0,7.4,0,1.1,[.018,.018,.02],m.polish);for(let o of[-2.9,0,2.9])a.box(r,s+o-1.1,s+o+1.1,.1,5.6,1,1.2,[.62,.42,.14],m.gold);_t(a,n,r,s,1.2,i+6.4,[Dt])},russo(a,t,e){let n={front:[z],mat:D([.74,.725,.67],m.plain),trim:[.8,.785,.73],fl:[5.2,4.8,4.6],mats:[D([.68,.665,.61],m.rust)],bay:4.2,odd:1,row:S(k,{ped:1,h:2.5}),rows:{0:S(K,{w:2.3}),2:S(k,{ped:3})},col:{f0:1,f1:2,n:3,r:.5,t:"ion",ent:.9},pil:{f0:1,f1:2,w:.8,d:.22,cap:1},corn:[[0,.5,.5],[2,1,.9]],par:"bal",flood:[0,1]},i=a.block(t,n,0,e.E),r=O.side(a,t,z);a.box(r,r.L/2-7,r.L/2+7,i,i+2.4,-4,.2,n.mat[0],m.plain,{bk:1})},taiwan(a,t,e){let n={front:[z,X,it],mat:D([.58,.57,.525]),trim:[.66,.65,.605],fl:[5.2,4.8,4.8,4],bay:4,row:S(J,{w:1.7,d:.4}),rows:{0:S(J,{w:1.8,h:3.7,s:.7}),3:S(k,{w:1.6,h:1.9})},col:{f0:0,f1:2,r:.62,t:"cor",ent:1.4,b:.9,all:0},corn:[[2,.9,.8],[3,.6,.5]],ph:1.5,flood:[0,3]},i=a.block(t,n,0,e.E),r=O.side(a,t,z);a.pediment(r,1,r.L-1,i+1.2,2.2,.1,n.trim,m.plain)},ncdn(a,t,e){let n={front:[z],mat:D([.56,.54,.485]),trim:[.64,.62,.565],fl:[5.6,4.6,4.3,4.2,4.2,4.2,4.2,4.2,3.8],mats:[D([.52,.5,.445],m.rust),D([.52,.5,.445],m.rust)],bay:3.3,odd:1,row:k,rows:{0:S(K,{w:2.1,h:3.9}),6:S(J,{d:.5}),7:S(J,{d:.5,arch:1})},col:{f0:6,f1:7,n:3,r:.38,t:"ion",ent:.8},pil:{f0:2,f1:5,w:.7,d:.2},corn:[[1,.6,.5],[5,.7,.6],[7,1,.9],[8,.6,.5]],par:"bal",flood:[0,2,6]},i=a.block(t,n,0,e.E),r=O.side(a,t,z);for(let s of[3,r.L-3])_t(a,n,r,s,3,i,[["sq",5.4,3,{win:Ct,corn:.4}],...Fi(4.8,6.6,[.5,.48,.42])])},chartered(a,t,e){let n={front:[z],mat:D([.56,.545,.5]),trim:[.64,.625,.58],fl:[5.4,4.7,4.6,4.6,3.8],mats:[D([.53,.515,.47],m.rust)],bay:3.7,odd:1,row:k,rows:{0:S(J,{w:1.9,h:3.6,s:.6}),1:S(k,{ped:1}),4:S(k,{h:1.6})},frows:{1:(o,l)=>Math.abs(o+.5-l/2)<2?S(J,{w:2.6,h:4.5,s:.1,g:4,sur:0,d:1.2}):S(k,{ped:1}),2:(o,l)=>Math.abs(o+.5-l/2)<2?S(J,{w:2.6,h:4.5,s:.05,g:4,sur:0,d:1.2}):k,3:(o,l)=>Math.abs(o+.5-l/2)<2?S(J,{w:2.6,h:3.9,s:.05,g:4,sur:0,d:1.2}):k},col:{f0:1,f1:3,n:3,r:.56,t:"ion",ent:1.1},corn:[[0,.5,.45],[3,.9,.8],[4,.6,.5]],ph:.8,flood:[0,1,4]},i=a.block(t,n,0,e.E),r=O.side(a,t,z),s=r.L/2;a.box(r,s-8.5,s+8.5,i,i+2.6,-3,.1,n.mat[0],m.ash,{bk:1}),a.pediment(r,s-7.5,s+7.5,i+2.6,1.8,.1,n.trim,m.plain),_t(a,n,r,s,1.5,i+4.4,[Dt])},palace(a,t,e){let n=[.72,.695,.62],i=[.98,.62,.5],r={front:[z,it],mat:D(n,m.plain),trim:i,tk:m.brick,fl:[5,4.3,4.3,4.3,4.3,4.2],mats:[D([.46,.445,.4],m.rust)],bay:3.9,odd:1,row:S(tt,{ped:1,sur:.26,h:2.1}),rows:{0:S(K,{w:2.5,h:3.7}),1:S(tt,{sur:.3}),5:S(tt,{arch:1,sur:.2})},pil:[{f0:1,f1:5,w:.95,d:.24,c:i,k:m.brick}],corn:[[0,.4,.4],[1,.32,.3],[2,.32,.3],[3,.32,.3],[4,.4,.35],[5,.9,.8]],ph:1.2,flood:[0,1,3,5]},s=a.block(t,r,0,e.E),o=O.side(a,t,it),l=O.side(a,t,z);((d,f)=>{a.box(d,f-4.6,f+4.6,s,s+3.6,-5,.35,i,m.brick,{bk:1});let p={trim:i,tk:m.brick};a.cell(d,f-2,f+2,s+.3,s+3.4,.38,{w:3.2,h:2.6,s:.3,arch:1,g:2},i,m.brick,p),a.pediment(d,f-4.7,f+4.7,s+3.6,2.5,.4,i,m.brick)})(o,o.L*.52);let h={mat:[i,m.brick],trim:n};for(let d of[[1,1],[1,-1]]){let[f,p]=O.corner(t,d,3.6);a.tower(f,p,s,0,[["oct",6.6,4.6,{win:S(Ct,{w:1.1,h:2.2,arch:1}),corn:.5}],["dome",6.2,2.6,{c:[.5,.32,.27],k:m.metal,rib:8,fin:1.6}]],h)}_t(a,h,o,o.L*.9,4,s,[["sq",6,3.6,{n:2,win:S(Ct,{arch:1}),corn:.5}],["pyr",6.8,2,{c:Yn,k:m.tile}]])},peace(a,t,e){let n=[.52,.445,.345],i={front:[z,X],mat:D(n),trim:[.58,.505,.4],fl:[6.2,4.4,4,4,4,4,4,4,4,4],mats:[D([.48,.41,.315],m.ash)],bay:3.9,row:S(tt,{sur:0,w:1,h:2}),rows:{0:S(vt,{w:2.5,h:4.2}),1:S(tt,{sur:0,w:1.1,h:2.5})},corn:[[0,.3,.5],[1,.22,.3]],ph:1.3,flood:[0,4,8]},r=a.block(t,i,0,e.E),s=O.side(a,t,z),o=s.L/2,l=$t(s),c=s.xy(o,-12.5),h=S(tt,{sur:0,w:1,h:2}),d=a.tower(c[0],c[1],r,l,[["sq",Math.min(19,s.L-1),7.8,{d:24,fl:[3.9,3.9],n:5,win:h,corn:.4}],["sq",16.5,4.6,{d:21,n:4,win:h,corn:.4}]],i);a.cell(a.frame(s.xy(o-2.2,.12),s.xy(o+2.2,.12)),0,4.4,r+.6,r+7,0,{w:3,h:5.4,s:.5,arch:1,d:1.2,g:2},n,m.ash,i),a.tower(c[0],c[1],d,l,[["sq",13.5,2.6,{d:17,corn:.5,ct:.5}],["pyr",13.2,18.5,{d:16.5,t:2.6,c:Zn,k:m.metal}],["sq",3,2.2,{c:[.25,.09,.06],k:m.metal,corn:.3}],["pyr",2.6,1.4,{c:Zn,k:m.metal,t:.4}],Dt],i);let f=a.square(c[0],c[1],13.2,16.5,l);for(let u=0;u<4;u++){let g=f[u],v=1.3/13.2;a.fl=1;let _=d+2.6;a.quad([g[0],_,-g[1]],[g[0]+.35,_,-g[1]],[c[0]+(g[0]-c[0])*v+.35,_+18.5,-(c[1]+(g[1]-c[1])*v)],[c[0]+(g[0]-c[0])*v,_+18.5,-(c[1]+(g[1]-c[1])*v)],[.28,.08,.05],m.metal)}let p=O.side(a,t,X);a.sign(s,o,7,1.5,.5,7)},boc(a,t,e){let n=[.53,.5,.44],i={front:[z,X,it],mat:D(n),trim:[.6,.57,.51],fl:[6,4,...wt(9,3.6)],bay:2.9,odd:1,row:S(k,{w:1.15,h:1.9,sur:0}),rows:{0:S(J,{w:1.5,h:4,sur:0})},pil:{f0:1,f1:10,w:.9,d:.28,c:n,k:m.ash},corn:[[0,.3,.4],[10,.35,.5]],ph:1,flood:[0,5,9]},r=a.block(t,i,0,e.E),s=O.side(a,t,z),o=$t(s),l=O.mid(t),c=s.L,h=a.tower(l[0],l[1],r,o,[["sq",c*.8,14.4,{d:24,fl:wt(4,3.6),n:5,win:S(k,{w:1.1,h:1.9,sur:0}),corn:.3}],["sq",c*.7,2.4,{d:22,corn:.9,ct:.9}]],i);a.roof(a.square(l[0],l[1],c*.7,22,o),{trim:i.trim,roof:{h:7.2,d:6.4,ov:1.9,c:[.05,.2,.24],k:m.glaze,k2:m.glaze,rim:0}},h);for(let d of[-1,0,1])a.box(s,c/2+d*2.4-.9,c/2+d*2.4+.9,r+2,r+13,.1,.2,[.03,.034,.036],m.polish)},specie(a,t,e){let n={front:[z],mat:D([.6,.58,.53]),trim:[.67,.65,.6],fl:[5.4,4.6,4.3,4.3,4.2,4],mats:[D([.57,.55,.5],m.rust)],bay:3.5,odd:1,row:k,rows:{0:S(J,{w:1.7,h:3.8,s:.5}),1:S(k,{ped:3}),5:S(k,{h:1.9})},frows:Object.fromEntries([1,2,3,4].map(r=>[r,(s,o)=>Math.abs(s+.5-o/2)<2?S(J,{w:1.9,h:3.4,s:.4,d:.8,sur:0}):k])),col:{f0:1,f1:4,n:3,r:.52,t:"ion",ent:1.2},corn:[[0,.5,.45],[4,.9,.8],[5,.7,.6]],ph:1.4,flood:[0,1,5]},i=a.block(t,n,0,e.E);_t(a,n,O.side(a,t,z),O.side(a,t,z).L/2,1,i+1,[Dt])},yangtze(a,t,e){let n={front:[z],mat:D([.5,.475,.42]),trim:[.58,.555,.5],fl:[5.4,4.4,4.2,4.2,4.2,4.2,4.2],mats:[D([.47,.445,.39],m.rust),D([.47,.445,.39],m.rust)],bay:3.3,odd:1,row:tt,rows:{0:S(K,{w:2.2}),5:S(J,{d:1,w:1.6}),6:S(J,{d:1,w:1.6})},col:{f0:5,f1:6,n:3,r:.36,t:"ion",two:1,ent:.7},corn:[[1,.6,.5],[4,.7,.6],[6,1.1,.9]],ph:1.6,flood:[0,2,5]},i=a.block(t,n,0,e.E),r=O.side(a,t,z);a.box(r,r.L*.3,r.L*.7,i,i+2.8,-3,0,n.mat[0],m.ash,{bk:1}),_t(a,n,r,r.L/2,1.4,i+2.8,[Dt])},jardine(a,t,e){let n={front:[z,X],mat:D([.52,.495,.44]),trim:[.6,.575,.52],fl:[5.4,4.5,4.3,4.3,4.3,4.2,4],mats:[D([.49,.465,.41],m.rust),D([.49,.465,.41],m.rust)],bay:4,odd:1,row:S(k,{w:1.5}),rows:{0:S(K,{w:2.5,h:4}),1:k,5:S(tt,{}),6:S(tt,{h:1.8})},frows:Object.fromEntries([2,3,4].map(o=>[o,(l,c)=>Math.abs(l+.5-c/2)<3?S(J,{w:2,h:3.3,s:.5,d:1,sur:0}):S(k,{w:1.5})])),col:{f0:2,f1:4,n:5,r:.55,t:"cor",ent:1.1},pav:{n:2,d:.5},corn:[[1,.7,.6],[4,1.1,1],[6,.9,.8]],par:"bal",flood:[0,2,5]},i=a.block(t,n,0,e.E),r=O.side(a,t,z),s=r.L/2;a.box(r,s-12,s+12,i,i+3.6,-9,-1.5,n.mat[0],m.ash,{bk:1}),a.box(r,s-7,s+7,i+3.6,i+7,-8,-2,n.mat[0],m.ash,{bk:1});for(let o of[-9.5,-5,0,5,9.5])a.cell(a.frame(r.xy(s+o-1.2,-1.45),r.xy(s+o+1.2,-1.45)),0,2.4,i+.3,i+3.3,0,Ct,n.mat[0],m.ash,n);_t(a,n,r,s,4,i+7,[Dt])},glen(a,t,e){let n={front:[z,X],mat:D([.49,.46,.4]),trim:[.56,.53,.47],fl:[5.4,4.5,4.2,4.2,4.2,4.2,4],mats:[D([.46,.43,.37],m.rust),D([.46,.43,.37],m.rust)],bay:3.6,odd:1,row:tt,rows:{0:S(K,{w:2.2}),6:S(tt,{arch:1,h:2.1})},pav:{n:1,d:.5},corn:[[1,.6,.5],[5,.9,.8],[6,.6,.5]],ph:1.2,flood:[0,2,5]},i=a.block(t,n,0,e.E),r=O.side(a,t,z);_t(a,n,r,r.L*.5,6,i,[["sq",11,4.6,{n:3,win:S(Ct,{arch:1}),corn:.5}],["oct",8.4,4.4,{win:S(K,{w:1.5,h:2.8,key:0}),corn:.6}],["dome",7.4,3.2,{c:[.42,.395,.34],k:m.plain,rib:8}],Dt])},indosuez(a,t,e){let n={front:[z],mat:D([.66,.635,.575]),trim:[.73,.705,.645],fl:[6.2,5,4.7],mats:[D([.62,.595,.535],m.rust)],bay:4,odd:1,row:S(k,{ped:2,h:2.5}),rows:{0:S(K,{w:2.4,h:4.6,s:.6}),2:S(k,{ped:3})},col:{f0:1,f1:2,n:3,r:.48,t:"ion",ent:1},pil:{f0:1,f1:2,w:.85,d:.24,cap:1},corn:[[0,.6,.5],[2,1.1,1]],par:"bal",flood:[0,1]},i=a.block(t,n,0,e.E);_t(a,n,O.side(a,t,z),O.side(a,t,z).L/2,1,i,[Dt])},consulate(a,t,e){let n={front:[z,X,it,ot],mat:D([.7,.62,.46],m.plain),trim:[.76,.69,.55],fl:[5,4.8],bay:3.9,row:S(k,{arch:2,h:2.6}),rows:{0:S(K,{w:2.3,h:3.7,s:.2,d:1})},pil:{f0:0,f1:1,w:.6,d:.18,cap:1},corn:[[0,.35,.35],[1,.6,.5]],par:"none",roof:{h:3,d:6,ov:.8,c:[.34,.345,.35],k:m.slate,rim:0}};a.block(t,n,0,e.E)},astor(a,t,e){let n={front:[z,X,ot,it],mat:D([.56,.545,.5],m.plain),trim:[.66,.645,.6],fl:[5.2,4.5,4.3,4.3,4.2],mats:[D([.5,.485,.44],m.rust)],bay:3.8,row:S(k,{ped:3}),rows:{0:S(K,{w:2.2}),1:S(k,{ped:2,bal:.4}),3:S(K,{w:1.8,h:2.9,s:.7}),4:S(tt,{h:1.9})},pil:{f0:1,f1:3,w:.6,d:.24,cap:1},corn:[[0,.45,.4],[3,.9,.8],[4,.6,.5]],par:"bal",flood:[0,1,4]},i=a.block(t,n,0,e.E),[r,s]=O.corner(t,[-1,-1],4.5);a.tower(r,s,i,.2,[["cyl",8,4.4,{win:S(Ct,{w:1.1,arch:1,h:2.3}),corn:.6}],["dome",7.2,3.6,{c:[.46,.45,.41],k:m.metal,rib:8,fin:2}],Dt],n);for(let o of[X,z]){let l=O.side(a,t,o);a.pediment(l,l.L*.5-5,l.L*.5+5,i,2.2,.7,n.trim,m.plain)}},russia(a,t,e){let n={front:[z,X,ot,it],mat:D([.6,.59,.55],m.plain),trim:[.7,.69,.65],fl:[4.8,4.6,4.4],mats:[D([.52,.51,.47],m.rust)],bay:3.9,row:S(k,{ped:1}),rows:{0:S(K,{w:1.9,h:3.1}),2:S(tt,{})},corn:[[0,.4,.35],[2,.9,.7]],quoin:1,par:"none",roof:{h:5.6,d:2.6,c:[.62,.46,.42],k:m.tile,k2:m.plain,dorm:{every:5,w:1.6,h:2.2}}},i=a.block(t,n,0,e.E),[r,s]=O.corner(t,[-1,-1],4);a.tower(r,s,i,.2,[["oct",6,5,{win:S(Ct,{w:1,h:2.3,arch:1}),corn:.5}],["dome",5.6,3.6,{c:Zn,k:m.metal,rib:8,fin:3}]],n);let o=O.side(a,t,X);a.pediment(o,o.L/2-4,o.L/2+4,i,2.4,.6,n.trim,m.plain)},broadway(a,t,e){let n=[.98,.8,.6],i={front:[z,X,it,ot],mat:D(n,m.brick),trim:[.6,.52,.4],fl:[4.6,...wt(10,3.7)],mats:[D([.5,.44,.35])],bay:3.5,row:S(k,{w:1.5,h:1.8,sur:0}),rows:{0:S(vt,{})},corn:[[0,.25,.3]],ph:1.4,flood:[0,5,10]},r=a.block(t,i,0,e.E);for(let[s,o]of[[.8,3],[.62,3],[.42,2]])r=a.block(O.scale(t,s),S(i,{fl:wt(o,3.7),mats:null,rows:null}),r);_t(a,i,O.side(a,t,X),O.side(a,t,X).L/2,18,r,[["sq",6,3,{}]])},riverside(a,t,e){let n=[.6,.5,.38],i={front:[z,X,it,ot],mat:D(n,m.plain),trim:[.5,.4,.29],fl:[4.4,...wt(9,3.6)],mats:[D([.46,.42,.36])],bay:3.7,row:S(oe,{w:.8,h:1.8,sur:0}),rows:{0:S(vt,{})},corn:[[0,.3,.35],...[1,3,5,7].map(o=>[o,.1,.7]),[9,.4,.4]],ph:1.3,flood:[0,5]},r=a.block(t,i,0,e.E),s=O.mid(t);a.tower(s[0],s[1],r,0,[["cyl",9,5,{win:S(k,{w:1.1}),corn:.6}],["cyl",6.4,3.6,{win:Ct,corn:.5}],["dome",5.6,1.8,{c:[.5,.42,.32],k:m.plain}],Dt],i)},metropole:(a,t,e)=>Kn(a,t,e,[.52,.46,.36],11),hamilton:(a,t,e)=>Kn(a,t,e,[.54,.48,.375],11),jianshe:(a,t,e)=>Kn(a,t,e,[.55,.51,.43],14),heroes(a,t,e){let n=O.mid(t),i=[.5,.47,.42];a.lathe(n[0],n[1],0,[[15,0],[15,.5],[13,.5],[13,1],[11,1],[11,1.6]],[.55,.52,.47],m.ash,40),a.lathe(n[0],n[1],1.6,[[10.8,0],[.1,.02]],[.5,.48,.44],m.plain,40);for(let r=0;r<3;r++){let s=r*2*le/3+.5,o=Math.cos(s),l=Math.sin(s),c=(f,p,u)=>[n[0]+o*f-l*p,u,-(n[1]+l*f+o*p)],h=[[7.4,-2.1],[7.4,2.1],[2.2,.9],[2.2,-.9]],d=[[2.1,-1.2],[2.1,1.2],[.35,.5],[.35,-.5]];for(let f=0;f<4;f++){let p=(f+1)%4,u=h[f],g=h[p],v=d[p],_=d[f],M=y=>60-(2.1-y)*1.5;a.quad(c(u[0],u[1],1.6),c(g[0],g[1],1.6),c(v[0],v[1],M(v[0])),c(_[0],_[1],M(_[0])),i,m.ash)}a.quad(c(2.1,-1.2,60),c(2.1,1.2,60),c(.35,.5,57.4),c(.35,-.5,57.4),i,m.plain)}},wingon(a,t,e){let n={front:[it,z],mat:D([.72,.645,.5],m.plain),trim:[.8,.73,.6],fl:[5.6,4.6,4.4,4.4,4.4,4.2],bay:4.2,row:S(tt,{h:2.3,sur:.16}),rows:{0:S(vt,{w:3.5,h:4.3}),1:S(tt,{h:2.5,ped:3,bal:.5}),4:S(tt,{arch:1,h:2.5}),5:S(tt,{h:1.9})},pil:{f0:1,f1:4,w:.9,d:.34,cap:1},corn:[[0,.6,.5],[4,1.2,1],[5,.6,.5]],par:"bal",flood:[0,1,3,5]},i=O.bow(t,[.7,.7],9,8),r=a.block(i,n,0),[s,o]=O.corner(i,[1,1],6);a.tower(s,o,r,0,[["cyl",9,4.2,{win:S(Ct,{w:1.1,h:2.4,arch:1}),cols:{r:.28,o:.3},corn:.6}],["dome",8,2.8,{c:[.7,.625,.485],k:m.plain,rib:8,fin:2}]],n);let l=O.side(a,t,it),c=O.side(a,t,z);a.sign(l,l.L*.55,r+1.4,3.4,.2,0,1),a.sign(c,c.L*.5,r+1.4,3.4,.2,0,1)},sincere(a,t,e){let n={front:[X,z],mat:D([.64,.57,.445],m.plain),trim:[.72,.65,.53],fl:[5.4,4.6,4.5,4.5,4.5,4.4],bay:4.3,row:S(oe,{w:.9,h:2.3}),rows:{0:S(vt,{w:3.5,h:4.2}),1:S(oe,{h:2.5,bal:.4}),4:S(K,{w:2.4,h:3,s:.7}),5:S(tt,{h:1.9})},pil:{f0:1,f1:4,w:.8,d:.28,cap:1},corn:[[0,.5,.45],[3,.35,.35],[4,1,.9],[5,.5,.45]],par:"bal",flood:[0,1,4]},i=a.block(t,n,0),[r,s]=O.corner(t,[1,-1],6.5);a.tower(r,s,i,0,[["sq",9.4,6,{n:2,win:S(K,{w:1.7,h:4,s:.6}),cols:{r:.36,n:2,o:.4},corn:.8}],["oct",7.6,5.6,{win:S(K,{w:1.4,h:3.8,s:.5,key:0}),cols:{r:.26,o:.3},corn:.6}],["oct",5.8,4.8,{win:S(K,{w:1.1,h:3.2,s:.5,key:0}),cols:{r:.2,o:.24},corn:.5}],["oct",4.2,4,{win:S(K,{w:.9,h:2.6,s:.4,key:0}),corn:.4}],["dome",3.6,2.6,{c:[.6,.53,.41],k:m.plain,rib:8,fin:8}]],n);let o=O.side(a,t,X);a.sign(o,o.L*.45,i+1.3,3,.2,1,1)},sunsun(a,t,e){let n={front:[X],mat:D([.68,.64,.55],m.plain),trim:[.75,.71,.62],fl:[5.4,4.5,4.3,4.3,4.3,4.2],bay:4,odd:1,row:S(k,{w:2.1,h:2,sur:0,g:1}),rows:{0:S(vt,{w:3.3,h:4.2})},pil:{f0:1,f1:5,w:.55,d:.3},corn:[[0,.4,.4],[5,.3,.3]],ph:1.5,flood:[0,1,4]},i=a.block(t,n,0),r=O.side(a,t,X),s=r.L/2;_t(a,n,r,s,4.5,i,[["sq",9.6,5,{n:2,win:S(J,{w:1.4,h:3.4,s:.7,sur:0}),corn:.3}],["sq",7,5,{n:2,win:S(J,{w:1,h:3.6,s:.7,sur:0}),corn:.3}],["sq",4.6,4.4,{n:1,win:S(J,{w:1,h:3,s:.6,sur:0}),corn:.25}],["sq",2.6,4,{}],["pole",.4,9,{c:[.6,.6,.6],k:m.metal}]]),a.sign(r,s-15,i+1.6,3,.2,2,1),a.sign(r,s+15,i+1.6,3,.2,2,1)},sunco(a,t,e){let n=[.76,.655,.47],i={front:[X,ot,z],mat:D(n,m.plain),trim:[.8,.7,.52],fl:[5.6,...wt(7,4.3)],mats:[D([.05,.045,.04],m.polish)],bay:4.1,row:S(tt,{w:1.35,h:2.2,sur:0,gap:.35}),rows:{0:S(vt,{w:3.4,h:4.3})},pil:{f0:1,f1:7,w:.7,d:.3,c:n,k:m.plain},corn:[[0,.9,.35]],ph:1.8,flood:[0,1,5]},r=O.bow(t,[-.7,-.7],7,6),s=a.block(r,i,0,null),[o,l]=O.corner(r,[-1,-1],9),c=a.tower(o,l,s,Math.PI/4,[["sq",17,4,{n:5,win:S(k,{w:1.5,sur:0}),corn:0}],["sq",11,3,{}]],i),h=a.frame([o-6.5+2.4,l-2.4-6.5+4],[o-2.4+4,l-6.5-2.4]),d=a.frame([o-6.2,l+.2-2],[o+.2-2,l-6.2]);a.sign(d,d.L/2,s+4.4,3,1.4,3,1),a.sign(O.side(a,t,X),14,5.9,1.2,1,3)},pacific(a,t,e){let n={front:[X],mat:D([.52,.47,.395]),trim:[.6,.55,.475],fl:[5.4,4.5,4.2,4.2,4.2,4.2,4.2,4],mats:[D([.48,.43,.36],m.rust),D([.48,.43,.36],m.rust)],bay:3.9,odd:1,row:tt,rows:{0:S(K,{w:2.5,h:4}),6:S(K,{w:1.9,h:2.8,s:.7}),7:S(tt,{h:1.7})},pav:{n:3,d:2.4},pil:{f0:2,f1:5,w:.7,d:.25},corn:[[1,.7,.6],[5,.6,.5],[6,1,.9],[7,.5,.4]],ph:1.3,flood:[0,2,6]},i=a.block(t,n,0),r=O.side(a,t,X),s=r.L/2;for(let o of[-4,-1.35,1.35,4])a.column(r,s+o,1.1,.3,9.2,.55,n.trim,m.plain,"dor");a.box(r,s-5.2,s+5.2,9.2,10.4,0,1.9,n.trim,m.plain),_t(a,n,r,s,8,i,[["sq",9.5,6,{n:2,win:S(K,{w:1.7,h:3.6,s:.7}),corn:.7}],["oct",7.4,6,{win:S(K,{w:1.3,h:4,s:.6,key:0}),cols:{r:.3,o:.34},corn:.6}],["cyl",4.8,3,{win:S(Ct,{w:.5,sur:0}),corn:.4}],["dome",4.4,2.8,{c:[.42,.38,.31],k:m.metal,rib:8,fin:6}]]),a.sign(r,s,10.6,1.6,1.5,8)},grand(a,t,e){let n=[.72,.615,.42],i={front:[X],mat:D(n,m.plain),trim:[.6,.5,.33],fl:[5.2,4,4,4],mats:[D([.05,.045,.04],m.polish)],bay:5,row:S(k,{w:3.6,h:1.5,s:1.2,sur:0,g:1}),rows:{0:S(vt,{w:4.2,h:4})},corn:[[0,1.6,.5],[1,.22,.25],[2,.22,.25],[3,.3,.3]],ph:1.4,flood:[0,1,2,3]},r=a.block(t,i,0),s=O.side(a,t,X),o=s.L*.62;a.box(s,o-1.9,o+1.9,5.4,31,-2.4,2.1,[.7,.74,.72],m.curtain,{bk:1}),a.box(s,o-2.3,o-1.9,5.4,32,-2.6,2.3,n,m.plain,{bk:1}),a.box(s,o+1.9,o+2.3,5.4,32,-2.6,2.3,n,m.plain,{bk:1}),[[3.6,23],[5.2,20],[6.8,18]].forEach(([l,c])=>a.box(s,o+l-.5,o+l+.5,5.4,c,-2,1.1,n,m.plain,{bk:1})),a.sign(s,o-9,r+1.6,2.8,.2,4,1),a.sign(s,o,6,1.5,2.9,4)},wukang(a,t,e){let n=[1.22,.74,.58],i=[.56,.53,.465],r={front:[z,X,it,ot],mat:D(n,m.brick),trim:[.62,.59,.525],fl:[4.8,3.9,3.55,3.55,3.55,3.55,3.55,3.7],mats:{0:D(i,m.rust),1:D(i),7:D(i,m.plain)},bay:3.5,row:S(tt,{w:1,h:2,sur:.1,bal:.38,bs:1,bc:n,bk:m.brick,bd:1}),rows:{0:S(K,{w:2.7,h:3.9,s:.05,d:1.6}),1:S(tt,{h:2}),2:S(tt,{h:2.1,ped:1,sur:.16,bal:0}),7:S(k,{w:1.5,h:2,sur:.1})},corn:[[1,.8,.55],[6,1.25,.7],[7,.9,.6]],ph:.9,flood:[0,2,5,7]},s=O.bow(t,[-.72,-.69],9,6),o=a.block(s,r,0,null),l=s.length,c=r.fl.slice(0,7).reduce((h,d)=>h+d,0);for(let h=0;h<l;h++){let d=a.frame(s[h],s[(h+1)%l]);if(d.L>.4&&(a.box(d,0,d.L,c+.85,c+.95,1.1,1.2,[.03,.03,.03],m.metal,{bk:1}),a.near))for(let f=.1;f<d.L;f+=.22)a.box(d,f,f+.03,c,c+.85,1.14,1.17,[.03,.03,.03],m.metal,{nt:1,nb:1})}},cathay(a,t,e){let n=[.86,.55,.43],i={front:[it,z],mat:D(n,m.brick),trim:[.62,.57,.48],fl:[4.8,4,4,3.4],mats:[D([.1,.09,.08],m.polish)],bay:3.4,row:S(k,{w:1.1,h:2.4,sur:0}),rows:{0:S(vt,{w:2.7,h:3.6})},pil:{f0:1,f1:3,w:.7,d:.36},corn:[[0,1.3,.45]],ph:1.4,flood:[0,1]},r=a.block(t,i,0,e.E),[s,o]=O.corner(t,[1,1],5.5);a.tower(s,o,0,0,[["sq",10.4,r+2.5,{c:n,k:m.brick}],["sq",7.8,4,{c:n,k:m.brick}],["sq",5.2,4,{c:[.62,.57,.48],k:m.plain}],["sq",2.8,3.6,{c:[.62,.57,.48],k:m.plain}],["pole",.5,7,{c:[.6,.6,.6],k:m.metal}]],i);let l=a.frame([s-5.2,o+5.2],[s+5.2,o+5.2]),c=a.frame([s+5.2,o+5.2],[s-5.2,o+5.2]),h=a.frame([s+5.2,o-5.2],[s+5.2,o+5.2]);for(let d of[c,h]){for(let f of[-3.4,-1.7,0,1.7,3.4])a.box(d,5.2+f-.28,5.2+f+.28,5,r+4,0,.5,i.trim,m.plain);a.sign(d,5.2,6,1.5,.8,5)}},grosvenor(a,t,e){let n=[.95,.62,.48],i={front:[z,X,it,ot],mat:D(n,m.brick),trim:[.66,.61,.52],fl:[4.6,...wt(11,3.5)],mats:[D([.6,.56,.48])],bay:3.5,row:S(k,{w:1.6,h:1.8,sur:0,g:1}),rows:{0:S(k,{w:1.8,h:2.6})},pil:{f0:1,f1:11,w:.6,d:.25,every:2},corn:[[0,.3,.3]],ph:1.6,flood:[0,6]},r=a.block(t,i,0,e.E);r=a.block(O.scale(t,.72),S(i,{fl:wt(3,3.5),mats:null,rows:null,pil:{f0:0,f1:2,w:.6,d:.25,every:2}}),r),a.block(O.scale(t,.46),S(i,{fl:wt(3,3.5),mats:null,rows:null,pil:null}),r)},paramount(a,t,e){let n=[.74,.67,.53],i={front:[z,X],mat:D(n,m.plain),trim:[.8,.73,.59],fl:[5,4.2,4.2,4.2],mats:[D([.07,.06,.055],m.polish)],bay:3.2,row:S(k,{w:1.1,h:2.4,sur:0}),rows:{0:S(vt,{w:2.6,h:3.8})},pil:{f0:1,f1:3,w:.6,d:.4},corn:[[0,1.2,.4],[3,.25,.3]],ph:1.4,flood:[0,1]},r=a.block(t,i,0,e.E),[s,o]=O.corner(t,[1,-1],6.5);a.tower(s,o,0,0,[["cyl",14,r+1.8,{c:n,corn:.3}],["cyl",10.4,4.4,{c:n,corn:.25}],["cyl",7,4.4,{c:n,corn:.25}],["cyl",4.2,4.2,{c:[.75,.8,.8],k:m.curtain,corn:.2}],["dome",3.8,3,{c:[.7,.75,.75],k:m.curtain,fin:4}]],i);let l=a.ngon(s,o,7,16,0);for(let h=9;h<17;h++){let d=a.frame(l[h%16],l[(h+1)%16]);a.box(d,d.L/2-.4,d.L/2+.4,5.4,r+3.4,0,.5,i.trim,m.plain)}let c=a.frame([s-2,o-7.4+.8],[s+7.4-.8,o+2]);a.sign(c,c.L/2,r+2.6,2.2,2.2,6,1)},concert(a,t,e){let n={front:[X,ot,it],mat:D([.7,.655,.54]),trim:[.77,.725,.61],fl:[5.4,5,4.6],mats:[D([.66,.615,.5],m.rust)],bay:4,odd:1,row:S(k,{ped:1,h:2.4}),rows:{0:S(K,{w:2.3,h:4}),2:S(k,{h:1.9})},col:{f0:1,f1:2,n:5,r:.44,t:"ion",ent:.9},corn:[[0,.5,.45],[2,1,.9]],par:"bal",flood:[0,1]},i=a.block(t,n,0,e.E);a.sign(O.side(a,t,X),O.side(a,t,X).L/2,5.1,1.1,1.6,10)},blackstone(a,t,e){let n={front:[X,z],mat:D([.7,.685,.625],m.plain),trim:[.78,.765,.705],fl:[4.6,3.8,3.7,3.7,3.7,3.6],bay:3.8,odd:1,row:S(tt,{bal:.4}),rows:{0:S(K,{w:2,h:3.2})},pil:{f0:1,f1:4,w:.55,d:.22,cap:1},corn:[[0,.45,.4],[4,.8,.7],[5,.4,.35]],par:"bal",flood:[0,1,4]};a.block(t,n,0,e.E);let i=O.side(a,t,X),r=i.L/2;for(let s of[-4.6,-3,3,4.6])a.column(i,r+s,2.6,.2,4,.32,n.trim,m.plain,"cor");a.box(i,r-5.4,r+5.4,4,4.9,0,3.2,n.trim,m.plain)},huaihai(a,t,e){let n={front:[X,z,it],mat:D([.74,.67,.53],m.plain),trim:[.42,.25,.17],tk:m.plain,fl:[4.4,...wt(10,3.3)],bay:3.6,row:S(k,{w:2.2,h:1.7,sur:0,g:1}),rows:{0:S(vt,{w:2.8})},corn:[[0,.5,.3],...[2,4,6,8].map(i=>[i,.12,.5]),[10,.4,.4]],ph:1.2,flood:[0,5]};a.block(t,n,0,e.E)},zikawei(a,t,e){let n={front:[X,z,it,ot],mat:D([.62,.6,.55],m.plain),trim:[.46,.3,.22],fl:[4.2,4,3.4],bay:3.3,row:S(k,{w:1.2,h:2.1,arch:2}),pil:{f0:0,f1:2,w:.45,d:.2,c:Yn,k:m.brick},corn:[[0,.2,.25],[1,.2,.25],[2,.5,.4]],par:"none",roof:{h:3.6,d:5.4,ov:.5,c:[.36,.35,.34],k:m.slate,rim:0}};a.block(t,n,0,null)},exhibition(a,t,e){let n={front:[it,X,z,ot],mat:D([.76,.69,.535],m.plain),trim:[.82,.76,.62],fl:[7,5.4,4.6],bay:5.2,odd:1,row:S(J,{w:2,h:3,arch:1}),rows:{0:S(K,{w:3.1,h:5.8,s:.2,d:1.2}),2:S(k,{h:1.9})},pil:{f0:0,f1:2,w:.8,d:.4,cap:1},corn:[[0,.5,.5],[2,1,.9]],par:"bal",flood:[0,1]},i=a.block(t,n,0,null);for(let r of e.top||[])if(r[2]<1e3){let s=O.mid(Jn(r[3]));a.tower(s[0],s[1],i,.1,[["sq",13,6,{n:2,win:S(K,{w:2.2,h:4.2,s:.7}),corn:.7}],["oct",9,5,{win:S(K,{w:1.6,h:3.4,key:0}),corn:.5}],["pyr",7,9,{round:1,c:[.72,.48,.14],k:m.gold}],["pole",.5,7,{c:[.75,.5,.15],k:m.gold}]],n)}},hknew(a,t,e){let n=[.3,.245,.19],i={front:[z,X,it,ot],mat:[n,m.plain],trim:[.44,.37,.29],fl:[5,5,5,5,...wt(9,20)],bay:3.2,row:{none:1},corn:[[3,.8,.8],[6,.5,.9],[9,.5,.9]],ph:2,flood:[0,4,8,12]},r=(c,h,d)=>c.forEach((f,p)=>{let u=a.frame(f,c[(p+1)%c.length]),g=Math.max(1,Math.round(u.L/3.4));a.fl=0,a.wall(u,.3,u.L-.3,h,d,.06,[.05,.06,.07],m.curtain),a.fl=.7;for(let v=0;v<=g;v++){let _=u.L*v/g;a.box(u,Math.max(0,_-.45),Math.min(u.L,_+.45),h,d,0,.5,n,m.plain,{nb:1})}a.fl=1}),s=a.block(t,i,0,null);r(t,20,200);let o=200;for(let[c,h]of[[.84,20],[.66,12],[.46,8]]){let d=O.scale(t,c);a.block(d,S(i,{fl:[h],corn:[[0,.5,.8]]}),o),r(d,o,o+h),o+=h}let l=O.mid(t);a.tower(l[0],l[1],o,.2,[["sq",7,5,{corn:.5}],["pyr",7,8,{t:.6,c:[.35,.3,.22],k:m.metal}],["pole",.8,25,{c:[.6,.6,.6],k:m.metal}]],i)},aurora(a,t,e){let n=[.62,.44,.16],i={trim:[.5,.4,.2],mat:[n,m.curtain]};a.block(t,{front:[ot],fl:[5,5,5],mat:[[.56,.5,.4],m.ash],trim:[.6,.54,.44],bay:5,row:S(vt,{w:3.6}),corn:[[2,.6,.6]],ph:1},0,null);let r=O.scale(t,.94);a.fl=0,r.forEach((s,o)=>{let l=a.frame(s,r[(o+1)%r.length]);a.wall(l,0,l.L,15,176,0,n,m.curtain),a.box(l,0,l.L,176,185,-.6,.3,[.66,.47,.18],m.curtain,{bk:1}),a.fl=1,a.box(l,0,l.L,185,185.5,-.8,.5,[.6,.45,.2],m.metal,{bk:1}),a.fl=0}),a.fl=1,a.cap(r,183,[.2,.2,.2],m.plain),a.sign(O.side(a,r,ot),O.side(a,r,ot).L/2,177,7,.8,11)},plaza66(a,t,e){let n=O.mid(t),i=[.1,.17,.165],r=Math.sqrt(t.reduce((s,o,l)=>{let c=t[(l+1)%t.length];return s+o[0]*c[1]-c[0]*o[1]},0)/2/Math.PI);a.fl=0,t.forEach((s,o)=>{let l=a.frame(s,t[(o+1)%t.length]);a.wall(l,0,l.L,0,232,0,i,m.curtain)}),a.cap(t,232,[.2,.2,.2],m.plain),a.lathe(n[0],n[1],226,[[r*.98,0],[r*.98,26],[r*.9,32]],i,m.curtain,30,.3,3.9),a.lathe(n[0],n[1],226,[[r*.62,0],[r*.62,44],[r*.56,60],[r*.3,62]],[.55,.62,.6],m.curtain,30),a.fl=1},magnolia(a,t,e){let n=O.mid(t),i=O.side(a,t,X),r=$t(i),s=(l,c)=>Array.from({length:40},(h,d)=>{let f=(d+.5)/40*2*Math.PI,p=Math.cos(f),u=Math.sin(f),g=(Math.abs(p)**4+Math.abs(u)**4)**-.25,v=p*g*l,_=u*g*c*.82,M=1;return[n[0]+v*Math.cos(r)-_*Math.sin(r),n[1]+v*Math.sin(r)+_*Math.cos(r)]});a.fl=0;let o=[0,60,120,180,240,285,308,320];for(let l=0;l+1<o.length;l++){let c=f=>27+2.6*Math.sin(f/320*Math.PI)-(f>285?(f-285)*.1:0),h=s(c(o[l]),c(o[l])),d=s(c(o[l+1]),c(o[l+1]));for(let f=0;f<40;f++){let p=(f+1)%40,u=(g,v)=>v>300?v-9*Math.abs(Math.sin((g+.5)/40*2*Math.PI)):v;a.quad([h[f][0],u(f,o[l]),-h[f][1]],[h[p][0],u(p,o[l]),-h[p][1]],[d[p][0],u(p,o[l+1]),-d[p][1]],[d[f][0],u(f,o[l+1]),-d[f][1]],[.09,.13,.17],m.curtain)}}a.cap(s(24,24),306,[.2,.2,.2],m.plain),a.fl=1},convention(a,t,e){let n={front:[ot,z,it,X],mat:[[.74,.715,.65],m.plain],trim:[.8,.775,.71],fl:[6,5,5,5,5],bay:5.2,row:S(J,{w:3,h:3.4,s:.7,sur:0,g:4}),rows:{0:S(vt,{w:3.8,h:4.6})},pil:{f0:0,f1:4,w:1.5,d:1.1,cap:1},corn:[[0,.4,.5],[4,1.5,1.4]],ph:1.6,flood:[0,2]};a.block(t,n,0,null),a.fl=0;for(let i of e.top||[])if(i[0]<20&&i[2]>1e3){let r=Jn(i[3]),s=O.mid(r),o=Math.sqrt(i[2]/Math.PI)*.98,l=a.near?40:18,c=a.near?20:9,h=[];for(let d=0;d<=c;d++){let f=-le*.3+d/c*le*.8;h.push([Math.max(.05,Math.cos(f)*o),Math.sin(f)*o])}if(a.lathe(s[0],s[1],o*.8,h,[.13,.24,.25],m.curtain,l),a.near)for(let d=0;d<12;d++){let f=d*le/6;for(let p=0;p<c;p++){let u=(g,v)=>[s[0]+Math.cos(f+v)*(h[g][0]+.12),o*.8+h[g][1],-(s[1]+Math.sin(f+v)*(h[g][0]+.12))];a.quad(u(p,-.006),u(p,.006),u(p+1,.006),u(p+1,-.006),[.7,.72,.72],m.metal)}}}a.fl=1},stock(a,t,e){let n=O.side(a,t,ot),i=$t(n),r=O.mid(t),s=108,o=[.55,.57,.58],l=[.06,.085,.1],c=54,h=17,d=a.square(r[0],r[1],c,h,i),f=[0,1,2,3].map(p=>a.frame(d[p],d[(p+1)%4]));a.fl=0;for(let p of f){if(!(p.L>30)){a.wall(p,0,p.L,0,s,0,l,m.curtain);continue}a.wall(p,0,17,0,s,0,l,m.curtain),a.wall(p,c-17,c,0,s,0,l,m.curtain),a.wall(p,17,c-17,0,30,0,l,m.curtain),a.wall(p,17,c-17,72,s,0,l,m.curtain),a.quad(p.at(17,30,0),p.at(17,30,-h),p.at(17,72,-h),p.at(17,72,0),l,m.curtain),a.quad(p.at(c-17,30,-h),p.at(c-17,30,0),p.at(c-17,72,0),p.at(c-17,72,-h),l,m.curtain)}{let p=f[0];a.quad(p.at(17,72,-h),p.at(c-17,72,-h),p.at(c-17,72,0),p.at(17,72,0),o,m.metal),a.quad(p.at(17,30,0),p.at(c-17,30,0),p.at(c-17,30,-h),p.at(17,30,-h),o,m.plain)}a.cap(d,s,[.3,.3,.3],m.plain),a.fl=.5;for(let p of f){let u=p.L>30?6:2,g=p.L/u;for(let v=0;v<=u;v++){let _=Math.min(p.L-.6,Math.max(.6,v*g)),M=p.L>30&&_>18&&_<c-18;for(let[y,x]of M?[[0,30],[72,s]]:[[0,s]])a.box(p,_-.6,_+.6,y,x,0,.9,o,m.metal,{nb:1})}for(let v=0;v<=s;v+=18)a.box(p,0,p.L,v-.5,v+.5,0,.8,o,m.metal);for(let v=0;v<u;v++)for(let _=0;_<6;_++){let M=(v+.5)*g;if(p.L>30&&M>17&&M<c-17&&_>1&&_<4)continue;let y=(v+_)%2;a.quad(p.at(v*g+(y?0:g)-.35,_*18,.6),p.at(v*g+(y?0:g)+.35,_*18,.6),p.at(v*g+(y?g:0)+.35,_*18+18,.6),p.at(v*g+(y?g:0)-.35,_*18+18,.6),o,m.metal,p.N)}}a.fl=1;for(let p of[-1,1])a.tower(r[0]+Math.cos(i)*20*p,r[1]+Math.sin(i)*20*p,s,i,[["pole",.9,p>0?34:20,{c:[.6,.6,.6],k:m.metal}]],{mat:[o,m.metal],trim:o})},bundcenter(a,t,e){let n={trim:[.56,.53,.47],mat:[[.52,.49,.43],m.plain]},i=(e.top||[]).slice().sort((f,p)=>p[0]-f[0])[0],r=i?Jn(i[3]):t,s=O.mid(r),o=31,l=0,c={front:[z,X,it,ot],mat:[[.47,.44,.39],m.plain],trim:n.trim,bay:3.6,row:{none:1},ph:1.2};a.block(t,S(c,{fl:[6,5,5],row:S(vt,{w:2.6}),corn:[[2,.6,.6]]}),0,null);let h=a.square(s[0],s[1],o,o,l);h.forEach((f,p)=>{let u=a.frame(f,h[(p+1)%4]),g=9;a.fl=0,a.wall(u,0,u.L,16,182,0,[.06,.08,.095],m.curtain),a.fl=.8;for(let v=0;v<=g;v++)a.box(u,Math.max(0,u.L*v/g-.55),Math.min(u.L,u.L*v/g+.55),16,184,0,.6,c.mat[0],m.plain,{nb:1});for(let v of[0,u.L-5])a.box(u,v,v+5,16,176,0,.9,c.mat[0],m.plain,{nb:1});for(let v of[60,104,148,182])a.box(u,0,u.L,v,v+2.2,0,1.2,n.trim,m.plain)}),a.fl=1,a.cap(h,184,[.2,.2,.2],m.plain),a.lathe(s[0],s[1],184,[[13,0],[13,8]],[.5,.48,.42],m.plain,24);let d=(f,p,u,g,v,_,M)=>{for(let y=0;y<f;y++){let x=(y+M)*2*Math.PI/f,b=Math.cos(x),T=Math.sin(x),R=(E,C,A)=>[s[0]+b*E-T*A,C,-(s[1]+T*E+b*A)],I=[p+(u-p)*.55,g+(v-g)*.5];for(let[E,C,A,U]of[[[p,g],I,_*.7,_],[I,[u,v],_,.25]])a.quad(R(E[0],E[1],-A),R(E[0],E[1],A),R(C[0],C[1],U),R(C[0],C[1],-U),[.72,.71,.67],m.plain),a.quad(R(E[0],E[1],A),R(E[0],E[1],-A),R(C[0],C[1],-U),R(C[0],C[1],U),[.62,.61,.57],m.plain)}};d(16,14,21.5,184,203,2.7,0),d(16,13,16.5,188,208,2.3,.5)},metrocity(a,t,e){let[n,i]=O.corner(t,[-1,1],6),r=15,s=a.near?36:18,o=a.near?18:9,l=[];a.fl=0;for(let h=0;h<=o;h++){let d=-le*.36+h/o*le*.86;l.push([Math.max(.05,Math.cos(d)*r),Math.sin(d)*r])}a.lathe(n,i,21,l,[.16,.22,.21],m.curtain,s),a.fl=.4,a.lathe(n,i,0,[[9,0],[9,8]],[.62,.36,.28],m.plain,24);for(let h of[14,21,28])a.lathe(n,i,h,[[Math.sqrt(r*r-(h-21)**2)+.15,-.2],[Math.sqrt(r*r-(h-21)**2)+.15,.2]],[.6,.62,.62],m.metal,s);a.fl=1;let c=O.side(a,t,ot);a.box(c,c.L-24,c.L-16,0,44,-2,.8,[.78,.32,.2],m.plain,{bk:1}),a.sign(c,c.L-20,34,2.3,.95,9)}},le=Math.PI,Jn=a=>a.reduce((t,e,n)=>{let i=a[(n+1)%a.length];return t+e[0]*i[1]-i[0]*e[1]},0)<0?a.slice().reverse():a;function Kn(a,t,e,n,i){let r={front:[z,X,it,ot],mat:D(n,m.plain),trim:[n[0]*1.12,n[1]*1.12,n[2]*1.14],fl:[5.2,...wt(i-1,3.6)],mats:[D([n[0]*.9,n[1]*.9,n[2]*.9])],bay:3.1,row:S(k,{w:1.25,h:1.9,sur:0}),rows:{0:S(J,{w:1.7,h:3.6,s:.6})},pil:{f0:1,f1:i-1,w:.55,d:.22},corn:[[0,.3,.35]],ph:1.5,flood:[0,4,i-2]},s=a.block(t,r,0,e.E);for(let[o,l]of[[.8,2],[.58,2]])s=a.block(O.scale(t,o),S(r,{fl:wt(l,3.6),mats:null,rows:null,pil:{f0:0,f1:l-1,w:.55,d:.22}}),s)}var O=null,Bi=Object.fromEntries(Object.entries(mo).map(([a,t])=>[a,(e,n,i,r)=>{O=r,t(e,n,i)}]));var Ht=[.088,.092,.098],Qt=[.27,.27,.265],lt=[.115,.026,.017],zi=[.3,.03,.018],Ut=[.05,.018,.013],yt=[.7,.675,.62],ut=[.4,.39,.365],ki=[.5,.285,.075],Te=[.95,.62,.2],ce=(a,t=0)=>{let e=Math.sin(a*12.9898+t*78.233)*43758.5453;return e-Math.floor(e)},go=(a,t)=>a.map(e=>e*t),It=(a,t,e)=>a+(t-a)*e,Gi=a=>a.reduce((t,e,n)=>{let i=a[(n+1)%a.length];return t+e[0]*i[1]-i[0]*e[1]},0)<0?a.slice().reverse():a,Lt=([a,t,e,n,i])=>{let r=Math.cos(i),s=Math.sin(i);return[[-e,-n],[e,-n],[e,n],[-e,n]].map(([o,l])=>[a+o*r-l*s,t+o*s+l*r])},dt=(a,t)=>{let e=a.length;return a.map((n,i)=>{let r=a[(i+e-1)%e],s=a[(i+1)%e],o=Math.hypot(n[0]-r[0],n[1]-r[1])||1,l=Math.hypot(s[0]-n[0],s[1]-n[1])||1,c=[(n[1]-r[1])/o,-(n[0]-r[0])/o],h=[(s[1]-n[1])/l,-(s[0]-n[0])/l],d=Math.max(.4,1+c[0]*h[0]+c[1]*h[1]);return[n[0]+(c[0]+h[0])*t/d,n[1]+(c[1]+h[1])*t/d]})},he=(a,t)=>{let e=a.length,n=a[(t+e-1)%e],i=a[t],r=a[(t+1)%e];return(i[0]-n[0])*(r[1]-i[1])-(i[1]-n[1])*(r[0]-i[0])},ue=a=>a*.58+a*a*.42,$n=class{constructor(t){this.M=t,this.near=t.near}bar(t,e,n,i,r=m.plain){let s=this.M;for(let p=0;p<t.length-1;p++){let u=t[p],g=t[p+1],v=g[0]-u[0],_=g[1]-u[1],M=Math.hypot(v,_)||1e-4,y=_/M*e/2,x=-v/M*e/2,b=(I,E,C)=>[I[0]+y*E,I[2]+C,-(I[1]+x*E)],T=u[3]??n,R=g[3]??n;s.quad(b(u,1,0),b(g,1,0),b(g,1,R),b(u,1,T),i,r),s.quad(b(g,-1,0),b(u,-1,0),b(u,-1,T),b(g,-1,R),i,r),s.quad(b(u,1,T),b(g,1,R),b(g,-1,R),b(u,-1,T),i,r),s.quad(b(g,1,0),b(u,1,0),b(u,-1,0),b(g,-1,0),i,r)}n=t[t.length-1][3]??n;let o=t[t.length-1],l=t[t.length-2],c=o[0]-l[0],h=o[1]-l[1],d=Math.hypot(c,h)||1,f=[h/d*e/2,-c/d*e/2];s.quad([o[0]+f[0],o[2],-(o[1]+f[1])],[o[0]-f[0],o[2],-(o[1]-f[1])],[o[0]-f[0],o[2]+n,-(o[1]-f[1])],[o[0]+f[0],o[2]+n,-(o[1]+f[1])],i,r)}eave(t,e,n,i,r,s,o,l={}){let c=this.M,h=t.length,d=this.near,f=l.rows||(d?4:2),p=t.map((_,M)=>he(t,M)>.01&&e[M]&&e[(M+h-1)%h]),u=dt(t,i),g=o&&typeof o[0]=="number"?t.map(()=>o):o||dt(t,.05),v=l.top;for(let _=0;_<h;_++){if(!e[_])continue;let M=(_+1)%h,y=t[_],x=t[M],b=c.frame(y,x),T=b.L;if(T<.3)continue;let R=p[_],I=p[M],E=he(t,_)<-.01,C=he(t,M)<-.01,A=R||E&&e[(_+h-1)%h]?u[_]:[y[0]+b.n[0]*i,y[1]+b.n[1]*i],U=I||C&&e[M]?u[M]:[x[0]+b.n[0]*i,x[1]+b.n[1]*i],w=Math.min(l.reach||3.4,T*.5),L=[0,1],P=d?[.35,.8,1.5,2.4,3.4]:[1.2,3];for(let N of P)N<T*.5&&L.push(N/T,1-N/T);if(d)for(let N=1,B=Math.floor((T-7)/6);N<B;N++)L.push((3.4+(T-6.8)*N/B)/T);else T>30&&L.push(.5);L.sort((N,B)=>N-B),L=L.filter((N,B)=>!B||N-L[B-1]>1e-4);let Y=N=>{let B=0;return R&&(B=Math.max(B,Math.max(0,1-N*T/w)**2.1)),I&&(B=Math.max(B,Math.max(0,1-(1-N)*T/w)**2.1)),B},H=N=>{let B=Y(N),W=B*.45*s,V=N<.5?-1:1,$=(N<.5?R:I)?W:0;return[It(A[0],U[0],N)+b.n[0]*W+b.u[0]*V*$,It(A[1],U[1],N)+b.n[1]*W+b.u[1]*V*$]},q=(N,B)=>{let W=H(N),V=[It(g[_][0],g[M][0],N),It(g[_][1],g[M][1],N)];return[It(W[0],V[0],B),n+Y(N)*s*(1-B)**2.2+r*ue(B),-It(W[1],V[1],B)]},G=Math.max(.4,i+.5*Math.hypot(g[_][0]-y[0]+g[M][0]-x[0],g[_][1]-y[1]+g[M][1]-x[1])),et=N=>{let B=r*(.58+.84*N)/G,W=Math.hypot(1,B);return[b.N[0]*B/W,1/W,b.N[2]*B/W]};for(let N=0;N<L.length-1;N++){let B=L[N],W=L[N+1];for(let xt=0;xt<f;xt++){let Tt=xt/f,Bt=(xt+1)/f;c.quad(q(B,Tt),q(W,Tt),q(W,Bt),q(B,Bt),Ht,m.tube,et((Tt+Bt)/2))}let V=q(B,0),$=q(W,0),ct=(xt,Tt)=>[xt[0],xt[1]-Tt,xt[2]];if(c.quad(ct(V,.17),ct($,.17),$,V,Qt,m.drip,b.N,[[0,0],[1,0],[1,1],[0,1]]),l.glow!==0){let xt=(Tt,Bt)=>[Tt[0]-b.N[0]*.02,Tt[1]-Bt,Tt[2]-b.N[2]*.02];c.quad(xt(V,.27),xt($,.27),xt($,.17),xt(V,.17),Te,m.strip,b.N)}let Ft=b.at(B*T,n+(l.sof??.34),0),de=b.at(W*T,n+(l.sof??.34),0);c.quad(ct($,.22),ct(V,.22),Ft,de,lt,m.rafter,[0,-1,0])}l.cap&&this.bar([0,1].map(N=>{let B=q(N,1);return[B[0],-B[2],B[1]-.04]}),.22,.26,Qt)}if(l.hips!==0){for(let _=0;_<h;_++)if(p[_]){let M=u[_],y=g[_],x=[],b=d?7:3,T=.45*s*1.414,R=[M[0]-y[0],M[1]-y[1]],I=Math.hypot(...R)||1;for(let C=0;C<=b;C++){let A=1-C/b,U=1-A;x.push([It(M[0]+R[0]/I*T,y[0],A),It(M[1]+R[1]/I*T,y[1],A),n+s*U**2.2+r*ue(A)-.03])}let E=x[b];x.push([E[0]+R[0]/I*.3,E[1]+R[1]/I*.3,E[2]+.16*s+.04,.25],[E[0]+R[0]/I*.54,E[1]+R[1]/I*.54,E[2]+.46*s+.16,.17],[E[0]+R[0]/I*.66,E[1]+R[1]/I*.66,E[2]+.8*s+.3,.02]),this.bar(x,.19,.21,Qt)}}}xie(t,e,n,i={}){let r=this.M,[s,o,l,c,h]=t,d=this.near,f=Math.cos(h),p=Math.sin(h),u=Math.min(l*.42,i.g??Math.max(.7,c*.34)),g=c+n,v=g*(i.pitch||.7),_=(n+u)/g,M=i.lift??.8,y=(A,U,w)=>[s+A*f-U*p,e+w,-(o+A*p+U*f)],x=Lt(t),b=[1,1,1,1],T=Lt([s,o,l-u,c-u,h]);this.eave(x,b,e,n,v*ue(_),M,T,{rows:d?3:1,glow:i.glow,reach:i.reach||Math.min(3.6,c*1.1),sof:i.sof});let R=d?5:2,I=l-u,E=A=>A<=_?v*ue(_)*ue(A/_):It(v*ue(_),v,((A-_)/(1-_))**1.12);for(let A of[1,-1])for(let U=0;U<R;U++){let w=It(_,1,U/R),L=It(_,1,(U+1)/R),P=-A*g*(1-w),Y=-A*g*(1-L),H=.28,q=[A*p,1.35,A*f],G=Math.hypot(...q);r.quad(y(-A*(I+H),P,E(w)),y(A*(I+H),P,E(w)),y(A*(I+H),Y,E(L)),y(-A*(I+H),Y,E(L)),Ht,m.tube,q.map(et=>et/G))}for(let A of[1,-1]){let U=g*(1-_),w=[];for(let L=0;L<=R;L++){let P=It(_,1,L/R);w.push([g*(1-P),E(P)])}for(let L=0;L<R;L++){let[P,Y]=w[L],[H,q]=w[L+1],G=A*I,et=[A*f,0,-A*p];r.quad(y(G,-A*P,Y-.3),y(G,A*P,Y-.3),y(G,A*H,q),y(G,-A*H,q),i.gc||yt,m.plain,et);for(let N of[1,-1]){let B=[s+(G+A*.28)*f-N*P*p,o+(G+A*.28)*p+N*P*f,e+Y-.02],W=[s+(G+A*.28)*f-N*H*p,o+(G+A*.28)*p+N*H*f,e+q-.02];this.bar([B,W],.16,.2,Qt),r.quad(y(G+A*.27,A*N*P,Y-.32),y(G+A*.27,A*N*H,q-.32),y(G+A*.27,A*N*H,q),y(G+A*.27,A*N*P,Y),lt,m.plain,et)}}}let C=[];for(let A=0;A<=(d?8:2);A++){let U=A/(d?8:2)*2-1;C.push([s+U*(I+.3)*f,o+U*(I+.3)*p,e+v-.06+.16*U*U])}if(this.bar(C,.26,.46,Qt),this.bar(C.map(A=>[A[0],A[1],A[2]+.46]),.3,.07,Ht),d)for(let A of[1,-1]){let U=(w,L)=>[s+A*(I+w)*f,o+A*(I+w)*p,e+v+L];this.bar([U(-.45,.46),U(0,.5),U(.28,.66),[...U(.46,.92),.22],[...U(.58,1.26),.02]],.18,.24,Ht)}return e+v}tip(t,e,n,i,r){let s=t.reduce((o,l)=>[o[0]+l[0]/t.length,o[1]+l[1]/t.length],[0,0]);this.eave(t,t.map(()=>1),e,n,i,r,s,{rows:this.near?5:2,reach:2.4}),this.M.lathe(s[0],s[1],e+i-.15,[[.3,0],[.3,.16],[.16,.24],[.13,.4],[.27,.58],[.27,.74],[.12,.92],[.05,1.12],[.01,1.5]],Qt,m.plain,this.near?10:5)}post(t,e,n,i,r,s=lt){let o=this.M;this.near&&(o.lathe(t,e,n,[[r*1.7,0],[r*1.9,.1],[r*1.35,.2],[r,.22]],ut,m.plain,8),o.lathe(t,e,n+.2,[[r,0],[r*.94,i-n-.2]],s,m.lacq,8))}lat(t,e,n,i,r,s,o,l=0){this.M.quad(t.at(e,i,s),t.at(n,i,s),t.at(n,r,s),t.at(e,r,s),lt,m.lattice,t.N,[[0,0],[1,0],[1,1],[0,1]],o,Math.min(.99,Math.max(.01,ce(e*1.7+t.a[0],i+t.a[1]+l))))}lantern(t,e,n,i=.24){let r=this.M,s=r.fl;r.lathe(t,e,n-i*2,[[i*.42,0],[i*.8,i*.22],[i,i*.75],[i*.8,i*1.3],[i*.42,i*1.5]],zi,m.lantern,8),r.lathe(t,e,n-i*3.1,[[.02,0],[.05,i*.5],[.02,i*1.1]],Te,m.plain,4),r.fl=s}plaque(t,e,n,i,r){if(r<0)return;let s=this.M,o=i/Ae[r][2];s.box(t,e-i/2-.22,e+i/2+.22,n-.16,n+o+.16,.06,.16,Ut,m.lacq);for(let[l,c,h,d]of[[-.24,.24,-.2,-.13],[-.24,.24,o+.13,o+.2]])s.box(t,e-i/2+l,e+i/2+c,n+h,n+d,.06,.2,Te,m.gold);for(let l of[-1,1])s.box(t,e+l*(i/2+.2)-.035,e+l*(i/2+.2)+.035,n-.18,n+o+.18,.06,.2,Te,m.gold);s.sign(t,e,n,o,.175,r)}front(t,e,n,i,r){let s=this.M,o=t.L,l=this.near;if(o<.25||n<=i+.4)return;if(i>e+.6||o<1.3){s.wall(t,0,o,e,n,0,o<1.3?lt:yt,m.plain);return}let c=Math.max(1,Math.round(o/(r.bay||3.5))),h=o/c,d=n-e;if(!l){if(s.wall(t,r.ea?-.2:0,o+(r.eb?.2:0),e,n,-.06,Ut,m.plain),s.wall(t,0,o,n-.8,n,0,lt,m.lacq),r.g)for(let f=0;f<c;f++)s.quad(t.at(f*h,e,0),t.at(f*h+h,e,0),t.at(f*h+h,n-.8,0),t.at(f*h,n-.8,0),lt,m.shop,t.N,[[0,0],[1,0],[1,1],[0,1]],0,ce(f+t.a[0],t.a[1]));else{s.wall(t,0,o,e,e+.9,0,yt,m.plain);for(let f=0;f<c;f++)this.lat(t,f*h+.1,f*h+h-.1,e+.9,n-.8,0,0)}return}s.box(t,0,o,n-.42,n+.1,-.1,.1,lt,m.lacq),s.box(t,0,o,n-.52,n-.46,-.1,.12,Te,m.gold),s.wall(t,r.ea?-.3:0,o+(r.eb?.3:0),e,n,r.bal?-.95:-.15,Ut,m.plain);for(let f=0;f<c;f++){let p=f*h+.16,u=f*h+h-.16;if(r.g){let g=ce((f>>1)*3.1+t.a[0],t.a[1]),v=ce(f*5.3+t.a[1],t.a[0]),_=(r.solid||0)>v;!_&&v>.8?(this.lat(t,p,u,e+.1,n-.5,-.08,1),s.box(t,p,u,e,e+.13,-.1,.02,ut,m.plain)):_?(s.wall(t,p,u,e,n-.5,-.12,yt,m.plain),this.lat(t,(p+u)/2-.8,(p+u)/2+.8,e+1.1,e+2.7,-.06,0)):(s.quad(t.at(p,e+.12,-.1),t.at(u,e+.12,-.1),t.at(u,n-.98,-.1),t.at(p,n-.98,-.1),lt,m.shop,t.N,[[0,0],[1,0],[1,1],[0,1]],0,g),this.lat(t,p,u,n-.98,n-.46,-.05,2),s.box(t,p,u,e,e+.13,-.1,.02,ut,m.plain))}else r.bal?(s.wall(t,p,u,e,n-.5,-.9,Ut,m.plain),this.lat(t,p,u,e+.05,n-.55,-.85,1),s.quad(t.at(p,e+.02,0),t.at(u,e+.02,0),t.at(u,e+.02,-.9),t.at(p,e+.02,-.9),lt,m.plain,[0,1,0]),s.quad(t.at(u,n-.5,0),t.at(p,n-.5,0),t.at(p,n-.5,-.9),t.at(u,n-.5,-.9),Ut,m.plain,[0,-1,0]),this.lat(t,p,u,e+.05,e+.95,.02,3),s.box(t,p,u,e+.95,e+1.03,-.05,.09,lt,m.lacq),this.lat(t,p,u,n-.85,n-.48,0,2)):(s.box(t,p,u,e,e+.78,-.12,-.02,r.dado||yt,m.plain,{nb:1}),s.box(t,p,u,e+.78,e+.87,-.12,.05,lt,m.lacq,{nb:1}),this.lat(t,p,u,e+.87,n-.5,-.07,0));r.lan&&f%r.lan===0&&this.lantern(...t.xy((p+u)/2,.95),n-.1,.25)}for(let f=0;f<=c;f++){let[p,u]=t.xy(Math.min(o-.02,Math.max(.02,f*h)),0);this.post(p,u,e+(r.g?0:-.22),n-.1,.165)}}shop(t,e){let n=this.M,i=Gi(t.P),r=i[0]!==t.P[0],s=i.length,o=r?t.P.map((T,R)=>t.E[(s-2-R+s)%s]):t.E,l=t.H,c=l<8.5?2:l<12.5?3:l<20?4:5,h=4.3,d=c===2?3.3:3.45,f=t.R,p=f[3]<9.5&&t.f>.8,u=i.map((T,R)=>n.frame(T,i[(R+1)%s])),g=u.map((T,R)=>o[R]<h+1),v=u.reduce((T,R,I)=>g[I]&&R.L>(T<0?0:u[T].L)?I:T,-1),_=ce(f[0],f[1]);n.fl=.5;let M=0,y=dt(i,-.02),x=i;for(let T=0;T<c;T++){let R=M+(T?d:h),I=T===c-1,E=u.map((A,U)=>o[U]<R-1.2);if(n.y0=M,x.map((A,U)=>n.frame(A,x[(U+1)%s])).forEach((A,U)=>this.front(A,M,R,o[U],{ea:he(x,U)<-.01,eb:he(x,(U+1)%s)<-.01,g:T===0,bal:T===1&&c>2&&_<.62||T===2&&_>.62,lan:T===0?2:0,solid:.06,dado:_>.5?lt:yt})),!I){let A=T===c-2&&!p&&f[3]>9?dt(i,-1.1):x;this.eave(x,E,R-.22,T?1.15:1.55,T?.78:.95,T?.55:.7,dt(A,.04),{rows:this.near?3:1,sof:.2}),A!==x&&n.cap(x,R+.55,Ht,m.plain),x=A}M=R}n.y0=M-2;let b=u.map((T,R)=>o[R]<M-.8);if(p)this.xie([f[0],f[1],f[2],f[3],f[4]],M-.2,1.35,{lift:.95});else{let T=Math.min(3.1,f[3]*.5),R=dt(x,-T);this.eave(x,b,M-.2,1.35,2.5,.95,R,{cap:1}),n.cap(R,M+2.15,Ht,m.plain);let I=t.P.reduce((E,C)=>[E[0]+C[0]/s,E[1]+C[1]/s],[0,0]);if(x.forEach((E,C)=>{if(!b[C]){let A=n.frame(E,x[(C+1)%s]);n.wall(A,0,A.L,M-.3,M+2.3,0,yt,m.plain)}}),x.forEach((E,C)=>{if(!b[C])return;let A=n.frame(E,x[(C+1)%s]),U=A.L;if(U<17)return;let w=Math.max(1,Math.round(U/27));for(let L=0;L<w;L++){let P=U*(L+.5)/w,Y=Math.min(5.2,U/w*.24),[H,q]=A.xy(P,-2.7),G=Math.atan2(A.n[1],A.n[0]),et=[H,q,2.9,Y,G],N=Lt(et);n.y0=M,N.forEach((B,W)=>this.front(n.frame(B,N[(W+1)%4]),M-.3,M+2.9,0,{bay:2.6})),this.xie(et,M+2.75,1.15,{lift:.8,g:.55,pitch:.78})}}),l>12&&f[3]>12){let E=x.map((A,U)=>[he(x,U)>20&&b[U]&&b[(U+s-1)%s]?1:0,U]).filter(A=>A[0]).map(A=>A[1]),C=E.length>2?[E[_*E.length|0],E[(_*E.length|0)+2-(E.length<3)]]:E.slice(0,1);for(let A of new Set(C)){if(!x[A%s])continue;let w=dt(x,-4.6)[A%s],L=Lt([w[0],w[1],3.9,3.9,f[4]]),P=M-.3;for(let Y of[3.6,3.3])n.y0=P,L.forEach((H,q)=>this.front(n.frame(H,L[(q+1)%4]),P,P+Y,0,{bay:2.6,bal:0})),P+=Y,Y>3.5&&this.eave(L,[1,1,1,1],P-.2,1.2,.7,.7,dt(L,.04),{rows:2});this.tip(L,P-.2,1.35,3.3,1)}}}if(v>=0&&e>=0&&u[v].L>6){let T=u[v];this.plaque(T,T.L/2,h+(c>2?1.35:1),Math.min(3.2,T.L*.4),e)}}hall(t,e,n={}){let i=this.M,r=t.R.slice(),s=n.two,o=.42;r[2]*=Math.min(1,.5+t.f/2),r[3]*=Math.min(1,.5+t.f/2);let l=Math.min(4.6,3.5+r[3]*.12),c=Lt(r),h=n.col||lt,d=dt(c,.75);i.fl=.35,i.y0=0,d.forEach((g,v)=>{let _=i.frame(g,d[(v+1)%4]);i.wall(_,0,_.L,0,o,0,ut,m.ash),this.near&&v%2===0&&(i.box(_,_.L/2-1.3,_.L/2+1.3,0,o*.36,0,.7,ut,m.ash),i.box(_,_.L/2-1.3,_.L/2+1.3,o*.36,o*.7,0,.35,ut,m.ash))}),i.cap(d,o,ut,m.ash);let f=r[3]>2.9,p=f?Lt([r[0],r[1],r[2]-.1,r[3]-1.25,r[4]]):c,u=o;for(let g=0;g<(s?2:1);g++){let v=u+l;p.forEach((_,M)=>{let y=i.frame(_,p[(M+1)%4]),x=Math.max(1,Math.round(y.L/3));if(i.wall(y,0,y.L,u,v,-.04,Ut,m.plain),M%2)i.wall(y,0,y.L,u,v,0,n.wall||yt,m.plain),this.near&&y.L>3&&this.lat(y,y.L/2-.9,y.L/2+.9,u+1.2,u+2.7,.03,0);else for(let b=0;b<x;b++)this.lat(y,y.L*b/x+.05,y.L*(b+1)/x-.05,u,v-.1,0,1)}),c.forEach((_,M)=>{let y=i.frame(_,c[(M+1)%4]),x=Math.max(1,Math.round(y.L/3));if(M%2&&f){for(let b of[0,y.L])this.post(...y.xy(b,0),u,v,.15,h);i.box(y,0,y.L,v-.36,v,-.08,.08,h,m.lacq);return}if(i.box(y,0,y.L,v-.36,v,-.08,.08,h,m.lacq),this.near)for(let b=0;b<x;b++)this.lat(y,y.L*b/x+.15,y.L*(b+1)/x-.15,v-.78,v-.36,0,2);for(let b=0;b<=x;b++)this.post(...y.xy(y.L*b/x,0),u,v,.15,h);if(n.lan&&this.near)for(let b=0;b<x;b++)this.lantern(...y.xy(y.L*(b+.5)/x,.5),v-.1,.24)}),s&&!g&&this.eave(c,[1,1,1,1],v-.1,1.25,.8,.8,dt(c,.03),{rows:2,glow:n.glow}),u=v}if(this.xie(r,u-.1,1.45,{lift:Math.min(1.25,.7+r[3]*.1),pitch:.78,glow:n.glow}),e>=0){let g=i.frame(c[n.face||0],c[((n.face||0)+1)%4]),v=i.frame(c[2],c[3]),_=n.north?v:g;this.plaque(_,_.L/2,u-1.02,Math.min(2.6,_.L*.4),e)}}ting(t){let e=this.M,n=t.R,i=n[2]/n[3]<1.35,r=.34,s=3;e.fl=.35,e.y0=0;let o=i?n[2]>1.7&&ce(n[0],n[1])<.5?e.ngon(n[0],n[1],Math.min(n[2],n[3])*1.08,6,n[4]):Lt([n[0],n[1],Math.max(1.3,n[3]),Math.max(1.3,n[3]),n[4]]):Lt(n),l=dt(o,.5),c=o.length;l.forEach((h,d)=>{let f=e.frame(h,l[(d+1)%c]);e.wall(f,0,f.L,0,r,0,ut,m.ash)}),e.cap(l,r,ut,m.ash),o.forEach((h,d)=>{let f=e.frame(h,o[(d+1)%c]),p=Math.max(1,Math.round(f.L/3));e.box(f,0,f.L,r+s-.28,r+s,-.07,.07,lt,m.lacq);for(let u=0;u<p;u++)if(this.post(...f.xy(f.L*u/p,0),r,r+s,.12),this.near){let g=f.L*u/p+.12,v=f.L*(u+1)/p-.12;this.lat(f,g,v,r+s-.66,r+s-.28,0,2),d&&(e.box(f,g,v,r+.42,r+.48,-.2,.12,lt,m.lacq),this.lat(f,g,v,r+.46,r+.86,.14,3),e.box(f,g,v,r+.86,r+.92,.08,.2,lt,m.lacq),e.wall(f,g,v,r,r+.42,0,lt,m.lacq))}}),i?this.tip(o,r+s-.08,1.05,Math.max(1.9,n[3]*1.15),.95):this.xie(n,r+s-.08,1.05,{lift:.85,pitch:.8})}huxin(t,e){let n=this.M,i=[t.R[0],t.R[1],t.R[2]*.8,t.R[3]*.92,t.R[4]],r=i[4],s=.36,o=Lt(i),l=Math.cos(r),c=Math.sin(r);n.fl=.8,n.y0=0;let h=dt(o,1);h.forEach((u,g)=>{let v=n.frame(u,h[(g+1)%4]);if(n.wall(v,0,v.L,-.25,s,0,ut,m.ash),this.near)for(let _=0;_<=v.L/2.2;_++)n.lathe(...v.xy(_*2.2,-.25),-2.2,[[.16,0],[.16,2.1]],ut,m.plain,6)}),n.cap(h,s,ut,m.ash);let d=(u,g,v,_)=>u.forEach((M,y)=>{let x=n.frame(M,u[(y+1)%u.length]),b=Math.max(1,Math.round(x.L/2.5));n.wall(x,0,x.L,g,v,-.05,Ut,m.plain);for(let T=0;T<b;T++){let R=x.L*T/b+.1,I=x.L*(T+1)/b-.1;n.wall(x,R,I,g,g+.7,0,lt,m.lacq),this.lat(x,R,I,g+.7,v-.32,.02,0),this.post(...x.xy(x.L*T/b,0),g,v,.13,Ut),this.near&&_&&T%2===0&&this.lantern(...x.xy((R+I)/2,.85),v-.05,.24)}n.box(x,0,x.L,v-.32,v,-.05,.07,Ut,m.lacq)});d(o,s,s+3.4,1),this.eave(o,[1,1,1,1],s+3.3,1.35,.9,1,dt(o,-.5),{rows:3});let f=[i[0],i[1],i[2]-.55,i[3]-.55,r],p=Lt(f);n.y0=s+4,d(p,s+4,s+6.9,0),this.xie(f,s+6.8,1.3,{lift:1.2,pitch:.82});for(let u of[1,-1]){let g=i[0]+u*(t.R[2]-.4)*l,v=i[1]+u*(t.R[2]-.4)*c,_=n.ngon(g,v,2.25,6,r),M=dt(_,.8);M.forEach((y,x)=>{let b=n.frame(y,M[(x+1)%6]);n.wall(b,0,b.L,-.25,s,0,ut,m.ash)}),n.cap(M,s,ut,m.ash),n.y0=0,d(_,s,s+3.4,1),this.eave(_,_.map(()=>1),s+3.3,1.1,.7,.9,dt(_,.03),{rows:2,reach:1.6}),n.y0=s+3.9,d(_,s+3.9,s+6.4,0),this.tip(_,s+6.3,1.15,2.6,1.05)}for(let[u,g]of[[o,s+3.75]]){let v=n.frame(u[0],u[1]);this.plaque(v,v.L/2,g+.55,2.5,e);let _=n.frame(u[2],u[3]);this.plaque(_,_.L/2,g+.55,2.5,e)}}wall(t){let e=this.M;e.fl=.3,e.y0=0;for(let n of t.L){let i=0;for(let r=0;r<n.length-1;r++){let s=n[r],o=n[r+1],l=e.frame(s,o),c=Math.max(1,Math.ceil(l.L/(this.near?.9:4))),h=d=>2.75+.22*Math.sin((i+d)*.42)+.07*Math.sin((i+d)*1.26);for(let d=0;d<c;d++){let f=l.L*d/c,p=l.L*(d+1)/c,u=h(f),g=h(p);for(let v of[1,-1]){let _=go(l.N,v),M=[[f,u],[p,g]];v<0&&M.reverse();let[y,x]=M,b=(T,R,I)=>l.at(T[0],R,I*v);e.quad(b(y,0,.17),b(x,0,.17),b(x,.42,.17),b(y,.42,.17),ut,m.ash,_),e.quad(b(y,.42,.14),b(x,.42,.14),b(x,x[1],.14),b(y,y[1],.14),yt,m.plain,_),e.quad(b(y,y[1]-.02,.36),b(x,x[1]-.02,.36),b(x,x[1]+.3,.05),b(y,y[1]+.3,.05),Ht,m.tube,[_[0]*.7,.71,_[2]*.7]),e.quad(b(y,y[1]-.13,.36),b(x,x[1]-.13,.36),b(x,x[1]-.02,.36),b(y,y[1]-.02,.36),Qt,m.drip,_,[[0,0],[1,0],[1,1],[0,1]]),e.quad(b(x,x[1]-.13,.36),b(y,y[1]-.13,.36),b(y,y[1]-.13,.14),b(x,x[1]-.13,.14),yt,m.plain,[0,-1,0])}this.bar([[...l.xy(f,0),u+.28],[...l.xy(p,0),g+.28]],.13,.2,Ht),this.near&&c>4&&d%9===5&&this.lat(l,f,p,1.35,2.1,.15,0,d)}i+=l.L}}}gate(t,e){let n=this.M,[i,r,s]=t.R0,o=[i,r,3.1,1.25,s],l=Lt(o);n.fl=.6,n.y0=0,l.forEach((c,h)=>{let d=n.frame(c,l[(h+1)%4]);if(h%2){n.wall(d,0,d.L,0,4.1,0,yt,m.plain);return}n.wall(d,0,1.55,0,4.1,0,yt,m.plain),n.wall(d,d.L-1.55,d.L,0,4.1,0,yt,m.plain),n.wall(d,1.55,d.L-1.55,2.9,4.1,0,yt,m.plain),n.box(d,1.35,1.58,0,3.05,0,.07,ut,m.ash),n.box(d,d.L-1.58,d.L-1.35,0,3.05,0,.07,ut,m.ash),n.box(d,1.35,d.L-1.35,2.86,3.08,0,.07,ut,m.ash),this.plaque(d,d.L/2,3.3,1.5,e);for(let f of[.9,d.L-.9])this.lantern(...d.xy(f,.5),3.4,.26);n.quad(d.at(d.L-1.55,0,0),d.at(d.L-1.55,0,-2.5),d.at(d.L-1.55,2.9,-2.5),d.at(d.L-1.55,2.9,0),lt,m.lacq)}),n.cap(Lt([i,r,1.55,1.25,s]),2.9,Ut,m.plain),this.xie(o,4.05,.85,{lift:.75,pitch:.8})}temple(t,e){let n=t.R[3]>3.4||t.f>.7;if(t.f<.62||!n){let i=this.M,r=Gi(t.P);i.fl=.3,r.map((o,l)=>i.frame(o,r[(l+1)%r.length])).forEach(o=>i.wall(o,0,o.L,0,4.2,0,ki,m.plain)),this.eave(r,t.E.map(o=>o<3),4,.9,1.7,.5,dt(r,-Math.min(2.4,t.R[3]*.7)),{cap:1}),i.cap(dt(r,-Math.min(2.4,t.R[3]*.7)),5.6,Ht,m.plain);return}this.hall(t,e,{wall:ki,col:zi,lan:1,two:t.H>9||t.f*t.R[2]*t.R[3]>150})}};function Vi(a,t){let e=new $n(a),n=i=>Ae.findIndex(r=>r[0]===i);for(let i of t.B)a.fl=.5,e[i.k](i,i.n?n(i.n):i.k==="temple"&&i.R[2]*i.R[3]>60?n("\u57CE\u968D\u5E99"):-1)}var Ot=Math.PI,$e=(a,t=0,e=0)=>{let n=Math.sin(a*12.9898+t*78.233+e*37.719)*43758.5453;return n-Math.floor(n)},At=(a,t)=>a.map(e=>e*t),Qn=class{constructor(t){this.near=t,this.p=[],this.n=[],this.c=[],this.g=[],this.i=[],this.y0=0,this.fl=1}v(t,e,n,i,r=0,s=0,o=0,l=-1){return this.p.push(t[0],t[1],t[2]),this.n.push(e[0]*127,e[1]*127,e[2]*127,0),this.c.push(Math.sqrt(Math.min(1,n[0]))*255,Math.sqrt(Math.min(1,n[1]))*255,Math.sqrt(Math.min(1,n[2]))*255,i),this.g.push(r*255,s*255,o,l<0?255*this.fl*Math.exp(-Math.max(0,t[1]-this.y0)/4.6):l*255),this.p.length/3-1}quad(t,e,n,i,r,s,o,l,c,h){if(!o){let f=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],p=[i[0]-t[0],i[1]-t[1],i[2]-t[2]],u=[n[0]-t[0],n[1]-t[1],n[2]-t[2]];o=[f[1]*u[2]-f[2]*u[1],f[2]*u[0]-f[0]*u[2],f[0]*u[1]-f[1]*u[0]];let g=Math.hypot(...o);g<1e-6&&(o=[u[1]*p[2]-u[2]*p[1],u[2]*p[0]-u[0]*p[2],u[0]*p[1]-u[1]*p[0]],g=Math.hypot(...o)||1),o=o.map(v=>v/g)}let d=[t,e,n,i].map((f,p)=>this.v(f,o,r,s,l?l[p][0]:0,l?l[p][1]:0,c,h));this.i.push(d[0],d[1],d[2],d[0],d[2],d[3])}frame(t,e){let n=Math.hypot(e[0]-t[0],e[1]-t[1])||1e-6,i=[(e[0]-t[0])/n,(e[1]-t[1])/n],r=[i[1],-i[0]];return{a:t,b:e,L:n,u:i,n:r,N:[r[0],0,-r[1]],at:(s,o,l=0)=>[t[0]+i[0]*s+r[0]*l,o,-(t[1]+i[1]*s+r[1]*l)],xy:(s,o=0)=>[t[0]+i[0]*s+r[0]*o,t[1]+i[1]*s+r[1]*o]}}wall(t,e,n,i,r,s,o,l){n-e<.004||r-i<.004||this.quad(t.at(e,i,s),t.at(n,i,s),t.at(n,r,s),t.at(e,r,s),o,l,t.N)}box(t,e,n,i,r,s,o,l,c,h={}){let d=t.at,f=[t.u[0],0,-t.u[1]],p=At(f,-1);this.wall(t,e,n,i,r,o,l,c),h.ns||(this.quad(d(e,i,s),d(e,i,o),d(e,r,o),d(e,r,s),l,c,p),this.quad(d(n,i,o),d(n,i,s),d(n,r,s),d(n,r,o),l,c,f)),h.nt||this.quad(d(e,r,o),d(n,r,o),d(n,r,s),d(e,r,s),l,c,[0,1,0]),h.nb||this.quad(d(e,i,s),d(n,i,s),d(n,i,o),d(e,i,o),l,c,[0,-1,0]),h.bk&&this.quad(d(n,i,s),d(e,i,s),d(e,r,s),d(n,r,s),l,c,At(t.N,-1))}lathe(t,e,n,i,r,s,o=16,l=0,c=2*Ot,h=0){let d=[];for(let f=0;f<i.length;f++){let p=i[Math.max(0,f-1)],u=i[Math.min(i.length-1,f+1)],g=u[0]-p[0],v=u[1]-p[1],_=Math.hypot(g,v)||1,M=[];for(let y=0;y<=o;y++){let x=l+(c-l)*y/o,b=Math.cos(x),T=Math.sin(x);M.push(this.v([t+b*i[f][0],n+i[f][1],-(e+T*i[f][0])],[b*v/_,-g/_,-T*v/_],typeof r=="function"?r(y,f):r,s))}d.push(M)}for(let f=0;f<i.length-1;f++)for(let p=0;p<o;p++)this.i.push(d[f][p],d[f][p+1],d[f+1][p+1],d[f][p],d[f+1][p+1],d[f+1][p])}column(t,e,n,i,r,s,o,l,c="ion"){let[h,d]=t.xy(e,n),f=r-i,p=this.near?12:6;if(!this.near)return this.lathe(h,d,i,[[s,0],[s*.86,f]],o,l,p);this.box(t,e-s*1.35,e+s*1.35,i,i+s*.5,n-s*1.35,n+s*1.35,o,l);let u=c==="dor"?s*.8:s*1.5;if(this.lathe(h,d,i+s*.5,[[s*1.28,0],[s*1.3,s*.2],[s*1.05,s*.36],[s,s*.5],[s*.98,f*.35],[s*.85,f-u-s*.5],[s*.98,f-u-s*.46],...c==="cor"?[[s*.86,f-u-s*.36],[s*1.02,f-s*1.1],[s*1.32,f-s*.7]]:c==="dor"?[[s*.9,f-u-s*.1],[s*1.25,f-s*.72]]:[[s*.95,f-u],[s*1.1,f-s*.9]]],o,l,p),c==="ion")for(let g of[-1,1])this.box(t,e+g*s*1.02-s*.34,e+g*s*1.02+s*.34,r-s*1.05,r-s*.36,n-s*.95,n+s*1.1,o,l);this.box(t,e-s*1.3,e+s*1.3,r-s*.36,r,n-s*1.3,n+s*1.3,o,l)}cell(t,e,n,i,r,s,o,l,c,h){let d=n-e,f=r-i;if(!o||o.none||d<.9)return this.wall(t,e,n,i,r,s,l,c);let p=o.n||1,u=Math.min(o.w,(d-.3*p)/p),g=o.gap??.32,v=u*p+g*(p-1),_=(e+n-v)/2,M=i+(o.s??.9),y=Math.min(o.h,f-(o.s??.9)-.12),x=o.d??.3,b=h.trim,T=h.tk??m.plain,R=I=>_+I*(u+g);if(!this.near){this.wall(t,e,n,i,r,s,l,c);for(let I=0;I<p;I++){let E=R(I),C=E+u;this.quad(t.at(E,M,s+.03),t.at(C,M,s+.03),t.at(C,M+y,s+.03),t.at(E,M+y,s+.03),h.gc||[.03,.034,.036],m.glass,t.N,[[0,0],[1,0],[1,1],[0,1]],o.g||0,$e(E+t.a[0],i+t.a[1]))}return}this.wall(t,e,n,i,M,s,l,c),this.wall(t,e,n,M+y,r,s,l,c),this.wall(t,e,_,M,M+y,s,l,c),this.wall(t,_+v,n,M,M+y,s,l,c);for(let I=1;I<p;I++)this.wall(t,R(I)-g,R(I),M,M+y,s,o.pc||l,c);for(let I=0;I<p;I++){let E=R(I),C=E+u,A=(E+C)/2,U=u/2,w=M+y,L=$e(E+t.a[0],i+t.a[1]),P=At(l,.9),Y=h.gc||[.03,.034,.036],H=[t.u[0],0,-t.u[1]];if(o.arch){let q=o.arch===2?.42:1,G=w-U*q,et=8,N=B=>{let W=Ot-Ot*B/et;return[A+Math.cos(W)*U,G+Math.sin(W)*U*q]};for(let B=0;B<et;B++){let[W,V]=N(B),[$,ct]=N(B+1);this.quad(t.at(W,V,s),t.at($,ct,s),t.at($,w,s),t.at(W,w,s),l,c,t.N);let Ft=[-(W+$)/2+A,-(V+ct)/2+G],de=Math.hypot(...Ft)||1;if(this.quad(t.at(W,V,s-x),t.at($,ct,s-x),t.at($,ct,s),t.at(W,V,s),P,m.plain,[H[0]*Ft[0]/de,Ft[1]/de,H[2]*Ft[0]/de]),this.quad(t.at(W,G,s-x),t.at($,G,s-x),t.at($,ct,s-x),t.at(W,V,s-x),Y,m.glass,t.N,[[(W-E)/u,(G-M)/y],[($-E)/u,(G-M)/y],[($-E)/u,(ct-M)/y],[(W-E)/u,(V-M)/y]],o.g??2,L),o.sur!==0){let Tt=(Hi,Wi)=>[A+(Hi-A)*(1+.2/U),G+(Wi-G)*(1+.2/(U*q))],[Bt,Qe]=Tt(W,V),[je,tn]=Tt($,ct);this.quad(t.at(W,V,s+.07),t.at($,ct,s+.07),t.at(je,tn,s+.07),t.at(Bt,Qe,s+.07),b,T,t.N),this.quad(t.at(Bt,Qe,s+.07),t.at(je,tn,s+.07),t.at(je,tn,s),t.at(Bt,Qe,s),b,T)}}this.quad(t.at(E,M,s-x),t.at(C,M,s-x),t.at(C,G,s-x),t.at(E,G,s-x),Y,m.glass,t.N,[[0,0],[1,0],[1,(G-M)/y],[0,(G-M)/y]],o.g??2,L),this.quad(t.at(E,M,s),t.at(E,M,s-x),t.at(E,G,s-x),t.at(E,G,s),P,m.plain,H),this.quad(t.at(C,M,s-x),t.at(C,M,s),t.at(C,G,s),t.at(C,G,s-x),P,m.plain,At(H,-1)),o.key!==0&&this.box(t,A-.14,A+.14,w-.08,w+.34,s,s+.16,b,T)}else this.quad(t.at(E,M,s-x),t.at(C,M,s-x),t.at(C,w,s-x),t.at(E,w,s-x),Y,m.glass,t.N,[[0,0],[1,0],[1,1],[0,1]],o.g||0,L),this.quad(t.at(E,M,s),t.at(E,M,s-x),t.at(E,w,s-x),t.at(E,w,s),P,m.plain,H),this.quad(t.at(C,M,s-x),t.at(C,M,s),t.at(C,w,s),t.at(C,w,s-x),P,m.plain,At(H,-1)),this.quad(t.at(E,w,s-x),t.at(C,w,s-x),t.at(C,w,s),t.at(E,w,s),P,m.plain,[0,-1,0]);if((o.s??.9)>.2&&(this.quad(t.at(E,M,s),t.at(C,M,s),t.at(C,M,s-x),t.at(E,M,s-x),b,T,[0,1,0]),this.box(t,E-.14,C+.14,M-.16,M,s,s+.13,b,T)),o.sur&&!o.arch){let q=o.sur;this.box(t,E-q,E,M,w+q,s,s+.07,b,T,{nb:1}),this.box(t,C,C+q,M,w+q,s,s+.07,b,T,{nb:1}),this.box(t,E,C,w,w+q,s,s+.07,b,T,{ns:1})}if(o.ped){let G=w+(o.sur||0)+.12;if(this.box(t,E-.22-.1,C+.22+.1,G,G+.14,s,s+.3,b,T),o.ped<3){let et=o.ped===1?.48:.4,N=o.ped===1?2:6,B=V=>E-.22+(u+2*.22)*V/N,W=V=>G+.14+(o.ped===1?V===1?et:0:Math.sin(Ot*V/N)*et);for(let V=0;V<N;V++)this.quad(t.at(B(V),G+.14,s+.22),t.at(B(V+1),G+.14,s+.22),t.at(B(V+1),W(V+1),s+.22),t.at(B(V),W(V),s+.22),b,T,t.N),this.quad(t.at(B(V),W(V),s+.28),t.at(B(V+1),W(V+1),s+.28),t.at(B(V+1),W(V+1),s),t.at(B(V),W(V),s),b,T)}}}if(o.bal&&(o.bal===1||$e(e+t.a[0],i,3)<o.bal)){let I=_-.35,E=_+v+.35,C=o.bd??.85,A=i+.02,U=o.bc||b,w=o.bk??T;if(this.box(t,I,E,A-.18,A,s,s+C,b,T),o.bs){this.box(t,I,E,A,A+.92,s+C-.12,s+C,U,w,{bk:1});for(let L of[I,E-.12])this.box(t,L,L+.12,A,A+.92,s,s+C-.12,U,w)}else{this.box(t,I,E,A+.84,A+.92,s+C-.08,s+C,[.03,.03,.03],m.metal,{bk:1});for(let L of[I,E-.05])this.box(t,L,L+.05,A+.84,A+.92,s,s+C,[.03,.03,.03],m.metal);for(let L=I;L<E;L+=.16)this.box(t,L,L+.025,A,A+.84,s+C-.05,s+C-.025,[.03,.03,.03],m.metal,{nt:1,nb:1})}for(let L of[I+.15,E-.33])this.box(t,L,L+.18,A-.55,A-.18,s,s+C*.6,b,T)}}cornice(t,e,n,i,r,s,o,l=1){let c=l?n:0;if(!this.near)return this.box(t,-c,t.L+c,e-i,e,r,r+n,s,o);if(this.box(t,-c*.4,t.L+c*.4,e-i,e-i*.66,r,r+n*.4,s,o),this.box(t,-c*.75,t.L+c*.75,e-i*.66,e-i*.34,r,r+n*.75,s,o),this.box(t,-c,t.L+c,e-i*.34,e,r,r+n,s,o),n>.7&&t.L>2){let h=Math.floor(t.L/1.15);for(let d=0;d<h;d++){let f=t.L*(d+.5)/h;this.box(t,f-.13,f+.13,e-i*.66-.26,e-i*.66,r,r+n*.66,s,o,{nt:1})}}}balustrade(t,e,n,i,r,s){this.box(t,0,t.L,e,e+.18,i-.34,i,r,s,{bk:1}),this.box(t,0,t.L,e+n-.16,e+n,i-.36,i+.03,r,s,{bk:1});let o=Math.max(1,Math.round(t.L/3.4));for(let l=0;l<=o;l++){let c=Math.min(t.L-.3,Math.max(.3,t.L*l/o));this.box(t,c-.3,c+.3,e+.18,e+n-.16,i-.36,i+.02,r,s,{bk:1,nt:1,nb:1})}if(this.near)for(let l=.8;l<t.L-.7;l+=.55){let[c,h]=t.xy(l,i-.17);this.lathe(c,h,e+.18,[[.07,0],[.12,(n-.34)*.3],[.05,(n-.34)*.72],[.08,n-.34]],r,s,4)}else this.wall(t,0,t.L,e+.18,e+n-.16,i-.2,At(r,.6),s)}cap(t,e,n,i){let r=be.triangulateShape(t.map(l=>new St(l[0],l[1])),[]),s=t.map(l=>this.v([l[0],e,-l[1]],[0,1,0],n,i)),o=this.fl;for(let[l,c,h]of r)this.i.push(s[l],s[c],s[h]);this.fl=o}block(t,e,n=0,i=null){let r=t.length,s=e.fl,o=s.reduce((u,g)=>u+g,0),l=t.map((u,g)=>this.frame(u,t[(g+1)%r])),c=e.front||[],h=u=>c.some(g=>u.n[0]*g[0]+u.n[1]*g[1]>.72),d=Math.max(0,...l.filter(h).map(u=>u.L)),f=[n];s.forEach(u=>f.push(f[f.length-1]+u));let p=n+o;return l.forEach((u,g)=>{let v=i?i[g]:0,_=h(u)&&u.L>d*.3,M=Math.max(1,Math.round(u.L/(e.bay||3.5))),y=e.odd&&_&&M%2===0?M+1:M,x=u.L/y,b=u.L<(e.min??1.9),T=v>p-1||u.L<.9,R=_&&e.mid?e.mid:null,I=_&&e.pav&&y>e.pav.n*2+1?e.pav:null,E=w=>I&&(w<I.n||w>=y-I.n)?I.d:R&&Math.abs(w+.5-y/2)<R.n/2?R.d:0;for(let w=0;w<s.length;w++){let L=f[w],P=f[w+1],Y=e.mats?.[w]||e.mat,H=Y[0],q=Y[1],G=_&&e.frows?.[w]||e.rows?.[w]||e.row,et=P<=v+.5;if(this.y0=e.flood?f[Math.max(0,...e.flood.filter(N=>N<=w))]:n,T||et){this.wall(u,0,u.L,L,P,0,H,q);continue}for(let N=0;N<y;N++){let B=E(N),W=typeof G=="function"?G(N,y,u):G;if(this.cell(u,N*x,(N+1)*x,L,P,B,b?null:W,H,q,e),N&&E(N-1)!==B){let V=E(N-1),$=Math.min(B,V),ct=Math.max(B,V),Ft=[u.u[0],0,-u.u[1]];V>B?this.quad(u.at(N*x,L,ct),u.at(N*x,L,$),u.at(N*x,P,$),u.at(N*x,P,ct),H,q,Ft):this.quad(u.at(N*x,L,$),u.at(N*x,L,ct),u.at(N*x,P,ct),u.at(N*x,P,$),H,q,At(Ft,-1))}if(B&&(N===0||N===y-1)){let V=[u.u[0],0,-u.u[1]],$=N?u.L:0;N?this.quad(u.at($,L,B),u.at($,L,0),u.at($,P,0),u.at($,P,B),H,q,V):this.quad(u.at($,L,0),u.at($,L,B),u.at($,P,B),u.at($,P,0),H,q,At(V,-1))}}}if(T){e.par!=="none"&&this.box(u,0,u.L,p,p+(e.ph??1),-.35,0,e.mat[0],e.mat[1],{bk:1});return}let C=e.trim,A=e.tk??m.plain,U=w=>w>v+.5;for(let[w,L,P]of e.corn||[])if(U(f[w+1])){if(this.y0=f[w+1]-2,this.cornice(u,f[w+1],L,P??L*.9,0,C,A),I)for(let[Y,H]of[[0,I.n*x],[u.L-I.n*x,u.L]])this.box(u,Y-.1,H+.1,f[w+1]-(P??L*.9),f[w+1],0,I.d+L,C,A);R&&this.box(u,u.L/2-R.n*x/2-.1,u.L/2+R.n*x/2+.1,f[w+1]-(P??L*.9),f[w+1],0,R.d+L,C,A)}for(let w of e.pil?[].concat(e.pil):[])if(!(w.fr&&!_||b||!U(f[w.f1+1])))for(let L=0;L<=y;L+=w.every||1){let P=Math.min(u.L-w.w/2,Math.max(w.w/2,L*x)),Y=Math.max(E(Math.min(y-1,L)),E(Math.max(0,L-1)));this.y0=f[w.f0],this.box(u,P-w.w/2,P+w.w/2,f[w.f0],f[w.f1+1]-(w.cut||0),Y,Y+w.d,w.c||C,w.k??A,{nb:1,nt:!w.cap}),w.cap&&this.near&&(this.box(u,P-w.w*.62,P+w.w*.62,f[w.f1+1]-(w.cut||0)-.55,f[w.f1+1]-(w.cut||0),Y,Y+w.d+.12,w.c||C,w.k??A),this.box(u,P-w.w*.62,P+w.w*.62,f[w.f0],f[w.f0]+.4,Y,Y+w.d+.12,w.c||C,w.k??A))}for(let w of e.col?[].concat(e.col):[]){if(!_&&!w.all||b||!U(f[w.f1+1])||u.L<7)continue;let L=w.n?Math.min(y,w.n):y,P=(y-L)/2,Y=R?R.d:0,H=w.r,q=H*1.45+.05,G=f[w.f0]+(w.b||0),et=f[w.f1+1]-(w.ent??.9);this.y0=G;for(let W=0;W<=L;W++){let V=Math.min(u.L-H*1.3,Math.max(H*1.3,(P+W)*x));if(!(w.skip&&w.skip(W,L)))for(let $ of w.two&&W>0&&W<L?[-H*1.25,H*1.25]:[0])this.column(u,V+$,Y+q,G,et,H,w.c||C,A,w.t)}let N=Math.max(0,P*x-H*1.6),B=Math.min(u.L,(P+L)*x+H*1.6);this.box(u,N,B,et,f[w.f1+1],Y,Y+q+H*1.25,w.c||C,A),(w.f0>0||w.b)&&this.box(u,N,B,G-.5,G,Y,Y+q+H*1.5,C,A),w.ped&&this.pediment(u,N,B,f[w.f1+1],w.ped,Y+q+H*1.25,C,A)}if(e.quoin&&!b&&this.near&&u.L>4)for(let w=n;w<p-.6;w+=.62)for(let L of[0,u.L]){let P=Math.round((w-n)/.62)%2?.45:.7;w>v&&this.box(u,L?u.L-P:0,L?u.L:P,w+.03,w+.59,0,.07,C,A)}if(this.y0=p-1,e.par==="bal")this.balustrade(u,p,e.ph??1.1,0,C,A);else if(e.par!=="none"&&!e.roof){let w=e.ph??1;this.box(u,0,u.L,p,p+w,-.35,0,e.mat[0],e.mat[1],{bk:1,nb:1}),this.box(u,-.06,u.L+.06,p+w,p+w+.14,-.42,.08,C,A,{bk:1})}}),this.y0=n-30,e.roof?this.roof(t,e,p,l,h):e.lid!==0&&this.cap(t,p+.02,e.lidc||[.2,.195,.185],m.plain),this.y0=p,p}inset(t,e){let n=t.length,i=t.reduce((r,s,o)=>r+s[0]*t[(o+1)%n][1]-s[1]*t[(o+1)%n][0],0);return t.map((r,s)=>{let o=t[(s+n-1)%n],l=t[(s+1)%n],c=Math.hypot(r[0]-o[0],r[1]-o[1])||1,h=Math.hypot(l[0]-r[0],l[1]-r[1])||1,d=[-(r[1]-o[1])/c,(r[0]-o[0])/c],f=[-(l[1]-r[1])/h,(l[0]-r[0])/h],p=[d[0]+f[0],d[1]+f[1]],u=1+d[0]*f[0]+d[1]*f[1],g=Math.min(1.8,1/Math.max(.35,u));return[r[0]+p[0]*e*g*Math.sign(i),r[1]+p[1]*e*g*Math.sign(i)]})}roof(t,e,n,i,r){let s=e.roof,o=s.ov||0,l=o?this.inset(t,-o):t,c=this.inset(t,s.d),h=t.length;o&&this.cap(l,n-.02,At(e.trim,.6),m.plain);for(let d=0;d<h;d++){let f=(d+1)%h,p=l[d],u=l[f],g=c[f],v=c[d];if(this.quad([p[0],n,-p[1]],[u[0],n,-u[1]],[g[0],n+s.h,-g[1]],[v[0],n+s.h,-v[1]],s.c,s.k??m.slate),this.near&&s.rim!==0){let _=this.frame(v,g);_.L>.5&&this.box(_,0,_.L,n+s.h-.05,n+s.h+.22,-.2,.12,s.rc||e.trim,m.metal,{bk:1})}}this.cap(c,n+s.h,At(s.c,.8),s.k2??m.plain),s.dorm&&i.forEach(d=>{if(d.L<6)return;let f=Math.max(1,Math.round(d.L/(s.dorm.every||4.5)));for(let p=0;p<f;p++){let u=d.L*(p+.5)/f,g=s.dorm.w||1.5,v=s.dorm.h||2.1,_=-s.d*.28,M=n+s.h*.14;this.box(d,u-g/2,u+g/2,M,M+v,-s.d-.3,_,e.trim,m.plain,{nb:1}),this.quad(d.at(u-g*.3,M+.25,_+.03),d.at(u+g*.3,M+.25,_+.03),d.at(u+g*.3,M+v-.35,_+.03),d.at(u-g*.3,M+v-.35,_+.03),[.03,.034,.036],m.glass,d.N,[[0,0],[1,0],[1,1],[0,1]],0,$e(u,M)),this.gable(d,u,M+v,g+.3,s.dorm.g||.8,-s.d-.3,_+.15,e.trim,s.c,s.k??m.slate)}})}gable(t,e,n,i,r,s,o,l,c,h){let d=t.at(e-i/2,n,o),f=t.at(e+i/2,n,o),p=t.at(e,n+r,o),u=t.at(e-i/2,n,s),g=t.at(e+i/2,n,s),v=t.at(e,n+r,s);this.quad(d,f,p,p,l,m.plain,t.N),this.quad(f,g,v,p,c,h),this.quad(u,d,p,v,c,h)}pediment(t,e,n,i,r,s,o,l){let c=(e+n)/2;this.quad(t.at(e,i,s-.3),t.at(n,i,s-.3),t.at(c,i+r,s-.3),t.at(c,i+r,s-.3),At(o,.85),l,t.N);for(let[h,d,f,p]of[[e-.3,c,i,i+r+.1],[c,n+.3,i+r+.1,i]])this.quad(t.at(h,f,s+.25),t.at(d,p,s+.25),t.at(d,p+.42,s+.25),t.at(h,f+.42,s+.25),o,l,t.N),this.quad(t.at(h,f+.42,s+.25),t.at(d,p+.42,s+.25),t.at(d,p+.42,-.4),t.at(h,f+.42,-.4),o,l),this.quad(t.at(h,f,s-.3),t.at(d,p,s-.3),t.at(d,p,s+.25),t.at(h,f,s+.25),o,l);this.quad(t.at(n,i,-.4),t.at(e,i,-.4),t.at(c,i+r,-.4),t.at(c,i+r,-.4),o,l,At(t.N,-1))}square(t,e,n,i,r){let s=Math.cos(r),o=Math.sin(r);return[[-n/2,-i/2],[n/2,-i/2],[n/2,i/2],[-n/2,i/2]].map(([l,c])=>[t+l*s-c*o,e+l*o+c*s])}ngon(t,e,n,i,r=0){return[...Array(i)].map((s,o)=>{let l=r+(o+.5)*2*Ot/i;return[t+Math.cos(l)*n,e+Math.sin(l)*n]})}dome(t,e,n,i,r,s,o,l={}){let c=this.near?l.n||24:10,h=this.near?9:4,d=[];l.drum&&d.push([i,0],[i,l.drum]);for(let p=0;p<=h;p++){let u=p/h*Ot/2;d.push([Math.max(.02,i*(l.p?Math.cos(u)**l.p:Math.cos(u))),(l.drum||0)+Math.sin(u)*r])}if(this.lathe(t,e,n,d,s,o,c),l.rib&&this.near)for(let p=0;p<l.rib;p++){let u=p*2*Ot/l.rib;for(let g=0;g<h;g++){let[v,_]=d[d.length-1-h+g],[M,y]=d[d.length-h+g],x=.1,b=Math.cos(u),T=Math.sin(u),R=(I,E,C)=>[t+b*(I+.12)-T*C,n+E,-(e+T*(I+.12)+b*C)];this.quad(R(v,_,-x),R(v,_,x),R(M,y,x),R(M,y,-x),l.rc||At(s,1.3),o)}}let f=n+(l.drum||0)+r;return l.fin&&this.lathe(t,e,f-.1,[[i*.16,0],[i*.16,l.fin*.22],[i*.22,l.fin*.26],[i*.05,l.fin*.36],[.05,l.fin],[0,l.fin]],l.fc||s,o,8),f+(l.fin||0)}tower(t,e,n,i,r,s){for(let[o,l,c,h={}]of r){let d=h.c||s.mat[0],f=h.k??s.mat[1],p=s.trim,u=s.tk??m.plain;if(this.y0=n,o==="sq"||o==="oct"||o==="cyl"){let g=o==="sq"?this.square(t,e,l,h.d||l,i):this.ngon(t,e,l/2,o==="oct"?8:16,i),v=h.fl||[c];if(this.block(g,{fl:v,mat:[d,f],bay:h.bay||(o==="sq"?l/(h.n||1):l),row:h.win||{none:1},trim:p,tk:u,gc:s.gc,par:"none",corn:h.corn===0?[]:[[v.length-1,h.corn||.35,h.ct||.4]],min:.6,lidc:p},n),h.cols){let _=g.length,M=o==="sq"?[0,1,2,3]:g.map((y,x)=>x);for(let y of M){let x=this.frame(g[y],g[(y+1)%_]),b=h.cols.n||1;for(let T=0;T<(o==="sq"?b+1:1);T++)this.column(x,o==="sq"?h.cols.r+(x.L-2*h.cols.r)*T/b:0,h.cols.o??h.cols.r,n+.2,n+c-.4,h.cols.r,p,u,h.cols.t||"ion")}}if(h.clock)for(let _=0;_<4;_++){let M=this.frame(g[_],g[(_+1)%4]),y=h.clock,x=M.L/2,b=n+c*(h.cy||.55),T=.14;this.fl=0,this.quad(M.at(x-y,b-y,T),M.at(x+y,b-y,T),M.at(x+y,b+y,T),M.at(x-y,b+y,T),[1,1,1],m.sign,M.N,[[0,0],[1,0],[1,1],[0,1]],0,1),this.fl=1;let R=24;for(let I=0;I<R;I++){let E=I/R*2*Ot,C=(I+1)/R*2*Ot,A=(U,w)=>M.at(x+Math.cos(U)*w,b+Math.sin(U)*w,T+.1);this.quad(A(E,y*.97),A(E,y*1.14),A(C,y*1.14),A(C,y*.97),p,u,M.N)}}n+=c}else if(o==="pyr"){let g=h.round?this.ngon(t,e,l/2,8,i):this.square(t,e,l,h.d||l,i),v=h.t||0,_=h.round?this.ngon(t,e,Math.max(.02,v/2),8,i):this.square(t,e,Math.max(.02,v),Math.max(.02,h.d?v*h.d/l:v),i),M=g.length,y=h.bow?5:1;for(let x=0;x<M;x++)for(let b=0;b<y;b++){let T=A=>{let U=h.bow?1-A-h.bow*Math.sin(A*Ot)*(1-A):1-A;return[0,1].map(w=>{let L=g[(x+w)%M],P=_[(x+w)%M];return[P[0]+(L[0]-P[0])*U,n+c*A,-(P[1]+(L[1]-P[1])*U)]})},[R,I]=T(b/y),[E,C]=T((b+1)/y);this.quad(R,I,C,E,d,f)}v>.3&&this.cap(_,n+c,p,u),n+=c}else if(o==="dome")n=this.dome(t,e,n,l/2,c,d,f,h);else if(o==="pole"){if(this.lathe(t,e,n,[[l/2,0],[l/5,c]],d,f,6),h.flag){let g=n+c-1.6;this.quad([t,g,-e],[t+2.1,g-.15,-e-.3],[t+2.1,g+1.2,-e-.3],[t,g+1.4,-e],[.55,.012,.012],m.plain),this.quad([t+2.1,g-.15,-e-.3],[t,g,-e],[t,g+1.4,-e],[t+2.1,g+1.2,-e-.3],[.55,.012,.012],m.plain)}n+=c}}return n}sign(t,e,n,i,r,s,o=0){let l=i*Ae[s][2];if(this.fl=0,this.quad(t.at(e-l/2,n,r),t.at(e+l/2,n,r),t.at(e+l/2,n+i,r),t.at(e-l/2,n+i,r),[1,1,1],m.sign,t.N,[[0,0],[1,0],[1,1],[0,1]],s+1,1),this.fl=1,o)for(let c of[-.35,0,.35])this.box(t,e+l*c-.05,e+l*c+.05,n-.8,n+i*.8,r-.5,r-.4,[.1,.1,.1],m.metal,{bk:1})}arrays(){return this.i.length?{p:new Float32Array(this.p),n:new Int8Array(this.n),c:new Uint8Array(this.c),g:new Uint8Array(this.g),i:new Uint32Array(this.i)}:null}},jn={corner(a,t,e=0){let n=a.reduce((s,o)=>o[0]*t[0]+o[1]*t[1]>s[0]*t[0]+s[1]*t[1]?o:s),i=jn.mid(a),r=Math.hypot(i[0]-n[0],i[1]-n[1])||1;return[n[0]+(i[0]-n[0])/r*e,n[1]+(i[1]-n[1])/r*e]},mid:a=>{let t=0,e=0,n=0;return a.forEach((i,r)=>{let s=a[(r+1)%a.length],o=i[0]*s[1]-s[0]*i[1];t+=o,e+=(i[0]+s[0])*o,n+=(i[1]+s[1])*o}),[e/3/t,n/3/t]},side(a,t,e){let n=null;return t.forEach((i,r)=>{let s=a.frame(i,t[(r+1)%t.length]);s.n[0]*e[0]+s.n[1]*e[1]>.6&&(!n||s.L>n.L)&&(n=s)}),n||a.frame(t[0],t[1])},scale(a,t,e=t){let n=jn.mid(a);return a.map(i=>[n[0]+(i[0]-n[0])*e,n[1]+(i[1]-n[1])*t])},bow(a,t,e,n=9){let i=a.length,r=a.map((_,M)=>{let y=a[(M+1)%i],x=Math.hypot(y[0]-_[0],y[1]-_[1])||1;return(y[1]-_[1])/x*t[0]-(y[0]-_[0])/x*t[1]>.55}),s=r.findIndex((_,M)=>_&&!r[(M+i-1)%i]);if(s<0)return a;let o=s;for(;r[o%i];)o++;let l=a[s],c=a[o%i],h=a[(s+i-1)%i],d=a[(o+1)%i],f=(_,M)=>{let y=Math.hypot(M[0]-_[0],M[1]-_[1]),x=Math.min(.9,e/y);return[_[0]+(M[0]-_[0])*x,_[1]+(M[1]-_[1])*x]},p=f(l,h),u=f(c,d),g=[];for(let _=0;_<=n;_++){let M=_/n,y=[(1-M)**3,3*M*(1-M)**2,3*M*M*(1-M),M**3];g.push([0,1].map(x=>p[x]*y[0]+l[x]*y[1]+c[x]*y[2]+u[x]*y[3]))}let v=[];for(let _=o%i;_!==s;_=(_+1)%i)v.push(a[_]);return[...g,...v.slice(1)]}};self.onmessage=a=>{let{k:t,d:e,near:n}=a.data,i=new Qn(n),r=null;try{e.B?Vi(i,e):Bi[t](i,e.P,e,jn),r=i.arrays()}catch(s){console.warn("heritage",t,s)}self.postMessage({k:t,near:n,r},r?[r.p.buffer,r.n.buffer,r.c.buffer,r.g.buffer,r.i.buffer]:[])};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
