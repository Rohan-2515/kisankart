var gp=Object.defineProperty;var vp=(i,t,e)=>t in i?gp(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var Nt=(i,t,e)=>vp(i,typeof t!="symbol"?t+"":t,e);var zu=0,Ac=1,Hu=2;var Hr=1,ku=2,qs=3,Ui=0,je=1,_e=2,ds=0,Ys=1,fs=2,Rc=3,Cc=4,Vu=5;var ps=100,Gu=101,Wu=102,Xu=103,qu=104,Yu=200,Ku=201,Zu=202,Ju=203,Pc=204,Ic=205,$u=206,ju=207,Qu=208,td=209,ed=210,nd=211,id=212,sd=213,rd=214,Ho=0,ko=1,Vo=2,Us=3,Go=4,Wo=5,Xo=6,qo=7,Nc=0,od=1,ad=2,On=0,Lc=1,Dc=2,Uc=3,Fc=4,Oc=5,Bc=6,zc=7;var Hc=300,xi=301,Fi=302,kr=303,Vr=304,Yo=1e3,ti=1001,Ko=1002,Re=1003,wa=1004;var kc=1005;var Ze=1006,ld=1007;var _i=1008;var An=1009,Vc=1010,Gc=1011,Ks=1012,Ea=1013,fn=1014,Rn=1015,Cn=1016,Ta=1017,Aa=1018,ms=1020,Wc=35902,Xc=35899,qc=1021,Yc=1022,Pn=1023,ni=1026,si=1027,Kc=1028,Ra=1029,Oi=1030,Ca=1031;var Pa=1033,Gr=33776,Wr=33777,Xr=33778,qr=33779,Ia=35840,Na=35841,La=35842,Da=35843,Ua=36196,Fa=37492,Oa=37496,Ba=37488,za=37489,Yr=37490,Ha=37491,ka=37808,Va=37809,Ga=37810,Wa=37811,Xa=37812,qa=37813,Ya=37814,Ka=37815,Za=37816,Ja=37817,$a=37818,ja=37819,Qa=37820,tl=37821,el=36492,nl=36494,il=36495,sl=36283,rl=36284,Kr=36285,ol=36286;var pr=2300,Zo=2301,Bo=2302,gc=2303,vc=2400,xc=2401,_c=2402;var cd=3200;var Zc=0,hd=1,yi="",Sn="srgb",Qi="srgb-linear",mr="linear",xe="srgb";var zo=7680;var ud=519,dd=512,fd=513,pd=514,Jc=515,md=516,gd=517,$c=518,jc=519,Qc=35044,al=35048;var th="300 es",Dn=2e3,gr=2001;function xp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var _p={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(_p.Float16Array=Float16Array);function yp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function vr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function vd(){let i=vr("canvas");return i.style.display="block",i}var su={},Fs=null;function xr(...i){let t="THREE."+i.shift();Fs?Fs("log",t,...i):console.log(t,...i)}function xd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Xt(...i){i=xd(i);let t="THREE."+i.shift();if(Fs)Fs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Gt(...i){i=xd(i);let t="THREE."+i.shift();if(Fs)Fs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ei(...i){let t=i.join(" ");t in su||(su[t]=!0,Xt(...i))}function _d(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var yd={[Ho]:Ho,[Vo]:Xo,[Go]:Go,[Us]:Wo,[ko]:ko,[Xo]:Vo,[qo]:qo,[Wo]:Us},ii=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Wl=Math.PI/180,Jo=180/Math.PI;function Bi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[t&255]+sn[t>>8&255]+"-"+sn[t>>16&15|64]+sn[t>>24&255]+"-"+sn[e&63|128]+sn[e>>8&255]+"-"+sn[e>>16&255]+sn[e>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function ae(i,t,e){return Math.max(t,Math.min(e,i))}function Mp(i,t){return(i%t+t)%t}function Xl(i,t,e){return(1-e)*i+e*t}function ll(i){return Math.pow(2,Math.floor(Math.log2(i)))}function cl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Md(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=cl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Sd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=cl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var oh=class oh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};oh.prototype.isVector2=!0;var pt=oh,Be=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],p=n[s+3],f=r[o+0],u=r[o+1],v=r[o+2],M=r[o+3];if(p!==M||l!==f||c!==u||h!==v){let m=l*f+c*u+h*v+p*M;m<0&&(f=-f,u=-u,v=-v,M=-M,m=-m);let g=1-a;if(m<.9995){let y=Math.acos(m),w=Math.sin(y);g=Math.sin(g*y)/w,a=Math.sin(a*y)/w,l=l*g+f*a,c=c*g+u*a,h=h*g+v*a,p=p*g+M*a}else{l=l*g+f*a,c=c*g+u*a,h=h*g+v*a,p=p*g+M*a;let y=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=y,c*=y,h*=y,p*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],p=r[o],f=r[o+1],u=r[o+2],v=r[o+3];return t[e]=a*v+h*p+l*u-c*f,t[e+1]=l*v+h*f+c*p-a*u,t[e+2]=c*v+h*u+a*f-l*p,t[e+3]=h*v-a*p-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),p=a(r/2),f=l(n/2),u=l(s/2),v=l(r/2);switch(o){case"XYZ":this._x=f*h*p+c*u*v,this._y=c*u*p-f*h*v,this._z=c*h*v+f*u*p,this._w=c*h*p-f*u*v;break;case"YXZ":this._x=f*h*p+c*u*v,this._y=c*u*p-f*h*v,this._z=c*h*v-f*u*p,this._w=c*h*p+f*u*v;break;case"ZXY":this._x=f*h*p-c*u*v,this._y=c*u*p+f*h*v,this._z=c*h*v+f*u*p,this._w=c*h*p-f*u*v;break;case"ZYX":this._x=f*h*p-c*u*v,this._y=c*u*p+f*h*v,this._z=c*h*v-f*u*p,this._w=c*h*p+f*u*v;break;case"YZX":this._x=f*h*p+c*u*v,this._y=c*u*p+f*h*v,this._z=c*h*v-f*u*p,this._w=c*h*p-f*u*v;break;case"XZY":this._x=f*h*p-c*u*v,this._y=c*u*p-f*h*v,this._z=c*h*v+f*u*p,this._w=c*h*p+f*u*v;break;default:Xt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],p=e[10],f=n+a+p;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(n>a&&n>p){let u=2*Math.sqrt(1+n-a-p);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>p){let u=2*Math.sqrt(1+a-n-p);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+p-n-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ah=class ah{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ru.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ru.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),p=2*(r*n-o*e);return this.x=e+l*c+o*p-a*h,this.y=n+l*h+a*c-r*p,this.z=s+l*p+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ql.copy(this).projectOnVector(t),this.sub(ql)}reflect(t){return this.sub(ql.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ah.prototype.isVector3=!0;var C=ah,ql=new C,ru=new Be,lh=class lh{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],p=n[7],f=n[2],u=n[5],v=n[8],M=s[0],m=s[3],g=s[6],y=s[1],w=s[4],_=s[7],S=s[2],x=s[5],d=s[8];return r[0]=o*M+a*y+l*S,r[3]=o*m+a*w+l*x,r[6]=o*g+a*_+l*d,r[1]=c*M+h*y+p*S,r[4]=c*m+h*w+p*x,r[7]=c*g+h*_+p*d,r[2]=f*M+u*y+v*S,r[5]=f*m+u*w+v*x,r[8]=f*g+u*_+v*d,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],p=h*o-a*c,f=a*l-h*r,u=c*r-o*l,v=e*p+n*f+s*u;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/v;return t[0]=p*M,t[1]=(s*c-h*n)*M,t[2]=(a*n-s*o)*M,t[3]=f*M,t[4]=(h*e-s*l)*M,t[5]=(s*r-a*e)*M,t[6]=u*M,t[7]=(n*l-c*e)*M,t[8]=(o*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return ei("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Yl.makeScale(t,e)),this}rotate(t){return ei("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Yl.makeRotation(-t)),this}translate(t,e){return ei("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Yl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};lh.prototype.isMatrix3=!0;var Kt=lh,Yl=new Kt,ou=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),au=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sp(){let i={enabled:!0,workingColorSpace:Qi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===xe&&(s.r=vi(s.r),s.g=vi(s.g),s.b=vi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===xe&&(s.r=Ds(s.r),s.g=Ds(s.g),s.b=Ds(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===yi?mr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Qi]:{primaries:t,whitePoint:n,transfer:mr,toXYZ:ou,fromXYZ:au,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Sn},outputColorSpaceConfig:{drawingBufferColorSpace:Sn}},[Sn]:{primaries:t,whitePoint:n,transfer:xe,toXYZ:ou,fromXYZ:au,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Sn}}}),i}var ue=Sp();function vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ds(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ms,$o=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ms===void 0&&(Ms=vr("canvas")),Ms.width=t.width,Ms.height=t.height;let s=Ms.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ms}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=vr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=vi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(vi(e[n]/255)*255):e[n]=vi(e[n]);return{data:e,width:t.width,height:t.height}}else return Xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},bp=0,Os=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=Bi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Kl(s[o].image)):r.push(Kl(s[o]))}else r=Kl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Kl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?$o.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Xt("Texture: Unable to serialize Texture."),{})}var wp=0,Zl=new C,gn=class i extends ii{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ti,s=ti,r=Ze,o=_i,a=Pn,l=An,c=i.DEFAULT_ANISOTROPY,h=yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=Bi(),this.name="",this.source=new Os(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zl).x}get height(){return this.source.getSize(Zl).y}get depth(){return this.source.getSize(Zl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Xt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Xt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Hc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Yo:t.x=t.x-Math.floor(t.x);break;case ti:t.x=t.x<0?0:1;break;case Ko:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Yo:t.y=t.y-Math.floor(t.y);break;case ti:t.y=t.y<0?0:1;break;case Ko:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=Hc;gn.DEFAULT_ANISOTROPY=1;var ch=class ch{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ae(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],p=l[8],f=l[1],u=l[5],v=l[9],M=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(p-M)<.01&&Math.abs(v-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(p+M)<.1&&Math.abs(v+m)<.1&&Math.abs(c+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,_=(u+1)/2,S=(g+1)/2,x=(h+f)/4,d=(p+M)/4,b=(v+m)/4;return w>_&&w>S?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=x/n,r=d/n):_>S?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=x/s,r=b/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=d/r,s=b/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-v)*(m-v)+(p-M)*(p-M)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-v)/y,this.y=(p-M)/y,this.z=(f-h)/y,this.w=Math.acos((c+u+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ch.prototype.isVector4=!0;var me=ch,jo=class extends ii{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ze,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new gn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ze,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Os(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Je=class extends jo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},_r=class extends gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Re,this.minFilter=Re,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qo=class extends gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Re,this.minFilter=Re,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ba=class ba{constructor(t,e,n,s,r,o,a,l,c,h,p,f,u,v,M,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,p,f,u,v,M,m)}set(t,e,n,s,r,o,a,l,c,h,p,f,u,v,M,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=p,g[14]=f,g[3]=u,g[7]=v,g[11]=M,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ba().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ss.setFromMatrixColumn(t,0).length(),r=1/Ss.setFromMatrixColumn(t,1).length(),o=1/Ss.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let f=o*h,u=o*p,v=a*h,M=a*p;e[0]=l*h,e[4]=-l*p,e[8]=c,e[1]=u+v*c,e[5]=f-M*c,e[9]=-a*l,e[2]=M-f*c,e[6]=v+u*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,u=l*p,v=c*h,M=c*p;e[0]=f+M*a,e[4]=v*a-u,e[8]=o*c,e[1]=o*p,e[5]=o*h,e[9]=-a,e[2]=u*a-v,e[6]=M+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,u=l*p,v=c*h,M=c*p;e[0]=f-M*a,e[4]=-o*p,e[8]=v+u*a,e[1]=u+v*a,e[5]=o*h,e[9]=M-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,u=o*p,v=a*h,M=a*p;e[0]=l*h,e[4]=v*c-u,e[8]=f*c+M,e[1]=l*p,e[5]=M*c+f,e[9]=u*c-v,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,u=o*c,v=a*l,M=a*c;e[0]=l*h,e[4]=M-f*p,e[8]=v*p+u,e[1]=p,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*p+v,e[10]=f-M*p}else if(t.order==="XZY"){let f=o*l,u=o*c,v=a*l,M=a*c;e[0]=l*h,e[4]=-p,e[8]=c*h,e[1]=f*p+M,e[5]=o*h,e[9]=u*p-v,e[2]=v*p-u,e[6]=a*h,e[10]=M*p+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ep,t,Tp)}lookAt(t,e,n){let s=this.elements;return yn.subVectors(t,e),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),bi.crossVectors(n,yn),bi.lengthSq()===0&&(Math.abs(n.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),bi.crossVectors(n,yn)),bi.normalize(),lo.crossVectors(yn,bi),s[0]=bi.x,s[4]=lo.x,s[8]=yn.x,s[1]=bi.y,s[5]=lo.y,s[9]=yn.y,s[2]=bi.z,s[6]=lo.z,s[10]=yn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],p=n[5],f=n[9],u=n[13],v=n[2],M=n[6],m=n[10],g=n[14],y=n[3],w=n[7],_=n[11],S=n[15],x=s[0],d=s[4],b=s[8],R=s[12],A=s[1],P=s[5],L=s[9],N=s[13],D=s[2],O=s[6],k=s[10],U=s[14],V=s[3],H=s[7],G=s[11],it=s[15];return r[0]=o*x+a*A+l*D+c*V,r[4]=o*d+a*P+l*O+c*H,r[8]=o*b+a*L+l*k+c*G,r[12]=o*R+a*N+l*U+c*it,r[1]=h*x+p*A+f*D+u*V,r[5]=h*d+p*P+f*O+u*H,r[9]=h*b+p*L+f*k+u*G,r[13]=h*R+p*N+f*U+u*it,r[2]=v*x+M*A+m*D+g*V,r[6]=v*d+M*P+m*O+g*H,r[10]=v*b+M*L+m*k+g*G,r[14]=v*R+M*N+m*U+g*it,r[3]=y*x+w*A+_*D+S*V,r[7]=y*d+w*P+_*O+S*H,r[11]=y*b+w*L+_*k+S*G,r[15]=y*R+w*N+_*U+S*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],p=t[6],f=t[10],u=t[14],v=t[3],M=t[7],m=t[11],g=t[15],y=l*u-c*f,w=a*u-c*p,_=a*f-l*p,S=o*u-c*h,x=o*f-l*h,d=o*p-a*h;return e*(M*y-m*w+g*_)-n*(v*y-m*S+g*x)+s*(v*w-M*S+g*d)-r*(v*_-M*x+m*d)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],p=t[9],f=t[10],u=t[11],v=t[12],M=t[13],m=t[14],g=t[15],y=e*a-n*o,w=e*l-s*o,_=e*c-r*o,S=n*l-s*a,x=n*c-r*a,d=s*c-r*l,b=h*M-p*v,R=h*m-f*v,A=h*g-u*v,P=p*m-f*M,L=p*g-u*M,N=f*g-u*m,D=y*N-w*L+_*P+S*A-x*R+d*b;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/D;return t[0]=(a*N-l*L+c*P)*O,t[1]=(s*L-n*N-r*P)*O,t[2]=(M*d-m*x+g*S)*O,t[3]=(f*x-p*d-u*S)*O,t[4]=(l*A-o*N-c*R)*O,t[5]=(e*N-s*A+r*R)*O,t[6]=(m*_-v*d-g*w)*O,t[7]=(h*d-f*_+u*w)*O,t[8]=(o*L-a*A+c*b)*O,t[9]=(n*A-e*L-r*b)*O,t[10]=(v*x-M*_+g*y)*O,t[11]=(p*_-h*x-u*y)*O,t[12]=(a*R-o*P-l*b)*O,t[13]=(e*P-n*R+s*b)*O,t[14]=(M*w-v*S-m*y)*O,t[15]=(h*S-p*w+f*y)*O,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,p=a+a,f=r*c,u=r*h,v=r*p,M=o*h,m=o*p,g=a*p,y=l*c,w=l*h,_=l*p,S=n.x,x=n.y,d=n.z;return s[0]=(1-(M+g))*S,s[1]=(u+_)*S,s[2]=(v-w)*S,s[3]=0,s[4]=(u-_)*x,s[5]=(1-(f+g))*x,s[6]=(m+y)*x,s[7]=0,s[8]=(v+w)*d,s[9]=(m-y)*d,s[10]=(1-(f+M))*d,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Ss.set(s[0],s[1],s[2]).length(),a=Ss.set(s[4],s[5],s[6]).length(),l=Ss.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Wn.copy(this);let c=1/o,h=1/a,p=1/l;return Wn.elements[0]*=c,Wn.elements[1]*=c,Wn.elements[2]*=c,Wn.elements[4]*=h,Wn.elements[5]*=h,Wn.elements[6]*=h,Wn.elements[8]*=p,Wn.elements[9]*=p,Wn.elements[10]*=p,e.setFromRotationMatrix(Wn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Dn,l=!1){let c=this.elements,h=2*r/(e-t),p=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s),v,M;if(l)v=r/(o-r),M=o*r/(o-r);else if(a===Dn)v=-(o+r)/(o-r),M=-2*o*r/(o-r);else if(a===gr)v=-o/(o-r),M=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=p,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Dn,l=!1){let c=this.elements,h=2/(e-t),p=2/(n-s),f=-(e+t)/(e-t),u=-(n+s)/(n-s),v,M;if(l)v=1/(o-r),M=o/(o-r);else if(a===Dn)v=-2/(o-r),M=-(o+r)/(o-r);else if(a===gr)v=-1/(o-r),M=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=p,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=v,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};ba.prototype.isMatrix4=!0;var re=ba,Ss=new C,Wn=new re,Ep=new C(0,0,0),Tp=new C(1,1,1),bi=new C,lo=new C,yn=new C,lu=new re,cu=new Be,ke=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],p=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ae(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return lu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return cu.setFromEuler(this),this.setFromQuaternion(cu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ke.DEFAULT_ORDER="XYZ";var Bs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ap=0,hu=new C,bs=new Be,di=new re,co=new C,ar=new C,Rp=new C,Cp=new Be,uu=new C(1,0,0),du=new C(0,1,0),fu=new C(0,0,1),pu={type:"added"},Pp={type:"removed"},ws={type:"childadded",child:null},Jl={type:"childremoved",child:null},$l=!0,jl=!0,Kn=class i extends ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=Bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new C,e=new ke,n=new Be,s=new C(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new Kt}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=$l,this.matrixWorldAutoUpdate=jl,this.matrixWorldNeedsUpdate=!1,this.layers=new Bs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.multiply(bs),this}rotateOnWorldAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.premultiply(bs),this}rotateX(t){return this.rotateOnAxis(uu,t)}rotateY(t){return this.rotateOnAxis(du,t)}rotateZ(t){return this.rotateOnAxis(fu,t)}translateOnAxis(t,e){return hu.copy(t).applyQuaternion(this.quaternion),this.position.add(hu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(uu,t)}translateY(t){return this.translateOnAxis(du,t)}translateZ(t){return this.translateOnAxis(fu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?co.copy(t):co.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(ar,co,this.up):di.lookAt(co,ar,this.up),this.quaternion.setFromRotationMatrix(di),s&&(di.extractRotation(s.matrixWorld),bs.setFromRotationMatrix(di),this.quaternion.premultiply(bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Gt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(pu),ws.child=t,this.dispatchEvent(ws),ws.child=null):Gt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Pp),Jl.child=t,this.dispatchEvent(Jl),Jl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),di.multiply(t.parent.matrixWorld)),t.applyMatrix4(di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(pu),ws.child=t,this.dispatchEvent(ws),ws.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,t,Rp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,Cp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),p=o(t.shapes),f=o(t.skeletons),u=o(t.animations),v=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),v.length>0&&(n.nodes=v)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$l}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$l=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),jl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),jl=t}};Kn.DEFAULT_UP=new C(0,1,0);var ge=class extends Kn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ip={type:"move"},zs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let M of t.hand.values()){let m=e.getJointPose(M,n),g=this._getHandJoint(c,M);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],f=h.position.distanceTo(p.position),u=.02,v=.005;c.inputState.pinching&&f>u+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ip)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ge;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},bd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xn={h:0,s:0,l:0},Yi={h:0,s:0,l:0};function Ql(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var fe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ue.workingColorSpace){if(t=Mp(t,1),e=ae(e,0,1),n=ae(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ql(o,r,t+1/3),this.g=Ql(o,r,t),this.b=Ql(o,r,t-1/3)}return ue.colorSpaceToWorking(this,s),this}setStyle(t,e=Sn){function n(r){r!==void 0&&parseFloat(r)<1&&Xt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Xt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Xt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Sn){let n=bd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Xt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vi(t.r),this.g=vi(t.g),this.b=vi(t.b),this}copyLinearToSRGB(t){return this.r=Ds(t.r),this.g=Ds(t.g),this.b=Ds(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Sn){return ue.workingToColorSpace(rn.copy(this),t),Math.round(ae(rn.r*255,0,255))*65536+Math.round(ae(rn.g*255,0,255))*256+Math.round(ae(rn.b*255,0,255))}getHexString(t=Sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(rn.copy(this),e);let n=rn.r,s=rn.g,r=rn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let p=o-a;switch(c=h<=.5?p/(o+a):p/(2-o-a),o){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(rn.copy(this),e),t.r=rn.r,t.g=rn.g,t.b=rn.b,t}getStyle(t=Sn){ue.workingToColorSpace(rn.copy(this),t);let e=rn.r,n=rn.g,s=rn.b;return t!==Sn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Xn),this.setHSL(Xn.h+t,Xn.s+e,Xn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Xn),t.getHSL(Yi),Xn.s===0&&(Xn.h=Yi.h),Yi.s===0&&(Yi.h=Xn.h);let n=Xl(Xn.h,Yi.h,e),s=Xl(Xn.s,Yi.s,e),r=Xl(Xn.l,Yi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new fe;fe.NAMES=bd;var Ai=class extends Kn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ke,this.environmentIntensity=1,this.environmentRotation=new ke,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},qn=new C,fi=new C,tc=new C,pi=new C,Es=new C,Ts=new C,mu=new C,ec=new C,nc=new C,ic=new C,sc=new me,rc=new me,oc=new me,yr=class i{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),qn.subVectors(t,e),s.cross(qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){qn.subVectors(s,e),fi.subVectors(n,e),tc.subVectors(t,e);let o=qn.dot(qn),a=qn.dot(fi),l=qn.dot(tc),c=fi.dot(fi),h=fi.dot(tc),p=o*c-a*a;if(p===0)return r.set(0,0,0),null;let f=1/p,u=(c*l-a*h)*f,v=(o*h-a*l)*f;return r.set(1-u-v,v,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,pi.x),l.addScaledVector(o,pi.y),l.addScaledVector(a,pi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return sc.setScalar(0),rc.setScalar(0),oc.setScalar(0),sc.fromBufferAttribute(t,e),rc.fromBufferAttribute(t,n),oc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(sc,r.x),o.addScaledVector(rc,r.y),o.addScaledVector(oc,r.z),o}static isFrontFacing(t,e,n,s){return qn.subVectors(n,e),fi.subVectors(t,e),qn.cross(fi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qn.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),qn.cross(fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Es.subVectors(s,n),Ts.subVectors(r,n),ec.subVectors(t,n);let l=Es.dot(ec),c=Ts.dot(ec);if(l<=0&&c<=0)return e.copy(n);nc.subVectors(t,s);let h=Es.dot(nc),p=Ts.dot(nc);if(h>=0&&p<=h)return e.copy(s);let f=l*p-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Es,o);ic.subVectors(t,r);let u=Es.dot(ic),v=Ts.dot(ic);if(v>=0&&u<=v)return e.copy(r);let M=u*c-l*v;if(M<=0&&c>=0&&v<=0)return a=c/(c-v),e.copy(n).addScaledVector(Ts,a);let m=h*v-u*p;if(m<=0&&p-h>=0&&u-v>=0)return mu.subVectors(r,s),a=(p-h)/(p-h+(u-v)),e.copy(s).addScaledVector(mu,a);let g=1/(m+M+f);return o=M*g,a=f*g,e.copy(n).addScaledVector(Es,o).addScaledVector(Ts,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ri=class{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Yn):Yn.fromBufferAttribute(r,o),Yn.applyMatrix4(t.matrixWorld),this.expandByPoint(Yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ho.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ho.copy(n.boundingBox)),ho.applyMatrix4(t.matrixWorld),this.union(ho)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Yn),Yn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(lr),uo.subVectors(this.max,lr),As.subVectors(t.a,lr),Rs.subVectors(t.b,lr),Cs.subVectors(t.c,lr),!ac(Np,As,Rs,Cs,uo)))return!1;wi.subVectors(Rs,As),Ei.subVectors(Cs,Rs),Ki.subVectors(As,Cs);let e=[0,-wi.z,wi.y,0,-Ei.z,Ei.y,0,-Ki.z,Ki.y,wi.z,0,-wi.x,Ei.z,0,-Ei.x,Ki.z,0,-Ki.x,-wi.y,wi.x,0,-Ei.y,Ei.x,0,-Ki.y,Ki.x,0];return ac(e,As,Rs,Cs,uo)?(fo.crossVectors(wi,Ei),e=[fo.x,fo.y,fo.z],ac(e,As,Rs,Cs,uo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},mi=[new C,new C,new C,new C,new C,new C,new C,new C],Yn=new C,ho=new Ri,As=new C,Rs=new C,Cs=new C,wi=new C,Ei=new C,Ki=new C,lr=new C,uo=new C,fo=new C,Zi=new C,Np=[1,0,0,0,1,0,0,0,1];function ac(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Zi.fromArray(i,r);let a=s.x*Math.abs(Zi.x)+s.y*Math.abs(Zi.y)+s.z*Math.abs(Zi.z),l=t.dot(Zi),c=e.dot(Zi),h=n.dot(Zi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Fe=new C,po=new pt,Lp=0,Oe=class extends ii{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Qc,this.updateRanges=[],this.gpuType=Rn,this.version=0,this._normalizationScale=t!==void 0?cl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)po.fromBufferAttribute(this,e),po.applyMatrix3(t),this.setXY(e,po.x,po.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Md(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Sd(t,this.array)}};var ts=class extends Oe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var es=class extends Oe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Rt=class extends Oe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Dp=new Ri,cr=new C,lc=new C,ns=class{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Dp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;cr.subVectors(t,this.center);let e=cr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(cr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(lc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(cr.copy(t.center).add(lc)),this.expandByPoint(cr.copy(t.center).sub(lc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Up=0,Ln=new re,cc=new Kn,Ps=new C,Mn=new Ri,hr=new Ri,jn=new C,mo=new C,go=new C,ne=class i extends ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=Bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(xp(t)?es:ts)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ln.makeRotationFromQuaternion(t),this.applyMatrix4(Ln),this}rotateX(t){return Ln.makeRotationX(t),this.applyMatrix4(Ln),this}rotateY(t){return Ln.makeRotationY(t),this.applyMatrix4(Ln),this}rotateZ(t){return Ln.makeRotationZ(t),this.applyMatrix4(Ln),this}translate(t,e,n){return Ln.makeTranslation(t,e,n),this.applyMatrix4(Ln),this}scale(t,e,n){return Ln.makeScale(t,e,n),this.applyMatrix4(Ln),this}lookAt(t){return cc.lookAt(t),cc.updateMatrix(),this.applyMatrix4(cc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Rt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Mn.setFromBufferAttribute(r),this.morphTargetsRelative?(mo.addVectors(this.boundingBox.min,Mn.min),go.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(mo),this.boundingBox.expandByPoint(go)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ns);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){let n=this.boundingSphere.center;if(Mn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];hr.setFromBufferAttribute(a),this.morphTargetsRelative?(mo.addVectors(Mn.min,hr.min),go.addVectors(Mn.max,hr.max),Mn.expandByPoint(mo),Mn.expandByPoint(go)):(Mn.expandByPoint(hr.min),Mn.expandByPoint(hr.max))}Mn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)jn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(jn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)jn.fromBufferAttribute(a,c),l&&(Ps.fromBufferAttribute(t,c),jn.add(Ps)),s=Math.max(s,n.distanceToSquared(jn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Oe(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new C,l[R]=new C;let h=new C,p=new C,f=new C,u=new pt,v=new pt,M=new pt,m=new C,g=new C;function y(R,A,P){c[R]=c[A]=c[P]=1,h.fromBufferAttribute(n,R),p.fromBufferAttribute(n,A),f.fromBufferAttribute(n,P),u.fromBufferAttribute(r,R),v.fromBufferAttribute(r,A),M.fromBufferAttribute(r,P),p.sub(h),f.sub(h),v.sub(u),M.sub(u);let L=1/(v.x*M.y-M.x*v.y);isFinite(L)&&(m.copy(p).multiplyScalar(M.y).addScaledVector(f,-v.y).multiplyScalar(L),g.copy(f).multiplyScalar(v.x).addScaledVector(p,-M.x).multiplyScalar(L),a[R].add(m),a[A].add(m),a[P].add(m),l[R].add(g),l[A].add(g),l[P].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let R=0,A=w.length;R<A;++R){let P=w[R],L=P.start,N=P.count;for(let D=L,O=Math.min(t.count,L+N);D<O;D+=3)y(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let _=new C,S=new C,x=new C,d=new C;function b(R){x.fromBufferAttribute(s,R),d.copy(x);let A=a[R];_.copy(A),_.sub(x.multiplyScalar(x.dot(A))).normalize(),_.lengthSq()===0&&(Math.abs(d.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(d,_).normalize()),S.crossVectors(d,A);let L=S.dot(l[R])<0?-1:1;o.setXYZW(R,_.x,_.y,_.z,L)}for(let R=0,A=n.count;R<A;++R)c[R]&&b(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Oe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);let s=new C,r=new C,o=new C,a=new C,l=new C,c=new C,h=new C,p=new C;if(t)for(let f=0,u=t.count;f<u;f+=3){let v=t.getX(f+0),M=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,M),o.fromBufferAttribute(e,m),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),a.fromBufferAttribute(n,v),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)jn.fromBufferAttribute(t,e),jn.normalize(),t.setXYZ(e,jn.x,jn.y,jn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,p=a.normalized,f=new c.constructor(l.length*h),u=0,v=0;for(let M=0,m=l.length;M<m;M++){a.isInterleavedBufferAttribute?u=l[M]*a.data.stride+a.offset:u=l[M]*h;for(let g=0;g<h;g++)f[v++]=c[u++]}return new Oe(f,h,p)}if(this.index===null)return Xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,p=c.length;h<p;h++){let f=c[h],u=t(f,n);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,f=c.length;p<f;p++){let u=c[p];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],p=r[c];for(let f=0,u=p.length;f<u;f++)h.push(p[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let p=o[c];this.addGroup(p.start,p.count,p.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Qc,this.updateRanges=[],this.version=0,this.uuid=Bi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=gu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=gu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function gu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Bi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var un=new C,is=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?cl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyMatrix4(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyNormalMatrix(t),this.setXYZ(e,un.x,un.y,un.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.transformDirection(t),this.setXYZ(e,un.x,un.y,un.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){xr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Oe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){xr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Md(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Sd(t,this.data.array)}},hc=new C,Fp=new C,Op=new Kt,bn=class{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=hc.subVectors(n,e).cross(Fp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(hc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Op.getNormalMatrix(t),s=this.coplanarPoint(hc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Bp=0,Ci=class extends ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=Bi(),this.name="",this.type="Material",this.blending=Ys,this.side=Ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pc,this.blendDst=Ic,this.blendEquation=ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new fe(0,0,0),this.blendAlpha=0,this.depthFunc=Us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ud,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zo,this.stencilZFail=zo,this.stencilZPass=zo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Xt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Xt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new fe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new bn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new pt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var gi=new C,uc=new C,vo=new C,xo=new C,Hs=class{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=gi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gi.copy(this.origin).addScaledVector(this.direction,e),gi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){uc.copy(t).add(e).multiplyScalar(.5),vo.copy(e).sub(t).normalize(),xo.copy(this.origin).sub(uc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(vo),a=xo.dot(this.direction),l=-xo.dot(vo),c=xo.lengthSq(),h=Math.abs(1-o*o),p,f,u,v;if(h>0)if(p=o*l-a,f=o*a-l,v=r*h,p>=0)if(f>=-v)if(f<=v){let M=1/h;p*=M,f*=M,u=p*(p+o*f+2*a)+f*(o*p+f+2*l)+c}else f=r,p=Math.max(0,-(o*f+a)),u=-p*p+f*(f+2*l)+c;else f=-r,p=Math.max(0,-(o*f+a)),u=-p*p+f*(f+2*l)+c;else f<=-v?(p=Math.max(0,-(-o*r+a)),f=p>0?-r:Math.min(Math.max(-r,-l),r),u=-p*p+f*(f+2*l)+c):f<=v?(p=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(p=Math.max(0,-(o*r+a)),f=p>0?r:Math.min(Math.max(-r,-l),r),u=-p*p+f*(f+2*l)+c);else f=o>0?-r:r,p=Math.max(0,-(o*f+a)),u=-p*p+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(uc).addScaledVector(vo,f),u}intersectSphere(t,e){if(t.radius<0)return null;gi.subVectors(t.center,this.origin);let n=gi.dot(this.direction),s=gi.dot(gi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),p>=0?(a=(t.min.z-f.z)*p,l=(t.max.z-f.z)*p):(a=(t.max.z-f.z)*p,l=(t.min.z-f.z)*p),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,gi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,p=t.x-o.x,f=t.y-o.y,u=t.z-o.z,v=e.x-o.x,M=e.y-o.y,m=e.z-o.z,g=n.x-o.x,y=n.y-o.y,w=n.z-o.z,_=Math.abs(l),S=Math.abs(c),x=Math.abs(h),d,b,R,A,P,L,N,D,O,k,U,V;if(_>=S&&_>=x?(R=l,L=p,O=v,V=g,l>=0?(d=c,b=h,A=f,P=u,N=M,D=m,k=y,U=w):(d=h,b=c,A=u,P=f,N=m,D=M,k=w,U=y)):S>=x?(R=c,L=f,O=M,V=y,c>=0?(d=h,b=l,A=u,P=p,N=m,D=v,k=w,U=g):(d=l,b=h,A=p,P=u,N=v,D=m,k=g,U=w)):(R=h,L=u,O=m,V=w,h>=0?(d=l,b=c,A=p,P=f,N=v,D=M,k=g,U=y):(d=c,b=l,A=f,P=p,N=M,D=v,k=y,U=g)),R===0)return null;let H=d/R,G=b/R,it=1/R,ot=A-H*L,gt=P-G*L,Y=N-H*O,st=D-G*O,J=k-H*V,K=U-G*V,$=J*st-K*Y,dt=ot*K-gt*J,Et=Y*gt-st*ot;if(s){if($<0||dt<0||Et<0)return null}else if(($<0||dt<0||Et<0)&&($>0||dt>0||Et>0))return null;let ht=$+dt+Et;if(ht===0)return null;let It=it*($*L+dt*O+Et*V);return(ht>0?It<0:It>0)?null:this.at(It/ht,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ta=class extends Ci{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ke,this.combine=Nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},vu=new re,Ji=new Hs,_o=new ns,xu=new C,yo=new C,Mo=new C,So=new C,_u=new C,yu=new C,Mu=new C,bo=new pt,wo=new pt,Eo=new pt,dc=new me,To=new me,Su=new C,Ao=new C,qt=class extends Kn{constructor(t=new ne,e=new ta){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){To.setScalar(0);for(let c=0,h=o.length;c<h;c++){let p=l[c];p!==0&&(dc.fromBufferAttribute(o[c],e),a?To.addScaledVector(dc,p):To.addScaledVector(dc.sub(n),p))}n.add(To)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_o.copy(n.boundingSphere),_o.applyMatrix4(r),Ji.copy(t.ray).recast(t.near),!(_o.containsPoint(Ji.origin)===!1&&(Ji.intersectSphere(_o,xu)===null||Ji.origin.distanceToSquared(xu)>(t.far-t.near)**2))&&(vu.copy(r).invert(),Ji.copy(t.ray).applyMatrix4(vu),!(n.boundingBox!==null&&Ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ji)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,f=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,M=f.length;v<M;v++){let m=f[v],g=o[m.materialIndex],y=Math.max(m.start,u.start),w=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let _=y,S=w;_<S;_+=3){let x=a.getX(_),d=a.getX(_+1),b=a.getX(_+2);s=Ro(this,g,t,n,c,h,p,x,d,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let v=Math.max(0,u.start),M=Math.min(a.count,u.start+u.count);for(let m=v,g=M;m<g;m+=3){let y=a.getX(m),w=a.getX(m+1),_=a.getX(m+2);s=Ro(this,o,t,n,c,h,p,y,w,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,M=f.length;v<M;v++){let m=f[v],g=o[m.materialIndex],y=Math.max(m.start,u.start),w=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let _=y,S=w;_<S;_+=3){let x=_,d=_+1,b=_+2;s=Ro(this,g,t,n,c,h,p,x,d,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let v=Math.max(0,u.start),M=Math.min(l.count,u.start+u.count);for(let m=v,g=M;m<g;m+=3){let y=m,w=m+1,_=m+2;s=Ro(this,o,t,n,c,h,p,y,w,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function zp(i,t,e,n,s,r,o,a){let l;if(t.side===je?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ui,a),l===null)return null;Ao.copy(a),Ao.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ao);return c<e.near||c>e.far?null:{distance:c,point:Ao.clone(),object:i}}function Ro(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,yo),i.getVertexAttribute("position",l,Mo),i.getVertexAttribute("position",c,So);let h=zp(i,t,e,n,yo,Mo,So,Su);if(h){let p=new C;yr.getBarycoord(Su,yo,Mo,So,p),s&&(i.getVertexAttribute("uv",a,bo),i.getVertexAttribute("uv",l,wo),i.getVertexAttribute("uv",c,Eo),h.uv=new pt().addScaledVector(bo,p.x).addScaledVector(wo,p.y).addScaledVector(Eo,p.z)),r&&(i.getVertexAttribute("uv1",a,bo),i.getVertexAttribute("uv1",l,wo),i.getVertexAttribute("uv1",c,Eo),h.uv1=new pt().addScaledVector(bo,p.x).addScaledVector(wo,p.y).addScaledVector(Eo,p.z)),o&&(i.getVertexAttribute("normal",a,_u),i.getVertexAttribute("normal",l,yu),i.getVertexAttribute("normal",c,Mu),h.normal=new C().addScaledVector(_u,p.x).addScaledVector(yu,p.y).addScaledVector(Mu,p.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new C,materialIndex:0};yr.getNormal(yo,Mo,So,f.normal),h.face=f,h.barycoord=p}return h}var Pi=class extends gn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Re,h=Re,p,f){super(null,o,a,l,c,h,s,r,p,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var De=class extends Oe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var $i=new ns,Hp=new pt(.5,.5),Co=new C,ss=class{constructor(t=new bn,e=new bn,n=new bn,s=new bn,r=new bn,o=new bn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Dn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],p=r[5],f=r[6],u=r[7],v=r[8],M=r[9],m=r[10],g=r[11],y=r[12],w=r[13],_=r[14],S=r[15];if(s[0].setComponents(c-o,u-h,g-v,S-y).normalize(),s[1].setComponents(c+o,u+h,g+v,S+y).normalize(),s[2].setComponents(c+a,u+p,g+M,S+w).normalize(),s[3].setComponents(c-a,u-p,g-M,S-w).normalize(),n)s[4].setComponents(l,f,m,_).normalize(),s[5].setComponents(c-l,u-f,g-m,S-_).normalize();else if(s[4].setComponents(c-l,u-f,g-m,S-_).normalize(),e===Dn)s[5].setComponents(c+l,u+f,g+m,S+_).normalize();else if(e===gr)s[5].setComponents(l,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$i.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$i.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($i)}intersectsSprite(t){$i.center.set(0,0,0);let e=Hp.distanceTo(t.center);return $i.radius=.7071067811865476+e,$i.applyMatrix4(t.matrixWorld),this.intersectsSphere($i)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Co.x=s.normal.x>0?t.max.x:t.min.x,Co.y=s.normal.y>0?t.max.y:t.min.y,Co.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Co)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bu=new re,ea=class i{constructor(){this.coordinateSystem=Dn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];bu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ss),n[s].setFromProjectionMatrix(bu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ss),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var na=class extends Ci{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},wu=new re,yc=new Hs,Po=new ns,Io=new C,rs=class extends Kn{constructor(t=new ne,e=new na){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Po.copy(n.boundingSphere),Po.applyMatrix4(s),Po.radius+=r,t.ray.intersectsSphere(Po)===!1)return;wu.copy(s).invert(),yc.copy(t.ray).applyMatrix4(wu);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,p=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let v=f,M=u;v<M;v++){let m=c.getX(v);Io.fromBufferAttribute(p,m),Eu(Io,m,l,s,t,e,this)}}else{let f=Math.max(0,o.start),u=Math.min(p.count,o.start+o.count);for(let v=f,M=u;v<M;v++)Io.fromBufferAttribute(p,v),Eu(Io,v,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Eu(i,t,e,n,s,r,o){let a=yc.distanceSqToPoint(i);if(a<e){let l=new C;yc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Sr=class extends gn{constructor(t=[],e=xi,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var wn=class extends gn{constructor(t,e,n=fn,s,r,o,a=Re,l=Re,c,h=ni,p=1){if(h!==ni&&h!==si)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:p};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Os(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},br=class extends wn{constructor(t,e=fn,n=xi,s,r,o=Re,a=Re,l,c=ni){let h={width:t,height:t,depth:1},p=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},wr=class extends gn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Un=class i extends ne{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],p=[],f=0,u=0;v("z","y","x",-1,-1,n,e,t,o,r,0),v("z","y","x",1,-1,n,e,-t,o,r,1),v("x","z","y",1,1,t,n,e,s,o,2),v("x","z","y",1,-1,t,n,-e,s,o,3),v("x","y","z",1,-1,t,e,n,s,r,4),v("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Rt(c,3)),this.setAttribute("normal",new Rt(h,3)),this.setAttribute("uv",new Rt(p,2));function v(M,m,g,y,w,_,S,x,d,b,R){let A=_/d,P=S/b,L=_/2,N=S/2,D=x/2,O=d+1,k=b+1,U=0,V=0,H=new C;for(let G=0;G<k;G++){let it=G*P-N;for(let ot=0;ot<O;ot++){let gt=ot*A-L;H[M]=gt*y,H[m]=it*w,H[g]=D,c.push(H.x,H.y,H.z),H[M]=0,H[m]=0,H[g]=x>0?1:-1,h.push(H.x,H.y,H.z),p.push(ot/d),p.push(1-G/b),U+=1}}for(let G=0;G<b;G++)for(let it=0;it<d;it++){let ot=f+it+O*G,gt=f+it+O*(G+1),Y=f+(it+1)+O*(G+1),st=f+(it+1)+O*G;l.push(ot,gt,st),l.push(gt,Y,st),V+=6}a.addGroup(u,V,R),u+=V,f+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Er=class i extends ne{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new C,h=new pt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let p=0,f=3;p<=e;p++,f+=3){let u=n+p/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let p=1;p<=e;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new Rt(o,3)),this.setAttribute("normal",new Rt(a,3)),this.setAttribute("uv",new Rt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},os=class i extends ne{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],p=[],f=[],u=[],v=0,M=[],m=n/2,g=0;y(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Rt(p,3)),this.setAttribute("normal",new Rt(f,3)),this.setAttribute("uv",new Rt(u,2));function y(){let _=new C,S=new C,x=0,d=(e-t)/n;for(let b=0;b<=r;b++){let R=[],A=b/r,P=A*(e-t)+t;for(let L=0;L<=s;L++){let N=L/s,D=N*l+a,O=Math.sin(D),k=Math.cos(D);S.x=P*O,S.y=-A*n+m,S.z=P*k,p.push(S.x,S.y,S.z),_.set(O,d,k).normalize(),f.push(_.x,_.y,_.z),u.push(N,1-A),R.push(v++)}M.push(R)}for(let b=0;b<s;b++)for(let R=0;R<r;R++){let A=M[R][b],P=M[R+1][b],L=M[R+1][b+1],N=M[R][b+1];(t>0||R!==0)&&(h.push(A,P,N),x+=3),(e>0||R!==r-1)&&(h.push(P,L,N),x+=3)}c.addGroup(g,x,0),g+=x}function w(_){let S=v,x=new pt,d=new C,b=0,R=_===!0?t:e,A=_===!0?1:-1;for(let L=1;L<=s;L++)p.push(0,m*A,0),f.push(0,A,0),u.push(.5,.5),v++;let P=v;for(let L=0;L<=s;L++){let D=L/s*l+a,O=Math.cos(D),k=Math.sin(D);d.x=R*k,d.y=m*A,d.z=R*O,p.push(d.x,d.y,d.z),f.push(0,A,0),x.x=O*.5+.5,x.y=k*.5*A+.5,u.push(x.x,x.y),v++}for(let L=0;L<s;L++){let N=S+L,D=P+L;_===!0?h.push(D,D+1,N):h.push(D+1,D,N),b+=3}c.addGroup(g,b,_===!0?1:2),g+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ia=class i extends ne{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Rt(r,3)),this.setAttribute("normal",new Rt(r.slice(),3)),this.setAttribute("uv",new Rt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let w=new C,_=new C,S=new C;for(let x=0;x<e.length;x+=3)u(e[x+0],w),u(e[x+1],_),u(e[x+2],S),l(w,_,S,y)}function l(y,w,_,S){let x=S+1,d=[];for(let b=0;b<=x;b++){d[b]=[];let R=y.clone().lerp(_,b/x),A=w.clone().lerp(_,b/x),P=x-b;for(let L=0;L<=P;L++)L===0&&b===x?d[b][L]=R:d[b][L]=R.clone().lerp(A,L/P)}for(let b=0;b<x;b++)for(let R=0;R<2*(x-b)-1;R++){let A=Math.floor(R/2);R%2===0?(f(d[b][A+1]),f(d[b+1][A]),f(d[b][A])):(f(d[b][A+1]),f(d[b+1][A+1]),f(d[b+1][A]))}}function c(y){let w=new C;for(let _=0;_<r.length;_+=3)w.x=r[_+0],w.y=r[_+1],w.z=r[_+2],w.normalize().multiplyScalar(y),r[_+0]=w.x,r[_+1]=w.y,r[_+2]=w.z}function h(){let y=new C;for(let w=0;w<r.length;w+=3){y.x=r[w+0],y.y=r[w+1],y.z=r[w+2];let _=m(y)/2/Math.PI+.5,S=g(y)/Math.PI+.5;o.push(_,1-S)}v(),p()}function p(){for(let y=0;y<o.length;y+=6){let w=o[y+0],_=o[y+2],S=o[y+4],x=Math.max(w,_,S),d=Math.min(w,_,S);x>.9&&d<.1&&(w<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),S<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function u(y,w){let _=y*3;w.x=t[_+0],w.y=t[_+1],w.z=t[_+2]}function v(){let y=new C,w=new C,_=new C,S=new C,x=new pt,d=new pt,b=new pt;for(let R=0,A=0;R<r.length;R+=9,A+=6){y.set(r[R+0],r[R+1],r[R+2]),w.set(r[R+3],r[R+4],r[R+5]),_.set(r[R+6],r[R+7],r[R+8]),x.set(o[A+0],o[A+1]),d.set(o[A+2],o[A+3]),b.set(o[A+4],o[A+5]),S.copy(y).add(w).add(_).divideScalar(3);let P=m(S);M(x,A+0,y,P),M(d,A+2,w,P),M(b,A+4,_,P)}}function M(y,w,_,S){S<0&&y.x===1&&(o[w]=y.x-1),_.x===0&&_.z===0&&(o[w]=S/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var En=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,u=(o-h)/f;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new pt:new C);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new C,s=[],r=[],o=[],a=new C,l=new re;for(let u=0;u<=t;u++){let v=u/t;s[u]=this.getTangentAt(v,new C)}r[0]=new C,o[0]=new C;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),p=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),p<=c&&(c=p,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let v=Math.acos(ae(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,v))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(ae(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let v=1;v<=t;v++)r[v].applyMatrix4(l.makeRotationAxis(s[v],u*v)),o[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ks=class extends En{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new pt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*p+this.aX,c=f*p+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},sa=class extends ks{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function eh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,p){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+p)+(l-a)/p;f*=h,u*=h,s(o,a,f,u)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Tu=new C,Au=new C,fc=new eh,pc=new eh,mc=new eh,$e=class extends En{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new C){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Au.subVectors(s[0],s[1]).add(s[0]),c=Au);let p=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Tu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Tu),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,v=Math.pow(c.distanceToSquared(p),u),M=Math.pow(p.distanceToSquared(f),u),m=Math.pow(f.distanceToSquared(h),u);M<1e-4&&(M=1),v<1e-4&&(v=M),m<1e-4&&(m=M),fc.initNonuniformCatmullRom(c.x,p.x,f.x,h.x,v,M,m),pc.initNonuniformCatmullRom(c.y,p.y,f.y,h.y,v,M,m),mc.initNonuniformCatmullRom(c.z,p.z,f.z,h.z,v,M,m)}else this.curveType==="catmullrom"&&(fc.initCatmullRom(c.x,p.x,f.x,h.x,this.tension),pc.initCatmullRom(c.y,p.y,f.y,h.y,this.tension),mc.initCatmullRom(c.z,p.z,f.z,h.z,this.tension));return n.set(fc.calc(l),pc.calc(l),mc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new C().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ru(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function kp(i,t){let e=1-i;return e*e*t}function Vp(i,t){return 2*(1-i)*i*t}function Gp(i,t){return i*i*t}function dr(i,t,e,n){return kp(i,t)+Vp(i,e)+Gp(i,n)}function Wp(i,t){let e=1-i;return e*e*e*t}function Xp(i,t){let e=1-i;return 3*e*e*i*t}function qp(i,t){return 3*(1-i)*i*i*t}function Yp(i,t){return i*i*i*t}function fr(i,t,e,n,s){return Wp(i,t)+Xp(i,e)+qp(i,n)+Yp(i,s)}var Tr=class extends En{constructor(t=new pt,e=new pt,n=new pt,s=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new pt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(fr(t,s.x,r.x,o.x,a.x),fr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ra=class extends En{constructor(t=new C,e=new C,n=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new C){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(fr(t,s.x,r.x,o.x,a.x),fr(t,s.y,r.y,o.y,a.y),fr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ar=class extends En{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oa=class extends En{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Rr=class extends En{constructor(t=new pt,e=new pt,n=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new pt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(dr(t,s.x,r.x,o.x),dr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},as=class extends En{constructor(t=new C,e=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new C){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(dr(t,s.x,r.x,o.x),dr(t,s.y,r.y,o.y),dr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Cr=class extends En{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],p=s[o>s.length-3?s.length-1:o+2];return n.set(Ru(a,l.x,c.x,h.x,p.x),Ru(a,l.y,c.y,h.y,p.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new pt().fromArray(s))}return this}},aa=Object.freeze({__proto__:null,ArcCurve:sa,CatmullRomCurve3:$e,CubicBezierCurve:Tr,CubicBezierCurve3:ra,EllipseCurve:ks,LineCurve:Ar,LineCurve3:oa,QuadraticBezierCurve:Rr,QuadraticBezierCurve3:as,SplineCurve:Cr}),la=class extends En{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new aa[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new aa[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Pr=class extends la{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ar(this.currentPoint.clone(),new pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Rr(this.currentPoint.clone(),new pt(t,e),new pt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Tr(this.currentPoint.clone(),new pt(t,e),new pt(n,s),new pt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Cr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new ks(t,e,n,s,r,o,a,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Vs=class extends Pr{constructor(t){super(t),this.uuid=Bi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Pr().fromJSON(s))}return this}};function Kp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=wd(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Qp(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,p=l;for(let f=e;f<s;f+=e){let u=i[f],v=i[f+1];u<a&&(a=u),v<l&&(l=v),u>h&&(h=u),v>p&&(p=v)}c=Math.max(h-a,p-l),c=c!==0?32767/c:0}return Ir(r,o,e,a,l,c,0),o}function wd(i,t,e,n,s){let r;if(s===h0(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Cu(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Cu(o/n|0,i[o],i[o+1],r);return r&&Gs(r,r.next)&&(Lr(r),r=r.next),r}function ls(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Gs(e,e.next)||Ie(e.prev,e,e.next)===0)){if(Lr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ir(i,t,e,n,s,r,o){if(!i)return;!o&&r&&s0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Jp(i,n,s,r):Zp(i)){t.push(l.i,i.i,c.i),Lr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=$p(ls(i),t),Ir(i,t,e,n,s,r,2)):o===2&&jp(i,t,e,n,s,r):Ir(ls(i),t,e,n,s,r,1);break}}}function Zp(i){let t=i.prev,e=i,n=i.next;if(Ie(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),p=Math.min(a,l,c),f=Math.max(s,r,o),u=Math.max(a,l,c),v=n.next;for(;v!==t;){if(v.x>=h&&v.x<=f&&v.y>=p&&v.y<=u&&ur(s,a,r,l,o,c,v.x,v.y)&&Ie(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function Jp(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ie(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,p=r.y,f=o.y,u=Math.min(a,l,c),v=Math.min(h,p,f),M=Math.max(a,l,c),m=Math.max(h,p,f),g=Mc(u,v,t,e,n),y=Mc(M,m,t,e,n),w=i.prevZ,_=i.nextZ;for(;w&&w.z>=g&&_&&_.z<=y;){if(w.x>=u&&w.x<=M&&w.y>=v&&w.y<=m&&w!==s&&w!==o&&ur(a,h,l,p,c,f,w.x,w.y)&&Ie(w.prev,w,w.next)>=0||(w=w.prevZ,_.x>=u&&_.x<=M&&_.y>=v&&_.y<=m&&_!==s&&_!==o&&ur(a,h,l,p,c,f,_.x,_.y)&&Ie(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;w&&w.z>=g;){if(w.x>=u&&w.x<=M&&w.y>=v&&w.y<=m&&w!==s&&w!==o&&ur(a,h,l,p,c,f,w.x,w.y)&&Ie(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;_&&_.z<=y;){if(_.x>=u&&_.x<=M&&_.y>=v&&_.y<=m&&_!==s&&_!==o&&ur(a,h,l,p,c,f,_.x,_.y)&&Ie(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function $p(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Gs(n,s)&&Td(n,e,e.next,s)&&Nr(n,s)&&Nr(s,n)&&(t.push(n.i,e.i,s.i),Lr(e),Lr(e.next),e=i=s),e=e.next}while(e!==i);return ls(e)}function jp(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&a0(o,a)){let l=Ad(o,a);o=ls(o,o.next),l=ls(l,l.next),Ir(o,t,e,n,s,r,0),Ir(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Qp(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=wd(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(o0(c))}s.sort(t0);for(let r=0;r<s.length;r++)e=e0(s[r],e);return e}function t0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function e0(i,t){let e=n0(i,t);if(!e)return t;let n=Ad(e,i);return ls(n,n.next),ls(e,e.next)}function n0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Gs(i,e))return e;do{if(Gs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let p=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=n&&p>r&&(r=p,o=e.x<e.next.x?e:e.next,p===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Ed(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let p=Math.abs(s-e.y)/(n-e.x);Nr(e,i)&&(p<h||p===h&&(e.x>o.x||e.x===o.x&&i0(o,e)))&&(o=e,h=p)}e=e.next}while(e!==a);return o}function i0(i,t){return Ie(i.prev,i,t.prev)<0&&Ie(t.next,i,i.next)<0}function s0(i,t,e,n){let s=i;do s.z===0&&(s.z=Mc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,r0(s)}function r0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Mc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function o0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ed(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function ur(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Ed(i,t,e,n,s,r,o,a)}function a0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!l0(i,t)&&(Nr(i,t)&&Nr(t,i)&&c0(i,t)&&(Ie(i.prev,i,t.prev)||Ie(i,t.prev,t))||Gs(i,t)&&Ie(i.prev,i,i.next)>0&&Ie(t.prev,t,t.next)>0)}function Ie(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Gs(i,t){return i.x===t.x&&i.y===t.y}function Td(i,t,e,n){let s=Lo(Ie(i,t,e)),r=Lo(Ie(i,t,n)),o=Lo(Ie(e,n,i)),a=Lo(Ie(e,n,t));return!!(s!==r&&o!==a||s===0&&No(i,e,t)||r===0&&No(i,n,t)||o===0&&No(e,i,n)||a===0&&No(e,t,n))}function No(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Lo(i){return i>0?1:i<0?-1:0}function l0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Td(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Nr(i,t){return Ie(i.prev,i,i.next)<0?Ie(i,t,i.next)>=0&&Ie(i,i.prev,t)>=0:Ie(i,t,i.prev)<0||Ie(i,i.next,t)<0}function c0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Ad(i,t){let e=Sc(i.i,i.x,i.y),n=Sc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Cu(i,t,e,n){let s=Sc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Lr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Sc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function h0(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var bc=class{static triangulate(t,e,n=2){return Kp(t,e,n)}},ji=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Pu(t),Iu(n,t);let o=t.length;e.forEach(Pu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Iu(n,e[l]);let a=bc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Pu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Iu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Dr=class i extends ne{constructor(t=new Vs([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Rt(s,3)),this.setAttribute("uv",new Rt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,p=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,v=e.bevelSize!==void 0?e.bevelSize:u-.1,M=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:u0,w,_=!1,S,x,d,b;if(g){w=g.getSpacedPoints(h),_=!0,f=!1;let j=g.isCatmullRomCurve3?g.closed:!1;S=g.computeFrenetFrames(h,j),x=new C,d=new C,b=new C}f||(m=0,u=0,v=0,M=0);let R=a.extractPoints(c),A=R.shape,P=R.holes;!ji.isClockWise(A)&&(A=A.reverse());for(let j=0,ut=P.length;j<ut;j++){let rt=P[j];ji.isClockWise(rt)&&(P[j]=rt.reverse())}function N(j){let rt=10000000000000001e-36,yt=j[0];for(let ft=1;ft<=j.length;ft++){let Ut=ft%j.length,Lt=j[Ut],te=Lt.x-yt.x,Qt=Lt.y-yt.y,de=te*te+Qt*Qt,B=Math.max(Math.abs(Lt.x),Math.abs(Lt.y),Math.abs(yt.x),Math.abs(yt.y)),Ce=rt*B*B;if(de<=Ce){j.splice(Ut,1),ft--;continue}yt=Lt}}N(A),P.forEach(N);let D=P.length,O=A;for(let j=0;j<D;j++){let ut=P[j];A=A.concat(ut)}function k(j,ut,rt){return ut||Gt("ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(ut,rt)}let U=A.length;function V(j,ut,rt){let yt,ft,Ut,Lt=j.x-ut.x,te=j.y-ut.y,Qt=rt.x-j.x,de=rt.y-j.y,B=Lt*Lt+te*te,Ce=Lt*de-te*Qt;if(Math.abs(Ce)>Number.EPSILON){let le=Math.sqrt(B),Me=Math.sqrt(Qt*Qt+de*de),vt=ut.x-te/le,Ne=ut.y+Lt/le,Vt=rt.x-de/Me,Zt=rt.y+Qt/Me,I=((Vt-vt)*de-(Zt-Ne)*Qt)/(Lt*de-te*Qt);yt=vt+Lt*I-j.x,ft=Ne+te*I-j.y;let E=yt*yt+ft*ft;if(E<=2)return new pt(yt,ft);Ut=Math.sqrt(E/2)}else{let le=!1;Lt>Number.EPSILON?Qt>Number.EPSILON&&(le=!0):Lt<-Number.EPSILON?Qt<-Number.EPSILON&&(le=!0):Math.sign(te)===Math.sign(de)&&(le=!0),le?(yt=-te,ft=Lt,Ut=Math.sqrt(B)):(yt=Lt,ft=te,Ut=Math.sqrt(B/2))}return new pt(yt/Ut,ft/Ut)}let H=[];for(let j=0,ut=O.length,rt=ut-1,yt=j+1;j<ut;j++,rt++,yt++)rt===ut&&(rt=0),yt===ut&&(yt=0),H[j]=V(O[j],O[rt],O[yt]);let G=[],it,ot=H.concat();for(let j=0,ut=D;j<ut;j++){let rt=P[j];it=[];for(let yt=0,ft=rt.length,Ut=ft-1,Lt=yt+1;yt<ft;yt++,Ut++,Lt++)Ut===ft&&(Ut=0),Lt===ft&&(Lt=0),it[yt]=V(rt[yt],rt[Ut],rt[Lt]);G.push(it),ot=ot.concat(it)}let gt;if(m===0)gt=ji.triangulateShape(O,P);else{let j=[],ut=[];for(let rt=0;rt<m;rt++){let yt=rt/m,ft=u*Math.cos(yt*Math.PI/2),Ut=v*Math.sin(yt*Math.PI/2)+M;for(let Lt=0,te=O.length;Lt<te;Lt++){let Qt=k(O[Lt],H[Lt],Ut);dt(Qt.x,Qt.y,-ft),yt===0&&j.push(Qt)}for(let Lt=0,te=D;Lt<te;Lt++){let Qt=P[Lt];it=G[Lt];let de=[];for(let B=0,Ce=Qt.length;B<Ce;B++){let le=k(Qt[B],it[B],Ut);dt(le.x,le.y,-ft),yt===0&&de.push(le)}yt===0&&ut.push(de)}}gt=ji.triangulateShape(j,ut)}let Y=gt.length,st=v+M;for(let j=0;j<U;j++){let ut=f?k(A[j],ot[j],st):A[j];_?(d.copy(S.normals[0]).multiplyScalar(ut.x),x.copy(S.binormals[0]).multiplyScalar(ut.y),b.copy(w[0]).add(d).add(x),dt(b.x,b.y,b.z)):dt(ut.x,ut.y,0)}for(let j=1;j<=h;j++)for(let ut=0;ut<U;ut++){let rt=f?k(A[ut],ot[ut],st):A[ut];_?(d.copy(S.normals[j]).multiplyScalar(rt.x),x.copy(S.binormals[j]).multiplyScalar(rt.y),b.copy(w[j]).add(d).add(x),dt(b.x,b.y,b.z)):dt(rt.x,rt.y,p/h*j)}for(let j=m-1;j>=0;j--){let ut=j/m,rt=u*Math.cos(ut*Math.PI/2),yt=v*Math.sin(ut*Math.PI/2)+M;for(let ft=0,Ut=O.length;ft<Ut;ft++){let Lt=k(O[ft],H[ft],yt);dt(Lt.x,Lt.y,p+rt)}for(let ft=0,Ut=P.length;ft<Ut;ft++){let Lt=P[ft];it=G[ft];for(let te=0,Qt=Lt.length;te<Qt;te++){let de=k(Lt[te],it[te],yt);_?dt(de.x,de.y+w[h-1].y,w[h-1].x+rt):dt(de.x,de.y,p+rt)}}}J(),K();function J(){let j=s.length/3;if(f){let ut=0,rt=U*ut;for(let yt=0;yt<Y;yt++){let ft=gt[yt];Et(ft[2]+rt,ft[1]+rt,ft[0]+rt)}ut=h+m*2,rt=U*ut;for(let yt=0;yt<Y;yt++){let ft=gt[yt];Et(ft[0]+rt,ft[1]+rt,ft[2]+rt)}}else{for(let ut=0;ut<Y;ut++){let rt=gt[ut];Et(rt[2],rt[1],rt[0])}for(let ut=0;ut<Y;ut++){let rt=gt[ut];Et(rt[0]+U*h,rt[1]+U*h,rt[2]+U*h)}}n.addGroup(j,s.length/3-j,0)}function K(){let j=s.length/3,ut=0;$(O,ut),ut+=O.length;for(let rt=0,yt=P.length;rt<yt;rt++){let ft=P[rt];$(ft,ut),ut+=ft.length}n.addGroup(j,s.length/3-j,1)}function $(j,ut){let rt=j.length;for(;--rt>=0;){let yt=rt,ft=rt-1;ft<0&&(ft=j.length-1);for(let Ut=0,Lt=h+m*2;Ut<Lt;Ut++){let te=U*Ut,Qt=U*(Ut+1),de=ut+yt+te,B=ut+ft+te,Ce=ut+ft+Qt,le=ut+yt+Qt;ht(de,B,Ce,le)}}}function dt(j,ut,rt){l.push(j),l.push(ut),l.push(rt)}function Et(j,ut,rt){It(j),It(ut),It(rt);let yt=s.length/3,ft=y.generateTopUV(n,s,yt-3,yt-2,yt-1);jt(ft[0]),jt(ft[1]),jt(ft[2])}function ht(j,ut,rt,yt){It(j),It(ut),It(yt),It(ut),It(rt),It(yt);let ft=s.length/3,Ut=y.generateSideWallUV(n,s,ft-6,ft-3,ft-2,ft-1);jt(Ut[0]),jt(Ut[1]),jt(Ut[3]),jt(Ut[1]),jt(Ut[2]),jt(Ut[3])}function It(j){s.push(l[j*3+0]),s.push(l[j*3+1]),s.push(l[j*3+2])}function jt(j){r.push(j.x),r.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return d0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new aa[s.type]().fromJSON(s)),new i(n,t.options)}},u0={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new pt(r,o),new pt(a,l),new pt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],p=t[n*3+2],f=t[s*3],u=t[s*3+1],v=t[s*3+2],M=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new pt(o,1-l),new pt(c,1-p),new pt(f,1-v),new pt(M,1-g)]:[new pt(a,1-l),new pt(h,1-p),new pt(u,1-v),new pt(m,1-g)]}};function d0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var cs=class i extends ia{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Ur=class i extends ne{constructor(t=[new pt(0,-.5),new pt(.5,0),new pt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ae(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,p=new C,f=new pt,u=new C,v=new C,M=new C,m=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,u.x=g*1,u.y=-m,u.z=g*0,M.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:M.normalize(),l.push(M.x,M.y,M.z);break;default:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,u.x=g*1,u.y=-m,u.z=g*0,v.copy(u),u.x+=M.x,u.y+=M.y,u.z+=M.z,u.normalize(),l.push(u.x,u.y,u.z),M.copy(v)}for(let y=0;y<=e;y++){let w=n+y*h*s,_=Math.sin(w),S=Math.cos(w);for(let x=0;x<=t.length-1;x++){p.x=t[x].x*_,p.y=t[x].y,p.z=t[x].x*S,o.push(p.x,p.y,p.z),f.x=y/e,f.y=x/(t.length-1),a.push(f.x,f.y);let d=l[3*x+0]*_,b=l[3*x+1],R=l[3*x+0]*S;c.push(d,b,R)}}for(let y=0;y<e;y++)for(let w=0;w<t.length-1;w++){let _=w+y*t.length,S=_,x=_+t.length,d=_+t.length+1,b=_+1;r.push(S,x,b),r.push(d,b,x)}this.setIndex(r),this.setAttribute("position",new Rt(o,3)),this.setAttribute("uv",new Rt(a,2)),this.setAttribute("normal",new Rt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Fn=class i extends ne{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,p=t/a,f=e/l,u=[],v=[],M=[],m=[];for(let g=0;g<h;g++){let y=g*f-o;for(let w=0;w<c;w++){let _=w*p-r;v.push(_,-y,0),M.push(0,0,1),m.push(w/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let w=y+c*g,_=y+c*(g+1),S=y+1+c*(g+1),x=y+1+c*g;u.push(w,_,x),u.push(_,S,x)}this.setIndex(u),this.setAttribute("position",new Rt(v,3)),this.setAttribute("normal",new Rt(M,3)),this.setAttribute("uv",new Rt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var hs=class i extends ne{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],p=new C,f=new C,u=[],v=[],M=[],m=[];for(let g=0;g<=n;g++){let y=[],w=g/n,_=o+w*a,S=t*Math.cos(_),x=Math.sqrt(t*t-S*S),d=0;g===0&&o===0?d=.5/e:g===n&&l===Math.PI&&(d=-.5/e);for(let b=0;b<=e;b++){let R=b/e,A=s+R*r;p.x=-x*Math.cos(A),p.y=S,p.z=x*Math.sin(A),v.push(p.x,p.y,p.z),f.copy(p).normalize(),M.push(f.x,f.y,f.z),m.push(R+d,1-w),y.push(c++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){let w=h[g][y+1],_=h[g][y],S=h[g+1][y],x=h[g+1][y+1];(g!==0||o>0)&&u.push(w,_,x),(g!==n-1||l<Math.PI)&&u.push(_,S,x)}this.setIndex(u),this.setAttribute("position",new Rt(v,3)),this.setAttribute("normal",new Rt(M,3)),this.setAttribute("uv",new Rt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ws=class i extends ne{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],p=[],f=new C,u=new C,v=new C;for(let M=0;M<=n;M++){let m=o+M/n*a;for(let g=0;g<=s;g++){let y=g/s*r;u.x=(t+e*Math.cos(m))*Math.cos(y),u.y=(t+e*Math.cos(m))*Math.sin(y),u.z=e*Math.sin(m),c.push(u.x,u.y,u.z),f.x=t*Math.cos(y),f.y=t*Math.sin(y),v.subVectors(u,f).normalize(),h.push(v.x,v.y,v.z),p.push(g/s),p.push(M/n)}}for(let M=1;M<=n;M++)for(let m=1;m<=s;m++){let g=(s+1)*M+m-1,y=(s+1)*(M-1)+m-1,w=(s+1)*(M-1)+m,_=(s+1)*M+m;l.push(g,y,_),l.push(y,w,_)}this.setIndex(l),this.setAttribute("position",new Rt(c,3)),this.setAttribute("normal",new Rt(h,3)),this.setAttribute("uv",new Rt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var us=class i extends ne{constructor(t=new as(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new C,l=new C,c=new pt,h=new C,p=[],f=[],u=[],v=[];M(),this.setIndex(v),this.setAttribute("position",new Rt(p,3)),this.setAttribute("normal",new Rt(f,3)),this.setAttribute("uv",new Rt(u,2));function M(){for(let w=0;w<e;w++)m(w);m(r===!1?e:0),y(),g()}function m(w){h=t.getPointAt(w/e,h);let _=o.normals[w],S=o.binormals[w];for(let x=0;x<=s;x++){let d=x/s*Math.PI*2,b=Math.sin(d),R=-Math.cos(d);l.x=R*_.x+b*S.x,l.y=R*_.y+b*S.y,l.z=R*_.z+b*S.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,p.push(a.x,a.y,a.z)}}function g(){for(let w=1;w<=e;w++)for(let _=1;_<=s;_++){let S=(s+1)*(w-1)+(_-1),x=(s+1)*w+(_-1),d=(s+1)*w+_,b=(s+1)*(w-1)+_;v.push(S,x,b),v.push(x,d,b)}}function y(){for(let w=0;w<=e;w++)for(let _=0;_<=s;_++)c.x=w/e,c.y=_/s,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new aa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function gs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Nu(s))s.isRenderTargetTexture?(Xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Nu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function on(i){let t={};for(let e=0;e<i.length;e++){let n=gs(i[e]);for(let s in n)t[s]=n[s]}return t}function Nu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function f0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function nh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}var Rd={clone:gs,merge:on},p0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,m0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$t=class extends Ci{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=p0,this.fragmentShader=m0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=gs(t.uniforms),this.uniformsGroups=f0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new fe().setHex(s.value);break;case"v2":this.uniforms[n].value=new pt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new C().fromArray(s.value);break;case"v4":this.uniforms[n].value=new me().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Kt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new re().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ca=class extends $t{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ha=class extends Ci{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ua=class extends Ci{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Is(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Do(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ii=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},da=class extends Ii{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vc,endingEnd:vc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case xc:r=t,a=2*e-n;break;case _c:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case xc:o=t,l=2*n-e;break;case _c:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,p=this._offsetNext,f=this._weightPrev,u=this._weightNext,v=(n-e)/(s-e),M=v*v,m=M*v,g=-f*m+2*f*M-f*v,y=(1+f)*m+(-1.5-2*f)*M+(-.5+f)*v+1,w=(-1-u)*m+(1.5+u)*M+.5*v,_=u*m-u*M;for(let S=0;S!==a;++S)r[S]=g*o[h+S]+y*o[c+S]+w*o[l+S]+_*o[p+S];return r}},fa=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),p=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*p+o[l+f]*h;return r}},pa=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ma=class extends Ii{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,p=this.outTangents;if(!h||!p){let v=(n-e)/(s-e),M=1-v;for(let m=0;m!==a;++m)r[m]=o[c+m]*M+o[l+m]*v;return r}let f=a*2,u=t-1;for(let v=0;v!==a;++v){let M=o[c+v],m=o[l+v],g=u*f+v*2,y=p[g],w=p[g+1],_=t*f+v*2,S=h[_],x=h[_+1],d=v0(n,e,y,S,s);r[v]=Cd(d,M,w,x,m)}return r}};function Cd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function g0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function v0(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Cd(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=g0(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Tn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Is(e,this.TimeBufferType),this.values=Is(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Is(t.times,Array),values:Is(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Do(t.settings)&&(n.settings={inTangents:Is(t.settings.inTangents,Array),outTangents:Is(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new pa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new fa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new da(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ma(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case pr:e=this.InterpolantFactoryMethodDiscrete;break;case Zo:e=this.InterpolantFactoryMethodLinear;break;case Bo:e=this.InterpolantFactoryMethodSmooth;break;case gc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Xt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pr;case this.InterpolantFactoryMethodLinear:return Zo;case this.InterpolantFactoryMethodSmooth:return Bo;case this.InterpolantFactoryMethodBezier:return gc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Do(this.settings)&&(Lu(this.settings.inTangents,t),Lu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Do(this.settings)&&(Du(this.settings.inTangents,t),Du(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Gt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Gt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Gt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Gt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&yp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Gt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Bo,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let p=a*n,f=p-n,u=p+n;for(let v=0;v!==n;++v){let M=e[p+v];if(M!==e[f+v]||M!==e[u+v]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let p=a*n,f=o*n;for(let u=0;u!==n;++u)e[f+u]=e[p+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Do(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Lu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Du(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Tn.prototype.ValueTypeName="";Tn.prototype.TimeBufferType=Float32Array;Tn.prototype.ValueBufferType=Float32Array;Tn.prototype.DefaultInterpolation=Zo;var Ni=class extends Tn{constructor(t,e,n){super(t,e,n)}};Ni.prototype.ValueTypeName="bool";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=pr;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var ga=class extends Tn{constructor(t,e,n,s){super(t,e,n,s)}};ga.prototype.ValueTypeName="color";var va=class extends Tn{constructor(t,e,n,s){super(t,e,n,s)}};va.prototype.ValueTypeName="number";var xa=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Be.slerpFlat(r,0,o,c-a,o,c,l);return r}},Fr=class extends Tn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new xa(this.times,this.values,this.getValueSize(),t)}};Fr.prototype.ValueTypeName="quaternion";Fr.prototype.InterpolantFactoryMethodSmooth=void 0;var Li=class extends Tn{constructor(t,e,n){super(t,e,n)}};Li.prototype.ValueTypeName="string";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=pr;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var _a=class extends Tn{constructor(t,e,n,s){super(t,e,n,s)}};_a.prototype.ValueTypeName="vector";var ya=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,f=c.length;p<f;p+=2){let u=c[p],v=c[p+1];if(u.global&&(u.lastIndex=0),u.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Pd=new ya,Ma=class{constructor(t){this.manager=t!==void 0?t:Pd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ma.DEFAULT_MATERIAL_NAME="__DEFAULT";var Uo=new C,Fo=new Be,Qn=new C,Or=class extends Kn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=Dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Uo,Fo,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Uo,Fo,Qn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Uo,Fo,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Uo,Fo,Qn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ti=new C,Uu=new pt,Fu=new pt,dn=class extends Or{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Jo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Wl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Jo*2*Math.atan(Math.tan(Wl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ti.x,Ti.y).multiplyScalar(-t/Ti.z),Ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ti.x,Ti.y).multiplyScalar(-t/Ti.z)}getViewSize(t,e){return this.getViewBounds(t,Uu,Fu),e.subVectors(Fu,Uu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Wl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Di=class extends Or{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Ve=class extends ne{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Br=class extends Mr{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var Ns=-90,Ls=1,Xs=class extends Kn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn(Ns,Ls,t,e);s.layers=this.layers,this.add(s);let r=new dn(Ns,Ls,t,e);r.layers=this.layers,this.add(r);let o=new dn(Ns,Ls,t,e);o.layers=this.layers,this.add(o);let a=new dn(Ns,Ls,t,e);a.layers=this.layers,this.add(a);let l=new dn(Ns,Ls,t,e);l.layers=this.layers,this.add(l);let c=new dn(Ns,Ls,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Dn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===gr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,p=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(p,f,u),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},Sa=class extends dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ih="\\[\\]\\.:\\/",x0=new RegExp("["+ih+"]","g"),sh="[^"+ih+"]",_0="[^"+ih.replace("\\.","")+"]",y0=/((?:WC+[\/:])*)/.source.replace("WC",sh),M0=/(WCOD+)?/.source.replace("WCOD",_0),S0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sh),b0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sh),w0=new RegExp("^"+y0+M0+S0+b0+"$"),E0=["material","materials","bones","map"],Oo=["__proto__","constructor","prototype"],wc=class{constructor(t,e,n){let s=n||Ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ae=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(x0,"")}static parseTrackName(t){let e=w0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);E0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Xt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Oo.includes(n)||Oo.includes(e.objectIndex)||Oo.includes(s)||Oo.includes(r)){Gt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Gt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Gt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ae.Composite=wc;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ly=new Float32Array(1);var Ou=new re,zr=class{constructor(t,e,n=0,s=1/0){this.ray=new Hs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Bs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Gt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ou.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ou),this}intersectObject(t,e=!0,n=[]){return Ec(t,this,n,e),n.sort(Bu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Ec(t[s],this,n,e);return n.sort(Bu),n}};function Bu(i,t){return i.distance-t.distance}function Ec(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Ec(r[o],t,e,!0)}}var hh=class hh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};hh.prototype.isMatrix2=!0;var Tc=hh;function rh(i,t,e,n){let s=T0(n);switch(e){case qc:return i*t;case Kc:return i*t/s.components*s.byteLength;case Ra:return i*t/s.components*s.byteLength;case Oi:return i*t*2/s.components*s.byteLength;case Ca:return i*t*2/s.components*s.byteLength;case Yc:return i*t*3/s.components*s.byteLength;case Pn:return i*t*4/s.components*s.byteLength;case Pa:return i*t*4/s.components*s.byteLength;case Gr:case Wr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Xr:case qr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Na:case Da:return Math.max(i,16)*Math.max(t,8)/4;case Ia:case La:return Math.max(i,8)*Math.max(t,8)/2;case Ua:case Fa:case Ba:case za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Oa:case Yr:case Ha:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Va:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ga:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Wa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Xa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case qa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ya:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ka:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Za:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ja:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case $a:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ja:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Qa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case tl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case el:case nl:case il:return Math.ceil(i/4)*Math.ceil(t/4)*16;case sl:case rl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Kr:case ol:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function T0(i){switch(i){case An:case Vc:return{byteLength:1,components:1};case Ks:case Gc:case Cn:return{byteLength:2,components:1};case Ta:case Aa:return{byteLength:2,components:4};case fn:case Ea:case Rn:return{byteLength:4,components:1};case Wc:case Xc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function jd(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function N0(i){let t=new WeakMap;function e(l,c){let h=l.array,p=l.usage,f=h.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,h,p),l.onUploadCallback();let v;if(h instanceof Float32Array)v=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)v=i.HALF_FLOAT;else if(h instanceof Uint16Array)v=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)v=i.SHORT;else if(h instanceof Uint32Array)v=i.UNSIGNED_INT;else if(h instanceof Int32Array)v=i.INT;else if(h instanceof Int8Array)v=i.BYTE;else if(h instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:v,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let p=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,p);else{f.sort(s);let u=0;for(let v=1;v<f.length;v++){let M=f[u],m=f[v];m.start<=M.start+M.count+1?M.count=Math.max(M.count,m.start+m.count-M.start):(++u,f[u]=m)}f.length=u+1;for(let v=0,M=f.length;v<M;v++){let m=f[v];i.bufferSubData(h,m.start*p.BYTES_PER_ELEMENT,p,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=t.get(l);(!p||p.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var L0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,D0=`#ifdef USE_ALPHAHASH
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
#endif`,U0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,F0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,O0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,B0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,z0=`#ifdef USE_AOMAP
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
#endif`,H0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,k0=`#ifdef USE_BATCHING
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
#endif`,V0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,G0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,W0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,X0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,q0=`#ifdef USE_IRIDESCENCE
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
#endif`,Y0=`#ifdef USE_BUMPMAP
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
#endif`,K0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,J0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,j0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Q0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,tm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,em=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,nm=`#define PI 3.141592653589793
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
} // validated`,im=`vec3 transformedNormal = objectNormal;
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
#endif`,sm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,om=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,am=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lm="gl_FragColor = linearToOutputTexel( gl_FragColor );",cm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hm=`#ifdef USE_ENVMAP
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
#endif`,um=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,dm=`#ifdef USE_ENVMAP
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
#endif`,fm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pm=`#ifdef USE_ENVMAP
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
#endif`,mm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_m=`#ifdef USE_GRADIENTMAP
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
}`,ym=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,wm=`#ifdef USE_ANISOTROPY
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
#endif`,Em=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Am=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cm=`PhysicalMaterial material;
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
#endif`,Pm=`uniform sampler2D dfgLUT;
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
}`,Im=`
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
#endif`,Nm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Um=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Om=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,km=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vm=`#if defined( USE_POINTS_UV )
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
#endif`,Gm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ym=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Km=`#ifdef USE_MORPHTARGETS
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
#endif`,Zm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$m=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,eg=`#ifdef USE_NORMALMAP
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
#endif`,ng=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ig=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,og=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ag=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ug=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vg=`float getShadowMask() {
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
}`,xg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_g=`#ifdef USE_SKINNING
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
#endif`,yg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mg=`#ifdef USE_SKINNING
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
#endif`,Sg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Eg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tg=`#ifdef USE_TRANSMISSION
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
#endif`,Ag=`#ifdef USE_TRANSMISSION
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
#endif`,Rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ig=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ng=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lg=`uniform sampler2D t2D;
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
}`,Dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ug=`uniform float backgroundBlurriness;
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
}`,Fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Og=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bg=`#include <common>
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
}`,zg=`#if DEPTH_PACKING == 3200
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
}`,Hg=`#define DISTANCE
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
}`,kg=`#define DISTANCE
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
}`,Vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wg=`uniform float scale;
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
}`,Xg=`uniform vec3 diffuse;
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
}`,qg=`#include <common>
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
}`,Yg=`uniform vec3 diffuse;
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
}`,Kg=`#define LAMBERT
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
}`,Zg=`#define LAMBERT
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
}`,Jg=`#define MATCAP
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
}`,$g=`#define MATCAP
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
}`,jg=`#define NORMAL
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
}`,Qg=`#define NORMAL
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
}`,tv=`#define PHONG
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
}`,ev=`#define PHONG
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
}`,nv=`#define STANDARD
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
}`,iv=`#define STANDARD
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
}`,sv=`#define TOON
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
}`,rv=`#define TOON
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
}`,ov=`uniform float size;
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
}`,av=`uniform vec3 diffuse;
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
}`,lv=`#include <common>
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
}`,cv=`uniform vec3 color;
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
}`,hv=`uniform float rotation;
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
}`,uv=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:L0,alphahash_pars_fragment:D0,alphamap_fragment:U0,alphamap_pars_fragment:F0,alphatest_fragment:O0,alphatest_pars_fragment:B0,aomap_fragment:z0,aomap_pars_fragment:H0,batching_pars_vertex:k0,batching_vertex:V0,begin_vertex:G0,beginnormal_vertex:W0,bsdfs:X0,iridescence_fragment:q0,bumpmap_pars_fragment:Y0,clipping_planes_fragment:K0,clipping_planes_pars_fragment:Z0,clipping_planes_pars_vertex:J0,clipping_planes_vertex:$0,color_fragment:j0,color_pars_fragment:Q0,color_pars_vertex:tm,color_vertex:em,common:nm,defaultnormal_vertex:im,displacementmap_pars_vertex:sm,displacementmap_vertex:rm,emissivemap_fragment:om,emissivemap_pars_fragment:am,colorspace_fragment:lm,colorspace_pars_fragment:cm,envmap_fragment:hm,envmap_common_pars_fragment:um,envmap_pars_fragment:dm,envmap_pars_vertex:fm,envmap_physical_pars_fragment:wm,envmap_vertex:pm,fog_vertex:mm,fog_pars_vertex:gm,fog_fragment:vm,fog_pars_fragment:xm,gradientmap_pars_fragment:_m,lightmap_pars_fragment:ym,lights_lambert_fragment:Mm,lights_lambert_pars_fragment:Sm,lights_pars_begin:bm,lights_toon_fragment:Em,lights_toon_pars_fragment:Tm,lights_phong_fragment:Am,lights_phong_pars_fragment:Rm,lights_physical_fragment:Cm,lights_physical_pars_fragment:Pm,lights_fragment_begin:Im,lights_fragment_maps:Nm,lights_fragment_end:Lm,lightprobes_pars_fragment:Dm,logdepthbuf_fragment:Um,logdepthbuf_pars_fragment:Fm,logdepthbuf_pars_vertex:Om,logdepthbuf_vertex:Bm,map_fragment:zm,map_pars_fragment:Hm,map_particle_fragment:km,map_particle_pars_fragment:Vm,metalnessmap_fragment:Gm,metalnessmap_pars_fragment:Wm,morphinstance_vertex:Xm,morphcolor_vertex:qm,morphnormal_vertex:Ym,morphtarget_pars_vertex:Km,morphtarget_vertex:Zm,normal_fragment_begin:Jm,normal_fragment_maps:$m,normal_pars_fragment:jm,normal_pars_vertex:Qm,normal_vertex:tg,normalmap_pars_fragment:eg,clearcoat_normal_fragment_begin:ng,clearcoat_normal_fragment_maps:ig,clearcoat_pars_fragment:sg,iridescence_pars_fragment:rg,opaque_fragment:og,packing:ag,premultiplied_alpha_fragment:lg,project_vertex:cg,dithering_fragment:hg,dithering_pars_fragment:ug,roughnessmap_fragment:dg,roughnessmap_pars_fragment:fg,shadowmap_pars_fragment:pg,shadowmap_pars_vertex:mg,shadowmap_vertex:gg,shadowmask_pars_fragment:vg,skinbase_vertex:xg,skinning_pars_vertex:_g,skinning_vertex:yg,skinnormal_vertex:Mg,specularmap_fragment:Sg,specularmap_pars_fragment:bg,tonemapping_fragment:wg,tonemapping_pars_fragment:Eg,transmission_fragment:Tg,transmission_pars_fragment:Ag,uv_pars_fragment:Rg,uv_pars_vertex:Cg,uv_vertex:Pg,worldpos_vertex:Ig,background_vert:Ng,background_frag:Lg,backgroundCube_vert:Dg,backgroundCube_frag:Ug,cube_vert:Fg,cube_frag:Og,depth_vert:Bg,depth_frag:zg,distance_vert:Hg,distance_frag:kg,equirect_vert:Vg,equirect_frag:Gg,linedashed_vert:Wg,linedashed_frag:Xg,meshbasic_vert:qg,meshbasic_frag:Yg,meshlambert_vert:Kg,meshlambert_frag:Zg,meshmatcap_vert:Jg,meshmatcap_frag:$g,meshnormal_vert:jg,meshnormal_frag:Qg,meshphong_vert:tv,meshphong_frag:ev,meshphysical_vert:nv,meshphysical_frag:iv,meshtoon_vert:sv,meshtoon_frag:rv,points_vert:ov,points_frag:av,shadow_vert:lv,shadow_frag:cv,sprite_vert:hv,sprite_frag:uv},$r=class extends Je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Sr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Un(5,5,5),r=new $t({name:"CubemapFromEquirect",uniforms:gs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:je,blending:ds});r.uniforms.tEquirect.value=e;let o=new qt(s,r),a=e.minFilter;return e.minFilter===_i&&(e.minFilter=Ze),new Xs(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},dl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Xs(1,10,null),this._boxMesh=new qt(new Un(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===xi||t.mapping===Fi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Id(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Id(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function fl(i,t,e){return new $r(i,{minFilter:_i,generateMipmaps:t,type:Cn,colorSpace:Qi,depthBuffer:e})}function Js(i,t,e){return new $t({name:i,uniforms:t,vertexShader:oe.cube_vert,fragmentShader:e,side:je,blending:ds,depthTest:!1,depthWrite:!1})}function Id(i){return Js(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Nd(i){return Js(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var dv=256,Ld=256,fv=512,fh=class{constructor(t){this._cubeMapGenerator=new dl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(ll(6/r),16),dv),a=Math.min(2*o,Ld),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=fl(o,!1,!1),n.texture.minFilter=Ze);let p=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=pv());let f=this._blurMaterial.uniforms;return f.envMap.value=p.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(p.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===xi||t.mapping===Fi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ll(s),Ld),fv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=fl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function pv(){return Js("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ct={common:{diffuse:{value:new fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new fe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new fe(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},oi={basic:{uniforms:on([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:on([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new fe(0)},envMapIntensity:{value:1}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:on([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new fe(0)},specular:{value:new fe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:on([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:on([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new fe(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:on([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:on([Ct.points,Ct.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:on([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:on([Ct.common,Ct.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:on([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:on([Ct.sprite,Ct.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distance:{uniforms:on([Ct.common,Ct.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distance_vert,fragmentShader:oe.distance_frag},shadow:{uniforms:on([Ct.lights,Ct.fog,{color:{value:new fe(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};oi.physical={uniforms:on([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new fe(0)},specularColor:{value:new fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var hl={r:0,b:0,g:0},mv=new re,Qd=new Kt;Qd.set(-1,0,0,0,1,0,0,0,1);function gv(i,t,e,n,s,r){let o=new fe(0),a=s===!0?0:1,l,c,h=null,p=0,f=null,u=new WeakMap,v=null;function M(S){let x=S.isScene===!0?S.background:null;if(x&&x.isTexture){let d=x.mapping;(d===xi||d===Fi||d===kr||d===Vr)&&S.backgroundBlurriness>0&&x.isPMREMTexture===!1?x=m(S):x=t.get(x)}return x}function m(S){let x=S.background,d=u.get(S);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},u.set(S,d));let b=S.backgroundBlurriness;if(d.texture!==x||d.version!==x.pmremVersion||d.blurriness!==b){let R=x.image;if(!(R&&(x.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;v===null&&(v=new fh(i)),d.renderTarget=v.fromTexture(x,b,d.renderTarget),d.texture!==x&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),x.addEventListener("dispose",d.onTextureDispose),d.texture=x),d.version=x.pmremVersion,d.blurriness=b}return d.renderTarget.texture}function g(S){let x=!1,d=M(S);d===null?w(o,a):d&&d.isColor&&(w(d,1),x=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||x)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(S,x){let d=M(x);d&&d.isCubeTexture?(c===void 0&&(c=new qt(new Un(1,1,1),new $t({name:"BackgroundCubeMaterial",uniforms:gs(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=d,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(mv.makeRotationFromEuler(x.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Qd),c.material.toneMapped=ue.getTransfer(d.colorSpace)!==xe,(h!==d||p!==d.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=d,p=d.version,f=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):d&&d.isTexture&&(l===void 0&&(l=new qt(new Fn(2,2),new $t({name:"BackgroundMaterial",uniforms:gs(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:Ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=d,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ue.getTransfer(d.colorSpace)!==xe,d.matrixAutoUpdate===!0&&d.updateMatrix(),l.material.uniforms.uvTransform.value.copy(d.matrix),(h!==d||p!==d.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=d,p=d.version,f=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function w(S,x){S.getRGB(hl,nh(i)),e.buffers.color.setClear(hl.r,hl.g,hl.b,x,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return o},setClearColor:function(S,x=1){o.set(S),a=x,w(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,w(o,a)},render:g,addToRenderList:y,dispose:_}}function vv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(P,L,N,D,O){let k=!1,U=p(P,D,N,L);r!==U&&(r=U,c(r.object)),k=u(P,D,N,O),k&&v(P,D,N,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,_(P,L,N,D),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function p(P,L,N,D){let O=D.wireframe===!0,k=n[L.id];k===void 0&&(k={},n[L.id]=k);let U=P.isInstancedMesh===!0?P.id:0,V=k[U];V===void 0&&(V={},k[U]=V);let H=V[N.id];H===void 0&&(H={},V[N.id]=H);let G=H[O];return G===void 0&&(G=f(l()),H[O]=G),G}function f(P){let L=[],N=[],D=[];for(let O=0;O<e;O++)L[O]=0,N[O]=0,D[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:N,attributeDivisors:D,object:P,attributes:{},index:null}}function u(P,L,N,D){let O=r.attributes,k=L.attributes,U=0,V=N.getAttributes();for(let H in V)if(V[H].location>=0){let it=O[H],ot=k[H];if(ot===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(ot=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(ot=P.instanceColor)),it===void 0||it.attribute!==ot||ot&&it.data!==ot.data)return!0;U++}return r.attributesNum!==U||r.index!==D}function v(P,L,N,D){let O={},k=L.attributes,U=0,V=N.getAttributes();for(let H in V)if(V[H].location>=0){let it=k[H];it===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(it=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(it=P.instanceColor));let ot={};ot.attribute=it,it&&it.data&&(ot.data=it.data),O[H]=ot,U++}r.attributes=O,r.attributesNum=U,r.index=D}function M(){let P=r.newAttributes;for(let L=0,N=P.length;L<N;L++)P[L]=0}function m(P){g(P,0)}function g(P,L){let N=r.newAttributes,D=r.enabledAttributes,O=r.attributeDivisors;N[P]=1,D[P]===0&&(i.enableVertexAttribArray(P),D[P]=1),O[P]!==L&&(i.vertexAttribDivisor(P,L),O[P]=L)}function y(){let P=r.newAttributes,L=r.enabledAttributes;for(let N=0,D=L.length;N<D;N++)L[N]!==P[N]&&(i.disableVertexAttribArray(N),L[N]=0)}function w(P,L,N,D,O,k,U){U===!0?i.vertexAttribIPointer(P,L,N,O,k):i.vertexAttribPointer(P,L,N,D,O,k)}function _(P,L,N,D){M();let O=D.attributes,k=N.getAttributes(),U=L.defaultAttributeValues;for(let V in k){let H=k[V];if(H.location>=0){let G=O[V];if(G===void 0&&(V==="instanceMatrix"&&P.instanceMatrix&&(G=P.instanceMatrix),V==="instanceColor"&&P.instanceColor&&(G=P.instanceColor)),G!==void 0){let it=G.normalized,ot=G.itemSize,gt=t.get(G);if(gt===void 0)continue;let Y=gt.buffer,st=gt.type,J=gt.bytesPerElement,K=st===i.INT||st===i.UNSIGNED_INT||G.gpuType===Ea;if(G.isInterleavedBufferAttribute){let $=G.data,dt=$.isInterleavedBuffer===!0?$.stride:$.itemSize,Et=G.offset;if($.isInstancedInterleavedBuffer||$.isInstancedBufferAttribute){for(let ht=0;ht<H.locationSize;ht++)g(H.location+ht,$.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ht=0;ht<H.locationSize;ht++)m(H.location+ht);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let ht=0;ht<H.locationSize;ht++)w(H.location+ht,ot/H.locationSize,st,it,dt*J,(Et+ot/H.locationSize*ht)*J,K)}else{if(G.isInstancedBufferAttribute){for(let $=0;$<H.locationSize;$++)g(H.location+$,G.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let $=0;$<H.locationSize;$++)m(H.location+$);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let $=0;$<H.locationSize;$++)w(H.location+$,ot/H.locationSize,st,it,ot*J,ot/H.locationSize*$*J,K)}}else if(U!==void 0){let it=U[V];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(H.location,it);break;case 3:i.vertexAttrib3fv(H.location,it);break;case 4:i.vertexAttrib4fv(H.location,it);break;default:i.vertexAttrib1fv(H.location,it)}}}}y()}function S(){R();for(let P in n){let L=n[P];for(let N in L){let D=L[N];for(let O in D){let k=D[O];for(let U in k)h(k[U].object),delete k[U];delete D[O]}}delete n[P]}}function x(P){if(n[P.id]===void 0)return;let L=n[P.id];for(let N in L){let D=L[N];for(let O in D){let k=D[O];for(let U in k)h(k[U].object),delete k[U];delete D[O]}}delete n[P.id]}function d(P){for(let L in n){let N=n[L];for(let D in N){let O=N[D];if(O[P.id]===void 0)continue;let k=O[P.id];for(let U in k)h(k[U].object),delete k[U];delete O[P.id]}}}function b(P){for(let L in n){let N=n[L],D=P.isInstancedMesh===!0?P.id:0,O=N[D];if(O!==void 0){for(let k in O){let U=O[k];for(let V in U)h(U[V].object),delete U[V];delete O[k]}delete N[D],Object.keys(N).length===0&&delete n[L]}}}function R(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:A,dispose:S,releaseStatesOfGeometry:x,releaseStatesOfObject:b,releaseStatesOfProgram:d,initAttributes:M,enableAttribute:m,disableUnusedAttributes:y}}function xv(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function _v(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let d=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(d){return!(d!==Pn&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(d){let b=d===Cn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(d!==An&&d!==Rn&&!b&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Xt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&Xt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&Xt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),x=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:u,maxVertexTextures:v,maxTextureSize:M,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:_,maxSamples:S,samples:x}}function yv(i){let t=this,e=null,n=0,s=!1,r=!1,o=new bn,a=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){let u=p.length!==0||f||n!==0||s;return s=f,n=p.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,f){e=h(p,f,0)},this.setState=function(p,f,u){let v=p.clippingPlanes,M=p.clipIntersection,m=p.clipShadows,g=i.get(p);if(!s||v===null||v.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,w=y*4,_=g.clippingState||null;l.value=_,_=h(v,f,w,u);for(let S=0;S!==w;++S)_[S]=e[S];g.clippingState=_,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(p,f,u,v){let M=p!==null?p.length:0,m=null;if(M!==0){if(m=l.value,v!==!0||m===null){let g=u+M*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let w=0,_=u;w!==M;++w,_+=4)o.copy(p[w]).applyMatrix4(y,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,m}}var Dd=256,Mv=3,Sv=20,tf=256,ef=16,bv=3,wv=new C,Ev=new fe,pl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new dl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=wv}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,v=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(Ev));let m=new Xs(n,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=p,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=v,t.background=M,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Dd,ll(t))}_fromTexture(t,e){t.mapping===xi||t.mapping===Fi?this._setSize(t.image.length===0?Dd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=fl(t,!1,!1),n=Math.log2(t)-Mv;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=fl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Tv(),this._integrationMaterial=Av());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/ef);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-bv)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(tf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Rv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Tv(){return Js("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${tf}u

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
	`)}function Av(){return Js("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ef}},`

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
	`)}function Rv(){return Js("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Sv}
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
	`)}function Cv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,u=!1){return f==null?null:u?o(f):r(f)}function r(f){if(f&&f.isTexture){let u=f.mapping;if(u===kr||u===Vr)if(t.has(f)){let v=t.get(f).texture;return a(v,f.mapping)}else{let v=f.image;if(v&&v.height>0){let M=new $r(v.height);return M.fromEquirectangularTexture(i,f),t.set(f,M),f.addEventListener("dispose",c),a(M.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,v=u===kr||u===Vr,M=u===xi||u===Fi;if(v||M){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new pl(i)),m=v?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let y=f.image;return v&&y&&y.height>0||M&&y&&l(y)?(n===null&&(n=new pl(i)),m=v?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,u){return u===kr?f.mapping=xi:u===Vr&&(f.mapping=Fi),f}function l(f){let u=0,v=6;for(let M=0;M<v;M++)f[M]!==void 0&&u++;return u===v}function c(f){let u=f.target;u.removeEventListener("dispose",c);let v=t.get(u);v!==void 0&&(t.delete(u),v.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let v=e.get(u);v!==void 0&&(e.delete(u),v.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function Pv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ei("WebGLRenderer: "+n+" extension not supported."),s}}}function Iv(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(v=>delete s[v]);function a(v){l(v.target)}function l(v){v.index!==null&&t.remove(v.index);for(let m in v.attributes)t.remove(v.attributes[m]);v.removeEventListener("dispose",a),delete s[v.id],o.unregister(v);let M=r.get(v);M&&(t.remove(M),r.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,e.memory.geometries--}function c(v,M){return s[M.id]!==void 0||(M.addEventListener("dispose",a),s[M.id]=new WeakRef(M),o.register(M,M.id,M),e.memory.geometries++),M}function h(v){let M=v.attributes;for(let m in M)t.update(M[m],i.ARRAY_BUFFER)}function p(v){let M=v.index,m=v.attributes.position,g=0;if(m===void 0)return;let y=M!==null?M.count:m.count-1,w=m.count>=65535?es:ts,_=new w(Math.ceil(y/3)*6,1),S=_.array;if(M!==null){let d=M.array;g=M.version;for(let b=0,R=0;b<y;b+=3){let A=d[b+0],P=d[b+1],L=d[b+2];S[R++]=A,S[R++]=P,S[R++]=P,S[R++]=L,S[R++]=L,S[R++]=A}}else{g=m.version;for(let d=0,b=0;d<y;d+=3){let R=d+0,A=d+1,P=d+2;S[b++]=R,S[b++]=A,S[b++]=A,S[b++]=P,S[b++]=P,S[b++]=R}}_.version=g;let x=r.get(v);x&&t.remove(x),r.set(v,_)}function f(v){let M=r.get(v);if(M){let m=v.index;m!==null&&M.version<m.version&&p(v)}else p(v);return r.get(v)}function u(){for(let v in s){let M=s[v].deref();M!==void 0&&l(M)}}return{get:c,update:h,getWireframeAttribute:f,dispose:u}}function Nv(i,t,e){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,f){i.drawElements(n,f,r,p*o),e.update(f,n,1)}function c(p,f,u){u!==0&&(i.drawElementsInstanced(n,f,r,p*o,u),e.update(f,n,u))}function h(p,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,p,0,u);let M=0;for(let m=0;m<u;m++)M+=f[m];e.update(M,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Lv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Gt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Dv(i,t,e){let n=new WeakMap,s=new me;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==p){let R=function(){d.dispose(),n.delete(a),a.removeEventListener("dispose",R)};f!==void 0&&f.texture.dispose();let u=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],w=0;u===!0&&(w=1),v===!0&&(w=2),M===!0&&(w=3);let _=a.attributes.position.count*w,S=1;_>t.maxTextureSize&&(S=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let x=new Float32Array(_*S*4*p),d=new _r(x,_,S,p);d.type=Rn,d.needsUpdate=!0;let b=w*4;for(let A=0;A<p;A++){let P=m[A],L=g[A],N=y[A],D=_*S*4*A;for(let O=0;O<P.count;O++){let k=O*b;u===!0&&(s.fromBufferAttribute(P,O),x[D+k+0]=s.x,x[D+k+1]=s.y,x[D+k+2]=s.z,x[D+k+3]=0),v===!0&&(s.fromBufferAttribute(L,O),x[D+k+4]=s.x,x[D+k+5]=s.y,x[D+k+6]=s.z,x[D+k+7]=0),M===!0&&(s.fromBufferAttribute(N,O),x[D+k+8]=s.x,x[D+k+9]=s.y,x[D+k+10]=s.z,x[D+k+11]=N.itemSize===4?s.w:1)}}f={count:p,texture:d,size:new pt(_,S)},n.set(a,f),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let u=0;for(let M=0;M<c.length;M++)u+=c[M];let v=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Uv(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,p=c.geometry,f=t.get(c,p);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Fv={[Lc]:"LINEAR_TONE_MAPPING",[Dc]:"REINHARD_TONE_MAPPING",[Uc]:"CINEON_TONE_MAPPING",[Fc]:"ACES_FILMIC_TONE_MAPPING",[Bc]:"AGX_TONE_MAPPING",[zc]:"NEUTRAL_TONE_MAPPING",[Oc]:"CUSTOM_TONE_MAPPING"};function Ov(i,t,e,n,s,r){let o=new Je(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new ne;h.setAttribute("position",new Rt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Rt([0,2,0,0,2,0],2));let p=new ca({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new qt(h,p),u=new Di(-1,1,1,-1,0,1),v=null,M=null,m=!1,g,y=null,w=[],_=!1,S=performance.now();this.setSize=function(x,d){o.setSize(x,d),a!==null&&a.setSize(x,d),l!==null&&l.setSize(x,d);for(let b=0;b<w.length;b++){let R=w[b];R.setSize&&R.setSize(x,d)}},this.setEffects=function(x){w=x,_=w.length>0&&w[0].isRenderPass===!0;let d=o.width,b=o.height;w.length>0&&a===null&&(a=new Je(d,b,{type:Cn,depthBuffer:!1,stencilBuffer:!1}),l=new Je(d,b,{type:Cn,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&w.some(A=>A.needsDepthTexture===!0);R!==(o.depthTexture!==null)&&(R===!0&&c===null&&(c=new wn(d,b),r===!0&&(c.format=si,c.type=ms)),o.dispose(),o.depthTexture=R?c:null,o.resolveDepthBuffer=R,o.storeMultisampledDepthBuffer=R);for(let A=0;A<w.length;A++){let P=w[A];P.setSize&&P.setSize(d,b),R&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(x,d){if(m||x.toneMapping===On&&w.length===0)return!1;if(y=d,d!==null){let b=d.width,R=d.height;(o.width!==b||o.height!==R)&&this.setSize(b,R)}return _===!1&&x.setRenderTarget(o),g=x.toneMapping,x.toneMapping=On,!0},this.hasRenderPass=function(){return _},this.end=function(x){x.toneMapping=g,m=!0;let d=performance.now(),b=(d-S)/1e3;S=d;let R=o,A=a;for(let P=0;P<w.length;P++){let L=w[P];L.enabled!==!1&&(L.render(x,A,R,b),L.needsSwap!==!1&&(R=A,A=A===a?l:a))}if(v!==x.outputColorSpace||M!==x.toneMapping){v=x.outputColorSpace,M=x.toneMapping,p.defines={},ue.getTransfer(v)===xe&&(p.defines.SRGB_TRANSFER="");let P=Fv[M];P&&(p.defines[P]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=R.texture,x.setRenderTarget(y),x.render(f,u),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),p.dispose()}}var nf=new gn,sf=new wn(1,1),rf=new br(1),of=new _r,af=new Qo,lf=new Sr,Ud=[],Fd=[],Od=new Float32Array(16),Bd=new Float32Array(9),zd=new Float32Array(4);function $s(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ud[s];if(r===void 0&&(r=new Float32Array(s),Ud[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ge(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function We(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function gl(i,t){let e=Fd[t];e===void 0&&(e=new Int32Array(t),Fd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Bv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function zv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2fv(this.addr,t),We(e,t)}}function Hv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;i.uniform3fv(this.addr,t),We(e,t)}}function kv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4fv(this.addr,t),We(e,t)}}function Vv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,n))return;zd.set(n),i.uniformMatrix2fv(this.addr,!1,zd),We(e,n)}}function Gv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,n))return;Bd.set(n),i.uniformMatrix3fv(this.addr,!1,Bd),We(e,n)}}function Wv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,n))return;Od.set(n),i.uniformMatrix4fv(this.addr,!1,Od),We(e,n)}}function Xv(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function qv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2iv(this.addr,t),We(e,t)}}function Yv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3iv(this.addr,t),We(e,t)}}function Kv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4iv(this.addr,t),We(e,t)}}function Zv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Jv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2uiv(this.addr,t),We(e,t)}}function $v(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3uiv(this.addr,t),We(e,t)}}function jv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4uiv(this.addr,t),We(e,t)}}function vl(i){return i.version===0&&(i.compareFunction=jc,i.needsUpdate=!0),i}function Qv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=vl(sf):r=nf,e.setTexture2D(t||r,s)}function tx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||af,s)}function ex(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=vl(rf):r=lf,e.setTextureCube(t||r,s)}function nx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||of,s)}function ix(i){switch(i){case 5126:return Bv;case 35664:return zv;case 35665:return Hv;case 35666:return kv;case 35674:return Vv;case 35675:return Gv;case 35676:return Wv;case 5124:case 35670:return Xv;case 35667:case 35671:return qv;case 35668:case 35672:return Yv;case 35669:case 35673:return Kv;case 5125:return Zv;case 36294:return Jv;case 36295:return $v;case 36296:return jv;case 35678:case 36198:case 36298:case 36306:case 35682:return Qv;case 35679:case 36299:case 36307:return tx;case 35680:case 36300:case 36308:case 36293:return ex;case 36289:case 36303:case 36311:case 36292:return nx}}function sx(i,t){i.uniform1fv(this.addr,t)}function rx(i,t){let e=$s(t,this.size,2);i.uniform2fv(this.addr,e)}function ox(i,t){let e=$s(t,this.size,3);i.uniform3fv(this.addr,e)}function ax(i,t){let e=$s(t,this.size,4);i.uniform4fv(this.addr,e)}function lx(i,t){let e=$s(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function cx(i,t){let e=$s(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function hx(i,t){let e=$s(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ux(i,t){i.uniform1iv(this.addr,t)}function dx(i,t){i.uniform2iv(this.addr,t)}function fx(i,t){i.uniform3iv(this.addr,t)}function px(i,t){i.uniform4iv(this.addr,t)}function mx(i,t){i.uniform1uiv(this.addr,t)}function gx(i,t){i.uniform2uiv(this.addr,t)}function vx(i,t){i.uniform3uiv(this.addr,t)}function xx(i,t){i.uniform4uiv(this.addr,t)}function _x(i,t,e){let n=this.cache,s=t.length,r=gl(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),We(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=vl(sf):o=nf;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function yx(i,t,e){let n=this.cache,s=t.length,r=gl(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||af,r[o])}function Mx(i,t,e){let n=this.cache,s=t.length,r=gl(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),We(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=vl(rf):o=lf;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Sx(i,t,e){let n=this.cache,s=t.length,r=gl(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||of,r[o])}function bx(i){switch(i){case 5126:return sx;case 35664:return rx;case 35665:return ox;case 35666:return ax;case 35674:return lx;case 35675:return cx;case 35676:return hx;case 5124:case 35670:return ux;case 35667:case 35671:return dx;case 35668:case 35672:return fx;case 35669:case 35673:return px;case 5125:return mx;case 36294:return gx;case 36295:return vx;case 36296:return xx;case 35678:case 36198:case 36298:case 36306:case 35682:return _x;case 35679:case 36299:case 36307:return yx;case 35680:case 36300:case 36308:case 36293:return Mx;case 36289:case 36303:case 36311:case 36292:return Sx}}var ph=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ix(e.type)}},mh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=bx(e.type)}},gh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},uh=/(\w+)(\])?(\[|\.)?/g;function Hd(i,t){i.seq.push(t),i.map[t.id]=t}function wx(i,t,e){let n=i.name,s=n.length;for(uh.lastIndex=0;;){let r=uh.exec(n),o=uh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Hd(e,c===void 0?new ph(a,i,t):new mh(a,i,t));break}else{let p=e.map[a];p===void 0&&(p=new gh(a),Hd(e,p)),e=p}}}var Zs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);wx(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function kd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Ex=37297,Tx=0;function Ax(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Vd=new Kt;function Rx(i){ue._getMatrix(Vd,ue.workingColorSpace,i);let t=`mat3( ${Vd.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(i)){case mr:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return Xt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Gd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Ax(i.getShaderSource(t),a)}else return r}function Cx(i,t){let e=Rx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Px={[Lc]:"Linear",[Dc]:"Reinhard",[Uc]:"Cineon",[Fc]:"ACESFilmic",[Bc]:"AgX",[zc]:"Neutral",[Oc]:"Custom"};function Ix(i,t){let e=Px[t];return e===void 0?(Xt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ul=new C;function Nx(){ue.getLuminanceCoefficients(ul);let i=ul.x.toFixed(4),t=ul.y.toFixed(4),e=ul.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Jr).join(`
`)}function Dx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ux(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Jr(i){return i!==""}function Wd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Xd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Fx=/^[ \t]*#include +<([\w\d./]+)>/gm;function vh(i){return i.replace(Fx,Ox)}function Ox(i,t){let e=oe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return vh(e)}var Bx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qd(i){return i.replace(Bx,zx)}function zx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yd(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Hx={[Hr]:"SHADOWMAP_TYPE_PCF",[qs]:"SHADOWMAP_TYPE_VSM"};function kx(i){return Hx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Vx={[Fi]:"ENVMAP_MODE_REFRACTION"};function Gx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Vx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Wx={[Nc]:"ENVMAP_BLENDING_MULTIPLY",[od]:"ENVMAP_BLENDING_MIX",[ad]:"ENVMAP_BLENDING_ADD"};function Xx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Wx[i.combine]||"ENVMAP_BLENDING_NONE"}function qx(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=kx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Gx(e),p=Xx(e),f=Lx(e),u=Dx(r),v=s.createProgram(),M,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Jr).join(`
`),M.length>0&&(M+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Jr).join(`
`),m.length>0&&(m+=`
`)):(M=[Yd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Jr).join(`
`),m=[Yd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==On?"#define TONE_MAPPING":"",e.toneMapping!==On?oe.tonemapping_pars_fragment:"",e.toneMapping!==On?Ix("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,Cx("linearToOutputTexel",e.outputColorSpace),Nx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Jr).join(`
`)),o=vh(o),o=Wd(o,e),o=Xd(o,e),a=vh(a),a=Wd(a,e),a=Xd(a,e),o=qd(o),a=qd(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,M=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,m=["#define varying in",e.glslVersion===th?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===th?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+M+o,w=g+m+a,_=kd(s,s.VERTEX_SHADER,y),S=kd(s,s.FRAGMENT_SHADER,w);s.attachShader(v,_),s.attachShader(v,S),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function x(A){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(v)||"",L=s.getShaderInfoLog(_)||"",N=s.getShaderInfoLog(S)||"",D=P.trim(),O=L.trim(),k=N.trim(),U=!0,V=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,_,S);else{let H=Gd(s,_,"vertex"),G=Gd(s,S,"fragment");Gt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+D+`
`+H+`
`+G)}else D!==""?Xt("WebGLProgram: Program Info Log:",D):(O===""||k==="")&&(V=!1);V&&(A.diagnostics={runnable:U,programLog:D,vertexShader:{log:O,prefix:M},fragmentShader:{log:k,prefix:m}})}s.deleteShader(_),s.deleteShader(S),d=new Zs(s,v),b=Ux(s,v)}let d;this.getUniforms=function(){return d===void 0&&x(this),d};let b;this.getAttributes=function(){return b===void 0&&x(this),b};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(v,Ex)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Tx++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=_,this.fragmentShader=S,this}var Yx=0,xh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new _h(t),e.set(t,n)),n}},_h=class{constructor(t){this.id=Yx++,this.code=t,this.usedTimes=0}};function Kx(i){return i===Oi||i===Yr||i===Kr}function Zx(i,t,e,n,s,r){let o=new Bs,a=new xh,l=new Set,c=[],h=new Map,p=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(d){return l.add(d),d===0?"uv":`uv${d}`}function v(d,b,R,A,P,L){let N=A.fog,D=P.geometry,O=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?A.environment:null,k=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,U=t.get(d.envMap||O,k),V=f[d.type],H=n.precision;d.precision!==null&&(H=n.getMaxPrecision(d.precision),H!==d.precision&&Xt("WebGLProgram.getParameters:",d.precision,"not supported, using",H,"instead."));let G=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,it=G!==void 0?G.length:0,ot=0;D.morphAttributes.position!==void 0&&(ot=1),D.morphAttributes.normal!==void 0&&(ot=2),D.morphAttributes.color!==void 0&&(ot=3);let gt,Y,st,J;if(V){let At=oi[V];gt=At.vertexShader,Y=At.fragmentShader}else{gt=d.vertexShader,Y=d.fragmentShader;let At=a.getVertexShaderStage(d),se=a.getFragmentShaderStage(d);a.update(d,At,se),st=At.id,J=se.id}let K=i.getRenderTarget(),$=i.state.buffers.depth.getReversed(),dt=P.isInstancedMesh===!0,Et=P.isBatchedMesh===!0,ht=!!d.map,It=!!d.matcap,jt=!!U,j=jt&&U.isPMREMTexture===!0,ut=!!d.aoMap,rt=!!d.lightMap,yt=!!d.bumpMap&&d.wireframe===!1,ft=!!d.normalMap,Ut=!!d.displacementMap,Lt=!!d.emissiveMap,te=!!d.metalnessMap,Qt=!!d.roughnessMap,de=d.anisotropy>0,B=d.clearcoat>0,Ce=d.diffuseRoughness>0,le=d.dispersion>0,Me=d.retroreflectivity>0,vt=d.iridescence>0,Ne=d.sheen>0,Vt=d.transmission>0,Zt=de&&!!d.anisotropyMap,I=B&&!!d.clearcoatMap,E=B&&!!d.clearcoatNormalMap,W=B&&!!d.clearcoatRoughnessMap,at=Ce&&!!d.diffuseRoughnessMap,nt=vt&&!!d.iridescenceMap,xt=vt&&!!d.iridescenceThicknessMap,Mt=Ne&&!!d.sheenColorMap,tt=Ne&&!!d.sheenRoughnessMap,et=!!d.specularMap,_t=!!d.specularColorMap,Dt=!!d.specularIntensityMap,F=Vt&&!!d.transmissionMap,Q=Vt&&!!d.thicknessMap,lt=!!d.gradientMap,mt=!!d.alphaMap,wt=d.alphaTest>0,Tt=!!d.alphaHash,Wt=!!d.extensions,ct=On;d.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(ct=i.toneMapping);let ee=j?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,zt={shaderID:V,shaderType:d.type,shaderName:d.name,vertexShader:gt,fragmentShader:Y,defines:d.defines,customVertexShaderID:st,customFragmentShaderID:J,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:H,batching:Et,batchingColor:Et&&P._colorsTexture!==null,instancing:dt,instancingColor:dt&&P.instanceColor!==null,instancingMorph:dt&&P.morphTexture!==null,outputColorSpace:K===null?i.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:ue.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:ht,matcap:It,envMap:jt,envMapMode:jt&&U.mapping,envMapPMREM:j,envMapMaxLod:j?ee.length-1:null,envMapSize:j?ee[0].width:null,aoMap:ut,lightMap:rt,bumpMap:yt,normalMap:ft,displacementMap:Ut,emissiveMap:Lt,normalMapObjectSpace:ft&&d.normalMapType===hd,normalMapTangentSpace:ft&&d.normalMapType===Zc,packedNormalMap:ft&&d.normalMapType===Zc&&Kx(d.normalMap.format),metalnessMap:te,roughnessMap:Qt,anisotropy:de,anisotropyMap:Zt,clearcoat:B,clearcoatMap:I,clearcoatNormalMap:E,clearcoatRoughnessMap:W,diffuseRoughness:Ce,diffuseRoughnessMap:at,dispersion:le,retroreflection:Me,iridescence:vt,iridescenceMap:nt,iridescenceThicknessMap:xt,sheen:Ne,sheenColorMap:Mt,sheenRoughnessMap:tt,specularMap:et,specularColorMap:_t,specularIntensityMap:Dt,transmission:Vt,transmissionMap:F,thicknessMap:Q,gradientMap:lt,opaque:d.transparent===!1&&d.blending===Ys&&d.alphaToCoverage===!1,alphaMap:mt,alphaTest:wt,alphaHash:Tt,combine:d.combine,mapUv:ht&&u(d.map.channel),aoMapUv:ut&&u(d.aoMap.channel),lightMapUv:rt&&u(d.lightMap.channel),bumpMapUv:yt&&u(d.bumpMap.channel),normalMapUv:ft&&u(d.normalMap.channel),displacementMapUv:Ut&&u(d.displacementMap.channel),emissiveMapUv:Lt&&u(d.emissiveMap.channel),metalnessMapUv:te&&u(d.metalnessMap.channel),roughnessMapUv:Qt&&u(d.roughnessMap.channel),anisotropyMapUv:Zt&&u(d.anisotropyMap.channel),clearcoatMapUv:I&&u(d.clearcoatMap.channel),clearcoatNormalMapUv:E&&u(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&u(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&u(d.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&u(d.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&u(d.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&u(d.sheenColorMap.channel),sheenRoughnessMapUv:tt&&u(d.sheenRoughnessMap.channel),specularMapUv:et&&u(d.specularMap.channel),specularColorMapUv:_t&&u(d.specularColorMap.channel),specularIntensityMapUv:Dt&&u(d.specularIntensityMap.channel),transmissionMapUv:F&&u(d.transmissionMap.channel),thicknessMapUv:Q&&u(d.thicknessMap.channel),alphaMapUv:mt&&u(d.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(ft||de),vertexNormals:!!D.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!D.attributes.uv&&(ht||mt),fog:!!N,useFog:d.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||D.attributes.normal===void 0&&ft===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:$,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:ot,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(At=>At.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ct,decodeVideoTexture:ht&&d.map.isVideoTexture===!0&&ue.getTransfer(d.map.colorSpace)===xe,decodeVideoTextureEmissive:Lt&&d.emissiveMap.isVideoTexture===!0&&ue.getTransfer(d.emissiveMap.colorSpace)===xe,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===_e,flipSided:d.side===je,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:Wt&&d.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&d.extensions.multiDraw===!0||Et)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return zt.vertexUv1s=l.has(1),zt.vertexUv2s=l.has(2),zt.vertexUv3s=l.has(3),l.clear(),zt}function M(d){let b=[];if(d.shaderID?b.push(d.shaderID):(b.push(d.customVertexShaderID),b.push(d.customFragmentShaderID)),d.defines!==void 0)for(let R in d.defines)b.push(R),b.push(d.defines[R]);return d.isRawShaderMaterial===!1&&(m(b,d),g(b,d)),b.push(d.customProgramCacheKey),b.join()}function m(d,b){d.push(b.precision),d.push(b.outputColorSpace),d.push(b.envMapMode),d.push(b.envMapPMREM),d.push(b.envMapMaxLod),d.push(b.envMapSize),d.push(b.mapUv),d.push(b.alphaMapUv),d.push(b.lightMapUv),d.push(b.aoMapUv),d.push(b.bumpMapUv),d.push(b.normalMapUv),d.push(b.displacementMapUv),d.push(b.emissiveMapUv),d.push(b.metalnessMapUv),d.push(b.roughnessMapUv),d.push(b.anisotropyMapUv),d.push(b.clearcoatMapUv),d.push(b.clearcoatNormalMapUv),d.push(b.clearcoatRoughnessMapUv),d.push(b.diffuseRoughnessMapUv),d.push(b.iridescenceMapUv),d.push(b.iridescenceThicknessMapUv),d.push(b.sheenColorMapUv),d.push(b.sheenRoughnessMapUv),d.push(b.specularMapUv),d.push(b.specularColorMapUv),d.push(b.specularIntensityMapUv),d.push(b.transmissionMapUv),d.push(b.thicknessMapUv),d.push(b.combine),d.push(b.fogExp2),d.push(b.sizeAttenuation),d.push(b.morphTargetsCount),d.push(b.numSunLights),d.push(b.numDirLights),d.push(b.numPointLights),d.push(b.numSpotLights),d.push(b.numSpotLightMaps),d.push(b.numHemiLights),d.push(b.numRectAreaLights),d.push(b.numSunLightShadows),d.push(b.numDirLightShadows),d.push(b.numPointLightShadows),d.push(b.numSpotLightShadows),d.push(b.numSpotLightShadowsWithMaps),d.push(b.numLightProbeGrids),d.push(b.shadowMapType),d.push(b.toneMapping),d.push(b.numClippingPlanes),d.push(b.numClipIntersection),d.push(b.depthPacking)}function g(d,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),d.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),d.push(o.mask)}function y(d){let b=f[d.type],R;if(b){let A=oi[b];R=Rd.clone(A.uniforms)}else R=d.uniforms;return R}function w(d,b){let R=h.get(b);return R!==void 0?++R.usedTimes:(R=new qx(i,b,d,s),c.push(R),h.set(b,R)),R}function _(d){if(--d.usedTimes===0){let b=c.indexOf(d);c[b]=c[c.length-1],c.pop(),h.delete(d.cacheKey),d.destroy()}}function S(d){a.remove(d)}function x(){a.dispose()}return{getParameters:v,getProgramCacheKey:M,getUniforms:y,acquireProgram:w,releaseProgram:_,releaseShaderCache:S,programs:c,dispose:x}}function Jx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function $x(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Kd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Zd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function a(f,u,v,M,m,g){let y=i[t];return y===void 0?(y={id:f.id,object:f,geometry:u,material:v,materialVariant:o(f),groupOrder:M,renderOrder:f.renderOrder,z:m,group:g},i[t]=y):(y.id=f.id,y.object=f,y.geometry=u,y.material=v,y.materialVariant=o(f),y.groupOrder=M,y.renderOrder=f.renderOrder,y.z=m,y.group=g),t++,y}function l(f,u,v,M,m,g,y){y.reversedDepth===!0&&(m=-m);let w=a(f,u,v,M,m,g);v.transmission>0?n.push(w):v.transparent===!0?s.push(w):e.push(w)}function c(f,u,v,M,m,g){let y=a(f,u,v,M,m,g);v.transmission>0?n.unshift(y):v.transparent===!0?s.unshift(y):e.unshift(y)}function h(f,u){e.length>1&&e.sort(f||$x),n.length>1&&n.sort(u||Kd),s.length>1&&s.sort(u||Kd)}function p(){for(let f=t,u=i.length;f<u;f++){let v=i[f];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:p,sort:h}}function jx(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Zd,i.set(n,[o])):s>=r.length?(o=new Zd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Qx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new C,color:new fe};break;case"SpotLight":e={position:new C,direction:new C,color:new fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new fe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new fe,groundColor:new fe};break;case"RectAreaLight":e={color:new fe,position:new C,halfWidth:new C,halfHeight:new C};break}return i[t.id]=e,e}}}function t_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var e_=0;function n_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function i_(i){let t=new Qx,e=t_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new C,r=new re,o=new re;function a(c){let h=0,p=0,f=0,u=0,v=0,M=0,m=0,g=0,y=0,w=0,_=0,S=0,x=0,d=0,b=0,R=0;c.sort(n_);for(let P=0,L=c.length;P<L;P++){let N=c[P],D=N.color,O=N.intensity,k=N.distance,U=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Oi?U=N.shadow.map.texture:U=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=D.r*O,p+=D.g*O,f+=D.b*O;else if(N.isSunLight){let V=t.get(N);if(V.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let H=N.shadow,G=e.get(N);G.shadowIntensity=H.intensity,G.shadowBias=H.bias,G.shadowNormalBias=H.normalBias,G.shadowRadius=H.radius,G.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[v]=G,n.sunShadowMap[v]=U;let it=H.getViewportCount();for(let ot=0;ot<it;ot++)n.sunShadowMatrix[M+ot]=H.getMatrix(ot),n.sunShadowCascade[M+ot]=H._cascadeData[ot];M+=it,v++}n.sun[u]=V,u++}else if(N.isDirectionalLight){let V=t.get(N);if(V.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let H=N.shadow,G=e.get(N);G.shadowIntensity=H.intensity,G.shadowBias=H.bias,G.shadowNormalBias=H.normalBias,G.shadowRadius=H.radius,G.shadowMapSize=H.mapSize,n.directionalShadow[m]=G,n.directionalShadowMap[m]=U,n.directionalShadowMatrix[m]=N.shadow.matrix,S++}n.directional[m]=V,m++}else if(N.isSpotLight){let V=t.get(N);V.position.setFromMatrixPosition(N.matrixWorld),V.color.copy(D).multiplyScalar(O),V.distance=k,V.coneCos=Math.cos(N.angle),V.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),V.decay=N.decay,n.spot[y]=V;let H=N.shadow;if(N.map&&(n.spotLightMap[b]=N.map,b++,H.updateMatrices(N),N.castShadow&&R++),n.spotLightMatrix[y]=H.matrix,N.castShadow){let G=e.get(N);G.shadowIntensity=H.intensity,G.shadowBias=H.bias,G.shadowNormalBias=H.normalBias,G.shadowRadius=H.radius,G.shadowMapSize=H.mapSize,n.spotShadow[y]=G,n.spotShadowMap[y]=U,d++}y++}else if(N.isRectAreaLight){let V=t.get(N);V.color.copy(D).multiplyScalar(O),V.halfWidth.set(N.width*.5,0,0),V.halfHeight.set(0,N.height*.5,0),n.rectArea[w]=V,w++}else if(N.isPointLight){let V=t.get(N);if(V.color.copy(N.color).multiplyScalar(N.intensity),V.distance=N.distance,V.decay=N.decay,N.castShadow){let H=N.shadow,G=e.get(N);G.shadowIntensity=H.intensity,G.shadowBias=H.bias,G.shadowNormalBias=H.normalBias,G.shadowRadius=H.radius,G.shadowMapSize=H.mapSize,G.shadowCameraNear=H.camera.near,G.shadowCameraFar=H.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=U,n.pointShadowMatrix[g]=N.shadow.matrix,x++}n.point[g]=V,g++}else if(N.isHemisphereLight){let V=t.get(N);V.skyColor.copy(N.color).multiplyScalar(O),V.groundColor.copy(N.groundColor).multiplyScalar(O),n.hemi[_]=V,_++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ct.LTC_FLOAT_1,n.rectAreaLTC2=Ct.LTC_FLOAT_2):(n.rectAreaLTC1=Ct.LTC_HALF_1,n.rectAreaLTC2=Ct.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=f;let A=n.hash;(A.sunLength!==u||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==y||A.rectAreaLength!==w||A.hemiLength!==_||A.numSunShadows!==v||A.numDirectionalShadows!==S||A.numPointShadows!==x||A.numSpotShadows!==d||A.numSpotMaps!==b)&&(n.sun.length=u,n.directional.length=m,n.spot.length=y,n.rectArea.length=w,n.point.length=g,n.hemi.length=_,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=x,n.pointShadowMap.length=x,n.pointShadowMatrix.length=x,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+b-R,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=R,A.sunLength=u,A.directionalLength=m,A.pointLength=g,A.spotLength=y,A.rectAreaLength=w,A.hemiLength=_,A.numSunShadows=v,A.numDirectionalShadows=S,A.numPointShadows=x,A.numSpotShadows=d,A.numSpotMaps=b,n.version=e_++)}function l(c,h){let p=0,f=0,u=0,v=0,M=0,m=0,g=h.matrixWorldInverse;for(let y=0,w=c.length;y<w;y++){let _=c[y];if(_.isSunLight){let S=n.sun[p];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(g),p++}else if(_.isDirectionalLight){let S=n.directional[f];S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),f++}else if(_.isSpotLight){let S=n.spot[v];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),v++}else if(_.isRectAreaLight){let S=n.rectArea[M];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),S.halfWidth.set(_.width*.5,0,0),S.halfHeight.set(0,_.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),M++}else if(_.isPointLight){let S=n.point[u];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(g),u++}else if(_.isHemisphereLight){let S=n.hemi[m];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function Jd(i){let t=new i_(i),e=[],n=[],s=[];function r(p){h.camera=p,e.length=0,n.length=0,s.length=0}function o(p){p.isLightProbeGrid?s.push(p):e.push(p)}function a(p){n.push(p)}function l(){t.setup(e),s.sort((p,f)=>p.priority-f.priority||p.id-f.id)}function c(p){t.setupView(e,p)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function s_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Jd(i),t.set(s,[a])):r>=o.length?(a=new Jd(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var r_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,o_=`uniform sampler2D shadow_pass;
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
}`,a_=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],l_=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],$d=new re,Zr=new C,dh=new C;function c_(i,t,e){let n=new ss,s=new pt,r=new pt,o=new me,a=new ha,l=new ua,c={},h=e.maxTextureSize,p={[Ui]:je,[je]:Ui,[_e]:_e},f=new $t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:r_,fragmentShader:o_}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let v=new ne;v.setAttribute("position",new Oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new qt(v,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hr;let g=this.type;this.render=function(x,d,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||x.length===0)return;this.type===ku&&(Xt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Hr);let R=i.getRenderTarget(),A=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),L=i.state;L.setBlending(ds),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let N=g!==this.type;N&&d.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(O=>O.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,O=x.length;D<O;D++){let k=x[D],U=k.shadow;if(U===void 0){Xt("WebGLShadowMap:",k,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let V=U.getFrameExtents();s.multiply(V),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/V.x),s.x=r.x*V.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/V.y),s.y=r.y*V.y,U.mapSize.y=r.y));let H=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=H,U.map===null||N===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===qs){if(k.isPointLight){Xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Je(s.x,s.y,{format:Oi,type:Cn,minFilter:Ze,magFilter:Ze,generateMipmaps:!1}),U.map.texture.name=k.name+".shadowMap",U.map.depthTexture=new wn(s.x,s.y,Rn),U.map.depthTexture.name=k.name+".shadowMapDepth",U.map.depthTexture.format=ni,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Re,U.map.depthTexture.magFilter=Re}else k.isPointLight?(U.map=new $r(s.x),U.map.depthTexture=new br(s.x,fn)):(U.map=new Je(s.x,s.y),U.map.depthTexture=new wn(s.x,s.y,fn)),U.map.depthTexture.name=k.name+".shadowMap",U.map.depthTexture.format=ni,this.type===Hr?(U.map.depthTexture.compareFunction=H?$c:Jc,U.map.depthTexture.minFilter=Ze,U.map.depthTexture.magFilter=Ze):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Re,U.map.depthTexture.magFilter=Re);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let G=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();k.isPointLight!==!0&&U.updateMatrices(k,b);let it=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:b.layers;for(let ot=0;ot<G;ot++){let gt=U.getCamera(ot);if(k.isPointLight){let Y=U.camera,st=U.matrix,J=k.distance||Y.far;J!==Y.far&&(Y.far=J,Y.updateProjectionMatrix()),Zr.setFromMatrixPosition(k.matrixWorld),Y.position.copy(Zr),dh.copy(Y.position),dh.add(a_[ot]),Y.up.copy(l_[ot]),Y.lookAt(dh),Y.updateMatrixWorld(),st.makeTranslation(-Zr.x,-Zr.y,-Zr.z),$d.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),U._frustum.setFromProjectionMatrix($d,Y.coordinateSystem,Y.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,ot),i.clear();else{ot===0&&(i.setRenderTarget(U.map),i.clear());let Y=U.getViewport(ot);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),L.viewport(o)}n=U.getFrustum(ot),_(d,b,gt,k,it,this.type)}U.isPointLightShadow!==!0&&this.type===qs&&y(U,b),U.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(R,A,P)};function y(x,d){let b=t.update(M);f.defines.VSM_SAMPLES!==x.blurSamples&&(f.defines.VSM_SAMPLES=x.blurSamples,u.defines.VSM_SAMPLES=x.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),x.mapPass===null?x.mapPass=new Je(s.x,s.y,{format:Oi,type:Cn}):(x.mapPass.width!==x.map.width||x.mapPass.height!==x.map.height)&&x.mapPass.setSize(x.map.width,x.map.height),f.uniforms.shadow_pass.value=x.map.depthTexture,f.uniforms.resolution.value.set(x.map.width,x.map.height),f.uniforms.radius.value=x.radius,i.setRenderTarget(x.mapPass),i.clear(),i.renderBufferDirect(d,null,b,f,M,null),u.uniforms.shadow_pass.value=x.mapPass.texture,u.uniforms.resolution.value.set(x.map.width,x.map.height),u.uniforms.radius.value=x.radius,i.setRenderTarget(x.map),i.clear(),i.renderBufferDirect(d,null,b,u,M,null)}function w(x,d,b,R){let A=null,P=b.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(P!==void 0)A=P;else if(A=b.isPointLight===!0?l:a,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let L=A.uuid,N=d.uuid,D=c[L];D===void 0&&(D={},c[L]=D);let O=D[N];O===void 0&&(O=A.clone(),D[N]=O,d.addEventListener("dispose",S)),A=O}if(A.visible=d.visible,A.wireframe=d.wireframe,R===qs?A.side=d.shadowSide!==null?d.shadowSide:d.side:A.side=d.shadowSide!==null?d.shadowSide:p[d.side],A.alphaMap=d.alphaMap,A.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,A.map=d.map,A.clipShadows=d.clipShadows,A.clippingPlanes=d.clippingPlanes,A.clipIntersection=d.clipIntersection,A.displacementMap=d.displacementMap,A.displacementScale=d.displacementScale,A.displacementBias=d.displacementBias,A.wireframeLinewidth=d.wireframeLinewidth,A.linewidth=d.linewidth,b.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let L=i.properties.get(A);L.light=b}return A}function _(x,d,b,R,A,P){if(x.visible===!1)return;if(x.layers.test(A)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&P===qs)&&(!x.frustumCulled||x.intersectsFrustum(n))){x.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,x.matrixWorld);let D=t.update(x),O=x.material;if(Array.isArray(O)){let k=D.groups;for(let U=0,V=k.length;U<V;U++){let H=k[U],G=O[H.materialIndex];if(G&&G.visible){let it=w(x,G,R,P);x.onBeforeShadow(i,x,d,b,D,it,H),i.renderBufferDirect(b,null,D,it,x,H),x.onAfterShadow(i,x,d,b,D,it,H)}}}else if(O.visible){let k=w(x,O,R,P);x.onBeforeShadow(i,x,d,b,D,k,null),i.renderBufferDirect(b,null,D,k,x,null),x.onAfterShadow(i,x,d,b,D,k,null)}}let N=x.children;for(let D=0,O=N.length;D<O;D++)_(N[D],d,b,R,A,P)}function S(x){x.target.removeEventListener("dispose",S);for(let b in c){let R=c[b],A=x.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function h_(i,t){function e(){let F=!1,Q=new me,lt=null,mt=new me(0,0,0,0);return{setMask:function(wt){lt!==wt&&!F&&(i.colorMask(wt,wt,wt,wt),lt=wt)},setLocked:function(wt){F=wt},setClear:function(wt,Tt,Wt,ct,ee){ee===!0&&(wt*=ct,Tt*=ct,Wt*=ct),Q.set(wt,Tt,Wt,ct),mt.equals(Q)===!1&&(i.clearColor(wt,Tt,Wt,ct),mt.copy(Q))},reset:function(){F=!1,lt=null,mt.set(-1,0,0,0)}}}function n(){let F=!1,Q=!1,lt=null,mt=null,wt=null;return{setReversed:function(Tt){if(Q!==Tt){let Wt=t.get("EXT_clip_control");Tt?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT),Q=Tt;let ct=wt;wt=null,this.setClear(ct)}},getReversed:function(){return Q},setTest:function(Tt){Tt?$(i.DEPTH_TEST):dt(i.DEPTH_TEST)},setMask:function(Tt){lt!==Tt&&!F&&(i.depthMask(Tt),lt=Tt)},setFunc:function(Tt){if(Q&&(Tt=yd[Tt]),mt!==Tt){switch(Tt){case Ho:i.depthFunc(i.NEVER);break;case ko:i.depthFunc(i.ALWAYS);break;case Vo:i.depthFunc(i.LESS);break;case Us:i.depthFunc(i.LEQUAL);break;case Go:i.depthFunc(i.EQUAL);break;case Wo:i.depthFunc(i.GEQUAL);break;case Xo:i.depthFunc(i.GREATER);break;case qo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}mt=Tt}},setLocked:function(Tt){F=Tt},setClear:function(Tt){wt!==Tt&&(wt=Tt,Q&&(Tt=1-Tt),i.clearDepth(Tt))},reset:function(){F=!1,lt=null,mt=null,wt=null,Q=!1}}}function s(){let F=!1,Q=null,lt=null,mt=null,wt=null,Tt=null,Wt=null,ct=null,ee=null;return{setTest:function(zt){F||(zt?$(i.STENCIL_TEST):dt(i.STENCIL_TEST))},setMask:function(zt){Q!==zt&&!F&&(i.stencilMask(zt),Q=zt)},setFunc:function(zt,At,se){(lt!==zt||mt!==At||wt!==se)&&(i.stencilFunc(zt,At,se),lt=zt,mt=At,wt=se)},setOp:function(zt,At,se){(Tt!==zt||Wt!==At||ct!==se)&&(i.stencilOp(zt,At,se),Tt=zt,Wt=At,ct=se)},setLocked:function(zt){F=zt},setClear:function(zt){ee!==zt&&(i.clearStencil(zt),ee=zt)},reset:function(){F=!1,Q=null,lt=null,mt=null,wt=null,Tt=null,Wt=null,ct=null,ee=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},p={},f={},u=new WeakMap,v=[],M=null,m=!1,g=null,y=null,w=null,_=null,S=null,x=null,d=null,b=new fe(0,0,0),R=0,A=!1,P=null,L=null,N=null,D=null,O=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,V=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(H)[1]),U=V>=1):H.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),U=V>=2);let G=null,it={},ot=i.getParameter(i.SCISSOR_BOX),gt=i.getParameter(i.VIEWPORT),Y=new me().fromArray(ot),st=new me().fromArray(gt);function J(F,Q,lt,mt){let wt=new Uint8Array(4),Tt=i.createTexture();i.bindTexture(F,Tt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Wt=0;Wt<lt;Wt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,mt,0,i.RGBA,i.UNSIGNED_BYTE,wt):i.texImage2D(Q+Wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,wt);return Tt}let K={};K[i.TEXTURE_2D]=J(i.TEXTURE_2D,i.TEXTURE_2D,1),K[i.TEXTURE_CUBE_MAP]=J(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[i.TEXTURE_2D_ARRAY]=J(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),K[i.TEXTURE_3D]=J(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(i.DEPTH_TEST),o.setFunc(Us),ft(!1),Ut(Ac),$(i.CULL_FACE),rt(ds);function $(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function dt(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function Et(F,Q){return F===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===Q&&f[i.READ_FRAMEBUFFER]===Q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Q),f[i.DRAW_FRAMEBUFFER]=Q,f[i.READ_FRAMEBUFFER]=Q,!0):f[F]===Q?!1:(i.bindFramebuffer(F,Q),f[F]=Q,!0)}function ht(F){return F===i.FRAMEBUFFER&&(F=i.DRAW_FRAMEBUFFER),f[F]||null}function It(F,Q){let lt=v,mt=!1;if(F){lt=u.get(Q),lt===void 0&&(lt=[],u.set(Q,lt));let wt=F.textures;if(lt.length!==wt.length||lt[0]!==i.COLOR_ATTACHMENT0){for(let Tt=0,Wt=wt.length;Tt<Wt;Tt++)lt[Tt]=i.COLOR_ATTACHMENT0+Tt;lt.length=wt.length,mt=!0}}else lt[0]!==i.BACK&&(lt[0]=i.BACK,mt=!0);mt&&i.drawBuffers(lt)}function jt(F){return M!==F?(i.useProgram(F),M=F,!0):!1}let j={[ps]:i.FUNC_ADD,[Gu]:i.FUNC_SUBTRACT,[Wu]:i.FUNC_REVERSE_SUBTRACT};j[Xu]=i.MIN,j[qu]=i.MAX;let ut={[Yu]:i.ZERO,[Ku]:i.ONE,[Zu]:i.SRC_COLOR,[Pc]:i.SRC_ALPHA,[ed]:i.SRC_ALPHA_SATURATE,[Qu]:i.DST_COLOR,[$u]:i.DST_ALPHA,[Ju]:i.ONE_MINUS_SRC_COLOR,[Ic]:i.ONE_MINUS_SRC_ALPHA,[td]:i.ONE_MINUS_DST_COLOR,[ju]:i.ONE_MINUS_DST_ALPHA,[nd]:i.CONSTANT_COLOR,[id]:i.ONE_MINUS_CONSTANT_COLOR,[sd]:i.CONSTANT_ALPHA,[rd]:i.ONE_MINUS_CONSTANT_ALPHA};function rt(F,Q,lt,mt,wt,Tt,Wt,ct,ee,zt){if(F===ds){m===!0&&(dt(i.BLEND),m=!1);return}if(m===!1&&($(i.BLEND),m=!0),F!==Vu){if(F!==g||zt!==A){if((y!==ps||S!==ps)&&(i.blendEquation(i.FUNC_ADD),y=ps,S=ps),zt)switch(F){case Ys:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fs:i.blendFunc(i.ONE,i.ONE);break;case Rc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Cc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Gt("WebGLState: Invalid blending: ",F);break}else switch(F){case Ys:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Rc:Gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Cc:Gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Gt("WebGLState: Invalid blending: ",F);break}w=null,_=null,x=null,d=null,b.set(0,0,0),R=0,g=F,A=zt}return}wt=wt||Q,Tt=Tt||lt,Wt=Wt||mt,(Q!==y||wt!==S)&&(i.blendEquationSeparate(j[Q],j[wt]),y=Q,S=wt),(lt!==w||mt!==_||Tt!==x||Wt!==d)&&(i.blendFuncSeparate(ut[lt],ut[mt],ut[Tt],ut[Wt]),w=lt,_=mt,x=Tt,d=Wt),(ct.equals(b)===!1||ee!==R)&&(i.blendColor(ct.r,ct.g,ct.b,ee),b.copy(ct),R=ee),g=F,A=!1}function yt(F,Q){F.side===_e?dt(i.CULL_FACE):$(i.CULL_FACE);let lt=F.side===je;Q&&(lt=!lt),ft(lt),F.blending===Ys&&F.transparent===!1?rt(ds):rt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let mt=F.stencilWrite;a.setTest(mt),mt&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),te(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?$(i.SAMPLE_ALPHA_TO_COVERAGE):dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ft(F){P!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),P=F)}function Ut(F){F!==zu?($(i.CULL_FACE),F!==L&&(F===Ac?i.cullFace(i.BACK):F===Hu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):dt(i.CULL_FACE),L=F}function Lt(F){F!==N&&(U&&i.lineWidth(F),N=F)}function te(F,Q,lt){F?($(i.POLYGON_OFFSET_FILL),(D!==Q||O!==lt)&&(D=Q,O=lt,o.getReversed()&&(Q=-Q,lt=-lt),i.polygonOffset(Q,lt))):dt(i.POLYGON_OFFSET_FILL)}function Qt(F){F?$(i.SCISSOR_TEST):dt(i.SCISSOR_TEST)}function de(F){F===void 0&&(F=i.TEXTURE0+k-1),G!==F&&(i.activeTexture(F),G=F)}function B(F,Q,lt){lt===void 0&&(G===null?lt=i.TEXTURE0+k-1:lt=G);let mt=it[lt];mt===void 0&&(mt={type:void 0,texture:void 0},it[lt]=mt),(mt.type!==F||mt.texture!==Q)&&(G!==lt&&(i.activeTexture(lt),G=lt),i.bindTexture(F,Q||K[F]),mt.type=F,mt.texture=Q)}function Ce(){let F=it[G];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function le(){try{i.compressedTexImage2D(...arguments)}catch(F){Gt("WebGLState:",F)}}function Me(){try{i.compressedTexImage3D(...arguments)}catch(F){Gt("WebGLState:",F)}}function vt(){try{i.texSubImage2D(...arguments)}catch(F){Gt("WebGLState:",F)}}function Ne(){try{i.texSubImage3D(...arguments)}catch(F){Gt("WebGLState:",F)}}function Vt(){try{i.compressedTexSubImage2D(...arguments)}catch(F){Gt("WebGLState:",F)}}function Zt(){try{i.compressedTexSubImage3D(...arguments)}catch(F){Gt("WebGLState:",F)}}function I(){try{i.texStorage2D(...arguments)}catch(F){Gt("WebGLState:",F)}}function E(){try{i.texStorage3D(...arguments)}catch(F){Gt("WebGLState:",F)}}function W(){try{i.texImage2D(...arguments)}catch(F){Gt("WebGLState:",F)}}function at(){try{i.texImage3D(...arguments)}catch(F){Gt("WebGLState:",F)}}function nt(F){return p[F]!==void 0?p[F]:i.getParameter(F)}function xt(F,Q){p[F]!==Q&&(i.pixelStorei(F,Q),p[F]=Q)}function Mt(F){Y.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),Y.copy(F))}function tt(F){st.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),st.copy(F))}function et(F,Q){let lt=c.get(Q);lt===void 0&&(lt=new WeakMap,c.set(Q,lt));let mt=lt.get(F);mt===void 0&&(mt=i.getUniformBlockIndex(Q,F.name),i.uniformBlockBinding(Q,mt,mt),lt.set(F,mt))}function _t(F,Q,lt){let wt=c.get(Q).get(F);l[wt]!==lt&&(i.bindBufferBase(i.UNIFORM_BUFFER,wt,lt),l[wt]=lt)}function Dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},p={},G=null,it={},f={},l={},u=new WeakMap,v=[],M=null,m=!1,g=null,y=null,w=null,_=null,S=null,x=null,d=null,b=new fe(0,0,0),R=0,A=!1,P=null,L=null,N=null,D=null,O=null,Y.set(0,0,i.canvas.width,i.canvas.height),st.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:$,disable:dt,bindFramebuffer:Et,getBoundFramebuffer:ht,drawBuffers:It,useProgram:jt,setBlending:rt,setMaterial:yt,setFlipSided:ft,setCullFace:Ut,setLineWidth:Lt,setPolygonOffset:te,setScissorTest:Qt,activeTexture:de,bindTexture:B,unbindTexture:Ce,compressedTexImage2D:le,compressedTexImage3D:Me,texImage2D:W,texImage3D:at,pixelStorei:xt,getParameter:nt,updateUBOMapping:et,uniformBlockBinding:_t,texStorage2D:I,texStorage3D:E,texSubImage2D:vt,texSubImage3D:Ne,compressedTexSubImage2D:Vt,compressedTexSubImage3D:Zt,scissor:Mt,viewport:tt,reset:Dt}}function u_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,h=new WeakMap,p=new Set,f,u=new WeakMap,v=new Set,M=new FinalizationRegistry(I=>v.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,E){return m?new OffscreenCanvas(I,E):vr("canvas")}function y(I,E,W){let at=1,nt=Zt(I);if((nt.width>W||nt.height>W)&&(at=W/Math.max(nt.width,nt.height)),at<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let xt=Math.floor(at*nt.width),Mt=Math.floor(at*nt.height);f===void 0&&(f=g(xt,Mt));let tt=E?g(xt,Mt):f;return tt.width=xt,tt.height=Mt,tt.getContext("2d").drawImage(I,0,0,xt,Mt),Xt("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+xt+"x"+Mt+")."),tt}else return"data"in I&&Xt("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),I;return I}function w(I){return I.type===Rn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function _(I){i.generateMipmap(I)}function S(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(I,E,W,at,nt,xt=!1){if(I!==null){if(i[I]!==void 0)return i[I];Xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Mt;at&&(Mt=t.get("EXT_texture_norm16"),Mt||Xt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=E;if(E===i.RED&&(W===i.FLOAT&&(tt=i.R32F),W===i.HALF_FLOAT&&(tt=i.R16F),W===i.UNSIGNED_BYTE&&(tt=i.R8),W===i.UNSIGNED_SHORT&&Mt&&(tt=Mt.R16_EXT),W===i.SHORT&&Mt&&(tt=Mt.R16_SNORM_EXT)),E===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(tt=i.R8UI),W===i.UNSIGNED_SHORT&&(tt=i.R16UI),W===i.UNSIGNED_INT&&(tt=i.R32UI),W===i.BYTE&&(tt=i.R8I),W===i.SHORT&&(tt=i.R16I),W===i.INT&&(tt=i.R32I)),E===i.RG&&(W===i.FLOAT&&(tt=i.RG32F),W===i.HALF_FLOAT&&(tt=i.RG16F),W===i.UNSIGNED_BYTE&&(tt=i.RG8),W===i.UNSIGNED_SHORT&&Mt&&(tt=Mt.RG16_EXT),W===i.SHORT&&Mt&&(tt=Mt.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(tt=i.RG8UI),W===i.UNSIGNED_SHORT&&(tt=i.RG16UI),W===i.UNSIGNED_INT&&(tt=i.RG32UI),W===i.BYTE&&(tt=i.RG8I),W===i.SHORT&&(tt=i.RG16I),W===i.INT&&(tt=i.RG32I)),E===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),W===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),W===i.UNSIGNED_INT&&(tt=i.RGB32UI),W===i.BYTE&&(tt=i.RGB8I),W===i.SHORT&&(tt=i.RGB16I),W===i.INT&&(tt=i.RGB32I)),E===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),W===i.UNSIGNED_INT&&(tt=i.RGBA32UI),W===i.BYTE&&(tt=i.RGBA8I),W===i.SHORT&&(tt=i.RGBA16I),W===i.INT&&(tt=i.RGBA32I)),E===i.RGB&&(W===i.UNSIGNED_SHORT&&Mt&&(tt=Mt.RGB16_EXT),W===i.SHORT&&Mt&&(tt=Mt.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(tt=i.R11F_G11F_B10F)),E===i.RGBA){let et=xt?mr:ue.getTransfer(nt);W===i.FLOAT&&(tt=i.RGBA32F),W===i.HALF_FLOAT&&(tt=i.RGBA16F),W===i.UNSIGNED_BYTE&&(tt=et===xe?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&Mt&&(tt=Mt.RGBA16_EXT),W===i.SHORT&&Mt&&(tt=Mt.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function d(I,E){let W;return I?E===null||E===fn||E===ms?W=i.DEPTH24_STENCIL8:E===Rn?W=i.DEPTH32F_STENCIL8:E===Ks&&(W=i.DEPTH24_STENCIL8,Xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===fn||E===ms?W=i.DEPTH_COMPONENT24:E===Rn?W=i.DEPTH_COMPONENT32F:E===Ks&&(W=i.DEPTH_COMPONENT16),W}function b(I,E){return w(I)===!0||I.isFramebufferTexture&&I.minFilter!==Re&&I.minFilter!==Ze?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function R(I){let E=new WeakRef(I);n.get(I).__ref=E,v.add(E),M.register(I,E,E)}function A(I){let E=n.get(I).__ref;E!==void 0&&(v.delete(E),M.unregister(E))}function P(I){N(I.target)}function L(I){D(I.target)}function N(I){I.removeEventListener("dispose",P),A(I),k(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&p.delete(I)}function D(I){I.removeEventListener("dispose",L),A(I),V(I)}function O(){for(let I of v){let E=I.deref();E!==void 0&&(E.isRenderTarget===!0?D(E):N(E))}v.clear(),p.clear()}function k(I){let E=n.get(I);if(E.__webglInit===void 0)return;let W=I.source,at=u.get(W);if(at){let nt=at[E.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&U(I),Object.keys(at).length===0&&u.delete(W)}n.remove(I)}function U(I){let E=n.get(I);i.deleteTexture(E.__webglTexture);let W=I.source,at=u.get(W);delete at[E.__cacheKey],o.memory.textures--}function V(I){let E=n.get(I);E.__depthDisposeCallback&&E.__depthDisposeCallback();let W=I.depthTexture;if(W&&W.renderTarget===I&&N(W),I.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(E.__webglFramebuffer[nt]))for(let xt=0;xt<E.__webglFramebuffer[nt].length;xt++)i.deleteFramebuffer(E.__webglFramebuffer[nt][xt]);else i.deleteFramebuffer(E.__webglFramebuffer[nt]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[nt])}else{if(Array.isArray(E.__webglFramebuffer))for(let nt=0;nt<E.__webglFramebuffer.length;nt++)i.deleteFramebuffer(E.__webglFramebuffer[nt]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let nt=0;nt<E.__webglColorRenderbuffer.length;nt++)E.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[nt]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let at=I.textures;for(let nt=0,xt=at.length;nt<xt;nt++){let Mt=n.get(at[nt]);Mt.__webglTexture&&(i.deleteTexture(Mt.__webglTexture),o.memory.textures--),n.remove(at[nt])}n.remove(I)}let H=0;function G(){H=0}function it(){return H}function ot(I){H=I}function gt(){let I=H;return I>=s.maxTextures&&Xt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,I}function Y(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.mipmapsAutoUpdate),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function st(I,E){let W=n.get(I);if(I.isVideoTexture&&Ne(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&W.__version!==I.version){let at=I.image;if(at===null)Xt("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)Xt("WebGLRenderer: Texture marked for update but image is incomplete");else{rt(W,I,E);return}}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+E)}function J(I,E){let W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){rt(W,I,E);return}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+E)}function K(I,E){let W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){rt(W,I,E);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+E)}function $(I,E){let W=n.get(I);if(I.version>0&&W.__version!==I.version){yt(W,I,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+E)}let dt={[Yo]:i.REPEAT,[ti]:i.CLAMP_TO_EDGE,[Ko]:i.MIRRORED_REPEAT},Et={[Re]:i.NEAREST,[wa]:i.NEAREST_MIPMAP_NEAREST,[kc]:i.NEAREST_MIPMAP_LINEAR,[Ze]:i.LINEAR,[ld]:i.LINEAR_MIPMAP_NEAREST,[_i]:i.LINEAR_MIPMAP_LINEAR},ht={[dd]:i.NEVER,[jc]:i.ALWAYS,[fd]:i.LESS,[Jc]:i.LEQUAL,[pd]:i.EQUAL,[$c]:i.GEQUAL,[md]:i.GREATER,[gd]:i.NOTEQUAL};function It(I,E){let W=E.magFilter,at=E.minFilter;if(E.type===Rn&&E.format!==ni&&E.format!==si&&t.has("OES_texture_float_linear")===!1&&((W!==Re||at!==Re&&at!==wa)&&ei("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Re,at=at!==Re&&at!==Ze&&E.mipmaps.length>0?wa:Re),i.texParameteri(I,i.TEXTURE_WRAP_S,dt[E.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,dt[E.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,dt[E.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Et[W]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Et[at]),E.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,ht[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Re||E.minFilter!==kc&&E.minFilter!==_i||E.type===Rn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let nt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function jt(I,E){let W=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",P),R(E));let at=E.source,nt=u.get(at);nt===void 0&&(nt={},u.set(at,nt));let xt=Y(E);if(xt!==I.__cacheKey){nt[xt]===void 0&&(nt[xt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),nt[xt].usedTimes++;let Mt=nt[I.__cacheKey];Mt!==void 0&&(nt[I.__cacheKey].usedTimes--,Mt.usedTimes===0&&U(E)),I.__cacheKey=xt,I.__webglTexture=nt[xt].texture}return W}function j(I,E,W){return Math.floor(Math.floor(I/W)/E)}function ut(I,E,W,at){let xt=I.updateRanges;if(xt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,W,at,E.data);else{xt.sort((Dt,F)=>Dt.start-F.start);let Mt=0;for(let Dt=1;Dt<xt.length;Dt++){let F=xt[Mt],Q=xt[Dt],lt=F.start+F.count,mt=j(Q.start,E.width,4),wt=j(F.start,E.width,4);Q.start<=lt+1&&mt===wt&&j(Q.start+Q.count-1,E.width,4)===mt?F.count=Math.max(F.count,Q.start+Q.count-F.start):(++Mt,xt[Mt]=Q)}xt.length=Mt+1;let tt=e.getParameter(i.UNPACK_ROW_LENGTH),et=e.getParameter(i.UNPACK_SKIP_PIXELS),_t=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let Dt=0,F=xt.length;Dt<F;Dt++){let Q=xt[Dt],lt=Math.floor(Q.start/4),mt=Math.ceil(Q.count/4),wt=lt%E.width,Tt=Math.floor(lt/E.width),Wt=mt,ct=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,wt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Tt),e.texSubImage2D(i.TEXTURE_2D,0,wt,Tt,Wt,ct,W,at,E.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,tt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,et),e.pixelStorei(i.UNPACK_SKIP_ROWS,_t)}}function rt(I,E,W){let at=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(at=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(at=i.TEXTURE_3D);let nt=jt(I,E),xt=E.source;e.bindTexture(at,I.__webglTexture,i.TEXTURE0+W);let Mt=n.get(xt);if(xt.version!==Mt.__version||nt===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ct=ue.getPrimaries(ue.workingColorSpace),ee=E.colorSpace===yi?null:ue.getPrimaries(E.colorSpace),zt=E.colorSpace===yi||ct===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let et=y(E.image,!1,s.maxTextureSize);et=Vt(E,et);let _t=r.convert(E.format,E.colorSpace),Dt=r.convert(E.type),F=x(E.internalFormat,_t,Dt,E.normalized,E.colorSpace,E.isVideoTexture);It(at,E);let Q,lt=E.mipmaps,mt=E.isVideoTexture!==!0,wt=Mt.__version===void 0||nt===!0,Tt=xt.dataReady,Wt=b(E,et);if(E.isDepthTexture)F=d(E.format===si,E.type),wt&&(mt?e.texStorage2D(i.TEXTURE_2D,1,F,et.width,et.height):e.texImage2D(i.TEXTURE_2D,0,F,et.width,et.height,0,_t,Dt,null));else if(E.isDataTexture)if(lt.length>0){mt&&wt&&e.texStorage2D(i.TEXTURE_2D,Wt,F,lt[0].width,lt[0].height);for(let ct=0,ee=lt.length;ct<ee;ct++)Q=lt[ct],mt?Tt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,Q.width,Q.height,_t,Dt,Q.data):e.texImage2D(i.TEXTURE_2D,ct,F,Q.width,Q.height,0,_t,Dt,Q.data);E.generateMipmaps=!1}else mt?(wt&&e.texStorage2D(i.TEXTURE_2D,Wt,F,et.width,et.height),Tt&&ut(E,et,_t,Dt)):e.texImage2D(i.TEXTURE_2D,0,F,et.width,et.height,0,_t,Dt,et.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){mt&&wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Wt,F,lt[0].width,lt[0].height,et.depth);for(let ct=0,ee=lt.length;ct<ee;ct++)if(Q=lt[ct],E.format!==Pn)if(_t!==null)if(mt){if(Tt)if(E.layerUpdates.size>0){let zt=rh(Q.width,Q.height,E.format,E.type);for(let At of E.layerUpdates){let se=Q.data.subarray(At*zt/Q.data.BYTES_PER_ELEMENT,(At+1)*zt/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,At,Q.width,Q.height,1,_t,se)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,Q.width,Q.height,et.depth,_t,Q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ct,F,Q.width,Q.height,et.depth,0,Q.data,0,0);else Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else mt?Tt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,Q.width,Q.height,et.depth,_t,Dt,Q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ct,F,Q.width,Q.height,et.depth,0,_t,Dt,Q.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{mt&&wt&&e.texStorage2D(i.TEXTURE_2D,Wt,F,lt[0].width,lt[0].height);for(let ct=0,ee=lt.length;ct<ee;ct++)Q=lt[ct],E.format!==Pn?_t!==null?mt?Tt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ct,0,0,Q.width,Q.height,_t,Q.data):e.compressedTexImage2D(i.TEXTURE_2D,ct,F,Q.width,Q.height,0,Q.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):mt?Tt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,Q.width,Q.height,_t,Dt,Q.data):e.texImage2D(i.TEXTURE_2D,ct,F,Q.width,Q.height,0,_t,Dt,Q.data)}else if(E.isDataArrayTexture)if(mt){if(wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Wt,F,et.width,et.height,et.depth),Tt)if(E.layerUpdates.size>0){let ct=rh(et.width,et.height,E.format,E.type);for(let ee of E.layerUpdates){let zt=et.data.subarray(ee*ct/et.data.BYTES_PER_ELEMENT,(ee+1)*ct/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ee,et.width,et.height,1,_t,Dt,zt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,_t,Dt,et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,F,et.width,et.height,et.depth,0,_t,Dt,et.data);else if(E.isData3DTexture)mt?(wt&&e.texStorage3D(i.TEXTURE_3D,Wt,F,et.width,et.height,et.depth),Tt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,_t,Dt,et.data)):e.texImage3D(i.TEXTURE_3D,0,F,et.width,et.height,et.depth,0,_t,Dt,et.data);else if(E.isFramebufferTexture){if(wt)if(mt)e.texStorage2D(i.TEXTURE_2D,Wt,F,et.width,et.height);else{let ct=et.width,ee=et.height;for(let zt=0;zt<Wt;zt++)e.texImage2D(i.TEXTURE_2D,zt,F,ct,ee,0,_t,Dt,null),ct>>=1,ee>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ct=i.canvas;if(ct.getAttribute("content")!=="drawable"&&ct.setAttribute("content","drawable"),et.hasAttribute("drawable")||et.setAttribute("drawable",""),et.parentNode!==ct){ct.appendChild(et),p.add(E),ct.onpaint=se=>{let Ue=se.changedElements;for(let Vn of p)Ue.includes(Vn.image)&&(Vn.needsUpdate=!0)},ct.requestPaint();return}let ee;try{ee=ct.getElementImageDefaultSize(et)}catch(se){if(se.name!=="InvalidStateError")throw se;ct.requestPaint();return}let zt=Math.ceil(ee.width),At=Math.ceil(ee.height);if(zt===0||At===0)return;(wt||I.__width!==zt||I.__height!==At)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,zt,At,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=zt,I.__height=At),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,et,{width:zt,height:At}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(lt.length>0){if(mt&&wt){let ct=Zt(lt[0]);e.texStorage2D(i.TEXTURE_2D,Wt,F,ct.width,ct.height)}for(let ct=0,ee=lt.length;ct<ee;ct++)Q=lt[ct],mt?Tt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,_t,Dt,Q):e.texImage2D(i.TEXTURE_2D,ct,F,_t,Dt,Q);E.generateMipmaps=!1}else if(mt){if(wt){let ct=Zt(et);e.texStorage2D(i.TEXTURE_2D,Wt,F,ct.width,ct.height)}Tt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,_t,Dt,et)}else e.texImage2D(i.TEXTURE_2D,0,F,_t,Dt,et);w(E)&&E.mipmapsAutoUpdate===!0&&_(at),Mt.__version=xt.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function yt(I,E,W){if(E.image.length!==6)return;let at=jt(I,E),nt=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+W);let xt=n.get(nt);if(nt.version!==xt.__version||at===!0){e.activeTexture(i.TEXTURE0+W);let Mt=ue.getPrimaries(ue.workingColorSpace),tt=E.colorSpace===yi?null:ue.getPrimaries(E.colorSpace),et=E.colorSpace===yi||Mt===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let _t=E.isCompressedTexture||E.image[0].isCompressedTexture,Dt=E.image[0]&&E.image[0].isDataTexture,F=[];for(let At=0;At<6;At++)!_t&&!Dt?F[At]=y(E.image[At],!0,s.maxCubemapSize):F[At]=Dt?E.image[At].image:E.image[At],F[At]=Vt(E,F[At]);let Q=F[0],lt=r.convert(E.format,E.colorSpace),mt=r.convert(E.type),wt=x(E.internalFormat,lt,mt,E.normalized,E.colorSpace),Tt=E.isVideoTexture!==!0,Wt=xt.__version===void 0||at===!0,ct=nt.dataReady,ee=b(E,Q);It(i.TEXTURE_CUBE_MAP,E);let zt;if(E.isDepthTexture){if(wt=d(E.format===si,E.type),Wt)if(Tt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,wt,Q.width,Q.height);else for(let At=0;At<6;At++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,wt,Q.width,Q.height,0,lt,mt,null)}else if(_t){Tt&&Wt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ee,wt,Q.width,Q.height);for(let At=0;At<6;At++){zt=F[At].mipmaps;for(let se=0;se<zt.length;se++){let Ue=zt[se];E.format!==Pn?lt!==null?Tt?ct&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,se,0,0,Ue.width,Ue.height,lt,Ue.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,se,wt,Ue.width,Ue.height,0,Ue.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Tt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,se,0,0,Ue.width,Ue.height,lt,mt,Ue.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,se,wt,Ue.width,Ue.height,0,lt,mt,Ue.data)}}}else{if(zt=E.mipmaps,Tt&&Wt){zt.length>0&&ee++;let At=Zt(F[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ee,wt,At.width,At.height)}for(let At=0;At<6;At++)if(Dt){Tt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,F[At].width,F[At].height,lt,mt,F[At].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,wt,F[At].width,F[At].height,0,lt,mt,F[At].data);for(let se=0;se<zt.length;se++){let Vn=zt[se].image[At].image;Tt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,se+1,0,0,Vn.width,Vn.height,lt,mt,Vn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,se+1,wt,Vn.width,Vn.height,0,lt,mt,Vn.data)}}else{Tt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,lt,mt,F[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,wt,lt,mt,F[At]);for(let se=0;se<zt.length;se++){let Ue=zt[se];Tt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,se+1,0,0,lt,mt,Ue.image[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,se+1,wt,lt,mt,Ue.image[At])}}}w(E)&&E.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),xt.__version=nt.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function ft(I,E,W,at,nt,xt){let Mt=r.convert(W.format,W.colorSpace),tt=r.convert(W.type),et=x(W.internalFormat,Mt,tt,W.normalized,W.colorSpace),_t=n.get(E),Dt=n.get(W);if(Dt.__renderTarget=E,!_t.__hasExternalTextures){let F=Math.max(1,E.width>>xt),Q=Math.max(1,E.height>>xt);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,xt,et,F,Q,E.depth,0,Mt,tt,null):e.texImage2D(nt,xt,et,F,Q,0,Mt,tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),vt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,nt,Dt.__webglTexture,0,Me(E)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,at,nt,Dt.__webglTexture,xt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ut(I,E,W){if(i.bindRenderbuffer(i.RENDERBUFFER,I),E.depthBuffer){let at=E.depthTexture,nt=at&&at.isDepthTexture?at.type:null,xt=d(E.stencilBuffer,nt),Mt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;vt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me(E),xt,E.width,E.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me(E),xt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,xt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,I)}else{let at=E.textures;for(let nt=0;nt<at.length;nt++){let xt=at[nt],Mt=r.convert(xt.format,xt.colorSpace),tt=r.convert(xt.type),et=x(xt.internalFormat,Mt,tt,xt.normalized,xt.colorSpace);vt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me(E),et,E.width,E.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me(E),et,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,et,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Lt(I,E,W){let at=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=n.get(E.depthTexture);nt.__renderTarget=E;let xt=at?E.depthTexture.image[0]:E.depthTexture.image;(!nt.__webglTexture||xt.width!==E.width||xt.height!==E.height)&&(xt.width=E.width,xt.height=E.height,E.depthTexture.needsUpdate=!0),at?$(E.depthTexture,0):st(E.depthTexture,0);let Mt=nt.__webglTexture,tt=Me(E),et=at?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,_t=E.depthTexture.format===si?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===ni)vt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,et,Mt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,_t,et,Mt,0);else if(E.depthTexture.format===si)vt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,et,Mt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,_t,et,Mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function te(I){let E=n.get(I),W=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let at=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),at){let nt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,at.removeEventListener("dispose",nt)};at.addEventListener("dispose",nt),E.__depthDisposeCallback=nt}E.__boundDepthTexture=at}if(I.depthTexture&&!E.__autoAllocateDepthBuffer)if(W)for(let at=0;at<6;at++)Lt(E.__webglFramebuffer[at],I,at);else I.texture.mipmaps.length>0?Lt(E.__webglFramebuffer[0],I,0):Lt(E.__webglFramebuffer,I,0);else if(W){E.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[at]),E.__webglDepthbuffer[at]===void 0)E.__webglDepthbuffer[at]=i.createRenderbuffer(),Ut(E.__webglDepthbuffer[at],I,!1);else{let nt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=E.__webglDepthbuffer[at];i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,xt)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Ut(E.__webglDepthbuffer,I,!1);else{let nt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,xt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Qt(I,E,W){let at=n.get(I);E!==void 0&&ft(at.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&te(I)}function de(I){let E=I.texture,W=n.get(I),at=n.get(E);I.addEventListener("dispose",L),R(I);let nt=I.textures,xt=I.isWebGLCubeRenderTarget===!0,Mt=nt.length>1;if(Mt||(at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture()),at.__version=E.version,o.memory.textures++),xt){W.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(E.mipmaps.length>0){W.__webglFramebuffer[tt]=[];for(let et=0;et<E.mipmaps.length;et++)W.__webglFramebuffer[tt][et]=i.createFramebuffer()}else W.__webglFramebuffer[tt]=i.createFramebuffer()}else{if(E.mipmaps.length>0){W.__webglFramebuffer=[];for(let tt=0;tt<E.mipmaps.length;tt++)W.__webglFramebuffer[tt]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Mt)for(let tt=0,et=nt.length;tt<et;tt++){let _t=n.get(nt[tt]);_t.__webglTexture===void 0&&(_t.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&vt(I)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let tt=0;tt<nt.length;tt++){let et=nt[tt];W.__webglColorRenderbuffer[tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[tt]);let _t=r.convert(et.format,et.colorSpace),Dt=r.convert(et.type),F=x(et.internalFormat,_t,Dt,et.normalized,et.colorSpace,I.isXRRenderTarget===!0),Q=Me(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,F,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,W.__webglColorRenderbuffer[tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Ut(W.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xt){e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture),It(i.TEXTURE_CUBE_MAP,E);for(let tt=0;tt<6;tt++)if(E.mipmaps.length>0)for(let et=0;et<E.mipmaps.length;et++)ft(W.__webglFramebuffer[tt][et],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,et);else ft(W.__webglFramebuffer[tt],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);w(E)?_(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(Mt){for(let tt=0,et=nt.length;tt<et;tt++){let _t=nt[tt],Dt=n.get(_t),F=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(F=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(F,Dt.__webglTexture),It(F,_t),ft(W.__webglFramebuffer,I,_t,i.COLOR_ATTACHMENT0+tt,F,0),w(_t)&&_(F)}e.unbindTexture()}else{let tt=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(tt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,at.__webglTexture),It(tt,E),E.mipmaps.length>0)for(let et=0;et<E.mipmaps.length;et++)ft(W.__webglFramebuffer[et],I,E,i.COLOR_ATTACHMENT0,tt,et);else ft(W.__webglFramebuffer,I,E,i.COLOR_ATTACHMENT0,tt,0);w(E)?_(tt):E.mipmaps.length>0&&i.texParameteri(tt,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&te(I)}function B(I){let E=I.textures;for(let W=0,at=E.length;W<at;W++){let nt=E[W];if(w(nt)&&nt.mipmapsAutoUpdate===!0){let xt=S(I),Mt=n.get(nt).__webglTexture;e.bindTexture(xt,Mt),_(xt),e.unbindTexture()}}}let Ce=[];function le(I){if(I.samples>0){if(vt(I)===!1){let E=I.textures,W=I.width,at=I.height,nt=i.COLOR_BUFFER_BIT,xt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=n.get(I),tt=E.length>1;if(tt)for(let _t=0;_t<E.length;_t++)e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let _t=0;_t<E.length;_t++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[_t]);let Dt=n.get(E[_t]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Dt,0)}i.blitFramebuffer(0,0,W,at,0,0,W,at,nt,i.NEAREST),l===!0&&(Ce.length=0,Ce.push(i.COLOR_ATTACHMENT0+_t),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Ce.push(xt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ce))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),tt)for(let _t=0;_t<E.length;_t++){e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[_t]);let Dt=n.get(E[_t]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,Dt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let E=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Me(I){return Math.min(s.maxSamples,I.samples)}function vt(I){let E=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ne(I){let E=o.render.frame;h.get(I)!==E&&(h.set(I,E),I.update())}function Vt(I,E){let W=I.colorSpace,at=I.format,nt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||W!==Qi&&W!==yi&&(ue.getTransfer(W)===xe?(at!==Pn||nt!==An)&&Xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Gt("WebGLTextures: Unsupported texture color space:",W)),E}function Zt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=gt,this.resetTextureUnits=G,this.getTextureUnits=it,this.setTextureUnits=ot,this.setTexture2D=st,this.setTexture2DArray=J,this.setTexture3D=K,this.setTextureCube=$,this.rebindTextures=Qt,this.setupRenderTarget=de,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=vt,this.dispose=O}function d_(i,t){function e(n,s=yi){let r,o=ue.getTransfer(s);if(n===An)return i.UNSIGNED_BYTE;if(n===Ta)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Aa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Wc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Xc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Vc)return i.BYTE;if(n===Gc)return i.SHORT;if(n===Ks)return i.UNSIGNED_SHORT;if(n===Ea)return i.INT;if(n===fn)return i.UNSIGNED_INT;if(n===Rn)return i.FLOAT;if(n===Cn)return i.HALF_FLOAT;if(n===qc)return i.ALPHA;if(n===Yc)return i.RGB;if(n===Pn)return i.RGBA;if(n===ni)return i.DEPTH_COMPONENT;if(n===si)return i.DEPTH_STENCIL;if(n===Kc)return i.RED;if(n===Ra)return i.RED_INTEGER;if(n===Oi)return i.RG;if(n===Ca)return i.RG_INTEGER;if(n===Pa)return i.RGBA_INTEGER;if(n===Gr||n===Wr||n===Xr||n===qr)if(o===xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Gr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Gr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ia||n===Na||n===La||n===Da)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ia)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Na)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===La)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Da)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ua||n===Fa||n===Oa||n===Ba||n===za||n===Yr||n===Ha)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ua||n===Fa)return o===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Oa)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ba)return r.COMPRESSED_R11_EAC;if(n===za)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Yr)return r.COMPRESSED_RG11_EAC;if(n===Ha)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ka||n===Va||n===Ga||n===Wa||n===Xa||n===qa||n===Ya||n===Ka||n===Za||n===Ja||n===$a||n===ja||n===Qa||n===tl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ka)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Va)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ga)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wa)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xa)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===qa)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ya)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ka)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Za)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ja)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$a)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ja)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qa)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===tl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===el||n===nl||n===il)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===el)return o===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===nl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===il)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sl||n===rl||n===Kr||n===ol)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===sl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===rl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Kr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ol)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ms?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var f_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,p_=`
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

}`,yh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new wr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new $t({vertexShader:f_,fragmentShader:p_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new qt(new Fn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mh=class extends ii{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,p=null,f=null,u=null,v=null,M=typeof XRWebGLBinding<"u",m=new yh,g={},y=e.getContextAttributes(),w=null,_=null,S=[],x=[],d=new pt,b=null,R=null,A=new dn;A.viewport=new me;let P=new dn;P.viewport=new me;let L=[A,P],N=new Sa,D=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let st=S[Y];return st===void 0&&(st=new zs,S[Y]=st),st.getTargetRaySpace()},this.getControllerGrip=function(Y){let st=S[Y];return st===void 0&&(st=new zs,S[Y]=st),st.getGripSpace()},this.getHand=function(Y){let st=S[Y];return st===void 0&&(st=new zs,S[Y]=st),st.getHandSpace()};function k(Y){let st=x.indexOf(Y.inputSource);if(st===-1)return;let J=S[st];J!==void 0&&(J.update(Y.inputSource,Y.frame,c||o),J.dispatchEvent({type:Y.type,data:Y.inputSource}))}function U(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",V);for(let Y=0;Y<S.length;Y++){let st=x[Y];st!==null&&(x[Y]=null,S[Y].disconnect(st))}D=null,O=null,m.reset();for(let Y in g)delete g[Y];if(t.setRenderTarget(w),u=null,f=null,p=null,s=null,_=null,gt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(d.width,d.height,!1),R!==null){let Y=R.camera;Y.fov=R.fov,Y.zoom=R.zoom,Y.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&Xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return p===null&&M&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",U),s.addEventListener("inputsourceschange",V),y.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(d),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,K=null,$=null;y.depth&&($=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=y.stencil?si:ni,K=y.stencil?ms:fn);let dt={colorFormat:e.RGBA8,depthFormat:$,scaleFactor:r};p=this.getBinding(),f=p.createProjectionLayer(dt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new Je(f.textureWidth,f.textureHeight,{format:Pn,type:An,depthTexture:new wn(f.textureWidth,f.textureHeight,K,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let J={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,J),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),_=new Je(u.framebufferWidth,u.framebufferHeight,{format:Pn,type:An,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),gt.setContext(s),gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V(Y){for(let st=0;st<Y.removed.length;st++){let J=Y.removed[st],K=x.indexOf(J);K>=0&&(x[K]=null,S[K].disconnect(J))}for(let st=0;st<Y.added.length;st++){let J=Y.added[st],K=x.indexOf(J);if(K===-1){for(let dt=0;dt<S.length;dt++)if(dt>=x.length){x.push(J),K=dt;break}else if(x[dt]===null){x[dt]=J,K=dt;break}if(K===-1)break}let $=S[K];$&&$.connect(J)}}function H(Y,st){st===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(st.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let st=Y.near,J=Y.far;m.texture!==null&&(m.depthNear>0&&(st=m.depthNear),m.depthFar>0&&(J=m.depthFar)),N.near=P.near=A.near=st,N.far=P.far=A.far=J,(D!==N.near||O!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),D=N.near,O=N.far),N.layers.mask=Y.layers.mask|6,A.layers.mask=N.layers.mask&-5,P.layers.mask=N.layers.mask&-3;let K=Y.parent,$=N.cameras;H(N,K);for(let dt=0;dt<$.length;dt++)H($[dt],K);N.projectionMatrix.copy(A.projectionMatrix),N.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&Y.isPerspectiveCamera&&(R={camera:Y,fov:Y.fov,zoom:Y.zoom}),G(Y,N,K)};function G(Y,st,J){J===null?Y.matrix.copy(st.matrixWorld):(Y.matrix.copy(J.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(st.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(st.projectionMatrix),Y.projectionMatrixInverse.copy(st.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Jo*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(Y){return g[Y]};let it=null;function ot(Y,st){if(h=st.getViewerPose(c||o),v=st,h!==null){let J=h.views;u!==null&&(t.setRenderTargetFramebuffer(_,u.framebuffer),t.setRenderTarget(_));let K=!1;J.length!==N.cameras.length&&(N.cameras.length=0,K=!0);for(let ht=0;ht<J.length;ht++){let It=J[ht],jt=null;if(u!==null)jt=u.getViewport(It);else{let ut=p.getViewSubImage(f,It);jt=ut.viewport,ht===0&&(t.setRenderTargetTextures(_,ut.colorTexture,ut.depthStencilTexture),t.setRenderTarget(_))}let j=L[ht];j===void 0&&(j=new dn,j.layers.enable(ht),j.viewport=new me,L[ht]=j),j.matrix.fromArray(It.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(It.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(jt.x,jt.y,jt.width,jt.height),ht===0&&(N.matrix.copy(j.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),K===!0&&N.cameras.push(j)}let $=s.enabledFeatures;if($&&$.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){p=n.getBinding();let ht=p.getDepthInformation(J[0]);ht&&ht.isValid&&ht.texture&&m.init(ht,s.renderState)}if($&&$.includes("camera-access")&&M){t.state.unbindTexture(),p=n.getBinding();for(let ht=0;ht<J.length;ht++){let It=J[ht].camera;if(It){let jt=g[It];jt||(jt=new wr,g[It]=jt);let j=p.getCameraImage(It);jt.sourceTexture=j}}}}for(let J=0;J<S.length;J++){let K=x[J],$=S[J];K!==null&&$!==void 0&&$.update(K,st,c||o)}it&&it(Y,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),v=null}let gt=new jd;gt.setAnimationLoop(ot),this.setAnimationLoop=function(Y){it=Y},this.dispose=function(){}}},m_=new re,cf=new Kt;cf.set(-1,0,0,0,1,0,0,0,1);function g_(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,nh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,w,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),p(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&u(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),v(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),M(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,y,w):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===je&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===je&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),w=y.envMap,_=y.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(m_.makeRotationFromEuler(_)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(cf),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,w){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=w*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function p(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function u(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===je&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,g){g.matcap&&(m.matcap.value=g.matcap)}function M(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function v_(i,t,e,n){let s={},r={};function o(y,w){let _=w.program;n.uniformBlockBinding(y,_,s[y.id])}function a(y,w){let _=s[y.id];_===void 0&&(v(y),_=l(y),s[y.id]=_,y.addEventListener("dispose",m));let S=w.program;n.updateUBOMapping(y,S);let x=t.render.frame;r[y.id]!==x&&(c(y),r[y.id]=x)}function l(y){let w=i.createBuffer(),_=y.__size,S=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,_,S),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(y){let w=s[y.id],_=y.uniforms,S=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let x=0,d=_.length;x<d;x++){let b=_[x];if(Array.isArray(b))for(let R=0,A=b.length;R<A;R++)h(b[R],x,R,S);else h(b,x,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,w,_,S){if(f(y,w,_,S)===!0){let x=y.__offset,d=y.value;if(Array.isArray(d)){let b=0;for(let R=0;R<d.length;R++){let A=d[R],P=M(A,!0);p(A,y.__data,b),b+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else p(d,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,x,y.__data)}}function p(y,w,_){typeof y=="number"||typeof y=="boolean"?w[_]=y:y.isMatrix3?(w[_]=y.elements[0],w[_+1]=y.elements[1],w[_+2]=y.elements[2],w[_+3]=0,w[_+4]=y.elements[3],w[_+5]=y.elements[4],w[_+6]=y.elements[5],w[_+7]=0,w[_+8]=y.elements[6],w[_+9]=y.elements[7],w[_+10]=y.elements[8],w[_+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-_),_):y.toArray(w,_)}function f(y,w,_,S){let x=y.value,d=w+"_"+_;if(Array.isArray(x)){S[d]===void 0&&(S[d]=[]);let b=S[d],R=!1;for(let A=0;A<x.length;A++)u(x[A],b,A)===!0&&(R=!0);return R}return u(x,S,d)}function u(y,w,_){if(w[_]===void 0)return typeof y=="number"||typeof y=="boolean"?w[_]=y:ArrayBuffer.isView(y)?w[_]=y.slice():w[_]=y.clone(),!0;{let S=w[_];if(typeof y=="number"||typeof y=="boolean"){if(S!==y)return w[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(S.equals(y)===!1)return S.copy(y),!0}}return!1}function v(y){let w=y.uniforms,_=0,S=16;for(let d=0,b=w.length;d<b;d++){let R=Array.isArray(w[d])?w[d]:[w[d]];for(let A=0,P=R.length;A<P;A++){let L=R[A],N=Array.isArray(L.value)?L.value:[L.value],D=Array.isArray(w[d])||Array.isArray(L.value),O=_;for(let U=0,V=N.length;U<V;U++){let H=N[U],G=M(H,D),it=_%S,ot=it%G.boundary,gt=it+ot;_+=ot,gt!==0&&S-gt<G.storage&&(_+=S-gt),U===0&&(O=_),_+=G.storage}let k=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new k((_-O)/Float32Array.BYTES_PER_ELEMENT),L.__offset=O}}let x=_%S;return x>0&&(_+=S-x),y.__size=_,y.__cache={},this}function M(y,w){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?Xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):Xt("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(y){let w=y.target;w.removeEventListener("dispose",m),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:g}}var x_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ri=null;function __(){return ri===null&&(ri=new Pi(x_,16,16,Oi,Cn),ri.name="DFG_LUT",ri.minFilter=Ze,ri.magFilter=Ze,ri.wrapS=ti,ri.wrapT=ti,ri.generateMipmaps=!1,ri.needsUpdate=!0),ri}var ml=class{constructor(t={}){let{canvas:e=vd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:f=!1,outputBufferType:u=An}=t;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=o;let M=u,m=new Set([Pa,Ca,Ra]),g=new Set([An,fn,Ks,ms,Ta,Aa]),y=new Uint32Array(4),w=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,x=null,d=[],b=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=On,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,P=!1,L=null,N=null,D=null,O=null;this._outputColorSpace=Sn;let k=0,U=0,V=null,H=-1,G=null,it=new me,ot=new me,gt=null,Y=new fe(0),st=0,J=e.width,K=e.height,$=1,dt=null,Et=null,ht=new me(0,0,J,K),It=new me(0,0,J,K),jt=!1,j=new ss,ut=new ea,rt=!1,yt=!1,ft=new re,Ut=new C,Lt=new me,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qt=!1;function de(){return V===null?$:1}let B=n;function Ce(T,z){return e.getContext(T,z)}let le,Me,vt,Ne,Vt,Zt,I,E,W,at,nt,xt,Mt,tt,et,_t,Dt,F,Q,lt,mt,wt,Tt;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ee,!1),e.addEventListener("webglcontextrestored",zt,!1),e.addEventListener("webglcontextcreationerror",At,!1),B===null){let z="webgl2";if(B=Ce(z,T),B===null)throw Ce(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Wt()}catch(T){throw e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",At,!1),Gt("WebGLRenderer: "+T.message),T}function Wt(){le=new Pv(B),le.init(),mt=new d_(B,le),Me=new _v(B,le,t,mt),vt=new h_(B,le),Me.reversedDepthBuffer&&f&&vt.buffers.depth.setReversed(!0),N=B.createFramebuffer(),D=B.createFramebuffer(),O=B.createFramebuffer(),Ne=new Lv(B),Vt=new Jx,Zt=new u_(B,le,vt,Vt,Me,mt,Ne),I=new Cv(A),E=new N0(B),wt=new vv(B,E),W=new Iv(B,E,Ne,wt),at=new Uv(B,W,E,wt,Ne),F=new Dv(B,Me,Zt),et=new yv(Vt),nt=new Zx(A,I,le,Me,wt,et),xt=new g_(A,Vt),Mt=new jx,tt=new s_(le),Dt=new gv(A,I,vt,at,v,l),_t=new c_(A,at,Me),Tt=new v_(B,Ne,Me,vt),Q=new xv(B,le,Ne),lt=new Nv(B,le,Ne),Ne.programs=nt.programs,A.capabilities=Me,A.extensions=le,A.properties=Vt,A.renderLists=Mt,A.shadowMap=_t,A.state=vt,A.info=Ne}M!==An&&(R=new Ov(M,e.width,e.height,a,s,r));let ct=new Mh(A,B);this.xr=ct,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let T=le.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=le.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(T){T===void 0||T===$||($=T,this.setSize(J,K,!1))},this.getSize=function(T){return T.set(J,K)},this.setSize=function(T,z,Z=!0){if(ct.isPresenting){Xt("WebGLRenderer: Can't change size while VR device is presenting.");return}J=T,K=z,e.width=Math.floor(T*$),e.height=Math.floor(z*$),Z===!0&&(e.style.width=T+"px",e.style.height=z+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,T,z)},this.getDrawingBufferSize=function(T){return T.set(J*$,K*$).floor()},this.setDrawingBufferSize=function(T,z,Z){J=T,K=z,$=Z,e.width=Math.floor(T*Z),e.height=Math.floor(z*Z),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,T,z)},this.setEffects=function(T){if(M===An){Gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let z=0;z<T.length;z++)if(T[z].isOutputPass===!0){Xt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(it)},this.getViewport=function(T){return T.copy(ht)},this.setViewport=function(T,z,Z,X){T.isVector4?ht.set(T.x,T.y,T.z,T.w):ht.set(T,z,Z,X),vt.viewport(it.copy(ht).multiplyScalar(de()).round())},this.getScissor=function(T){return T.copy(It)},this.setScissor=function(T,z,Z,X){T.isVector4?It.set(T.x,T.y,T.z,T.w):It.set(T,z,Z,X),vt.scissor(ot.copy(It).multiplyScalar(de()).round())},this.getScissorTest=function(){return jt},this.setScissorTest=function(T){vt.setScissorTest(jt=T)},this.setOpaqueSort=function(T){dt=T},this.setTransparentSort=function(T){Et=T},this.getClearColor=function(T){return T.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(T=!0,z=!0,Z=!0){let X=0;if(T){let q=!1;if(V!==null){let St=V.texture.format;q=m.has(St)}if(q){let St=V.texture.type,Ft=g.has(St),bt=Dt.getClearColor(),Pt=Dt.getClearAlpha(),kt=bt.r,Yt=bt.g,he=bt.b;Ft?(y[0]=kt,y[1]=Yt,y[2]=he,y[3]=Pt,B.clearBufferuiv(B.COLOR,0,y)):(w[0]=kt,w[1]=Yt,w[2]=he,w[3]=Pt,B.clearBufferiv(B.COLOR,0,w))}else X|=B.COLOR_BUFFER_BIT}z&&(X|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(X|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&B.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),L=T},this.dispose=function(){e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",At,!1),R!==null&&R.dispose(),Dt.dispose(),Mt.dispose(),tt.dispose(),Zt.dispose(),Vt.dispose(),I.dispose(),at.dispose(),W.dispose(),wt.dispose(),Tt.dispose(),nt.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Kh),ct.removeEventListener("sessionend",Zh),Wi.stop()};function ee(T){T.preventDefault(),xr("WebGLRenderer: Context Lost."),P=!0}function zt(){xr("WebGLRenderer: Context Restored."),P=!1;let T=Ne.autoReset,z=_t.enabled,Z=_t.autoUpdate,X=_t.needsUpdate,q=_t.type;Wt(),Ne.autoReset=T,_t.enabled=z,_t.autoUpdate=Z,_t.needsUpdate=X,_t.type=q}function At(T){Gt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function se(T){let z=T.target;z.removeEventListener("dispose",se),Ue(z)}function Ue(T){Vn(T),Vt.remove(T)}function Vn(T){let z=Vt.get(T).programs;z!==void 0&&(z.forEach(function(Z){nt.releaseProgram(Z)}),(T.isShaderMaterial||T.isNodeMaterial)&&nt.releaseShaderCache(T))}this.renderBufferDirect=function(T,z,Z,X,q,St){z===null&&(z=te);let Ft=q.isMesh&&q.matrixWorld.determinantAffine()<0,bt=fp(T,z,Z,X,q);vt.setMaterial(X,Ft);let Pt=Z.index,kt=1;if(X.wireframe===!0){if(Pt=W.getWireframeAttribute(Z),Pt===void 0)return;kt=2}let Yt=Z.drawRange,he=Z.attributes.position,Bt=Yt.start*kt,ce=(Yt.start+Yt.count)*kt;St!==null&&(Bt=Math.max(Bt,St.start*kt),ce=Math.min(ce,(St.start+St.count)*kt)),Pt!==null?(Bt=Math.max(Bt,0),ce=Math.min(ce,Pt.count)):he!=null&&(Bt=Math.max(Bt,0),ce=Math.min(ce,he.count));let Le=ce-Bt;if(Le<0||Le===1/0)return;wt.setup(q,X,bt,Z,Pt);let we,Se=Q;if(Pt!==null&&(we=E.get(Pt),Se=lt,Se.setIndex(we)),q.isMesh)X.wireframe===!0?(vt.setLineWidth(X.wireframeLinewidth*de()),Se.setMode(B.LINES)):Se.setMode(B.TRIANGLES);else if(q.isLine){let en=X.linewidth;en===void 0&&(en=1),vt.setLineWidth(en*de()),q.isLineSegments?Se.setMode(B.LINES):q.isLineLoop?Se.setMode(B.LINE_LOOP):Se.setMode(B.LINE_STRIP)}else q.isPoints?Se.setMode(B.POINTS):q.isSprite&&Se.setMode(B.TRIANGLES);if(q.isBatchedMesh)if(le.get("WEBGL_multi_draw"))Se.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let en=q._multiDrawStarts,Ot=q._multiDrawCounts,hn=q._multiDrawCount,ve=Pt?E.get(Pt).bytesPerElement:1,Xi=Vt.get(X).currentProgram.getUniforms();for(let nn=0;nn<hn;nn++)Xi.setValue(B,"_gl_DrawID",nn),Se.render(en[nn]/ve,Ot[nn])}else if(q.isInstancedMesh)Se.renderInstances(Bt,Le,q.count);else if(Z.isInstancedBufferGeometry){let en=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ot=Math.min(Z.instanceCount,en);Se.renderInstances(Bt,Le,Ot)}else Se.render(Bt,Le)};function Yh(T,z,Z,X){L!==null&&T.isNodeMaterial&&L.setObject(X,T),rt===!0&&et.setState(T,Z,!1),T.transparent===!0&&T.side===_e&&T.forceSinglePass===!1?(T.side=je,T.needsUpdate=!0,or(T,z,X),T.side=Ui,T.needsUpdate=!0,or(T,z,X),T.side=_e):or(T,z,X)}this.compile=function(T,z,Z=null){Z===null&&(Z=T),L!==null&&L.renderStart(T,z,Z),x=tt.get(Z),x.init(z),b.push(x),Z.traverseVisible(function(q){q.isLight&&q.layers.test(z.layers)&&(x.pushLight(q),q.castShadow&&x.pushShadow(q))}),T!==Z&&T.traverseVisible(function(q){q.isLight&&q.layers.test(z.layers)&&(x.pushLight(q),q.castShadow&&x.pushShadow(q))}),x.setupLights(),L!==null&&L.updateLights(x.state.lightsArray),yt=this.localClippingEnabled,rt=et.init(this.clippingPlanes,yt),rt===!0&&et.setGlobalState(this.clippingPlanes,z),L!==null&&_t.render(x.state.shadowsArray,Z,z);let X=new Set;return T.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let St=q.material;if(St)if(Array.isArray(St))for(let Ft=0;Ft<St.length;Ft++){let bt=St[Ft];Yh(bt,Z,z,q),X.add(bt)}else Yh(St,Z,z,q),X.add(St)}),x=b.pop(),L!==null&&L.renderEnd(),X},this.compileAsync=function(T,z,Z=null){let X=this.compile(T,z,Z);return new Promise(q=>{function St(){if(X.forEach(function(Ft){let Pt=Vt.get(Ft).currentProgram;(Pt===void 0||Pt.isReady())&&X.delete(Ft)}),X.size===0){q(T);return}setTimeout(St,10)}le.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let Vl=null;function up(T){Vl&&Vl(T)}function Kh(){Wi.stop()}function Zh(){Wi.start()}let Wi=new jd;Wi.setAnimationLoop(up),typeof self<"u"&&Wi.setContext(self),this.setAnimationLoop=function(T){Vl=T,ct.setAnimationLoop(T),T===null?Wi.stop():Wi.start()},ct.addEventListener("sessionstart",Kh),ct.addEventListener("sessionend",Zh),this.render=function(T,z){if(z!==void 0&&z.isCamera!==!0){Gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;L!==null&&L.renderStart(T,z);let Z=ct.enabled===!0&&ct.isPresenting===!0,X=R!==null&&(V===null||Z)&&R.begin(A,V);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(z),z=ct.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,z,V),x=tt.get(T,b.length),x.init(z),x.state.textureUnits=Zt.getTextureUnits(),b.push(x),ft.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?ut.setFromArrayCamera(z):j.setFromProjectionMatrix(ft,Dn,z.reversedDepth),yt=this.localClippingEnabled,rt=et.init(this.clippingPlanes,yt),S=Mt.get(T,d.length),S.init(),d.push(S),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let Ft=A.xr.getDepthSensingMesh();Ft!==null&&Gl(Ft,z,-1/0,A.sortObjects)}Gl(T,z,0,A.sortObjects),S.finish(),L!==null&&L.updateLights(x.state.lightsArray),A.sortObjects===!0&&S.sort(dt,Et),Qt=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,Qt&&Dt.addToRenderList(S,T),this.info.autoReset===!0&&this.info.reset(),rt===!0&&et.beginShadows();let q=x.state.shadowsArray;if(_t.render(q,T,z),rt===!0&&et.endShadows(),(X&&R.hasRenderPass())===!1){let Ft=S.opaque,bt=S.transmissive;if(x.setupLights(),z.isArrayCamera){let Pt=z.cameras;if(bt.length>0)for(let kt=0,Yt=Pt.length;kt<Yt;kt++){let he=Pt[kt];$h(Ft,bt,T,he)}Qt&&Dt.render(T);for(let kt=0,Yt=Pt.length;kt<Yt;kt++){let he=Pt[kt];Jh(S,T,he,he.viewport)}}else bt.length>0&&$h(Ft,bt,T,z),Qt&&Dt.render(T),Jh(S,T,z)}V!==null&&U===0&&(Zt.updateMultisampleRenderTarget(V),Zt.updateRenderTargetMipmap(V)),X&&R.end(A),T.isScene===!0&&T.onAfterRender(A,T,z),wt.resetDefaultState(),H=-1,G=null,b.pop(),b.length>0?(x=b[b.length-1],Zt.setTextureUnits(x.state.textureUnits),rt===!0&&et.setGlobalState(A.clippingPlanes,x.state.camera)):x=null,d.pop(),d.length>0?S=d[d.length-1]:S=null,L!==null&&L.renderEnd()};function Gl(T,z,Z,X){if(T.visible===!1)return;if(T.layers.test(z.layers)){if(T.isGroup)Z=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(z);else if(T.isLight)x.pushLight(T),T.castShadow&&x.pushShadow(T);else if(T.isSprite){let Ft=z.isArrayCamera?ut:j;if(!T.frustumCulled||T.intersectsFrustum(Ft)){X&&Lt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ft);let bt=at.update(T),Pt=T.material;Pt.visible&&S.push(T,bt,Pt,Z,Lt.z,null,z)}}else if(T.isMesh||T.isLine||T.isPoints){let Ft=z.isArrayCamera?ut:j;if(!T.frustumCulled||T.intersectsFrustum(Ft)){let bt=at.update(T),Pt=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Lt.copy(T.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),Lt.copy(bt.boundingSphere.center)),Lt.applyMatrix4(T.matrixWorld).applyMatrix4(ft)),Array.isArray(Pt)){let kt=bt.groups;for(let Yt=0,he=kt.length;Yt<he;Yt++){let Bt=kt[Yt],ce=Pt[Bt.materialIndex];ce&&ce.visible&&S.push(T,bt,ce,Z,Lt.z,Bt,z)}}else Pt.visible&&S.push(T,bt,Pt,Z,Lt.z,null,z)}}}let St=T.children;for(let Ft=0,bt=St.length;Ft<bt;Ft++)Gl(St[Ft],z,Z,X)}function Jh(T,z,Z,X){let{opaque:q,transmissive:St,transparent:Ft}=T;x.setupLightsView(Z),rt===!0&&et.setGlobalState(A.clippingPlanes,Z),X&&vt.viewport(it.copy(X)),q.length>0&&oo(q,z,Z),St.length>0&&oo(St,z,Z),Ft.length>0&&oo(Ft,z,Z),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function $h(T,z,Z,X){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[X.id]===void 0){let Bt=le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float");x.state.transmissionRenderTarget[X.id]=new Je(1,1,{generateMipmaps:!0,type:Bt?Cn:An,minFilter:_i,samples:Math.max(4,Me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ue.workingColorSpace})}let St=x.state.transmissionRenderTarget[X.id],Ft=X.viewport||it;St.setSize(Ft.z*A.transmissionResolutionScale,Ft.w*A.transmissionResolutionScale);let bt=A.getRenderTarget(),Pt=A.getActiveCubeFace(),kt=A.getActiveMipmapLevel();A.setRenderTarget(St),A.getClearColor(Y),st=A.getClearAlpha(),st<1&&A.setClearColor(16777215,.5),A.clear(),Qt&&Dt.render(Z);let Yt=A.toneMapping;A.toneMapping=On;let he=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),x.setupLightsView(X),rt===!0&&et.setGlobalState(A.clippingPlanes,X),oo(T,Z,X),Zt.updateMultisampleRenderTarget(St),Zt.updateRenderTargetMipmap(St),le.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let ce=0,Le=z.length;ce<Le;ce++){let we=z[ce],{object:Se,geometry:en,material:Ot,group:hn}=we;if(Ot.side===_e&&Se.layers.test(X.layers)){let ve=Ot.side;Ot.side=je,Ot.needsUpdate=!0,jh(Se,Z,X,en,Ot,hn),Ot.side=ve,Ot.needsUpdate=!0,Bt=!0}}Bt===!0&&(Zt.updateMultisampleRenderTarget(St),Zt.updateRenderTargetMipmap(St))}A.setRenderTarget(bt,Pt,kt),A.setClearColor(Y,st),he!==void 0&&(X.viewport=he),A.toneMapping=Yt}function oo(T,z,Z){let X=z.isScene===!0?z.overrideMaterial:null;for(let q=0,St=T.length;q<St;q++){let Ft=T[q],{object:bt,geometry:Pt,group:kt}=Ft,Yt=Ft.material;Yt.allowOverride===!0&&X!==null&&(Yt=X),bt.layers.test(Z.layers)&&jh(bt,z,Z,Pt,Yt,kt)}}function jh(T,z,Z,X,q,St){L!==null&&q.isNodeMaterial&&L.setObject(T,q),T.onBeforeRender(A,z,Z,X,q,St),T.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),q.onBeforeRender(A,z,Z,X,T,St),q.transparent===!0&&q.side===_e&&q.forceSinglePass===!1?(q.side=je,q.needsUpdate=!0,A.renderBufferDirect(Z,z,X,q,T,St),q.side=Ui,q.needsUpdate=!0,A.renderBufferDirect(Z,z,X,q,T,St),q.side=_e):A.renderBufferDirect(Z,z,X,q,T,St),T.onAfterRender(A,z,Z,X,q,St)}function Qh(T){let z=0;for(let Z of T)Z.texture!==null&&z++;return z}function or(T,z,Z){z.isScene!==!0&&(z=te);let X=Vt.get(T),q=x.state.lights,St=x.state.shadowsArray,Ft=q.state.version,bt=nt.getParameters(T,q.state,St,z,Z,x.state.lightProbeGridArray),Pt=nt.getProgramCacheKey(bt),kt=X.programs;X.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?z.environment:null,X.fog=z.fog;let Yt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;X.envMap=I.get(T.envMap||X.environment,Yt),X.envMapRotation=X.environment!==null&&T.envMap===null?z.environmentRotation:T.envMapRotation,kt===void 0&&(T.addEventListener("dispose",se),kt=new Map,X.programs=kt,X.programVariants=new Map);let he=kt.get(Pt);if(he!==void 0){if(X.currentProgram===he&&X.lightsStateVersion===Ft)return eu(T,bt),he}else bt.uniforms=nt.getUniforms(T),L!==null&&T.isNodeMaterial&&L.build(T,Z,bt),T.onBeforeCompile(bt,A),he=nt.acquireProgram(bt,Pt),kt.set(Pt,he),X.uniforms=bt.uniforms;let Bt=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Bt.clippingPlanes=et.uniform),eu(T,bt),X.needsLights=mp(T),X.lightsStateVersion=Ft,X.needsLights&&(Bt.ambientLightColor.value=q.state.ambient,Bt.sunLights.value=q.state.sun,Bt.sunLightShadows.value=q.state.sunShadow,Bt.directionalLights.value=q.state.directional,Bt.directionalLightShadows.value=q.state.directionalShadow,Bt.spotLights.value=q.state.spot,Bt.spotLightShadows.value=q.state.spotShadow,Bt.rectAreaLights.value=q.state.rectArea,Bt.ltc_1.value=q.state.rectAreaLTC1,Bt.ltc_2.value=q.state.rectAreaLTC2,Bt.pointLights.value=q.state.point,Bt.pointLightShadows.value=q.state.pointShadow,Bt.hemisphereLights.value=q.state.hemi,Bt.sunShadowMatrix.value=q.state.sunShadowMatrix,Bt.sunShadowCascade.value=q.state.sunShadowCascade,Bt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Bt.spotLightMatrix.value=q.state.spotLightMatrix,Bt.spotLightMap.value=q.state.spotLightMap,Bt.pointShadowMatrix.value=q.state.pointShadowMatrix),X.numLightProbeGrids=Qh(x.state.lightProbeGridArray),X.currentProgram=he,X.uniformsList=null,he}function dp(T,z,Z,X,q){let St=Vt.get(T),Ft=St.currentProgram.id+","+X+","+q,bt=St.programVariants.get(Ft);return bt===void 0?(bt=or(T,z,Z),St.programVariants.set(Ft,bt)):(St.currentProgram=bt,St.uniformsList=null,St.outputColorSpace=X,St.toneMapping=q),bt}function tu(T){if(T.uniformsList===null){let z=T.currentProgram.getUniforms();T.uniformsList=Zs.seqWithValue(z.seq,T.uniforms)}return T.uniformsList}function eu(T,z){let Z=Vt.get(T);Z.outputColorSpace=z.outputColorSpace,Z.batching=z.batching,Z.batchingColor=z.batchingColor,Z.instancing=z.instancing,Z.instancingColor=z.instancingColor,Z.instancingMorph=z.instancingMorph,Z.skinning=z.skinning,Z.morphTargets=z.morphTargets,Z.morphNormals=z.morphNormals,Z.morphColors=z.morphColors,Z.morphTargetsCount=z.morphTargetsCount,Z.numClippingPlanes=z.numClippingPlanes,Z.numIntersection=z.numClipIntersection,Z.vertexAlphas=z.vertexAlphas,Z.vertexTangents=z.vertexTangents,Z.toneMapping=z.toneMapping}function fp(T,z,Z,X,q){z.isScene!==!0&&(z=te),Zt.resetTextureUnits();let St=z.fog,Ft=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?z.environment:null,bt=V===null?A.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:ue.workingColorSpace,Pt=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,kt=I.get(X.envMap||Ft,Pt),Yt=X.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,he=!!Z.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Bt=!!Z.morphAttributes.position,ce=!!Z.morphAttributes.normal,Le=!!Z.morphAttributes.color,we=On;X.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(we=A.toneMapping);let Se=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,en=Se!==void 0?Se.length:0,Ot=Vt.get(X),hn=x.state.lights;if(rt===!0&&(yt===!0||T!==G)){let Te=T===G&&X.id===H;et.setState(X,T,Te)}let ve=!1,Xi=!1;X.version===Ot.__version?Ot.needsLights&&Ot.lightsStateVersion!==hn.state.version||q.isBatchedMesh&&Ot.batching===!1||!q.isBatchedMesh&&Ot.batching===!0||q.isBatchedMesh&&Ot.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Ot.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Ot.instancing===!1||!q.isInstancedMesh&&Ot.instancing===!0||q.isSkinnedMesh&&Ot.skinning===!1||!q.isSkinnedMesh&&Ot.skinning===!0||q.isInstancedMesh&&Ot.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ot.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ot.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ot.instancingMorph===!1&&q.morphTexture!==null||Ot.envMap!==kt||X.fog===!0&&Ot.fog!==St||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==et.numPlanes||Ot.numIntersection!==et.numIntersection)||Ot.vertexAlphas!==Yt||Ot.vertexTangents!==he||Ot.morphTargets!==Bt||Ot.morphNormals!==ce||Ot.morphColors!==Le||Ot.morphTargetsCount!==en||Ot.numLightProbeGrids!==Qh(x.state.lightProbeGridArray)?ve=!0:(Ot.outputColorSpace!==bt||Ot.toneMapping!==we)&&(Xi=!0):(ve=!0,Ot.__version=X.version);let nn=Ot.currentProgram;(ve===!0||Xi===!0)&&(nn=Xi===!0?dp(X,z,q,bt,we):or(X,z,q),L&&X.isNodeMaterial&&L.onUpdateProgram(X,nn,Ot));let ao=!1,Si=!1,qi=!1,pe=nn.getUniforms(),qe=Ot.uniforms;if(vt.useProgram(nn.program)&&(ao=!0,Si=!0,qi=!0),X.id!==H&&(H=X.id,Si=!0),ao||G!==T){vt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),pe.setValue(B,"projectionMatrix",T.projectionMatrix),pe.setValue(B,"viewMatrix",T.matrixWorldInverse);let He=pe.map.cameraPosition;He!==void 0&&He.setValue(B,Ut.setFromMatrixPosition(T.matrixWorld)),Me.logarithmicDepthBuffer&&pe.setValue(B,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&pe.setValue(B,"isOrthographic",T.isOrthographicCamera===!0),G!==T&&(G=T,Si=!0,qi=!0)}if(Ot.needsLights&&(hn.state.sunShadowMap.length>0&&pe.setValue(B,"sunShadowMap",hn.state.sunShadowMap,Zt),hn.state.directionalShadowMap.length>0&&pe.setValue(B,"directionalShadowMap",hn.state.directionalShadowMap,Zt),hn.state.spotShadowMap.length>0&&pe.setValue(B,"spotShadowMap",hn.state.spotShadowMap,Zt),hn.state.pointShadowMap.length>0&&pe.setValue(B,"pointShadowMap",hn.state.pointShadowMap,Zt)),q.isSkinnedMesh){pe.setOptional(B,q,"bindMatrix"),pe.setOptional(B,q,"bindMatrixInverse");let Te=q.skeleton;Te&&(Te.boneTexture===null&&Te.computeBoneTexture(),pe.setValue(B,"boneTexture",Te.boneTexture,Zt))}q.isBatchedMesh&&(pe.setOptional(B,q,"batchingTexture"),pe.setValue(B,"batchingTexture",q._matricesTexture,Zt),pe.setOptional(B,q,"batchingIdTexture"),pe.setValue(B,"batchingIdTexture",q._indirectTexture,Zt),pe.setOptional(B,q,"batchingColorTexture"),q._colorsTexture!==null&&pe.setValue(B,"batchingColorTexture",q._colorsTexture,Zt));let Gn=Z.morphAttributes;if((Gn.position!==void 0||Gn.normal!==void 0||Gn.color!==void 0)&&F.update(q,Z,nn),(Si||Ot.receiveShadow!==q.receiveShadow)&&(Ot.receiveShadow=q.receiveShadow,pe.setValue(B,"receiveShadow",q.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&z.environment!==null&&(qe.envMapIntensity.value=z.environmentIntensity),qe.dfgLUT!==void 0&&(qe.dfgLUT.value=__()),Si){if(pe.setValue(B,"toneMappingExposure",A.toneMappingExposure),Ot.needsLights&&pp(qe,qi),St&&X.fog===!0&&xt.refreshFogUniforms(qe,St),xt.refreshMaterialUniforms(qe,X,$,K,x.state.transmissionRenderTarget[T.id]),Ot.needsLights&&Ot.numLightProbeGrids>0){let Te=_,He=0;for(let $n of x.state.lightProbeGridArray)$n.texture!==null&&(Te.textures[He]=$n.texture,Te.min[He]=$n.boundingBox.min,Te.max[He]=$n.boundingBox.max,Te.resolution[He]=$n.resolution,Te.intensity[He]=$n.intensity,He++);for(let $n in Te)Te[$n].length=He;qe.probesSH.value=Te.textures,qe.probesMin.value=Te.min,qe.probesMax.value=Te.max,qe.probesResolution.value=Te.resolution,qe.probesIntensity.value=Te.intensity}Zs.upload(B,tu(Ot),qe,Zt)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Zs.upload(B,tu(Ot),qe,Zt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&pe.setValue(B,"center",q.center),pe.setValue(B,"modelViewMatrix",q.modelViewMatrix),pe.setValue(B,"normalMatrix",q.normalMatrix),pe.setValue(B,"modelMatrix",q.matrixWorld),X.uniformsGroups!==void 0){let Te=X.uniformsGroups;for(let He=0,$n=Te.length;He<$n;He++){let iu=Te[He];Tt.update(iu,nn),Tt.bind(iu,nn)}}return nn}function pp(T,z){T.ambientLightColor.needsUpdate=z,T.sunLights.needsUpdate=z,T.sunLightShadows.needsUpdate=z,T.directionalLights.needsUpdate=z,T.directionalLightShadows.needsUpdate=z,T.pointLights.needsUpdate=z,T.pointLightShadows.needsUpdate=z,T.spotLights.needsUpdate=z,T.spotLightShadows.needsUpdate=z,T.rectAreaLights.needsUpdate=z,T.hemisphereLights.needsUpdate=z}function mp(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(T,z,Z){let X=Vt.get(T);X.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Vt.get(T.texture).__webglTexture=z,Vt.get(T.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:Z,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,z){let Z=Vt.get(T);Z.__webglFramebuffer=z,Z.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(T,z=0,Z=0){V=T,k=z,U=Z;let X=null,q=!1,St=!1;if(T){let bt=Vt.get(T);if(bt.__useDefaultFramebuffer!==void 0){vt.bindFramebuffer(B.FRAMEBUFFER,bt.__webglFramebuffer),it.copy(T.viewport),ot.copy(T.scissor),gt=T.scissorTest,vt.viewport(it),vt.scissor(ot),vt.setScissorTest(gt),H=-1;return}else if(bt.__webglFramebuffer===void 0)Zt.setupRenderTarget(T);else if(bt.__hasExternalTextures)Zt.rebindTextures(T,Vt.get(T.texture).__webglTexture,Vt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Yt=T.depthTexture;if(bt.__boundDepthTexture!==Yt){if(Yt!==null&&Vt.has(Yt)&&(T.width!==Yt.image.width||T.height!==Yt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Zt.setupDepthRenderbuffer(T)}}let Pt=T.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(St=!0);let kt=Vt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(kt[z])?X=kt[z][Z]:X=kt[z],q=!0):T.samples>0&&Zt.useMultisampledRTT(T)===!1?X=Vt.get(T).__webglMultisampledFramebuffer:Array.isArray(kt)?X=kt[Z]:X=kt,it.copy(T.viewport),ot.copy(T.scissor),gt=T.scissorTest}else it.copy(ht).multiplyScalar($).round(),ot.copy(It).multiplyScalar($).round(),gt=jt;if(Z!==0&&(X=N),vt.bindFramebuffer(B.FRAMEBUFFER,X)&&vt.drawBuffers(T,X),vt.viewport(it),vt.scissor(ot),vt.setScissorTest(gt),q){let bt=Vt.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+z,bt.__webglTexture,Z)}else if(St){let bt=z;for(let Pt=0;Pt<T.textures.length;Pt++){let kt=Vt.get(T.textures[Pt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Pt,kt.__webglTexture,Z,bt)}}else if(T!==null&&Z!==0){let bt=Vt.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,bt.__webglTexture,Z)}H=-1};function nu(T){let z=Vt.get(T);return(z.__readFormat!==T.format||z.__readType!==T.type)&&(z.__readFormat=T.format,z.__readType=T.type,z.__formatReadable=Me.textureFormatReadable(T.format),z.__typeReadable=Me.textureTypeReadable(T.type)),z}this.readRenderTargetPixels=function(T,z,Z,X,q,St,Ft,bt=0){if(!(T&&T.isWebGLRenderTarget)){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=Vt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ft!==void 0&&(Pt=Pt[Ft]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt){let kt=vt.getBoundFramebuffer(B.READ_FRAMEBUFFER);vt.bindFramebuffer(B.READ_FRAMEBUFFER,Pt);try{let Yt=T.textures[bt],he=Yt.format,Bt=Yt.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+bt);let ce=nu(Yt);if(ce.__formatReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ce.__typeReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=T.width-X&&Z>=0&&Z<=T.height-q&&B.readPixels(z,Z,X,q,mt.convert(he),mt.convert(Bt),St)}finally{vt.bindFramebuffer(B.READ_FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(T,z,Z,X,q,St,Ft,bt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=Vt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ft!==void 0&&(Pt=Pt[Ft]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt)if(z>=0&&z<=T.width-X&&Z>=0&&Z<=T.height-q){let kt=vt.getBoundFramebuffer(B.READ_FRAMEBUFFER);vt.bindFramebuffer(B.READ_FRAMEBUFFER,Pt);let Yt=T.textures[bt],he=Yt.format,Bt=Yt.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+bt);let ce=nu(Yt);if(ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Le=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Le),B.bufferData(B.PIXEL_PACK_BUFFER,St.byteLength,B.STREAM_READ),B.readPixels(z,Z,X,q,mt.convert(he),mt.convert(Bt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),vt.bindFramebuffer(B.READ_FRAMEBUFFER,kt);let we=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await _d(B,we,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Le),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,St),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Le),B.deleteSync(we),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,z=null,Z=0){let X=Math.pow(2,-Z),q=Math.floor(T.image.width*X),St=Math.floor(T.image.height*X),Ft=z!==null?z.x:0,bt=z!==null?z.y:0;Zt.setTexture2D(T,0),vt.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,Z,0,0,Ft,bt,q,St),vt.unbindTexture()},this.copyTextureToTexture=function(T,z,Z=null,X=null,q=0,St=0){let Ft,bt,Pt,kt,Yt,he,Bt,ce,Le,we=T.isCompressedTexture?T.mipmaps[St]:T.image;if(Z!==null)Ft=Z.max.x-Z.min.x,bt=Z.max.y-Z.min.y,Pt=Z.isBox3?Z.max.z-Z.min.z:1,kt=Z.min.x,Yt=Z.min.y,he=Z.isBox3?Z.min.z:0;else{let pe=Math.pow(2,-q);Ft=Math.floor(T.width*pe),bt=Math.floor(T.height*pe),T.isDataArrayTexture?Pt=we.depth:T.isData3DTexture?Pt=Math.floor(we.depth*pe):Pt=1,kt=0,Yt=0,he=0}X!==null?(Bt=X.x,ce=X.y,Le=X.z):(Bt=0,ce=0,Le=0);let Se=mt.convert(z.format),en=mt.convert(z.type),Ot;z.isData3DTexture?(Zt.setTexture3D(z,0),Ot=B.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Zt.setTexture2DArray(z,0),Ot=B.TEXTURE_2D_ARRAY):(Zt.setTexture2D(z,0),Ot=B.TEXTURE_2D),vt.activeTexture(B.TEXTURE0),vt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,z.flipY),vt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),vt.pixelStorei(B.UNPACK_ALIGNMENT,z.unpackAlignment);let hn=vt.getParameter(B.UNPACK_ROW_LENGTH),ve=vt.getParameter(B.UNPACK_IMAGE_HEIGHT),Xi=vt.getParameter(B.UNPACK_SKIP_PIXELS),nn=vt.getParameter(B.UNPACK_SKIP_ROWS),ao=vt.getParameter(B.UNPACK_SKIP_IMAGES);vt.pixelStorei(B.UNPACK_ROW_LENGTH,we.width),vt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,we.height),vt.pixelStorei(B.UNPACK_SKIP_PIXELS,kt),vt.pixelStorei(B.UNPACK_SKIP_ROWS,Yt),vt.pixelStorei(B.UNPACK_SKIP_IMAGES,he);let Si=T.isDataArrayTexture||T.isData3DTexture,qi=z.isDataArrayTexture||z.isData3DTexture;if(T.isDepthTexture){let pe=Vt.get(T),qe=Vt.get(z),Gn=Vt.get(pe.__renderTarget),Te=Vt.get(qe.__renderTarget);vt.bindFramebuffer(B.READ_FRAMEBUFFER,Gn.__webglFramebuffer),vt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let He=0;He<Pt;He++)Si&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Vt.get(T).__webglTexture,q,he+He),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Vt.get(z).__webglTexture,St,Le+He)),B.blitFramebuffer(kt,Yt,kt+Ft,Yt+bt,Bt,ce,Bt+Ft,ce+bt,B.DEPTH_BUFFER_BIT,B.NEAREST);vt.bindFramebuffer(B.READ_FRAMEBUFFER,null),vt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(q!==0||T.isRenderTargetTexture||Vt.has(T)){let pe=Vt.get(T),qe=Vt.get(z);vt.bindFramebuffer(B.READ_FRAMEBUFFER,D),vt.bindFramebuffer(B.DRAW_FRAMEBUFFER,O);for(let Gn=0;Gn<Pt;Gn++)Si?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,pe.__webglTexture,q,he+Gn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,pe.__webglTexture,q),qi?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,qe.__webglTexture,St,Le+Gn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,qe.__webglTexture,St),q!==0?B.blitFramebuffer(kt,Yt,kt+Ft,Yt+bt,Bt,ce,Bt+Ft,ce+bt,B.COLOR_BUFFER_BIT,B.NEAREST):qi?B.copyTexSubImage3D(Ot,St,Bt,ce,Le+Gn,kt,Yt,Ft,bt):B.copyTexSubImage2D(Ot,St,Bt,ce,kt,Yt,Ft,bt);vt.bindFramebuffer(B.READ_FRAMEBUFFER,null),vt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else qi?T.isDataTexture||T.isData3DTexture?B.texSubImage3D(Ot,St,Bt,ce,Le,Ft,bt,Pt,Se,en,we.data):z.isCompressedArrayTexture?B.compressedTexSubImage3D(Ot,St,Bt,ce,Le,we.width,we.height,Pt,Se,we.data):B.texSubImage3D(Ot,St,Bt,ce,Le,Ft,bt,Pt,Se,en,we):T.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,St,Bt,ce,Ft,bt,Se,en,we.data):T.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,St,Bt,ce,we.width,we.height,Se,we.data):B.texSubImage2D(B.TEXTURE_2D,St,Bt,ce,Ft,bt,Se,en,we);vt.pixelStorei(B.UNPACK_ROW_LENGTH,hn),vt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ve),vt.pixelStorei(B.UNPACK_SKIP_PIXELS,Xi),vt.pixelStorei(B.UNPACK_SKIP_ROWS,nn),vt.pixelStorei(B.UNPACK_SKIP_IMAGES,ao),St===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&B.generateMipmap(Ot),vt.unbindTexture()},this.initRenderTarget=function(T){Vt.get(T).__webglFramebuffer===void 0&&Zt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Zt.setTextureCube(T,0):T.isData3DTexture?Zt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Zt.setTexture2DArray(T,0):Zt.setTexture2D(T,0),vt.unbindTexture()},this.resetState=function(){k=0,U=0,V=null,vt.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}};var hf="1.3.32";function mf(i,t,e){return Math.max(i,Math.min(t,e))}function y_(i,t,e){return(1-e)*i+e*t}function M_(i,t,e,n){return y_(i,t,1-Math.exp(-e*n))}function uf(i,t){return(i%t+t)%t}var S_=.05,b_=class{constructor(){Nt(this,"isRunning",!1);Nt(this,"value",0);Nt(this,"from",0);Nt(this,"to",0);Nt(this,"currentTime",0);Nt(this,"lerp");Nt(this,"duration");Nt(this,"easing");Nt(this,"onUpdate")}advance(i){if(!this.isRunning)return;let t=!1;if(this.duration&&this.easing){this.currentTime+=i;let e=mf(0,this.currentTime/this.duration,1);t=e>=1;let n=t?1:this.easing(e);this.value=this.from+(this.to-this.from)*n}else this.lerp?(this.value=M_(this.value,this.to,this.lerp*60,i),Math.abs(this.to-this.value)<S_&&(this.value=this.to,t=!0)):(this.value=this.to,t=!0);t&&this.stop(),this.onUpdate?.(this.value,t)}stop(){this.isRunning=!1}fromTo(i,t,{lerp:e,duration:n,easing:s,onStart:r,onUpdate:o}){this.from=this.value=i,this.to=t,this.lerp=e,this.duration=n,this.easing=s,this.currentTime=0,this.isRunning=!0,r?.(),this.onUpdate=o}};function w_(i,t){let e;return function(...n){clearTimeout(e),e=setTimeout(()=>{e=void 0,i.apply(this,n)},t)}}var E_=class{constructor(i,t,{autoResize:e=!0,debounce:n=250}={}){Nt(this,"wrapper");Nt(this,"content");Nt(this,"width",0);Nt(this,"height",0);Nt(this,"scrollHeight",0);Nt(this,"scrollWidth",0);Nt(this,"debouncedResize");Nt(this,"wrapperResizeObserver");Nt(this,"contentResizeObserver");Nt(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});Nt(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});Nt(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=i,this.content=t,e&&(this.debouncedResize=w_(this.resize,n),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},gf=class{constructor(){Nt(this,"events",{})}emit(i,...t){let e=this.events[i]||[];for(let n=0,s=e.length;n<s;n++)e[n]?.(...t)}on(i,t){return this.events[i]?this.events[i].push(t):this.events[i]=[t],()=>{this.events[i]=this.events[i]?.filter(e=>t!==e)}}off(i,t){this.events[i]=this.events[i]?.filter(e=>t!==e)}destroy(){this.events={}}},df=40,T_=.875,A_=new Set(["button","checkbox","image","reset","submit"]);function R_(i,t){return i instanceof HTMLElement?i.matches("button, summary")||i instanceof HTMLInputElement&&A_.has(i.type)?t===" ":i.isContentEditable||i.matches("input, textarea, select, video, audio, embed, object")||i.localName.includes("-")&&!i.shadowRoot:!1}function C_({key:i,shiftKey:t},e,n,s){if(t&&i!==" ")return;let r=e*T_;if(i==="ArrowUp")return{deltaX:0,deltaY:-40};if(i==="ArrowDown")return{deltaX:0,deltaY:df};if(i==="ArrowLeft")return{deltaX:-40,deltaY:0};if(i==="ArrowRight")return{deltaX:df,deltaY:0};if(i==="PageUp")return{deltaX:0,deltaY:-r};if(i==="PageDown")return{deltaX:0,deltaY:r};if(i===" ")return{deltaX:0,deltaY:t?-r:r};if(i==="Home")return{deltaX:0,deltaY:-n};if(i==="End")return{deltaX:0,deltaY:s-n}}var P_=100/6,zi={passive:!1};function ff(i,t){return i===1?P_:i===2?t:1}var I_=class{constructor(i,t={wheelMultiplier:1,touchMultiplier:1}){Nt(this,"element");Nt(this,"options");Nt(this,"touchStart",{x:0,y:0});Nt(this,"lastDelta",{x:0,y:0});Nt(this,"window",{width:0,height:0});Nt(this,"emitter",new gf);Nt(this,"onTouchStart",i=>{let{clientX:t,clientY:e}=i.targetTouches?i.targetTouches[0]:i;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:i})});Nt(this,"onTouchMove",i=>{let{clientX:t,clientY:e}=i.targetTouches?i.targetTouches[0]:i,n=-(t-this.touchStart.x)*this.options.touchMultiplier,s=-(e-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:n,y:s},this.emitter.emit("scroll",{deltaX:n,deltaY:s,event:i})});Nt(this,"onTouchEnd",i=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:i})});Nt(this,"onWheel",i=>{let{deltaMode:t}=i,{deltaX:e,deltaY:n}=i,s=ff(t,this.window.width),r=ff(t,this.window.height);e*=s,n*=r,e*=this.options.wheelMultiplier,n*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:e,deltaY:n,event:i})});Nt(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=i,this.options=t,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,zi),this.element.addEventListener("touchstart",this.onTouchStart,zi),this.element.addEventListener("touchmove",this.onTouchMove,zi),this.element.addEventListener("touchend",this.onTouchEnd,zi)}on(i,t){return this.emitter.on(i,t)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,zi),this.element.removeEventListener("touchstart",this.onTouchStart,zi),this.element.removeEventListener("touchmove",this.onTouchMove,zi),this.element.removeEventListener("touchend",this.onTouchEnd,zi)}},pf=i=>Math.min(1,1.001-2**(-10*i)),jr=new WeakMap,vf=class xf{constructor({wrapper:t=window,content:e=document.documentElement,eventsTarget:n=t,smoothWheel:s=!0,syncTouch:r=!1,syncTouchLerp:o=.075,touchInertiaExponent:a=1.7,duration:l,easing:c,lerp:h=.1,infinite:p=!1,orientation:f="vertical",gestureOrientation:u=f==="horizontal"?"both":"vertical",touchMultiplier:v=1,wheelMultiplier:M=1,autoResize:m=!0,prevent:g,virtualScroll:y,overscroll:w=!0,autoRaf:_=!1,anchors:S=!1,autoToggle:x=!1,allowNestedScroll:d=!1,__experimental__naiveDimensions:b=!1,naiveDimensions:R=b,stopInertiaOnNavigate:A=!1,respectReducedMotion:P=!0,smoothKeyboard:L=!1}={}){Nt(this,"_isScrolling",!1);Nt(this,"_isStopped",!1);Nt(this,"_isLocked",!1);Nt(this,"_isManuallyLocked",!1);Nt(this,"_preventNextNativeScrollEvent",!1);Nt(this,"_resetVelocityTimeout",null);Nt(this,"_rafId",null);Nt(this,"_isDraggingSelection",!1);Nt(this,"_pressedNode",null);Nt(this,"nestedInstances",new Set);Nt(this,"_nestedSweepFrame",0);Nt(this,"_adopter",null);Nt(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));Nt(this,"isTouching");Nt(this,"isIos");Nt(this,"time",0);Nt(this,"userData",{});Nt(this,"lastVelocity",0);Nt(this,"velocity",0);Nt(this,"direction",0);Nt(this,"options");Nt(this,"targetScroll");Nt(this,"animatedScroll");Nt(this,"animate",new b_);Nt(this,"emitter",new gf);Nt(this,"dimensions");Nt(this,"virtualScroll");Nt(this,"onScrollEnd",t=>{t instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&t.stopPropagation()});Nt(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});Nt(this,"onTransitionEnd",t=>{t.propertyName?.includes("overflow")&&t.target===this.rootElement&&this.checkOverflow()});Nt(this,"onClick",t=>{let e=t.composedPath().flatMap(s=>{if(!(s instanceof HTMLAnchorElement&&s.href))return[];try{return[new URL(s.href)]}catch{return[]}}),n=new URL(window.location.href);if(this.options.anchors){let s=e.find(r=>n.host===r.host&&n.pathname===r.pathname&&r.hash);if(s){let r=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,{hash:o}=s,a=document.getElementById(o.slice(1))?o:o.replace(/(?:%[\da-f]{2})+/gi,l=>{try{return decodeURIComponent(l)}catch{return l}});this.scrollTo(a,r);return}}if(this.options.stopInertiaOnNavigate&&e.some(s=>n.host===s.host&&n.pathname!==s.pathname)){this.internalReset();return}});Nt(this,"onPointerDown",t=>{t.button===1&&this.internalReset()});Nt(this,"onPress",t=>{t.target instanceof Node&&(this._pressedNode=new WeakRef(t.target))});Nt(this,"onKeyDownCapture",()=>{window.removeEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDown)});Nt(this,"onKeyDown",t=>{if(t.defaultPrevented||t.isComposing||t.ctrlKey||t.altKey||t.metaKey)return;let e=t.composedPath();if(R_(e[0],t.key))return;let n=this._pressedNode?.deref();if(e[0]===document.body&&n?.isConnected){e=[];for(let r=n;r;r=r.parentNode??r.host??null)e.push(r)}if(!e.includes(this.rootElement)||this.prefersReducedMotion)return;let s=C_(t,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?uf(this.targetScroll,this.limit):this.targetScroll,this.limit);s&&this.onVirtualScroll({...s,event:t},e)});Nt(this,"onVirtualScroll",(t,e=t.event.composedPath())=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(t)===!1)return;let{deltaX:n,deltaY:s,event:r}=t;if(this.emitter.emit("virtual-scroll",{deltaX:n,deltaY:s,event:r}),r.ctrlKey||r.lenisStopPropagation)return;let o=r.type.includes("touch"),a=r.type.includes("wheel"),l=r.type==="keydown";if(o&&this.isIos&&(r.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(r)),this._isDraggingSelection)){r.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=r.type==="touchstart"||r.type==="touchmove";let c=n===0&&s===0;if(this.options.syncTouch&&o&&r.type==="touchstart"&&c&&!this.isStopped&&!this.isLocked){this.internalReset();return}let h=this.options.gestureOrientation==="vertical"&&s===0||this.options.gestureOrientation==="horizontal"&&n===0,p=this.options.allowNestedScroll==="smooth";if(c||h&&!p)return;let f=Math.abs(n)>=Math.abs(s)?"horizontal":"vertical";if(this._adopter&&f!==(this.isHorizontal?"horizontal":"vertical"))return;let u=e.slice(0,e.indexOf(this.rootElement)),v=this.options.prevent,M=x=>typeof v=="function"&&v?.(x)||x.hasAttribute?.("data-lenis-prevent")||f==="vertical"&&x.hasAttribute?.("data-lenis-prevent-vertical")||f==="horizontal"&&x.hasAttribute?.("data-lenis-prevent-horizontal")||o&&x.hasAttribute?.("data-lenis-prevent-touch")||a&&x.hasAttribute?.("data-lenis-prevent-wheel")||l&&x.hasAttribute?.("data-lenis-prevent-keyboard"),m=u.find(x=>x instanceof HTMLElement&&(M(x)||(this.options.allowNestedScroll||l)&&this.hasNestedScroll(x,{deltaX:n,deltaY:s})));if(m){p&&(a&&this.options.smoothWheel||o&&this.options.syncTouch)&&!u.slice(u.indexOf(m)).some(x=>x instanceof HTMLElement&&M(x))&&this.isNestedAdoptable(m)&&this.adoptNestedScroller(m,t);return}if(h)return;let g=this.options.syncTouch&&o||this.options.smoothWheel&&a||l,y=!g&&r.type==="touchmove"&&!r.cancelable;if(this.isStopped||this.isLocked&&!y){r.cancelable&&r.preventDefault();return}if(!g){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),r.lenisStopPropagation=!0;return}let w=s;this.options.gestureOrientation==="both"?w=Math.abs(s)>Math.abs(n)?s:n:this.options.gestureOrientation==="horizontal"&&(w=n),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?w:s)>0||this.animatedScroll===this.limit&&(this._adopter?w:s)<0))&&(r.lenisStopPropagation=!0),r.cancelable&&r.preventDefault();let _=o&&this.options.syncTouch,S=o&&r.type==="touchend";S&&(w=Math.sign(w)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+w,{programmatic:!1,..._?{lerp:S?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});Nt(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let t=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-t,this.direction=Math.sign(this.animatedScroll-t),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}});Nt(this,"raf",t=>{let e=this.time||t;if(this.time=t,this.animate.advance((t-e)*.001),this.nestedInstances.size>0){for(let n of this.nestedInstances)n.time=e,n.raf(t);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)});window.lenisVersion=hf,window.lenis||(window.lenis={}),window.lenis.version=hf,f==="horizontal"&&(window.lenis.horizontal=!0),r===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!t||t===document.documentElement)&&(t=window),typeof l=="number"&&typeof c!="function"?c=pf:typeof c=="function"&&typeof l!="number"&&(l=1),this.options={wrapper:t,content:e,eventsTarget:n,smoothWheel:s,syncTouch:r,syncTouchLerp:o,touchInertiaExponent:a,duration:l,easing:c,lerp:h,infinite:p,gestureOrientation:u,orientation:f,touchMultiplier:v,wheelMultiplier:M,autoResize:m,prevent:g,virtualScroll:y,overscroll:w,autoRaf:_,anchors:S,autoToggle:x,allowNestedScroll:d,naiveDimensions:R,stopInertiaOnNavigate:A,respectReducedMotion:P,smoothKeyboard:L},this.dimensions=new E_(t,e,{autoResize:m}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new I_(n,{touchMultiplier:v,wheelMultiplier:M}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.smoothKeyboard&&(window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.addEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),jr.set(this.rootElement,this)}static get(t){return jr.get(t)}destroy(){for(let t of this.nestedInstances)t.destroy();this.nestedInstances.clear(),jr.get(this.rootElement)===this&&jr.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.smoothKeyboard&&(window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.removeEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(t,e){return this.emitter.on(t,e)}off(t,e){return this.emitter.off(t,e)}get overflow(){let t=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[t]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(t){this.isHorizontal?this.options.wrapper.scrollTo({left:t,behavior:"instant"}):this.options.wrapper.scrollTo({top:t,behavior:"instant"})}isTouchOnSelectionHandle(t){let e=window.getSelection();if(!e||e.isCollapsed||e.rangeCount===0)return!1;let n=t.targetTouches[0]??t.changedTouches[0];if(!n)return!1;let s=e.getRangeAt(0).getClientRects();if(s.length===0)return!1;let r=s[0],o=s[s.length-1],a=40,l=Math.hypot(n.clientX-r.left,n.clientY-r.top)<=a,c=Math.hypot(n.clientX-o.right,n.clientY-o.bottom)<=a;return l||c}resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}get isAnimating(){if(this.animate.isRunning)return!0;for(let t of this.nestedInstances)if(t.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(t=>{this.time=t-1e3/60,this.raf(t)}))}scrollTo(t,{offset:e=0,immediate:n=!1,lock:s=!1,programmatic:r=!0,lerp:o=r?this.options.lerp:void 0,duration:a=r?this.options.duration:void 0,easing:l=r?this.options.easing:void 0,onStart:c,onComplete:h,force:p=!1,userData:f}={}){if(this.prefersReducedMotion&&(r?n=!0:(o=1,a=void 0,l=void 0)),(this.isStopped||this._isLocked)&&!p)return;let u=t,v=e;if(typeof u=="string"&&["top","left","start","#"].includes(u))u=0;else if(typeof u=="string"&&["bottom","right","end"].includes(u))u=this.limit;else{let M=null;if(typeof u=="string"?(M=u.startsWith("#")?document.getElementById(u.slice(1)):document.querySelector(u),M||(u==="#top"?u=0:console.warn("Lenis: Target not found",u))):u instanceof Element&&(M=u),M){if(this.options.wrapper!==window){let S=this.rootElement.getBoundingClientRect();v-=this.isHorizontal?S.left:S.top}let m=M.getBoundingClientRect(),g=getComputedStyle(M),y=this.isHorizontal?Number.parseFloat(g.scrollMarginLeft):Number.parseFloat(g.scrollMarginTop),w=getComputedStyle(this.rootElement),_=this.isHorizontal?Number.parseFloat(w.scrollPaddingLeft):Number.parseFloat(w.scrollPaddingTop);u=(this.isHorizontal?m.left:m.top)+this.animatedScroll-(Number.isNaN(y)?0:y)-(Number.isNaN(_)?0:_)}}if(typeof u=="number"){if(u+=v,this.options.infinite){if(r){this.targetScroll=this.animatedScroll=this.scroll;let M=u-this.animatedScroll;M>this.limit/2?u-=this.limit:M<-this.limit/2&&(u+=this.limit)}}else u=mf(0,u,this.limit);if(u===this.targetScroll){c?.(this),h?.(this);return}if(this.userData=f??{},n){this.animatedScroll=this.targetScroll=u,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}r||(this.targetScroll=u),typeof a=="number"&&typeof l!="function"?l=pf:typeof l=="function"&&typeof a!="number"&&(a=1),this.animate.fromTo(this.animatedScroll,u,{duration:a,easing:l,lerp:o,onStart:()=>{s&&(this.isLocked=!0),this.isScrolling="smooth",c?.(this)},onUpdate:(M,m)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=M-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=M,this.setScroll(this.scroll),r&&(this.targetScroll=M),m||this.emit(),m&&(this.internalReset(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let t of this.nestedInstances)t.rootElement.isConnected||(this.nestedInstances.delete(t),t.destroy())}isNestedAdoptable(t){return!(jr.has(t)||t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement||t.isContentEditable)}adoptNestedScroller(t,e){let n=getComputedStyle(t),s=["auto","overlay","scroll"].includes(n.overflowX)&&t.scrollWidth>t.clientWidth,r=["auto","overlay","scroll"].includes(n.overflowY)&&t.scrollHeight>t.clientHeight,o=s&&!r?"horizontal":"vertical",a=window.lenis?.horizontal,l=new xf({wrapper:t,content:t.firstElementChild??t,eventsTarget:t,orientation:o,gestureOrientation:o,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});l._adopter=this,window.lenis&&(window.lenis.horizontal=a),this.nestedInstances.add(l),e.event.type.includes("touch")&&(l.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,l.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,l.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,l.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),l.onVirtualScroll(e)}hasNestedScroll(t,{deltaX:e,deltaY:n}){let s=Date.now();t._lenis||(t._lenis={});let r=t._lenis,o,a,l,c,h,p,f,u,v,M;if(s-(r.time??0)>2e3){r.time=Date.now();let d=window.getComputedStyle(t);if(r.computedStyle=d,o=["auto","overlay","scroll"].includes(d.overflowX),a=["auto","overlay","scroll"].includes(d.overflowY),h=["auto"].includes(d.overscrollBehaviorX),p=["auto"].includes(d.overscrollBehaviorY),r.hasOverflowX=o,r.hasOverflowY=a,!(o||a))return!1;f=t.scrollWidth,u=t.scrollHeight,v=t.clientWidth,M=t.clientHeight,l=f>v,c=u>M,r.isScrollableX=l,r.isScrollableY=c,r.scrollWidth=f,r.scrollHeight=u,r.clientWidth=v,r.clientHeight=M,r.hasOverscrollBehaviorX=h,r.hasOverscrollBehaviorY=p}else l=r.isScrollableX,c=r.isScrollableY,o=r.hasOverflowX,a=r.hasOverflowY,f=r.scrollWidth,u=r.scrollHeight,v=r.clientWidth,M=r.clientHeight,h=r.hasOverscrollBehaviorX,p=r.hasOverscrollBehaviorY;if(!(o&&l||a&&c))return!1;let m=Math.abs(e)>=Math.abs(n)?"horizontal":"vertical",g,y,w,_,S,x;if(m==="horizontal")g=Math.round(t.scrollLeft),y=f-v,w=e,_=o,S=l,x=h;else if(m==="vertical")g=Math.round(t.scrollTop),y=u-M,w=n,_=a,S=c,x=p;else return!1;return!x&&(g>=y||g<=0)?!0:(w>0?g<y:g>0)&&_&&S}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let t=this.options.wrapper;return this.isHorizontal?t.scrollX??t.scrollLeft:t.scrollY??t.scrollTop}get scroll(){return this.options.infinite?uf(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(t){this._isScrolling!==t&&(this._isScrolling=t,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(t){this._isStopped!==t&&(this._isStopped=t,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(t){this._isLocked!==t&&(this._isLocked=t,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let t="lenis";return this.options.autoToggle&&(t+=" lenis-autoToggle"),this.isStopped&&(t+=" lenis-stopped"),this.isLocked&&(t+=" lenis-locked"),this.isScrolling&&(t+=" lenis-scrolling"),this.isScrolling==="smooth"&&(t+=" lenis-smooth"),t}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(t=>{this.rootElement.classList.add(t)})}cleanUpClassName(){for(let t of Array.from(this.rootElement.classList))(t==="lenis"||t.startsWith("lenis-"))&&this.rootElement.classList.remove(t)}};var N_=`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+17.1;a*=.5;}return s;}
float n3(vec3 p){return (vn(p.xy)+vn(p.yz+7.)+vn(p.zx+13.))/3.;}
`,Jt=`
uniform float uShade,uTime,uFog,uCloud,uStar,uSick,uHeal,uNight,uWet,uPass;
uniform vec3 uTop,uHor,uSun,uSunCol,uAmb;
${N_}
// clouds drifting over: slow patches of shade on the ground
float cloudShade(vec2 p){return mix(1.,.35+.65*smoothstep(.34,.60,vn(p*.020-uTime*vec2(.030,.012))+.18*vn(p*.07)),uShade);}
vec3 skyCol(vec3 d){
  float h=max(d.y,0.);
  vec3 c=mix(uHor,uTop,1.-exp(-h*3.4));
  float s=max(dot(d,uSun),0.);
  c+=uSunCol*(pow(s,5.)*.030+pow(s,28.)*.075+pow(s,260.)*.30);
  return c;
}
vec3 fogged(vec3 c,vec3 w){
  vec3 v=w-cameraPosition;float d=length(v);v/=d;
  float hf=mix(1.,.30,smoothstep(0.,30.,max(w.y,cameraPosition.y)));
  float f=1.-exp(-pow(d*uFog*hf,1.25));
  return mix(c,skyCol(normalize(vec3(v.x,.015+max(v.y,0.),v.z))),clamp(f,0.,1.));
}
// how far the disease has come from the first tree, minus where the spray has healed it
float sickAt(vec2 xz){
  float r=length(xz)+(vn(xz*.22)-.5)*7.;
  return smoothstep(3.,-3.,r-uSick)*(1.-smoothstep(1.5,-1.5,r-uHeal));
}
`,js={rows:22,first:-11,gap:4.5,trees:66,step:3},an=`
uniform sampler2D uShMap; uniform mat4 uShM; uniform float uShOn;
bool inPlot(vec2 p){return p.x>-51.7&&p.x<47.2&&p.y<1.5&&p.y>-196.5;}
vec2 treeOff(vec2 p){return vec2(p.x-round(p.x/4.5)*4.5,p.y-round(p.y/3.)*3.);}
// far away: the shade of the tree crowns worked out from the planting grid
float gridShade(vec3 w){
  vec2 s=uSun.xz/max(uSun.y,.10);float k=0.;
  for(int i=0;i<4;i++){float y=.55+float(i)*.62;vec2 p=w.xz+s*max(y-w.y,0.);if(!inPlot(p))continue;
    vec2 o=treeOff(p);float r=1.42-.40*abs(y-1.45);k=max(k,smoothstep(1.12,.72,length(o)/r+(vn(p*5.)-.5)*.35));}
  return 1.-.90*k;
}
float mapShade(vec3 w,float soft,float bias,out float inside){
  vec4 q=uShM*vec4(w,1.);vec3 p=q.xyz*.5+.5;vec2 e=abs(p.xy-.5);inside=smoothstep(.5,.42,max(e.x,e.y))*uShOn;if(inside<.01)return 1.;
  float s=0.,a0=h21(gl_FragCoord.xy)*6.28;for(int i=0;i<9;i++){float a=float(i)*2.4+a0,r=sqrt(float(i)+.5)*soft;s+=step(p.z-bias,texture2D(uShMap,p.xy+vec2(cos(a),sin(a))*r).r);}
  return s/9.;
}
float sunVis(vec3 w,float grid){float k,m=mapShade(w,.0011,.0012,k);return mix(grid,m,k)*cloudShade(w.xz);}
// bump from a height value, without texture coordinates
vec3 bump(vec3 N,vec3 w,float h,float k){vec3 a=dFdx(w),b=dFdy(w);float s=dFdx(h),t=dFdy(h);vec3 r1=cross(b,N),r2=cross(N,a);float d=dot(a,r1);vec3 g=sign(d)*(s*r1+t*r2)*k;return normalize(abs(d)*N-g+N*1e-9);}
`,Qs=`
vec3 rind(vec3 p,float seed,float near,out float h){
  float a=n3(p*2.1+seed*9.),b=n3(p*7.+seed*5.),s=n3(p*34.);
  vec3 c=mix(vec3(.205,.0075,.0115),vec3(.330,.024,.014),smoothstep(.35,.7,b));
  c=mix(c,vec3(.47,.15,.040),smoothstep(.58,.84,a+.12*b)*.50);
  c=mix(c,vec3(.12,.030,.014),smoothstep(.68,.76,s)*.5*near);
  c*=mix(1.,.80+.38*n3(p*vec3(60.,18.,60.)),near);
  h=n3(p*22.)*.6+n3(p*55.)*.25; return c;
}
`,Sh=`
// 1 where the tractor has already turned the soil
uniform vec3 uTrac;
float tilled(vec2 p){return smoothstep(.3,-.3,p.x-uTrac.x+.9+(vn(p*3.)-.5)*.5);}
// x = bare soil along the tree row, y = green strip, z = wet soil under the drip line, w = tilled lane in front
vec4 plotMix(vec2 p){
  vec2 o=treeOff(p);float n=vn(p*1.7)*.35+vn(p*.31)*.4-.37;float dx=abs(o.x)+n*.55;
  float in1=smoothstep(2.0,1.2,p.y)*step(-197.5,p.y)*step(-53.,p.x)*step(p.x,48.6);
  float lane=smoothstep(1.62,1.18,abs(p.y-4.2)+n*.45)*tilled(p);
  float row=smoothstep(1.05,.50,dx)*in1;
  float wet=exp(-pow(abs(o.x-.42+vn(vec2(p.y*.9,3.))*.10)/.26,2.))*(.35+.65*exp(-pow((fract(p.y/.75)-.5)*3.,2.)))*in1*smoothstep(1.,.2,p.y);
  float green=in1*(1.-row)*(.80+.20*smoothstep(-.12,.12,n));
  green*=1.-.50*smoothstep(.20,.08,abs(abs(abs(p.x)-2.25-4.5*floor(abs(p.x)/4.5))-.62)); // wheel tracks
  // a green verge on both sides of the tractor's strip
  green=max(green,smoothstep(1.0,1.7,p.y+n*.5)*smoothstep(8.4,7.4,p.y)*(1.-lane)*(.82+.18*smoothstep(-.12,.12,n))*(1.-.7*smoothstep(.24,.08,abs(abs(p.y-4.2)-.70)+n*.3)));
  return vec4(row,green,wet,lane);
}
float yardGrass(vec2 p){
  float y=smoothstep(6.6,8.2,p.y)*(1.-smoothstep(120.,150.,p.y));float n=fbm(p*.35);
  float path=smoothstep(1.0,.45,abs(p.y-9.4-1.2*sin(p.x*.09)+(vn(p*.8)-.5)));
  float well=smoothstep(3.7,2.6,length(p-vec2(-13.,16.))+(vn(p*1.3)-.5)*1.6),bore=smoothstep(4.2,2.7,length(p-vec2(13.,15.5))+(vn(p*1.3)-.5)*1.8);
  return y*(1.-path*.80)*(1.-well)*(1.-bore)*smoothstep(.12,.36,n+.12);
}
`;function Qe(i){return()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function L_(i){let n=Qe(12),s=()=>{let u=document.createElement("canvas");return u.width=1024,u.height=512,u.getContext("2d",{willReadFrequently:!0})},r=s(),o=s();r.fillStyle="rgb(120,40,128)",r.fillRect(0,0,1024,512),o.fillStyle="#000",o.fillRect(0,0,1024,512);let a=(u,v,M,m,g)=>{for(let[y,w]of[[r,"rgb(30,20,128)"],[o,"#fff"]])y.strokeStyle=w,y.lineWidth=g,y.lineCap="round",y.beginPath(),y.moveTo(u,v),y.lineTo(M,m),y.stroke()},l=(u,v,M,m,g)=>{let y=70+n()*170,w=(n()-.5)*.3;for(let S of[r,o])S.save(),S.translate(u,v),S.rotate(M);let _=(S,x)=>{S.beginPath(),S.moveTo(0,0),S.bezierCurveTo(m*.25,x*g*1.15,m*.72,x*g+w*m*.2,m,w*m*.3),S.quadraticCurveTo(m*.5,w*m*.1,0,0),S.fill()};o.fillStyle="#fff",_(o,1),_(o,-1),r.fillStyle=`rgb(${y|0},40,215)`,_(r,1),r.fillStyle=`rgb(${y*.86|0},40,40)`,_(r,-1),r.strokeStyle=`rgb(${y|0},230,128)`,r.lineWidth=2.4,r.beginPath(),r.moveTo(0,0),r.quadraticCurveTo(m*.5,w*m*.1,m*.96,w*m*.28),r.stroke(),r.lineWidth=.8,r.strokeStyle=`rgb(${y|0},120,128)`;for(let S=1;S<8;S++)for(let x of[-1,1])r.beginPath(),r.moveTo(m*S/9,0),r.lineTo(m*(S+1.1)/9,x*g*.75),r.stroke();for(let S of[r,o])S.restore()},c=(u,v,M,m,g,y)=>{let w=u+Math.cos(M)*m,_=v+Math.sin(M)*m;a(u,v,w,_,3.4);for(let S=0;S<g;S++){let x=.1+S/g*.9,d=u+(w-u)*x,b=v+(_-v)*x;for(let R of[-1,1])l(d,b,M+R*(.62+n()*.55)-R*x*.3,y*(.75+n()*.45),y*(.115+n()*.035))}l(w,_,M+(n()-.5)*.3,y,y*.125)};c(512/2,508,-Math.PI/2,512*.7,13,86),c(512/2,512*.7,-2.25,512*.32,7,74),c(512/2,512*.62,-.86,512*.34,7,74);for(let u=0;u<17;u++){let v=-Math.PI/2+(n()-.5)*2.5,M=512*1.5+(n()-.5)*170,m=512*(.36+n()*.56),g=70+n()*95;c(Math.min(Math.max(M,632),904),m,v,Math.min(g,m-60>40?g:40),5,44+n()*12)}let h=r.getImageData(0,0,1024,512).data,p=o.getImageData(0,0,1024,512).data;for(let u=0;u<h.length;u+=4)h[u+3]=p[u];let f=new Pi(new Uint8Array(h.buffer.slice(0)),1024,512,Pn);return f.flipY=!0,f.generateMipmaps=!0,f.minFilter=_i,f.magFilter=Ze,f.anisotropy=Math.min(4,i),f.needsUpdate=!0,f}var _f=`
attribute vec4 iT; attribute float iR; uniform vec4 uHand;
vec3 turnY(vec3 v,float a){float c=cos(a),s=sin(a);return vec3(c*v.x+s*v.z,v.y,c*v.z-s*v.x);}
vec3 wind(vec3 w,float loose,float r){float g=vn(w.xz*.10-vec2(uTime*.5,uTime*.28));float a=g*g;
  w.x+=(a*.16+sin(uTime*1.7+w.z*.7+r*6.)*.018*(.4+g))*smoothstep(.3,2.6,w.y);
  w+=vec3(sin(uTime*(2.3+r*2.)+r*40.),cos(uTime*(2.9+r)+r*70.)*.7,sin(uTime*2.1+r*90.))*loose*(.25+a*1.6)*.030;
  return w;}
// light that still gets through the crown to this point
float crownShade(vec3 l,float s){vec3 q=(l-vec3(0.,1.52,0.))/vec3(1.48,1.36,1.48),d=uSun/vec3(1.48,1.36,1.48);float a=dot(d,d),b=dot(q,d),c=dot(q,q)-1.;float h=max(b*b-a*c,0.);float L=max((-b+sqrt(h))/a,0.);return exp(-L*1.55);}
`;function yf(i,t){let e=new ge,n=Qe(9),s={uLeaf:{value:L_(t.capabilities.getMaxAnisotropy())}},r=[{cards:1200,size:.205,fruit:24,seg:[14,10]},{cards:500,size:.25,fruit:24,seg:[7,5]},{cards:150,size:.4,fruit:22,seg:[4,3]}],o=new $t({uniforms:Object.assign({},i,s),side:_e,alphaToCoverage:!0,vertexShader:Jt+_f+`
      attribute vec3 aN; attribute vec4 aD; attribute vec2 aUv; varying vec3 vW,vN,vO; varying vec2 vU; varying vec4 vD; varying float vS;
      void main(){ vec3 l=turnY(position,iT.z)*vec3(1.,iR*.22+.90,1.)*iT.w; vec3 w=l+vec3(iT.x,0.,iT.y);
        vS=crownShade(l/iT.w,iR); vU=aUv; vD=vec4(aD.xyz,fract(aD.w+iR*7.)); w=wind(w,aD.x,aD.w);
        vec2 d=w.xz-uHand.xy;w.xz+=normalize(d+1e-4)*exp(-dot(d,d)*1.6)*uHand.z*.22;
        vO=normalize((l/iT.w-vec3(0.,1.25,0.))*vec3(1.,1.15,1.)); vN=turnY(aN,iT.z); vW=w;
        gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,fragmentShader:Jt+an+`
      uniform sampler2D uLeaf; varying vec3 vW,vN,vO; varying vec2 vU; varying vec4 vD; varying float vS;
      void main(){ vec4 t=texture2D(uLeaf,vU); vec2 dx=dFdx(vU*vec2(1024.,512.)),dy=dFdy(vU*vec2(1024.,512.));float mip=max(.5*log2(max(dot(dx,dx),dot(dy,dy))),0.);
        float al=t.a*(1.+mip*.28); if(uPass>.5){if(al<.45)discard;gl_FragColor=vec4(1.);return;}
        al=clamp((al-.5)/max(fwidth(al),.02)+.5,0.,1.); if(al<.05)discard;
        vec3 V=normalize(cameraPosition-vW),C=normalize(vN);float side=dot(C,V)<0.?-1.:1.;C*=side;
        vec3 N=normalize(C*.75+vO*.80+cross(C,vec3(0.,1.,0.))*(t.b-.5)*.9);
        float sick=sickAt(vW.xz)*(.55+.45*vD.w);
        vec3 c=mix(vec3(.018,.062,.012),vec3(.058,.150,.024),t.r*.75+.25*vD.w); c=mix(c,vec3(.090,.185,.038),smoothstep(.75,1.,vD.y)*.5);
        c=mix(c,vec3(.20,.075,.028),step(.90,vD.w)*smoothstep(.45,1.,1.-vU.y)*.55*vD.y); // young copper leaves at the tips
        c=mix(c,c*1.6+vec3(.02,.025,.008),t.g*.35); c=mix(c,vec3(.21,.155,.035)*(.5+t.r*.8),sick*.62); c*=.86+.28*vn(vW.xz*.23);
        float ao=mix(.20,1.,vD.z)*mix(.55,1.,smoothstep(.2,1.5,vW.y));
        float k,m=mapShade(vW,.0011,.0022,k); float sh=mix(vS,m*mix(vS,1.,.45),k)*cloudShade(vW.xz)*mix(1.,smoothstep(0.,2.1,vW.y),smoothstep(.30,.08,uSun.y)*.75);
        float dif=max(dot(N,uSun),0.); float thru=pow(max(dot(-V,uSun),0.),3.)*.8+max(dot(-N,uSun),0.)*.5;
        vec3 o=c*(uAmb*(.85+.55*N.y)*1.55*ao+uSunCol*sh*dif*.80*mix(.6,1.,ao));
        o+=c*vec3(1.20,1.50,.42)*uSunCol*sh*thru*.75;
        vec3 H=normalize(V+uSun);o+=uSunCol*sh*pow(max(dot(N,H),0.),30.)*.075*(1.+uWet*1.5)+skyCol(reflect(-V,N))*(.016+.10*pow(1.-max(dot(N,V),0.),4.))*ao*(1.+uWet);
        gl_FragColor=vec4(fogged(o,vW),al); }`}),a=new $t({uniforms:i,vertexShader:Jt+_f+`
      attribute vec3 aN,aP; attribute vec4 aD; varying vec3 vW,vN,vP; varying vec4 vD; varying float vS,vR;
      void main(){ vec3 l=turnY(position,iT.z)*vec3(1.,iR*.22+.90,1.)*iT.w; vec3 w=l+vec3(iT.x,0.,iT.y); vS=crownShade(l/iT.w,iR); vR=iR; vP=aP; vD=aD; if(aD.x>.5)w=wind(w,.35,aD.y); vN=turnY(aN,iT.z); vW=w;
        gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,fragmentShader:Jt+an+Qs+`
      varying vec3 vW,vN,vP; varying vec4 vD; varying float vS,vR;
      void main(){ if(uPass>.5){gl_FragColor=vec4(1.);return;}
        vec3 V=normalize(cameraPosition-vW),N=normalize(vN); vec3 c; float gl=0.,d=length(cameraPosition-vW);
        float k,m=mapShade(vW,.0011,.0022,k); float sh=mix(vS,m*mix(vS,1.,.5),k)*cloudShade(vW.xz);
        if(vD.x>.5){ float h; c=rind(vP,vD.y,smoothstep(9.,3.,d),h); float sick=sickAt(vW.xz); float sp=smoothstep(.50,.62,n3(vP*3.2+vD.y*20.)+sick*.16-.12);
          c=mix(c,mix(vec3(.09,.030,.014),vec3(.020,.012,.008),sp),sick*(.35+.65*sp)); c*=(.80+.4*fract(vD.y*17.))*mix(1.,1.35,smoothstep(5.,25.,d)); gl=1.-sick*.6; }
        else { float b=fbm(vec2(atan(vP.x,vP.z)*3.,vP.y*9.)+vD.y*9.); c=mix(vec3(.060,.043,.030),vec3(.16,.125,.090),b); }
        float dif=max(dot(N,uSun)*.8+.2,0.);
        vec3 o=c*(uAmb*(.85+.45*N.y)*1.5*vD.z+uSunCol*sh*dif*.80+uSunCol*vec3(.30,.16,.09)*max(-N.y,0.)*.16);
        o+=(uSunCol*sh*pow(max(dot(N,normalize(V+uSun)),0.),60.)*.14*smoothstep(12.,3.,d)+skyCol(reflect(-V,N))*(.020+.15*pow(1.-max(dot(N,V),0.),5.))*vD.z)*gl;
        gl_FragColor=vec4(fogged(o,vW),1.); }`}),l=(v,M)=>{let m=[],g=[],y=[];for(let w=0;w<=M;w++)for(let _=0;_<=v;_++){let S=w/M*Math.PI,x=_/v*6.283,d=1+.03*Math.cos(6*x)*Math.sin(S)**2,b=[Math.cos(x)*Math.sin(S)*d,-Math.cos(S)*.92-(w===0?.16:0),Math.sin(x)*Math.sin(S)*d];m.push(...b),g.push(...b)}for(let w=0;w<M;w++)for(let _=0;_<v;_++){let S=w*(v+1)+_;y.push(S,S+1,S+v+1,S+1,S+v+2,S+v+1)}return{p:m,n:g,i:y}},c=[];for(let v=0;v<2;v++){let M=[];for(let _=0;_<26;_++){let S=_*2.4+n(),x=-.72+1.62*((_+.5)/26),d=Math.sqrt(Math.max(1-x*x*.92,0))*(.8+n()*.22);M.push([Math.cos(S)*d*1.16,1.48+x*1.16+(n()-.5)*.12,Math.sin(S)*d*1.16,.34+n()*.16])}let m=[];for(let _=0;_<1200;_++){let S=M[_%26],x=n()*2-1,d=n()*6.283,b=Math.sqrt(1-x*x),R=Math.pow(n(),.45)*S[3]*1.12,A=_%9===0?.55:1,P=new C(S[0]*A+Math.cos(d)*b*R,S[1]*(A<1?.92:1)+x*R*.85,S[2]*A+Math.sin(d)*b*R);P.y<.28&&(P.y=.28+n()*.2);let L=new C(P.x,(P.y-1.1)*.8,P.z),N=L.length();L.normalize();let D=L.clone().multiplyScalar(.9).add(new C((n()-.5)*1.1,.15+(n()-.6)*1,(n()-.5)*1.1)).normalize(),O=new C(n()-.5,n()*.9+.1,n()-.5).addScaledVector(L,.8);O.addScaledVector(D,-O.dot(D)).normalize(),m.push({p:P,dir:D,nor:O,side:new C().crossVectors(D,O),ao:Math.min(1,Math.max(0,(N-.45)/.85)),r:n(),s:.8+n()*.45})}let g=[];for(let _=0;_<24;_++){let S=_*2.399+.4,x=.55+1.55*n(),d=(1.3-Math.abs(x-1.4)*.36)*(.94+n()*.1);g.push([Math.cos(S)*d,x,Math.sin(S)*d,.04+n()*.014,n()])}let y=[];for(let _=0;_<4;_++){let S=_*1.6+n(),x=M[(_*6+3)%26];y.push(new $e([new C(Math.cos(S)*.06,-.05,Math.sin(S)*.06),new C(Math.cos(S)*.2,.5,Math.sin(S)*.2),new C(x[0]*.5,.95+n()*.3,x[2]*.5),new C(x[0]*.95,x[1],x[2]*.95)]))}let w=M.map(_=>new $e([new C(_[0]*.24,.62+n()*.3,_[2]*.24),new C(_[0]*.62,(_[1]+.9)*.52,_[2]*.62),new C(_[0],_[1],_[2])]));c.push(r.map((_,S)=>{let x=[],d=[],b=[],R=[],A=[];for(let H=0;H<_.cards;H++){let G=m[H],it=_.size*G.s,ot=x.length/3,gt=S?1:2;for(let Y=0;Y<=gt;Y++)for(let st of[-1,1]){let J=Y/gt,K=-J*J*.35*it;x.push(G.p.x+G.side.x*st*it*.62+G.dir.x*(J*1.35-.3)*it+G.nor.x*K,G.p.y+G.side.y*st*it*.62+G.dir.y*(J*1.35-.3)*it+G.nor.y*K,G.p.z+G.side.z*st*it*.62+G.dir.z*(J*1.35-.3)*it+G.nor.z*K),d.push(G.nor.x+G.dir.x*J*.5,G.nor.y+G.dir.y*J*.5,G.nor.z+G.dir.z*J*.5),b.push(S===2?0:.3+J,Math.min(1,G.p.y/2.4),G.ao,G.r),R.push((st*.49+.5+(S?1:0))*.5,J)}for(let Y=0;Y<gt;Y++){let st=ot+Y*2;A.push(st,st+1,st+2,st+1,st+3,st+2)}}let P={p:[],n:[],d:[],q:[],i:[]},L=l(..._.seg);for(let H=0;H<_.fruit;H++){let G=g[H],it=P.p.length/3,ot=G[3]*(S===2?2.3:S?1.15:1);for(let gt=0;gt<L.p.length;gt+=3)P.p.push(G[0]+L.p[gt]*ot,G[1]+L.p[gt+1]*ot,G[2]+L.p[gt+2]*ot),P.n.push(L.n[gt],L.n[gt+1],L.n[gt+2]),P.q.push(L.p[gt],L.p[gt+1],L.p[gt+2]),P.d.push(1,G[4],.9,0);L.i.forEach(gt=>P.i.push(it+gt))}let N=(H,G,it,ot,gt)=>{let Y=H.computeFrenetFrames(ot,!1),st=P.p.length/3;for(let J=0;J<=ot;J++){let K=H.getPointAt(J/ot),$=G+(it-G)*(J/ot);for(let dt=0;dt<gt;dt++){let Et=dt/gt*6.283,ht=Y.normals[J].clone().multiplyScalar(Math.cos(Et)).addScaledVector(Y.binormals[J],Math.sin(Et));P.p.push(K.x+ht.x*$,K.y+ht.y*$,K.z+ht.z*$),P.n.push(ht.x,ht.y,ht.z),P.q.push(K.x+ht.x*$,K.y+ht.y*$,K.z+ht.z*$),P.d.push(0,.3,.35+.3*(K.y>1.6),0)}}for(let J=0;J<ot;J++)for(let K=0;K<gt;K++){let $=st+J*gt+K,dt=st+J*gt+(K+1)%gt;P.i.push($,$+gt,dt,dt,$+gt,dt+gt)}};y.forEach(H=>N(H,.052,.012,S?4:10,S?4:7)),S<2&&w.forEach(H=>N(H,.016,.004,S?3:7,S?3:5));let D=(H,G,it,ot,gt,Y)=>{let st=new Ve;st.setAttribute("position",new Rt(H,3)),st.setAttribute("aN",new Rt(G,3)),st.setAttribute("aD",new Rt(it,4)),st.setAttribute(ot[0],new Rt(ot[1],ot[2])),st.setIndex(gt);let J=new qt(st,Y);return J.frustumCulled=!1,e.add(J),st},O=S===0?40:S===1?260:760,k=new De(new Float32Array(O*4),4),U=new De(new Float32Array(O),1);k.setUsage(al),U.setUsage(al);let V=[D(x,d,b,["aUv",R,2],A,o),D(P.p,P.n,P.d,["aP",P.q,3],P.i,a)];return V.forEach(H=>{H.setAttribute("iT",k),H.setAttribute("iR",U)}),{gs:V,iT:k,iR:U,cap:O,n:0}}))}let h=[];for(let v=0;v<js.rows;v++)for(let M=0;M<js.trees;M++)h.push({x:(js.first+v)*js.gap+(n()-.5)*.22,z:-M*js.step+(n()-.5)*.26,a:n()*6.283,s:.9+n()*.2,r:n(),k:n()*2|0});let p=h.find(v=>Math.abs(v.x)<.2&&v.z>-.3);p.x=p.z=0,p.s=1,p.r=.5,p.k=0,p.a=.6;let f=new C;function u(v,M){v.getWorldDirection(f);let m=v.position,g=6+6*M,y=17+25*M,w=Math.tan(v.fov*Math.PI/360),_=Math.hypot(w,w*v.aspect)*1.15;c.forEach(S=>S.forEach(x=>{x.n=0}));for(let S of h){let x=S.x-m.x,d=1.4-m.y,b=S.z-m.z,R=Math.sqrt(x*x+d*d+b*b),A=x*f.x+d*f.y+b*f.z;if(R>7&&(A<0||Math.sqrt(Math.max(R*R-A*A,0))>A*_+2.6))continue;let P=R<g?0:R<y?1:2,L=c[S.k][P];for(;L.n>=L.cap&&P<2;)L=c[S.k][++P];L.n>=L.cap||(L.iT.array.set([S.x,S.z,S.a,S.s],L.n*4),L.iR.array[L.n]=S.r,L.n++)}c.forEach(S=>S.forEach(x=>{x.iT.clearUpdateRanges(),x.iT.addUpdateRange(0,x.n*4),x.iR.clearUpdateRanges(),x.iR.addUpdateRange(0,x.n),x.iT.needsUpdate=x.iR.needsUpdate=!0,x.gs.forEach(d=>{d.instanceCount=x.n})}))}return{group:e,update:u,count:h.length}}function Mf(i){let t=new Fn(1800,1800).rotateX(-Math.PI/2),e=new qt(t,new $t({uniforms:i,vertexShader:"varying vec3 vW;void main(){vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",fragmentShader:Jt+an+Sh+`
      varying vec3 vW;
      void main(){ vec2 p=vW.xz; if(length(p-vec2(-13.,16.))<1.62)discard; if(uPass>.5){gl_FragColor=vec4(1.);return;}
        vec3 V=normalize(cameraPosition-vW);float d=length(cameraPosition-vW),near=smoothstep(26.,4.,d),fine=smoothstep(8.,1.5,d);
        float a=fbm(p*.6),b=fbm(p*5.),e=near>.01?vn(p*23.):.5,f=fine>.01?vn(p*71.):.5;
        vec3 soil=mix(vec3(.130,.066,.034),vec3(.225,.128,.072),a*.7+b*.5-.08);
        vec4 q=plotMix(p);vec3 c=soil;float h=b*.055+e*.014*near+f*.0045*fine,wet=q.z*.85;
        vec3 grass=mix(vec3(.030,.084,.016),vec3(.080,.150,.030),a*.8+b*.4);
        c=mix(c,grass*(.65+.7*b),q.y*.95*mix(.90,1.,smoothstep(4.,18.,d)));c*=1.-.38*q.y*smoothstep(13.,6.,d)*(.6+.6*e);
        // fallen leaves and small clods under the trees
        c=mix(c,vec3(.20,.13,.055)*(.6+e),q.x*smoothstep(.70,.82,vn(p*13.)+.1*e)*near*.7);
        if(q.w>.01){ float done=smoothstep(1.05,.95,abs(p.y-4.2)); // behind the tractor the soil is freshly turned
          float ln=sin((p.y-4.2)*6.283/.28+vn(p*2.)*1.3);float cl=fbm(p*vec2(7.,9.));vec3 t=mix(soil*.92,vec3(.105,.048,.024)*(.55+cl*1.2),done);
          c=mix(c,t,q.w);h+=q.w*done*(ln*.040+cl*.11*near);
          float tr=smoothstep(.17,.12,abs(abs(p.y-4.2)-.66))*(1.-done);h-=tr*q.w*.02;c*=1.-.18*tr*q.w; }
        float yard=smoothstep(6.6,8.2,p.y);
        if(yard>0.){float g=yardGrass(p);vec3 dust=mix(vec3(.21,.125,.075),vec3(.30,.19,.12),b);c=mix(c,mix(dust,grass*(.7+.6*b),g*.85),yard);
          wet=max(wet,.9*smoothstep(3.1,2.2,length((p-vec2(13.6,17.2))*vec2(.8,1.))+(vn(p*1.6)-.5)*1.4));
          wet=max(wet,.65*smoothstep(3.1,2.3,length(p-vec2(-13.,16.))+(vn(p*2.1)-.5)*.9)*smoothstep(.35,.6,vn(p*.9+4.)));}
        // neighbouring fields, each with its own crop and its own row direction
        vec2 o=vec2(max(max(-54.-p.x,p.x-49.6),0.),max(-199.-p.y,0.));float out1=smoothstep(.4,1.8,o.x+o.y+max(p.y-70.,0.));
        if(out1>0.){vec2 w=p+vec2(0.,(vn(p*.011)-.5)*26.);vec2 cs=vec2(62.,88.),id=floor(w/cs),fr=fract(w/cs);float r=h21(id+3.7),r2=h21(id+11.3);
          vec2 edge=min(fr,1.-fr)*cs;float bund=smoothstep(2.4,.9,min(edge.x,edge.y)+(vn(p*.5)-.5)*1.2);
          vec3 fc=r<.34?vec3(.045,.115,.022):r<.64?vec3(.080,.155,.032):r<.74?vec3(.200,.190,.065):r<.82?vec3(.150,.088,.050):vec3(.034,.092,.022);
          float co=r2<.5?w.x:w.y,ln=.5+.5*sin(co*6.283/(1.1+r2*1.6));float fw=fwidth(co);fc*=mix(1.,.62+.6*ln,smoothstep(1.,.25,fw));
          fc*=.72+.55*fbm(p*.09+r*9.)+.25*(b-.5);fc=mix(fc,vec3(.075,.090,.030)*(.6+b),bund*.8);c=mix(c,fc,out1);h+=out1*ln*.10*near;q.y=mix(q.y,1.,out1);}
        wet=max(wet,uWet*.8);c*=mix(1.,.40,wet);
        c*=1.-.24*sickAt(p)*q.y;
        vec3 N=bump(vec3(0.,1.,0.),vW,h,.95*near);
        float ao=1.;if(inPlot(p)){float r=length(treeOff(p));ao=mix(.50,1.,smoothstep(.0,1.7,r));}
        ao*=1.-.55*smoothstep(2.05,1.62,length(p-vec2(-13.,16.)));
        float sh=sunVis(vW,gridShade(vW));
        vec3 o1=c*(uAmb*(.75+.35*N.y)*1.45*ao+uSunCol*sh*max(dot(N,uSun),0.)*.86);
        // wet soil and puddles mirror the sky
        vec3 R=reflect(-V,normalize(N+vec3(0.,1.6,0.)));float pud=wet*smoothstep(.52,.70,vn(p*1.1)+.18*wet+uWet*.10);
        float rip=0.;if(uWet>.02&&d<14.){for(int i=0;i<2;i++){vec2 gq=p*(4.5+float(i)*2.1)+float(i)*7.7,cc=floor(gq),ff=fract(gq)-.5;float hh=h21(cc),aa=fract(uTime*1.2+hh),qq=length(ff)-aa*.46;rip+=sin(qq*60.)*exp(-qq*qq*700.)*(1.-aa);}}
        float fr=.03+.75*pow(1.-max(dot(V,vec3(0.,1.,0.)),0.),4.);
        o1=mix(o1,skyCol(R)*(1.+rip*.35*uWet),clamp(fr*(wet*.35+pud*.95),0.,.85)*mix(.35,1.,ao*sh+uWet*.3));
        gl_FragColor=vec4(fogged(o1,vW),1.);
      }`}));return e.frustumCulled=!1,e}function Sf(i){let t=Qe(23),e=[],n=[],s=3;for(let h=0;h<s;h++)e.push(-1,h/s,0,1,h/s,0);e.push(0,1,0);for(let h=0;h<s-1;h++){let p=h*2;n.push(p,p+1,p+2,p+1,p+3,p+2)}n.push(4,5,6);let r=new Ve;r.setAttribute("position",new Rt(e,3)),r.setIndex(n);let o=112e3,a=new Float32Array(o*4);for(let h=0;h<o;h++){if((t()<.75?1:0)&&h%7){let f=h-h%7;a[h*4]=(a[f*4]+(t()-.5)*.0045+1)%1,a[h*4+1]=(a[f*4+1]+(t()-.5)*.0045+1)%1}else a[h*4]=t(),a[h*4+1]=t();a[h*4+2]=t(),a[h*4+3]=t()}r.setAttribute("iG",new De(a,4)),r.instanceCount=o;let l=new $t({uniforms:i,side:_e,vertexShader:Jt+"bool inPlot(vec2 p){return true;} vec2 treeOff(vec2 p){return vec2(p.x-round(p.x/4.5)*4.5,p.y-round(p.y/3.)*3.);}"+Sh+`
      attribute vec4 iG; uniform vec4 uHand; uniform vec3 uFwd; varying vec3 vW,vN; varying float vT,vR; varying vec2 vB;
      void main(){ const float B=27.; vec2 c=cameraPosition.xz+uFwd.xz*B*.40; vec2 xz=mod(iG.xy*B-c,B)-B*.5+c; float t=position.y,d=length(vec3(xz.x,0.,xz.y)-cameraPosition);
        vec4 q=plotMix(xz);float y=yardGrass(xz);float in1=max(q.y*.9,y);in1=max(in1,q.x*.16*step(.86,iG.z));
        float grow=step(iG.w*.95,in1)*smoothstep(B*.52,B*.36,length(xz-c));
        float broad=step(.86,iG.w);float H=(.070+.19*iG.z*iG.z)*(1.-.45*broad)*(.55+.9*vn(xz*.5))*(1.+y*.9*vn(xz*.21+7.));H*=grow;
        float a=iG.z*47.;vec2 ld=vec2(cos(a),sin(a));float g=vn(xz*.16-vec2(uTime*.6,uTime*.3));
        vec2 b=ld*(.3+.6*iG.w)+vec2(.86,.5)*(g*g*.9+sin(uTime*3.+iG.z*20.)*.05);vec2 hd=xz-uHand.xy;b+=normalize(hd+1e-4)*exp(-dot(hd,hd)*1.1)*uHand.z*1.2;
        float bl=clamp(length(b),.02,1.6),at=bl*t;vec2 bd=b/length(b);vec3 p=vec3(bd.x*(1.-cos(at)),sin(at),bd.y*(1.-cos(at)))*H/bl;vec3 tg=vec3(bd.x*sin(at),cos(at),bd.y*sin(at));vec3 sd=vec3(-ld.y,0.,ld.x);
        p.xz+=xz;p+=sd*position.x*(.0030+.0028*iG.w)*(1.+1.9*broad)*(1.+d*.14)*(1.-t*t)*grow;vN=normalize(cross(sd,tg)+sd*position.x*.5);vW=p;vT=t;vR=iG.w;vB=vec2(in1,y);
        gl_Position=grow<.01?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:Jt+an+`varying vec3 vW,vN; varying float vT,vR; varying vec2 vB;
      void main(){ vec3 V=normalize(cameraPosition-vW),N=normalize(vN);if(dot(N,V)<0.)N=-N;N=normalize(N+vec3(0.,1.1,0.));
        vec3 c=mix(vec3(.028,.078,.014),mix(vec3(.062,.165,.028),vec3(.120,.210,.046),vR),vT);c=mix(c,vec3(.25,.19,.085),step(.95,fract(vR*13.))*.6*vT);c*=.8+.4*vn(vW.xz*.4);
        float sh=sunVis(vec3(vW.x,vW.y+.02,vW.z),gridShade(vW));float ao=mix(.55,1.,vT);
        vec3 o=c*(uAmb*1.75*ao+uSunCol*sh*(max(dot(N,uSun),0.)*.72+pow(max(dot(-V,uSun),0.),4.)*.8*vT)*ao);o+=uSunCol*sh*pow(max(dot(N,normalize(V+uSun)),0.),24.)*.05*vT*(1.+uWet*2.);
        gl_FragColor=vec4(fogged(o,vW),1.); }`}),c=new qt(r,l);return c.frustumCulled=!1,c.userData.full=o,c}var ai=new C(.42,1.22,1.62),Hi=.047,xl=new Be().setFromEuler(new ke(.42,.5,-.3)),bh=[[.1,.2,1],[-.46,.34,.72],[.52,-.05,.62],[-.3,-.28,.66],[.38,.55,.5],[-.1,.66,.42],[-.7,0,.5],[.12,-.52,.45],[.72,.36,.4]],D_=[[.02,.08],[-.05,-.13],[-.27,-.24],[.16,-.31]],bf=(i,t)=>new C(i,t,Math.sqrt(Math.max(1-i*i-t*t,.02))).normalize(),wf=(i,t,e)=>e.copy(bf(i,t)).multiplyScalar(Hi).add(ai);function Ef(i){let t=new ge,e=Qe(15),n=xl.clone().invert(),s=(J,K)=>bf(J,K).applyQuaternion(n),r={uDis:i.uDis,uM:{value:bh.map(J=>{let K=s(J[0],J[1]);return new me(K.x,K.y,K.z,J[2])})},uCr:{value:D_.map(J=>s(...J))},uSpot:{value:1}},o=[],a=[],l=120,c=80;for(let J=0;J<=c;J++)for(let K=0;K<=l;K++){let $=J/c*Math.PI,dt=K/l*6.2832,Et=1+.026*Math.cos(6*dt)*Math.sin($)**2,ht=Math.sin($)*Et,It=Math.cos($)*.93*Et;$<.35&&(It-=.05*(1-$/.35)**2),$>2.72&&(It-=.13*(($-2.72)/.42)**2),o.push(Math.sin(dt)*ht,It,Math.cos(dt)*ht)}for(let J=0;J<c;J++)for(let K=0;K<l;K++){let $=J*(l+1)+K;a.push($,$+l+1,$+1,$+1,$+l+1,$+l+2)}let h=o.length/3;for(let J=0;J<6;J++)for(let K of[0,1]){let $=o.length/3,dt=J*1.0472+.5;for(let Et=0;Et<=6;Et++)for(let ht=0;ht<=10;ht++){let It=ht/10,jt=dt+(Et/3-1)*.5*(1-It**1.8),j=.17+.02*Math.sin(It*3)+.17*It**2-K*.02*(1-It);o.push(Math.sin(jt)*j*1.25,-.93-It*.46+.07*It**3,Math.cos(jt)*j*1.25)}for(let Et=0;Et<6;Et++)for(let ht=0;ht<10;ht++){let It=$+Et*11+ht;K?a.push(It,It+11,It+1,It+1,It+11,It+12):a.push(It,It+1,It+11,It+1,It+12,It+11)}}let p=new ne;p.setAttribute("position",new Rt(o,3)),p.setIndex(a),p.computeVertexNormals();let f="vec3 tl=normalize(vec3(-.45,.55,.75));",u=J=>new $t({uniforms:Object.assign({},i,r,J),side:_e,vertexShader:"varying vec3 vW,vN,vP;void main(){vP=position;vN=normalize(mat3(modelMatrix)*normal);vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",fragmentShader:Jt+an+Qs+`varying vec3 vW,vN,vP;uniform float uDis,uSpot,uScan,uScanOn,uFound,uDew;uniform vec4 uM[${bh.length}];uniform vec3 uCr[4];
      float seg(vec3 q,vec3 a,vec3 b){vec3 e=b-a;float t=clamp(dot(q-a,e)/dot(e,e),0.,1.);return length(q-a-e*t);}
      void main(){ if(uPass>.5){gl_FragColor=vec4(1.);return;}
        vec3 V=normalize(cameraPosition-vW),N=normalize(vN);if(dot(N,V)<0.)N=-N;float h;vec3 c=rind(vP,.31,1.,h);vec3 q=normalize(vP);bool crown=vP.y<-.96;
        if(crown)c=mix(c,vec3(.30,.085,.030),.25+.5*vn(vP.xz*9.));c*=mix(1.,.62,smoothstep(-.80,-.95,vP.y)*float(!crown));
        float edge=0.,core=0.,halo=0.,ring=0.,wig=(n3(vP*8.)-.5)*.30+(n3(vP*19.)-.5)*.13+(n3(vP*47.)-.5)*.05;
        for(int i=0;i<${bh.length};i++){float gr=smoothstep(float(i)*.055,.50+float(i)*.055,uDis*uSpot);if(gr<.01)continue;float r=(length(q-uM[i].xyz)+wig*uM[i].w)/(uM[i].w*.175*gr+.001);
          halo=max(halo,smoothstep(1.75,1.0,r)*gr);edge=max(edge,smoothstep(1.06,.90,r));core=max(core,smoothstep(.74,.42,r)*gr);if(i==0)ring=smoothstep(.16,0.,abs(r-1.32));}
        // oily, water-soaked rim, then brown, then black and dry
        c=mix(c,c*vec3(.42,.34,.30)+vec3(.020,.012,.004),halo*.75);c=mix(c,vec3(.085,.030,.014)*(.7+.6*n3(vP*40.)),edge);c=mix(c,vec3(.018,.011,.008)*(.6+.9*n3(vP*60.)),core);
        float oily=halo*(1.-core);
        float op=smoothstep(.66,1.,uDis*uSpot);float cr=9.;if(op>.01){float a=min(seg(q,uCr[0],uCr[1]),min(seg(q,uCr[1],uCr[2]),seg(q,uCr[1],uCr[3])));cr=(a+(n3(vP*17.)-.5)*.050+(n3(vP*43.)-.5)*.028)/(.040*op+.0005);}
        float lip=smoothstep(2.1,1.05,cr),gap=smoothstep(1.05,.72,cr);c=mix(c,vec3(.17,.075,.030)*(.5+.8*n3(vP*50.)),lip*.75);
        N=bump(N,vW,h*.0006+(lip*.2-gap*.4-core*.7+edge*.2)*.0010,1.);
        float kk,m=mapShade(vW+N*.0006,.0016,.0016,kk);float vis=mix(1.,m,kk)*cloudShade(vW.xz);float nl=dot(N,uSun);
        float occ=mix(.55,1.,smoothstep(1.05,-.2,vP.y*.5+.5-.2*N.y));
        vec3 o=c*(uAmb*(.90+.50*N.y)*1.45+uSunCol*vis*(max(nl,0.)*.80+.05)+uSunCol*vec3(.30,.18,.08)*max(-N.y,0.)*.12)*(1.-gap*.0);
        // thin skin glows a little where the sun is behind it
        o+=c*vec3(1.6,.5,.3)*uSunCol*pow(1.-max(dot(N,V),0.),2.5)*max(dot(-V,uSun),0.)*.55*vis;
        float gloss=(1.-core*.85)*(1.-lip)*(crown?.35:1.);float f=.035+.55*pow(1.-max(dot(N,V),0.),5.);
        o+=skyCol(reflect(-V,N))*f*gloss*(1.1+uWet*1.4+oily*2.2)+uSunCol*vis*pow(max(dot(N,normalize(V+uSun)),0.),70.+oily*120.)*gloss*(.40+uWet*.7+oily*.8);
        if(gap>.01){vec3 seeds=mix(vec3(.10,.004,.008),vec3(.32,.012,.022),vn(vec2(atan(vP.x,vP.z)*16.,vP.y*16.)));seeds=seeds*(uAmb*1.2+uSunCol*.18+uNight*.8)*(.25+.75*smoothstep(.75,.1,cr))+uSunCol*.05*pow(vn(vP.xy*40.),6.);o=mix(o,seeds,gap);}
        ${f}o+=mix(c,vec3(.16,.006,.010)*(.4+.9*vn(vP.xy*38.)),gap)*uNight*vec3(2.1,1.95,1.65)*(max(dot(N,tl),0.)*.85+.05)+uNight*vec3(1.,.96,.86)*pow(max(dot(N,normalize(V+tl)),0.),55.)*.42*gloss;
        // the scan: one line of light that follows the round skin
        float y=(vW.y-${ai.y.toFixed(4)})/${Hi.toFixed(4)};float sd=y-uScan;float band=exp(-sd*sd*2600.)+exp(-abs(sd)*13.)*step(0.,sd)*.30;vec3 tone=vec3(1.05,.98,.84);vec2 gq=fract(vec2(atan(vP.x,vP.z)*9.,vP.y*9.));float grid=max(smoothstep(.05,0.,gq.x),smoothstep(.05,0.,gq.y));
        float me=step(.95,uSpot);o+=me*tone*uScanOn*(band*.85+grid*exp(-abs(sd)*7.)*step(0.,sd)*.22)+me*tone*ring*uFound*(.55+.3*sin(uTime*3.));
        gl_FragColor=vec4(fogged(o,vW),1.);}`}),v=(J,K,$,dt)=>{let Et=new qt(p,u({uSpot:{value:dt}}));return Et.position.copy(J),Et.scale.setScalar(K),Et.quaternion.copy($),Et.frustumCulled=!1,t.add(Et),Et};v(ai,Hi,xl,1);let M=ai.clone().add(new C(-.155,.045,-.115)),m=ai.clone().add(new C(.21,.085,-.23));v(M,.043,new Be().setFromEuler(new ke(.2,1.9,.25)),.85),v(m,.04,new Be().setFromEuler(new ke(.1,3.1,-.2)),.6);let g=[],y=[],w=[],_=(J,K,$)=>{let dt=new $e(J),Et=26,ht=10,It=dt.computeFrenetFrames(Et,!1),jt=g.length/3;for(let j=0;j<=Et;j++){let ut=dt.getPointAt(j/Et),rt=(K+($-K)*(j/Et))*(1+.05*Math.sin(j*1.9));for(let yt=0;yt<ht;yt++){let ft=yt/ht*6.283,Ut=It.normals[j].clone().multiplyScalar(Math.cos(ft)).addScaledVector(It.binormals[j],Math.sin(ft));g.push(ut.x+Ut.x*rt,ut.y+Ut.y*rt,ut.z+Ut.z*rt),y.push(Ut.x,Ut.y,Ut.z)}}for(let j=0;j<Et;j++)for(let ut=0;ut<ht;ut++){let rt=jt+j*ht+ut,yt=jt+j*ht+(ut+1)%ht;w.push(rt,rt+ht,yt,yt,rt+ht,yt+ht)}return dt},S=ai,x=(J,K,$)=>new C(S.x+J,S.y+K,S.z+$),d=new C(0,Hi*.9,0).applyQuaternion(xl).add(S),b=new C(0,.043*.9,0).applyQuaternion(new Be().setFromEuler(new ke(.2,1.9,.25))).add(M),R=_([x(-.55,-.05,-1),x(-.4,.18,-.55),x(-.16,.205,-.14),x(.03,.135,-.03),x(.2,.125,.015),x(.33,.07,.03)],.014,.0022);_([x(.03,.135,-.03),x(.028,.1,-.022),d],.003,.0036),_([x(-.16,.205,-.14),x(-.158,.13,-.125),b],.003,.0036);let A=_([x(-.16,.205,-.14),x(-.24,.17,0),x(-.3,.1,.07)],.004,.0015);_([x(.2,.125,.015),x(.21,.15,-.1),m.clone().add(new C(0,.036,0))],.003,.004);let P=new ne;P.setAttribute("position",new Rt(g,3)),P.setAttribute("normal",new Rt(y,3)),P.setIndex(w);let L=`float kk,m=mapShade(vW+N*.0006,.0016,.0016,kk);float vis=mix(1.,m,kk)*cloudShade(vW.xz);${f}`,N=new qt(P,new $t({uniforms:i,vertexShader:"varying vec3 vW,vN;void main(){vN=normal;vW=position;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",fragmentShader:Jt+an+`varying vec3 vW,vN;void main(){if(uPass>.5){gl_FragColor=vec4(1.);return;}vec3 V=normalize(cameraPosition-vW),N=normalize(vN);float b=fbm(vW.xy*vec2(180.,90.)+vW.z*120.);N=bump(N,vW,b*.0012,1.);${L}vec3 c=mix(vec3(.080,.052,.030),vec3(.20,.145,.090),b);vec3 o=c*(uAmb*(.9+.4*N.y)*1.4+uSunCol*vis*max(dot(N,uSun),0.)*.8+uNight*1.7*max(dot(N,tl),0.));o+=skyCol(reflect(-V,N))*.05*uWet;gl_FragColor=vec4(fogged(o,vW),1.);}`}));t.add(N);let D={p:[],n:[],u:[],i:[]},O=new C,k=(J,K,$,dt,Et,ht,It)=>{let jt=D.p.length/3,j=new C().crossVectors(K,$).normalize(),ut=new C().crossVectors(j,K).normalize(),rt=16,yt=6;for(let ft=0;ft<=rt;ft++){let Ut=ft/rt,Lt=Et*Math.pow(Math.sin(Math.PI*Math.min(.035+Ut*.965,1)**.82),.85)+6e-4;for(let te=0;te<=yt;te++){let Qt=te/yt*2-1,de=Math.abs(Qt)**1.3*Lt*.42+Math.sin(Ut*17+It*9+Qt)*Lt*.1*Math.abs(Qt),B=J.clone().addScaledVector(K,Ut*dt).addScaledVector(ut,de-ht*Ut*Ut*dt).addScaledVector(j,Qt*Lt);D.p.push(B.x,B.y,B.z);let Ce=ut.clone().addScaledVector(K,2*ht*Ut).addScaledVector(j,-Qt*.5).normalize();D.n.push(Ce.x,Ce.y,Ce.z),D.u.push(Qt,Ut,It)}}for(let ft=0;ft<rt;ft++)for(let Ut=0;Ut<yt;Ut++){let Lt=jt+ft*(yt+1)+Ut;D.i.push(Lt,Lt+1,Lt+yt+1,Lt+1,Lt+yt+2,Lt+yt+1)}},U=(J,K,$,dt,Et)=>{for(let ht=0;ht<dt;ht++){let It=K+($-K)*ht/dt,jt=J.getPointAt(It);J.getTangentAt(It,O);for(let j of[-1,1]){let ut=e()*6.283,rt=O.clone().multiplyScalar(.55+e()*.4).add(new C(Math.cos(ut),Math.sin(ut)*.8+.05,Math.sin(ut*1.7)*.9).multiplyScalar(.75)).normalize();rt.z>.45&&Math.abs(jt.x-S.x)<.1&&(rt.z*=-.6),k(jt,rt,new C(j*.3,1,.45),Et*(.7+e()*.55),Et*(.105+e()*.035),.12+e()*.38,e())}}k(J.getPointAt($),J.getTangentAt($,O).clone(),new C(0,1,.4),Et,Et*.13,.2,e())};U(R,.42,.99,15,.068),U(A,.2,.98,7,.062),U(R,.05,.42,9,.075),k(x(.03,.135,-.03),new C(-.72,-.3,.42).normalize(),new C(.2,1,.5),.07,.0098,.34,.37),k(x(.05,.132,-.028),new C(.8,-.24,.36).normalize(),new C(-.2,1,.5),.066,.0092,.3,.62);let V=new ne;V.setAttribute("position",new Rt(D.p,3)),V.setAttribute("normal",new Rt(D.n,3)),V.setAttribute("aU",new Rt(D.u,3)),V.setIndex(D.i);let H=new qt(V,new $t({uniforms:Object.assign({},i,r),side:_e,vertexShader:Jt+"attribute vec3 aU;varying vec3 vW,vN,vU;void main(){vU=aU;vN=normal;vec3 p=position;float k=aU.y*aU.y;p+=vec3(sin(uTime*1.3+aU.z*30.),sin(uTime*1.9+aU.z*50.)*1.2,cos(uTime*1.1+aU.z*40.))*k*.0022*(1.+uWet*1.4);vW=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:Jt+an+`uniform float uDis;varying vec3 vW,vN,vU;void main(){if(uPass>.5){gl_FragColor=vec4(1.);return;}vec3 V=normalize(cameraPosition-vW),N=normalize(vN);if(dot(N,V)<0.)N=-N;
      float au=abs(vU.x),vein=abs(fract(vU.y*11.-au*1.6)-.5)*2.;float side=smoothstep(.80,.98,vein)*smoothstep(1.,.2,au),rib=smoothstep(.13,.02,au);float cell=vn(vec2(vU.x*24.,vU.y*90.)+vU.z*50.);
      N=bump(N,vW,-side*.00022+rib*.0004+cell*.00010,1.);
      vec3 c=mix(vec3(.026,.070,.013),vec3(.060,.125,.022),vU.z*.7+.3*vn(vU.xy*vec2(2.,5.)+vU.z*9.));c*=.86+.24*cell;c=mix(c,vec3(.145,.185,.055),rib*.65+side*.25);c=mix(c,vec3(.21,.065,.025),smoothstep(.80,1.,vU.z)*smoothstep(.2,1.,vU.y)*.55);
      vec2 g=vec2(vU.x*3.,vU.y*11.)+vU.z*77.,id=floor(g),f=fract(g)-.5;float r=h21(id),on=step(.70,r)*smoothstep(r*.7,r*.7+.4,uDis);float s=length((f-(vec2(h21(id+3.),h21(id+7.))-.5)*.5)*vec2(1.,1.15))/(.10+.20*r*on);
      c=mix(c,vec3(.24,.20,.045),smoothstep(1.9,.9,s)*on*.7);c=mix(c,vec3(.050,.020,.010),smoothstep(1.,.75,s)*on);
      ${L}float thru=max(dot(-N,uSun),0.)*.65+pow(max(dot(-V,uSun),0.),3.)*.75;
      vec3 o=c*(uAmb*(.85+.45*N.y)*1.5+uSunCol*vis*max(dot(N,uSun),0.)*.80)+c*vec3(1.6,1.5,.42)*uSunCol*thru*mix(.12,1.,vis)*(1.-rib*.5)*.95;
      o+=skyCol(reflect(-V,N))*(.035+.32*pow(1.-max(dot(N,V),0.),4.))*(1.+uWet*1.6)+uSunCol*vis*pow(max(dot(N,normalize(V+uSun)),0.),48.)*(.20+uWet*.5);
      o+=c*uNight*vec3(1.9,1.8,1.5)*(max(dot(N,tl),0.)*.7+.04)*.7+uNight*vec3(.9,.88,.8)*pow(max(dot(N,normalize(V+tl)),0.),40.)*.10;gl_FragColor=vec4(fogged(o,vW),1.);}`}));t.add(H);let G=new hs(1,20,14),it=new Ve;it.index=G.index,it.setAttribute("position",G.attributes.position);let ot=[];for(let J=0;J<90;J++){let K=e()*2-1,$=e()*6.283,dt=Math.sqrt(1-K*K),Et=new C(Math.cos($)*dt,K,Math.sin($)*dt),ht=6e-4+e()**4*.0019;Et.z<-.3||ot.push(S.x+Et.x*(Hi*.985),S.y+Et.y*Hi*.94,S.z+Et.z*(Hi*.985),ht)}for(let J=0;J<90;J++){let K=e()*D.p.length/3|0,$=7e-4+e()**3*.0018;ot.push(D.p[K*3]+D.n[K*3]*$*.4,D.p[K*3+1]+D.n[K*3+1]*$*.4,D.p[K*3+2]+D.n[K*3+2]*$*.4,$)}it.setAttribute("iP",new De(new Float32Array(ot),4)),it.instanceCount=ot.length/4;let gt=new qt(it,new $t({uniforms:Object.assign({},i),transparent:!0,vertexShader:`attribute vec4 iP;uniform float uDew;varying vec3 vN,vW;varying float vF;void main(){vN=position;vF=step(length(iP.xyz-vec3(${S.toArray().map(J=>J.toFixed(4)).join(",")})),.056);vec3 p=iP.xyz+position*iP.w*uDew;vW=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:Jt+an+`varying vec3 vN,vW;varying float vF;void main(){if(uPass>.5)discard;vec3 V=normalize(cameraPosition-vW),N=normalize(vN);vec3 under=mix(vec3(.060,.120,.030),vec3(.26,.030,.026),vF);${L}
      vec3 th=under*(uAmb*1.7+uSunCol*vis*(.35+1.1*pow(max(dot(-N,normalize(uSun*vec3(1.,1.,1.)+vec3(0.,.2,0.))),0.),3.))+uNight*1.6);float f=.03+.97*pow(1.-max(dot(N,V),0.),5.);vec3 o=mix(th*(.35+1.1*max(dot(-N,normalize(uSun+vec3(0.,.6,0.)))+.25,0.)),skyCol(reflect(-V,N)),f)+skyCol(vec3(N.x,.6,N.z))*.10*smoothstep(.2,.9,N.y)+uSunCol*vis*pow(max(dot(N,normalize(V+uSun)),0.),90.)*.30+uNight*pow(max(dot(N,normalize(V+tl)),0.),120.)*.7;gl_FragColor=vec4(min(o*1.1,vec3(.85)),clamp(.26+.8*f+.5*pow(max(dot(N,normalize(V+uSun)),0.),90.),0.,.9));}`}));gt.frustumCulled=!1,t.add(gt);let Y=new qt(G,gt.material.clone());Y.material.uniforms=Object.assign({},i),Y.material.vertexShader="varying vec3 vN,vW;varying float vF;void main(){vN=normalize(mat3(modelMatrix)*position);vF=0.;vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",Y.frustumCulled=!1,t.add(Y);let st=new C(0,-1.22*Hi,0).applyQuaternion(xl).add(S);return t.traverse(J=>{J.frustumCulled=!1}),{group:t,dew:gt,run(J,K){let $=K>.3?1.1:3.4,dt=J%$/$,Et=.0026;if(dt<.72){let ht=dt/.72;Y.position.copy(st),Y.position.y-=Et*ht,Y.scale.set(Et*ht*.9,Et*ht*(1+ht*.35),Et*ht*.9)}else{let ht=(dt-.72)*$;Y.position.copy(st),Y.position.y-=Et+4.9*ht*ht,Y.scale.set(Et*.85,Et*1.1,Et*.85)}}}}var Qr=new C;function zn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Qr.copy(t),Qr[n]=0,Qr.normalize();let c=.5*o/(o+a),h=1-Qr.angleTo(i)/l;return Math.sign(Qr[e])===1?h*c:a/(o+a)+c+c*(1-h)}var _l=class i extends Un{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new C,c=new C,h=new C(t,e,n).divideScalar(2).subScalar(r),p=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,v=p.length/6,M=new C,m=.5/o;for(let g=0,y=0;g<p.length;g+=3,y+=2)switch(l.fromArray(p,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),p[g+0]=h.x*Math.sign(l.x)+c.x*r,p[g+1]=h.y*Math.sign(l.y)+c.y*r,p[g+2]=h.z*Math.sign(l.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/v)){case 0:M.set(1,0,0),u[y+0]=zn(M,c,"z","y",r,n),u[y+1]=1-zn(M,c,"y","z",r,e);break;case 1:M.set(-1,0,0),u[y+0]=1-zn(M,c,"z","y",r,n),u[y+1]=1-zn(M,c,"y","z",r,e);break;case 2:M.set(0,1,0),u[y+0]=1-zn(M,c,"x","z",r,t),u[y+1]=zn(M,c,"z","x",r,n);break;case 3:M.set(0,-1,0),u[y+0]=1-zn(M,c,"x","z",r,t),u[y+1]=1-zn(M,c,"z","x",r,n);break;case 4:M.set(0,0,1),u[y+0]=1-zn(M,c,"x","y",r,t),u[y+1]=1-zn(M,c,"y","x",r,e);break;case 5:M.set(0,0,-1),u[y+0]=zn(M,c,"x","y",r,t),u[y+1]=1-zn(M,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var Ye=0,vs=1,Hn=2,li=3,yl=4,wh=5,ki=6,tr=7,Pe=8,Eh=9,ie=10;var Tf=12,Af=13;function er(i,t={},e=0){return new $t({uniforms:Object.assign({},i,{uTint:{value:new C(1,1,1)}},t),side:_e,vertexShader:`attribute vec3 aC;attribute float aK;varying vec3 vW,vN,vP,vC,vO;varying float vK;
      ${e?`attribute vec4 aB;uniform mat4 uBone[${e}];`:""}
      void main(){vP=position;vC=aC;vK=aK;vec3 p=position,n=normal;vO=normal;
        ${e?"mat4 b=uBone[int(aB.x+.5)]*aB.y+uBone[int(aB.z+.5)]*aB.w;p=(b*vec4(p,1.)).xyz;n=mat3(b)*n;":""}
        vN=normalize(mat3(modelMatrix)*n);vW=(modelMatrix*vec4(p,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,fragmentShader:Jt+an+`varying vec3 vW,vN,vP,vC,vO;varying float vK;uniform vec3 uTint;
      void main(){ if(uPass>.5){gl_FragColor=vec4(1.);return;}
        vec3 V=normalize(cameraPosition-vW),N=normalize(vN);if(dot(N,V)<0.)N=-N;float d=length(cameraPosition-vW),nr=smoothstep(14.,3.,d);
        vec3 c=vC,on=abs(vO);float k=floor(vK+.5),gl=.1,sh0=20.,met=0.,h=0.,hk=0.,tr=0.;
        vec2 uv=on.y>.7?vP.xz:on.x>on.z?vP.zy:vP.xy;float n=fbm(uv*3.1+vC.xy*7.),f=vn(uv*41.);
        if(k==0.){float dust=smoothstep(.95,.25,vW.y+n*.5)*.55+.10*smoothstep(.45,.8,n);c=mix(c,vec3(.27,.165,.10),dust*.8);gl=.85*(1.-dust);sh0=130.;c*=.95+.1*f;}
        else if(k==1.){c=mix(c,vec3(.21,.13,.082),smoothstep(.35,.75,n+.25*f)*.75);gl=.10;}
        else if(k==2.){c*=.75+.45*f;met=.8;gl=.7;sh0=60.;c=mix(c,vec3(.17,.075,.035),smoothstep(.58,.75,n)*.6);}
        else if(k==3.){float w=vn(uv*vec2(5.,2.2)+n*2.)*.7+vn(uv*vec2(13.,5.)+3.)*.3;h=w*.030+vn(uv*230.)*.0006;hk=1.1;c*=.80+.36*w;gl=.02;tr=.30;c=mix(c,vec3(.26,.16,.10),smoothstep(.5,.05,vP.y)*.45);}
        else if(k==4.){c*=.88+.2*n;gl=.28;sh0=18.;tr=.05;}
        else if(k==5.||k==13.){ // courses of stone or brick around the well
          vec2 q=k==5.?vec2(atan(vP.x,vP.z)*2.05/.36,on.y>.7?length(vP.xz)*4.:vP.y/.21):vec2((on.x>on.z?vP.z:vP.x)/.23,vP.y/.075);float row=floor(q.y);q.x+=row*.5+h21(vec2(row,2.))*.4*step(k,6.);
          if(k==5.)q+=(vec2(vn(q*2.3),vn(q*2.3+9.))-.5)*.18;vec2 id=floor(q),fr=fract(q);vec2 e=min(fr,1.-fr)*(k==5.?vec2(1.7,1.):vec2(3.,1.));float m=smoothstep(.02,k==5.?.17:.13,min(e.x,e.y));float r=h21(id);
          c=mix(vec3(.21,.185,.155),c*(.62+.75*r)*(.75+.5*fbm(uv*9.+r*20.)),m);h=m*.030+fbm(uv*14.+r*9.)*.018;hk=1.;c=mix(c,vec3(.050,.062,.022),smoothstep(.45,.75,n+.35*smoothstep(.35,-1.5,vP.y))*.65);gl=.04;}
        else if(k==6.){c*=.72+.5*n;c*=.93+.12*f;h=fbm(uv*18.)*.006;hk=1.;c=mix(c,vec3(.055,.060,.035),smoothstep(.55,.85,n+.3*smoothstep(.4,0.,vP.y))*.55);gl=.05;}
        else if(k==7.){float g=fbm(vec2(uv.x*22.,uv.y*2.));c*=.55+.85*g;h=g*.006;hk=1.;gl=.06;}
        else if(k==8.){c*=.94+.1*n;gl=.45;sh0=50.;tr=.18;}
        else if(k==9.){gl=1.2;sh0=200.;}
        else if(k==10.){c*=.7+.6*n;gl=.30;sh0=30.;c=mix(c,vec3(.15,.062,.030),smoothstep(.5,.72,n)*.55);}
        else if(k==12.){float w=sin(vP.x*6.283/.095);h=w*.012;hk=1.;c*=.72+.4*n;c=mix(c,vec3(.17,.075,.035),smoothstep(.52,.72,fbm(vP.xz*2.3))*.7);gl=.30;met=.4;}
        c*=k==3.||k==0.?uTint:vec3(1.);
        if(hk>0.)N=bump(N,vW,h,hk*nr);
        float vis=sunVis(vW+N*.01,gridShade(vW)),nl=max(dot(N,uSun),0.);float con=mix(.45,1.,smoothstep(-.02,.45,vW.y));if(k==5.&&vP.y<-.02)con=mix(.10,.45,smoothstep(-3.2,-.02,vP.y)); 
        vec3 o=c*(1.-met*.6)*(uAmb*(.80+.45*N.y)*1.5*con+uSunCol*vis*nl*.82+uSunCol*vec3(.30,.16,.09)*max(-N.y+.15,0.)*.20*con);
        o+=c*uSunCol*vis*max(dot(-N,uSun),0.)*tr*vec3(1.1,1.,.8);
        vec3 R=reflect(-V,N);float fr=mix(.04+.7*pow(1.-max(dot(N,V),0.),5.),.75,met);vec3 rc=R.y>0.?skyCol(R):mix(skyCol(vec3(R.x,.02,R.z)),c.xxx*0.+vec3(.12,.07,.04)*(uAmb*2.+uSunCol*.3),smoothstep(0.,-.25,R.y));
        o+=rc*fr*gl*mix(vec3(1.),c*2.,met)*con*.7+uSunCol*vis*pow(max(dot(N,normalize(V+uSun)),0.),sh0)*gl*.75;
        if(k==4.||k==3.)o+=uSunCol*c*pow(1.-max(dot(N,V),0.),3.)*pow(max(dot(-V,uSun),0.),2.)*.9*vis;
        gl_FragColor=vec4(fogged(o*(1.-uWet*.12),vW),1.);}`})}var Xe=class{constructor(){this.p=[],this.n=[],this.c=[],this.k=[],this.i=[]}add(t,e,n,s){let r=this.p.length/3,o=t.attributes.position,a=t.attributes.normal,l=new C,c=s?new Kt().getNormalMatrix(s):null;for(let h=0;h<o.count;h++)l.fromBufferAttribute(o,h),s&&l.applyMatrix4(s),this.p.push(l.x,l.y,l.z),l.fromBufferAttribute(a,h),c&&l.applyMatrix3(c).normalize(),this.n.push(l.x,l.y,l.z),this.c.push(...n),this.k.push(e);if(t.index)for(let h of t.index.array)this.i.push(r+h);else for(let h=0;h<o.count;h++)this.i.push(r+h);return this}at(t=0,e=0,n=0,s=0,r=0,o=0){return new re().makeRotationFromEuler(new ke(s,r,o)).setPosition(t,e,n)}box(t,e,n,s,r,o,a,l,c=.012,h,p,f){return this.add(new _l(n,s,r,2,Math.min(c,n/2.01,s/2.01,r/2.01)),t,e,this.at(o,a,l,h,p,f))}rod(t,e,n,s,r,o=r,a=12){let l=new C(...n),c=new C(...s),h=c.clone().sub(l),p=new re().makeRotationFromQuaternion(new Be().setFromUnitVectors(new C(0,1,0),h.clone().normalize())).setPosition(l.addScaledVector(h,.5));return this.add(new os(o,r,h.length(),a),t,e,p)}tube(t,e,n,s,r=24,o=8){return this.add(new us(new $e(n.map(a=>new C(...a))),r,s,o),t,e)}lathe(t,e,n,s,r=40){let o=new Ur(n.map(a=>new pt(...a)),r);return this.add(o,t,e,s)}mesh(t){let e=new ne;return e.setAttribute("position",new Rt(this.p,3)),e.setAttribute("normal",new Rt(this.n,3)),e.setAttribute("aC",new Rt(this.c,3)),e.setAttribute("aK",new Rt(this.k,1)),e.setIndex(this.i),new qt(e,t)}};var to=[.42,.022,.016],ci=[.085,.088,.092],ln=[.016,.016,.017],Ml=[.62,.55,.42],Th=[.022,.021,.02],vn=[.11,.095,.085];function Rf(i,t,e,n,s){let r=new Xe,o=new re().makeRotationX(Math.PI/2),a=e/2;if(r.lathe(vs,Th,[[n,-a*.78],[n+.02,-a*.92],[t*.8,-a*1.02],[t*.93,-a*.9],[t*.965,-a*.55],[t*.972,0],[t*.965,a*.55],[t*.93,a*.9],[t*.8,a*1.02],[n+.02,a*.92],[n,a*.78]],o,56),s)for(let c=0;c<s;c++)for(let h of[-1,1]){let p=(c+(h>0?.5:0))/s*6.283,f=new re().makeRotationZ(p).multiply(new re().makeTranslation(0,t*.965,h*a*.5)).multiply(new re().makeRotationY(h*.75)),u=new Un(.052,.055,e*.66);r.add(u,vs,Th,f)}else for(let c of[-.5,0,.5])r.lathe(vs,Th,[[t*.94,c*e*.55-.014],[t,c*e*.55-.008],[t,c*e*.55+.008],[t*.94,c*e*.55+.014]],o,56);r.lathe(Ye,Ml,[[n+.012,-a*.8],[n-.02,-a*.72],[n-.035,-a*.1],[n-.035,a*.1],[n-.02,a*.72],[n+.012,a*.8]],o,40),r.lathe(Ye,Ml,[[.03,.03],[n*.35,.035],[n*.55,.075],[n*.98,.03]],o,40),r.lathe(ie,vn,[[0,.11],[.05,.11],[.06,.03],[.1,.03]],o,20),r.lathe(ie,vn,[[0,-.09],[.07,-.09],[.08,0]],o,20);for(let c=0;c<8;c++){let h=c/8*6.283;r.rod(ie,vn,[Math.cos(h)*n*.45,Math.sin(h)*n*.45,.04],[Math.cos(h)*n*.45,Math.sin(h)*n*.45,.085],.014,.014,6)}let l=r.mesh(i);return l.frustumCulled=!1,l}function Cf(i){let t=new ge,e=new ge,n=er(i),s=new Xe;n.uniforms.uTint={value:new C(1,1,1)};let r=.72,o=.4,a=1.92;{let u=[],m=_=>{let S=.285-.035*_*_-(_>.93?.05*((_-.93)/.07)**2:0),x=1.33-.1*_*_-(_>.9?.09*((_-.9)/.1)**2:0),d=.88+.02*_;return{w:S,top:x,bot:d,x:.74+_*1.42}},g=[],y=[];for(let _=0;_<=10;_++){let S=m(_/10);for(let x=0;x<=20;x++){let d=x/20*Math.PI,b=Math.cos(d),R=Math.sin(d),A=.42;g.push(S.x,S.bot+(S.top-S.bot)*Math.pow(R,A),Math.sign(b)*Math.pow(Math.abs(b),A)*S.w)}}for(let _=0;_<10;_++)for(let S=0;S<20;S++){let x=_*21+S,d=x+20+1;y.push(x,x+1,d,x+1,d+1,d)}let w=new ne;w.setAttribute("position",new Rt(g,3)),w.setIndex(y),w.computeVertexNormals(),s.add(w,Ye,to)}s.box(Ye,ln,.03,.34,.36,2.155,1.015,0,.03);for(let u=0;u<9;u++)s.box(Hn,[.24,.24,.24],.012,.012,.32,2.175,.88+u*.034,0,.005);s.box(Ye,Ml,.02,.3,.022,2.178,1.02,0,.008);for(let u of[-1,1]){s.rod(Eh,[.55,.52,.45],[2.1,1.13,u*.165],[2.185,1.13,u*.165],.062,.066,20),s.rod(Hn,[.3,.3,.3],[2.06,1.13,u*.165],[2.176,1.13,u*.165],.071,.073,20);for(let v=0;v<6;v++)s.box(Ye,ln,.17,.016,.01,1.05+v*.012,.99+v*.034,u*.282,.004);s.box(Ye,Ml,.95,.035,.008,1.42,.965,u*.278,.004)}s.box(ie,ci,.95,.4,.3,1.3,.72,0,.03);for(let u=0;u<4;u++)s.box(ie,vn,.12,.22,.36,.95+u*.19,.8,0,.02);s.rod(ie,vn,[1.8,.72,-.12],[1.8,.72,.12],.11,.11,18),s.rod(Pe,[.35,.28,.06],[1.05,.62,.17],[1.05,.8,.17],.045,.045,14),s.box(ie,ci,1.05,.38,.34,.38,.66,0,.05),s.rod(ie,ci,[0,r,-.62],[0,r,.62],.1,.1,16),s.box(ie,ci,.26,.24,.28,2,.6,0,.03),s.rod(ie,ci,[a,.47,-.52],[a,.47,.52],.045,.045,12),s.rod(ie,ci,[a,.4,-.6],[a,.4,.6],.03,.03,10),s.rod(ie,[.05,.045,.042],[1.62,1.2,.17],[1.62,1.44,.17],.028,.028,12),s.rod(ie,[.06,.045,.036],[1.62,1.44,.17],[1.62,1.78,.17],.048,.048,14),s.rod(ie,[.05,.04,.036],[1.62,1.78,.17],[1.6,1.98,.17],.026,.026,12),s.box(Ye,to,.16,.46,.44,.7,1.1,0,.04),s.box(Pe,ln,.05,.2,.34,.615,1.26,0,.02,0,0,.35),s.rod(ie,ln,[.66,1.22,0],[.47,1.36,0],.018);for(let u of[-1,1])s.box(ie,ci,.62,.03,.26,.52,.56,u*.31,.01),s.box(Pe,ln,.09,.02,.09,.72,.68,u*.24,.008,0,0,.6);for(let u of[-1,1]){let v=new os(r+.085,r+.085,.36,26,1,!0,Math.PI*.51,Math.PI*.86);s.add(v,Ye,to,new re().makeTranslation(0,r,u*.6).multiply(new re().makeRotationX(Math.PI/2)));let M=new Vs;M.absarc(0,0,r+.085,-.02,Math.PI*.86,!1),M.lineTo(Math.cos(Math.PI*.86)*.35,.12),M.lineTo(.3,.02),s.add(new Dr(M,{depth:.012,bevelEnabled:!1,curveSegments:24}),Ye,to,s.at(0,r,u*.42-.006)),s.box(Eh,[.35,.02,.01],.02,.06,.1,-.76,1.02,u*.6,.008)}s.box(Pe,ln,.4,.09,.42,.1,1.05,0,.04),s.box(Pe,ln,.09,.3,.4,-.1,1.22,0,.04,0,0,.15),s.rod(ie,ln,[.1,.82,0],[.1,1.02,0],.05),s.tube(Ye,ln,[[-.3,.85,-.44],[-.32,1.6,-.43],[-.33,2.02,-.36],[-.33,2.1,0],[-.33,2.02,.36],[-.32,1.6,.43],[-.3,.85,.44]],.028,40,10);for(let u of[-1.15,-1.62])s.box(Ye,[.05,.13,.3],.07,.07,1.9,u,.6,0,.012);for(let u of[-.9,-.3,.3,.9])s.box(Ye,[.05,.13,.3],.52,.06,.05,-1.385,.6,u,.01);s.rod(ie,ci,[-.18,.55,-.26],[-1.15,.58,-.4],.025),s.rod(ie,ci,[-.18,.55,.26],[-1.15,.58,.4],.025),s.rod(Ye,to,[-.25,.98,0],[-1.18,1.08,0],.024),s.rod(Ye,[.05,.13,.3],[-1.15,.6,-.3],[-1.18,1.08,0],.024),s.rod(Ye,[.05,.13,.3],[-1.15,.6,.3],[-1.18,1.08,0],.024);for(let u=0;u<9;u++){let v=u%2?-1.62:-1.15,M=-.84+u*.21;s.tube(ie,vn,[[v,.62,M],[v-.17,.56,M],[v-.2,.34,M],[v-.05,.1,M],[v+.1,-.06,M]],.017,12,6)}let l=s.mesh(n);e.add(l);let c=new Xe;c.add(new Ws(.185,.014,10,36),Pe,ln);for(let u=0;u<3;u++)c.rod(Hn,[.2,.2,.2],[0,0,0],[Math.cos(u*2.094+.5)*.18,Math.sin(u*2.094+.5)*.18,0],.008);let h=new ge,p=c.mesh(n);h.add(p),h.position.set(.46,1.37,0),h.rotation.set(0,Math.PI/2,0),h.rotateX(-.95+Math.PI/2-.35),e.add(h),t.add(e);let f=[];for(let u of[-1,1]){let v=Rf(n,r,.34,.42,18),M=Rf(n,o,.18,.21,0);v.position.set(0,r,u*.6),M.position.set(a,o,u*.62),u<0&&(v.rotation.y=Math.PI,M.rotation.y=Math.PI);let m=new ge,g=new ge;m.position.copy(v.position),g.position.copy(M.position),v.position.set(0,0,0),M.position.set(0,0,0),m.add(v),g.add(M),t.add(m,g),f.push([m,r],[g,o])}return t.traverse(u=>{u.frustumCulled=!1}),{group:t,body:e,steer:p,roll(u,v,M){for(let[g,y]of f)g.rotation.z=-u/y;let m=M?1:0;e.position.y=Math.sin(v*47)*.0022*m+Math.sin(u*2.6)*.01,e.rotation.z=Math.sin(u*1.9)*.007,e.rotation.x=Math.sin(u*1.3+1)*.01,p.rotation.z=Math.sin(u*.7)*.1}}}function nr(i,t,e,n={}){let s=Qe(t),r=new Float32Array(t*4);for(let l=0;l<r.length;l++)r[l]=s();let o=new Ve;o.setAttribute("position",new Rt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),o.setIndex([0,1,2,0,2,3]),o.setAttribute("iR",new De(r,4)),o.instanceCount=t;let a=new qt(o,new $t({uniforms:Object.assign({},i,n),transparent:!0,depthWrite:!1,vertexShader:Jt+`attribute vec4 iR;varying vec2 vU;varying vec4 vC;varying vec3 vW;varying float vR;${Object.keys(n).map(l=>`uniform ${n[l].value.isVector3?"vec3":"float"} ${l};`).join("")}
      void main(){vec3 p=vec3(0.);float s=.1;vec4 c=vec4(1.);vR=iR.w;${e}
      vec3 rgt=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),upw=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);vU=position.xy;vC=c;vW=p+(rgt*position.x+upw*position.y)*s;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,fragmentShader:Jt+an+`varying vec2 vU;varying vec4 vC;varying vec3 vW;varying float vR;void main(){float r=length(vU);if(r>1.)discard;float a=vC.a*pow(1.-r*r,1.5)*(vR<0.?1.:.45+.9*vn(vU*1.7+vR*40.+uTime*.12));if(a<.003)discard;
      vec3 v=normalize(vW-cameraPosition);float k,m=mapShade(vW,.004,.002,k);float vis=mix(gridShade(vW),m,k);
      vec3 o=vC.rgb*(uAmb*1.7+uSunCol*vis*(.34+1.5*pow(max(dot(v,uSun),0.),6.)));gl_FragColor=vec4(fogged(o,vW),a);}`}));return a.frustumCulled=!1,a.renderOrder=5,a}var pn=[-13,16],Zn=[13,15.5];function Pf(i){let t=new ge,e=er(i),n=Qe(31),s=new Xe,r=[.27,.215,.165];s.lathe(wh,r,[[1.62,-5.2],[1.62,.78],[1.6,.84]],null,72),s.lathe(wh,r,[[2.05,-.1],[2.05,.84]],null,72),s.lathe(ki,[.36,.32,.27],[[1.585,.8],[1.585,.885],[1.6,.9],[2.08,.9],[2.095,.885],[2.095,.82],[2.05,.81]],null,72),s.lathe(ki,[.3,.25,.2],[[2.05,.05],[2.75,.035],[2.8,-.05]],null,72);for(let U of[-1,1])s.rod(tr,[.2,.125,.07],[U*1.83,.5,0],[U*1.8,2.72,0],.085,.07,12),s.rod(tr,[.2,.125,.07],[U*1.81,1.95,0],[U*1.15,2.62,0],.045,.04,10);s.rod(tr,[.22,.14,.08],[-2.05,2.7,0],[2.05,2.7,0],.085,.08,12),s.rod(ie,vn,[0,2.62,0],[0,2.36,0],.016),s.box(ie,vn,.02,.34,.07,-.055,2.28,0),s.box(ie,vn,.02,.34,.07,.055,2.28,0),s.lathe(Hn,[.5,.26,.075],[[0,0],[.09,0],[.155,.07],[.165,.14],[.12,.22],[.075,.245],[.075,.27],[.115,.3],[.11,.305],[.065,.27]],s.at(1.28,.9,1.32),32),s.lathe(Hn,[.48,.25,.075],[[0,0],[.075,0],[.125,.055],[.13,.11],[.095,.17],[.06,.19],[.06,.21],[.09,.235]],s.at(.86,.9,1.62),28);let o=s.mesh(e);o.position.set(pn[0],0,pn[1]),t.add(o);let a=new Xe;a.lathe(ie,vn,[[.02,-.035],[.17,-.035],[.15,0],[.17,.035],[.02,.035]],a.at(0,0,0,0,0,Math.PI/2),28);for(let U=0;U<5;U++)a.rod(ie,vn,[.038,0,0],[.038,Math.cos(U*1.257)*.15,Math.sin(U*1.257)*.15],.012);let l=a.mesh(e);l.position.set(pn[0],2.17,pn[1]),t.add(l);let c=new Xe;c.rod(U_,[.36,.27,.16],[0,0,0],[0,1,0],.013,.013,7);let h=c.mesh(e);t.add(h);let p=new qt(h.geometry,e);t.add(p);let f=new Xe;f.lathe(Hn,[.27,.275,.28],[[0,0],[.115,0],[.155,.3],[.165,.305],[.15,.3],[.112,.02]],null,30),f.tube(ie,vn,[[-.155,.29,0],[-.13,.45,0],[0,.52,0],[.13,.45,0],[.155,.29,0]],.007,20,6);let u=f.mesh(e);t.add(u);let v=(U,V,H,G)=>new qt(V?new Fn(...V,48,48).rotateX(-Math.PI/2):new Er(U,64).rotateX(-Math.PI/2),new $t({uniforms:Object.assign({},i,H),vertexShader:"varying vec3 vW;varying vec2 vL;void main(){vL=position.xz;vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",fragmentShader:Jt+an+`varying vec3 vW;varying vec2 vL;void main(){vec3 V=normalize(cameraPosition-vW);float t=uTime;float h=0.,foam=0.;${G}
      float ab=0.;vec3 N=bump(vec3(0.,1.,0.),vW,h,1.);vec3 R=reflect(-V,N);R.y=abs(R.y);float fr=.03+.97*pow(1.-max(dot(N,V),0.),5.);o1
      o+=uSunCol*vis*pow(max(dot(R,uSun),0.),160.)*3.;o=mix(o,(uAmb*1.6+uSunCol*vis*.7)*vec3(.80,.86,.88),foam);gl_FragColor=vec4(fogged(o,vW),1.);}`.replace("o1",H.uDeep?"float vis=0.;vec2 q=vL+R.xz/max(R.y,.05)*4.3;float open=smoothstep(1.75,1.35,length(q));vec3 wall=vec3(.10,.080,.060)*(.4+.6*vn(vec2(atan(q.x,q.y)*5.7,length(q)*2.)))*(uAmb*.8+uSunCol*.05);vec3 o=mix(vec3(.010,.022,.020)*uAmb*3.,mix(wall,skyCol(R)*1.1,open),clamp(fr*2.2+.35,0.,1.));":"float vis=sunVis(vW,1.);vec3 o=mix(vec3(.10,.17,.15)*(uAmb*1.5+uSunCol*vis*.55),skyCol(R),clamp(fr*1.3,0.,.95));")})),M=v(1.62,null,{uDeep:{value:1}},"for(int i=0;i<3;i++){float a=fract(t*.22+float(i)*.333);float r=length(vL-vec2(.05,.0));h+=sin((r-a*1.6)*34.)*exp(-pow((r-a*1.6)*6.,2.))*(1.-a)*.006;}h+=vn(vL*3.+t*.3)*.004;");M.position.set(pn[0],-3.1,pn[1]),t.add(M);let m=new Xe,g=[.34,.315,.28],y=0,w=[.035,.105,.2];m.box(ki,g,1.1,.16,1.1,-1.9,.07,0,.02),m.rod(ie,w,[-1.9,.1,0],[-1.9,.72,0],.115,.115,24),m.rod(ie,w,[-1.9,.72,0],[-1.9,.78,0],.175,.175,24);for(let U=0;U<6;U++){let V=U*1.047;m.rod(Hn,[.3,.3,.3],[-1.9+Math.cos(V)*.145,.7,Math.sin(V)*.145],[-1.9+Math.cos(V)*.145,.815,Math.sin(V)*.145],.013,.013,6)}m.tube(ie,w,[[-1.9,.75,0],[-1.9,1.05,0],[-1.86,1.22,0],[-1.72,1.3,0],[-1.4,1.31,0],[-.75,1.31,0],[-.52,1.29,0],[-.4,1.2,0]],.052,60,16);for(let U of[-1.42,-.98])m.rod(ie,w,[U,1.31,0],[U+.035,1.31,0],.092,.092,20);m.box(ie,[.28,.03,.02],.2,.16,.13,-1.2,1.33,0,.03),m.rod(Hn,[.3,.3,.3],[-1.2,1.4,0],[-1.2,1.55,0],.014),m.add(new Ws(.095,.013,8,24),ie,[.3,.03,.02],m.at(-1.2,1.55,0,Math.PI/2)),m.rod(ie,[.3,.03,.02],[-1.295,1.55,0],[-1.105,1.55,0],.008),m.tube(Pe,ln,[[-1.98,.76,.05],[-2.02,1,.1],[-2.3,.35,.3],[-2.7,.03,.4],[-3.1,.04,.35]],.012,30,6);for(let[U,V,H,G]of[[3.2,.2,.8,-1],[3.2,.2,.8,1],[.2,2.2,-.7,0],[.2,2.2,2.3,0]])m.box(ki,g,U,.86,V,H,.41,G,.025);m.box(ki,g,3.2,.1,2.2,.8,.02,0,.02),m.rod(Pe,[.42,.42,.4],[1.1,.24,1.06],[1.1,.24,1.42],.045,.045,14),m.tube(Pe,ln,[[2.4,.18,.2],[2.9,.06,.1],[3.2,.04,-3],[2.4,.04,-9],[.4,.04,-13.6]],.034,60,10);let _=m.mesh(e);_.position.set(Zn[0],0,Zn[1]),t.add(_);let S=v(0,[2.82,1.82],{},"vec2 q=vL-vec2(-.98,0.);float r=length(q);for(int i=0;i<4;i++){float a=fract(t*.85+float(i)*.25);h+=sin((r-a*2.4)*30.)*exp(-pow((r-a*2.4)*5.,2.))*(1.-a)*.017;}h+=(vn(q*9.+t*2.)+vn(q*17.-t*3.))*.012*exp(-r*1.4);foam=smoothstep(.34,.05,r+(vn(q*16.+t*4.)-.5)*.30)*.85+smoothstep(.70,.78,vn(q*13.-q*t*.0+vec2(-t*1.3,t*.4)))*exp(-r*1.9)*.8;");S.position.set(Zn[0]+.8,.72,Zn[1]),t.add(S);let x=[];for(let U=0;U<=12;U++){let V=U/12*.375;x.push(new C(-.415+.62*V,1.2-.45*V-4.9*V*V*.75,0))}let d=new qt(new us(new $e(x),40,.047,18),new $t({uniforms:i,side:_e,vertexShader:Jt+"varying vec3 vW,vN;varying vec2 vU;void main(){vU=uv;float n=vn(vec2(uv.y*9.,uv.x*7.-uTime*9.))-.5,m=vn(vec2(uv.y*21.+5.,uv.x*15.-uTime*14.))-.5;vec3 p=position+normal*(n*.040+m*.018)*smoothstep(0.,.5,uv.x)+normal*uv.x*.012;vN=normalize(normal+vec3(n,m,n*m)*1.3);vW=(modelMatrix*vec4(p,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",fragmentShader:Jt+an+`varying vec3 vW,vN;varying vec2 vU;void main(){vec3 V=normalize(cameraPosition-vW),N=normalize(vN);if(dot(N,V)<0.)N=-N;float st=vn(vec2(vU.y*26.,vU.x*8.-uTime*10.));N=normalize(N+(st-.5)*.8);float vis=sunVis(vW,1.);float f=.05+.95*pow(1.-max(dot(N,V),0.),3.);
      vec3 r=refract(-V,N,.75);vec3 th=mix(skyCol(normalize(vec3(r.x,abs(r.y)*.5+.05,r.z))),vec3(.10,.12,.10)*(uAmb*2.+uSunCol*.4),.45);vec3 o=mix(th,skyCol(normalize(vec3(reflect(-V,N).x,abs(reflect(-V,N).y),reflect(-V,N).z))),f);o=mix(o,(uAmb*1.7+uSunCol*vis*.9)*vec3(.82,.88,.90),smoothstep(.45,.85,st+vU.x*.38)*.75);o+=uSunCol*vis*pow(max(dot(N,normalize(V+uSun)),0.),70.)*1.6;gl_FragColor=vec4(fogged(o,vW),1.);}`}));d.position.set(Zn[0],0,Zn[1]),t.add(d);let b=nr(i,150,`float a=fract(uTime*(1.5+iR.x)+iR.y);float an=iR.z*6.283,v=.35+.9*iR.x;p=vec3(${(Zn[0]-.18).toFixed(2)},.74,${Zn[1].toFixed(2)})+vec3(cos(an)*v*a*.45,(1.5+1.1*iR.w)*a*.5-4.9*a*a*.25,sin(an)*v*a*.45);s=iR.w<.25?.16:.010+.014*iR.x;c=vec4(vec3(.85,.9,.92),iR.w<.25?.10*(1.-a):.75*step(.72,p.y));vR=iR.w<.25?iR.w:-1.;`);t.add(b);let R=new Xe,A=[.3,.115,.062];R.box(Af,A,2.6,2.1,2.2,0,1.05,0,.01),R.box(Tf,[.36,.37,.38],3.1,.02,2.8,0,2.27,.05,.008,.1),R.box(ki,g,2.7,.1,2.3,0,2.12,0,.01),R.box(tr,[.1,.22,.25],.8,1.75,.06,-.55,.9,1.1,.01),R.box(ie,ci,.9,1.85,.05,-.55,.93,1.085,.01),R.box(ie,vn,.55,.45,.05,.62,1.35,1.1,.01);for(let U=0;U<5;U++)R.rod(ie,ln,[.42+U*.1,1.14,1.13],[.42+U*.1,1.56,1.13],.009,.009,6);R.box(Ye,[.45,.46,.46],.34,.46,.16,1.4,1.35,.4,.01);let P=R.mesh(e);P.position.set(19.2,0,14.2),P.rotation.y=-.18,t.add(P);let L=new Xe,N=[23,60,98,-30,-68];for(let U of N){L.rod(ki,[.36,.34,.31],[U,0,11.6],[U,7.6,11.6],.13,.09,10),L.box(ie,vn,.09,.09,1.7,U,7.2,11.6);for(let V of[-.75,0,.75])L.rod(Pe,[.42,.4,.36],[U,7.25,11.6+V],[U,7.42,11.6+V],.035,.03,8)}let D=[...N].sort((U,V)=>U-V);for(let U=0;U<D.length-1;U++)for(let V of[-.75,0,.75]){let H=D[U],G=D[U+1];L.tube(ie,ln,[[H,7.42,11.6+V],[(H*3+G)/4,6.95,11.6+V],[(H+G)/2,6.78,11.6+V],[(H+G*3)/4,6.95,11.6+V],[G,7.42,11.6+V]],.011,24,4)}t.add(L.mesh(e));let O=new Xe;for(let U=-11;U<11;U++)O.rod(Pe,ln,[U*4.5+.42,.014,1.15],[U*4.5+.42,.014,-196],.011,.011,6);O.rod(Pe,ln,[-49.4,.03,1.15],[46,.03,1.15],.02,.02,8),t.add(O.mesh(e)),t.traverse(U=>{U.frustumCulled=!1});let k=(U,V,H,G,it)=>{U.position.set(V,G,H),U.scale.set(1,it-G,1)};return{group:t,jet:d,splash:b,run(U){let V=.5-.5*Math.cos(U*.42),H=-2.9+V*3.35,G=Math.sin(U*1.7)*.03;u.position.set(pn[0]+.165+G,H,pn[1]),u.rotation.z=G*.8,k(h,pn[0]+.165,pn[1],H+.5,2.17),k(p,pn[0]-.165,pn[1],-2.9,2.17),l.rotation.x=H/.16}}}var U_=tr;var xn=(i,t,e)=>[ai.x+i,ai.y+t,ai.z+e],Sl=(i,t,e)=>[pn[0]+i,t,pn[1]+e],bl=(i,t,e)=>[Zn[0]+i,t,Zn[1]+e],no={tractor:new C,farmer:new C},F_=[[0,[2.3,1.45,5.5],[.42,1.12,-.5],36,.19,5.7,.4,"farmer"],[.34,[1.5,1.3,5],[.42,1.14,-.6],36,.19,5.2,.4,"farmer"],[.5,[.6,5,10],[.4,1.2,-5],40,.08,9,.3,"farmer"],[.68,[0,17,37],[-1,3,-36],42,0,0,0],[.88,[-3,12,32],[-7,1.2,0],42,0,0,0],[1.12,Sl(3,3.5,8),Sl(.6,1.2,0),42,.1,8,.3],[1.4,Sl(1.2,3.1,4.6),Sl(.1,.2,0),42,.13,4.8,.5],[1.54,[-1,2.9,21.5],[2.5,1.3,4],42,.06,14,.2],[1.68,bl(-3.4,2.05,4.6),bl(-.7,.95,0),38,.12,5.2,.6],[1.92,bl(-1,1.65,3),bl(-.25,.92,0),36,.12,3.1,1],[2.14,[-3.4,2.3,9],[.5,1.1,0],40,-.08,8.5,.3,"tractor"],[2.34,[-3.7,.95,4.4],[-.4,.72,0],38,-.13,5,.8,"tractor"],[2.56,[4.9,1.05,4.6],[.8,1,0],36,.13,5.6,.9,"tractor"],[2.74,[2.7,1.5,5.4],[.55,1.08,-.5],36,.17,5.6,.4,"farmer"],[2.92,[1.7,1.35,4.8],[.55,1.1,-.6],36,.17,5,.4,"farmer"],[3.1,xn(.5,.5,2.9),xn(0,.12,-.6),38,.1,2.6,.8],[3.36,xn(.1,.09,.5),xn(.01,.022,0),31,.17,.5,1.25],[3.72,xn(-.12,.04,.4),xn(0,.012,0),31,.17,.41,1.35],[4.15,xn(-.03,.05,.44),xn(0,.015,0),31,.17,.44,1.3],[4.7,xn(.08,.03,.355),xn(0,.004,0),31,.17,.35,1.3],[5.1,xn(.05,.05,.34),xn(0,.004,0),31,.17,.33,1.2],[5.85,xn(-.05,.035,.32),xn(0,.002,0),31,.17,.31,1.2],[6,[.3,.46,2.35],[0,.05,0],42,.1,2.3,.8],[6.18,[0,-.3,2],[0,-.4,0],46,.14,2,.6],[6.45,[.15,-.78,2.3],[0,-.66,0],46,.17,2.2,.7],[6.8,[-.2,-.85,2],[0,-.62,0],46,.17,2,.7],[6.97,[2.25,.2,4.4],[2.25,1,-8],44,0,6,.4],[7.2,[2.25,2.3,9.5],[2.25,3.6,-30],42,0,0,0],[7.8,[2.25,3.2,13],[2.25,4,-30],42,0,0,0],[8.08,[4.4,2.1,7.2],[.9,1,-.6],38,.08,7.6,.4,"farmer"],[8.34,[2.5,1.35,4.7],[.75,1.08,-.5],36,.12,5,.4,"farmer"],[8.6,[1.2,1.9,5.3],[.6,1.15,-1],38,.12,5.6,.4,"farmer"],[8.82,[.5,14,24],[0,1,-22],42,0,0,0],[9.02,[0,17,33],[0,3,-40],42,0,4.4,.12],[9.22,[0,5.2,16],[0,3,0],36,0,4.4,.6],[10,[0,5,14.8],[0,2.8,0],36,0,4.4,.6]];function O_(i,t,e,n,s){let r=i.length,o=i[Math.max(n-1,0)],a=i[n],l=i[Math.min(n+1,r-1)],c=i[Math.min(n+2,r-1)],h=l[0]-a[0]||1,p=e(a),f=e(l),u=(f-p)/h,v=(p-e(o))/(a[0]-o[0]||1),M=(e(c)-f)/(c[0]-l[0]||1),m=(S,x)=>x*u<=0?0:Math.sign(u)*Math.min(Math.abs(S),3*Math.min(Math.abs(x),Math.abs(u))),g=m((f-e(o))/(l[0]-o[0]||1),v),y=m((e(c)-p)/(c[0]-a[0]||1),M),w=s*s,_=w*s;return(2*_-3*w+1)*p+(_-2*w+s)*g*h+(-2*_+3*w)*f+(_-w)*y*h}function If(i,t){let e=F_,n=0;for(;n<e.length-2&&i>e[n+1][0];)n++;let s=Math.min(Math.max((i-e[n][0])/(e[n+1][0]-e[n][0]),0),1),r=a=>O_(e,i,a,n,s),o=(a,l)=>a[7]?no[a[7]].getComponent(l):0;return t.pos.set(r(a=>a[1][0]+o(a,0)),r(a=>a[1][1]+o(a,1)),r(a=>a[1][2]+o(a,2))),t.tgt.set(r(a=>a[2][0]+o(a,0)),r(a=>a[2][1]+o(a,1)),r(a=>a[2][2]+o(a,2))),t.fov=r(a=>a[3]),t.shift=r(a=>a[4]),t.focus=r(a=>a[5]),t.ap=Math.max(0,r(a=>a[6])),t}var wl=[{t:0,top:[.105,.205,.36],hor:[.42,.5,.5],sun:[2.3,2,1.5],dir:[-.6,.55,-.45],amb:[.35,.42,.41],fog:.003,star:0,cloud:.62,exp:1.22,shade:.2},{t:.7,top:[.1,.205,.38],hor:[.4,.48,.5],sun:[2.3,2,1.55],dir:[.55,.5,-.75],amb:[.35,.42,.42],fog:.0022,star:0,cloud:.6,exp:1.22,shade:.55},{t:1.2,top:[.075,.19,.42],hor:[.36,.47,.54],sun:[2.5,2.2,1.7],dir:[.95,.75,-.25],amb:[.35,.42,.44],fog:.0024,star:0,cloud:.55,exp:1.18,shade:.35},{t:2,top:[.075,.19,.42],hor:[.37,.47,.53],sun:[2.5,2.15,1.65],dir:[.9,.62,-.1],amb:[.35,.41,.43],fog:.0025,star:0,cloud:.55,exp:1.18,shade:.25},{t:2.9,top:[.09,.19,.37],hor:[.41,.47,.47],sun:[2.5,2.1,1.55],dir:[.85,.52,.15],amb:[.34,.4,.41],fog:.0028,star:0,cloud:.55,exp:1.18,shade:.2},{t:3.8,top:[.09,.185,.36],hor:[.4,.47,.46],sun:[2.5,2.1,1.55],dir:[.75,.62,.42],amb:[.34,.39,.4],fog:.0034,star:0,cloud:.55,exp:1.18,shade:0},{t:4.3,top:[.12,.15,.18],hor:[.32,.35,.36],sun:[1.7,1.55,1.3],dir:[.55,.7,.42],amb:[.31,.34,.36],fog:.014,star:0,cloud:.95,exp:1.25,shade:0},{t:4.8,top:[.075,.09,.11],hor:[.19,.205,.21],sun:[.95,.88,.76],dir:[.35,.7,.45],amb:[.23,.25,.27],fog:.026,star:0,cloud:1,exp:1.45,shade:0},{t:5.15,top:[.006,.01,.022],hor:[.02,.03,.046],sun:[.3,.38,.52],dir:[-.35,.42,-1],amb:[.05,.064,.09],fog:.02,star:1,cloud:.3,exp:1.45,shade:0},{t:5.95,top:[.006,.01,.022],hor:[.02,.03,.046],sun:[.3,.38,.52],dir:[-.35,.42,-1],amb:[.05,.064,.09],fog:.02,star:1,cloud:.3,exp:1.45,shade:0},{t:7,top:[.05,.09,.17],hor:[.24,.2,.2],sun:[.9,.62,.45],dir:[-.95,.1,-.8],amb:[.14,.17,.23],fog:.008,star:.3,cloud:.5,exp:1.4,shade:0},{t:7.75,top:[.09,.165,.29],hor:[.36,.38,.36],sun:[1.7,1.35,.95],dir:[-.95,.34,-.8],amb:[.29,.34,.35],fog:.004,star:0,cloud:.6,exp:1.25,shade:.1},{t:8.1,top:[.1,.19,.34],hor:[.4,.46,.45],sun:[2.2,1.85,1.35],dir:[-.55,.45,-.8],amb:[.34,.4,.4],fog:.0032,star:0,cloud:.6,exp:1.22,shade:.1},{t:8.65,top:[.095,.195,.37],hor:[.4,.47,.48],sun:[2.4,2.05,1.5],dir:[-.6,.48,-.7],amb:[.35,.41,.41],fog:.0024,star:0,cloud:.58,exp:1.2,shade:.45},{t:9.2,top:[.11,.195,.33],hor:[.42,.45,.41],sun:[2.2,1.75,1.2],dir:[-.45,.4,-1],amb:[.32,.37,.37],fog:.0026,star:0,cloud:.6,exp:1.2,shade:.25},{t:10,top:[.105,.185,.31],hor:[.42,.44,.39],sun:[2.1,1.65,1.1],dir:[-.45,.38,-1],amb:[.31,.36,.36],fog:.0026,star:0,cloud:.6,exp:1.2,shade:.25}],hi=(i,t,e)=>i+(t-i)*e,eo=(i,t,e,n)=>i.value.set(hi(t[0],e[0],n),hi(t[1],e[1],n),hi(t[2],e[2],n)),ze=(i,t,e)=>{let n=Math.min(Math.max((e-i)/(t-i),0),1);return n*n*(3-2*n)};function Nf(i,t){let e=0;for(;e<wl.length-2&&i>wl[e+1].t;)e++;let n=wl[e],s=wl[e+1],r=ze(n.t,s.t,i);eo(t.uTop,n.top,s.top,r),eo(t.uHor,n.hor,s.hor,r),eo(t.uSunCol,n.sun,s.sun,r),eo(t.uAmb,n.amb,s.amb,r),eo(t.uSun,n.dir,s.dir,r),t.uSun.value.normalize(),t.uFog.value=hi(n.fog,s.fog,r),t.uStar.value=hi(n.star,s.star,r),t.uCloud.value=hi(n.cloud,s.cloud,r),t.uExp.value=hi(n.exp,s.exp,r),t.uShade.value=hi(n.shade,s.shade,r),t.uWet.value=ze(4.28,4.45,i)*(1-ze(4.94,5.08,i)),t.uDis.value=ze(4.16,4.86,i)*(1-ze(8.3,8.6,i)),t.uSick.value=hi(-4,95,Math.pow(Math.min(Math.max((i-4.2)/.75,0),1),1.6)),t.uHeal.value=hi(-6,260,Math.pow(Math.min(Math.max((i-8.25)/.65,0),1),1.7)),t.uDew.value=i<4.3?1:1-.35*ze(5,5.2,i),t.uNight.value=ze(4.96,5.15,i)*(1-ze(7,7.6,i))}function Lf(i){let t=new qt(new hs(400,48,32),new $t({uniforms:i,side:je,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}",fragmentShader:Jt+`
      varying vec3 vD;
      void main(){
        vec3 d=normalize(vD); vec3 c=skyCol(d);
        float s=max(dot(d,uSun),0.);
        // clouds, lit from the side the sun is on
        if(d.y>.01){
          vec2 q=d.xz/(d.y+.13)*vec2(.95,1.5)+vec2(uTime*.008,0.);
          float n=fbm(q+fbm(q*1.9)*.7)+.16*(fbm(q*5.3+3.)-.5);
          float m=smoothstep(1.02-uCloud*.75,1.22-uCloud*.35,n+.22)*smoothstep(.01,.16,d.y);
          float n2=fbm(q+uSun.xz*.14+.02);
          vec3 cl=mix(uHor*.50+uTop*.55+uAmb*.22,uHor*.85+uAmb*.45+uSunCol*(.075+.28*pow(s,6.)),clamp((n-n2)*3.4+.5-m*.25,0.,1.));
          c=mix(c,cl,m*.88);
          c+=uSunCol*m*(1.-m)*pow(s,16.)*.55;
        }
        c+=uSunCol*smoothstep(.99985,.99994,s)*14.*(1.-uCloud*.35);
        // stars
        if(uStar>.01&&d.y>0.){ vec2 g=vec2(atan(d.x,-d.z)*90.,asin(d.y)*110.);vec2 i=floor(g);float h=h21(i);
          float st=smoothstep(.955,1.,h)*smoothstep(.24,.0,length(fract(g)-.5+(h21(i+3.)-.5)*.4));
          c+=st*uStar*(.5+.5*sin(uTime*(1.+h*3.)+h*40.))*vec3(.8,.9,1.2)*smoothstep(0.,.25,d.y); }
        // far hills, then a line of trees
        float az=atan(d.x,-d.z);
        float h1=.052*fbm(vec2(az*3.1+3.,1.))+.012, h2=.040*fbm(vec2(az*5.3+9.,4.))+.004;
        float tr=.012+.020*fbm(vec2(az*22.,7.))+.010*vn(vec2(az*95.,2.))*step(.45,vn(vec2(az*13.,5.)));
        float e=.0016;
        vec3 dark=uAmb*vec3(.07,.21,.10);
        vec3 haze=skyCol(normalize(vec3(d.x,.02,d.z)));
        c=mix(c,mix(haze,uTop*.8+dark,.30),smoothstep(e,-e,d.y-h1));
        c=mix(c,mix(haze,uTop*.45+dark,.48),smoothstep(e,-e,d.y-h2));
        c=mix(c,mix(haze,dark*.8,.66),smoothstep(e*.7,-e*.7,d.y-tr*.62));
        c=mix(c,haze,smoothstep(.012,-.002,d.y)*.7);
        gl_FragColor=vec4(c,1.);
      }`}));return t.frustumCulled=!1,t.renderOrder=-10,t}function Df(i){let t=new ge,e=Qe(21),n=420,s=new Float32Array(n*3),r=new Float32Array(n);for(let p=0;p<n;p++)s.set([e()*18,.25+e()*2.6,e()*18],p*3),r[p]=e();let o=new ne;o.setAttribute("position",new Oe(s,3)),o.setAttribute("aR",new Oe(r,1));let a=new rs(o,new $t({uniforms:i,transparent:!0,depthWrite:!1,blending:fs,vertexShader:Jt+`attribute float aR;uniform float uPx;varying float vA;varying vec3 vC;
      void main(){vec3 p=position;p.xz=mod(p.xz-cameraPosition.xz,18.)-9.+cameraPosition.xz;float t=uTime*(.15+.25*aR);p+=vec3(sin(t+aR*40.),sin(t*1.3+aR*70.)*.6,cos(t*.9+aR*20.))*.5;
      vec4 m=viewMatrix*vec4(p,1.);float d=-m.z;gl_Position=projectionMatrix*m;
      float blink=pow(.5+.5*sin(uTime*(1.+aR*1.6)+aR*60.),4.);
      float thru=pow(max(dot(normalize(p-cameraPosition),uSun),0.),6.);
      vC=mix(uSunCol*.06*(.15+thru*2.),vec3(1.3,1.45,.40)*blink,uNight);
      vA=smoothstep(.15,.6,d)*smoothstep(9.,5.,d)*step(aR,mix(1.,.4,uNight));
      gl_PointSize=clamp(uPx*mix(.012,.028,uNight)*(.6+aR)/d,1.,14.);}`,fragmentShader:"varying float vA;varying vec3 vC;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vC*vA*pow(max(1.-r,0.),1.6),1.);}"}));a.frustumCulled=!1,t.add(a);let l=new Ve;l.setAttribute("position",new Rt([0,0,-.35,0,0,.35,-1,0,.1,0,0,-.35,1,0,.1,0,0,.35],3));let c=[];for(let p=0;p<15;p++){let f=p%2?1:-1,u=Math.ceil(p/2);c.push(f*u*1.7+e()*.8,u*.25+e()*.7,u*1.5+e(),e())}l.setAttribute("iB",new De(new Float32Array(c),4)),l.instanceCount=15;let h=new qt(l,new $t({uniforms:i,side:_e,vertexShader:Jt+`attribute vec4 iB;varying vec3 vW;void main(){vec3 p=position*.62;
      float fl=sin(uTime*(6.+iB.w*2.)+iB.w*30.)*(.35+.65*smoothstep(-.3,.5,sin(uTime*.5+iB.w*9.)));
      p.y+=abs(position.x)*fl*.42;
      float t=mod(uTime*1.7+18.,110.);
      vW=p+iB.xyz+vec3(t-48.,21.+sin(uTime*.3+iB.w*5.)*.7,-70.);
      gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,fragmentShader:Jt+"varying vec3 vW;void main(){gl_FragColor=vec4(fogged(uAmb*.12,mix(cameraPosition,vW,.5)),1.);}"}));return h.frustumCulled=!1,t.add(h),t}function Uf(i){let t=Qe(41),e=new ge,n=[],s=[],r=[],o=[],a=[],l=(y,w,_)=>{let S=new $e(y),x=7,d=6,b=S.computeFrenetFrames(x,!1),R=s.length/3;for(let A=0;A<=x;A++){let P=S.getPointAt(A/x),L=w+(_-w)*(A/x);for(let N=0;N<d;N++){let D=N/d*6.283,O=b.normals[A].clone().multiplyScalar(Math.cos(D)).addScaledVector(b.binormals[A],Math.sin(D));s.push(P.x+O.x*L,P.y+O.y*L,P.z+O.z*L),r.push(O.x,O.y,O.z),o.push(0,0,0)}}for(let A=0;A<x;A++)for(let P=0;P<d;P++){let L=R+A*d+P,N=R+A*d+(P+1)%d;a.push(L,L+d,N,N,L+d,N+d)}},c=(y,w,_)=>{let S=new C(y+(t()-.5)*_*.2,_*.55,w);l([new C(y,0,w),new C(y+(t()-.5)*_*.08,_*.28,w),S],_*.035,_*.018);let x=6+(t()*5|0);for(let d=0;d<x;d++){let b=t()*6.28,R=_*(.1+t()*.2),A=S.x+Math.cos(b)*R*1.25,P=w+Math.sin(b)*R,L=_*(.5+t()*.34),N=_*(.13+t()*.1);l([new C(y,_*.32,w),new C((y+A)/2,_*.45,(w+P)/2),new C(A,L,P)],_*.012,_*.004);for(let D=0;D<40;D++){let O=t()*2-1,k=t()*6.28,U=Math.sqrt(1-O*O),V=.62+t()*.42;n.push(A+Math.cos(k)*U*N*V*1.2,L+O*N*V*.8,P+Math.sin(k)*U*N*V,_*(.034+t()*.032),Math.cos(k)*U,O,Math.sin(k)*U,t())}}},h=(y,w,_)=>{let S=(t()-.5)*_*.22,x=new C(y+S,_,w);l([new C(y,0,w),new C(y+S*.25,_*.5,w),x],_*.017,_*.011);for(let d=0;d<17;d++){let b=d/17*6.283+t()*.3,R=_*(.26+t()*.07),A=.75-t()*1,P=9,L=s.length/3,N=[Math.cos(b),Math.sin(b)];for(let D=0;D<=P;D++){let O=D/P,k=R*O*(1-.18*O*O),U=_+R*(A*O-(.75+A*.35)*O*O),V=R*.17*Math.sin(Math.min(O*1.15+.12,1)*3);for(let H of[-1,1])s.push(x.x+N[0]*k-N[1]*V*H,U-Math.abs(V)*.55,w+N[1]*k+N[0]*V*H),r.push(N[0]*.3,1,N[1]*.3),o.push(1,H,O)}for(let D=0;D<P;D++){let O=L+D*2;a.push(O,O+1,O+2,O+1,O+3,O+2)}}};for(let y=0;y<26;y++)c(-57-t()*5,4-y*8+t()*4,5+t()*4.5),c(54+t()*6,2-y*8+t()*4,5+t()*5);for(let y=0;y<30;y++)c(-60+y*4.2+t()*2,-205-t()*9,6+t()*6);for(let y=0;y<120;y++){let w=t()<.5?-1:1,_=w*(75+t()*330),S=30-t()*480;c(_,S,6+t()*7)}for(let y=0;y<40;y++)c(-150+t()*300,-230-t()*240,6+t()*7);for(let[y,w,_]of[[-26,27,7.5],[31,21,8],[36,26,6.5],[-37,19,6.8]])c(y,w,_);for(let[y,w,_]of[[27.5,17.5,12],[29.5,15.8,10],[-24,20,11.5],[-27,18.5,13.5],[-60,-30,13],[-63,-34,11],[58,-52,14],[61,-49,12],[-62,-110,14],[59,-130,13],[-20,-212,14],[-15,-214,12],[22,-210,13],[90,-60,14],[-95,-70,13]])h(y,w,_);let p="varying vec3 vW,vN;varying vec2 vU;varying float vR;",f=new Ve;f.setAttribute("position",new Rt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),f.setIndex([0,1,2,0,2,3]);let u=new Br(new Float32Array(n),8);f.setAttribute("iP",new is(u,4,0)),f.setAttribute("iN",new is(u,4,4)),f.instanceCount=n.length/8;let v="vec3 lit(vec3 c,vec3 N,vec3 V){return c*(uAmb*(.75+.55*N.y)*1.15+uSunCol*(max(dot(N,uSun)*.7+.3,0.)*.30+pow(max(dot(-V,uSun),0.),4.)*.30));}",M=new qt(f,new $t({uniforms:i,side:_e,vertexShader:Jt+p+`attribute vec4 iP,iN;void main(){if(uPass>.5){gl_Position=vec4(2.,2.,2.,1.);return;}vU=position.xy;vR=iN.w;vN=iN.xyz;vec3 r=normalize(vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0])),u=normalize(vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]));float a=iN.w*40.+sin(uTime*(.8+iN.w)+iP.x)*.08;vec2 q=vec2(cos(a)*position.x-sin(a)*position.y,sin(a)*position.x+cos(a)*position.y)*iP.w;
      vW=iP.xyz+r*q.x+u*q.y+vec3(sin(uTime*.7+iP.x*.2),0.,0.)*.05;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,fragmentShader:Jt+p+v+"void main(){float r=length(vU),a=atan(vU.y,vU.x);if(r>.32+.66*pow(abs(cos(a*3.5+vR*6.)),.55))discard;vec3 V=normalize(cameraPosition-vW);vec3 c=mix(vec3(.022,.066,.018),vec3(.056,.124,.030),vR)*(.55+.6*smoothstep(-1.,.9,vN.y));gl_FragColor=vec4(fogged(lit(c,normalize(vN),V),vW),1.);}"})),m=new ne;m.setAttribute("position",new Rt(s,3)),m.setAttribute("normal",new Rt(r,3)),m.setAttribute("aK",new Rt(o,3)),m.setIndex(a);let g=new qt(m,new $t({uniforms:i,side:_e,vertexShader:Jt+"attribute vec3 aK;varying vec3 vW,vN,vK;void main(){vK=aK;vN=normal;vW=position+aK.x*aK.z*aK.z*vec3(sin(uTime*.9+position.x),sin(uTime*1.2+position.z)*.6,0.)*.16;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",fragmentShader:Jt+v+"varying vec3 vW,vN,vK;void main(){vec3 V=normalize(cameraPosition-vW);vec3 c=vec3(.060,.045,.034);if(vK.x>.5){if(abs(vK.y)>.07&&fract(vK.z*26.-abs(vK.y)*2.2)>.62)discard;c=vec3(.040,.096,.024);}gl_FragColor=vec4(fogged(lit(c,normalize(vN),V),vW),1.);}"}));return M.frustumCulled=g.frustumCulled=!1,e.add(M,g),e}function Ff(i){let t=Qe(5),e=1500,n=new Float32Array(e*4);for(let o=0;o<n.length;o++)n[o]=t();let s=new Ve;s.setAttribute("position",new Rt([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),s.setIndex([0,1,2,0,2,3]),s.setAttribute("iR",new De(n,4)),s.instanceCount=e;let r=new qt(s,new $t({uniforms:i,transparent:!0,depthWrite:!1,vertexShader:Jt+`attribute vec4 iR;varying float vA;varying vec2 vU;void main(){vec3 B=vec3(3.4,3.,3.4);vec3 v=vec3(-.35,-5.2,.0);vec3 p=mod(iR.xyz*B+v*uTime*(.85+.3*iR.w)-cameraPosition,B)-B*.5+cameraPosition;
      vec3 dir=normalize(v),to=normalize(p-cameraPosition),s=normalize(cross(dir,to));float dist=length(p-cameraPosition);float w=.0011+dist*.0007;p+=s*position.x*w-dir*position.y*(.10+.12*iR.w);vU=position.xy;
      vA=uWet*smoothstep(.22,.6,dist)*smoothstep(1.7,1.,dist)*step(iR.w,.25+.75*uWet);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:Jt+"varying float vA;varying vec2 vU;void main(){float a=vA*(1.-vU.x*vU.x)*smoothstep(0.,.3,vU.y)*smoothstep(1.,.6,vU.y);gl_FragColor=vec4((uHor*1.5+uAmb*1.3+uSunCol*.05),a*.8);}"}));return r.frustumCulled=!1,r}var sr=(i,t,e)=>Math.sqrt(i*i+t*t+e*e),Vi=(i,t,e)=>Math.min(Math.max(i,t),e),In=(i,t,e,n,s,r=1)=>{let o=e[0]-t[0],a=e[1]-t[1],l=(e[2]-t[2])/r,c=i[0]-t[0],h=i[1]-t[1],p=(i[2]-t[2])/r,f=Vi((c*o+h*a+p*l)/(o*o+a*a+l*l),0,1);return(sr(c-o*f,h-a*f,p-l*f)-(n+(s-n)*f))*(r<1?.85:1)},xs=(i,t,e)=>{let n=(i[0]-t[0])/e[0],s=(i[1]-t[1])/e[1],r=(i[2]-t[2])/e[2];return(sr(n,s,r)-1)*Math.min(e[0],e[1],e[2])},rr=(i,t,e)=>{let n=Math.max(e-Math.abs(i-t),0)/e;return Math.min(i,t)-n*n*e*.25},Tl=[.4,.42,.4],Ah=[.075,.085,.115],Rh=[.215,.105,.058],B_=[.5,.075,.02],Of=[.05,.13,.2],Bf=[.02,.02,.022],ir=[[0,.95,0],[0,1.08,0],[0,1.47,0],[.185,1.385,-.005],[.262,1.125,0],[-.185,1.385,-.005],[-.262,1.125,0],[.088,.91,0],[.1,.5,.005],[.105,.1,-.005],[-.088,.91,0],[-.1,.5,.005],[-.105,.1,-.005]],Al=[-1,0,1,1,3,1,5,0,7,8,0,10,11],Rl=[[0,Ah,li,i=>In(i,[-.055,.93,0],[.055,.93,0],.105,.105,.85)],[1,Tl,li,i=>{let t=Math.sin(Math.atan2(i[2],i[0])*9+i[1]*8)*.006*Vi((1.15-i[1])*4,0,1);return Math.min(rr(In(i,[0,1,.005],[0,1.3,-.01],.142,.165,.72),In(i,[-.14,1.375,-.012],[.14,1.375,-.012],.066,.066),.1),9)+t}],[0,Tl,li,i=>{let t=Vi((1.06-i[1])/.3,0,1),e=Math.atan2(i[2],i[0]),n=sr(i[0],0,i[2]/.78),s=.16+.058*t+Math.sin(e*7+1)*.01*t+Math.sin(e*13)*.004*t;return Math.max((n-s)*.8,.775-i[1],i[1]-1.1)}],[2,Rh,yl,i=>rr(In(i,[0,1.4,-.012],[0,1.52,.004],.056,.052),rr(xs(i,[0,1.602,.012],[.078,.104,.096]),Math.min(xs(i,[0,1.588,.108],[.014,.026,.02]),xs(i,[.08,1.592,0],[.012,.03,.02]),xs(i,[-.08,1.592,0],[.012,.03,.02])),.022),.04)],[2,Of,li,i=>Math.max(xs(i,[0,1.548,.024],[.09,.078,.108]),i[1]-1.592+(i[2]<0?-i[2]*.3:0))],[1,Of,li,i=>{let t=Math.atan2(i[2],i[0]),e=sr(i[0],0,i[2])-.088,n=i[1]-1.445-.012*Math.sin(t*3);return Math.sqrt(e*e+n*n*.8)-.036-.006*Math.sin(t*11+n*60)}],[2,B_,li,i=>{let t=i[0],e=i[1]-1.692,n=i[2]+.004,s=Math.atan2(n,t),r=sr(t/1,0,n/1.12)-.082,o=Math.sin(s*2+e*105+Math.sin(s)*2)*.0055;return Math.min(Math.sqrt(r*r+e*e*.85)-.052-o,xs(i,[0,1.715,-.004],[.09,.062,.1])-o*.6)}]];for(let i of[1,-1]){let t=i>0?3:5,e=i>0?7:10,n=s=>[s[0]*i,s[1],s[2]];Rl.push([t,Tl,li,s=>Math.max(In(s,n([.175,1.378,-.008]),n([.268,1.1,0]),.066,.064),(s[0]*i-.255)*.3-(s[1]-1.155)*.95)],[t,Rh,yl,s=>In(s,n([.19,1.37,-.005]),n([.262,1.125,0]),.046,.04)],[t+1,Rh,yl,s=>rr(In(s,n([.262,1.125,0]),n([.322,.885,.03]),.041,.027),rr(xs(s,n([.336,.822,.04]),[.03,.052,.024]),In(s,n([.325,.845,.058]),n([.33,.8,.078]),.012,.01),.02),.03)],[e,Ah,li,s=>In(s,n([.082,.9,0]),n([.1,.5,.01]),.088,.076)],[e+1,Ah,li,s=>In(s,n([.1,.5,.01]),n([.105,.3,0]),.075,.074)],[e+1,Bf,vs,s=>Math.max(In(s,n([.1,.42,0]),n([.105,.08,-.01]),.08,.054),s[1]-.36)],[e+2,Bf,vs,s=>rr(In(s,n([.105,.065,-.02]),n([.12,.048,.135]),.054,.046),In(s,n([.105,.1,-.01]),n([.105,.05,-.02]),.054,.052),.04)])}var El=(i,t)=>{let e=9,n=0;for(let s=0;s<Rl.length;s++){let r=Rl[s][3](i);r<e&&(e=r,n=s)}return t&&(t.k=n),e};function z_(){let t=[-.42,-.02,-.19],e=[52,110,26],n=e[0],s=e[1],r=new Float32Array(n*s*e[2]),o=(S,x,d)=>S+n*(x+s*d),a=[0,0,0];for(let S=0;S<e[2];S++)for(let x=0;x<s;x++)for(let d=0;d<n;d++)a[0]=t[0]+d*.0165,a[1]=t[1]+x*.0165,a[2]=t[2]+S*.0165,r[o(d,x,S)]=El(a);let l=[],c=[],h=[],p=[],f=[],u=[],v=new Map,M={},m=(S,x,d)=>{let b=d[0]-x[0],R=d[1]-x[1],A=d[2]-x[2];return Vi(((S[0]-x[0])*b+(S[1]-x[1])*R+(S[2]-x[2])*A)/(b*b+R*R+A*A),0,1)};for(let S=0;S<e[2]-1;S++)for(let x=0;x<s-1;x++)for(let d=0;d<n-1;d++){let b=0,R=0,A=0,P=0,L=0,N=[];for(let K=0;K<8;K++)N[K]=r[o(d+(K&1),x+(K>>1&1),S+(K>>2))],N[K]<0&&(L|=1<<K);if(!L||L===255)continue;for(let K=0;K<8;K++)for(let $ of[1,2,4])if(!(K&$)){let dt=K|$;if(N[K]<0!=N[dt]<0){let Et=N[K]/(N[K]-N[dt]);b+=(K&1)+($===1?Et:0),R+=(K>>1&1)+($===2?Et:0),A+=(K>>2)+($===4?Et:0),P++}}let D=[t[0]+(d+b/P)*.0165,t[1]+(x+R/P)*.0165,t[2]+(S+A/P)*.0165],O=.004,k=[0,1,2].map(K=>{let $=[...D],dt=[...D];return $[K]+=O,dt[K]-=O,El($)-El(dt)}),U=sr(...k)||1,V=k.map(K=>K/U),H=El(D,M);for(let K=0;K<3;K++)D[K]-=V[K]*H*.9;let G=Rl[M.k],it=G[0],ot=it,gt=0,Y=ir[it],st=Al[it],J=Al.indexOf(it);if(st>=0){let K=it===2?.05:it===1?.1:.07,$=Y[1]-D[1],dt=(it<=2?-$:$)/K;gt=Vi(.5-dt*.5,0,1),ot=st}if(gt===0&&J>0&&it>2){let K=(D[1]-ir[J][1])/.07;gt=Vi(.5-K*.5,0,.5),ot=J}G[1]===Tl&&it===0&&(ot=D[0]>0?7:10,gt=Vi((.95-D[1])/.17,0,1)*Vi(Math.abs(D[0])/.09,0,1)*.55),v.set(o(d,x,S),l.length/3),l.push(...D),c.push(...V),h.push(...G[1]),p.push(G[2]),f.push(it,1-gt,ot,gt)}let g=(S,x,d)=>v.get(o(S,x,d));for(let S=1;S<e[2]-1;S++)for(let x=1;x<s-1;x++)for(let d=1;d<n-1;d++){let b=r[o(d,x,S)]<0;b!==r[o(d+1,x,S)]<0&&y(g(d,x-1,S-1),g(d,x,S-1),g(d,x,S),g(d,x-1,S),b),b!==r[o(d,x+1,S)]<0&&y(g(d-1,x,S-1),g(d-1,x,S),g(d,x,S),g(d,x,S-1),b),b!==r[o(d,x,S+1)]<0&&y(g(d-1,x-1,S),g(d,x-1,S),g(d,x,S),g(d-1,x,S),b)}function y(S,x,d,b,R){S===void 0||x===void 0||d===void 0||b===void 0||(R?u.push(S,x,d,S,d,b):u.push(S,d,x,S,b,d))}let w=new ne,_=(S,x,d)=>w.setAttribute(S,new Rt(x,d));return _("position",l,3),_("normal",c,3),_("aC",h,3),_("aK",p,1),_("aB",f,4),w.setIndex(u),w}function H_(){let i=new Xe,t=[.52,.52,.46],e=[.03,.1,.24];i.box(Pe,t,.36,.4,.17,0,1.22,-.235,.05),i.box(Pe,e,.375,.06,.185,0,1.01,-.235,.03),i.box(Pe,e,.375,.035,.185,0,1.33,-.235,.015),i.rod(Pe,e,[.05,1.42,-.235],[.05,1.47,-.235],.062,.06,20),i.rod(Pe,e,[-.13,1,-.235],[-.13,1.05,-.1],.02);for(let n of[-1,1])i.tube(Pe,[.03,.03,.035],[[n*.11,1.4,-.17],[n*.115,1.462,-.06],[n*.12,1.445,.05],[n*.125,1.32,.125],[n*.15,1.16,.112],[n*.178,1.05,-.02],[n*.15,1.03,-.17]],.015,40,6);return i}var io=class{constructor(t,e,n={}){this.bones=ir.map(()=>new re);let s={uBone:{value:this.bones}};this.mat=er(t,s,ir.length),this.plain=er(t),this.group=new ge,this.root=new C;let r=new qt(e,this.mat);this.group.add(r),n.tint&&(this.mat.uniforms.uTint={value:new C(...n.tint)}),this.hold={};let o=(a,l)=>{var p;let c=a.mesh(this.plain),h=new ge;return h.matrixAutoUpdate=!1,h.add(c),this.group.add(h),((p=this.hold)[l]||(p[l]=[])).push(h),h};if(n.spray){o(H_(),1);let a=new Xe;a.rod(Pe,[.03,.1,.24],[.336,.86,.02],[.336,.71,.075],.017),a.rod(Hn,[.42,.33,.13],[.336,.71,.075],[.338,-.02,.33],.007),a.rod(Hn,[.42,.33,.13],[.338,-.02,.33],[.338,-.09,.335],.009),a.rod(Pe,[.45,.1,.02],[.338,-.09,.335],[.338,-.115,.337],.017,.012),o(a,4),this.tip=new C(.338,-.12,.337);let l=new Xe;l.rod(ie,[.1,.1,.1],[-.2,0,0],[-.2,0,.34],.01),l.rod(Pe,[.02,.02,.02],[-.2,0,.26],[-.2,0,.37],.017),this.pump=l.mesh(this.plain),this.pumpG=new ge,this.pumpG.position.set(-.02,1.04,-.2),this.pumpG.add(this.pump);let c=new ge;c.matrixAutoUpdate=!1,c.add(this.pumpG),this.group.add(c),this.hold[1].push(c),this.hose=new qt(new ne,this.plain),this.group.add(this.hose)}this.nozzle=new C,this.aim=new C,this.group.traverse(a=>{a.frustumCulled=!1})}pose(t,e=[0,0,0]){let n=new re,s=new ke,r=new C;for(let o=0;o<ir.length;o++){let a=ir[o],l=t[o]||[0,0,0];n.makeRotationFromEuler(s.set(l[0],l[1],l[2],"YXZ")),r.set(...a).applyMatrix4(n),n.setPosition(a[0]-r.x,a[1]-r.y,a[2]-r.z);let c=this.bones[o];Al[o]<0?c.makeTranslation(...e).multiply(n):c.multiplyMatrices(this.bones[Al[o]],n)}for(let o in this.hold)for(let a of this.hold[o])a.matrix.copy(this.bones[o]),a.matrixWorldNeedsUpdate=!0}walk(t,e,n){let s=t*6.4,r=Math.sin(s),o=Math.cos(s),a=n?0:Math.sin(e*1.55),l=n?0:Math.sin(e*3.4),c=h=>Math.max(0,Math.sin(h))*.42+.05;if(this.pose({0:[.02,r*.05,0],1:[.1,.42+a*.16-r*.05,0],2:[.02,.34+a*.12,0],3:[-.62-.1*Math.cos(e*1.55*2)*.5,.22+a*.16,.16],4:[-.72+.1*a,0,0],5:[.1-l*.1,0,-.1],6:[-.92-l*.24,.1,.05],7:[-r*.25,0,0],8:[c(s+2.2),0,0],9:[-.05+Math.max(0,-o)*.25*(r<0?1:.4),0,0],10:[r*.25,0,0],11:[c(s+2.2+Math.PI),0,0],12:[-.05+Math.max(0,o)*.25*(r>0?1:.4),0,0]},[0,-.022-.014*Math.cos(s*2),0]),this.pump&&(this.pump.rotation.x=-.18+l*.2),this.group.updateMatrixWorld(!0),this.tip){let h=this.group.matrixWorld.clone().multiply(this.bones[4]);this.nozzle.copy(this.tip).applyMatrix4(h),this.aim.set(.338,-1.1,.62).applyMatrix4(h).sub(this.nozzle).normalize(),this.bendHose()}}bendHose(){let t=new C(.14,1.02,-.26).applyMatrix4(this.bones[1]),e=new C(.336,.87,.015).applyMatrix4(this.bones[4]),n=performance.now();if(this.hk&&n-this.hk<30)return;this.hk=n;let s=new Xe;s.tube(Pe,[.02,.02,.022],[t.toArray(),[t.x+.1,t.y-.16,t.z-.02],[(t.x+e.x)/2+.08,Math.min(t.y,e.y)-.2,(t.z+e.z)/2-.06],[e.x+.01,e.y-.08,e.z-.12],e.toArray()],.0085,24,6),this.hose.geometry.dispose(),this.hose.geometry=s.mesh(this.plain).geometry}sit(t,e){let n=Math.sin(e*2.6)*.02,s=Math.sin(e*.7)*.1;this.pose({0:[0,0,0],1:[.1+n,0,s*.2],2:[-.04-n,Math.sin(t*.35)*.35,0],3:[-.72-s,-.05,.02],4:[-.78,0,0],5:[-.72+s,.05,-.02],6:[-.78,0,0],7:[-1.42,.14,.05],8:[1.05,0,0],9:[.25,0,0],10:[-1.42,-.14,-.05],11:[1.05,0,0],12:[.25,0,0]})}},zf=z_;function Hf(i){let t=new ge,e=Qe(11),n=`
    uniform vec3 uNut; uniform float uNutOn;
    vec3 soilLight(vec3 w,vec3 n){
      vec3 l=vec3(0.,.25,.15)-w; float d=length(l); float shaft=exp(-length(w.xz-vec2(.1,.0))*1.5)*smoothstep(-2.,.1,w.y);
      vec3 c=vec3(1.5,.98,.52)*(max(dot(n,l/d),0.)*.8+.2)/(1.+d*d*1.7)+vec3(.9,.62,.34)*shaft*.35+vec3(.055,.045,.05);
      vec3 q=vec3(0.,-.65,.1)-w; float e=length(q); c+=uNut*uNutOn*(max(dot(n,q/e),0.)*.7+.3)*.16/(1.+e*e*2.6); return c; }
    vec3 deep(vec3 c,vec3 w){float d=length(w-cameraPosition);return mix(c,vec3(.018,.011,.008)+uNut*uNutOn*.012,1.-exp(-pow(d*.23,2.)));}
  `,s=new qt(new Fn(16,7,120,60),new $t({uniforms:i,side:_e,vertexShader:Jt+"varying vec3 vW;void main(){vec3 p=position;p.y-=3.45;p.z=-1.15-.35*fbm(position.xy*1.3)+.018*position.x*position.x;p.z+=.12*vn(position.xy*5.);vW=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:Jt+n+`varying vec3 vW;void main(){vec3 n=normalize(cross(dFdx(vW),dFdy(vW)));if(dot(n,cameraPosition-vW)<0.)n=-n;
      vec2 p=vW.xy;float a=fbm(p*7.),b=vn(p*46.),e=vn(p*46.+vec2(.6,.6));n=normalize(n+vec3(b-e,b-vn(p*46.+vec2(-.5,.5)),0.)*.9);
      float lay=smoothstep(-.25,-.6,vW.y+a*.35);
      vec3 c=mix(vec3(.13,.066,.030),vec3(.20,.095,.038),lay)*(.45+a*.9)*(.75+.5*b);
      c=mix(c,vec3(.32,.24,.16),smoothstep(.80,.9,vn(p*13.))*.6);
      gl_FragColor=vec4(deep(c*soilLight(vW,n)*1.7,vW),1.);}`}));t.add(s);let r=new qt(new Fn(16,9,100,60).rotateX(Math.PI/2),new $t({uniforms:i,side:_e,vertexShader:Jt+"varying vec3 vW;void main(){vec3 p=position;p.y=-.03-.09*fbm(p.xz*3.);vW=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:Jt+n+"varying vec3 vW;void main(){vec3 n=normalize(cross(dFdx(vW),dFdy(vW)));if(dot(n,cameraPosition-vW)<0.)n=-n;float a=fbm(vW.xz*9.);vec3 c=vec3(.11,.058,.028)*(.4+a);gl_FragColor=vec4(deep(c*soilLight(vW,n)*1.8+vec3(1.6,1.05,.55)*exp(-length(vW.xz)*7.)*.5,vW),1.);}"}));t.add(r);let o=[],a=[],l=[],c=[],h=[],p=(d,b,R,A,P,L)=>{let D=d.computeFrenetFrames(A,!1),O=o.length/3;for(let k=0;k<=A;k++){let U=k/A,V=d.getPointAt(U),H=b+(R-b)*U;for(let G=0;G<6;G++){let it=G/6*6.283,ot=D.normals[k].clone().multiplyScalar(Math.cos(it)).addScaledVector(D.binormals[k],Math.sin(it));o.push(V.x+ot.x*H,V.y+ot.y*H,V.z+ot.z*H),a.push(ot.x,ot.y,ot.z),l.push(P+(L-P)*U)}}for(let k=0;k<A;k++)for(let U=0;U<6;U++){let V=O+k*6+U,H=O+k*6+(U+1)%6;c.push(V,V+6,H,H,V+6,H+6)}};for(let d=0;d<44;d++){let b=e()*6.283,R=.15+e()*1,A=.55+e()*1.05,P=[];for(let N=0;N<=6;N++){let D=N/6;P.push(new C(Math.cos(b)*R*Math.pow(D,.75)+(e()-.5)*.11*D,.03-A*Math.pow(D,1.15),Math.sin(b)*R*Math.pow(D,.75)*.72+(e()-.5)*.11*D))}let L=new $e(P);p(L,.0105+e()*.005,.0022,30,0,1);for(let N=0;N<9;N++){let D=.2+e()*.72,O=L.getPointAt(D),k=new C(e()-.5,-.25-e()*.5,e()-.5).normalize(),U=.07+e()*.17;p(new as(O,O.clone().addScaledVector(k,U*.5).add(new C((e()-.5)*.06,.02,(e()-.5)*.06)),O.clone().addScaledVector(k,U)),.0032,9e-4,7,D,Math.min(D+.15,1.1)),O.z>-.35&&h.push(O)}}let f=new ne;f.setAttribute("position",new Rt(o,3)),f.setAttribute("normal",new Rt(a,3)),f.setAttribute("aT",new Rt(l,1)),f.setIndex(c),t.add(new qt(f,new $t({uniforms:i,vertexShader:"attribute float aT;varying float vT;varying vec3 vN,vW;void main(){vT=aT;vN=normal;vW=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:Jt+n+`varying float vT;varying vec3 vN,vW;void main(){vec3 n=normalize(vN),V=normalize(cameraPosition-vW);
      vec3 c=mix(vec3(.80,.66,.44),vec3(.62,.42,.22),vT)*(.8+.3*vn(vW.xy*90.));vec3 o=c*soilLight(vW,n)*1.25;
      o+=c*vec3(1.,.8,.5)*pow(1.-max(dot(n,V),0.),3.)*.22;
      float pulse=pow(.5+.5*sin(vT*13.+uTime*3.2+vW.x*3.),7.);o+=uNut*uNutOn*(pulse*.42+.012);
      gl_FragColor=vec4(deep(o,vW),1.);}`})));let u=new Ve,v=new cs(1,1);u.setAttribute("position",v.attributes.position),u.setAttribute("normal",v.attributes.normal);let M=[];for(let d=0;d<260;d++){let b=(e()-.5)*6,R=-.12-e()*2.2,A=-1.1+e()*1;Math.abs(b)<.3&&R>-1&&A>-.6||M.push(b,R,A,.012+Math.pow(e(),3)*.1)}u.setAttribute("iP",new De(new Float32Array(M),4)),u.instanceCount=M.length/4;let m=new qt(u,new $t({uniforms:i,vertexShader:Jt+"attribute vec4 iP;varying vec3 vN,vW;varying float vR;void main(){vR=fract(iP.x*7.3);vec3 q=position*(.75+.5*vn(position.xy*1.4+iP.x*9.));q*=vec3(1.25,.75,1.);vN=normalize(position*vec3(.8,1.3,1.));vW=q*iP.w+iP.xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",fragmentShader:Jt+n+"varying vec3 vN,vW;varying float vR;void main(){vec3 c=mix(vec3(.17,.095,.05),vec3(.34,.28,.22),vR*vR)*(.7+.5*vn(vW.xy*40.));gl_FragColor=vec4(deep(c*soilLight(vW,normalize(vN))*1.5,vW),1.);}"}));m.frustumCulled=!1,t.add(m);let g=1500,y=new Float32Array(g*3),w=new Float32Array(g*3),_=new Float32Array(g*2);for(let d=0;d<g;d++){let b=h[e()*h.length|0];w.set([b.x,b.y,b.z],d*3),y.set([(e()-.5)*4.6,-.1-e()*1.9,-.85+e()*2.1],d*3),_.set([d%4,e()],d*2)}let S=new ne;S.setAttribute("position",new Oe(y,3)),S.setAttribute("aTo",new Oe(w,3)),S.setAttribute("aK",new Oe(_,2));let x=new rs(S,new $t({uniforms:i,transparent:!0,depthWrite:!1,blending:fs,vertexShader:Jt+n+`attribute vec3 aTo;attribute vec2 aK;uniform float uKind,uPx;varying vec3 vC;
      void main(){float on=(1.-step(.5,abs(aK.x-uKind)))*uNutOn;float ph=fract(uTime*(.07+.05*aK.y)+aK.y);float e=ph*ph*(3.-2.*ph);
      vec3 p=position+vec3(sin(uTime*.5+aK.y*50.),cos(uTime*.4+aK.y*90.),sin(uTime*.3+aK.y*30.))*.04;
      p=mix(p,mix(p,aTo,e)+vec3(sin(e*9.+aK.y*40.),cos(e*8.+aK.y*20.),0.)*.07*(1.-e),on);
      vec4 m=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;float d=-m.z;
      vC=mix(vec3(.30,.20,.11)*.45,uNut*1.5*smoothstep(0.,.12,ph)*smoothstep(1.,.9,ph),on)*smoothstep(.25,.7,d)*exp(-d*.25);
      gl_PointSize=clamp(uPx*mix(.009,.017,on)*(.6+.8*fract(aK.y*17.))/d,1.,34.);}`,fragmentShader:"varying vec3 vC;void main(){float r=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,.0,r);gl_FragColor=vec4(vC*(a*a*.7+smoothstep(.42,.3,r)),1.);}"}));return x.frustumCulled=!1,t.add(x),t}var Gf=new Float64Array(1),kf=new Int32Array(Gf.buffer);function Wf(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e=i.getIndex(),n=Object.values(i.attributes),s=0;for(let x of n)s+=x.itemSize;let r=n.length>0?n[0].count:0,o=e?e.count:r,a=t*.5,l=Math.pow(10,Math.log10(1/t)),c=a*l,h=new Float64Array(r*s),p=0;for(let x of n){let d=x.itemSize;for(let b=0;b<r;b++)for(let R=0;R<d;R++){let A=Math.trunc(x.getComponent(b,R)*l+c)+0;h[b*s+p+R]=A===A?A:.5}p+=d}let f=1;for(;f<r*2;)f<<=1;let u=f-1,v=new Uint32Array(f).fill(4294967295),M=new Uint32Array(r).fill(4294967295),m=new Uint32Array(r),g=new Uint32Array(o),y=0;for(let x=0;x<o;x++){let d=e?e.getX(x):x,b=M[d];if(b===4294967295){let R=d*s,A=-2128831035;for(let L=0;L<s;L++)Gf[0]=h[R+L],A^=kf[0]^kf[1],A=Math.imul(A,2654435761),A^=A>>>16;A=Math.imul(A,2246822507),A^=A>>>13,A=Math.imul(A,3266489909),A^=A>>>16;let P=A&u;for(;;){let L=v[P];if(L===4294967295){m[y]=d,b=y++,v[P]=d;break}let N=L*s,D=!0;for(let O=0;O<s;O++)if(h[N+O]!==h[R+O]){D=!1;break}if(D){b=M[L];break}P=P+1&u}M[d]=b}g[x]=b}let w=m.subarray(0,y),_=new Map,S=i.clone();for(let x in i.attributes)S.setAttribute(x,Vf(i.attributes[x],w,_));for(let x in i.morphAttributes)S.morphAttributes[x]=i.morphAttributes[x].map(d=>Vf(d,w,_));return S.setIndex(y>65535?new es(g.buffer,1):new ts(g,1)),S}function Vf(i,t,e=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,o=n?e.get(s):void 0;if(o===void 0){let l=new s.array.constructor(t.length*r);for(let c=0;c<t.length;c++)for(let h=0;h<r;h++)l[c*r+h]=s.array[t[c]*r+h];o=n?new s.constructor(l,r,s.meshPerAttribute):new i.constructor(l,i.itemSize,i.normalized,i.meshPerAttribute),o.setUsage(s.usage),n&&e.set(s,o)}let a=n?new i.constructor(o,i.itemSize,i.offset,i.normalized):o;return a.name=i.name,n||(a.gpuType=i.gpuType),a}var ui=Math.PI/3;function Ch(i,t,e,n){let s=e*(1+.022*Math.cos(6*(i+n))*Math.sin(t)**2),r=Math.sin(t)*s,o=Math.cos(t)*s*.9;return t<.42&&(o+=.13*e*(1-t/.42)**2),t>2.8&&(o+=.05*((t-2.8)/.34)**2),[Math.sin(i)*r,o,-Math.cos(i)*r]}function Cl(i,t,e,n,s,r){let o=i.p.length/3;for(let a=0;a<=t;a++)for(let l=0;l<=e;l++)i.p.push(...n(a/t,l/e)),i.k.push(s);for(let a=0;a<t;a++)for(let l=0;l<e;l++){let c=o+a*(e+1)+l,h=c+e+1;r?i.i.push(c,h,c+1,c+1,h,h+1):i.i.push(c,c+1,h,c+1,h+1,h)}}var Ph=(i,t)=>Math.sin(i*7.1+t*3.3)*.5+Math.sin(i*13.7-t*11.1+2)*.3+Math.sin(t*19.3+i*5)*.2,Xf=(i,t)=>Math.min(Math.abs(t-.02-.62*(i-.25)),Math.abs(t+.3+.42*(i-.2))),k_="varying vec3 vW,vN,vP;varying float vK;attribute float aK;void main(){vP=position;vK=aK;vN=normalize(mat3(modelMatrix)*normal);vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",Ih=`
  uniform vec3 uKeyDir; uniform float uHov;
  const vec3 KEY=vec3(1.45,1.36,1.22);
  // what a shiny surface sees: the sky, a soft window of light, the dark table
  vec3 room(vec3 r){ vec3 c=skyCol(normalize(vec3(r.x,abs(r.y)*.9+.02,r.z)))*mix(.25,1.,smoothstep(-.25,.15,r.y));
    float k=dot(r,uKeyDir); return c*.8+KEY*(smoothstep(.90,.955,k)*2.6+smoothstep(.55,1.,k)*.18); }
`;function qf(i){let t=new ge,e=Qe(77),n=[],s={uKeyDir:{value:new C}},r=new cs(1,4);r.deleteAttribute("uv"),r.deleteAttribute("normal"),r=Wf(r,1e-4);let o=r.attributes.position;for(let v=0;v<o.count;v++){let M=o.getX(v),m=o.getY(v),g=o.getZ(v),y=Math.pow(Math.abs(M)**3.4+Math.abs(m)**3.4+Math.abs(g)**3.4,1/3.4);M/=y,m/=y,g/=y;let w=1-.26*Math.max(0,-m);o.setXYZ(v,M*.8*w+.05*Math.sin(m*3),m*1.14,g*.76*w)}r.computeVertexNormals();let a=(v,M)=>{let m=new Ve;m.index=r.index,m.setAttribute("position",r.attributes.position),m.setAttribute("normal",r.attributes.normal),m.setAttribute("iP",new De(new Float32Array(v.flatMap(y=>y.p)),4)),m.setAttribute("iQ",new De(new Float32Array(v.flatMap(y=>y.q)),4)),m.instanceCount=v.length;let g=new qt(m,new $t({uniforms:M,vertexShader:`attribute vec4 iP,iQ;varying vec3 vW,vN,vO,vVo;varying float vR,vDeep;uniform float uGrow;
        vec3 qr(vec4 q,vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}
        void main(){vR=fract(iP.x*91.7+iP.y*37.3);vO=position;vec3 l=iP.xyz+qr(iQ,position)*iP.w*uGrow;vDeep=iP.w;
          vN=normalize(mat3(modelMatrix)*qr(iQ,normal));vW=(modelMatrix*vec4(l,1.)).xyz;
          vec3 vl=normalize(transpose(mat3(modelMatrix))*(vW-cameraPosition));vVo=qr(vec4(-iQ.xyz,iQ.w),vl);
          gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,fragmentShader:Jt+Ih+`varying vec3 vW,vN,vO,vVo;varying float vR,vDeep;
        void main(){vec3 V=normalize(cameraPosition-vW),N=normalize(vN);float nv=max(dot(N,V),0.);
          vec3 r=refract(-V,N,.74);
          // light that went through the juice: longer way, deeper red
          float L=.45+1.75*nv; vec3 absb=mix(vec3(.62,5.0,4.2),vec3(.95,6.0,5.0),vR);
          vec3 back=skyCol(normalize(vec3(r.x,abs(r.y)*.6+.05,r.z)))*.55+uSunCol*pow(max(dot(-V,uSun),0.),2.)*.25+uAmb*.9+KEY*(.30+.45*max(dot(N,uKeyDir),0.));
          vec3 c=back*exp(-absb*L*.62)*vec3(1.05,.80,.85);
          // the pale seed inside
          vec3 ro=vO,rd=normalize(vVo*.8+normalize(-vO)*.35);vec3 q=ro/vec3(.34,.58,.30),d=rd/vec3(.34,.58,.30);
          float a=dot(d,d),b=dot(q,d),h=b*b-a*(dot(q,q)-1.);float hit=smoothstep(0.,2.2,h)*step(b,0.);
          c=mix(c,(uAmb+KEY*.40)*vec3(.50,.10,.08)*exp(-absb*.12),hit*.40);
          c+=vec3(.40,.012,.022)*(uAmb*.5+KEY*.08)*pow(1.-nv,1.5);
          float f=.035+.965*pow(1.-nv,5.); c+=room(reflect(-V,N))*f*.55; c+=KEY*pow(max(dot(N,normalize(V+uKeyDir)),0.),260.)*3.2;
          c*=.42+.34*vR; c+=vec3(.70,.05,.07)*uHov*(.10+.25*(1.-nv));
          gl_FragColor=vec4(c,1.);}`}));return g.frustumCulled=!1,g},l=new Be,c=new C(0,1,0),h=new C;for(let v=0;v<3;v++){let M=v*2*Math.PI/3,m={p:[],k:[],i:[]},g={uHov:{value:0},uGrow:{value:1}},y=Object.assign({},i,s,g);Cl(m,34,60,(b,R)=>Ch((b*2-1)*ui,.02+R*3.1,1,M),0,!0);for(let b of[-1,1]){Cl(m,5,60,(P,L)=>{let N=b*(ui+.018*Ph(L*6+v,b));return Ch(N,.02+L*3.1,1-P*(.1+.018*Ph(L*9,v)),M)},1,b>0);let R=b*Math.cos(ui),A=Math.sin(ui);Cl(m,40,60,(P,L)=>{let N=Ch(b*ui,.02+L*3.1,P*.905,M),D=Math.hypot(N[0],N[2]),O=Xf(D,N[1]),k=Math.min(1,(1-P)*9),U=Math.min(1,D/.1),V=-.085*k*U*Math.min(1,O/.055)+.012*Ph(D*5+v,N[1]*5)*k;return[N[0]+R*V,N[1],N[2]+A*V]},1,b<0)}for(let b of[-1,1])for(let R of[0,1])Cl(m,6,12,(A,P)=>{let L=b*ui*.5+(A*2-1)*.46*(1-P**1.7),N=.155+.03*Math.sin(P*3)+.2*P**2.2-R*.022*(1-P);return[Math.sin(L)*N,.9+P*.34-.05*P**3,-Math.cos(L)*N]},R?2:0,!R);let w=new ne;w.setAttribute("position",new Rt(m.p,3)),w.setAttribute("aK",new Rt(m.k,1)),w.setIndex(m.i),w.computeVertexNormals();let _=new qt(w,new $t({uniforms:y,side:_e,vertexShader:k_,fragmentShader:Jt+Ih+Qs+`varying vec3 vW,vN,vP;varying float vK;
        void main(){vec3 V=normalize(cameraPosition-vW),N=normalize(vN);if(dot(N,V)<0.)N=-N;vec3 c;float gloss;
          if(vK<.5||(vK<1.5&&length(vP*vec3(1.,1.1,1.))>.963&&vP.y<.86)){ // rind: leathery red, yellow where the sun missed it, brown freckles
            float h;c=rind(vP,.31,1.,h);N=normalize(N+(vec3(n3(vP*22.+vec3(.3,0,0)),n3(vP*22.+vec3(0,.3,0)),n3(vP*22.+vec3(0,0,.3)))-n3(vP*22.))*.22);gloss=.55;
          } else { float b=n3(vP*11.);c=mix(vec3(.80,.60,.30),vec3(.88,.74,.46),b);c=mix(c,vec3(.62,.13,.11),smoothstep(.48,.75,n3(vP*5.+3.))*.42*step(vK,1.5));c*=.72+.4*b;gloss=.12; }
          float k=max(dot(N,uKeyDir)*.75+.25,0.);float under=mix(.30,1.,smoothstep(-.95,.1,vP.y));
          vec3 o=c*(uAmb*(.8+.4*N.y)*1.1+KEY*k*.62+uSunCol*(max(dot(N,uSun),0.)*.55+pow(1.-max(dot(N,V),0.),3.)*max(dot(-V,uSun),0.)*.35))*under;
          float f=.04+.55*pow(1.-max(dot(N,V),0.),5.);o+=room(reflect(-V,N))*f*gloss*.45+KEY*pow(max(dot(N,normalize(V+uKeyDir)),0.),46.)*gloss*.34;
          gl_FragColor=vec4(o,1.);}`})),S=[],x=.108;for(let b of[-1,1])for(let R=0;R<2;R++)for(let A=0,P=-.8;P<.8;P+=x*.86,A++)for(let L=.09+A%2*x*.5+R*x*.5;L<.88;L+=x){let N=L+(e()-.5)*.05,D=P+(e()-.5)*.05;if((N/.865)**2+((D+.01)/.765)**2>1||Xf(N,D)<.042||e()<.02)continue;let O=R?-.075:-.012+e()*.03,k=[b*Math.sin(ui),0,-Math.cos(ui)],U=[b*Math.cos(ui),0,Math.sin(ui)];h.set(k[0]*(.7+N)+U[0]*(e()*.9),D*.9+(e()-.5)*.5,k[2]*(.7+N)+U[2]*(e()*.9)).normalize(),l.setFromUnitVectors(c,h),l.multiply(new Be().setFromAxisAngle(c,e()*6.28)),S.push({p:[k[0]*N+U[0]*O,D,k[2]*N+U[2]*O,.06+e()*.02],q:[l.x,l.y,l.z,l.w]})}let d=new ge;d.add(_,a(S,y)),d.userData={hov:g.uHov,turn:M},t.add(d),n.push(d)}let p=Object.assign({},i,s,{uHov:{value:0},uGrow:{value:0}}),f=[0,1,2].map(()=>{let v=[];for(let m=0;m<11;m++)l.setFromEuler(new ke(1.35+e()*.4,e()*6.28,e()*6.28)),v.push({p:[(e()-.5)*1.9,.052,e()*.75-.15,.05+e()*.012],q:[l.x,l.y,l.z,l.w]});let M=a(v,p);return t.add(M),M}),u=new qt(new Un(1,.2,1),new $t({uniforms:Object.assign({},i,s,{uHov:{value:0},uBlob:{value:[0,1,2].map(()=>new me)},uTable:{value:new me}}),vertexShader:"varying vec3 vW,vN,vL;void main(){vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vL=(viewMatrix*w).xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:Jt+Ih+`varying vec3 vW,vN,vL;uniform vec4 uBlob[3];
      void main(){vec3 V=normalize(cameraPosition-vW),N=normalize(vN);vec2 p=vec2(vL.x,-vL.z)*1.25;
        float id=floor(p.y*1.55),fy=fract(p.y*1.55);p.x+=id*3.7;
        float wv=fbm(p*vec2(.55,2.4)+id*9.);float g=fbm(vec2(p.x*1.3,p.y*24.+wv*7.)+id*5.),fine=vn(vec2(p.x*7.,p.y*150.));
        vec3 c=mix(vec3(.085,.048,.026),vec3(.23,.135,.072),g*1.1)*(.75+.35*fine)*(.85+.3*h21(vec2(id,2.)));
        float ring=length((p-vec2(id*3.7+.6+h21(vec2(id,8.))*2.,(id+.5)/1.55))*vec2(.8,3.));c*=mix(1.,.45+.4*sin(ring*60.)*.3,smoothstep(.16,.04,ring));
        float gap=smoothstep(.0,.018,fy)*smoothstep(1.,.982,fy);c*=mix(.12,1.,gap);
        float sh=1.;for(int i=0;i<3;i++){vec2 q=(vL.xz-uBlob[i].xy)/vec2(uBlob[i].z,uBlob[i].z*.75);q.y-=.12;sh*=1.-uBlob[i].w*(.90*exp(-dot(q,q)*1.9)+.35*exp(-dot(q,q)*.45));}
        N=normalize(N+vec3(0.,0.,(g-.5)*.25+(fine-.5)*.10));
        vec3 o=c*(uAmb*1.15+KEY*max(dot(N,uKeyDir),0.)*.62+uSunCol*max(dot(N,uSun),0.)*1.1)*sh;
        vec3 R=reflect(-V,N);o+=skyCol(normalize(vec3(R.x,abs(R.y)+.02,R.z)))*(.03+.5*pow(1.-max(dot(N,V),0.),4.))*(.35+.4*g)*gap*mix(.35,1.,sh);
        gl_FragColor=vec4(o,1.);}`}));return u.frustumCulled=!1,t.add(u),{group:t,pieces:n,table:u,loose:f,grow:p.uGrow,keyDir:s.uKeyDir.value,blobs:u.material.uniforms.uBlob.value}}var V_="varying vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",so=(i,t)=>new $t({vertexShader:V_,fragmentShader:i,uniforms:t,depthTest:!1,depthWrite:!1}),Pl=class{constructor(t,e,n){this.r=t,this.U=e,this.samples=n,this.cam=new Di(-1,1,1,-1,0,1),this.scene=new Ai;let s=new ne;s.setAttribute("position",new Rt([-1,-1,0,3,-1,0,-1,3,0],3)),this.quad=new qt(s),this.quad.frustumCulled=!1,this.scene.add(this.quad);let r=()=>({value:null}),o=()=>({value:new pt}),a="uniform sampler2D d;uniform float uNear,uFar,uFocus,uAp;float z(vec2 u){float e=texture2D(d,u).r*2.-1.;return 2.*uNear*uFar/(uFar+uNear-e*(uFar-uNear));}float coc(vec2 u){float q=z(u);return clamp(abs(q-uFocus)/max(q,.05)*uAp*1.7-.06,0.,1.);}",l=this.lens={d:r(),uNear:{value:.1},uFar:{value:1},uFocus:{value:1},uAp:{value:0}};this.first=so(`varying vec2 vUv;uniform sampler2D t;uniform vec2 px;${a}void main(){vec4 s=vec4(0.);for(int i=0;i<4;i++){vec2 u=vUv+px*(vec2(float(i&1),float(i>>1))-.5);vec3 c=min(texture2D(t,u).rgb,vec3(9.));if(!(c.r>=0.&&c.g>=0.&&c.b>=0.))c=vec3(0.);float w=uAp>.001?.004+coc(u):1.;s+=vec4(c*w,w);}gl_FragColor=s*.25;}`,Object.assign({t:r(),px:o()},l)),this.down=so("varying vec2 vUv;uniform sampler2D t;uniform vec2 px;void main(){vec4 c=texture2D(t,vUv)*4.;c+=texture2D(t,vUv+px*vec2(1,1))+texture2D(t,vUv+px*vec2(-1,1))+texture2D(t,vUv+px*vec2(1,-1))+texture2D(t,vUv-px);gl_FragColor=c/8.;}",{t:r(),px:o()}),this.up=so(`varying vec2 vUv;uniform sampler2D t,b;uniform vec2 px;uniform float k;void main(){vec4 c=vec4(0.);
      c+=texture2D(t,vUv+px*vec2(-2,0))+texture2D(t,vUv+px*vec2(2,0))+texture2D(t,vUv+px*vec2(0,2))+texture2D(t,vUv+px*vec2(0,-2));
      c+=2.*(texture2D(t,vUv+px)+texture2D(t,vUv-px)+texture2D(t,vUv+px*vec2(1,-1))+texture2D(t,vUv+px*vec2(-1,1)));
      gl_FragColor=mix(texture2D(b,vUv),c/12.,k);}`,{t:r(),b:r(),px:o(),k:{value:.6}}),this.rays=so(`varying vec2 vUv;uniform sampler2D t,d;uniform vec2 s;void main(){vec2 v=(s-vUv)*.72/22.;vec2 p=vUv;vec3 c=vec3(0.);float w=1.,j=fract(sin(dot(vUv,vec2(12.9,78.2)))*43758.5);p+=v*j;
      for(int i=0;i<22;i++){float sky=step(.99999,texture2D(d,p).r);vec4 q=texture2D(t,p);c+=min(q.rgb/max(q.a,1e-4),vec3(6.))*sky*w;w*=.94;p+=v;}gl_FragColor=vec4(c/22.,1.);}`,{t:r(),d:r(),s:o()}),this.comp=so(`
      varying vec2 vUv;${a}uniform sampler2D t,b0,b1,bl,ry;uniform vec2 px;uniform float uRay,uGlow,uExp,uTime,uFade,uAsp,uUnderT,uWarp;uniform vec3 uFadeCol;
      // AgX: bright colours fade to white the way they do on film, instead of turning neon
      vec3 film(vec3 c){
        c=mat3(.6274,.0691,.0164,.3293,.9195,.0880,.0433,.0113,.8956)*c;
        c=mat3(.856627153,.137318973,.111898213,.095121241,.761241991,.076799419,.048251606,.101439036,.811302368)*c;
        c=clamp((log2(max(c,1e-10))+12.47393)/16.5,0.,1.);vec3 x2=c*c,x4=x2*x2;
        c=15.5*x4*x2-40.14*x4*c+31.96*x4-6.868*x2*c+.4298*x2+.1191*c-.00232;
        c=pow(max(c,0.),vec3(1.40)); float l=dot(c,vec3(.2126,.7152,.0722)); c=l+(c-l)*1.24; // print contrast
        c=mat3(1.12710058,-.14132976,-.14132976,-.11060664,1.15782370,-.11060664,-.01649394,-.01649394,1.25193641)*c;
        c=pow(max(c,0.),vec3(2.2));
        return clamp(mat3(1.6605,-.1246,-.0182,-.5876,1.1329,-.1006,-.0728,-.0083,1.1187)*c,0.,1.);}
      vec3 tent(sampler2D s,vec2 u,vec2 p){vec4 c=texture2D(s,u+p*vec2(1,.4))+texture2D(s,u+p*vec2(-.4,1))+texture2D(s,u+p*vec2(-1,-.4))+texture2D(s,u+p*vec2(.4,-1));return c.rgb/max(c.a,1e-4);}
      void main(){
        vec2 c=vUv-.5; float r2=dot(c*vec2(uAsp,1.),c*vec2(uAsp,1.));
        vec2 uv=vUv+c*uWarp*(r2-.25);
        vec2 ca=c*r2*.0022;
        vec3 a=vec3(texture2D(t,uv+ca).r,texture2D(t,uv).g,texture2D(t,uv-ca).b);
        if(!(a.r>=0.&&a.g>=0.&&a.b>=0.&&a.r+a.g+a.b<1e4))a=tent(b0,uv,px*2.);
        if(uAp>.001){ float k=coc(uv);
          vec3 m=tent(b0,uv,px*2.2),l=tent(b1,uv,px*7.);
          a=k<.4?mix(a,m,k/.4):mix(m,l,(k-.4)/.6); }
        vec4 g0=texture2D(bl,uv);a=mix(a,g0.rgb/max(g0.a,1e-4),uGlow);
        a+=texture2D(ry,uv).rgb*uRay;
        a*=uExp; a*=1.-r2*.42;
        a=film(a*1.28);
        a=pow(a,vec3(1./2.2));
        a=mix(a,uFadeCol,uFade);
        float g=fract(sin(dot(gl_FragCoord.xy+fract(uTime)*61.,vec2(12.9898,78.233)))*43758.5453)-.5;
        gl_FragColor=vec4(a+g*.016,1.);
      }`,{...l,t:r(),b0:r(),b1:r(),bl:r(),ry:r(),px:o(),uRay:{value:0},uGlow:{value:.1},uExp:e.uExp,uTime:e.uTime,uFade:{value:0},uFadeCol:{value:new C},uAsp:{value:1},uUnderT:{value:0},uWarp:{value:0}}),this.sun=new C}warm(){let t=new Ai;for(let e of[this.first,this.down,this.up,this.rays,this.comp])t.add(new qt(this.quad.geometry,e));return t}resize(t,e){(this.all||[]).forEach(s=>{s.depthTexture&&s.depthTexture.dispose(),s.dispose()});let n=(s,r,o={})=>new Je(Math.max(s|0,2),Math.max(r|0,2),{type:Cn,depthBuffer:!1,...o});this.w=t,this.h=e,this.main=n(t,e,{depthBuffer:!0,samples:this.samples,depthTexture:new wn(t,e,fn)}),this.chain=[];for(let s=1;s<=6;s++)this.chain.push(n(t/2**s,e/2**s));this.ups=[];for(let s=1;s<=5;s++)this.ups.push(n(t/2**s,e/2**s));this.ray=n(t/4,e/4),this.all=[this.main,...this.chain,...this.ups,this.ray]}draw(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.scene,this.cam)}render(t,e,n){let s=this.r,r=this.chain;s.setRenderTarget(this.main),s.render(t,e),this.tris=s.info.render.triangles;let o=this.main,a=this.lens;a.d.value=this.main.depthTexture,a.uNear.value=e.near,a.uFar.value=e.far,a.uFocus.value=n.focus||1,a.uAp.value=n.ap,this.first.uniforms.t.value=o.texture,this.first.uniforms.px.value.set(1/o.width,1/o.height),this.draw(this.first,r[0]),o=r[0];for(let v of r.slice(1))this.down.uniforms.t.value=o.texture,this.down.uniforms.px.value.set(1/o.width,1/o.height),this.draw(this.down,v),o=v;for(let v=4;v>=0;v--){let M=v===4?r[5]:this.ups[v+1];this.up.uniforms.t.value=M.texture,this.up.uniforms.b.value=r[v].texture,this.up.uniforms.px.value.set(.5/M.width,.5/M.height),this.up.uniforms.k.value=v===1?.72:.68,this.draw(this.up,this.ups[v])}let l=this.sun.copy(this.U.uSun.value).multiplyScalar(100).add(e.position),c=this.U.uSun.value.dot(e.getWorldDirection(new C));l.project(e);let h=l.x*.5+.5,p=l.y*.5+.5,f=Math.max(0,Math.min(1,c*2-.6))*Math.max(0,1-Math.max(Math.abs(h-.5),Math.abs(p-.5))*.9)*n.rays;f>.01&&(this.rays.uniforms.t.value=r[1].texture,this.rays.uniforms.d.value=this.main.depthTexture,this.rays.uniforms.s.value.set(h,p),this.draw(this.rays,this.ray));let u=this.comp.uniforms;u.t.value=this.main.texture,u.b0.value=r[0].texture,u.b1.value=this.ups[1].texture,u.bl.value=this.ups[0].texture,u.ry.value=this.ray.texture,u.px.value.set(1/this.w,1/this.h),u.uRay.value=f>.01?f*.22:0,u.uGlow.value=n.glow,u.uAsp.value=this.w/this.h,u.uWarp.value=n.warp||0,u.uFade.value=n.fade,u.uFadeCol.value.set(...n.fadeCol),this.draw(this.comp,null)}};var Nn=(i,t,e,n=.12)=>Math.max(0,Math.min(1,(i-t)/n+1,(e-i)/n+1)),Il=class{constructor(){this.on=!1}build(){let t=this.c=new AudioContext,e=this.out=t.createGain(),n=t.createDynamicsCompressor();e.gain.value=0,e.connect(n).connect(t.destination),this.ch={};let s=d=>{let b=t.sampleRate*6,R=4e3,A=t.createBuffer(1,b,t.sampleRate),P=A.getChannelData(0),L=0;for(let D=0;D<b;D++){let O=Math.random()*2-1;L=L*.98+O*.02,P[D]=d?L*6:O*.5}for(let D=0;D<R;D++){let O=D/R;P[D]=P[D]*O+P[b-R+D]*(1-O)}let N=t.createBufferSource();return N.buffer=A,N.loop=!0,N.loopEnd=(b-R)/t.sampleRate,N.start(0,Math.random()*4),N},r=s(!0),o=s(!1),a=(d,b=e)=>{let R=t.createGain();return R.gain.value=d,R.connect(b),R},l=(d,b,R,A)=>{let P=t.createBiquadFilter();return P.type=d,P.frequency.value=b,P.Q.value=R,P.connect(A),P},c=(d,b,R,A)=>{let P=t.createOscillator(),L=t.createGain();return P.type=d,P.frequency.value=b,L.gain.value=R,P.connect(L).connect(A),P.start(),P},h=d=>this.ch[d]=a(0),p=l("bandpass",420,.5,h("wind"));r.connect(p),c("sine",.11,190,p.frequency);let f=h("night");[4150,4480].forEach((d,b)=>{let R=a(.012,f),A=t.createOscillator();A.frequency.value=d,A.connect(R),A.start(),c("square",13+b*3,.012,R.gain)});let u=h("water"),v=l("bandpass",900,.4,a(.75,u));o.connect(v),c("sine",.7,160,v.frequency);let M=l("bandpass",2300,3.2,a(.55,u));o.connect(M),c("sine",5.3,700,M.frequency),c("triangle",8.1,420,M.frequency);let m=h("tractor"),g=l("lowpass",240,1.2,a(.9,m)),y=a(.55,g);c("square",19,.45,y.gain),c("sawtooth",38,.6,y),c("sawtooth",57.4,.35,y),r.connect(y);let w=a(.05,m);c("square",19,.05,w.gain),o.connect(l("bandpass",1500,.8,w));let _=h("spray"),S=a(.6,_);o.connect(l("highpass",4300,.5,S)),c("sine",3.4/6.283,.18,S.gain);let x=h("rain");o.connect(l("bandpass",5200,.35,a(.5,x))),o.connect(l("bandpass",1100,.5,a(.32,x))),this.thunder=a(0,x),r.connect(l("lowpass",95,.8,this.thunder)),this.day=h("day"),setInterval(()=>{if(!(!this.on||document.hidden)&&(this.lv?.day>.3&&Math.random()<.45&&this.chirp(),this.lv?.rain>.5&&Math.random()<.1)){let d=this.thunder.gain,b=t.currentTime;d.cancelScheduledValues(b),d.setTargetAtTime(4,b,.12),d.setTargetAtTime(0,b+.6,1.3)}},900)}chirp(){let t=this.c,e=2300+Math.random()*1500,n=2+(Math.random()*4|0);for(let s=0;s<n;s++){let r=t.createOscillator(),o=t.createGain(),a=t.currentTime+s*.13;r.frequency.setValueAtTime(e,a),r.frequency.exponentialRampToValueAtTime(e*(1.25+Math.random()*.3),a+.05),r.frequency.exponentialRampToValueAtTime(e*.9,a+.1),o.gain.setValueAtTime(0,a),o.gain.linearRampToValueAtTime(.035,a+.02),o.gain.exponentialRampToValueAtTime(5e-4,a+.11),r.connect(o).connect(this.day),r.start(a),r.stop(a+.13)}}pop(){if(!this.on)return;let t=this.c,e=t.currentTime;for(let n=0;n<5;n++){let s=t.createOscillator(),r=t.createGain(),o=e+n*.035+Math.random()*.02;s.type="triangle",s.frequency.setValueAtTime(320+Math.random()*260,o),s.frequency.exponentialRampToValueAtTime(70,o+.06),r.gain.setValueAtTime(.16,o),r.gain.exponentialRampToValueAtTime(.001,o+.08),s.connect(r).connect(this.out),s.start(o),s.stop(o+.1)}}toggle(){return this.c||this.build(),this.on=!this.on,this.c.resume(),this.out.gain.setTargetAtTime(this.on?.6:0,this.c.currentTime,.4),this.on}levels(t){let e=Nn(t,6.05,6.93,.05),n=Nn(t,5.05,5.95),s=Nn(t,4.35,4.95);return{wind:e?.12:n?.22:s?.4:.55,night:n,day:Math.max(Nn(t,-1,4.1),Nn(t,7.2,11))*(1-.6*Nn(t,2,2.9)),water:.1*Nn(t,1.1,1.4)+.42*Nn(t,1.6,2,.2),tractor:.08*Nn(t,.6,1.1,.2)+.55*Nn(t,2.1,2.62,.15),spray:.2*Math.max(Nn(t,-1,.42),Nn(t,2.7,2.95,.12),Nn(t,8.05,8.68,.15)),rain:.3*s}}set(t){if(!this.on)return;let e=this.lv=this.levels(t),n=this.c.currentTime;for(let s in e)this.ch[s].gain.setTargetAtTime(e[s],n,.35);this.was<9.27&&t>=9.27&&this.pop(),this.was=t}};var kn=(i,t=document)=>t.querySelector(i),Jn=(i,t=document)=>[...t.querySelectorAll(i)],Gi=kn("#k3d"),Hl=kn("#k3d-canvas"),Ke=matchMedia("(prefers-reduced-motion: reduce)").matches,cn=(i,t=0,e=1)=>Math.min(Math.max(i,t),e),ys=Jn(".ch",Gi),Qf=ys.length-1,Ul=Ke?null:new vf({lerp:.085,wheelMultiplier:.9,anchors:!0}),Mi=[],_s=0,Yf=-1;function Hh(){Mi=ys.map(i=>i.getBoundingClientRect().top+scrollY),Mi.push(document.documentElement.scrollHeight-innerHeight+1)}function kl(){let i=scrollY,t=0;for(;t<ys.length-1&&i>=Mi[t+1];)t++;return t+cn((i-Mi[t])/Math.max(Mi[t+1]-Mi[t],1))}var tp=i=>{let t=Math.min(Math.floor(i),ys.length-1),e=Mi[t]+(Mi[t+1]-Mi[t])*(i-t);Ul?Ul.scrollTo(e,{duration:2.2}):scrollTo(0,e)},G_=Jn("[data-in]",Gi).map(i=>{let[t,e]=i.dataset.in.split(" ").map(Number);return{el:i,ch:ys.indexOf(i.closest(".ch")),a:t,b:e,on:null}});function ep(i){for(let t of G_){let e=i-t.ch,n=e>=t.a&&e<=t.b;n!==t.on&&(t.on=n,t.el.classList.toggle("on",n),t.el.classList.toggle("past",e>t.b),t.el.inert=!n)}}var gb=kn(".sunarc"),Kf=kn(".sunarc .dot"),W_=kn(".sunarc .name b"),X_=kn(".sunarc .no"),np=Jn(".sunarc [data-go]");np.forEach(i=>i.addEventListener("click",()=>tp(+i.dataset.go)));var Zf=-1;function ip(i){let t=cn(i/ys.length),e=Math.PI*(1-t);Kf.setAttribute("cx",60+Math.cos(e)*50),Kf.setAttribute("cy",56-Math.sin(e)*46);let n=Math.min(Math.floor(i+.08),Qf);n!==Zf&&(Zf=n,W_.textContent=ys[n].dataset.name,X_.textContent=n+1,np.forEach((s,r)=>s.toggleAttribute("aria-current",r===n)),Gi.dataset.ch=n,document.body.dataset.ch=n)}var Dh=kn(".ring"),Fl=Jn(".ring .pc"),be={a:0,v:0,drag:null,moved:0,target:null};if(Dh){let i=Fl.length;Fl.forEach((e,n)=>{e.style.setProperty("--a",n*360/i+"deg"),e.draggable=!1,e.addEventListener("focus",()=>{e.matches(":focus-visible")&&(be.target=-(n*360)/i)}),e.addEventListener("click",s=>{be.moved>8&&s.preventDefault()})}),kn(".ringwrap").addEventListener("pointerdown",e=>{be.drag=e.clientX,be.moved=0,be.target=null}),addEventListener("pointermove",e=>{if(be.drag===null)return;let n=e.clientX-be.drag;be.drag=e.clientX,be.moved+=Math.abs(n),be.v=n*.16,be.a+=n*.16}),addEventListener("pointerup",()=>{be.drag=null}),addEventListener("pointercancel",()=>{be.drag=null}),Jn("[data-spin]").forEach(e=>e.addEventListener("click",()=>{let n=360/i;be.target=Math.round((be.target??be.a)/n)*n-+e.dataset.spin*n}))}function q_(i,t){if(!Dh||i<6.8||i>8.2)return;be.target!==null?(be.a+=(be.target-be.a)*(1-Math.exp(-t*6)),be.v=0):be.drag===null&&(be.v*=Math.exp(-t*2.4),be.a+=be.v*t*60-(Ke||kn(".ringwrap:hover, .ringwrap:focus-within")?0:5*t));let e=ze(6.98,7.3,i),n=ze(7.86,8.02,i);Dh.style.transform=`translateY(${(1-e)*26-n*30}vh) rotateX(-5deg) rotateY(${be.a+(1-e)*110}deg)`;let s=Fl.length;Fl.forEach((r,o)=>{let a=Math.cos((o*360/s+be.a)*Math.PI/180);r.style.filter=`brightness(${(.42+.58*cn(a*.5+.6)).toFixed(3)})`,r.classList.toggle("back",a<.05)})}var Ol=Jn(".hot"),Uh=kn(".verdict"),Y_=kn("[data-found]"),Ll=0,Fh=0,sp=()=>{Uh.classList.add("open"),Uh.inert=!1};Ol.forEach(i=>i.addEventListener("click",()=>{i.classList.contains("got")||(i.classList.add("got"),i.setAttribute("aria-pressed","true"),Ll++,Y_.textContent=Ll,Ll===Ol.length&&sp())}));Uh.inert=!0;var rp={n:[.45,1.25,.22],p:[1.5,.62,.1],k:[1.35,.3,.42],z:[.28,.85,1.35]},Bl="n",Jf=new C(...rp.n);Jn("[data-nut]").forEach(i=>i.addEventListener("click",()=>{Bl=i.dataset.nut,Jn("[data-nut]").forEach(t=>t.setAttribute("aria-pressed",t===i)),Jn("[data-nutinfo]").forEach(t=>{t.hidden=t.dataset.nutinfo!==Bl})}));var Ht={};for(let i of["uTime","uFog","uCloud","uStar","uSick","uHeal","uNight","uDis","uScan","uScanOn","uFound","uDew","uExp","uPx","uNutOn","uKind","uShade","uWet","uPass","uShOn"])Ht[i]={value:0};for(let i of["uTop","uHor","uSun","uSunCol","uAmb","uNut","uTrac","uNoz","uAim","uFwd"])Ht[i]={value:new C};var kh=new Pi(new Uint8Array([255,255,255,255]),1,1);kh.needsUpdate=!0;Ht.uHand={value:new me};Ht.uShM={value:new re};Ht.uShMap={value:kh};var _n=null,K_=new URLSearchParams(location.search).get("3d")==="1",Z_=()=>{let i=document.createElement("canvas").getContext("webgl2",{failIfMajorPerformanceCaveat:!0});if(!i)return!0;let t=i.getExtension("WEBGL_debug_renderer_info"),e=String(i.getParameter(t?t.UNMASKED_RENDERER_WEBGL:i.RENDERER));return i.getExtension("WEBGL_lose_context")?.loseContext(),/swiftshader|llvmpipe|softpipe|software|basic render/i.test(e)};try{if(!K_&&Z_())throw new Error("no graphics card");_n=new ml({canvas:Hl,antialias:!1,powerPreference:"high-performance",stencil:!1})}catch{Gi.classList.add("nogl")}var tn={x:0,y:0,sx:0,sy:0,seen:0};addEventListener("pointermove",i=>{tn.x=i.clientX/innerWidth*2-1,tn.y=-(i.clientY/innerHeight)*2+1,tn.seen=1},{passive:!0});document.addEventListener("pointerleave",()=>{tn.seen=0});var ye=null,Vh=!1;function J_(){_n.toneMapping=On,_n.outputColorSpace=Qi,_n.info.autoReset=!0;let i=Math.min(innerWidth,innerHeight)<620||matchMedia("(pointer: coarse)").matches,t=(navigator.hardwareConcurrency||8)<=4,e=[{dpr:1.75,share:1,sh:2048},{dpr:1.35,share:.8,sh:2048},{dpr:1,share:.55,sh:1024},{dpr:.8,share:.35,sh:1024},{dpr:.62,share:.2,sh:512}],n=new Ai,s=new dn(40,1,.05,900),r=Lf(Ht),o=yf(Ht,_n),a=Mf(Ht),l=Sf(Ht),c=Df(Ht),h=Uf(Ht),p=Ff(Ht),f=Pf(Ht),u=Ef(Ht),v=Hf(Ht),M=qf(Ht),m=Cf(Ht),g=zf(),y=new io(Ht,g,{tint:[1.15,.92,.72]}),w=new io(Ht,g,{spray:!0});y.group.position.set(.06,.15,0),y.group.rotation.y=Math.PI/2,m.body.add(y.group),w.group.rotation.y=Math.PI/2;let _=nr(Ht,260,"float a=fract(uTime*.30+iR.x);p=vec3(uTrac.x-1.35-a*3.0,.06+a*(.25+.85*iR.y*iR.y),4.2+(iR.z-.5)*(1.8+a*1.4)+a*.35);p.x+=sin(uTime*.7+iR.w*20.)*.12*a;s=.12+.62*a;c=vec4(.44,.29,.185,uTrac.y*.24*smoothstep(0.,.10,a)*(1.-a)*(1.-a));",{uTrac:Ht.uTrac}),S=nr(Ht,46,"float a=fract(uTime*.55+iR.x);p=vec3(uTrac.x+1.58-a*1.5,2.0+a*.95+sin(uTime*2.+iR.y*9.)*.05*a,4.37+(iR.z-.5)*.4*a+a*.2);s=.03+.26*a;c=vec4(.16,.155,.15,uTrac.y*.20*(1.-a)*smoothstep(0.,.05,a));",{uTrac:Ht.uTrac}),x=nr(Ht,420,"float a=fract(uTime*.85+iR.x);vec3 r=iR.yzw-.5;vec3 d=normalize(uAim+r*.34);p=uNoz+d*(1.9*(1.-exp(-2.6*a)))+vec3(.10*a,-.42*a*a+.10*a,.05*a)+r*.22*a;s=.012+.24*a;c=vec4(.86,.90,.92,.30*exp(-3.2*a)*smoothstep(0.,.02,a)+.035*(1.-a));",{uNoz:Ht.uNoz,uAim:Ht.uAim}),d=nr(Ht,380,"float a=fract(uTime*1.25+iR.x);vec3 r=iR.yzw-.5;vec3 d=normalize(uAim+r*.40);p=uNoz+d*(2.3*(1.-exp(-2.0*a)))+vec3(0.,-.75*a*a,0.);s=.0028+.002*iR.y;c=vec4(1.,1.,1.,.75*(1.-a));vR=-1.;",{uNoz:Ht.uNoz,uAim:Ht.uAim});n.add(r,a,o.group,l,h,f.group,m.group,w.group,u.group,c,v,_,S,x,d,p,M.group);let b=new Je(4,4,{depthTexture:new wn(4,4,fn)});b.depthTexture.minFilter=b.depthTexture.magFilter=Re;let R=new Pl(_n,Ht,i?2:4);ye={scene:n,camera:s,sky:r,orchard:o,ground:a,grass:l,air:c,trees:h,rain:p,yard:f,fruit:u,under:v,pom:M,tractor:m,driver:y,sprayer:w,dust:_,smoke:S,mist:x,fine:d,post:R,Q:e,q:i||t?2:1,shRT:b,shCam:new Di(-1,1,1,-1,0,1),noCast:[r,a,l,h,c,v,_,S,x,d,p,M.group,f.splash],cam:{pos:new C,tgt:new C},ray:new zr,hand:new C(0,0,90),handS:new C(0,0,90)},Gh(ye.q)}function Gh(i){let t=ye;t.q=i,t.share=t.Q[i].share,t.grass.geometry.instanceCount=t.grass.userData.full*t.share|0,t.shRT.setSize(t.Q[i].sh,t.Q[i].sh),Wh()}function Wh(){if(Hh(),!ye)return;let i=Gi.clientWidth,t=Hl.clientHeight||innerHeight,e=Math.min(devicePixelRatio||1,ye.Q[ye.q].dpr);ye.w=i,ye.h=t,_n.setPixelRatio(1),_n.setSize(Math.round(i*e),Math.round(t*e),!1),ye.post.resize(Math.round(i*e),Math.round(t*e)),ye.dpr=e,ye.camera.aspect=i/t}var mn=new C,$_=new C,j_=new C,Q_=new bn(new C(0,1,0),-.5),ty=new C,Nh=new C(0,1,0),Ee={trac:0,tDist:0,farm:0,cut:0},ey=Ol.map(i=>wf(+i.dataset.u,+i.dataset.v,new C));function ny(i,t,e){if(Ee.cut||Ee.trac>41||Ee.farm>41){let c=Ee.cut;Ee.cut+=e/.6,c<1&&Ee.cut>=1&&(Ee.trac=5,Ee.farm=-2),Ee.cut>=2&&(Ee.cut=0)}let n=ye,s=i>1.8&&i<3.2,r=i>1.95&&i<3.05,o=i<1||r||i>7.85&&i<9.05;s?(Ee.trac+=.95*e*(Ke?0:1),Ht.uTrac.value.set(Ee.trac,Ke?.6:cn(.95),0)):(Ee.trac=5,Ht.uTrac.value.set(i<1.8?-9:60,0,0)),n.tractor.group.visible=s||i<1.8||i>8.7;let a=!s;no.tractor.set(Ee.trac,0,4.2),n.tractor.group.position.set(a?i<1.8?-9:30:Ee.trac,0,4.2),n.tractor.roll(Ee.trac,t,s&&!Ke),n.driver.group.visible=s||i<1.8,n.driver.group.visible&&n.driver.sit(t,Ee.trac),n.dust.visible=n.smoke.visible=s,r&&i<2.62?Ee.farm=Ee.trac-8:o?Ee.farm+=.4*e*(Ke?0:1):Ee.farm=-2,no.farmer.set(Ee.farm,0,2.62),n.sprayer.group.visible=n.mist.visible=n.fine.visible=o,o&&(n.sprayer.group.position.copy(no.farmer),n.sprayer.walk(Ee.farm,t,Ke),Ht.uNoz.value.copy(n.sprayer.nozzle),Ht.uAim.value.copy(n.sprayer.aim));let l=i>2.95&&i<6.1;n.fruit.group.visible=l,l&&n.fruit.run(t,Ht.uWet.value),(i<2.2||i>8.6)&&n.yard.run(Ke?4:t)}function iy(i,t){let e=ye,n=e.shCam,s=i.pos.distanceTo(i.tgt),r=!t&&i.pos.y<9;if(Ht.uShOn.value=r?1:0,!r)return;let o=cn(s*.75,.22,11),a=o<1?1.1:o+7;mn.copy(i.tgt),o>3&&(mn.sub(i.pos).setY(0).normalize().multiplyScalar(o*.72).add(i.pos),mn.y=.5),n.left=n.bottom=-o,n.right=n.top=o,n.near=0,n.far=a*2,n.up.set(0,0,-1),n.position.copy(mn).addScaledVector(Ht.uSun.value,a),n.lookAt(mn),n.updateMatrixWorld();let l=2*o/e.shRT.width;$_.copy(mn).applyMatrix4(n.matrixWorldInverse);let c=j_.copy(ty).applyMatrix4(n.matrixWorldInverse);n.left-=c.x%l,n.right-=c.x%l,n.top-=c.y%l,n.bottom-=c.y%l,n.updateProjectionMatrix(),Ht.uShM.value.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse);let h=e.noCast.map(p=>p.visible);e.noCast.forEach(p=>{p.visible=!1}),Ht.uPass.value=1,Ht.uShMap.value=kh,_n.setRenderTarget(e.shRT),_n.render(e.scene,n),Ht.uPass.value=0,Ht.uShMap.value=e.shRT.depthTexture,e.noCast.forEach((p,f)=>{p.visible=h[f]})}function Xh(i,t,e){let n=ye,s=n.camera;ny(i,t,e);let r=If(i,n.cam),o=n.w/n.h;Nf(i,Ht),Ht.uTime.value=t;let a=r.pos.y<-.02;for(let g of[n.sky,n.ground,n.orchard.group,n.grass,n.air,n.trees,n.yard.group])g.visible=!a;if(a&&(n.fruit.group.visible=n.tractor.group.visible=!1),n.under.visible=a,n.rain.visible=!a&&Ht.uWet.value>.01,n.grass.visible=!a&&r.pos.y<9,n.air.children[0].visible=r.pos.y<9,ro<1&&i<.5){let g=1-Math.pow(1-ro,3),y=1-g;r.pos.y+=y*3.2,r.pos.z+=y*6,r.pos.x+=y*3.5,r.focus+=y*7}if(o<1){r.pos.y>8&&i<1&&(r.pos.z+=6*ze(8,15,r.pos.y));let g=(cn((i-7.95)/.15)*cn((8.75-i)/.15)+cn((.5-i)/.15)+cn((i-2.6)/.12)*cn((3.05-i)/.1))*.36;r.pos.x-=g,r.tgt.x-=g;let y=cn((.5-i)/.15);r.pos.z+=y*2.2,r.focus+=y*2.2,r.tgt.y-=y*.45}let l=r.pos.distanceTo(r.tgt),c=Ke?0:cn(l*.035,.012,.4),h=Ke||i>9.1?0:cn(l*.0022,6e-4,.02);s.position.copy(r.pos),s.position.x+=tn.sx*c+Math.sin(t*.61)*h,s.position.y+=tn.sy*c*.5*(a?.6:1)+Math.sin(t*.83+1)*h*.7,!a&&s.position.y<.05&&(s.position.y=.05),s.lookAt(r.tgt);let p=Math.tan(r.fov*Math.PI/360),f=.62;if(s.fov=o<1?Math.atan(p*Math.max(1,Math.min(f/o,1.5)))*360/Math.PI:r.fov,s.near=r.focus&&r.focus<1.2?.02:r.pos.y>9&&i<9?.5:.05,s.aspect=o,Math.abs(r.shift)>.001){let g=cn(Math.abs(r.shift)/.16,0,1.2);o>1?s.setViewOffset(n.w,n.h,-r.shift*n.w,0,n.w,n.h):s.setViewOffset(n.w,n.h,0,.17*g*n.h,n.w,n.h)}else s.clearViewOffset();s.updateProjectionMatrix(),s.updateMatrixWorld(),s.getWorldDirection(Ht.uFwd.value),Ht.uPx.value=n.h*n.dpr/(2*Math.tan(s.fov*Math.PI/360)),n.ray.setFromCamera(mn.set(tn.x,tn.y,0),s);let u=!a&&(i<3||i>6.95);tn.seen&&u&&n.ray.ray.intersectPlane(Q_,mn)&&mn.distanceTo(s.position)<30&&n.hand.copy(mn),n.handS.lerp(n.hand,1-Math.exp(-e*5));let v=Ht.uHand.value;v.set(n.handS.x,n.handS.z,v.z+((tn.seen&&u&&!Ke?.9:0)-v.z)*(1-Math.exp(-e*4)),0);let M=i-5;Ht.uScanOn.value=ze(.1,.16,M)*(1-ze(.86,.95,M)),Ht.uScan.value=M<.36?-1.1+2.2*ze(.12,.36,M):Math.cos(t*.8)*1.05,Ht.uFound.value=Fh*Ht.uNight.value,Jf.lerp(mn.set(...rp[Bl]),1-Math.exp(-e*4)),Ht.uNut.value.copy(Jf),Ht.uKind.value="npkz".indexOf(Bl),Ht.uNutOn.value=ze(6.3,6.5,i),i>5.2&&i<5.97&&Ol.forEach((g,y)=>{mn.copy(ey[y]).project(s),g.style.transform=`translate(${(mn.x*.5+.5)*n.w}px,${(-mn.y*.5+.5)*n.h}px)`}),ry(i,e),a||(n.orchard.update(s,n.share),iy(r,a));let m=Math.max(1-Math.abs(r.pos.y+.02)/.13,0)*(i>5.9&&i<7.1?1:0);n.post.render(n.scene,s,{focus:r.focus||1,ap:Ke?r.ap*.6:r.ap,glow:a?.1:.022+Ht.uNight.value*.05,rays:a?0:1,fade:cn(Math.max(m,Ee.cut?1.25-Math.abs(Ee.cut-1)*1.25:0)*1.15),fadeCol:[.055,.032,.02],warp:-.03})}var sy=Jn(".gate"),$f=Jn(".gate .pom");function ry(i,t){let e=ye,n=e.pom,s=i>8.98&&$f.length===3;if(n.group.visible=s,!s)return;let r=e.camera,o=4.4,a=Math.tan(r.fov*Math.PI/360),l=a*o,c=l*(e.w/e.h),h=e.w>820,p=ze(9,9.24,i),f=ze(9.26,9.6,i),u=ze(9.24,9.3,i),v=mn.copy(Ht.uFwd.value).setY(0).normalize().clone(),M=new C().crossVectors(v,Nh),m=(b,R,A)=>new C().copy(r.position).addScaledVector(M,b).addScaledVector(Nh,R).addScaledVector(v,A),g=Ht.uFwd.value.y*o,y=Math.atan2(-v.x,-v.z);n.keyDir.set(0,0,0).addScaledVector(M,-.5).addScaledVector(Nh,.72).addScaledVector(v,-.5).normalize();let w=$f.map(b=>{let R=b.getBoundingClientRect();return{x:((R.left+R.width/2)/e.w*2-1)*c,y:(1-(R.top+R.height/2)/e.h*2)*l+g,s:R.height/e.h*l}}),_=h?w[1].s:l*.36,S={x:0,y:h?w[1].y:g+l*.05},x=(1-p)*l*2.1,d=w[1].y-w[1].s*.86-x;n.pieces.forEach((b,R)=>{let A=w[R],P=sy[R].matches(":hover, :focus-within")&&f>.95?1:0,L=b.userData.hov;L.value+=(P-L.value)*(1-Math.exp(-t*7));let N=_+(A.s-_)*f,D=Math.sin(f*Math.PI)*.1*l,O=u*.035*N*(1-f),k=b.userData.turn;b.position.copy(m(S.x+(A.x-S.x)*f+Math.sin(k)*-O*-1,S.y+(A.y-S.y)*f+D-x+L.value*N*.13,o-L.value*.1+Math.cos(k)*O)),b.scale.setScalar(N),b.rotation.set(0,0,0),b.rotateY(y+k*(1-f)+(1-p)*2.4+(Ke?0:Math.sin(zl*.5+R*2)*.05*f+tn.sx*.12*f+L.value*Math.sin(zl*1.6)*.1)),b.rotateX(-.16*f-L.value*.1),b.rotateZ((R-1)*-.07*f),n.blobs[R].set(b.position.clone().applyMatrix4(r.matrixWorldInverse).x,-o,N*.95,1-L.value*.45);let U=n.loose[R];U.visible=h,U.position.copy(m(A.x,d,o-N*.35)),U.rotation.y=y,U.scale.setScalar(N*.95)}),n.grow.value=ze(9.42,9.62,i),n.table.visible=h,n.table.position.copy(m(0,d-.1,o-.9)),n.table.rotation.y=y,n.table.scale.set(c*3.2,1,5.2)}var qh=new Il,jf=kn(".soundbtn");jf.addEventListener("click",()=>{let i=qh.toggle();jf.setAttribute("aria-pressed",i)});var op=[.1,1.38,2.5,3.6,4.85,5.5,6.5,7.5,8.4,9.8],Oh=0,zl=0,Nl=0,Lh=0,Bh=!1,ro=Ke?1:0;function ap(i,t){ep(i),ip(i),q_(i,t),i>5.74&&i<6&&sp(),Fh+=((Ll?1:0)-Fh)*(1-Math.exp(-t*4)),qh.set(i)}function lp(i){if(requestAnimationFrame(lp),Bh)return;let t=(i-Oh)/1e3;Oh=i;let e=cn(t,.001,.05);if(zl+=Ke?0:e,ro=Math.min(1,ro+e/4.6),Ul&&Ul.raf(i),_s=kl(),tn.sx+=(tn.x-tn.sx)*(1-Math.exp(-e*2.5)),tn.sy+=(tn.y-tn.sy)*(1-Math.exp(-e*2.5)),ap(_s,e),!ye||!Vh)return;let n=Ke?op[Math.min(Math.floor(_s),Qf)]:_s;Ke&&n===Yf&&(_s<5||_s>8)||(Yf=n,Xh(n,zl+20,e),document.visibilityState==="visible"&&t<.5&&i-cp>4e3&&(Lh++,Nl=Nl*.95+t*.05,Lh>45&&Nl>.026&&ye.q<ye.Q.length-1&&(Gh(ye.q+1),Lh=0,Nl=.016)))}Hh();addEventListener("resize",Wh);addEventListener("load",Wh);document.fonts?.ready.then(Hh);ep(kl());ip(kl());var zh=i=>{console.error("KisanKart 3D is off:",i),Dl++,ye=null,Vh=!1,Gi.classList.add("nogl")},oy=0,Dl=0,cp=0;async function hp(){let i=++Dl;if(_n){let t=[];_n.debug.onShaderError=(e,n,s,r)=>{t.push(e.getProgramInfoLog(n)||e.getShaderInfoLog(r)||e.getShaderInfoLog(s)||"shader")};try{if(J_(),await Promise.race([Promise.all([_n.compileAsync(ye.scene,ye.camera),_n.compileAsync(ye.post.warm(),ye.post.cam)]),new Promise(e=>setTimeout(e,2e4))]),i!==Dl)return;Xh(Ke?op[0]:kl(),20,.016),t.length?zh(t.join(" | ")):(Vh=!0,cp=performance.now())}catch(e){if(i!==Dl)return;zh(e)}}Gi.classList.add("ready")}Hl.addEventListener("webglcontextlost",i=>{i.preventDefault(),zh("context lost")});Hl.addEventListener("webglcontextrestored",()=>{oy++<3&&(Gi.classList.remove("nogl"),hp())});requestAnimationFrame(i=>{Oh=i,lp(i)});setTimeout(hp,30);window.kisanHome3d={still(i,t=24){Bh=!0,ro=1;for(let e=0;e<40;e++)ap(i,.05);ye&&Xh(i,t,.05)},play(){Bh=!1},info:()=>({q:ye?.q,dpr:ye?.dpr,tris:ye?.post.tris,T:_s}),quality:i=>Gh(i),go:Ee,sound:i=>qh.set(i),goTo:tp};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
