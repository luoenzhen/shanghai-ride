(()=>{var ei=1;var ni=3;var Ze=0,Je=1,$e=2,Ke=3,Qe=4,je=5,tn=6,en=7,ii=0,si=1,ri=2;var vn=1,yn=2,Sn=3,Mn=4,bn=5,wn=6,An=7;var Tn=300;var ai=302;var nn=1e3,Qt=1001,sn=1002;var oi=1006;var li=1008;var ci=1009;var hi=1023;var ee=2300,_e=2301,me=2302,rn=2303,an=2400,on=2401,ln=2402;var En="",Mt="srgb",cn="srgb-linear",hn="linear",ge="srgb";var jt=2e3,un=2001;var Ti={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ti.Float16Array=Float16Array);function Ei(a){return ArrayBuffer.isView(a)&&!(a instanceof DataView)}function dn(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}var Bn={},xe=null;function ui(a){let t=a[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=a[1];e&&e.isStackTrace?a[0]+=" "+e.getLocation():a[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return a}function ht(...a){a=ui(a);let t="THREE."+a.shift();if(xe)xe("warn",t,...a);else{let e=a[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...a)}}function rt(...a){a=ui(a);let t="THREE."+a.shift();if(xe)xe("error",t,...a);else{let e=a[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...a)}}function Dt(...a){let t=a.join(" ");t in Bn||(Bn[t]=!0,ht(...a))}var Ri={[Ze]:Ze,[$e]:tn,[Qe]:Qe,[Ke]:je,[Je]:Je,[tn]:$e,[en]:en,[je]:Ke},ne=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,s=i.length;r<s;r++)i[r].call(this,t);t.target=null}}},lt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ka=Math.PI/180,Ci=180/Math.PI;function Rn(){let a=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(lt[a&255]+lt[a>>8&255]+lt[a>>16&255]+lt[a>>24&255]+"-"+lt[t&255]+lt[t>>8&255]+"-"+lt[t>>16&15|64]+lt[t>>24&255]+"-"+lt[e&63|128]+lt[e>>8&255]+"-"+lt[e>>16&255]+lt[e>>24&255]+lt[n&255]+lt[n>>8&255]+lt[n>>16&255]+lt[n>>24&255]).toLowerCase()}function q(a,t,e){return Math.max(t,Math.min(e,a))}function Ii(a,t){return(a%t+t)%t}function ze(a,t,e){return(1-e)*a+e*t}var _t=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=q(this.x,t.x,e.x),this.y=q(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=q(this.x,t,e),this.y=q(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(q(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(q(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,s=this.y-t.y;return this.x=r*n-s*i+t.x,this.y=r*i+s*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pt=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,s,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],p=r[s+0],f=r[s+1],d=r[s+2],g=r[s+3];if(u!==g||l!==p||c!==f||h!==d){let v=l*p+c*f+h*d+u*g;v<0&&(p=-p,f=-f,d=-d,g=-g,v=-v);let x=1-o;if(v<.9995){let S=Math.acos(v),M=Math.sin(S);x=Math.sin(x*S)/M,o=Math.sin(o*S)/M,l=l*x+p*o,c=c*x+f*o,h=h*x+d*o,u=u*x+g*o}else{l=l*x+p*o,c=c*x+f*o,h=h*x+d*o,u=u*x+g*o;let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,s){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[s],p=r[s+1],f=r[s+2],d=r[s+3];return t[e]=o*d+h*u+l*f-c*p,t[e+1]=l*d+h*p+c*u-o*f,t[e+2]=c*d+h*f+o*p-l*u,t[e+3]=h*d-o*u-l*p-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,s=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),p=l(n/2),f=l(i/2),d=l(r/2);switch(s){case"XYZ":this._x=p*h*u+c*f*d,this._y=c*f*u-p*h*d,this._z=c*h*d+p*f*u,this._w=c*h*u-p*f*d;break;case"YXZ":this._x=p*h*u+c*f*d,this._y=c*f*u-p*h*d,this._z=c*h*d-p*f*u,this._w=c*h*u+p*f*d;break;case"ZXY":this._x=p*h*u-c*f*d,this._y=c*f*u+p*h*d,this._z=c*h*d+p*f*u,this._w=c*h*u-p*f*d;break;case"ZYX":this._x=p*h*u-c*f*d,this._y=c*f*u+p*h*d,this._z=c*h*d-p*f*u,this._w=c*h*u+p*f*d;break;case"YZX":this._x=p*h*u+c*f*d,this._y=c*f*u+p*h*d,this._z=c*h*d-p*f*u,this._w=c*h*u-p*f*d;break;case"XZY":this._x=p*h*u-c*f*d,this._y=c*f*u-p*h*d,this._z=c*h*d+p*f*u,this._w=c*h*u+p*f*d;break;default:ht("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],s=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],p=n+o+u;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(s-i)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+s)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(i+s)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(s-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(q(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,s=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+s*o+i*c-r*l,this._y=i*h+s*l+r*o-n*c,this._z=r*h+s*c+n*l-i*o,this._w=s*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,s=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,s=-s,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+s*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+s*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},st=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(zn.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(zn.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,s=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*s,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*s,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*s,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,s=t.y,o=t.z,l=t.w,c=2*(s*i-o*n),h=2*(o*e-r*i),u=2*(r*n-s*e);return this.x=e+l*c+s*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-s*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=q(this.x,t.x,e.x),this.y=q(this.y,t.y,e.y),this.z=q(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=q(this.x,t,e),this.y=q(this.y,t,e),this.z=q(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(q(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,s=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*s-n*l,this.z=n*o-i*s,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ke.copy(this).projectOnVector(t),this.sub(ke)}reflect(t){return this.sub(ke.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(q(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ke=new st,zn=new Pt,z=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,r,s,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,s,o,l,c)}set(t,e,n,i,r,s,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,s=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],p=n[2],f=n[5],d=n[8],g=i[0],v=i[3],x=i[6],S=i[1],M=i[4],y=i[7],T=i[2],P=i[5],N=i[8];return r[0]=s*g+o*S+l*T,r[3]=s*v+o*M+l*P,r[6]=s*x+o*y+l*N,r[1]=c*g+h*S+u*T,r[4]=c*v+h*M+u*P,r[7]=c*x+h*y+u*N,r[2]=p*g+f*S+d*T,r[5]=p*v+f*M+d*P,r[8]=p*x+f*y+d*N,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*s*h-e*o*c-n*r*h+n*o*l+i*r*c-i*s*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*s-o*c,p=o*l-h*r,f=c*r-s*l,d=e*u+n*p+i*f;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/d;return t[0]=u*g,t[1]=(i*c-h*n)*g,t[2]=(o*n-i*s)*g,t[3]=p*g,t[4]=(h*e-i*l)*g,t[5]=(i*r-o*e)*g,t[6]=f*g,t[7]=(n*l-c*e)*g,t[8]=(s*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,s,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*s+c*o)+s+t,-i*c,i*l,-i*(-c*s+l*o)+o+e,0,0,1),this}scale(t,e){return Dt("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ge.makeScale(t,e)),this}rotate(t){return Dt("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ge.makeRotation(-t)),this}translate(t,e){return Dt("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ge.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ge=new z,kn=new z().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gn=new z().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pi(){let a={enabled:!0,workingColorSpace:cn,spaces:{},convert:function(i,r,s){return this.enabled===!1||r===s||!r||!s||(this.spaces[r].transfer===ge&&(i.r=Ct(i.r),i.g=Ct(i.g),i.b=Ct(i.b)),this.spaces[r].primaries!==this.spaces[s].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===ge&&(i.r=Xt(i.r),i.g=Xt(i.g),i.b=Xt(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===En?hn:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,s){return i.copy(this.spaces[s].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return a.define({[cn]:{primaries:t,whitePoint:n,transfer:hn,toXYZ:kn,fromXYZ:Gn,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Mt},outputColorSpaceConfig:{drawingBufferColorSpace:Mt}},[Mt]:{primaries:t,whitePoint:n,transfer:ge,toXYZ:kn,fromXYZ:Gn,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Mt}}}),a}var St=Pi();function Ct(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function Xt(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}var Gt,ve=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Gt===void 0&&(Gt=dn("canvas")),Gt.width=t.width,Gt.height=t.height;let i=Gt.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Gt}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=dn("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let s=0;s<r.length;s++)r[s]=Ct(r[s]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ct(e[n]/255)*255):e[n]=Ct(e[n]);return{data:e,width:t.width,height:t.height}}else return ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Li=0,ye=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Li++}),this.uuid=Rn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let s=0,o=i.length;s<o;s++)i[s].isDataTexture?r.push(Ve(i[s].image)):r.push(Ve(i[s]))}else r=Ve(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ve(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?ve.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(ht("Texture: Unable to serialize Texture."),{})}var Di=0,He=new st,Yt=class a extends ne{constructor(t=a.DEFAULT_IMAGE,e=a.DEFAULT_MAPPING,n=Qt,i=Qt,r=oi,s=li,o=hi,l=ci,c=a.DEFAULT_ANISOTROPY,h=En){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Di++}),this.uuid=Rn(),this.name="",this.source=new ye(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new z,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(He).x}get height(){return this.source.getSize(He).y}get depth(){return this.source.getSize(He).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ht(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ht(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Tn)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case nn:t.x=t.x-Math.floor(t.x);break;case Qt:t.x=t.x<0?0:1;break;case sn:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case nn:t.y=t.y-Math.floor(t.y);break;case Qt:t.y=t.y<0?0:1;break;case sn:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=Tn;Yt.DEFAULT_ANISOTROPY=1;var fn=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i+s[12]*r,this.y=s[1]*e+s[5]*n+s[9]*i+s[13]*r,this.z=s[2]*e+s[6]*n+s[10]*i+s[14]*r,this.w=s[3]*e+s[7]*n+s[11]*i+s[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=q(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],p=l[1],f=l[5],d=l[9],g=l[2],v=l[6],x=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-g)<.01&&Math.abs(d-v)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+g)<.1&&Math.abs(d+v)<.1&&Math.abs(c+f+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,y=(f+1)/2,T=(x+1)/2,P=(h+p)/4,N=(u+g)/4,F=(d+v)/4;return M>y&&M>T?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=P/n,r=N/n):y>T?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=P/i,r=F/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=N/r,i=F/r),this.set(n,i,r,e),this}let S=Math.sqrt((v-d)*(v-d)+(u-g)*(u-g)+(p-h)*(p-h));return Math.abs(S)<.001&&(S=1),this.x=(v-d)/S,this.y=(u-g)/S,this.z=(p-h)/S,this.w=Math.acos((c+f+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=q(this.x,t.x,e.x),this.y=q(this.y,t.y,e.y),this.z=q(this.z,t.z,e.z),this.w=q(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=q(this.x,t,e),this.y=q(this.y,t,e),this.z=q(this.z,t,e),this.w=q(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(q(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var It=class a{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,r,s,o,l,c,h,u,p,f,d,g,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,s,o,l,c,h,u,p,f,d,g,v)}set(t,e,n,i,r,s,o,l,c,h,u,p,f,d,g,v){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=i,x[1]=r,x[5]=s,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=p,x[3]=f,x[7]=d,x[11]=g,x[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new a().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Vt.setFromMatrixColumn(t,0).length(),r=1/Vt.setFromMatrixColumn(t,1).length(),s=1/Vt.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*s,e[9]=n[9]*s,e[10]=n[10]*s,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,s=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let p=s*h,f=s*u,d=o*h,g=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+d*c,e[5]=p-g*c,e[9]=-o*l,e[2]=g-p*c,e[6]=d+f*c,e[10]=s*l}else if(t.order==="YXZ"){let p=l*h,f=l*u,d=c*h,g=c*u;e[0]=p+g*o,e[4]=d*o-f,e[8]=s*c,e[1]=s*u,e[5]=s*h,e[9]=-o,e[2]=f*o-d,e[6]=g+p*o,e[10]=s*l}else if(t.order==="ZXY"){let p=l*h,f=l*u,d=c*h,g=c*u;e[0]=p-g*o,e[4]=-s*u,e[8]=d+f*o,e[1]=f+d*o,e[5]=s*h,e[9]=g-p*o,e[2]=-s*c,e[6]=o,e[10]=s*l}else if(t.order==="ZYX"){let p=s*h,f=s*u,d=o*h,g=o*u;e[0]=l*h,e[4]=d*c-f,e[8]=p*c+g,e[1]=l*u,e[5]=g*c+p,e[9]=f*c-d,e[2]=-c,e[6]=o*l,e[10]=s*l}else if(t.order==="YZX"){let p=s*l,f=s*c,d=o*l,g=o*c;e[0]=l*h,e[4]=g-p*u,e[8]=d*u+f,e[1]=u,e[5]=s*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+d,e[10]=p-g*u}else if(t.order==="XZY"){let p=s*l,f=s*c,d=o*l,g=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=p*u+g,e[5]=s*h,e[9]=f*u-d,e[2]=d*u-f,e[6]=o*h,e[10]=g*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ni,t,Ui)}lookAt(t,e,n){let i=this.elements;return gt.subVectors(t,e),gt.lengthSq()===0&&(gt.z=1),gt.normalize(),Lt.crossVectors(n,gt),Lt.lengthSq()===0&&(Math.abs(n.z)===1?gt.x+=1e-4:gt.z+=1e-4,gt.normalize(),Lt.crossVectors(n,gt)),Lt.normalize(),ce.crossVectors(gt,Lt),i[0]=Lt.x,i[4]=ce.x,i[8]=gt.x,i[1]=Lt.y,i[5]=ce.y,i[9]=gt.y,i[2]=Lt.z,i[6]=ce.z,i[10]=gt.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,s=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],p=n[9],f=n[13],d=n[2],g=n[6],v=n[10],x=n[14],S=n[3],M=n[7],y=n[11],T=n[15],P=i[0],N=i[4],F=i[8],E=i[12],A=i[1],L=i[5],Y=i[9],b=i[13],U=i[2],D=i[6],K=i[10],Z=i[14],Q=i[3],W=i[7],ut=i[11],k=i[15];return r[0]=s*P+o*A+l*U+c*Q,r[4]=s*N+o*L+l*D+c*W,r[8]=s*F+o*Y+l*K+c*ut,r[12]=s*E+o*b+l*Z+c*k,r[1]=h*P+u*A+p*U+f*Q,r[5]=h*N+u*L+p*D+f*W,r[9]=h*F+u*Y+p*K+f*ut,r[13]=h*E+u*b+p*Z+f*k,r[2]=d*P+g*A+v*U+x*Q,r[6]=d*N+g*L+v*D+x*W,r[10]=d*F+g*Y+v*K+x*ut,r[14]=d*E+g*b+v*Z+x*k,r[3]=S*P+M*A+y*U+T*Q,r[7]=S*N+M*L+y*D+T*W,r[11]=S*F+M*Y+y*K+T*ut,r[15]=S*E+M*b+y*Z+T*k,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],s=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],p=t[10],f=t[14],d=t[3],g=t[7],v=t[11],x=t[15],S=l*f-c*p,M=o*f-c*u,y=o*p-l*u,T=s*f-c*h,P=s*p-l*h,N=s*u-o*h;return e*(g*S-v*M+x*y)-n*(d*S-v*T+x*P)+i*(d*M-g*T+x*N)-r*(d*y-g*P+v*N)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],s=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(s*h-o*c)-n*(r*h-o*l)+i*(r*c-s*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],p=t[10],f=t[11],d=t[12],g=t[13],v=t[14],x=t[15],S=e*o-n*s,M=e*l-i*s,y=e*c-r*s,T=n*l-i*o,P=n*c-r*o,N=i*c-r*l,F=h*g-u*d,E=h*v-p*d,A=h*x-f*d,L=u*v-p*g,Y=u*x-f*g,b=p*x-f*v,U=S*b-M*Y+y*L+T*A-P*E+N*F;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/U;return t[0]=(o*b-l*Y+c*L)*D,t[1]=(i*Y-n*b-r*L)*D,t[2]=(g*N-v*P+x*T)*D,t[3]=(p*P-u*N-f*T)*D,t[4]=(l*A-s*b-c*E)*D,t[5]=(e*b-i*A+r*E)*D,t[6]=(v*y-d*N-x*M)*D,t[7]=(h*N-p*y+f*M)*D,t[8]=(s*Y-o*A+c*F)*D,t[9]=(n*A-e*Y-r*F)*D,t[10]=(d*P-g*y+x*S)*D,t[11]=(u*y-h*P-f*S)*D,t[12]=(o*E-s*L-l*F)*D,t[13]=(e*L-n*E+i*F)*D,t[14]=(g*M-d*T-v*S)*D,t[15]=(h*T-u*M+p*S)*D,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,s=t.x,o=t.y,l=t.z,c=r*s,h=r*o;return this.set(c*s+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*s,0,c*l-i*o,h*l+i*s,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,s){return this.set(1,n,r,0,t,1,s,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,s=e._y,o=e._z,l=e._w,c=r+r,h=s+s,u=o+o,p=r*c,f=r*h,d=r*u,g=s*h,v=s*u,x=o*u,S=l*c,M=l*h,y=l*u,T=n.x,P=n.y,N=n.z;return i[0]=(1-(g+x))*T,i[1]=(f+y)*T,i[2]=(d-M)*T,i[3]=0,i[4]=(f-y)*P,i[5]=(1-(p+x))*P,i[6]=(v+S)*P,i[7]=0,i[8]=(d+M)*N,i[9]=(v-S)*N,i[10]=(1-(p+g))*N,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let s=Vt.set(i[0],i[1],i[2]).length(),o=Vt.set(i[4],i[5],i[6]).length(),l=Vt.set(i[8],i[9],i[10]).length();r<0&&(s=-s),wt.copy(this);let c=1/s,h=1/o,u=1/l;return wt.elements[0]*=c,wt.elements[1]*=c,wt.elements[2]*=c,wt.elements[4]*=h,wt.elements[5]*=h,wt.elements[6]*=h,wt.elements[8]*=u,wt.elements[9]*=u,wt.elements[10]*=u,e.setFromRotationMatrix(wt),n.x=s,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,s,o=jt,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-i),p=(e+t)/(e-t),f=(n+i)/(n-i),d,g;if(l)d=r/(s-r),g=s*r/(s-r);else if(o===jt)d=-(s+r)/(s-r),g=-2*s*r/(s-r);else if(o===un)d=-s/(s-r),g=-s*r/(s-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,s,o=jt,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),p=-(e+t)/(e-t),f=-(n+i)/(n-i),d,g;if(l)d=1/(s-r),g=s/(s-r);else if(o===jt)d=-2/(s-r),g=-(s+r)/(s-r);else if(o===un)d=-1/(s-r),g=-r/(s-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Vt=new st,wt=new It,Ni=new st(0,0,0),Ui=new st(1,1,1),Lt=new st,ce=new st,gt=new st,Vn=new It,Hn=new Pt,ie=class a{constructor(t=0,e=0,n=0,i=a.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],s=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],p=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(q(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-s,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-q(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(q(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-q(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(q(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-q(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Vn.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vn,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Hn.setFromEuler(this),this.setFromQuaternion(Hn,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ie.DEFAULT_ORDER="XYZ";var Se=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Oi=0,Wn=new st,Ht=new Pt,Rt=new It,he=new st,Kt=new st,Fi=new st,Bi=new Pt,qn=new st(1,0,0),Xn=new st(0,1,0),Yn=new st(0,0,1),Zn={type:"added"},zi={type:"removed"},Wt={type:"childadded",child:null},We={type:"childremoved",child:null},qe=!0,Xe=!0,Me=class a extends ne{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Oi++}),this.uuid=Rn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=a.DEFAULT_UP.clone();let t=new st,e=new ie,n=new Pt,i=new st(1,1,1);function r(){n.setFromEuler(e,!1)}function s(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new It},normalMatrix:{value:new z}}),this.matrix=new It,this.matrixWorld=new It,this.matrixAutoUpdate=qe,this.matrixWorldAutoUpdate=Xe,this.matrixWorldNeedsUpdate=!1,this.layers=new Se,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ht.setFromAxisAngle(t,e),this.quaternion.multiply(Ht),this}rotateOnWorldAxis(t,e){return Ht.setFromAxisAngle(t,e),this.quaternion.premultiply(Ht),this}rotateX(t){return this.rotateOnAxis(qn,t)}rotateY(t){return this.rotateOnAxis(Xn,t)}rotateZ(t){return this.rotateOnAxis(Yn,t)}translateOnAxis(t,e){return Wn.copy(t).applyQuaternion(this.quaternion),this.position.add(Wn.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qn,t)}translateY(t){return this.translateOnAxis(Xn,t)}translateZ(t){return this.translateOnAxis(Yn,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Rt.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?he.copy(t):he.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Kt.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rt.lookAt(Kt,he,this.up):Rt.lookAt(he,Kt,this.up),this.quaternion.setFromRotationMatrix(Rt),i&&(Rt.extractRotation(i.matrixWorld),Ht.setFromRotationMatrix(Rt),this.quaternion.premultiply(Ht.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(rt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zn),Wt.child=t,this.dispatchEvent(Wt),Wt.child=null):rt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(zi),We.child=t,this.dispatchEvent(We),We.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Rt.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Rt.multiply(t.parent.matrixWorld)),t.applyMatrix4(Rt),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zn),Wt.child=t,this.dispatchEvent(Wt),Wt.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let s=this.children[n].getObjectByProperty(t,e);if(s!==void 0)return s}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,s=i.length;r<s;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kt,t,Fi),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kt,Bi,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=s(t.geometries),l=s(t.materials),c=s(t.textures),h=s(t.images),u=s(t.shapes),p=s(t.skeletons),f=s(t.animations),d=s(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),d.length>0&&(n.nodes=d)}return n.object=i,n;function s(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Dt('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),qe}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Dt('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),qe=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Dt('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Xe}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Dt('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Xe=t}};Me.DEFAULT_UP=new st(0,1,0);var di={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},At={h:0,s:0,l:0},Bt={h:0,s:0,l:0};function Ye(a,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?a+(t-a)*6*e:e<1/2?t:e<2/3?a+(t-a)*6*(2/3-e):a}var ot=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Mt){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,St.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=St.workingColorSpace){return this.r=t,this.g=e,this.b=n,St.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=St.workingColorSpace){if(t=Ii(t,1),e=q(e,0,1),n=q(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,s=2*n-r;this.r=Ye(s,r,t+1/3),this.g=Ye(s,r,t),this.b=Ye(s,r,t-1/3)}return St.colorSpaceToWorking(this,i),this}setStyle(t,e=Mt){function n(r){r!==void 0&&parseFloat(r)<1&&ht("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,s=i[1],o=i[2];switch(s){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ht("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],s=r.length;if(s===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(s===6)return this.setHex(parseInt(r,16),e);ht("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Mt){let n=di[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ht("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ct(t.r),this.g=Ct(t.g),this.b=Ct(t.b),this}copyLinearToSRGB(t){return this.r=Xt(t.r),this.g=Xt(t.g),this.b=Xt(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Mt){return St.workingToColorSpace(ct.copy(this),t),Math.round(q(ct.r*255,0,255))*65536+Math.round(q(ct.g*255,0,255))*256+Math.round(q(ct.b*255,0,255))}getHexString(t=Mt){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=St.workingColorSpace){St.workingToColorSpace(ct.copy(this),e);let n=ct.r,i=ct.g,r=ct.b,s=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+s)/2;if(o===s)l=0,c=0;else{let u=s-o;switch(c=h<=.5?u/(s+o):u/(2-s-o),s){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=St.workingColorSpace){return St.workingToColorSpace(ct.copy(this),e),t.r=ct.r,t.g=ct.g,t.b=ct.b,t}getStyle(t=Mt){St.workingToColorSpace(ct.copy(this),t);let e=ct.r,n=ct.g,i=ct.b;return t!==Mt?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(At),this.setHSL(At.h+t,At.s+e,At.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(At),t.getHSL(Bt),At.s===0&&(At.h=Bt.h),Bt.s===0&&(Bt.h=At.h);let n=ze(At.h,Bt.h,e),i=ze(At.s,Bt.s,e),r=ze(At.l,Bt.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ct=new ot;ot.NAMES=di;function ki(a,t,e=2){let n=t&&t.length,i=n?t[0]*e:a.length,r=fi(a,0,i,e,!0),s=[];if(!r||r.next===r.prev)return s;let o,l,c;if(n&&(r=qi(a,t,r,e)),a.length>80*e){o=a[0],l=a[1];let h=o,u=l;for(let p=e;p<i;p+=e){let f=a[p],d=a[p+1];f<o&&(o=f),d<l&&(l=d),f>h&&(h=f),d>u&&(u=d)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return se(r,s,e,o,l,c,0),s}function fi(a,t,e,n,i){let r;if(i===ns(a,t,e,n)>0)for(let s=t;s<e;s+=n)r=Jn(s/n|0,a[s],a[s+1],r);else for(let s=e-n;s>=t;s-=n)r=Jn(s/n|0,a[s],a[s+1],r);return r&&Zt(r,r.next)&&(ae(r),r=r.next),r}function zt(a,t){if(!a)return a;t||(t=a);let e=a,n;do if(n=!1,!e.steiner&&(Zt(e,e.next)||it(e.prev,e,e.next)===0)){if(ae(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function se(a,t,e,n,i,r,s){if(!a)return;!s&&r&&$i(a,n,i,r);let o=a;for(;a.prev!==a.next;){let l=a.prev,c=a.next;if(r?Vi(a,n,i,r):Gi(a)){t.push(l.i,a.i,c.i),ae(a),a=c.next,o=c.next;continue}if(a=c,a===o){s?s===1?(a=Hi(zt(a),t),se(a,t,e,n,i,r,2)):s===2&&Wi(a,t,e,n,i,r):se(zt(a),t,e,n,i,r,1);break}}}function Gi(a){let t=a.prev,e=a,n=a.next;if(it(t,e,n)>=0)return!1;let i=t.x,r=e.x,s=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(i,r,s),u=Math.min(o,l,c),p=Math.max(i,r,s),f=Math.max(o,l,c),d=n.next;for(;d!==t;){if(d.x>=h&&d.x<=p&&d.y>=u&&d.y<=f&&te(i,o,r,l,s,c,d.x,d.y)&&it(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function Vi(a,t,e,n){let i=a.prev,r=a,s=a.next;if(it(i,r,s)>=0)return!1;let o=i.x,l=r.x,c=s.x,h=i.y,u=r.y,p=s.y,f=Math.min(o,l,c),d=Math.min(h,u,p),g=Math.max(o,l,c),v=Math.max(h,u,p),x=pn(f,d,t,e,n),S=pn(g,v,t,e,n),M=a.prevZ,y=a.nextZ;for(;M&&M.z>=x&&y&&y.z<=S;){if(M.x>=f&&M.x<=g&&M.y>=d&&M.y<=v&&M!==i&&M!==s&&te(o,h,l,u,c,p,M.x,M.y)&&it(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=f&&y.x<=g&&y.y>=d&&y.y<=v&&y!==i&&y!==s&&te(o,h,l,u,c,p,y.x,y.y)&&it(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=x;){if(M.x>=f&&M.x<=g&&M.y>=d&&M.y<=v&&M!==i&&M!==s&&te(o,h,l,u,c,p,M.x,M.y)&&it(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=S;){if(y.x>=f&&y.x<=g&&y.y>=d&&y.y<=v&&y!==i&&y!==s&&te(o,h,l,u,c,p,y.x,y.y)&&it(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Hi(a,t){let e=a;do{let n=e.prev,i=e.next.next;!Zt(n,i)&&mi(n,e,e.next,i)&&re(n,i)&&re(i,n)&&(t.push(n.i,e.i,i.i),ae(e),ae(e.next),e=a=i),e=e.next}while(e!==a);return zt(e)}function Wi(a,t,e,n,i,r){let s=a;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&ji(s,o)){let l=gi(s,o);s=zt(s,s.next),l=zt(l,l.next),se(s,t,e,n,i,r,0),se(l,t,e,n,i,r,0);return}o=o.next}s=s.next}while(s!==a)}function qi(a,t,e,n){let i=[];for(let r=0,s=t.length;r<s;r++){let o=t[r]*n,l=r<s-1?t[r+1]*n:a.length,c=fi(a,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Qi(c))}i.sort(Xi);for(let r=0;r<i.length;r++)e=Yi(i[r],e);return e}function Xi(a,t){let e=a.x-t.x;if(e===0&&(e=a.y-t.y,e===0)){let n=(a.next.y-a.y)/(a.next.x-a.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Yi(a,t){let e=Zi(a,t);if(!e)return t;let n=gi(e,a);return zt(n,n.next),zt(e,e.next)}function Zi(a,t){let e=t,n=a.x,i=a.y,r=-1/0,s;if(Zt(a,e))return e;do{if(Zt(a,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,s=e.x<e.next.x?e:e.next,u===n))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0;e=s;do{if(n>=e.x&&e.x>=l&&n!==e.x&&pi(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let u=Math.abs(i-e.y)/(n-e.x);re(e,a)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&Ji(s,e)))&&(s=e,h=u)}e=e.next}while(e!==o);return s}function Ji(a,t){return it(a.prev,a,t.prev)<0&&it(t.next,a,a.next)<0}function $i(a,t,e,n){let i=a;do i.z===0&&(i.z=pn(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==a);i.prevZ.nextZ=null,i.prevZ=null,Ki(i)}function Ki(a){let t,e=1;do{let n=a,i;a=null;let r=null;for(t=0;n;){t++;let s=n,o=0;for(let c=0;c<e&&(o++,s=s.nextZ,!!s);c++);let l=e;for(;o>0||l>0&&s;)o!==0&&(l===0||!s||n.z<=s.z)?(i=n,n=n.nextZ,o--):(i=s,s=s.nextZ,l--),r?r.nextZ=i:a=i,i.prevZ=r,r=i;n=s}r.nextZ=null,e*=2}while(t>1);return a}function pn(a,t,e,n,i){return a=(a-e)*i|0,t=(t-n)*i|0,a=(a|a<<8)&16711935,a=(a|a<<4)&252645135,a=(a|a<<2)&858993459,a=(a|a<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,a|t<<1}function Qi(a){let t=a,e=a;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==a);return e}function pi(a,t,e,n,i,r,s,o){return(i-s)*(t-o)>=(a-s)*(r-o)&&(a-s)*(n-o)>=(e-s)*(t-o)&&(e-s)*(r-o)>=(i-s)*(n-o)}function te(a,t,e,n,i,r,s,o){return!(a===s&&t===o)&&pi(a,t,e,n,i,r,s,o)}function ji(a,t){return a.next.i!==t.i&&a.prev.i!==t.i&&!ts(a,t)&&(re(a,t)&&re(t,a)&&es(a,t)&&(it(a.prev,a,t.prev)||it(a,t.prev,t))||Zt(a,t)&&it(a.prev,a,a.next)>0&&it(t.prev,t,t.next)>0)}function it(a,t,e){return(t.y-a.y)*(e.x-t.x)-(t.x-a.x)*(e.y-t.y)}function Zt(a,t){return a.x===t.x&&a.y===t.y}function mi(a,t,e,n){let i=de(it(a,t,e)),r=de(it(a,t,n)),s=de(it(e,n,a)),o=de(it(e,n,t));return!!(i!==r&&s!==o||i===0&&ue(a,e,t)||r===0&&ue(a,n,t)||s===0&&ue(e,a,n)||o===0&&ue(e,t,n))}function ue(a,t,e){return t.x<=Math.max(a.x,e.x)&&t.x>=Math.min(a.x,e.x)&&t.y<=Math.max(a.y,e.y)&&t.y>=Math.min(a.y,e.y)}function de(a){return a>0?1:a<0?-1:0}function ts(a,t){let e=a;do{if(e.i!==a.i&&e.next.i!==a.i&&e.i!==t.i&&e.next.i!==t.i&&mi(e,e.next,a,t))return!0;e=e.next}while(e!==a);return!1}function re(a,t){return it(a.prev,a,a.next)<0?it(a,t,a.next)>=0&&it(a,a.prev,t)>=0:it(a,t,a.prev)<0||it(a,a.next,t)<0}function es(a,t){let e=a,n=!1,i=(a.x+t.x)/2,r=(a.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==a);return n}function gi(a,t){let e=mn(a.i,a.x,a.y),n=mn(t.i,t.x,t.y),i=a.next,r=t.prev;return a.next=t,t.prev=a,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Jn(a,t,e,n){let i=mn(a,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ae(a){a.next.prev=a.prev,a.prev.next=a.next,a.prevZ&&(a.prevZ.nextZ=a.nextZ),a.nextZ&&(a.nextZ.prevZ=a.prevZ)}function mn(a,t,e){return{i:a,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ns(a,t,e,n){let i=0;for(let r=t,s=e-n;r<e;r+=n)i+=(a[s]-a[r])*(a[r+1]+a[s+1]),s=r;return i}var gn=class{static triangulate(t,e,n=2){return ki(t,e,n)}},oe=class a{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return a.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];$n(t),Kn(n,t);let s=t.length;e.forEach($n);for(let l=0;l<e.length;l++)i.push(s),s+=e[l].length,Kn(n,e[l]);let o=gn.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function $n(a){let t=a.length;t>2&&a[t-1].equals(a[0])&&a.pop()}function Kn(a,t){for(let e=0;e<t.length;e++)a.push(t[e].x),a.push(t[e].y)}function _i(a){let t={};for(let e in a){t[e]={};for(let n in a[e]){let i=a[e][n];if(Qn(i))i.isRenderTargetTexture?(ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Qn(i[0])){let r=[];for(let s=0,o=i.length;s<o;s++)r[s]=i[s].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function dt(a){let t={};for(let e=0;e<a.length;e++){let n=_i(a[e]);for(let i in n)t[i]=n[i]}return t}function Qn(a){return a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)}function qt(a,t){return!a||a.constructor===t?a:typeof t.BYTES_PER_ELEMENT=="number"?new t(a):Array.prototype.slice.call(a)}function fe(a){return a!==void 0&&a.inTangents!==void 0&&a.outTangents!==void 0}var Nt=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let s;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}s=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}s=n,n=0;break e}break n}for(;n<s;){let o=n+s>>>1;t<e[o]?s=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let s=0;s!==i;++s)e[s]=n[r+s];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},be=class extends Nt{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:an,endingEnd:an}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,s=t+1,o=i[r],l=i[s];if(o===void 0)switch(this.getSettings_().endingStart){case on:r=t,o=2*e-n;break;case ln:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case on:s=t,l=2*n-e;break;case ln:s=1,l=n+i[1]-i[0];break;default:s=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=s*h}interpolate_(t,e,n,i){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,f=this._weightNext,d=(n-e)/(i-e),g=d*d,v=g*d,x=-p*v+2*p*g-p*d,S=(1+p)*v+(-1.5-2*p)*g+(-.5+p)*d+1,M=(-1-f)*v+(1.5+f)*g+.5*d,y=f*v-f*g;for(let T=0;T!==o;++T)r[T]=x*s[h+T]+S*s[c+T]+M*s[l+T]+y*s[u+T];return r}},we=class extends Nt{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),u=1-h;for(let p=0;p!==o;++p)r[p]=s[c+p]*u+s[l+p]*h;return r}},Ae=class extends Nt{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Te=class extends Nt{interpolate_(t,e,n,i){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let d=(n-e)/(i-e),g=1-d;for(let v=0;v!==o;++v)r[v]=s[c+v]*g+s[l+v]*d;return r}let p=o*2,f=t-1;for(let d=0;d!==o;++d){let g=s[c+d],v=s[l+d],x=f*p+d*2,S=u[x],M=u[x+1],y=t*p+d*2,T=h[y],P=h[y+1],N=ss(n,e,S,T,i);r[d]=xi(N,g,M,P,v)}return r}};function xi(a,t,e,n,i){let r=1-a;return r*r*r*t+3*r*r*a*e+3*r*a*a*n+a*a*a*i}function is(a,t,e,n,i){let r=1-a;return 3*r*r*(e-t)+6*r*a*(n-e)+3*a*a*(i-n)}function ss(a,t,e,n,i){let r=(a-t)/(i-t);for(let s=0;s<8;s++){let o=xi(r,t,e,n,i)-a;if(Math.abs(o)<1e-10)break;let l=is(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var xt=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=qt(e,this.TimeBufferType),this.values=qt(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:qt(t.times,Array),values:qt(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),fe(t.settings)&&(n.settings={inTangents:qt(t.settings.inTangents,Array),outTangents:qt(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ae(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new we(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new be(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Te(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ee:e=this.InterpolantFactoryMethodDiscrete;break;case _e:e=this.InterpolantFactoryMethodLinear;break;case me:e=this.InterpolantFactoryMethodSmooth;break;case rn:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ht("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ee;case this.InterpolantFactoryMethodLinear:return _e;case this.InterpolantFactoryMethodSmooth:return me;case this.InterpolantFactoryMethodBezier:return rn}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;fe(this.settings)&&(jn(this.settings.inTangents,t),jn(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;fe(this.settings)&&(ti(this.settings.inTangents,t),ti(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,s=i-1;for(;r!==i&&n[r]<t;)++r;for(;s!==-1&&n[s]>e;)--s;if(++s,r!==0||s!==i){r>=s&&(s=Math.max(s,1),r=s-1);let o=this.getValueSize();this.times=n.slice(r,s),this.values=this.values.slice(r*o,s*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(rt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(rt("KeyframeTrack: Track is empty.",this),t=!1);let s=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){rt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(s!==null&&s>l){rt("KeyframeTrack: Out of order keys.",this,o,l,s),t=!1;break}s=l}if(i!==void 0&&Ei(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){rt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===me,r=t.length-1,s=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let u=o*n,p=u-n,f=u+n;for(let d=0;d!==n;++d){let g=e[u+d];if(g!==e[p+d]||g!==e[f+d]){l=!0;break}}}if(l){if(o!==s){t[s]=t[o];let u=o*n,p=s*n;for(let f=0;f!==n;++f)e[p+f]=e[u+f]}++s}}if(r>0){t[s]=t[r];for(let o=r*n,l=s*n,c=0;c!==n;++c)e[l+c]=e[o+c];++s}return s!==t.length?(this.times=t.slice(0,s),this.values=e.slice(0,s*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,fe(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function jn(a,t){for(let e=0,n=a.length;e!==n;e+=2)a[e]+=t}function ti(a,t){for(let e=0,n=a.length;e!==n;e+=2)a[e]*=t}xt.prototype.ValueTypeName="";xt.prototype.TimeBufferType=Float32Array;xt.prototype.ValueBufferType=Float32Array;xt.prototype.DefaultInterpolation=_e;var Ut=class extends xt{constructor(t,e,n){super(t,e,n)}};Ut.prototype.ValueTypeName="bool";Ut.prototype.ValueBufferType=Array;Ut.prototype.DefaultInterpolation=ee;Ut.prototype.InterpolantFactoryMethodLinear=void 0;Ut.prototype.InterpolantFactoryMethodSmooth=void 0;var Ee=class extends xt{constructor(t,e,n,i){super(t,e,n,i)}};Ee.prototype.ValueTypeName="color";var Re=class extends xt{constructor(t,e,n,i){super(t,e,n,i)}};Re.prototype.ValueTypeName="number";var Ce=class extends Nt{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)Pt.slerpFlat(r,0,s,c-o,s,c,l);return r}},le=class extends xt{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Ce(this.times,this.values,this.getValueSize(),t)}};le.prototype.ValueTypeName="quaternion";le.prototype.InterpolantFactoryMethodSmooth=void 0;var Ot=class extends xt{constructor(t,e,n){super(t,e,n)}};Ot.prototype.ValueTypeName="string";Ot.prototype.ValueBufferType=Array;Ot.prototype.DefaultInterpolation=ee;Ot.prototype.InterpolantFactoryMethodLinear=void 0;Ot.prototype.InterpolantFactoryMethodSmooth=void 0;var Ie=class extends xt{constructor(t,e,n,i){super(t,e,n,i)}};Ie.prototype.ValueTypeName="vector";var Pe=class{constructor(t,e,n){let i=this,r=!1,s=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,s,o),r=!0},this.itemEnd=function(h){s++,i.onProgress!==void 0&&i.onProgress(h,s,o),s===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let f=c[u],d=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},vi=new Pe,Le=class{constructor(t){this.manager=t!==void 0?t:vi,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Le.DEFAULT_MATERIAL_NAME="__DEFAULT";var Cn="\\[\\]\\.:\\/",rs=new RegExp("["+Cn+"]","g"),In="[^"+Cn+"]",as="[^"+Cn.replace("\\.","")+"]",os=/((?:WC+[\/:])*)/.source.replace("WC",In),ls=/(WCOD+)?/.source.replace("WCOD",as),cs=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",In),hs=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",In),us=new RegExp("^"+os+ls+cs+hs+"$"),ds=["material","materials","bones","map"],pe=["__proto__","constructor","prototype"],_n=class{constructor(t,e,n){let i=n||et.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},et=class a{constructor(t,e,n){this.path=e,this.parsedPath=n||a.parseTrackName(e),this.node=a.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new a.Composite(t,e,n):new a(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(rs,"")}static parseTrackName(t){let e=us.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);ds.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let s=0;s<r.length;s++){let o=r[s];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=a.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ht("PropertyBinding: No target node found for track: "+this.path+".");return}if(pe.includes(n)||pe.includes(e.objectIndex)||pe.includes(i)||pe.includes(r)){rt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){rt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){rt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){rt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){rt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){rt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let s=t[i];if(s===void 0){let c=e.nodeName;rt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(s[r]===void 0){rt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=r}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};et.Composite=_n;et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};et.prototype.GetterByBindingType=[et.prototype._getValue_direct,et.prototype._getValue_array,et.prototype._getValue_arrayElement,et.prototype._getValue_toArray];et.prototype.SetterByBindingTypeAndVersioning=[[et.prototype._setValue_direct,et.prototype._setValue_direct_setNeedsUpdate,et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[et.prototype._setValue_array,et.prototype._setValue_array_setNeedsUpdate,et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[et.prototype._setValue_arrayElement,et.prototype._setValue_arrayElement_setNeedsUpdate,et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[et.prototype._setValue_fromArray,et.prototype._setValue_fromArray_setNeedsUpdate,et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Qa=new Float32Array(1);var xn=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");var fs=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ps=`#ifdef USE_ALPHAHASH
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
#endif`,ms=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gs=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_s=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xs=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vs=`#ifdef USE_AOMAP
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
#endif`,ys=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ss=`#ifdef USE_BATCHING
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
#endif`,Ms=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bs=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ws=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,As=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ts=`#ifdef USE_IRIDESCENCE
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
#endif`,Es=`#ifdef USE_BUMPMAP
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
#endif`,Rs=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cs=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Is=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ps=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ls=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ds=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ns=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Us=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Os=`#define PI 3.141592653589793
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
} // validated`,Fs=`vec3 transformedNormal = objectNormal;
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
#endif`,Bs=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zs=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ks=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gs=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vs="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hs=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ws=`#ifdef USE_ENVMAP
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
#endif`,qs=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Xs=`#ifdef USE_ENVMAP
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
#endif`,Ys=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zs=`#ifdef USE_ENVMAP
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
#endif`,Js=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$s=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ks=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qs=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,js=`#ifdef USE_GRADIENTMAP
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
}`,tr=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,er=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,nr=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ir=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,sr=`#ifdef USE_ANISOTROPY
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
#endif`,rr=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ar=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,or=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lr=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cr=`PhysicalMaterial material;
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
#endif`,hr=`uniform sampler2D dfgLUT;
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
}`,ur=`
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
#endif`,dr=`#if defined( RE_IndirectDiffuse )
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
#endif`,fr=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pr=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,mr=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gr=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_r=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xr=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vr=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yr=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sr=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mr=`#if defined( USE_POINTS_UV )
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
#endif`,br=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wr=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ar=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tr=`#if defined( USE_MORPHCOLORS )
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
#endif`,Er=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rr=`#ifdef USE_MORPHTARGETS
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
#endif`,Cr=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ir=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pr=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lr=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dr=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nr=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ur=`#ifdef USE_NORMALMAP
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
#endif`,Or=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fr=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Br=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zr=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kr=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gr=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vr=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hr=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wr=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qr=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xr=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yr=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zr=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jr=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$r=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Kr=`float getShadowMask() {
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
}`,Qr=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jr=`#ifdef USE_SKINNING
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
#endif`,ta=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ea=`#ifdef USE_SKINNING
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
#endif`,na=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ia=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sa=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ra=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,aa=`#ifdef USE_TRANSMISSION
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
#endif`,oa=`#ifdef USE_TRANSMISSION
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
#endif`,la=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ca=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ha=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ua=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,da=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fa=`uniform sampler2D t2D;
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
}`,pa=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ma=`uniform float backgroundBlurriness;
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
}`,ga=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_a=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xa=`#include <common>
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
}`,va=`#if DEPTH_PACKING == 3200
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
}`,ya=`#define DISTANCE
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
}`,Sa=`#define DISTANCE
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
}`,Ma=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ba=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wa=`uniform float scale;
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
}`,Aa=`uniform vec3 diffuse;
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
}`,Ta=`#include <common>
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
}`,Ea=`uniform vec3 diffuse;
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
}`,Ra=`#define LAMBERT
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
}`,Ca=`#define LAMBERT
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
}`,Ia=`#define MATCAP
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
}`,Pa=`#define MATCAP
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
}`,La=`#define NORMAL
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
}`,Da=`#define NORMAL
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
}`,Na=`#define PHONG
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
}`,Ua=`#define PHONG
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
}`,Oa=`#define STANDARD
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
}`,Fa=`#define STANDARD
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
}`,Ba=`#define TOON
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
}`,za=`#define TOON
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
}`,ka=`uniform float size;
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
}`,Ga=`uniform vec3 diffuse;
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
}`,Va=`#include <common>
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
}`,Ha=`uniform vec3 color;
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
}`,Wa=`uniform float rotation;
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
}`,qa=`uniform vec3 diffuse;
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
}`,X={alphahash_fragment:fs,alphahash_pars_fragment:ps,alphamap_fragment:ms,alphamap_pars_fragment:gs,alphatest_fragment:_s,alphatest_pars_fragment:xs,aomap_fragment:vs,aomap_pars_fragment:ys,batching_pars_vertex:Ss,batching_vertex:Ms,begin_vertex:bs,beginnormal_vertex:ws,bsdfs:As,iridescence_fragment:Ts,bumpmap_pars_fragment:Es,clipping_planes_fragment:Rs,clipping_planes_pars_fragment:Cs,clipping_planes_pars_vertex:Is,clipping_planes_vertex:Ps,color_fragment:Ls,color_pars_fragment:Ds,color_pars_vertex:Ns,color_vertex:Us,common:Os,defaultnormal_vertex:Fs,displacementmap_pars_vertex:Bs,displacementmap_vertex:zs,emissivemap_fragment:ks,emissivemap_pars_fragment:Gs,colorspace_fragment:Vs,colorspace_pars_fragment:Hs,envmap_fragment:Ws,envmap_common_pars_fragment:qs,envmap_pars_fragment:Xs,envmap_pars_vertex:Ys,envmap_physical_pars_fragment:sr,envmap_vertex:Zs,fog_vertex:Js,fog_pars_vertex:$s,fog_fragment:Ks,fog_pars_fragment:Qs,gradientmap_pars_fragment:js,lightmap_pars_fragment:tr,lights_lambert_fragment:er,lights_lambert_pars_fragment:nr,lights_pars_begin:ir,lights_toon_fragment:rr,lights_toon_pars_fragment:ar,lights_phong_fragment:or,lights_phong_pars_fragment:lr,lights_physical_fragment:cr,lights_physical_pars_fragment:hr,lights_fragment_begin:ur,lights_fragment_maps:dr,lights_fragment_end:fr,lightprobes_pars_fragment:pr,logdepthbuf_fragment:mr,logdepthbuf_pars_fragment:gr,logdepthbuf_pars_vertex:_r,logdepthbuf_vertex:xr,map_fragment:vr,map_pars_fragment:yr,map_particle_fragment:Sr,map_particle_pars_fragment:Mr,metalnessmap_fragment:br,metalnessmap_pars_fragment:wr,morphinstance_vertex:Ar,morphcolor_vertex:Tr,morphnormal_vertex:Er,morphtarget_pars_vertex:Rr,morphtarget_vertex:Cr,normal_fragment_begin:Ir,normal_fragment_maps:Pr,normal_pars_fragment:Lr,normal_pars_vertex:Dr,normal_vertex:Nr,normalmap_pars_fragment:Ur,clearcoat_normal_fragment_begin:Or,clearcoat_normal_fragment_maps:Fr,clearcoat_pars_fragment:Br,iridescence_pars_fragment:zr,opaque_fragment:kr,packing:Gr,premultiplied_alpha_fragment:Vr,project_vertex:Hr,dithering_fragment:Wr,dithering_pars_fragment:qr,roughnessmap_fragment:Xr,roughnessmap_pars_fragment:Yr,shadowmap_pars_fragment:Zr,shadowmap_pars_vertex:Jr,shadowmap_vertex:$r,shadowmask_pars_fragment:Kr,skinbase_vertex:Qr,skinning_pars_vertex:jr,skinning_vertex:ta,skinnormal_vertex:ea,specularmap_fragment:na,specularmap_pars_fragment:ia,tonemapping_fragment:sa,tonemapping_pars_fragment:ra,transmission_fragment:aa,transmission_pars_fragment:oa,uv_pars_fragment:la,uv_pars_vertex:ca,uv_vertex:ha,worldpos_vertex:ua,background_vert:da,background_frag:fa,backgroundCube_vert:pa,backgroundCube_frag:ma,cube_vert:ga,cube_frag:_a,depth_vert:xa,depth_frag:va,distance_vert:ya,distance_frag:Sa,equirect_vert:Ma,equirect_frag:ba,linedashed_vert:wa,linedashed_frag:Aa,meshbasic_vert:Ta,meshbasic_frag:Ea,meshlambert_vert:Ra,meshlambert_frag:Ca,meshmatcap_vert:Ia,meshmatcap_frag:Pa,meshnormal_vert:La,meshnormal_frag:Da,meshphong_vert:Na,meshphong_frag:Ua,meshphysical_vert:Oa,meshphysical_frag:Fa,meshtoon_vert:Ba,meshtoon_frag:za,points_vert:ka,points_frag:Ga,shadow_vert:Va,shadow_frag:Ha,sprite_vert:Wa,sprite_frag:qa};var C={common:{diffuse:{value:new ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new z},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new z}},envmap:{envMap:{value:null},envMapRotation:{value:new z},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new z}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new z}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new z},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new z},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new z},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new z}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new z}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new z}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ot(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0},uvTransform:{value:new z}},sprite:{diffuse:{value:new ot(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new z},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0}}},yi={basic:{uniforms:dt([C.common,C.specularmap,C.envmap,C.aomap,C.lightmap,C.fog]),vertexShader:X.meshbasic_vert,fragmentShader:X.meshbasic_frag},lambert:{uniforms:dt([C.common,C.specularmap,C.envmap,C.aomap,C.lightmap,C.emissivemap,C.bumpmap,C.normalmap,C.displacementmap,C.fog,C.lights,{emissive:{value:new ot(0)},envMapIntensity:{value:1}}]),vertexShader:X.meshlambert_vert,fragmentShader:X.meshlambert_frag},phong:{uniforms:dt([C.common,C.specularmap,C.envmap,C.aomap,C.lightmap,C.emissivemap,C.bumpmap,C.normalmap,C.displacementmap,C.fog,C.lights,{emissive:{value:new ot(0)},specular:{value:new ot(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:X.meshphong_vert,fragmentShader:X.meshphong_frag},standard:{uniforms:dt([C.common,C.envmap,C.aomap,C.lightmap,C.emissivemap,C.bumpmap,C.normalmap,C.displacementmap,C.roughnessmap,C.metalnessmap,C.fog,C.lights,{emissive:{value:new ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag},toon:{uniforms:dt([C.common,C.aomap,C.lightmap,C.emissivemap,C.bumpmap,C.normalmap,C.displacementmap,C.gradientmap,C.fog,C.lights,{emissive:{value:new ot(0)}}]),vertexShader:X.meshtoon_vert,fragmentShader:X.meshtoon_frag},matcap:{uniforms:dt([C.common,C.bumpmap,C.normalmap,C.displacementmap,C.fog,{matcap:{value:null}}]),vertexShader:X.meshmatcap_vert,fragmentShader:X.meshmatcap_frag},points:{uniforms:dt([C.points,C.fog]),vertexShader:X.points_vert,fragmentShader:X.points_frag},dashed:{uniforms:dt([C.common,C.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:X.linedashed_vert,fragmentShader:X.linedashed_frag},depth:{uniforms:dt([C.common,C.displacementmap]),vertexShader:X.depth_vert,fragmentShader:X.depth_frag},normal:{uniforms:dt([C.common,C.bumpmap,C.normalmap,C.displacementmap,{opacity:{value:1}}]),vertexShader:X.meshnormal_vert,fragmentShader:X.meshnormal_frag},sprite:{uniforms:dt([C.sprite,C.fog]),vertexShader:X.sprite_vert,fragmentShader:X.sprite_frag},background:{uniforms:{uvTransform:{value:new z},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:X.background_vert,fragmentShader:X.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new z}},vertexShader:X.backgroundCube_vert,fragmentShader:X.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:X.cube_vert,fragmentShader:X.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:X.equirect_vert,fragmentShader:X.equirect_frag},distance:{uniforms:dt([C.common,C.displacementmap,{referencePosition:{value:new st},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:X.distance_vert,fragmentShader:X.distance_frag},shadow:{uniforms:dt([C.lights,C.fog,{color:{value:new ot(0)},opacity:{value:1}}]),vertexShader:X.shadow_vert,fragmentShader:X.shadow_frag}};yi.physical={uniforms:dt([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new z},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new z},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new z},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new z},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new z},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new z},sheen:{value:0},sheenColor:{value:new ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new z},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new z},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new z},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new z},attenuationDistance:{value:0},attenuationColor:{value:new ot(0)},specularColor:{value:new ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new z},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new z},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new z}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag};var Xa=new z;Xa.set(-1,0,0,0,1,0,0,0,1);var zf={[vn]:"LINEAR_TONE_MAPPING",[yn]:"REINHARD_TONE_MAPPING",[Sn]:"CINEON_TONE_MAPPING",[Mn]:"ACES_FILMIC_TONE_MAPPING",[wn]:"AGX_TONE_MAPPING",[An]:"NEUTRAL_TONE_MAPPING",[bn]:"CUSTOM_TONE_MAPPING"};var kf=new Float32Array(16),Gf=new Float32Array(9),Vf=new Float32Array(4);var Hf={[vn]:"Linear",[yn]:"Reinhard",[Sn]:"Cineon",[Mn]:"ACESFilmic",[wn]:"AgX",[An]:"Neutral",[bn]:"Custom"};var Wf={[ei]:"SHADOWMAP_TYPE_PCF",[ni]:"SHADOWMAP_TYPE_VSM"};var qf={[ai]:"ENVMAP_MODE_REFRACTION"};var Xf={[ii]:"ENVMAP_BLENDING_MULTIPLY",[si]:"ENVMAP_BLENDING_MIX",[ri]:"ENVMAP_BLENDING_ADD"};var Ya=new z;Ya.set(-1,0,0,0,1,0,0,0,1);var Yf=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);var m={ash:0,brick:1,glass:2,plain:3,slate:4,metal:5,rust:6,polish:7,gold:8,sign:9,tile:10,curtain:11,glaze:12},Mi=[["\u6C38\u5B89\u767E\u8D27","#ff3a20",4.2],["\u65F6\u88C5\u5546\u5E97","#ffb640",4.2],["\u7B2C\u4E00\u98DF\u54C1","#ff5030",4.2],["\u7B2C\u4E00\u767E\u8D27","#22d07a",4.2],["\u5927\u5149\u660E","#ffd23c",3.2],["\u56FD\u6CF0\u7535\u5F71\u9662","#ff4a2c",5.2],["\u767E\u4E50\u95E8","#39c8ff",3.2],["\u548C\u5E73\u996D\u5E97","#ffcf6a",4.2],["\u91D1\u95E8\u5927\u9152\u5E97","#ffcf6a",5.2],["\u7F8E\u7F57\u57CE","#ff6a2a",3.2],["\u4E0A\u6D77\u97F3\u4E50\u5385","#ffe2a0",5.2],["\u9707\u65E6","#e8352a",2.3]],I=[1,0],nt=[0,1],at=[-1,0],B=[0,-1];var vt=(a,t)=>Array(a).fill(t),pt={w:2.7,h:3.4,s:.25,g:3,sur:.16,d:.35},O={w:1.35,h:2.2,s:.95,g:0,sur:.14},V={w:1.5,h:2.7,s:.7,g:2,sur:.16},tt={w:1.05,h:2.05,s:1,n:2,g:0,sur:.12},H={w:2.3,h:3.5,s:.5,g:2,arch:1},Jt={w:.95,h:2.1,s:.95,n:3,gap:.22,g:0,sur:.12},bt={w:1.1,h:1.6,s:1,g:0,sur:.1},_=(a,t)=>({...a,...t}),w=(a,t=m.ash)=>[a,t];var Za=[.72,.705,.655],Pn=[1.12,.72,.6];var Ln=[.13,.3,.235],Tt=["pole",.18,9,{c:[.5,.5,.5],k:m.metal,flag:1}],Si=(a,t,e)=>[["cyl",a*1.15,t*.22,{corn:.2}],["cyl",a*.72,t*.62,{cols:{r:a*.065,o:a*.12},corn:a*.12,win:{w:a*.14,h:t*.4,s:t*.1,g:0,arch:1,key:0}}],["dome",a*.92,t*.42,{c:e,k:m.metal,rib:8,fin:t*.3}]],kt=a=>Math.atan2(a.u[1],a.u[0]),ft=(a,t,e,n,i,r,s,o)=>{let[l,c]=e.xy(n,-i);return a.tower(l,c,r,o??kt(e),s,t)},Ja={asia(a,t,e){let n={front:[I,B,nt],mat:w([.47,.445,.385]),trim:[.56,.53,.47],fl:[5.4,4.5,4.1,4.1,4.1,4.1,4.1],mats:[w([.45,.425,.37],m.rust),w([.45,.425,.37],m.rust)],bay:3.7,odd:1,row:_(O,{ped:0}),rows:{0:_(H,{w:2.2}),1:O,2:_(O,{ped:3,bal:.25}),3:O,6:_(O,{h:1.9})},frows:{4:_(V,{w:2,d:1}),5:_(V,{w:2,d:1,arch:1})},col:{f0:4,f1:5,n:5,r:.38,t:"ion",ent:.7},pav:{n:2,d:.5},corn:[[1,.55,.5],[3,.45,.4],[5,1.25,1.1]],par:"bal",flood:[0,2,4,6]},i=a.block(t,n,0,e.E);for(let r of[I,B]){let s=R.side(a,t,r);a.box(s,s.L*.5-4.5,s.L*.5+4.5,i,i+3.2,-3,.1,n.mat[0],m.ash,{bk:1}),a.pediment(s,s.L*.5-4.6,s.L*.5+4.6,i+3.2,1.6,.1,n.trim,m.plain)}ft(a,n,R.side(a,t,I),5,4,i,[["sq",5.4,3.4,{win:bt,corn:.4}],["dome",5.2,2.4,{c:[.35,.33,.29],k:m.plain,fin:1.4}],Tt])},club(a,t,e){let n={front:[I],mat:w(Za,m.plain),trim:[.78,.765,.72],fl:[5.2,4.9,4.6,4.4,3.8],mats:[w([.66,.645,.59],m.rust)],bay:4,odd:1,row:_(O,{ped:1}),rows:{0:_(H,{w:2.1}),3:O,4:_(O,{h:1.7})},frows:{1:_(V,{w:1.9,d:.8}),2:_(V,{w:1.9,d:.8,h:2.9}),3:_(V,{w:1.9,d:.8})},col:{f0:1,f1:2,n:5,r:.52,t:"ion",ent:1},pav:{n:1,d:.6},corn:[[0,.5,.45],[2,.9,.8],[4,1,.8]],par:"bal",flood:[0,1,3]},i=a.block(t,n,0,e.E),r=R.side(a,t,I);for(let s of[3.4,r.L-3.4])ft(a,n,r,s,3,i,[["sq",5.2,1.6,{}],...Si(4.6,6.4,[.62,.6,.54])])},union(a,t,e){let n={front:[I,B,nt],mat:w([.49,.47,.42]),trim:[.57,.55,.5],fl:[5.2,4.6,4.2,4.2,4.2,4.2,3.8],mats:[w([.47,.45,.4],m.rust),w([.47,.45,.4],m.rust)],bay:4.1,row:_(Jt,{w:.92}),rows:{0:_(H,{w:2.7,h:3.9}),1:_(Jt,{}),5:_(H,{w:2.5,h:3.1,s:.6,bal:.35}),6:_(Jt,{h:1.7})},pil:{f0:2,f1:4,w:.8,d:.22,cap:1},corn:[[1,.6,.5],[4,.7,.6],[5,1.3,1.1]],par:"bal",flood:[0,2,5]},i=a.block(t,n,0,e.E),[r,s]=R.corner(t,[1,1.1],5.5);a.tower(r,s,i,0,[["sq",7.6,6.2,{n:1,win:_(H,{w:2,h:3.6,s:.6}),cols:{r:.42,n:1,o:.5},corn:.8}],["oct",6,5,{win:_(H,{w:1.1,h:3,s:.6,key:0}),cols:{r:.26,o:.3},corn:.5}],["cyl",3.4,2.4,{corn:.3}],["dome",3.2,2.2,{c:[.48,.46,.41],k:m.plain,fin:7}]],n)},nisshin(a,t,e){let n={front:[I,B],mat:w([.5,.48,.43]),trim:[.57,.55,.49],fl:[5.2,4.5,4.2,4.2,4.2,4.2,3.6],mats:[w([.46,.44,.39],m.rust)],bay:3.5,odd:1,row:O,rows:{0:_(H,{w:2.1}),2:_(O,{ped:3}),6:_(O,{h:1.7})},frows:{4:_(V,{d:.6}),5:_(V,{d:.6})},col:{f0:4,f1:5,n:5,r:.42,t:"cor",ent:.8},pil:{f0:2,f1:3,w:.7,d:.16},corn:[[0,.4,.4],[1,.5,.4],[3,.5,.5],[5,1.1,.9]],ph:1.5,flood:[0,2,4]};a.block(t,n,0,e.E)},tongshang(a,t,e){let n={front:[I,B],mat:w([.64,.635,.6],m.plain),trim:[.74,.735,.7],fl:[5,4.3,4.3,4.1],bay:3.8,odd:1,row:_(tt,{w:1,h:2.3,arch:2}),rows:{0:_(H,{w:2.6,h:3.9}),2:_(tt,{w:1.05,h:2.4})},corn:[[0,.45,.4],[1,.3,.3],[3,.6,.5]],par:"none",roof:{h:5.4,d:4.6,c:[.2,.21,.225],k:m.slate,k2:m.slate}},i=a.block(t,n,0,e.E),r=R.side(a,t,I),s=(o,l,c,h)=>{a.box(r,o-l/2,o+l/2,i,i+h,-4,.25,n.mat[0],m.plain,{bk:1});for(let u of l>5?[-1.5,0,1.5]:[0]){let p=o+u;a.quad(r.at(p-.45,i+.6,.29),r.at(p+.45,i+.6,.29),r.at(p+.45,i+h-.3,.29),r.at(p,i+h+.5,.29),[.03,.034,.036],m.glass,r.N,[[0,0],[1,0],[1,.8],[.5,1]],2,.4),a.quad(r.at(p-.45,i+.6,.29),r.at(p,i+h+.5,.29),r.at(p-.45,i+h-.3,.29),r.at(p-.45,i+h-.3,.29),[.03,.034,.036],m.glass,r.N,[[0,0],[.5,1],[0,.8],[0,.8]],2,.4)}a.gable(r,o,i+h,l+.5,c,-4,.35,n.trim,[.2,.21,.225],m.slate);for(let u of[o-l/2,o+l/2,o]){let[p,f]=r.xy(u,.1),d=u===o?i+h+c:i+h;a.lathe(p,f,d-.3,[[.26,0],[.26,1],[.34,1.1],[.03,2.7]],n.trim,m.plain,6)}};s(r.L/2,7.4,6.4,3);for(let o of[.12,.3,.7,.88])s(r.L*o,2.6,2.6,2.2)},telegraph(a,t,e){let n={front:[I],mat:w([.6,.59,.545],m.plain),trim:[.7,.69,.645],fl:[5,4.6,4.5,4.2],mats:[w([.56,.55,.5],m.rust)],bay:3.5,odd:1,row:_(O,{ped:1}),rows:{0:_(H,{w:2.2,h:3.6}),2:_(O,{ped:2,h:2.4}),3:_(O,{h:2})},col:{f0:1,f1:2,r:.36,t:"ion",two:1,ent:.8},pav:{n:2,d:.7},corn:[[0,.5,.45],[2,.9,.8],[3,.7,.6]],par:"bal",flood:[0,1,3]},i=a.block(t,n,0,e.E),r=R.side(a,t,I);for(let s of[4.6,r.L-4.6])ft(a,n,r,s,4,i,[["sq",7.6,2.6,{win:_(bt,{arch:1}),corn:.4}],["pyr",7.6,4.4,{t:2.6,bow:-.55,c:[.1,.105,.115],k:m.slate}],["sq",2.6,.5,{c:[.4,.4,.38]}]])},merchants(a,t,e){let n={front:[I],mat:w(Pn,m.brick),trim:[.6,.58,.52],fl:[5,4.7,4.6],mats:[w([.52,.5,.44],m.rust)],bay:3.6,odd:1,row:_(V,{w:1.3}),rows:{0:_(H,{w:2.3,h:3.6})},frows:{1:_(V,{w:1.8,d:1.4}),2:_(V,{w:1.8,d:1.4})},col:[{f0:1,f1:1,r:.3,t:"dor",two:1,ent:.5},{f0:2,f1:2,r:.28,t:"cor",two:1,ent:.5}],corn:[[0,.5,.45],[1,.5,.45],[2,.8,.7]],quoin:1,par:"none",roof:{h:2.6,d:5,ov:.5,c:[.36,.34,.33],k:m.slate,rim:0}},i=a.block(t,n,0,e.E),r=R.side(a,t,I);for(let s of[3.1,r.L-3.1])a.pediment(r,s-3,s+3,i,1.7,.7,n.trim,m.plain)},hsbc(a,t,e){let n={front:[I],mat:w([.6,.575,.5]),trim:[.68,.655,.585],fl:[6.2,4.9,4.8,4.8,4.4],mats:[w([.56,.535,.465],m.rust)],bay:4,odd:1,row:_(V,{w:1.6}),rows:{0:_(V,{w:1.7,h:3.6,s:.8}),1:_(V,{w:1.6,ped:3}),4:_(O,{h:1.9})},frows:{0:(c,h)=>Math.abs(c+.5-h/2)<2?_(H,{w:2.9,h:5,s:.1}):_(V,{w:1.7,h:3.6,s:.8})},mid:{n:7,d:1.6},col:{f0:1,f1:3,n:5,r:.62,t:"cor",ent:1.3,two:0},corn:[[0,.6,.5],[3,1,.9],[4,.8,.7]],par:"bal",flood:[0,1,4]},i=a.block(t,n,0,e.E),r=R.side(a,t,I),s=r.L/2;a.box(r,s-13,s+13,i,i+2,-18,1.2,n.mat[0],m.ash,{bk:1}),a.pediment(r,s-10,s+10,i+1.2,3,1.4,n.trim,m.plain);let[o,l]=r.xy(s,-14);a.tower(o,l,i+1.5,kt(r),[["sq",27,3.4,{corn:.6}],["cyl",21,8.4,{cols:{r:.5,o:.9},win:_(V,{w:1.5,h:5,s:1.2}),corn:1.3,ct:1}],["cyl",18.6,1.8,{corn:.3}],["dome",18,10.5,{c:[.58,.555,.48],k:m.plain,rib:16,fin:5}]],n)},customs(a,t,e){let n={front:[I],mat:w([.5,.47,.405]),trim:[.57,.54,.475],fl:[6.8,5,4.6,4.5,4.5,4.5,4.4,4.2],mats:[w([.47,.44,.38],m.rust),w([.47,.44,.38],m.rust)],bay:4,odd:1,row:O,rows:{0:_(V,{w:1.8,h:4.4}),7:_(O,{h:1.8})},pil:{f0:2,f1:6,w:1,d:.35},corn:[[1,.9,.8],[6,1,.9],[7,.8,.6]],ph:1.4,flood:[0,2,7]},i=a.block(t,n,0,e.E),r=R.side(a,t,I),s=r.L/2;for(let p of[-7.2,-2.5,2.5,7.2])a.column(r,s+p,1.9,.2,9.6,.85,n.trim,m.plain,"dor");a.box(r,s-9,s+9,9.6,11.8,0,3.1,n.trim,m.plain);let[o,l]=R.mid(t),c=kt(r),h=_(O,{h:2.4}),u=r.xy(s,-11);a.tower(u[0],u[1],i,c,[["sq",19,7.5,{n:5,win:h,corn:.8}],["sq",14.5,7,{n:3,win:h,corn:.7}],["sq",11.6,12,{clock:3,cy:.55,corn:.9,ct:.9}],["sq",9,5.4,{n:2,win:_(V,{w:1.5,h:3.8,s:.6}),corn:.6}],["sq",6.6,3.6,{n:1,win:_(V,{w:1.3,h:2.5,s:.5}),corn:.5}],["pyr",5.2,3.4,{t:1}],["pole",.25,8,{c:[.5,.5,.5],k:m.metal,flag:1}]],n)},comm(a,t,e){let n={front:[I,B,nt],mat:w([.76,.75,.7],m.plain),trim:[.8,.79,.745],fl:[5.8,4.2,4.2,4.2,4.2,4.2],bay:3.5,odd:1,row:_(O,{w:1.5,h:2.2,sur:0}),rows:{0:_(V,{w:1.4,h:3.4,sur:0})},pil:{f0:0,f1:5,w:1,d:.55},corn:[],ph:1.6,flood:[0]},i=a.block(t,n,0,e.E),r=R.side(a,t,I),s=r.L/2;[[12.5,2.6],[8.6,4.4],[4.6,6.4]].forEach(([o,l],c)=>a.box(r,s-o/2,s+o/2,i,i+l,-2.4,.6+c*.12,n.mat[0],m.plain,{bk:1})),a.box(r,s-5.6,s+5.6,0,7.4,0,1.1,[.018,.018,.02],m.polish);for(let o of[-2.9,0,2.9])a.box(r,s+o-1.1,s+o+1.1,.1,5.6,1,1.2,[.62,.42,.14],m.gold);ft(a,n,r,s,1.2,i+6.4,[Tt])},russo(a,t,e){let n={front:[I],mat:w([.74,.725,.67],m.plain),trim:[.8,.785,.73],fl:[5.2,4.8,4.6],mats:[w([.68,.665,.61],m.rust)],bay:4.2,odd:1,row:_(O,{ped:1,h:2.5}),rows:{0:_(H,{w:2.3}),2:_(O,{ped:3})},col:{f0:1,f1:2,n:3,r:.5,t:"ion",ent:.9},pil:{f0:1,f1:2,w:.8,d:.22,cap:1},corn:[[0,.5,.5],[2,1,.9]],par:"bal",flood:[0,1]},i=a.block(t,n,0,e.E),r=R.side(a,t,I);a.box(r,r.L/2-7,r.L/2+7,i,i+2.4,-4,.2,n.mat[0],m.plain,{bk:1})},taiwan(a,t,e){let n={front:[I,B,nt],mat:w([.58,.57,.525]),trim:[.66,.65,.605],fl:[5.2,4.8,4.8,4],bay:4,row:_(V,{w:1.7,d:.4}),rows:{0:_(V,{w:1.8,h:3.7,s:.7}),3:_(O,{w:1.6,h:1.9})},col:{f0:0,f1:2,r:.62,t:"cor",ent:1.4,b:.9,all:0},corn:[[2,.9,.8],[3,.6,.5]],ph:1.5,flood:[0,3]},i=a.block(t,n,0,e.E),r=R.side(a,t,I);a.pediment(r,1,r.L-1,i+1.2,2.2,.1,n.trim,m.plain)},ncdn(a,t,e){let n={front:[I],mat:w([.56,.54,.485]),trim:[.64,.62,.565],fl:[5.6,4.6,4.3,4.2,4.2,4.2,4.2,4.2,3.8],mats:[w([.52,.5,.445],m.rust),w([.52,.5,.445],m.rust)],bay:3.3,odd:1,row:O,rows:{0:_(H,{w:2.1,h:3.9}),6:_(V,{d:.5}),7:_(V,{d:.5,arch:1})},col:{f0:6,f1:7,n:3,r:.38,t:"ion",ent:.8},pil:{f0:2,f1:5,w:.7,d:.2},corn:[[1,.6,.5],[5,.7,.6],[7,1,.9],[8,.6,.5]],par:"bal",flood:[0,2,6]},i=a.block(t,n,0,e.E),r=R.side(a,t,I);for(let s of[3,r.L-3])ft(a,n,r,s,3,i,[["sq",5.4,3,{win:bt,corn:.4}],...Si(4.8,6.6,[.5,.48,.42])])},chartered(a,t,e){let n={front:[I],mat:w([.56,.545,.5]),trim:[.64,.625,.58],fl:[5.4,4.7,4.6,4.6,3.8],mats:[w([.53,.515,.47],m.rust)],bay:3.7,odd:1,row:O,rows:{0:_(V,{w:1.9,h:3.6,s:.6}),1:_(O,{ped:1}),4:_(O,{h:1.6})},frows:{1:(o,l)=>Math.abs(o+.5-l/2)<2?_(V,{w:2.6,h:4.5,s:.1,g:4,sur:0,d:1.2}):_(O,{ped:1}),2:(o,l)=>Math.abs(o+.5-l/2)<2?_(V,{w:2.6,h:4.5,s:.05,g:4,sur:0,d:1.2}):O,3:(o,l)=>Math.abs(o+.5-l/2)<2?_(V,{w:2.6,h:3.9,s:.05,g:4,sur:0,d:1.2}):O},col:{f0:1,f1:3,n:3,r:.56,t:"ion",ent:1.1},corn:[[0,.5,.45],[3,.9,.8],[4,.6,.5]],ph:.8,flood:[0,1,4]},i=a.block(t,n,0,e.E),r=R.side(a,t,I),s=r.L/2;a.box(r,s-8.5,s+8.5,i,i+2.6,-3,.1,n.mat[0],m.ash,{bk:1}),a.pediment(r,s-7.5,s+7.5,i+2.6,1.8,.1,n.trim,m.plain),ft(a,n,r,s,1.5,i+4.4,[Tt])},palace(a,t,e){let n=[.72,.695,.62],i=[.98,.62,.5],r={front:[I,nt],mat:w(n,m.plain),trim:i,tk:m.brick,fl:[5,4.3,4.3,4.3,4.3,4.2],mats:[w([.46,.445,.4],m.rust)],bay:3.9,odd:1,row:_(tt,{ped:1,sur:.26,h:2.1}),rows:{0:_(H,{w:2.5,h:3.7}),1:_(tt,{sur:.3}),5:_(tt,{arch:1,sur:.2})},pil:[{f0:1,f1:5,w:.95,d:.24,c:i,k:m.brick}],corn:[[0,.4,.4],[1,.32,.3],[2,.32,.3],[3,.32,.3],[4,.4,.35],[5,.9,.8]],ph:1.2,flood:[0,1,3,5]},s=a.block(t,r,0,e.E),o=R.side(a,t,nt),l=R.side(a,t,I);((u,p)=>{a.box(u,p-4.6,p+4.6,s,s+3.6,-5,.35,i,m.brick,{bk:1});let f={trim:i,tk:m.brick};a.cell(u,p-2,p+2,s+.3,s+3.4,.38,{w:3.2,h:2.6,s:.3,arch:1,g:2},i,m.brick,f),a.pediment(u,p-4.7,p+4.7,s+3.6,2.5,.4,i,m.brick)})(o,o.L*.52);let h={mat:[i,m.brick],trim:n};for(let u of[[1,1],[1,-1]]){let[p,f]=R.corner(t,u,3.6);a.tower(p,f,s,0,[["oct",6.6,4.6,{win:_(bt,{w:1.1,h:2.2,arch:1}),corn:.5}],["dome",6.2,2.6,{c:[.5,.32,.27],k:m.metal,rib:8,fin:1.6}]],h)}ft(a,h,o,o.L*.9,4,s,[["sq",6,3.6,{n:2,win:_(bt,{arch:1}),corn:.5}],["pyr",6.8,2,{c:Pn,k:m.tile}]])},peace(a,t,e){let n=[.52,.445,.345],i={front:[I,B],mat:w(n),trim:[.58,.505,.4],fl:[6.2,4.4,4,4,4,4,4,4,4,4],mats:[w([.48,.41,.315],m.ash)],bay:3.9,row:_(tt,{sur:0,w:1,h:2}),rows:{0:_(pt,{w:2.5,h:4.2}),1:_(tt,{sur:0,w:1.1,h:2.5})},corn:[[0,.3,.5],[1,.22,.3]],ph:1.3,flood:[0,4,8]},r=a.block(t,i,0,e.E),s=R.side(a,t,I),o=s.L/2,l=kt(s),c=s.xy(o,-12.5),h=_(tt,{sur:0,w:1,h:2}),u=a.tower(c[0],c[1],r,l,[["sq",Math.min(19,s.L-1),7.8,{d:24,fl:[3.9,3.9],n:5,win:h,corn:.4}],["sq",16.5,4.6,{d:21,n:4,win:h,corn:.4}]],i);a.cell(a.frame(s.xy(o-2.2,.12),s.xy(o+2.2,.12)),0,4.4,r+.6,r+7,0,{w:3,h:5.4,s:.5,arch:1,d:1.2,g:2},n,m.ash,i),a.tower(c[0],c[1],u,l,[["sq",13.5,2.6,{d:17,corn:.5,ct:.5}],["pyr",13.2,18.5,{d:16.5,t:2.6,c:Ln,k:m.metal}],["sq",3,2.2,{c:[.25,.09,.06],k:m.metal,corn:.3}],["pyr",2.6,1.4,{c:Ln,k:m.metal,t:.4}],Tt],i);let p=a.square(c[0],c[1],13.2,16.5,l);for(let d=0;d<4;d++){let g=p[d],v=1.3/13.2;a.fl=1;let x=u+2.6;a.quad([g[0],x,-g[1]],[g[0]+.35,x,-g[1]],[c[0]+(g[0]-c[0])*v+.35,x+18.5,-(c[1]+(g[1]-c[1])*v)],[c[0]+(g[0]-c[0])*v,x+18.5,-(c[1]+(g[1]-c[1])*v)],[.28,.08,.05],m.metal)}let f=R.side(a,t,B);a.sign(s,o,7,1.5,.5,7)},boc(a,t,e){let n=[.53,.5,.44],i={front:[I,B,nt],mat:w(n),trim:[.6,.57,.51],fl:[6,4,...vt(9,3.6)],bay:2.9,odd:1,row:_(O,{w:1.15,h:1.9,sur:0}),rows:{0:_(V,{w:1.5,h:4,sur:0})},pil:{f0:1,f1:10,w:.9,d:.28,c:n,k:m.ash},corn:[[0,.3,.4],[10,.35,.5]],ph:1,flood:[0,5,9]},r=a.block(t,i,0,e.E),s=R.side(a,t,I),o=kt(s),l=R.mid(t),c=s.L,h=a.tower(l[0],l[1],r,o,[["sq",c*.8,14.4,{d:24,fl:vt(4,3.6),n:5,win:_(O,{w:1.1,h:1.9,sur:0}),corn:.3}],["sq",c*.7,2.4,{d:22,corn:.9,ct:.9}]],i);a.roof(a.square(l[0],l[1],c*.7,22,o),{trim:i.trim,roof:{h:7.2,d:6.4,ov:1.9,c:[.05,.2,.24],k:m.glaze,k2:m.glaze,rim:0}},h);for(let u of[-1,0,1])a.box(s,c/2+u*2.4-.9,c/2+u*2.4+.9,r+2,r+13,.1,.2,[.03,.034,.036],m.polish)},specie(a,t,e){let n={front:[I],mat:w([.6,.58,.53]),trim:[.67,.65,.6],fl:[5.4,4.6,4.3,4.3,4.2,4],mats:[w([.57,.55,.5],m.rust)],bay:3.5,odd:1,row:O,rows:{0:_(V,{w:1.7,h:3.8,s:.5}),1:_(O,{ped:3}),5:_(O,{h:1.9})},frows:Object.fromEntries([1,2,3,4].map(r=>[r,(s,o)=>Math.abs(s+.5-o/2)<2?_(V,{w:1.9,h:3.4,s:.4,d:.8,sur:0}):O])),col:{f0:1,f1:4,n:3,r:.52,t:"ion",ent:1.2},corn:[[0,.5,.45],[4,.9,.8],[5,.7,.6]],ph:1.4,flood:[0,1,5]},i=a.block(t,n,0,e.E);ft(a,n,R.side(a,t,I),R.side(a,t,I).L/2,1,i+1,[Tt])},yangtze(a,t,e){let n={front:[I],mat:w([.5,.475,.42]),trim:[.58,.555,.5],fl:[5.4,4.4,4.2,4.2,4.2,4.2,4.2],mats:[w([.47,.445,.39],m.rust),w([.47,.445,.39],m.rust)],bay:3.3,odd:1,row:tt,rows:{0:_(H,{w:2.2}),5:_(V,{d:1,w:1.6}),6:_(V,{d:1,w:1.6})},col:{f0:5,f1:6,n:3,r:.36,t:"ion",two:1,ent:.7},corn:[[1,.6,.5],[4,.7,.6],[6,1.1,.9]],ph:1.6,flood:[0,2,5]},i=a.block(t,n,0,e.E),r=R.side(a,t,I);a.box(r,r.L*.3,r.L*.7,i,i+2.8,-3,0,n.mat[0],m.ash,{bk:1}),ft(a,n,r,r.L/2,1.4,i+2.8,[Tt])},jardine(a,t,e){let n={front:[I,B],mat:w([.52,.495,.44]),trim:[.6,.575,.52],fl:[5.4,4.5,4.3,4.3,4.3,4.2,4],mats:[w([.49,.465,.41],m.rust),w([.49,.465,.41],m.rust)],bay:4,odd:1,row:_(O,{w:1.5}),rows:{0:_(H,{w:2.5,h:4}),1:O,5:_(tt,{}),6:_(tt,{h:1.8})},frows:Object.fromEntries([2,3,4].map(o=>[o,(l,c)=>Math.abs(l+.5-c/2)<3?_(V,{w:2,h:3.3,s:.5,d:1,sur:0}):_(O,{w:1.5})])),col:{f0:2,f1:4,n:5,r:.55,t:"cor",ent:1.1},pav:{n:2,d:.5},corn:[[1,.7,.6],[4,1.1,1],[6,.9,.8]],par:"bal",flood:[0,2,5]},i=a.block(t,n,0,e.E),r=R.side(a,t,I),s=r.L/2;a.box(r,s-12,s+12,i,i+3.6,-9,-1.5,n.mat[0],m.ash,{bk:1}),a.box(r,s-7,s+7,i+3.6,i+7,-8,-2,n.mat[0],m.ash,{bk:1});for(let o of[-9.5,-5,0,5,9.5])a.cell(a.frame(r.xy(s+o-1.2,-1.45),r.xy(s+o+1.2,-1.45)),0,2.4,i+.3,i+3.3,0,bt,n.mat[0],m.ash,n);ft(a,n,r,s,4,i+7,[Tt])},glen(a,t,e){let n={front:[I,B],mat:w([.49,.46,.4]),trim:[.56,.53,.47],fl:[5.4,4.5,4.2,4.2,4.2,4.2,4],mats:[w([.46,.43,.37],m.rust),w([.46,.43,.37],m.rust)],bay:3.6,odd:1,row:tt,rows:{0:_(H,{w:2.2}),6:_(tt,{arch:1,h:2.1})},pav:{n:1,d:.5},corn:[[1,.6,.5],[5,.9,.8],[6,.6,.5]],ph:1.2,flood:[0,2,5]},i=a.block(t,n,0,e.E),r=R.side(a,t,I);ft(a,n,r,r.L*.5,6,i,[["sq",11,4.6,{n:3,win:_(bt,{arch:1}),corn:.5}],["oct",8.4,4.4,{win:_(H,{w:1.5,h:2.8,key:0}),corn:.6}],["dome",7.4,3.2,{c:[.42,.395,.34],k:m.plain,rib:8}],Tt])},indosuez(a,t,e){let n={front:[I],mat:w([.66,.635,.575]),trim:[.73,.705,.645],fl:[6.2,5,4.7],mats:[w([.62,.595,.535],m.rust)],bay:4,odd:1,row:_(O,{ped:2,h:2.5}),rows:{0:_(H,{w:2.4,h:4.6,s:.6}),2:_(O,{ped:3})},col:{f0:1,f1:2,n:3,r:.48,t:"ion",ent:1},pil:{f0:1,f1:2,w:.85,d:.24,cap:1},corn:[[0,.6,.5],[2,1.1,1]],par:"bal",flood:[0,1]},i=a.block(t,n,0,e.E);ft(a,n,R.side(a,t,I),R.side(a,t,I).L/2,1,i,[Tt])},consulate(a,t,e){let n={front:[I,B,nt,at],mat:w([.7,.62,.46],m.plain),trim:[.76,.69,.55],fl:[5,4.8],bay:3.9,row:_(O,{arch:2,h:2.6}),rows:{0:_(H,{w:2.3,h:3.7,s:.2,d:1})},pil:{f0:0,f1:1,w:.6,d:.18,cap:1},corn:[[0,.35,.35],[1,.6,.5]],par:"none",roof:{h:3,d:6,ov:.8,c:[.34,.345,.35],k:m.slate,rim:0}};a.block(t,n,0,e.E)},astor(a,t,e){let n={front:[I,B,at,nt],mat:w([.56,.545,.5],m.plain),trim:[.66,.645,.6],fl:[5.2,4.5,4.3,4.3,4.2],mats:[w([.5,.485,.44],m.rust)],bay:3.8,row:_(O,{ped:3}),rows:{0:_(H,{w:2.2}),1:_(O,{ped:2,bal:.4}),3:_(H,{w:1.8,h:2.9,s:.7}),4:_(tt,{h:1.9})},pil:{f0:1,f1:3,w:.6,d:.24,cap:1},corn:[[0,.45,.4],[3,.9,.8],[4,.6,.5]],par:"bal",flood:[0,1,4]},i=a.block(t,n,0,e.E),[r,s]=R.corner(t,[-1,-1],4.5);a.tower(r,s,i,.2,[["cyl",8,4.4,{win:_(bt,{w:1.1,arch:1,h:2.3}),corn:.6}],["dome",7.2,3.6,{c:[.46,.45,.41],k:m.metal,rib:8,fin:2}],Tt],n);for(let o of[B,I]){let l=R.side(a,t,o);a.pediment(l,l.L*.5-5,l.L*.5+5,i,2.2,.7,n.trim,m.plain)}},russia(a,t,e){let n={front:[I,B,at,nt],mat:w([.6,.59,.55],m.plain),trim:[.7,.69,.65],fl:[4.8,4.6,4.4],mats:[w([.52,.51,.47],m.rust)],bay:3.9,row:_(O,{ped:1}),rows:{0:_(H,{w:1.9,h:3.1}),2:_(tt,{})},corn:[[0,.4,.35],[2,.9,.7]],quoin:1,par:"none",roof:{h:5.6,d:2.6,c:[.62,.46,.42],k:m.tile,k2:m.plain,dorm:{every:5,w:1.6,h:2.2}}},i=a.block(t,n,0,e.E),[r,s]=R.corner(t,[-1,-1],4);a.tower(r,s,i,.2,[["oct",6,5,{win:_(bt,{w:1,h:2.3,arch:1}),corn:.5}],["dome",5.6,3.6,{c:Ln,k:m.metal,rib:8,fin:3}]],n);let o=R.side(a,t,B);a.pediment(o,o.L/2-4,o.L/2+4,i,2.4,.6,n.trim,m.plain)},broadway(a,t,e){let n=[.98,.8,.6],i={front:[I,B,nt,at],mat:w(n,m.brick),trim:[.6,.52,.4],fl:[4.6,...vt(10,3.7)],mats:[w([.5,.44,.35])],bay:3.5,row:_(O,{w:1.5,h:1.8,sur:0}),rows:{0:_(pt,{})},corn:[[0,.25,.3]],ph:1.4,flood:[0,5,10]},r=a.block(t,i,0,e.E);for(let[s,o]of[[.8,3],[.62,3],[.42,2]])r=a.block(R.scale(t,s),_(i,{fl:vt(o,3.7),mats:null,rows:null}),r);ft(a,i,R.side(a,t,B),R.side(a,t,B).L/2,18,r,[["sq",6,3,{}]])},riverside(a,t,e){let n=[.6,.5,.38],i={front:[I,B,nt,at],mat:w(n,m.plain),trim:[.5,.4,.29],fl:[4.4,...vt(9,3.6)],mats:[w([.46,.42,.36])],bay:3.7,row:_(Jt,{w:.8,h:1.8,sur:0}),rows:{0:_(pt,{})},corn:[[0,.3,.35],...[1,3,5,7].map(o=>[o,.1,.7]),[9,.4,.4]],ph:1.3,flood:[0,5]},r=a.block(t,i,0,e.E),s=R.mid(t);a.tower(s[0],s[1],r,0,[["cyl",9,5,{win:_(O,{w:1.1}),corn:.6}],["cyl",6.4,3.6,{win:bt,corn:.5}],["dome",5.6,1.8,{c:[.5,.42,.32],k:m.plain}],Tt],i)},metropole:(a,t,e)=>Nn(a,t,e,[.52,.46,.36],11),hamilton:(a,t,e)=>Nn(a,t,e,[.54,.48,.375],11),jianshe:(a,t,e)=>Nn(a,t,e,[.55,.51,.43],14),heroes(a,t,e){let n=R.mid(t),i=[.5,.47,.42];a.lathe(n[0],n[1],0,[[15,0],[15,.5],[13,.5],[13,1],[11,1],[11,1.6]],[.55,.52,.47],m.ash,40),a.lathe(n[0],n[1],1.6,[[10.8,0],[.1,.02]],[.5,.48,.44],m.plain,40);for(let r=0;r<3;r++){let s=r*2*$t/3+.5,o=Math.cos(s),l=Math.sin(s),c=(p,f,d)=>[n[0]+o*p-l*f,d,-(n[1]+l*p+o*f)],h=[[7.4,-2.1],[7.4,2.1],[2.2,.9],[2.2,-.9]],u=[[2.1,-1.2],[2.1,1.2],[.35,.5],[.35,-.5]];for(let p=0;p<4;p++){let f=(p+1)%4,d=h[p],g=h[f],v=u[f],x=u[p],S=M=>60-(2.1-M)*1.5;a.quad(c(d[0],d[1],1.6),c(g[0],g[1],1.6),c(v[0],v[1],S(v[0])),c(x[0],x[1],S(x[0])),i,m.ash)}a.quad(c(2.1,-1.2,60),c(2.1,1.2,60),c(.35,.5,57.4),c(.35,-.5,57.4),i,m.plain)}},wingon(a,t,e){let n={front:[nt,I],mat:w([.72,.645,.5],m.plain),trim:[.8,.73,.6],fl:[5.6,4.6,4.4,4.4,4.4,4.2],bay:4.2,row:_(tt,{h:2.3,sur:.16}),rows:{0:_(pt,{w:3.5,h:4.3}),1:_(tt,{h:2.5,ped:3,bal:.5}),4:_(tt,{arch:1,h:2.5}),5:_(tt,{h:1.9})},pil:{f0:1,f1:4,w:.9,d:.34,cap:1},corn:[[0,.6,.5],[4,1.2,1],[5,.6,.5]],par:"bal",flood:[0,1,3,5]},i=R.bow(t,[.7,.7],9,8),r=a.block(i,n,0),[s,o]=R.corner(i,[1,1],6);a.tower(s,o,r,0,[["cyl",9,4.2,{win:_(bt,{w:1.1,h:2.4,arch:1}),cols:{r:.28,o:.3},corn:.6}],["dome",8,2.8,{c:[.7,.625,.485],k:m.plain,rib:8,fin:2}]],n);let l=R.side(a,t,nt),c=R.side(a,t,I);a.sign(l,l.L*.55,r+1.4,3.4,.2,0,1),a.sign(c,c.L*.5,r+1.4,3.4,.2,0,1)},sincere(a,t,e){let n={front:[B,I],mat:w([.64,.57,.445],m.plain),trim:[.72,.65,.53],fl:[5.4,4.6,4.5,4.5,4.5,4.4],bay:4.3,row:_(Jt,{w:.9,h:2.3}),rows:{0:_(pt,{w:3.5,h:4.2}),1:_(Jt,{h:2.5,bal:.4}),4:_(H,{w:2.4,h:3,s:.7}),5:_(tt,{h:1.9})},pil:{f0:1,f1:4,w:.8,d:.28,cap:1},corn:[[0,.5,.45],[3,.35,.35],[4,1,.9],[5,.5,.45]],par:"bal",flood:[0,1,4]},i=a.block(t,n,0),[r,s]=R.corner(t,[1,-1],6.5);a.tower(r,s,i,0,[["sq",9.4,6,{n:2,win:_(H,{w:1.7,h:4,s:.6}),cols:{r:.36,n:2,o:.4},corn:.8}],["oct",7.6,5.6,{win:_(H,{w:1.4,h:3.8,s:.5,key:0}),cols:{r:.26,o:.3},corn:.6}],["oct",5.8,4.8,{win:_(H,{w:1.1,h:3.2,s:.5,key:0}),cols:{r:.2,o:.24},corn:.5}],["oct",4.2,4,{win:_(H,{w:.9,h:2.6,s:.4,key:0}),corn:.4}],["dome",3.6,2.6,{c:[.6,.53,.41],k:m.plain,rib:8,fin:8}]],n);let o=R.side(a,t,B);a.sign(o,o.L*.45,i+1.3,3,.2,1,1)},sunsun(a,t,e){let n={front:[B],mat:w([.68,.64,.55],m.plain),trim:[.75,.71,.62],fl:[5.4,4.5,4.3,4.3,4.3,4.2],bay:4,odd:1,row:_(O,{w:2.1,h:2,sur:0,g:1}),rows:{0:_(pt,{w:3.3,h:4.2})},pil:{f0:1,f1:5,w:.55,d:.3},corn:[[0,.4,.4],[5,.3,.3]],ph:1.5,flood:[0,1,4]},i=a.block(t,n,0),r=R.side(a,t,B),s=r.L/2;ft(a,n,r,s,4.5,i,[["sq",9.6,5,{n:2,win:_(V,{w:1.4,h:3.4,s:.7,sur:0}),corn:.3}],["sq",7,5,{n:2,win:_(V,{w:1,h:3.6,s:.7,sur:0}),corn:.3}],["sq",4.6,4.4,{n:1,win:_(V,{w:1,h:3,s:.6,sur:0}),corn:.25}],["sq",2.6,4,{}],["pole",.4,9,{c:[.6,.6,.6],k:m.metal}]]),a.sign(r,s-15,i+1.6,3,.2,2,1),a.sign(r,s+15,i+1.6,3,.2,2,1)},sunco(a,t,e){let n=[.76,.655,.47],i={front:[B,at,I],mat:w(n,m.plain),trim:[.8,.7,.52],fl:[5.6,...vt(7,4.3)],mats:[w([.05,.045,.04],m.polish)],bay:4.1,row:_(tt,{w:1.35,h:2.2,sur:0,gap:.35}),rows:{0:_(pt,{w:3.4,h:4.3})},pil:{f0:1,f1:7,w:.7,d:.3,c:n,k:m.plain},corn:[[0,.9,.35]],ph:1.8,flood:[0,1,5]},r=R.bow(t,[-.7,-.7],7,6),s=a.block(r,i,0,null),[o,l]=R.corner(r,[-1,-1],9),c=a.tower(o,l,s,Math.PI/4,[["sq",17,4,{n:5,win:_(O,{w:1.5,sur:0}),corn:0}],["sq",11,3,{}]],i),h=a.frame([o-6.5+2.4,l-2.4-6.5+4],[o-2.4+4,l-6.5-2.4]),u=a.frame([o-6.2,l+.2-2],[o+.2-2,l-6.2]);a.sign(u,u.L/2,s+4.4,3,1.4,3,1),a.sign(R.side(a,t,B),14,5.9,1.2,1,3)},pacific(a,t,e){let n={front:[B],mat:w([.52,.47,.395]),trim:[.6,.55,.475],fl:[5.4,4.5,4.2,4.2,4.2,4.2,4.2,4],mats:[w([.48,.43,.36],m.rust),w([.48,.43,.36],m.rust)],bay:3.9,odd:1,row:tt,rows:{0:_(H,{w:2.5,h:4}),6:_(H,{w:1.9,h:2.8,s:.7}),7:_(tt,{h:1.7})},pav:{n:3,d:2.4},pil:{f0:2,f1:5,w:.7,d:.25},corn:[[1,.7,.6],[5,.6,.5],[6,1,.9],[7,.5,.4]],ph:1.3,flood:[0,2,6]},i=a.block(t,n,0),r=R.side(a,t,B),s=r.L/2;for(let o of[-4,-1.35,1.35,4])a.column(r,s+o,1.1,.3,9.2,.55,n.trim,m.plain,"dor");a.box(r,s-5.2,s+5.2,9.2,10.4,0,1.9,n.trim,m.plain),ft(a,n,r,s,8,i,[["sq",9.5,6,{n:2,win:_(H,{w:1.7,h:3.6,s:.7}),corn:.7}],["oct",7.4,6,{win:_(H,{w:1.3,h:4,s:.6,key:0}),cols:{r:.3,o:.34},corn:.6}],["cyl",4.8,3,{win:_(bt,{w:.5,sur:0}),corn:.4}],["dome",4.4,2.8,{c:[.42,.38,.31],k:m.metal,rib:8,fin:6}]]),a.sign(r,s,10.6,1.6,1.5,8)},grand(a,t,e){let n=[.72,.615,.42],i={front:[B],mat:w(n,m.plain),trim:[.6,.5,.33],fl:[5.2,4,4,4],mats:[w([.05,.045,.04],m.polish)],bay:5,row:_(O,{w:3.6,h:1.5,s:1.2,sur:0,g:1}),rows:{0:_(pt,{w:4.2,h:4})},corn:[[0,1.6,.5],[1,.22,.25],[2,.22,.25],[3,.3,.3]],ph:1.4,flood:[0,1,2,3]},r=a.block(t,i,0),s=R.side(a,t,B),o=s.L*.62;a.box(s,o-1.9,o+1.9,5.4,31,-2.4,2.1,[.7,.74,.72],m.curtain,{bk:1}),a.box(s,o-2.3,o-1.9,5.4,32,-2.6,2.3,n,m.plain,{bk:1}),a.box(s,o+1.9,o+2.3,5.4,32,-2.6,2.3,n,m.plain,{bk:1}),[[3.6,23],[5.2,20],[6.8,18]].forEach(([l,c])=>a.box(s,o+l-.5,o+l+.5,5.4,c,-2,1.1,n,m.plain,{bk:1})),a.sign(s,o-9,r+1.6,2.8,.2,4,1),a.sign(s,o,6,1.5,2.9,4)},wukang(a,t,e){let n=[1.22,.74,.58],i=[.56,.53,.465],r={front:[I,B,nt,at],mat:w(n,m.brick),trim:[.62,.59,.525],fl:[4.8,3.9,3.55,3.55,3.55,3.55,3.55,3.7],mats:{0:w(i,m.rust),1:w(i),7:w(i,m.plain)},bay:3.5,row:_(tt,{w:1,h:2,sur:.1,bal:.38,bs:1,bc:n,bk:m.brick,bd:1}),rows:{0:_(H,{w:2.7,h:3.9,s:.05,d:1.6}),1:_(tt,{h:2}),2:_(tt,{h:2.1,ped:1,sur:.16,bal:0}),7:_(O,{w:1.5,h:2,sur:.1})},corn:[[1,.8,.55],[6,1.25,.7],[7,.9,.6]],ph:.9,flood:[0,2,5,7]},s=R.bow(t,[-.72,-.69],9,6),o=a.block(s,r,0,null),l=s.length,c=r.fl.slice(0,7).reduce((h,u)=>h+u,0);for(let h=0;h<l;h++){let u=a.frame(s[h],s[(h+1)%l]);if(u.L>.4&&(a.box(u,0,u.L,c+.85,c+.95,1.1,1.2,[.03,.03,.03],m.metal,{bk:1}),a.near))for(let p=.1;p<u.L;p+=.22)a.box(u,p,p+.03,c,c+.85,1.14,1.17,[.03,.03,.03],m.metal,{nt:1,nb:1})}},cathay(a,t,e){let n=[.86,.55,.43],i={front:[nt,I],mat:w(n,m.brick),trim:[.62,.57,.48],fl:[4.8,4,4,3.4],mats:[w([.1,.09,.08],m.polish)],bay:3.4,row:_(O,{w:1.1,h:2.4,sur:0}),rows:{0:_(pt,{w:2.7,h:3.6})},pil:{f0:1,f1:3,w:.7,d:.36},corn:[[0,1.3,.45]],ph:1.4,flood:[0,1]},r=a.block(t,i,0,e.E),[s,o]=R.corner(t,[1,1],5.5);a.tower(s,o,0,0,[["sq",10.4,r+2.5,{c:n,k:m.brick}],["sq",7.8,4,{c:n,k:m.brick}],["sq",5.2,4,{c:[.62,.57,.48],k:m.plain}],["sq",2.8,3.6,{c:[.62,.57,.48],k:m.plain}],["pole",.5,7,{c:[.6,.6,.6],k:m.metal}]],i);let l=a.frame([s-5.2,o+5.2],[s+5.2,o+5.2]),c=a.frame([s+5.2,o+5.2],[s-5.2,o+5.2]),h=a.frame([s+5.2,o-5.2],[s+5.2,o+5.2]);for(let u of[c,h]){for(let p of[-3.4,-1.7,0,1.7,3.4])a.box(u,5.2+p-.28,5.2+p+.28,5,r+4,0,.5,i.trim,m.plain);a.sign(u,5.2,6,1.5,.8,5)}},grosvenor(a,t,e){let n=[.95,.62,.48],i={front:[I,B,nt,at],mat:w(n,m.brick),trim:[.66,.61,.52],fl:[4.6,...vt(11,3.5)],mats:[w([.6,.56,.48])],bay:3.5,row:_(O,{w:1.6,h:1.8,sur:0,g:1}),rows:{0:_(O,{w:1.8,h:2.6})},pil:{f0:1,f1:11,w:.6,d:.25,every:2},corn:[[0,.3,.3]],ph:1.6,flood:[0,6]},r=a.block(t,i,0,e.E);r=a.block(R.scale(t,.72),_(i,{fl:vt(3,3.5),mats:null,rows:null,pil:{f0:0,f1:2,w:.6,d:.25,every:2}}),r),a.block(R.scale(t,.46),_(i,{fl:vt(3,3.5),mats:null,rows:null,pil:null}),r)},paramount(a,t,e){let n=[.74,.67,.53],i={front:[I,B],mat:w(n,m.plain),trim:[.8,.73,.59],fl:[5,4.2,4.2,4.2],mats:[w([.07,.06,.055],m.polish)],bay:3.2,row:_(O,{w:1.1,h:2.4,sur:0}),rows:{0:_(pt,{w:2.6,h:3.8})},pil:{f0:1,f1:3,w:.6,d:.4},corn:[[0,1.2,.4],[3,.25,.3]],ph:1.4,flood:[0,1]},r=a.block(t,i,0,e.E),[s,o]=R.corner(t,[1,-1],6.5);a.tower(s,o,0,0,[["cyl",14,r+1.8,{c:n,corn:.3}],["cyl",10.4,4.4,{c:n,corn:.25}],["cyl",7,4.4,{c:n,corn:.25}],["cyl",4.2,4.2,{c:[.75,.8,.8],k:m.curtain,corn:.2}],["dome",3.8,3,{c:[.7,.75,.75],k:m.curtain,fin:4}]],i);let l=a.ngon(s,o,7,16,0);for(let h=9;h<17;h++){let u=a.frame(l[h%16],l[(h+1)%16]);a.box(u,u.L/2-.4,u.L/2+.4,5.4,r+3.4,0,.5,i.trim,m.plain)}let c=a.frame([s-2,o-7.4+.8],[s+7.4-.8,o+2]);a.sign(c,c.L/2,r+2.6,2.2,2.2,6,1)},concert(a,t,e){let n={front:[B,at,nt],mat:w([.7,.655,.54]),trim:[.77,.725,.61],fl:[5.4,5,4.6],mats:[w([.66,.615,.5],m.rust)],bay:4,odd:1,row:_(O,{ped:1,h:2.4}),rows:{0:_(H,{w:2.3,h:4}),2:_(O,{h:1.9})},col:{f0:1,f1:2,n:5,r:.44,t:"ion",ent:.9},corn:[[0,.5,.45],[2,1,.9]],par:"bal",flood:[0,1]},i=a.block(t,n,0,e.E);a.sign(R.side(a,t,B),R.side(a,t,B).L/2,5.1,1.1,1.6,10)},blackstone(a,t,e){let n={front:[B,I],mat:w([.7,.685,.625],m.plain),trim:[.78,.765,.705],fl:[4.6,3.8,3.7,3.7,3.7,3.6],bay:3.8,odd:1,row:_(tt,{bal:.4}),rows:{0:_(H,{w:2,h:3.2})},pil:{f0:1,f1:4,w:.55,d:.22,cap:1},corn:[[0,.45,.4],[4,.8,.7],[5,.4,.35]],par:"bal",flood:[0,1,4]};a.block(t,n,0,e.E);let i=R.side(a,t,B),r=i.L/2;for(let s of[-4.6,-3,3,4.6])a.column(i,r+s,2.6,.2,4,.32,n.trim,m.plain,"cor");a.box(i,r-5.4,r+5.4,4,4.9,0,3.2,n.trim,m.plain)},huaihai(a,t,e){let n={front:[B,I,nt],mat:w([.74,.67,.53],m.plain),trim:[.42,.25,.17],tk:m.plain,fl:[4.4,...vt(10,3.3)],bay:3.6,row:_(O,{w:2.2,h:1.7,sur:0,g:1}),rows:{0:_(pt,{w:2.8})},corn:[[0,.5,.3],...[2,4,6,8].map(i=>[i,.12,.5]),[10,.4,.4]],ph:1.2,flood:[0,5]};a.block(t,n,0,e.E)},zikawei(a,t,e){let n={front:[B,I,nt,at],mat:w([.62,.6,.55],m.plain),trim:[.46,.3,.22],fl:[4.2,4,3.4],bay:3.3,row:_(O,{w:1.2,h:2.1,arch:2}),pil:{f0:0,f1:2,w:.45,d:.2,c:Pn,k:m.brick},corn:[[0,.2,.25],[1,.2,.25],[2,.5,.4]],par:"none",roof:{h:3.6,d:5.4,ov:.5,c:[.36,.35,.34],k:m.slate,rim:0}};a.block(t,n,0,null)},exhibition(a,t,e){let n={front:[nt,B,I,at],mat:w([.76,.69,.535],m.plain),trim:[.82,.76,.62],fl:[7,5.4,4.6],bay:5.2,odd:1,row:_(V,{w:2,h:3,arch:1}),rows:{0:_(H,{w:3.1,h:5.8,s:.2,d:1.2}),2:_(O,{h:1.9})},pil:{f0:0,f1:2,w:.8,d:.4,cap:1},corn:[[0,.5,.5],[2,1,.9]],par:"bal",flood:[0,1]},i=a.block(t,n,0,null);for(let r of e.top||[])if(r[2]<1e3){let s=R.mid(Dn(r[3]));a.tower(s[0],s[1],i,.1,[["sq",13,6,{n:2,win:_(H,{w:2.2,h:4.2,s:.7}),corn:.7}],["oct",9,5,{win:_(H,{w:1.6,h:3.4,key:0}),corn:.5}],["pyr",7,9,{round:1,c:[.72,.48,.14],k:m.gold}],["pole",.5,7,{c:[.75,.5,.15],k:m.gold}]],n)}},hknew(a,t,e){let n=[.3,.245,.19],i={front:[I,B,nt,at],mat:[n,m.plain],trim:[.44,.37,.29],fl:[5,5,5,5,...vt(9,20)],bay:3.2,row:{none:1},corn:[[3,.8,.8],[6,.5,.9],[9,.5,.9]],ph:2,flood:[0,4,8,12]},r=(c,h,u)=>c.forEach((p,f)=>{let d=a.frame(p,c[(f+1)%c.length]),g=Math.max(1,Math.round(d.L/3.4));a.fl=0,a.wall(d,.3,d.L-.3,h,u,.06,[.05,.06,.07],m.curtain),a.fl=.7;for(let v=0;v<=g;v++){let x=d.L*v/g;a.box(d,Math.max(0,x-.45),Math.min(d.L,x+.45),h,u,0,.5,n,m.plain,{nb:1})}a.fl=1}),s=a.block(t,i,0,null);r(t,20,200);let o=200;for(let[c,h]of[[.84,20],[.66,12],[.46,8]]){let u=R.scale(t,c);a.block(u,_(i,{fl:[h],corn:[[0,.5,.8]]}),o),r(u,o,o+h),o+=h}let l=R.mid(t);a.tower(l[0],l[1],o,.2,[["sq",7,5,{corn:.5}],["pyr",7,8,{t:.6,c:[.35,.3,.22],k:m.metal}],["pole",.8,25,{c:[.6,.6,.6],k:m.metal}]],i)},aurora(a,t,e){let n=[.62,.44,.16],i={trim:[.5,.4,.2],mat:[n,m.curtain]};a.block(t,{front:[at],fl:[5,5,5],mat:[[.56,.5,.4],m.ash],trim:[.6,.54,.44],bay:5,row:_(pt,{w:3.6}),corn:[[2,.6,.6]],ph:1},0,null);let r=R.scale(t,.94);a.fl=0,r.forEach((s,o)=>{let l=a.frame(s,r[(o+1)%r.length]);a.wall(l,0,l.L,15,176,0,n,m.curtain),a.box(l,0,l.L,176,185,-.6,.3,[.66,.47,.18],m.curtain,{bk:1}),a.fl=1,a.box(l,0,l.L,185,185.5,-.8,.5,[.6,.45,.2],m.metal,{bk:1}),a.fl=0}),a.fl=1,a.cap(r,183,[.2,.2,.2],m.plain),a.sign(R.side(a,r,at),R.side(a,r,at).L/2,177,7,.8,11)},plaza66(a,t,e){let n=R.mid(t),i=[.1,.17,.165],r=Math.sqrt(t.reduce((s,o,l)=>{let c=t[(l+1)%t.length];return s+o[0]*c[1]-c[0]*o[1]},0)/2/Math.PI);a.fl=0,t.forEach((s,o)=>{let l=a.frame(s,t[(o+1)%t.length]);a.wall(l,0,l.L,0,232,0,i,m.curtain)}),a.cap(t,232,[.2,.2,.2],m.plain),a.lathe(n[0],n[1],226,[[r*.98,0],[r*.98,26],[r*.9,32]],i,m.curtain,30,.3,3.9),a.lathe(n[0],n[1],226,[[r*.62,0],[r*.62,44],[r*.56,60],[r*.3,62]],[.55,.62,.6],m.curtain,30),a.fl=1},magnolia(a,t,e){let n=R.mid(t),i=R.side(a,t,B),r=kt(i),s=(l,c)=>Array.from({length:40},(h,u)=>{let p=(u+.5)/40*2*Math.PI,f=Math.cos(p),d=Math.sin(p),g=(Math.abs(f)**4+Math.abs(d)**4)**-.25,v=f*g*l,x=d*g*c*.82,S=1;return[n[0]+v*Math.cos(r)-x*Math.sin(r),n[1]+v*Math.sin(r)+x*Math.cos(r)]});a.fl=0;let o=[0,60,120,180,240,285,308,320];for(let l=0;l+1<o.length;l++){let c=p=>27+2.6*Math.sin(p/320*Math.PI)-(p>285?(p-285)*.1:0),h=s(c(o[l]),c(o[l])),u=s(c(o[l+1]),c(o[l+1]));for(let p=0;p<40;p++){let f=(p+1)%40,d=(g,v)=>v>300?v-9*Math.abs(Math.sin((g+.5)/40*2*Math.PI)):v;a.quad([h[p][0],d(p,o[l]),-h[p][1]],[h[f][0],d(f,o[l]),-h[f][1]],[u[f][0],d(f,o[l+1]),-u[f][1]],[u[p][0],d(p,o[l+1]),-u[p][1]],[.09,.13,.17],m.curtain)}}a.cap(s(24,24),306,[.2,.2,.2],m.plain),a.fl=1},convention(a,t,e){let n={front:[at,I,nt,B],mat:[[.74,.715,.65],m.plain],trim:[.8,.775,.71],fl:[6,5,5,5,5],bay:5.2,row:_(V,{w:3,h:3.4,s:.7,sur:0,g:4}),rows:{0:_(pt,{w:3.8,h:4.6})},pil:{f0:0,f1:4,w:1.5,d:1.1,cap:1},corn:[[0,.4,.5],[4,1.5,1.4]],ph:1.6,flood:[0,2]};a.block(t,n,0,null),a.fl=0;for(let i of e.top||[])if(i[0]<20&&i[2]>1e3){let r=Dn(i[3]),s=R.mid(r),o=Math.sqrt(i[2]/Math.PI)*.98,l=a.near?40:18,c=a.near?20:9,h=[];for(let u=0;u<=c;u++){let p=-$t*.3+u/c*$t*.8;h.push([Math.max(.05,Math.cos(p)*o),Math.sin(p)*o])}if(a.lathe(s[0],s[1],o*.8,h,[.13,.24,.25],m.curtain,l),a.near)for(let u=0;u<12;u++){let p=u*$t/6;for(let f=0;f<c;f++){let d=(g,v)=>[s[0]+Math.cos(p+v)*(h[g][0]+.12),o*.8+h[g][1],-(s[1]+Math.sin(p+v)*(h[g][0]+.12))];a.quad(d(f,-.006),d(f,.006),d(f+1,.006),d(f+1,-.006),[.7,.72,.72],m.metal)}}}a.fl=1},stock(a,t,e){let n=R.side(a,t,at),i=kt(n),r=R.mid(t),s=108,o=[.55,.57,.58],l=[.06,.085,.1],c=54,h=17,u=a.square(r[0],r[1],c,h,i),p=[0,1,2,3].map(f=>a.frame(u[f],u[(f+1)%4]));a.fl=0;for(let f of p){if(!(f.L>30)){a.wall(f,0,f.L,0,s,0,l,m.curtain);continue}a.wall(f,0,17,0,s,0,l,m.curtain),a.wall(f,c-17,c,0,s,0,l,m.curtain),a.wall(f,17,c-17,0,30,0,l,m.curtain),a.wall(f,17,c-17,72,s,0,l,m.curtain),a.quad(f.at(17,30,0),f.at(17,30,-h),f.at(17,72,-h),f.at(17,72,0),l,m.curtain),a.quad(f.at(c-17,30,-h),f.at(c-17,30,0),f.at(c-17,72,0),f.at(c-17,72,-h),l,m.curtain)}{let f=p[0];a.quad(f.at(17,72,-h),f.at(c-17,72,-h),f.at(c-17,72,0),f.at(17,72,0),o,m.metal),a.quad(f.at(17,30,0),f.at(c-17,30,0),f.at(c-17,30,-h),f.at(17,30,-h),o,m.plain)}a.cap(u,s,[.3,.3,.3],m.plain),a.fl=.5;for(let f of p){let d=f.L>30?6:2,g=f.L/d;for(let v=0;v<=d;v++){let x=Math.min(f.L-.6,Math.max(.6,v*g)),S=f.L>30&&x>18&&x<c-18;for(let[M,y]of S?[[0,30],[72,s]]:[[0,s]])a.box(f,x-.6,x+.6,M,y,0,.9,o,m.metal,{nb:1})}for(let v=0;v<=s;v+=18)a.box(f,0,f.L,v-.5,v+.5,0,.8,o,m.metal);for(let v=0;v<d;v++)for(let x=0;x<6;x++){let S=(v+.5)*g;if(f.L>30&&S>17&&S<c-17&&x>1&&x<4)continue;let M=(v+x)%2;a.quad(f.at(v*g+(M?0:g)-.35,x*18,.6),f.at(v*g+(M?0:g)+.35,x*18,.6),f.at(v*g+(M?g:0)+.35,x*18+18,.6),f.at(v*g+(M?g:0)-.35,x*18+18,.6),o,m.metal,f.N)}}a.fl=1;for(let f of[-1,1])a.tower(r[0]+Math.cos(i)*20*f,r[1]+Math.sin(i)*20*f,s,i,[["pole",.9,f>0?34:20,{c:[.6,.6,.6],k:m.metal}]],{mat:[o,m.metal],trim:o})},bundcenter(a,t,e){let n={trim:[.56,.53,.47],mat:[[.52,.49,.43],m.plain]},i=(e.top||[]).slice().sort((p,f)=>f[0]-p[0])[0],r=i?Dn(i[3]):t,s=R.mid(r),o=31,l=0,c={front:[I,B,nt,at],mat:[[.47,.44,.39],m.plain],trim:n.trim,bay:3.6,row:{none:1},ph:1.2};a.block(t,_(c,{fl:[6,5,5],row:_(pt,{w:2.6}),corn:[[2,.6,.6]]}),0,null);let h=a.square(s[0],s[1],o,o,l);h.forEach((p,f)=>{let d=a.frame(p,h[(f+1)%4]),g=9;a.fl=0,a.wall(d,0,d.L,16,182,0,[.06,.08,.095],m.curtain),a.fl=.8;for(let v=0;v<=g;v++)a.box(d,Math.max(0,d.L*v/g-.55),Math.min(d.L,d.L*v/g+.55),16,184,0,.6,c.mat[0],m.plain,{nb:1});for(let v of[0,d.L-5])a.box(d,v,v+5,16,176,0,.9,c.mat[0],m.plain,{nb:1});for(let v of[60,104,148,182])a.box(d,0,d.L,v,v+2.2,0,1.2,n.trim,m.plain)}),a.fl=1,a.cap(h,184,[.2,.2,.2],m.plain),a.lathe(s[0],s[1],184,[[13,0],[13,8]],[.5,.48,.42],m.plain,24);let u=(p,f,d,g,v,x,S)=>{for(let M=0;M<p;M++){let y=(M+S)*2*Math.PI/p,T=Math.cos(y),P=Math.sin(y),N=(E,A,L)=>[s[0]+T*E-P*L,A,-(s[1]+P*E+T*L)],F=[f+(d-f)*.55,g+(v-g)*.5];for(let[E,A,L,Y]of[[[f,g],F,x*.7,x],[F,[d,v],x,.25]])a.quad(N(E[0],E[1],-L),N(E[0],E[1],L),N(A[0],A[1],Y),N(A[0],A[1],-Y),[.72,.71,.67],m.plain),a.quad(N(E[0],E[1],L),N(E[0],E[1],-L),N(A[0],A[1],-Y),N(A[0],A[1],Y),[.62,.61,.57],m.plain)}};u(16,14,21.5,184,203,2.7,0),u(16,13,16.5,188,208,2.3,.5)},metrocity(a,t,e){let[n,i]=R.corner(t,[-1,1],6),r=15,s=a.near?36:18,o=a.near?18:9,l=[];a.fl=0;for(let h=0;h<=o;h++){let u=-$t*.36+h/o*$t*.86;l.push([Math.max(.05,Math.cos(u)*r),Math.sin(u)*r])}a.lathe(n,i,21,l,[.16,.22,.21],m.curtain,s),a.fl=.4,a.lathe(n,i,0,[[9,0],[9,8]],[.62,.36,.28],m.plain,24);for(let h of[14,21,28])a.lathe(n,i,h,[[Math.sqrt(r*r-(h-21)**2)+.15,-.2],[Math.sqrt(r*r-(h-21)**2)+.15,.2]],[.6,.62,.62],m.metal,s);a.fl=1;let c=R.side(a,t,at);a.box(c,c.L-24,c.L-16,0,44,-2,.8,[.78,.32,.2],m.plain,{bk:1}),a.sign(c,c.L-20,34,2.3,.95,9)}},$t=Math.PI,Dn=a=>a.reduce((t,e,n)=>{let i=a[(n+1)%a.length];return t+e[0]*i[1]-i[0]*e[1]},0)<0?a.slice().reverse():a;function Nn(a,t,e,n,i){let r={front:[I,B,nt,at],mat:w(n,m.plain),trim:[n[0]*1.12,n[1]*1.12,n[2]*1.14],fl:[5.2,...vt(i-1,3.6)],mats:[w([n[0]*.9,n[1]*.9,n[2]*.9])],bay:3.1,row:_(O,{w:1.25,h:1.9,sur:0}),rows:{0:_(V,{w:1.7,h:3.6,s:.6})},pil:{f0:1,f1:i-1,w:.55,d:.22},corn:[[0,.3,.35]],ph:1.5,flood:[0,4,i-2]},s=a.block(t,r,0,e.E);for(let[o,l]of[[.8,2],[.58,2]])s=a.block(R.scale(t,o),_(r,{fl:vt(l,3.6),mats:null,rows:null,pil:{f0:0,f1:l-1,w:.55,d:.22}}),s)}var R=null,bi=Object.fromEntries(Object.entries(Ja).map(([a,t])=>[a,(e,n,i,r)=>{R=r,t(e,n,i)}]));var Et=Math.PI,De=(a,t=0,e=0)=>{let n=Math.sin(a*12.9898+t*78.233+e*37.719)*43758.5453;return n-Math.floor(n)},yt=(a,t)=>a.map(e=>e*t),Un=class{constructor(t){this.near=t,this.p=[],this.n=[],this.c=[],this.g=[],this.i=[],this.y0=0,this.fl=1}v(t,e,n,i,r=0,s=0,o=0,l=-1){return this.p.push(t[0],t[1],t[2]),this.n.push(e[0]*127,e[1]*127,e[2]*127,0),this.c.push(Math.sqrt(Math.min(1,n[0]))*255,Math.sqrt(Math.min(1,n[1]))*255,Math.sqrt(Math.min(1,n[2]))*255,i),this.g.push(r*255,s*255,o,l<0?255*this.fl*Math.exp(-Math.max(0,t[1]-this.y0)/4.6):l*255),this.p.length/3-1}quad(t,e,n,i,r,s,o,l,c,h){if(!o){let p=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],f=[i[0]-t[0],i[1]-t[1],i[2]-t[2]],d=[n[0]-t[0],n[1]-t[1],n[2]-t[2]];o=[p[1]*d[2]-p[2]*d[1],p[2]*d[0]-p[0]*d[2],p[0]*d[1]-p[1]*d[0]];let g=Math.hypot(...o);g<1e-6&&(o=[d[1]*f[2]-d[2]*f[1],d[2]*f[0]-d[0]*f[2],d[0]*f[1]-d[1]*f[0]],g=Math.hypot(...o)||1),o=o.map(v=>v/g)}let u=[t,e,n,i].map((p,f)=>this.v(p,o,r,s,l?l[f][0]:0,l?l[f][1]:0,c,h));this.i.push(u[0],u[1],u[2],u[0],u[2],u[3])}frame(t,e){let n=Math.hypot(e[0]-t[0],e[1]-t[1])||1e-6,i=[(e[0]-t[0])/n,(e[1]-t[1])/n],r=[i[1],-i[0]];return{a:t,b:e,L:n,u:i,n:r,N:[r[0],0,-r[1]],at:(s,o,l=0)=>[t[0]+i[0]*s+r[0]*l,o,-(t[1]+i[1]*s+r[1]*l)],xy:(s,o=0)=>[t[0]+i[0]*s+r[0]*o,t[1]+i[1]*s+r[1]*o]}}wall(t,e,n,i,r,s,o,l){n-e<.004||r-i<.004||this.quad(t.at(e,i,s),t.at(n,i,s),t.at(n,r,s),t.at(e,r,s),o,l,t.N)}box(t,e,n,i,r,s,o,l,c,h={}){let u=t.at,p=[t.u[0],0,-t.u[1]],f=yt(p,-1);this.wall(t,e,n,i,r,o,l,c),h.ns||(this.quad(u(e,i,s),u(e,i,o),u(e,r,o),u(e,r,s),l,c,f),this.quad(u(n,i,o),u(n,i,s),u(n,r,s),u(n,r,o),l,c,p)),h.nt||this.quad(u(e,r,o),u(n,r,o),u(n,r,s),u(e,r,s),l,c,[0,1,0]),h.nb||this.quad(u(e,i,s),u(n,i,s),u(n,i,o),u(e,i,o),l,c,[0,-1,0]),h.bk&&this.quad(u(n,i,s),u(e,i,s),u(e,r,s),u(n,r,s),l,c,yt(t.N,-1))}lathe(t,e,n,i,r,s,o=16,l=0,c=2*Et,h=0){let u=[];for(let p=0;p<i.length;p++){let f=i[Math.max(0,p-1)],d=i[Math.min(i.length-1,p+1)],g=d[0]-f[0],v=d[1]-f[1],x=Math.hypot(g,v)||1,S=[];for(let M=0;M<=o;M++){let y=l+(c-l)*M/o,T=Math.cos(y),P=Math.sin(y);S.push(this.v([t+T*i[p][0],n+i[p][1],-(e+P*i[p][0])],[T*v/x,-g/x,-P*v/x],typeof r=="function"?r(M,p):r,s))}u.push(S)}for(let p=0;p<i.length-1;p++)for(let f=0;f<o;f++)this.i.push(u[p][f],u[p][f+1],u[p+1][f+1],u[p][f],u[p+1][f+1],u[p+1][f])}column(t,e,n,i,r,s,o,l,c="ion"){let[h,u]=t.xy(e,n),p=r-i,f=this.near?12:6;if(!this.near)return this.lathe(h,u,i,[[s,0],[s*.86,p]],o,l,f);this.box(t,e-s*1.35,e+s*1.35,i,i+s*.5,n-s*1.35,n+s*1.35,o,l);let d=c==="dor"?s*.8:s*1.5;if(this.lathe(h,u,i+s*.5,[[s*1.28,0],[s*1.3,s*.2],[s*1.05,s*.36],[s,s*.5],[s*.98,p*.35],[s*.85,p-d-s*.5],[s*.98,p-d-s*.46],...c==="cor"?[[s*.86,p-d-s*.36],[s*1.02,p-s*1.1],[s*1.32,p-s*.7]]:c==="dor"?[[s*.9,p-d-s*.1],[s*1.25,p-s*.72]]:[[s*.95,p-d],[s*1.1,p-s*.9]]],o,l,f),c==="ion")for(let g of[-1,1])this.box(t,e+g*s*1.02-s*.34,e+g*s*1.02+s*.34,r-s*1.05,r-s*.36,n-s*.95,n+s*1.1,o,l);this.box(t,e-s*1.3,e+s*1.3,r-s*.36,r,n-s*1.3,n+s*1.3,o,l)}cell(t,e,n,i,r,s,o,l,c,h){let u=n-e,p=r-i;if(!o||o.none||u<.9)return this.wall(t,e,n,i,r,s,l,c);let f=o.n||1,d=Math.min(o.w,(u-.3*f)/f),g=o.gap??.32,v=d*f+g*(f-1),x=(e+n-v)/2,S=i+(o.s??.9),M=Math.min(o.h,p-(o.s??.9)-.12),y=o.d??.3,T=h.trim,P=h.tk??m.plain,N=F=>x+F*(d+g);if(!this.near){this.wall(t,e,n,i,r,s,l,c);for(let F=0;F<f;F++){let E=N(F),A=E+d;this.quad(t.at(E,S,s+.03),t.at(A,S,s+.03),t.at(A,S+M,s+.03),t.at(E,S+M,s+.03),h.gc||[.03,.034,.036],m.glass,t.N,[[0,0],[1,0],[1,1],[0,1]],o.g||0,De(E+t.a[0],i+t.a[1]))}return}this.wall(t,e,n,i,S,s,l,c),this.wall(t,e,n,S+M,r,s,l,c),this.wall(t,e,x,S,S+M,s,l,c),this.wall(t,x+v,n,S,S+M,s,l,c);for(let F=1;F<f;F++)this.wall(t,N(F)-g,N(F),S,S+M,s,o.pc||l,c);for(let F=0;F<f;F++){let E=N(F),A=E+d,L=(E+A)/2,Y=d/2,b=S+M,U=De(E+t.a[0],i+t.a[1]),D=yt(l,.9),K=h.gc||[.03,.034,.036],Z=[t.u[0],0,-t.u[1]];if(o.arch){let Q=o.arch===2?.42:1,W=b-Y*Q,ut=8,k=J=>{let $=Et-Et*J/ut;return[L+Math.cos($)*Y,W+Math.sin($)*Y*Q]};for(let J=0;J<ut;J++){let[$,G]=k(J),[j,mt]=k(J+1);this.quad(t.at($,G,s),t.at(j,mt,s),t.at(j,b,s),t.at($,b,s),l,c,t.N);let Ft=[-($+j)/2+L,-(G+mt)/2+W],Ne=Math.hypot(...Ft)||1;if(this.quad(t.at($,G,s-y),t.at(j,mt,s-y),t.at(j,mt,s),t.at($,G,s),D,m.plain,[Z[0]*Ft[0]/Ne,Ft[1]/Ne,Z[2]*Ft[0]/Ne]),this.quad(t.at($,W,s-y),t.at(j,W,s-y),t.at(j,mt,s-y),t.at($,G,s-y),K,m.glass,t.N,[[($-E)/d,(W-S)/M],[(j-E)/d,(W-S)/M],[(j-E)/d,(mt-S)/M],[($-E)/d,(G-S)/M]],o.g??2,U),o.sur!==0){let Fn=(wi,Ai)=>[L+(wi-L)*(1+.2/Y),W+(Ai-W)*(1+.2/(Y*Q))],[Ue,Oe]=Fn($,G),[Fe,Be]=Fn(j,mt);this.quad(t.at($,G,s+.07),t.at(j,mt,s+.07),t.at(Fe,Be,s+.07),t.at(Ue,Oe,s+.07),T,P,t.N),this.quad(t.at(Ue,Oe,s+.07),t.at(Fe,Be,s+.07),t.at(Fe,Be,s),t.at(Ue,Oe,s),T,P)}}this.quad(t.at(E,S,s-y),t.at(A,S,s-y),t.at(A,W,s-y),t.at(E,W,s-y),K,m.glass,t.N,[[0,0],[1,0],[1,(W-S)/M],[0,(W-S)/M]],o.g??2,U),this.quad(t.at(E,S,s),t.at(E,S,s-y),t.at(E,W,s-y),t.at(E,W,s),D,m.plain,Z),this.quad(t.at(A,S,s-y),t.at(A,S,s),t.at(A,W,s),t.at(A,W,s-y),D,m.plain,yt(Z,-1)),o.key!==0&&this.box(t,L-.14,L+.14,b-.08,b+.34,s,s+.16,T,P)}else this.quad(t.at(E,S,s-y),t.at(A,S,s-y),t.at(A,b,s-y),t.at(E,b,s-y),K,m.glass,t.N,[[0,0],[1,0],[1,1],[0,1]],o.g||0,U),this.quad(t.at(E,S,s),t.at(E,S,s-y),t.at(E,b,s-y),t.at(E,b,s),D,m.plain,Z),this.quad(t.at(A,S,s-y),t.at(A,S,s),t.at(A,b,s),t.at(A,b,s-y),D,m.plain,yt(Z,-1)),this.quad(t.at(E,b,s-y),t.at(A,b,s-y),t.at(A,b,s),t.at(E,b,s),D,m.plain,[0,-1,0]);if((o.s??.9)>.2&&(this.quad(t.at(E,S,s),t.at(A,S,s),t.at(A,S,s-y),t.at(E,S,s-y),T,P,[0,1,0]),this.box(t,E-.14,A+.14,S-.16,S,s,s+.13,T,P)),o.sur&&!o.arch){let Q=o.sur;this.box(t,E-Q,E,S,b+Q,s,s+.07,T,P,{nb:1}),this.box(t,A,A+Q,S,b+Q,s,s+.07,T,P,{nb:1}),this.box(t,E,A,b,b+Q,s,s+.07,T,P,{ns:1})}if(o.ped){let W=b+(o.sur||0)+.12;if(this.box(t,E-.22-.1,A+.22+.1,W,W+.14,s,s+.3,T,P),o.ped<3){let ut=o.ped===1?.48:.4,k=o.ped===1?2:6,J=G=>E-.22+(d+2*.22)*G/k,$=G=>W+.14+(o.ped===1?G===1?ut:0:Math.sin(Et*G/k)*ut);for(let G=0;G<k;G++)this.quad(t.at(J(G),W+.14,s+.22),t.at(J(G+1),W+.14,s+.22),t.at(J(G+1),$(G+1),s+.22),t.at(J(G),$(G),s+.22),T,P,t.N),this.quad(t.at(J(G),$(G),s+.28),t.at(J(G+1),$(G+1),s+.28),t.at(J(G+1),$(G+1),s),t.at(J(G),$(G),s),T,P)}}}if(o.bal&&(o.bal===1||De(e+t.a[0],i,3)<o.bal)){let F=x-.35,E=x+v+.35,A=o.bd??.85,L=i+.02,Y=o.bc||T,b=o.bk??P;if(this.box(t,F,E,L-.18,L,s,s+A,T,P),o.bs){this.box(t,F,E,L,L+.92,s+A-.12,s+A,Y,b,{bk:1});for(let U of[F,E-.12])this.box(t,U,U+.12,L,L+.92,s,s+A-.12,Y,b)}else{this.box(t,F,E,L+.84,L+.92,s+A-.08,s+A,[.03,.03,.03],m.metal,{bk:1});for(let U of[F,E-.05])this.box(t,U,U+.05,L+.84,L+.92,s,s+A,[.03,.03,.03],m.metal);for(let U=F;U<E;U+=.16)this.box(t,U,U+.025,L,L+.84,s+A-.05,s+A-.025,[.03,.03,.03],m.metal,{nt:1,nb:1})}for(let U of[F+.15,E-.33])this.box(t,U,U+.18,L-.55,L-.18,s,s+A*.6,T,P)}}cornice(t,e,n,i,r,s,o,l=1){let c=l?n:0;if(!this.near)return this.box(t,-c,t.L+c,e-i,e,r,r+n,s,o);if(this.box(t,-c*.4,t.L+c*.4,e-i,e-i*.66,r,r+n*.4,s,o),this.box(t,-c*.75,t.L+c*.75,e-i*.66,e-i*.34,r,r+n*.75,s,o),this.box(t,-c,t.L+c,e-i*.34,e,r,r+n,s,o),n>.7&&t.L>2){let h=Math.floor(t.L/1.15);for(let u=0;u<h;u++){let p=t.L*(u+.5)/h;this.box(t,p-.13,p+.13,e-i*.66-.26,e-i*.66,r,r+n*.66,s,o,{nt:1})}}}balustrade(t,e,n,i,r,s){this.box(t,0,t.L,e,e+.18,i-.34,i,r,s,{bk:1}),this.box(t,0,t.L,e+n-.16,e+n,i-.36,i+.03,r,s,{bk:1});let o=Math.max(1,Math.round(t.L/3.4));for(let l=0;l<=o;l++){let c=Math.min(t.L-.3,Math.max(.3,t.L*l/o));this.box(t,c-.3,c+.3,e+.18,e+n-.16,i-.36,i+.02,r,s,{bk:1,nt:1,nb:1})}if(this.near)for(let l=.8;l<t.L-.7;l+=.55){let[c,h]=t.xy(l,i-.17);this.lathe(c,h,e+.18,[[.07,0],[.12,(n-.34)*.3],[.05,(n-.34)*.72],[.08,n-.34]],r,s,4)}else this.wall(t,0,t.L,e+.18,e+n-.16,i-.2,yt(r,.6),s)}cap(t,e,n,i){let r=oe.triangulateShape(t.map(l=>new _t(l[0],l[1])),[]),s=t.map(l=>this.v([l[0],e,-l[1]],[0,1,0],n,i)),o=this.fl;for(let[l,c,h]of r)this.i.push(s[l],s[c],s[h]);this.fl=o}block(t,e,n=0,i=null){let r=t.length,s=e.fl,o=s.reduce((d,g)=>d+g,0),l=t.map((d,g)=>this.frame(d,t[(g+1)%r])),c=e.front||[],h=d=>c.some(g=>d.n[0]*g[0]+d.n[1]*g[1]>.72),u=Math.max(0,...l.filter(h).map(d=>d.L)),p=[n];s.forEach(d=>p.push(p[p.length-1]+d));let f=n+o;return l.forEach((d,g)=>{let v=i?i[g]:0,x=h(d)&&d.L>u*.3,S=Math.max(1,Math.round(d.L/(e.bay||3.5))),M=e.odd&&x&&S%2===0?S+1:S,y=d.L/M,T=d.L<(e.min??1.9),P=v>f-1||d.L<.9,N=x&&e.mid?e.mid:null,F=x&&e.pav&&M>e.pav.n*2+1?e.pav:null,E=b=>F&&(b<F.n||b>=M-F.n)?F.d:N&&Math.abs(b+.5-M/2)<N.n/2?N.d:0;for(let b=0;b<s.length;b++){let U=p[b],D=p[b+1],K=e.mats?.[b]||e.mat,Z=K[0],Q=K[1],W=x&&e.frows?.[b]||e.rows?.[b]||e.row,ut=D<=v+.5;if(this.y0=e.flood?p[Math.max(0,...e.flood.filter(k=>k<=b))]:n,P||ut){this.wall(d,0,d.L,U,D,0,Z,Q);continue}for(let k=0;k<M;k++){let J=E(k),$=typeof W=="function"?W(k,M,d):W;if(this.cell(d,k*y,(k+1)*y,U,D,J,T?null:$,Z,Q,e),k&&E(k-1)!==J){let G=E(k-1),j=Math.min(J,G),mt=Math.max(J,G),Ft=[d.u[0],0,-d.u[1]];G>J?this.quad(d.at(k*y,U,mt),d.at(k*y,U,j),d.at(k*y,D,j),d.at(k*y,D,mt),Z,Q,Ft):this.quad(d.at(k*y,U,j),d.at(k*y,U,mt),d.at(k*y,D,mt),d.at(k*y,D,j),Z,Q,yt(Ft,-1))}if(J&&(k===0||k===M-1)){let G=[d.u[0],0,-d.u[1]],j=k?d.L:0;k?this.quad(d.at(j,U,J),d.at(j,U,0),d.at(j,D,0),d.at(j,D,J),Z,Q,G):this.quad(d.at(j,U,0),d.at(j,U,J),d.at(j,D,J),d.at(j,D,0),Z,Q,yt(G,-1))}}}if(P){e.par!=="none"&&this.box(d,0,d.L,f,f+(e.ph??1),-.35,0,e.mat[0],e.mat[1],{bk:1});return}let A=e.trim,L=e.tk??m.plain,Y=b=>b>v+.5;for(let[b,U,D]of e.corn||[])if(Y(p[b+1])){if(this.y0=p[b+1]-2,this.cornice(d,p[b+1],U,D??U*.9,0,A,L),F)for(let[K,Z]of[[0,F.n*y],[d.L-F.n*y,d.L]])this.box(d,K-.1,Z+.1,p[b+1]-(D??U*.9),p[b+1],0,F.d+U,A,L);N&&this.box(d,d.L/2-N.n*y/2-.1,d.L/2+N.n*y/2+.1,p[b+1]-(D??U*.9),p[b+1],0,N.d+U,A,L)}for(let b of e.pil?[].concat(e.pil):[])if(!(b.fr&&!x||T||!Y(p[b.f1+1])))for(let U=0;U<=M;U+=b.every||1){let D=Math.min(d.L-b.w/2,Math.max(b.w/2,U*y)),K=Math.max(E(Math.min(M-1,U)),E(Math.max(0,U-1)));this.y0=p[b.f0],this.box(d,D-b.w/2,D+b.w/2,p[b.f0],p[b.f1+1]-(b.cut||0),K,K+b.d,b.c||A,b.k??L,{nb:1,nt:!b.cap}),b.cap&&this.near&&(this.box(d,D-b.w*.62,D+b.w*.62,p[b.f1+1]-(b.cut||0)-.55,p[b.f1+1]-(b.cut||0),K,K+b.d+.12,b.c||A,b.k??L),this.box(d,D-b.w*.62,D+b.w*.62,p[b.f0],p[b.f0]+.4,K,K+b.d+.12,b.c||A,b.k??L))}for(let b of e.col?[].concat(e.col):[]){if(!x&&!b.all||T||!Y(p[b.f1+1])||d.L<7)continue;let U=b.n?Math.min(M,b.n):M,D=(M-U)/2,K=N?N.d:0,Z=b.r,Q=Z*1.45+.05,W=p[b.f0]+(b.b||0),ut=p[b.f1+1]-(b.ent??.9);this.y0=W;for(let $=0;$<=U;$++){let G=Math.min(d.L-Z*1.3,Math.max(Z*1.3,(D+$)*y));if(!(b.skip&&b.skip($,U)))for(let j of b.two&&$>0&&$<U?[-Z*1.25,Z*1.25]:[0])this.column(d,G+j,K+Q,W,ut,Z,b.c||A,L,b.t)}let k=Math.max(0,D*y-Z*1.6),J=Math.min(d.L,(D+U)*y+Z*1.6);this.box(d,k,J,ut,p[b.f1+1],K,K+Q+Z*1.25,b.c||A,L),(b.f0>0||b.b)&&this.box(d,k,J,W-.5,W,K,K+Q+Z*1.5,A,L),b.ped&&this.pediment(d,k,J,p[b.f1+1],b.ped,K+Q+Z*1.25,A,L)}if(e.quoin&&!T&&this.near&&d.L>4)for(let b=n;b<f-.6;b+=.62)for(let U of[0,d.L]){let D=Math.round((b-n)/.62)%2?.45:.7;b>v&&this.box(d,U?d.L-D:0,U?d.L:D,b+.03,b+.59,0,.07,A,L)}if(this.y0=f-1,e.par==="bal")this.balustrade(d,f,e.ph??1.1,0,A,L);else if(e.par!=="none"&&!e.roof){let b=e.ph??1;this.box(d,0,d.L,f,f+b,-.35,0,e.mat[0],e.mat[1],{bk:1,nb:1}),this.box(d,-.06,d.L+.06,f+b,f+b+.14,-.42,.08,A,L,{bk:1})}}),this.y0=n-30,e.roof?this.roof(t,e,f,l,h):e.lid!==0&&this.cap(t,f+.02,e.lidc||[.2,.195,.185],m.plain),this.y0=f,f}inset(t,e){let n=t.length,i=t.reduce((r,s,o)=>r+s[0]*t[(o+1)%n][1]-s[1]*t[(o+1)%n][0],0);return t.map((r,s)=>{let o=t[(s+n-1)%n],l=t[(s+1)%n],c=Math.hypot(r[0]-o[0],r[1]-o[1])||1,h=Math.hypot(l[0]-r[0],l[1]-r[1])||1,u=[-(r[1]-o[1])/c,(r[0]-o[0])/c],p=[-(l[1]-r[1])/h,(l[0]-r[0])/h],f=[u[0]+p[0],u[1]+p[1]],d=1+u[0]*p[0]+u[1]*p[1],g=Math.min(1.8,1/Math.max(.35,d));return[r[0]+f[0]*e*g*Math.sign(i),r[1]+f[1]*e*g*Math.sign(i)]})}roof(t,e,n,i,r){let s=e.roof,o=s.ov||0,l=o?this.inset(t,-o):t,c=this.inset(t,s.d),h=t.length;o&&this.cap(l,n-.02,yt(e.trim,.6),m.plain);for(let u=0;u<h;u++){let p=(u+1)%h,f=l[u],d=l[p],g=c[p],v=c[u];if(this.quad([f[0],n,-f[1]],[d[0],n,-d[1]],[g[0],n+s.h,-g[1]],[v[0],n+s.h,-v[1]],s.c,s.k??m.slate),this.near&&s.rim!==0){let x=this.frame(v,g);x.L>.5&&this.box(x,0,x.L,n+s.h-.05,n+s.h+.22,-.2,.12,s.rc||e.trim,m.metal,{bk:1})}}this.cap(c,n+s.h,yt(s.c,.8),s.k2??m.plain),s.dorm&&i.forEach(u=>{if(u.L<6)return;let p=Math.max(1,Math.round(u.L/(s.dorm.every||4.5)));for(let f=0;f<p;f++){let d=u.L*(f+.5)/p,g=s.dorm.w||1.5,v=s.dorm.h||2.1,x=-s.d*.28,S=n+s.h*.14;this.box(u,d-g/2,d+g/2,S,S+v,-s.d-.3,x,e.trim,m.plain,{nb:1}),this.quad(u.at(d-g*.3,S+.25,x+.03),u.at(d+g*.3,S+.25,x+.03),u.at(d+g*.3,S+v-.35,x+.03),u.at(d-g*.3,S+v-.35,x+.03),[.03,.034,.036],m.glass,u.N,[[0,0],[1,0],[1,1],[0,1]],0,De(d,S)),this.gable(u,d,S+v,g+.3,s.dorm.g||.8,-s.d-.3,x+.15,e.trim,s.c,s.k??m.slate)}})}gable(t,e,n,i,r,s,o,l,c,h){let u=t.at(e-i/2,n,o),p=t.at(e+i/2,n,o),f=t.at(e,n+r,o),d=t.at(e-i/2,n,s),g=t.at(e+i/2,n,s),v=t.at(e,n+r,s);this.quad(u,p,f,f,l,m.plain,t.N),this.quad(p,g,v,f,c,h),this.quad(d,u,f,v,c,h)}pediment(t,e,n,i,r,s,o,l){let c=(e+n)/2;this.quad(t.at(e,i,s-.3),t.at(n,i,s-.3),t.at(c,i+r,s-.3),t.at(c,i+r,s-.3),yt(o,.85),l,t.N);for(let[h,u,p,f]of[[e-.3,c,i,i+r+.1],[c,n+.3,i+r+.1,i]])this.quad(t.at(h,p,s+.25),t.at(u,f,s+.25),t.at(u,f+.42,s+.25),t.at(h,p+.42,s+.25),o,l,t.N),this.quad(t.at(h,p+.42,s+.25),t.at(u,f+.42,s+.25),t.at(u,f+.42,-.4),t.at(h,p+.42,-.4),o,l),this.quad(t.at(h,p,s-.3),t.at(u,f,s-.3),t.at(u,f,s+.25),t.at(h,p,s+.25),o,l);this.quad(t.at(n,i,-.4),t.at(e,i,-.4),t.at(c,i+r,-.4),t.at(c,i+r,-.4),o,l,yt(t.N,-1))}square(t,e,n,i,r){let s=Math.cos(r),o=Math.sin(r);return[[-n/2,-i/2],[n/2,-i/2],[n/2,i/2],[-n/2,i/2]].map(([l,c])=>[t+l*s-c*o,e+l*o+c*s])}ngon(t,e,n,i,r=0){return[...Array(i)].map((s,o)=>{let l=r+(o+.5)*2*Et/i;return[t+Math.cos(l)*n,e+Math.sin(l)*n]})}dome(t,e,n,i,r,s,o,l={}){let c=this.near?l.n||24:10,h=this.near?9:4,u=[];l.drum&&u.push([i,0],[i,l.drum]);for(let f=0;f<=h;f++){let d=f/h*Et/2;u.push([Math.max(.02,i*(l.p?Math.cos(d)**l.p:Math.cos(d))),(l.drum||0)+Math.sin(d)*r])}if(this.lathe(t,e,n,u,s,o,c),l.rib&&this.near)for(let f=0;f<l.rib;f++){let d=f*2*Et/l.rib;for(let g=0;g<h;g++){let[v,x]=u[u.length-1-h+g],[S,M]=u[u.length-h+g],y=.1,T=Math.cos(d),P=Math.sin(d),N=(F,E,A)=>[t+T*(F+.12)-P*A,n+E,-(e+P*(F+.12)+T*A)];this.quad(N(v,x,-y),N(v,x,y),N(S,M,y),N(S,M,-y),l.rc||yt(s,1.3),o)}}let p=n+(l.drum||0)+r;return l.fin&&this.lathe(t,e,p-.1,[[i*.16,0],[i*.16,l.fin*.22],[i*.22,l.fin*.26],[i*.05,l.fin*.36],[.05,l.fin],[0,l.fin]],l.fc||s,o,8),p+(l.fin||0)}tower(t,e,n,i,r,s){for(let[o,l,c,h={}]of r){let u=h.c||s.mat[0],p=h.k??s.mat[1],f=s.trim,d=s.tk??m.plain;if(this.y0=n,o==="sq"||o==="oct"||o==="cyl"){let g=o==="sq"?this.square(t,e,l,h.d||l,i):this.ngon(t,e,l/2,o==="oct"?8:16,i),v=h.fl||[c];if(this.block(g,{fl:v,mat:[u,p],bay:h.bay||(o==="sq"?l/(h.n||1):l),row:h.win||{none:1},trim:f,tk:d,gc:s.gc,par:"none",corn:h.corn===0?[]:[[v.length-1,h.corn||.35,h.ct||.4]],min:.6,lidc:f},n),h.cols){let x=g.length,S=o==="sq"?[0,1,2,3]:g.map((M,y)=>y);for(let M of S){let y=this.frame(g[M],g[(M+1)%x]),T=h.cols.n||1;for(let P=0;P<(o==="sq"?T+1:1);P++)this.column(y,o==="sq"?h.cols.r+(y.L-2*h.cols.r)*P/T:0,h.cols.o??h.cols.r,n+.2,n+c-.4,h.cols.r,f,d,h.cols.t||"ion")}}if(h.clock)for(let x=0;x<4;x++){let S=this.frame(g[x],g[(x+1)%4]),M=h.clock,y=S.L/2,T=n+c*(h.cy||.55),P=.14;this.fl=0,this.quad(S.at(y-M,T-M,P),S.at(y+M,T-M,P),S.at(y+M,T+M,P),S.at(y-M,T+M,P),[1,1,1],m.sign,S.N,[[0,0],[1,0],[1,1],[0,1]],0,1),this.fl=1;let N=24;for(let F=0;F<N;F++){let E=F/N*2*Et,A=(F+1)/N*2*Et,L=(Y,b)=>S.at(y+Math.cos(Y)*b,T+Math.sin(Y)*b,P+.1);this.quad(L(E,M*.97),L(E,M*1.14),L(A,M*1.14),L(A,M*.97),f,d,S.N)}}n+=c}else if(o==="pyr"){let g=h.round?this.ngon(t,e,l/2,8,i):this.square(t,e,l,h.d||l,i),v=h.t||0,x=h.round?this.ngon(t,e,Math.max(.02,v/2),8,i):this.square(t,e,Math.max(.02,v),Math.max(.02,h.d?v*h.d/l:v),i),S=g.length,M=h.bow?5:1;for(let y=0;y<S;y++)for(let T=0;T<M;T++){let P=L=>{let Y=h.bow?1-L-h.bow*Math.sin(L*Et)*(1-L):1-L;return[0,1].map(b=>{let U=g[(y+b)%S],D=x[(y+b)%S];return[D[0]+(U[0]-D[0])*Y,n+c*L,-(D[1]+(U[1]-D[1])*Y)]})},[N,F]=P(T/M),[E,A]=P((T+1)/M);this.quad(N,F,A,E,u,p)}v>.3&&this.cap(x,n+c,f,d),n+=c}else if(o==="dome")n=this.dome(t,e,n,l/2,c,u,p,h);else if(o==="pole"){if(this.lathe(t,e,n,[[l/2,0],[l/5,c]],u,p,6),h.flag){let g=n+c-1.6;this.quad([t,g,-e],[t+2.1,g-.15,-e-.3],[t+2.1,g+1.2,-e-.3],[t,g+1.4,-e],[.55,.012,.012],m.plain),this.quad([t+2.1,g-.15,-e-.3],[t,g,-e],[t,g+1.4,-e],[t+2.1,g+1.2,-e-.3],[.55,.012,.012],m.plain)}n+=c}}return n}sign(t,e,n,i,r,s,o=0){let l=i*Mi[s][2];if(this.fl=0,this.quad(t.at(e-l/2,n,r),t.at(e+l/2,n,r),t.at(e+l/2,n+i,r),t.at(e-l/2,n+i,r),[1,1,1],m.sign,t.N,[[0,0],[1,0],[1,1],[0,1]],s+1,1),this.fl=1,o)for(let c of[-.35,0,.35])this.box(t,e+l*c-.05,e+l*c+.05,n-.8,n+i*.8,r-.5,r-.4,[.1,.1,.1],m.metal,{bk:1})}arrays(){return this.i.length?{p:new Float32Array(this.p),n:new Int8Array(this.n),c:new Uint8Array(this.c),g:new Uint8Array(this.g),i:new Uint32Array(this.i)}:null}},On={corner(a,t,e=0){let n=a.reduce((s,o)=>o[0]*t[0]+o[1]*t[1]>s[0]*t[0]+s[1]*t[1]?o:s),i=On.mid(a),r=Math.hypot(i[0]-n[0],i[1]-n[1])||1;return[n[0]+(i[0]-n[0])/r*e,n[1]+(i[1]-n[1])/r*e]},mid:a=>{let t=0,e=0,n=0;return a.forEach((i,r)=>{let s=a[(r+1)%a.length],o=i[0]*s[1]-s[0]*i[1];t+=o,e+=(i[0]+s[0])*o,n+=(i[1]+s[1])*o}),[e/3/t,n/3/t]},side(a,t,e){let n=null;return t.forEach((i,r)=>{let s=a.frame(i,t[(r+1)%t.length]);s.n[0]*e[0]+s.n[1]*e[1]>.6&&(!n||s.L>n.L)&&(n=s)}),n||a.frame(t[0],t[1])},scale(a,t,e=t){let n=On.mid(a);return a.map(i=>[n[0]+(i[0]-n[0])*e,n[1]+(i[1]-n[1])*t])},bow(a,t,e,n=9){let i=a.length,r=a.map((x,S)=>{let M=a[(S+1)%i],y=Math.hypot(M[0]-x[0],M[1]-x[1])||1;return(M[1]-x[1])/y*t[0]-(M[0]-x[0])/y*t[1]>.55}),s=r.findIndex((x,S)=>x&&!r[(S+i-1)%i]);if(s<0)return a;let o=s;for(;r[o%i];)o++;let l=a[s],c=a[o%i],h=a[(s+i-1)%i],u=a[(o+1)%i],p=(x,S)=>{let M=Math.hypot(S[0]-x[0],S[1]-x[1]),y=Math.min(.9,e/M);return[x[0]+(S[0]-x[0])*y,x[1]+(S[1]-x[1])*y]},f=p(l,h),d=p(c,u),g=[];for(let x=0;x<=n;x++){let S=x/n,M=[(1-S)**3,3*S*(1-S)**2,3*S*S*(1-S),S**3];g.push([0,1].map(y=>f[y]*M[0]+l[y]*M[1]+c[y]*M[2]+d[y]*M[3]))}let v=[];for(let x=o%i;x!==s;x=(x+1)%i)v.push(a[x]);return[...g,...v.slice(1)]}};self.onmessage=a=>{let{k:t,d:e,near:n}=a.data,i=new Un(n),r=null;try{bi[t](i,e.P,e,On),r=i.arrays()}catch(s){console.warn("heritage",t,s)}self.postMessage({k:t,near:n,r},r?[r.p.buffer,r.n.buffer,r.c.buffer,r.g.buffer,r.i.buffer]:[])};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
