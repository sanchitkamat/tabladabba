(()=>{var O0=0,Of=1,k0=2;var Or=1,B0=2,za=3,hs=0,mn=1,hn=2,kr=0,Ga=1,kf=2,Bf=3,zf=4,z0=5;var Br=100,G0=101,V0=102,H0=103,W0=104,X0=200,$0=201,q0=202,Y0=203,Gf=204,Vf=205,Z0=206,K0=207,J0=208,j0=209,Q0=210,t1=211,e1=212,n1=213,i1=214,th=0,eh=1,nh=2,Ma=3,ih=4,sh=5,rh=6,ah=7,Fh=0,s1=1,r1=2,us=0,Hf=1,Wf=2,Xf=3,$f=4,qf=5,Yf=6,El=7,Sf="attached",a1="detached",Zf=300,Ds=301,ir=302,Rl=303,Cl=304,Sa=1e3,ts=1001,oh=1002,Ye=1003,Oh=1004;var Kf=1005;var Gn=1006,o1=1007;var zr=1008;var Kn=1009,Jf=1010,jf=1011,Va=1012,kh=1013,Wi=1014,Jn=1015,Xi=1016,Bh=1017,zh=1018,Gr=1020,Qf=35902,tp=35899,ep=1021,np=1022,Mi=1023,ns=1026,ds=1027,Gh=1028,Vh=1029,sr=1030,Hh=1031;var Wh=1033,Il=33776,Pl=33777,Ll=33778,Dl=33779,Xh=35840,$h=35841,qh=35842,Yh=35843,Zh=36196,Kh=37492,Jh=37496,jh=37488,Qh=37489,Nl=37490,tu=37491,eu=37808,nu=37809,iu=37810,su=37811,ru=37812,au=37813,ou=37814,lu=37815,cu=37816,hu=37817,uu=37818,du=37819,fu=37820,pu=37821,mu=36492,gu=36494,_u=36495,xu=36283,yu=36284,Ul=36285,vu=36286;var Wo=2300,lh=2301,jc=2302,wf=2303,Tf=2400,Af=2401,Ef=2402;var l1=3200;var Fl=0,c1=1,Ns="",Sn="srgb",Xo="srgb-linear",$o="linear",Ce="srgb";var Qc=7680;var h1=519,u1=512,d1=513,f1=514,ip=515,p1=516,m1=517,sp=518,rp=519,ap=35044;var op="300 es",vi=2e3,wa=2001;function Kv(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Jv={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Jv.Float16Array=Float16Array);function jv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function qo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function g1(){let n=qo("canvas");return n.style.display="block",n}var qg={},Ta=null;function Yo(...n){let t="THREE."+n.shift();Ta?Ta("log",t,...n):console.log(t,...n)}function _1(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Yt(...n){n=_1(n);let t="THREE."+n.shift();if(Ta)Ta("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function qt(...n){n=_1(n);let t="THREE."+n.shift();if(Ta)Ta("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function bi(...n){let t=n.join(" ");t in qg||(qg[t]=!0,Yt(...n))}function x1(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var y1={[th]:th,[nh]:rh,[ih]:ih,[Ma]:sh,[eh]:eh,[rh]:nh,[ah]:ah,[sh]:Ma},is=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var $d=Math.PI/180,ch=180/Math.PI;function Us(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]+"-"+Ln[t&255]+Ln[t>>8&255]+"-"+Ln[t>>16&15|64]+Ln[t>>24&255]+"-"+Ln[e&63|128]+Ln[e>>8&255]+"-"+Ln[e>>16&255]+Ln[e>>24&255]+Ln[i&255]+Ln[i>>8&255]+Ln[i>>16&255]+Ln[i>>24&255]).toLowerCase()}function ce(n,t,e){return Math.max(t,Math.min(e,n))}function Qv(n,t){return(n%t+t)%t}function qd(n,t,e){return(1-e)*n+e*t}function bu(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Mu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function v1(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Mu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function b1(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Mu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var fp=class fp{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};fp.prototype.isVector2=!0;var ht=fp,ss=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(u!==x||l!==d||c!==f||h!==p){let _=l*d+c*f+h*p+u*x;_<0&&(d=-d,f=-f,p=-p,x=-x,_=-_);let g=1-o;if(_<.9995){let y=Math.acos(_),b=Math.sin(y);g=Math.sin(g*y)/b,o=Math.sin(o*y)/b,l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+x*o}else{l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+x*o;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-o*f,t[e+2]=c*p+h*f+o*d-l*u,t[e+3]=h*p-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Yt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},pp=class pp{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yg.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yg.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Yd.copy(this).projectOnVector(t),this.sub(Yd)}reflect(t){return this.sub(Yd.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};pp.prototype.isVector3=!0;var G=pp,Yd=new G,Yg=new ss,mp=class mp{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],x=s[0],_=s[3],g=s[6],y=s[1],b=s[4],v=s[7],A=s[2],T=s[5],m=s[8];return r[0]=a*x+o*y+l*A,r[3]=a*_+o*b+l*T,r[6]=a*g+o*v+l*m,r[1]=c*x+h*y+u*A,r[4]=c*_+h*b+u*T,r[7]=c*g+h*v+u*m,r[2]=d*x+f*y+p*A,r[5]=d*_+f*b+p*T,r[8]=d*g+f*v+p*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=e*u+i*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(s*c-h*i)*x,t[2]=(o*i-s*a)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return bi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Zd.makeScale(t,e)),this}rotate(t){return bi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Zd.makeRotation(-t)),this}translate(t,e){return bi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Zd.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};mp.prototype.isMatrix3=!0;var ee=mp,Zd=new ee,Zg=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kg=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function tb(){let n={enabled:!0,workingColorSpace:Xo,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ce&&(s.r=Rs(s.r),s.g=Rs(s.g),s.b=Rs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ce&&(s.r=ba(s.r),s.g=ba(s.g),s.b=ba(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ns?$o:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Xo]:{primaries:t,whitePoint:i,transfer:$o,toXYZ:Zg,fromXYZ:Kg,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Sn},outputColorSpaceConfig:{drawingBufferColorSpace:Sn}},[Sn]:{primaries:t,whitePoint:i,transfer:Ce,toXYZ:Zg,fromXYZ:Kg,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Sn}}}),n}var ye=tb();function Rs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ba(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ia,hh=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ia===void 0&&(ia=qo("canvas")),ia.width=t.width,ia.height=t.height;let s=ia.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ia}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=qo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Rs(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Rs(e[i]/255)*255):e[i]=Rs(e[i]);return{data:e,width:t.width,height:t.height}}else return Yt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},eb=0,Aa=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:eb++}),this.uuid=Us(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Kd(s[a].image)):r.push(Kd(s[a]))}else r=Kd(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Kd(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?hh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Yt("Texture: Unable to serialize Texture."),{})}var nb=0,Jd=new G,Vn=class n extends is{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ts,s=ts,r=Gn,a=zr,o=Mi,l=Kn,c=n.DEFAULT_ANISOTROPY,h=Ns){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nb++}),this.uuid=Us(),this.name="",this.source=new Aa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Jd).x}get height(){return this.source.getSize(Jd).y}get depth(){return this.source.getSize(Jd).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Yt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Zf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Sa:t.x=t.x-Math.floor(t.x);break;case ts:t.x=t.x<0?0:1;break;case oh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Sa:t.y=t.y-Math.floor(t.y);break;case ts:t.y=t.y<0?0:1;break;case oh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=Zf;Vn.DEFAULT_ANISOTROPY=1;var gp=class gp{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ce(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],_=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-_)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+_)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,v=(f+1)/2,A=(g+1)/2,T=(h+d)/4,m=(u+x)/4,M=(p+_)/4;return b>v&&b>A?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=T/i,r=m/i):v>A?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=T/s,r=M/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=m/r,s=M/r),this.set(i,s,r,e),this}let y=Math.sqrt((_-p)*(_-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(_-p)/y,this.y=(u-x)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};gp.prototype.isVector4=!0;var we=gp,uh=class extends is{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Vn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Gn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Aa(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ai=class extends uh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Zo=class extends Vn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var dh=class extends Vn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Uh=class Uh{constructor(t,e,i,s,r,a,o,l,c,h,u,d,f,p,x,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,d,f,p,x,_)}set(t,e,i,s,r,a,o,l,c,h,u,d,f,p,x,_){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=x,g[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Uh().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/sa.setFromMatrixColumn(t,0).length(),r=1/sa.setFromMatrixColumn(t,1).length(),a=1/sa.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,p=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,x=c*u;e[0]=d+x*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,x=c*u;e[0]=d-x*o,e[4]=-a*u,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,p=o*h,x=o*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=x-d*u,e[8]=p*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*l,f=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=a*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ib,t,sb)}lookAt(t,e,i){let s=this.elements;return si.subVectors(t,e),si.lengthSq()===0&&(si.z=1),si.normalize(),Zs.crossVectors(i,si),Zs.lengthSq()===0&&(Math.abs(i.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),Zs.crossVectors(i,si)),Zs.normalize(),vc.crossVectors(si,Zs),s[0]=Zs.x,s[4]=vc.x,s[8]=si.x,s[1]=Zs.y,s[5]=vc.y,s[9]=si.y,s[2]=Zs.z,s[6]=vc.z,s[10]=si.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],x=i[6],_=i[10],g=i[14],y=i[3],b=i[7],v=i[11],A=i[15],T=s[0],m=s[4],M=s[8],I=s[12],E=s[1],U=s[5],O=s[9],L=s[13],H=s[2],Y=s[6],D=s[10],V=s[14],Q=s[3],X=s[7],nt=s[11],pt=s[15];return r[0]=a*T+o*E+l*H+c*Q,r[4]=a*m+o*U+l*Y+c*X,r[8]=a*M+o*O+l*D+c*nt,r[12]=a*I+o*L+l*V+c*pt,r[1]=h*T+u*E+d*H+f*Q,r[5]=h*m+u*U+d*Y+f*X,r[9]=h*M+u*O+d*D+f*nt,r[13]=h*I+u*L+d*V+f*pt,r[2]=p*T+x*E+_*H+g*Q,r[6]=p*m+x*U+_*Y+g*X,r[10]=p*M+x*O+_*D+g*nt,r[14]=p*I+x*L+_*V+g*pt,r[3]=y*T+b*E+v*H+A*Q,r[7]=y*m+b*U+v*Y+A*X,r[11]=y*M+b*O+v*D+A*nt,r[15]=y*I+b*L+v*V+A*pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],x=t[7],_=t[11],g=t[15],y=l*f-c*d,b=o*f-c*u,v=o*d-l*u,A=a*f-c*h,T=a*d-l*h,m=a*u-o*h;return e*(x*y-_*b+g*v)-i*(p*y-_*A+g*T)+s*(p*b-x*A+g*m)-r*(p*v-x*T+_*m)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],x=t[13],_=t[14],g=t[15],y=e*o-i*a,b=e*l-s*a,v=e*c-r*a,A=i*l-s*o,T=i*c-r*o,m=s*c-r*l,M=h*x-u*p,I=h*_-d*p,E=h*g-f*p,U=u*_-d*x,O=u*g-f*x,L=d*g-f*_,H=y*L-b*O+v*U+A*E-T*I+m*M;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/H;return t[0]=(o*L-l*O+c*U)*Y,t[1]=(s*O-i*L-r*U)*Y,t[2]=(x*m-_*T+g*A)*Y,t[3]=(d*T-u*m-f*A)*Y,t[4]=(l*E-a*L-c*I)*Y,t[5]=(e*L-s*E+r*I)*Y,t[6]=(_*v-p*m-g*b)*Y,t[7]=(h*m-d*v+f*b)*Y,t[8]=(a*O-o*E+c*M)*Y,t[9]=(i*E-e*O-r*M)*Y,t[10]=(p*T-x*v+g*y)*Y,t[11]=(u*v-h*T-f*y)*Y,t[12]=(o*I-a*U-l*M)*Y,t[13]=(e*U-i*I+s*M)*Y,t[14]=(x*b-p*A-_*y)*Y,t[15]=(h*A-u*b+d*y)*Y,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,x=a*h,_=a*u,g=o*u,y=l*c,b=l*h,v=l*u,A=i.x,T=i.y,m=i.z;return s[0]=(1-(x+g))*A,s[1]=(f+v)*A,s[2]=(p-b)*A,s[3]=0,s[4]=(f-v)*T,s[5]=(1-(d+g))*T,s[6]=(_+y)*T,s[7]=0,s[8]=(p+b)*m,s[9]=(_-y)*m,s[10]=(1-(d+x))*m,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=sa.set(s[0],s[1],s[2]).length(),o=sa.set(s[4],s[5],s[6]).length(),l=sa.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Oi.copy(this);let c=1/a,h=1/o,u=1/l;return Oi.elements[0]*=c,Oi.elements[1]*=c,Oi.elements[2]*=c,Oi.elements[4]*=h,Oi.elements[5]*=h,Oi.elements[6]*=h,Oi.elements[8]*=u,Oi.elements[9]*=u,Oi.elements[10]*=u,e.setFromRotationMatrix(Oi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=vi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===vi)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===wa)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=vi,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),f=-(i+s)/(i-s),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===vi)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===wa)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Uh.prototype.isMatrix4=!0;var pe=Uh,sa=new G,Oi=new pe,ib=new G(0,0,0),sb=new G(1,1,1),Zs=new G,vc=new G,si=new G,Jg=new pe,jg=new ss,rs=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ce(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ce(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Yt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Jg.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Jg,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return jg.setFromEuler(this),this.setFromQuaternion(jg,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rs.DEFAULT_ORDER="XYZ";var Ea=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},rb=0,Qg=new G,ra=new ss,Ss=new pe,bc=new G,Io=new G,ab=new G,ob=new ss,t0=new G(1,0,0),e0=new G(0,1,0),n0=new G(0,0,1),i0={type:"added"},lb={type:"removed"},aa={type:"childadded",child:null},jd={type:"childremoved",child:null},Qd=!0,tf=!0,wn=class n extends is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rb++}),this.uuid=Us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new G,e=new rs,i=new ss,s=new G(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new ee}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=Qd,this.matrixWorldAutoUpdate=tf,this.matrixWorldNeedsUpdate=!1,this.layers=new Ea,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ra.setFromAxisAngle(t,e),this.quaternion.multiply(ra),this}rotateOnWorldAxis(t,e){return ra.setFromAxisAngle(t,e),this.quaternion.premultiply(ra),this}rotateX(t){return this.rotateOnAxis(t0,t)}rotateY(t){return this.rotateOnAxis(e0,t)}rotateZ(t){return this.rotateOnAxis(n0,t)}translateOnAxis(t,e){return Qg.copy(t).applyQuaternion(this.quaternion),this.position.add(Qg.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(t0,t)}translateY(t){return this.translateOnAxis(e0,t)}translateZ(t){return this.translateOnAxis(n0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ss.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?bc.copy(t):bc.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Io.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ss.lookAt(Io,bc,this.up):Ss.lookAt(bc,Io,this.up),this.quaternion.setFromRotationMatrix(Ss),s&&(Ss.extractRotation(s.matrixWorld),ra.setFromRotationMatrix(Ss),this.quaternion.premultiply(ra.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(i0),aa.child=t,this.dispatchEvent(aa),aa.child=null):qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(lb),jd.child=t,this.dispatchEvent(jd),jd.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ss.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ss.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ss),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(i0),aa.child=t,this.dispatchEvent(aa),aa.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Io,t,ab),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Io,ob,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return bi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Qd}static set DEFAULT_MATRIX_AUTO_UPDATE(t){bi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Qd=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return bi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),tf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){bi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),tf=t}};wn.DEFAULT_UP=new G(0,1,0);var Zn=class extends wn{constructor(){super(),this.isGroup=!0,this.type="Group"}},cb={type:"move"},Ra=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let _=e.getJointPose(x,i),g=this._getHandJoint(c,x);_!==null&&(g.matrix.fromArray(_.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=_.radius),g.visible=_!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(cb)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Zn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},M1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ki={h:0,s:0,l:0},Ar={h:0,s:0,l:0};function ef(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var te=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ye.workingColorSpace){return this.r=t,this.g=e,this.b=i,ye.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ye.workingColorSpace){if(t=Qv(t,1),e=ce(e,0,1),i=ce(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=ef(a,r,t+1/3),this.g=ef(a,r,t),this.b=ef(a,r,t-1/3)}return ye.colorSpaceToWorking(this,s),this}setStyle(t,e=Sn){function i(r){r!==void 0&&parseFloat(r)<1&&Yt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Yt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Yt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Sn){let i=M1[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Yt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Rs(t.r),this.g=Rs(t.g),this.b=Rs(t.b),this}copyLinearToSRGB(t){return this.r=ba(t.r),this.g=ba(t.g),this.b=ba(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Sn){return ye.workingToColorSpace(Dn.copy(this),t),Math.round(ce(Dn.r*255,0,255))*65536+Math.round(ce(Dn.g*255,0,255))*256+Math.round(ce(Dn.b*255,0,255))}getHexString(t=Sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.workingToColorSpace(Dn.copy(this),e);let i=Dn.r,s=Dn.g,r=Dn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ye.workingColorSpace){return ye.workingToColorSpace(Dn.copy(this),e),t.r=Dn.r,t.g=Dn.g,t.b=Dn.b,t}getStyle(t=Sn){ye.workingToColorSpace(Dn.copy(this),t);let e=Dn.r,i=Dn.g,s=Dn.b;return t!==Sn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ki),this.setHSL(ki.h+t,ki.s+e,ki.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ki),t.getHSL(Ar),ki.s===0&&(ki.h=Ar.h),Ar.s===0&&(Ar.h=ki.h);let i=qd(ki.h,Ar.h,e),s=qd(ki.s,Ar.s,e),r=qd(ki.l,Ar.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dn=new te;te.NAMES=M1;var Pr=class extends wn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rs,this.environmentIntensity=1,this.environmentRotation=new rs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Bi=new G,ws=new G,nf=new G,Ts=new G,oa=new G,la=new G,s0=new G,sf=new G,rf=new G,af=new G,of=new we,lf=new we,cf=new we,Ca=class n{constructor(t=new G,e=new G,i=new G){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Bi.subVectors(t,e),s.cross(Bi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Bi.subVectors(s,e),ws.subVectors(i,e),nf.subVectors(t,e);let a=Bi.dot(Bi),o=Bi.dot(ws),l=Bi.dot(nf),c=ws.dot(ws),h=ws.dot(nf),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ts)===null?!1:Ts.x>=0&&Ts.y>=0&&Ts.x+Ts.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Ts)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ts.x),l.addScaledVector(a,Ts.y),l.addScaledVector(o,Ts.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return of.setScalar(0),lf.setScalar(0),cf.setScalar(0),of.fromBufferAttribute(t,e),lf.fromBufferAttribute(t,i),cf.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(of,r.x),a.addScaledVector(lf,r.y),a.addScaledVector(cf,r.z),a}static isFrontFacing(t,e,i,s){return Bi.subVectors(i,e),ws.subVectors(t,e),Bi.cross(ws).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bi.subVectors(this.c,this.b),ws.subVectors(this.a,this.b),Bi.cross(ws).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;oa.subVectors(s,i),la.subVectors(r,i),sf.subVectors(t,i);let l=oa.dot(sf),c=la.dot(sf);if(l<=0&&c<=0)return e.copy(i);rf.subVectors(t,s);let h=oa.dot(rf),u=la.dot(rf);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(oa,a);af.subVectors(t,r);let f=oa.dot(af),p=la.dot(af);if(p>=0&&f<=p)return e.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(la,o);let _=h*p-f*u;if(_<=0&&u-h>=0&&f-p>=0)return s0.subVectors(r,s),o=(u-h)/(u-h+(f-p)),e.copy(s).addScaledVector(s0,o);let g=1/(_+x+d);return a=x*g,o=d*g,e.copy(i).addScaledVector(oa,a).addScaledVector(la,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Vi=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(zi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(zi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=zi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,zi):zi.fromBufferAttribute(r,a),zi.applyMatrix4(t.matrixWorld),this.expandByPoint(zi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Mc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Mc.copy(i.boundingBox)),Mc.applyMatrix4(t.matrixWorld),this.union(Mc)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,zi),zi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Po),Sc.subVectors(this.max,Po),ca.subVectors(t.a,Po),ha.subVectors(t.b,Po),ua.subVectors(t.c,Po),!hf(hb,ca,ha,ua,Sc)))return!1;Ks.subVectors(ha,ca),Js.subVectors(ua,ha),Er.subVectors(ca,ua);let e=[0,-Ks.z,Ks.y,0,-Js.z,Js.y,0,-Er.z,Er.y,Ks.z,0,-Ks.x,Js.z,0,-Js.x,Er.z,0,-Er.x,-Ks.y,Ks.x,0,-Js.y,Js.x,0,-Er.y,Er.x,0];return hf(e,ca,ha,ua,Sc)?(wc.crossVectors(Ks,Js),e=[wc.x,wc.y,wc.z],hf(e,ca,ha,ua,Sc)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(As[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),As[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),As[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),As[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),As[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),As[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),As[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),As[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(As),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},As=[new G,new G,new G,new G,new G,new G,new G,new G],zi=new G,Mc=new Vi,ca=new G,ha=new G,ua=new G,Ks=new G,Js=new G,Er=new G,Po=new G,Sc=new G,wc=new G,Rr=new G,hb=[1,0,0,0,1,0,0,0,1];function hf(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Rr.fromArray(n,r);let o=s.x*Math.abs(Rr.x)+s.y*Math.abs(Rr.y)+s.z*Math.abs(Rr.z),l=t.dot(Rr),c=e.dot(Rr),h=i.dot(Rr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var on=new G,Tc=new ht,ub=0,ln=class extends is{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ub++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ap,this.updateRanges=[],this.gpuType=Jn,this.version=0,this._normalizationScale=t!==void 0?Mu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Tc.fromBufferAttribute(this,e),Tc.applyMatrix3(t),this.setXY(e,Tc.x,Tc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)on.fromBufferAttribute(this,e),on.applyMatrix3(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)on.fromBufferAttribute(this,e),on.applyMatrix4(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)on.fromBufferAttribute(this,e),on.applyNormalMatrix(t),this.setXYZ(e,on.x,on.y,on.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)on.fromBufferAttribute(this,e),on.transformDirection(t),this.setXYZ(e,on.x,on.y,on.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):v1(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):b1(t,this.array)}};var Ko=class extends ln{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Jo=class extends ln{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var me=class extends ln{constructor(t,e,i){super(new Float32Array(t),e,i)}},db=new Vi,Lo=new G,uf=new G,as=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):db.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Lo.subVectors(t,this.center);let e=Lo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Lo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(uf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Lo.copy(t.center).add(uf)),this.expandByPoint(Lo.copy(t.center).sub(uf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},fb=0,yi=new pe,df=new wn,da=new G,ri=new Vi,Do=new Vi,ji=new G,Ac=new G,Ec=new G,cn=class n extends is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fb++}),this.uuid=Us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Kv(t)?Jo:Ko)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ee().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return yi.makeRotationFromQuaternion(t),this.applyMatrix4(yi),this}rotateX(t){return yi.makeRotationX(t),this.applyMatrix4(yi),this}rotateY(t){return yi.makeRotationY(t),this.applyMatrix4(yi),this}rotateZ(t){return yi.makeRotationZ(t),this.applyMatrix4(yi),this}translate(t,e,i){return yi.makeTranslation(t,e,i),this.applyMatrix4(yi),this}scale(t,e,i){return yi.makeScale(t,e,i),this.applyMatrix4(yi),this}lookAt(t){return df.lookAt(t),df.updateMatrix(),this.applyMatrix4(df.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(da).negate(),this.translate(da.x,da.y,da.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new me(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Yt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];ri.setFromBufferAttribute(r),this.morphTargetsRelative?(Ac.addVectors(this.boundingBox.min,ri.min),Ec.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(Ac),this.boundingBox.expandByPoint(Ec)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new as);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let i=this.boundingSphere.center;if(ri.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Do.setFromBufferAttribute(o),this.morphTargetsRelative?(Ac.addVectors(ri.min,Do.min),Ec.addVectors(ri.max,Do.max),ri.expandByPoint(Ac),ri.expandByPoint(Ec)):(ri.expandByPoint(Do.min),ri.expandByPoint(Do.max))}ri.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)ji.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ji));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ji.fromBufferAttribute(o,c),l&&(da.fromBufferAttribute(t,c),ji.add(da)),s=Math.max(s,i.distanceToSquared(ji))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ln(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let I=0;I<i.count;I++)o[I]=new G,l[I]=new G;let h=new G,u=new G,d=new G,f=new ht,p=new ht,x=new ht,_=new G,g=new G;function y(I,E,U){c[I]=c[E]=c[U]=1,h.fromBufferAttribute(i,I),u.fromBufferAttribute(i,E),d.fromBufferAttribute(i,U),f.fromBufferAttribute(r,I),p.fromBufferAttribute(r,E),x.fromBufferAttribute(r,U),u.sub(h),d.sub(h),p.sub(f),x.sub(f);let O=1/(p.x*x.y-x.x*p.y);isFinite(O)&&(_.copy(u).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(O),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(O),o[I].add(_),o[E].add(_),o[U].add(_),l[I].add(g),l[E].add(g),l[U].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let I=0,E=b.length;I<E;++I){let U=b[I],O=U.start,L=U.count;for(let H=O,Y=Math.min(t.count,O+L);H<Y;H+=3)y(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let v=new G,A=new G,T=new G,m=new G;function M(I){T.fromBufferAttribute(s,I),m.copy(T);let E=o[I];v.copy(E),v.sub(T.multiplyScalar(T.dot(E))).normalize(),v.lengthSq()===0&&(Math.abs(m.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(m,v).normalize()),A.crossVectors(m,E);let O=A.dot(l[I])<0?-1:1;a.setXYZW(I,v.x,v.y,v.z,O)}for(let I=0,E=i.count;I<E;++I)c[I]&&M(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ln(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new G,r=new G,a=new G,o=new G,l=new G,c=new G,h=new G,u=new G;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),x=t.getX(d+1),_=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,_),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,_),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(_,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ji.fromBufferAttribute(t,e),ji.normalize(),t.setXYZ(e,ji.x,ji.y,ji.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let x=0,_=l.length;x<_;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new ln(d,h,u)}if(this.index===null)return Yt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},fh=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ap,this.updateRanges=[],this.version=0,this.uuid=Us()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=r0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=r0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function r0(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Us()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var zn=new G,jo=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?Mu(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)zn.fromBufferAttribute(this,e),zn.applyMatrix4(t),this.setXYZ(e,zn.x,zn.y,zn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)zn.fromBufferAttribute(this,e),zn.applyNormalMatrix(t),this.setXYZ(e,zn.x,zn.y,zn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)zn.fromBufferAttribute(this,e),zn.transformDirection(t),this.setXYZ(e,zn.x,zn.y,zn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Yo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ln(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Yo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):v1(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):b1(t,this.data.array)}},ff=new G,pb=new G,mb=new ee,Gi=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=ff.subVectors(i,e).cross(pb.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(ff),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||mb.getNormalMatrix(t),s=this.coplanarPoint(ff).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},gb=0,Hi=class extends is{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gb++}),this.uuid=Us(),this.name="",this.type="Material",this.blending=Ga,this.side=hs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gf,this.blendDst=Vf,this.blendEquation=Br,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=Ma,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=h1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qc,this.stencilZFail=Qc,this.stencilZPass=Qc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Yt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new te().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Gi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ht().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ht().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ia=class extends Hi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new te(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},fa,No=new G,pa=new G,ma=new G,ga=new ht,Uo=new ht,S1=new pe,Rc=new G,Fo=new G,Cc=new G,a0=new ht,pf=new ht,o0=new ht,Qo=class extends wn{constructor(t=new Ia){if(super(),this.isSprite=!0,this.type="Sprite",fa===void 0){fa=new cn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new fh(e,5);fa.setIndex([0,1,2,0,2,3]),fa.setAttribute("position",new jo(i,3,0,!1)),fa.setAttribute("uv",new jo(i,2,3,!1))}this.geometry=fa,this.material=t,this.center=new ht(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&qt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),pa.setFromMatrixScale(this.matrixWorld),S1.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ma.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&pa.multiplyScalar(-ma.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Ic(Rc.set(-.5,-.5,0),ma,a,pa,s,r),Ic(Fo.set(.5,-.5,0),ma,a,pa,s,r),Ic(Cc.set(.5,.5,0),ma,a,pa,s,r),a0.set(0,0),pf.set(1,0),o0.set(1,1);let o=t.ray.intersectTriangle(Rc,Fo,Cc,!1,No);if(o===null&&(Ic(Fo.set(-.5,.5,0),ma,a,pa,s,r),pf.set(0,1),o=t.ray.intersectTriangle(Rc,Cc,Fo,!1,No),o===null))return;let l=t.ray.origin.distanceTo(No);l<t.near||l>t.far||e.push({distance:l,point:No.clone(),uv:Ca.getInterpolation(No,Rc,Fo,Cc,a0,pf,o0,new ht),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Ic(n,t,e,i,s,r){ga.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Uo.x=r*ga.x-s*ga.y,Uo.y=s*ga.x+r*ga.y):Uo.copy(ga),n.copy(t),n.x+=Uo.x,n.y+=Uo.y,n.applyMatrix4(S1)}var Es=new G,mf=new G,Pc=new G,Lc=new G,Pa=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Es)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Es.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Es.copy(this.origin).addScaledVector(this.direction,e),Es.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){mf.copy(t).add(e).multiplyScalar(.5),Pc.copy(e).sub(t).normalize(),Lc.copy(this.origin).sub(mf);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Pc),o=Lc.dot(this.direction),l=-Lc.dot(Pc),c=Lc.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(mf).addScaledVector(Pc,d),f}intersectSphere(t,e){if(t.radius<0)return null;Es.subVectors(t.center,this.origin);let i=Es.dot(this.direction),s=Es.dot(Es)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Es)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,p=e.x-a.x,x=e.y-a.y,_=e.z-a.z,g=i.x-a.x,y=i.y-a.y,b=i.z-a.z,v=Math.abs(l),A=Math.abs(c),T=Math.abs(h),m,M,I,E,U,O,L,H,Y,D,V,Q;if(v>=A&&v>=T?(I=l,O=u,Y=p,Q=g,l>=0?(m=c,M=h,E=d,U=f,L=x,H=_,D=y,V=b):(m=h,M=c,E=f,U=d,L=_,H=x,D=b,V=y)):A>=T?(I=c,O=d,Y=x,Q=y,c>=0?(m=h,M=l,E=f,U=u,L=_,H=p,D=b,V=g):(m=l,M=h,E=u,U=f,L=p,H=_,D=g,V=b)):(I=h,O=f,Y=_,Q=b,h>=0?(m=l,M=c,E=u,U=d,L=p,H=x,D=g,V=y):(m=c,M=l,E=d,U=u,L=x,H=p,D=y,V=g)),I===0)return null;let X=m/I,nt=M/I,pt=1/I,yt=E-X*O,Ct=U-nt*O,K=L-X*Y,ut=H-nt*Y,St=D-X*Q,Et=V-nt*Q,ct=St*ut-Et*K,gt=yt*Et-Ct*St,_e=K*Ct-ut*yt;if(s){if(ct<0||gt<0||_e<0)return null}else if((ct<0||gt<0||_e<0)&&(ct>0||gt>0||_e>0))return null;let Ft=ct+gt+_e;if(Ft===0)return null;let $t=pt*(ct*O+gt*Y+_e*Q);return(Ft>0?$t<0:$t>0)?null:this.at($t/Ft,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Cs=class extends Hi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rs,this.combine=Fh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},l0=new pe,Cr=new Pa,Dc=new as,c0=new G,Nc=new G,Uc=new G,Fc=new G,h0=new G,u0=new G,d0=new G,Oc=new ht,kc=new ht,Bc=new ht,gf=new we,zc=new we,f0=new G,Gc=new G,ne=class extends wn{constructor(t=new cn,e=new Cs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){zc.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(gf.fromBufferAttribute(a[c],e),o?zc.addScaledVector(gf,u):zc.addScaledVector(gf.sub(i),u))}i.add(zc)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Dc.copy(i.boundingSphere),Dc.applyMatrix4(r),Cr.copy(t.ray).recast(t.near),!(Dc.containsPoint(Cr.origin)===!1&&(Cr.intersectSphere(Dc,c0)===null||Cr.origin.distanceToSquared(c0)>(t.far-t.near)**2))&&(l0.copy(r).invert(),Cr.copy(t.ray).applyMatrix4(l0),!(i.boundingBox!==null&&Cr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Cr)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let _=d[p],g=a[_.materialIndex],y=Math.max(_.start,f.start),b=Math.min(o.count,Math.min(_.start+_.count,f.start+f.count));for(let v=y,A=b;v<A;v+=3){let T=o.getX(v),m=o.getX(v+1),M=o.getX(v+2);s=Vc(this,g,t,i,c,h,u,T,m,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let _=p,g=x;_<g;_+=3){let y=o.getX(_),b=o.getX(_+1),v=o.getX(_+2);s=Vc(this,a,t,i,c,h,u,y,b,v),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let _=d[p],g=a[_.materialIndex],y=Math.max(_.start,f.start),b=Math.min(l.count,Math.min(_.start+_.count,f.start+f.count));for(let v=y,A=b;v<A;v+=3){let T=v,m=v+1,M=v+2;s=Vc(this,g,t,i,c,h,u,T,m,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let _=p,g=x;_<g;_+=3){let y=_,b=_+1,v=_+2;s=Vc(this,a,t,i,c,h,u,y,b,v),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}}};function _b(n,t,e,i,s,r,a,o){let l;if(t.side===mn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===hs,o),l===null)return null;Gc.copy(o),Gc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Gc);return c<e.near||c>e.far?null:{distance:c,point:Gc.clone(),object:n}}function Vc(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Nc),n.getVertexAttribute("position",l,Uc),n.getVertexAttribute("position",c,Fc);let h=_b(n,t,e,i,Nc,Uc,Fc,f0);if(h){let u=new G;Ca.getBarycoord(f0,Nc,Uc,Fc,u),s&&(n.getVertexAttribute("uv",o,Oc),n.getVertexAttribute("uv",l,kc),n.getVertexAttribute("uv",c,Bc),h.uv=new ht().addScaledVector(Oc,u.x).addScaledVector(kc,u.y).addScaledVector(Bc,u.z)),r&&(n.getVertexAttribute("uv1",o,Oc),n.getVertexAttribute("uv1",l,kc),n.getVertexAttribute("uv1",c,Bc),h.uv1=new ht().addScaledVector(Oc,u.x).addScaledVector(kc,u.y).addScaledVector(Bc,u.z)),a&&(n.getVertexAttribute("normal",o,h0),n.getVertexAttribute("normal",l,u0),n.getVertexAttribute("normal",c,d0),h.normal=new G().addScaledVector(h0,u.x).addScaledVector(u0,u.y).addScaledVector(d0,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new G,materialIndex:0};Ca.getNormal(Nc,Uc,Fc,d.normal),h.face=d,h.barycoord=u}return h}var Oo=new we,p0=new we,m0=new we,g0=new we,ko=new we,Hc=new G,_f=new as,_0=new pe,xf=new Pa,tl=class extends ne{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Sf,this.bindMatrix=new pe,this.bindMatrixInverse=new pe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Vi),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Hc),this.boundingBox.expandByPoint(Hc)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new as),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Hc),this.boundingSphere.expandByPoint(Hc)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_f.copy(this.boundingSphere),_f.applyMatrix4(s),t.ray.intersectsSphere(_f)!==!1&&(_0.copy(s).invert(),xf.copy(t.ray).applyMatrix4(_0),!(this.boundingBox!==null&&xf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,xf)))}getVertexAttribute(t,e,i){return super.getVertexAttribute(t,e,i),t==="position"?this.applyBoneTransform(e,i):(t==="normal"||t==="tangent")&&(ko.set(i.x,i.y,i.z,0),this.applyBoneTransform(e,ko),i.x=ko.x,i.y=ko.y,i.z=ko.z),i}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new we,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Sf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===a1?this.bindMatrixInverse.copy(this.bindMatrix).invert():Yt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;p0.fromBufferAttribute(s.attributes.skinIndex,t),m0.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Oo.copy(e),e.set(0,0,0,0)):(Oo.set(e.x,e.y,e.z,1),e.set(0,0,0)),Oo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=m0.getComponent(r);if(a!==0){let o=p0.getComponent(r);g0.copy(Oo).applyMatrix4(i.boneInverses[o]).applyMatrix4(i.bones[o].matrixWorld),e.addScaledVector(g0,a)}}return e.isVector4&&(e.w=Oo.w),e.applyMatrix4(this.bindMatrixInverse)}},La=class extends wn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Da=class extends Vn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Ye,h=Ye,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},x0=new pe,xb=new pe,el=class n{constructor(t=[],e=[]){this.uuid=Us(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Yt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new pe)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new pe;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:xb;x0.multiplyMatrices(o,e[r]),x0.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new Da(e,t,t,Mi,Jn);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],a=e[r];a===void 0&&(Yt("Skeleton: No bone found with UUID:",r),a=new La),this.bones.push(a),this.boneInverses.push(new pe().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=i[s];t.boneInverses.push(o.toArray())}return t}},nl=class extends ln{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},_a=new pe,y0=new pe,Wc=[],v0=new Vi,yb=new pe,Bo=new ne,zo=new as,il=class extends ne{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new nl(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,yb)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Vi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,_a),v0.copy(t.boundingBox).applyMatrix4(_a),this.boundingBox.union(v0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new as),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,_a),zo.copy(t.boundingSphere).applyMatrix4(_a),this.boundingSphere.union(zo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Bo.geometry=this.geometry,Bo.material=this.material,Bo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zo.copy(this.boundingSphere),zo.applyMatrix4(i),t.ray.intersectsSphere(zo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,_a),y0.multiplyMatrices(i,_a),Bo.matrixWorld=y0,Bo.raycast(t,Wc);for(let a=0,o=Wc.length;a<o;a++){let l=Wc[a];l.instanceId=r,l.object=this,e.push(l)}Wc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new nl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Da(new Float32Array(s*this.count),s,this.count,Gh,Jn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ir=new as,vb=new ht(.5,.5),Xc=new G,Qs=class{constructor(t=new Gi,e=new Gi,i=new Gi,s=new Gi,r=new Gi,a=new Gi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=vi,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],x=r[9],_=r[10],g=r[11],y=r[12],b=r[13],v=r[14],A=r[15];if(s[0].setComponents(c-a,f-h,g-p,A-y).normalize(),s[1].setComponents(c+a,f+h,g+p,A+y).normalize(),s[2].setComponents(c+o,f+u,g+x,A+b).normalize(),s[3].setComponents(c-o,f-u,g-x,A-b).normalize(),i)s[4].setComponents(l,d,_,v).normalize(),s[5].setComponents(c-l,f-d,g-_,A-v).normalize();else if(s[4].setComponents(c-l,f-d,g-_,A-v).normalize(),e===vi)s[5].setComponents(c+l,f+d,g+_,A+v).normalize();else if(e===wa)s[5].setComponents(l,d,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ir.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ir.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ir)}intersectsSprite(t){Ir.center.set(0,0,0);let e=vb.distanceTo(t.center);return Ir.radius=.7071067811865476+e,Ir.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ir)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Xc.x=s.normal.x>0?t.max.x:t.min.x,Xc.y=s.normal.y>0?t.max.y:t.min.y,Xc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Xc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},b0=new pe,ph=class n{constructor(){this.coordinateSystem=vi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];b0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Qs),i[s].setFromProjectionMatrix(b0,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Qs),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var sl=class extends Vn{constructor(t=[],e=Ds,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},rl=class extends Vn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Is=class extends Vn{constructor(t,e,i=Wi,s,r,a,o=Ye,l=Ye,c,h=ns,u=1){if(h!==ns&&h!==ds)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Aa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},al=class extends Is{constructor(t,e=Wi,i=Ds,s,r,a=Ye,o=Ye,l,c=ns){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ol=class extends Vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},os=class n extends cn{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,s,a,2),p("x","z","y",1,-1,t,i,-e,s,a,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new me(c,3)),this.setAttribute("normal",new me(h,3)),this.setAttribute("uv",new me(u,2));function p(x,_,g,y,b,v,A,T,m,M,I){let E=v/m,U=A/M,O=v/2,L=A/2,H=T/2,Y=m+1,D=M+1,V=0,Q=0,X=new G;for(let nt=0;nt<D;nt++){let pt=nt*U-L;for(let yt=0;yt<Y;yt++){let Ct=yt*E-O;X[x]=Ct*y,X[_]=pt*b,X[g]=H,c.push(X.x,X.y,X.z),X[x]=0,X[_]=0,X[g]=T>0?1:-1,h.push(X.x,X.y,X.z),u.push(yt/m),u.push(1-nt/M),V+=1}}for(let nt=0;nt<M;nt++)for(let pt=0;pt<m;pt++){let yt=d+pt+Y*nt,Ct=d+pt+Y*(nt+1),K=d+(pt+1)+Y*(nt+1),ut=d+(pt+1)+Y*nt;l.push(yt,Ct,ut),l.push(Ct,K,ut),Q+=6}o.addGroup(f,Q,I),f+=Q,d+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ps=class n extends cn{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new G,h=new ht;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new me(a,3)),this.setAttribute("normal",new me(o,3)),this.setAttribute("uv",new me(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Na=class n extends cn{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,x=[],_=i/2,g=0;y(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new me(u,3)),this.setAttribute("normal",new me(d,3)),this.setAttribute("uv",new me(f,2));function y(){let v=new G,A=new G,T=0,m=(e-t)/i;for(let M=0;M<=r;M++){let I=[],E=M/r,U=E*(e-t)+t;for(let O=0;O<=s;O++){let L=O/s,H=L*l+o,Y=Math.sin(H),D=Math.cos(H);A.x=U*Y,A.y=-E*i+_,A.z=U*D,u.push(A.x,A.y,A.z),v.set(Y,m,D).normalize(),d.push(v.x,v.y,v.z),f.push(L,1-E),I.push(p++)}x.push(I)}for(let M=0;M<s;M++)for(let I=0;I<r;I++){let E=x[I][M],U=x[I+1][M],O=x[I+1][M+1],L=x[I][M+1];(t>0||I!==0)&&(h.push(E,U,L),T+=3),(e>0||I!==r-1)&&(h.push(U,O,L),T+=3)}c.addGroup(g,T,0),g+=T}function b(v){let A=p,T=new ht,m=new G,M=0,I=v===!0?t:e,E=v===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,_*E,0),d.push(0,E,0),f.push(.5,.5),p++;let U=p;for(let O=0;O<=s;O++){let H=O/s*l+o,Y=Math.cos(H),D=Math.sin(H);m.x=I*D,m.y=_*E,m.z=I*Y,u.push(m.x,m.y,m.z),d.push(0,E,0),T.x=Y*.5+.5,T.y=D*.5*E+.5,f.push(T.x,T.y),p++}for(let O=0;O<s;O++){let L=A+O,H=U+O;v===!0?h.push(H,H+1,L):h.push(H+1,H,L),M+=3}c.addGroup(g,M,v===!0?1:2),g+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var oi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Yt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ht:new G);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new G,s=[],r=[],a=[],o=new G,l=new pe;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new G)}r[0]=new G,a[0]=new G;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ce(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ce(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ua=class extends oi{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ht){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},mh=class extends Ua{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function lp(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var M0=new G,S0=new G,yf=new lp,vf=new lp,bf=new lp,gh=class extends oi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new G){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(S0.subVectors(s[0],s[1]).add(s[0]),c=S0);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(M0.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=M0),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),_<1e-4&&(_=x),yf.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,x,_),vf.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,x,_),bf.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,x,_)}else this.curveType==="catmullrom"&&(yf.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),vf.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),bf.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(yf.calc(l),vf.calc(l),bf.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new G().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function w0(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function bb(n,t){let e=1-n;return e*e*t}function Mb(n,t){return 2*(1-n)*n*t}function Sb(n,t){return n*n*t}function Vo(n,t,e,i){return bb(n,t)+Mb(n,e)+Sb(n,i)}function wb(n,t){let e=1-n;return e*e*e*t}function Tb(n,t){let e=1-n;return 3*e*e*n*t}function Ab(n,t){return 3*(1-n)*n*n*t}function Eb(n,t){return n*n*n*t}function Ho(n,t,e,i,s){return wb(n,t)+Tb(n,e)+Ab(n,i)+Eb(n,s)}var ll=class extends oi{constructor(t=new ht,e=new ht,i=new ht,s=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ht){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ho(t,s.x,r.x,a.x,o.x),Ho(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},_h=class extends oi{constructor(t=new G,e=new G,i=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new G){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ho(t,s.x,r.x,a.x,o.x),Ho(t,s.y,r.y,a.y,o.y),Ho(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},cl=class extends oi{constructor(t=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xh=class extends oi{constructor(t=new G,e=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new G){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new G){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hl=class extends oi{constructor(t=new ht,e=new ht,i=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ht){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Vo(t,s.x,r.x,a.x),Vo(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yh=class extends oi{constructor(t=new G,e=new G,i=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new G){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Vo(t,s.x,r.x,a.x),Vo(t,s.y,r.y,a.y),Vo(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ul=class extends oi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(w0(o,l.x,c.x,h.x,u.x),w0(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new ht().fromArray(s))}return this}},Rf=Object.freeze({__proto__:null,ArcCurve:mh,CatmullRomCurve3:gh,CubicBezierCurve:ll,CubicBezierCurve3:_h,EllipseCurve:Ua,LineCurve:cl,LineCurve3:xh,QuadraticBezierCurve:hl,QuadraticBezierCurve3:yh,SplineCurve:ul}),vh=class extends oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Rf[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Rf[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Lr=class extends vh{constructor(t){super(),this.type="Path",this.currentPoint=new ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new cl(this.currentPoint.clone(),new ht(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new hl(this.currentPoint.clone(),new ht(t,e),new ht(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new ll(this.currentPoint.clone(),new ht(t,e),new ht(i,s),new ht(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new ul(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new Ua(t,e,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ls=class extends Lr{constructor(t){super(t),this.uuid=Us(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Lr().fromJSON(s))}return this}};function Rb(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=w1(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Db(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let h=o,u=l;for(let d=e;d<s;d+=e){let f=n[d],p=n[d+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return dl(r,a,e,o,l,c,0),a}function w1(n,t,e,i,s){let r;if(s===Wb(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=T0(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=T0(a/i|0,n[a],n[a+1],r);return r&&Fa(r,r.next)&&(pl(r),r=r.next),r}function Dr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Fa(e,e.next)||qe(e.prev,e,e.next)===0)){if(pl(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function dl(n,t,e,i,s,r,a){if(!n)return;!a&&r&&kb(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Ib(n,i,s,r):Cb(n)){t.push(l.i,n.i,c.i),pl(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Pb(Dr(n),t),dl(n,t,e,i,s,r,2)):a===2&&Lb(n,t,e,i,s,r):dl(Dr(n),t,e,i,s,r,1);break}}}function Cb(n){let t=n.prev,e=n,i=n.next;if(qe(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Go(s,o,r,l,a,c,p.x,p.y)&&qe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Ib(n,t,e,i){let s=n.prev,r=n,a=n.next;if(qe(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(h,u,d),x=Math.max(o,l,c),_=Math.max(h,u,d),g=Cf(f,p,t,e,i),y=Cf(x,_,t,e,i),b=n.prevZ,v=n.nextZ;for(;b&&b.z>=g&&v&&v.z<=y;){if(b.x>=f&&b.x<=x&&b.y>=p&&b.y<=_&&b!==s&&b!==a&&Go(o,h,l,u,c,d,b.x,b.y)&&qe(b.prev,b,b.next)>=0||(b=b.prevZ,v.x>=f&&v.x<=x&&v.y>=p&&v.y<=_&&v!==s&&v!==a&&Go(o,h,l,u,c,d,v.x,v.y)&&qe(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;b&&b.z>=g;){if(b.x>=f&&b.x<=x&&b.y>=p&&b.y<=_&&b!==s&&b!==a&&Go(o,h,l,u,c,d,b.x,b.y)&&qe(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;v&&v.z<=y;){if(v.x>=f&&v.x<=x&&v.y>=p&&v.y<=_&&v!==s&&v!==a&&Go(o,h,l,u,c,d,v.x,v.y)&&qe(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Pb(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Fa(i,s)&&A1(i,e,e.next,s)&&fl(i,s)&&fl(s,i)&&(t.push(i.i,e.i,s.i),pl(e),pl(e.next),e=n=s),e=e.next}while(e!==n);return Dr(e)}function Lb(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Gb(a,o)){let l=E1(a,o);a=Dr(a,a.next),l=Dr(l,l.next),dl(a,t,e,i,s,r,0),dl(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Db(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=w1(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(zb(c))}s.sort(Nb);for(let r=0;r<s.length;r++)e=Ub(s[r],e);return e}function Nb(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Ub(n,t){let e=Fb(n,t);if(!e)return t;let i=E1(e,n);return Dr(i,i.next),Dr(e,e.next)}function Fb(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(Fa(n,e))return e;do{if(Fa(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&T1(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);fl(e,n)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Ob(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function Ob(n,t){return qe(n.prev,n,t.prev)<0&&qe(t.next,n,n.next)<0}function kb(n,t,e,i){let s=n;do s.z===0&&(s.z=Cf(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Bb(s)}function Bb(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function Cf(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function zb(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function T1(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function Go(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&T1(n,t,e,i,s,r,a,o)}function Gb(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Vb(n,t)&&(fl(n,t)&&fl(t,n)&&Hb(n,t)&&(qe(n.prev,n,t.prev)||qe(n,t.prev,t))||Fa(n,t)&&qe(n.prev,n,n.next)>0&&qe(t.prev,t,t.next)>0)}function qe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Fa(n,t){return n.x===t.x&&n.y===t.y}function A1(n,t,e,i){let s=qc(qe(n,t,e)),r=qc(qe(n,t,i)),a=qc(qe(e,i,n)),o=qc(qe(e,i,t));return!!(s!==r&&a!==o||s===0&&$c(n,e,t)||r===0&&$c(n,i,t)||a===0&&$c(e,n,i)||o===0&&$c(e,t,i))}function $c(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function qc(n){return n>0?1:n<0?-1:0}function Vb(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&A1(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function fl(n,t){return qe(n.prev,n,n.next)<0?qe(n,t,n.next)>=0&&qe(n,n.prev,t)>=0:qe(n,t,n.prev)<0||qe(n,n.next,t)<0}function Hb(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function E1(n,t){let e=If(n.i,n.x,n.y),i=If(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function T0(n,t,e,i){let s=If(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function pl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function If(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Wb(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Pf=class{static triangulate(t,e,i=2){return Rb(t,e,i)}},es=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];A0(t),E0(i,t);let a=t.length;e.forEach(A0);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,E0(i,e[l]);let o=Pf.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function A0(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function E0(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var ml=class n extends cn{constructor(t=new Ls([new ht(.5,.5),new ht(-.5,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new me(s,3)),this.setAttribute("uv",new me(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,_=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Xb,b,v=!1,A,T,m,M;if(g){b=g.getSpacedPoints(h),v=!0,d=!1;let ot=g.isCatmullRomCurve3?g.closed:!1;A=g.computeFrenetFrames(h,ot),T=new G,m=new G,M=new G}d||(_=0,f=0,p=0,x=0);let I=o.extractPoints(c),E=I.shape,U=I.holes;!es.isClockWise(E)&&(E=E.reverse());for(let ot=0,_t=U.length;ot<_t;ot++){let ft=U[ot];es.isClockWise(ft)&&(U[ot]=ft.reverse())}function L(ot){let ft=10000000000000001e-36,Rt=ot[0];for(let xt=1;xt<=ot.length;xt++){let jt=xt%ot.length,Nt=ot[jt],ae=Nt.x-Rt.x,oe=Nt.y-Rt.y,ge=ae*ae+oe*oe,k=Math.max(Math.abs(Nt.x),Math.abs(Nt.y),Math.abs(Rt.x),Math.abs(Rt.y)),De=ft*k*k;if(ge<=De){ot.splice(jt,1),xt--;continue}Rt=Nt}}L(E),U.forEach(L);let H=U.length,Y=E;for(let ot=0;ot<H;ot++){let _t=U[ot];E=E.concat(_t)}function D(ot,_t,ft){return _t||qt("ExtrudeGeometry: vec does not exist"),ot.clone().addScaledVector(_t,ft)}let V=E.length;function Q(ot,_t,ft){let Rt,xt,jt,Nt=ot.x-_t.x,ae=ot.y-_t.y,oe=ft.x-ot.x,ge=ft.y-ot.y,k=Nt*Nt+ae*ae,De=Nt*ge-ae*oe;if(Math.abs(De)>Number.EPSILON){let se=Math.sqrt(k),Ae=Math.sqrt(oe*oe+ge*ge),mt=_t.x-ae/se,Fe=_t.y+Nt/se,Ht=ft.x-ge/Ae,Jt=ft.y+oe/Ae,C=((Ht-mt)*ge-(Jt-Fe)*oe)/(Nt*ge-ae*oe);Rt=mt+Nt*C-ot.x,xt=Fe+ae*C-ot.y;let S=Rt*Rt+xt*xt;if(S<=2)return new ht(Rt,xt);jt=Math.sqrt(S/2)}else{let se=!1;Nt>Number.EPSILON?oe>Number.EPSILON&&(se=!0):Nt<-Number.EPSILON?oe<-Number.EPSILON&&(se=!0):Math.sign(ae)===Math.sign(ge)&&(se=!0),se?(Rt=-ae,xt=Nt,jt=Math.sqrt(k)):(Rt=Nt,xt=ae,jt=Math.sqrt(k/2))}return new ht(Rt/jt,xt/jt)}let X=[];for(let ot=0,_t=Y.length,ft=_t-1,Rt=ot+1;ot<_t;ot++,ft++,Rt++)ft===_t&&(ft=0),Rt===_t&&(Rt=0),X[ot]=Q(Y[ot],Y[ft],Y[Rt]);let nt=[],pt,yt=X.concat();for(let ot=0,_t=H;ot<_t;ot++){let ft=U[ot];pt=[];for(let Rt=0,xt=ft.length,jt=xt-1,Nt=Rt+1;Rt<xt;Rt++,jt++,Nt++)jt===xt&&(jt=0),Nt===xt&&(Nt=0),pt[Rt]=Q(ft[Rt],ft[jt],ft[Nt]);nt.push(pt),yt=yt.concat(pt)}let Ct;if(_===0)Ct=es.triangulateShape(Y,U);else{let ot=[],_t=[];for(let ft=0;ft<_;ft++){let Rt=ft/_,xt=f*Math.cos(Rt*Math.PI/2),jt=p*Math.sin(Rt*Math.PI/2)+x;for(let Nt=0,ae=Y.length;Nt<ae;Nt++){let oe=D(Y[Nt],X[Nt],jt);gt(oe.x,oe.y,-xt),Rt===0&&ot.push(oe)}for(let Nt=0,ae=H;Nt<ae;Nt++){let oe=U[Nt];pt=nt[Nt];let ge=[];for(let k=0,De=oe.length;k<De;k++){let se=D(oe[k],pt[k],jt);gt(se.x,se.y,-xt),Rt===0&&ge.push(se)}Rt===0&&_t.push(ge)}}Ct=es.triangulateShape(ot,_t)}let K=Ct.length,ut=p+x;for(let ot=0;ot<V;ot++){let _t=d?D(E[ot],yt[ot],ut):E[ot];v?(m.copy(A.normals[0]).multiplyScalar(_t.x),T.copy(A.binormals[0]).multiplyScalar(_t.y),M.copy(b[0]).add(m).add(T),gt(M.x,M.y,M.z)):gt(_t.x,_t.y,0)}for(let ot=1;ot<=h;ot++)for(let _t=0;_t<V;_t++){let ft=d?D(E[_t],yt[_t],ut):E[_t];v?(m.copy(A.normals[ot]).multiplyScalar(ft.x),T.copy(A.binormals[ot]).multiplyScalar(ft.y),M.copy(b[ot]).add(m).add(T),gt(M.x,M.y,M.z)):gt(ft.x,ft.y,u/h*ot)}for(let ot=_-1;ot>=0;ot--){let _t=ot/_,ft=f*Math.cos(_t*Math.PI/2),Rt=p*Math.sin(_t*Math.PI/2)+x;for(let xt=0,jt=Y.length;xt<jt;xt++){let Nt=D(Y[xt],X[xt],Rt);gt(Nt.x,Nt.y,u+ft)}for(let xt=0,jt=U.length;xt<jt;xt++){let Nt=U[xt];pt=nt[xt];for(let ae=0,oe=Nt.length;ae<oe;ae++){let ge=D(Nt[ae],pt[ae],Rt);v?gt(ge.x,ge.y+b[h-1].y,b[h-1].x+ft):gt(ge.x,ge.y,u+ft)}}}St(),Et();function St(){let ot=s.length/3;if(d){let _t=0,ft=V*_t;for(let Rt=0;Rt<K;Rt++){let xt=Ct[Rt];_e(xt[2]+ft,xt[1]+ft,xt[0]+ft)}_t=h+_*2,ft=V*_t;for(let Rt=0;Rt<K;Rt++){let xt=Ct[Rt];_e(xt[0]+ft,xt[1]+ft,xt[2]+ft)}}else{for(let _t=0;_t<K;_t++){let ft=Ct[_t];_e(ft[2],ft[1],ft[0])}for(let _t=0;_t<K;_t++){let ft=Ct[_t];_e(ft[0]+V*h,ft[1]+V*h,ft[2]+V*h)}}i.addGroup(ot,s.length/3-ot,0)}function Et(){let ot=s.length/3,_t=0;ct(Y,_t),_t+=Y.length;for(let ft=0,Rt=U.length;ft<Rt;ft++){let xt=U[ft];ct(xt,_t),_t+=xt.length}i.addGroup(ot,s.length/3-ot,1)}function ct(ot,_t){let ft=ot.length;for(;--ft>=0;){let Rt=ft,xt=ft-1;xt<0&&(xt=ot.length-1);for(let jt=0,Nt=h+_*2;jt<Nt;jt++){let ae=V*jt,oe=V*(jt+1),ge=_t+Rt+ae,k=_t+xt+ae,De=_t+xt+oe,se=_t+Rt+oe;Ft(ge,k,De,se)}}}function gt(ot,_t,ft){l.push(ot),l.push(_t),l.push(ft)}function _e(ot,_t,ft){$t(ot),$t(_t),$t(ft);let Rt=s.length/3,xt=y.generateTopUV(i,s,Rt-3,Rt-2,Rt-1);ie(xt[0]),ie(xt[1]),ie(xt[2])}function Ft(ot,_t,ft,Rt){$t(ot),$t(_t),$t(Rt),$t(_t),$t(ft),$t(Rt);let xt=s.length/3,jt=y.generateSideWallUV(i,s,xt-6,xt-3,xt-2,xt-1);ie(jt[0]),ie(jt[1]),ie(jt[3]),ie(jt[1]),ie(jt[2]),ie(jt[3])}function $t(ot){s.push(l[ot*3+0]),s.push(l[ot*3+1]),s.push(l[ot*3+2])}function ie(ot){r.push(ot.x),r.push(ot.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return $b(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Rf[s.type]().fromJSON(s)),new n(i,t.options)}},Xb={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new ht(r,a),new ht(o,l),new ht(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[s*3],f=t[s*3+1],p=t[s*3+2],x=t[r*3],_=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ht(a,1-l),new ht(c,1-u),new ht(d,1-p),new ht(x,1-g)]:[new ht(o,1-l),new ht(h,1-u),new ht(f,1-p),new ht(_,1-g)]}};function $b(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var gl=class n extends cn{constructor(t=[new ht(0,-.5),new ht(.5,0),new ht(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=ce(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new G,d=new ht,f=new G,p=new G,x=new G,_=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:_=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,f.x=g*1,f.y=-_,f.z=g*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:_=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,f.x=g*1,f.y=-_,f.z=g*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let y=0;y<=e;y++){let b=i+y*h*s,v=Math.sin(b),A=Math.cos(b);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*v,u.y=t[T].y,u.z=t[T].x*A,a.push(u.x,u.y,u.z),d.x=y/e,d.y=T/(t.length-1),o.push(d.x,d.y);let m=l[3*T+0]*v,M=l[3*T+1],I=l[3*T+0]*A;c.push(m,M,I)}}for(let y=0;y<e;y++)for(let b=0;b<t.length-1;b++){let v=b+y*t.length,A=v,T=v+t.length,m=v+t.length+1,M=v+1;r.push(A,T,M),r.push(m,M,T)}this.setIndex(r),this.setAttribute("position",new me(a,3)),this.setAttribute("uv",new me(o,2)),this.setAttribute("normal",new me(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Nr=class n extends cn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],p=[],x=[],_=[];for(let g=0;g<h;g++){let y=g*d-a;for(let b=0;b<c;b++){let v=b*u-r;p.push(v,-y,0),x.push(0,0,1),_.push(b/o),_.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let b=y+c*g,v=y+c*(g+1),A=y+1+c*(g+1),T=y+1+c*g;f.push(b,v,T),f.push(v,A,T)}this.setIndex(f),this.setAttribute("position",new me(p,3)),this.setAttribute("normal",new me(x,3)),this.setAttribute("uv",new me(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Ur=class n extends cn{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new G,p=new ht;for(let x=0;x<=s;x++){for(let _=0;_<=i;_++){let g=r+_/i*a;f.x=u*Math.cos(g),f.y=u*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}u+=d}for(let x=0;x<s;x++){let _=x*(i+1);for(let g=0;g<i;g++){let y=g+_,b=y,v=y+i+1,A=y+i+2,T=y+1;o.push(b,v,T),o.push(v,A,T)}}this.setIndex(o),this.setAttribute("position",new me(l,3)),this.setAttribute("normal",new me(c,3)),this.setAttribute("uv",new me(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Oa=class n extends cn{constructor(t=new Ls([new ht(0,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new me(s,3)),this.setAttribute("normal",new me(r,3)),this.setAttribute("uv",new me(a,2));function c(h){let u=s.length/3,d=h.extractPoints(e),f=d.shape,p=d.holes;es.isClockWise(f)===!1&&(f=f.reverse());for(let _=0,g=p.length;_<g;_++){let y=p[_];es.isClockWise(y)===!0&&(p[_]=y.reverse())}let x=es.triangulateShape(f,p);for(let _=0,g=p.length;_<g;_++){let y=p[_];f=f.concat(y)}for(let _=0,g=f.length;_<g;_++){let y=f[_];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let _=0,g=x.length;_<g;_++){let y=x[_],b=y[0]+u,v=y[1]+u,A=y[2]+u;i.push(b,v,A),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return qb(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];i.push(a)}return new n(i,t.curveSegments)}};function qb(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var _l=class n extends cn{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new G,d=new G,f=[],p=[],x=[],_=[];for(let g=0;g<=i;g++){let y=[],b=g/i,v=a+b*o,A=t*Math.cos(v),T=Math.sqrt(t*t-A*A),m=0;g===0&&a===0?m=.5/e:g===i&&l===Math.PI&&(m=-.5/e);for(let M=0;M<=e;M++){let I=M/e,E=s+I*r;u.x=-T*Math.cos(E),u.y=A,u.z=T*Math.sin(E),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),_.push(I+m,1-b),y.push(c++)}h.push(y)}for(let g=0;g<i;g++)for(let y=0;y<e;y++){let b=h[g][y+1],v=h[g][y],A=h[g+1][y],T=h[g+1][y+1];(g!==0||a>0)&&f.push(b,v,T),(g!==i-1||l<Math.PI)&&f.push(v,A,T)}this.setIndex(f),this.setAttribute("position",new me(p,3)),this.setAttribute("normal",new me(x,3)),this.setAttribute("uv",new me(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Fr=class n extends cn{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new G,f=new G,p=new G;for(let x=0;x<=i;x++){let _=a+x/i*o;for(let g=0;g<=s;g++){let y=g/s*r;f.x=(t+e*Math.cos(_))*Math.cos(y),f.y=(t+e*Math.cos(_))*Math.sin(y),f.z=e*Math.sin(_),c.push(f.x,f.y,f.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(x/i)}}for(let x=1;x<=i;x++)for(let _=1;_<=s;_++){let g=(s+1)*x+_-1,y=(s+1)*(x-1)+_-1,b=(s+1)*(x-1)+_,v=(s+1)*x+_;l.push(g,y,v),l.push(y,b,v)}this.setIndex(l),this.setAttribute("position",new me(c,3)),this.setAttribute("normal",new me(h,3)),this.setAttribute("uv",new me(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var xl=class extends Hi{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new te(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function Vr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(R0(s))s.isRenderTargetTexture?(Yt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(R0(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Un(n){let t={};for(let e=0;e<n.length;e++){let i=Vr(n[e]);for(let s in i)t[s]=i[s]}return t}function R0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Yb(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function cp(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ye.workingColorSpace}var R1={clone:Vr,merge:Un},Zb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ls=class extends Hi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zb,this.fragmentShader=Kb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vr(t.uniforms),this.uniformsGroups=Yb(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new te().setHex(s.value);break;case"v2":this.uniforms[i].value=new ht().fromArray(s.value);break;case"v3":this.uniforms[i].value=new G().fromArray(s.value);break;case"v4":this.uniforms[i].value=new we().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ee().fromArray(s.value);break;case"m4":this.uniforms[i].value=new pe().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},bh=class extends ls{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},cs=class extends Hi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fl,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Tn=class extends cs{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ht(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new te(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new te(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new te(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return ce(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return bi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){bi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var yl=class extends Hi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fl,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rs,this.combine=Fh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Mh=class extends Hi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=l1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Sh=class extends Hi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function xa(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Yc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var tr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];t:{e:{let a;n:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break e}a=e.length;break n}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break e}a=i,i=0;break n}break t}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},wh=class extends tr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Tf,endingEnd:Tf}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Af:r=t,o=2*e-i;break;case Ef:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Af:a=t,l=2*i-e;break;case Ef:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-e)/(s-e),x=p*p,_=x*p,g=-d*_+2*d*x-d*p,y=(1+d)*_+(-1.5-2*d)*x+(-.5+d)*p+1,b=(-1-f)*_+(1.5+f)*x+.5*p,v=f*_-f*x;for(let A=0;A!==o;++A)r[A]=g*a[h+A]+y*a[c+A]+b*a[l+A]+v*a[u+A];return r}},Th=class extends tr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Ah=class extends tr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Eh=class extends tr{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-e)/(s-e),x=1-p;for(let _=0;_!==o;++_)r[_]=a[c+_]*x+a[l+_]*p;return r}let d=o*2,f=t-1;for(let p=0;p!==o;++p){let x=a[c+p],_=a[l+p],g=f*d+p*2,y=u[g],b=u[g+1],v=t*d+p*2,A=h[v],T=h[v+1],m=jb(i,e,y,A,s);r[p]=C1(m,x,b,T,_)}return r}};function C1(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Jb(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function jb(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=C1(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Jb(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var li=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=xa(e,this.TimeBufferType),this.values=xa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:xa(t.times,Array),values:xa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Yc(t.settings)&&(i.settings={inTangents:xa(t.settings.inTangents,Array),outTangents:xa(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ah(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Th(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new wh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Eh(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Wo:e=this.InterpolantFactoryMethodDiscrete;break;case lh:e=this.InterpolantFactoryMethodLinear;break;case jc:e=this.InterpolantFactoryMethodSmooth;break;case wf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Yt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wo;case this.InterpolantFactoryMethodLinear:return lh;case this.InterpolantFactoryMethodSmooth:return jc;case this.InterpolantFactoryMethodBezier:return wf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Yc(this.settings)&&(C0(this.settings.inTangents,t),C0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Yc(this.settings)&&(I0(this.settings.inTangents,t),I0(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(qt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){qt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){qt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&jv(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){qt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===jc,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let x=e[u+p];if(x!==e[d+p]||x!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Yc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function C0(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function I0(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}li.prototype.ValueTypeName="";li.prototype.TimeBufferType=Float32Array;li.prototype.ValueBufferType=Float32Array;li.prototype.DefaultInterpolation=lh;var er=class extends li{constructor(t,e,i){super(t,e,i)}};er.prototype.ValueTypeName="bool";er.prototype.ValueBufferType=Array;er.prototype.DefaultInterpolation=Wo;er.prototype.InterpolantFactoryMethodLinear=void 0;er.prototype.InterpolantFactoryMethodSmooth=void 0;var Rh=class extends li{constructor(t,e,i,s){super(t,e,i,s)}};Rh.prototype.ValueTypeName="color";var Ch=class extends li{constructor(t,e,i,s){super(t,e,i,s)}};Ch.prototype.ValueTypeName="number";var Ih=class extends tr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)ss.slerpFlat(r,0,a,c-o,a,c,l);return r}},vl=class extends li{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Ih(this.times,this.values,this.getValueSize(),t)}};vl.prototype.ValueTypeName="quaternion";vl.prototype.InterpolantFactoryMethodSmooth=void 0;var nr=class extends li{constructor(t,e,i){super(t,e,i)}};nr.prototype.ValueTypeName="string";nr.prototype.ValueBufferType=Array;nr.prototype.DefaultInterpolation=Wo;nr.prototype.InterpolantFactoryMethodLinear=void 0;nr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ph=class extends li{constructor(t,e,i,s){super(t,e,i,s)}};Ph.prototype.ValueTypeName="vector";var Lh=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},I1=new Lh,Dh=class{constructor(t){this.manager=t!==void 0?t:I1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Dh.DEFAULT_MATERIAL_NAME="__DEFAULT";var bl=class extends wn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new te(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Mf=new pe,P0=new G,L0=new G,Ml=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.mapType=Kn,this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qs,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;P0.setFromMatrixPosition(t.matrixWorld),e.position.copy(P0),L0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(L0),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Mf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Mf,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===wa||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Mf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Zc=new G,Kc=new ss,Qi=new G,Sl=class extends wn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Zc,Kc,Qi),Qi.x===1&&Qi.y===1&&Qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zc,Kc,Qi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Zc,Kc,Qi),Qi.x===1&&Qi.y===1&&Qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zc,Kc,Qi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},js=new G,D0=new ht,N0=new ht,Nn=class extends Sl{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ch*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan($d*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ch*2*Math.atan(Math.tan($d*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){js.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(js.x,js.y).multiplyScalar(-t/js.z),js.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(js.x,js.y).multiplyScalar(-t/js.z)}getViewSize(t,e){return this.getViewBounds(t,D0,N0),e.subVectors(N0,D0)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan($d*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Lf=class extends Ml{constructor(){super(new Nn(90,1,.5,500)),this.isPointLightShadow=!0}},wl=class extends bl{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Lf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Tl=class extends Sl{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Df=class extends Ml{constructor(){super(new Tl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ka=class extends bl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wn.DEFAULT_UP),this.updateMatrix(),this.target=new wn,this.shadow=new Df}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ya=-90,va=1,Ba=class extends wn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Nn(ya,va,t,e);s.layers=this.layers,this.add(s);let r=new Nn(ya,va,t,e);r.layers=this.layers,this.add(r);let a=new Nn(ya,va,t,e);a.layers=this.layers,this.add(a);let o=new Nn(ya,va,t,e);o.layers=this.layers,this.add(o);let l=new Nn(ya,va,t,e);l.layers=this.layers,this.add(l);let c=new Nn(ya,va,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===vi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===wa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let _=!1;t.isWebGLRenderer===!0?_=t.state.buffers.depth.getReversed():_=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Nh=class extends Nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var hp="\\[\\]\\.:\\/",Qb=new RegExp("["+hp+"]","g"),up="[^"+hp+"]",t2="[^"+hp.replace("\\.","")+"]",e2=/((?:WC+[\/:])*)/.source.replace("WC",up),n2=/(WCOD+)?/.source.replace("WCOD",t2),i2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",up),s2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",up),r2=new RegExp("^"+e2+n2+i2+s2+"$"),a2=["material","materials","bones","map"],Jc=["__proto__","constructor","prototype"],Nf=class{constructor(t,e,i){let s=i||Ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ve=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Qb,"")}static parseTrackName(t){let e=r2.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);a2.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Yt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Jc.includes(i)||Jc.includes(e.objectIndex)||Jc.includes(s)||Jc.includes(r)){qt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;qt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){qt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ve.Composite=Nf;Ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ve.prototype.GetterByBindingType=[Ve.prototype._getValue_direct,Ve.prototype._getValue_array,Ve.prototype._getValue_arrayElement,Ve.prototype._getValue_toArray];Ve.prototype.SetterByBindingTypeAndVersioning=[[Ve.prototype._setValue_direct,Ve.prototype._setValue_direct_setNeedsUpdate,Ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_array,Ve.prototype._setValue_array_setNeedsUpdate,Ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_arrayElement,Ve.prototype._setValue_arrayElement_setNeedsUpdate,Ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_fromArray,Ve.prototype._setValue_fromArray_setNeedsUpdate,Ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var lE=new Float32Array(1);var U0=new pe,Al=class{constructor(t,e,i=0,s=1/0){this.ray=new Pa(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Ea,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):qt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return U0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(U0),this}intersectObject(t,e=!0,i=[]){return Uf(t,this,i,e),i.sort(F0),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Uf(t[s],this,i,e);return i.sort(F0),i}};function F0(n,t){return n.distance-t.distance}function Uf(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Uf(r[a],t,e,!0)}}var _p=class _p{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};_p.prototype.isMatrix2=!0;var Ff=_p;function dp(n,t,e,i){let s=o2(i);switch(e){case ep:return n*t;case Gh:return n*t/s.components*s.byteLength;case Vh:return n*t/s.components*s.byteLength;case sr:return n*t*2/s.components*s.byteLength;case Hh:return n*t*2/s.components*s.byteLength;case np:return n*t*3/s.components*s.byteLength;case Mi:return n*t*4/s.components*s.byteLength;case Wh:return n*t*4/s.components*s.byteLength;case Il:case Pl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ll:case Dl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case $h:case Yh:return Math.max(n,16)*Math.max(t,8)/4;case Xh:case qh:return Math.max(n,8)*Math.max(t,8)/2;case Zh:case Kh:case jh:case Qh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Jh:case Nl:case tu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case eu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case nu:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case iu:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case su:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case ru:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case au:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case ou:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case lu:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case cu:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case hu:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case uu:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case du:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case fu:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case pu:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case mu:case gu:case _u:return Math.ceil(n/4)*Math.ceil(t/4)*16;case xu:case yu:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ul:case vu:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function o2(n){switch(n){case Kn:case Jf:return{byteLength:1,components:1};case Va:case jf:case Xi:return{byteLength:2,components:1};case Bh:case zh:return{byteLength:2,components:4};case Wi:case kh:case Jn:return{byteLength:4,components:1};case Qf:case tp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Yt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function j1(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function c2(n){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=n.HALF_FLOAT;else if(h instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=n.SHORT;else if(h instanceof Uint32Array)p=n.UNSIGNED_INT;else if(h instanceof Int32Array)p=n.INT;else if(h instanceof Int8Array)p=n.BYTE;else if(h instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let u=c.array,d=c.updateRanges;if(n.bindBuffer(h,l),d.length===0)n.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let p=1;p<d.length;p++){let x=d[f],_=d[p];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++f,d[f]=_)}d.length=f+1;for(let p=0,x=d.length;p<x;p++){let _=d[p];n.bufferSubData(h,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var h2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,u2=`#ifdef USE_ALPHAHASH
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
#endif`,d2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,f2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,p2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,m2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,g2=`#ifdef USE_AOMAP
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
#endif`,_2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,x2=`#ifdef USE_BATCHING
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
#endif`,y2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,v2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,b2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,M2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,S2=`#ifdef USE_IRIDESCENCE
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
#endif`,w2=`#ifdef USE_BUMPMAP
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
#endif`,T2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,A2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,E2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,R2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,C2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,I2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,P2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,L2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,D2=`#define PI 3.141592653589793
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
} // validated`,N2=`vec3 transformedNormal = objectNormal;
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
#endif`,U2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,F2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,O2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,k2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,B2="gl_FragColor = linearToOutputTexel( gl_FragColor );",z2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,G2=`#ifdef USE_ENVMAP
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
#endif`,V2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,H2=`#ifdef USE_ENVMAP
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
#endif`,W2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,X2=`#ifdef USE_ENVMAP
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
#endif`,$2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,q2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Y2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Z2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,K2=`#ifdef USE_GRADIENTMAP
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
}`,J2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,j2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Q2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tM=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,eM=`#ifdef USE_ANISOTROPY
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
#endif`,nM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,iM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,aM=`PhysicalMaterial material;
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
#endif`,oM=`uniform sampler2D dfgLUT;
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
}`,lM=`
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
#endif`,cM=`#if defined( RE_IndirectDiffuse )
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
#endif`,hM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,uM=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,dM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_M=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yM=`#if defined( USE_POINTS_UV )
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
#endif`,vM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,MM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,SM=`#if defined( USE_MORPHCOLORS )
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
#endif`,wM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,TM=`#ifdef USE_MORPHTARGETS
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
#endif`,AM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,EM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,RM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,CM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,IM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,PM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,LM=`#ifdef USE_NORMALMAP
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
#endif`,DM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,NM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,UM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,FM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,OM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,BM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,GM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,VM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,HM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,WM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,XM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$M=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,YM=`float getShadowMask() {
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
}`,ZM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,KM=`#ifdef USE_SKINNING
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
#endif`,JM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jM=`#ifdef USE_SKINNING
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
#endif`,QM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,eS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,nS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,iS=`#ifdef USE_TRANSMISSION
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
#endif`,sS=`#ifdef USE_TRANSMISSION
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
#endif`,rS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,aS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,oS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,cS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hS=`uniform sampler2D t2D;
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
}`,uS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dS=`uniform float backgroundBlurriness;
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
}`,fS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mS=`#include <common>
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
}`,gS=`#if DEPTH_PACKING == 3200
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
}`,_S=`#define DISTANCE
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
}`,xS=`#define DISTANCE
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
}`,yS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bS=`uniform float scale;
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
}`,MS=`uniform vec3 diffuse;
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
}`,SS=`#include <common>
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
}`,wS=`uniform vec3 diffuse;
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
}`,TS=`#define LAMBERT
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
}`,AS=`#define LAMBERT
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
}`,ES=`#define MATCAP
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
}`,RS=`#define MATCAP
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
}`,CS=`#define NORMAL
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
}`,IS=`#define NORMAL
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
}`,PS=`#define PHONG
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
}`,LS=`#define PHONG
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
}`,DS=`#define STANDARD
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
}`,NS=`#define STANDARD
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
}`,US=`#define TOON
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
}`,FS=`#define TOON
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
}`,OS=`uniform float size;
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
}`,kS=`uniform vec3 diffuse;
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
}`,BS=`#include <common>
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
}`,zS=`uniform vec3 color;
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
}`,GS=`uniform float rotation;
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
}`,VS=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:h2,alphahash_pars_fragment:u2,alphamap_fragment:d2,alphamap_pars_fragment:f2,alphatest_fragment:p2,alphatest_pars_fragment:m2,aomap_fragment:g2,aomap_pars_fragment:_2,batching_pars_vertex:x2,batching_vertex:y2,begin_vertex:v2,beginnormal_vertex:b2,bsdfs:M2,iridescence_fragment:S2,bumpmap_pars_fragment:w2,clipping_planes_fragment:T2,clipping_planes_pars_fragment:A2,clipping_planes_pars_vertex:E2,clipping_planes_vertex:R2,color_fragment:C2,color_pars_fragment:I2,color_pars_vertex:P2,color_vertex:L2,common:D2,defaultnormal_vertex:N2,displacementmap_pars_vertex:U2,displacementmap_vertex:F2,emissivemap_fragment:O2,emissivemap_pars_fragment:k2,colorspace_fragment:B2,colorspace_pars_fragment:z2,envmap_fragment:G2,envmap_common_pars_fragment:V2,envmap_pars_fragment:H2,envmap_pars_vertex:W2,envmap_physical_pars_fragment:eM,envmap_vertex:X2,fog_vertex:$2,fog_pars_vertex:q2,fog_fragment:Y2,fog_pars_fragment:Z2,gradientmap_pars_fragment:K2,lightmap_pars_fragment:J2,lights_lambert_fragment:j2,lights_lambert_pars_fragment:Q2,lights_pars_begin:tM,lights_toon_fragment:nM,lights_toon_pars_fragment:iM,lights_phong_fragment:sM,lights_phong_pars_fragment:rM,lights_physical_fragment:aM,lights_physical_pars_fragment:oM,lights_fragment_begin:lM,lights_fragment_maps:cM,lights_fragment_end:hM,lightprobes_pars_fragment:uM,logdepthbuf_fragment:dM,logdepthbuf_pars_fragment:fM,logdepthbuf_pars_vertex:pM,logdepthbuf_vertex:mM,map_fragment:gM,map_pars_fragment:_M,map_particle_fragment:xM,map_particle_pars_fragment:yM,metalnessmap_fragment:vM,metalnessmap_pars_fragment:bM,morphinstance_vertex:MM,morphcolor_vertex:SM,morphnormal_vertex:wM,morphtarget_pars_vertex:TM,morphtarget_vertex:AM,normal_fragment_begin:EM,normal_fragment_maps:RM,normal_pars_fragment:CM,normal_pars_vertex:IM,normal_vertex:PM,normalmap_pars_fragment:LM,clearcoat_normal_fragment_begin:DM,clearcoat_normal_fragment_maps:NM,clearcoat_pars_fragment:UM,iridescence_pars_fragment:FM,opaque_fragment:OM,packing:kM,premultiplied_alpha_fragment:BM,project_vertex:zM,dithering_fragment:GM,dithering_pars_fragment:VM,roughnessmap_fragment:HM,roughnessmap_pars_fragment:WM,shadowmap_pars_fragment:XM,shadowmap_pars_vertex:$M,shadowmap_vertex:qM,shadowmask_pars_fragment:YM,skinbase_vertex:ZM,skinning_pars_vertex:KM,skinning_vertex:JM,skinnormal_vertex:jM,specularmap_fragment:QM,specularmap_pars_fragment:tS,tonemapping_fragment:eS,tonemapping_pars_fragment:nS,transmission_fragment:iS,transmission_pars_fragment:sS,uv_pars_fragment:rS,uv_pars_vertex:aS,uv_vertex:oS,worldpos_vertex:lS,background_vert:cS,background_frag:hS,backgroundCube_vert:uS,backgroundCube_frag:dS,cube_vert:fS,cube_frag:pS,depth_vert:mS,depth_frag:gS,distance_vert:_S,distance_frag:xS,equirect_vert:yS,equirect_frag:vS,linedashed_vert:bS,linedashed_frag:MS,meshbasic_vert:SS,meshbasic_frag:wS,meshlambert_vert:TS,meshlambert_frag:AS,meshmatcap_vert:ES,meshmatcap_frag:RS,meshnormal_vert:CS,meshnormal_frag:IS,meshphong_vert:PS,meshphong_frag:LS,meshphysical_vert:DS,meshphysical_frag:NS,meshtoon_vert:US,meshtoon_frag:FS,points_vert:OS,points_frag:kS,shadow_vert:BS,shadow_frag:zS,sprite_vert:GS,sprite_frag:VS},Bl=class extends ai{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new sl(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new os(5,5,5),r=new ls({name:"CubemapFromEquirect",uniforms:Vr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:mn,blending:kr});r.uniforms.tEquirect.value=e;let a=new ne(s,r),o=e.minFilter;return e.minFilter===zr&&(e.minFilter=Gn),new Ba(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Tu=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ba(1,10,null),this._boxMesh=new ne(new os(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Ds||t.mapping===ir?(this._cubemapMaterial===null&&(this._cubemapMaterial=L1(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=P1(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=L1(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=P1(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Au(n,t,e){return new Bl(n,{minFilter:zr,generateMipmaps:t,type:Xi,colorSpace:Xo,depthBuffer:e})}function Xa(n,t,e){return new ls({name:n,uniforms:t,vertexShader:he.cube_vert,fragmentShader:e,side:mn,blending:kr,depthTest:!1,depthWrite:!1})}function P1(n){return Xa(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function L1(n){return Xa(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var HS=256,D1=256,WS=512,vp=class{constructor(t){this._cubeMapGenerator=new Tu(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(bu(6/r),16),HS),o=Math.min(2*a,D1),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Au(a,!1,!1),i.texture.minFilter=Gn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=XS());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ds||t.mapping===ir?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(bu(s),D1),WS);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Au(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function XS(){return Xa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Tt={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},ps={basic:{uniforms:Un([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:Un([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new te(0)},envMapIntensity:{value:1}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:Un([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:Un([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:Un([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new te(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:Un([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:Un([Tt.points,Tt.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:Un([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:Un([Tt.common,Tt.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:Un([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:Un([Tt.sprite,Tt.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distance:{uniforms:Un([Tt.common,Tt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distance_vert,fragmentShader:he.distance_frag},shadow:{uniforms:Un([Tt.lights,Tt.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};ps.physical={uniforms:Un([ps.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};var Su={r:0,b:0,g:0},$S=new pe,Q1=new ee;Q1.set(-1,0,0,0,1,0,0,0,1);function qS(n,t,e,i,s,r){let a=new te(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,p=null;function x(A){let T=A.isScene===!0?A.background:null;if(T&&T.isTexture){let m=T.mapping;(m===Ds||m===ir||m===Rl||m===Cl)&&A.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=_(A):T=t.get(T)}return T}function _(A){let T=A.background,m=f.get(A);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},f.set(A,m));let M=A.backgroundBlurriness;if(m.texture!==T||m.version!==T.pmremVersion||m.blurriness!==M){let I=T.image;if(!(I&&(T.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;p===null&&(p=new vp(n)),m.renderTarget=p.fromTexture(T,M,m.renderTarget),m.texture!==T&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),T.addEventListener("dispose",m.onTextureDispose),m.texture=T),m.version=T.pmremVersion,m.blurriness=M}return m.renderTarget.texture}function g(A){let T=!1,m=x(A);m===null?b(a,o):m&&m.isColor&&(b(m,1),T=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(A,T){let m=x(T);m&&m.isCubeTexture?(c===void 0&&(c=new ne(new os(1,1,1),new ls({name:"BackgroundCubeMaterial",uniforms:Vr(ps.backgroundCube.uniforms),vertexShader:ps.backgroundCube.vertexShader,fragmentShader:ps.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,I,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4($S.makeRotationFromEuler(T.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Q1),c.material.toneMapped=ye.getTransfer(m.colorSpace)!==Ce,(h!==m||u!==m.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=m,u=m.version,d=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new ne(new Nr(2,2),new ls({name:"BackgroundMaterial",uniforms:Vr(ps.background.uniforms),vertexShader:ps.background.vertexShader,fragmentShader:ps.background.fragmentShader,side:hs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=ye.getTransfer(m.colorSpace)!==Ce,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||u!==m.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=m,u=m.version,d=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function b(A,T){A.getRGB(Su,cp(n)),e.buffers.color.setClear(Su.r,Su.g,Su.b,T,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(A,T=1){a.set(A),o=T,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,b(a,o)},render:g,addToRenderList:y,dispose:v}}function YS(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(U,O,L,H,Y){let D=!1,V=u(U,H,L,O);r!==V&&(r=V,c(r.object)),D=f(U,H,L,Y),D&&p(U,H,L,Y),Y!==null&&t.update(Y,n.ELEMENT_ARRAY_BUFFER),(D||a)&&(a=!1,v(U,O,L,H),Y!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function l(){return n.createVertexArray()}function c(U){return n.bindVertexArray(U)}function h(U){return n.deleteVertexArray(U)}function u(U,O,L,H){let Y=H.wireframe===!0,D=i[O.id];D===void 0&&(D={},i[O.id]=D);let V=U.isInstancedMesh===!0?U.id:0,Q=D[V];Q===void 0&&(Q={},D[V]=Q);let X=Q[L.id];X===void 0&&(X={},Q[L.id]=X);let nt=X[Y];return nt===void 0&&(nt=d(l()),X[Y]=nt),nt}function d(U){let O=[],L=[],H=[];for(let Y=0;Y<e;Y++)O[Y]=0,L[Y]=0,H[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:L,attributeDivisors:H,object:U,attributes:{},index:null}}function f(U,O,L,H){let Y=r.attributes,D=O.attributes,V=0,Q=L.getAttributes();for(let X in Q)if(Q[X].location>=0){let pt=Y[X],yt=D[X];if(yt===void 0&&(X==="instanceMatrix"&&U.instanceMatrix&&(yt=U.instanceMatrix),X==="instanceColor"&&U.instanceColor&&(yt=U.instanceColor)),pt===void 0||pt.attribute!==yt||yt&&pt.data!==yt.data)return!0;V++}return r.attributesNum!==V||r.index!==H}function p(U,O,L,H){let Y={},D=O.attributes,V=0,Q=L.getAttributes();for(let X in Q)if(Q[X].location>=0){let pt=D[X];pt===void 0&&(X==="instanceMatrix"&&U.instanceMatrix&&(pt=U.instanceMatrix),X==="instanceColor"&&U.instanceColor&&(pt=U.instanceColor));let yt={};yt.attribute=pt,pt&&pt.data&&(yt.data=pt.data),Y[X]=yt,V++}r.attributes=Y,r.attributesNum=V,r.index=H}function x(){let U=r.newAttributes;for(let O=0,L=U.length;O<L;O++)U[O]=0}function _(U){g(U,0)}function g(U,O){let L=r.newAttributes,H=r.enabledAttributes,Y=r.attributeDivisors;L[U]=1,H[U]===0&&(n.enableVertexAttribArray(U),H[U]=1),Y[U]!==O&&(n.vertexAttribDivisor(U,O),Y[U]=O)}function y(){let U=r.newAttributes,O=r.enabledAttributes;for(let L=0,H=O.length;L<H;L++)O[L]!==U[L]&&(n.disableVertexAttribArray(L),O[L]=0)}function b(U,O,L,H,Y,D,V){V===!0?n.vertexAttribIPointer(U,O,L,Y,D):n.vertexAttribPointer(U,O,L,H,Y,D)}function v(U,O,L,H){x();let Y=H.attributes,D=L.getAttributes(),V=O.defaultAttributeValues;for(let Q in D){let X=D[Q];if(X.location>=0){let nt=Y[Q];if(nt===void 0&&(Q==="instanceMatrix"&&U.instanceMatrix&&(nt=U.instanceMatrix),Q==="instanceColor"&&U.instanceColor&&(nt=U.instanceColor)),nt!==void 0){let pt=nt.normalized,yt=nt.itemSize,Ct=t.get(nt);if(Ct===void 0)continue;let K=Ct.buffer,ut=Ct.type,St=Ct.bytesPerElement,Et=ut===n.INT||ut===n.UNSIGNED_INT||nt.gpuType===kh;if(nt.isInterleavedBufferAttribute){let ct=nt.data,gt=ct.isInterleavedBuffer===!0?ct.stride:ct.itemSize,_e=nt.offset;if(ct.isInstancedInterleavedBuffer||ct.isInstancedBufferAttribute){for(let Ft=0;Ft<X.locationSize;Ft++)g(X.location+Ft,ct.meshPerAttribute);U.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Ft=0;Ft<X.locationSize;Ft++)_(X.location+Ft);n.bindBuffer(n.ARRAY_BUFFER,K);for(let Ft=0;Ft<X.locationSize;Ft++)b(X.location+Ft,yt/X.locationSize,ut,pt,gt*St,(_e+yt/X.locationSize*Ft)*St,Et)}else{if(nt.isInstancedBufferAttribute){for(let ct=0;ct<X.locationSize;ct++)g(X.location+ct,nt.meshPerAttribute);U.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let ct=0;ct<X.locationSize;ct++)_(X.location+ct);n.bindBuffer(n.ARRAY_BUFFER,K);for(let ct=0;ct<X.locationSize;ct++)b(X.location+ct,yt/X.locationSize,ut,pt,yt*St,yt/X.locationSize*ct*St,Et)}}else if(V!==void 0){let pt=V[Q];if(pt!==void 0)switch(pt.length){case 2:n.vertexAttrib2fv(X.location,pt);break;case 3:n.vertexAttrib3fv(X.location,pt);break;case 4:n.vertexAttrib4fv(X.location,pt);break;default:n.vertexAttrib1fv(X.location,pt)}}}}y()}function A(){I();for(let U in i){let O=i[U];for(let L in O){let H=O[L];for(let Y in H){let D=H[Y];for(let V in D)h(D[V].object),delete D[V];delete H[Y]}}delete i[U]}}function T(U){if(i[U.id]===void 0)return;let O=i[U.id];for(let L in O){let H=O[L];for(let Y in H){let D=H[Y];for(let V in D)h(D[V].object),delete D[V];delete H[Y]}}delete i[U.id]}function m(U){for(let O in i){let L=i[O];for(let H in L){let Y=L[H];if(Y[U.id]===void 0)continue;let D=Y[U.id];for(let V in D)h(D[V].object),delete D[V];delete Y[U.id]}}}function M(U){for(let O in i){let L=i[O],H=U.isInstancedMesh===!0?U.id:0,Y=L[H];if(Y!==void 0){for(let D in Y){let V=Y[D];for(let Q in V)h(V[Q].object),delete V[Q];delete Y[D]}delete L[H],Object.keys(L).length===0&&delete i[O]}}}function I(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:E,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfObject:M,releaseStatesOfProgram:m,initAttributes:x,enableAttribute:_,disableUnusedAttributes:y}}function ZS(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function KS(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==Mi&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let M=m===Xi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==Kn&&m!==Jn&&!M&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Yt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Yt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Yt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),_=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:_,maxAttributes:g,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:v,maxSamples:A,samples:T}}function JS(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Gi,o=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,_=u.clipShadows,g=n.get(u);if(!s||p===null||p.length===0||r&&!_)r?h(null):c();else{let y=r?0:i,b=y*4,v=g.clippingState||null;l.value=v,v=h(p,d,b,f);for(let A=0;A!==b;++A)v[A]=e[A];g.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,p){let x=u!==null?u.length:0,_=null;if(x!==0){if(_=l.value,p!==!0||_===null){let g=f+x*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(_===null||_.length<g)&&(_=new Float32Array(g));for(let b=0,v=f;b!==x;++b,v+=4)a.copy(u[b]).applyMatrix4(y,o),a.normal.toArray(_,v),_[v+3]=a.constant}l.value=_,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,_}}var N1=256,jS=3,QS=20,t_=256,e_=16,t3=3,e3=new G,n3=new te,Wa=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Tu(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=e3}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(n3));let _=new Ba(i,s,h);return _.position.copy(o),_.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(N1,bu(t))}_fromTexture(t,e){t.mapping===Ds||t.mapping===ir?this._setSize(t.image.length===0?N1:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Au(t,!1,!1),i=Math.log2(t)-jS;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Au(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=i3(),this._integrationMaterial=s3());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/e_);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-t3)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(t_*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=r3());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function i3(){return Xa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${t_}u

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
	`)}function s3(){return Xa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:e_}},`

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
	`)}function r3(){return Xa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${QS}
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
	`)}function a3(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Rl||f===Cl)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new Bl(p.height);return x.fromEquirectangularTexture(n,d),t.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Rl||f===Cl,x=f===Ds||f===ir;if(p||x){let _=e.get(d),g=_!==void 0?_.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new Wa(n)),_=p?i.fromEquirectangular(d,_):i.fromCubemap(d,_),_.texture.pmremVersion=d.pmremVersion,e.set(d,_),_.texture;if(_!==void 0)return _.texture;{let y=d.image;return p&&y&&y.height>0||x&&y&&l(y)?(i===null&&(i=new Wa(n)),_=p?i.fromEquirectangular(d):i.fromCubemap(d),_.texture.pmremVersion=d.pmremVersion,e.set(d,_),d.addEventListener("dispose",h),_.texture):null}}}return d}function o(d,f){return f===Rl?d.mapping=Ds:f===Cl&&(d.mapping=ir),d}function l(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function o3(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&bi("WebGLRenderer: "+i+" extension not supported."),s}}}function l3(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let _ in p.attributes)t.remove(p.attributes[_]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let _ in x)t.update(x[_],n.ARRAY_BUFFER)}function u(p){let x=p.index,_=p.attributes.position,g=0;if(_===void 0)return;let y=x!==null?x.count:_.count-1,b=_.count>=65535?Jo:Ko,v=new b(Math.ceil(y/3)*6,1),A=v.array;if(x!==null){let m=x.array;g=x.version;for(let M=0,I=0;M<y;M+=3){let E=m[M+0],U=m[M+1],O=m[M+2];A[I++]=E,A[I++]=U,A[I++]=U,A[I++]=O,A[I++]=O,A[I++]=E}}else{g=_.version;for(let m=0,M=0;m<y;m+=3){let I=m+0,E=m+1,U=m+2;A[M++]=I,A[M++]=E,A[M++]=E,A[M++]=U,A[M++]=U,A[M++]=I}}v.version=g;let T=r.get(p);T&&t.remove(T),r.set(p,v)}function d(p){let x=r.get(p);if(x){let _=p.index;_!==null&&x.version<_.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function c3(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*a),e.update(d,i,1)}function c(u,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,u*a,f),e.update(d,i,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let x=0;for(let _=0;_<f;_++)x+=d[_];e.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function h3(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:qt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function u3(n,t,e){let i=new WeakMap,s=new we;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let I=function(){m.dispose(),i.delete(o),o.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,_=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],b=0;f===!0&&(b=1),p===!0&&(b=2),x===!0&&(b=3);let v=o.attributes.position.count*b,A=1;v>t.maxTextureSize&&(A=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let T=new Float32Array(v*A*4*u),m=new Zo(T,v,A,u);m.type=Jn,m.needsUpdate=!0;let M=b*4;for(let E=0;E<u;E++){let U=_[E],O=g[E],L=y[E],H=v*A*4*E;for(let Y=0;Y<U.count;Y++){let D=Y*M;f===!0&&(s.fromBufferAttribute(U,Y),T[H+D+0]=s.x,T[H+D+1]=s.y,T[H+D+2]=s.z,T[H+D+3]=0),p===!0&&(s.fromBufferAttribute(O,Y),T[H+D+4]=s.x,T[H+D+5]=s.y,T[H+D+6]=s.z,T[H+D+7]=0),x===!0&&(s.fromBufferAttribute(L,Y),T[H+D+8]=s.x,T[H+D+9]=s.y,T[H+D+10]=s.z,T[H+D+11]=L.itemSize===4?s.w:1)}}d={count:u,texture:m,size:new ht(v,A)},i.set(o,d),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function d3(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var f3={[Hf]:"LINEAR_TONE_MAPPING",[Wf]:"REINHARD_TONE_MAPPING",[Xf]:"CINEON_TONE_MAPPING",[$f]:"ACES_FILMIC_TONE_MAPPING",[Yf]:"AGX_TONE_MAPPING",[El]:"NEUTRAL_TONE_MAPPING",[qf]:"CUSTOM_TONE_MAPPING"};function p3(n,t,e,i,s,r){let a=new ai(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new cn;h.setAttribute("position",new me([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new me([0,2,0,0,2,0],2));let u=new bh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ne(h,u),f=new Tl(-1,1,1,-1,0,1),p=null,x=null,_=!1,g,y=null,b=[],v=!1,A=performance.now();this.setSize=function(T,m){a.setSize(T,m),o!==null&&o.setSize(T,m),l!==null&&l.setSize(T,m);for(let M=0;M<b.length;M++){let I=b[M];I.setSize&&I.setSize(T,m)}},this.setEffects=function(T){b=T,v=b.length>0&&b[0].isRenderPass===!0;let m=a.width,M=a.height;b.length>0&&o===null&&(o=new ai(m,M,{type:Xi,depthBuffer:!1,stencilBuffer:!1}),l=new ai(m,M,{type:Xi,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&b.some(E=>E.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new Is(m,M),r===!0&&(c.format=ds,c.type=Gr)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let E=0;E<b.length;E++){let U=b[E];U.setSize&&U.setSize(m,M),I&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(T,m){if(_||T.toneMapping===us&&b.length===0)return!1;if(y=m,m!==null){let M=m.width,I=m.height;(a.width!==M||a.height!==I)&&this.setSize(M,I)}return v===!1&&T.setRenderTarget(a),g=T.toneMapping,T.toneMapping=us,!0},this.hasRenderPass=function(){return v},this.end=function(T){T.toneMapping=g,_=!0;let m=performance.now(),M=(m-A)/1e3;A=m;let I=a,E=o;for(let U=0;U<b.length;U++){let O=b[U];O.enabled!==!1&&(O.render(T,E,I,M),O.needsSwap!==!1&&(I=E,E=E===o?l:o))}if(p!==T.outputColorSpace||x!==T.toneMapping){p=T.outputColorSpace,x=T.toneMapping,u.defines={},ye.getTransfer(p)===Ce&&(u.defines.SRGB_TRANSFER="");let U=f3[x];U&&(u.defines[U]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=I.texture,T.setRenderTarget(y),T.render(d,f),y=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var n_=new Vn,i_=new Is(1,1),s_=new al(1),r_=new Zo,a_=new dh,o_=new sl,U1=[],F1=[],O1=new Float32Array(16),k1=new Float32Array(9),B1=new Float32Array(4);function $a(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=U1[s];if(r===void 0&&(r=new Float32Array(s),U1[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function gn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function _n(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ru(n,t){let e=F1[t];e===void 0&&(e=new Int32Array(t),F1[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function m3(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function g3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;n.uniform2fv(this.addr,t),_n(e,t)}}function _3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(gn(e,t))return;n.uniform3fv(this.addr,t),_n(e,t)}}function x3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;n.uniform4fv(this.addr,t),_n(e,t)}}function y3(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(gn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),_n(e,t)}else{if(gn(e,i))return;B1.set(i),n.uniformMatrix2fv(this.addr,!1,B1),_n(e,i)}}function v3(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(gn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),_n(e,t)}else{if(gn(e,i))return;k1.set(i),n.uniformMatrix3fv(this.addr,!1,k1),_n(e,i)}}function b3(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(gn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),_n(e,t)}else{if(gn(e,i))return;O1.set(i),n.uniformMatrix4fv(this.addr,!1,O1),_n(e,i)}}function M3(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function S3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;n.uniform2iv(this.addr,t),_n(e,t)}}function w3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;n.uniform3iv(this.addr,t),_n(e,t)}}function T3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;n.uniform4iv(this.addr,t),_n(e,t)}}function A3(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function E3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;n.uniform2uiv(this.addr,t),_n(e,t)}}function R3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;n.uniform3uiv(this.addr,t),_n(e,t)}}function C3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;n.uniform4uiv(this.addr,t),_n(e,t)}}function Cu(n){return n.version===0&&(n.compareFunction=rp,n.needsUpdate=!0),n}function I3(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Cu(i_):r=n_,e.setTexture2D(t||r,s)}function P3(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||a_,s)}function L3(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Cu(s_):r=o_,e.setTextureCube(t||r,s)}function D3(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||r_,s)}function N3(n){switch(n){case 5126:return m3;case 35664:return g3;case 35665:return _3;case 35666:return x3;case 35674:return y3;case 35675:return v3;case 35676:return b3;case 5124:case 35670:return M3;case 35667:case 35671:return S3;case 35668:case 35672:return w3;case 35669:case 35673:return T3;case 5125:return A3;case 36294:return E3;case 36295:return R3;case 36296:return C3;case 35678:case 36198:case 36298:case 36306:case 35682:return I3;case 35679:case 36299:case 36307:return P3;case 35680:case 36300:case 36308:case 36293:return L3;case 36289:case 36303:case 36311:case 36292:return D3}}function U3(n,t){n.uniform1fv(this.addr,t)}function F3(n,t){let e=$a(t,this.size,2);n.uniform2fv(this.addr,e)}function O3(n,t){let e=$a(t,this.size,3);n.uniform3fv(this.addr,e)}function k3(n,t){let e=$a(t,this.size,4);n.uniform4fv(this.addr,e)}function B3(n,t){let e=$a(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function z3(n,t){let e=$a(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function G3(n,t){let e=$a(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function V3(n,t){n.uniform1iv(this.addr,t)}function H3(n,t){n.uniform2iv(this.addr,t)}function W3(n,t){n.uniform3iv(this.addr,t)}function X3(n,t){n.uniform4iv(this.addr,t)}function $3(n,t){n.uniform1uiv(this.addr,t)}function q3(n,t){n.uniform2uiv(this.addr,t)}function Y3(n,t){n.uniform3uiv(this.addr,t)}function Z3(n,t){n.uniform4uiv(this.addr,t)}function K3(n,t,e){let i=this.cache,s=t.length,r=Ru(e,s);gn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Cu(i_):a=n_;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function J3(n,t,e){let i=this.cache,s=t.length,r=Ru(e,s);gn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||a_,r[a])}function j3(n,t,e){let i=this.cache,s=t.length,r=Ru(e,s);gn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Cu(s_):a=o_;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Q3(n,t,e){let i=this.cache,s=t.length,r=Ru(e,s);gn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||r_,r[a])}function tw(n){switch(n){case 5126:return U3;case 35664:return F3;case 35665:return O3;case 35666:return k3;case 35674:return B3;case 35675:return z3;case 35676:return G3;case 5124:case 35670:return V3;case 35667:case 35671:return H3;case 35668:case 35672:return W3;case 35669:case 35673:return X3;case 5125:return $3;case 36294:return q3;case 36295:return Y3;case 36296:return Z3;case 35678:case 36198:case 36298:case 36306:case 35682:return K3;case 35679:case 36299:case 36307:return J3;case 35680:case 36300:case 36308:case 36293:return j3;case 36289:case 36303:case 36311:case 36292:return Q3}}var bp=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=N3(e.type)}},Mp=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=tw(e.type)}},Sp=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},xp=/(\w+)(\])?(\[|\.)?/g;function z1(n,t){n.seq.push(t),n.map[t.id]=t}function ew(n,t,e){let i=n.name,s=i.length;for(xp.lastIndex=0;;){let r=xp.exec(i),a=xp.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){z1(e,c===void 0?new bp(o,n,t):new Mp(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new Sp(o),z1(e,u)),e=u}}}var Ha=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);ew(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function G1(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var nw=37297,iw=0;function sw(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var V1=new ee;function rw(n){ye._getMatrix(V1,ye.workingColorSpace,n);let t=`mat3( ${V1.elements.map(e=>e.toFixed(4))} )`;switch(ye.getTransfer(n)){case $o:return[t,"LinearTransferOETF"];case Ce:return[t,"sRGBTransferOETF"];default:return Yt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function H1(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+sw(n.getShaderSource(t),o)}else return r}function aw(n,t){let e=rw(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ow={[Hf]:"Linear",[Wf]:"Reinhard",[Xf]:"Cineon",[$f]:"ACESFilmic",[Yf]:"AgX",[El]:"Neutral",[qf]:"Custom"};function lw(n,t){let e=ow[t];return e===void 0?(Yt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var wu=new G;function cw(){ye.getLuminanceCoefficients(wu);let n=wu.x.toFixed(4),t=wu.y.toFixed(4),e=wu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hw(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(kl).join(`
`)}function uw(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function dw(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function kl(n){return n!==""}function W1(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function X1(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var fw=/^[ \t]*#include +<([\w\d./]+)>/gm;function wp(n){return n.replace(fw,pw)}function pw(n,t){let e=he[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return wp(e)}var mw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $1(n){return n.replace(mw,gw)}function gw(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function q1(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var _w={[Or]:"SHADOWMAP_TYPE_PCF",[za]:"SHADOWMAP_TYPE_VSM"};function xw(n){return _w[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var yw={[ir]:"ENVMAP_MODE_REFRACTION"};function vw(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":yw[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var bw={[Fh]:"ENVMAP_BLENDING_MULTIPLY",[s1]:"ENVMAP_BLENDING_MIX",[r1]:"ENVMAP_BLENDING_ADD"};function Mw(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":bw[n.combine]||"ENVMAP_BLENDING_NONE"}function Sw(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=xw(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=vw(e),u=Mw(e),d=hw(e),f=uw(r),p=s.createProgram(),x,_,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(kl).join(`
`),x.length>0&&(x+=`
`),_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(kl).join(`
`),_.length>0&&(_+=`
`)):(x=[q1(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(kl).join(`
`),_=[q1(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==us?"#define TONE_MAPPING":"",e.toneMapping!==us?he.tonemapping_pars_fragment:"",e.toneMapping!==us?lw("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,aw("linearToOutputTexel",e.outputColorSpace),cw(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(kl).join(`
`)),a=wp(a),a=W1(a,e),a=X1(a,e),o=wp(o),o=W1(o,e),o=X1(o,e),a=$1(a),o=$1(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,_=["#define varying in",e.glslVersion===op?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===op?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let y=g+x+a,b=g+_+o,v=G1(s,s.VERTEX_SHADER,y),A=G1(s,s.FRAGMENT_SHADER,b);s.attachShader(p,v),s.attachShader(p,A),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function T(E){if(n.debug.checkShaderErrors){let U=s.getProgramInfoLog(p)||"",O=s.getShaderInfoLog(v)||"",L=s.getShaderInfoLog(A)||"",H=U.trim(),Y=O.trim(),D=L.trim(),V=!0,Q=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,v,A);else{let X=H1(s,v,"vertex"),nt=H1(s,A,"fragment");qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+H+`
`+X+`
`+nt)}else H!==""?Yt("WebGLProgram: Program Info Log:",H):(Y===""||D==="")&&(Q=!1);Q&&(E.diagnostics={runnable:V,programLog:H,vertexShader:{log:Y,prefix:x},fragmentShader:{log:D,prefix:_}})}s.deleteShader(v),s.deleteShader(A),m=new Ha(s,p),M=dw(s,p)}let m;this.getUniforms=function(){return m===void 0&&T(this),m};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(p,nw)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=iw++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=A,this}var ww=0,Tp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Ap(t),e.set(t,i)),i}},Ap=class{constructor(t){this.id=ww++,this.code=t,this.usedTimes=0}};function Tw(n){return n===sr||n===Nl||n===Ul}function Aw(n,t,e,i,s,r){let a=new Ea,o=new Tp,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(m){return l.add(m),m===0?"uv":`uv${m}`}function p(m,M,I,E,U,O){let L=E.fog,H=U.geometry,Y=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?E.environment:null,D=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,V=t.get(m.envMap||Y,D),Q=d[m.type],X=i.precision;m.precision!==null&&(X=i.getMaxPrecision(m.precision),X!==m.precision&&Yt("WebGLProgram.getParameters:",m.precision,"not supported, using",X,"instead."));let nt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,pt=nt!==void 0?nt.length:0,yt=0;H.morphAttributes.position!==void 0&&(yt=1),H.morphAttributes.normal!==void 0&&(yt=2),H.morphAttributes.color!==void 0&&(yt=3);let Ct,K,ut,St;if(Q){let wt=ps[Q];Ct=wt.vertexShader,K=wt.fragmentShader}else{Ct=m.vertexShader,K=m.fragmentShader;let wt=o.getVertexShaderStage(m),le=o.getFragmentShaderStage(m);o.update(m,wt,le),ut=wt.id,St=le.id}let Et=n.getRenderTarget(),ct=n.state.buffers.depth.getReversed(),gt=U.isInstancedMesh===!0,_e=U.isBatchedMesh===!0,Ft=!!m.map,$t=!!m.matcap,ie=!!V,ot=ie&&V.isPMREMTexture===!0,_t=!!m.aoMap,ft=!!m.lightMap,Rt=!!m.bumpMap&&m.wireframe===!1,xt=!!m.normalMap,jt=!!m.displacementMap,Nt=!!m.emissiveMap,ae=!!m.metalnessMap,oe=!!m.roughnessMap,ge=m.anisotropy>0,k=m.clearcoat>0,De=m.diffuseRoughness>0,se=m.dispersion>0,Ae=m.retroreflectivity>0,mt=m.iridescence>0,Fe=m.sheen>0,Ht=m.transmission>0,Jt=ge&&!!m.anisotropyMap,C=k&&!!m.clearcoatMap,S=k&&!!m.clearcoatNormalMap,$=k&&!!m.clearcoatRoughnessMap,lt=De&&!!m.diffuseRoughnessMap,P=mt&&!!m.iridescenceMap,F=mt&&!!m.iridescenceThicknessMap,q=Fe&&!!m.sheenColorMap,z=Fe&&!!m.sheenRoughnessMap,N=!!m.specularMap,et=!!m.specularColorMap,st=!!m.specularIntensityMap,R=Ht&&!!m.transmissionMap,W=Ht&&!!m.thicknessMap,rt=!!m.gradientMap,at=!!m.alphaMap,dt=m.alphaTest>0,vt=!!m.alphaHash,Vt=!!m.extensions,it=us;m.toneMapped&&(Et===null||Et.isXRRenderTarget===!0)&&(it=n.toneMapping);let re=ot?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,kt={shaderID:Q,shaderType:m.type,shaderName:m.name,vertexShader:Ct,fragmentShader:K,defines:m.defines,customVertexShaderID:ut,customFragmentShaderID:St,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:X,batching:_e,batchingColor:_e&&U._colorsTexture!==null,instancing:gt,instancingColor:gt&&U.instanceColor!==null,instancingMorph:gt&&U.morphTexture!==null,outputColorSpace:Et===null?n.outputColorSpace:Et.isXRRenderTarget===!0?Et.texture.colorSpace:ye.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Ft,matcap:$t,envMap:ie,envMapMode:ie&&V.mapping,envMapPMREM:ot,envMapMaxLod:ot?re.length-1:null,envMapSize:ot?re[0].width:null,aoMap:_t,lightMap:ft,bumpMap:Rt,normalMap:xt,displacementMap:jt,emissiveMap:Nt,normalMapObjectSpace:xt&&m.normalMapType===c1,normalMapTangentSpace:xt&&m.normalMapType===Fl,packedNormalMap:xt&&m.normalMapType===Fl&&Tw(m.normalMap.format),metalnessMap:ae,roughnessMap:oe,anisotropy:ge,anisotropyMap:Jt,clearcoat:k,clearcoatMap:C,clearcoatNormalMap:S,clearcoatRoughnessMap:$,diffuseRoughness:De,diffuseRoughnessMap:lt,dispersion:se,retroreflection:Ae,iridescence:mt,iridescenceMap:P,iridescenceThicknessMap:F,sheen:Fe,sheenColorMap:q,sheenRoughnessMap:z,specularMap:N,specularColorMap:et,specularIntensityMap:st,transmission:Ht,transmissionMap:R,thicknessMap:W,gradientMap:rt,opaque:m.transparent===!1&&m.blending===Ga&&m.alphaToCoverage===!1,alphaMap:at,alphaTest:dt,alphaHash:vt,combine:m.combine,mapUv:Ft&&f(m.map.channel),aoMapUv:_t&&f(m.aoMap.channel),lightMapUv:ft&&f(m.lightMap.channel),bumpMapUv:Rt&&f(m.bumpMap.channel),normalMapUv:xt&&f(m.normalMap.channel),displacementMapUv:jt&&f(m.displacementMap.channel),emissiveMapUv:Nt&&f(m.emissiveMap.channel),metalnessMapUv:ae&&f(m.metalnessMap.channel),roughnessMapUv:oe&&f(m.roughnessMap.channel),anisotropyMapUv:Jt&&f(m.anisotropyMap.channel),clearcoatMapUv:C&&f(m.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&f(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:lt&&f(m.diffuseRoughnessMap.channel),iridescenceMapUv:P&&f(m.iridescenceMap.channel),iridescenceThicknessMapUv:F&&f(m.iridescenceThicknessMap.channel),sheenColorMapUv:q&&f(m.sheenColorMap.channel),sheenRoughnessMapUv:z&&f(m.sheenRoughnessMap.channel),specularMapUv:N&&f(m.specularMap.channel),specularColorMapUv:et&&f(m.specularColorMap.channel),specularIntensityMapUv:st&&f(m.specularIntensityMap.channel),transmissionMapUv:R&&f(m.transmissionMap.channel),thicknessMapUv:W&&f(m.thicknessMap.channel),alphaMapUv:at&&f(m.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(xt||ge),vertexNormals:!!H.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!H.attributes.uv&&(Ft||at),fog:!!L,useFog:m.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||H.attributes.normal===void 0&&xt===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ct,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:yt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(wt=>wt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:it,decodeVideoTexture:Ft&&m.map.isVideoTexture===!0&&ye.getTransfer(m.map.colorSpace)===Ce,decodeVideoTextureEmissive:Nt&&m.emissiveMap.isVideoTexture===!0&&ye.getTransfer(m.emissiveMap.colorSpace)===Ce,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===hn,flipSided:m.side===mn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Vt&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&m.extensions.multiDraw===!0||_e)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return kt.vertexUv1s=l.has(1),kt.vertexUv2s=l.has(2),kt.vertexUv3s=l.has(3),l.clear(),kt}function x(m){let M=[];if(m.shaderID?M.push(m.shaderID):(M.push(m.customVertexShaderID),M.push(m.customFragmentShaderID)),m.defines!==void 0)for(let I in m.defines)M.push(I),M.push(m.defines[I]);return m.isRawShaderMaterial===!1&&(_(M,m),g(M,m)),M.push(m.customProgramCacheKey),M.join()}function _(m,M){m.push(M.precision),m.push(M.outputColorSpace),m.push(M.envMapMode),m.push(M.envMapPMREM),m.push(M.envMapMaxLod),m.push(M.envMapSize),m.push(M.mapUv),m.push(M.alphaMapUv),m.push(M.lightMapUv),m.push(M.aoMapUv),m.push(M.bumpMapUv),m.push(M.normalMapUv),m.push(M.displacementMapUv),m.push(M.emissiveMapUv),m.push(M.metalnessMapUv),m.push(M.roughnessMapUv),m.push(M.anisotropyMapUv),m.push(M.clearcoatMapUv),m.push(M.clearcoatNormalMapUv),m.push(M.clearcoatRoughnessMapUv),m.push(M.diffuseRoughnessMapUv),m.push(M.iridescenceMapUv),m.push(M.iridescenceThicknessMapUv),m.push(M.sheenColorMapUv),m.push(M.sheenRoughnessMapUv),m.push(M.specularMapUv),m.push(M.specularColorMapUv),m.push(M.specularIntensityMapUv),m.push(M.transmissionMapUv),m.push(M.thicknessMapUv),m.push(M.combine),m.push(M.fogExp2),m.push(M.sizeAttenuation),m.push(M.morphTargetsCount),m.push(M.numSunLights),m.push(M.numDirLights),m.push(M.numPointLights),m.push(M.numSpotLights),m.push(M.numSpotLightMaps),m.push(M.numHemiLights),m.push(M.numRectAreaLights),m.push(M.numSunLightShadows),m.push(M.numDirLightShadows),m.push(M.numPointLightShadows),m.push(M.numSpotLightShadows),m.push(M.numSpotLightShadowsWithMaps),m.push(M.numLightProbeGrids),m.push(M.shadowMapType),m.push(M.toneMapping),m.push(M.numClippingPlanes),m.push(M.numClipIntersection),m.push(M.depthPacking)}function g(m,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function y(m){let M=d[m.type],I;if(M){let E=ps[M];I=R1.clone(E.uniforms)}else I=m.uniforms;return I}function b(m,M){let I=h.get(M);return I!==void 0?++I.usedTimes:(I=new Sw(n,M,m,s),c.push(I),h.set(M,I)),I}function v(m){if(--m.usedTimes===0){let M=c.indexOf(m);c[M]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function A(m){o.remove(m)}function T(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:b,releaseProgram:v,releaseShaderCache:A,programs:c,dispose:T}}function Ew(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Rw(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Y1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Z1(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,x,_,g){let y=n[t];return y===void 0?(y={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:_,group:g},n[t]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=p,y.materialVariant=a(d),y.groupOrder=x,y.renderOrder=d.renderOrder,y.z=_,y.group=g),t++,y}function l(d,f,p,x,_,g,y){y.reversedDepth===!0&&(_=-_);let b=o(d,f,p,x,_,g);p.transmission>0?i.push(b):p.transparent===!0?s.push(b):e.push(b)}function c(d,f,p,x,_,g){let y=o(d,f,p,x,_,g);p.transmission>0?i.unshift(y):p.transparent===!0?s.unshift(y):e.unshift(y)}function h(d,f){e.length>1&&e.sort(d||Rw),i.length>1&&i.sort(f||Y1),s.length>1&&s.sort(f||Y1)}function u(){for(let d=t,f=n.length;d<f;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Cw(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Z1,n.set(i,[a])):s>=r.length?(a=new Z1,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Iw(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new G,color:new te};break;case"SpotLight":e={position:new G,direction:new G,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new G,halfWidth:new G,halfHeight:new G};break}return n[t.id]=e,e}}}function Pw(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Lw=0;function Dw(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Nw(n){let t=new Iw,e=Pw(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new G,r=new pe,a=new pe;function o(c){let h=0,u=0,d=0,f=0,p=0,x=0,_=0,g=0,y=0,b=0,v=0,A=0,T=0,m=0,M=0,I=0;c.sort(Dw);for(let U=0,O=c.length;U<O;U++){let L=c[U],H=L.color,Y=L.intensity,D=L.distance,V=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===sr?V=L.shadow.map.texture:V=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=H.r*Y,u+=H.g*Y,d+=H.b*Y;else if(L.isSunLight){let Q=t.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let X=L.shadow,nt=e.get(L);nt.shadowIntensity=X.intensity,nt.shadowBias=X.bias,nt.shadowNormalBias=X.normalBias,nt.shadowRadius=X.radius,nt.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[p]=nt,i.sunShadowMap[p]=V;let pt=X.getViewportCount();for(let yt=0;yt<pt;yt++)i.sunShadowMatrix[x+yt]=X.getMatrix(yt),i.sunShadowCascade[x+yt]=X._cascadeData[yt];x+=pt,p++}i.sun[f]=Q,f++}else if(L.isDirectionalLight){let Q=t.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let X=L.shadow,nt=e.get(L);nt.shadowIntensity=X.intensity,nt.shadowBias=X.bias,nt.shadowNormalBias=X.normalBias,nt.shadowRadius=X.radius,nt.shadowMapSize=X.mapSize,i.directionalShadow[_]=nt,i.directionalShadowMap[_]=V,i.directionalShadowMatrix[_]=L.shadow.matrix,A++}i.directional[_]=Q,_++}else if(L.isSpotLight){let Q=t.get(L);Q.position.setFromMatrixPosition(L.matrixWorld),Q.color.copy(H).multiplyScalar(Y),Q.distance=D,Q.coneCos=Math.cos(L.angle),Q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Q.decay=L.decay,i.spot[y]=Q;let X=L.shadow;if(L.map&&(i.spotLightMap[M]=L.map,M++,X.updateMatrices(L),L.castShadow&&I++),i.spotLightMatrix[y]=X.matrix,L.castShadow){let nt=e.get(L);nt.shadowIntensity=X.intensity,nt.shadowBias=X.bias,nt.shadowNormalBias=X.normalBias,nt.shadowRadius=X.radius,nt.shadowMapSize=X.mapSize,i.spotShadow[y]=nt,i.spotShadowMap[y]=V,m++}y++}else if(L.isRectAreaLight){let Q=t.get(L);Q.color.copy(H).multiplyScalar(Y),Q.halfWidth.set(L.width*.5,0,0),Q.halfHeight.set(0,L.height*.5,0),i.rectArea[b]=Q,b++}else if(L.isPointLight){let Q=t.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),Q.distance=L.distance,Q.decay=L.decay,L.castShadow){let X=L.shadow,nt=e.get(L);nt.shadowIntensity=X.intensity,nt.shadowBias=X.bias,nt.shadowNormalBias=X.normalBias,nt.shadowRadius=X.radius,nt.shadowMapSize=X.mapSize,nt.shadowCameraNear=X.camera.near,nt.shadowCameraFar=X.camera.far,i.pointShadow[g]=nt,i.pointShadowMap[g]=V,i.pointShadowMatrix[g]=L.shadow.matrix,T++}i.point[g]=Q,g++}else if(L.isHemisphereLight){let Q=t.get(L);Q.skyColor.copy(L.color).multiplyScalar(Y),Q.groundColor.copy(L.groundColor).multiplyScalar(Y),i.hemi[v]=Q,v++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Tt.LTC_FLOAT_1,i.rectAreaLTC2=Tt.LTC_FLOAT_2):(i.rectAreaLTC1=Tt.LTC_HALF_1,i.rectAreaLTC2=Tt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let E=i.hash;(E.sunLength!==f||E.directionalLength!==_||E.pointLength!==g||E.spotLength!==y||E.rectAreaLength!==b||E.hemiLength!==v||E.numSunShadows!==p||E.numDirectionalShadows!==A||E.numPointShadows!==T||E.numSpotShadows!==m||E.numSpotMaps!==M)&&(i.sun.length=f,i.directional.length=_,i.spot.length=y,i.rectArea.length=b,i.point.length=g,i.hemi.length=v,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+M-I,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=I,E.sunLength=f,E.directionalLength=_,E.pointLength=g,E.spotLength=y,E.rectAreaLength=b,E.hemiLength=v,E.numSunShadows=p,E.numDirectionalShadows=A,E.numPointShadows=T,E.numSpotShadows=m,E.numSpotMaps=M,i.version=Lw++)}function l(c,h){let u=0,d=0,f=0,p=0,x=0,_=0,g=h.matrixWorldInverse;for(let y=0,b=c.length;y<b;y++){let v=c[y];if(v.isSunLight){let A=i.sun[u];A.direction.setFromMatrixPosition(v.matrixWorld),A.direction.transformDirection(g),u++}else if(v.isDirectionalLight){let A=i.directional[d];A.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),d++}else if(v.isSpotLight){let A=i.spot[p];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),p++}else if(v.isRectAreaLight){let A=i.rectArea[x];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(g),a.identity(),r.copy(v.matrixWorld),r.premultiply(g),a.extractRotation(r),A.halfWidth.set(v.width*.5,0,0),A.halfHeight.set(0,v.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(v.isPointLight){let A=i.point[f];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(g),f++}else if(v.isHemisphereLight){let A=i.hemi[_];A.direction.setFromMatrixPosition(v.matrixWorld),A.direction.transformDirection(g),_++}}}return{setup:o,setupView:l,state:i}}function K1(n){let t=new Nw(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Uw(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new K1(n),t.set(s,[o])):r>=a.length?(o=new K1(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Fw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ow=`uniform sampler2D shadow_pass;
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
}`,kw=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],Bw=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],J1=new pe,Ol=new G,yp=new G;function zw(n,t,e){let i=new Qs,s=new ht,r=new ht,a=new we,o=new Mh,l=new Sh,c={},h=e.maxTextureSize,u={[hs]:mn,[mn]:hs,[hn]:hn},d=new ls({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:Fw,fragmentShader:Ow}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new cn;p.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ne(p,d),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Or;let g=this.type;this.render=function(T,m,M){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||T.length===0)return;this.type===B0&&(Yt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Or);let I=n.getRenderTarget(),E=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),O=n.state;O.setBlending(kr),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let L=g!==this.type;L&&m.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(Y=>Y.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,Y=T.length;H<Y;H++){let D=T[H],V=D.shadow;if(V===void 0){Yt("WebGLShadowMap:",D,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let Q=V.getFrameExtents();s.multiply(Q),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,V.mapSize.y=r.y));let X=n.state.buffers.depth.getReversed();if(V.camera._reversedDepth=X,V.map===null||L===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===za){if(D.isPointLight){Yt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new ai(s.x,s.y,{format:sr,type:Xi,minFilter:Gn,magFilter:Gn,generateMipmaps:!1}),V.map.texture.name=D.name+".shadowMap",V.map.depthTexture=new Is(s.x,s.y,Jn),V.map.depthTexture.name=D.name+".shadowMapDepth",V.map.depthTexture.format=ns,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ye,V.map.depthTexture.magFilter=Ye}else D.isPointLight?(V.map=new Bl(s.x),V.map.depthTexture=new al(s.x,Wi)):(V.map=new ai(s.x,s.y),V.map.depthTexture=new Is(s.x,s.y,Wi)),V.map.depthTexture.name=D.name+".shadowMap",V.map.depthTexture.format=ns,this.type===Or?(V.map.depthTexture.compareFunction=X?sp:ip,V.map.depthTexture.minFilter=Gn,V.map.depthTexture.magFilter=Gn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ye,V.map.depthTexture.magFilter=Ye);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let nt=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();D.isPointLight!==!0&&V.updateMatrices(D,M);let pt=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:M.layers;for(let yt=0;yt<nt;yt++){let Ct=V.getCamera(yt);if(D.isPointLight){let K=V.camera,ut=V.matrix,St=D.distance||K.far;St!==K.far&&(K.far=St,K.updateProjectionMatrix()),Ol.setFromMatrixPosition(D.matrixWorld),K.position.copy(Ol),yp.copy(K.position),yp.add(kw[yt]),K.up.copy(Bw[yt]),K.lookAt(yp),K.updateMatrixWorld(),ut.makeTranslation(-Ol.x,-Ol.y,-Ol.z),J1.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),V._frustum.setFromProjectionMatrix(J1,K.coordinateSystem,K.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)n.setRenderTarget(V.map,yt),n.clear();else{yt===0&&(n.setRenderTarget(V.map),n.clear());let K=V.getViewport(yt);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),O.viewport(a)}i=V.getFrustum(yt),v(m,M,Ct,D,pt,this.type)}V.isPointLightShadow!==!0&&this.type===za&&y(V,M),V.needsUpdate=!1}g=this.type,_.needsUpdate=!1,n.setRenderTarget(I,E,U)};function y(T,m){let M=t.update(x);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new ai(s.x,s.y,{format:sr,type:Xi}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(m,null,M,d,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(m,null,M,f,x,null)}function b(T,m,M,I){let E=null,U=M.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(U!==void 0)E=U;else if(E=M.isPointLight===!0?l:o,n.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let O=E.uuid,L=m.uuid,H=c[O];H===void 0&&(H={},c[O]=H);let Y=H[L];Y===void 0&&(Y=E.clone(),H[L]=Y,m.addEventListener("dispose",A)),E=Y}if(E.visible=m.visible,E.wireframe=m.wireframe,I===za?E.side=m.shadowSide!==null?m.shadowSide:m.side:E.side=m.shadowSide!==null?m.shadowSide:u[m.side],E.alphaMap=m.alphaMap,E.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,E.map=m.map,E.clipShadows=m.clipShadows,E.clippingPlanes=m.clippingPlanes,E.clipIntersection=m.clipIntersection,E.displacementMap=m.displacementMap,E.displacementScale=m.displacementScale,E.displacementBias=m.displacementBias,E.wireframeLinewidth=m.wireframeLinewidth,E.linewidth=m.linewidth,M.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let O=n.properties.get(E);O.light=M}return E}function v(T,m,M,I,E,U){if(T.visible===!1)return;if(T.layers.test(E)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&U===za)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,T.matrixWorld);let H=t.update(T),Y=T.material;if(Array.isArray(Y)){let D=H.groups;for(let V=0,Q=D.length;V<Q;V++){let X=D[V],nt=Y[X.materialIndex];if(nt&&nt.visible){let pt=b(T,nt,I,U);T.onBeforeShadow(n,T,m,M,H,pt,X),n.renderBufferDirect(M,null,H,pt,T,X),T.onAfterShadow(n,T,m,M,H,pt,X)}}}else if(Y.visible){let D=b(T,Y,I,U);T.onBeforeShadow(n,T,m,M,H,D,null),n.renderBufferDirect(M,null,H,D,T,null),T.onAfterShadow(n,T,m,M,H,D,null)}}let L=T.children;for(let H=0,Y=L.length;H<Y;H++)v(L[H],m,M,I,E,U)}function A(T){T.target.removeEventListener("dispose",A);for(let M in c){let I=c[M],E=T.target.uuid;E in I&&(I[E].dispose(),delete I[E])}}}function Gw(n,t){function e(){let R=!1,W=new we,rt=null,at=new we(0,0,0,0);return{setMask:function(dt){rt!==dt&&!R&&(n.colorMask(dt,dt,dt,dt),rt=dt)},setLocked:function(dt){R=dt},setClear:function(dt,vt,Vt,it,re){re===!0&&(dt*=it,vt*=it,Vt*=it),W.set(dt,vt,Vt,it),at.equals(W)===!1&&(n.clearColor(dt,vt,Vt,it),at.copy(W))},reset:function(){R=!1,rt=null,at.set(-1,0,0,0)}}}function i(){let R=!1,W=!1,rt=null,at=null,dt=null;return{setReversed:function(vt){if(W!==vt){let Vt=t.get("EXT_clip_control");vt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),W=vt;let it=dt;dt=null,this.setClear(it)}},getReversed:function(){return W},setTest:function(vt){vt?ct(n.DEPTH_TEST):gt(n.DEPTH_TEST)},setMask:function(vt){rt!==vt&&!R&&(n.depthMask(vt),rt=vt)},setFunc:function(vt){if(W&&(vt=y1[vt]),at!==vt){switch(vt){case th:n.depthFunc(n.NEVER);break;case eh:n.depthFunc(n.ALWAYS);break;case nh:n.depthFunc(n.LESS);break;case Ma:n.depthFunc(n.LEQUAL);break;case ih:n.depthFunc(n.EQUAL);break;case sh:n.depthFunc(n.GEQUAL);break;case rh:n.depthFunc(n.GREATER);break;case ah:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}at=vt}},setLocked:function(vt){R=vt},setClear:function(vt){dt!==vt&&(dt=vt,W&&(vt=1-vt),n.clearDepth(vt))},reset:function(){R=!1,rt=null,at=null,dt=null,W=!1}}}function s(){let R=!1,W=null,rt=null,at=null,dt=null,vt=null,Vt=null,it=null,re=null;return{setTest:function(kt){R||(kt?ct(n.STENCIL_TEST):gt(n.STENCIL_TEST))},setMask:function(kt){W!==kt&&!R&&(n.stencilMask(kt),W=kt)},setFunc:function(kt,wt,le){(rt!==kt||at!==wt||dt!==le)&&(n.stencilFunc(kt,wt,le),rt=kt,at=wt,dt=le)},setOp:function(kt,wt,le){(vt!==kt||Vt!==wt||it!==le)&&(n.stencilOp(kt,wt,le),vt=kt,Vt=wt,it=le)},setLocked:function(kt){R=kt},setClear:function(kt){re!==kt&&(n.clearStencil(kt),re=kt)},reset:function(){R=!1,W=null,rt=null,at=null,dt=null,vt=null,Vt=null,it=null,re=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],x=null,_=!1,g=null,y=null,b=null,v=null,A=null,T=null,m=null,M=new te(0,0,0),I=0,E=!1,U=null,O=null,L=null,H=null,Y=null,D=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,Q=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(X)[1]),V=Q>=1):X.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),V=Q>=2);let nt=null,pt={},yt=n.getParameter(n.SCISSOR_BOX),Ct=n.getParameter(n.VIEWPORT),K=new we().fromArray(yt),ut=new we().fromArray(Ct);function St(R,W,rt,at){let dt=new Uint8Array(4),vt=n.createTexture();n.bindTexture(R,vt),n.texParameteri(R,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(R,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Vt=0;Vt<rt;Vt++)R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY?n.texImage3D(W,0,n.RGBA,1,1,at,0,n.RGBA,n.UNSIGNED_BYTE,dt):n.texImage2D(W+Vt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,dt);return vt}let Et={};Et[n.TEXTURE_2D]=St(n.TEXTURE_2D,n.TEXTURE_2D,1),Et[n.TEXTURE_CUBE_MAP]=St(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[n.TEXTURE_2D_ARRAY]=St(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Et[n.TEXTURE_3D]=St(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ct(n.DEPTH_TEST),a.setFunc(Ma),xt(!1),jt(Of),ct(n.CULL_FACE),ft(kr);function ct(R){h[R]!==!0&&(n.enable(R),h[R]=!0)}function gt(R){h[R]!==!1&&(n.disable(R),h[R]=!1)}function _e(R,W){return R===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===W&&d[n.READ_FRAMEBUFFER]===W?!1:(n.bindFramebuffer(n.FRAMEBUFFER,W),d[n.DRAW_FRAMEBUFFER]=W,d[n.READ_FRAMEBUFFER]=W,!0):d[R]===W?!1:(n.bindFramebuffer(R,W),d[R]=W,!0)}function Ft(R){return R===n.FRAMEBUFFER&&(R=n.DRAW_FRAMEBUFFER),d[R]||null}function $t(R,W){let rt=p,at=!1;if(R){rt=f.get(W),rt===void 0&&(rt=[],f.set(W,rt));let dt=R.textures;if(rt.length!==dt.length||rt[0]!==n.COLOR_ATTACHMENT0){for(let vt=0,Vt=dt.length;vt<Vt;vt++)rt[vt]=n.COLOR_ATTACHMENT0+vt;rt.length=dt.length,at=!0}}else rt[0]!==n.BACK&&(rt[0]=n.BACK,at=!0);at&&n.drawBuffers(rt)}function ie(R){return x!==R?(n.useProgram(R),x=R,!0):!1}let ot={[Br]:n.FUNC_ADD,[G0]:n.FUNC_SUBTRACT,[V0]:n.FUNC_REVERSE_SUBTRACT};ot[H0]=n.MIN,ot[W0]=n.MAX;let _t={[X0]:n.ZERO,[$0]:n.ONE,[q0]:n.SRC_COLOR,[Gf]:n.SRC_ALPHA,[Q0]:n.SRC_ALPHA_SATURATE,[J0]:n.DST_COLOR,[Z0]:n.DST_ALPHA,[Y0]:n.ONE_MINUS_SRC_COLOR,[Vf]:n.ONE_MINUS_SRC_ALPHA,[j0]:n.ONE_MINUS_DST_COLOR,[K0]:n.ONE_MINUS_DST_ALPHA,[t1]:n.CONSTANT_COLOR,[e1]:n.ONE_MINUS_CONSTANT_COLOR,[n1]:n.CONSTANT_ALPHA,[i1]:n.ONE_MINUS_CONSTANT_ALPHA};function ft(R,W,rt,at,dt,vt,Vt,it,re,kt){if(R===kr){_===!0&&(gt(n.BLEND),_=!1);return}if(_===!1&&(ct(n.BLEND),_=!0),R!==z0){if(R!==g||kt!==E){if((y!==Br||A!==Br)&&(n.blendEquation(n.FUNC_ADD),y=Br,A=Br),kt)switch(R){case Ga:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case kf:n.blendFunc(n.ONE,n.ONE);break;case Bf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case zf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:qt("WebGLState: Invalid blending: ",R);break}else switch(R){case Ga:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case kf:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Bf:qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zf:qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qt("WebGLState: Invalid blending: ",R);break}b=null,v=null,T=null,m=null,M.set(0,0,0),I=0,g=R,E=kt}return}dt=dt||W,vt=vt||rt,Vt=Vt||at,(W!==y||dt!==A)&&(n.blendEquationSeparate(ot[W],ot[dt]),y=W,A=dt),(rt!==b||at!==v||vt!==T||Vt!==m)&&(n.blendFuncSeparate(_t[rt],_t[at],_t[vt],_t[Vt]),b=rt,v=at,T=vt,m=Vt),(it.equals(M)===!1||re!==I)&&(n.blendColor(it.r,it.g,it.b,re),M.copy(it),I=re),g=R,E=!1}function Rt(R,W){R.side===hn?gt(n.CULL_FACE):ct(n.CULL_FACE);let rt=R.side===mn;W&&(rt=!rt),xt(rt),R.blending===Ga&&R.transparent===!1?ft(kr):ft(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);let at=R.stencilWrite;o.setTest(at),at&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),ae(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?ct(n.SAMPLE_ALPHA_TO_COVERAGE):gt(n.SAMPLE_ALPHA_TO_COVERAGE)}function xt(R){U!==R&&(R?n.frontFace(n.CW):n.frontFace(n.CCW),U=R)}function jt(R){R!==O0?(ct(n.CULL_FACE),R!==O&&(R===Of?n.cullFace(n.BACK):R===k0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):gt(n.CULL_FACE),O=R}function Nt(R){R!==L&&(V&&n.lineWidth(R),L=R)}function ae(R,W,rt){R?(ct(n.POLYGON_OFFSET_FILL),(H!==W||Y!==rt)&&(H=W,Y=rt,a.getReversed()&&(W=-W,rt=-rt),n.polygonOffset(W,rt))):gt(n.POLYGON_OFFSET_FILL)}function oe(R){R?ct(n.SCISSOR_TEST):gt(n.SCISSOR_TEST)}function ge(R){R===void 0&&(R=n.TEXTURE0+D-1),nt!==R&&(n.activeTexture(R),nt=R)}function k(R,W,rt){rt===void 0&&(nt===null?rt=n.TEXTURE0+D-1:rt=nt);let at=pt[rt];at===void 0&&(at={type:void 0,texture:void 0},pt[rt]=at),(at.type!==R||at.texture!==W)&&(nt!==rt&&(n.activeTexture(rt),nt=rt),n.bindTexture(R,W||Et[R]),at.type=R,at.texture=W)}function De(){let R=pt[nt];R!==void 0&&R.type!==void 0&&(n.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function se(){try{n.compressedTexImage2D(...arguments)}catch(R){qt("WebGLState:",R)}}function Ae(){try{n.compressedTexImage3D(...arguments)}catch(R){qt("WebGLState:",R)}}function mt(){try{n.texSubImage2D(...arguments)}catch(R){qt("WebGLState:",R)}}function Fe(){try{n.texSubImage3D(...arguments)}catch(R){qt("WebGLState:",R)}}function Ht(){try{n.compressedTexSubImage2D(...arguments)}catch(R){qt("WebGLState:",R)}}function Jt(){try{n.compressedTexSubImage3D(...arguments)}catch(R){qt("WebGLState:",R)}}function C(){try{n.texStorage2D(...arguments)}catch(R){qt("WebGLState:",R)}}function S(){try{n.texStorage3D(...arguments)}catch(R){qt("WebGLState:",R)}}function $(){try{n.texImage2D(...arguments)}catch(R){qt("WebGLState:",R)}}function lt(){try{n.texImage3D(...arguments)}catch(R){qt("WebGLState:",R)}}function P(R){return u[R]!==void 0?u[R]:n.getParameter(R)}function F(R,W){u[R]!==W&&(n.pixelStorei(R,W),u[R]=W)}function q(R){K.equals(R)===!1&&(n.scissor(R.x,R.y,R.z,R.w),K.copy(R))}function z(R){ut.equals(R)===!1&&(n.viewport(R.x,R.y,R.z,R.w),ut.copy(R))}function N(R,W){let rt=c.get(W);rt===void 0&&(rt=new WeakMap,c.set(W,rt));let at=rt.get(R);at===void 0&&(at=n.getUniformBlockIndex(W,R.name),n.uniformBlockBinding(W,at,at),rt.set(R,at))}function et(R,W,rt){let dt=c.get(W).get(R);l[dt]!==rt&&(n.bindBufferBase(n.UNIFORM_BUFFER,dt,rt),l[dt]=rt)}function st(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},nt=null,pt={},d={},l={},f=new WeakMap,p=[],x=null,_=!1,g=null,y=null,b=null,v=null,A=null,T=null,m=null,M=new te(0,0,0),I=0,E=!1,U=null,O=null,L=null,H=null,Y=null,K.set(0,0,n.canvas.width,n.canvas.height),ut.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ct,disable:gt,bindFramebuffer:_e,getBoundFramebuffer:Ft,drawBuffers:$t,useProgram:ie,setBlending:ft,setMaterial:Rt,setFlipSided:xt,setCullFace:jt,setLineWidth:Nt,setPolygonOffset:ae,setScissorTest:oe,activeTexture:ge,bindTexture:k,unbindTexture:De,compressedTexImage2D:se,compressedTexImage3D:Ae,texImage2D:$,texImage3D:lt,pixelStorei:F,getParameter:P,updateUBOMapping:N,uniformBlockBinding:et,texStorage2D:C,texStorage3D:S,texSubImage2D:mt,texSubImage3D:Fe,compressedTexSubImage2D:Ht,compressedTexSubImage3D:Jt,scissor:q,viewport:z,reset:st}}function Vw(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ht,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(C=>p.delete(C)),_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,S){return _?new OffscreenCanvas(C,S):qo("canvas")}function y(C,S,$){let lt=1,P=Jt(C);if((P.width>$||P.height>$)&&(lt=$/Math.max(P.width,P.height)),lt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let F=Math.floor(lt*P.width),q=Math.floor(lt*P.height);d===void 0&&(d=g(F,q));let z=S?g(F,q):d;return z.width=F,z.height=q,z.getContext("2d").drawImage(C,0,0,F,q),Yt("WebGLRenderer: Texture has been resized from ("+P.width+"x"+P.height+") to ("+F+"x"+q+")."),z}else return"data"in C&&Yt("WebGLRenderer: Image in DataTexture is too big ("+P.width+"x"+P.height+")."),C;return C}function b(C){return C.type===Jn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function v(C){n.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(C,S,$,lt,P,F=!1){if(C!==null){if(n[C]!==void 0)return n[C];Yt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let q;lt&&(q=t.get("EXT_texture_norm16"),q||Yt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let z=S;if(S===n.RED&&($===n.FLOAT&&(z=n.R32F),$===n.HALF_FLOAT&&(z=n.R16F),$===n.UNSIGNED_BYTE&&(z=n.R8),$===n.UNSIGNED_SHORT&&q&&(z=q.R16_EXT),$===n.SHORT&&q&&(z=q.R16_SNORM_EXT)),S===n.RED_INTEGER&&($===n.UNSIGNED_BYTE&&(z=n.R8UI),$===n.UNSIGNED_SHORT&&(z=n.R16UI),$===n.UNSIGNED_INT&&(z=n.R32UI),$===n.BYTE&&(z=n.R8I),$===n.SHORT&&(z=n.R16I),$===n.INT&&(z=n.R32I)),S===n.RG&&($===n.FLOAT&&(z=n.RG32F),$===n.HALF_FLOAT&&(z=n.RG16F),$===n.UNSIGNED_BYTE&&(z=n.RG8),$===n.UNSIGNED_SHORT&&q&&(z=q.RG16_EXT),$===n.SHORT&&q&&(z=q.RG16_SNORM_EXT)),S===n.RG_INTEGER&&($===n.UNSIGNED_BYTE&&(z=n.RG8UI),$===n.UNSIGNED_SHORT&&(z=n.RG16UI),$===n.UNSIGNED_INT&&(z=n.RG32UI),$===n.BYTE&&(z=n.RG8I),$===n.SHORT&&(z=n.RG16I),$===n.INT&&(z=n.RG32I)),S===n.RGB_INTEGER&&($===n.UNSIGNED_BYTE&&(z=n.RGB8UI),$===n.UNSIGNED_SHORT&&(z=n.RGB16UI),$===n.UNSIGNED_INT&&(z=n.RGB32UI),$===n.BYTE&&(z=n.RGB8I),$===n.SHORT&&(z=n.RGB16I),$===n.INT&&(z=n.RGB32I)),S===n.RGBA_INTEGER&&($===n.UNSIGNED_BYTE&&(z=n.RGBA8UI),$===n.UNSIGNED_SHORT&&(z=n.RGBA16UI),$===n.UNSIGNED_INT&&(z=n.RGBA32UI),$===n.BYTE&&(z=n.RGBA8I),$===n.SHORT&&(z=n.RGBA16I),$===n.INT&&(z=n.RGBA32I)),S===n.RGB&&($===n.UNSIGNED_SHORT&&q&&(z=q.RGB16_EXT),$===n.SHORT&&q&&(z=q.RGB16_SNORM_EXT),$===n.UNSIGNED_INT_5_9_9_9_REV&&(z=n.RGB9_E5),$===n.UNSIGNED_INT_10F_11F_11F_REV&&(z=n.R11F_G11F_B10F)),S===n.RGBA){let N=F?$o:ye.getTransfer(P);$===n.FLOAT&&(z=n.RGBA32F),$===n.HALF_FLOAT&&(z=n.RGBA16F),$===n.UNSIGNED_BYTE&&(z=N===Ce?n.SRGB8_ALPHA8:n.RGBA8),$===n.UNSIGNED_SHORT&&q&&(z=q.RGBA16_EXT),$===n.SHORT&&q&&(z=q.RGBA16_SNORM_EXT),$===n.UNSIGNED_SHORT_4_4_4_4&&(z=n.RGBA4),$===n.UNSIGNED_SHORT_5_5_5_1&&(z=n.RGB5_A1)}return(z===n.R16F||z===n.R32F||z===n.RG16F||z===n.RG32F||z===n.RGBA16F||z===n.RGBA32F)&&t.get("EXT_color_buffer_float"),z}function m(C,S){let $;return C?S===null||S===Wi||S===Gr?$=n.DEPTH24_STENCIL8:S===Jn?$=n.DEPTH32F_STENCIL8:S===Va&&($=n.DEPTH24_STENCIL8,Yt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Wi||S===Gr?$=n.DEPTH_COMPONENT24:S===Jn?$=n.DEPTH_COMPONENT32F:S===Va&&($=n.DEPTH_COMPONENT16),$}function M(C,S){return b(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ye&&C.minFilter!==Gn?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function I(C){let S=new WeakRef(C);i.get(C).__ref=S,p.add(S),x.register(C,S,S)}function E(C){let S=i.get(C).__ref;S!==void 0&&(p.delete(S),x.unregister(S))}function U(C){L(C.target)}function O(C){H(C.target)}function L(C){C.removeEventListener("dispose",U),E(C),D(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function H(C){C.removeEventListener("dispose",O),E(C),Q(C)}function Y(){for(let C of p){let S=C.deref();S!==void 0&&(S.isRenderTarget===!0?H(S):L(S))}p.clear(),u.clear()}function D(C){let S=i.get(C);if(S.__webglInit===void 0)return;let $=C.source,lt=f.get($);if(lt){let P=lt[S.__cacheKey];P.usedTimes--,P.usedTimes===0&&V(C),Object.keys(lt).length===0&&f.delete($)}i.remove(C)}function V(C){let S=i.get(C);n.deleteTexture(S.__webglTexture);let $=C.source,lt=f.get($);delete lt[S.__cacheKey],a.memory.textures--}function Q(C){let S=i.get(C);S.__depthDisposeCallback&&S.__depthDisposeCallback();let $=C.depthTexture;if($&&$.renderTarget===C&&L($),C.isWebGLCubeRenderTarget)for(let P=0;P<6;P++){if(Array.isArray(S.__webglFramebuffer[P]))for(let F=0;F<S.__webglFramebuffer[P].length;F++)n.deleteFramebuffer(S.__webglFramebuffer[P][F]);else n.deleteFramebuffer(S.__webglFramebuffer[P]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[P])}else{if(Array.isArray(S.__webglFramebuffer))for(let P=0;P<S.__webglFramebuffer.length;P++)n.deleteFramebuffer(S.__webglFramebuffer[P]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let P=0;P<S.__webglColorRenderbuffer.length;P++)S.__webglColorRenderbuffer[P]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[P]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let lt=C.textures;for(let P=0,F=lt.length;P<F;P++){let q=i.get(lt[P]);q.__webglTexture&&(n.deleteTexture(q.__webglTexture),a.memory.textures--),i.remove(lt[P])}i.remove(C)}let X=0;function nt(){X=0}function pt(){return X}function yt(C){X=C}function Ct(){let C=X;return C>=s.maxTextures&&Yt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,C}function K(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.mipmapsAutoUpdate),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function ut(C,S){let $=i.get(C);if(C.isVideoTexture&&Fe(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&$.__version!==C.version){let lt=C.image;if(lt===null)Yt("WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)Yt("WebGLRenderer: Texture marked for update but image is incomplete");else{ft($,C,S);return}}else C.isExternalTexture&&($.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,$.__webglTexture,n.TEXTURE0+S)}function St(C,S){let $=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&$.__version!==C.version){ft($,C,S);return}else C.isExternalTexture&&($.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,$.__webglTexture,n.TEXTURE0+S)}function Et(C,S){let $=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&$.__version!==C.version){ft($,C,S);return}e.bindTexture(n.TEXTURE_3D,$.__webglTexture,n.TEXTURE0+S)}function ct(C,S){let $=i.get(C);if(C.version>0&&$.__version!==C.version){Rt($,C,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture,n.TEXTURE0+S)}let gt={[Sa]:n.REPEAT,[ts]:n.CLAMP_TO_EDGE,[oh]:n.MIRRORED_REPEAT},_e={[Ye]:n.NEAREST,[Oh]:n.NEAREST_MIPMAP_NEAREST,[Kf]:n.NEAREST_MIPMAP_LINEAR,[Gn]:n.LINEAR,[o1]:n.LINEAR_MIPMAP_NEAREST,[zr]:n.LINEAR_MIPMAP_LINEAR},Ft={[u1]:n.NEVER,[rp]:n.ALWAYS,[d1]:n.LESS,[ip]:n.LEQUAL,[f1]:n.EQUAL,[sp]:n.GEQUAL,[p1]:n.GREATER,[m1]:n.NOTEQUAL};function $t(C,S){let $=S.magFilter,lt=S.minFilter;if(S.type===Jn&&S.format!==ns&&S.format!==ds&&t.has("OES_texture_float_linear")===!1&&(($!==Ye||lt!==Ye&&lt!==Oh)&&bi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),$=Ye,lt=lt!==Ye&&lt!==Gn&&S.mipmaps.length>0?Oh:Ye),n.texParameteri(C,n.TEXTURE_WRAP_S,gt[S.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,gt[S.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,gt[S.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,_e[$]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,_e[lt]),S.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Ft[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ye||S.minFilter!==Kf&&S.minFilter!==zr||S.type===Jn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let P=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,P.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function ie(C,S){let $=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",U),I(S));let lt=S.source,P=f.get(lt);P===void 0&&(P={},f.set(lt,P));let F=K(S);if(F!==C.__cacheKey){P[F]===void 0&&(P[F]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,$=!0),P[F].usedTimes++;let q=P[C.__cacheKey];q!==void 0&&(P[C.__cacheKey].usedTimes--,q.usedTimes===0&&V(S)),C.__cacheKey=F,C.__webglTexture=P[F].texture}return $}function ot(C,S,$){return Math.floor(Math.floor(C/$)/S)}function _t(C,S,$,lt){let F=C.updateRanges;if(F.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,$,lt,S.data);else{F.sort((st,R)=>st.start-R.start);let q=0;for(let st=1;st<F.length;st++){let R=F[q],W=F[st],rt=R.start+R.count,at=ot(W.start,S.width,4),dt=ot(R.start,S.width,4);W.start<=rt+1&&at===dt&&ot(W.start+W.count-1,S.width,4)===at?R.count=Math.max(R.count,W.start+W.count-R.start):(++q,F[q]=W)}F.length=q+1;let z=e.getParameter(n.UNPACK_ROW_LENGTH),N=e.getParameter(n.UNPACK_SKIP_PIXELS),et=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let st=0,R=F.length;st<R;st++){let W=F[st],rt=Math.floor(W.start/4),at=Math.ceil(W.count/4),dt=rt%S.width,vt=Math.floor(rt/S.width),Vt=at,it=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(n.UNPACK_SKIP_ROWS,vt),e.texSubImage2D(n.TEXTURE_2D,0,dt,vt,Vt,it,$,lt,S.data)}C.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,z),e.pixelStorei(n.UNPACK_SKIP_PIXELS,N),e.pixelStorei(n.UNPACK_SKIP_ROWS,et)}}function ft(C,S,$){let lt=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(lt=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(lt=n.TEXTURE_3D);let P=ie(C,S),F=S.source;e.bindTexture(lt,C.__webglTexture,n.TEXTURE0+$);let q=i.get(F);if(F.version!==q.__version||P===!0){if(e.activeTexture(n.TEXTURE0+$),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let it=ye.getPrimaries(ye.workingColorSpace),re=S.colorSpace===Ns?null:ye.getPrimaries(S.colorSpace),kt=S.colorSpace===Ns||it===re?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt)}e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let N=y(S.image,!1,s.maxTextureSize);N=Ht(S,N);let et=r.convert(S.format,S.colorSpace),st=r.convert(S.type),R=T(S.internalFormat,et,st,S.normalized,S.colorSpace,S.isVideoTexture);$t(lt,S);let W,rt=S.mipmaps,at=S.isVideoTexture!==!0,dt=q.__version===void 0||P===!0,vt=F.dataReady,Vt=M(S,N);if(S.isDepthTexture)R=m(S.format===ds,S.type),dt&&(at?e.texStorage2D(n.TEXTURE_2D,1,R,N.width,N.height):e.texImage2D(n.TEXTURE_2D,0,R,N.width,N.height,0,et,st,null));else if(S.isDataTexture)if(rt.length>0){at&&dt&&e.texStorage2D(n.TEXTURE_2D,Vt,R,rt[0].width,rt[0].height);for(let it=0,re=rt.length;it<re;it++)W=rt[it],at?vt&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,W.width,W.height,et,st,W.data):e.texImage2D(n.TEXTURE_2D,it,R,W.width,W.height,0,et,st,W.data);S.generateMipmaps=!1}else at?(dt&&e.texStorage2D(n.TEXTURE_2D,Vt,R,N.width,N.height),vt&&_t(S,N,et,st)):e.texImage2D(n.TEXTURE_2D,0,R,N.width,N.height,0,et,st,N.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){at&&dt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Vt,R,rt[0].width,rt[0].height,N.depth);for(let it=0,re=rt.length;it<re;it++)if(W=rt[it],S.format!==Mi)if(et!==null)if(at){if(vt)if(S.layerUpdates.size>0){let kt=dp(W.width,W.height,S.format,S.type);for(let wt of S.layerUpdates){let le=W.data.subarray(wt*kt/W.data.BYTES_PER_ELEMENT,(wt+1)*kt/W.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,wt,W.width,W.height,1,et,le)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,0,W.width,W.height,N.depth,et,W.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,it,R,W.width,W.height,N.depth,0,W.data,0,0);else Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?vt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,0,W.width,W.height,N.depth,et,st,W.data):e.texImage3D(n.TEXTURE_2D_ARRAY,it,R,W.width,W.height,N.depth,0,et,st,W.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{at&&dt&&e.texStorage2D(n.TEXTURE_2D,Vt,R,rt[0].width,rt[0].height);for(let it=0,re=rt.length;it<re;it++)W=rt[it],S.format!==Mi?et!==null?at?vt&&e.compressedTexSubImage2D(n.TEXTURE_2D,it,0,0,W.width,W.height,et,W.data):e.compressedTexImage2D(n.TEXTURE_2D,it,R,W.width,W.height,0,W.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?vt&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,W.width,W.height,et,st,W.data):e.texImage2D(n.TEXTURE_2D,it,R,W.width,W.height,0,et,st,W.data)}else if(S.isDataArrayTexture)if(at){if(dt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Vt,R,N.width,N.height,N.depth),vt)if(S.layerUpdates.size>0){let it=dp(N.width,N.height,S.format,S.type);for(let re of S.layerUpdates){let kt=N.data.subarray(re*it/N.data.BYTES_PER_ELEMENT,(re+1)*it/N.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,re,N.width,N.height,1,et,st,kt)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,N.width,N.height,N.depth,et,st,N.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,R,N.width,N.height,N.depth,0,et,st,N.data);else if(S.isData3DTexture)at?(dt&&e.texStorage3D(n.TEXTURE_3D,Vt,R,N.width,N.height,N.depth),vt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,N.width,N.height,N.depth,et,st,N.data)):e.texImage3D(n.TEXTURE_3D,0,R,N.width,N.height,N.depth,0,et,st,N.data);else if(S.isFramebufferTexture){if(dt)if(at)e.texStorage2D(n.TEXTURE_2D,Vt,R,N.width,N.height);else{let it=N.width,re=N.height;for(let kt=0;kt<Vt;kt++)e.texImage2D(n.TEXTURE_2D,kt,R,it,re,0,et,st,null),it>>=1,re>>=1}}else if(S.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let it=n.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),N.hasAttribute("drawable")||N.setAttribute("drawable",""),N.parentNode!==it){it.appendChild(N),u.add(S),it.onpaint=le=>{let an=le.changedElements;for(let Ui of u)an.includes(Ui.image)&&(Ui.needsUpdate=!0)},it.requestPaint();return}let re;try{re=it.getElementImageDefaultSize(N)}catch(le){if(le.name!=="InvalidStateError")throw le;it.requestPaint();return}let kt=Math.ceil(re.width),wt=Math.ceil(re.height);if(kt===0||wt===0)return;(dt||C.__width!==kt||C.__height!==wt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,kt,wt,0,n.RGBA,n.UNSIGNED_BYTE,null),C.__width=kt,C.__height=wt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,N,{width:kt,height:wt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(rt.length>0){if(at&&dt){let it=Jt(rt[0]);e.texStorage2D(n.TEXTURE_2D,Vt,R,it.width,it.height)}for(let it=0,re=rt.length;it<re;it++)W=rt[it],at?vt&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,et,st,W):e.texImage2D(n.TEXTURE_2D,it,R,et,st,W);S.generateMipmaps=!1}else if(at){if(dt){let it=Jt(N);e.texStorage2D(n.TEXTURE_2D,Vt,R,it.width,it.height)}vt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,et,st,N)}else e.texImage2D(n.TEXTURE_2D,0,R,et,st,N);b(S)&&S.mipmapsAutoUpdate===!0&&v(lt),q.__version=F.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function Rt(C,S,$){if(S.image.length!==6)return;let lt=ie(C,S),P=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+$);let F=i.get(P);if(P.version!==F.__version||lt===!0){e.activeTexture(n.TEXTURE0+$);let q=ye.getPrimaries(ye.workingColorSpace),z=S.colorSpace===Ns?null:ye.getPrimaries(S.colorSpace),N=S.colorSpace===Ns||q===z?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,N);let et=S.isCompressedTexture||S.image[0].isCompressedTexture,st=S.image[0]&&S.image[0].isDataTexture,R=[];for(let wt=0;wt<6;wt++)!et&&!st?R[wt]=y(S.image[wt],!0,s.maxCubemapSize):R[wt]=st?S.image[wt].image:S.image[wt],R[wt]=Ht(S,R[wt]);let W=R[0],rt=r.convert(S.format,S.colorSpace),at=r.convert(S.type),dt=T(S.internalFormat,rt,at,S.normalized,S.colorSpace),vt=S.isVideoTexture!==!0,Vt=F.__version===void 0||lt===!0,it=P.dataReady,re=M(S,W);$t(n.TEXTURE_CUBE_MAP,S);let kt;if(S.isDepthTexture){if(dt=m(S.format===ds,S.type),Vt)if(vt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,dt,W.width,W.height);else for(let wt=0;wt<6;wt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,dt,W.width,W.height,0,rt,at,null)}else if(et){vt&&Vt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,re,dt,W.width,W.height);for(let wt=0;wt<6;wt++){kt=R[wt].mipmaps;for(let le=0;le<kt.length;le++){let an=kt[le];S.format!==Mi?rt!==null?vt?it&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,le,0,0,an.width,an.height,rt,an.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,le,dt,an.width,an.height,0,an.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):vt?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,le,0,0,an.width,an.height,rt,at,an.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,le,dt,an.width,an.height,0,rt,at,an.data)}}}else{if(kt=S.mipmaps,vt&&Vt){kt.length>0&&re++;let wt=Jt(R[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,re,dt,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(st){vt?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,R[wt].width,R[wt].height,rt,at,R[wt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,dt,R[wt].width,R[wt].height,0,rt,at,R[wt].data);for(let le=0;le<kt.length;le++){let Ui=kt[le].image[wt].image;vt?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,le+1,0,0,Ui.width,Ui.height,rt,at,Ui.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,le+1,dt,Ui.width,Ui.height,0,rt,at,Ui.data)}}else{vt?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,rt,at,R[wt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,dt,rt,at,R[wt]);for(let le=0;le<kt.length;le++){let an=kt[le];vt?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,le+1,0,0,rt,at,an.image[wt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,le+1,dt,rt,at,an.image[wt])}}}b(S)&&S.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),F.__version=P.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function xt(C,S,$,lt,P,F){let q=r.convert($.format,$.colorSpace),z=r.convert($.type),N=T($.internalFormat,q,z,$.normalized,$.colorSpace),et=i.get(S),st=i.get($);if(st.__renderTarget=S,!et.__hasExternalTextures){let R=Math.max(1,S.width>>F),W=Math.max(1,S.height>>F);P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?e.texImage3D(P,F,N,R,W,S.depth,0,q,z,null):e.texImage2D(P,F,N,R,W,0,q,z,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),mt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,lt,P,st.__webglTexture,0,Ae(S)):(P===n.TEXTURE_2D||P>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&P<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,lt,P,st.__webglTexture,F),e.bindFramebuffer(n.FRAMEBUFFER,null)}function jt(C,S,$){if(n.bindRenderbuffer(n.RENDERBUFFER,C),S.depthBuffer){let lt=S.depthTexture,P=lt&&lt.isDepthTexture?lt.type:null,F=m(S.stencilBuffer,P),q=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;mt(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ae(S),F,S.width,S.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ae(S),F,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,F,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,q,n.RENDERBUFFER,C)}else{let lt=S.textures;for(let P=0;P<lt.length;P++){let F=lt[P],q=r.convert(F.format,F.colorSpace),z=r.convert(F.type),N=T(F.internalFormat,q,z,F.normalized,F.colorSpace);mt(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ae(S),N,S.width,S.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ae(S),N,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,N,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Nt(C,S,$){let lt=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let P=i.get(S.depthTexture);P.__renderTarget=S;let F=lt?S.depthTexture.image[0]:S.depthTexture.image;(!P.__webglTexture||F.width!==S.width||F.height!==S.height)&&(F.width=S.width,F.height=S.height,S.depthTexture.needsUpdate=!0),lt?ct(S.depthTexture,0):ut(S.depthTexture,0);let q=P.__webglTexture,z=Ae(S),N=lt?n.TEXTURE_CUBE_MAP_POSITIVE_X+$:n.TEXTURE_2D,et=S.depthTexture.format===ds?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===ns)mt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,et,N,q,0,z):n.framebufferTexture2D(n.FRAMEBUFFER,et,N,q,0);else if(S.depthTexture.format===ds)mt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,et,N,q,0,z):n.framebufferTexture2D(n.FRAMEBUFFER,et,N,q,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ae(C){let S=i.get(C),$=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let lt=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),lt){let P=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,lt.removeEventListener("dispose",P)};lt.addEventListener("dispose",P),S.__depthDisposeCallback=P}S.__boundDepthTexture=lt}if(C.depthTexture&&!S.__autoAllocateDepthBuffer)if($)for(let lt=0;lt<6;lt++)Nt(S.__webglFramebuffer[lt],C,lt);else C.texture.mipmaps.length>0?Nt(S.__webglFramebuffer[0],C,0):Nt(S.__webglFramebuffer,C,0);else if($){S.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[lt]),S.__webglDepthbuffer[lt]===void 0)S.__webglDepthbuffer[lt]=n.createRenderbuffer(),jt(S.__webglDepthbuffer[lt],C,!1);else{let P=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,F=S.__webglDepthbuffer[lt];n.bindRenderbuffer(n.RENDERBUFFER,F),n.framebufferRenderbuffer(n.FRAMEBUFFER,P,n.RENDERBUFFER,F)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),jt(S.__webglDepthbuffer,C,!1);else{let P=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,F=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,F),n.framebufferRenderbuffer(n.FRAMEBUFFER,P,n.RENDERBUFFER,F)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function oe(C,S,$){let lt=i.get(C);S!==void 0&&xt(lt.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),$!==void 0&&ae(C)}function ge(C){let S=C.texture,$=i.get(C),lt=i.get(S);C.addEventListener("dispose",O),I(C);let P=C.textures,F=C.isWebGLCubeRenderTarget===!0,q=P.length>1;if(q||(lt.__webglTexture===void 0&&(lt.__webglTexture=n.createTexture()),lt.__version=S.version,a.memory.textures++),F){$.__webglFramebuffer=[];for(let z=0;z<6;z++)if(S.mipmaps.length>0){$.__webglFramebuffer[z]=[];for(let N=0;N<S.mipmaps.length;N++)$.__webglFramebuffer[z][N]=n.createFramebuffer()}else $.__webglFramebuffer[z]=n.createFramebuffer()}else{if(S.mipmaps.length>0){$.__webglFramebuffer=[];for(let z=0;z<S.mipmaps.length;z++)$.__webglFramebuffer[z]=n.createFramebuffer()}else $.__webglFramebuffer=n.createFramebuffer();if(q)for(let z=0,N=P.length;z<N;z++){let et=i.get(P[z]);et.__webglTexture===void 0&&(et.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&mt(C)===!1){$.__webglMultisampledFramebuffer=n.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let z=0;z<P.length;z++){let N=P[z];$.__webglColorRenderbuffer[z]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,$.__webglColorRenderbuffer[z]);let et=r.convert(N.format,N.colorSpace),st=r.convert(N.type),R=T(N.internalFormat,et,st,N.normalized,N.colorSpace,C.isXRRenderTarget===!0),W=Ae(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,W,R,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+z,n.RENDERBUFFER,$.__webglColorRenderbuffer[z])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&($.__webglDepthRenderbuffer=n.createRenderbuffer(),jt($.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(F){e.bindTexture(n.TEXTURE_CUBE_MAP,lt.__webglTexture),$t(n.TEXTURE_CUBE_MAP,S);for(let z=0;z<6;z++)if(S.mipmaps.length>0)for(let N=0;N<S.mipmaps.length;N++)xt($.__webglFramebuffer[z][N],C,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+z,N);else xt($.__webglFramebuffer[z],C,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+z,0);b(S)?v(n.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(q){for(let z=0,N=P.length;z<N;z++){let et=P[z],st=i.get(et),R=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(R=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(R,st.__webglTexture),$t(R,et),xt($.__webglFramebuffer,C,et,n.COLOR_ATTACHMENT0+z,R,0),b(et)&&v(R)}e.unbindTexture()}else{let z=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(z=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(z,lt.__webglTexture),$t(z,S),S.mipmaps.length>0)for(let N=0;N<S.mipmaps.length;N++)xt($.__webglFramebuffer[N],C,S,n.COLOR_ATTACHMENT0,z,N);else xt($.__webglFramebuffer,C,S,n.COLOR_ATTACHMENT0,z,0);b(S)?v(z):S.mipmaps.length>0&&n.texParameteri(z,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&ae(C)}function k(C){let S=C.textures;for(let $=0,lt=S.length;$<lt;$++){let P=S[$];if(b(P)&&P.mipmapsAutoUpdate===!0){let F=A(C),q=i.get(P).__webglTexture;e.bindTexture(F,q),v(F),e.unbindTexture()}}}let De=[];function se(C){if(C.samples>0){if(mt(C)===!1){let S=C.textures,$=C.width,lt=C.height,P=n.COLOR_BUFFER_BIT,F=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,q=i.get(C),z=S.length>1;if(z)for(let et=0;et<S.length;et++)e.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+et,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,q.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+et,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,q.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,q.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,q.__webglFramebuffer);for(let et=0;et<S.length;et++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(P|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(P|=n.STENCIL_BUFFER_BIT)),z){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,q.__webglColorRenderbuffer[et]);let st=i.get(S[et]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,st,0)}n.blitFramebuffer(0,0,$,lt,0,0,$,lt,P,n.NEAREST),l===!0&&(De.length=0,De.push(n.COLOR_ATTACHMENT0+et),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&De.push(F),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,De))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),z)for(let et=0;et<S.length;et++){e.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+et,n.RENDERBUFFER,q.__webglColorRenderbuffer[et]);let st=i.get(S[et]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,q.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+et,n.TEXTURE_2D,st,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,q.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let S=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Ae(C){return Math.min(s.maxSamples,C.samples)}function mt(C){let S=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Fe(C){let S=a.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function Ht(C,S){let $=C.colorSpace,lt=C.format,P=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||$!==Xo&&$!==Ns&&(ye.getTransfer($)===Ce?(lt!==Mi||P!==Kn)&&Yt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qt("WebGLTextures: Unsupported texture color space:",$)),S}function Jt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Ct,this.resetTextureUnits=nt,this.getTextureUnits=pt,this.setTextureUnits=yt,this.setTexture2D=ut,this.setTexture2DArray=St,this.setTexture3D=Et,this.setTextureCube=ct,this.rebindTextures=oe,this.setupRenderTarget=ge,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=mt,this.dispose=Y}function Hw(n,t){function e(i,s=Ns){let r,a=ye.getTransfer(s);if(i===Kn)return n.UNSIGNED_BYTE;if(i===Bh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===zh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Qf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===tp)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Jf)return n.BYTE;if(i===jf)return n.SHORT;if(i===Va)return n.UNSIGNED_SHORT;if(i===kh)return n.INT;if(i===Wi)return n.UNSIGNED_INT;if(i===Jn)return n.FLOAT;if(i===Xi)return n.HALF_FLOAT;if(i===ep)return n.ALPHA;if(i===np)return n.RGB;if(i===Mi)return n.RGBA;if(i===ns)return n.DEPTH_COMPONENT;if(i===ds)return n.DEPTH_STENCIL;if(i===Gh)return n.RED;if(i===Vh)return n.RED_INTEGER;if(i===sr)return n.RG;if(i===Hh)return n.RG_INTEGER;if(i===Wh)return n.RGBA_INTEGER;if(i===Il||i===Pl||i===Ll||i===Dl)if(a===Ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Il)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Pl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ll)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Dl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Il)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Pl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ll)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Dl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Xh||i===$h||i===qh||i===Yh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Xh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===$h)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===qh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Yh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Zh||i===Kh||i===Jh||i===jh||i===Qh||i===Nl||i===tu)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Zh||i===Kh)return a===Ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Jh)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===jh)return r.COMPRESSED_R11_EAC;if(i===Qh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Nl)return r.COMPRESSED_RG11_EAC;if(i===tu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===eu||i===nu||i===iu||i===su||i===ru||i===au||i===ou||i===lu||i===cu||i===hu||i===uu||i===du||i===fu||i===pu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===eu)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===nu)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===iu)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===su)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ru)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===au)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ou)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===lu)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===cu)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===hu)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===uu)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===du)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===fu)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===pu)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===mu||i===gu||i===_u)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===mu)return a===Ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===gu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===_u)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===xu||i===yu||i===Ul||i===vu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===xu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===yu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ul)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===vu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Gr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Ww=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xw=`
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

}`,Ep=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ol(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ls({vertexShader:Ww,fragmentShader:Xw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ne(new Nr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rp=class extends is{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",_=new Ep,g={},y=e.getContextAttributes(),b=null,v=null,A=[],T=[],m=new ht,M=null,I=null,E=new Nn;E.viewport=new we;let U=new Nn;U.viewport=new we;let O=[E,U],L=new Nh,H=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ut=A[K];return ut===void 0&&(ut=new Ra,A[K]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(K){let ut=A[K];return ut===void 0&&(ut=new Ra,A[K]=ut),ut.getGripSpace()},this.getHand=function(K){let ut=A[K];return ut===void 0&&(ut=new Ra,A[K]=ut),ut.getHandSpace()};function D(K){let ut=T.indexOf(K.inputSource);if(ut===-1)return;let St=A[ut];St!==void 0&&(St.update(K.inputSource,K.frame,c||a),St.dispatchEvent({type:K.type,data:K.inputSource}))}function V(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",Q);for(let K=0;K<A.length;K++){let ut=T[K];ut!==null&&(T[K]=null,A[K].disconnect(ut))}H=null,Y=null,_.reset();for(let K in g)delete g[K];if(t.setRenderTarget(b),f=null,d=null,u=null,s=null,v=null,Ct.stop(),i.isPresenting=!1,t.setPixelRatio(M),t.setSize(m.width,m.height,!1),I!==null){let K=I.camera;K.fov=I.fov,K.zoom=I.zoom,K.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&Yt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&Yt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",V),s.addEventListener("inputsourceschange",Q),y.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(m),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Et=null,ct=null;y.depth&&(ct=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=y.stencil?ds:ns,Et=y.stencil?Gr:Wi);let gt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(gt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new ai(d.textureWidth,d.textureHeight,{format:Mi,type:Kn,depthTexture:new Is(d.textureWidth,d.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let St={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,St),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new ai(f.framebufferWidth,f.framebufferHeight,{format:Mi,type:Kn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ct.setContext(s),Ct.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Q(K){for(let ut=0;ut<K.removed.length;ut++){let St=K.removed[ut],Et=T.indexOf(St);Et>=0&&(T[Et]=null,A[Et].disconnect(St))}for(let ut=0;ut<K.added.length;ut++){let St=K.added[ut],Et=T.indexOf(St);if(Et===-1){for(let gt=0;gt<A.length;gt++)if(gt>=T.length){T.push(St),Et=gt;break}else if(T[gt]===null){T[gt]=St,Et=gt;break}if(Et===-1)break}let ct=A[Et];ct&&ct.connect(St)}}function X(K,ut){ut===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ut.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let ut=K.near,St=K.far;_.texture!==null&&(_.depthNear>0&&(ut=_.depthNear),_.depthFar>0&&(St=_.depthFar)),L.near=U.near=E.near=ut,L.far=U.far=E.far=St,(H!==L.near||Y!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),H=L.near,Y=L.far),L.layers.mask=K.layers.mask|6,E.layers.mask=L.layers.mask&-5,U.layers.mask=L.layers.mask&-3;let Et=K.parent,ct=L.cameras;X(L,Et);for(let gt=0;gt<ct.length;gt++)X(ct[gt],Et);L.projectionMatrix.copy(E.projectionMatrix),L.projectionMatrixInverse.copy(E.projectionMatrixInverse),I===null&&K.isPerspectiveCamera&&(I={camera:K,fov:K.fov,zoom:K.zoom}),nt(K,L,Et)};function nt(K,ut,St){St===null?K.matrix.copy(ut.matrixWorld):(K.matrix.copy(St.matrixWorld),K.matrix.invert(),K.matrix.multiply(ut.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ut.projectionMatrix),K.projectionMatrixInverse.copy(ut.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=ch*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(L)},this.getCameraTexture=function(K){return g[K]};let pt=null;function yt(K,ut){if(h=ut.getViewerPose(c||a),p=ut,h!==null){let St=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let Et=!1;St.length!==L.cameras.length&&(L.cameras.length=0,Et=!0);for(let Ft=0;Ft<St.length;Ft++){let $t=St[Ft],ie=null;if(f!==null)ie=f.getViewport($t);else{let _t=u.getViewSubImage(d,$t);ie=_t.viewport,Ft===0&&(t.setRenderTargetTextures(v,_t.colorTexture,_t.depthStencilTexture),t.setRenderTarget(v))}let ot=O[Ft];ot===void 0&&(ot=new Nn,ot.layers.enable(Ft),ot.viewport=new we,O[Ft]=ot),ot.matrix.fromArray($t.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray($t.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(ie.x,ie.y,ie.width,ie.height),Ft===0&&(L.matrix.copy(ot.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Et===!0&&L.cameras.push(ot)}let ct=s.enabledFeatures;if(ct&&ct.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let Ft=u.getDepthInformation(St[0]);Ft&&Ft.isValid&&Ft.texture&&_.init(Ft,s.renderState)}if(ct&&ct.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let Ft=0;Ft<St.length;Ft++){let $t=St[Ft].camera;if($t){let ie=g[$t];ie||(ie=new ol,g[$t]=ie);let ot=u.getCameraImage($t);ie.sourceTexture=ot}}}}for(let St=0;St<A.length;St++){let Et=T[St],ct=A[St];Et!==null&&ct!==void 0&&ct.update(Et,ut,c||a)}pt&&pt(K,ut),ut.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ut}),p=null}let Ct=new j1;Ct.setAnimationLoop(yt),this.setAnimationLoop=function(K){pt=K},this.dispose=function(){}}},$w=new pe,l_=new ee;l_.set(-1,0,0,0,1,0,0,0,1);function qw(n,t){function e(_,g){_.matrixAutoUpdate===!0&&_.updateMatrix(),g.value.copy(_.matrix)}function i(_,g){g.color.getRGB(_.fogColor.value,cp(n)),g.isFog?(_.fogNear.value=g.near,_.fogFar.value=g.far):g.isFogExp2&&(_.fogDensity.value=g.density)}function s(_,g,y,b,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(_,g):g.isMeshLambertMaterial?(r(_,g),g.envMap&&(_.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(_,g),u(_,g)):g.isMeshPhongMaterial?(r(_,g),h(_,g),g.envMap&&(_.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(_,g),d(_,g),g.isMeshPhysicalMaterial&&f(_,g,v)):g.isMeshMatcapMaterial?(r(_,g),p(_,g)):g.isMeshDepthMaterial?r(_,g):g.isMeshDistanceMaterial?(r(_,g),x(_,g)):g.isMeshNormalMaterial?r(_,g):g.isLineBasicMaterial?(a(_,g),g.isLineDashedMaterial&&o(_,g)):g.isPointsMaterial?l(_,g,y,b):g.isSpriteMaterial?c(_,g):g.isShadowMaterial?(_.color.value.copy(g.color),_.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(_,g){_.opacity.value=g.opacity,g.color&&_.diffuse.value.copy(g.color),g.emissive&&_.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(_.map.value=g.map,e(g.map,_.mapTransform)),g.alphaMap&&(_.alphaMap.value=g.alphaMap,e(g.alphaMap,_.alphaMapTransform)),g.bumpMap&&(_.bumpMap.value=g.bumpMap,e(g.bumpMap,_.bumpMapTransform),_.bumpScale.value=g.bumpScale,g.side===mn&&(_.bumpScale.value*=-1)),g.normalMap&&(_.normalMap.value=g.normalMap,e(g.normalMap,_.normalMapTransform),_.normalScale.value.copy(g.normalScale),g.side===mn&&_.normalScale.value.negate()),g.displacementMap&&(_.displacementMap.value=g.displacementMap,e(g.displacementMap,_.displacementMapTransform),_.displacementScale.value=g.displacementScale,_.displacementBias.value=g.displacementBias),g.emissiveMap&&(_.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,_.emissiveMapTransform)),g.specularMap&&(_.specularMap.value=g.specularMap,e(g.specularMap,_.specularMapTransform)),g.alphaTest>0&&(_.alphaTest.value=g.alphaTest);let y=t.get(g),b=y.envMap,v=y.envMapRotation;b&&(_.envMap.value=b,_.envMapRotation.value.setFromMatrix4($w.makeRotationFromEuler(v)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(l_),_.reflectivity.value=g.reflectivity,_.ior.value=g.ior,_.refractionRatio.value=g.refractionRatio),g.lightMap&&(_.lightMap.value=g.lightMap,_.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,_.lightMapTransform)),g.aoMap&&(_.aoMap.value=g.aoMap,_.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,_.aoMapTransform))}function a(_,g){_.diffuse.value.copy(g.color),_.opacity.value=g.opacity,g.map&&(_.map.value=g.map,e(g.map,_.mapTransform))}function o(_,g){_.dashSize.value=g.dashSize,_.totalSize.value=g.dashSize+g.gapSize,_.scale.value=g.scale}function l(_,g,y,b){_.diffuse.value.copy(g.color),_.opacity.value=g.opacity,_.size.value=g.size*y,_.scale.value=b*.5,g.map&&(_.map.value=g.map,e(g.map,_.uvTransform)),g.alphaMap&&(_.alphaMap.value=g.alphaMap,e(g.alphaMap,_.alphaMapTransform)),g.alphaTest>0&&(_.alphaTest.value=g.alphaTest)}function c(_,g){_.diffuse.value.copy(g.color),_.opacity.value=g.opacity,_.rotation.value=g.rotation,g.map&&(_.map.value=g.map,e(g.map,_.mapTransform)),g.alphaMap&&(_.alphaMap.value=g.alphaMap,e(g.alphaMap,_.alphaMapTransform)),g.alphaTest>0&&(_.alphaTest.value=g.alphaTest)}function h(_,g){_.specular.value.copy(g.specular),_.shininess.value=Math.max(g.shininess,1e-4)}function u(_,g){g.gradientMap&&(_.gradientMap.value=g.gradientMap)}function d(_,g){_.metalness.value=g.metalness,g.metalnessMap&&(_.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,_.metalnessMapTransform)),_.roughness.value=g.roughness,g.roughnessMap&&(_.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,_.roughnessMapTransform)),g.envMap&&(_.envMapIntensity.value=g.envMapIntensity)}function f(_,g,y){_.ior.value=g.ior,g.diffuseRoughness>0&&(_.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),g.sheen>0&&(_.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),_.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(_.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,_.sheenColorMapTransform)),g.sheenRoughnessMap&&(_.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,_.sheenRoughnessMapTransform))),g.clearcoat>0&&(_.clearcoat.value=g.clearcoat,_.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(_.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,_.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(_.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===mn&&_.clearcoatNormalScale.value.negate())),g.dispersion>0&&(_.dispersion.value=g.dispersion),g.retroreflectivity>0&&(_.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(_.iridescence.value=g.iridescence,_.iridescenceIOR.value=g.iridescenceIOR,_.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(_.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,_.iridescenceMapTransform)),g.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),g.transmission>0&&(_.transmission.value=g.transmission,_.transmissionSamplerMap.value=y.texture,_.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(_.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,_.transmissionMapTransform)),_.thickness.value=g.thickness,g.thicknessMap&&(_.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=g.attenuationDistance,_.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(_.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(_.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=g.specularIntensity,_.specularColor.value.copy(g.specularColor),g.specularColorMap&&(_.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,_.specularColorMapTransform)),g.specularIntensityMap&&(_.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,_.specularIntensityMapTransform))}function p(_,g){g.matcap&&(_.matcap.value=g.matcap)}function x(_,g){let y=t.get(g).light;_.referencePosition.value.setFromMatrixPosition(y.matrixWorld),_.nearDistance.value=y.shadow.camera.near,_.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Yw(n,t,e,i){let s={},r={};function a(y,b){let v=b.program;i.uniformBlockBinding(y,v,s[y.id])}function o(y,b){let v=s[y.id];v===void 0&&(p(y),v=l(y),s[y.id]=v,y.addEventListener("dispose",_));let A=b.program;i.updateUBOMapping(y,A);let T=t.render.frame;r[y.id]!==T&&(c(y),r[y.id]=T)}function l(y){let b=n.createBuffer(),v=y.__size,A=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,v,A),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function c(y){let b=s[y.id],v=y.uniforms,A=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let T=0,m=v.length;T<m;T++){let M=v[T];if(Array.isArray(M))for(let I=0,E=M.length;I<E;I++)h(M[I],T,I,A);else h(M,T,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,b,v,A){if(d(y,b,v,A)===!0){let T=y.__offset,m=y.value;if(Array.isArray(m)){let M=0;for(let I=0;I<m.length;I++){let E=m[I],U=x(E,!0);u(E,y.__data,M),M+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else u(m,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,y.__data)}}function u(y,b,v){typeof y=="number"||typeof y=="boolean"?b[v]=y:y.isMatrix3?(b[v]=y.elements[0],b[v+1]=y.elements[1],b[v+2]=y.elements[2],b[v+3]=0,b[v+4]=y.elements[3],b[v+5]=y.elements[4],b[v+6]=y.elements[5],b[v+7]=0,b[v+8]=y.elements[6],b[v+9]=y.elements[7],b[v+10]=y.elements[8],b[v+11]=0):ArrayBuffer.isView(y)?b.set(y.subarray(0,b.length-v),v):y.toArray(b,v)}function d(y,b,v,A){let T=y.value,m=b+"_"+v;if(Array.isArray(T)){A[m]===void 0&&(A[m]=[]);let M=A[m],I=!1;for(let E=0;E<T.length;E++)f(T[E],M,E)===!0&&(I=!0);return I}return f(T,A,m)}function f(y,b,v){if(b[v]===void 0)return typeof y=="number"||typeof y=="boolean"?b[v]=y:ArrayBuffer.isView(y)?b[v]=y.slice():b[v]=y.clone(),!0;{let A=b[v];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return b[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function p(y){let b=y.uniforms,v=0,A=16;for(let m=0,M=b.length;m<M;m++){let I=Array.isArray(b[m])?b[m]:[b[m]];for(let E=0,U=I.length;E<U;E++){let O=I[E],L=Array.isArray(O.value)?O.value:[O.value],H=Array.isArray(b[m])||Array.isArray(O.value),Y=v;for(let V=0,Q=L.length;V<Q;V++){let X=L[V],nt=x(X,H),pt=v%A,yt=pt%nt.boundary,Ct=pt+yt;v+=yt,Ct!==0&&A-Ct<nt.storage&&(v+=A-Ct),V===0&&(Y=v),v+=nt.storage}let D=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new D((v-Y)/Float32Array.BYTES_PER_ELEMENT),O.__offset=Y}}let T=v%A;return T>0&&(v+=A-T),y.__size=v,y.__cache={},this}function x(y,b){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?Yt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):Yt("WebGLRenderer: Unsupported uniform value type.",y),b===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function _(y){let b=y.target;b.removeEventListener("dispose",_),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function g(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:g}}var Zw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),fs=null;function Kw(){return fs===null&&(fs=new Da(Zw,16,16,sr,Xi),fs.name="DFG_LUT",fs.minFilter=Gn,fs.magFilter=Gn,fs.wrapS=ts,fs.wrapT=ts,fs.generateMipmaps=!1,fs.needsUpdate=!0),fs}var Eu=class{constructor(t={}){let{canvas:e=g1(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Kn}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=f,_=new Set([Wh,Hh,Vh]),g=new Set([Kn,Wi,Va,Gr,Bh,zh]),y=new Uint32Array(4),b=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,T=null,m=[],M=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=us,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,U=!1,O=null,L=null,H=null,Y=null;this._outputColorSpace=Sn;let D=0,V=0,Q=null,X=-1,nt=null,pt=new we,yt=new we,Ct=null,K=new te(0),ut=0,St=e.width,Et=e.height,ct=1,gt=null,_e=null,Ft=new we(0,0,St,Et),$t=new we(0,0,St,Et),ie=!1,ot=new Qs,_t=new ph,ft=!1,Rt=!1,xt=new pe,jt=new G,Nt=new we,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},oe=!1;function ge(){return Q===null?ct:1}let k=i;function De(w,B){return e.getContext(w,B)}let se,Ae,mt,Fe,Ht,Jt,C,S,$,lt,P,F,q,z,N,et,st,R,W,rt,at,dt,vt;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",re,!1),e.addEventListener("webglcontextrestored",kt,!1),e.addEventListener("webglcontextcreationerror",wt,!1),k===null){let B="webgl2";if(k=De(B,w),k===null)throw De(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(w){throw e.removeEventListener("webglcontextlost",re,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),qt("WebGLRenderer: "+w.message),w}function Vt(){se=new o3(k),se.init(),at=new Hw(k,se),Ae=new KS(k,se,t,at),mt=new Gw(k,se),Ae.reversedDepthBuffer&&d&&mt.buffers.depth.setReversed(!0),L=k.createFramebuffer(),H=k.createFramebuffer(),Y=k.createFramebuffer(),Fe=new h3(k),Ht=new Ew,Jt=new Vw(k,se,mt,Ht,Ae,at,Fe),C=new a3(E),S=new c2(k),dt=new YS(k,S),$=new l3(k,S,Fe,dt),lt=new d3(k,$,S,dt,Fe),R=new u3(k,Ae,Jt),N=new JS(Ht),P=new Aw(E,C,se,Ae,dt,N),F=new qw(E,Ht),q=new Cw,z=new Uw(se),st=new qS(E,C,mt,lt,p,l),et=new zw(E,lt,Ae),vt=new Yw(k,Fe,Ae,mt),W=new ZS(k,se,Fe),rt=new c3(k,se,Fe),Fe.programs=P.programs,E.capabilities=Ae,E.extensions=se,E.properties=Ht,E.renderLists=q,E.shadowMap=et,E.state=mt,E.info=Fe}x!==Kn&&(I=new p3(x,e.width,e.height,o,s,r));let it=new Rp(E,k);this.xr=it,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let w=se.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=se.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ct},this.setPixelRatio=function(w){w===void 0||w===ct||(ct=w,this.setSize(St,Et,!1))},this.getSize=function(w){return w.set(St,Et)},this.setSize=function(w,B,j=!0){if(it.isPresenting){Yt("WebGLRenderer: Can't change size while VR device is presenting.");return}St=w,Et=B,e.width=Math.floor(w*ct),e.height=Math.floor(B*ct),j===!0&&(e.style.width=w+"px",e.style.height=B+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(St*ct,Et*ct).floor()},this.setDrawingBufferSize=function(w,B,j){St=w,Et=B,ct=j,e.width=Math.floor(w*j),e.height=Math.floor(B*j),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,w,B)},this.setEffects=function(w){if(x===Kn){qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let B=0;B<w.length;B++)if(w[B].isOutputPass===!0){Yt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(pt)},this.getViewport=function(w){return w.copy(Ft)},this.setViewport=function(w,B,j,Z){w.isVector4?Ft.set(w.x,w.y,w.z,w.w):Ft.set(w,B,j,Z),mt.viewport(pt.copy(Ft).multiplyScalar(ge()).round())},this.getScissor=function(w){return w.copy($t)},this.setScissor=function(w,B,j,Z){w.isVector4?$t.set(w.x,w.y,w.z,w.w):$t.set(w,B,j,Z),mt.scissor(yt.copy($t).multiplyScalar(ge()).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(w){mt.setScissorTest(ie=w)},this.setOpaqueSort=function(w){gt=w},this.setTransparentSort=function(w){_e=w},this.getClearColor=function(w){return w.copy(st.getClearColor())},this.setClearColor=function(){st.setClearColor(...arguments)},this.getClearAlpha=function(){return st.getClearAlpha()},this.setClearAlpha=function(){st.setClearAlpha(...arguments)},this.clear=function(w=!0,B=!0,j=!0){let Z=0;if(w){let J=!1;if(Q!==null){let bt=Q.texture.format;J=_.has(bt)}if(J){let bt=Q.texture.type,Lt=g.has(bt),Mt=st.getClearColor(),At=st.getClearAlpha(),Wt=Mt.r,Qt=Mt.g,xe=Mt.b;Lt?(y[0]=Wt,y[1]=Qt,y[2]=xe,y[3]=At,k.clearBufferuiv(k.COLOR,0,y)):(b[0]=Wt,b[1]=Qt,b[2]=xe,b[3]=At,k.clearBufferiv(k.COLOR,0,b))}else Z|=k.COLOR_BUFFER_BIT}B&&(Z|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(Z|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&k.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),O=w},this.dispose=function(){e.removeEventListener("webglcontextlost",re,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),I!==null&&I.dispose(),st.dispose(),q.dispose(),z.dispose(),Jt.dispose(),Ht.dispose(),C.dispose(),lt.dispose(),$.dispose(),dt.dispose(),vt.dispose(),P.dispose(),it.dispose(),it.removeEventListener("sessionstart",Og),it.removeEventListener("sessionend",kg),Sr.stop()};function re(w){w.preventDefault(),Yo("WebGLRenderer: Context Lost."),U=!0}function kt(){Yo("WebGLRenderer: Context Restored."),U=!1;let w=Fe.autoReset,B=et.enabled,j=et.autoUpdate,Z=et.needsUpdate,J=et.type;Vt(),Fe.autoReset=w,et.enabled=B,et.autoUpdate=j,et.needsUpdate=Z,et.type=J}function wt(w){qt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function le(w){let B=w.target;B.removeEventListener("dispose",le),an(B)}function an(w){Ui(w),Ht.remove(w)}function Ui(w){let B=Ht.get(w).programs;B!==void 0&&(B.forEach(function(j){P.releaseProgram(j)}),(w.isShaderMaterial||w.isNodeMaterial)&&P.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,j,Z,J,bt){B===null&&(B=ae);let Lt=J.isMesh&&J.matrixWorld.determinantAffine()<0,Mt=qv(w,B,j,Z,J);mt.setMaterial(Z,Lt);let At=j.index,Wt=1;if(Z.wireframe===!0){if(At=$.getWireframeAttribute(j),At===void 0)return;Wt=2}let Qt=j.drawRange,xe=j.attributes.position,Ot=Qt.start*Wt,fe=(Qt.start+Qt.count)*Wt;bt!==null&&(Ot=Math.max(Ot,bt.start*Wt),fe=Math.min(fe,(bt.start+bt.count)*Wt)),At!==null?(Ot=Math.max(Ot,0),fe=Math.min(fe,At.count)):xe!=null&&(Ot=Math.max(Ot,0),fe=Math.min(fe,xe.count));let Ke=fe-Ot;if(Ke<0||Ke===1/0)return;dt.setup(J,Z,Mt,j,At);let Oe,Ne=W;if(At!==null&&(Oe=S.get(At),Ne=rt,Ne.setIndex(Oe)),J.isMesh)Z.wireframe===!0?(mt.setLineWidth(Z.wireframeLinewidth*ge()),Ne.setMode(k.LINES)):Ne.setMode(k.TRIANGLES);else if(J.isLine){let In=Z.linewidth;In===void 0&&(In=1),mt.setLineWidth(In*ge()),J.isLineSegments?Ne.setMode(k.LINES):J.isLineLoop?Ne.setMode(k.LINE_LOOP):Ne.setMode(k.LINE_STRIP)}else J.isPoints?Ne.setMode(k.POINTS):J.isSprite&&Ne.setMode(k.TRIANGLES);if(J.isBatchedMesh)if(se.get("WEBGL_multi_draw"))Ne.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let In=J._multiDrawStarts,Dt=J._multiDrawCounts,Bn=J._multiDrawCount,Ee=At?S.get(At).bytesPerElement:1,wr=Ht.get(Z).currentProgram.getUniforms();for(let Pn=0;Pn<Bn;Pn++)wr.setValue(k,"_gl_DrawID",Pn),Ne.render(In[Pn]/Ee,Dt[Pn])}else if(J.isInstancedMesh)Ne.renderInstances(Ot,Ke,J.count);else if(j.isInstancedBufferGeometry){let In=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Dt=Math.min(j.instanceCount,In);Ne.renderInstances(Ot,Ke,Dt)}else Ne.render(Ot,Ke)};function Fg(w,B,j,Z){O!==null&&w.isNodeMaterial&&O.setObject(Z,w),ft===!0&&N.setState(w,j,!1),w.transparent===!0&&w.side===hn&&w.forceSinglePass===!1?(w.side=mn,w.needsUpdate=!0,Co(w,B,Z),w.side=hs,w.needsUpdate=!0,Co(w,B,Z),w.side=hn):Co(w,B,Z)}this.compile=function(w,B,j=null){j===null&&(j=w),O!==null&&O.renderStart(w,B,j),T=z.get(j),T.init(B),M.push(T),j.traverseVisible(function(J){J.isLight&&J.layers.test(B.layers)&&(T.pushLight(J),J.castShadow&&T.pushShadow(J))}),w!==j&&w.traverseVisible(function(J){J.isLight&&J.layers.test(B.layers)&&(T.pushLight(J),J.castShadow&&T.pushShadow(J))}),T.setupLights(),O!==null&&O.updateLights(T.state.lightsArray),Rt=this.localClippingEnabled,ft=N.init(this.clippingPlanes,Rt),ft===!0&&N.setGlobalState(this.clippingPlanes,B),O!==null&&et.render(T.state.shadowsArray,j,B);let Z=new Set;return w.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let bt=J.material;if(bt)if(Array.isArray(bt))for(let Lt=0;Lt<bt.length;Lt++){let Mt=bt[Lt];Fg(Mt,j,B,J),Z.add(Mt)}else Fg(bt,j,B,J),Z.add(bt)}),T=M.pop(),O!==null&&O.renderEnd(),Z},this.compileAsync=function(w,B,j=null){let Z=this.compile(w,B,j);return new Promise(J=>{function bt(){if(Z.forEach(function(Lt){let At=Ht.get(Lt).currentProgram;(At===void 0||At.isReady())&&Z.delete(Lt)}),Z.size===0){J(w);return}setTimeout(bt,10)}se.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let Wd=null;function Xv(w){Wd&&Wd(w)}function Og(){Sr.stop()}function kg(){Sr.start()}let Sr=new j1;Sr.setAnimationLoop(Xv),typeof self<"u"&&Sr.setContext(self),this.setAnimationLoop=function(w){Wd=w,it.setAnimationLoop(w),w===null?Sr.stop():Sr.start()},it.addEventListener("sessionstart",Og),it.addEventListener("sessionend",kg),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;O!==null&&O.renderStart(w,B);let j=it.enabled===!0&&it.isPresenting===!0,Z=I!==null&&(Q===null||j)&&I.begin(E,Q);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(B),B=it.getCamera()),w.isScene===!0&&w.onBeforeRender(E,w,B,Q),T=z.get(w,M.length),T.init(B),T.state.textureUnits=Jt.getTextureUnits(),M.push(T),xt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?_t.setFromArrayCamera(B):ot.setFromProjectionMatrix(xt,vi,B.reversedDepth),Rt=this.localClippingEnabled,ft=N.init(this.clippingPlanes,Rt),A=q.get(w,m.length),A.init(),m.push(A),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let Lt=E.xr.getDepthSensingMesh();Lt!==null&&Xd(Lt,B,-1/0,E.sortObjects)}Xd(w,B,0,E.sortObjects),A.finish(),O!==null&&O.updateLights(T.state.lightsArray),E.sortObjects===!0&&A.sort(gt,_e),oe=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,oe&&st.addToRenderList(A,w),this.info.autoReset===!0&&this.info.reset(),ft===!0&&N.beginShadows();let J=T.state.shadowsArray;if(et.render(J,w,B),ft===!0&&N.endShadows(),(Z&&I.hasRenderPass())===!1){let Lt=A.opaque,Mt=A.transmissive;if(T.setupLights(),B.isArrayCamera){let At=B.cameras;if(Mt.length>0)for(let Wt=0,Qt=At.length;Wt<Qt;Wt++){let xe=At[Wt];zg(Lt,Mt,w,xe)}oe&&st.render(w);for(let Wt=0,Qt=At.length;Wt<Qt;Wt++){let xe=At[Wt];Bg(A,w,xe,xe.viewport)}}else Mt.length>0&&zg(Lt,Mt,w,B),oe&&st.render(w),Bg(A,w,B)}Q!==null&&V===0&&(Jt.updateMultisampleRenderTarget(Q),Jt.updateRenderTargetMipmap(Q)),Z&&I.end(E),w.isScene===!0&&w.onAfterRender(E,w,B),dt.resetDefaultState(),X=-1,nt=null,M.pop(),M.length>0?(T=M[M.length-1],Jt.setTextureUnits(T.state.textureUnits),ft===!0&&N.setGlobalState(E.clippingPlanes,T.state.camera)):T=null,m.pop(),m.length>0?A=m[m.length-1]:A=null,O!==null&&O.renderEnd()};function Xd(w,B,j,Z){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)j=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)T.pushLight(w),w.castShadow&&T.pushShadow(w);else if(w.isSprite){let Lt=B.isArrayCamera?_t:ot;if(!w.frustumCulled||w.intersectsFrustum(Lt)){Z&&Nt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(xt);let Mt=lt.update(w),At=w.material;At.visible&&A.push(w,Mt,At,j,Nt.z,null,B)}}else if(w.isMesh||w.isLine||w.isPoints){let Lt=B.isArrayCamera?_t:ot;if(!w.frustumCulled||w.intersectsFrustum(Lt)){let Mt=lt.update(w),At=w.material;if(Z&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Nt.copy(w.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),Nt.copy(Mt.boundingSphere.center)),Nt.applyMatrix4(w.matrixWorld).applyMatrix4(xt)),Array.isArray(At)){let Wt=Mt.groups;for(let Qt=0,xe=Wt.length;Qt<xe;Qt++){let Ot=Wt[Qt],fe=At[Ot.materialIndex];fe&&fe.visible&&A.push(w,Mt,fe,j,Nt.z,Ot,B)}}else At.visible&&A.push(w,Mt,At,j,Nt.z,null,B)}}}let bt=w.children;for(let Lt=0,Mt=bt.length;Lt<Mt;Lt++)Xd(bt[Lt],B,j,Z)}function Bg(w,B,j,Z){let{opaque:J,transmissive:bt,transparent:Lt}=w;T.setupLightsView(j),ft===!0&&N.setGlobalState(E.clippingPlanes,j),Z&&mt.viewport(pt.copy(Z)),J.length>0&&xc(J,B,j),bt.length>0&&xc(bt,B,j),Lt.length>0&&xc(Lt,B,j),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function zg(w,B,j,Z){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[Z.id]===void 0){let Ot=se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[Z.id]=new ai(1,1,{generateMipmaps:!0,type:Ot?Xi:Kn,minFilter:zr,samples:Math.max(4,Ae.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ye.workingColorSpace})}let bt=T.state.transmissionRenderTarget[Z.id],Lt=Z.viewport||pt;bt.setSize(Lt.z*E.transmissionResolutionScale,Lt.w*E.transmissionResolutionScale);let Mt=E.getRenderTarget(),At=E.getActiveCubeFace(),Wt=E.getActiveMipmapLevel();E.setRenderTarget(bt),E.getClearColor(K),ut=E.getClearAlpha(),ut<1&&E.setClearColor(16777215,.5),E.clear(),oe&&st.render(j);let Qt=E.toneMapping;E.toneMapping=us;let xe=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),T.setupLightsView(Z),ft===!0&&N.setGlobalState(E.clippingPlanes,Z),xc(w,j,Z),Jt.updateMultisampleRenderTarget(bt),Jt.updateRenderTargetMipmap(bt),se.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let fe=0,Ke=B.length;fe<Ke;fe++){let Oe=B[fe],{object:Ne,geometry:In,material:Dt,group:Bn}=Oe;if(Dt.side===hn&&Ne.layers.test(Z.layers)){let Ee=Dt.side;Dt.side=mn,Dt.needsUpdate=!0,Gg(Ne,j,Z,In,Dt,Bn),Dt.side=Ee,Dt.needsUpdate=!0,Ot=!0}}Ot===!0&&(Jt.updateMultisampleRenderTarget(bt),Jt.updateRenderTargetMipmap(bt))}E.setRenderTarget(Mt,At,Wt),E.setClearColor(K,ut),xe!==void 0&&(Z.viewport=xe),E.toneMapping=Qt}function xc(w,B,j){let Z=B.isScene===!0?B.overrideMaterial:null;for(let J=0,bt=w.length;J<bt;J++){let Lt=w[J],{object:Mt,geometry:At,group:Wt}=Lt,Qt=Lt.material;Qt.allowOverride===!0&&Z!==null&&(Qt=Z),Mt.layers.test(j.layers)&&Gg(Mt,B,j,At,Qt,Wt)}}function Gg(w,B,j,Z,J,bt){O!==null&&J.isNodeMaterial&&O.setObject(w,J),w.onBeforeRender(E,B,j,Z,J,bt),w.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),J.onBeforeRender(E,B,j,Z,w,bt),J.transparent===!0&&J.side===hn&&J.forceSinglePass===!1?(J.side=mn,J.needsUpdate=!0,E.renderBufferDirect(j,B,Z,J,w,bt),J.side=hs,J.needsUpdate=!0,E.renderBufferDirect(j,B,Z,J,w,bt),J.side=hn):E.renderBufferDirect(j,B,Z,J,w,bt),w.onAfterRender(E,B,j,Z,J,bt)}function Vg(w){let B=0;for(let j of w)j.texture!==null&&B++;return B}function Co(w,B,j){B.isScene!==!0&&(B=ae);let Z=Ht.get(w),J=T.state.lights,bt=T.state.shadowsArray,Lt=J.state.version,Mt=P.getParameters(w,J.state,bt,B,j,T.state.lightProbeGridArray),At=P.getProgramCacheKey(Mt),Wt=Z.programs;Z.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?B.environment:null,Z.fog=B.fog;let Qt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;Z.envMap=C.get(w.envMap||Z.environment,Qt),Z.envMapRotation=Z.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,Wt===void 0&&(w.addEventListener("dispose",le),Wt=new Map,Z.programs=Wt,Z.programVariants=new Map);let xe=Wt.get(At);if(xe!==void 0){if(Z.currentProgram===xe&&Z.lightsStateVersion===Lt)return Wg(w,Mt),xe}else Mt.uniforms=P.getUniforms(w),O!==null&&w.isNodeMaterial&&O.build(w,j,Mt),w.onBeforeCompile(Mt,E),xe=P.acquireProgram(Mt,At),Wt.set(At,xe),Z.uniforms=Mt.uniforms;let Ot=Z.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ot.clippingPlanes=N.uniform),Wg(w,Mt),Z.needsLights=Zv(w),Z.lightsStateVersion=Lt,Z.needsLights&&(Ot.ambientLightColor.value=J.state.ambient,Ot.sunLights.value=J.state.sun,Ot.sunLightShadows.value=J.state.sunShadow,Ot.directionalLights.value=J.state.directional,Ot.directionalLightShadows.value=J.state.directionalShadow,Ot.spotLights.value=J.state.spot,Ot.spotLightShadows.value=J.state.spotShadow,Ot.rectAreaLights.value=J.state.rectArea,Ot.ltc_1.value=J.state.rectAreaLTC1,Ot.ltc_2.value=J.state.rectAreaLTC2,Ot.pointLights.value=J.state.point,Ot.pointLightShadows.value=J.state.pointShadow,Ot.hemisphereLights.value=J.state.hemi,Ot.sunShadowMatrix.value=J.state.sunShadowMatrix,Ot.sunShadowCascade.value=J.state.sunShadowCascade,Ot.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Ot.spotLightMatrix.value=J.state.spotLightMatrix,Ot.spotLightMap.value=J.state.spotLightMap,Ot.pointShadowMatrix.value=J.state.pointShadowMatrix),Z.numLightProbeGrids=Vg(T.state.lightProbeGridArray),Z.currentProgram=xe,Z.uniformsList=null,xe}function $v(w,B,j,Z,J){let bt=Ht.get(w),Lt=bt.currentProgram.id+","+Z+","+J,Mt=bt.programVariants.get(Lt);return Mt===void 0?(Mt=Co(w,B,j),bt.programVariants.set(Lt,Mt)):(bt.currentProgram=Mt,bt.uniformsList=null,bt.outputColorSpace=Z,bt.toneMapping=J),Mt}function Hg(w){if(w.uniformsList===null){let B=w.currentProgram.getUniforms();w.uniformsList=Ha.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function Wg(w,B){let j=Ht.get(w);j.outputColorSpace=B.outputColorSpace,j.batching=B.batching,j.batchingColor=B.batchingColor,j.instancing=B.instancing,j.instancingColor=B.instancingColor,j.instancingMorph=B.instancingMorph,j.skinning=B.skinning,j.morphTargets=B.morphTargets,j.morphNormals=B.morphNormals,j.morphColors=B.morphColors,j.morphTargetsCount=B.morphTargetsCount,j.numClippingPlanes=B.numClippingPlanes,j.numIntersection=B.numClipIntersection,j.vertexAlphas=B.vertexAlphas,j.vertexTangents=B.vertexTangents,j.toneMapping=B.toneMapping}function qv(w,B,j,Z,J){B.isScene!==!0&&(B=ae),Jt.resetTextureUnits();let bt=B.fog,Lt=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?B.environment:null,Mt=Q===null?E.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:ye.workingColorSpace,At=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Wt=C.get(Z.envMap||Lt,At),Qt=Z.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,xe=!!j.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ot=!!j.morphAttributes.position,fe=!!j.morphAttributes.normal,Ke=!!j.morphAttributes.color,Oe=us;Z.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Oe=E.toneMapping);let Ne=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,In=Ne!==void 0?Ne.length:0,Dt=Ht.get(Z),Bn=T.state.lights;if(ft===!0&&(Rt===!0||w!==nt)){let Ge=w===nt&&Z.id===X;N.setState(Z,w,Ge)}let Ee=!1,wr=!1;Z.version===Dt.__version?Dt.needsLights&&Dt.lightsStateVersion!==Bn.state.version||J.isBatchedMesh&&Dt.batching===!1||!J.isBatchedMesh&&Dt.batching===!0||J.isBatchedMesh&&Dt.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Dt.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Dt.instancing===!1||!J.isInstancedMesh&&Dt.instancing===!0||J.isSkinnedMesh&&Dt.skinning===!1||!J.isSkinnedMesh&&Dt.skinning===!0||J.isInstancedMesh&&Dt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Dt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Dt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Dt.instancingMorph===!1&&J.morphTexture!==null||Dt.envMap!==Wt||Z.fog===!0&&Dt.fog!==bt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==N.numPlanes||Dt.numIntersection!==N.numIntersection)||Dt.vertexAlphas!==Qt||Dt.vertexTangents!==xe||Dt.morphTargets!==Ot||Dt.morphNormals!==fe||Dt.morphColors!==Ke||Dt.morphTargetsCount!==In||Dt.numLightProbeGrids!==Vg(T.state.lightProbeGridArray)?Ee=!0:(Dt.outputColorSpace!==Mt||Dt.toneMapping!==Oe)&&(wr=!0):(Ee=!0,Dt.__version=Z.version);let Pn=Dt.currentProgram;(Ee===!0||wr===!0)&&(Pn=wr===!0?$v(Z,B,J,Mt,Oe):Co(Z,B,J),O&&Z.isNodeMaterial&&O.onUpdateProgram(Z,Pn,Dt));let yc=!1,Ys=!1,Tr=!1,Me=Pn.getUniforms(),bn=Dt.uniforms;if(mt.useProgram(Pn.program)&&(yc=!0,Ys=!0,Tr=!0),Z.id!==X&&(X=Z.id,Ys=!0),yc||nt!==w){mt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Me.setValue(k,"projectionMatrix",w.projectionMatrix),Me.setValue(k,"viewMatrix",w.matrixWorldInverse);let pn=Me.map.cameraPosition;pn!==void 0&&pn.setValue(k,jt.setFromMatrixPosition(w.matrixWorld)),Ae.logarithmicDepthBuffer&&Me.setValue(k,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Me.setValue(k,"isOrthographic",w.isOrthographicCamera===!0),nt!==w&&(nt=w,Ys=!0,Tr=!0)}if(Dt.needsLights&&(Bn.state.sunShadowMap.length>0&&Me.setValue(k,"sunShadowMap",Bn.state.sunShadowMap,Jt),Bn.state.directionalShadowMap.length>0&&Me.setValue(k,"directionalShadowMap",Bn.state.directionalShadowMap,Jt),Bn.state.spotShadowMap.length>0&&Me.setValue(k,"spotShadowMap",Bn.state.spotShadowMap,Jt),Bn.state.pointShadowMap.length>0&&Me.setValue(k,"pointShadowMap",Bn.state.pointShadowMap,Jt)),J.isSkinnedMesh){Me.setOptional(k,J,"bindMatrix"),Me.setOptional(k,J,"bindMatrixInverse");let Ge=J.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),Me.setValue(k,"boneTexture",Ge.boneTexture,Jt))}J.isBatchedMesh&&(Me.setOptional(k,J,"batchingTexture"),Me.setValue(k,"batchingTexture",J._matricesTexture,Jt),Me.setOptional(k,J,"batchingIdTexture"),Me.setValue(k,"batchingIdTexture",J._indirectTexture,Jt),Me.setOptional(k,J,"batchingColorTexture"),J._colorsTexture!==null&&Me.setValue(k,"batchingColorTexture",J._colorsTexture,Jt));let Fi=j.morphAttributes;if((Fi.position!==void 0||Fi.normal!==void 0||Fi.color!==void 0)&&R.update(J,j,Pn),(Ys||Dt.receiveShadow!==J.receiveShadow)&&(Dt.receiveShadow=J.receiveShadow,Me.setValue(k,"receiveShadow",J.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&B.environment!==null&&(bn.envMapIntensity.value=B.environmentIntensity),bn.dfgLUT!==void 0&&(bn.dfgLUT.value=Kw()),Ys){if(Me.setValue(k,"toneMappingExposure",E.toneMappingExposure),Dt.needsLights&&Yv(bn,Tr),bt&&Z.fog===!0&&F.refreshFogUniforms(bn,bt),F.refreshMaterialUniforms(bn,Z,ct,Et,T.state.transmissionRenderTarget[w.id]),Dt.needsLights&&Dt.numLightProbeGrids>0){let Ge=v,pn=0;for(let Ji of T.state.lightProbeGridArray)Ji.texture!==null&&(Ge.textures[pn]=Ji.texture,Ge.min[pn]=Ji.boundingBox.min,Ge.max[pn]=Ji.boundingBox.max,Ge.resolution[pn]=Ji.resolution,Ge.intensity[pn]=Ji.intensity,pn++);for(let Ji in Ge)Ge[Ji].length=pn;bn.probesSH.value=Ge.textures,bn.probesMin.value=Ge.min,bn.probesMax.value=Ge.max,bn.probesResolution.value=Ge.resolution,bn.probesIntensity.value=Ge.intensity}Ha.upload(k,Hg(Dt),bn,Jt)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Ha.upload(k,Hg(Dt),bn,Jt),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Me.setValue(k,"center",J.center),Me.setValue(k,"modelViewMatrix",J.modelViewMatrix),Me.setValue(k,"normalMatrix",J.normalMatrix),Me.setValue(k,"modelMatrix",J.matrixWorld),Z.uniformsGroups!==void 0){let Ge=Z.uniformsGroups;for(let pn=0,Ji=Ge.length;pn<Ji;pn++){let $g=Ge[pn];vt.update($g,Pn),vt.bind($g,Pn)}}return Pn}function Yv(w,B){w.ambientLightColor.needsUpdate=B,w.sunLights.needsUpdate=B,w.sunLightShadows.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function Zv(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(w,B,j){let Z=Ht.get(w);Z.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Ht.get(w.texture).__webglTexture=B,Ht.get(w.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:j,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,B){let j=Ht.get(w);j.__webglFramebuffer=B,j.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(w,B=0,j=0){Q=w,D=B,V=j;let Z=null,J=!1,bt=!1;if(w){let Mt=Ht.get(w);if(Mt.__useDefaultFramebuffer!==void 0){mt.bindFramebuffer(k.FRAMEBUFFER,Mt.__webglFramebuffer),pt.copy(w.viewport),yt.copy(w.scissor),Ct=w.scissorTest,mt.viewport(pt),mt.scissor(yt),mt.setScissorTest(Ct),X=-1;return}else if(Mt.__webglFramebuffer===void 0)Jt.setupRenderTarget(w);else if(Mt.__hasExternalTextures)Jt.rebindTextures(w,Ht.get(w.texture).__webglTexture,Ht.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Qt=w.depthTexture;if(Mt.__boundDepthTexture!==Qt){if(Qt!==null&&Ht.has(Qt)&&(w.width!==Qt.image.width||w.height!==Qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(w)}}let At=w.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(bt=!0);let Wt=Ht.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Wt[B])?Z=Wt[B][j]:Z=Wt[B],J=!0):w.samples>0&&Jt.useMultisampledRTT(w)===!1?Z=Ht.get(w).__webglMultisampledFramebuffer:Array.isArray(Wt)?Z=Wt[j]:Z=Wt,pt.copy(w.viewport),yt.copy(w.scissor),Ct=w.scissorTest}else pt.copy(Ft).multiplyScalar(ct).round(),yt.copy($t).multiplyScalar(ct).round(),Ct=ie;if(j!==0&&(Z=L),mt.bindFramebuffer(k.FRAMEBUFFER,Z)&&mt.drawBuffers(w,Z),mt.viewport(pt),mt.scissor(yt),mt.setScissorTest(Ct),J){let Mt=Ht.get(w.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+B,Mt.__webglTexture,j)}else if(bt){let Mt=B;for(let At=0;At<w.textures.length;At++){let Wt=Ht.get(w.textures[At]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+At,Wt.__webglTexture,j,Mt)}}else if(w!==null&&j!==0){let Mt=Ht.get(w.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Mt.__webglTexture,j)}X=-1};function Xg(w){let B=Ht.get(w);return(B.__readFormat!==w.format||B.__readType!==w.type)&&(B.__readFormat=w.format,B.__readType=w.type,B.__formatReadable=Ae.textureFormatReadable(w.format),B.__typeReadable=Ae.textureTypeReadable(w.type)),B}this.readRenderTargetPixels=function(w,B,j,Z,J,bt,Lt,Mt=0){if(!(w&&w.isWebGLRenderTarget)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Ht.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Lt!==void 0&&(At=At[Lt]),Array.isArray(At)&&(At=At[0]),At){let Wt=mt.getBoundFramebuffer(k.READ_FRAMEBUFFER);mt.bindFramebuffer(k.READ_FRAMEBUFFER,At);try{let Qt=w.textures[Mt],xe=Qt.format,Ot=Qt.type;w.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Mt);let fe=Xg(Qt);if(fe.__formatReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(fe.__typeReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-Z&&j>=0&&j<=w.height-J&&k.readPixels(B,j,Z,J,at.convert(xe),at.convert(Ot),bt)}finally{mt.bindFramebuffer(k.READ_FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(w,B,j,Z,J,bt,Lt,Mt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Ht.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Lt!==void 0&&(At=At[Lt]),Array.isArray(At)&&(At=At[0]),At)if(B>=0&&B<=w.width-Z&&j>=0&&j<=w.height-J){let Wt=mt.getBoundFramebuffer(k.READ_FRAMEBUFFER);mt.bindFramebuffer(k.READ_FRAMEBUFFER,At);let Qt=w.textures[Mt],xe=Qt.format,Ot=Qt.type;w.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Mt);let fe=Xg(Qt);if(fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ke=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Ke),k.bufferData(k.PIXEL_PACK_BUFFER,bt.byteLength,k.STREAM_READ),k.readPixels(B,j,Z,J,at.convert(xe),at.convert(Ot),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),mt.bindFramebuffer(k.READ_FRAMEBUFFER,Wt);let Oe=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await x1(k,Oe,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Ke),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,bt),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Ke),k.deleteSync(Oe),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,B=null,j=0){let Z=Math.pow(2,-j),J=Math.floor(w.image.width*Z),bt=Math.floor(w.image.height*Z),Lt=B!==null?B.x:0,Mt=B!==null?B.y:0;Jt.setTexture2D(w,0),mt.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,j,0,0,Lt,Mt,J,bt),mt.unbindTexture()},this.copyTextureToTexture=function(w,B,j=null,Z=null,J=0,bt=0){let Lt,Mt,At,Wt,Qt,xe,Ot,fe,Ke,Oe=w.isCompressedTexture?w.mipmaps[bt]:w.image;if(j!==null)Lt=j.max.x-j.min.x,Mt=j.max.y-j.min.y,At=j.isBox3?j.max.z-j.min.z:1,Wt=j.min.x,Qt=j.min.y,xe=j.isBox3?j.min.z:0;else{let Me=Math.pow(2,-J);Lt=Math.floor(w.width*Me),Mt=Math.floor(w.height*Me),w.isDataArrayTexture?At=Oe.depth:w.isData3DTexture?At=Math.floor(Oe.depth*Me):At=1,Wt=0,Qt=0,xe=0}Z!==null?(Ot=Z.x,fe=Z.y,Ke=Z.z):(Ot=0,fe=0,Ke=0);let Ne=at.convert(B.format),In=at.convert(B.type),Dt;B.isData3DTexture?(Jt.setTexture3D(B,0),Dt=k.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Jt.setTexture2DArray(B,0),Dt=k.TEXTURE_2D_ARRAY):(Jt.setTexture2D(B,0),Dt=k.TEXTURE_2D),mt.activeTexture(k.TEXTURE0),mt.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,B.flipY),mt.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),mt.pixelStorei(k.UNPACK_ALIGNMENT,B.unpackAlignment);let Bn=mt.getParameter(k.UNPACK_ROW_LENGTH),Ee=mt.getParameter(k.UNPACK_IMAGE_HEIGHT),wr=mt.getParameter(k.UNPACK_SKIP_PIXELS),Pn=mt.getParameter(k.UNPACK_SKIP_ROWS),yc=mt.getParameter(k.UNPACK_SKIP_IMAGES);mt.pixelStorei(k.UNPACK_ROW_LENGTH,Oe.width),mt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Oe.height),mt.pixelStorei(k.UNPACK_SKIP_PIXELS,Wt),mt.pixelStorei(k.UNPACK_SKIP_ROWS,Qt),mt.pixelStorei(k.UNPACK_SKIP_IMAGES,xe);let Ys=w.isDataArrayTexture||w.isData3DTexture,Tr=B.isDataArrayTexture||B.isData3DTexture;if(w.isDepthTexture){let Me=Ht.get(w),bn=Ht.get(B),Fi=Ht.get(Me.__renderTarget),Ge=Ht.get(bn.__renderTarget);mt.bindFramebuffer(k.READ_FRAMEBUFFER,Fi.__webglFramebuffer),mt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let pn=0;pn<At;pn++)Ys&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ht.get(w).__webglTexture,J,xe+pn),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ht.get(B).__webglTexture,bt,Ke+pn)),k.blitFramebuffer(Wt,Qt,Wt+Lt,Qt+Mt,Ot,fe,Ot+Lt,fe+Mt,k.DEPTH_BUFFER_BIT,k.NEAREST);mt.bindFramebuffer(k.READ_FRAMEBUFFER,null),mt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(J!==0||w.isRenderTargetTexture||Ht.has(w)){let Me=Ht.get(w),bn=Ht.get(B);mt.bindFramebuffer(k.READ_FRAMEBUFFER,H),mt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Y);for(let Fi=0;Fi<At;Fi++)Ys?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Me.__webglTexture,J,xe+Fi):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Me.__webglTexture,J),Tr?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,bn.__webglTexture,bt,Ke+Fi):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,bn.__webglTexture,bt),J!==0?k.blitFramebuffer(Wt,Qt,Wt+Lt,Qt+Mt,Ot,fe,Ot+Lt,fe+Mt,k.COLOR_BUFFER_BIT,k.NEAREST):Tr?k.copyTexSubImage3D(Dt,bt,Ot,fe,Ke+Fi,Wt,Qt,Lt,Mt):k.copyTexSubImage2D(Dt,bt,Ot,fe,Wt,Qt,Lt,Mt);mt.bindFramebuffer(k.READ_FRAMEBUFFER,null),mt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Tr?w.isDataTexture||w.isData3DTexture?k.texSubImage3D(Dt,bt,Ot,fe,Ke,Lt,Mt,At,Ne,In,Oe.data):B.isCompressedArrayTexture?k.compressedTexSubImage3D(Dt,bt,Ot,fe,Ke,Oe.width,Oe.height,At,Ne,Oe.data):k.texSubImage3D(Dt,bt,Ot,fe,Ke,Lt,Mt,At,Ne,In,Oe):w.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,bt,Ot,fe,Lt,Mt,Ne,In,Oe.data):w.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,bt,Ot,fe,Oe.width,Oe.height,Ne,Oe.data):k.texSubImage2D(k.TEXTURE_2D,bt,Ot,fe,Lt,Mt,Ne,In,Oe);mt.pixelStorei(k.UNPACK_ROW_LENGTH,Bn),mt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ee),mt.pixelStorei(k.UNPACK_SKIP_PIXELS,wr),mt.pixelStorei(k.UNPACK_SKIP_ROWS,Pn),mt.pixelStorei(k.UNPACK_SKIP_IMAGES,yc),bt===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&k.generateMipmap(Dt),mt.unbindTexture()},this.initRenderTarget=function(w){Ht.get(w).__webglFramebuffer===void 0&&Jt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Jt.setTextureCube(w,0):w.isData3DTexture?Jt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Jt.setTexture2DArray(w,0):Jt.setTexture2D(w,0),mt.unbindTexture()},this.resetState=function(){D=0,V=0,Q=null,mt.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=ye._getUnpackColorSpace()}};var Iu=class extends Pr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new os;t.deleteAttribute("uv");let e=new cs({side:mn}),i=new cs,s=new wl(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ne(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new il(t,i,6),o=new wn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new ne(t,qa(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new ne(t,qa(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new ne(t,qa(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new ne(t,qa(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new ne(t,qa(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new ne(t,qa(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function qa(n){return new yl({color:0,emissive:16777215,emissiveIntensity:n})}var Le={na:{n:"Na",deva:"\u0928\u093E",d:"na",say:"<b>\u201Cnah\u201D</b>",how:"Index finger snaps on the rim of the small dabba."},ta:{n:"Ta",deva:"\u0924\u093E",d:"na",say:"<b>\u201Ctah\u201D</b>",how:"Same stroke as Na."},tin:{n:"Tin",deva:"\u0924\u093F\u0902",d:"tin",say:"<b>\u201Ctin\u201D</b>",how:"Index finger, softer, just inside the rim."},tun:{n:"Tun",deva:"\u0924\u0942",d:"tun",say:"<b>\u201Ctoon\u201D</b>",how:"Index finger on the black circle, then straight off."},te:{n:"Te",deva:"\u0924\u0947",d:"te",say:"<b>\u201Ctay\u201D</b>",how:"Fingers land flat on the black circle and stay."},ghe:{n:"Ghe",deva:"\u0918\u0947",b:"ghe",say:"<b>\u201Cghay\u201D</b>, with a puff of air after the g",how:"Arched fingertips bounce off, past the black circle."},ka:{n:"Ka",deva:"\u0915",b:"ka",say:"<b>\u201Ckuh\u201D</b>",how:"Flat hand slaps the big dabba and stays."},dha:{n:"Dha",deva:"\u0927\u093E",d:"na",b:"ghe",say:"<b>\u201Cdhah\u201D</b>",how:"Na and Ghe at the same moment."},dhin:{n:"Dhin",deva:"\u0927\u093F\u0902",d:"tin",b:"ghe",say:"<b>\u201Cdhin\u201D</b>",how:"Tin and Ghe at the same moment."},clap:{n:"Clap",deva:"\u0924\u093E\u0932\u0940",d:"clap",say:"",how:""}},c_={ge:"ghe",gi:"ghe",ga:"ghe",ghi:"ghe",ki:"ka",ke:"ka",kat:"ka",ti:"te",tit:"te",re:"te",ra:"te",ri:"te",tu:"tun",thun:"tun",dhi:"dhin",dhee:"dhin",dhun:"dhin",da:"dha",din:"dhin",x:"clap"},rr=n=>Le[n]?n:c_[n]||null,ci=n=>Le[n]?Le[n].n:n==="x"?"Clap":n[0].toUpperCase()+n.slice(1),Je=n=>{let t=Le[rr(n)];return t?[t.d,t.b].filter(Boolean):[]},jw=[...Object.keys(Le),...Object.keys(c_)].filter(n=>n!=="clap").sort((n,t)=>t.length-n.length);function An(n){let t=[],e=[];for(let i of n.toLowerCase().replace(/[|,।]/g," ").split(/\s+/).filter(Boolean)){let s=[],r=0,a=!0;for(;r<i.length;){if("-.s_".includes(i[r])){s.push(null),r++;continue}let o=jw.find(l=>i.startsWith(l,r));if(!o){a=!1;break}s.push(o),r+=o.length}a&&s.length<=4?t.push(s):e.push(i)}return{beats:t,bad:e}}var Fn={dadra:{name:"Dadra",deva:"\u0926\u093E\u0926\u0930\u093E",bols:"dha dhin na dha tin na",vib:[3,3],marks:["X","0"],note:"Six beats that swing like a waltz. Bhajans, ghazals, lullabies."},keherwa:{name:"Keherwa",deva:"\u0915\u0939\u0930\u0935\u093E",bols:"dha ge na ti na ka dhin na",vib:[4,4],marks:["X","0"],note:"Eight beats. Most Hindi film songs you can hum sit on this."},rupak:{name:"Rupak",deva:"\u0930\u0942\u092A\u0915",bols:"tin tin na dhin na dhin na",vib:[3,2,2],marks:["0","1","2"],note:"Seven beats, and it opens with a wave instead of a clap."},jhaptal:{name:"Jhaptal",deva:"\u091D\u092A\u0924\u093E\u0932",bols:"dhin na dhin dhin na tin na dhin dhin na",vib:[2,3,2,3],marks:["X","2","0","3"],note:"Ten beats that limp on purpose: two, three, two, three."},ektaal:{name:"Ektaal",deva:"\u090F\u0915\u0924\u093E\u0932",bols:"dhin dhin dhage terekite tun na kat ta dhage terekite dhin na",vib:[2,2,2,2,2,2],marks:["X","0","2","0","3","4"],note:"Twelve beats with quick fills on four and ten. Slow khayal singing leans on it."},teental:{name:"Teental",deva:"\u0924\u0940\u0928\u0924\u093E\u0932",bols:"dha dhin dhin dha dha dhin dhin dha dha tin tin ta ta dhin dhin dha",vib:[4,4,4,4],marks:["X","2","0","3"],note:"Sixteen beats. The one every tabla player lives in."}};var ar={R:.78,H:1,x:1.06},zl={R:1.12,H:1.08,x:-1.12},or=.8,lr={d:.4,b:.36,off:.2},hi=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),Cp=n=>n*n*(3-2*n),Qw=n=>n*n*n,cr={gravy:0,lidS:2,lidB:2,hole:1,bal:1,band:1,sy:1,tow:1,hand:1},Pu={full:{...cr,gravy:1},play:cr,save:{...cr,gravy:1,lidS:1,lidB:1,hole:0,bal:0,band:0,sy:0,tow:0,hand:0},wash:{...cr,lidS:1,lidB:1,hole:0,bal:0,band:0,sy:0,tow:0,hand:0},hole:{...cr,bal:0,band:0,sy:0,tow:0,hand:0},tape:{...cr,sy:0,tow:0,hand:0},circle:{...cr,tow:0,hand:0},towel:{...cr,hand:0}};function Lu(n,t,e,i){let s=document.createElement("canvas");s.width=n,s.height=t,e(s.getContext("2d"),n,t);let r=new rl(s);return r.colorSpace=Sn,r.anisotropy=4,i&&(r.wrapS=r.wrapT=Sa,r.repeat.set(...i)),r}var h_=7,Si=()=>(h_=h_*16807%2147483647)/2147483647;function u_(n,t,e,i={}){let s=new Tn({color:n,roughness:.2,clearcoat:1,clearcoatRoughness:.12,transparent:!0,depthWrite:!1,envMapIntensity:1.1,...i});return s.onBeforeCompile=r=>{r.fragmentShader=r.fragmentShader.replace("#include <opaque_fragment>",`
      float fr = pow(1. - abs(dot(normalize(vViewPosition), normal)), 2.2);
      float hl = dot(reflectedLight.directSpecular + reflectedLight.indirectSpecular, vec3(.33));
      diffuseColor.a = clamp(mix(${t.toFixed(3)}, ${e.toFixed(3)}, fr) + max(0., hl - .42) * .9, 0., 1.) * opacity;
      #include <opaque_fragment>`)},s}function Ip(n,t=12,e=44){let i=[0,0,0],s=[.5,.5],r=[];for(let o=1;o<=t;o++)for(let l=0;l<e;l++){let c=l/e*Math.PI*2,h=n*o/t;i.push(Math.cos(c)*h,0,Math.sin(c)*h),s.push(.5+.5*Math.cos(c)*o/t,.5+.5*Math.sin(c)*o/t)}for(let o=0;o<e;o++)r.push(0,1+(o+1)%e,1+o);for(let o=0;o<t-1;o++)for(let l=0;l<e;l++){let c=1+o*e+l,h=1+o*e+(l+1)%e,u=c+e,d=h+e;r.push(c,h,u,h,d,u)}let a=new cn;return a.setAttribute("position",new me(i,3)),a.setAttribute("uv",new me(s,2)),a.setIndex(r),a.computeVertexNormals(),a}var Gl=(n,t=72)=>new gl(n.map(([e,i])=>new ht(e,i)),t),Du=class{constructor(t,{film:e=!1}={}){this.canvas=t,this.film=e,this.now=0,this.hits=[],this.fx=[],this.lefty=!1,this.zones={};let i=this.r=new Eu({canvas:t,antialias:!0,alpha:!0,preserveDrawingBuffer:e,powerPreference:"high-performance"});i.outputColorSpace=Sn,i.toneMapping=El,i.toneMappingExposure=.82,i.shadowMap.enabled=!0,i.shadowMap.type=Or,i.setClearColor(0,0),this.scene=new Pr;let s=new Wa(i);this.scene.environment=s.fromScene(new Iu,.04).texture,this.scene.environmentIntensity=.55,this.cam=new Nn(26,1,.1,80);let r=new ka("#fff1dc",2.5);r.position.set(-3.6,6.5,2.6),r.castShadow=!0,r.shadow.mapSize.set(1536,1536),r.shadow.radius=7,r.shadow.bias=-6e-4,r.shadow.normalBias=.02,Object.assign(r.shadow.camera,{left:-3.6,right:3.6,top:3.6,bottom:-3.6,far:16});let a=new ka("#cfe9ff",1.2);a.position.set(4,3,-5),this.scene.add(r,a);let o=new ne(new Nr(40,40),new xl({opacity:.3,color:"#04120c"}));o.rotation.x=-Math.PI/2,o.receiveShadow=!0,this.scene.add(o),this.floor=o,this.world=new Zn,this.scene.add(this.world),this.p={};for(let l in Pu.full)this.p[l]={x:Pu.full[l],v:0,to:Pu.full[l]};this.d=this.makeDrum("d",ar),this.b=this.makeDrum("b",zl),this.view={az:0,el:.86,W:4.9,Hh:3.1,y:.75,cx:0,cy:0,cw:1,ch:1,set:!1},this.viewTo={...this.view},this.ray=new Al,this.hands=null,this.glyphs={}}async loadHands(t){let e=await(await fetch(t)).arrayBuffer(),i=new DataView(e),s=i.getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,s))),a=4+s,o=(p,x,_)=>{let g=new p(e.slice(a,a+x*_));return a+=x*_,g},l=o(Float32Array,r.v*3,4),c=o(Uint32Array,r.f*3,4),h=o(Int8Array,r.v*4,1),u=o(Uint8Array,r.v*4,1),d=o(Uint8Array,r.v*4,1),f=o(Uint8Array,r.v*4,1);this.hands={d:this.makeHand(r,l,c,h,u,d,f,1),b:this.makeHand(r,l,c,h,u,d,f,-1)},this.solvePoses()}makeDrum(t,e){let i=new Zn;i.position.x=e.x,this.world.add(i);let s={id:t,D:e,g:i},{R:r,H:a}=e,o=t==="b",l=[[0,.015],[r*or-.05,.015],[r*or,.05],[r*.955,a*.8],[r*.975,a*.81],[r*.965,a*.86],[r*.985,a*.87],[r,a*.97],[r*1.055,a*.972],[r*1.055,a]],c=Gl(l),h=D=>new ne(c,u_("#f6fbff",.2,.92,{side:D})),u=h(mn),d=h(hs);u.renderOrder=1,d.renderOrder=4,d.castShadow=!0,i.add(u,d);let f=Lu(256,256,(D,V,Q)=>{D.fillStyle=o?"#d9541e":"#3f7d2a",D.fillRect(0,0,V,Q);for(let X=0;X<90;X++)D.fillStyle=o?["#f07a2b55","#b93c1055","#ffb35a44"][X%3]:["#5fa03a55","#2c611c66","#8cc05544"][X%3],D.beginPath(),D.arc(Si()*V,Si()*Q,4+Si()*26,0,7),D.fill();if(o){D.strokeStyle="#fff3dc",D.lineCap="round";for(let X=0;X<2;X++){D.lineWidth=6-X*2,D.beginPath();for(let nt=0;nt<15;nt+=.1){let pt=14+nt*5.4,yt=V/2+Math.cos(nt+X*2.6)*pt,Ct=Q/2+Math.sin(nt+X*2.6)*pt;nt?D.lineTo(yt,Ct):D.moveTo(yt,Ct)}D.stroke()}}for(let X=0;X<26;X++)D.fillStyle=o?"#2f7a33":"#cfe8a0",D.save(),D.translate(Si()*V,Si()*Q),D.rotate(Si()*6),D.fillRect(0,0,3+Si()*5,2+Si()*3),D.restore()}),p=new Tn({map:f,roughness:.28,clearcoat:.8,clearcoatRoughness:.2}),x=new Tn({color:o?"#cf4c18":"#3b7527",roughness:.4,clearcoat:.5});s.surf=new ne(Ip(1),p),s.side=new ne(new Na(1,1,1,56,1,!0),x),s.surf.renderOrder=s.side.renderOrder=2,i.add(s.side,s.surf),o||(s.cubes=[[.28,.1,.4],[-.2,.25,1.2],[-.02,-.3,2]].map(([D,V,Q])=>{let X=new ne(new os(.2,.16,.2,1,1,1),new Tn({color:"#fdf3dd",roughness:.6}));return X.userData={x:D,z:V,ry:Q},X.renderOrder=2,i.add(X),X})),s.foam=Array.from({length:22},()=>{let D=new ne(this.bubG||=new _l(1,16,12),this.bubM||=new Tn({color:"#fff",roughness:.1,clearcoat:1,transparent:!0,opacity:.8}));return D.userData={a:Si()*6.283,r:Math.sqrt(Si())*.78,s:.05+Si()*.11,h:Si()},D.renderOrder=3,i.add(D),D});let _=new Zn;_.position.y=a,i.add(_),s.lid=_;let g=[[r*1.09,-.1],[r*1.1,.02],[r*1.075,.05],[r*1.02,.05],[r*.985,.012],[r*.95,.012],[r*.93,.03],[r*.9,.03]],y=u_("#ffffff",.46,.97,{side:hn,roughness:.3}),b=new ne(Gl(g),y);b.renderOrder=5,b.castShadow=!0,s.lidTop=new ne(Ip(r*.9),y),s.lidTop.position.y=.03,s.lidTop.renderOrder=5,_.add(b,s.lidTop),s.lidMat=y,s.top=.035;{let D=s.bal=new Zn;D.position.y=a,i.add(D);let V=o?"#d5174f":"#f4f7f5",Q=o?"#7d0a2e":"#9fb3aa",X=Lu(512,512,(K,ut,St)=>{K.fillStyle=V,K.fillRect(0,0,ut,St);for(let Et=0;Et<2;Et++)for(let ct=-3;ct<4;ct++){K.save(),K.translate(ut/2,St/2),K.rotate(Et*Math.PI/2+.12*(Et?1:-1));let gt=ct*82;K.fillStyle=o?Et?"#e42a62":"#c81148":Et?"#ffffff":"#e6eeea",K.globalAlpha=.5,K.fillRect(-ut,gt-50,ut*2,100),K.globalAlpha=.55,K.fillStyle=Q,K.fillRect(-ut,gt-50,ut*2,2),K.fillStyle="#fff",K.globalAlpha=.4,K.fillRect(-ut,gt-47,ut*2,2),K.restore()}}),nt=s.balMat=new Tn({map:X,roughness:.3,clearcoat:.8,clearcoatRoughness:.22,side:hn,transparent:!0}),pt=s.skMat=new Tn({color:V,roughness:.3,clearcoat:.8,clearcoatRoughness:.22,side:hn,transparent:!0});s.headA=o?1:.8,s.mem=new ne(Ip(r*1.03,14,52),nt),s.mem.position.y=.035,s.mem.receiveShadow=!0,s.mem.renderOrder=5;let yt=new ne(Gl([[r*1.03,.035],[r*1.066,.02],[r*1.074,-.03],[r*1.045,-.08],[r*1.012,-.13],[r*1,-.24]],96),pt);yt.renderOrder=5,yt.castShadow=!0,D.add(s.mem,yt);let Ct=[[r*1.082,.012],[r*1.088,-.004],[r*1.088,-.05],[r*1.06,-.075]];s.wrap=new ne(Gl(Ct,96),new Tn({color:o?"#f6b51e":"#1f8a5b",roughness:.4,clearcoat:.5,side:hn})),s.wrap.renderOrder=6,s.wrap.castShadow=!0,i.add(s.wrap),s.strips=[];for(let K=0;K<6;K++){let ut=K%2,St=[0,0,-.62,-.62,.62,.62][K]*r,Et=.36*r,ct=r*1.07,gt=new Ls,_e=[];for(let $t=0;$t<=10;$t++){let ie=St-Et+2*Et*$t/10;_e.push([Math.sqrt(Math.max(0,ct*ct-ie*ie)),ie])}gt.moveTo(-_e[0][0],_e[0][1]),_e.forEach($t=>gt.lineTo($t[0],$t[1])),[..._e].reverse().forEach($t=>gt.lineTo(-$t[0],$t[1]));let Ft=new ne(new Oa(gt,4),new Tn({color:o?ut?"#e42a62":"#cf1550":ut?"#ffffff":"#e2ece7",roughness:.28,clearcoat:.9,side:hn,transparent:!0,opacity:.86}));Ft.rotation.set(-Math.PI/2,0,ut*Math.PI/2+.12*(ut?1:-1)),Ft.renderOrder=5,Ft.castShadow=!0,i.add(Ft),s.strips.push(Ft)}if(o){let K=s.hole=new Zn,ut=.42,St=a*.41,Et=r*(or+(.955-or)*.41/.8)+.012,ct=new ne(new Ps(.15,40),new Cs({color:"#0b1a15"})),gt=new ne(new Fr(.155,.014,10,48),new Tn({color:"#fff",roughness:.3}));K.add(ct,gt),K.position.set(Math.sin(ut)*Et,St,Math.cos(ut)*Et),K.rotation.order="YXZ",K.rotation.set(.19,ut,0),ct.renderOrder=gt.renderOrder=6,i.add(K)}}let v=new Ls,A=r*(o?lr.b:lr.d);for(let D=0;D<=64;D++){let V=D/64*6.2832,Q=A*(1+.012*Math.sin(V*7)+.008*Math.sin(V*13));D?v.lineTo(Math.cos(V)*Q,Math.sin(V)*Q):v.moveTo(Math.cos(V)*Q,Math.sin(V)*Q)}s.sy=new ne(new ml(v,{depth:.012,bevelEnabled:!0,bevelSize:.008,bevelThickness:.006,bevelSegments:2}),new Tn({color:"#16181a",roughness:.42,clearcoat:.35,clearcoatRoughness:.4})),s.sy.rotation.x=-Math.PI/2,s.sy.renderOrder=6,s.sy.receiveShadow=!0,i.add(s.sy),s.syZ=o?-r*lr.off:0;let T=Lu(64,128,(D,V,Q)=>{D.fillStyle=o?"#f6b51e":"#fbfaf3",D.fillRect(0,0,V,Q),D.fillStyle=o?"#fff6df":"#d5174f",D.fillRect(0,0,V,40),D.fillStyle=o?"#c2360f":"#f6b51e",D.fillRect(0,48,V,7),D.globalAlpha=.1,D.fillStyle="#000";for(let X=0;X<Q;X+=3)D.fillRect(0,X,V,1)},[1,1]),m=r*or+.1,M=new Fr(m,.17,22,110),I=M.attributes.uv,E=M.attributes.position;for(let D=0;D<I.count;D++){let V=I.getX(D),Q=I.getY(D);I.setXY(D,Q,V*13+Q*1);let X=V*6.2832,nt=1+.035*Math.sin(X*13+Q*6.283)+.02*Math.sin(X*5),pt=Math.cos(X)*m,yt=Math.sin(X)*m;E.setXYZ(D,pt+(E.getX(D)-pt)*nt,yt+(E.getY(D)-yt)*nt,E.getZ(D)*nt*.9)}M.computeVertexNormals(),s.tow=new ne(M,new cs({map:T,roughness:.95})),s.tow.rotation.x=-Math.PI/2,s.tow.position.set(e.x,.15,0),s.tow.castShadow=s.tow.receiveShadow=!0,this.world.add(s.tow);let U=()=>new Cs({toneMapped:!1,color:"#ffc21f",transparent:!0,opacity:0,depthWrite:!1,side:hn,polygonOffset:!0,polygonOffsetFactor:-4}),O=(D,V,Q=0)=>{let X=new ne(V,U());X.rotation.x=-Math.PI/2,X.position.set(0,a+.066,Q),X.renderOrder=7,i.add(X),this.zones[D]={m:X,on:0,x:0}};if(o){let D=new Ls;D.absarc(0,0,r,0,Math.PI*2);let V=new Lr;V.absarc(0,r*lr.off,r*lr.b*1.03,0,Math.PI*2,!0),D.holes.push(V),O("ghe",new Oa(D,48)),O("ka",new Ps(r*lr.b*.98,48),s.syZ)}else O("na",new Ur(r*.8,r*1.04,64)),O("tin",new Ur(r*.43,r*.78,64)),O("te",new Ps(r*.39,48)),O("tun",new Ps(r*.39,48));let L=new Cs({visible:!1,side:hn}),H=new ne(new Ps(r*1.12,40),L),Y=new ne(new Na(r*1.1,r*.95,a+.3,28,1,!0),L);return H.rotation.x=-Math.PI/2,H.position.y=a+.05,Y.position.y=a/2-.1,H.userData={drum:t,top:1},Y.userData={drum:t},i.add(H,Y),s.picks=[H,Y],s}makeHand(t,e,i,s,r,a,o,l){let c=e.slice(),h=i.slice(),u=s.slice();if(l<0){for(let I=0;I<t.v;I++)c[I*3]*=-1,u[I*4]*=-1;for(let I=0;I<h.length;I+=3){let E=h[I];h[I]=h[I+1],h[I+1]=E}}let d=new cn;d.setAttribute("position",new ln(c,3)),d.setAttribute("normal",new ln(u,4,!0)),d.setIndex(new ln(h,1));let f=new Float32Array(t.v*3);for(let I=0;I<t.v;I++)for(let E=0;E<3;E++)f[I*3+E]=u[I*4+E]/127;d.setAttribute("normal",new ln(f,3)),d.setAttribute("skinIndex",new ln(r,4)),d.setAttribute("skinWeight",new ln(a,4,!0));let p=new Float32Array(t.v*3),x=new te;for(let I=0;I<t.v;I++)x.setRGB(o[I*4]/255,o[I*4+1]/255,o[I*4+2]/255,Sn),x.toArray(p,I*3);d.setAttribute("color",new ln(p,3));let _=t.joints.map(I=>new G(I[0]*l,I[1],I[2])),g=_.map(()=>new La);_.forEach((I,E)=>{if(!E)return;let U=(E-1)%3===0?0:E-1;g[E].position.copy(I).sub(_[U]),g[U].add(g[E])});let y=new Tn({vertexColors:!0,roughness:.55,sheen:.4,sheenRoughness:.5,sheenColor:new te("#ffb48a")}),b=new tl(d,y);b.add(g[0]),b.bind(new el(g)),b.castShadow=!0,b.receiveShadow=!0,b.frustumCulled=!1,b.renderOrder=8;let v=new Zn;v.rotation.order="YXZ",v.scale.setScalar(.9),v.add(b);let A=new ne(new Fr(.232,.026,12,60),new Tn({color:"#e9eef0",metalness:1,roughness:.16,envMapIntensity:1.8}));A.scale.y=.8,A.position.z=.3,A.rotation.x=.12,A.castShadow=!0,A.renderOrder=8;let T=Gl([[.2,-.02],[.25,-.03],[.275,0],[.285,.06],[.29,.3],[.32,.9],[.37,2],[.43,3.8]],48),m=new cs({color:(l>0,"#f4f1e6"),roughness:.9,side:hn}),M=new ne(T,m);return M.rotation.x=Math.PI/2,M.position.z=.5,M.scale.set(1,1,.84),M.castShadow=!0,M.renderOrder=8,v.add(A,M),this.world.add(v),{root:v,bones:g,mats:[y,A.material,m],tips:t.tips.map(I=>new G(I[0]*l,I[1],I[2])),J:_,tipR:t.tipR,sgn:l,keys:[],cur:null,vis:1}}setHand(t,e){t.root.position.set(e[0],e[1],e[2]),t.root.rotation.set(e[3],e[4],e[5]);for(let i=0;i<4;i++){let s=e[6+i*2],r=e[7+i*2];t.bones[1+i*3].rotation.x=-s,t.bones[2+i*3].rotation.x=-r,t.bones[3+i*3].rotation.x=-r*.6}t.bones[13].rotation.set(-e[14]*.4,0,-e[14]*.6*t.sgn),t.cur=e}solvePoses(){let t=new G,e=(a,o,l,c,h,u,d,f=.1)=>{let p=[0,0,0,u[0],u[1]*a.sgn,(u[2]||0)*a.sgn,...d,f];this.setHand(a,p),a.root.updateMatrixWorld(!0),t.copy(a.tips[l]).sub(a.J[3+l*3]),a.bones[3+l*3].localToWorld(t),a.root.parent.worldToLocal(t);let x=o.H+.06+.07+a.tipR[l]*.74;return p[0]=o.x+c*o.R*a.sgn-t.x,p[1]=x-t.y,p[2]=h*o.R-t.z,p},{d:i,b:s}=this.hands,r=this.poses={};r.na=e(i,ar,0,-.28,-.86,[-.1,.3],[.2,.12,.02,.3,.42,.34,.3,.4]),r.tin=e(i,ar,0,-.2,-.56,[-.1,.3],[.24,.16,.04,.3,.42,.34,.3,.4]),r.te=e(i,ar,1,-.05,-.18,[-.04,.32],[-.3,.15,.12,.1,.14,.1,.14,.1]),r.te2=e(i,ar,0,-.05,-.12,[-.06,.3],[.18,.14,-.18,.2,-.12,.2,-.1,.2]),r.tun=e(i,ar,0,0,-.05,[-.1,.3],[.26,.2,-.05,.35,-.02,.35,0,.35]),r.ghe=e(s,zl,1,.05,-.76,[.36,.22],[.5,.55,.62,.6,.62,.6,.55,.55]),r.ka=e(s,zl,1,.05,-.42,[-.02,.22],[.08,.06,.08,.06,.08,.06,.08,.06],-.1);for(let a of Object.keys(r)){let o=r[a],l=o.slice(),c=o.slice(),h=a==="ghe";l[1]+=h?.26:.3,l[3]+=h?.2:.32;for(let u=0;u<4;u++)l[6+u*2]-=.16;h&&(l[2]+=.04),c[1]+=.1,c[3]+=.1,r[a+"U"]=l,r[a+"R"]=c}for(let a of["d","b"]){let o=this.hands[a];o.home=r[a==="d"?"naR":"gheR"],o.keys=[{t:-9,q:o.home}],this.setHand(o,o.home)}}build(t,e){for(let i in this.p)this.p[i].to=Pu[t][i],e&&(this.p[i].x=this.p[i].to,this.p[i].v=0)}look(t,e){Object.assign(this.viewTo,t),(e||!this.view.set)&&(Object.assign(this.view,this.viewTo),this.view.set=!0)}dress(t){if(this.dk===t)return;this.dk=t;let e=this.b,i=e.balMat,s=e.skMat;this.tx||=i.map,i.map=t==="tape"?this.tx:null;let r={tape:"#ffffff",balloon:"#e0203f",glove:"#ead9b8",lid:"#f4f8f6"}[t];i.color.set(r),s.color.set(t==="tape"?"#d5174f":r),i.roughness=s.roughness=t==="glove"?.7:t==="balloon"?.18:.3,e.headA=t==="lid"?.72:1,i.needsUpdate=!0,e.hole.scale.setScalar(t==="tape"||t==="glove"?1:.001),this.p.hole.to=this.p.hole.x=t==="tape"||t==="glove"?1:0}pop(){this.jump=this.now}zone(t=[]){for(let e in this.zones)this.zones[e].on=t.includes(e)?1:0}cue(t,e,{vel:i=1,soon:s=!1,hands:r=!0,glyph:a=!0}={}){let o=rr(t),l=Le[o];if(!(!l||o==="clap")){for(let c of["d","b"]){let h=l[c];if(!h)continue;this.hits.push({t:e,side:c,st:h,vel:i,done:!1});let u=this.hands?.[c];if(!u||!r)continue;let d=h;h==="te"&&u.lastTe&&e-u.lastTe<1.4?(d="te2",u.lastTe=0):h==="te"&&(u.lastTe=e);let f=this.poses,p=u.keys,x=p[p.length-1],_=h==="te"||h==="ka";if(s)u.keys=[{t:this.now,q:u.cur.slice()},{t:e+.05,q:f[d],e:1}];else{for(;p.length>1&&p[p.length-1].t>e-.1&&p[p.length-1].tail;)p.pop();let g=p[p.length-1],y=e-Math.max(g.t,this.now),b=hi(y*.6,.05,.26);y>.5&&p.push({t:e-b-.22,q:g.q}),p.push({t:e-b*.42,q:f[d+"U"]}),p.push({t:e,q:f[d],e:1})}u.keys.push({t:e+(_?.2:.035)+(s?.05:0),q:f[d],tail:1},{t:e+(_?.42:.2)+(s?.05:0),q:f[d+"R"],tail:1})}a&&this.fx.push({kind:"glyph",c:o,t:e,side:l.d?l.b?"m":"d":"b"})}}clear(){this.hits=this.hits.filter(t=>t.t<=this.now),this.fx=this.fx.filter(t=>t.t<=this.now);for(let t in this.hands||{}){let e=this.hands[t];e.keys=[{t:this.now,q:e.cur.slice()},{t:this.now+.35,q:e.home}]}}pick(t,e){let i=this.canvas.getBoundingClientRect(),s=new ht((t-i.left)/i.width*2-1,1-(e-i.top)/i.height*2);this.ray.setFromCamera(s,this.cam);let r=this.ray.intersectObjects([...this.d.picks,...this.b.picks],!1)[0];if(!r)return null;let{drum:a,top:o}=r.object.userData;if(!o)return a==="d"?"na":"ghe";let l=this[a],c=l.g.worldToLocal(r.point.clone());if(a==="b")return Math.hypot(c.x,c.z-l.syZ)<zl.R*lr.b?"ka":"ghe";let h=Math.hypot(c.x,c.z)/ar.R;return h<lr.d?"te":h<.78?"tin":"na"}glyph(t){if(this.glyphs[t])return this.glyphs[t];let e=Lu(256,256,(i,s,r)=>{i.font='700 150px "Anek Devanagari", sans-serif',i.textAlign="center",i.textBaseline="middle",i.fillStyle="#fff",i.shadowColor="#0006",i.shadowBlur=14,i.shadowOffsetY=5,i.fillText(Le[t].deva,s/2,r/2+8)});return this.glyphs[t]=e}size(t,e,i=1){this.w=t,this.h=e,this.r.setPixelRatio(i),this.r.setSize(t,e,!1)}update(t,e){this.now=t,e=Math.min(e,.05);let i=this.p;for(let l in i){let c=i[l],h=l==="bal"||l==="band",u=l==="gravy"||l==="hand",d=h&&c.to>c.x?7:u?14:70,f=h&&c.to>c.x?5.4:u?7.4:12.5,p=Math.max(1,Math.ceil(e/.012));for(let x=0;x<p;x++)c.v+=((c.to-c.x)*d-c.v*f)*e/p,c.x+=c.v*e/p}let s=this.view,r=this.viewTo,a=1-Math.exp(-e*4.2);for(let l in r)typeof r[l]=="number"&&(s[l]+=(r[l]-s[l])*a);let o=i.tow.x*.07;for(let l of[this.d,this.b]){let{R:c,H:h}=l.D,u=l.id==="b",d=this.hits.filter(E=>E.side===l.id&&E.t<=t&&t-E.t<2.2);{let E=t-(this.jump??-9)-(u?0:.09);l.g.position.y=o+(E>0&&E<.9?Math.abs(Math.sin(E*7))*.42*Math.exp(-E*3.2):0)}l.tow.visible=i.tow.x>.02;let f=hi(i.tow.x,0,1.2);l.tow.scale.setScalar(1+(1-f)*.9),l.tow.position.x=l.D.x+(1-f)*(u?-2.6:2.6),l.tow.position.y=.15+Math.max(0,1-f)*.3;let p=u?i.lidB.x:i.lidS.x,x=Math.min(p,1),_=Math.max(0,p-1);l.lid.position.set((u?-1:1)*(x*.5+_*3),h+x*.85+_*1.2,-x*.35-_*1.5),l.lid.rotation.set(x*.5,0,(u?1:-1)*x*.38),l.lid.visible=_<.96,l.lidMat.opacity=1-hi(_*1.3);let g=this.wave(d,t);l.lid.position.y+=g.j*.02,this.ripple(l.lidTop,d,t,c*.9,.018,9);let y=i.bal.x,b=u?0:.25,v=hi((y-.9)*14);l.bal.visible=v>.01,l.balMat.opacity=v*l.headA,l.skMat.opacity=v*l.headA,this.ripple(l.mem,d,t,c*1.03,.03,7),l.strips.forEach((E,U)=>{let O=Cp(hi(y*7.2-U*.85-b));E.visible=O>.01&&v<.99,E.position.y=h+.04+U*.004+(1-O)*1.5,E.material.opacity=.86*Math.min(1,O*2)});{let E=hi(i.band.x*1.9-.9);l.wrap.visible=E>.02,l.wrap.position.y=h+(1-E)*1.4;let U=1+(1-E)*.2;l.wrap.scale.set(U,1,U)}if(l.hole){let E=hi(i.hole.x,0,1.3);l.hole.visible=E>.02,l.hole.scale.setScalar(Math.max(.01,E))}let A=Math.min(1,i.sy.x);l.sy.visible=A>.02,l.sy.position.set(0,h+.043+(1-A)*1.1+g.a*(u?.034:.03),l.syZ),l.sy.rotation.z=(1-A)*2.4;let T=hi(i.gravy.x)*h*.6,m=c*(or+(.955-or)*(T/(h*.8)))-.03;l.surf.visible=l.side.visible=T>.02,l.surf.position.y=.04+T,l.surf.scale.set(m,1,m),this.ripple(l.surf,d,t,1,.075,11,t);let M=l.side.geometry.attributes.position,I=c*or-.03;for(let E=0;E<M.count;E++){let U=M.getY(E)>0||E<M.count/2,O=E%57/56*6.2832;M.setXYZ(E,Math.sin(O)*(E<57?m:I),E<57?T+.04:.04,Math.cos(O)*(E<57?m:I))}M.needsUpdate=!0;{let E=hi(i.gravy.x),U=i.gravy.to<.5&&i.lidS.to===1?hi(E*(1-E)*5.5):0;for(let O of l.foam){if(O.visible=U>.02,!O.visible)continue;let L=O.userData,H=L.s*U*(c/.9);O.scale.setScalar(H),O.position.set(Math.cos(L.a)*L.r*c*.85,.1+T+(1-E)*L.h*h*.75,Math.sin(L.a)*L.r*c*.85)}}l.cubes&&l.cubes.forEach((E,U)=>{let O=E.userData;E.visible=T>.1,E.position.set(O.x*m/.7,.06+T+Math.sin(t*1.1+U*2)*.008+g.j*.09*Math.cos(U*2),O.z*m/.7),E.rotation.set(Math.sin(t+U)*.04+g.j*.3,O.ry+Math.sin(t*.3+U)*.1,.1+g.j*.2*(U-1))})}for(let l of this.hits)!l.done&&l.t<=t&&(l.done=!0,this.fx.push({kind:"ring",side:l.side,st:l.st,t:l.t}),this.onHit?.(l));this.hits=this.hits.filter(l=>t-l.t<2.4);for(let l in this.zones){let c=this.zones[l];c.x+=(c.on-c.x)*Math.min(1,e*9),c.m.material.opacity=c.x*(.62+.2*Math.sin(t*5)),c.m.visible=c.x>.01}if(this.hands)for(let l of["d","b"]){let c=this.hands[l],h=c.keys;for(;h.length>1&&h[1].t<=t;)h.shift();let u=h[0],d=h[1],f;if(!d)t-u.t>2.4&&u.q!==c.home&&(h.push({t:t+.5,q:c.home}),u.t=t),f=u.q;else{let g=hi((t-u.t)/Math.max(.001,d.t-u.t)),y=d.e?Qw(g):Cp(g);f=u.q.map((b,v)=>b+(d.q[v]-b)*y)}c.vis+=((this.only&&this.only!==l?0:1)-c.vis)*Math.min(1,e*6);let p=hi(i.hand.x)*Cp(hi(c.vis)),x=f.slice();if(p<1){let g=1-p;x[0]+=g*1.6*(l==="d"?1:-1),x[1]+=g*1.1,x[2]+=g*4.6}let _=Math.sin(t*1.5+(l==="d"?0:1.4))*.008;x[1]+=d?0:_+.008,l==="b"&&this.press&&(x[1]-=this.press*.1,x[3]+=this.press*.12),this.setHand(c,x),c.cur=f,c.root.visible=p>.02}this.updateFx(t),this.camera()}wave(t,e){let i=0,s=0;for(let r of t){let a=e-r.t;i+=r.vel*Math.exp(-a*9)*Math.cos(a*60),s+=r.vel*Math.exp(-a*7)}return{j:i,a:Math.min(s,1.6)}}ripple(t,e,i,s,r,a,o){if(!e.length&&!o&&!t.userData.live)return;let l=t.geometry.attributes.position;t.userData.live=e.length>0;for(let c=0;c<l.count;c++){let h=Math.hypot(l.getX(c),l.getZ(c))/s,u=o?Math.sin(l.getX(c)*5+i*1.3)*Math.cos(l.getZ(c)*4+i)*.008:0;for(let d of e){let f=i-d.t;u+=r*d.vel*Math.exp(-f*(o?2.6:7))*Math.cos(a*h-f*(o?17:44))*(1-h*h*.92)}l.setY(c,u)}l.needsUpdate=!0,t.geometry.computeVertexNormals()}updateFx(t){this.fx=this.fx.filter(e=>t-e.t>1.1?(e.o&&(this.world.remove(e.o),e.o.material.dispose()),!1):!0);for(let e of this.fx){let i=(t-e.t)/1.1;if(i<0)continue;let s=e.side==="b"?zl:ar;e.o||(e.kind==="glyph"?(e.o=new Qo(new Ia({toneMapped:!1,map:this.glyph(e.c),transparent:!0,depthTest:!1})),e.o.renderOrder=20):(e.o=new ne(this.ringG||=new Ur(.965,1,84),new Cs({color:e.side==="b"?"#ff86a8":"#fff",transparent:!0,depthWrite:!1,side:hn})),e.o.rotation.x=-Math.PI/2,e.o.renderOrder=7),this.world.add(e.o));let r=1-Math.pow(1-i,3);if(e.kind==="glyph"){let a=e.side==="m"?-.05:s.x+(e.side==="b"?-.1:.1);e.o.position.set(a,1.5+r*.5,-1-r*.1);let o=(.85+.25*r)*(this.lefty,1);e.o.scale.set(o,o,1),e.o.material.opacity=(1-i*i)*.95}else{let a=e.st!=="te"&&e.st!=="ka",o=s.R*(1.08+r*(a?.62:.22));e.o.position.set(s.x,.32+s.H*.4,0),e.o.scale.set(o,o,1),e.o.material.opacity=(1-i)*(a?.55:.3)}}}camera(){let t=this.view,e=this.w,i=this.h,s=Math.tan(this.cam.fov*Math.PI/360),r=Math.max(i*t.W/(2*s*t.cw*e),t.Hh/(2*s*t.ch));this.world.scale.x=this.lefty?-1:1;let a=this.cam;a.aspect=e/i,a.position.set(Math.sin(t.az)*Math.cos(t.el)*r,t.y+Math.sin(t.el)*r,Math.cos(t.az)*Math.cos(t.el)*r),a.lookAt(0,t.y,0),a.far=r+30,a.setViewOffset(e,i,e*(.5-t.cx),i*(.5-t.cy),e,i)}render(){let t=this.r;this.clip?(t.setScissorTest(!1),t.clear(),t.setScissor(...this.clip),t.setScissorTest(!0)):t.setScissorTest(!1),t.render(this.scene,this.cam)}};var Pp=Math.PI*2;function Nu(n){let t=n;return()=>(t=t*16807%2147483647)/2147483647*2-1}var tT={tabla:{dF:311,bF:82,na:{m:[[1,.1,.1],[2,.75,.24],[3,.95,.2],[4.02,.34,.12],[5.03,.2,.12]],n:.55,nd:.006,hp:.75},tin:{m:[[1,.22,.2],[2,.85,.34],[3,.32,.2],[4.02,.1,.12]],n:.16,nd:.005,hp:.6},tun:{m:[[1,1,.42],[2,.26,.24],[3,.1,.12]],n:.12,nd:.006,hp:.5,bend:.025},te:{m:[[1.4,.5,.028],[2.6,.45,.02],[4.3,.3,.014]],n:.8,nd:.016,hp:.35},ghe:{m:[[1,1,.36],[2,.42,.26],[3.02,.42,.22],[4.05,.5,.17],[5.1,.46,.13],[6.2,.34,.1],[8.3,.22,.06]],n:.3,nd:.009,hp:.25,glide:[.82,1.22,.13]},ka:{m:[[2.1,.6,.04],[3.7,.4,.025],[6.1,.25,.016]],n:.9,nd:.02,hp:.15}},dabba:{dF:1,bF:1,na:{m:[[875,1,.005],[1817.3,.225,.003],[502.5,.111,.016],[1324.9,.094,.004],[1831.9,.019,.004]],n:.35,nd:.004,hp:.7},tin:{m:[[875,1,.005],[502.5,.694,.016],[1817.3,.157,.003],[1324.9,.027,.004]],n:.12,nd:.004,hp:.5},tun:{m:[[502.5,1,.016],[875,.672,.005],[1324.9,.192,.004],[1817.3,.022,.003]],n:.1,nd:.005,hp:.3},te:{m:[[480,.5,.009],[870,.4,.006],[1500,.2,.004]],n:.7,nd:.009,hp:.35},ghe:{m:[[701.1,1.1,.011],[423.8,.557,.033],[133.7,1.656,.044],[469.8,.308,.029],[1420.8,.042,.009],[789.6,.055,.018],[619.1,.053,.024],[1020.9,.017,.011],[954.4,.015,.015],[267,.55,.034],[401,.42,.026]],n:.14,nd:.006,hp:.15},ka:{m:[[150,.6,.012],[430,.5,.008],[820,.25,.005]],n:.7,nd:.013,hp:.12}}},eT={tape0:[[686.6,1,.0066],[450.9,.609,.0149],[998.4,.548,.0063],[402.9,.32,.0182],[817.5,.206,.0083],[619,.108,.0109],[1020.2,.081,.0058],[789.5,.061,.0086],[1177.5,.03,.0059]],balloon:[[548.9,1,.0095],[698.3,.378,.0084],[181.6,.271,.031],[220.1,.27,.0272],[704.2,.236,.0085],[707.7,.211,.0081],[349.2,.188,.017],[505.6,.136,.012],[668.6,.132,.0058]],lid:[[361.2,1,.0137],[154.1,.115,.0211],[497.1,.049,.0069],[717.3,.025,.0048],[226.2,.018,.0263],[1383.7,.016,.0025]],glove:[[822.6,1,.0017],[491.9,.227,.0118],[171.3,.182,.0299],[139.3,.095,.0348],[323.9,.086,.0175],[493,.068,.0118],[506.5,.051,.0116],[276.4,.027,.0198],[219,.018,.0242]],tape:[[469.8,1,.0134],[701.1,.982,.0055],[998.9,.602,.0061],[133.7,.479,.0444],[817.6,.258,.0081],[423.8,.149,.0154],[619.1,.112,.0106],[789.6,.079,.0084],[1020.9,.073,.0055]]};function nT(n,t=44100){let e=eT[n],i=t*.7|0,s=new Float32Array(i);for(let l=0;l<i;l++){let c=l/t;for(let[h,u,d]of e)s[l]+=u*Math.sin(Pp*h*c)*Math.exp(-c/d);s[l]*=Math.min(1,c/6e-4)*Math.min(1,(i-l)/900)}let r=0;for(let l=0;l<4410;l++)r+=s[l]*s[l];let a=.16/Math.sqrt(r/4410),o=0;for(let l=0;l<i;l++)s[l]=Math.tanh(s[l]*a),o=Math.max(o,Math.abs(s[l]));return s}var f_={ghe:1,ka:1};function d_(n,t="tabla",e=44100){if(n==="click"||n==="clickHi"){let _=n==="clickHi"?1760:1175,g=new Float32Array(e*.06|0);for(let y=0;y<g.length;y++){let b=y/e;g[y]=Math.sin(Pp*_*b)*Math.exp(-b/.012)*.4}return g}if(n==="clap"){let _=Nu(77),g=new Float32Array(e*.22|0),y=0,b=0;for(let v=0;v<g.length;v++){let A=v/e,T=0;for(let M of[0,.011,.021])A>=M&&(T+=Math.exp(-(A-M)/(M===.021?.04:.004)));let m=_();y+=.42*(m-y),b+=.1*(y-b),g[v]=(y-b)*T*.75}return g}let i=tT[t],s=i[n],r=f_[n]?i.bF:i.dF,a=Math.max(...s.m.map(_=>_[2])),o=Math.min(e*2.4,e*(a*6+.05))|0,l=new Float32Array(o),c=Nu(n.length*991+n.charCodeAt(0)*13),h=s.m.map((_,g)=>g*.7),u=0,d=0;for(let _=0;_<o;_++){let g=_/e,y=1;if(s.glide){let[A,T,m]=s.glide;y=A+(T-A)*(1-Math.exp(-g/m)),y-=(T-1)*(1-Math.exp(-g/(m*3)))}s.bend&&(y=1+s.bend*Math.exp(-g/.03));let b=0;for(let A=0;A<s.m.length;A++){let[T,m,M]=s.m[A];h[A]+=Pp*r*T*y/e,b+=Math.sin(h[A])*m*Math.exp(-g/M)}let v=c();d+=.5*(v-d),u+=.12*(d-u),b+=((d-u)*s.hp+u*(1-s.hp)*2.2)*s.n*Math.exp(-g/s.nd)*1.6,l[_]=b*Math.min(1,g/9e-4)}let f=0;for(let _ of l)f=Math.max(f,Math.abs(_));let p={na:.72,tin:.55,tun:.62,te:.5,ghe:.95,ka:.6}[n]/f,x=e*.02;for(let _=0;_<o;_++)l[_]=Math.tanh(l[_]*p*1.15)*Math.min(1,(o-_)/x);return l}function iT(n=44100,t=155.56){let i=n*1.05*4|0,s=new Float32Array(i),r=[t*.75,t,t,t/2],a=Nu(5);r.forEach((l,c)=>{let h=n/l,u=Math.floor(h),d=h-u,f=new Float32Array(u+1),p=0;for(let g=0;g<=u;g++)f[g]=a()*.5;for(let g=0;g<3;g++)for(let y=1;y<=u;y++)f[y]=(f[y]+f[y-1])*.5;let x=c*1.05*n|0,_=0;for(let g=0;g<i*2;g++){let y=f[p],b=f[(p+1)%(u+1)],v=y*(1-d)+b*d,A=(v+_)*.5*.9988;_=v,f[p]=A,p=(p+1)%(u+1);let T=Math.tanh(v*6)*.22+v*.8;s[(x+g)%i]+=T*Math.min(1,g/(n*.02))*Math.min(1,(i*2-g)/(n*.5))}});let o=0;for(let l of s)o=Math.max(o,Math.abs(l));for(let l=0;l<i;l++)s[l]*=.5/o;return s}var Uu=class{constructor(){this.ctx=null,this.kit="tabla",this.buf={},this.live=new Set}unlock(){if(!this.ctx){let t=window.AudioContext||window.webkitAudioContext;this.ctx=new t({latencyHint:"interactive"});let e=this.ctx;this.out=e.createGain(),this.out.gain.value=.9;let i=this.cp=e.createDynamicsCompressor();i.threshold.value=-10,i.ratio.value=4,i.attack.value=.002,i.release.value=.12;let s=e.createBuffer(2,e.sampleRate*.5|0,e.sampleRate),r=Nu(31);for(let l=0;l<2;l++){let c=s.getChannelData(l);for(let h=0;h<c.length;h++)c[h]=r()*Math.exp(-h/e.sampleRate/.09)*.5}let a=e.createConvolver();a.buffer=s;let o=e.createGain();o.gain.value=.13,this.out.connect(i),this.out.connect(a),a.connect(o),o.connect(i),i.connect(e.destination);for(let l of["tabla","dabba"])for(let c of["na","tin","tun","te","ghe","ka"])this.buf[l+c]=this.toBuf(d_(c,l,e.sampleRate));for(let l of["click","clickHi","clap"])this.buf[l]=this.toBuf(d_(l,"",e.sampleRate))}return this.ctx.state!=="running"&&this.ctx.resume(),this.ctx}toBuf(t){let e=this.ctx.createBuffer(1,t.length,this.ctx.sampleRate);return e.copyToChannel(t,0),e}get now(){return this.ctx?this.ctx.currentTime:0}get heard(){return this.now-(this.ctx?.outputLatency||this.ctx?.baseLatency||0)}hit(t,e=0,i=1){if(!this.ctx)return;let s=this.ctx,r=s.createBufferSource();if(r.buffer=this.buf[this.kit+t]||this.buf[t],!r.buffer)return;let a=s.createGain();if(a.gain.value=i,r.connect(a),s.createStereoPanner){let o=s.createStereoPanner();o.pan.value=f_[t]?-.22:t.startsWith("cl")?0:.22,a.connect(o),o.connect(this.out)}else a.connect(this.out);t==="ghe"&&(this.lastGhe=r),r.start(Math.max(e,s.currentTime)),this.live.add(r),r.onended=()=>this.live.delete(r)}bend(t,e=.05){let i=this.lastGhe;i&&this.ctx&&i.playbackRate.setTargetAtTime(1+.62*t,this.ctx.currentTime,e)}head(t){this.unlock();let e="head_"+t;this.buf[e]||=this.toBuf(nT(t,this.ctx.sampleRate)),[0,.38,.76,.95].forEach((i,s)=>this.hit(e,this.now+.05+i,s===2?.7:1))}stopAll(){for(let t of this.live)try{t.stop()}catch{}this.live.clear()}drone(t){if(this.ctx){if(t&&!this.dr){this.droneBuf||=this.toBuf(iT(this.ctx.sampleRate));let e=this.ctx.createBufferSource();e.buffer=this.droneBuf,e.loop=!0;let i=this.ctx.createGain();i.gain.value=0,i.gain.linearRampToValueAtTime(.26,this.ctx.currentTime+1),e.connect(i),i.connect(this.out),e.start(),this.dr={s:e,g:i}}else if(!t&&this.dr){let{s:e,g:i}=this.dr;i.gain.setTargetAtTime(0,this.ctx.currentTime,.15),e.stop(this.ctx.currentTime+1),this.dr=null}}}};var Lp=[50,90,140,210,320,480,720,1100,1700,2600,4e3,7e3];function sT(n,t){let e=new Float32Array(2048),i=new Float32Array(2048);for(let r=0;r<2048;r++)e[r]=(n[r]||0)*(.5-.5*Math.cos(2*Math.PI*Math.min(r+2048/4,2047)/2047));for(let r=1,a=0;r<2048;r++){let o=1024;for(;a&o;o>>=1)a^=o;a^=o,r<a&&([e[r],e[a]]=[e[a],e[r]])}for(let r=2;r<=2048;r<<=1){let a=-2*Math.PI/r,o=Math.cos(a),l=Math.sin(a);for(let c=0;c<2048;c+=r){let h=1,u=0;for(let d=0;d<r/2;d++){let f=c+d,p=f+r/2,x=e[p]*h-i[p]*u,_=e[p]*u+i[p]*h;e[p]=e[f]-x,i[p]=i[f]-_,e[f]+=x,i[f]+=_;let g=h*o-u*l;u=h*l+u*o,h=g}}}let s=[];for(let r=0;r<Lp.length-1;r++){let a=0,o=Math.max(1,Math.round(Lp[r]*2048/t)),l=Math.max(o+1,Math.round(Lp[r+1]*2048/t));for(let c=o;c<l;c++)a+=e[c]*e[c]+i[c]*i[c];s.push(Math.sqrt(a))}return s}var Dp=n=>{let t=Math.hypot(...n)||1;return n.map(e=>e/t)},Fu=(n,t)=>Math.hypot(...n.map((e,i)=>e-t[i])),rT=n=>n[0].map((t,e)=>n.reduce((i,s)=>i+s[e],0)/n.length),Ou=class{constructor(t){this.s=t,this.on=!1,this.cal=null,this.level=0}async start(){if(this.on)return;if(!navigator.mediaDevices?.getUserMedia)throw new Error("nomic");this.stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1}});let t=this.s.unlock();this.sr=t.sampleRate,this.src=t.createMediaStreamSource(this.stream);let e="registerProcessor('tap',class extends AudioWorkletProcessor{constructor(){super();this.b=new Float32Array(512);this.n=0}process(i){const x=i[0][0];if(x){this.b.set(x,this.n);this.n+=x.length;if(this.n>=512){this.port.postMessage({t:currentTime+x.length/sampleRate,x:this.b.slice()});this.n=0}}return true}})",i=URL.createObjectURL(new Blob([e],{type:"application/javascript"}));await t.audioWorklet.addModule(i),URL.revokeObjectURL(i),this.node=new AudioWorkletNode(t,"tap"),this.node.port.onmessage=r=>this.feed(r.data.x,r.data.t),this.src.connect(this.node);let s=t.createGain();s.gain.value=0,this.node.connect(s),s.connect(t.destination),this.buf=[],this.slow=1e-4,this.last=-1,this.pend=null,this.on=!0}stop(){this.on=!1,this.stream?.getTracks().forEach(t=>t.stop());try{this.src.disconnect(),this.node.disconnect()}catch{}}measure(t,e){let s=new Float32Array(16384),r=Math.round(e*.004);for(let b=0;b<16384&&r+b<t.length;b++)s[b]=t[r+b]*Math.exp(-b/e/.12);let a=new Float32Array(16384/2),o=new Float32Array(16384);for(let b=1,v=0;b<16384;b++){let A=8192;for(;v&A;A>>=1)v^=A;if(v^=A,b<v){let T=s[b];s[b]=s[v],s[v]=T}}for(let b=2;b<=16384;b<<=1){let v=-2*Math.PI/b,A=Math.cos(v),T=Math.sin(v);for(let m=0;m<16384;m+=b){let M=1,I=0;for(let E=0;E<b/2;E++){let U=m+E,O=U+b/2,L=s[O]*M-o[O]*I,H=s[O]*I+o[O]*M;s[O]=s[U]-L,o[O]=o[U]-H,s[U]+=L,o[U]+=H;let Y=M*A-I*T;I=M*T+I*A,M=Y}}}let l=0;for(let b=Math.ceil(70*16384/e);b<1e3*16384/e;b++)a[b]=s[b]**2+o[b]**2,a[b]>a[l]&&(l=b);{let b=0;for(let v=Math.ceil(80*16384/e);v<230*16384/e;v++)a[v]>a[b]&&a[v]>=a[v-1]&&a[v]>=a[v+1]&&(b=v);b&&a[b]>a[l]*.07&&(l=b)}let c=l*e/16384,h=Math.round(e*Math.max(.012,2/c)),u=[];for(let b=r;b+h<t.length;b+=h>>1){let v=0,A=0;for(let T=0;T<h;T++){let m=.5-.5*Math.cos(2*Math.PI*T/h),M=2*Math.PI*c*(b+T)/e;v+=t[b+T]*m*Math.cos(M),A+=t[b+T]*m*Math.sin(M)}u.push([(b+h/2)/e,10*Math.log10(v*v+A*A+1e-14)])}let d=Math.max(...u.map(b=>b[1])),f=u.findIndex(b=>b[1]===d),p=[];for(let b=f;b<u.length&&u[b][1]>d-26;b++)p.push(u[b]);p.length<3&&(p=u.slice(f,f+3));let x=p.length,_=p.reduce((b,v)=>b+v[0],0)/x,g=p.reduce((b,v)=>b+v[1],0)/x,y=p.reduce((b,v)=>b+(v[0]-_)*(v[1]-g),0)/(p.reduce((b,v)=>b+(v[0]-_)**2,0)||1);return{f:c,r:Math.max(.02,Math.min(2,y<-1?-60/y:2))}}feed(t,e){let s=this.sr;if(this.coach&&(this.rec?(this.rec.x.push(...t),this.rec.x.length>=s*.14&&this.endRec()):(this.quiet=[...this.quiet||[],...t].slice(-Math.round(s*.14)),this.quiet.length>=s*.13&&this.level<.02&&(this.room=this.quiet))),this.probe&&this.long&&(this.long.push(...t),this.long.length>s*.42)){let r=this.long;this.long=null,this.probe(this.measure(r,s))}for(let r=0;r<t.length;r+=64){let a=0;for(let l=r;l<r+64;l++)a+=t[l]*t[l];a=Math.sqrt(a/64);let o=e-(t.length-r)/s;if(this.level=Math.max(a,this.level*.97),this.pend){if(this.pend.x.push(...t.subarray(r,r+64)),this.pend.pk=Math.max(this.pend.pk,a),this.pend.x.length>=2048*.75){let l=this.pend;this.pend=null,this.emit(l)}}else if(a>(this.min||.012)&&a>this.slow*3.5&&o-this.last>.085){if(this.last=o,this.coach){let l=this.rec;l&&(l.x.length=Math.max(0,l.x.length-(t.length-r)),this.endRec()),this.rec={t:o,x:[...t.subarray(r)]},this.quiet=[]}this.probe&&!this.long&&(this.long=[...t.subarray(r)]),this.pend={t:o,x:[...t.subarray(r,r+64)],pk:a}}this.slow+=(a-this.slow)*(a>this.slow?.02:.06)}}emit(t){let e=sT(t.x,this.sr),i=Dp(e),s=null;if(this.cal){let{d:r,b:a}=this.cal,o=Dp(r.map((c,h)=>c+a[h]));s=[["d",Fu(i,r)],["b",Fu(i,a)],["both",Fu(i,o)*1.05]].sort((c,h)=>c[1]-h[1])[0][0]}this.onhit?.({t:t.t,side:s,v:i,pk:t.pk})}endRec(){let t=this.rec;this.rec=null,t.x.length>this.sr*.03&&this.coach?.({t:t.t,x:t.x.slice(0,Math.round(this.sr*.14))})}learn(t,e){return new Promise(i=>{let s=[],r=[];this.onhit=a=>{s.push(a.v),r.push(a.pk),e(s.length),s.length>=t&&(this.onhit=null,i({v:Dp(rT(s)),pk:Math.min(...r)}))}})}setCal(t,e){return this.cal={d:t.v,b:e.v},this.min=Math.max(.006,Math.min(t.pk,e.pk)*.3),this.sep=Fu(t.v,e.v),this.sep}};var ku=class{constructor(t){this.s=t,this.playing=!1}start({beats:t,bpm:e,click:i=!1,sound:s=!0,loops:r=1/0,countIn:a=0,onNote:o,onBeat:l,onEnd:c,vol:h=1}){this.stop(),this.s.unlock(),Object.assign(this,{beats:t,bpm:e,click:i,sound:s,loops:r,onNote:o,onBeat:l,onEnd:c,vol:h}),this.i=-a,this.t=this.start0=this.s.now+.3,this.playing=!0,this.ended=!1,this.tick(),this.id=setInterval(()=>this.tick(),30)}tick(){let t=this.beats.length*this.loops,e=document.hidden?1.6:.42;for(;this.playing&&this.t<this.s.now+e;){if(this.i>=t){if(!this.ended){this.ended=!0;let o=(this.t-this.s.now+.25)*1e3;this.endId=setTimeout(()=>{this.stop(!0),this.onEnd?.()},o)}return}let i=60/this.bpm,s=this.i,r=this.beats.length,a=(s%r+r)%r;s<0?(this.s.hit("clickHi",this.t,.8),this.onBeat?.({i:s,k:null,t:this.t,d:i})):(this.click&&this.s.hit(a===0?"clickHi":"click",this.t,a===0?.5:.3),this.beats[a].forEach((o,l,c)=>{if(!o)return;let h=this.t+i*l/c.length;if(this.sound)for(let u of Je(o))this.s.hit(u,h,this.vol*(a===0?1:.86));this.onNote?.({sy:o,t:h,k:a,j:l,i:s,d:i})}),this.onBeat?.({i:s,k:a,t:this.t,d:i})),this.t+=i,this.i++}}stop(t){this.playing&&(this.playing=!1,clearInterval(this.id),clearTimeout(this.endId),t||this.s.stopAll())}},Vl=class{constructor(t,{loose:e=!1,auto:i=!1}={}){this.n=t.map(s=>({...s,need:Je(s.sy),got:{}})),this.loose=e,this.auto=i,this.off=0,this.diffs=[],this.extra=0,this.win=Math.min(.2,(t[0]?.d||1)*.42)}near(t,e){let i=null,s=9;for(let r of this.n){if(r.got[t]||!r.need.some(o=>xn(o)===t))continue;let a=Math.abs(e-r.t);a<s&&(s=a,i=r)}return i&&s<=this.winOf(i)*(this.auto&&!this.diffs.length?1.6:1)?i:null}winOf(t){return Math.min(.2,t.d*.46)}hit(t,e,i){i-=this.off;let s=this.near(t,i);if(!s)return this.extra++,null;let r=s.need.find(l=>xn(l)===t),a=i-s.t,o=!e||this.loose||e===r;if(s.got[t]={dt:a,right:o},this.diffs.push(a),this.auto&&s.need.length===Object.keys(s.got).length){let l=[...this.diffs].slice(-7).sort((c,h)=>c-h);this.off+=l[l.length>>1]*.5,this.off=Math.max(-.1,Math.min(.3,this.off)),this.diffs=this.diffs.map(c=>c*.5)}return{x:s,dt:a,right:o,want:r,full:s.need.every(l=>s.got[xn(l)])}}heard(t,e){let i=e-this.off,s=null,r=this.win*(this.diffs.length?1:1.6);for(let c of this.n){if(Object.keys(c.got).length)continue;let h=Math.abs(i-c.t);h<r&&(r=h,s=c)}if(!s)return this.extra++,null;let a=s.need.map(xn),o=t==="any"||t==="both"||a.includes(t),l;for(let c of a)l=this.hit(c,null,e);for(let c of a)s.got[c].right=o;return{...l,x:s,right:o,full:!0,want:s.need[0]}}score(){let t=0,e=0;for(let r of this.n){let a=r.need.map(l=>r.got[xn(l)]),o=a.reduce((l,c)=>l+(c?c.right?1:.5:0),0)/a.length;t+=o,o===1&&e++}let i=Math.max(0,t/this.n.length-Math.max(0,this.extra-this.n.length*.15)/this.n.length*.5),s=[...this.diffs].sort((r,a)=>r-a);return{p:i,on:e,of:this.n.length,lean:s.length>5?s[s.length>>1]:0,stars:i>=.88?3:i>=.7?2:i>=.45?1:0,wrong:this.n.filter(r=>Object.values(r.got).some(a=>!a.right)).length}}},xn=n=>n==="ghe"||n==="ka"?"b":n==="clap"?"c":"d";var En=[{id:"hello",menu:"Starters",heat:1,title:"Meet your dabbas",line:"Which hand, which drum, and how to sit.",mins:2,steps:[{t:"watch",demo:"na",h:"Small one on the right",p:["The small dabba is your <b>dayan</b>. Your right hand plays it.","It makes the high, bright sounds.","Sit cross-legged with both dabbas in front of you, close enough that your elbows stay loose."]},{t:"try",bol:"na",n:4,any:"d",h:"Tap the small dabba",p:["Anywhere on it is fine for now."]},{t:"watch",demo:"ghe",h:"Big one on the left",p:["The big dabba is your <b>bayan</b>. Your left hand plays it.","It makes the bass."]},{t:"try",bol:"ghe",n:4,any:"b",h:"Tap the big dabba",p:["Let your fingers bounce off, like the tape is hot."]},{t:"play",h:"Left, right",p:["Follow the lids. Hit each one as it reaches the ring."],pat:"ghe na ghe na ghe na ghe na",loops:2,bpm:60,loose:!0}]},{id:"na",menu:"Starters",heat:1,title:"Na",line:"The sharp one. Index finger, right on the rim.",mins:3,steps:[{t:"watch",demo:"na",h:"Na lives on the rim",p:["Rest your ring finger lightly near the edge of the black circle. It stays there.","Snap your <b>index finger</b> onto the rim.","Lift it at once. If the finger stays, the sound dies."]},{t:"try",bol:"na",n:6,h:"Six clean Nas",p:["Tap the outer rim of the small dabba."]},{t:"play",h:"Na on the beat",p:["Say \u201Cna\u201D out loud every time you hit. Tabla players learn with their mouth first."],pat:"na na na na na - na -",loops:2,bpm:66}]},{id:"ghe-ka",menu:"Starters",heat:1,title:"Ghe and Ka",line:"One rings, one stops. Both on the big dabba.",mins:4,steps:[{t:"watch",demo:"ghe",h:"Ghe rings",p:["Rest your wrist on the near side of the big dabba.","Arch your hand. Strike past the black circle with the <b>tips of your middle and ring fingers</b>, then bounce off.","Keep the wrist light. A heavy wrist kills the ring."]},{t:"try",bol:"ghe",n:5,h:"Five bouncy Ghes",p:["Tap the big dabba outside the black circle."]},{t:"watch",demo:"ka",h:"Ka stops",p:["Drop the whole hand flat on the big dabba and <b>leave it there</b>.","You want a dry slap with no ring at all."]},{t:"try",bol:"ka",n:5,h:"Five flat Kas",p:["Tap the black circle on the big dabba."]},{t:"play",h:"Ring, ring, stop",p:["Two open, one closed, one rest."],pat:"ghe ghe ka - ghe ghe ka -",loops:2,bpm:66}]},{id:"dha",menu:"Starters",heat:2,title:"Dha",line:"Both hands at once. The biggest sound on the tabla.",mins:3,steps:[{t:"watch",demo:"dha",h:"Na plus Ghe makes Dha",p:["Play Na with the right and Ghe with the left <b>at the same moment</b>.","If you hear \u201Cgh-na\u201D one hand is late. Slow down until it is one sound."]},{t:"try",bol:"dha",n:6,h:"Six Dhas",p:["Hit both together. On a phone use two thumbs.","With a mouse, use the Dha button under the dabbas."]},{t:"play",h:"Dha, then Na",p:["The left hand rests on every Na."],pat:"dha na dha na dha dha na -",loops:2,bpm:66}]},{id:"tin-te",menu:"Starters",heat:2,title:"Tin, Dhin and Te",line:"A soft ring, a deep ring and a dead stop.",mins:5,steps:[{t:"watch",demo:"tin",h:"Tin is a quieter Na",p:["Same finger, but move in from the rim to the clear part of the lid.","Touch it <b>gently</b>. Tin should hum."]},{t:"try",bol:"tin",n:5,h:"Five soft Tins",p:["Tap between the rim and the black circle."]},{t:"watch",demo:"dhin",h:"Add Ghe and it is Dhin",p:["Right hand plays Tin, left hand plays Ghe."]},{t:"watch",demo:"te",h:"Te does not ring",p:["Middle, ring and little fingers land flat on the black circle and <b>stay</b>.","A dry tick is what you want."]},{t:"try",bol:"te",n:5,h:"Five dry Tes",p:["Tap the black circle on the small dabba."]},{t:"play",h:"All three",p:["Take it slowly. You can drop the speed after this run."],pat:"dhin dhin te - tin tin te -",loops:2,bpm:60}]},{id:"tun",menu:"Starters",heat:1,title:"Tun",line:"Open and round. The stroke that lets go.",mins:3,steps:[{t:"watch",demo:"tun",h:"Tun is the opposite of Te",p:["Same place, the middle of the black circle, but use <b>only the index finger</b> and take it straight off.","Nothing else touches the dabba. If your ring finger rests on the lid, it can\u2019t ring."]},{t:"try",bol:"tun",n:5,h:"Five open Tuns",p:["Tap the middle of the small dabba, or press the Tun button."]},{t:"ear",set:["te","tun","na"],n:5,h:"Closed or open?",p:["Listen, then pick what you heard."]},{t:"play",h:"Stop, then let go",p:["Two dry Tes, then one round Tun."],pat:"te te tun - te te tun na",loops:2,bpm:66}]},{id:"taal",menu:"Mains",heat:1,title:"Keep time with your hands",line:"Clap, wave and count before you play.",mins:3,steps:[{t:"read",h:"A taal is a loop",p:["Every rhythm in this music is a circle of beats. Beat one is called <b>sam</b>, and everyone lands on it together.","You <b>clap</b> on the strong beats. That is taali.","On the light beat you <b>wave</b>, palm up, without a sound. That is khaali."],wheel:"keherwa"},{t:"play",clap:!0,h:"Clap on one, wave on five",p:["Put the dabbas aside. Press Clap (or space) on beat one of eight. On five, wave and press nothing."],pat:"x - - - - - - -",loops:4,bpm:96,taal:"keherwa"}]},{id:"dadra",menu:"Mains",heat:2,title:"Dadra",line:"Six beats. Your first real taal.",mins:5,taal:"dadra",steps:[{t:"watch",pat:"dha dhin na",h:"First half: Dha Dhin Na",p:["Left hand plays on Dha and Dhin, rests on Na.","Say it: <b>dha dhin na</b>, dha dhin na."],bpm:72},{t:"play",h:"Loop the first half",p:["Three beats, four times round."],pat:"dha dhin na",loops:4,bpm:60},{t:"watch",pat:"dha tin na",h:"Second half: Dha Tin Na",p:["Now the middle beat loses its bass. Dhin becomes <b>Tin</b>.","That gap in the bass is the khaali."],bpm:72},{t:"play",h:"The whole of Dadra",p:["Six beats round and round. Lean on the first Dha."],pat:"dha dhin na dha tin na",loops:3,bpm:66}]},{id:"keherwa",menu:"Mains",heat:2,title:"Keherwa",line:"Eight beats. The film song groove.",mins:6,taal:"keherwa",steps:[{t:"watch",pat:"dha ge na ti",h:"First half: Dha Ge Na Ti",p:["<b>Ge</b> is Ghe on its own. <b>Ti</b> is a single dry Te.","Players shorten the names so they can say them fast."],bpm:80},{t:"play",h:"Loop the first half",p:["Four beats, three times round."],pat:"dha ge na ti",loops:3,bpm:66},{t:"watch",pat:"na ka dhin na",h:"Second half: Na Ka Dhin Na",p:["The left hand slaps flat on <b>Ka</b>, then comes back open on Dhin."],bpm:80},{t:"play",h:"Loop the second half",p:["Mind the Ka. Hand stays down."],pat:"na ka dhin na",loops:3,bpm:66},{t:"play",h:"The whole of Keherwa",p:["Now hum any film song over it."],pat:"dha ge na ti na ka dhin na",loops:3,bpm:76}]},{id:"teental",menu:"Mains",heat:3,title:"Teental",line:"Sixteen beats in four rows of four.",mins:7,taal:"teental",steps:[{t:"read",h:"Four rows, one odd one out",p:["Rows one, two and four are nearly the same: Dha Dhin Dhin Dha.","Row three drops the bass: <b>Dha Tin Tin Ta</b>. That is where you wave.","The bass comes back on beat 14 and carries you home to sam."],wheel:"teental"},{t:"play",h:"Row one",p:["Dha Dhin Dhin Dha."],pat:"dha dhin dhin dha",loops:3,bpm:72},{t:"play",h:"Rows three and four",p:["Listen for the bass leaving, then coming back."],pat:"dha tin tin ta ta dhin dhin dha",loops:2,bpm:66},{t:"play",h:"All sixteen",p:["Two full rounds. Land on sam."],pat:"dha dhin dhin dha dha dhin dhin dha dha tin tin ta ta dhin dhin dha",loops:2,bpm:76}]},{id:"terekite",menu:"Sides",heat:3,title:"Te Re Ki Te",line:"Four strokes in one beat. Tabla\u2019s drum roll.",mins:6,steps:[{t:"watch",pat:"te re ki te",h:"One hand, then the other",p:["<b>Te</b>: last three fingers, right hand. <b>Re</b>: index finger, same spot. <b>Ki</b>: a flat Ka with the left. <b>Te</b>: last three fingers again.","Every stroke is dry. You\u2019ll also see it written tirakita."],bpm:84},{t:"play",h:"One stroke per beat",p:["Boring on purpose. Your fingers need to learn the order."],pat:"te re ki te",loops:4,bpm:76},{t:"play",h:"Two per beat",p:["Same strokes, twice as close."],pat:"tere kite tere kite",loops:3,bpm:60},{t:"watch",pat:"terekite dha terekite dha",h:"Now all four in one beat",p:["Say it as one word: <b>terekite</b>. Then land on Dha."],bpm:50},{t:"play",h:"Roll into Dha",p:["If it smears, slow down. Clean beats fast."],pat:"terekite dha terekite dha",loops:3,bpm:44}]},{id:"dugun",menu:"Sides",heat:2,title:"Double speed",line:"Same taal, twice in the same time.",mins:5,taal:"keherwa",steps:[{t:"read",h:"Ekgun and dugun",p:["Playing one bol per beat is <b>ekgun</b>. Two bols per beat is <b>dugun</b>.","The beat never moves. Only your hands get busier."],wheel:"keherwa"},{t:"play",h:"Single speed",p:["Get comfortable. Feel where the click sits."],pat:"dha ge na ti na ka dhin na",loops:2,bpm:66},{t:"watch",pat:"dhage nati naka dhinna",h:"Double speed",p:["The whole taal now fits in four clicks."],bpm:60},{t:"play",h:"Your turn at double",p:["Keep it light. Tense hands can\u2019t go fast."],pat:"dhage nati naka dhinna",loops:3,bpm:50},{t:"play",h:"Switch gears",p:["Once slow, then twice fast. The click stays put."],pat:"dha ge na ti na ka dhin na dhage nati naka dhinna dhage nati naka dhinna",loops:1,bpm:54}]},{id:"bend",menu:"Sides",heat:2,title:"Bend the bass",line:"The swoop that makes a bayan talk.",mins:3,steps:[{t:"watch",demo:"ghe",bend:!0,h:"Press after you hit",p:["Play Ghe. While it rings, lean the heel of your hand in and slide it a little towards the black circle.","The note climbs. Players call this <b>meend</b>.","Tape barely stretches, so your dabba won\u2019t do much of this. Learn the move here and it\u2019s ready when you meet a real bayan."]},{t:"bend",n:4,h:"Four bends",p:["Hit the big dabba and <b>drag up</b> before you let go. On a keyboard, press G."]},{t:"play",h:"Bend inside a groove",p:["Play straight first. Then bend whichever Ge you like."],pat:"dha - ge ge na - ge ge",loops:2,bpm:66}]},{id:"ear",menu:"Sides",heat:2,title:"Train your ears",line:"Hear a stroke, name it.",mins:4,steps:[{t:"ear",set:["na","ghe","dha"],n:5,h:"High, low or both?",p:["Listen, then pick what you heard."]},{t:"ear",set:["na","tin","tun","te"],n:6,h:"All on the small one",p:["Na is sharp, Tin is soft, Tun is round, Te is dry."]},{t:"ear",set:["dha","dhin","ghe","ka"],n:6,h:"Who\u2019s playing bass?",p:["Dha has a sharp Na on top. Dhin has a soft Tin."]},{t:"ear",phrases:["dha dhin na","dha tin na","na ka dhin na","dha ge na ti"],n:5,h:"Name the phrase",p:["Listen to the whole phrase before you choose."]}]},{id:"rupak",menu:"More mains",heat:2,title:"Rupak",line:"Seven beats that start with a wave.",mins:5,taal:"rupak",steps:[{t:"read",h:"Three, two, two",p:["Most taals open with a clap. Rupak opens with <b>khaali</b>, the wave.","So the first three beats have no bass: Tin Tin Na.","Count it: <b>one two three</b>, one two, one two."],wheel:"rupak"},{t:"play",h:"The light part",p:["Right hand only."],pat:"tin tin na",loops:3,bpm:66},{t:"play",h:"The heavy part",p:["Bass on every Dhin."],pat:"dhin na dhin na",loops:3,bpm:66},{t:"play",h:"All seven",p:["It will feel like it\u2019s missing a beat. It isn\u2019t."],pat:"tin tin na dhin na dhin na",loops:3,bpm:72}]},{id:"jhaptal",menu:"More mains",heat:3,title:"Jhaptal",line:"Ten beats: two, three, two, three.",mins:5,taal:"jhaptal",steps:[{t:"read",h:"Short, long, short, long",p:["Dhin Na. Dhin Dhin Na. Tin Na. Dhin Dhin Na.","The third group loses its bass, so that\u2019s where you wave."],wheel:"jhaptal"},{t:"play",h:"First five",p:["Two, then three."],pat:"dhin na dhin dhin na",loops:3,bpm:66},{t:"play",h:"Second five",p:["Same shape, but it starts with a dry Tin."],pat:"tin na dhin dhin na",loops:3,bpm:66},{t:"play",h:"All ten",p:["Lean on beats one, three and eight."],pat:"dhin na dhin dhin na tin na dhin dhin na",loops:2,bpm:72}]},{id:"ektaal",menu:"More mains",heat:3,title:"Ektaal",line:"Twelve beats, with your new roll inside.",mins:6,taal:"ektaal",steps:[{t:"read",h:"Six pairs",p:["Twelve beats in six pairs of two.","Beats four and ten are a full <b>terekite</b>. Learn that lesson first if you skipped it."],wheel:"ektaal"},{t:"play",h:"First half",p:["Start slow. The roll sets your top speed."],pat:"dhin dhin dhage terekite tun na",loops:2,bpm:42},{t:"play",h:"Second half",p:["Kat is a firm Ka."],pat:"kat ta dhage terekite dhin na",loops:2,bpm:42},{t:"play",h:"All twelve",p:["Breathe on the pairs."],pat:"dhin dhin dhage terekite tun na kat ta dhage terekite dhin na",loops:2,bpm:44}]},{id:"kaida",menu:"Chef\u2019s special",heat:3,title:"Your first kaida",line:"The theme most students are taught first.",mins:7,taal:"teental",steps:[{t:"watch",pat:"dha dha te te dha dha tun na",h:"Dha Dha Te Te",p:["A kaida is a theme you practise, then vary. This one comes from Delhi.","For the two Tes, use the last three fingers first, then the index finger.","<b>Tun</b> is an open tap in the middle of the black circle."],bpm:88},{t:"play",h:"The open line",p:["Keep every beat the same length."],pat:"dha dha te te dha dha tun na",loops:2,bpm:70},{t:"watch",pat:"ta ta te te dha dha dhin na",h:"Now without the bass",p:["The line repeats, but starts with <b>Ta Ta</b>, so the left hand stays quiet."],bpm:88},{t:"play",h:"Both lines",p:["Sixteen beats. This is real tabla repertoire, on leftovers."],pat:"dha dha te te dha dha tun na ta ta te te dha dha dhin na",loops:2,bpm:76}]},{id:"palta",menu:"Chef\u2019s special",heat:3,title:"Vary the kaida",line:"Same words, new sentence.",mins:6,taal:"teental",steps:[{t:"watch",pat:"dha dha te te dha dha te te",h:"A palta rearranges",p:["Kaida means rule. You may <b>only use bols from the theme</b>.","Here you say Dha Dha Te Te twice before finishing the line."],bpm:96},{t:"play",h:"The open half",p:["Two repeats, then the ending you know."],pat:"dha dha te te dha dha te te dha dha te te dha dha tun na",loops:1,bpm:76},{t:"play",h:"The closed half",p:["Same again without the bass, until it returns for the last eight."],pat:"ta ta te te ta ta te te dha dha te te dha dha dhin na",loops:1,bpm:76},{t:"play",h:"Theme, then palta",p:["Thirty-two beats. Take your time."],pat:"dha dha te te dha dha tun na ta ta te te dha dha dhin na dha dha te te dha dha te te dha dha te te dha dha tun na",loops:1,bpm:80}]},{id:"tihai",menu:"Chef\u2019s special",heat:3,title:"End with a tihai",line:"Say it three times and land on one.",mins:6,taal:"teental",steps:[{t:"watch",pat:"te te dha te te dha te te dha",h:"Three times, then stop",p:["A tihai is one phrase played <b>three times</b>, timed so the last stroke is sam.","Ours is Te Te Dha. It\u2019s how players finish, and how you know when to clap."],bpm:96},{t:"play",h:"Just the tihai",p:["Nine beats. The third Dha is the full stop."],pat:"te te dha te te dha te te dha - - -",loops:2,bpm:76},{t:"play",h:"Teental into tihai",p:["Eight beats of theka, then start the tihai on beat nine. The last Dha lands on the next sam."],pat:"dha dhin dhin dha dha dhin dhin dha te te dha te te dha te te dha - - -",loops:1,bpm:80}]},{id:"fills",menu:"Dessert",heat:2,title:"Fills",line:"Small changes that stop it sounding like a machine.",mins:5,taal:"keherwa",steps:[{t:"watch",pat:"dha ge na ti na ka dhin tete",h:"Change one beat",p:["Keep Keherwa going and swap the last Na for a quick <b>tete</b>.","Two dry taps tell everyone the next round is coming. This fill is ours. Make up your own later."],bpm:88},{t:"play",h:"Plain, then filled",p:["One straight round, one with the fill."],pat:"dha ge na ti na ka dhin na dha ge na ti na ka dhin tete",loops:2,bpm:70},{t:"play",h:"A bigger one",p:["Roll into sam with terekite."],pat:"dha ge na ti na ka dhin na dha ge na ti na ka dhin terekite",loops:1,bpm:50}]},{id:"concert",menu:"Dessert",heat:3,title:"Your first solo",line:"Theka, kaida, tihai. Ninety seconds, start to finish.",mins:6,taal:"teental",steps:[{t:"read",h:"How a solo goes",p:["Open with the theka so people hear the cycle. Play your theme. Finish with a tihai that lands on sam.","You already know every bit of this. Put the phone where someone can watch."],wheel:"teental"},{t:"play",h:"The rehearsal",p:["Theka and kaida only."],pat:"dha dhin dhin dha dha dhin dhin dha dha tin tin ta ta dhin dhin dha dha dha te te dha dha tun na ta ta te te dha dha dhin na",loops:1,bpm:80},{t:"play",h:"The performance",p:["Theka, kaida, half a theka, tihai. Then take a bow."],pat:"dha dhin dhin dha dha dhin dhin dha dha tin tin ta ta dhin dhin dha dha dha te te dha dha tun na ta ta te te dha dha dhin na dha dhin dhin dha dha dhin dhin dha te te dha te te dha te te dha - - -",loops:1,bpm:88}]}];var qr=typeof self<"u"?self:{};function Hr(){throw Error("Invalid UTF8")}function p_(n,t){return t=String.fromCharCode.apply(null,t),n==null?t:n+t}var Bu,Np,aT=typeof TextDecoder<"u",oT,lT=typeof TextEncoder<"u";function Ax(n){if(lT)n=(oT||=new TextEncoder).encode(n);else{let e=0,i=new Uint8Array(3*n.length);for(let s=0;s<n.length;s++){var t=n.charCodeAt(s);if(t<128)i[e++]=t;else{if(t<2048)i[e++]=t>>6|192;else{if(t>=55296&&t<=57343){if(t<=56319&&s<n.length){let r=n.charCodeAt(++s);if(r>=56320&&r<=57343){t=1024*(t-55296)+r-56320+65536,i[e++]=t>>18|240,i[e++]=t>>12&63|128,i[e++]=t>>6&63|128,i[e++]=63&t|128;continue}s--}t=65533}i[e++]=t>>12|224,i[e++]=t>>6&63|128}i[e++]=63&t|128}}n=e===i.length?i:i.subarray(0,e)}return n}var fm,ju;t:{for(Up=["CLOSURE_FLAGS"],zu=qr,Gu=0;Gu<Up.length;Gu++)if((zu=zu[Up[Gu]])==null){ju=null;break t}ju=zu}var Up,zu,Gu,jl,m_=ju&&ju[610401301];fm=m_!=null&&m_;var g_=qr.navigator;function qp(n){return!!fm&&!!jl&&jl.brands.some((({brand:t})=>t&&t.indexOf(n)!=-1))}function Ei(n){var t;return(t=qr.navigator)&&(t=t.userAgent)||(t=""),t.indexOf(n)!=-1}function dr(){return!!fm&&!!jl&&jl.brands.length>0}function Fp(){return dr()?qp("Chromium"):(Ei("Chrome")||Ei("CriOS"))&&!(!dr()&&Ei("Edge"))||Ei("Silk")}function pm(n){return pm[" "](n),n}jl=g_&&g_.userAgentData||null,pm[" "]=function(){};var cT=!dr()&&(Ei("Trident")||Ei("MSIE"));!Ei("Android")||Fp(),Fp(),Ei("Safari")&&(Fp()||!dr()&&Ei("Coast")||!dr()&&Ei("Opera")||!dr()&&Ei("Edge")||(dr()?qp("Microsoft Edge"):Ei("Edg/"))||dr()&&qp("Opera"));var Ex={},$l=null;function hT(n){let t=n.length,e=3*t/4;e%3?e=Math.floor(e):"=.".indexOf(n[t-1])!=-1&&(e="=.".indexOf(n[t-2])!=-1?e-2:e-1);let i=new Uint8Array(e),s=0;return(function(r,a){function o(c){for(;l<r.length;){let h=r.charAt(l++),u=$l[h];if(u!=null)return u;if(!/^[\s\xa0]*$/.test(h))throw Error("Unknown base64 encoding at char: "+h)}return c}Rx();let l=0;for(;;){let c=o(-1),h=o(0),u=o(64),d=o(64);if(d===64&&c===-1)break;a(c<<2|h>>4),u!=64&&(a(h<<4&240|u>>2),d!=64&&a(u<<6&192|d))}})(n,(function(r){i[s++]=r})),s!==e?i.subarray(0,s):i}function Rx(){if(!$l){$l={};var n="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),t=["+/=","+/","-_=","-_.","-_"];for(let e=0;e<5;e++){let i=n.concat(t[e].split(""));Ex[e]=i;for(let s=0;s<i.length;s++){let r=i[s];$l[r]===void 0&&($l[r]=s)}}}}var Cx=typeof Uint8Array<"u",Ix=!cT&&typeof btoa=="function";function __(n){if(!Ix){var t;t===void 0&&(t=0),Rx(),t=Ex[t];var e=Array(Math.floor(n.length/3)),i=t[64]||"";let l=0,c=0;for(;l<n.length-2;l+=3){var s=n[l],r=n[l+1],a=n[l+2],o=t[s>>2];s=t[(3&s)<<4|r>>4],r=t[(15&r)<<2|a>>6],a=t[63&a],e[c++]=o+s+r+a}switch(o=0,a=i,n.length-l){case 2:a=t[(15&(o=n[l+1]))<<2]||i;case 1:n=n[l],e[c]=t[n>>2]+t[(3&n)<<4|o>>4]+a+i}return e.join("")}for(t="",e=0,i=n.length-10240;e<i;)t+=String.fromCharCode.apply(null,n.subarray(e,e+=10240));return t+=String.fromCharCode.apply(null,e?n.subarray(e):n),btoa(t)}var x_=/[-_.]/g,uT={"-":"+",_:"/",".":"="};function dT(n){return uT[n]||""}function Px(n){if(!Ix)return hT(n);x_.test(n)&&(n=n.replace(x_,dT)),n=atob(n);let t=new Uint8Array(n.length);for(let e=0;e<n.length;e++)t[e]=n.charCodeAt(e);return t}function ic(n){return Cx&&n!=null&&n instanceof Uint8Array}var no={};function Yr(){return fT||=new zs(null,no)}function mm(n){Lx(no);var t=n.g;return(t=t==null||ic(t)?t:typeof t=="string"?Px(t):null)==null?t:n.g=t}var zs=class{h(){return new Uint8Array(mm(this)||0)}constructor(n,t){if(Lx(t),this.g=n,n!=null&&n.length===0)throw Error("ByteString should be constructed with non-empty values")}},fT,pT;function Lx(n){if(n!==no)throw Error("illegal external caller")}function Dx(n,t){n.__closure__error__context__984382||(n.__closure__error__context__984382={}),n.__closure__error__context__984382.severity=t}function Yp(n){return Dx(n=Error(n),"warning"),n}var ld=typeof Symbol=="function"&&typeof Symbol()=="symbol",mT=new Set;function sc(n,t,e=!1,i=!1){return n=typeof Symbol=="function"&&typeof Symbol()=="symbol"?i&&Symbol.for&&n?Symbol.for(n):n!=null?Symbol(n):Symbol():t,e&&mT.add(n),n}var gT=sc("jas",void 0,!0,!0),y_=sc(void 0,"0di"),Op=sc(void 0,"2ex"),Hl=sc(void 0,"1oa",!0),io=sc(void 0,Symbol(),!0),Gt=ld?gT:"Ga",Nx={Ga:{value:0,configurable:!0,writable:!0,enumerable:!1}},Ux=Object.defineProperties;function cd(n,t){ld||Gt in n||Ux(n,Nx),n[Gt]|=t}function un(n,t){ld||Gt in n||Ux(n,Nx),n[Gt]=t}function fo(n){return cd(n,34),n}function _T(n,t){un(t,-30975&(0|n))}function Zp(n,t){un(t,-30941&(34|n))}function gm(){return typeof BigInt=="function"}function ti(n){return Array.prototype.slice.call(n)}var _m,rc={},Fx={};function v_(n){return!(!n||typeof n!="object"||n.Ia!==Fx)}function xm(n){return n!==null&&typeof n=="object"&&!Array.isArray(n)&&n.constructor===Object}function ym(n,t){if(n!=null){if(typeof n=="string")n=n?new zs(n,no):Yr();else if(n.constructor!==zs)if(ic(n))n=n.length?new zs(new Uint8Array(n),no):Yr();else{if(!t)throw Error();n=void 0}}return n}function Qu(n){return!(!Array.isArray(n)||n.length)&&!!(1&(0|n[Gt]))}var b_=[];function yr(n){if(2&n)throw Error()}un(b_,55),_m=Object.freeze(b_);var td=class n{constructor(t,e,i){this.l=0,this.g=t,this.h=e,this.m=i}next(){if(this.l<this.g.length){let t=this.g[this.l++];return{done:!1,value:this.h?this.h.call(this.m,t):t}}return{done:!0,value:void 0}}[Symbol.iterator](){return new n(this.g,this.h,this.m)}};function vm(n){return io?n[io]:void 0}var xT=Object.freeze({});function hd(n){return n.Qa=!0,n}var yT=hd((n=>typeof n=="number")),M_=hd((n=>typeof n=="string")),vT=hd((n=>typeof n=="boolean")),ud=typeof qr.BigInt=="function"&&typeof qr.BigInt(0)=="bigint",Kp=hd((n=>ud?n>=MT&&n<=wT:n[0]==="-"?S_(n,bT):S_(n,ST))),bT=Number.MIN_SAFE_INTEGER.toString(),MT=ud?BigInt(Number.MIN_SAFE_INTEGER):void 0,ST=Number.MAX_SAFE_INTEGER.toString(),wT=ud?BigInt(Number.MAX_SAFE_INTEGER):void 0;function S_(n,t){if(n.length>t.length)return!1;if(n.length<t.length||n===t)return!0;for(let e=0;e<n.length;e++){let i=n[e],s=t[e];if(i>s)return!1;if(i<s)return!0}}var TT=typeof Uint8Array.prototype.slice=="function",Ox,Ue=0,Qe=0;function w_(n){let t=n>>>0;Ue=t,Qe=(n-t)/4294967296>>>0}function so(n){if(n<0){w_(-n);let[t,e]=wm(Ue,Qe);Ue=t>>>0,Qe=e>>>0}else w_(n)}function bm(n){let t=Ox||=new DataView(new ArrayBuffer(8));t.setFloat32(0,+n,!0),Qe=0,Ue=t.getUint32(0,!0)}function Mm(n,t){let e=4294967296*t+(n>>>0);return Number.isSafeInteger(e)?e:Ql(n,t)}function Sm(n,t){let e=2147483648&t;return e&&(t=~t>>>0,(n=1+~n>>>0)==0&&(t=t+1>>>0)),typeof(n=Mm(n,t))=="number"?e?-n:n:e?"-"+n:n}function Ql(n,t){if(n>>>=0,(t>>>=0)<=2097151)var e=""+(4294967296*t+n);else gm()?e=""+(BigInt(t)<<BigInt(32)|BigInt(n)):(n=(16777215&n)+6777216*(e=16777215&(n>>>24|t<<8))+6710656*(t=t>>16&65535),e+=8147497*t,t*=2,n>=1e7&&(e+=n/1e7>>>0,n%=1e7),e>=1e7&&(t+=e/1e7>>>0,e%=1e7),e=t+T_(e)+T_(n));return e}function T_(n){return n=String(n),"0000000".slice(n.length)+n}function dd(n){if(n.length<16)so(Number(n));else if(gm())n=BigInt(n),Ue=Number(n&BigInt(4294967295))>>>0,Qe=Number(n>>BigInt(32)&BigInt(4294967295));else{let t=+(n[0]==="-");Qe=Ue=0;let e=n.length;for(let i=t,s=(e-t)%6+t;s<=e;i=s,s+=6){let r=Number(n.slice(i,s));Qe*=1e6,Ue=1e6*Ue+r,Ue>=4294967296&&(Qe+=Math.trunc(Ue/4294967296),Qe>>>=0,Ue>>>=0)}if(t){let[i,s]=wm(Ue,Qe);Ue=i,Qe=s}}}function wm(n,t){return t=~t,n?n=1+~n:t+=1,[n,t]}var Tm=typeof BigInt=="function"?BigInt.asIntN:void 0,AT=typeof BigInt=="function"?BigInt.asUintN:void 0,Ja=Number.isSafeInteger,fd=Number.isFinite,ed=Math.trunc;function vr(n){return n==null||typeof n=="number"?n:n==="NaN"||n==="Infinity"||n==="-Infinity"?Number(n):void 0}function kx(n){return n==null||typeof n=="boolean"?n:typeof n=="number"?!!n:void 0}var ET=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;function pd(n){switch(typeof n){case"bigint":return!0;case"number":return fd(n);case"string":return ET.test(n);default:return!1}}function po(n){if(n==null)return n;if(typeof n=="string"&&n)n=+n;else if(typeof n!="number")return;return fd(n)?0|n:void 0}function Bx(n){if(n==null)return n;if(typeof n=="string"&&n)n=+n;else if(typeof n!="number")return;return fd(n)?n>>>0:void 0}function A_(n){if(n[0]==="-")return!1;let t=n.length;return t<20||t===20&&Number(n.substring(0,6))<184467}function Am(n){return n=ed(n),Ja(n)||(so(n),n=Sm(Ue,Qe)),n}function Em(n){var t=ed(Number(n));if(Ja(t))return String(t);if((t=n.indexOf("."))!==-1&&(n=n.substring(0,t)),t=n.length,!(n[0]==="-"?t<20||t===20&&Number(n.substring(0,7))>-922337:t<19||t===19&&Number(n.substring(0,6))<922337))if(dd(n),n=Ue,2147483648&(t=Qe))if(gm())n=""+(BigInt(0|t)<<BigInt(32)|BigInt(n>>>0));else{let[e,i]=wm(n,t);n="-"+Ql(e,i)}else n=Ql(n,t);return n}function nd(n){return n==null?n:typeof n=="bigint"?(Kp(n)?n=Number(n):(n=Tm(64,n),n=Kp(n)?Number(n):String(n)),n):pd(n)?typeof n=="number"?Am(n):Em(n):void 0}function RT(n){if(n==null)return n;var t=typeof n;if(t==="bigint")return String(AT(64,n));if(pd(n)){if(t==="string")return t=ed(Number(n)),Ja(t)&&t>=0?n=String(t):((t=n.indexOf("."))!==-1&&(n=n.substring(0,t)),A_(n)||(dd(n),n=Ql(Ue,Qe))),n;if(t==="number")return(n=ed(n))>=0&&Ja(n)?n:(function(e){if(e<0){so(e);var i=Ql(Ue,Qe);return e=Number(i),Ja(e)?e:i}return A_(i=String(e))?i:(so(e),Mm(Ue,Qe))})(n)}}function zx(n){if(typeof n!="string")throw Error();return n}function mo(n){if(n!=null&&typeof n!="string")throw Error();return n}function ro(n){return n==null||typeof n=="string"?n:void 0}function Rm(n,t,e,i){if(n!=null&&typeof n=="object"&&n.W===rc)return n;if(!Array.isArray(n))return e?2&i?((n=t[y_])||(fo((n=new t).u),n=t[y_]=n),t=n):t=new t:t=void 0,t;let s=e=0|n[Gt];return s===0&&(s|=32&i),s|=2&i,s!==e&&un(n,s),new t(n)}function CT(n,t,e){if(t)t:{if(!pd(t=n))throw Yp("int64");switch(typeof t){case"string":t=Em(t);break t;case"bigint":if(n=t=Tm(64,t),M_(n)){if(!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(n))throw Error(String(n))}else if(yT(n)&&!Number.isSafeInteger(n))throw Error(String(n));t=ud?BigInt(t):vT(t)?t?"1":"0":M_(t)?t.trim()||"0":String(t);break t;default:t=Am(t)}}else t=nd(n);return typeof(e=(n=t)==null?e?0:void 0:n)=="string"&&Ja(t=+e)?t:e}var IT={},PT=(function(){try{return pm(new class extends Map{constructor(){super()}}),!1}catch{return!0}})(),Yl=class{constructor(){this.g=new Map}get(t){return this.g.get(t)}set(t,e){return this.g.set(t,e),this.size=this.g.size,this}delete(t){return t=this.g.delete(t),this.size=this.g.size,t}clear(){this.g.clear(),this.size=this.g.size}has(t){return this.g.has(t)}entries(){return this.g.entries()}keys(){return this.g.keys()}values(){return this.g.values()}forEach(t,e){return this.g.forEach(t,e)}[Symbol.iterator](){return this.entries()}},LT=PT?(Object.setPrototypeOf(Yl.prototype,Map.prototype),Object.defineProperties(Yl.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),Yl):class extends Map{constructor(){super()}};function E_(n){return n}function kp(n){if(2&n.L)throw Error("Cannot mutate an immutable Map")}var Ci=class extends LT{constructor(n,t,e=E_,i=E_){super();let s=0|n[Gt];s|=64,un(n,s),this.L=s,this.S=t,this.R=e,this.Y=this.S?DT:i;for(let r=0;r<n.length;r++){let a=n[r],o=e(a[0],!1,!0),l=a[1];t?l===void 0&&(l=null):l=i(a[1],!1,!0,void 0,void 0,s),super.set(o,l)}}na(n=R_){if(this.size!==0)return this.X(n)}X(n=R_){let t=[],e=super.entries();for(var i;!(i=e.next()).done;)(i=i.value)[0]=n(i[0]),i[1]=n(i[1]),t.push(i);return t}clear(){kp(this),super.clear()}delete(n){return kp(this),super.delete(this.R(n,!0,!1))}entries(){var n=this.ma();return new td(n,NT,this)}keys(){return this.Ha()}values(){var n=this.ma();return new td(n,Ci.prototype.get,this)}forEach(n,t){super.forEach(((e,i)=>{n.call(t,this.get(i),i,this)}))}set(n,t){return kp(this),(n=this.R(n,!0,!1))==null?this:t==null?(super.delete(n),this):super.set(n,this.Y(t,!0,!0,this.S,!1,this.L))}Na(n){let t=this.R(n[0],!1,!0);n=n[1],n=this.S?n===void 0?null:n:this.Y(n,!1,!0,void 0,!1,this.L),super.set(t,n)}has(n){return super.has(this.R(n,!1,!1))}get(n){n=this.R(n,!1,!1);let t=super.get(n);if(t!==void 0){var e=this.S;return e?((e=this.Y(t,!1,!0,e,this.ra,this.L))!==t&&super.set(n,e),e):t}}ma(){return Array.from(super.keys())}Ha(){return super.keys()}[Symbol.iterator](){return this.entries()}};function DT(n,t,e,i,s,r){return n=Rm(n,i,e,r),s&&(n=gd(n)),n}function R_(n){return n}function NT(n){return[n,this.get(n)]}var UT,Gx,FT;function C_(){return UT||=new Ci(fo([]),void 0,void 0,void 0,IT)}function Cm(n,t,e,i,s){if(n!=null){if(Array.isArray(n))n=Qu(n)?void 0:s&&2&(0|n[Gt])?n:Im(n,t,e,i!==void 0,s);else if(xm(n)){let r={};for(let a in n)r[a]=Cm(n[a],t,e,i,s);n=r}else n=t(n,i);return n}}function Im(n,t,e,i,s){let r=i||e?0|n[Gt]:0,a=i?!!(32&r):void 0;i=ti(n);for(let o=0;o<i.length;o++)i[o]=Cm(i[o],t,e,a,s);return e&&((n=vm(n))&&(i[io]=ti(n)),e(r,i)),i}function OT(n){return Cm(n,Vx,void 0,void 0,!1)}function Vx(n){return n.W===rc?n.toJSON():n instanceof Ci?n.na(OT):(function(t){switch(typeof t){case"number":return isFinite(t)?t:String(t);case"bigint":return Kp(t)?Number(t):String(t);case"boolean":return t?1:0;case"object":if(t)if(Array.isArray(t)){if(Qu(t))return}else{if(ic(t))return __(t);if(t instanceof zs){let e=t.g;return e==null?"":typeof e=="string"?e:t.g=__(e)}if(t instanceof Ci)return t.na()}}return t})(n)}function Hx(n){return Im(n,Vx,void 0,void 0,!1)}function pr(n,t,e){return n=Wx(n,t[0],t[1],e?1:2),t!==Gx&&e&&cd(n,16384),n}function Wx(n,t,e,i){if(n==null){var s=96;e?(n=[e],s|=512):n=[],t&&(s=-33521665&s|(1023&t)<<15)}else{if(!Array.isArray(n))throw Error("narr");if(2048&(s=0|n[Gt]))throw Error("farr");if(64&s)return n;if(i===1||i===2||(s|=64),e&&(s|=512,e!==n[0]))throw Error("mid");t:{if(i=(e=n).length){let r=i-1;if(xm(e[r])){if((t=r-(512&(s|=256)?0:-1))>=1024)throw Error("pvtlmt");s=-33521665&s|(1023&t)<<15;break t}}if(t){if((t=Math.max(t,i-(512&s?0:-1)))>1024)throw Error("spvt");s=-33521665&s|(1023&t)<<15}}}return un(n,s),n}function Jp(n,t,e=Zp){if(n!=null){if(Cx&&n instanceof Uint8Array)return t?n:new Uint8Array(n);if(Array.isArray(n)){var i=0|n[Gt];return 2&i?n:(t&&=i===0||!!(32&i)&&!(64&i||!(16&i)),t?(un(n,-12293&(34|i)),n):Im(n,Jp,4&i?Zp:e,!0,!0))}return n.W===rc?n=2&(i=0|(e=n.u)[Gt])?n:new n.constructor(md(e,i,!0)):n instanceof Ci&&!(2&n.L)&&(e=fo(n.X(Jp)),n=new Ci(e,n.S,n.R,n.Y)),n}}function md(n,t,e){let i=e||2&t?Zp:_T,s=!!(32&t);return n=(function(r,a,o){let l=ti(r);var c=l.length;let h=256&a?l[c-1]:void 0;for(c+=h?-1:0,a=512&a?1:0;a<c;a++)l[a]=o(l[a]);if(h){a=l[a]={};for(let u in h)a[u]=o(h[u])}return(r=vm(r))&&(l[io]=ti(r)),l})(n,t,(r=>Jp(r,s,i))),cd(n,32|(e?2:0)),n}function gd(n){let t=n.u,e=0|t[Gt];return 2&e?new n.constructor(md(t,e,!1)):n}function ao(n,t){return Ws(n=n.u,0|n[Gt],t)}function Ws(n,t,e,i){if(e===-1)return null;var s=e+(512&t?0:-1);let r=n.length-1;return s>=r&&256&t?n[r][e]:i&&256&t&&(t=n[r][e])!=null?(n[s]!=null&&Op!=null&&((s=(n=pT??={})[Op]||0)>=4||(n[Op]=s+1,Dx(n=Error(),"incident"),(function(a){qr.setTimeout((()=>{throw a}),0)})(n))),t):s<=r?n[s]:void 0}function ke(n,t,e){let i=n.u,s=0|i[Gt];return yr(s),Ze(i,s,t,e),n}function Ze(n,t,e,i){let s=512&t?0:-1,r=e+s;var a=n.length-1;return r>=a&&256&t?(n[a][e]=i,t):r<=a?(n[r]=i,256&t&&e in(n=n[a])&&delete n[e],t):(i!==void 0&&(e>=(a=t>>15&1023||536870912)?i!=null&&(n[a+s]={[e]:i},un(n,t|=256)):n[r]=i),t)}function $u(n,t){let e=0|(n=n.u)[Gt],i=Ws(n,e,t),s=vr(i);return s!=null&&s!==i&&Ze(n,e,t,s),s}function Xx(n){let t=0|(n=n.u)[Gt],e=Ws(n,t,1),i=ym(e,!0);return i!=null&&i!==e&&Ze(n,t,1,i),i}function Wr(){return xT===void 0?2:4}function Xr(n,t,e,i,s){let r=n.u,a=2&(n=0|r[Gt])?1:i;s=!!s;let o=0|(i=Pm(r,n,t))[Gt];if(!(4&o)){4&o&&(i=ti(i),o=Gs(o,n),n=Ze(r,n,t,i));let l=0,c=0;for(;l<i.length;l++){let h=e(i[l]);h!=null&&(i[c++]=h)}c<l&&(i.length=c),o=Lm(o,n),e=-4097&(20|o),o=e&=-8193,un(i,o),2&o&&Object.freeze(i)}return a===1||a===4&&32&o?Bs(o)||(s=o,o|=2,o!==s&&un(i,o),Object.freeze(i)):(a===2&&Bs(o)&&(i=ti(i),o=Gs(o,n),o=mr(o,n,s),un(i,o),n=Ze(r,n,t,i)),Bs(o)||(t=o,o=mr(o,n,s),o!==t&&un(i,o))),i}function Pm(n,t,e,i){return n=Ws(n,t,e,i),Array.isArray(n)?n:_m}function Lm(n,t){return n===0&&(n=Gs(n,t)),1|n}function Bs(n){return!!(2&n)&&!!(4&n)||!!(2048&n)}function $x(n){n=ti(n);for(let t=0;t<n.length;t++){let e=n[t]=ti(n[t]);Array.isArray(e[1])&&(e[1]=fo(e[1]))}return n}function jp(n,t,e,i){let s=0|(n=n.u)[Gt];yr(s),Ze(n,s,t,(i==="0"?Number(e)===0:e===i)?void 0:e)}function go(n,t,e,i,s){yr(t);var r=!(!(64&t)&&16384&t);let a=(s=Pm(n,t,e,s))!==_m;if(r||!a){let o=r=a?0|s[Gt]:0;(!a||2&o||Bs(o)||4&o&&!(32&o))&&(s=ti(s),o=Gs(o,t),t=Ze(n,t,e,s)),o=-13&Lm(o,t),o=mr(i?-17&o:16|o,t,!0),o!==r&&un(s,o)}return s}function Bp(n,t){var e=Uy;return Nm(Dm(n=n.u),n,0|n[Gt],e)===t?t:-1}function Dm(n){if(ld)return n[Hl]??(n[Hl]=new Map);if(Hl in n)return n[Hl];let t=new Map;return Object.defineProperty(n,Hl,{value:t}),t}function qx(n,t,e,i){let s=Dm(n),r=Nm(s,n,t,e);return r!==i&&(r&&(t=Ze(n,t,r)),s.set(e,i)),t}function Nm(n,t,e,i){let s=n.get(i);if(s!=null)return s;s=0;for(let r=0;r<i.length;r++){let a=i[r];Ws(t,e,a)!=null&&(s!==0&&(e=Ze(t,e,s)),s=a)}return n.set(i,s),s}function Um(n,t,e,i){let s,r=0|n[Gt];if((i=Ws(n,r,e,i))!=null&&i.W===rc)return(t=gd(i))!==i&&Ze(n,r,e,t),t.u;if(Array.isArray(i)){let a=0|i[Gt];s=2&a?pr(md(i,a,!1),t,!0):64&a?i:pr(s,t,!0)}else s=pr(void 0,t,!0);return s!==i&&Ze(n,r,e,s),s}function Yx(n,t,e,i){let s=0|(n=n.u)[Gt];return(t=Rm(i=Ws(n,s,e,i),t,!1,s))!==i&&t!=null&&Ze(n,s,e,t),t}function Se(n,t,e,i=!1){if((t=Yx(n,t,e,i))==null)return t;if(!(2&(i=0|(n=n.u)[Gt]))){let s=gd(t);s!==t&&Ze(n,i,e,t=s)}return t}function Zx(n,t,e,i,s,r,a){n=n.u;var o=!!(2&t);let l=o?1:s;r=!!r,a&&=!o;var c=0|(s=Pm(n,t,i))[Gt];if(!(o=!!(4&c))){var h=s,u=t;let d=!!(2&(c=Lm(c,t)));d&&(u|=2);let f=!d,p=!0,x=0,_=0;for(;x<h.length;x++){let g=Rm(h[x],e,!1,u);if(g instanceof e){if(!d){let y=!!(2&(0|g.u[Gt]));f&&=!y,p&&=y}h[_++]=g}}_<x&&(h.length=_),c|=4,c=p?16|c:-17&c,un(h,c=f?8|c:-9&c),d&&Object.freeze(h)}if(a&&!(8&c||!s.length&&(l===1||l===4&&32&c))){for(Bs(c)&&(s=ti(s),c=Gs(c,t),t=Ze(n,t,i,s)),e=s,a=c,h=0;h<e.length;h++)(c=e[h])!==(u=gd(c))&&(e[h]=u);a|=8,un(e,a=e.length?-17&a:16|a),c=a}return l===1||l===4&&32&c?Bs(c)||(t=c,(c|=!s.length||16&c&&(!o||32&c)?2:2048)!==t&&un(s,c),Object.freeze(s)):(l===2&&Bs(c)&&(un(s=ti(s),c=mr(c=Gs(c,t),t,r)),t=Ze(n,t,i,s)),Bs(c)||(i=c,(c=mr(c,t,r))!==i&&un(s,c))),s}function Vs(n,t,e){let i=0|n.u[Gt];return Zx(n,i,t,e,Wr(),!1,!(2&i))}function Xt(n,t,e,i){return i==null&&(i=void 0),ke(n,e,i)}function Zl(n,t,e,i){i==null&&(i=void 0);t:{let s=0|(n=n.u)[Gt];if(yr(s),i==null){let r=Dm(n);if(Nm(r,n,s,e)!==t)break t;r.set(e,0)}else s=qx(n,s,e,t);Ze(n,s,t,i)}}function Gs(n,t){return-2049&(n=32|(2&t?2|n:-3&n))}function mr(n,t,e){return 32&t&&e||(n&=-33),n}function id(n,t,e,i){let s=0|n.u[Gt];yr(s),n=Zx(n,s,e,t,2,!0),i=i??new e,n.push(i),n[Gt]=2&(0|i.u[Gt])?-9&n[Gt]:-17&n[Gt]}function Ri(n,t){return po(ao(n,t))}function Ii(n,t){return ro(ao(n,t))}function sn(n,t){return $u(n,t)??0}function tc(n,t,e){if(e!=null&&typeof e!="boolean")throw n=typeof e,Error(`Expected boolean but got ${n!="object"?n:e?Array.isArray(e)?"array":n:"null"}: ${e}`);ke(n,t,e)}function ys(n,t,e){if(e!=null){if(typeof e!="number"||!fd(e))throw Yp("int32");e|=0}ke(n,t,e)}function Bt(n,t,e){if(e!=null&&typeof e!="number")throw Error(`Value of float/double field must be a number, found ${typeof e}: ${e}`);ke(n,t,e)}function sd(n,t,e){{let a=n.u,o=0|a[Gt];if(yr(o),e==null)Ze(a,o,t);else{var i=n=0|e[Gt],s=Bs(n),r=s||Object.isFrozen(e);for(s||(n=0),r||(e=ti(e),i=0,n=mr(n=Gs(n,o),o,!0),r=!1),n|=21,s=0;s<e.length;s++){let l=e[s],c=zx(l);Object.is(l,c)||(r&&(e=ti(e),i=0,n=mr(n=Gs(n,o),o,!0),r=!1),e[s]=c)}n!==i&&(r&&(e=ti(e),n=mr(n=Gs(n,o),o,!0)),un(e,n)),Ze(a,o,t,e)}}}function _d(n,t,e){yr(0|n.u[Gt]),Xr(n,t,ro,2,!0).push(zx(e))}function Kx(n,t){return Error(`Invalid wire type: ${n} (at position ${t})`)}function Fm(){return Error("Failed to read varint, encoding is invalid.")}function Jx(n,t){return Error(`Tried to read past the end of the data ${t} > ${n}`)}function Om(n){if(typeof n=="string")return{buffer:Px(n),N:!1};if(Array.isArray(n))return{buffer:new Uint8Array(n),N:!1};if(n.constructor===Uint8Array)return{buffer:n,N:!1};if(n.constructor===ArrayBuffer)return{buffer:new Uint8Array(n),N:!1};if(n.constructor===zs)return{buffer:mm(n)||new Uint8Array(0),N:!0};if(n instanceof Uint8Array)return{buffer:new Uint8Array(n.buffer,n.byteOffset,n.byteLength),N:!1};throw Error("Type not convertible to a Uint8Array, expected a Uint8Array, an ArrayBuffer, a base64 encoded string, a ByteString or an Array of numbers")}function km(n,t){let e,i=0,s=0,r=0,a=n.h,o=n.g;do e=a[o++],i|=(127&e)<<r,r+=7;while(r<32&&128&e);for(r>32&&(s|=(127&e)>>4),r=3;r<32&&128&e;r+=7)e=a[o++],s|=(127&e)<<r;if($r(n,o),e<128)return t(i>>>0,s>>>0);throw Fm()}function Bm(n){let t=0,e=n.g,i=e+10,s=n.h;for(;e<i;){let r=s[e++];if(t|=r,(128&r)==0)return $r(n,e),!!(127&t)}throw Fm()}function gr(n){let t=n.h,e=n.g,i=t[e++],s=127&i;if(128&i&&(i=t[e++],s|=(127&i)<<7,128&i&&(i=t[e++],s|=(127&i)<<14,128&i&&(i=t[e++],s|=(127&i)<<21,128&i&&(i=t[e++],s|=i<<28,128&i&&128&t[e++]&&128&t[e++]&&128&t[e++]&&128&t[e++]&&128&t[e++])))))throw Fm();return $r(n,e),s}function Hs(n){return gr(n)>>>0}function Qp(n){var t=n.h;let e=n.g,i=t[e],s=t[e+1],r=t[e+2];return t=t[e+3],$r(n,n.g+4),(i<<0|s<<8|r<<16|t<<24)>>>0}function tm(n){var t=Qp(n);n=2*(t>>31)+1;let e=t>>>23&255;return t&=8388607,e==255?t?NaN:n*(1/0):e==0?1401298464324817e-60*n*t:n*Math.pow(2,e-150)*(t+8388608)}function kT(n){return gr(n)}function zp(n,t,{ba:e=!1}={}){n.ba=e,t&&(t=Om(t),n.h=t.buffer,n.m=t.N,n.j=0,n.l=n.h.length,n.g=n.j)}function $r(n,t){if(n.g=t,t>n.l)throw Jx(n.l,t)}function jx(n,t){if(t<0)throw Error(`Tried to read a negative byte length: ${t}`);let e=n.g,i=e+t;if(i>n.l)throw Jx(t,n.l-e);return n.g=i,e}function Qx(n,t){if(t==0)return Yr();var e=jx(n,t);return n.ba&&n.m?e=n.h.subarray(e,e+t):(n=n.h,e=e===(t=e+t)?new Uint8Array(0):TT?n.slice(e,t):new Uint8Array(n.subarray(e,t))),e.length==0?Yr():new zs(e,no)}Ci.prototype.toJSON=void 0,Ci.prototype.Ia=Fx;var I_=[];function ty(n){var t=n.g;if(t.g==t.l)return!1;n.l=n.g.g;var e=Hs(n.g);if(t=e>>>3,!((e&=7)>=0&&e<=5))throw Kx(e,n.l);if(t<1)throw Error(`Invalid field number: ${t} (at position ${n.l})`);return n.m=t,n.h=e,!0}function qu(n){switch(n.h){case 0:n.h!=0?qu(n):Bm(n.g);break;case 1:$r(n=n.g,n.g+8);break;case 2:if(n.h!=2)qu(n);else{var t=Hs(n.g);$r(n=n.g,n.g+t)}break;case 5:$r(n=n.g,n.g+4);break;case 3:for(t=n.m;;){if(!ty(n))throw Error("Unmatched start-group tag: stream EOF");if(n.h==4){if(n.m!=t)throw Error("Unmatched end-group tag");break}qu(n)}break;default:throw Kx(n.h,n.l)}}function ac(n,t,e){let i=n.g.l,s=Hs(n.g),r=n.g.g+s,a=r-i;if(a<=0&&(n.g.l=r,e(t,n,void 0,void 0,void 0),a=r-n.g.g),a)throw Error(`Message parsing ended unexpectedly. Expected to read ${s} bytes, instead read ${s-a} bytes, either the data ended unexpectedly or the message misreported its own length`);return n.g.g=r,n.g.l=i,t}function zm(n){var t=Hs(n.g),e=jx(n=n.g,t);if(n=n.h,aT){var i,s=n;(i=Np)||(i=Np=new TextDecoder("utf-8",{fatal:!0})),t=e+t,s=e===0&&t===s.length?s:s.subarray(e,t);try{var r=i.decode(s)}catch(o){if(Bu===void 0){try{i.decode(new Uint8Array([128]))}catch{}try{i.decode(new Uint8Array([97])),Bu=!0}catch{Bu=!1}}throw!Bu&&(Np=void 0),o}}else{t=(r=e)+t,e=[];let o,l=null;for(;r<t;){var a=n[r++];a<128?e.push(a):a<224?r>=t?Hr():(o=n[r++],a<194||(192&o)!=128?(r--,Hr()):e.push((31&a)<<6|63&o)):a<240?r>=t-1?Hr():(o=n[r++],(192&o)!=128||a===224&&o<160||a===237&&o>=160||(192&(i=n[r++]))!=128?(r--,Hr()):e.push((15&a)<<12|(63&o)<<6|63&i)):a<=244?r>=t-2?Hr():(o=n[r++],(192&o)!=128||o-144+(a<<28)>>30!=0||(192&(i=n[r++]))!=128||(192&(s=n[r++]))!=128?(r--,Hr()):(a=(7&a)<<18|(63&o)<<12|(63&i)<<6|63&s,a-=65536,e.push(55296+(a>>10&1023),56320+(1023&a)))):Hr(),e.length>=8192&&(l=p_(l,e),e.length=0)}r=p_(l,e)}return r}function ey(n){let t=Hs(n.g);return Qx(n.g,t)}function xd(n,t,e){var i=Hs(n.g);for(i=n.g.g+i;n.g.g<i;)e.push(t(n.g))}var Vu=[];function BT(n){return n}var ja;function $i(n,t,e){t.g?t.m(n,t.g,t.h,e):t.m(n,t.h,e)}var Ut=class{constructor(n,t){this.u=Wx(n,t)}toJSON(){let n=!ja;try{return n&&(ja=Hx),ny(this)}finally{n&&(ja=void 0)}}l(){var n=vA;return n.g?n.l(this,n.g,n.h,!0):n.l(this,n.h,n.defaultValue,!0)}clone(){let n=this.u;return new this.constructor(md(n,0|n[Gt],!1))}N(){return!!(2&(0|this.u[Gt]))}};function ny(n){var t=n.u;{t=(n=ja(t))!==t;let c=n.length;if(c){var e=n[c-1],i=xm(e);i?c--:e=void 0;var s=n;if(i){t:{var r,a=e,o=!1;if(a)for(let h in a)isNaN(+h)?(r??={})[h]=a[h]:(i=a[h],Array.isArray(i)&&(Qu(i)||v_(i)&&i.size===0)&&(i=null),i==null&&(o=!0),i!=null&&((r??={})[h]=i));if(o||(r=a),r)for(let h in r){o=r;break t}o=null}a=o==null?e!=null:o!==e}for(;c>0&&((r=s[c-1])==null||Qu(r)||v_(r)&&r.size===0);c--)var l=!0;(s!==n||a||l)&&(t?(l||a||o)&&(s.length=c):s=Array.prototype.slice.call(s,0,c),o&&s.push(o)),l=s}else l=n}return l}function P_(n){return n?/^\d+$/.test(n)?(dd(n),new em(Ue,Qe)):null:zT||=new em(0,0)}Ut.prototype.W=rc,Ut.prototype.toString=function(){try{return ja=BT,ny(this).toString()}finally{ja=void 0}};var em=class{constructor(n,t){this.h=n>>>0,this.g=t>>>0}},zT;function L_(n){return n?/^-?\d+$/.test(n)?(dd(n),new nm(Ue,Qe)):null:GT||=new nm(0,0)}var nm=class{constructor(n,t){this.h=n>>>0,this.g=t>>>0}},GT;function Qa(n,t,e){for(;e>0||t>127;)n.g.push(127&t|128),t=(t>>>7|e<<25)>>>0,e>>>=7;n.g.push(t)}function _o(n,t){for(;t>127;)n.g.push(127&t|128),t>>>=7;n.g.push(t)}function yd(n,t){if(t>=0)_o(n,t);else{for(let e=0;e<9;e++)n.g.push(127&t|128),t>>=7;n.g.push(1)}}function ec(n,t){n.g.push(t>>>0&255),n.g.push(t>>>8&255),n.g.push(t>>>16&255),n.g.push(t>>>24&255)}function oo(n,t){t.length!==0&&(n.l.push(t),n.h+=t.length)}function mi(n,t,e){_o(n.g,8*t+e)}function Gm(n,t){return mi(n,t,2),t=n.g.end(),oo(n,t),t.push(n.h),t}function Vm(n,t){var e=t.pop();for(e=n.h+n.g.length()-e;e>127;)t.push(127&e|128),e>>>=7,n.h++;t.push(e),n.h++}function vd(n,t,e){mi(n,t,2),_o(n.g,e.length),oo(n,n.g.end()),oo(n,e)}function rd(n,t,e,i){e!=null&&(t=Gm(n,t),i(e,n),Vm(n,t))}function qi(){let n=class{constructor(){throw Error()}};return Object.setPrototypeOf(n,n.prototype),n}var Hm=qi(),iy=qi(),Wm=qi(),Xm=qi(),sy=qi(),ry=qi(),$m=qi(),ay=qi(),oy=qi(),xo=class{constructor(n,t,e){this.g=n,this.h=t,n=Hm,this.l=!!n&&e===n||!1}};function bd(n,t){return new xo(n,t,Hm)}function ly(n,t,e,i,s){rd(n,e,dy(t,i),s)}var VT=bd((function(n,t,e,i,s){return n.h===2&&(ac(n,Um(t,i,e),s),!0)}),ly),HT=bd((function(n,t,e,i,s){return n.h===2&&(ac(n,Um(t,i,e,!0),s),!0)}),ly),Md=Symbol(),qm=Symbol(),D_=Symbol(),N_=Symbol(),cy,hy;function Zr(n,t,e,i){var s=i[n];if(s)return s;(s={}).Pa=i,s.V=(function(u){switch(typeof u){case"boolean":return Gx||=[0,void 0,!0];case"number":return u>0?void 0:u===0?FT||=[0,void 0]:[-u,void 0];case"string":return[0,u];case"object":return u}})(i[0]);var r=i[1];let a=1;r&&r.constructor===Object&&(s.ga=r,typeof(r=i[++a])=="function"&&(s.la=!0,cy??=r,hy??=i[a+1],r=i[a+=2]));let o={};for(;r&&Array.isArray(r)&&r.length&&typeof r[0]=="number"&&r[0]>0;){for(var l=0;l<r.length;l++)o[r[l]]=r;r=i[++a]}for(l=1;r!==void 0;){let u;typeof r=="number"&&(l+=r,r=i[++a]);var c=void 0;if(r instanceof xo?u=r:(u=VT,a--),u?.l){r=i[++a],c=i;var h=a;typeof r=="function"&&(r=r(),c[h]=r),c=r}for(h=l+1,typeof(r=i[++a])=="number"&&r<0&&(h-=r,r=i[++a]);l<h;l++){let d=o[l];c?e(s,l,u,c,d):t(s,l,u,d)}}return i[n]=s}function uy(n){return Array.isArray(n)?n[0]instanceof xo?n:[HT,n]:[n,void 0]}function dy(n,t){return n instanceof Ut?n.u:Array.isArray(n)?pr(n,t,!1):void 0}function Ym(n,t,e,i){let s=e.g;n[t]=i?(r,a,o)=>s(r,a,o,i):s}function Zm(n,t,e,i,s){let r=e.g,a,o;n[t]=(l,c,h)=>r(l,c,h,o||=Zr(qm,Ym,Zm,i).V,a||=Km(i),s)}function Km(n){let t=n[D_];if(t!=null)return t;let e=Zr(qm,Ym,Zm,n);return t=e.la?(i,s)=>cy(i,s,e):(i,s)=>{let r=0|i[Gt];for(;ty(s)&&s.h!=4;){var a=s.m,o=e[a];if(o==null){var l=e.ga;l&&(l=l[a])&&(l=WT(l))!=null&&(o=e[a]=l)}o!=null&&o(s,i,a)||(a=(o=s).l,qu(o),o.fa?o=void 0:(l=o.g.g-a,o.g.g=a,o=Qx(o.g,l)),a=i,o&&((l=a[io])?l.push(o):a[io]=[o]))}return 16384&r&&fo(i),!0},n[D_]=t}function WT(n){let t=(n=uy(n))[0].g;if(n=n[1]){let e=Km(n),i=Zr(qm,Ym,Zm,n).V;return(s,r,a)=>t(s,r,a,i,e)}return t}function Sd(n,t,e){n[t]=e.h}function wd(n,t,e,i){let s,r,a=e.h;n[t]=(o,l,c)=>a(o,l,c,r||=Zr(Md,Sd,wd,i).V,s||=fy(i))}function fy(n){let t=n[N_];if(!t){let e=Zr(Md,Sd,wd,n);t=(i,s)=>py(i,s,e),n[N_]=t}return t}function py(n,t,e){for(var i=0|n[Gt],s=512&i?0:-1,r=n.length,a=512&i?1:0,o=r+(256&i?-1:0);a<o;a++){let l=n[a];if(l==null)continue;let c=a-s,h=U_(e,c);h&&h(t,l,c)}if(256&i){i=n[r-1];for(let l in i)s=+l,Number.isNaN(s)||(r=i[s])!=null&&(o=U_(e,s))&&o(t,r,s)}if(n=vm(n))for(oo(t,t.g.end()),e=0;e<n.length;e++)oo(t,mm(n[e])||new Uint8Array(0))}function U_(n,t){var e=n[t];if(e)return e;if((e=n.ga)&&(e=e[t])){var i=(e=uy(e))[0].h;if(e=e[1]){let s=fy(e),r=Zr(Md,Sd,wd,e).V;e=n.la?hy(r,s):(a,o,l)=>i(a,o,l,r,s)}else e=i;return n[t]=e}}function yo(n,t){if(Array.isArray(t)){var e=0|t[Gt];if(4&e)return t;for(var i=0,s=0;i<t.length;i++){let r=n(t[i]);r!=null&&(t[s++]=r)}return s<i&&(t.length=s),un(t,-12289&(5|e)),2&e&&Object.freeze(t),t}}function $n(n,t,e){return new xo(n,t,e)}function vo(n,t,e){return new xo(n,t,e)}function qn(n,t,e){Ze(n,0|n[Gt],t,e)}var XT=bd((function(n,t,e,i,s){return n.h===2&&(n=ac(n,pr([void 0,void 0],i,!0),s),yr(i=0|t[Gt]),(s=Ws(t,i,e))instanceof Ci?(2&s.L)!=0?((s=s.X()).push(n),Ze(t,i,e,s)):s.Na(n):Array.isArray(s)?(2&(0|s[Gt])&&Ze(t,i,e,s=$x(s)),s.push(n)):Ze(t,i,e,[n]),!0)}),(function(n,t,e,i,s){if(t instanceof Ci)t.forEach(((r,a)=>{rd(n,e,pr([a,r],i,!1),s)}));else if(Array.isArray(t))for(let r=0;r<t.length;r++){let a=t[r];Array.isArray(a)&&rd(n,e,pr(a,i,!1),s)}}));function my(n,t,e){if(t=(function(i){if(i==null)return i;let s=typeof i;if(s==="bigint")return String(Tm(64,i));if(pd(i)){if(s==="string")return Em(i);if(s==="number")return Am(i)}})(t),t!=null&&(typeof t=="string"&&L_(t),t!=null))switch(mi(n,e,0),typeof t){case"number":n=n.g,so(t),Qa(n,Ue,Qe);break;case"bigint":e=BigInt.asUintN(64,t),e=new nm(Number(e&BigInt(4294967295)),Number(e>>BigInt(32))),Qa(n.g,e.h,e.g);break;default:e=L_(t),Qa(n.g,e.h,e.g)}}function gy(n,t,e){(t=po(t))!=null&&t!=null&&(mi(n,e,0),yd(n.g,t))}function _y(n,t,e){(t=kx(t))!=null&&(mi(n,e,0),n.g.g.push(t?1:0))}function xy(n,t,e){(t=ro(t))!=null&&vd(n,e,Ax(t))}function yy(n,t,e,i,s){rd(n,e,dy(t,i),s)}function vy(n,t,e){(t=t==null||typeof t=="string"||ic(t)||t instanceof zs?t:void 0)!=null&&vd(n,e,Om(t).buffer)}function by(n,t,e){return(n.h===5||n.h===2)&&(t=go(t,0|t[Gt],e,!1,!1),n.h==2?xd(n,tm,t):t.push(tm(n.g)),!0)}var Os=$n((function(n,t,e){if(n.h!==1)return!1;var i=n.g;n=Qp(i);let s=Qp(i);i=2*(s>>31)+1;let r=s>>>20&2047;return n=4294967296*(1048575&s)+n,qn(t,e,r==2047?n?NaN:i*(1/0):r==0?5e-324*i*n:i*Math.pow(2,r-1075)*(n+4503599627370496)),!0}),(function(n,t,e){(t=vr(t))!=null&&(mi(n,e,1),n=n.g,(e=Ox||=new DataView(new ArrayBuffer(8))).setFloat64(0,+t,!0),Ue=e.getUint32(0,!0),Qe=e.getUint32(4,!0),ec(n,Ue),ec(n,Qe))}),qi()),dn=$n((function(n,t,e){return n.h===5&&(qn(t,e,tm(n.g)),!0)}),(function(n,t,e){(t=vr(t))!=null&&(mi(n,e,5),n=n.g,bm(t),ec(n,Ue))}),$m),$T=vo(by,(function(n,t,e){if((t=yo(vr,t))!=null)for(let a=0;a<t.length;a++){var i=n,s=e,r=t[a];r!=null&&(mi(i,s,5),i=i.g,bm(r),ec(i,Ue))}}),$m),Jm=vo(by,(function(n,t,e){if((t=yo(vr,t))!=null&&t.length){mi(n,e,2),_o(n.g,4*t.length);for(let i=0;i<t.length;i++)e=n.g,bm(t[i]),ec(e,Ue)}}),$m),_r=$n((function(n,t,e){return n.h===0&&(qn(t,e,km(n.g,Sm)),!0)}),my,ry),Gp=$n((function(n,t,e){return n.h===0&&(qn(t,e,(n=km(n.g,Sm))===0?void 0:n),!0)}),my,ry),qT=$n((function(n,t,e){return n.h===0&&(qn(t,e,km(n.g,Mm)),!0)}),(function(n,t,e){if((t=RT(t))!=null&&(typeof t=="string"&&P_(t),t!=null))switch(mi(n,e,0),typeof t){case"number":n=n.g,so(t),Qa(n,Ue,Qe);break;case"bigint":e=BigInt.asUintN(64,t),e=new em(Number(e&BigInt(4294967295)),Number(e>>BigInt(32))),Qa(n.g,e.h,e.g);break;default:e=P_(t),Qa(n.g,e.h,e.g)}}),qi()),tn=$n((function(n,t,e){return n.h===0&&(qn(t,e,gr(n.g)),!0)}),gy,Xm),Td=vo((function(n,t,e){return(n.h===0||n.h===2)&&(t=go(t,0|t[Gt],e,!1,!1),n.h==2?xd(n,gr,t):t.push(gr(n.g)),!0)}),(function(n,t,e){if((t=yo(po,t))!=null&&t.length){e=Gm(n,e);for(let i=0;i<t.length;i++)yd(n.g,t[i]);Vm(n,e)}}),Xm),Ka=$n((function(n,t,e){return n.h===0&&(qn(t,e,(n=gr(n.g))===0?void 0:n),!0)}),gy,Xm),Xe=$n((function(n,t,e){return n.h===0&&(qn(t,e,Bm(n.g)),!0)}),_y,iy),to=$n((function(n,t,e){return n.h===0&&(qn(t,e,(n=Bm(n.g))===!1?void 0:n),!0)}),_y,iy),On=vo((function(n,t,e){return n.h===2&&(n=zm(n),go(t,0|t[Gt],e,!1).push(n),!0)}),(function(n,t,e){if((t=yo(ro,t))!=null)for(let a=0;a<t.length;a++){var i=n,s=e,r=t[a];r!=null&&vd(i,s,Ax(r))}}),Wm),fr=$n((function(n,t,e){return n.h===2&&(qn(t,e,(n=zm(n))===""?void 0:n),!0)}),xy,Wm),Ie=$n((function(n,t,e){return n.h===2&&(qn(t,e,zm(n)),!0)}),xy,Wm),vn=(function(n,t,e=Hm){return new xo(n,t,e)})((function(n,t,e,i,s){return n.h===2&&(i=pr(void 0,i,!0),go(t,0|t[Gt],e,!0).push(i),ac(n,i,s),!0)}),(function(n,t,e,i,s){if(Array.isArray(t))for(let r=0;r<t.length;r++)yy(n,t[r],e,i,s)})),Pe=bd((function(n,t,e,i,s,r){return n.h===2&&(qx(t,0|t[Gt],r,e),ac(n,t=Um(t,i,e),s),!0)}),yy),My=$n((function(n,t,e){return n.h===2&&(qn(t,e,ey(n)),!0)}),vy,ay),YT=vo((function(n,t,e){return(n.h===0||n.h===2)&&(t=go(t,0|t[Gt],e,!1,!1),n.h==2?xd(n,Hs,t):t.push(Hs(n.g)),!0)}),(function(n,t,e){if((t=yo(Bx,t))!=null)for(let a=0;a<t.length;a++){var i=n,s=e,r=t[a];r!=null&&(mi(i,s,0),_o(i.g,r))}}),sy),ZT=$n((function(n,t,e){return n.h===0&&(qn(t,e,(n=Hs(n.g))===0?void 0:n),!0)}),(function(n,t,e){(t=Bx(t))!=null&&t!=null&&(mi(n,e,0),_o(n.g,t))}),sy),Pi=$n((function(n,t,e){return n.h===0&&(qn(t,e,gr(n.g)),!0)}),(function(n,t,e){(t=po(t))!=null&&(t=parseInt(t,10),mi(n,e,0),yd(n.g,t))}),oy),im=class{constructor(t,e){this.h=t,this.g=e,this.l=Se,this.m=Xt,this.defaultValue=void 0}};function Yi(n,t){return new im(n,t)}function br(n,t){return(e,i)=>{if(Vu.length){let r=Vu.pop();r.o(i),zp(r.g,e,i),e=r}else e=new class{constructor(r,a){if(I_.length){let o=I_.pop();zp(o,r,a),r=o}else r=new class{constructor(o,l){this.h=null,this.m=!1,this.g=this.l=this.j=0,zp(this,o,l)}clear(){this.h=null,this.m=!1,this.g=this.l=this.j=0,this.ba=!1}}(r,a);this.g=r,this.l=this.g.g,this.h=this.m=-1,this.o(a)}o({fa:r=!1}={}){this.fa=r}}(e,i);try{let r=new n,a=r.u;Km(t)(a,e);var s=r}finally{e.g.clear(),e.m=-1,e.h=-1,Vu.length<100&&Vu.push(e)}return s}}function Ad(n){return function(){let t=new class{constructor(){this.l=[],this.h=0,this.g=new class{constructor(){this.g=[]}length(){return this.g.length}end(){let a=this.g;return this.g=[],a}}}};py(this.u,t,Zr(Md,Sd,wd,n)),oo(t,t.g.end());let e=new Uint8Array(t.h),i=t.l,s=i.length,r=0;for(let a=0;a<s;a++){let o=i[a];e.set(o,r),r+=o.length}return t.l=[e],e}}var F_=class extends Ut{constructor(n){super(n)}},O_=[0,fr,$n((function(n,t,e){return n.h===2&&(qn(t,e,(n=ey(n))===Yr()?void 0:n),!0)}),(function(n,t,e){if(t!=null){if(t instanceof Ut){let i=t.Ra;return void(i&&(t=i(t),t!=null&&vd(n,e,Om(t).buffer)))}if(Array.isArray(t))return}vy(n,t,e)}),ay)],Vp,k_=globalThis.trustedTypes;function B_(n){Vp===void 0&&(Vp=(function(){let e=null;if(!k_)return e;try{let i=s=>s;e=k_.createPolicy("goog#html",{createHTML:i,createScript:i,createScriptURL:i})}catch{}return e})());var t=Vp;return new class{constructor(e){this.g=e}toString(){return this.g+""}}(t?t.createScriptURL(n):n)}function KT(n,...t){if(t.length===0)return B_(n[0]);let e=n[0];for(let i=0;i<t.length;i++)e+=encodeURIComponent(t[i])+n[i+1];return B_(e)}var Sy=[0,tn,Pi,Xe,-1,Td,Pi,-1],JT=class extends Ut{constructor(n){super(n)}},wy=[0,Xe,Ie,Xe,Pi,-1,vo((function(n,t,e){return(n.h===0||n.h===2)&&(t=go(t,0|t[Gt],e,!1,!1),n.h==2?xd(n,kT,t):t.push(gr(n.g)),!0)}),(function(n,t,e){if((t=yo(po,t))!=null&&t.length){e=Gm(n,e);for(let i=0;i<t.length;i++)yd(n.g,t[i]);Vm(n,e)}}),oy),Ie,-1,[0,Xe,-1],Pi,Xe,-1],Ty=[0,Ie,-2],z_=class extends Ut{constructor(n){super(n)}},Ay=[0],Ey=[0,tn,Xe,1,Xe,-3],pi=class extends Ut{constructor(n){super(n,2)}},fn={};fn[336783863]=[0,Ie,Xe,-1,tn,[0,[1,2,3,4,5,6,7,8],Pe,Ay,Pe,wy,Pe,Ty,Pe,Ey,Pe,Sy,Pe,[0,Ie,-2],Pe,[0,Ie,Pi],Pe,[0,Pi,Ie]],[0,Ie],Xe,[0,[1,3],[2,4],Pe,[0,Td],-1,Pe,[0,On],-1,vn,[0,Ie,-1]],Ie];var G_=[0,Gp,-1,to,-3,Gp,Td,fr,Ka,Gp,-1,to,Ka,to,-2,fr];function gi(n,t){jp(n,2,mo(t),"")}function Be(n,t){_d(n,3,t)}function be(n,t){_d(n,4,t)}var Xn=class extends Ut{constructor(n){super(n,500)}o(n){return Xt(this,0,7,n)}},Kl=[-1,{}],V_=[0,Ie,1,Kl],H_=[0,Ie,On,Kl];function _i(n,t){id(n,1,Xn,t)}function He(n,t){_d(n,10,t)}function Te(n,t){_d(n,15,t)}var ni=class extends Ut{constructor(n){super(n,500)}o(n){return Xt(this,0,1001,n)}},Ry=[-500,vn,[-500,fr,-1,On,-3,[-2,fn,Xe],vn,O_,Ka,-1,V_,H_,vn,[0,fr,to],fr,G_,Ka,On,987,On],4,vn,[-500,Ie,-1,[-1,{}],998,Ie],vn,[-500,Ie,On,-1,[-2,{},Xe],997,On,-1],Ka,vn,[-500,Ie,On,Kl,998,On],On,Ka,V_,H_,vn,[0,fr,-1,Kl],On,-2,G_,fr,-1,to,[0,to,ZT],978,Kl,vn,O_];ni.prototype.g=Ad(Ry);var jT=br(ni,Ry),QT=class extends Ut{constructor(n){super(n)}},Cy=class extends Ut{constructor(n){super(n)}g(){return Vs(this,QT,1)}},Iy=[0,vn,[0,tn,dn,Ie,-1]],Ed=br(Cy,Iy),tA=class extends Ut{constructor(n){super(n)}},eA=class extends Ut{constructor(n){super(n)}},Hp=class extends Ut{constructor(n){super(n)}h(){return Se(this,tA,2)}g(){return Vs(this,eA,5)}},Py=br(class extends Ut{constructor(n){super(n)}},[0,On,Td,Jm,[0,Pi,[0,tn,-3],[0,dn,-3],[0,tn,-1,[0,vn,[0,tn,-2]]],vn,[0,dn,-1,Ie,dn]],Ie,-1,_r,vn,[0,tn,dn],On,_r]),Ly=class extends Ut{constructor(n){super(n)}},eo=br(class extends Ut{constructor(n){super(n)}},[0,vn,[0,dn,-4]]),Dy=class extends Ut{constructor(n){super(n)}},oc=br(class extends Ut{constructor(n){super(n)}},[0,vn,[0,dn,-4]]),nA=class extends Ut{constructor(n){super(n)}},iA=[0,tn,-1,Jm,Pi],Ny=class extends Ut{constructor(n){super(n)}};Ny.prototype.g=Ad([0,dn,-4,_r]);var sA=class extends Ut{constructor(n){super(n)}},rA=br(class extends Ut{constructor(n){super(n)}},[0,vn,[0,1,tn,Ie,Iy],_r]),W_=class extends Ut{constructor(n){super(n)}},aA=class extends Ut{constructor(n){super(n)}oa(){let n=Xx(this);return n??Yr()}},oA=class extends Ut{constructor(n){super(n)}},Uy=[1,2],lA=br(class extends Ut{constructor(n){super(n)}},[0,vn,[0,Uy,Pe,[0,Jm],Pe,[0,My],tn,Ie],_r]),jm=class extends Ut{constructor(n){super(n)}},Fy=[0,Ie,tn,dn,On,-1],X_=class extends Ut{constructor(n){super(n)}},cA=[0,Xe,-1],$_=class extends Ut{constructor(n){super(n)}},Yu=[1,2,3,4,5],ad=class extends Ut{constructor(n){super(n)}g(){return Xx(this)!=null}h(){return Ii(this,2)!=null}},$e=class extends Ut{constructor(n){super(n)}g(){return kx(ao(this,2))??!1}},Oy=[0,My,Ie,[0,tn,_r,-1],[0,qT,_r]],rn=[0,Oy,Xe,[0,Yu,Pe,Ey,Pe,wy,Pe,Sy,Pe,Ay,Pe,Ty],Pi],Rd=class extends Ut{constructor(n){super(n)}},Qm=[0,rn,dn,-1,tn],hA=Yi(502141897,Rd);fn[502141897]=Qm;var uA=br(class extends Ut{constructor(n){super(n)}},[0,[0,Pi,-1,$T,YT],iA]),ky=class extends Ut{constructor(n){super(n)}},By=class extends Ut{constructor(n){super(n)}},tg=[0,rn,dn,[0,rn],Xe],zy=[0,rn,Qm,tg,dn,[0,[0,Oy]]],dA=Yi(508968150,By);fn[508968150]=zy,fn[508968149]=tg;var Gy=class extends Ut{constructor(n){super(n)}},fA=Yi(513916220,Gy);fn[513916220]=[0,rn,zy,tn];var Ya=class extends Ut{constructor(n){super(n)}h(){return Se(this,jm,2)}g(){ke(this,2)}},Vy=[0,rn,Fy];fn[478825465]=Vy;var pA=class extends Ut{constructor(n){super(n)}},Hy=class extends Ut{constructor(n){super(n)}},eg=class extends Ut{constructor(n){super(n)}},ng=class extends Ut{constructor(n){super(n)}},Wy=class extends Ut{constructor(n){super(n)}},q_=[0,rn,[0,rn],Vy,-1],Xy=[0,rn,dn,tn],ig=[0,rn,dn],$y=[0,rn,Xy,ig,dn],mA=Yi(479097054,Wy);fn[479097054]=[0,rn,$y,q_],fn[463370452]=q_,fn[464864288]=Xy;var gA=Yi(462713202,ng);fn[462713202]=$y,fn[474472470]=ig;var _A=class extends Ut{constructor(n){super(n)}},qy=class extends Ut{constructor(n){super(n)}},Yy=class extends Ut{constructor(n){super(n)}},Zy=class extends Ut{constructor(n){super(n)}},sg=[0,rn,dn,-1,tn],sm=[0,rn,dn,Xe];Zy.prototype.g=Ad([0,rn,ig,[0,rn],Qm,tg,sg,sm]);var Ky=class extends Ut{constructor(n){super(n)}},xA=Yi(456383383,Ky);fn[456383383]=[0,rn,Fy];var Jy=class extends Ut{constructor(n){super(n)}},yA=Yi(476348187,Jy);fn[476348187]=[0,rn,cA];var jy=class extends Ut{constructor(n){super(n)}},Y_=class extends Ut{constructor(n){super(n)}},Qy=[0,Pi,-1],vA=Yi(458105876,class extends Ut{constructor(n){super(n)}g(){var n=this.u;let t=0|n[Gt],e=2&t;return n=(function(i,s,r){var a=Y_;let o=2&s,l=!1;if(r==null){if(o)return C_();r=[]}else if(r.constructor===Ci){if((2&r.L)==0||o)return r;r=r.X()}else Array.isArray(r)?l=!!(2&(0|r[Gt])):r=[];if(o){if(!r.length)return C_();l||(l=!0,fo(r))}else l&&(l=!1,r=$x(r));return l||(64&(0|r[Gt])?r[Gt]&=-33:32&s&&cd(r,32)),Ze(i,s,2,a=new Ci(r,a,CT,void 0)),a})(n,t,Ws(n,t,2)),!e&&Y_&&(n.ra=!0),n}});fn[458105876]=[0,Qy,XT,[!0,_r,[0,Ie,-1,On]]];var rg=class extends Ut{constructor(n){super(n)}},tv=Yi(458105758,rg);fn[458105758]=[0,rn,Ie,Qy];var ev=class extends Ut{constructor(n){super(n)}},bA=Yi(443442058,ev);fn[443442058]=[0,rn,Ie,tn,dn,On,-1,Xe,dn],fn[514774813]=sg;var nv=class extends Ut{constructor(n){super(n)}},MA=Yi(516587230,nv);function rm(n,t){return t=t?t.clone():new jm,n.displayNamesLocale!==void 0?ke(t,1,mo(n.displayNamesLocale)):n.displayNamesLocale===void 0&&ke(t,1),n.maxResults!==void 0?ys(t,2,n.maxResults):"maxResults"in n&&ke(t,2),n.scoreThreshold!==void 0?Bt(t,3,n.scoreThreshold):"scoreThreshold"in n&&ke(t,3),n.categoryAllowlist!==void 0?sd(t,4,n.categoryAllowlist):"categoryAllowlist"in n&&ke(t,4),n.categoryDenylist!==void 0?sd(t,5,n.categoryDenylist):"categoryDenylist"in n&&ke(t,5),t}function ag(n,t=-1,e=""){return{categories:n.map((i=>({index:Ri(i,1)??0??-1,score:sn(i,2)??0,categoryName:Ii(i,3)??""??"",displayName:Ii(i,4)??""??""}))),headIndex:t,headName:e}}function iv(n){var t=Xr(n,3,vr,Wr()),e=Xr(n,2,po,Wr()),i=Xr(n,1,ro,Wr()),s=Xr(n,9,ro,Wr());let r={categories:[],keypoints:[]};for(let a=0;a<t.length;a++)r.categories.push({score:t[a],index:e[a]??-1,categoryName:i[a]??"",displayName:s[a]??""});if((t=Se(n,Hp,4)?.h())&&(r.boundingBox={originX:Ri(t,1)??0,originY:Ri(t,2)??0,width:Ri(t,3)??0,height:Ri(t,4)??0,angle:0}),Se(n,Hp,4)?.g().length)for(let a of Se(n,Hp,4).g())r.keypoints.push({x:$u(a,1)??0,y:$u(a,2)??0,score:$u(a,4)??0,label:Ii(a,3)??""});return r}function Cd(n){let t=[];for(let e of Vs(n,Dy,1))t.push({x:sn(e,1)??0,y:sn(e,2)??0,z:sn(e,3)??0,visibility:sn(e,4)??0});return t}function Jl(n){let t=[];for(let e of Vs(n,Ly,1))t.push({x:sn(e,1)??0,y:sn(e,2)??0,z:sn(e,3)??0,visibility:sn(e,4)??0});return t}function Z_(n){return Array.from(n,(t=>t>127?t-256:t))}function K_(n,t){if(n.length!==t.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${n.length} vs. ${t.length}).`);let e=0,i=0,s=0;for(let r=0;r<n.length;r++)e+=n[r]*t[r],i+=n[r]*n[r],s+=t[r]*t[r];if(i<=0||s<=0)throw Error("Cannot compute cosine similarity on embedding with 0 norm.");return e/Math.sqrt(i*s)}var Hu;fn[516587230]=[0,rn,sg,sm,dn],fn[518928384]=sm;var SA=new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]);async function sv(){if(Hu===void 0)try{await WebAssembly.instantiate(SA),Hu=!0}catch{Hu=!1}return Hu}async function Wl(n,t=KT``){let e=await sv()?"wasm_internal":"wasm_nosimd_internal";return{wasmLoaderPath:`${t}/${n}_${e}.js`,wasmBinaryPath:`${t}/${n}_${e}.wasm`}}var ur=class{};function rv(){var n=navigator;return typeof OffscreenCanvas<"u"&&(!(function(t=navigator){return(t=t.userAgent).includes("Safari")&&!t.includes("Chrome")})(n)||!!((n=n.userAgent.match(/Version\/([\d]+).*Safari/))&&n.length>=1&&Number(n[1])>=17))}async function J_(n){if(typeof importScripts!="function"){let t=document.createElement("script");return t.src=n.toString(),t.crossOrigin="anonymous",new Promise(((e,i)=>{t.addEventListener("load",(()=>{e()}),!1),t.addEventListener("error",(s=>{i(s)}),!1),document.body.appendChild(t)}))}importScripts(n.toString())}function av(n){return n.videoWidth!==void 0?[n.videoWidth,n.videoHeight]:n.naturalWidth!==void 0?[n.naturalWidth,n.naturalHeight]:n.displayWidth!==void 0?[n.displayWidth,n.displayHeight]:[n.width,n.height]}function zt(n,t,e){n.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"),e(t=n.i.stringToNewUTF8(t)),n.i._free(t)}function j_(n,t,e){if(!n.i.canvas)throw Error("No OpenGL canvas configured.");if(e?n.i._bindTextureToStream(e):n.i._bindTextureToCanvas(),!(e=n.i.canvas.getContext("webgl2")||n.i.canvas.getContext("webgl")))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");n.i.gpuOriginForWebTexturesIsBottomLeft&&e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,t),n.i.gpuOriginForWebTexturesIsBottomLeft&&e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1);let[i,s]=av(t);return!n.l||i===n.i.canvas.width&&s===n.i.canvas.height||(n.i.canvas.width=i,n.i.canvas.height=s),[i,s]}function Q_(n,t,e){n.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");let i=new Uint32Array(t.length);for(let s=0;s<t.length;s++)i[s]=n.i.stringToNewUTF8(t[s]);t=n.i._malloc(4*i.length),n.i.HEAPU32.set(i,t>>2),e(t);for(let s of i)n.i._free(s);n.i._free(t)}function ms(n,t,e){n.i.simpleListeners=n.i.simpleListeners||{},n.i.simpleListeners[t]=e}function hr(n,t,e){let i=[];n.i.simpleListeners=n.i.simpleListeners||{},n.i.simpleListeners[t]=(s,r,a)=>{r?(e(i,a),i=[]):i.push(s)}}ur.forVisionTasks=function(n){return Wl("vision",n)},ur.forTextTasks=function(n){return Wl("text",n)},ur.forGenAiExperimentalTasks=function(n){return Wl("genai_experimental",n)},ur.forGenAiTasks=function(n){return Wl("genai",n)},ur.forAudioTasks=function(n){return Wl("audio",n)},ur.isSimdSupported=function(){return sv()};async function wA(n,t,e,i){return n=await(async(s,r,a,o,l)=>{if(r&&await J_(r),!self.ModuleFactory||a&&(await J_(a),!self.ModuleFactory))throw Error("ModuleFactory not set.");return self.Module&&l&&((r=self.Module).locateFile=l.locateFile,l.mainScriptUrlOrBlob&&(r.mainScriptUrlOrBlob=l.mainScriptUrlOrBlob)),l=await self.ModuleFactory(self.Module||l),self.ModuleFactory=self.Module=void 0,new s(l,o)})(n,e.wasmLoaderPath,e.assetLoaderPath,t,{locateFile:s=>s.endsWith(".wasm")?e.wasmBinaryPath.toString():e.assetBinaryPath&&s.endsWith(".data")?e.assetBinaryPath.toString():s}),await n.o(i),n}function Wp(n,t){let e=Se(n.baseOptions,ad,1)||new ad;typeof t=="string"?(ke(e,2,mo(t)),ke(e,1)):t instanceof Uint8Array&&(ke(e,1,ym(t,!1)),ke(e,2)),Xt(n.baseOptions,0,1,e)}function tx(n){try{let t=n.G.length;if(t===1)throw Error(n.G[0].message);if(t>1)throw Error("Encountered multiple errors: "+n.G.map((e=>e.message)).join(", "))}finally{n.G=[]}}function It(n,t){n.B=Math.max(n.B,t)}function Id(n,t){n.A=new Xn,gi(n.A,"PassThroughCalculator"),Be(n.A,"free_memory"),be(n.A,"free_memory_unused_out"),He(t,"free_memory"),_i(t,n.A)}function lo(n,t){Be(n.A,t),be(n.A,t+"_unused_out")}function Pd(n){n.g.addBoolToStream(!0,"free_memory",n.B)}var Zu=class{constructor(n){this.g=n,this.G=[],this.B=0,this.g.setAutoRenderToScreen(!1)}l(n,t=!0){if(t){let e=n.baseOptions||{};if(n.baseOptions?.modelAssetBuffer&&n.baseOptions?.modelAssetPath)throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");if(!(Se(this.baseOptions,ad,1)?.g()||Se(this.baseOptions,ad,1)?.h()||n.baseOptions?.modelAssetBuffer||n.baseOptions?.modelAssetPath))throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");if((function(i,s){let r=Se(i.baseOptions,$_,3);if(!r){var a=r=new $_,o=new z_;Zl(a,4,Yu,o)}"delegate"in s&&(s.delegate==="GPU"?(s=r,a=new JT,Zl(s,2,Yu,a)):(s=r,a=new z_,Zl(s,4,Yu,a))),Xt(i.baseOptions,0,3,r)})(this,e),e.modelAssetPath)return fetch(e.modelAssetPath.toString()).then((i=>{if(i.ok)return i.arrayBuffer();throw Error(`Failed to fetch model: ${e.modelAssetPath} (${i.status})`)})).then((i=>{try{this.g.i.FS_unlink("/model.dat")}catch{}this.g.i.FS_createDataFile("/","model.dat",new Uint8Array(i),!0,!1,!1),Wp(this,"/model.dat"),this.m(),this.I()}));if(e.modelAssetBuffer instanceof Uint8Array)Wp(this,e.modelAssetBuffer);else if(e.modelAssetBuffer)return(async function(i){let s=[];for(var r=0;;){let{done:a,value:o}=await i.read();if(a)break;s.push(o),r+=o.length}if(s.length===0)return new Uint8Array(0);if(s.length===1)return s[0];i=new Uint8Array(r),r=0;for(let a of s)i.set(a,r),r+=a.length;return i})(e.modelAssetBuffer).then((i=>{Wp(this,i),this.m(),this.I()}))}return this.m(),this.I(),Promise.resolve()}I(){}da(){let n;if(this.g.da((t=>{n=jT(t)})),!n)throw Error("Failed to retrieve CalculatorGraphConfig");return n}setGraph(n,t){this.g.attachErrorListener(((e,i)=>{this.G.push(Error(i))})),this.g.La(),this.g.setGraph(n,t),this.A=void 0,tx(this)}finishProcessing(){this.g.finishProcessing(),tx(this)}close(){this.A=void 0,this.g.closeGraph()}};function Wn(n,t){if(!n)throw Error(`Unable to obtain required WebGL resource: ${t}`);return n}Zu.prototype.close=Zu.prototype.close,(function(n,t){n=n.split(".");var e,i=qr;for((n[0]in i)||i.execScript===void 0||i.execScript("var "+n[0]);n.length&&(e=n.shift());)n.length||t===void 0?i=i[e]&&i[e]!==Object.prototype[e]?i[e]:i[e]={}:i[e]=t})("TaskRunner",Zu);var am=class{constructor(t,e,i,s){this.g=t,this.h=e,this.m=i,this.l=s}bind(){this.g.bindVertexArray(this.h)}close(){this.g.deleteVertexArray(this.h),this.g.deleteBuffer(this.m),this.g.deleteBuffer(this.l)}};function ex(n,t,e){let i=n.g;if(e=Wn(i.createShader(e),"Failed to create WebGL shader"),i.shaderSource(e,t),i.compileShader(e),!i.getShaderParameter(e,i.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(e)}`);return i.attachShader(n.h,e),e}function nx(n,t){let e=n.g,i=Wn(e.createVertexArray(),"Failed to create vertex array");e.bindVertexArray(i);let s=Wn(e.createBuffer(),"Failed to create buffer");e.bindBuffer(e.ARRAY_BUFFER,s),e.enableVertexAttribArray(n.O),e.vertexAttribPointer(n.O,2,e.FLOAT,!1,0,0),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),e.STATIC_DRAW);let r=Wn(e.createBuffer(),"Failed to create buffer");return e.bindBuffer(e.ARRAY_BUFFER,r),e.enableVertexAttribArray(n.I),e.vertexAttribPointer(n.I,2,e.FLOAT,!1,0,0),e.bufferData(e.ARRAY_BUFFER,new Float32Array(t?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),e.STATIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,null),e.bindVertexArray(null),new am(e,i,s,r)}function og(n,t){if(n.g){if(t!==n.g)throw Error("Cannot change GL context once initialized")}else n.g=t}function lc(n,t,e,i){return og(n,t),n.h||(n.m(),n.C()),e?(n.s||(n.s=nx(n,!0)),e=n.s):(n.v||(n.v=nx(n,!1)),e=n.v),t.useProgram(n.h),e.bind(),n.l(),n=i(),e.g.bindVertexArray(null),n}function xr(n,t,e){return og(n,t),n=Wn(t.createTexture(),"Failed to create texture"),t.bindTexture(t.TEXTURE_2D,n),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,e??t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,e??t.LINEAR),t.bindTexture(t.TEXTURE_2D,null),n}function Ld(n,t,e){og(n,t),n.A||(n.A=Wn(t.createFramebuffer(),"Failed to create framebuffe.")),t.bindFramebuffer(t.FRAMEBUFFER,n.A),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,e,0)}function lg(n){n.g?.bindFramebuffer(n.g.FRAMEBUFFER,null)}var bo=class{G(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}m(){let n=this.g;if(this.h=Wn(n.createProgram(),"Failed to create WebGL program"),this.aa=ex(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,n.VERTEX_SHADER),this.Z=ex(this,this.G(),n.FRAGMENT_SHADER),n.linkProgram(this.h),!n.getProgramParameter(this.h,n.LINK_STATUS))throw Error(`Error during program linking: ${n.getProgramInfoLog(this.h)}`);this.O=n.getAttribLocation(this.h,"aVertex"),this.I=n.getAttribLocation(this.h,"aTex")}C(){}l(){}close(){if(this.h){let n=this.g;n.deleteProgram(this.h),n.deleteShader(this.aa),n.deleteShader(this.Z)}this.A&&this.g.deleteFramebuffer(this.A),this.v&&this.v.close(),this.s&&this.s.close()}},TA=class extends bo{G(){return`
  precision mediump float;
  uniform sampler2D backgroundTexture;
  uniform sampler2D maskTexture;
  uniform sampler2D colorMappingTexture;
  varying vec2 vTex;
  void main() {
    vec4 backgroundColor = texture2D(backgroundTexture, vTex);
    float category = texture2D(maskTexture, vTex).r;
    vec4 categoryColor = texture2D(colorMappingTexture, vec2(category, 0.0));
    gl_FragColor = mix(backgroundColor, categoryColor, categoryColor.a);
  }
 `}C(){let n=this.g;n.activeTexture(n.TEXTURE1),this.B=xr(this,n,n.LINEAR),n.activeTexture(n.TEXTURE2),this.j=xr(this,n,n.NEAREST)}m(){super.m();let n=this.g;this.K=Wn(n.getUniformLocation(this.h,"backgroundTexture"),"Uniform location"),this.T=Wn(n.getUniformLocation(this.h,"colorMappingTexture"),"Uniform location"),this.J=Wn(n.getUniformLocation(this.h,"maskTexture"),"Uniform location")}l(){super.l();let n=this.g;n.uniform1i(this.J,0),n.uniform1i(this.K,1),n.uniform1i(this.T,2)}close(){this.B&&this.g.deleteTexture(this.B),this.j&&this.g.deleteTexture(this.j),super.close()}},AA=class extends bo{G(){return`
  precision mediump float;
  uniform sampler2D maskTexture;
  uniform sampler2D defaultTexture;
  uniform sampler2D overlayTexture;
  varying vec2 vTex;
  void main() {
    float confidence = texture2D(maskTexture, vTex).r;
    vec4 defaultColor = texture2D(defaultTexture, vTex);
    vec4 overlayColor = texture2D(overlayTexture, vTex);
    // Apply the alpha from the overlay and merge in the default color
    overlayColor = mix(defaultColor, overlayColor, overlayColor.a);
    gl_FragColor = mix(defaultColor, overlayColor, confidence);
  }
 `}C(){let n=this.g;n.activeTexture(n.TEXTURE1),this.j=xr(this,n),n.activeTexture(n.TEXTURE2),this.B=xr(this,n)}m(){super.m();let n=this.g;this.J=Wn(n.getUniformLocation(this.h,"defaultTexture"),"Uniform location"),this.K=Wn(n.getUniformLocation(this.h,"overlayTexture"),"Uniform location"),this.H=Wn(n.getUniformLocation(this.h,"maskTexture"),"Uniform location")}l(){super.l();let n=this.g;n.uniform1i(this.H,0),n.uniform1i(this.J,1),n.uniform1i(this.K,2)}close(){this.j&&this.g.deleteTexture(this.j),this.B&&this.g.deleteTexture(this.B),super.close()}};function ks(n,t){switch(t){case 0:return n.g.find((e=>e instanceof Uint8Array));case 1:return n.g.find((e=>e instanceof Float32Array));case 2:return n.g.find((e=>typeof WebGLTexture<"u"&&e instanceof WebGLTexture));default:throw Error(`Type is not supported: ${t}`)}}function om(n){var t=ks(n,1);if(!t){if(t=ks(n,0))t=new Float32Array(t).map((i=>i/255));else{t=new Float32Array(n.width*n.height);let i=co(n);var e=cg(n);if(Ld(e,i,ov(n)),"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"document"in self&&"ontouchend"in self.document){e=new Float32Array(n.width*n.height*4),i.readPixels(0,0,n.width,n.height,i.RGBA,i.FLOAT,e);for(let s=0,r=0;s<t.length;++s,r+=4)t[s]=e[r]}else i.readPixels(0,0,n.width,n.height,i.RED,i.FLOAT,t)}n.g.push(t)}return t}function ov(n){let t=ks(n,2);if(!t){let e=co(n);t=cv(n);let i=om(n),s=lv(n);e.texImage2D(e.TEXTURE_2D,0,s,n.width,n.height,0,e.RED,e.FLOAT,i),lm(n)}return t}function co(n){if(!n.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return n.h||(n.h=Wn(n.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),n.h}function lv(n){if(n=co(n),!Wu)if(n.getExtension("EXT_color_buffer_float")&&n.getExtension("OES_texture_float_linear")&&n.getExtension("EXT_float_blend"))Wu=n.R32F;else{if(!n.getExtension("EXT_color_buffer_half_float"))throw Error("GPU does not fully support 4-channel float32 or float16 formats");Wu=n.R16F}return Wu}function cg(n){return n.l||(n.l=new bo),n.l}function cv(n){let t=co(n);t.viewport(0,0,n.width,n.height),t.activeTexture(t.TEXTURE0);let e=ks(n,2);return e||(e=xr(cg(n),t,n.m?t.LINEAR:t.NEAREST),n.g.push(e),n.j=!0),t.bindTexture(t.TEXTURE_2D,e),e}function lm(n){n.h.bindTexture(n.h.TEXTURE_2D,null)}var Wu,yn=class{constructor(n,t,e,i,s,r,a){this.g=n,this.m=t,this.j=e,this.canvas=i,this.l=s,this.width=r,this.height=a,this.j&&--ix===0&&console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")}Fa(){return!!ks(this,0)}ja(){return!!ks(this,1)}P(){return!!ks(this,2)}ia(){return(t=ks(n=this,0))||(t=om(n),t=new Uint8Array(t.map((e=>255*e))),n.g.push(t)),t;var n,t}ha(){return om(this)}M(){return ov(this)}clone(){let n=[];for(let t of this.g){let e;if(t instanceof Uint8Array)e=new Uint8Array(t);else if(t instanceof Float32Array)e=new Float32Array(t);else{if(!(t instanceof WebGLTexture))throw Error(`Type is not supported: ${t}`);{let i=co(this),s=cg(this);i.activeTexture(i.TEXTURE1),e=xr(s,i,this.m?i.LINEAR:i.NEAREST),i.bindTexture(i.TEXTURE_2D,e);let r=lv(this);i.texImage2D(i.TEXTURE_2D,0,r,this.width,this.height,0,i.RED,i.FLOAT,null),i.bindTexture(i.TEXTURE_2D,null),Ld(s,i,e),lc(s,i,!1,(()=>{cv(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),lm(this)})),lg(s),lm(this)}}n.push(e)}return new yn(n,this.m,this.P(),this.canvas,this.l,this.width,this.height)}close(){this.j&&co(this).deleteTexture(ks(this,2)),ix=-1}};yn.prototype.close=yn.prototype.close,yn.prototype.clone=yn.prototype.clone,yn.prototype.getAsWebGLTexture=yn.prototype.M,yn.prototype.getAsFloat32Array=yn.prototype.ha,yn.prototype.getAsUint8Array=yn.prototype.ia,yn.prototype.hasWebGLTexture=yn.prototype.P,yn.prototype.hasFloat32Array=yn.prototype.ja,yn.prototype.hasUint8Array=yn.prototype.Fa;var ix=250,EA={color:"white",lineWidth:4,radius:6};function Xp(n){return{...EA,fillColor:(n=n||{}).color,...n}}function Fs(n,t){return n instanceof Function?n(t):n}function sx(n,t,e){return Math.max(Math.min(t,e),Math.min(Math.max(t,e),n))}function Xl(n){if(!n.l)throw Error("CPU rendering requested but CanvasRenderingContext2D not provided.");return n.l}function nc(n){if(!n.j)throw Error("GPU rendering requested but WebGL2RenderingContext not provided.");return n.j}function rx(n,t,e){if(t.P())e(t.M());else{let i=t.ja()?t.ha():t.ia();n.m=n.m??new bo;let s=nc(n);e((n=new yn([i],t.m,!1,s.canvas,n.m,t.width,t.height)).M()),n.close()}}function ax(n,t,e,i){let s=(function(o){return o.g||(o.g=new TA),o.g})(n),r=nc(n),a=Array.isArray(e)?new ImageData(new Uint8ClampedArray(e),1,1):e;lc(s,r,!0,(()=>{(function(l,c,h,u){let d=l.g;if(d.activeTexture(d.TEXTURE0),d.bindTexture(d.TEXTURE_2D,c),d.activeTexture(d.TEXTURE1),d.bindTexture(d.TEXTURE_2D,l.B),d.texImage2D(d.TEXTURE_2D,0,d.RGBA,d.RGBA,d.UNSIGNED_BYTE,h),l.H&&(function(f,p){if(f!==p)return!1;f=f.entries(),p=p.entries();for(let[_,g]of f){f=_;let y=g;var x=p.next();if(x.done)return!1;let[b,v]=x.value;if(x=v,f!==b||y[0]!==x[0]||y[1]!==x[1]||y[2]!==x[2]||y[3]!==x[3])return!1}return!!p.next().done})(l.H,u))d.activeTexture(d.TEXTURE2),d.bindTexture(d.TEXTURE_2D,l.j);else{l.H=u;let f=Array(1024).fill(0);u.forEach(((p,x)=>{if(p.length!==4)throw Error(`Color at index ${x} is not a four-channel value.`);f[4*x]=p[0],f[4*x+1]=p[1],f[4*x+2]=p[2],f[4*x+3]=p[3]})),d.activeTexture(d.TEXTURE2),d.bindTexture(d.TEXTURE_2D,l.j),d.texImage2D(d.TEXTURE_2D,0,d.RGBA,256,1,0,d.RGBA,d.UNSIGNED_BYTE,new Uint8Array(f))}})(s,t,a,i),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),r.drawArrays(r.TRIANGLE_FAN,0,4);let o=s.g;o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,null),o.activeTexture(o.TEXTURE1),o.bindTexture(o.TEXTURE_2D,null),o.activeTexture(o.TEXTURE2),o.bindTexture(o.TEXTURE_2D,null)}))}function ox(n,t,e,i){let s=nc(n),r=(function(l){return l.h||(l.h=new AA),l.h})(n),a=Array.isArray(e)?new ImageData(new Uint8ClampedArray(e),1,1):e,o=Array.isArray(i)?new ImageData(new Uint8ClampedArray(i),1,1):i;lc(r,s,!0,(()=>{var l=r.g;l.activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,t),l.activeTexture(l.TEXTURE1),l.bindTexture(l.TEXTURE_2D,r.j),l.texImage2D(l.TEXTURE_2D,0,l.RGBA,l.RGBA,l.UNSIGNED_BYTE,a),l.activeTexture(l.TEXTURE2),l.bindTexture(l.TEXTURE_2D,r.B),l.texImage2D(l.TEXTURE_2D,0,l.RGBA,l.RGBA,l.UNSIGNED_BYTE,o),s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT),s.drawArrays(s.TRIANGLE_FAN,0,4),s.bindTexture(s.TEXTURE_2D,null),(l=r.g).activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,null),l.activeTexture(l.TEXTURE1),l.bindTexture(l.TEXTURE_2D,null),l.activeTexture(l.TEXTURE2),l.bindTexture(l.TEXTURE_2D,null)}))}var jn=class{constructor(n,t){n instanceof CanvasRenderingContext2D||n instanceof OffscreenCanvasRenderingContext2D?(this.l=n,this.j=t):this.j=n}ya(n,t){if(n){var e=Xl(this);t=Xp(t),e.save();var i=e.canvas,s=0;for(let r of n)e.fillStyle=Fs(t.fillColor,{index:s,from:r}),e.strokeStyle=Fs(t.color,{index:s,from:r}),e.lineWidth=Fs(t.lineWidth,{index:s,from:r}),(n=new Path2D).arc(r.x*i.width,r.y*i.height,Fs(t.radius,{index:s,from:r}),0,2*Math.PI),e.fill(n),e.stroke(n),++s;e.restore()}}xa(n,t,e){if(n&&t){var i=Xl(this);e=Xp(e),i.save();var s=i.canvas,r=0;for(let a of t){i.beginPath(),t=n[a.start];let o=n[a.end];t&&o&&(i.strokeStyle=Fs(e.color,{index:r,from:t,to:o}),i.lineWidth=Fs(e.lineWidth,{index:r,from:t,to:o}),i.moveTo(t.x*s.width,t.y*s.height),i.lineTo(o.x*s.width,o.y*s.height)),++r,i.stroke()}i.restore()}}ua(n,t){let e=Xl(this);t=Xp(t),e.save(),e.beginPath(),e.lineWidth=Fs(t.lineWidth,{}),e.strokeStyle=Fs(t.color,{}),e.fillStyle=Fs(t.fillColor,{}),e.moveTo(n.originX,n.originY),e.lineTo(n.originX+n.width,n.originY),e.lineTo(n.originX+n.width,n.originY+n.height),e.lineTo(n.originX,n.originY+n.height),e.lineTo(n.originX,n.originY),e.stroke(),e.fill(),e.restore()}va(n,t,e=[0,0,0,255]){this.l?(function(i,s,r,a){let o=nc(i);rx(i,s,(l=>{ax(i,l,r,a),(l=Xl(i)).drawImage(o.canvas,0,0,l.canvas.width,l.canvas.height)}))})(this,n,e,t):ax(this,n.M(),e,t)}wa(n,t,e){this.l?(function(i,s,r,a){let o=nc(i);rx(i,s,(l=>{ox(i,l,r,a),(l=Xl(i)).drawImage(o.canvas,0,0,l.canvas.width,l.canvas.height)}))})(this,n,t,e):ox(this,n.M(),t,e)}close(){this.g?.close(),this.g=void 0,this.h?.close(),this.h=void 0,this.m?.close(),this.m=void 0}};function xs(n,t){switch(t){case 0:return n.g.find((e=>e instanceof ImageData));case 1:return n.g.find((e=>typeof ImageBitmap<"u"&&e instanceof ImageBitmap));case 2:return n.g.find((e=>typeof WebGLTexture<"u"&&e instanceof WebGLTexture));default:throw Error(`Type is not supported: ${t}`)}}function hv(n){var t=xs(n,0);if(!t){t=ho(n);let e=Dd(n),i=new Uint8Array(n.width*n.height*4);Ld(e,t,Ku(n)),t.readPixels(0,0,n.width,n.height,t.RGBA,t.UNSIGNED_BYTE,i),lg(e),t=new ImageData(new Uint8ClampedArray(i.buffer),n.width,n.height),n.g.push(t)}return t}function Ku(n){let t=xs(n,2);if(!t){let e=ho(n);t=Ju(n);let i=xs(n,1)||hv(n);e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,i),ql(n)}return t}function ho(n){if(!n.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return n.h||(n.h=Wn(n.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),n.h}function Dd(n){return n.l||(n.l=new bo),n.l}function Ju(n){let t=ho(n);t.viewport(0,0,n.width,n.height),t.activeTexture(t.TEXTURE0);let e=xs(n,2);return e||(e=xr(Dd(n),t),n.g.push(e),n.m=!0),t.bindTexture(t.TEXTURE_2D,e),e}function ql(n){n.h.bindTexture(n.h.TEXTURE_2D,null)}function lx(n){let t=ho(n);return lc(Dd(n),t,!0,(()=>(function(e,i){let s=e.canvas;if(s.width===e.width&&s.height===e.height)return i();let r=s.width,a=s.height;return s.width=e.width,s.height=e.height,e=i(),s.width=r,s.height=a,e})(n,(()=>{if(t.bindFramebuffer(t.FRAMEBUFFER,null),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.drawArrays(t.TRIANGLE_FAN,0,4),!(n.canvas instanceof OffscreenCanvas))throw Error("Conversion to ImageBitmap requires that the MediaPipe Tasks is initialized with an OffscreenCanvas");return n.canvas.transferToImageBitmap()}))))}jn.prototype.close=jn.prototype.close,jn.prototype.drawConfidenceMask=jn.prototype.wa,jn.prototype.drawCategoryMask=jn.prototype.va,jn.prototype.drawBoundingBox=jn.prototype.ua,jn.prototype.drawConnectors=jn.prototype.xa,jn.prototype.drawLandmarks=jn.prototype.ya,jn.lerp=function(n,t,e,i,s){return sx(i*(1-(n-t)/(e-t))+s*(1-(e-n)/(e-t)),i,s)},jn.clamp=sx;var Mn=class{constructor(n,t,e,i,s,r,a){this.g=n,this.j=t,this.m=e,this.canvas=i,this.l=s,this.width=r,this.height=a,(this.j||this.m)&&--cx===0&&console.error("You seem to be creating MPImage instances without invoking .close(). This leaks resources.")}Ea(){return!!xs(this,0)}ka(){return!!xs(this,1)}P(){return!!xs(this,2)}Ca(){return hv(this)}Ba(){var n=xs(this,1);return n||(Ku(this),Ju(this),n=lx(this),ql(this),this.g.push(n),this.j=!0),n}M(){return Ku(this)}clone(){let n=[];for(let t of this.g){let e;if(t instanceof ImageData)e=new ImageData(t.data,this.width,this.height);else if(t instanceof WebGLTexture){let i=ho(this),s=Dd(this);i.activeTexture(i.TEXTURE1),e=xr(s,i),i.bindTexture(i.TEXTURE_2D,e),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,this.width,this.height,0,i.RGBA,i.UNSIGNED_BYTE,null),i.bindTexture(i.TEXTURE_2D,null),Ld(s,i,e),lc(s,i,!1,(()=>{Ju(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),ql(this)})),lg(s),ql(this)}else{if(!(t instanceof ImageBitmap))throw Error(`Type is not supported: ${t}`);Ku(this),Ju(this),e=lx(this),ql(this)}n.push(e)}return new Mn(n,this.ka(),this.P(),this.canvas,this.l,this.width,this.height)}close(){this.j&&xs(this,1).close(),this.m&&ho(this).deleteTexture(xs(this,2)),cx=-1}};Mn.prototype.close=Mn.prototype.close,Mn.prototype.clone=Mn.prototype.clone,Mn.prototype.getAsWebGLTexture=Mn.prototype.M,Mn.prototype.getAsImageBitmap=Mn.prototype.Ba,Mn.prototype.getAsImageData=Mn.prototype.Ca,Mn.prototype.hasWebGLTexture=Mn.prototype.P,Mn.prototype.hasImageBitmap=Mn.prototype.ka,Mn.prototype.hasImageData=Mn.prototype.Ea;var cx=250;function Zi(...n){return n.map((([t,e])=>({start:t,end:e})))}var RA=(function(n){return class extends n{La(){this.i._registerModelResourcesGraphService()}}})((hx=class{constructor(n,t){this.l=!0,this.i=n,this.g=null,this.h=0,this.m=typeof this.i._addIntToInputStream=="function",t!==void 0?this.i.canvas=t:rv()?this.i.canvas=new OffscreenCanvas(1,1):(console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."),this.i.canvas=document.createElement("canvas"))}async initializeGraph(n){let t=await(await fetch(n)).arrayBuffer();n=!(n.endsWith(".pbtxt")||n.endsWith(".textproto")),this.setGraph(new Uint8Array(t),n)}setGraphFromString(n){this.setGraph(new TextEncoder().encode(n),!1)}setGraph(n,t){let e=n.length,i=this.i._malloc(e);this.i.HEAPU8.set(n,i),t?this.i._changeBinaryGraph(e,i):this.i._changeTextGraph(e,i),this.i._free(i)}configureAudio(n,t,e,i,s){this.i._configureAudio||console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'),zt(this,i||"input_audio",(r=>{zt(this,s=s||"audio_header",(a=>{this.i._configureAudio(r,a,n,t??0,e)}))}))}setAutoResizeCanvas(n){this.l=n}setAutoRenderToScreen(n){this.i._setAutoRenderToScreen(n)}setGpuBufferVerticalFlip(n){this.i.gpuOriginForWebTexturesIsBottomLeft=n}da(n){ms(this,"__graph_config__",(t=>{n(t)})),zt(this,"__graph_config__",(t=>{this.i._getGraphConfig(t,void 0)})),delete this.i.simpleListeners.__graph_config__}attachErrorListener(n){this.i.errorListener=n}attachEmptyPacketListener(n,t){this.i.emptyPacketListeners=this.i.emptyPacketListeners||{},this.i.emptyPacketListeners[n]=t}addAudioToStream(n,t,e){this.addAudioToStreamWithShape(n,0,0,t,e)}addAudioToStreamWithShape(n,t,e,i,s){let r=4*n.length;this.h!==r&&(this.g&&this.i._free(this.g),this.g=this.i._malloc(r),this.h=r),this.i.HEAPF32.set(n,this.g/4),zt(this,i,(a=>{this.i._addAudioToInputStream(this.g,t,e,a,s)}))}addGpuBufferToStream(n,t,e){zt(this,t,(i=>{let[s,r]=j_(this,n,i);this.i._addBoundTextureToStream(i,s,r,e)}))}addBoolToStream(n,t,e){zt(this,t,(i=>{this.i._addBoolToInputStream(n,i,e)}))}addDoubleToStream(n,t,e){zt(this,t,(i=>{this.i._addDoubleToInputStream(n,i,e)}))}addFloatToStream(n,t,e){zt(this,t,(i=>{this.i._addFloatToInputStream(n,i,e)}))}addIntToStream(n,t,e){zt(this,t,(i=>{this.i._addIntToInputStream(n,i,e)}))}addUintToStream(n,t,e){zt(this,t,(i=>{this.i._addUintToInputStream(n,i,e)}))}addStringToStream(n,t,e){zt(this,t,(i=>{zt(this,n,(s=>{this.i._addStringToInputStream(s,i,e)}))}))}addStringRecordToStream(n,t,e){zt(this,t,(i=>{Q_(this,Object.keys(n),(s=>{Q_(this,Object.values(n),(r=>{this.i._addFlatHashMapToInputStream(s,r,Object.keys(n).length,i,e)}))}))}))}addProtoToStream(n,t,e,i){zt(this,e,(s=>{zt(this,t,(r=>{let a=this.i._malloc(n.length);this.i.HEAPU8.set(n,a),this.i._addProtoToInputStream(a,n.length,r,s,i),this.i._free(a)}))}))}addEmptyPacketToStream(n,t){zt(this,n,(e=>{this.i._addEmptyPacketToInputStream(e,t)}))}addBoolVectorToStream(n,t,e){zt(this,t,(i=>{let s=this.i._allocateBoolVector(n.length);if(!s)throw Error("Unable to allocate new bool vector on heap.");for(let r of n)this.i._addBoolVectorEntry(s,r);this.i._addBoolVectorToInputStream(s,i,e)}))}addDoubleVectorToStream(n,t,e){zt(this,t,(i=>{let s=this.i._allocateDoubleVector(n.length);if(!s)throw Error("Unable to allocate new double vector on heap.");for(let r of n)this.i._addDoubleVectorEntry(s,r);this.i._addDoubleVectorToInputStream(s,i,e)}))}addFloatVectorToStream(n,t,e){zt(this,t,(i=>{let s=this.i._allocateFloatVector(n.length);if(!s)throw Error("Unable to allocate new float vector on heap.");for(let r of n)this.i._addFloatVectorEntry(s,r);this.i._addFloatVectorToInputStream(s,i,e)}))}addIntVectorToStream(n,t,e){zt(this,t,(i=>{let s=this.i._allocateIntVector(n.length);if(!s)throw Error("Unable to allocate new int vector on heap.");for(let r of n)this.i._addIntVectorEntry(s,r);this.i._addIntVectorToInputStream(s,i,e)}))}addUintVectorToStream(n,t,e){zt(this,t,(i=>{let s=this.i._allocateUintVector(n.length);if(!s)throw Error("Unable to allocate new unsigned int vector on heap.");for(let r of n)this.i._addUintVectorEntry(s,r);this.i._addUintVectorToInputStream(s,i,e)}))}addStringVectorToStream(n,t,e){zt(this,t,(i=>{let s=this.i._allocateStringVector(n.length);if(!s)throw Error("Unable to allocate new string vector on heap.");for(let r of n)zt(this,r,(a=>{this.i._addStringVectorEntry(s,a)}));this.i._addStringVectorToInputStream(s,i,e)}))}addBoolToInputSidePacket(n,t){zt(this,t,(e=>{this.i._addBoolToInputSidePacket(n,e)}))}addDoubleToInputSidePacket(n,t){zt(this,t,(e=>{this.i._addDoubleToInputSidePacket(n,e)}))}addFloatToInputSidePacket(n,t){zt(this,t,(e=>{this.i._addFloatToInputSidePacket(n,e)}))}addIntToInputSidePacket(n,t){zt(this,t,(e=>{this.i._addIntToInputSidePacket(n,e)}))}addUintToInputSidePacket(n,t){zt(this,t,(e=>{this.i._addUintToInputSidePacket(n,e)}))}addStringToInputSidePacket(n,t){zt(this,t,(e=>{zt(this,n,(i=>{this.i._addStringToInputSidePacket(i,e)}))}))}addProtoToInputSidePacket(n,t,e){zt(this,e,(i=>{zt(this,t,(s=>{let r=this.i._malloc(n.length);this.i.HEAPU8.set(n,r),this.i._addProtoToInputSidePacket(r,n.length,s,i),this.i._free(r)}))}))}addBoolVectorToInputSidePacket(n,t){zt(this,t,(e=>{let i=this.i._allocateBoolVector(n.length);if(!i)throw Error("Unable to allocate new bool vector on heap.");for(let s of n)this.i._addBoolVectorEntry(i,s);this.i._addBoolVectorToInputSidePacket(i,e)}))}addDoubleVectorToInputSidePacket(n,t){zt(this,t,(e=>{let i=this.i._allocateDoubleVector(n.length);if(!i)throw Error("Unable to allocate new double vector on heap.");for(let s of n)this.i._addDoubleVectorEntry(i,s);this.i._addDoubleVectorToInputSidePacket(i,e)}))}addFloatVectorToInputSidePacket(n,t){zt(this,t,(e=>{let i=this.i._allocateFloatVector(n.length);if(!i)throw Error("Unable to allocate new float vector on heap.");for(let s of n)this.i._addFloatVectorEntry(i,s);this.i._addFloatVectorToInputSidePacket(i,e)}))}addIntVectorToInputSidePacket(n,t){zt(this,t,(e=>{let i=this.i._allocateIntVector(n.length);if(!i)throw Error("Unable to allocate new int vector on heap.");for(let s of n)this.i._addIntVectorEntry(i,s);this.i._addIntVectorToInputSidePacket(i,e)}))}addUintVectorToInputSidePacket(n,t){zt(this,t,(e=>{let i=this.i._allocateUintVector(n.length);if(!i)throw Error("Unable to allocate new unsigned int vector on heap.");for(let s of n)this.i._addUintVectorEntry(i,s);this.i._addUintVectorToInputSidePacket(i,e)}))}addStringVectorToInputSidePacket(n,t){zt(this,t,(e=>{let i=this.i._allocateStringVector(n.length);if(!i)throw Error("Unable to allocate new string vector on heap.");for(let s of n)zt(this,s,(r=>{this.i._addStringVectorEntry(i,r)}));this.i._addStringVectorToInputSidePacket(i,e)}))}attachBoolListener(n,t){ms(this,n,t),zt(this,n,(e=>{this.i._attachBoolListener(e)}))}attachBoolVectorListener(n,t){hr(this,n,t),zt(this,n,(e=>{this.i._attachBoolVectorListener(e)}))}attachIntListener(n,t){ms(this,n,t),zt(this,n,(e=>{this.i._attachIntListener(e)}))}attachIntVectorListener(n,t){hr(this,n,t),zt(this,n,(e=>{this.i._attachIntVectorListener(e)}))}attachUintListener(n,t){ms(this,n,t),zt(this,n,(e=>{this.i._attachUintListener(e)}))}attachUintVectorListener(n,t){hr(this,n,t),zt(this,n,(e=>{this.i._attachUintVectorListener(e)}))}attachDoubleListener(n,t){ms(this,n,t),zt(this,n,(e=>{this.i._attachDoubleListener(e)}))}attachDoubleVectorListener(n,t){hr(this,n,t),zt(this,n,(e=>{this.i._attachDoubleVectorListener(e)}))}attachFloatListener(n,t){ms(this,n,t),zt(this,n,(e=>{this.i._attachFloatListener(e)}))}attachFloatVectorListener(n,t){hr(this,n,t),zt(this,n,(e=>{this.i._attachFloatVectorListener(e)}))}attachStringListener(n,t){ms(this,n,t),zt(this,n,(e=>{this.i._attachStringListener(e)}))}attachStringVectorListener(n,t){hr(this,n,t),zt(this,n,(e=>{this.i._attachStringVectorListener(e)}))}attachProtoListener(n,t,e){ms(this,n,t),zt(this,n,(i=>{this.i._attachProtoListener(i,e||!1)}))}attachProtoVectorListener(n,t,e){hr(this,n,t),zt(this,n,(i=>{this.i._attachProtoVectorListener(i,e||!1)}))}attachAudioListener(n,t,e){this.i._attachAudioListener||console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'),ms(this,n,((i,s)=>{i=new Float32Array(i.buffer,i.byteOffset,i.length/4),t(i,s)})),zt(this,n,(i=>{this.i._attachAudioListener(i,e||!1)}))}finishProcessing(){this.i._waitUntilIdle()}closeGraph(){this.i._closeGraph(),this.i.simpleListeners=void 0,this.i.emptyPacketListeners=void 0}},class extends hx{get ea(){return this.i}qa(n,t,e){zt(this,t,(i=>{let[s,r]=j_(this,n,i);this.ea._addBoundTextureAsImageToStream(i,s,r,e)}))}U(n,t){ms(this,n,t),zt(this,n,(e=>{this.ea._attachImageListener(e)}))}ca(n,t){hr(this,n,t),zt(this,n,(e=>{this.ea._attachImageVectorListener(e)}))}})),hx,Li=class extends RA{};async function ve(n,t,e){return(async function(i,s,r,a){return wA(i,s,r,a)})(n,e.canvas??(rv()?void 0:document.createElement("canvas")),t,e)}function uv(n,t,e,i){if(n.T){let r=new Ny;if(e?.regionOfInterest){if(!n.pa)throw Error("This task doesn't support region-of-interest.");var s=e.regionOfInterest;if(s.left>=s.right||s.top>=s.bottom)throw Error("Expected RectF with left < right and top < bottom.");if(s.left<0||s.top<0||s.right>1||s.bottom>1)throw Error("Expected RectF values to be in [0,1].");Bt(r,1,(s.left+s.right)/2),Bt(r,2,(s.top+s.bottom)/2),Bt(r,4,s.right-s.left),Bt(r,3,s.bottom-s.top)}else Bt(r,1,.5),Bt(r,2,.5),Bt(r,4,1),Bt(r,3,1);if(e?.rotationDegrees){if(e?.rotationDegrees%90!=0)throw Error("Expected rotation to be a multiple of 90\xB0.");if(Bt(r,5,-Math.PI*e.rotationDegrees/180),e?.rotationDegrees%180!=0){let[a,o]=av(t);e=sn(r,3)*o/a,s=sn(r,4)*a/o,Bt(r,4,e),Bt(r,3,s)}}n.g.addProtoToStream(r.g(),"mediapipe.NormalizedRect",n.T,i)}n.g.qa(t,n.aa,i??performance.now()),n.finishProcessing()}function Di(n,t,e){if(n.baseOptions?.g())throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");uv(n,t,e,n.B+1)}function vs(n,t,e,i){if(!n.baseOptions?.g())throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");uv(n,t,e,i)}function uo(n,t,e,i){var s=t.data;let r=t.width,a=r*(t=t.height);if((s instanceof Uint8Array||s instanceof Float32Array)&&s.length!==a)throw Error("Unsupported channel count: "+s.length/a);return n=new yn([s],e,!1,n.g.i.canvas,n.O,r,t),i?n.clone():n}var ei=class extends Zu{constructor(n,t,e,i){super(n),this.g=n,this.aa=t,this.T=e,this.pa=i,this.O=new bo}l(n,t=!0){if("runningMode"in n&&tc(this.baseOptions,2,!!n.runningMode&&n.runningMode!=="IMAGE"),n.canvas!==void 0&&this.g.i.canvas!==n.canvas)throw Error("You must create a new task to reset the canvas.");return super.l(n,t)}close(){this.O.close(),super.close()}};ei.prototype.close=ei.prototype.close;var wi=class extends ei{constructor(n,t){super(new Li(n,t),"image_in","norm_rect_in",!1),this.j={detections:[]},Xt(n=this.h=new Rd,0,1,t=new $e),Bt(this.h,2,.5),Bt(this.h,3,.3)}get baseOptions(){return Se(this.h,$e,1)}set baseOptions(n){Xt(this.h,0,1,n)}o(n){return"minDetectionConfidence"in n&&Bt(this.h,2,n.minDetectionConfidence??.5),"minSuppressionThreshold"in n&&Bt(this.h,3,n.minSuppressionThreshold??.3),this.l(n)}D(n,t){return this.j={detections:[]},Di(this,n,t),this.j}F(n,t,e){return this.j={detections:[]},vs(this,n,e,t),this.j}m(){var n=new ni;He(n,"image_in"),He(n,"norm_rect_in"),Te(n,"detections");let t=new pi;$i(t,hA,this.h);let e=new Xn;gi(e,"mediapipe.tasks.vision.face_detector.FaceDetectorGraph"),Be(e,"IMAGE:image_in"),Be(e,"NORM_RECT:norm_rect_in"),be(e,"DETECTIONS:detections"),e.o(t),_i(n,e),this.g.attachProtoVectorListener("detections",((i,s)=>{for(let r of i)i=Py(r),this.j.detections.push(iv(i));It(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{It(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};wi.prototype.detectForVideo=wi.prototype.F,wi.prototype.detect=wi.prototype.D,wi.prototype.setOptions=wi.prototype.o,wi.createFromModelPath=async function(n,t){return ve(wi,n,{baseOptions:{modelAssetPath:t}})},wi.createFromModelBuffer=function(n,t){return ve(wi,n,{baseOptions:{modelAssetBuffer:t}})},wi.createFromOptions=function(n,t){return ve(wi,n,t)};var hg=Zi([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),ug=Zi([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),dg=Zi([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),dv=Zi([474,475],[475,476],[476,477],[477,474]),fg=Zi([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),pg=Zi([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),fv=Zi([469,470],[470,471],[471,472],[472,469]),mg=Zi([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),pv=[...hg,...ug,...dg,...fg,...pg,...mg],mv=Zi([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);function ux(n){n.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}var je=class extends ei{constructor(n,t){super(new Li(n,t),"image_in","norm_rect",!1),this.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,Xt(n=this.h=new By,0,1,t=new $e),this.v=new ky,Xt(this.h,0,3,this.v),this.s=new Rd,Xt(this.h,0,2,this.s),ys(this.s,4,1),Bt(this.s,2,.5),Bt(this.v,2,.5),Bt(this.h,4,.5)}get baseOptions(){return Se(this.h,$e,1)}set baseOptions(n){Xt(this.h,0,1,n)}o(n){return"numFaces"in n&&ys(this.s,4,n.numFaces??1),"minFaceDetectionConfidence"in n&&Bt(this.s,2,n.minFaceDetectionConfidence??.5),"minTrackingConfidence"in n&&Bt(this.h,4,n.minTrackingConfidence??.5),"minFacePresenceConfidence"in n&&Bt(this.v,2,n.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in n&&(this.outputFaceBlendshapes=!!n.outputFaceBlendshapes),"outputFacialTransformationMatrixes"in n&&(this.outputFacialTransformationMatrixes=!!n.outputFacialTransformationMatrixes),this.l(n)}D(n,t){return ux(this),Di(this,n,t),this.j}F(n,t,e){return ux(this),vs(this,n,e,t),this.j}m(){var n=new ni;He(n,"image_in"),He(n,"norm_rect"),Te(n,"face_landmarks");let t=new pi;$i(t,dA,this.h);let e=new Xn;gi(e,"mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"),Be(e,"IMAGE:image_in"),Be(e,"NORM_RECT:norm_rect"),be(e,"NORM_LANDMARKS:face_landmarks"),e.o(t),_i(n,e),this.g.attachProtoVectorListener("face_landmarks",((i,s)=>{for(let r of i)i=oc(r),this.j.faceLandmarks.push(Cd(i));It(this,s)})),this.g.attachEmptyPacketListener("face_landmarks",(i=>{It(this,i)})),this.outputFaceBlendshapes&&(Te(n,"blendshapes"),be(e,"BLENDSHAPES:blendshapes"),this.g.attachProtoVectorListener("blendshapes",((i,s)=>{if(this.outputFaceBlendshapes)for(let r of i)i=Ed(r),this.j.faceBlendshapes.push(ag(i.g()??[]));It(this,s)})),this.g.attachEmptyPacketListener("blendshapes",(i=>{It(this,i)}))),this.outputFacialTransformationMatrixes&&(Te(n,"face_geometry"),be(e,"FACE_GEOMETRY:face_geometry"),this.g.attachProtoVectorListener("face_geometry",((i,s)=>{if(this.outputFacialTransformationMatrixes)for(let r of i)(i=Se(uA(r),nA,2))&&this.j.facialTransformationMatrixes.push({rows:Ri(i,1)??0??0,columns:Ri(i,2)??0??0,data:Xr(i,3,vr,Wr()).slice()??[]});It(this,s)})),this.g.attachEmptyPacketListener("face_geometry",(i=>{It(this,i)}))),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};je.prototype.detectForVideo=je.prototype.F,je.prototype.detect=je.prototype.D,je.prototype.setOptions=je.prototype.o,je.createFromModelPath=function(n,t){return ve(je,n,{baseOptions:{modelAssetPath:t}})},je.createFromModelBuffer=function(n,t){return ve(je,n,{baseOptions:{modelAssetBuffer:t}})},je.createFromOptions=function(n,t){return ve(je,n,t)},je.FACE_LANDMARKS_LIPS=hg,je.FACE_LANDMARKS_LEFT_EYE=ug,je.FACE_LANDMARKS_LEFT_EYEBROW=dg,je.FACE_LANDMARKS_LEFT_IRIS=dv,je.FACE_LANDMARKS_RIGHT_EYE=fg,je.FACE_LANDMARKS_RIGHT_EYEBROW=pg,je.FACE_LANDMARKS_RIGHT_IRIS=fv,je.FACE_LANDMARKS_FACE_OVAL=mg,je.FACE_LANDMARKS_CONTOURS=pv,je.FACE_LANDMARKS_TESSELATION=mv;var gs=class extends ei{constructor(n,t){super(new Li(n,t),"image_in","norm_rect",!0),Xt(n=this.j=new Gy,0,1,t=new $e)}get baseOptions(){return Se(this.j,$e,1)}set baseOptions(n){Xt(this.j,0,1,n)}o(n){return super.l(n)}Oa(n,t,e){let i=typeof t!="function"?t:{};if(this.h=typeof t=="function"?t:e,Di(this,n,i??{}),!this.h)return this.s}m(){var n=new ni;He(n,"image_in"),He(n,"norm_rect"),Te(n,"stylized_image");let t=new pi;$i(t,fA,this.j);let e=new Xn;gi(e,"mediapipe.tasks.vision.face_stylizer.FaceStylizerGraph"),Be(e,"IMAGE:image_in"),Be(e,"NORM_RECT:norm_rect"),be(e,"STYLIZED_IMAGE:stylized_image"),e.o(t),_i(n,e),this.g.U("stylized_image",((i,s)=>{var r=!this.h,a=i.data,o=i.width;let l=o*(i=i.height);if(a instanceof Uint8Array)if(a.length===3*l){let c=new Uint8ClampedArray(4*l);for(let h=0;h<l;++h)c[4*h]=a[3*h],c[4*h+1]=a[3*h+1],c[4*h+2]=a[3*h+2],c[4*h+3]=255;a=new ImageData(c,o,i)}else{if(a.length!==4*l)throw Error("Unsupported channel count: "+a.length/l);a=new ImageData(new Uint8ClampedArray(a.buffer,a.byteOffset,a.length),o,i)}else if(!(a instanceof WebGLTexture))throw Error(`Unsupported format: ${a.constructor.name}`);o=new Mn([a],!1,!1,this.g.i.canvas,this.O,o,i),this.s=r=r?o.clone():o,this.h&&this.h(r),It(this,s)})),this.g.attachEmptyPacketListener("stylized_image",(i=>{this.s=null,this.h&&this.h(null),It(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};gs.prototype.stylize=gs.prototype.Oa,gs.prototype.setOptions=gs.prototype.o,gs.createFromModelPath=function(n,t){return ve(gs,n,{baseOptions:{modelAssetPath:t}})},gs.createFromModelBuffer=function(n,t){return ve(gs,n,{baseOptions:{modelAssetBuffer:t}})},gs.createFromOptions=function(n,t){return ve(gs,n,t)};var gg=Zi([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);function dx(n){n.gestures=[],n.landmarks=[],n.worldLandmarks=[],n.handedness=[]}function fx(n){return n.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:n.gestures,landmarks:n.landmarks,worldLandmarks:n.worldLandmarks,handedness:n.handedness,handednesses:n.handedness}}function px(n,t=!0){let e=[];for(let s of n){var i=Ed(s);n=[];for(let r of i.g())i=t&&Ri(r,1)!=null?Ri(r,1)??0:-1,n.push({score:sn(r,2)??0,index:i,categoryName:Ii(r,3)??""??"",displayName:Ii(r,4)??""??""});e.push(n)}return e}var ui=class extends ei{constructor(n,t){super(new Li(n,t),"image_in","norm_rect",!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Xt(n=this.j=new Wy,0,1,t=new $e),this.s=new ng,Xt(this.j,0,2,this.s),this.C=new eg,Xt(this.s,0,3,this.C),this.v=new Hy,Xt(this.s,0,2,this.v),this.h=new pA,Xt(this.j,0,3,this.h),Bt(this.v,2,.5),Bt(this.s,4,.5),Bt(this.C,2,.5)}get baseOptions(){return Se(this.j,$e,1)}set baseOptions(n){Xt(this.j,0,1,n)}o(n){if(ys(this.v,3,n.numHands??1),"minHandDetectionConfidence"in n&&Bt(this.v,2,n.minHandDetectionConfidence??.5),"minTrackingConfidence"in n&&Bt(this.s,4,n.minTrackingConfidence??.5),"minHandPresenceConfidence"in n&&Bt(this.C,2,n.minHandPresenceConfidence??.5),n.cannedGesturesClassifierOptions){var t=new Ya,e=t,i=rm(n.cannedGesturesClassifierOptions,Se(this.h,Ya,3)?.h());Xt(e,0,2,i),Xt(this.h,0,3,t)}else n.cannedGesturesClassifierOptions===void 0&&Se(this.h,Ya,3)?.g();return n.customGesturesClassifierOptions?(Xt(e=t=new Ya,0,2,i=rm(n.customGesturesClassifierOptions,Se(this.h,Ya,4)?.h())),Xt(this.h,0,4,t)):n.customGesturesClassifierOptions===void 0&&Se(this.h,Ya,4)?.g(),this.l(n)}Ja(n,t){return dx(this),Di(this,n,t),fx(this)}Ka(n,t,e){return dx(this),vs(this,n,e,t),fx(this)}m(){var n=new ni;He(n,"image_in"),He(n,"norm_rect"),Te(n,"hand_gestures"),Te(n,"hand_landmarks"),Te(n,"world_hand_landmarks"),Te(n,"handedness");let t=new pi;$i(t,mA,this.j);let e=new Xn;gi(e,"mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"),Be(e,"IMAGE:image_in"),Be(e,"NORM_RECT:norm_rect"),be(e,"HAND_GESTURES:hand_gestures"),be(e,"LANDMARKS:hand_landmarks"),be(e,"WORLD_LANDMARKS:world_hand_landmarks"),be(e,"HANDEDNESS:handedness"),e.o(t),_i(n,e),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(let r of i){i=oc(r);let a=[];for(let o of Vs(i,Dy,1))a.push({x:sn(o,1)??0,y:sn(o,2)??0,z:sn(o,3)??0,visibility:sn(o,4)??0});this.landmarks.push(a)}It(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{It(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(let r of i){i=eo(r);let a=[];for(let o of Vs(i,Ly,1))a.push({x:sn(o,1)??0,y:sn(o,2)??0,z:sn(o,3)??0,visibility:sn(o,4)??0});this.worldLandmarks.push(a)}It(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{It(this,i)})),this.g.attachProtoVectorListener("hand_gestures",((i,s)=>{this.gestures.push(...px(i,!1)),It(this,s)})),this.g.attachEmptyPacketListener("hand_gestures",(i=>{It(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{this.handedness.push(...px(i)),It(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{It(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};function mx(n){return{landmarks:n.landmarks,worldLandmarks:n.worldLandmarks,handednesses:n.handedness,handedness:n.handedness}}ui.prototype.recognizeForVideo=ui.prototype.Ka,ui.prototype.recognize=ui.prototype.Ja,ui.prototype.setOptions=ui.prototype.o,ui.createFromModelPath=function(n,t){return ve(ui,n,{baseOptions:{modelAssetPath:t}})},ui.createFromModelBuffer=function(n,t){return ve(ui,n,{baseOptions:{modelAssetBuffer:t}})},ui.createFromOptions=function(n,t){return ve(ui,n,t)},ui.HAND_CONNECTIONS=gg;var Hn=class extends ei{constructor(n,t){super(new Li(n,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Xt(n=this.h=new ng,0,1,t=new $e),this.s=new eg,Xt(this.h,0,3,this.s),this.j=new Hy,Xt(this.h,0,2,this.j),ys(this.j,3,1),Bt(this.j,2,.5),Bt(this.s,2,.5),Bt(this.h,4,.5)}get baseOptions(){return Se(this.h,$e,1)}set baseOptions(n){Xt(this.h,0,1,n)}o(n){return"numHands"in n&&ys(this.j,3,n.numHands??1),"minHandDetectionConfidence"in n&&Bt(this.j,2,n.minHandDetectionConfidence??.5),"minTrackingConfidence"in n&&Bt(this.h,4,n.minTrackingConfidence??.5),"minHandPresenceConfidence"in n&&Bt(this.s,2,n.minHandPresenceConfidence??.5),this.l(n)}D(n,t){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Di(this,n,t),mx(this)}F(n,t,e){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],vs(this,n,e,t),mx(this)}m(){var n=new ni;He(n,"image_in"),He(n,"norm_rect"),Te(n,"hand_landmarks"),Te(n,"world_hand_landmarks"),Te(n,"handedness");let t=new pi;$i(t,gA,this.h);let e=new Xn;gi(e,"mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"),Be(e,"IMAGE:image_in"),Be(e,"NORM_RECT:norm_rect"),be(e,"LANDMARKS:hand_landmarks"),be(e,"WORLD_LANDMARKS:world_hand_landmarks"),be(e,"HANDEDNESS:handedness"),e.o(t),_i(n,e),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(let r of i)i=oc(r),this.landmarks.push(Cd(i));It(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{It(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(let r of i)i=eo(r),this.worldLandmarks.push(Jl(i));It(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{It(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{var r=this.handedness,a=r.push;let o=[];for(let l of i){i=Ed(l);let c=[];for(let h of i.g())c.push({score:sn(h,2)??0,index:Ri(h,1)??0??-1,categoryName:Ii(h,3)??""??"",displayName:Ii(h,4)??""??""});o.push(c)}a.call(r,...o),It(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{It(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Hn.prototype.detectForVideo=Hn.prototype.F,Hn.prototype.detect=Hn.prototype.D,Hn.prototype.setOptions=Hn.prototype.o,Hn.createFromModelPath=function(n,t){return ve(Hn,n,{baseOptions:{modelAssetPath:t}})},Hn.createFromModelBuffer=function(n,t){return ve(Hn,n,{baseOptions:{modelAssetBuffer:t}})},Hn.createFromOptions=function(n,t){return ve(Hn,n,t)},Hn.HAND_CONNECTIONS=gg;var gv=Zi([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);function gx(n){n.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function _x(n){try{if(!n.C)return n.h;n.C(n.h)}finally{Pd(n)}}function Xu(n,t){n=oc(n),t.push(Cd(n))}var We=class extends ei{constructor(n,t){super(new Li(n,t),"input_frames_image",null,!1),this.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,Xt(n=this.j=new Zy,0,1,t=new $e),this.J=new eg,Xt(this.j,0,2,this.J),this.Z=new _A,Xt(this.j,0,3,this.Z),this.s=new Rd,Xt(this.j,0,4,this.s),this.H=new ky,Xt(this.j,0,5,this.H),this.v=new qy,Xt(this.j,0,6,this.v),this.K=new Yy,Xt(this.j,0,7,this.K),Bt(this.s,2,.5),Bt(this.s,3,.3),Bt(this.H,2,.5),Bt(this.v,2,.5),Bt(this.v,3,.3),Bt(this.K,2,.5),Bt(this.J,2,.5)}get baseOptions(){return Se(this.j,$e,1)}set baseOptions(n){Xt(this.j,0,1,n)}o(n){return"minFaceDetectionConfidence"in n&&Bt(this.s,2,n.minFaceDetectionConfidence??.5),"minFaceSuppressionThreshold"in n&&Bt(this.s,3,n.minFaceSuppressionThreshold??.3),"minFacePresenceConfidence"in n&&Bt(this.H,2,n.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in n&&(this.outputFaceBlendshapes=!!n.outputFaceBlendshapes),"minPoseDetectionConfidence"in n&&Bt(this.v,2,n.minPoseDetectionConfidence??.5),"minPoseSuppressionThreshold"in n&&Bt(this.v,3,n.minPoseSuppressionThreshold??.3),"minPosePresenceConfidence"in n&&Bt(this.K,2,n.minPosePresenceConfidence??.5),"outputPoseSegmentationMasks"in n&&(this.outputPoseSegmentationMasks=!!n.outputPoseSegmentationMasks),"minHandLandmarksConfidence"in n&&Bt(this.J,2,n.minHandLandmarksConfidence??.5),this.l(n)}D(n,t,e){let i=typeof t!="function"?t:{};return this.C=typeof t=="function"?t:e,gx(this),Di(this,n,i),_x(this)}F(n,t,e,i){let s=typeof e!="function"?e:{};return this.C=typeof e=="function"?e:i,gx(this),vs(this,n,s,t),_x(this)}m(){var n=new ni;He(n,"input_frames_image"),Te(n,"pose_landmarks"),Te(n,"pose_world_landmarks"),Te(n,"face_landmarks"),Te(n,"left_hand_landmarks"),Te(n,"left_hand_world_landmarks"),Te(n,"right_hand_landmarks"),Te(n,"right_hand_world_landmarks");let t=new pi,e=new F_;jp(e,1,mo("type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),""),(function(s,r){if(r!=null)if(Array.isArray(r))ke(s,2,Hx(r));else{if(!(typeof r=="string"||r instanceof zs||ic(r)))throw Error("invalid value in Any.value field: "+r+" expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");jp(s,2,ym(r,!1),Yr())}})(e,this.j.g());let i=new Xn;gi(i,"mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"),id(i,8,F_,e),Be(i,"IMAGE:input_frames_image"),be(i,"POSE_LANDMARKS:pose_landmarks"),be(i,"POSE_WORLD_LANDMARKS:pose_world_landmarks"),be(i,"FACE_LANDMARKS:face_landmarks"),be(i,"LEFT_HAND_LANDMARKS:left_hand_landmarks"),be(i,"LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"),be(i,"RIGHT_HAND_LANDMARKS:right_hand_landmarks"),be(i,"RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"),i.o(t),_i(n,i),Id(this,n),this.g.attachProtoListener("pose_landmarks",((s,r)=>{Xu(s,this.h.poseLandmarks),It(this,r)})),this.g.attachEmptyPacketListener("pose_landmarks",(s=>{It(this,s)})),this.g.attachProtoListener("pose_world_landmarks",((s,r)=>{var a=this.h.poseWorldLandmarks;s=eo(s),a.push(Jl(s)),It(this,r)})),this.g.attachEmptyPacketListener("pose_world_landmarks",(s=>{It(this,s)})),this.outputPoseSegmentationMasks&&(be(i,"POSE_SEGMENTATION_MASK:pose_segmentation_mask"),lo(this,"pose_segmentation_mask"),this.g.U("pose_segmentation_mask",((s,r)=>{this.h.poseSegmentationMasks=[uo(this,s,!0,!this.C)],It(this,r)})),this.g.attachEmptyPacketListener("pose_segmentation_mask",(s=>{this.h.poseSegmentationMasks=[],It(this,s)}))),this.g.attachProtoListener("face_landmarks",((s,r)=>{Xu(s,this.h.faceLandmarks),It(this,r)})),this.g.attachEmptyPacketListener("face_landmarks",(s=>{It(this,s)})),this.outputFaceBlendshapes&&(Te(n,"extra_blendshapes"),be(i,"FACE_BLENDSHAPES:extra_blendshapes"),this.g.attachProtoListener("extra_blendshapes",((s,r)=>{var a=this.h.faceBlendshapes;this.outputFaceBlendshapes&&(s=Ed(s),a.push(ag(s.g()??[]))),It(this,r)})),this.g.attachEmptyPacketListener("extra_blendshapes",(s=>{It(this,s)}))),this.g.attachProtoListener("left_hand_landmarks",((s,r)=>{Xu(s,this.h.leftHandLandmarks),It(this,r)})),this.g.attachEmptyPacketListener("left_hand_landmarks",(s=>{It(this,s)})),this.g.attachProtoListener("left_hand_world_landmarks",((s,r)=>{var a=this.h.leftHandWorldLandmarks;s=eo(s),a.push(Jl(s)),It(this,r)})),this.g.attachEmptyPacketListener("left_hand_world_landmarks",(s=>{It(this,s)})),this.g.attachProtoListener("right_hand_landmarks",((s,r)=>{Xu(s,this.h.rightHandLandmarks),It(this,r)})),this.g.attachEmptyPacketListener("right_hand_landmarks",(s=>{It(this,s)})),this.g.attachProtoListener("right_hand_world_landmarks",((s,r)=>{var a=this.h.rightHandWorldLandmarks;s=eo(s),a.push(Jl(s)),It(this,r)})),this.g.attachEmptyPacketListener("right_hand_world_landmarks",(s=>{It(this,s)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};We.prototype.detectForVideo=We.prototype.F,We.prototype.detect=We.prototype.D,We.prototype.setOptions=We.prototype.o,We.createFromModelPath=function(n,t){return ve(We,n,{baseOptions:{modelAssetPath:t}})},We.createFromModelBuffer=function(n,t){return ve(We,n,{baseOptions:{modelAssetBuffer:t}})},We.createFromOptions=function(n,t){return ve(We,n,t)},We.HAND_CONNECTIONS=gg,We.POSE_CONNECTIONS=gv,We.FACE_LANDMARKS_LIPS=hg,We.FACE_LANDMARKS_LEFT_EYE=ug,We.FACE_LANDMARKS_LEFT_EYEBROW=dg,We.FACE_LANDMARKS_LEFT_IRIS=dv,We.FACE_LANDMARKS_RIGHT_EYE=fg,We.FACE_LANDMARKS_RIGHT_EYEBROW=pg,We.FACE_LANDMARKS_RIGHT_IRIS=fv,We.FACE_LANDMARKS_FACE_OVAL=mg,We.FACE_LANDMARKS_CONTOURS=pv,We.FACE_LANDMARKS_TESSELATION=mv;var Ti=class extends ei{constructor(n,t){super(new Li(n,t),"input_image","norm_rect",!0),this.j={classifications:[]},Xt(n=this.h=new Ky,0,1,t=new $e)}get baseOptions(){return Se(this.h,$e,1)}set baseOptions(n){Xt(this.h,0,1,n)}o(n){return Xt(this.h,0,2,rm(n,Se(this.h,jm,2))),this.l(n)}sa(n,t){return this.j={classifications:[]},Di(this,n,t),this.j}ta(n,t,e){return this.j={classifications:[]},vs(this,n,e,t),this.j}m(){var n=new ni;He(n,"input_image"),He(n,"norm_rect"),Te(n,"classifications");let t=new pi;$i(t,xA,this.h);let e=new Xn;gi(e,"mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"),Be(e,"IMAGE:input_image"),Be(e,"NORM_RECT:norm_rect"),be(e,"CLASSIFICATIONS:classifications"),e.o(t),_i(n,e),this.g.attachProtoListener("classifications",((i,s)=>{this.j=(function(r){let a={classifications:Vs(r,sA,1).map((o=>ag(Se(o,Cy,4)?.g()??[],Ri(o,2)??0,Ii(o,3)??"")))};return nd(ao(r,2))!=null&&(a.timestampMs=nd(ao(r,2))??0),a})(rA(i)),It(this,s)})),this.g.attachEmptyPacketListener("classifications",(i=>{It(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Ti.prototype.classifyForVideo=Ti.prototype.ta,Ti.prototype.classify=Ti.prototype.sa,Ti.prototype.setOptions=Ti.prototype.o,Ti.createFromModelPath=function(n,t){return ve(Ti,n,{baseOptions:{modelAssetPath:t}})},Ti.createFromModelBuffer=function(n,t){return ve(Ti,n,{baseOptions:{modelAssetBuffer:t}})},Ti.createFromOptions=function(n,t){return ve(Ti,n,t)};var di=class extends ei{constructor(n,t){super(new Li(n,t),"image_in","norm_rect",!0),this.h=new Jy,this.embeddings={embeddings:[]},Xt(n=this.h,0,1,t=new $e)}get baseOptions(){return Se(this.h,$e,1)}set baseOptions(n){Xt(this.h,0,1,n)}o(n){var t=this.h,e=Se(this.h,X_,2);return e=e?e.clone():new X_,n.l2Normalize!==void 0?tc(e,1,n.l2Normalize):"l2Normalize"in n&&ke(e,1),n.quantize!==void 0?tc(e,2,n.quantize):"quantize"in n&&ke(e,2),Xt(t,0,2,e),this.l(n)}za(n,t){return Di(this,n,t),this.embeddings}Aa(n,t,e){return vs(this,n,e,t),this.embeddings}m(){var n=new ni;He(n,"image_in"),He(n,"norm_rect"),Te(n,"embeddings_out");let t=new pi;$i(t,yA,this.h);let e=new Xn;gi(e,"mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"),Be(e,"IMAGE:image_in"),Be(e,"NORM_RECT:norm_rect"),be(e,"EMBEDDINGS:embeddings_out"),e.o(t),_i(n,e),this.g.attachProtoListener("embeddings_out",((i,s)=>{i=lA(i),this.embeddings=(function(r){return{embeddings:Vs(r,oA,1).map((a=>{let o={headIndex:Ri(a,3)??0??-1,headName:Ii(a,4)??""??""};if(Yx(a,W_,Bp(a,1))!==void 0)a=Xr(a=Se(a,W_,Bp(a,1)),1,vr,Wr()),o.floatEmbedding=a.slice();else{let l=new Uint8Array(0);o.quantizedEmbedding=Se(a,aA,Bp(a,2))?.oa()?.h()??l}return o})),timestampMs:nd(ao(r,2))??0}})(i),It(this,s)})),this.g.attachEmptyPacketListener("embeddings_out",(i=>{It(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};di.cosineSimilarity=function(n,t){if(n.floatEmbedding&&t.floatEmbedding)n=K_(n.floatEmbedding,t.floatEmbedding);else{if(!n.quantizedEmbedding||!t.quantizedEmbedding)throw Error("Cannot compute cosine similarity between quantized and float embeddings.");n=K_(Z_(n.quantizedEmbedding),Z_(t.quantizedEmbedding))}return n},di.prototype.embedForVideo=di.prototype.Aa,di.prototype.embed=di.prototype.za,di.prototype.setOptions=di.prototype.o,di.createFromModelPath=function(n,t){return ve(di,n,{baseOptions:{modelAssetPath:t}})},di.createFromModelBuffer=function(n,t){return ve(di,n,{baseOptions:{modelAssetBuffer:t}})},di.createFromOptions=function(n,t){return ve(di,n,t)};var cm=class{constructor(n,t,e){this.confidenceMasks=n,this.categoryMask=t,this.qualityScores=e}close(){this.confidenceMasks?.forEach((n=>{n.close()})),this.categoryMask?.close()}};function xx(n){n.categoryMask=void 0,n.confidenceMasks=void 0,n.qualityScores=void 0}function yx(n){try{let t=new cm(n.confidenceMasks,n.categoryMask,n.qualityScores);if(!n.j)return t;n.j(t)}finally{Pd(n)}}cm.prototype.close=cm.prototype.close;var Qn=class extends ei{constructor(n,t){super(new Li(n,t),"image_in","norm_rect",!1),this.s=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new rg,this.v=new jy,Xt(this.h,0,3,this.v),Xt(n=this.h,0,1,t=new $e)}get baseOptions(){return Se(this.h,$e,1)}set baseOptions(n){Xt(this.h,0,1,n)}o(n){return n.displayNamesLocale!==void 0?ke(this.h,2,mo(n.displayNamesLocale)):"displayNamesLocale"in n&&ke(this.h,2),"outputCategoryMask"in n&&(this.outputCategoryMask=n.outputCategoryMask??!1),"outputConfidenceMasks"in n&&(this.outputConfidenceMasks=n.outputConfidenceMasks??!0),super.l(n)}I(){(function(n){let t=Vs(n.da(),Xn,1).filter((e=>(Ii(e,1)??"").includes("mediapipe.tasks.TensorsToSegmentationCalculator")));if(n.s=[],t.length>1)throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");t.length===1&&(Se(t[0],pi,7)?.l()?.g()??new Map).forEach(((e,i)=>{n.s[Number(i)]=Ii(e,1)??""}))})(this)}segment(n,t,e){let i=typeof t!="function"?t:{};return this.j=typeof t=="function"?t:e,xx(this),Di(this,n,i),yx(this)}Ma(n,t,e,i){let s=typeof e!="function"?e:{};return this.j=typeof e=="function"?e:i,xx(this),vs(this,n,s,t),yx(this)}Da(){return this.s}m(){var n=new ni;He(n,"image_in"),He(n,"norm_rect");let t=new pi;$i(t,tv,this.h);let e=new Xn;gi(e,"mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"),Be(e,"IMAGE:image_in"),Be(e,"NORM_RECT:norm_rect"),e.o(t),_i(n,e),Id(this,n),this.outputConfidenceMasks&&(Te(n,"confidence_masks"),be(e,"CONFIDENCE_MASKS:confidence_masks"),lo(this,"confidence_masks"),this.g.ca("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>uo(this,r,!0,!this.j))),It(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],It(this,i)}))),this.outputCategoryMask&&(Te(n,"category_mask"),be(e,"CATEGORY_MASK:category_mask"),lo(this,"category_mask"),this.g.U("category_mask",((i,s)=>{this.categoryMask=uo(this,i,!1,!this.j),It(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,It(this,i)}))),Te(n,"quality_scores"),be(e,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,It(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,It(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Qn.prototype.getLabels=Qn.prototype.Da,Qn.prototype.segmentForVideo=Qn.prototype.Ma,Qn.prototype.segment=Qn.prototype.segment,Qn.prototype.setOptions=Qn.prototype.o,Qn.createFromModelPath=function(n,t){return ve(Qn,n,{baseOptions:{modelAssetPath:t}})},Qn.createFromModelBuffer=function(n,t){return ve(Qn,n,{baseOptions:{modelAssetBuffer:t}})},Qn.createFromOptions=function(n,t){return ve(Qn,n,t)};var hm=class{constructor(n,t,e){this.confidenceMasks=n,this.categoryMask=t,this.qualityScores=e}close(){this.confidenceMasks?.forEach((n=>{n.close()})),this.categoryMask?.close()}};hm.prototype.close=hm.prototype.close;var CA=class extends Ut{constructor(n){super(n)}},Za=[0,tn,-2],od=[0,Os,-3,Xe,Os,-1],vx=[0,od],bx=[0,od,tn,-1],$p=class extends Ut{constructor(n){super(n)}},Mx=[0,Os,-1,Xe],IA=class extends Ut{constructor(n){super(n)}},Sx=class extends Ut{constructor(n){super(n)}},um=[1,2,3,4,5,6,7,8,9,10,14,15],_v=class extends Ut{constructor(n){super(n)}};_v.prototype.g=Ad([0,vn,[0,um,Pe,od,Pe,[0,od,Za],Pe,vx,Pe,[0,vx,Za],Pe,Mx,Pe,[0,Os,-3,Xe,Pi],Pe,[0,Os,-3,Xe],Pe,[0,Ie,Os,-2,Xe,tn,Xe,-1,2,Os,Za],Pe,bx,Pe,[0,bx,Za],Os,Za,Ie,Pe,[0,Os,-3,Xe,Za,-1],Pe,[0,vn,Mx]],Ie,[0,Ie,tn,-1,Xe]]);var _s=class extends ei{constructor(n,t){super(new Li(n,t),"image_in","norm_rect_in",!1),this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new rg,this.s=new jy,Xt(this.h,0,3,this.s),Xt(n=this.h,0,1,t=new $e)}get baseOptions(){return Se(this.h,$e,1)}set baseOptions(n){Xt(this.h,0,1,n)}o(n){return"outputCategoryMask"in n&&(this.outputCategoryMask=n.outputCategoryMask??!1),"outputConfidenceMasks"in n&&(this.outputConfidenceMasks=n.outputConfidenceMasks??!0),super.l(n)}segment(n,t,e,i){let s=typeof e!="function"?e:{};this.j=typeof e=="function"?e:i,this.qualityScores=this.categoryMask=this.confidenceMasks=void 0,e=this.B+1,i=new _v;let r=new Sx;var a=new CA;if(ys(a,1,255),Xt(r,0,12,a),t.keypoint&&t.scribble)throw Error("Cannot provide both keypoint and scribble.");if(t.keypoint){var o=new $p;tc(o,3,!0),Bt(o,1,t.keypoint.x),Bt(o,2,t.keypoint.y),Zl(r,5,um,o)}else{if(!t.scribble)throw Error("Must provide either a keypoint or a scribble.");for(o of(a=new IA,t.scribble))tc(t=new $p,3,!0),Bt(t,1,o.x),Bt(t,2,o.y),id(a,1,$p,t);Zl(r,15,um,a)}id(i,1,Sx,r),this.g.addProtoToStream(i.g(),"drishti.RenderData","roi_in",e),Di(this,n,s);t:{try{let c=new hm(this.confidenceMasks,this.categoryMask,this.qualityScores);if(!this.j){var l=c;break t}this.j(c)}finally{Pd(this)}l=void 0}return l}m(){var n=new ni;He(n,"image_in"),He(n,"roi_in"),He(n,"norm_rect_in");let t=new pi;$i(t,tv,this.h);let e=new Xn;gi(e,"mediapipe.tasks.vision.interactive_segmenter.InteractiveSegmenterGraph"),Be(e,"IMAGE:image_in"),Be(e,"ROI:roi_in"),Be(e,"NORM_RECT:norm_rect_in"),e.o(t),_i(n,e),Id(this,n),this.outputConfidenceMasks&&(Te(n,"confidence_masks"),be(e,"CONFIDENCE_MASKS:confidence_masks"),lo(this,"confidence_masks"),this.g.ca("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>uo(this,r,!0,!this.j))),It(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],It(this,i)}))),this.outputCategoryMask&&(Te(n,"category_mask"),be(e,"CATEGORY_MASK:category_mask"),lo(this,"category_mask"),this.g.U("category_mask",((i,s)=>{this.categoryMask=uo(this,i,!1,!this.j),It(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,It(this,i)}))),Te(n,"quality_scores"),be(e,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,It(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,It(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};_s.prototype.segment=_s.prototype.segment,_s.prototype.setOptions=_s.prototype.o,_s.createFromModelPath=function(n,t){return ve(_s,n,{baseOptions:{modelAssetPath:t}})},_s.createFromModelBuffer=function(n,t){return ve(_s,n,{baseOptions:{modelAssetBuffer:t}})},_s.createFromOptions=function(n,t){return ve(_s,n,t)};var Ai=class extends ei{constructor(n,t){super(new Li(n,t),"input_frame_gpu","norm_rect",!1),this.j={detections:[]},Xt(n=this.h=new ev,0,1,t=new $e)}get baseOptions(){return Se(this.h,$e,1)}set baseOptions(n){Xt(this.h,0,1,n)}o(n){return n.displayNamesLocale!==void 0?ke(this.h,2,mo(n.displayNamesLocale)):"displayNamesLocale"in n&&ke(this.h,2),n.maxResults!==void 0?ys(this.h,3,n.maxResults):"maxResults"in n&&ke(this.h,3),n.scoreThreshold!==void 0?Bt(this.h,4,n.scoreThreshold):"scoreThreshold"in n&&ke(this.h,4),n.categoryAllowlist!==void 0?sd(this.h,5,n.categoryAllowlist):"categoryAllowlist"in n&&ke(this.h,5),n.categoryDenylist!==void 0?sd(this.h,6,n.categoryDenylist):"categoryDenylist"in n&&ke(this.h,6),this.l(n)}D(n,t){return this.j={detections:[]},Di(this,n,t),this.j}F(n,t,e){return this.j={detections:[]},vs(this,n,e,t),this.j}m(){var n=new ni;He(n,"input_frame_gpu"),He(n,"norm_rect"),Te(n,"detections");let t=new pi;$i(t,bA,this.h);let e=new Xn;gi(e,"mediapipe.tasks.vision.ObjectDetectorGraph"),Be(e,"IMAGE:input_frame_gpu"),Be(e,"NORM_RECT:norm_rect"),be(e,"DETECTIONS:detections"),e.o(t),_i(n,e),this.g.attachProtoVectorListener("detections",((i,s)=>{for(let r of i)i=Py(r),this.j.detections.push(iv(i));It(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{It(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Ai.prototype.detectForVideo=Ai.prototype.F,Ai.prototype.detect=Ai.prototype.D,Ai.prototype.setOptions=Ai.prototype.o,Ai.createFromModelPath=async function(n,t){return ve(Ai,n,{baseOptions:{modelAssetPath:t}})},Ai.createFromModelBuffer=function(n,t){return ve(Ai,n,{baseOptions:{modelAssetBuffer:t}})},Ai.createFromOptions=function(n,t){return ve(Ai,n,t)};var dm=class{constructor(n,t,e){this.landmarks=n,this.worldLandmarks=t,this.segmentationMasks=e}close(){this.segmentationMasks?.forEach((n=>{n.close()}))}};function wx(n){n.landmarks=[],n.worldLandmarks=[],n.segmentationMasks=void 0}function Tx(n){try{let t=new dm(n.landmarks,n.worldLandmarks,n.segmentationMasks);if(!n.s)return t;n.s(t)}finally{Pd(n)}}dm.prototype.close=dm.prototype.close;var fi=class extends ei{constructor(n,t){super(new Li(n,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,Xt(n=this.h=new nv,0,1,t=new $e),this.v=new Yy,Xt(this.h,0,3,this.v),this.j=new qy,Xt(this.h,0,2,this.j),ys(this.j,4,1),Bt(this.j,2,.5),Bt(this.v,2,.5),Bt(this.h,4,.5)}get baseOptions(){return Se(this.h,$e,1)}set baseOptions(n){Xt(this.h,0,1,n)}o(n){return"numPoses"in n&&ys(this.j,4,n.numPoses??1),"minPoseDetectionConfidence"in n&&Bt(this.j,2,n.minPoseDetectionConfidence??.5),"minTrackingConfidence"in n&&Bt(this.h,4,n.minTrackingConfidence??.5),"minPosePresenceConfidence"in n&&Bt(this.v,2,n.minPosePresenceConfidence??.5),"outputSegmentationMasks"in n&&(this.outputSegmentationMasks=n.outputSegmentationMasks??!1),this.l(n)}D(n,t,e){let i=typeof t!="function"?t:{};return this.s=typeof t=="function"?t:e,wx(this),Di(this,n,i),Tx(this)}F(n,t,e,i){let s=typeof e!="function"?e:{};return this.s=typeof e=="function"?e:i,wx(this),vs(this,n,s,t),Tx(this)}m(){var n=new ni;He(n,"image_in"),He(n,"norm_rect"),Te(n,"normalized_landmarks"),Te(n,"world_landmarks"),Te(n,"segmentation_masks");let t=new pi;$i(t,MA,this.h);let e=new Xn;gi(e,"mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"),Be(e,"IMAGE:image_in"),Be(e,"NORM_RECT:norm_rect"),be(e,"NORM_LANDMARKS:normalized_landmarks"),be(e,"WORLD_LANDMARKS:world_landmarks"),e.o(t),_i(n,e),Id(this,n),this.g.attachProtoVectorListener("normalized_landmarks",((i,s)=>{this.landmarks=[];for(let r of i)i=oc(r),this.landmarks.push(Cd(i));It(this,s)})),this.g.attachEmptyPacketListener("normalized_landmarks",(i=>{this.landmarks=[],It(this,i)})),this.g.attachProtoVectorListener("world_landmarks",((i,s)=>{this.worldLandmarks=[];for(let r of i)i=eo(r),this.worldLandmarks.push(Jl(i));It(this,s)})),this.g.attachEmptyPacketListener("world_landmarks",(i=>{this.worldLandmarks=[],It(this,i)})),this.outputSegmentationMasks&&(be(e,"SEGMENTATION_MASK:segmentation_masks"),lo(this,"segmentation_masks"),this.g.ca("segmentation_masks",((i,s)=>{this.segmentationMasks=i.map((r=>uo(this,r,!0,!this.s))),It(this,s)})),this.g.attachEmptyPacketListener("segmentation_masks",(i=>{this.segmentationMasks=[],It(this,i)}))),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};fi.prototype.detectForVideo=fi.prototype.F,fi.prototype.detect=fi.prototype.D,fi.prototype.setOptions=fi.prototype.o,fi.createFromModelPath=function(n,t){return ve(fi,n,{baseOptions:{modelAssetPath:t}})},fi.createFromModelBuffer=function(n,t){return ve(fi,n,{baseOptions:{modelAssetBuffer:t}})},fi.createFromOptions=function(n,t){return ve(fi,n,t)},fi.POSE_CONNECTIONS=gv;var _g=[60,100,150,220,320,460,660,950,1350,1900,2700,4e3,6e3,9e3];function xg(n,t,e,i){let s=new Float32Array(4096),r=new Float32Array(4096),a=Math.min(e,4096);for(let l=0;l<a;l++)s[l]=(n[t+l]||0)*(.5-.5*Math.cos(2*Math.PI*Math.min(a-1,l+a*.12)/(a-1)));for(let l=1,c=0;l<4096;l++){let h=2048;for(;c&h;h>>=1)c^=h;if(c^=h,l<c){let u=s[l];s[l]=s[c],s[c]=u}}for(let l=2;l<=4096;l<<=1){let c=-2*Math.PI/l,h=Math.cos(c),u=Math.sin(c);for(let d=0;d<4096;d+=l){let f=1,p=0;for(let x=0;x<l/2;x++){let _=d+x,g=_+l/2,y=s[g]*f-r[g]*p,b=s[g]*p+r[g]*f;s[g]=s[_]-y,r[g]=r[_]-b,s[_]+=y,r[_]+=b;let v=f*h-p*u;p=f*u+p*h,f=v}}}let o=new Array(_g.length-1).fill(0);for(let l=0;l<o.length;l++){let c=Math.max(1,Math.round(_g[l]*4096/i)),h=Math.max(c+1,Math.round(_g[l+1]*4096/i));for(let u=c;u<h;u++)o[l]+=s[u]*s[u]+r[u]*r[u]}return o}function vg(n,t){let e=i=>Math.round(i*t);return[xg(n,0,e(.032),t),xg(n,e(.03),e(.04),t),xg(n,e(.07),e(.06),t)]}var PA=(n,t,e=1)=>n.map((i,s)=>i.map((r,a)=>r+e*t[s][a]));function xv(n,t){let e=n[0].reduce((s,r)=>s+r,0)+1e-12,i=[];return n.forEach((s,r)=>s.forEach(a=>i.push(Math.log10(Math.max(a,t?t[r][i.length%s.length]*1.5:0)/e+(r?1e-4:3e-4))*(r===0?1:.8)))),i}var yg={na:["na"],tin:["tin"],tun:["tun"],te:["te"],ghe:["ghe"],ka:["ka"],dha:["na","ghe"],dhin:["tin","ghe"]},cc=class n{constructor(){this.ex={},this.cls=null,this.floor=null}add(t,e){(this.ex[t]||=[]).push(e),this.cls=null}get taught(){return["na","tin","te","ghe","ka"].filter(t=>(this.ex[t]||[]).length>=3)}build(){let t={},e=this.ex;for(let o in yg){let l=yg[o];if(!l.every(u=>e[u]?.length))continue;let c=l.length===1?e[o]:e[l[0]].flatMap((u,d)=>e[l[1]].map((f,p)=>PA(u,f,[.5,1,2][(d+p)%3])));l.length>1&&e[o]&&c.push(...e[o],...e[o]);let h=c.map(u=>xv(u,this.floor));t[o]={n:h.length,m:h[0].map((u,d)=>h.reduce((f,p)=>f+p[d],0)/h.length),V:h}}let i=Object.values(t)[0]?.m.length||0,s=new Array(i).fill(0),r=0;for(let o in t){if(yg[o].length>1)continue;let l=t[o];for(let c of l.V)r++,c.forEach((h,u)=>s[u]+=(h-l.m[u])**2)}let a=Object.keys(t).length;this.sd=s.map(o=>o/Math.max(1,r-a)*.7+.035),this.cls=t}name(t,e){this.cls||this.build();let i=xv(t,this.floor),s={};for(let l in this.cls){if(e&&!e.includes(l))continue;let c=this.cls[l].m,h=0;for(let u=0;u<i.length;u++)h+=Math.min(12,(i[u]-c[u])**2/this.sd[u]);s[l]=-h/5}let r=Math.max(...Object.values(s)),a=0;for(let l in s)a+=s[l]=Math.exp(Math.max(-30,s[l]-r));for(let l in s)s[l]/=a;return{best:Object.keys(s).reduce((l,c)=>s[c]>s[l]?c:l,Object.keys(s)[0]),p:s}}save(){let t=e=>e.map(i=>i.map(s=>+s.toPrecision(3)));return{ex:Object.fromEntries(Object.entries(this.ex).map(([e,i])=>[e,i.slice(-8).map(t)])),floor:this.floor&&t(this.floor)}}static load(t){let e=new n;return t?.ex&&(e.ex=t.ex,e.floor=t.floor||null),e}};var Xs=n=>[...n].sort((t,e)=>t-e)[n.length>>1],bg=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),yv=(n,t,e,i)=>{let s=0,r=0,a=0;for(let o=0;o<3;o++){let l=n[t][o]-n[e][o],c=n[i][o]-n[e][o];s+=l*c,r+=l*l,a+=c*c}return 180-Math.acos(bg(s/Math.sqrt(r*a||1),-1,1))*180/Math.PI},ii={na:"d",tin:"d",tun:"d",te:"d",ghe:"b",ka:"b"},Rn={na:["na"],tin:["tin"],tun:["tun"],te:["te"],ghe:["ghe"],ka:["ka"],dha:["na","ghe"],dhin:["tin","ghe"]},Nd={na:{i:[.84,.17],m:[.98,.17]},tin:{i:[.6,.15],m:[.8,.17]},tun:{i:[.1,.13],m:[.34,.16]},te:{i:[.34,.2],m:[.24,.13]},ghe:{a:[60,10]},ka:{a:[30,9]}},Ud=class{constructor(t=4/3){this.ar=t,this.F=[],this.ring={d:{cx:.3,cy:.5,rx:.17,ry:.15},b:{cx:.7,cy:.5,rx:.24,ry:.2}},this.off={d:null,b:null},this.mine={}}disc(t,e){let i=this.ring[t];return[(e[0]-i.cx)/i.rx,(e[1]-i.cy)/i.ry]}near(t,e){return Math.min(...[8,12,16,0].map(i=>Math.hypot(...this.disc(e,t.l[i]))))}add(t,e){for(this.F.push({t,h:e});this.F.length>90;)this.F.shift()}hand(t,e){let i=e==="d"?"b":"d";return t.h.filter(s=>this.near(s,e)<=this.near(s,i)&&this.near(s,e)<1.9).sort((s,r)=>this.near(s,e)-this.near(r,e))[0]}centre(t,e,i){let s=this.F.filter(o=>o.t>=e&&o.t<=i).map(o=>this.hand(o,t)).filter(Boolean).map(o=>this.disc(t,o.l[8]));if(s.length<5)return null;let r=[Xs(s.map(o=>o[0])),Xs(s.map(o=>o[1]))],a=Xs(s.map(o=>Math.hypot(o[0]-r[0],o[1]-r[1])));return{o:r,sp:a,n:s.length}}at(t,e){let i=this.F.filter(p=>p.t>t-.075&&p.t<t+.135).map(p=>({t:p.t,h:this.hand(p,e)})).filter(p=>p.h);if(!i.length)return null;let s=p=>p.h.l[8][1]+p.h.l[12][1]+p.h.l[16][1],r=i.reduce((p,x)=>s(x)>s(p)?x:p),a=i.filter(p=>Math.abs(p.t-r.t)<.04).map(p=>p.h),o=i.length>=4,l=this.off[e]||(e==="d"?[0,-.12]:[0,-.1]),c=p=>{let x=a.map(_=>this.disc(e,_.l[p]));return Math.hypot(Xs(x.map(_=>_[0]))-l[0],Xs(x.map(_=>_[1]))-l[1])},h=r.h,u=Math.hypot((h.l[0][0]-h.l[9][0])*this.ar,h.l[0][1]-h.l[9][1])||.1,d=this.F.filter(p=>p.t>t-.24&&p.t<t+.06).map(p=>this.hand(p,e)).filter(Boolean),f=0;for(let p of d)for(let x of[8,12])for(let _ of[h])f=Math.max(f,Math.hypot((p.l[x][0]-_.l[x][0])*this.ar,p.l[x][1]-_.l[x][1])/u);return{i:c(8),m:c(12),a:Xs(a.map(p=>(yv(p.w,0,9,10)+yv(p.w,0,13,14))/2)),mv:f,right:Xs(a.map(p=>(p.lab==="Right"?1:0)*2-1))*Xs(a.map(p=>p.sc)),n:i.length,sharp:o}}fit(t,e){if(!e)return 0;let i=0,s=e.sharp?1:.25;for(let r in Nd[t]){let[a,o]=Nd[t][r],l=this.mine[t]?.[r];l!=null&&(a=(a+2*l)/3),i-=Math.min(9,((e[r]-a)/o)**2)}return i/2*s}learn(t,e){if(!e?.sharp)return;let i=(this.raw||={})[t]||=[];i.push(e),this.mine[t]={};for(let s in Nd[t]){let r=Xs(i.slice(-6).map(l=>l[s])),[a,o]=Nd[t][s];this.mine[t][s]=bg(r,a-o*1.2,a+o*1.2)}}};function bv({ear:n,eye:t,P:e,t:i,want:s,allow:r}){let a=t?{d:t.at(i,"d"),b:t.at(i,"b")}:{d:null,b:null},o=(r||Object.keys(Rn)).filter(b=>!n||!e||n.cls===null||n.cls[b]||!n.taught.length),l=n?.taught.length>=5&&e?n.name(e,o):null,c={},h=b=>b?bg((b.mv-.1)/.16):null;for(let b of o){let v=l?Math.max(-6,Math.log(l.p[b]??1e-6)):0;for(let A of Rn[b])v+=t?t.fit(A,a[ii[A]])*.8/Rn[b].length:0;for(let A of["d","b"]){let T=h(a[A]);if(T==null)continue;let m=Rn[b].some(M=>ii[M]===A);v+=m?-2.2*(1-T):-1.6*T*(A==="d"||Rn[b].length===1,1)}c[b]=v}let u=Math.max(...Object.values(c)),d=0,f={};for(let b in c)d+=f[b]=Math.exp(c[b]-u);for(let b in f)f[b]/=d;let p=Object.keys(f).reduce((b,v)=>f[v]>f[b]?v:b,o[0]),x={got:p,conf:f[p],p:f,heard:l?.best||null,heardP:l?.p||null,saw:a,checks:[]};if(!s)return x;x.ok=p===s||f[s]>.3&&f[s]>f[p]*.55;let _=x.checks,g=(b,v,A,T)=>_.push({k:b,ok:v,tip:A,w:T});if(l){let b=l.best===s||l.p[s]>.22,v=A=>/te|ka/.test(A);g("Sound",b,b?"":vv(s,l.best),!b&&v(l.best)!==v(s)&&l.p[s]<.1?4.5:2)}for(let b of Rn[s]){let v=ii[b],A=a[v],T=Rn[s].length>1;if(t){if(!A){g(v==="d"?"Small dabba":"Big dabba",null,"I lost sight of that hand. Keep it inside the picture.",0);continue}if(T&&h(A)<.25){g(v==="d"?"Small dabba":"Big dabba",!1,v==="d"?"Only the left hand played. Bring the right hand down at the same moment.":"Only the right hand played. Bring the left hand down at the same moment.",5);continue}if(!A.sharp){g(v==="d"?"Spot":"Hand shape",null,"",0);continue}if(v==="d"){let m=b==="te"?"m":"i",M=A[m],I={na:.58,tin:.3,tun:0,te:0}[b],E={na:1.35,tin:.86,tun:.34,te:.48}[b],U=l&&l.best===s?.1:0,O=M>=I-U&&M<=E+U;g("Spot",O,O?"":{na:"You hit too far in. Move your index finger out to the rim.",tin:M<I?"You\u2019re on the black circle. Slide out a little.":"You\u2019re on the rim, so it sounds like Na. Come in a little.",tun:"Land in the middle of the black circle.",te:"Move in, so your last three fingers land on the black circle."}[b],4)}else{let m=b==="ghe"?A.a>45:A.a<47;g("Hand shape",m,m?"":b==="ghe"?"Your hand is flat. Arch it and strike with the fingertips.":"Your fingers are arched. Drop the whole hand flat.",3)}}}let y=_.filter(b=>b.ok===!1).sort((b,v)=>v.w-b.w);return x.tip=y[0]?.tip||"",!x.ok&&!y.length&&(x.tip=vv(s,p)),x.ok&&y.some(b=>b.w>=3)&&(x.ok="almost"),x}function vv(n,t){if(n===t)return"";let e={na:1,tin:1,tun:1,ghe:1,dha:1,dhin:1},i=Rn[n],s=Rn[t]||[];return i.length>1&&s.length<2?ii[s[0]]==="b"?"I only heard the big dabba. Play the small one with it.":"I only heard the small dabba. Play the big one with it.":i.length<2&&s.length>1?"I heard both dabbas. Only one hand plays this one.":ii[i[0]]!==ii[s[0]]?`Wrong dabba. ${ii[i[0]]==="d"?"Play the small one.":"Play the big one."}`:e[n]&&!e[t]?"It didn\u2019t ring. Lift your finger the instant it lands.":!e[n]&&e[t]?"It rang. Leave your fingers down after they land.":{"na>tin":"Too soft or too far in. Snap the rim.","na>tun":"Too far in. Move out to the rim.","tin>na":"Too sharp. Come in from the rim and touch it gently.","tin>tun":"Too close to the middle. Slide out a little.","tun>tin":"Aim for the dead centre.","tun>na":"That was the rim. Aim for the dead centre.","dha>dhin":"The right hand sounded like Tin. Snap the rim harder.","dhin>dha":"The right hand sounded like Na. Make it softer, away from the rim."}[n+">"+t]||"Listen to the example once more."}var Mo=["na","tin","tun","te","ghe","ka"],LA=[[0,1,2,3,4],[0,5,6,7,8],[5,9,10,11,12],[9,13,14,15,16],[13,17,18,19,20],[0,17]],Mr=null,Fd="GPU";async function Mv(n){if(Mr&&!n)return Mr;let t=await ur.forVisionTasks("assets/vision"),e=i=>Hn.createFromOptions(t,{baseOptions:{modelAssetPath:"assets/vision/hand_landmarker.task",delegate:i},runningMode:"VIDEO",numHands:2,minHandDetectionConfidence:.45,minHandPresenceConfidence:.45,minTrackingConfidence:.45});if(n){let i=await e(n);return Mr?.close(),Fd=n,Mr=i}try{Mr=await e("GPU")}catch{Mr=await e("CPU"),Fd="CPU"}return Mr}function Sv(n){let{$:t,$$:e,ic:i,say:s,sound:r,mic:a,store:o,stage:l,hush:c,demo:h,hands:u,tok:d,dlgSafe:f}=n,p=t("#panel"),x=t("#cam"),_=t("#camv"),g=t("#camo"),y=g.getContext("2d"),b=()=>performance.now()/1e3,v=!0,A=o.d.face||"user",T=null,m=null,M=cc.load(o.d.ear),I="start",E=null,U=null,O=null,L=0,H=0,Y=0,D=null,V=-1,Q=0,X=0,nt=!1,pt=[],yt=!!o.d.lefty,Ct={get eye(){return m},get ear(){return M},get mode(){return I},get want(){return D},get fps(){return Y},get cost(){return Q},get engine(){return Fd},log:[],onhit:null,feedHands:null};x.hidden=!1,t("#lane").hidden=!0;let K=()=>A==="user",ut=()=>{let P=g.clientWidth,F=g.clientHeight,q=_.videoWidth||4,z=_.videoHeight||3,N=Math.max(P/q,F/z);return{W:P,H:F,s:N,x:(P-q*N)/2,y:(F-z*N)/2,vw:q,vh:z}},St=(P,F)=>{let q=F.x+P[0]*F.vw*F.s;return K()&&(q=F.W-q),[q,F.y+P[1]*F.vh*F.s]},Et=(P,F,q)=>(K()&&(P=q.W-P),[(P-q.x)/q.s/q.vw,(F-q.y)/q.s/q.vh]),ct=(P,F,q="")=>{t("#room").classList.toggle("fitting",I==="fit"||I==="touch"),p.innerHTML=`<h2>${P}</h2>${F}${q?`<div class="row">${q}</div>`:""}`,p.scrollTop=0},gt=(P,F,q)=>`<button class="btn sm ${q?"ghost":""}" id="${P}">${F}</button>`;function _e(P){I="start",u(!0),ct("Let the guru watch",`${P?`<p class="tip">${P}</p>`:"<p>Your camera follows your fingers and the mic hears each stroke. I\u2019ll tell you which bol you really played and what to fix.</p>"}<ol class="how"><li>Sit at your dabbas. Lean the phone on something in front of them, a bit higher than your hands.</li><li>Both dabbas and both hands should be in the picture, with light on your hands.</li><li>Volume low, so I hear you and not the speaker.</li></ol><p class="small">Nothing is recorded or uploaded. It all runs on this device. First time needs an 18 MB download.</p>`,gt("gcam","Use camera and mic")+gt("gsnd","Sound only",1)),t("#gcam").onclick=()=>Ft(!0),t("#gsnd").onclick=()=>Ft(!1)}async function Ft(P){ct("Getting ready",'<p id="ld">Waiting for permission\u2026</p>'),r.unlock();try{await a.start()}catch{return v&&_e("The microphone is blocked. Allow it in your browser\u2019s site settings, then try again.")}if(!v)return a.stop();if(P){try{await $t()}catch{return v&&_e("The camera is blocked or busy. Allow it in site settings, or go with sound only.")}t("#ld")&&(t("#ld").textContent="Loading the hand tracker. The first time takes a little while.");try{await Mv()}catch(q){return console.info("tracker",q),ie(),v&&_e("The hand tracker couldn\u2019t load on this browser. Sound only still works.")}if(!v)return;m=new Ud((_.videoWidth||4)/(_.videoHeight||3));let F=o.d.eye?.[A];F?(m.ring=F.ring,m.off=F.off,m.mine=F.mine||{}):yt&&([m.ring.d.cx,m.ring.b.cx]=[.7,.3]),!K()&&!F&&([m.ring.d.cx,m.ring.b.cx]=[m.ring.b.cx,m.ring.d.cx]),ot(),jt()}else x.classList.add("off"),M.taught.length>=5?De():oe();a.coach=lt}async function $t(){ie(),T=await navigator.mediaDevices.getUserMedia({video:{facingMode:A,width:{ideal:640},height:{ideal:480},frameRate:{ideal:30,max:60}}}),_.srcObject=T,x.classList.remove("off"),x.classList.toggle("mir",K()),await _.play()}function ie(){T?.getTracks().forEach(P=>P.stop()),T=null,_.srcObject=null}function ot(){if(!v||!T)return;let P=()=>_.requestVideoFrameCallback?_.requestVideoFrameCallback(q):requestAnimationFrame(()=>q(0,null)),F=b(),q=(z,N)=>{if(!v||!T||(P(),_.readyState<2))return;let et=N?.captureTime?N.captureTime/1e3:b()-.045,st=Math.max(V+1,Math.round(performance.now()));V=st;let R=[];if(nt)return;let W=b();if(Ct.feedHands)R=Ct.feedHands(et);else try{let dt=Mr.detectForVideo(_,st);R=dt.landmarks.map((vt,Vt)=>({lab:dt.handedness[Vt][0].categoryName,sc:dt.handedness[Vt][0].score,l:vt.map(it=>[it.x,it.y,it.z]),w:dt.worldLandmarks[Vt].map(it=>[it.x,it.y,it.z])}))}catch{}Q=X++?Q*.85+(b()-W)*.15:0,X===14&&Q>.075&&Fd==="GPU"&&(nt=!0,Mv("CPU").catch(()=>{}).finally(()=>{nt=!1})),m.add(et,R),L=L*.9+R.length*.1;let rt=b();Y=Y*.92+.08/Math.max(.001,rt-F),F=rt;let at=pt.length<12?document.createElement("canvas"):pt.shift().c;at.width!==400&&(at.width=400,at.height=Math.round(400/m.ar)),at.getContext("2d").drawImage(_,0,0,at.width,at.height),pt.push({t:et,c:at,H:R}),Rt(R)};P()}function _t(P,F,q,z){for(let N of F){P.lineCap=P.lineJoin="round";for(let[et,st]of[["#0b231bcc",z*2.1],["#ffffff",z]]){P.strokeStyle=et,P.lineWidth=st;for(let R of LA)P.beginPath(),R.forEach((W,rt)=>{let at=q(N.l[W]);rt?P.lineTo(...at):P.moveTo(...at)}),P.stroke()}for(let et of[8,12,16]){let st=q(N.l[et]);P.beginPath(),P.arc(st[0],st[1],z*2,0,7),P.fillStyle="#f6b51e",P.fill()}}}let ft=(P,F,q,z)=>{let N=m.ring[F],et=m.off[F]||[0,0],st=St([N.cx+(q<1?et[0]*N.rx*0:0),N.cy],z);return P.beginPath(),P.ellipse(st[0],st[1],N.rx*z.vw*z.s*q,N.ry*z.vh*z.s*q,0,0,7),st};function Rt(P){let F=ut(),q=Math.min(2,devicePixelRatio||1);g.width!==Math.round(F.W*q)&&(g.width=Math.round(F.W*q),g.height=Math.round(F.H*q)),y.setTransform(q,0,0,q,0,0),y.clearRect(0,0,F.W,F.H);let z=D?Rn[D].map(N=>N):[];for(let N of["d","b"]){let et=N==="d"?"#ffffff":"#ff5d8d",st=z.find(R=>ii[R]===N);if(st&&I==="play"||I==="teach"&&st)if(y.fillStyle="#f6b51e66",st==="na"){ft(y,N,1.05,F);let R=St([m.ring.d.cx,m.ring.d.cy],F),W=m.ring.d;y.moveTo(R[0]+W.rx*F.vw*F.s*.72,R[1]),y.ellipse(R[0],R[1],W.rx*F.vw*F.s*.72,W.ry*F.vh*F.s*.72,0,0,7),y.fill("evenodd")}else if(st==="tin"){ft(y,N,.76,F);let R=St([m.ring.d.cx,m.ring.d.cy],F),W=m.ring.d;y.moveTo(R[0]+W.rx*F.vw*F.s*.4,R[1]),y.ellipse(R[0],R[1],W.rx*F.vw*F.s*.4,W.ry*F.vh*F.s*.4,0,0,7),y.fill("evenodd")}else ft(y,N,st==="ghe"?1:st==="ka"?.7:.4,F),y.fill();if(y.lineWidth=I==="fit"?4:2.5,y.strokeStyle="#0b231b99",ft(y,N,1,F),y.stroke(),y.strokeStyle=et,y.lineWidth-=1.2,ft(y,N,1,F),y.stroke(),I!=="fit"&&(y.setLineDash([4,6]),ft(y,N,.4,F),y.stroke(),y.setLineDash([])),I==="fit"){let R=ft(y,N,1,F),W=m.ring[N];y.font="700 17px Anek",y.textAlign="center",y.fillStyle="#0b231bcc";let rt=N==="d"?"Small":"Big";y.beginPath(),y.roundRect(R[0]-34,R[1]-15,68,30,15),y.fill(),y.fillStyle="#fff",y.fillText(rt,R[0],R[1]+6);for(let at of xt(N,F))y.beginPath(),y.arc(at[0],at[1],11,0,7),y.fillStyle="#f6b51e",y.fill(),y.strokeStyle="#0b231b",y.lineWidth=2,y.stroke()}}if(I==="touch")for(let N of["d","b"]){let et=St([m.ring[N].cx,m.ring[N].cy],F),st=12+Math.sin(b()*5)*4;y.beginPath(),y.arc(et[0],et[1],st,0,7),y.fillStyle="#f6b51e",y.fill()}if(_t(y,P,N=>St(N,F),3),O&&b()-O.t<.5){y.strokeStyle=O.c,y.globalAlpha=1-(b()-O.t)*2,y.lineWidth=10;for(let N of O.ids)ft(y,N,1.08+(b()-O.t)*.4,F),y.stroke();y.globalAlpha=1}}let xt=(P,F)=>{let q=m.ring[P],z=St([q.cx,q.cy],F);return[[z[0]+q.rx*F.vw*F.s,z[1]],[z[0],z[1]+q.ry*F.vh*F.s]]};function jt(){I="fit",D=null,u(!0),ct("Put the rings on your dabbas","<p>Drag each ring onto a dabba\u2019s head. Pull the yellow dots until the ring sits on the rim.</p>",gt("gfit","They fit")+gt("gflip",A==="user"?"Use back camera":"Use front camera",1)),t("#gfit").onclick=ae,t("#gflip").onclick=async()=>{A=A==="user"?"environment":"user",o.d.face=A,o.save();try{await $t(),m.ar=_.videoWidth/_.videoHeight;let P=o.d.eye?.[A];P?m.ring=P.ring:[m.ring.d.cx,m.ring.b.cx]=[m.ring.b.cx,m.ring.d.cx]}catch{A=A==="user"?"environment":"user",await $t().catch(()=>{})}ot(),jt()}}g.onpointerdown=P=>{if(I!=="fit")return;let F=ut(),q=g.getBoundingClientRect(),z=P.clientX-q.left,N=P.clientY-q.top,et=34;E=null;for(let st of["d","b"])xt(st,F).forEach((R,W)=>{let rt=Math.hypot(R[0]-z,R[1]-N);rt<et&&(et=rt,E={id:st,k:W})});if(!E){let st=Et(z,N,F),R=1.25;for(let W of["d","b"]){let rt=Math.hypot(...m.disc(W,st));rt<R&&(R=rt,E={id:W,k:-1,dx:st[0]-m.ring[W].cx,dy:st[1]-m.ring[W].cy})}}E&&(g.setPointerCapture(P.pointerId),P.preventDefault())},g.onpointermove=P=>{if(!E)return;let F=ut(),q=g.getBoundingClientRect(),z=Et(P.clientX-q.left,P.clientY-q.top,F),N=m.ring[E.id],et=(st,R,W)=>Math.min(W,Math.max(R,st));E.k<0?(N.cx=et(z[0]-E.dx,.02,.98),N.cy=et(z[1]-E.dy,.02,.98)):E.k===0?N.rx=et(Math.abs(z[0]-N.cx),.05,.48):N.ry=et(Math.abs(z[1]-N.cy),.03,.48)},g.onpointerup=g.onpointercancel=()=>E=null;let Nt=()=>{m&&((o.d.eye||={})[A]={ring:m.ring,off:m.off,mine:m.mine},o.save())};function ae(){I="touch",Nt(),ct("Touch the middle of each",'<p>Rest your <b>left index finger</b> on the big dabba\u2019s black circle and your <b>right index finger</b> on the small one. Hold still.</p><div class="count" role="img" aria-label="Centres found"><i id="cb"></i><i id="cd"></i></div><p class="tip" id="tip" aria-live="polite">Looking for your hands\u2026</p>'.replace(/left index|right index/g,N=>s(N)),gt("gsk","Skip",1)),t("#gsk").onclick=z;let P={},F=b(),q=()=>{if(!v||I!=="touch")return;let N=b();for(let st of["d","b"]){if(P[st])continue;let R=m.centre(st,N-1.1,N);R&&R.n>=5&&R.sp<.05&&Math.hypot(...R.o)<.75&&(P[st]=1,m.off[st]=R.o,t(st==="d"?"#cd":"#cb").classList.add("y"))}let et=Object.keys(P).length;if(t("#tip").textContent=et===2?"Got both.":et?"One down. Now the other.":L<.5?"I can\u2019t see your hands yet. More light, or move the phone back.":"Hold still on the black circles.",et===2)return Nt(),setTimeout(()=>I==="touch"&&z(),700);setTimeout(q,120)};setTimeout(q,700);function z(){M.taught.length>=5?De():oe()}}function oe(){I="teach",M=new cc,m&&(m.mine={},m.raw={});let P=0,F=0;ct("Quiet for a second","<p>I\u2019m listening to the room first.</p>"),a.room=null,setTimeout(()=>{!v||I!=="teach"||(a.room&&(M.floor=vg(a.room,a.sr)),q())},1100);let q=()=>{D=Mo[P],F=0;let z=Le[D];ct(`Play ${z.n}, four times`,`<div class="bolrow"><span class="deva" lang="hi">${z.deva}</span><p>${s(z.how)} Copy the hand, about one hit a second.</p></div><div class="count">${"<i></i>".repeat(4)}</div><p class="tip" id="tip" aria-live="polite">${P+1} of ${Mo.length}</p>`,gt("gdemo",`${i("play")}Show me`,1)+(P?gt("gback","Redo last",1):"")),t("#gdemo").onclick=()=>ge(D),t("#gback")&&(t("#gback").onclick=()=>{P--,M.ex[Mo[P]]=[],q()}),ge(D)};Ct.onhit=z=>{let N=m&&{d:m.at(z.t,"d"),b:m.at(z.t,"b")},et=ii[D],st=R=>t("#tip").textContent=s(R);if(N){let R=N[et],W=N[et==="d"?"b":"d"];if(W&&W.mv>.3&&(!R||R.mv<.12))return st(et==="d"?"That was the big dabba. Play the small one.":"That was the small dabba. Play the big one.");if(R?.sharp&&m.off[et]){if(D==="na"&&R.i<.5)return st("Too far in. Na lives on the rim.");if(D==="tin"&&R.i<.28)return st("That\u2019s the black circle. Tin is just outside it.");if(D==="tin"&&R.i>.76)return st("That\u2019s the rim, so it\u2019s Na. Come in a little for Tin.");if(D==="tun"&&R.i>.5)return st("Aim for the middle of the black circle.");if(D==="te"&&R.m>.75)return st("Move in. Fingers land on the black circle.");if(D==="ka"&&R.a>60)return st("Flatter. Drop the whole hand.")}m.learn(D,R)}if(M.add(D,z.P),e(".count i")[F++]?.classList.add("y"),k("#f6b51e",[et]),st(["Good.","Again.","One more.","Got it."][Math.min(3,F-1)]),F>=4){P++;let R=P>=Mo.length;H=b()+.7,setTimeout(()=>{!v||I!=="teach"||(R?(M.build(),o.d.ear=M.save(),Nt(),o.save(),De(!0)):q())},750)}}}function ge(P){H=b()+2.2;let F=D,q=I,z=t("#tip");z&&q==="teach"&&(z.textContent="Watch first\u2026",setTimeout(()=>{v&&D===F&&I===q&&t("#tip")?.textContent==="Watch first\u2026"&&(t("#tip").textContent=`Now you. ${Mo.indexOf(F)+1} of ${Mo.length}`)},2200)),u(!0,Rn[P].length===1?ii[Rn[P][0]]:0),h([[P],[null],[P]],100,{})}let k=(P,F)=>O={t:b(),c:P,ids:F};function De(P){I="menu",D=null,Ct.onhit=null,a.min=null,ct(P?"I know your dabbas now":"What shall we work on?",'<div class="opts"><button class="opt big" data-m="drill"><b>One bol at a time</b><span>Ten hits each, with a fix after every one</span></button><button class="opt big" data-m="taal"><b>A whole taal</b><span>I wait until each stroke is right</span></button><button class="opt big" data-m="free"><b>Just name it</b><span>Play anything, I\u2019ll call it out</span></button></div>',(m?gt("gre","Move the rings",1):"")+gt("gte","Teach me again",1)),e("[data-m]").forEach(F=>F.onclick=()=>({drill:se,taal:Ae,free:S})[F.dataset.m]()),t("#gre")&&(t("#gre").onclick=jt),t("#gte").onclick=oe}function se(){I="menu",ct("Which bol?",`<div class="book">${["na","tin","tun","te","ghe","ka","dha","dhin"].map(P=>{let F=o.d.gscore?.[P];return`<button class="word" data-k="${P}">${d(P)}<span><b>${Le[P].n} <span class="deva" lang="hi">${Le[P].deva}</span></b><span>${F!=null?`Last time ${F} of 10 clean`:s(Le[P].how)}</span></span></button>`}).join("")}</div>`,gt("gb","Back",1)),e(".word").forEach(P=>P.onclick=()=>Ht(P.dataset.k)),t("#gb").onclick=()=>De()}function Ae(){I="menu",ct("Which taal?",`<div class="opts">${Object.entries(Fn).map(([P,F])=>`<button class="opt big" data-t="${P}"><b>${F.name}</b><span>${F.bols.split(" ").length} beats</span></button>`).join("")}</div>`,gt("gb","Back",1)),e("[data-t]").forEach(P=>P.onclick=()=>C(P.dataset.t)),t("#gb").onclick=()=>De()}let mt=()=>'<div class="verdict" id="vd" aria-live="polite"><div class="vt"><b id="vb">Ready</b><span id="vs">Play when you like.</span></div><div class="checks" id="vc"></div><canvas id="vf" width="256" height="192" hidden></canvas></div>';function Fe(P,F){let q=t("#vd");if(!q)return;let z=D?P.ok===!0?"ok":P.ok==="almost"?"half":"no":"ok";if(q.className=`verdict ${z}`,t("#vb").textContent=D?z==="ok"?`${ci(D)}. Yes.`:z==="half"?`${ci(D)}, nearly`:P.got===D?"Not quite":`That was ${ci(P.got)}`:ci(P.got),t("#vs").textContent=s(D?P.tip||(z==="ok"?["Clean.","Same again.","That\u2019s the one."][Ct.log.length%3]:"Watch the hand and try again."):P.conf<.5?`Not sure. Maybe ${ci(Object.keys(P.p).sort((N,et)=>P.p[et]-P.p[N])[1])}.`:m?"Heard it and saw it.":"Heard it."),t("#vc").innerHTML=P.checks.map(N=>`<span class="${N.ok==null?"na":N.ok?"y":"n"}"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${N.ok==null?'<path d="M6 12h12"/>':N.ok?'<path d="M5 12.500l4.500 4.500L19 7.500"/>':'<path d="M7 7l10 10M17 7L7 17"/>'}</svg>${N.k}<em class="sr">${N.ok==null?"not seen":N.ok?"good":"fix"}</em></span>`).join(""),F?.fr){let N=t("#vf"),et=N.getContext("2d"),st=[...new Set((D?Rn[D]:Rn[P.got]).map(it=>ii[it]))],R=st.map(it=>m.ring[it]),W=[Math.min(...R.map(it=>it.cx-it.rx)),Math.max(...R.map(it=>it.cx+it.rx)),Math.min(...R.map(it=>it.cy-it.ry*1.7)),Math.max(...R.map(it=>it.cy+it.ry*1.2))],rt=(W[0]+W[1])/2,at=(W[2]+W[3])/2,dt=Math.min(1,Math.max(W[1]-W[0],W[3]-W[2])*1.08),vt=Math.min(1-dt,Math.max(0,rt-dt/2)),Vt=Math.min(1-dt,Math.max(0,at-dt/2));N.hidden=!1,N.height=Math.round(N.width/m.ar),et.save(),K()&&(et.translate(N.width,0),et.scale(-1,1)),et.drawImage(F.fr.c,vt*F.fr.c.width,Vt*F.fr.c.height,dt*F.fr.c.width,dt*F.fr.c.height,0,0,N.width,N.height),_t(et,F.fr.H,it=>[(it[0]-vt)/dt*N.width,(it[1]-Vt)/dt*N.height],2.4),et.restore()}k(z==="ok"?"#bfe6a4":z==="half"?"#f6b51e":"#ff5d5d",D?Rn[D].map(N=>ii[N]):Rn[P.got].map(N=>ii[N]))}function Ht(P){I="play",D=P;let F=[];Ct.log=F,ct(`${Le[P].n} <span class="deva" lang="hi">${Le[P].deva}</span>`,`<p>${s(Le[P].how)}</p>${mt()}<div class="count ten">${"<i></i>".repeat(10)}</div>`,gt("gdemo",`${i("play")}Show me`,1)+gt("gb","Another bol",1)),t("#gdemo").onclick=()=>ge(P),t("#gb").onclick=se,ge(P),Ct.onhit=q=>{if(F.length>=10)return;let z=$(q,P);F.push(z),e(".count i")[F.length-1].classList.add(z.ok===!0?"y":z.ok?"h":"x"),Fe(z,q),F.length===10&&setTimeout(()=>v&&I==="play"&&Jt(P,F),1300)}}function Jt(P,F){I="menu";let q=F.filter(R=>R.ok===!0).length,z={};F.forEach(R=>R.ok!==!0&&R.tip&&(z[R.tip]=(z[R.tip]||0)+1));let N=Object.entries(z).sort((R,W)=>W[1]-R[1])[0];(o.d.gscore||={})[P]=q,n.practised(),o.save(),q>=8&&l()?.pop();let et=["na","tin","tun","te","ghe","ka","dha","dhin"],st=et[et.indexOf(P)+1];ct(`${q} of 10 clean`,N?`<p><b>Fix this first.</b> ${s(N[0])}</p><p>It came up ${N[1]===1?"once":N[1]+" times"}.</p>`:`<p>${q===10?"Every single one. Your hand knows this stroke now.":"Nothing major to fix."}</p>`,gt("gag","Ten more",q>=8)+(st&&q>=6?gt("gnx",`Try ${Le[st].n}`,q<8):"")+gt("gb","Pick a bol",1)),t("#gag").onclick=()=>Ht(P),t("#gnx")&&(t("#gnx").onclick=()=>Ht(st)),t("#gb").onclick=se}function C(P){let F=Fn[P],q=An(F.bols).beats.flat(),z={ta:"na",ti:"te",ge:"ghe",kat:"ka",re:"te",ki:"ka",tu:"tun"},N=0,et=0,st=0;I="play",ct(F.name,`<div class="toks flow">${q.map((rt,at)=>d(rt,"k"+at)).join("")}</div>${mt()}`,gt("gb","Another taal",1)),t("#gb").onclick=Ae;let R=Ct.log=[],W=()=>{D=z[q[N]]||rr(q[N]),n.mark(p,N)};W(),Ct.onhit=rt=>{if(N>=q.length)return;let at=$(rt,D);if(R.push(at),Fe(at,rt),at.ok?(at.ok!==!0&&st++,N++,et=0):(st++,++et>=4&&(et=0,N++,t("#vs").textContent=s("Moving on. Drill this one on its own later. ")+t("#vs").textContent)),N<q.length)W();else{n.mark(p),n.practised(),st||l()?.pop(),I="menu",D=null;let dt=t("#vb");setTimeout(()=>{!v||I!=="menu"||(ct(st?`${F.name}, with ${st} fix${st>1?"es":""}`:`${F.name}, clean`,`<p>${st?"Go round once more and see if you can halve that.":"Every stroke right. Now play it in time."}</p>`,gt("gag","Go again")+`<a class="btn sm ghost" href="#/riyaaz/${P}">Play in time</a>`+gt("gb","Another taal",1)),t("#gag").onclick=()=>C(P),t("#gb").onclick=Ae)},1200)}}}function S(){I="play",D=null;let P=Ct.log=[];ct("Play anything",`${mt()}<div class="toks flow said" id="said"></div>`,gt("gb","Back",1)),t("#gb").onclick=()=>De(),Ct.onhit=F=>{let q=$(F,null);P.push(q),Fe(q,F);let z=t("#said");for(z.insertAdjacentHTML("beforeend",d(q.got));z.children.length>24;)z.firstChild.remove()}}let $=(P,F)=>bv({ear:M,eye:m,P:P.P,t:P.t,want:F});function lt({t:P,x:F,room:q}){if(!v)return;let z=b()-(r.ctx.currentTime-P)-.012;if(z<H||!Ct.onhit)return;let N=vg(F,a.sr),et=st=>{if(!v||!Ct.onhit)return;let R=m?.F[m.F.length-1];if(m&&st<9&&(!R||R.t<z+.12))return setTimeout(et,50,st+1);let W=pt.length?pt.reduce((at,dt)=>Math.abs(dt.t-z-.02)<Math.abs(at.t-z-.02)?dt:at):null,rt=null;if(W){let at=document.createElement("canvas");at.width=W.c.width,at.height=W.c.height,at.getContext("2d").drawImage(W.c,0,0),rt={c:at,H:W.H}}Ct.onhit({t:z,P:N,fr:rt})};et(0)}return Ct.close=()=>{v=!1,a.coach=null,ie(),x.hidden=!0,g.onpointerdown=g.onpointermove=g.onpointerup=null,a.cal||a.stop()},_e(),Ct}var tt=(n,t=document)=>t.querySelector(n),ze=(n,t=document)=>[...t.querySelectorAll(n)],Ms=()=>performance.now()/1e3,Ao=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),Cn=n=>`<svg class="ic" aria-hidden="true"><use href="#i-${n}"/></svg>`,Lg=matchMedia("(prefers-reduced-motion:reduce)").matches,fc=matchMedia("(max-width:860px)"),Zt=(()=>{let n={};try{n=JSON.parse(localStorage.getItem("tabladabba")||"{}")}catch{}return n.stars||={},{d:n,save(){try{localStorage.setItem("tabladabba",JSON.stringify(n))}catch{}}}})(),Re=new Uu,en=new ku(Re),ue=new Ou(Re);Re.kit=Zt.d.kit||"tabla";var ea=null,Pt=null,de={},dc={},Kt=null,_c=0,DA={f:"ghe",d:"ka",j:"na",k:"tin",l:"te",";":"tun"},NA={j:"ghe",k:"ka",f:"na",d:"tin",s:"te",a:"tun"},Nv=()=>Zt.d.lefty?NA:DA,UA=n=>Object.entries(Nv()).find(t=>t[1]===n)?.[0].toUpperCase(),Yn=n=>Zt.d.lefty?n.replace(/\b(left|right)\b/gi,t=>{let e=t.toLowerCase()==="left"?"right":"left";return t[0]<"a"?e[0].toUpperCase()+e.slice(1):e}):n;function Eo(n,t=""){if(!n)return`<i class="tok rest ${t}">\xB7</i>`;let e=Je(n),i=e.some(o=>xn(o)==="d"),s=e.some(o=>xn(o)==="b"),r=e.length===1&&(e[0]==="te"||e[0]==="ka"),a=ci(n);return`<i class="tok ${e[0]==="clap"?"d":""} ${i?"d":""} ${s?"b":""} ${r?"x":""} ${t}" data-n="${a}"><span>${a}</span></i>`}var na=(n,t,e)=>{let i=0;return(t||[n.length]).map((s,r)=>`<span class="vib">${e?`<span class="mk">${{X:"Sam",0:"Wave"}[e[r]]||"Clap "+e[r]}</span>`:""}${n.slice(i,i+=s).map((a,o)=>a.map(l=>Eo(l,"k"+(i-s+o))).join("")).join("")}</span>`).join("")};function Uv(n){let t=Fn[n],e=An(t.bols).beats,i=e.length,s=118,r=i>10?19:25,a="",o=0;return t.vib.forEach((l,c)=>{let h=(o-.5)/i*6.2832,u=(o+l-.5)/i*6.2832,d=(x,_)=>`${(Math.sin(x)*_).toFixed(1)} ${(-Math.cos(x)*_).toFixed(1)}`,f=t.marks[c],p=(h+u)/2;a+=`<path d="M${d(h+.05,82)}A82 82 0 ${u-h>3.15?1:0} 1 ${d(u-.05,82)}" fill="none" stroke="${f==="0"?"#bfe6a4":"#f6b51e"}" stroke-width="5" stroke-linecap="round" ${f==="0"?'stroke-dasharray="2 10"':""}/><text x="${Math.sin(p)*56}" y="${-Math.cos(p)*56+5}" fill="${f==="0"?"#bfe6a4":"#f6b51e"}" font-size="15" font-weight="650" text-anchor="middle">${f==="0"?"wave":"clap"}</text>`,o+=l}),e.forEach((l,c)=>{let h=c/i*6.2832,u=Math.sin(h)*s,d=-Math.cos(h)*s,f=l.flatMap(g=>g?Je(g):[]),p=l.map((g,y)=>y?g:ci(g)).join(""),x=f.some(g=>xn(g)==="d"),_=f.some(g=>xn(g)==="b");a+=`<g class="wn k${c}" transform="translate(${u.toFixed(1)} ${d.toFixed(1)})"><circle r="${r}" fill="${_&&!x?"#d5174f":"#fff"}"/>${_&&x?`<path d="M0 ${-r}A${r} ${r} 0 0 ${Zt.d.lefty?1:0} 0 ${r}Z" fill="#d5174f"/>`:""}<rect x="${-r*.86}" y="-9" width="${r*1.72}" height="18" rx="9" fill="#0b231b"/><text y="5" fill="#fff" font-size="${p.length>6?8.5:p.length>4?10.5:13}" font-weight="700" text-anchor="middle">${p}</text></g>`}),`<svg class="wheel" viewBox="-150 -150 300 300" role="img" aria-label="${t.name}: ${t.bols}"><circle r="${s}" fill="none" stroke="#ffffff2e" stroke-width="2"/>${a}<text y="6" fill="#fff" text-anchor="middle" font-size="24" font-weight="750">${t.name}</text></svg>`}var qs=(n,t)=>{ze(".now",n).forEach(e=>e.classList.remove("now")),t!=null&&ze(".k"+t,n).forEach(e=>{e.classList.add("now"),e.closest(".dense")&&e.scrollIntoView({block:"nearest"}),e.tagName==="g"&&!Lg&&e.animate([{scale:1},{scale:1.3},{scale:1}],{duration:260,easing:"ease-out"})})},FA=n=>Ms()+(n-Re.heard);function ta(n,t,e){let i=e?.timeStamp?Ao((performance.now()-e.timeStamp)/1e3,0,.4):0;Re.unlock(),_c=Ms()+7,n=n.map(o=>o==="te"&&t==="tap"&&de.wantTun?.()?"tun":o);for(let o of n)Re.hit(o);navigator.vibrate?.(8);let s=n.length>1,r=s?n.includes("tin")?"dhin":"dha":n[0];Pt?.cue(r,Ms(),{soon:!0,hands:!0,glyph:!de.quiet});let a=Re.heard-i-(Zt.d.off||0);for(let o of n)ze(`.pad[data-st="${o}"]`).forEach(wv),de.hit?.({side:xn(o),st:o,t:a,src:t});e?.pointerId!=null&&n.includes("ghe")&&($s={id:e.pointerId,y:e.clientY,done:!1}),s&&ze(`.pad[data-st="${n.join("+")}"]`).forEach(wv)}var $s=null,OA=n=>{Re.bend(n),Pt&&(Pt.press=n)};addEventListener("pointermove",n=>{if(!$s||n.pointerId!==$s.id)return;let t=Ao(($s.y-n.clientY-6)/64);t<=0||(OA(t),t>.55&&!$s.done&&($s.done=!0,de.bend?.()))});for(let n of["pointerup","pointercancel"])addEventListener(n,t=>{$s&&t.pointerId===$s.id&&($s=null,Pt&&(Pt.press=0))});var Fv=()=>{Re.bend(1,.11),Pt&&(Pt.press=1),setTimeout(()=>{Pt&&(Pt.press=0)},420)},wv=n=>{n.classList.add("hit"),clearTimeout(n._b),n._b=setTimeout(()=>n.classList.remove("hit"),130)};function xi(n){let t=new Set,e=n.filter(i=>{let s=Je(i).join("+");return!s||t.has(s)?!1:(t.add(s),!0)});tt("#pads").innerHTML=e.map(i=>{let s=Je(i),r=Le[rr(i)];return`<button type="button" class="pad ${s[0]==="clap"?"wide":""}" data-st="${s.join("+")}"><b>${ci(i)}</b><span class="deva" lang="hi">${r.deva}</span><small>${s[0]==="clap"?"space":s.map(UA).reverse().join(" + ")}</small></button>`}).join("")}var Vd=(n,t,e)=>Pt?.cue(n,FA(t),e);function To(n,t,{loops:e=1,root:i,onEnd:s,click:r=!1,bend:a}={}){en.start({beats:n,bpm:t,loops:e,click:r,onEnd:()=>{qs(i),s?.()},onNote:o=>{Vd(o.sy,o.t),a&&pc(o.t+.1,Fv)},onBeat:o=>pc(o.t,()=>qs(i,o.k))})}var zd=new Set;function pc(n,t){let e=setTimeout(()=>{zd.delete(e),t()},Math.max(0,(n-Re.heard)*1e3));zd.add(e)}function kn(){en.stop(),zd.forEach(clearTimeout),zd.clear(),Pt?.clear()}function Ro(n,t=""){ea?.close(),ea=null,Re.kit=Zt.d.kit||"tabla",kn(),de={},tt("#room").hidden=!n,document.body.classList.toggle("in-room",n),tt("#room").className=t,tt("#lane").hidden=!0,Kr(""),Pt?.zone([]),Pt&&(Pt.only=null),n||Re.drone(!1),ue.probe&&(ue.probe=null,ue.cal||ue.stop()),Pt&&(Pt.press=0)}var Kr=(n,t)=>{let e=tt("#call");e.textContent=n,e.classList.remove("go"),e.classList.toggle("num",!!t),n&&(e.offsetWidth,e.classList.add("go"))},nn=(n,t)=>{Pt&&(Pt.p.hand.to=n?1:0,Pt.only=t||null)};function Tv(n,t=0){let e=typeof n=="object"?n:En.find(i=>i.id===n)||En[0];Kt={L:e,i:t},Ro(!0),tt("#rtitle").textContent=e.title,tt("#handsbtn").hidden=!1,document.title=`${e.title} | TablaDabba`,e.daily||(Zt.d.last=e.id),Zt.save(),Dg()}function kA(){let{L:n,i:t}=Kt;tt("#rdots").innerHTML=n.steps.map((e,i)=>`<i class="${i<t?"y":i===t?"c":""}"></i>`).join("")}var Jr=n=>n.map(t=>`<p>${Yn(t)}</p>`).join("");function Dg(){Re.kit=Kt.L.id==="bend"||Kt.L.steps[Kt.i]?.t==="ear"?"tabla":Zt.d.kit||"tabla",kn();let{L:n,i:t}=Kt,e=n.steps[t];if(de={},tt("#lane").hidden=!0,Kr(""),Pt?.build("play"),Pt?.zone([]),Pt&&(Pt.only=null),kA(),!e)return HA();let i=tt("#panel");i.scrollTop=0;let s=()=>{Kt.i++,Dg()};if(tt("#room").classList.toggle("reading",e.t==="read"),e.t==="read"&&(nn(!1),i.innerHTML=`<h2>${Yn(e.h)}</h2>${Jr(e.p)}${Uv(e.wheel)}<div class="row"><button class="btn sm" id="nx">Makes sense</button><button class="btn sm ghost" id="ag">${Cn("play")}Hear it</button></div>`,xi([]),tt("#ag").onclick=()=>{nn(!0),To(An(Fn[e.wheel].bols).beats,100,{loops:2,root:i})}),e.t==="watch"){nn(!0);let a=e.pat?An(e.pat).beats:[[e.demo],[null],[e.demo],[null],[e.demo]],o=[...new Set(a.flat().filter(Boolean))];i.innerHTML=`<h2>${Yn(e.h)}</h2>${e.pat?`<div class="theka"><span class="vib">${na(a).replace(/<\/?span class="vib">/g,"")}</span></div>`:""}${Jr(e.p)}${e.demo?`<p>Say it like ${Le[e.demo].say}.</p>`:""}<div class="row"><button class="btn sm" id="nx">${n.steps[t+1]?"My turn":"Finish"}</button><button class="btn sm ghost" id="ag">${Cn("play")}Show me again</button></div>`,xi(o);let l=()=>{kn(),nn(!0,e.demo&&Je(e.demo).length===1?xn(Je(e.demo)[0]):0),e.demo&&Pt?.zone(Je(e.demo)),To(a,e.pat?e.bpm:74,{loops:e.pat?a.length>8?1:a.length>4?2:3:1,root:i,bend:e.bend})};tt("#ag").onclick=l,setTimeout(()=>Kt?.L===n&&Kt.i===t&&de.id===e&&l(),450),de.id=e}if(e.t==="try"){nn(!1);let a=Je(e.bol),o=0,l={},c;i.innerHTML=`<h2>${Yn(e.h)}</h2>${Jr(e.p)}<div class="count" role="img" aria-label="Good hits">${"<i></i>".repeat(e.n)}</div><p class="tip" id="tip" aria-live="polite"></p><div class="row"><button class="btn sm ghost" id="nx">Skip</button></div>`,xi(a.length>1?[e.bol,...a]:[e.bol]),ze(".pad").forEach(d=>d.classList.toggle("want",d.dataset.st===a.join("+"))),Pt?.zone(e.any?e.any==="d"?["na","tin"]:["ghe","ka"]:a);let h=d=>tt("#tip").textContent=Yn(d),u=()=>{o>=e.n||(ze(".count i")[o++].classList.add("y"),h(o===e.n?"That\u2019s it.":["Yes.","Good.","Clean.","Again."][o%4]),o===e.n&&(tt("#nx").className="btn sm",tt("#nx").textContent="Next",de.hit=null,setTimeout(()=>Kt?.L===n&&Kt.i===t&&s(),1100)))};de={id:e,wantTun:()=>a.includes("tun"),hit:d=>{if(a.length===1)return(e.any?d.side===e.any:d.st?d.st===a[0]:d.side===xn(a[0]))?u():h(e.any||!d.st||d.side!==xn(a[0])?`That\u2019s the ${d.side==="d"?"small":"big"} one. Try the ${d.side==="d"?"big":"small"} dabba.`:Eg(d.st,a[0]));l[d.side]=d,clearTimeout(c);let{d:f,b:p}=l;if(f&&p&&Math.abs(f.t-p.t)<.1){l={};let x=!f.st||a.includes(f.st),_=!p.st||a.includes(p.st);return x&&_?u():h(Eg(x?p.st:f.st,x?"ghe":a[0]))}c=setTimeout(()=>{h(f&&p?"Close. Hit them at the same moment.":`Only the ${d.side==="d"?"right":"left"} hand came through. Both together.`),l={}},420)}}}if(e.t==="play"&&GA(e,s),e.t==="ear"&&BA(e,s),e.t==="bend"){nn(!0,"b");let a=0;i.innerHTML=`<h2>${Yn(e.h)}</h2>${Jr(e.p)}<div class="count" role="img" aria-label="Good bends">${"<i></i>".repeat(e.n)}</div><p class="tip" id="tip" aria-live="polite"></p><div class="row"><button class="btn sm ghost" id="nx">Skip</button></div>`,xi(["ghe"]),tt(".pad").classList.add("want"),Pt?.zone(["ghe"]),de={id:e,hit:o=>{!a&&o.side==="b"&&(tt("#tip").textContent="Now keep holding and drag up.")},bend:()=>{a>=e.n||(ze(".count i")[a++].classList.add("y"),tt("#tip").textContent=a===e.n?"That\u2019s meend.":"Hear it climb? Again.",a===e.n&&((Kt.scores||={})[Kt.i]=3,tt("#nx").className="btn sm",tt("#nx").textContent="Next"))}}}let r=tt("#nx");r&&(r.onclick=s)}var Eg=(n,t)=>({"tin>na":"That was Tin. Move out to the rim.","te>na":"That was Te. Move out to the rim.","na>tin":"That was Na. Come in from the rim a little.","te>tin":"That was Te. Stay off the black circle.","na>te":"That was Na. Land on the black circle.","tin>te":"That was Tin. Land on the black circle.","ka>ghe":"That was Ka. Stay off the black circle and bounce.","ghe>ka":"That was Ghe. Go flat on the black circle."})[n+">"+t]||`That was ${Le[n].n}. You want ${Le[t].n}.`;function BA(n,t){let e=tt("#panel"),i=!!n.phrases,s=n.phrases||n.set,r=Kt.i,a=Kt.L,o,l=0,c=0,h=0,u=!1;nn(!1),e.innerHTML=`<h2>${Yn(n.h)}</h2>${Jr(n.p)}<div class="count" role="img" aria-label="Rounds">${"<i></i>".repeat(n.n)}</div>${i?`<div class="opts">${s.map((g,y)=>`<button type="button" class="opt" data-z="${y}">${na(An(g).beats)}</button>`).join("")}</div>`:""}<p class="tip" id="tip" aria-live="polite"></p><div class="row"><button class="btn sm" id="ag">${Cn("play")}Play it</button><button class="btn sm ghost" id="nx">Skip</button></div>`,xi(i?[]:s);let d=()=>{kn();let g=i?An(o).beats:[[o]];en.start({beats:g,bpm:i?110:90,loops:1}),tt("#ag").innerHTML=`${Cn("play")}Hear it again`},f=()=>{let g;do g=s[Math.random()*s.length|0];while(g===o&&s.length>1);o=g,h=0,u=!1},p=g=>{if(u||!en.t)return;if(!(i?g===o:Je(g).join()===Je(o).join())){h++,tt("#tip").textContent=i?"Not that one. Listen again.":`That\u2019s ${ci(g)}. Listen again.`,setTimeout(()=>Kt?.i===r&&Kt.L===a&&!u&&d(),i?500:750);return}u=!0,h||c++,ze(".count i")[l++].classList.add("y"),tt("#tip").textContent=i?"Yes.":`Yes, ${ci(o)}.`;let b=()=>Kt?.L===a&&Kt.i===r;if(l<n.n)return setTimeout(()=>{b()&&(f(),d())},850);let v=c>=n.n?3:c>=n.n*.6?2:1;(Kt.scores||={})[r]=v,de={id:n},tt("#tip").textContent=`${c} of ${n.n} first time.`;let A=tt("#nx");A.className="btn sm",A.textContent="Next",tt("#ag").hidden=!0};f(),tt("#ag").onclick=d;let x=()=>o;ze(".opt").forEach(g=>g.onclick=()=>p(s[+g.dataset.z]));let _=0;de={id:n,peek:x,hit:g=>{i||g.src==="mic"||(clearTimeout(_),de.got=[...de.got||[],g.st],_=setTimeout(()=>{let y=de.got;de.got=null;let b=s.find(v=>Je(v).length===y.length&&Je(v).every(A=>y.includes(A)));p(b||y[0])},90))}}}function zA(n,t,e,i){kn();let s=tt("#panel"),r=t.flatMap((f,p)=>f.map(x=>({sy:x,i:p}))),a=Kt.L,o=Kt.i,l=-1,c={},h=0,u;nn(jr),tt("#lane").hidden=!0,s.innerHTML=`<h2>${Yn(n.h)}</h2><div class="toks flow ${r.length>16?"dense":""}">${r.map((f,p)=>Eo(f.sy,"k"+p)).join("")}</div><p class="tip" id="tip" aria-live="polite">Take as long as you like. The next one waits for you.</p><div class="row"><button class="btn sm" id="go">${Cn("play")}With the beat</button><button class="btn sm ghost" id="nx">Skip</button></div>`,tt("#go").onclick=i,tt("#nx").onclick=e;let d=()=>{c={};do l++;while(l<r.length&&!r[l].sy);if(l>=r.length){qs(s),Pt?.zone([]),ze(".pad.want").forEach(p=>p.classList.remove("want")),(Kt.scores||={})[o]=Math.max(Kt.scores?.[o]||0,1),de={id:n},tt("#tip").textContent=h?`Done, with ${h} slip${h>1?"s":""}. Try it with the beat.`:"Not one slip. Try it with the beat.";return}qs(s,l);let f=Je(r[l].sy);Pt?.zone(f),ze(".pad").forEach(p=>p.classList.toggle("want",p.dataset.st===f.join("+")))};de={id:n,wantTun:()=>Je(r[l]?.sy||"na").includes("tun"),hit:f=>{let p=Je(r[l].sy),x=p.find(_=>xn(_)===f.side)||f.side==="any"&&p[0];if(clearTimeout(u),!x||f.st&&f.st!==x){h++,tt("#tip").textContent=Yn(x?Eg(f.st,x):`Other dabba. You want ${ci(r[l].sy)}.`);return}c[f.side]=1,f.side==="any"||p.every(_=>c[xn(_)])?(tt("#tip").textContent="",d()):u=setTimeout(()=>{c={},tt("#tip").textContent="Both hands together for this one."},380)}},d()}function GA(n,t){let e=tt("#panel"),{beats:i}=An(n.pat),s=n.taal&&Fn[n.taal],r=Kt.L.taal&&Fn[Kt.L.taal].bols===n.pat?Fn[Kt.L.taal].vib:null,a=n.bpm,o=i.flat().length>16?"dense":"";nn(!1);let l=()=>{e.innerHTML=`<h2>${Yn(n.h)}</h2>${Jr(n.p)}${n.clap?"":`<div class="theka ${o}">${na(i,r||Av(i.length))}</div>`}<label class="sl"><span>Speed <b id="bv">${a}</b></span><input type="range" id="bpm" min="40" max="140" step="2" value="${a}" aria-label="Speed in beats per minute"></label><div class="row"><button class="btn sm" id="go">${Cn("play")}Start</button>${n.clap?"":'<button class="btn sm ghost" id="one">One at a time</button><button class="btn sm ghost" id="ag">Hear it</button>'}<button class="btn sm ghost" id="nx">Skip</button></div><div class="tabs">${n.clap?"":`<button class="chip" id="guide" aria-pressed="${!!Zt.d.guide}">Play it with me</button>`}<button class="link" id="lat">Timing feels off?</button></div>`,tt("#lat").onclick=Ev,tt("#guide")&&(tt("#guide").onclick=h=>{Zt.d.guide=!Zt.d.guide,Zt.save(),h.currentTarget.setAttribute("aria-pressed",Zt.d.guide)},tt("#one").onclick=()=>zA(n,i,t,c)),xi(i.flat().filter(Boolean)),tt("#bpm").oninput=h=>{a=+h.target.value,tt("#bv").textContent=a},tt("#go").onclick=c,tt("#nx").onclick=t,tt("#ag")&&(tt("#ag").onclick=()=>{kn(),nn(!0),To(i,a,{root:e})}),de={id:n}},c=()=>{kn(),nn(jr);let h=i.length===3||i.length===6?3:4,u=tt("#lane"),d=ue.on&&!n.clap;en.start({beats:i,bpm:a,loops:n.loops,countIn:h,click:!d,sound:!!Zt.d.guide&&!d,vol:.45,onBeat:m=>{m.i<0?pc(m.t,()=>Kr(String(h+m.i+1),!0)):pc(m.t,()=>{m.i===0&&Kr(""),qs(e,m.k)})},onNote:m=>{jr&&Vd(m.sy,m.t,{glyph:!1})},onEnd:T});let f=60/a,p=[],x=i.length*n.loops,_=-1;s&&(_=s.vib.slice(0,s.marks.indexOf("0")).reduce((m,M)=>m+M,0)),u.hidden=!1,u.innerHTML='<div class="goal"></div>';let g=tt(".goal",u),y=en.start0+h*f,b=[];for(let m=0;m<x;m++){let M=i[m%i.length],I=m%i.length;M.forEach((E,U)=>{let O=y+(m+U/M.length)*f,L=document.createElement("div");L.innerHTML=Eo(E);let H=L.firstChild;!E&&s&&(H.innerHTML=I===_?"<span>Wave</span>":I+1,I===_&&H.classList.add("wave")),u.append(H);let Y={sy:E,t:O,d:f/M.length,el:H};b.push(Y),E&&p.push(Y)})}let v=Math.max(...i.map(m=>m.length)),A=new Vl(p,{loose:n.loose,auto:d});de={id:n,items:b,quiet:!0,wantTun:()=>A.near("d",Re.heard)?.need.includes("tun"),hit:m=>{if(!(m.t<y-.3)){let M=m.src==="mic"?A.heard(m.side,m.t):A.hit(m.side,m.st,m.t);if(!M)return;VA(g),M.full&&(M.x.el.classList.add(M.right?"ok":"half"),M.x.done=!0),M.right?M.full&&Kr(d?"Got it":Math.abs(M.dt)<.07?"Spot on":M.dt<0?"Early":"Late"):Kr(m.st?`${Le[m.st].n}? ${Le[M.want].n}`:"Other dabba")}},frame:()=>{let m=u.clientWidth,M=m*.22,I=Math.max(fc.matches?74:104,(fc.matches?46:58)*v)/f,E=Re.heard,U=[];for(let L of b){let H=M+(L.t-E)*I;H>-80&&H<m+80?(L.el.style.transform=`translate(${H}px,0)`,L.el.style.visibility=""):L.el.style.visibility="hidden",L.sy&&!L.done&&!L.missed&&(E>L.t+A.winOf(L)+(A.auto?A.off+.1:0)?(L.missed=!0,L.el.classList.add("miss")):!U.length&&L.t-E<f*.8&&(U=Je(L.sy)))}let O=U.join("+");O!==de.zk&&(de.zk=O,Pt?.zone(U),ze(".pad").forEach(L=>L.classList.toggle("want",L.dataset.st===O)))}};function T(){let m=A.score();Pt?.zone([]),ze(".pad.want").forEach(E=>E.classList.remove("want")),u.hidden=!0,qs(e),Kt.best=Math.max(Kt.best||0,m.stars),(Kt.scores||={})[Kt.i]=Math.max(Kt.scores?.[Kt.i]||0,m.stars),m.stars>1&&Pt?.pop();let M=!d&&Math.abs(m.lean)>.07?`Every hit is about ${Math.round(Math.abs(m.lean)*1e3)} ms ${m.lean<0?"early":"late"}. If it felt right to you, your speaker or earphones may be lagging. <button class="link" id="lat">Fix the timing</button>`:!d&&Math.abs(m.lean)>.035?m.lean<0?"You\u2019re rushing a little. Breathe and wait for the ring.":"You\u2019re a little behind. Start moving before the ring.":"",I=["Rough one. Slow it down.","You\u2019ve got the shape of it.","Solid.","That was tight."][m.stars];e.innerHTML=`<h2>${I}</h2><div class="res" role="img" aria-label="${m.stars} of 3 stars">${[1,2,3].map(E=>`<svg class="ic ${E<=m.stars?"":"n"}"><use href="#i-star"/></svg>`).join("")}</div><p><b>${m.on} of ${m.of}</b> on the beat${m.wrong?`, ${m.wrong} in the wrong spot`:""}.</p><p class="tip">${M||(m.stars<2?"Drop the speed by ten and go again.":m.stars===3?"Try it a bit faster, or move on.":"")}</p><div class="row"><button class="btn sm ${m.stars?"":"ghost"}" id="nx">${m.stars?"Next":"Move on anyway"}</button><button class="btn sm ${m.stars?"ghost":""}" id="slow">Slower</button><button class="btn sm ghost" id="again">Again</button></div>`,de={id:n},tt("#nx").onclick=t,tt("#again").onclick=c,tt("#lat")&&(tt("#lat").onclick=Ev),tt("#slow").onclick=()=>{a=Math.max(40,a-10),c()}}e.innerHTML=`<h2>${Yn(n.h)}</h2>${n.clap?Jr(n.p):`<div class="theka ${o}">${na(i,r||Av(i.length))}</div>`}<p>${d?"Listening. The click stops after the count so I can hear you.":fc.matches||n.clap?"":"Hit each lid as it reaches the ring."}</p><div class="row"><button class="btn sm ghost" id="st">${Cn("stop")}Stop</button></div>`,tt("#st").onclick=()=>{kn(),u.hidden=!0,Kr(""),Pt?.zone([]),l()}};l()}var VA=n=>{n.classList.add("bump"),setTimeout(()=>n.classList.remove("bump"),90)},Av=n=>n>16?Bv(n):n%4===0?Array(n/4).fill(4):n%3===0?Array(n/3).fill(3):[n];function HA(){let n=tt("#panel"),t=Kt.L.steps.map((l,c)=>/play|ear|bend/.test(l.t)?c:-1).filter(l=>l>=0);if(Ov(),Kt.L.daily)return XA();if(!Kt.scores){let l=Kt.L,c=En[En.indexOf(l)+1];nn(!1),xi([]),de={free:1},n.innerHTML=`<h2 id="fin">You skipped the playing</h2><p>Reading about it won\u2019t train your hands. Try one round, even a messy one, and this lesson gets its stars.</p><div class="row"><button class="btn sm" id="redo">Play one round</button>${c?`<a class="btn sm ghost" href="#/lesson/${c.id}">Next lesson</a>`:""}<a class="btn sm ghost" href="#lessons">Menu</a></div>`,tt("#redo").onclick=()=>{Kt.i=t[t.length-1],Dg()};return}let{L:e}=Kt,i=Object.values(Kt.scores||{}),s=Math.max(1,i.length?Math.round(i.reduce((l,c)=>l+c,0)/i.length):1),r=En.indexOf(e),a=En[r+1];Zt.d.stars[e.id]=Math.max(Zt.d.stars[e.id]||0,s),Zt.save(),Ug(),nn(!0),Pt?.pop(),xi([]);let o=An("dha tete dha tete dha").beats;setTimeout(()=>Kt&&!en.playing&&tt("#fin")&&To(o,150),500),n.innerHTML=`<h2 id="fin">${a?"Lesson done":"You finished the menu"}</h2><div class="res" role="img" aria-label="${s} of 3 stars">${[1,2,3].map(l=>`<svg class="ic ${l<=s?"":"n"}"><use href="#i-star"/></svg>`).join("")}</div>${a?`<p>Next up is <b>${a.title}</b>. ${Yn(a.line)}</p>`:"<p>Six taals, a kaida, a tihai and a solo, all on two takeaway tubs. Now go and find a teacher and a real pair.</p>"}<div class="row">${a?`<a class="btn sm" href="#/lesson/${a.id}">Next lesson</a>`:'<a class="btn sm" href="#/riyaaz">Go practise</a>'}${e.taal?`<a class="btn sm ghost" href="#/riyaaz/${e.taal}">Loop ${Fn[e.taal].name}</a>`:""}<a class="btn sm ghost" href="#lessons">Menu</a></div>`,de={free:1}}var jr=!1,mc=(n=0)=>{let t=new Date(Date.now()-n*864e5);return`${t.getFullYear()}-${t.getMonth()+1}-${t.getDate()}`};function Ov(){Zt.d.days||=[],Zt.d.days[Zt.d.days.length-1]!==mc()&&Zt.d.days.push(mc()),Zt.d.days=Zt.d.days.slice(-400),Zt.save()}function Ng(){let n=new Set(Zt.d.days||[]),t=0,e=n.has(mc())?0:1;for(;n.has(mc(e));)t++,e++;return t}function WA(){let n=Math.floor(Date.now()/864e5),t=a=>a[n%a.length],e=Object.keys(Zt.d.stars).length,i=t(e>12?["teental","rupak","jhaptal","keherwa","dadra"]:e>5?["keherwa","dadra","teental"]:["keherwa","dadra"]),s=Fn[i],r=Math.min(24,Ng()*2);return{id:"daily",daily:1,title:"Today\u2019s ten minutes",taal:i,steps:[{t:"play",h:"Warm up the right",p:["Loose wrist, quiet shoulders."],pat:t(["na na na na na na na -","na tin na tin na tin na -","te te na na te te na -"]),loops:4,bpm:72+r},{t:"play",h:"Warm up the left",p:["Open, open, closed."],pat:t(["ghe ghe ka - ghe ghe ka -","ghe ka ghe ka ghe ghe ka -"]),loops:4,bpm:72+r},{t:"play",h:`${s.name}, steady`,p:[s.note],pat:s.bols,loops:s.vib.reduce((a,o)=>a+o)>9?3:6,bpm:72+r},e>8?{t:"play",h:"Finger work",p:["Clean first, fast later."],pat:t(["tere kite tere kite dha - dha -","dha dha te te dha dha tun na"]),loops:3,bpm:60+r}:{t:"play",h:"Both together",p:["One sound, not two."],pat:"dha na dha na dha dha na -",loops:4,bpm:66+r},{t:"ear",set:t([["na","tin","te","tun"],["dha","dhin","ghe","ka"]]),n:5,h:"Ears",p:["Listen, then pick what you heard."]},{t:"play",h:"One last round, a notch faster",p:["Finish on something you enjoy."],pat:s.bols,loops:3,bpm:84+r}]}}function XA(){let n=Ng(),t=tt("#panel");nn(!0),Pt?.pop(),xi([]),de={free:1},kv(),t.innerHTML=`<h2 id="fin">Done for today</h2><p><b>${n} day${n>1?"s":""} in a row.</b> ${n>1?"Tomorrow\u2019s speeds go up a touch.":"Come back tomorrow and it goes up a touch."}</p><div class="row"><a class="btn sm" href="#lessons">Menu</a><a class="btn sm ghost" href="#/riyaaz">Keep playing</a></div>`}function kv(){let n=Ng(),t=tt("#streak");t&&(t.textContent=n?`${n} day${n>1?"s":""} in a row${(Zt.d.days||[]).includes(mc())?". Done for today.":". Keep it going."}`:"Warm-ups, one taal, ears. New every day.")}function $A(){Kt=null,Ro(!0,"riy"),tt("#rtitle").textContent="Bol dictionary",tt("#rdots").innerHTML="",tt("#handsbtn").hidden=!0,document.title="Bol dictionary | TablaDabba",Pt?.build("play"),nn(!0),de={free:1};let n=["na","tin","tun","te","ghe","ka","dha","dhin"];tt("#panel").innerHTML=`<p>Tap a bol to see it and hear it.</p><div class="book">${n.map(t=>`<button type="button" class="word" data-k="${t}">${Eo(t)}<span><b>${Le[t].n} <span class="deva" lang="hi">${Le[t].deva}</span></b><span>${Yn(Le[t].how)} Say it like ${Le[t].say}.</span></span></button>`).join("")}</div><p><b>Other names you\u2019ll meet.</b> Ta is Na. Ge, Ga and Gi are Ghe. Ke, Ki and Kat are Ka. Ti and Re are Te.</p>`,xi(n),ze(".word").forEach(t=>t.onclick=()=>{let e=t.dataset.k,i=Je(e);kn(),ze(".word").forEach(s=>s.classList.toggle("on",s===t)),nn(!0,i.length===1?xn(i[0]):0),Pt?.zone(i),To([[e],[null],[e],[e]],100,{onEnd:()=>{Pt?.zone([]),nn(!0)}})})}function Ev(){kn(),tt("#mdh").textContent="Fix the timing",tt("#mdb").innerHTML='<p>Bluetooth earphones can play sound a fraction late. Tap along with eight clicks and I\u2019ll measure it.</p><button type="button" class="btn" id="tapme" style="width:100%;min-height:120px;justify-content:center">Tap here on every click</button><p id="tres" aria-live="polite" style="margin-top:14px"></p>',tt("#mdr").innerHTML='<button class="btn sm" id="tgo">Start the clicks</button><button class="btn sm ghost" id="tz">Reset</button><button class="btn sm ghost" data-x>Close</button>',tt("[data-x]",Ni).onclick=()=>Ni.close(),tt("#tz").onclick=()=>{Zt.d.off=0,Zt.save(),tt("#tres").textContent="Back to normal."},Ni.showModal();let n=[],t=[];tt("#tapme").addEventListener("pointerdown",e=>{e.preventDefault(),t.push(Re.heard-(performance.now()-e.timeStamp)/1e3)}),tt("#tapme").onclick=e=>{e.detail===0&&t.push(Re.heard)},tt("#tgo").onclick=()=>{kn(),n=[],t=[],en.start({beats:Array(10).fill([null]),bpm:92,loops:1,click:!0,sound:!1,onBeat:e=>n.push(e.t),onEnd:()=>{let e=t.map(s=>n.reduce((r,a)=>Math.abs(s-a)<Math.abs(r)?s-a:r,9)).filter(s=>Math.abs(s)<.32).sort((s,r)=>s-r);if(e.length<5){tt("#tres").textContent="I only caught a few taps. Try once more.";return}let i=e[e.length>>1];Zt.d.off=Math.abs(i)<.02?0:Math.max(-.12,Math.min(.3,i)),Zt.save(),tt("#tres").textContent=Zt.d.off?`Set. I\u2019ll allow for ${Math.round(Math.abs(i)*1e3)} ms ${i>0?"of delay":"early"}.`:"Your timing is already spot on. Nothing to change."}})}}var qA={b:[110,200],d:[300,750]};function YA(){Kt=null,Ro(!0,"riy"),tt("#rtitle").textContent="Dabba check",tt("#rdots").innerHTML="",tt("#handsbtn").hidden=!0,document.title="Dabba check | TablaDabba",Pt?.build("play"),nn(!1),de={free:1},xi([]);let n="b",t=[],e=tt("#panel"),i=r=>Ao(Math.log(r/60)/Math.log(1e3/60))*100,s=()=>{let r=qA[n],a=Rv(t.map(l=>l.f)),o=Rv(t.map(l=>l.r));if(tt("#rng").style.cssText=`left:${i(r[0])}%;width:${i(r[1])-i(r[0])}%`,tt("#ndl").style.cssText=t.length?`left:${i(a)}%`:"display:none",Pt?.zone(n==="b"?["ghe"]:["na"]),!t.length){tt("#vh").textContent="Hit it a few times",tt("#vp").textContent=n==="b"?"One hit a second, fingertips past the black circle. Bounce off.":"One hit a second, index finger on the rim. Bounce off.";return}tt("#vh").textContent=`${Math.round(a)} Hz, rings ${o.toFixed(2)} s`,tt("#vp").textContent=t.length<3?"A couple more so I can be sure.":n==="b"?a<=r[1]?o>.12?"That\u2019s real bass. Leave it alone.":"Low enough, but it dies fast. Pull the tape tighter and press it onto the rim all the way round.":a<330?"Close. Open the vent hole up to about 3 cm and check nothing is covering it.":"Too high for a bayan. Cut the vent hole if there isn\u2019t one, then add tape until you have four tight layers.":a>=r[0]?"Bright and high. That\u2019s a good dayan.":"A bit low for the small one. Pull the tape tighter, and don\u2019t cut a hole in this dabba."};e.innerHTML=`<h2>Is yours any good?</h2><p>Hit your real dabba near the phone. I\u2019ll measure its note and how long it rings.</p><div class="tabs"><button class="chip" data-s="b" aria-pressed="true">Big dabba</button><button class="chip" data-s="d" aria-pressed="false">Small dabba</button></div><div class="gauge" role="img" aria-label="Pitch scale from 60 to 1000 hertz"><i id="rng"></i><b id="ndl"></b><span style="left:0">60 Hz</span><span style="right:0">1000 Hz</span></div><h3 id="vh" aria-live="polite"></h3><p id="vp"></p><div class="row"><button class="btn sm" id="ck">${Cn("mic")}Start listening</button><a class="btn sm ghost" href="#lab">Why these numbers?</a></div>`,s(),ze("[data-s]",e).forEach(r=>r.onclick=()=>{n=r.dataset.s,t=[],ze("[data-s]",e).forEach(a=>a.setAttribute("aria-pressed",a===r)),s()}),tt("#ck").onclick=async()=>{let r=!ue.on;if(ue.probe){ue.probe=null,(r||!ue.cal)&&ue.stop(),tt("#ck").innerHTML=`${Cn("mic")}Start listening`;return}try{await ue.start()}catch{tt("#vp").textContent="The microphone is blocked or missing. Allow it in your browser\u2019s site settings, then try again.";return}if(!tt("#ck")){ue.stop();return}t=[],tt("#ck").innerHTML=`${Cn("stop")}Stop`,ue.probe=a=>{t=[...t,a].slice(-7),s(),Pt?.cue(n==="b"?"ghe":"na",Ms(),{soon:!0,glyph:!1})}}}function ZA(){Kt=null,Ro(!0,"guru"),tt("#rtitle").textContent="Guru mode",tt("#rdots").innerHTML="",tt("#handsbtn").hidden=!0,document.title="Guru mode | TablaDabba",Pt?.build("play"),nn(!0),de={free:1},xi([]),Pg="",ea=Sv({$:tt,$$:ze,ic:Cn,say:Yn,sound:Re,mic:ue,store:Zt,stage:()=>Pt,hush:kn,demo:To,hands:nn,tok:Eo,mark:qs,practised:Ov})}var Rv=n=>n.length?[...n].sort((t,e)=>t-e)[n.length>>1]:0,hc={text:Zt.d.own||"dha ge na ti na ka dhin na"};function KA(n="keherwa",t){Kt=null,Ro(!0,"riy"),tt("#rtitle").textContent="Practice",tt("#rdots").innerHTML="",tt("#handsbtn").hidden=!0,document.title="Practice | TablaDabba",Pt?.build("play"),nn(!0),de={free:1},t&&(hc.text=t,n="own"),n!=="own"&&!Fn[n]&&(n="keherwa");let e=Zt.d.bpm||90,i=[],s=!1,r=tt("#panel"),a=Fn[n];r.innerHTML=`<div class="tabs">${Object.entries(Fn).map(([f,p])=>`<a class="chip" href="#/riyaaz/${f}" style="text-decoration:none" ${f===n?'aria-current="page" aria-pressed="true"':""}>${p.name}</a>`).join("")}<a class="chip" style="text-decoration:none" href="#/riyaaz/own" ${n==="own"?'aria-current="page" aria-pressed="true"':""}>Type your own</a></div>
   ${a?`<p>${a.note}</p>${Uv(n)}`:`<label class="sl" for="own"><span>Your bols</span></label><textarea id="own" spellcheck="false" autocapitalize="off" autocomplete="off">${hc.text.replace(/</g,"&lt;")}</textarea><p>One word is one beat. Join bols to go faster, like <b>tete</b>. A dash is a rest.</p>`}
   <div class="row"><button class="btn sm" id="go">${Cn("play")}<span>Play</span></button>${a?"":'<button class="btn sm ghost" id="share">Copy link</button>'}</div>
   <label class="sl"><span>Speed <b id="bv">${e}</b></span><input type="range" id="bpm" min="40" max="260" step="2" value="${e}" aria-label="Speed in beats per minute"></label>
   <div class="theka" id="th"></div><p class="tip" id="tip" aria-live="polite"></p>
   <div class="tabs"><button class="chip" id="drone" aria-pressed="${!!Re.dr}">Tanpura</button><button class="chip" id="clk" aria-pressed="false">Click</button><button class="chip" id="drums" aria-pressed="true">Dabbas</button></div>`,xi(["ghe","ka","na","tin","te","tun","dha","dhin"]);let o=()=>{let f=An(a?a.bols:hc.text);i=f.beats,tt("#th").innerHTML=a?"":na(i,Bv(i.length)),tt("#tip").textContent=f.bad.length?`I don\u2019t know \u201C${f.bad[0]}\u201D. Try dha, dhin, na, tin, tun, te, ghe or ka.`:i.length?"":"Type a few bols, like dha dhin na.",tt("#go").disabled=!i.length,en.playing&&(i.length?en.beats=i:h())};o();let l=!0,c=tt("#go"),h=()=>{kn(),qs(r),c.innerHTML=`${Cn("play")}<span>Play</span>`},u=()=>{c.innerHTML=`${Cn("stop")}<span>Stop</span>`,en.start({beats:i,bpm:e,click:s,sound:l,onNote:f=>Vd(f.sy,f.t,{glyph:e<170}),onBeat:f=>pc(f.t,()=>qs(r,f.k))})};c.onclick=()=>en.playing?h():u(),de.toggle=c.onclick,tt("#bpm").oninput=f=>{e=+f.target.value,tt("#bv").textContent=e,en.bpm=e,Zt.d.bpm=e,Zt.save()};let d=(f,p)=>tt(f).onclick=x=>{let _=x.currentTarget.getAttribute("aria-pressed")!=="true";x.currentTarget.setAttribute("aria-pressed",_),p(_)};d("#drone",f=>{Re.unlock(),Re.drone(f)}),d("#clk",f=>en.click=s=f),d("#drums",f=>{en.sound=l=f}),a||(tt("#own").oninput=f=>{hc.text=Zt.d.own=f.target.value,Zt.save(),o()},tt("#share").onclick=async f=>{let p=`${location.origin}${location.pathname}#/riyaaz/own/${encodeURIComponent(hc.text.trim())}`,x=f.currentTarget;try{await navigator.clipboard.writeText(p),x.textContent="Copied"}catch{history.replaceState(null,"",p),x.textContent="Link is in the address bar"}setTimeout(()=>x.textContent="Copy link",2200)})}var Bv=n=>{let t=[];for(;n>0;)t.push(Math.min(4,n)),n-=4;return t},Ni=tt("#micdlg"),kd=0;function Gd(){ze("[data-mic]").forEach(n=>{n.id==="micbtn"?(n.setAttribute("aria-pressed",ue.on&&!!ue.cal),n.setAttribute("aria-label",ue.on?"Stop listening to real dabbas":"Use real dabbas")):tt("span",n).textContent=ue.on?"Stop listening":"Set up listening"})}function JA(){if(ue.on){ue.stop(),Gd();return}kn();let n=++kd,t=(i,s,r)=>{tt("#mdh").textContent=i,tt("#mdb").innerHTML=s,tt("#mdr").innerHTML=r,ze("[data-x]",Ni).forEach(a=>a.onclick=()=>Ni.close())};Ni.showModal();let e='<button class="btn sm ghost" data-x>Cancel</button>';t("Let the page hear you","<p>Your browser will ask for the microphone. Sound is checked on this device and never uploaded.</p><p>Find a quiet spot and put the phone close to both dabbas.</p>",`<button class="btn sm" id="mok">Turn on the mic</button>${e}`),tt("#mok").onclick=async()=>{try{await ue.start()}catch(o){t("No microphone yet",`<p>${o.message==="nomic"?"This browser can\u2019t use a microphone here. Try Chrome or Safari.":"The microphone is blocked or missing. Allow it in your browser\u2019s site settings, then try again."}</p><p>You can still play every lesson by tapping the screen or using keys.</p>`,'<button class="btn sm" data-x>OK</button>');return}if(n!==kd||!Ni.open){ue.stop();return}ue.cal=null,ue.min=0;let i=async(o,l)=>{t(`Hit the ${o} dabba four times`,`<p>${l}</p><div class="count">${"<i></i>".repeat(4)}</div><div class="meter"><i></i></div>`,e);let c=tt(".meter i",Ni),h=setInterval(()=>c.style.scale=`${Ao(ue.level*6)} 1`,40),u=await ue.learn(4,d=>ze(".count i",Ni)[d-1]?.classList.add("y"));return clearInterval(h),await new Promise(d=>setTimeout(d,500)),u},s=await i("small","Play Na, about one hit a second. Leave the big one alone."),r=await i("big","Play Ghe, the bouncy one.");if(n!==kd)return;let a=ue.setCal(s,r);ue.blind=a<.22,ue.onhit=o=>{if(en.playing&&en.sound)return;let l=ue.blind?["any"]:o.side==="both"?["d","b"]:[o.side],c=o.t-(Re.now-Re.heard)-.012;if(Pt?.cue(ue.blind||l[1]?"dha":l[0]==="d"?"na":"ghe",Ms(),{soon:!0,glyph:!1}),de.items)de.hit({side:ue.blind?"any":o.side,st:null,t:c,src:"mic"});else for(let h of l)de.hit?.({side:h,st:null,t:c,src:"mic"})},Gd(),t(ue.blind?"I can hear you, just about":"Got it",ue.blind?"<p>Your two dabbas sound very alike, so I\u2019ll score your timing only. A looser balloon or a bigger dabba will help.</p>":"<p>I can tell them apart. Play along in any lesson and I\u2019ll score your timing.</p>",`<button class="btn sm" id="mgo">${Kt?"Back to the lesson":"Start a lesson"}</button>`),tt("#mgo").onclick=()=>{Ni.close(),Kt||(location.hash=`#/lesson/${zv().id}`)}}}Ni.addEventListener("close",()=>{kd++,ue.on&&!ue.cal&&ue.stop(),Gd()});var zv=()=>En.find(n=>!Zt.d.stars[n.id])||En[0],jA={tun:"na",terekite:"te",dugun:"dha",bend:"ghe",ear:"na",rupak:"na",jhaptal:"dhin",ektaal:"dha",palta:"te",tihai:"dha",fills:"ka",concert:"dha",hello:"dha",na:"na","ghe-ka":"ghe",dha:"dha","tin-te":"te",taal:"na",dadra:"dhin",keherwa:"ka",teental:"dha",kaida:"te"};function QA(n){let t=Je(jA[n]),e=t.some(s=>xn(s)==="d"),i=t.some(s=>xn(s)==="b");return`<svg class="lid" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" fill="${i&&!e?"#d5174f":"#fff"}" stroke="#0b231b" stroke-width="2"/>${i&&e?'<path d="M24 3A21 21 0 0 0 24 45Z" fill="#d5174f"/>':""}<circle cx="24" cy="24" r="17.5" fill="none" stroke="#0b231b" stroke-opacity=".3" stroke-width="1.5"/><circle cx="24" cy="24" r="8.500" fill="#14181a"/></svg>`}function Ug(){let n={};En.forEach(i=>(n[i.menu]||=[]).push(i)),tt("#menulist").innerHTML=Object.entries(n).map(([i,s])=>`<div class="course"><h3>${i}</h3><div>${s.map(r=>{let a=Zt.d.stars[r.id];return`<a class="dish" href="#/lesson/${r.id}">${QA(r.id)}<span><b>${r.title}</b><span class="l">${Yn(r.line)}</span></span><span class="heat" role="img" aria-label="Heat ${r.heat} of 3">${[1,2,3].map(o=>`<i class="${o<=r.heat?"y":""}">${Cn("chilli")}</i>`).join("")}</span><span class="m">${a?`<span class="stars" role="img" aria-label="${a} of 3 stars">${[1,2,3].map(o=>`<svg class="ic ${o<=a?"":"n"}"><use href="#i-star"/></svg>`).join("")}</span>`:r.mins+" min"}</span></a>`}).join("")}</div></div>`).join("");let t=En.filter(i=>Zt.d.stars[i.id]).length,e=zv();if(tt("#progress").textContent=`${En.length} lessons, about ${Math.round(En.reduce((i,s)=>i+s.mins,0)/10)*10} minutes in all. Order them top to bottom.`,kv(),t){tt("#progress").innerHTML=t>=En.length?"All done. Come back for more stars.":`${t} of ${En.length} done. Next: <a href="#/lesson/${e.id}">${e.title}</a>.`;let i=tt("#cta");i.href=`#/lesson/${e.id}`,i.textContent=t>=En.length?"Play again":`Continue: ${e.title}`}}function tE(){tt("#taallist").innerHTML=Object.entries(Fn).map(([n,t])=>`<a class="taal" href="#/riyaaz/${n}"><span><b>${t.name}</b><span>${An(t.bols).beats.length} beats</span></span><span class="toks">${na(An(t.bols).beats,t.vib)}</span><p>${t.note}</p></a>`).join("")+`<a class="taal" href="#/riyaaz/own"><span><b>Type your own</b><span>Text in, tabla out</span></span><span class="toks">${na(An("dha tete dha tete dha dha tun na").beats,[8])}</span><p>Write bols, hear them, send the link to a friend.</p></a>`,tt("#legend").innerHTML=[["na","Small dabba"],["ghe","Big dabba"],["dha","Both together"],["te","Closed, no ring"]].map(([n,t])=>`<div>${Eo(n).replace(/<span>.*?<\/span>/,"").replace(/data-n="\w+"/,'data-n=""').replace("d b","d b")}${t}</div>`).join("")}tt("#reel").onclick=n=>{let t=n.target.closest("button");if(!t)return;ze("#reel button").forEach(i=>i.setAttribute("aria-pressed",i===t));let e=tt("#vid");e.poster=`assets/video/${t.dataset.v}.jpg`,e.src=`assets/video/${t.dataset.v}.mp4`,e.play().catch(()=>{})};tt("#labrows").onclick=n=>{let t=n.target.closest("button");t&&(Hd(),Re.head(t.dataset.h),ze("#labrows button").forEach(e=>e.classList.toggle("on",e===t)))};tt("#vid").addEventListener("play",()=>Hd());var gc=!1,Rg=tt("#hear");function Hd(){gc&&(gc=!1,kn(),Rg.innerHTML=`${Cn("play")}<span>Hear it play</span>`,_c=Ms()+2)}Rg.onclick=()=>{if(gc)return Hd();kn(),gc=!0,Rg.innerHTML=`${Cn("stop")}<span>Stop</span>`,en.start({beats:An("dha ge na ti na ka dhin na dha ge nana ti na ka dhin tete").beats,bpm:168,onNote:n=>Vd(n.sy,n.t)})};var So=0,Mg=0,eE=An("dha ge na ti na ka dhin na").beats;function nE(n){if(Lg||gc||en.playing||n<_c||document.hidden){So=0;return}for(So||(So=n+.8,Mg=0);So<n+.5;)Pt.cue(eE[Mg%8][0],So,{vel:.8}),So+=.52,Mg++}document.addEventListener("pointerdown",n=>{let t=n.target.closest?.(".pad");if(t)return n.preventDefault(),ta(t.dataset.st.split("+"),"pad",n);let e=n.target.closest?.(".slot");if(e&&Pt&&!ea){let i=Pt.pick(n.clientX,n.clientY);i&&(e.dataset.slot==="room"&&n.preventDefault(),ta([i],"tap",n))}});tt("#pads").addEventListener("click",n=>{let t=n.target.closest(".pad");t&&n.detail===0&&ta(t.dataset.st.split("+"),"pad")});document.addEventListener("touchmove",n=>{n.target.closest?.("[data-slot=room],.pad")&&n.preventDefault()},{passive:!1});addEventListener("keydown",n=>{if(n.repeat||n.metaKey||n.ctrlKey||n.altKey||Ni.open||/TEXTAREA|SELECT/.test(n.target.tagName))return;let t=n.key.toLowerCase(),e=Nv()[t];if(e&&!ea){ta([e],"key",n);return}if(t==="g"){ta(["ghe"],"key",n),setTimeout(Fv,70),de.bend?.();return}t===" "&&Kt&&tt(".pad[data-st=clap]")?(n.preventDefault(),ta(["clap"],"key",n)):t===" "&&de.toggle&&!/BUTTON|A|INPUT/.test(n.target.tagName)&&(n.preventDefault(),de.toggle())});tt("#kit").onclick=()=>{Re.kit=Zt.d.kit=Re.kit==="dabba"?"tabla":"dabba",Zt.save(),Gv(),Re.unlock(),en.playing||(Re.hit("na"),Re.hit("ghe"),Pt?.cue("dha",Ms(),{soon:!0}))};var Gv=()=>{tt("#kit").textContent=Re.kit==="dabba"?"Dabba sound":"Tabla sound"};tt("#handsbtn").onclick=n=>{jr=!jr,n.currentTarget.setAttribute("aria-pressed",jr),nn(jr)};ze("[data-mic]").forEach(n=>n.onclick=JA);var Cg=tt("#lefty");Cg.checked=!!Zt.d.lefty;var Vv=()=>{Pt&&(Pt.lefty=!!Zt.d.lefty),document.body.classList.toggle("lefty",!!Zt.d.lefty)};Cg.onchange=()=>{Zt.d.lefty=Cg.checked,Zt.save(),Vv(),Ug()};var bs=null,Cv=0;function Hv(){let n=decodeURI(location.hash),t=n.match(/^#\/(lesson|riyaaz|bols|daily|check|guru)\/?([\w-]*)\/?(.*)$/);if((!bs||bs==="home")&&(Cv=scrollY),Hd(),t){if(bs=t[1],t[1]==="lesson")Tv(t[2]);else if(t[1]==="bols")$A();else if(t[1]==="daily")Tv(WA());else if(t[1]==="check")YA();else if(t[1]==="guru")ZA();else{let i=t[3];try{i=decodeURIComponent(i)}catch{}KA(t[2]||void 0,i.slice(0,600))}scrollTo(0,0);return}let e=bs&&bs!=="home";if(bs="home",Kt=null,Ro(!1),document.title="TablaDabba: learn tabla on takeaway dabbas",_c=0,Ig.snap=!0,e){let i=n.slice(1),s=i&&!i.startsWith("/")&&document.getElementById(i);document.documentElement.style.scrollBehavior="auto",s?s.scrollIntoView():scrollTo(0,n==="#/"?0:Cv),document.documentElement.style.scrollBehavior=""}}addEventListener("hashchange",Hv);var Qr=tt("#stage"),wo=tt("#bg"),Ig={snap:!0},uc=Math.min(devicePixelRatio||1,fc.matches?2:1.75),Iv=0,Od=0,Sg="";ze("[data-slot]").forEach(n=>dc[n.dataset.slot]=n);var Pv=ze(".step"),iE=tt(".build"),wg=n=>{let t=n.getBoundingClientRect(),e=Qr.clientWidth,i=Qr.clientHeight;return{cx:(t.left+t.width/2)/e,cy:(t.top+t.height/2)/i,cw:t.width/e,ch:t.height/i}},Lv=(n,t,e)=>n+(t-n)*e,sE=n=>n*n*(3-2*n),rE=[15,61,46],aE=[246,181,30],Tg=0,Ag=0,Dv=0,Pg="";function Wv(n){requestAnimationFrame(Wv);let t=n/1e3,e=t-Iv;if(Iv=t,document.hidden||(de.frame?.(),oE(t),!Pt))return;let i=Qr.clientWidth,s=Qr.clientHeight,r=i+"x"+s+"@"+uc;r!==Sg&&(Sg=r,Pt.size(i,s,uc));let a=!0,o,l;if(bs==="home"){let c=iE.getBoundingClientRect(),h=sE(Ao(1-c.top/s)),u=wg(dc.hero),d=wg(dc.build);o={};for(let v in u)o[v]=Lv(u[v],d[v],h);a=c.bottom>0;let p=`rgb(${rE.map((v,A)=>Math.round(Lv(v,aE[A],h)))})`;wo._c!==p&&(wo.style.background=wo._c=p);let x=null,_=1e9;for(let v of Pv){let A=v.getBoundingClientRect(),T=Math.abs(A.top+A.height/2-s/2);T<_&&(_=T,x=v)}let g=h>.45;for(let v of Pv)v.classList.toggle("on",v===x&&g);Pt.build(g?x.dataset.build:"full");let y=g?x.dataset.build:"",b=o.cw*i/(o.ch*s)>1;g?l={az:{save:-.25,wash:.2,hole:.3,tape:-.2,circle:0,towel:.25,play:0}[y]+Math.sin(t*.3)*.05,el:{circle:.95,play:.8}[y]||.56,W:5.5,Hh:4,y:y==="save"||y==="wash"?1:.85}:(l={az:Math.sin(t*.25)*.08,el:.6,W:5,Hh:3.5,y:.82},nE(t))}else{o=wg(dc.room);let c="rgb(15,61,46)";wo._c!==c&&(wo.style.background=wo._c=c),l={az:0,el:.92,W:fc.matches?5.15:4.75,Hh:3.5,y:.92}}if(Ig.snap?(Pt.look({...o,...l},!0),Ig.snap=!1):(Object.assign(Pt.view,o),Pt.look({...o,...l})),Qr.style.visibility!==(a?"":"hidden")&&(Qr.style.visibility=a?"":"hidden"),!!a){if(ea){let c=dc.room.getBoundingClientRect();Pt.clip=[c.left,s-c.bottom,c.width,c.height],Tg=(Tg+1)%2,Ag+=e;let h=Pt.clip.map(Math.round).join()+Sg;if((en.playing||Pt.hits.length||h!==Pg)&&(Dv=t+1.6,Pg=h),Tg||t>Dv)return;Pt.update(Ms(),Math.min(.05,Ag)),Ag=0,Pt.render();return}Pt.clip=null,Pt.update(Ms(),e),Pt.render(),Od=Od*.95+e*.05,Od>.034&&uc>.75&&t>3&&(uc=Math.max(.75,uc*.8),Od=.016)}}var Bd=tt("#scope"),Ki=Bd.getContext("2d");function oE(n){if(bs!=="home")return;let t=Bd.getBoundingClientRect();if(t.bottom<0||t.top>innerHeight)return;let e=Math.min(2,devicePixelRatio),i=Bd.width=t.width*e,s=Bd.height=t.height*e,r=Lg?.25:n%2.4,a=ue.on?Ao(ue.level*8):1;Ki.lineJoin="round",Ki.lineWidth=5*e,[["#ffd0dd",.3,7,2.6,r],["#fff",.72,24,6,(r+1.2)%2.4]].forEach(([o,l,c,h,u])=>{Ki.strokeStyle=o,Ki.beginPath();for(let d=0;d<=260;d++){let f=d/260,p=f<u*1.6?Math.exp(-f*h)*Math.exp(-Math.max(0,u-.5)*1.8):0,x=s*l+Math.sin(f*c*6.283-n*0)*p*s*.2*a;d?Ki.lineTo(f*i,x):Ki.moveTo(0,x)}Ki.stroke()}),Ki.fillStyle="#fff",Ki.font=`650 ${15*e}px Anek`,Ki.fillText("Big dabba",0,s*.08),Ki.fillText("Small dabba",0,s*.52)}(async()=>{Ug(),tE(),Gv(),Gd(),bs=null;let n=/^#\//.test(location.hash)&&location.hash!=="#/";n||(bs="home"),tt("#herohint").textContent=matchMedia("(hover:hover)").matches?"Click the dabbas, or press F and J.":"Tap the dabbas. They work.",requestAnimationFrame(Wv);try{await document.fonts.load('700 20px "Anek Devanagari"',"\u0927\u093E").catch(()=>{});let t=new Du(Qr);t.build("full",!0),t.p.hand.x=0,await t.loadHands("assets/hand.bin"),Pt=t,Vv()}catch(t){console.info("3D is off:",t.message),document.body.classList.add("no3d"),tt("#herohint").textContent="Your browser can\u2019t draw the 3D dabbas, but every lesson still works with the buttons and keys."}n&&Hv(),_c=Ms()+1.2,document.body.dataset.ready=1,"serviceWorker"in navigator&&location.protocol==="https:"&&navigator.serviceWorker.register("sw.js").catch(()=>{})})();/[?&]test/.test(location.search)&&(window.__td={get guru(){return ea},sound:Re,tp:en,mic:ue,get stage(){return Pt},get act(){return de},get room(){return Kt},strike:ta,Judge:Vl,parse:An,store:Zt,go:n=>{location.hash=n},LESSONS:En,TAALS:Fn});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
