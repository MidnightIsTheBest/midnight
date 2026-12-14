(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,ee=1033,j=33776,te=33777,M=33778,N=33779,P=35840,ne=35841,re=35842,ie=35843,ae=36196,oe=37492,se=37496,ce=37488,F=37489,le=37490,ue=37491,I=37808,de=37809,fe=37810,pe=37811,me=37812,he=37813,ge=37814,_e=37815,ve=37816,ye=37817,be=37818,xe=37819,Se=37820,Ce=37821,we=36492,Te=36494,Ee=36495,De=36283,Oe=36284,ke=36285,Ae=36286,je=2300,L=2301,Me=2302,Ne=2303,Pe=2400,R=2401,Fe=2402,z=3200,Ie=`srgb`,B=`srgb-linear`,Le=`linear`,Re=`srgb`,ze=7680,Be=35044,Ve=2e3;function He(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ue(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function We(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Ge(){let e=We(`canvas`);return e.style.display=`block`,e}var Ke={};function qe(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Je(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function V(...e){e=Je(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function H(...e){e=Je(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function U(...e){let t=e.join(` `);t in Ke||(Ke[t]=!0,V(...e))}function Ye(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var W={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3},Xe=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Ze=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Qe=1234567,$e=Math.PI/180,et=180/Math.PI;function tt(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Ze[e&255]+Ze[e>>8&255]+Ze[e>>16&255]+Ze[e>>24&255]+`-`+Ze[t&255]+Ze[t>>8&255]+`-`+Ze[t>>16&15|64]+Ze[t>>24&255]+`-`+Ze[n&63|128]+Ze[n>>8&255]+`-`+Ze[n>>16&255]+Ze[n>>24&255]+Ze[r&255]+Ze[r>>8&255]+Ze[r>>16&255]+Ze[r>>24&255]).toLowerCase()}function G(e,t,n){return Math.max(t,Math.min(n,e))}function nt(e,t){return(e%t+t)%t}function rt(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function it(e,t,n){return e===t?0:(n-e)/(t-e)}function at(e,t,n){return(1-n)*e+n*t}function ot(e,t,n,r){return at(e,t,1-Math.exp(-n*r))}function st(e,t=1){return t-Math.abs(nt(e,t*2)-t)}function ct(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function lt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function ut(e,t){return e+Math.floor(Math.random()*(t-e+1))}function dt(e,t){return e+Math.random()*(t-e)}function ft(e){return e*(.5-Math.random())}function pt(e){e!==void 0&&(Qe=e);let t=Qe+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function mt(e){return e*$e}function ht(e){return e*et}function gt(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function _t(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function vt(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function yt(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:V(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function bt(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:case Uint8ClampedArray:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}function xt(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}var St={DEG2RAD:$e,RAD2DEG:et,generateUUID:tt,clamp:G,euclideanModulo:nt,mapLinear:rt,inverseLerp:it,lerp:at,damp:ot,pingpong:st,smoothstep:ct,smootherstep:lt,randInt:ut,randFloat:dt,randFloatSpread:ft,seededRandom:pt,degToRad:mt,radToDeg:ht,isPowerOfTwo:gt,ceilPowerOfTwo:_t,floorPowerOfTwo:vt,setQuaternionFromProperEuler:yt,normalize:xt,denormalize:bt},K=class e{static{e.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=G(this.x,e.x,t.x),this.y=G(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=G(this.x,e,t),this.y=G(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(G(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(G(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ct=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:V(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(G(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class e{static{e.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Tt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Tt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=G(this.x,e.x,t.x),this.y=G(this.y,e.y,t.y),this.z=G(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=G(this.x,e,t),this.y=G(this.y,e,t),this.z=G(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(G(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return wt.copy(this).projectOnVector(e),this.sub(wt)}reflect(e){return this.sub(wt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(G(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wt=new q,Tt=new Ct,J=class e{static{e.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return U(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Et.makeScale(e,t)),this}rotate(e){return U(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Et.makeRotation(-e)),this}translate(e,t){return U(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Et.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Et=new J,Dt=new J().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ot=new J().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function kt(){let e={enabled:!0,workingColorSpace:B,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n?e:(this.spaces[t].transfer===`srgb`&&(e.r=jt(e.r),e.g=jt(e.g),e.b=jt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Mt(e.r),e.g=Mt(e.g),e.b=Mt(e.b)),e)},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Le:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return U(`ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return U(`ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[B]:{primaries:t,whitePoint:r,transfer:Le,toXYZ:Dt,fromXYZ:Ot,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Ie},outputColorSpaceConfig:{drawingBufferColorSpace:Ie}},[Ie]:{primaries:t,whitePoint:r,transfer:Re,toXYZ:Dt,fromXYZ:Ot,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Ie}}}),e}var At=kt();function jt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Mt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Nt,Pt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Nt===void 0&&(Nt=We(`canvas`)),Nt.width=e.width,Nt.height=e.height;let t=Nt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Nt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=We(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=jt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(jt(t[e]/255)*255):t[e]=jt(t[e]);return{data:t,width:e.width,height:e.height}}return V(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Ft=0,It=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ft++}),this.uuid=tt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Lt(r[t].image)):e.push(Lt(r[t]))}else e=Lt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Lt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Pt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(V(`Texture: Unable to serialize Texture.`),{})}var Rt=0,zt=new q,Bt=class r extends Xe{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=w,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rt++}),this.uuid=tt(),this.name=``,this.source=new It(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new K(0,0),this.repeat=new K(1,1),this.center=new K(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new J,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(zt).x}get height(){return this.source.getSize(zt).y}get depth(){return this.source.getSize(zt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){V(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){V(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Bt.DEFAULT_IMAGE=null,Bt.DEFAULT_MAPPING=300,Bt.DEFAULT_ANISOTROPY=1;var Vt=class e{static{e.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=G(this.x,e.x,t.x),this.y=G(this.y,e.y,t.y),this.z=G(this.z,e.z,t.z),this.w=G(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=G(this.x,e,t),this.y=G(this.y,e,t),this.z=G(this.z,e,t),this.w=G(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(G(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ht=class extends Xe{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Vt(0,0,e,t),this.scissorTest=!1,this.viewport=new Vt(0,0,e,t),this.textures=[];let r=new Bt({width:e,height:t,depth:n.depth}),i=n.count;for(let e=0;e<i;e++)this.textures[e]=r.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new It(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Ut=class extends Ht{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Wt=class extends Bt{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Gt=class extends Bt{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Kt=class e{static{e.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/qt.setFromMatrixColumn(e,0).length(),i=1/qt.setFromMatrixColumn(e,1).length(),a=1/qt.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Yt,e,Xt)}lookAt(e,t,n){let r=this.elements;return $t.subVectors(e,t),$t.lengthSq()===0&&($t.z=1),$t.normalize(),Zt.crossVectors(n,$t),Zt.lengthSq()===0&&(Math.abs(n.z)===1?$t.x+=1e-4:$t.z+=1e-4,$t.normalize(),Zt.crossVectors(n,$t)),Zt.normalize(),Qt.crossVectors($t,Zt),r[0]=Zt.x,r[4]=Qt.x,r[8]=$t.x,r[1]=Zt.y,r[5]=Qt.y,r[9]=$t.y,r[2]=Zt.z,r[6]=Qt.z,r[10]=$t.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],j=r[14],te=r[3],M=r[7],N=r[11],P=r[15];return i[0]=a*x+o*T+s*k+c*te,i[4]=a*S+o*E+s*A+c*M,i[8]=a*C+o*D+s*ee+c*N,i[12]=a*w+o*O+s*j+c*P,i[1]=l*x+u*T+d*k+f*te,i[5]=l*S+u*E+d*A+f*M,i[9]=l*C+u*D+d*ee+f*N,i[13]=l*w+u*O+d*j+f*P,i[2]=p*x+m*T+h*k+g*te,i[6]=p*S+m*E+h*A+g*M,i[10]=p*C+m*D+h*ee+g*N,i[14]=p*w+m*O+h*j+g*P,i[3]=_*x+v*T+y*k+b*te,i[7]=_*S+v*E+y*A+b*M,i[11]=_*C+v*D+y*ee+b*N,i[15]=_*w+v*O+y*j+b*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=qt.set(r[0],r[1],r[2]).length(),o=qt.set(r[4],r[5],r[6]).length(),s=qt.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Jt.copy(this);let c=1/a,l=1/o,u=1/s;return Jt.elements[0]*=c,Jt.elements[1]*=c,Jt.elements[2]*=c,Jt.elements[4]*=l,Jt.elements[5]*=l,Jt.elements[6]*=l,Jt.elements[8]*=u,Jt.elements[9]*=u,Jt.elements[10]*=u,t.setFromRotationMatrix(Jt),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Ve,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Ve,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},qt=new q,Jt=new Kt,Yt=new q(0,0,0),Xt=new q(1,1,1),Zt=new q,Qt=new q,$t=new q,en=new Kt,tn=new Ct,nn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(G(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-G(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(G(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-G(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(G(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-G(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:V(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return en.makeRotationFromQuaternion(e),this.setFromRotationMatrix(en,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return tn.setFromEuler(this),this.setFromQuaternion(tn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};nn.DEFAULT_ORDER=`XYZ`;var rn=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&(1<<e|0))}},an=0,on=new q,sn=new Ct,cn=new Kt,ln=new q,un=new q,dn=new q,fn=new Ct,pn=new q(1,0,0),mn=new q(0,1,0),hn=new q(0,0,1),gn={type:`added`},_n={type:`removed`},vn={type:`childadded`,child:null},yn={type:`childremoved`,child:null},bn=class e extends Xe{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:an++}),this.uuid=tt(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new q,n=new nn,r=new Ct,i=new q(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Kt},normalMatrix:{value:new J}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new rn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return sn.setFromAxisAngle(e,t),this.quaternion.multiply(sn),this}rotateOnWorldAxis(e,t){return sn.setFromAxisAngle(e,t),this.quaternion.premultiply(sn),this}rotateX(e){return this.rotateOnAxis(pn,e)}rotateY(e){return this.rotateOnAxis(mn,e)}rotateZ(e){return this.rotateOnAxis(hn,e)}translateOnAxis(e,t){return on.copy(e).applyQuaternion(this.quaternion),this.position.add(on.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pn,e)}translateY(e){return this.translateOnAxis(mn,e)}translateZ(e){return this.translateOnAxis(hn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(cn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ln.copy(e):ln.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),un.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?cn.lookAt(un,ln,this.up):cn.lookAt(ln,un,this.up),this.quaternion.setFromRotationMatrix(cn),r&&(cn.extractRotation(r.matrixWorld),sn.setFromRotationMatrix(cn),this.quaternion.premultiply(sn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(H(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gn),vn.child=e,this.dispatchEvent(vn),vn.child=null):H(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_n),yn.child=e,this.dispatchEvent(yn),yn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),cn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),cn.multiply(e.parent.matrixWorld)),e.applyMatrix4(cn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gn),vn.child=e,this.dispatchEvent(vn),vn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(un,e,dn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(un,fn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};bn.DEFAULT_UP=new q(0,1,0),bn.DEFAULT_MATRIX_AUTO_UPDATE=!0,bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var xn=class extends bn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Sn={type:`move`},Cn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Sn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new xn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},wn={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Tn={h:0,s:0,l:0},En={h:0,s:0,l:0};function Dn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Y=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ie){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=At.workingColorSpace){return this.r=e,this.g=t,this.b=n,At.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=At.workingColorSpace){if(e=nt(e,1),t=G(t,0,1),n=G(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Dn(i,r,e+1/3),this.g=Dn(i,r,e),this.b=Dn(i,r,e-1/3)}return At.colorSpaceToWorking(this,r),this}setStyle(e,t=Ie){function n(t){t!==void 0&&parseFloat(t)<1&&V(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:V(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);V(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ie){let n=wn[e.toLowerCase()];return n===void 0?V(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=jt(e.r),this.g=jt(e.g),this.b=jt(e.b),this}copyLinearToSRGB(e){return this.r=Mt(e.r),this.g=Mt(e.g),this.b=Mt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ie){return At.workingToColorSpace(On.copy(this),e),Math.round(G(On.r*255,0,255))*65536+Math.round(G(On.g*255,0,255))*256+Math.round(G(On.b*255,0,255))}getHexString(e=Ie){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.workingToColorSpace(On.copy(this),t);let n=On.r,r=On.g,i=On.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=At.workingColorSpace){return At.workingToColorSpace(On.copy(this),t),e.r=On.r,e.g=On.g,e.b=On.b,e}getStyle(e=Ie){At.workingToColorSpace(On.copy(this),e);let t=On.r,n=On.g,r=On.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Tn),this.setHSL(Tn.h+e,Tn.s+t,Tn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Tn),e.getHSL(En);let n=at(Tn.h,En.h,t),r=at(Tn.s,En.s,t),i=at(Tn.l,En.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},On=new Y;Y.NAMES=wn;var kn=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new Y(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},An=class extends bn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new nn,this.environmentIntensity=1,this.environmentRotation=new nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},jn=new q,Mn=new q,Nn=new q,Pn=new q,Fn=new q,In=new q,Ln=new q,Rn=new q,zn=new q,Bn=new q,Vn=new Vt,Hn=new Vt,Un=new Vt,Wn=class e{constructor(e=new q,t=new q,n=new q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),jn.subVectors(e,t),r.cross(jn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){jn.subVectors(r,t),Mn.subVectors(n,t),Nn.subVectors(e,t);let a=jn.dot(jn),o=jn.dot(Mn),s=jn.dot(Nn),c=Mn.dot(Mn),l=Mn.dot(Nn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Pn)!==null&&Pn.x>=0&&Pn.y>=0&&Pn.x+Pn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Pn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Pn.x),s.addScaledVector(a,Pn.y),s.addScaledVector(o,Pn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Vn.setScalar(0),Hn.setScalar(0),Un.setScalar(0),Vn.fromBufferAttribute(e,t),Hn.fromBufferAttribute(e,n),Un.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Vn,i.x),a.addScaledVector(Hn,i.y),a.addScaledVector(Un,i.z),a}static isFrontFacing(e,t,n,r){return jn.subVectors(n,t),Mn.subVectors(e,t),jn.cross(Mn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return jn.subVectors(this.c,this.b),Mn.subVectors(this.a,this.b),jn.cross(Mn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Fn.subVectors(r,n),In.subVectors(i,n),Rn.subVectors(e,n);let s=Fn.dot(Rn),c=In.dot(Rn);if(s<=0&&c<=0)return t.copy(n);zn.subVectors(e,r);let l=Fn.dot(zn),u=In.dot(zn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(Fn,a);Bn.subVectors(e,i);let f=Fn.dot(Bn),p=In.dot(Bn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(In,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Ln.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Ln,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Fn,a).addScaledVector(In,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Gn=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,qn):qn.fromBufferAttribute(r,t),qn.applyMatrix4(e.matrixWorld),this.expandByPoint(qn);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Jn.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Jn.copy(e.boundingBox)),Jn.applyMatrix4(e.matrixWorld),this.union(Jn)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,qn),qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(tr),nr.subVectors(this.max,tr),Yn.subVectors(e.a,tr),Xn.subVectors(e.b,tr),Zn.subVectors(e.c,tr),Qn.subVectors(Xn,Yn),$n.subVectors(Zn,Xn),er.subVectors(Yn,Zn);let t=[0,-Qn.z,Qn.y,0,-$n.z,$n.y,0,-er.z,er.y,Qn.z,0,-Qn.x,$n.z,0,-$n.x,er.z,0,-er.x,-Qn.y,Qn.x,0,-$n.y,$n.x,0,-er.y,er.x,0];return!ar(t,Yn,Xn,Zn,nr)||(t=[1,0,0,0,1,0,0,0,1],!ar(t,Yn,Xn,Zn,nr))?!1:(rr.crossVectors(Qn,$n),t=[rr.x,rr.y,rr.z],ar(t,Yn,Xn,Zn,nr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Kn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Kn=[new q,new q,new q,new q,new q,new q,new q,new q],qn=new q,Jn=new Gn,Yn=new q,Xn=new q,Zn=new q,Qn=new q,$n=new q,er=new q,tr=new q,nr=new q,rr=new q,ir=new q;function ar(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ir.fromArray(e,a);let o=i.x*Math.abs(ir.x)+i.y*Math.abs(ir.y)+i.z*Math.abs(ir.z),s=t.dot(ir),c=n.dot(ir),l=r.dot(ir);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var or=new q,sr=new K,cr=0,lr=class extends Xe{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Be,this.updateRanges=[],this.gpuType=h,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)sr.fromBufferAttribute(this,t),sr.applyMatrix3(e),this.setXY(t,sr.x,sr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)or.fromBufferAttribute(this,t),or.applyMatrix3(e),this.setXYZ(t,or.x,or.y,or.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)or.fromBufferAttribute(this,t),or.applyMatrix4(e),this.setXYZ(t,or.x,or.y,or.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)or.fromBufferAttribute(this,t),or.applyNormalMatrix(e),this.setXYZ(t,or.x,or.y,or.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)or.fromBufferAttribute(this,t),or.transformDirection(e),this.setXYZ(t,or.x,or.y,or.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=bt(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=xt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=bt(t,this.array)),t}setX(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=bt(t,this.array)),t}setY(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=bt(t,this.array)),t}setZ(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=bt(t,this.array)),t}setW(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),r=xt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),r=xt(r,this.array),i=xt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}},ur=class extends lr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},dr=class extends lr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},fr=class extends lr{constructor(e,t,n){super(new Float32Array(e),t,n)}},pr=new Gn,mr=new q,hr=new q,gr=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?pr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;mr.subVectors(e,this.center);let t=mr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(mr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(mr.copy(e.center).add(hr)),this.expandByPoint(mr.copy(e.center).sub(hr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},_r=0,vr=new Kt,yr=new bn,br=new q,xr=new Gn,Sr=new Gn,Cr=new q,wr=class e extends Xe{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_r++}),this.uuid=tt(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(He(e)?dr:ur)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new J().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return vr.makeRotationFromQuaternion(e),this.applyMatrix4(vr),this}rotateX(e){return vr.makeRotationX(e),this.applyMatrix4(vr),this}rotateY(e){return vr.makeRotationY(e),this.applyMatrix4(vr),this}rotateZ(e){return vr.makeRotationZ(e),this.applyMatrix4(vr),this}translate(e,t,n){return vr.makeTranslation(e,t,n),this.applyMatrix4(vr),this}scale(e,t,n){return vr.makeScale(e,t,n),this.applyMatrix4(vr),this}lookAt(e){return yr.lookAt(e),yr.updateMatrix(),this.applyMatrix4(yr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(br).negate(),this.translate(br.x,br.y,br.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new fr(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&V(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){H(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];xr.setFromBufferAttribute(n),this.morphTargetsRelative?(Cr.addVectors(this.boundingBox.min,xr.min),this.boundingBox.expandByPoint(Cr),Cr.addVectors(this.boundingBox.max,xr.max),this.boundingBox.expandByPoint(Cr)):(this.boundingBox.expandByPoint(xr.min),this.boundingBox.expandByPoint(xr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&H(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){H(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new q,1/0);return}if(e){let n=this.boundingSphere.center;if(xr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Sr.setFromBufferAttribute(n),this.morphTargetsRelative?(Cr.addVectors(xr.min,Sr.min),xr.expandByPoint(Cr),Cr.addVectors(xr.max,Sr.max),xr.expandByPoint(Cr)):(xr.expandByPoint(Sr.min),xr.expandByPoint(Sr.max))}xr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Cr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Cr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Cr.fromBufferAttribute(a,t),o&&(br.fromBufferAttribute(e,t),Cr.add(br)),r=Math.max(r,n.distanceToSquared(Cr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&H(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){H(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new lr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new q,s[e]=new q;let c=new q,l=new q,u=new q,d=new K,f=new K,p=new K,m=new q,h=new q;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new q,y=new q,b=new q,x=new q;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new lr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new q,i=new q,a=new q,o=new q,s=new q,c=new q,l=new q,u=new q;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Cr.fromBufferAttribute(e,t),Cr.normalize(),e.setXYZ(t,Cr.x,Cr.y,Cr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new lr(a,r,i)}if(this.index===null)return V(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Tr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Be,this.updateRanges=[],this.version=0,this.uuid=tt()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=tt()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=tt()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}},Er=new q,Dr=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Er.fromBufferAttribute(this,t),Er.applyMatrix4(e),this.setXYZ(t,Er.x,Er.y,Er.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Er.fromBufferAttribute(this,t),Er.applyNormalMatrix(e),this.setXYZ(t,Er.x,Er.y,Er.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Er.fromBufferAttribute(this,t),Er.transformDirection(e),this.setXYZ(t,Er.x,Er.y,Er.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=bt(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=xt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=bt(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=bt(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=bt(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=bt(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),r=xt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),r=xt(r,this.array),i=xt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){qe(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new lr(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){qe(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Or=new q,kr=new q,Ar=new J,jr=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Or.subVectors(n,t).cross(kr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Or),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ar.getNormalMatrix(e),r=this.coplanarPoint(Or).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Mr=0,Nr=class extends Xe{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mr++}),this.uuid=tt(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Y(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ze,this.stencilZFail=ze,this.stencilZPass=ze,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){V(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){V(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Y().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new jr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new K().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new K().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Pr=class extends Nr{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new Y(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Fr,Ir=new q,Lr=new q,Rr=new q,zr=new K,Br=new K,Vr=new Kt,Hr=new q,Ur=new q,Wr=new q,Gr=new K,Kr=new K,qr=new K,Jr=class extends bn{constructor(e=new Pr){if(super(),this.isSprite=!0,this.type=`Sprite`,Fr===void 0){Fr=new wr;let e=new Tr(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);Fr.setIndex([0,1,2,0,2,3]),Fr.setAttribute(`position`,new Dr(e,3,0,!1)),Fr.setAttribute(`uv`,new Dr(e,2,3,!1))}this.geometry=Fr,this.material=e,this.center=new K(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&H(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),Lr.setFromMatrixScale(this.matrixWorld),Vr.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Rr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Lr.multiplyScalar(-Rr.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;Yr(Hr.set(-.5,-.5,0),Rr,a,Lr,r,i),Yr(Ur.set(.5,-.5,0),Rr,a,Lr,r,i),Yr(Wr.set(.5,.5,0),Rr,a,Lr,r,i),Gr.set(0,0),Kr.set(1,0),qr.set(1,1);let o=e.ray.intersectTriangle(Hr,Ur,Wr,!1,Ir);if(o===null&&(Yr(Ur.set(-.5,.5,0),Rr,a,Lr,r,i),Kr.set(0,1),o=e.ray.intersectTriangle(Hr,Wr,Ur,!1,Ir),o===null))return;let s=e.ray.origin.distanceTo(Ir);s<e.near||s>e.far||t.push({distance:s,point:Ir.clone(),uv:Wn.getInterpolation(Ir,Hr,Ur,Wr,Gr,Kr,qr,new K),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Yr(e,t,n,r,i,a){zr.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?Br.copy(zr):(Br.x=a*zr.x-i*zr.y,Br.y=i*zr.x+a*zr.y),e.copy(t),e.x+=Br.x,e.y+=Br.y,e.applyMatrix4(Vr)}var Xr=new q,Zr=new q,Qr=new q,$r=new q,ei=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Xr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xr.copy(this.origin).addScaledVector(this.direction,t),Xr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Zr.copy(e).add(t).multiplyScalar(.5),Qr.copy(t).sub(e).normalize(),$r.copy(this.origin).sub(Zr);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Qr),o=$r.dot(this.direction),s=-$r.dot(Qr),c=$r.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Zr).addScaledVector(Qr,d),f}intersectSphere(e,t){if(e.radius<0)return null;Xr.subVectors(e.center,this.origin);let n=Xr.dot(this.direction),r=Xr.dot(Xr)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Xr)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,j,te;if(y>=b&&y>=x?(w=s,D=u,A=p,te=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,j=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,j=_)):b>=x?(w=c,D=d,A=m,te=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,j=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,j=v)):(w=l,D=f,A=h,te=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,j=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,j=g)),w===0)return null;let M=S/w,N=C/w,P=1/w,ne=T-M*D,re=E-N*D,ie=O-M*A,ae=k-N*A,oe=ee-M*te,se=j-N*te,ce=oe*ae-se*ie,F=ne*se-re*oe,le=ie*re-ae*ne;if(r){if(ce<0||F<0||le<0)return null}else if((ce<0||F<0||le<0)&&(ce>0||F>0||le>0))return null;let ue=ce+F+le;if(ue===0)return null;let I=P*(ce*D+F*A+le*te);return(ue>0?I<0:I>0)?null:this.at(I/ue,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ti=class extends Nr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Y(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ni=new Kt,ri=new ei,ii=new gr,ai=new q,oi=new q,si=new q,ci=new q,li=new q,ui=new q,di=new q,fi=new q,X=class extends bn{constructor(e=new wr,t=new ti){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){ui.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(li.fromBufferAttribute(s,e),a?ui.addScaledVector(li,r):ui.addScaledVector(li.sub(t),r))}t.add(ui)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ii.copy(n.boundingSphere),ii.applyMatrix4(i),ri.copy(e.ray).recast(e.near),!(ii.containsPoint(ri.origin)===!1&&(ri.intersectSphere(ii,ai)===null||ri.origin.distanceToSquared(ai)>(e.far-e.near)**2))&&(ni.copy(i).invert(),ri.copy(e.ray).applyMatrix4(ni),(n.boundingBox===null||ri.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ri)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=mi(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=mi(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=mi(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=mi(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function pi(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;fi.copy(s),fi.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(fi);return l<n.near||l>n.far?null:{distance:l,point:fi.clone(),object:e}}function mi(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,oi),e.getVertexPosition(c,si),e.getVertexPosition(l,ci);let u=pi(e,t,n,r,oi,si,ci,di);if(u){let e=new q;Wn.getBarycoord(di,oi,si,ci,e),i&&(u.uv=Wn.getInterpolatedAttribute(i,s,c,l,e,new K)),a&&(u.uv1=Wn.getInterpolatedAttribute(a,s,c,l,e,new K)),o&&(u.normal=Wn.getInterpolatedAttribute(o,s,c,l,e,new q),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new q,materialIndex:0};Wn.getNormal(oi,si,ci,t.normal),u.face=t,u.barycoord=e}return u}var hi=class extends Bt{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},gi=class extends lr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},_i=new Kt,vi=new Kt,yi=[],bi=new Gn,xi=new Kt,Si=new X,Ci=new gr,wi=class extends X{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,xi)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Gn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_i),bi.copy(e.boundingBox).applyMatrix4(_i),this.boundingBox.union(bi)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new gr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_i),Ci.copy(e.boundingSphere).applyMatrix4(_i),this.boundingSphere.union(Ci)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Si.geometry=this.geometry,Si.material=this.material,Si.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ci.copy(this.boundingSphere),Ci.applyMatrix4(n),e.ray.intersectsSphere(Ci)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,_i),vi.multiplyMatrices(n,_i),Si.matrixWorld=vi,Si.raycast(e,yi);for(let e=0,n=yi.length;e<n;e++){let n=yi[e];n.instanceId=i,n.object=this,t.push(n)}yi.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new gi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new hi(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ti=new gr,Ei=new K(.5,.5),Di=new q,Oi=class{constructor(e=new jr,t=new jr,n=new jr,r=new jr,i=new jr,a=new jr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ve,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ti.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ti.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ti)}intersectsSprite(e){return Ti.center.set(0,0,0),Ti.radius=.7071067811865476+Ei.distanceTo(e.center),Ti.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ti)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Di.x=r.normal.x>0?e.max.x:e.min.x,Di.y=r.normal.y>0?e.max.y:e.min.y,Di.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Di)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ki=class extends Nr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new Y(16777215),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ai=new q,ji=new q,Mi=new Kt,Ni=new ei,Pi=new gr,Fi=new q,Ii=new q,Li=class extends bn{constructor(e=new wr,t=new ki){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Ai.fromBufferAttribute(t,e-1),ji.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Ai.distanceTo(ji);e.setAttribute(`lineDistance`,new fr(n,1))}else V(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pi.copy(n.boundingSphere),Pi.applyMatrix4(r),Pi.radius+=i,e.ray.intersectsSphere(Pi)===!1)return;Mi.copy(r).invert(),Ni.copy(e.ray).applyMatrix4(Mi);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=Ri(this,e,Ni,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=Ri(this,e,Ni,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=Ri(this,e,Ni,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=Ri(this,e,Ni,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Ri(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(Ai.fromBufferAttribute(s,i),ji.fromBufferAttribute(s,a),n.distanceSqToSegment(Ai,ji,Fi,Ii)>r)return;Fi.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Fi);if(!(c<t.near||c>t.far))return{distance:c,point:Ii.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var zi=new q,Bi=new q,Vi=class extends Li{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)zi.fromBufferAttribute(t,e),Bi.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+zi.distanceTo(Bi);e.setAttribute(`lineDistance`,new fr(n,1))}else V(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},Hi=class extends Bt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ui=class extends Bt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Wi=class extends Bt{constructor(e,t,n=m,i,a,o,s=r,c=r,l,u=T,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new It(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Gi=class extends Wi{constructor(e,t=m,n=301,i,a,o=r,s=r,c,l=T){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ki=class extends Bt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Z=class e extends wr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new fr(c,3)),this.setAttribute(`normal`,new fr(l,3)),this.setAttribute(`uv`,new fr(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new q;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},qi=class e extends wr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new fr(u,3)),this.setAttribute(`normal`,new fr(d,3)),this.setAttribute(`uv`,new fr(f,2));function _(){let a=new q,_=new q,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new K,m=new q,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ji=class e extends qi{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Yi=class e extends wr{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new fr(i,3)),this.setAttribute(`normal`,new fr(i.slice(),3)),this.setAttribute(`uv`,new fr(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new q,r=new q,i=new q;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new q;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new q;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new q,t=new q,n=new q,r=new q,o=new K,s=new K,c=new K;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Xi=class e extends Yi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Zi=class e extends wr{constructor(e=[new K(0,-.5),new K(.5,0),new K(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=G(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new q,d=new K,f=new q,p=new q,m=new q,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=g*1,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=g*1,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new fr(a,3)),this.setAttribute(`uv`,new fr(o,2)),this.setAttribute(`normal`,new fr(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},Qi=class e extends Yi{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},$i=class e extends wr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new fr(p,3)),this.setAttribute(`normal`,new fr(m,3)),this.setAttribute(`uv`,new fr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},ea=class e extends wr{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new q,p=new K;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new fr(s,3)),this.setAttribute(`normal`,new fr(c,3)),this.setAttribute(`uv`,new fr(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ta=class e extends wr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new q,d=new q,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new fr(p,3)),this.setAttribute(`normal`,new fr(m,3)),this.setAttribute(`uv`,new fr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},na=class e extends wr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new q,f=new q,p=new q;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new fr(c,3)),this.setAttribute(`normal`,new fr(l,3)),this.setAttribute(`uv`,new fr(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ra(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(aa(i))i.isRenderTargetTexture?(V(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(aa(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function ia(e){let t={};for(let n=0;n<e.length;n++){let r=ra(e[n]);for(let e in r)t[e]=r[e]}return t}function aa(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function oa(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function sa(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:At.workingColorSpace}var ca={clone:ra,merge:ia},la=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ua=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,da=class extends Nr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=la,this.fragmentShader=ua,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ra(e.uniforms),this.uniformsGroups=oa(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new Y().setHex(r.value);break;case`v2`:this.uniforms[n].value=new K().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new q().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Vt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new J().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Kt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},fa=class extends da{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},pa=class extends Nr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new Y(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Y(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ma=class extends Nr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new Y(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Y(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ha=class extends Nr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=z,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ga=class extends Nr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function _a(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function va(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var ya=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},ba=class extends ya{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pe,endingEnd:Pe}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case R:i=e,o=2*t-n;break;case Fe:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case R:a=e,s=2*n-t;break;case Fe:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},xa=class extends ya{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Sa=class extends ya{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ca=class extends ya{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Ea(n,t,g,y,r);i[p]=wa(x,o,_,b,m)}return i}};function wa(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Ta(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Ea(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=wa(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Ta(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Da=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=_a(t,this.TimeBufferType),this.values=_a(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:_a(e.times,Array),values:_a(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),va(e.settings)&&(n.settings={inTangents:_a(e.settings.inTangents,Array),outTangents:_a(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Sa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ba(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ca(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case je:t=this.InterpolantFactoryMethodDiscrete;break;case L:t=this.InterpolantFactoryMethodLinear;break;case Me:t=this.InterpolantFactoryMethodSmooth;break;case Ne:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return V(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return je;case this.InterpolantFactoryMethodLinear:return L;case this.InterpolantFactoryMethodSmooth:return Me;case this.InterpolantFactoryMethodBezier:return Ne}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;va(this.settings)&&(Oa(this.settings.inTangents,e),Oa(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(H(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(H(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){H(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){H(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Ue(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){H(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Me,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,va(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Oa(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Da.prototype.ValueTypeName=``,Da.prototype.TimeBufferType=Float32Array,Da.prototype.ValueBufferType=Float32Array,Da.prototype.DefaultInterpolation=L;var ka=class extends Da{constructor(e,t,n){super(e,t,n)}};ka.prototype.ValueTypeName=`bool`,ka.prototype.ValueBufferType=Array,ka.prototype.DefaultInterpolation=je,ka.prototype.InterpolantFactoryMethodLinear=void 0,ka.prototype.InterpolantFactoryMethodSmooth=void 0;var Aa=class extends Da{constructor(e,t,n,r){super(e,t,n,r)}};Aa.prototype.ValueTypeName=`color`;var ja=class extends Da{constructor(e,t,n,r){super(e,t,n,r)}};ja.prototype.ValueTypeName=`number`;var Ma=class extends ya{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Ct.slerpFlat(i,0,a,c-o,a,c,s);return i}},Na=class extends Da{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Ma(this.times,this.values,this.getValueSize(),e)}};Na.prototype.ValueTypeName=`quaternion`,Na.prototype.InterpolantFactoryMethodSmooth=void 0;var Pa=class extends Da{constructor(e,t,n){super(e,t,n)}};Pa.prototype.ValueTypeName=`string`,Pa.prototype.ValueBufferType=Array,Pa.prototype.DefaultInterpolation=je,Pa.prototype.InterpolantFactoryMethodLinear=void 0,Pa.prototype.InterpolantFactoryMethodSmooth=void 0;var Fa=class extends Da{constructor(e,t,n,r){super(e,t,n,r)}};Fa.prototype.ValueTypeName=`vector`;var Ia=class extends bn{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new Y(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},La=class extends Ia{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Y(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ra=new Kt,za=new q,Ba=new q,Va=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new K(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Oi,this._frameExtents=new K(1,1),this._viewportCount=1,this._viewports=[new Vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;za.setFromMatrixPosition(e.matrixWorld),t.position.copy(za),Ba.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ba),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Ra.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ra,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ra)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ha=new q,Ua=new Ct,Wa=new q,Ga=class extends bn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=Ve,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ha,Ua,Wa),Wa.x===1&&Wa.y===1&&Wa.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ha,Ua,Wa.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ha,Ua,Wa),Wa.x===1&&Wa.y===1&&Wa.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ha,Ua,Wa.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ka=new q,qa=new K,Ja=new K,Ya=class extends Ga{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=et*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan($e*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return et*2*Math.atan(Math.tan($e*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ka.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ka.x,Ka.y).multiplyScalar(-e/Ka.z),Ka.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ka.x,Ka.y).multiplyScalar(-e/Ka.z)}getViewSize(e,t){return this.getViewBounds(e,qa,Ja),t.subVectors(Ja,qa)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan($e*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Xa=class extends Va{constructor(){super(new Ya(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=et*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Za=class extends Ia{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.target=new bn,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new Xa}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Qa=class extends Va{constructor(){super(new Ya(90,1,.5,500)),this.isPointLightShadow=!0}},$a=class extends Ia{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Qa}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},eo=class extends Ga{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},to=class extends Va{constructor(){super(new eo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},no=class extends Ia{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.target=new bn,this.shadow=new to}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ro=-90,io=1,ao=class extends bn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ya(ro,io,e,t);r.layers=this.layers,this.add(r);let i=new Ya(ro,io,e,t);i.layers=this.layers,this.add(i);let a=new Ya(ro,io,e,t);a.layers=this.layers,this.add(a);let o=new Ya(ro,io,e,t);o.layers=this.layers,this.add(o);let s=new Ya(ro,io,e,t);s.layers=this.layers,this.add(s);let c=new Ya(ro,io,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},oo=class extends Ya{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},so=`\\[\\]\\.:\\/`,co=RegExp(`[\\[\\]\\.:\\/]`,`g`),lo=`[^\\[\\]\\.:\\/]`,uo=`[^`+so.replace(`\\.`,``)+`]`,fo=`((?:WC+[\\/:])*)`.replace(`WC`,lo),po=`(WCOD+)?`.replace(`WCOD`,uo),mo=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,lo),ho=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,lo),go=RegExp(`^`+fo+po+mo+ho+`$`),_o=[`material`,`materials`,`bones`,`map`],vo=class{constructor(e,t,n){let r=n||yo.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yo=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(co,``)}static parseTrackName(e){let t=go.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);_o.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){V(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){H(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){H(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){H(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){H(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){H(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;H(`PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yo.Composite=vo,yo.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},yo.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},yo.prototype.GetterByBindingType=[yo.prototype._getValue_direct,yo.prototype._getValue_array,yo.prototype._getValue_arrayElement,yo.prototype._getValue_toArray],yo.prototype.SetterByBindingTypeAndVersioning=[[yo.prototype._setValue_direct,yo.prototype._setValue_direct_setNeedsUpdate,yo.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yo.prototype._setValue_array,yo.prototype._setValue_array_setNeedsUpdate,yo.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yo.prototype._setValue_arrayElement,yo.prototype._setValue_arrayElement_setNeedsUpdate,yo.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yo.prototype._setValue_fromArray,yo.prototype._setValue_fromArray_setNeedsUpdate,yo.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bo=new Kt,xo=class{constructor(e,t,n=0,r=1/0){this.ray=new ei(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new rn,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):H(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return bo.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bo),this}intersectObject(e,t=!0,n=[]){return Co(e,this,n,t),n.sort(So),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)Co(e[r],this,n,t);return n.sort(So),n}};function So(e,t){return e.distance-t.distance}function Co(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)Co(r[e],t,n,!0)}}(class e{static{e.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function wo(e,t,n,r){let i=To(r);switch(n){case S:return e*t;case D:return e*t/i.components*i.byteLength;case O:return e*t/i.components*i.byteLength;case k:return e*t*2/i.components*i.byteLength;case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:return e*t*4/i.components*i.byteLength;case ee:return e*t*4/i.components*i.byteLength;case j:case te:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case M:case N:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ne:case ie:return Math.max(e,16)*Math.max(t,8)/4;case P:case re:return Math.max(e,8)*Math.max(t,8)/2;case ae:case oe:case ce:case F:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case se:case le:case ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case I:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case de:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case fe:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case pe:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case me:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case he:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ve:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Se:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ce:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case we:case Te:case Ee:return Math.ceil(e/4)*Math.ceil(t/4)*16;case De:case Oe:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ke:case Ae:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function To(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`186`}})),typeof window<`u`&&(window.__THREE__?V(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`186`);function Eo(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Do(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Oo={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
		float roughness = material.clearcoatRoughness;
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
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#include <cube_uv_reflection_fragment>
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},Q={common:{diffuse:{value:new Y(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new J},alphaMap:{value:null},alphaMapTransform:{value:new J},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new J}},envmap:{envMap:{value:null},envMapRotation:{value:new J},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new J}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new J}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new J},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new J},normalScale:{value:new K(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new J},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new J}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new J}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new J}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Y(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new q},probesMax:{value:new q},probesResolution:{value:new q}},points:{diffuse:{value:new Y(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new J},alphaTest:{value:0},uvTransform:{value:new J}},sprite:{diffuse:{value:new Y(16777215)},opacity:{value:1},center:{value:new K(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new J},alphaMap:{value:null},alphaMapTransform:{value:new J},alphaTest:{value:0}}},ko={basic:{uniforms:ia([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.fog]),vertexShader:Oo.meshbasic_vert,fragmentShader:Oo.meshbasic_frag},lambert:{uniforms:ia([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new Y(0)},envMapIntensity:{value:1}}]),vertexShader:Oo.meshlambert_vert,fragmentShader:Oo.meshlambert_frag},phong:{uniforms:ia([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new Y(0)},specular:{value:new Y(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Oo.meshphong_vert,fragmentShader:Oo.meshphong_frag},standard:{uniforms:ia([Q.common,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.roughnessmap,Q.metalnessmap,Q.fog,Q.lights,{emissive:{value:new Y(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Oo.meshphysical_vert,fragmentShader:Oo.meshphysical_frag},toon:{uniforms:ia([Q.common,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.gradientmap,Q.fog,Q.lights,{emissive:{value:new Y(0)}}]),vertexShader:Oo.meshtoon_vert,fragmentShader:Oo.meshtoon_frag},matcap:{uniforms:ia([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,{matcap:{value:null}}]),vertexShader:Oo.meshmatcap_vert,fragmentShader:Oo.meshmatcap_frag},points:{uniforms:ia([Q.points,Q.fog]),vertexShader:Oo.points_vert,fragmentShader:Oo.points_frag},dashed:{uniforms:ia([Q.common,Q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Oo.linedashed_vert,fragmentShader:Oo.linedashed_frag},depth:{uniforms:ia([Q.common,Q.displacementmap]),vertexShader:Oo.depth_vert,fragmentShader:Oo.depth_frag},normal:{uniforms:ia([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,{opacity:{value:1}}]),vertexShader:Oo.meshnormal_vert,fragmentShader:Oo.meshnormal_frag},sprite:{uniforms:ia([Q.sprite,Q.fog]),vertexShader:Oo.sprite_vert,fragmentShader:Oo.sprite_frag},background:{uniforms:{uvTransform:{value:new J},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Oo.background_vert,fragmentShader:Oo.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new J}},vertexShader:Oo.backgroundCube_vert,fragmentShader:Oo.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Oo.cube_vert,fragmentShader:Oo.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Oo.equirect_vert,fragmentShader:Oo.equirect_frag},distance:{uniforms:ia([Q.common,Q.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Oo.distance_vert,fragmentShader:Oo.distance_frag},shadow:{uniforms:ia([Q.lights,Q.fog,{color:{value:new Y(0)},opacity:{value:1}}]),vertexShader:Oo.shadow_vert,fragmentShader:Oo.shadow_frag}};ko.physical={uniforms:ia([ko.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new J},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new J},clearcoatNormalScale:{value:new K(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new J},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new J},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new J},sheen:{value:0},sheenColor:{value:new Y(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new J},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new J},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new J},transmissionSamplerSize:{value:new K},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new J},attenuationDistance:{value:0},attenuationColor:{value:new Y(0)},specularColor:{value:new Y(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new J},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new J},anisotropyVector:{value:new K},anisotropyMap:{value:null},anisotropyMapTransform:{value:new J}}]),vertexShader:Oo.meshphysical_vert,fragmentShader:Oo.meshphysical_frag};var Ao={r:0,b:0,g:0},jo=new Kt,Mo=new J;Mo.set(-1,0,0,0,1,0,0,0,1);function No(e,t,n,r,i,a){let o=new Y(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&(i.isCubeTexture||i.mapping===306)?(l===void 0&&(l=new X(new Z(1,1,1),new da({name:`BackgroundCubeMaterial`,uniforms:ra(ko.backgroundCube.uniforms),vertexShader:ko.backgroundCube.vertexShader,fragmentShader:ko.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(jo.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isCubeTexture&&i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Mo),l.material.toneMapped=At.getTransfer(i.colorSpace)!==Re,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new X(new $i(2,2),new da({name:`BackgroundMaterial`,uniforms:ra(ko.background.uniforms),vertexShader:ko.background.vertexShader,fragmentShader:ko.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=At.getTransfer(i.colorSpace)!==Re,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Ao,sa(e)),n.buffers.color.setClear(Ao.r,Ao.g,Ao.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Po(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Fo(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function Io(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(V(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`);n.reversedDepthBuffer===!0&&f===!1&&V(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Lo(e){let t=this,n=null,r=0,i=!1,a=!1,o=new jr,s=new J,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Ro=4,zo=6,Bo=20,Vo=256,Ho=new eo,Uo=new Y,Wo=null,Go=0,Ko=0,qo=!1,Jo=new q,Yo=new q,Xo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Jo}=i;Wo=this._renderer.getRenderTarget(),Go=this._renderer.getActiveCubeFace(),Ko=this._renderer.getActiveMipmapLevel(),qo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rs(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ns(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Wo,Go,Ko),this._renderer.xr.enabled=qo,e.scissorTest=!1,$o(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Wo=this._renderer.getRenderTarget(),Go=this._renderer.getActiveCubeFace(),Ko=this._renderer.getActiveMipmapLevel(),qo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:o,minFilter:o,generateMipmaps:!1,type:g,format:w,colorSpace:B,depthBuffer:!1},r=Qo(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Qo(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Zo(r)),this._blurMaterial=ts(r,e,t),this._ggxMaterial=es(r,e,t)}return r}_compileMaterial(e){let t=new X(new wr,e);this._renderer.compile(t,Ho)}_sceneToCubeUV(e,t,n,r,i){let a=new Ya(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(Uo),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new X(new Z,new ti({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,f=d.material,p=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,p=!0):(f.color.copy(Uo),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;$o(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(d,a),c.render(e,a)}c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=rs()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ns());let i=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=i;let o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;$o(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,Ho)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let t=1;t<r;t++)this._applyGGXFilter(e,t-1,t);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,i=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let s=a.uniforms,c=n/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-l*l)*(c*1.25),{_lodMax:d}=this,f=this._sizeLods[n],p=3*f*(n>d-Ro?n-d+Ro:0),m=4*(this._cubeSize-f);s.envMap.value=e.texture,s.roughness.value=u,s.mipInt.value=d-t,$o(i,p,m,3*f,2*f),r.setRenderTarget(i),r.render(o,Ho),s.envMap.value=i.texture,s.roughness.value=0,s.mipInt.value=d-n,$o(e,p,m,3*f,2*f),r.setRenderTarget(e),r.render(o,Ho)}_blur(e,t,n,r){let i=this._pingPongRenderTarget,a=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(e,i,t,n,a),this._blurPass(i,e,n,n,a)}_blurPass(e,t,n,r,i){let a=this._renderer,o=this._blurMaterial,s=this._lodMeshes[r];s.material=o;let c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=i,c.mipInt.value=this._lodMax-n;let l=this._sizeLods[r];$o(t,3*l*(r>this._lodMax-Ro?r-this._lodMax+Ro:0),4*(this._cubeSize-l),3*l,2*l),a.setRenderTarget(t),a.render(s,Ho)}};function Zo(e){let t=[],n=[],r=e,i=e-Ro+1+zo;for(let e=0;e<i;e++){let e=2**r;t.push(e);let i=1/(e-2),a=-i,o=1+i,s=[a,a,o,a,o,o,a,a,o,o,a,o],c=new Float32Array(108),l=new Float32Array(108);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];c.set(r,18*e);for(let t=0;t<6;t++){let n=s[t*2]*2-1,r=s[t*2+1]*2-1;e===0?Yo.set(1,r,n):e===1?Yo.set(-n,1,-r):e===2?Yo.set(-n,r,1):e===3?Yo.set(-1,r,-n):e===4?Yo.set(-n,-1,r):Yo.set(n,r,-1),Yo.toArray(l,(e*6+t)*3)}}let u=new wr;u.setAttribute(`position`,new lr(c,3)),u.setAttribute(`outputDirection`,new lr(l,3)),n.push(new X(u,null)),r>Ro&&r--}return{lodMeshes:n,sizeLods:t}}function Qo(e,t,n){let r=new Ut(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function $o(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function es(e,t,n){return new da({name:`PMREMGGXConvolution`,defines:{GGX_SAMPLES:Vo,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:is(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function ts(e,t,n){return new da({name:`SphericalGaussianBlur`,defines:{SAMPLES:Bo,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:is(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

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

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function ns(){return new da({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:is(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function rs(){return new da({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:is(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function is(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var as=class extends Ut{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Hi(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Z(5,5,5),i=new da({name:`CubemapFromEquirect`,uniforms:ra(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new X(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new ao(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}};function os(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new as(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Xo(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Xo(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function ss(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&U(`WebGLRenderer: `+e+` extension not supported.`),t}}}function cs(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e,t){return i[t.id]===!0?t:(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++,t)}function c(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function l(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(i===void 0)return;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else{let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}let s=new(i.count>=65535?dr:ur)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}function u(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)}return{get:s,update:c,getWireframeAttribute:u}}function ls(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function us(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:H(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function ds(e,t,n){let r=new WeakMap,i=new Vt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new Wt(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new K(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function fs(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var ps={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function ms(e,t,n,r,i,a){let o=new Ut(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=new wr;l.setAttribute(`position`,new fr([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute(`uv`,new fr([0,2,0,0,2,0],2));let u=new fa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new X(l,u),f=new eo(-1,1,1,-1,0,1),p=null,m=null,h=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new Ut(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new Ut(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));for(let e=0;e<y.length;e++){let r=y[e];r.setSize&&r.setSize(t,n)}},this.begin=function(e,t){if(h||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,h=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(p!==e.outputColorSpace||m!==e.toneMapping){p=e.outputColorSpace,m=e.toneMapping,u.defines={},At.getTransfer(p)===`srgb`&&(u.defines.SRGB_TRANSFER=``);let t=ps[m];t&&(u.defines[t]=``),u.needsUpdate=!0}u.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(d,f),v=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l.dispose(),u.dispose()}}var hs=new Bt,gs=new Wi(1,1),_s=new Wt,vs=new Gt,ys=new Hi,bs=[],xs=[],Ss=new Float32Array(16),Cs=new Float32Array(9),ws=new Float32Array(4);function Ts(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=bs[i];if(a===void 0&&(a=new Float32Array(i),bs[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Es(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Ds(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Os(e,t){let n=xs[t];n===void 0&&(n=new Int32Array(t),xs[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function ks(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function As(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Es(n,t))return;e.uniform2fv(this.addr,t),Ds(n,t)}}function js(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Es(n,t))return;e.uniform3fv(this.addr,t),Ds(n,t)}}function Ms(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Es(n,t))return;e.uniform4fv(this.addr,t),Ds(n,t)}}function Ns(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Es(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ds(n,t)}else{if(Es(n,r))return;ws.set(r),e.uniformMatrix2fv(this.addr,!1,ws),Ds(n,r)}}function Ps(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Es(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ds(n,t)}else{if(Es(n,r))return;Cs.set(r),e.uniformMatrix3fv(this.addr,!1,Cs),Ds(n,r)}}function Fs(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Es(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ds(n,t)}else{if(Es(n,r))return;Ss.set(r),e.uniformMatrix4fv(this.addr,!1,Ss),Ds(n,r)}}function Is(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Ls(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Es(n,t))return;e.uniform2iv(this.addr,t),Ds(n,t)}}function Rs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Es(n,t))return;e.uniform3iv(this.addr,t),Ds(n,t)}}function zs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Es(n,t))return;e.uniform4iv(this.addr,t),Ds(n,t)}}function Bs(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Vs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Es(n,t))return;e.uniform2uiv(this.addr,t),Ds(n,t)}}function Hs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Es(n,t))return;e.uniform3uiv(this.addr,t),Ds(n,t)}}function Us(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Es(n,t))return;e.uniform4uiv(this.addr,t),Ds(n,t)}}function Ws(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;this.type===e.SAMPLER_2D_SHADOW?(gs.compareFunction=n.isReversedDepthBuffer()?518:515,a=gs):a=hs,n.setTexture2D(t||a,i)}function Gs(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||vs,i)}function Ks(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||ys,i)}function qs(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||_s,i)}function Js(e){switch(e){case 5126:return ks;case 35664:return As;case 35665:return js;case 35666:return Ms;case 35674:return Ns;case 35675:return Ps;case 35676:return Fs;case 5124:case 35670:return Is;case 35667:case 35671:return Ls;case 35668:case 35672:return Rs;case 35669:case 35673:return zs;case 5125:return Bs;case 36294:return Vs;case 36295:return Hs;case 36296:return Us;case 35678:case 36198:case 36298:case 36306:case 35682:return Ws;case 35679:case 36299:case 36307:return Gs;case 35680:case 36300:case 36308:case 36293:return Ks;case 36289:case 36303:case 36311:case 36292:return qs}}function Ys(e,t){e.uniform1fv(this.addr,t)}function Xs(e,t){let n=Ts(t,this.size,2);e.uniform2fv(this.addr,n)}function Zs(e,t){let n=Ts(t,this.size,3);e.uniform3fv(this.addr,n)}function Qs(e,t){let n=Ts(t,this.size,4);e.uniform4fv(this.addr,n)}function $s(e,t){let n=Ts(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function ec(e,t){let n=Ts(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function tc(e,t){let n=Ts(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function nc(e,t){e.uniform1iv(this.addr,t)}function rc(e,t){e.uniform2iv(this.addr,t)}function ic(e,t){e.uniform3iv(this.addr,t)}function ac(e,t){e.uniform4iv(this.addr,t)}function oc(e,t){e.uniform1uiv(this.addr,t)}function sc(e,t){e.uniform2uiv(this.addr,t)}function cc(e,t){e.uniform3uiv(this.addr,t)}function lc(e,t){e.uniform4uiv(this.addr,t)}function uc(e,t,n){let r=this.cache,i=t.length,a=Os(n,i);Es(r,a)||(e.uniform1iv(this.addr,a),Ds(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?gs:hs;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function dc(e,t,n){let r=this.cache,i=t.length,a=Os(n,i);Es(r,a)||(e.uniform1iv(this.addr,a),Ds(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||vs,a[e])}function fc(e,t,n){let r=this.cache,i=t.length,a=Os(n,i);Es(r,a)||(e.uniform1iv(this.addr,a),Ds(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||ys,a[e])}function pc(e,t,n){let r=this.cache,i=t.length,a=Os(n,i);Es(r,a)||(e.uniform1iv(this.addr,a),Ds(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||_s,a[e])}function mc(e){switch(e){case 5126:return Ys;case 35664:return Xs;case 35665:return Zs;case 35666:return Qs;case 35674:return $s;case 35675:return ec;case 35676:return tc;case 5124:case 35670:return nc;case 35667:case 35671:return rc;case 35668:case 35672:return ic;case 35669:case 35673:return ac;case 5125:return oc;case 36294:return sc;case 36295:return cc;case 36296:return lc;case 35678:case 36198:case 36298:case 36306:case 35682:return uc;case 35679:case 36299:case 36307:return dc;case 35680:case 36300:case 36308:case 36293:return fc;case 36289:case 36303:case 36311:case 36292:return pc}}var hc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Js(t.type)}},gc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=mc(t.type)}},_c=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},vc=/(\w+)(\])?(\[|\.)?/g;function yc(e,t){e.seq.push(t),e.map[t.id]=t}function bc(e,t,n){let r=e.name,i=r.length;for(vc.lastIndex=0;;){let a=vc.exec(r),o=vc.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){yc(n,l===void 0?new hc(s,e,t):new gc(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new _c(s),yc(n,e)),n=e}}}var xc=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);bc(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Sc(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Cc=37297,wc=0;function Tc(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Ec=new J;function Dc(e){At._getMatrix(Ec,At.workingColorSpace,e);let t=`mat3( ${Ec.elements.map(e=>e.toFixed(4))} )`;switch(At.getTransfer(e)){case Le:return[t,`LinearTransferOETF`];case Re:return[t,`sRGBTransferOETF`];default:return V(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Oc(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Tc(e.getShaderSource(t),r)}return i}function kc(e,t){let n=Dc(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}var Ac={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function jc(e,t){let n=Ac[t];return n===void 0?(V(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Mc=new q;function Nc(){return At.getLuminanceCoefficients(Mc),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Mc.x.toFixed(4)}, ${Mc.y.toFixed(4)}, ${Mc.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Pc(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Lc).join(`
`)}function Fc(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Ic(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Lc(e){return e!==``}function Rc(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function zc(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Bc=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vc(e){return e.replace(Bc,Uc)}var Hc=new Map;function Uc(e,t){let n=Oo[t];if(n===void 0){let e=Hc.get(t);if(e!==void 0)n=Oo[e],V(`WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`)}return Vc(n)}var Wc=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gc(e){return e.replace(Wc,Kc)}function Kc(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function qc(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Jc={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Yc(e){return Jc[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Xc={301:`ENVMAP_TYPE_CUBE`,302:`ENVMAP_TYPE_CUBE`,306:`ENVMAP_TYPE_CUBE_UV`};function Zc(e){return e.envMap===!1?`ENVMAP_TYPE_CUBE`:Xc[e.envMapMode]||`ENVMAP_TYPE_CUBE`}var Qc={302:`ENVMAP_MODE_REFRACTION`};function $c(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Qc[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var el={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function tl(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:el[e.combine]||`ENVMAP_BLENDING_NONE`}function nl(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function rl(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Yc(n),l=Zc(n),u=$c(n),d=tl(n),f=nl(n),p=Pc(n),m=Fc(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(Lc).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(Lc).join(`
`),_.length>0&&(_+=`
`)):(g=[qc(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Lc).join(`
`),_=[qc(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.numLightProbeGrids>0?`#define USE_LIGHT_PROBES_GRID`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Oo.tonemapping_pars_fragment,n.toneMapping===0?``:jc(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Oo.colorspace_pars_fragment,kc(`linearToOutputTexel`,n.outputColorSpace),Nc(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Lc).join(`
`)),o=Vc(o),o=Rc(o,n),o=zc(o,n),s=Vc(s),s=Rc(s,n),s=zc(s,n),o=Gc(o),s=Gc(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=Sc(i,i.VERTEX_SHADER,y),S=Sc(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=Oc(i,x,`vertex`),n=Oc(i,S,`fragment`);H(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):V(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new xc(i,h),T=Ic(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,Cc)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=wc++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var il=0,al=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ol(e),t.set(e,n)),n}},ol=class{constructor(e){this.id=il++,this.code=e,this.usedTimes=0}};function sl(e){return e===1030||e===37490||e===36285}function cl(e,t,n,r,i,a){let o=new rn,s=new al,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f=r.precision,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return c.add(e),e===0?`uv`:`uv${e}`}function h(i,o,l,u,h,g){let _=u.fog,v=h.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=x&&x.mapping===306?x.image.height:null,C=p[i.type];i.precision!==null&&(f=r.getMaxPrecision(i.precision),f!==i.precision&&V(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,f,`instead.`));let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0;v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3);let D,O,k,A;if(C){let e=ko[C];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let ee=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),te=h.isInstancedMesh===!0,M=h.isBatchedMesh===!0,N=!!i.map,P=!!i.matcap,ne=!!x,re=!!i.aoMap,ie=!!i.lightMap,ae=!!i.bumpMap&&i.wireframe===!1,oe=!!i.normalMap,se=!!i.displacementMap,ce=!!i.emissiveMap,F=!!i.metalnessMap,le=!!i.roughnessMap,ue=i.anisotropy>0,I=i.clearcoat>0,de=i.dispersion>0,fe=i.retroreflectivity>0,pe=i.iridescence>0,me=i.sheen>0,he=i.transmission>0,ge=ue&&!!i.anisotropyMap,_e=I&&!!i.clearcoatMap,ve=I&&!!i.clearcoatNormalMap,ye=I&&!!i.clearcoatRoughnessMap,be=pe&&!!i.iridescenceMap,xe=pe&&!!i.iridescenceThicknessMap,Se=me&&!!i.sheenColorMap,Ce=me&&!!i.sheenRoughnessMap,we=!!i.specularMap,Te=!!i.specularColorMap,Ee=!!i.specularIntensityMap,De=he&&!!i.transmissionMap,Oe=he&&!!i.thicknessMap,ke=!!i.gradientMap,Ae=!!i.alphaMap,je=i.alphaTest>0,L=!!i.alphaHash,Me=!!i.extensions,Ne=0;i.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Ne=e.toneMapping);let Pe={shaderID:C,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:f,batching:M,batchingColor:M&&h._colorsTexture!==null,instancing:te,instancingColor:te&&h.instanceColor!==null,instancingMorph:te&&h.morphTexture!==null,outputColorSpace:ee===null?e.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:At.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:N,matcap:P,envMap:ne,envMapMode:ne&&x.mapping,envMapCubeUVHeight:S,aoMap:re,lightMap:ie,bumpMap:ae,normalMap:oe,displacementMap:se,emissiveMap:ce,normalMapObjectSpace:oe&&i.normalMapType===1,normalMapTangentSpace:oe&&i.normalMapType===0,packedNormalMap:oe&&i.normalMapType===0&&sl(i.normalMap.format),metalnessMap:F,roughnessMap:le,anisotropy:ue,anisotropyMap:ge,clearcoat:I,clearcoatMap:_e,clearcoatNormalMap:ve,clearcoatRoughnessMap:ye,dispersion:de,retroreflection:fe,iridescence:pe,iridescenceMap:be,iridescenceThicknessMap:xe,sheen:me,sheenColorMap:Se,sheenRoughnessMap:Ce,specularMap:we,specularColorMap:Te,specularIntensityMap:Ee,transmission:he,transmissionMap:De,thicknessMap:Oe,gradientMap:ke,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Ae,alphaTest:je,alphaHash:L,combine:i.combine,mapUv:N&&m(i.map.channel),aoMapUv:re&&m(i.aoMap.channel),lightMapUv:ie&&m(i.lightMap.channel),bumpMapUv:ae&&m(i.bumpMap.channel),normalMapUv:oe&&m(i.normalMap.channel),displacementMapUv:se&&m(i.displacementMap.channel),emissiveMapUv:ce&&m(i.emissiveMap.channel),metalnessMapUv:F&&m(i.metalnessMap.channel),roughnessMapUv:le&&m(i.roughnessMap.channel),anisotropyMapUv:ge&&m(i.anisotropyMap.channel),clearcoatMapUv:_e&&m(i.clearcoatMap.channel),clearcoatNormalMapUv:ve&&m(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&m(i.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&m(i.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&m(i.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&m(i.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&m(i.sheenRoughnessMap.channel),specularMapUv:we&&m(i.specularMap.channel),specularColorMapUv:Te&&m(i.specularColorMap.channel),specularIntensityMapUv:Ee&&m(i.specularIntensityMap.channel),transmissionMapUv:De&&m(i.transmissionMap.channel),thicknessMapUv:Oe&&m(i.thicknessMap.channel),alphaMapUv:Ae&&m(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(oe||ue),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!v.attributes.uv&&(N||Ae),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&oe===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:h.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:g.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ne,decodeVideoTexture:N&&i.map.isVideoTexture===!0&&At.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&At.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Me&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Me&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Pe.vertexUv1s=c.has(1),Pe.vertexUv2s=c.has(2),Pe.vertexUv3s=c.has(3),c.clear(),Pe}function g(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(_(n,t),v(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function _(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function v(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function y(e){let t=p[e.type],n;if(t){let e=ko[t];n=ca.clone(e.uniforms)}else n=e.uniforms;return n}function b(t,n){let r=u.get(n);return r===void 0?(r=new rl(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function x(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function S(e){s.remove(e)}function C(){s.dispose()}return{getParameters:h,getProgramCacheKey:g,getUniforms:y,acquireProgram:b,releaseProgram:x,releaseShaderCache:S,programs:l,dispose:C}}function ll(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function ul(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function dl(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function fl(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||ul),r.length>1&&r.sort(t||dl),i.length>1&&i.sort(t||dl)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function pl(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new fl,e.set(t,[i])):n>=r.length?(i=new fl,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function ml(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new q,color:new Y};break;case`SpotLight`:n={position:new q,direction:new q,color:new Y,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new q,color:new Y,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new q,skyColor:new Y,groundColor:new Y};break;case`RectAreaLight`:n={color:new Y,position:new q,halfWidth:new q,halfHeight:new q}}return e[t.id]=n,n}}}function hl(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var gl=0;function _l(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function vl(e){let t=new ml,n=hl(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new q);let i=new q,a=new Kt,o=new Kt;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(_l);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Q.LTC_FLOAT_1,r.rectAreaLTC2=Q.LTC_FLOAT_2):(r.rectAreaLTC1=Q.LTC_HALF_1,r.rectAreaLTC2=Q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=gl++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function yl(e){let t=new vl(e),n=[],r=[],i=[];function a(e){d.camera=e,n.length=0,r.length=0,i.length=0}function o(e){n.push(e)}function s(e){r.push(e)}function c(e){i.push(e)}function l(){t.setup(n)}function u(e){t.setupView(n,e)}let d={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:s,pushLightProbeGrid:c}}function bl(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new yl(e),t.set(n,[a])):r>=i.length?(a=new yl(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var xl=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sl=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Cl=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],wl=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],Tl=new Kt,El=new q,Dl=new q;function Ol(e,t,n){let i=new Oi,a=new K,s=new K,c=new Vt,l=new ha,u=new ga,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},_=new da({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new K},radius:{value:4}},vertexShader:xl,fragmentShader:Sl}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new wr;y.setAttribute(`position`,new lr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new X(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(V(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){V(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),s.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/y.x),a.x=s.x*y.x,p.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/y.y),a.y=s.y*y.y,p.mapSize.y=s.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){V(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new Ut(a.x,a.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new Wi(a.x,a.y,h),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=T,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r}else d.isPointLight?(p.map=new as(a.x),p.map.depthTexture=new Gi(a.x,m)):(p.map=new Ut(a.x,a.y),p.map.depthTexture=new Wi(a.x,a.y,m)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=T,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);for(let t=0;t<x;t++){let r=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),El.setFromMatrixPosition(d.matrixWorld),e.position.copy(El),Dl.copy(e.position),Dl.add(Cl[t]),e.up.copy(wl[t]),e.lookAt(Dl),e.updateMatrixWorld(),n.makeTranslation(-El.x,-El.y,-El.z),Tl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(Tl,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(c)}i=p.getFrustum(t),E(n,l,r,d,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new Ut(a.x,a.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,r,a,o,s){if(n.visible===!1)return;if(n.layers.test(r.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),c=n.material;if(Array.isArray(c)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,s);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(c.visible){let t=w(n,c,o,s);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)E(c[e],r,a,o,s)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function kl(e,t){function n(){let t=!1,n=new Vt,r=null,i=new Vt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?F(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=W[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?F(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c=new WeakMap,l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new Y(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,M=0,N=e.getParameter(e.VERSION);N.indexOf(`WebGL`)===-1?N.indexOf(`OpenGL ES`)!==-1&&(M=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),te=M>=2):(M=parseFloat(/^WebGL (\d)/.exec(N)[1]),te=M>=1);let P=null,ne={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),ae=new Vt().fromArray(re),oe=new Vt().fromArray(ie);function se(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),F(e.DEPTH_TEST),o.setFunc(3),ge(!1),_e(1),F(e.CULL_FACE),me(0);function F(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function le(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function ue(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function I(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function de(t){return h!==t&&(e.useProgram(t),h=t,!0)}let fe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};fe[103]=e.MIN,fe[104]=e.MAX;let pe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function me(t,n,r,i,a,o,s,c,l,u){if(t===0){g===!0&&(le(e.BLEND),g=!1);return}if(g===!1&&(F(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:H(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:H(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:H(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:H(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}return}a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(fe[n],fe[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(pe[r],pe[i],pe[o],pe[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function he(t,n){t.side===2?le(e.CULL_FACE):F(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ge(r),t.blending===1&&t.transparent===!1?me(0):me(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ye(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?F(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)}function ge(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function _e(t){t===0?le(e.CULL_FACE):(F(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function ve(t){t!==k&&(te&&e.lineWidth(t),k=t)}function ye(t,n,r){t?(F(e.POLYGON_OFFSET_FILL),(A!==n||ee!==r)&&(A=n,ee=r,o.getReversed()&&(n=-n),e.polygonOffset(n,r))):le(e.POLYGON_OFFSET_FILL)}function be(t){t?F(e.SCISSOR_TEST):le(e.SCISSOR_TEST)}function xe(t){t===void 0&&(t=e.TEXTURE0+j-1),P!==t&&(e.activeTexture(t),P=t)}function Se(t,n,r){r===void 0&&(r=P===null?e.TEXTURE0+j-1:P);let i=ne[r];i===void 0&&(i={type:void 0,texture:void 0},ne[r]=i),(i.type!==t||i.texture!==n)&&(P!==r&&(e.activeTexture(r),P=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)}function Ce(){let t=ne[P];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function we(){try{e.compressedTexImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function Te(){try{e.compressedTexImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function Ee(){try{e.texSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function De(){try{e.texSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function Oe(){try{e.compressedTexSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function ke(){try{e.compressedTexSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function Ae(){try{e.texStorage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function je(){try{e.texStorage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function L(){try{e.texImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function Me(){try{e.texImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function Ne(t){return d[t]===void 0?e.getParameter(t):d[t]}function Pe(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function R(t){ae.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))}function Fe(t){oe.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),oe.copy(t))}function z(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))}function Ie(t,n){let r=l.get(n).get(t);c.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),c.set(n,r))}function B(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},P=null,ne={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new Y(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,ae.set(0,0,e.canvas.width,e.canvas.height),oe.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:F,disable:le,bindFramebuffer:ue,drawBuffers:I,useProgram:de,setBlending:me,setMaterial:he,setFlipSided:ge,setCullFace:_e,setLineWidth:ve,setPolygonOffset:ye,setScissorTest:be,activeTexture:xe,bindTexture:Se,unbindTexture:Ce,compressedTexImage2D:we,compressedTexImage3D:Te,texImage2D:L,texImage3D:Me,pixelStorei:Pe,getParameter:Ne,updateUBOMapping:z,uniformBlockBinding:Ie,texStorage2D:Ae,texStorage3D:je,texSubImage2D:Ee,texSubImage3D:De,compressedTexSubImage2D:Oe,compressedTexSubImage3D:ke,scissor:R,viewport:Fe,reset:B}}function Al(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new K,y=new WeakMap,b=new Set,x,S=new WeakMap,C=!1;try{C=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function w(e,t){return C?new OffscreenCanvas(e,t):We(`canvas`)}function T(e,t,n){let r=1,i=Ne(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=w(n,a));let o=t?w(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),V(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&V(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function D(e){return e.generateMipmaps}function O(e){l.generateMipmap(e)}function k(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function A(e,t,n,r,i,a=!1){if(e!==null){if(l[e]!==void 0)return l[e];V(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&(o=u.get(`EXT_texture_norm16`),o||V(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let s=t;if(t===l.RED&&(n===l.FLOAT&&(s=l.R32F),n===l.HALF_FLOAT&&(s=l.R16F),n===l.UNSIGNED_BYTE&&(s=l.R8),n===l.UNSIGNED_SHORT&&o&&(s=o.R16_EXT),n===l.SHORT&&o&&(s=o.R16_SNORM_EXT)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.R8UI),n===l.UNSIGNED_SHORT&&(s=l.R16UI),n===l.UNSIGNED_INT&&(s=l.R32UI),n===l.BYTE&&(s=l.R8I),n===l.SHORT&&(s=l.R16I),n===l.INT&&(s=l.R32I)),t===l.RG&&(n===l.FLOAT&&(s=l.RG32F),n===l.HALF_FLOAT&&(s=l.RG16F),n===l.UNSIGNED_BYTE&&(s=l.RG8),n===l.UNSIGNED_SHORT&&o&&(s=o.RG16_EXT),n===l.SHORT&&o&&(s=o.RG16_SNORM_EXT)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RG8UI),n===l.UNSIGNED_SHORT&&(s=l.RG16UI),n===l.UNSIGNED_INT&&(s=l.RG32UI),n===l.BYTE&&(s=l.RG8I),n===l.SHORT&&(s=l.RG16I),n===l.INT&&(s=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGB8UI),n===l.UNSIGNED_SHORT&&(s=l.RGB16UI),n===l.UNSIGNED_INT&&(s=l.RGB32UI),n===l.BYTE&&(s=l.RGB8I),n===l.SHORT&&(s=l.RGB16I),n===l.INT&&(s=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(s=l.RGBA16UI),n===l.UNSIGNED_INT&&(s=l.RGBA32UI),n===l.BYTE&&(s=l.RGBA8I),n===l.SHORT&&(s=l.RGBA16I),n===l.INT&&(s=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_SHORT&&o&&(s=o.RGB16_EXT),n===l.SHORT&&o&&(s=o.RGB16_SNORM_EXT),n===l.UNSIGNED_INT_5_9_9_9_REV&&(s=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(s=l.R11F_G11F_B10F)),t===l.RGBA){let e=a?Le:At.getTransfer(i);n===l.FLOAT&&(s=l.RGBA32F),n===l.HALF_FLOAT&&(s=l.RGBA16F),n===l.UNSIGNED_BYTE&&(s=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT&&o&&(s=o.RGBA16_EXT),n===l.SHORT&&o&&(s=o.RGBA16_SNORM_EXT),n===l.UNSIGNED_SHORT_4_4_4_4&&(s=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(s=l.RGB5_A1)}return(s===l.R16F||s===l.R32F||s===l.RG16F||s===l.RG32F||s===l.RGBA16F||s===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),s}function ee(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,V(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function j(e,t){return D(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=e.target;t.removeEventListener(`dispose`,te),N(t),t.isVideoTexture&&y.delete(t),t.isHTMLTexture&&b.delete(t)}function M(e){let t=e.target;t.removeEventListener(`dispose`,M),ne(t)}function N(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&P(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function P(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=S.get(n);delete r[t.__cacheKey],h.memory.textures--}function ne(e){let t=f.get(e);if(e.depthTexture&&(e.depthTexture.dispose(),f.remove(e.depthTexture)),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let n=e.textures;for(let e=0,t=n.length;e<t;e++){let t=f.get(n[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(n[e])}f.remove(e)}let re=0;function ie(){re=0}function ae(){return re}function oe(e){re=e}function se(){let e=re;return e>=p.maxTextures&&V(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),re+=1,e}function ce(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function F(e,t){let n=f.get(e);if(e.isVideoTexture&&L(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)V(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)V(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ve(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function le(e,t){let n=f.get(e);if(e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version){ve(n,e,t);return}e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t)}function ue(e,t){let n=f.get(e);if(e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version){ve(n,e,t);return}d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)}function I(e,t){let n=f.get(e);if(e.isCubeDepthTexture!==!0&&e.version>0&&n.__version!==e.version){ye(n,e,t);return}d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let de={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},fe={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},pe={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function me(e,t){if(t.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(t.magFilter===1006||t.magFilter===1007||t.magFilter===1005||t.magFilter===1008||t.minFilter===1006||t.minFilter===1007||t.minFilter===1005||t.minFilter===1008)&&V(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),l.texParameteri(e,l.TEXTURE_WRAP_S,de[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,de[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,de[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,fe[t.magFilter]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,fe[t.minFilter]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,pe[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function he(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,te));let r=t.source,i=S.get(r);i===void 0&&(i={},S.set(r,i));let a=ce(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&P(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function ge(e,t,n){return Math.floor(Math.floor(e/n)/t)}function _e(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=ge(r.start,t.width,4),c=ge(n.start,t.width,4);r.start<=o+1&&s===c&&ge(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=d.getParameter(l.UNPACK_ROW_LENGTH),s=d.getParameter(l.UNPACK_SKIP_PIXELS),c=d.getParameter(l.UNPACK_SKIP_ROWS);d.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;d.pixelStorei(l.UNPACK_SKIP_PIXELS,c),d.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),d.pixelStorei(l.UNPACK_ROW_LENGTH,o),d.pixelStorei(l.UNPACK_SKIP_PIXELS,s),d.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function ve(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=he(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){if(d.activeTexture(l.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=At.getPrimaries(At.workingColorSpace),n=t.colorSpace===``?null:At.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment);let e=T(t.image,!1,p.maxTextureSize);e=Me(t,e);let s=m.convert(t.format,t.colorSpace),c=m.convert(t.type),u=A(t.internalFormat,s,c,t.normalized,t.colorSpace,t.isVideoTexture);me(r,t);let f,h=t.mipmaps,g=t.isVideoTexture!==!0,_=o.__version===void 0||i===!0,v=a.dataReady,y=j(t,e);if(t.isDepthTexture)u=ee(t.format===E,t.type),_&&(g?d.texStorage2D(l.TEXTURE_2D,1,u,e.width,e.height):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,null));else if(t.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data);t.generateMipmaps=!1}else g?(_&&d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height),v&&_e(t,e,s,c)):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,e.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){g&&_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,e.depth);for(let n=0,r=h.length;n<r;n++)if(f=h[n],t.format!==1023){if(s!==null){if(g){if(v){if(t.layerUpdates.size>0){let e=wo(f.width,f.height,t.format,t.type);for(let r of t.layerUpdates){let t=f.data.subarray(r*e/f.data.BYTES_PER_ELEMENT,(r+1)*e/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,r,f.width,f.height,1,s,t)}}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,f.data)}}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,f.data,0,0)}else V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,c,f.data):d.texImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,s,c,f.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,n=h.length;e<n;e++)f=h[e],t.format===1023?g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data):s===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,f.data):d.compressedTexImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,f.data)}}else if(t.isDataArrayTexture){if(g){if(_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,e.width,e.height,e.depth),v){if(t.layerUpdates.size>0){let n=wo(e.width,e.height,t.format,t.type);for(let r of t.layerUpdates){let t=e.data.subarray(r*n/e.data.BYTES_PER_ELEMENT,(r+1)*n/e.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,r,e.width,e.height,1,s,c,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)}}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,u,e.width,e.height,e.depth,0,s,c,e.data)}else if(t.isData3DTexture)g?(_&&d.texStorage3D(l.TEXTURE_3D,y,u,e.width,e.height,e.depth),v&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)):d.texImage3D(l.TEXTURE_3D,0,u,e.width,e.height,e.depth,0,s,c,e.data);else if(t.isFramebufferTexture){if(_){if(g)d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height);else{let t=e.width,n=e.height;for(let e=0;e<y;e++)d.texImage2D(l.TEXTURE_2D,e,u,t,n,0,s,c,null),t>>=1,n>>=1}}}else if(t.isHTMLTexture){if(`texElementImage2D`in l){let n=l.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),e.parentNode!==n){n.appendChild(e),b.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(l.texElementImage2D.length===3)l.texElementImage2D(l.TEXTURE_2D,l.RGBA8,e);else{let t=l.RGBA,n=l.RGBA,r=l.UNSIGNED_BYTE;l.texElementImage2D(l.TEXTURE_2D,0,t,n,r,e)}l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let e=Ne(h[0]);d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height)}for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,s,c,f):d.texImage2D(l.TEXTURE_2D,e,u,s,c,f);t.generateMipmaps=!1}else if(g){if(_){let t=Ne(e);d.texStorage2D(l.TEXTURE_2D,y,u,t.width,t.height)}v&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,s,c,e)}else d.texImage2D(l.TEXTURE_2D,0,u,s,c,e);D(t)&&O(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function ye(e,t,n){if(t.image.length!==6)return;let r=he(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=At.getPrimaries(At.workingColorSpace),o=t.colorSpace===``?null:At.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=T(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=Me(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=A(t.internalFormat,g,_,t.normalized,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=j(t,h);me(l.TEXTURE_CUBE_MAP,t);let C;if(c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=Ne(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}D(t)&&O(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function be(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=A(n.internalFormat,o,s,n.normalized,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),je(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,Ae(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function xe(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=ee(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;je(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Ae(t),a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,Ae(t),a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=A(i.internalFormat,a,o,i.normalized,i.colorSpace);je(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Ae(t),s,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,Ae(t),s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function Se(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=f.get(t.depthTexture);if(i.__renderTarget=t,(!i.__webglTexture||t.depthTexture.image.width!==t.width||t.depthTexture.image.height!==t.height)&&(t.depthTexture.image.width=t.width,t.depthTexture.image.height=t.height,t.depthTexture.needsUpdate=!0),r){if(i.__webglInit===void 0&&(i.__webglInit=!0,t.depthTexture.addEventListener(`dispose`,te)),i.__webglTexture===void 0){i.__webglTexture=l.createTexture(),d.bindTexture(l.TEXTURE_CUBE_MAP,i.__webglTexture),me(l.TEXTURE_CUBE_MAP,t.depthTexture);let e=m.convert(t.depthTexture.format),n=m.convert(t.depthTexture.type),r;t.depthTexture.format===1026?r=l.DEPTH_COMPONENT24:t.depthTexture.format===1027&&(r=l.DEPTH24_STENCIL8);for(let i=0;i<6;i++)l.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+i,0,r,t.width,t.height,0,e,n,null)}}else F(t.depthTexture,0);let a=i.__webglTexture,o=Ae(t),s=r?l.TEXTURE_CUBE_MAP_POSITIVE_X+n:l.TEXTURE_2D,c=t.depthTexture.format===1027?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)je(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,c,s,a,0,o):l.framebufferTexture2D(l.FRAMEBUFFER,c,s,a,0);else if(t.depthTexture.format===1027)je(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,c,s,a,0,o):l.framebufferTexture2D(l.FRAMEBUFFER,c,s,a,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Ce(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)Se(t.__webglFramebuffer[n],e,n);else{let n=e.texture.mipmaps;n&&n.length>0?Se(t.__webglFramebuffer[0],e,0):Se(t.__webglFramebuffer,e,0)}}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),xe(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else{let n=e.texture.mipmaps;if(n&&n.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),xe(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}}d.bindFramebuffer(l.FRAMEBUFFER,null)}function we(e,t,n){let r=f.get(e);t!==void 0&&be(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&Ce(e)}function Te(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,M);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps&&t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps&&t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&je(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=A(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),c=Ae(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),xe(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),me(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps&&t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)be(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else be(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);D(t)&&O(l.TEXTURE_CUBE_MAP),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),me(o,r),be(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),D(r)&&O(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),me(i,t),t.mipmaps&&t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)be(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else be(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);D(t)&&O(i),d.unbindTexture()}e.depthBuffer&&Ce(e)}function Ee(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(D(r)){let t=k(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),O(t),d.unbindTexture()}}}let De=[],Oe=[];function ke(e){if(e.samples>0){if(je(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer);let c=e.texture.mipmaps;c&&c.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(De.length=0,Oe.length=0,De.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&(De.push(a),Oe.push(a),l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,Oe)),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,De))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}}function Ae(e){return Math.min(p.maxSamples,e.samples)}function je(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function L(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function Me(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(At.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&V(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):H(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ne(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=se,this.resetTextureUnits=ie,this.getTextureUnits=ae,this.setTextureUnits=oe,this.setTexture2D=F,this.setTexture2DArray=le,this.setTexture3D=ue,this.setTextureCube=I,this.rebindTextures=we,this.setupRenderTarget=Te,this.updateRenderTargetMipmap=Ee,this.updateMultisampleRenderTarget=ke,this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=be,this.useMultisampledRTT=je,this.isReversedDepthBuffer=function(){return d.buffers.depth.getReversed()}}function jl(e,t){function n(n,r=``){let i,a=At.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Ml=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Nl=`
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

}`,Pl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ki(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new da({vertexShader:Ml,fragmentShader:Nl,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new X(new $i(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fl=class extends Xe{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new Pl,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new K,k=null,A=null,ee=new Ya;ee.viewport=new Vt;let j=new Ya;j.viewport=new Vt;let te=[ee,j],M=new oo,N=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new Cn,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new Cn,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new Cn,C[e]=t),t.getHandSpace()};function ne(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function re(){r.removeEventListener(`select`,ne),r.removeEventListener(`selectstart`,ne),r.removeEventListener(`selectend`,ne),r.removeEventListener(`squeeze`,ne),r.removeEventListener(`squeezestart`,ne),r.removeEventListener(`squeezeend`,ne),r.removeEventListener(`end`,re),r.removeEventListener(`inputsourceschange`,ie);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}N=null,P=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,I.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if(r=u,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ne),r.addEventListener(`selectstart`,ne),r.addEventListener(`selectend`,ne),r.addEventListener(`squeeze`,ne),r.addEventListener(`squeezestart`,ne),r.addEventListener(`squeezeend`,ne),r.addEventListener(`end`,re),r.addEventListener(`inputsourceschange`,ie),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Ut(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new Wi(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Ut(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),I.setContext(r),I.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ie(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}let ae=new q,oe=new q;function se(e,t,n){ae.setFromMatrixPosition(t.matrixWorld),oe.setFromMatrixPosition(n.matrixWorld);let r=ae.distanceTo(oe),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function ce(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=j.near=ee.near=t,M.far=j.far=ee.far=n,(N!==M.near||P!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),N=M.near,P=M.far),M.layers.mask=e.layers.mask|6,ee.layers.mask=M.layers.mask&-5,j.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;ce(M,i);for(let e=0;e<a.length;e++)ce(a[e],i);a.length===2?se(M,ee,j):M.projectionMatrix.copy(ee.projectionMatrix),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),F(e,M,i)};function F(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=et*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let le=null;function ue(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=te[n];o===void 0&&(o=new Ya,o.layers.enable(n),o.viewport=new Vt,te[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new Ki,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}le&&le(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}let I=new Eo;I.setAnimationLoop(ue),this.setAnimationLoop=function(e){le=e},this.dispose=function(){}}},Il=new Kt,Ll=new J;Ll.set(-1,0,0,0,1,0,0,0,1);function Rl(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,sa(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Il.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Ll),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function zl(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t){let n=t.program;r.uniformBlockBinding(e,n)}function l(e,n){let o=i[e.id];o===void 0&&(g(e),o=u(e),i[e.id]=o,e.addEventListener(`dispose`,v));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;a[e.id]!==c&&(f(e),a[e.id]=c)}function u(t){let n=d();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function d(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return H(`WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function f(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)p(t[n],e,n,a);else p(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(t,n,r,i){if(h(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=_(i);m(i,t.__data,e),typeof i!=`number`&&typeof i!=`boolean`&&!i.isMatrix3&&!ArrayBuffer.isView(i)&&(e+=a.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function m(e,t,n){typeof e==`number`||typeof e==`boolean`?t[0]=e:e.isMatrix3?(t[0]=e.elements[0],t[1]=e.elements[1],t[2]=e.elements[2],t[3]=0,t[4]=e.elements[3],t[5]=e.elements[4],t[6]=e.elements[5],t[7]=0,t[8]=e.elements[6],t[9]=e.elements[7],t[10]=e.elements[8],t[11]=0):ArrayBuffer.isView(e)?t.set(new e.constructor(e.buffer,e.byteOffset,t.length)):e.toArray(t,n)}function h(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:ArrayBuffer.isView(i)?i.slice():i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(ArrayBuffer.isView(i))return!0;else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function g(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=i[e],a=_(r),o=n%16,s=o%a.boundary,c=o+s;n+=s,c!==0&&16-c<a.storage&&(n+=16-c),t.__data=new Float32Array(a.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=a.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function _(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?V(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(t.boundary=16,t.storage=e.byteLength):V(`WebGLRenderer: Unsupported uniform value type.`,e),t}function v(t){let n=t.target;n.removeEventListener(`dispose`,v);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function y(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}return{bind:c,update:l,dispose:y}}var Bl=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Vl=null;function Hl(){return Vl===null&&(Vl=new hi(Bl,16,16,k,g),Vl.name=`DFG_LUT`,Vl.minFilter=o,Vl.magFilter=o,Vl.wrapS=t,Vl.wrapT=t,Vl.generateMipmaps=!1,Vl.needsUpdate=!0),Vl}var Ul=class{constructor(e={}){let{canvas:t=Ge(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:b=l}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=b,C=new Set([ee,A,O]),w=new Set([l,m,f,y,_,v]),T=new Uint32Array(4),E=new Int32Array(4),D=new q,k=null,j=null,te=[],M=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,ne=!1,re=null,ie=null,ae=null,oe=null;this._outputColorSpace=Ie;let se=0,ce=0,F=null,le=-1,ue=null,I=new Vt,de=new Vt,fe=null,pe=new Y(0),me=0,he=t.width,ge=t.height,_e=1,ve=null,ye=null,be=new Vt(0,0,he,ge),xe=new Vt(0,0,he,ge),Se=!1,Ce=new Oi,we=!1,Te=!1,Ee=new Kt,De=new q,Oe=new Vt,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ae=!1;function je(){return F===null?_e:1}let L=n;function Me(e,n){return t.getContext(e,n)}let Ne,Pe,R,Fe,z,B,Le,Re,ze,Be,He,Ue,We,Ke,Je,U,W,Xe,Ze,Qe,$e,et,tt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r186`),t.addEventListener(`webglcontextlost`,rt,!1),t.addEventListener(`webglcontextrestored`,it,!1),t.addEventListener(`webglcontextcreationerror`,at,!1),L===null){let t=`webgl2`;if(L=Me(t,e),L===null)throw Me(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}G()}catch(e){throw t.removeEventListener(`webglcontextlost`,rt,!1),t.removeEventListener(`webglcontextrestored`,it,!1),t.removeEventListener(`webglcontextcreationerror`,at,!1),H(`WebGLRenderer: `+e.message),e}function G(){Ne=new ss(L),Ne.init(),$e=new jl(L,Ne),Pe=new Io(L,Ne,e,$e),R=new kl(L,Ne),Pe.reversedDepthBuffer&&h&&R.buffers.depth.setReversed(!0),ie=L.createFramebuffer(),ae=L.createFramebuffer(),oe=L.createFramebuffer(),Fe=new us(L),z=new ll,B=new Al(L,Ne,R,z,Pe,$e,Fe),Le=new os(P),Re=new Do(L),et=new Po(L,Re),ze=new cs(L,Re,Fe,et),Be=new fs(L,ze,Re,et,Fe),Xe=new ds(L,Pe,B),Je=new Lo(z),He=new cl(P,Le,Ne,Pe,et,Je),Ue=new Rl(P,z),We=new pl,Ke=new bl(Ne),W=new No(P,Le,R,Be,x,s),U=new Ol(P,Be,Pe),tt=new zl(L,Fe,Pe,R),Ze=new Fo(L,Ne,Fe),Qe=new ls(L,Ne,Fe),Fe.programs=He.programs,P.capabilities=Pe,P.extensions=Ne,P.properties=z,P.renderLists=We,P.shadowMap=U,P.state=R,P.info=Fe}S!==1009&&(N=new ms(S,t.width,t.height,o,r,i));let nt=new Fl(P,L);this.xr=nt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let e=Ne.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ne.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(e){e!==void 0&&(_e=e,this.setSize(he,ge,!1))},this.getSize=function(e){return e.set(he,ge)},this.setSize=function(e,n,r=!0){if(nt.isPresenting){V(`WebGLRenderer: Can't change size while VR device is presenting.`);return}he=e,ge=n,t.width=Math.floor(e*_e),t.height=Math.floor(n*_e),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.getDrawingBufferSize=function(e){return e.set(he*_e,ge*_e).floor()},this.setDrawingBufferSize=function(e,n,r){he=e,ge=n,_e=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009){H(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);return}if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){V(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}N.setEffects(e||[])},this.getCurrentViewport=function(e){return e.copy(I)},this.getViewport=function(e){return e.copy(be)},this.setViewport=function(e,t,n,r){e.isVector4?be.set(e.x,e.y,e.z,e.w):be.set(e,t,n,r),R.viewport(I.copy(be).multiplyScalar(_e).round())},this.getScissor=function(e){return e.copy(xe)},this.setScissor=function(e,t,n,r){e.isVector4?xe.set(e.x,e.y,e.z,e.w):xe.set(e,t,n,r),R.scissor(de.copy(xe).multiplyScalar(_e).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(e){R.setScissorTest(Se=e)},this.setOpaqueSort=function(e){ve=e},this.setTransparentSort=function(e){ye=e},this.getClearColor=function(e){return e.copy(W.getClearColor())},this.setClearColor=function(){W.setClearColor(...arguments)},this.getClearAlpha=function(){return W.getClearAlpha()},this.setClearAlpha=function(){W.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(F!==null){let t=F.texture.format;e=C.has(t)}if(e){let e=F.texture.type,t=w.has(e),n=W.getClearColor(),r=W.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,L.clearBufferuiv(L.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,L.clearBufferiv(L.COLOR,0,E))}else r|=L.COLOR_BUFFER_BIT}t&&(r|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&L.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),re=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,rt,!1),t.removeEventListener(`webglcontextrestored`,it,!1),t.removeEventListener(`webglcontextcreationerror`,at,!1),W.dispose(),We.dispose(),Ke.dispose(),z.dispose(),Le.dispose(),Be.dispose(),et.dispose(),tt.dispose(),He.dispose(),nt.dispose(),nt.removeEventListener(`sessionstart`,ft),nt.removeEventListener(`sessionend`,pt),mt.stop()};function rt(e){e.preventDefault(),qe(`WebGLRenderer: Context Lost.`),ne=!0}function it(){qe(`WebGLRenderer: Context Restored.`),ne=!1;let e=Fe.autoReset,t=U.enabled,n=U.autoUpdate,r=U.needsUpdate,i=U.type;G(),Fe.autoReset=e,U.enabled=t,U.autoUpdate=n,U.needsUpdate=r,U.type=i}function at(e){H(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ot(e){let t=e.target;t.removeEventListener(`dispose`,ot),st(t)}function st(e){ct(e),z.remove(e)}function ct(e){let t=z.get(e).programs;t!==void 0&&(t.forEach(function(e){He.releaseProgram(e)}),e.isShaderMaterial&&He.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ke);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Ct(e,t,n,r,i);R.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=ze.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;et.setup(i,r,s,n,c);let h,g=Ze;if(c!==null&&(h=Re.get(c),g=Qe,g.setIndex(h)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*je()),g.setMode(L.LINES)):g.setMode(L.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*je()),i.isLineSegments?g.setMode(L.LINES):i.isLineLoop?g.setMode(L.LINE_LOOP):g.setMode(L.LINE_STRIP)}else i.isPoints?g.setMode(L.POINTS):i.isSprite&&g.setMode(L.TRIANGLES);if(i.isBatchedMesh){if(Ne.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Re.get(c).bytesPerElement:1,o=z.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(L,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function lt(e,t,n,r){re!==null&&e.isNodeMaterial&&re.setObject(r,e),we===!0&&Je.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,bt(e,t,r),e.side=0,e.needsUpdate=!0,bt(e,t,r),e.side=2):bt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),re!==null&&re.renderStart(e,t,n),j=Ke.get(n),j.init(t),M.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),re!==null&&re.updateLights(j.state.lightsArray),Te=this.localClippingEnabled,we=Je.init(this.clippingPlanes,Te),we===!0&&Je.setGlobalState(this.clippingPlanes,t),re!==null&&U.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];lt(o,n,t,e),r.add(o)}else lt(i,n,t,e),r.add(i)}}),j=M.pop(),re!==null&&re.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){if(r.forEach(function(e){let t=z.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0){t(e);return}setTimeout(n,10)}Ne.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ut=null;function dt(e){ut&&ut(e)}function ft(){mt.stop()}function pt(){mt.start()}let mt=new Eo;mt.setAnimationLoop(dt),typeof self<`u`&&mt.setContext(self),this.setAnimationLoop=function(e){ut=e,nt.setAnimationLoop(e),e===null?mt.stop():mt.start()},nt.addEventListener(`sessionstart`,ft),nt.addEventListener(`sessionend`,pt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){H(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ne===!0)return;re!==null&&re.renderStart(e,t);let n=nt.enabled===!0&&nt.isPresenting===!0,r=N!==null&&(F===null||n)&&N.begin(P,F);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(t),t=nt.getCamera()),e.isScene===!0&&e.onBeforeRender(P,e,t,F),j=Ke.get(e,M.length),j.init(t),j.state.textureUnits=B.getTextureUnits(),M.push(j),Ee.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),Ce.setFromProjectionMatrix(Ee,Ve,t.reversedDepth),Te=this.localClippingEnabled,we=Je.init(this.clippingPlanes,Te),k=We.get(e,te.length),k.init(),te.push(k),nt.enabled===!0&&nt.isPresenting===!0){let e=P.xr.getDepthSensingMesh();e!==null&&ht(e,t,-1/0,P.sortObjects)}ht(e,t,0,P.sortObjects),k.finish(),re!==null&&re.updateLights(j.state.lightsArray),P.sortObjects===!0&&k.sort(ve,ye),Ae=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,Ae&&W.addToRenderList(k,e),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),we===!0&&Je.beginShadows();let i=j.state.shadowsArray;if(U.render(i,e,t),we===!0&&Je.endShadows(),(r&&N.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];_t(n,r,e,a)}Ae&&W.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];gt(k,e,n,n.viewport)}}else r.length>0&&_t(n,r,e,t),Ae&&W.render(e),gt(k,e,t)}F!==null&&ce===0&&(B.updateMultisampleRenderTarget(F),B.updateRenderTargetMipmap(F)),r&&N.end(P),e.isScene===!0&&e.onAfterRender(P,e,t),et.resetDefaultState(),le=-1,ue=null,M.pop(),M.length>0?(j=M[M.length-1],B.setTextureUnits(j.state.textureUnits),we===!0&&Je.setGlobalState(P.clippingPlanes,j.state.camera)):j=null,te.pop(),k=te.length>0?te[te.length-1]:null,re!==null&&re.renderEnd()};function ht(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLightProbeGrid)j.pushLightProbeGrid(e);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||e.intersectsFrustum(Ce)){r&&Oe.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ee);let i=Be.update(e),a=e.material;a.visible&&k.push(e,i,a,n,Oe.z,null,t)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||e.intersectsFrustum(Ce))){let i=Be.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Oe.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Oe.copy(e.boundingSphere.center)),Oe.applyMatrix4(e.matrixWorld).applyMatrix4(Ee)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,Oe.z,s,t)}}else a.visible&&k.push(e,i,a,n,Oe.z,null,t)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)ht(i[e],t,n,r)}function gt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),we===!0&&Je.setGlobalState(P.clippingPlanes,n),r&&R.viewport(I.copy(r)),i.length>0&&vt(i,t,n),a.length>0&&vt(a,t,n),o.length>0&&vt(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function _t(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=Ne.has(`EXT_color_buffer_half_float`)||Ne.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new Ut(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,Pe.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:At.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||I;a.setSize(o.z*P.transmissionResolutionScale,o.w*P.transmissionResolutionScale);let s=P.getRenderTarget(),u=P.getActiveCubeFace(),d=P.getActiveMipmapLevel();P.setRenderTarget(a),P.getClearColor(pe),me=P.getClearAlpha(),me<1&&P.setClearColor(16777215,.5),P.clear(),Ae&&W.render(n);let f=P.toneMapping;P.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),we===!0&&Je.setGlobalState(P.clippingPlanes,r),vt(e,n,r),B.updateMultisampleRenderTarget(a),B.updateRenderTargetMipmap(a),Ne.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,yt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(B.updateMultisampleRenderTarget(a),B.updateRenderTargetMipmap(a))}P.setRenderTarget(s,u,d),P.setClearColor(pe,me),p!==void 0&&(r.viewport=p),P.toneMapping=f}function vt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&yt(o,t,n,s,l,c)}}function yt(e,t,n,r,i,a){re!==null&&i.isNodeMaterial&&re.setObject(e,i),e.onBeforeRender(P,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(P,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=2):P.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(P,t,n,r,i,a)}function bt(e,t,n){t.isScene!==!0&&(t=ke);let r=z.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=He.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=He.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Le.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ot),l=new Map,r.programs=l);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return St(e,s),d}else s.uniforms=He.getUniforms(e),re!==null&&e.isNodeMaterial&&re.build(e,n,s),e.onBeforeCompile(s,P),d=He.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Je.uniform),St(e,s),r.needsLights=Tt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.lightProbeGrid=j.state.lightProbeGridArray.length>0,r.currentProgram=d,r.uniformsList=null,d}function xt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=xc.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function St(e,t){let n=z.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function K(e,t){if(e.length===0)return null;if(e.length===1)return e[0].texture===null?null:e[0];D.setFromMatrixPosition(t.matrixWorld);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n.texture!==null&&n.boundingBox.containsPoint(D))return n}return null}function Ct(e,t,n,r,i){t.isScene!==!0&&(t=ke),B.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=F===null?P.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:At.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Le.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(h=P.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=z.get(r),y=j.state.lights;if(we===!0&&(Te===!0||e!==ue)){let t=e===ue&&r.id===le;Je.setState(r,e,t)}let b=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version?b=!0:v.outputColorSpace===s?i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Je.numPlanes||v.numIntersection!==Je.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.toneMapping===h&&v.morphTargetsCount===_?!!v.lightProbeGrid!=j.state.lightProbeGridArray.length>0&&(b=!0):b=!0:b=!0:b=!0:(b=!0,v.__version=r.version);let x=v.currentProgram;b===!0&&(x=bt(r,t,i),re&&r.isNodeMaterial&&re.onUpdateProgram(r,x,v));let S=!1,C=!1,w=!1,T=x.getUniforms(),E=v.uniforms;if(R.useProgram(x.program)&&(S=!0,C=!0,w=!0),r.id!==le&&(le=r.id,C=!0),v.needsLights){let e=K(j.state.lightProbeGridArray,i);v.lightProbeGrid!==e&&(v.lightProbeGrid=e,C=!0)}if(S||ue!==e){R.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),T.setValue(L,`projectionMatrix`,e.projectionMatrix),T.setValue(L,`viewMatrix`,e.matrixWorldInverse);let t=T.map.cameraPosition;t!==void 0&&t.setValue(L,De.setFromMatrixPosition(e.matrixWorld)),Pe.logarithmicDepthBuffer&&T.setValue(L,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&T.setValue(L,`isOrthographic`,e.isOrthographicCamera===!0),ue!==e&&(ue=e,C=!0,w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&T.setValue(L,`sunShadowMap`,y.state.sunShadowMap,B),y.state.directionalShadowMap.length>0&&T.setValue(L,`directionalShadowMap`,y.state.directionalShadowMap,B),y.state.spotShadowMap.length>0&&T.setValue(L,`spotShadowMap`,y.state.spotShadowMap,B),y.state.pointShadowMap.length>0&&T.setValue(L,`pointShadowMap`,y.state.pointShadowMap,B)),i.isSkinnedMesh){T.setOptional(L,i,`bindMatrix`),T.setOptional(L,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),T.setValue(L,`boneTexture`,e.boneTexture,B))}i.isBatchedMesh&&(T.setOptional(L,i,`batchingTexture`),T.setValue(L,`batchingTexture`,i._matricesTexture,B),T.setOptional(L,i,`batchingIdTexture`),T.setValue(L,`batchingIdTexture`,i._indirectTexture,B),T.setOptional(L,i,`batchingColorTexture`),i._colorsTexture!==null&&T.setValue(L,`batchingColorTexture`,i._colorsTexture,B));let D=n.morphAttributes;if((D.position!==void 0||D.normal!==void 0||D.color!==void 0)&&Xe.update(i,n,x),(C||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,T.setValue(L,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(E.envMapIntensity.value=t.environmentIntensity),E.dfgLUT!==void 0&&(E.dfgLUT.value=Hl()),C){if(T.setValue(L,`toneMappingExposure`,P.toneMappingExposure),v.needsLights&&wt(E,w),a&&r.fog===!0&&Ue.refreshFogUniforms(E,a),Ue.refreshMaterialUniforms(E,r,_e,ge,j.state.transmissionRenderTarget[e.id]),v.needsLights&&v.lightProbeGrid){let e=v.lightProbeGrid;E.probesSH.value=e.texture,E.probesMin.value.copy(e.boundingBox.min),E.probesMax.value.copy(e.boundingBox.max),E.probesResolution.value.copy(e.resolution)}xc.upload(L,xt(v),E,B)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(xc.upload(L,xt(v),E,B),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&T.setValue(L,`center`,i.center),T.setValue(L,`modelViewMatrix`,i.modelViewMatrix),T.setValue(L,`normalMatrix`,i.normalMatrix),T.setValue(L,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];tt.update(n,x),tt.bind(n,x)}}return x}function wt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Tt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return se},this.getActiveMipmapLevel=function(){return ce},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(e,t,n){let r=z.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),z.get(e.texture).__webglTexture=t,z.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=z.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){F=e,se=t,ce=n;let r=null,i=!1,a=!1;if(e){let o=z.get(e);if(o.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(L.FRAMEBUFFER,o.__webglFramebuffer),I.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest,R.viewport(I),R.scissor(de),R.setScissorTest(fe),le=-1;return}if(o.__webglFramebuffer===void 0)B.setupRenderTarget(e);else if(o.__hasExternalTextures)B.rebindTextures(e,z.get(e.texture).__webglTexture,z.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&z.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);B.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=z.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&B.useMultisampledRTT(e)===!1?z.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,I.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest}else I.copy(be).multiplyScalar(_e).floor(),de.copy(xe).multiplyScalar(_e).floor(),fe=Se;if(n!==0&&(r=ie),R.bindFramebuffer(L.FRAMEBUFFER,r)&&R.drawBuffers(e,r),R.viewport(I),R.scissor(de),R.setScissorTest(fe),i){let r=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=z.get(e.textures[t]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,t.__webglTexture,n)}le=-1};function J(e){let t=z.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Pe.textureFormatReadable(e.format),t.__typeReadable=Pe.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){R.bindFramebuffer(L.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let u=J(o);if(u.__formatReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&L.readPixels(t,n,r,i,$e.convert(c),$e.convert(l),a)}finally{let e=F===null?null:z.get(F).__webglFramebuffer;R.bindFramebuffer(L.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){R.bindFramebuffer(L.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let d=J(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,f),L.bufferData(L.PIXEL_PACK_BUFFER,a.byteLength,L.STREAM_READ),L.readPixels(t,n,r,i,$e.convert(l),$e.convert(u),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);let p=F===null?null:z.get(F).__webglFramebuffer;R.bindFramebuffer(L.FRAMEBUFFER,p);let m=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Ye(L,m,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,f),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,a),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(f),L.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;B.setTexture2D(e,0),L.copyTexSubImage2D(L.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=$e.convert(t.format),_=$e.convert(t.type),v;t.isData3DTexture?(B.setTexture3D(t,0),v=L.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(B.setTexture2DArray(t,0),v=L.TEXTURE_2D_ARRAY):(B.setTexture2D(t,0),v=L.TEXTURE_2D),R.activeTexture(L.TEXTURE0),R.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,t.flipY),R.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),R.pixelStorei(L.UNPACK_ALIGNMENT,t.unpackAlignment);let y=R.getParameter(L.UNPACK_ROW_LENGTH),b=R.getParameter(L.UNPACK_IMAGE_HEIGHT),x=R.getParameter(L.UNPACK_SKIP_PIXELS),S=R.getParameter(L.UNPACK_SKIP_ROWS),C=R.getParameter(L.UNPACK_SKIP_IMAGES);R.pixelStorei(L.UNPACK_ROW_LENGTH,h.width),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,h.height),R.pixelStorei(L.UNPACK_SKIP_PIXELS,l),R.pixelStorei(L.UNPACK_SKIP_ROWS,u),R.pixelStorei(L.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=z.get(e),r=z.get(t),h=z.get(n.__renderTarget),g=z.get(r.__renderTarget);R.bindFramebuffer(L.READ_FRAMEBUFFER,h.__webglFramebuffer),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(e).__webglTexture,i,d+n),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(t).__webglTexture,a,m+n)),L.blitFramebuffer(l,u,o,s,f,p,o,s,L.DEPTH_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||z.has(e)){let n=z.get(e),r=z.get(t);R.bindFramebuffer(L.READ_FRAMEBUFFER,ae),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,oe);for(let e=0;e<c;e++)w?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,n.__webglTexture,i),T?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,r.__webglTexture,a),i===0?T?L.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):L.copyTexSubImage2D(v,a,f,p,l,u,o,s):L.blitFramebuffer(l,u,o,s,f,p,o,s,L.COLOR_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?L.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h);R.pixelStorei(L.UNPACK_ROW_LENGTH,y),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,b),R.pixelStorei(L.UNPACK_SKIP_PIXELS,x),R.pixelStorei(L.UNPACK_SKIP_ROWS,S),R.pixelStorei(L.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&L.generateMipmap(v),R.unbindTexture()},this.initRenderTarget=function(e){z.get(e).__webglFramebuffer===void 0&&B.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?B.setTextureCube(e,0):e.isData3DTexture?B.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?B.setTexture2DArray(e,0):B.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){se=0,ce=0,F=null,R.reset(),et.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ve}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}};function Wl(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new wr,l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let e in d.morphAttributes){if(!i.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;o[e]===void 0&&(o[e]=[]),o[e].push(d.morphAttributes[e])}if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=Gl(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=Gl(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function Gl(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new lr(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var Kl=new q;function ql(e,t,n,r){let i=Math.max(r.min.x,Math.min(e,r.max.x)),a=Math.max(r.min.z,Math.min(t,r.max.z)),o=e-i,s=t-a;return o*o+s*s<n*n}var Jl=[`x`,`y`,`z`];function Yl(e,t,n){let r=0,i=1;for(let a of Jl){let o=t[a]-e[a];if(Math.abs(o)<1e-9){if(e[a]<n.min[a]||e[a]>n.max[a])return!1}else{let t=(n.min[a]-e[a])/o,s=(n.max[a]-e[a])/o;if(t>s&&([t,s]=[s,t]),t>r&&(r=t),s<i&&(i=s),r>i)return!1}}return!0}var Xl=3,Zl=(e,t)=>(e+1024)*4096+(t+1024),Ql=class{constructor(){this.colliders=[],this.holes=[],this.grid=new Map,this.stamp=0,this.nearBuf=[]}near(e,t,n,r){let i=this.nearBuf;i.length=0;let a=++this.stamp,o=Math.floor(Math.min(e,n)/Xl),s=Math.floor(Math.max(e,n)/Xl),c=Math.floor(Math.min(t,r)/Xl),l=Math.floor(Math.max(t,r)/Xl);for(let e=o;e<=s;e++)for(let t=c;t<=l;t++){let n=this.grid.get(Zl(e,t));if(n)for(let e=0;e<n.length;e++){let t=n[e];t.stamp!==a&&(t.stamp=a,i.push(t))}}return i}add(e,t,n,r,i,a,o=`wall`,s=null){let c={min:new q(Math.min(e,r),Math.min(t,i),Math.min(n,a)),max:new q(Math.max(e,r),Math.max(t,i),Math.max(n,a)),kind:o,ref:s,enabled:!0,stamp:0};return this.colliders.push(c),this.link(c),c}link(e){e.cells=[];let t=Math.floor(e.min.x/Xl),n=Math.floor(e.max.x/Xl),r=Math.floor(e.min.z/Xl),i=Math.floor(e.max.z/Xl);for(let a=t;a<=n;a++)for(let t=r;t<=i;t++){let n=Zl(a,t);this.grid.has(n)||this.grid.set(n,[]),this.grid.get(n).push(e),e.cells.push(n)}}moveTo(e,t,n,r,i,a,o){for(let t of e.cells){let n=this.grid.get(t),r=n.indexOf(e);r>=0&&n.splice(r,1)}e.min.set(Math.min(t,i),Math.min(n,a),Math.min(r,o)),e.max.set(Math.max(t,i),Math.max(n,a),Math.max(r,o)),this.link(e)}addHole(e,t,n,r){this.holes.push({x0:Math.min(e,n),x1:Math.max(e,n),z0:Math.min(t,r),z1:Math.max(t,r)})}terrainAt(e,t){for(let n of this.holes)if(e>n.x0&&e<n.x1&&t>n.z0&&t<n.z1)return-1/0;return 0}resolveHorizontal(e,t,n){let r=e.radius;for(let i=0;i<n.length;i++){let a=n[i];if(!a.enabled||a.kind===`box`&&e.ignoreBoxes||a.max.y<=e.pos.y+(a.kind===`box`?.06:t)||a.min.y>=e.pos.y+e.height)continue;let o=e.pos.x,s=e.pos.z;if(o<a.min.x-r||o>a.max.x+r||s<a.min.z-r||s>a.max.z+r)continue;let c=Math.max(a.min.x,Math.min(o,a.max.x)),l=Math.max(a.min.z,Math.min(s,a.max.z)),u=o-c,d=s-l,f=u*u+d*d;if(!(f>=r*r)){if(f>1e-10){let t=Math.sqrt(f),n=(r-t)/t;e.pos.x+=u*n,e.pos.z+=d*n}else{let t=o-a.min.x,n=a.max.x-o,i=s-a.min.z,c=a.max.z-s,l=Math.min(t,n,i,c);l===t?e.pos.x=a.min.x-r:l===n?e.pos.x=a.max.x+r:l===i?e.pos.z=a.min.z-r:e.pos.z=a.max.z+r}}}}blockedAbove(e,t){let n=e.radius*.9;for(let r of this.near(e.pos.x-n,e.pos.z-n,e.pos.x+n,e.pos.z+n))if(!(!r.enabled||r.kind===`box`&&e.ignoreBoxes)&&r.min.y>e.pos.y+e.stepHeight&&r.min.y<e.pos.y+t&&r.max.y>e.pos.y+e.stepHeight&&ql(e.pos.x,e.pos.z,n,r))return!0;return!1}moveBy(e,t,n){let r=Math.hypot(t,n);if(r<1e-5)return;let i=Math.min(10,Math.ceil(r/.1)),a=e.radius+r+.1,o=this.near(e.pos.x-a,e.pos.z-a,e.pos.x+a,e.pos.z+a);for(let r=0;r<i;r++)e.pos.x+=t/i,e.pos.z+=n/i,this.resolveHorizontal(e,e.stepHeight,o),this.resolveHorizontal(e,e.stepHeight,o)}moveCharacter(e,t){let n=e.stepHeight,r=Math.hypot(e.vel.x,e.vel.z)*t,i=Math.min(8,Math.max(1,Math.ceil(r/.12))),a=e.radius+r+.1,o=this.near(e.pos.x-a,e.pos.z-a,e.pos.x+a,e.pos.z+a);for(let r=0;r<i;r++)e.pos.x+=e.vel.x*t/i,e.pos.z+=e.vel.z*t/i,this.resolveHorizontal(e,n,o),this.resolveHorizontal(e,n,o);let s=e.pos.y;e.vel.y=Math.max(e.vel.y-20*t,-30),e.pos.y+=e.vel.y*t;let c=e.radius*.85;if(e.vel.y>0)for(let t of o)!t.enabled||t.kind===`box`&&e.ignoreBoxes||t.min.y>s+e.height*.5&&t.min.y<e.pos.y+e.height&&ql(e.pos.x,e.pos.z,c,t)&&(e.pos.y=t.min.y-e.height,e.vel.y=0);let l=s+n,u=-1/0;for(let t of o)!t.enabled||t.kind===`box`&&e.ignoreBoxes||t.max.y<=l&&t.max.y>u&&ql(e.pos.x,e.pos.z,c,t)&&(u=t.max.y);let d=this.terrainAt(e.pos.x,e.pos.z);d<=l&&d>u&&(u=d),e.landingSpeed=0,e.pos.y<=u?(e.onGround||(e.landingSpeed=-e.vel.y),e.pos.y=u,e.vel.y=0,e.onGround=!0):e.onGround&&e.vel.y<=0&&s-u<=n+.05?(e.pos.y=u,e.vel.y=0,e.onGround=!0):e.onGround=!1}circleFree(e,t,n=.45,r=1.9){for(let i of this.near(e.x-t,e.z-t,e.x+t,e.z+t))if(i.enabled&&i.kind!==`door`&&i.kind!==`box`&&!(i.max.y<=e.y+n||i.min.y>=e.y+r)&&ql(e.x,e.z,t,i))return!1;return!0}groundBelow(e,t,n){let r=this.terrainAt(e,n);r>t&&(r=-1/0);for(let i of this.near(e,n,e,n))i.enabled&&i.max.y<=t&&i.max.y>r&&e>=i.min.x&&e<=i.max.x&&n>=i.min.z&&n<=i.max.z&&(r=i.max.y);return r}segmentBlocked(e,t,n){for(let r of this.near(e.x,e.z,t.x,t.z))if(r.enabled&&(!n||n(r))&&Yl(e,t,r))return!0;return!1}raycast(e,t,n,r){let i=1/0,a=this.near(e.x,e.z,e.x+t.x*n,e.z+t.z*n);for(let o=0;o<a.length;o++){let s=a[o];if(!s.enabled||r&&!r(s))continue;let c=0,l=n,u=!0;for(let n of Jl){let r=t[n];if(Math.abs(r)<1e-9){if(e[n]<s.min[n]||e[n]>s.max[n]){u=!1;break}}else{let t=(s.min[n]-e[n])/r,i=(s.max[n]-e[n])/r;if(t>i&&([t,i]=[i,t]),t>c&&(c=t),i<l&&(l=i),c>l){u=!1;break}}}u&&c<i&&(i=c)}return i}stepItem(e,t,n,r){e.vel.y=Math.max(e.vel.y-20*t,-30);let i=e.vel.length(),a=Math.min(12,Math.max(1,Math.ceil(i*t/(e.radius*.7)))),o=t/a,s=e.radius,c=!1,l=0,u=s+i*t+.3,d=this.near(e.pos.x-u,e.pos.z-u,e.pos.x+u,e.pos.z+u);for(let t=0;t<a;t++){e.pos.addScaledVector(e.vel,o);for(let t of d){if(!t.enabled||t.ref===e)continue;let r=e.pos;if(r.x<t.min.x-s||r.x>t.max.x+s||r.y<t.min.y-s||r.y>t.max.y+s||r.z<t.min.z-s||r.z>t.max.z+s)continue;Kl.set(Math.max(t.min.x,Math.min(r.x,t.max.x)),Math.max(t.min.y,Math.min(r.y,t.max.y)),Math.max(t.min.z,Math.min(r.z,t.max.z))),Kl.subVectors(r,Kl);let i=Kl.length();if(i>=s||t.kind===`glass`&&n&&n(t,e.vel.length()))continue;i>1e-6?(Kl.divideScalar(i),r.addScaledVector(Kl,s-i)):(Kl.set(0,1,0),r.y=t.max.y+s);let a=e.vel.dot(Kl);a<0&&(l=Math.max(l,-a),e.vel.addScaledVector(Kl,-(1+e.bounce)*a),Kl.y>.5&&(c=!0,e.vel.x*=.82,e.vel.z*=.82))}let t=this.terrainAt(e.pos.x,e.pos.z);e.pos.y-s<t&&e.pos.y-s>t-.6&&(e.pos.y=t+s,e.vel.y<0&&(l=Math.max(l,-e.vel.y),e.vel.y=-e.vel.y*e.bounce),e.vel.x*=.82,e.vel.z*=.82,c=!0)}return l>0&&r&&r(l),c}};function $l(e){let t=e>>>0||1;return()=>(t^=t<<13,t>>>=0,t^=t>>>17,t^=t<<5,t>>>=0,t/4294967296)}function eu(e,t,n){let r=document.createElement(`canvas`);return r.width=r.height=e,t(r.getContext(`2d`),e,$l(n)),r}function tu(t,n,r=7){let i=new Ui(eu(t,n,r));return i.wrapS=i.wrapT=e,i.colorSpace=Ie,i.anisotropy=8,i}function nu(e,t,n){e.fillStyle=n,e.fillRect(0,0,t,t)}function ru(e,t,n,r,i,a,o,s=1){e.globalAlpha=s;for(let s=0;s<r;s++){e.fillStyle=i[n()*i.length|0];let r=a+n()*(o-a);e.fillRect(n()*t,n()*t,r,r)}e.globalAlpha=1}function iu(e,t,n,r,i,a){e.strokeStyle=i,e.globalAlpha=a;for(let i=0;i<r;i++){let r=n()*t;e.lineWidth=.5+n()*1.2,e.beginPath(),e.moveTo(r,0),e.bezierCurveTo(r+(n()-.5)*8,t*.33,r+(n()-.5)*8,t*.66,r,t),e.stroke()}e.globalAlpha=1}function au(){let e={};e.grass=tu(256,(e,t,n)=>{nu(e,t,`#4f7e31`),ru(e,t,n,9e3,[`#5b9139`,`#44722a`,`#6aa045`,`#3d6824`,`#78a852`],1,3)},11),e.asphalt=tu(256,(e,t,n)=>{nu(e,t,`#3a3b3e`),ru(e,t,n,8e3,[`#46474a`,`#2f3033`,`#55565a`,`#28292b`],1,2)},12),e.concrete=tu(256,(e,t,n)=>{nu(e,t,`#b7b3a8`),ru(e,t,n,5e3,[`#c2beb3`,`#aaa69b`,`#9f9b90`],1,3,.6),e.strokeStyle=`#8d897f`,e.lineWidth=3,e.strokeRect(0,0,t,t)},13),e.siding=tu(256,(e,t,n)=>{let r=t/8;for(let n=0;n<8;n++){let i=e.createLinearGradient(0,n*r,0,(n+1)*r);i.addColorStop(0,`#f1e2b0`),i.addColorStop(1,`#d9c38b`),e.fillStyle=i,e.fillRect(0,n*r,t,r),e.fillStyle=`#a99159`,e.fillRect(0,(n+1)*r-2,t,2)}ru(e,t,n,1500,[`#e6d6a2`,`#cdb77e`],1,2,.5)},14),e.sidingBlue=tu(256,(e,t,n)=>{let r=t/8;for(let n=0;n<8;n++){let i=e.createLinearGradient(0,n*r,0,(n+1)*r);i.addColorStop(0,`#a9c3d6`),i.addColorStop(1,`#8aa6bc`),e.fillStyle=i,e.fillRect(0,n*r,t,r),e.fillStyle=`#6c879c`,e.fillRect(0,(n+1)*r-2,t,2)}ru(e,t,n,1200,[`#9bb5c9`,`#7f9ab0`],1,2,.5)},15),e.brick=tu(256,(e,t,n)=>{nu(e,t,`#cbc3b5`);let r=t/8,i=t/4,a=[`#9a4631`,`#a8513a`,`#8b3d2b`,`#b05a40`,`#94432f`];for(let t=0;t<8;t++){let o=t%2*i*.5;for(let s=-1;s<5;s++)e.fillStyle=a[n()*a.length|0],e.fillRect(s*i+o+2,t*r+2,i-4,r-4)}ru(e,t,n,2500,[`#7b3526`,`#c06a4f`,`#8e8578`],1,2,.4)},16),e.roof=tu(256,(e,t,n)=>{nu(e,t,`#6e241d`);let r=t/8,i=t/8,a=[`#8a2f26`,`#732620`,`#94372c`,`#7f2a22`];for(let t=0;t<8;t++){let o=t%2*i*.5;for(let s=-1;s<9;s++)e.fillStyle=a[n()*a.length|0],e.fillRect(s*i+o+1,t*r+1,i-2,r-3)}ru(e,t,n,2e3,[`#5e1f19`,`#a4453a`],1,2,.5)},17),e.roofGrey=tu(256,(e,t,n)=>{nu(e,t,`#3c3f45`);let r=t/8,i=t/8,a=[`#4a4e55`,`#43474d`,`#52565e`,`#3f4349`];for(let t=0;t<8;t++){let o=t%2*i*.5;for(let s=-1;s<9;s++)e.fillStyle=a[n()*a.length|0],e.fillRect(s*i+o+1,t*r+1,i-2,r-3)}},18),e.wood=tu(256,(e,t,n)=>{let r=[`#a0703f`,`#94653a`,`#aa7a48`,`#8a5c33`,`#9c6d40`],i=t/4;for(let a=0;a<4;a++){e.fillStyle=r[n()*r.length|0],e.fillRect(a*i,0,i,t);let o=n()*t;e.fillStyle=`#6b4526`,e.fillRect(a*i,o,i,2)}iu(e,t,n,70,`#5e3c20`,.25),e.fillStyle=`#5a3a1f`;for(let n=0;n<4;n++)e.fillRect(n*i,0,2,t)},19),e.darkwood=tu(256,(e,t,n)=>{nu(e,t,`#5b3a22`),iu(e,t,n,90,`#3f2715`,.35),ru(e,t,n,800,[`#6a4529`],1,2,.4)},20),e.tile=tu(128,(e,t)=>{let n=t/4;for(let t=0;t<4;t++)for(let r=0;r<4;r++)e.fillStyle=(r+t)%2?`#3f4c5c`:`#ece8dc`,e.fillRect(r*n,t*n,n,n);e.strokeStyle=`#9c978b`,e.lineWidth=1.5;for(let r=0;r<=4;r++)e.beginPath(),e.moveTo(r*n,0),e.lineTo(r*n,t),e.stroke(),e.beginPath(),e.moveTo(0,r*n),e.lineTo(t,r*n),e.stroke()},21),e.wallpaper=tu(128,(e,t,n)=>{nu(e,t,`#cdd8b4`);for(let n=0;n<t;n+=32)e.fillStyle=`#b9c89a`,e.fillRect(n,0,14,t),e.fillStyle=`#a8b98a`,e.fillRect(n+20,0,2,t);ru(e,t,n,400,[`#c4cfaa`],1,2,.5)},22),e.wallpaper2=tu(128,(e,t)=>{nu(e,t,`#e6d6d9`),e.fillStyle=`#c99aa6`;for(let t=0;t<4;t++)for(let n=0;n<4;n++){let r=n*32+t%2*16+8,i=t*32+16;for(let t=0;t<5;t++){let n=t/5*Math.PI*2;e.beginPath(),e.arc(r+Math.cos(n)*4,i+Math.sin(n)*4,2.5,0,Math.PI*2),e.fill()}}},23),e.wallpaper3=tu(128,(e,t)=>{nu(e,t,`#d9c9a3`),e.strokeStyle=`#c1ad80`,e.lineWidth=2;for(let n=-t;n<t*2;n+=16)e.beginPath(),e.moveTo(n,0),e.lineTo(n+t,t),e.stroke(),e.beginPath(),e.moveTo(n,t),e.lineTo(n+t,0),e.stroke()},24),e.plaster=tu(256,(e,t,n)=>{nu(e,t,`#e9e3d4`),ru(e,t,n,3e3,[`#e1dbcb`,`#f1ebdd`,`#ddd6c5`],1,3,.5)},25),e.fence=tu(256,(e,t,n)=>{let r=t/8,i=[`#c9a46c`,`#c29c63`,`#d0ac75`,`#bb955c`];for(let a=0;a<8;a++)e.fillStyle=i[n()*i.length|0],e.fillRect(a*r,0,r,t),e.fillStyle=`#6e5638`,e.fillRect(a*r,0,3,t);iu(e,t,n,40,`#8b6a40`,.25)},26),e.basement=tu(256,(e,t,n)=>{nu(e,t,`#6b675f`),ru(e,t,n,6e3,[`#75716a`,`#5f5b54`,`#827d74`],1,3,.6),e.globalAlpha=.12;for(let r=0;r<12;r++)e.fillStyle=n()>.5?`#3e3a33`:`#4a4b3a`,e.beginPath(),e.arc(n()*t,n()*t,10+n()*30,0,Math.PI*2),e.fill();e.globalAlpha=1},27),e.carpet=tu(256,(e,t,n)=>{nu(e,t,`#7b3232`),ru(e,t,n,12e3,[`#853838`,`#6e2b2b`,`#8f4040`],1,2)},28),e.carpetBlue=tu(256,(e,t,n)=>{nu(e,t,`#3e4f73`),ru(e,t,n,12e3,[`#46587e`,`#364566`,`#4f6189`],1,2)},29),e.cardboard=tu(128,(e,t,n)=>{nu(e,t,`#b88a55`),ru(e,t,n,800,[`#a97c4a`,`#c79a63`],1,2,.6),e.fillStyle=`#d8c49a`,e.fillRect(0,t*.44,t,t*.12)},30),e.hedge=tu(128,(e,t,n)=>{nu(e,t,`#2f5a22`),ru(e,t,n,3500,[`#3a6d2a`,`#274b1c`,`#4a7f35`,`#20401a`],2,5)},31),e.bark=tu(128,(e,t,n)=>{nu(e,t,`#5a4330`),iu(e,t,n,50,`#3b2b1d`,.6)},32),e.leaves=tu(128,(e,t,n)=>{nu(e,t,`#3f6f2a`),ru(e,t,n,3e3,[`#4d8233`,`#335c22`,`#5c963e`,`#2a4c1c`],2,5)},33),e.vest=tu(128,(e,t)=>{nu(e,t,`#8c6a43`),e.fillStyle=`#a98357`;let n=t/2;for(let t=0;t<2;t++)for(let r=0;r<2;r++){let i=r*n+n/2,a=t*n+n/2;e.beginPath(),e.moveTo(i,a-n/2),e.lineTo(i+n/2,a),e.lineTo(i,a+n/2),e.lineTo(i-n/2,a),e.closePath(),e.fill()}e.strokeStyle=`#e5d7b5`,e.lineWidth=1.5;for(let r=-t;r<t*2;r+=n)e.beginPath(),e.moveTo(r,0),e.lineTo(r+t,t),e.stroke(),e.beginPath(),e.moveTo(r,t),e.lineTo(r+t,0),e.stroke()},34);let t=(e,t)=>{let n=new Ui(eu(256,(e,n,r)=>{nu(e,n,`#f4f1e6`),e.lineCap=`round`,e.lineJoin=`round`;let i=e=>e+(r()-.5)*4,a=(t,n,r)=>{e.strokeStyle=n,e.lineWidth=r,e.beginPath(),e.moveTo(i(t[0][0]),i(t[0][1]));for(let n=1;n<t.length;n++)e.lineTo(i(t[n][0]),i(t[n][1]));e.stroke()};if(t===0)a([[60,150],[60,90],[128,40],[196,90],[196,150],[60,150]],`#c0392b`,5),a([[110,150],[110,115],[146,115],[146,150]],`#2c3e50`,5),a([[70,150],[70,220],[186,220],[186,150]],`#222`,4),e.fillStyle=`#111`,e.fillRect(110,175,36,40),a([[20,230],[236,230]],`#27ae60`,6),a([[200,30],[215,45],[230,30]],`#f1c40f`,4);else{a([[128,70],[128,150]],`#222`,5),a([[128,95],[100,125]],`#222`,5),a([[128,95],[156,125]],`#222`,5),a([[128,150],[108,200]],`#222`,5),a([[128,150],[148,200]],`#222`,5),e.strokeStyle=`#222`,e.lineWidth=5,e.beginPath(),e.arc(128,55,16,0,Math.PI*2),e.stroke();for(let e=70;e<=190;e+=24)a([[e,30],[e,220]],`#7f8c8d`,4);a([[40,240],[90,240]],`#c0392b`,3),e.fillStyle=`#c0392b`,e.font=`bold 28px Comic Sans MS, cursive`,e.fillText(`HELP`,150,245)}},e));return n.colorSpace=Ie,n};e.drawing1=t(40,0),e.drawing2=t(41,1);let n=document.createElement(`canvas`);return n.width=64,n.height=48,e.tvStatic=new Ui(n),e.tvStatic.colorSpace=Ie,e.tvStatic.magFilter=r,e.updateStatic=()=>{let t=n.getContext(`2d`),r=t.createImageData(64,48);for(let e=0;e<r.data.length;e+=4){let t=Math.random()*255|0;r.data[e]=r.data[e+1]=r.data[e+2]=t,r.data[e+3]=255}t.putImageData(r,0,0),e.tvStatic.needsUpdate=!0},e.updateStatic(),e}var ou={low:{label:`Low`,standard:!1,shadows:!1,shadowSize:512,shadowEvery:0,lights:2,maxScale:.85,minScale:.5,aniso:1,fogFar:90},medium:{label:`Medium`,standard:!1,shadows:!0,shadowSize:1024,shadowEvery:3,lights:3,maxScale:1,minScale:.6,aniso:4,fogFar:120},high:{label:`High`,standard:!0,shadows:!0,shadowSize:2048,shadowEvery:1,lights:4,maxScale:1.5,minScale:.7,aniso:8,fogFar:130}};function su(){let e=navigator.userAgent||``,t=navigator.hardwareConcurrency||4,n=navigator.deviceMemory||8;return/CrOS|Android|iPhone|iPad/.test(e)||t<=4||n<=4?`low`:t<=8?`medium`:`high`}function cu(e,t){try{let n=localStorage.getItem(`hn-${e}`);return n===null?t:n}catch{return t}}function lu(e,t){try{localStorage.setItem(`hn-${e}`,String(t))}catch{}}var uu=new Map,du=new Map,fu=!0;function pu(e){return!fu&&e.isMeshStandardMaterial?mu(e):e}function mu(e){let t=uu.get(e);return t||(t=new ma({name:e.name,map:e.map,color:e.color,emissive:e.emissive,emissiveIntensity:e.emissiveIntensity,emissiveMap:e.emissiveMap,vertexColors:e.vertexColors,transparent:e.transparent,opacity:e.opacity,side:e.side,depthWrite:e.depthWrite,fog:e.fog}),t.userData=e.userData,uu.set(e,t),du.set(t,e)),t}function hu(e,t){fu=t,e.traverse(e=>{e.isMesh&&e.material&&(t?e.material=du.get(e.material)||e.material:e.material.isMeshStandardMaterial&&(e.material=mu(e.material)))})}var gu=new pa({vertexColors:!0,roughness:.65});function _u(e){if(e.map||e.transparent||e.side!==0)return!1;let t=e.emissive;return!t||(t.r+t.g+t.b)*e.emissiveIntensity<.05}function vu(e){let t=e.children.filter(e=>e.isMesh);if(t.length<2)return e;let n=new Map;for(let r of t){r.updateMatrix();let t=r.geometry.clone().applyMatrix4(r.matrix);t.index&&(t=t.toNonIndexed());for(let e of Object.keys(t.attributes))e!==`position`&&e!==`normal`&&e!==`uv`&&t.deleteAttribute(e);t.attributes.uv||t.setAttribute(`uv`,new fr(new Float32Array(t.attributes.position.count*2),2));let i=_u(r.material);if(i){let e=r.material.color,n=t.attributes.position.count,i=new Float32Array(n*3);for(let t=0;t<n;t++)i[t*3]=e.r,i[t*3+1]=e.g,i[t*3+2]=e.b;t.setAttribute(`color`,new lr(i,3))}let a=i?gu:r.material;n.has(a)||n.set(a,[]),n.get(a).push(t),e.remove(r)}for(let[t,r]of n){let n=new X(Wl(r,!1),t);n.castShadow=!0,n.receiveShadow=!0,e.add(n)}return e}var yu=(e,t={})=>new pa({color:e,roughness:.7,...t}),bu={red:14034984,blue:2060256,green:2203986,yellow:15909376,purple:9323693},xu={box:{name:`Cardboard Box`,radius:.24,bounce:.15,flat:!0},can:{name:`Soda Can`,radius:.07,bounce:.35},apple:{name:`Apple`,radius:.055,bounce:.3},ball:{name:`Basketball`,radius:.12,bounce:.65},mug:{name:`Mug`,radius:.07,bounce:.2,flat:!0},book:{name:`Book`,radius:.1,bounce:.1,flat:!0},radio:{name:`Radio`,radius:.14,bounce:.15,flat:!0},milk:{name:`Milk Carton`,radius:.09,bounce:.15,flat:!0},duck:{name:`Rubber Duck`,radius:.07,bounce:.5},vase:{name:`Vase`,radius:.1,bounce:.15,flat:!0},wrench:{name:`Wrench`,radius:.1,bounce:.2,flat:!0},keyRed:{name:`Red Key`,radius:.07,bounce:.3,flat:!0,key:`red`},keyBlue:{name:`Blue Key`,radius:.07,bounce:.3,flat:!0,key:`blue`},keyGreen:{name:`Green Key`,radius:.07,bounce:.3,flat:!0,key:`green`},keyYellow:{name:`Yellow Key`,radius:.07,bounce:.3,flat:!0,key:`yellow`},keyPurple:{name:`Purple Key`,radius:.07,bounce:.3,flat:!0,key:`purple`},crowbar:{name:`Crowbar`,radius:.12,bounce:.15,flat:!0,important:!0},plate:{name:`Plate`,radius:.1,bounce:.1,flat:!0},shoe:{name:`Shoe`,radius:.09,bounce:.2,flat:!0},pillow:{name:`Pillow`,radius:.16,bounce:.3,flat:!0},bottle:{name:`Bottle`,radius:.08,bounce:.2}},Su=e=>`key${e[0].toUpperCase()}${e.slice(1)}`;function Cu(e,t){let n=new xn,r=(e,t,r=0,i=0,a=0)=>{let o=new X(e,t);return o.position.set(r,i,a),o.castShadow=!0,n.add(o),o};switch(e){case`box`:{let e=yu(16777215,{map:t.cardboard,roughness:.95});r(new Z(.44,.4,.44),e);break}case`can`:r(new qi(.034,.034,.12,14),yu(12597547,{metalness:.4,roughness:.35})),r(new qi(.03,.034,.01,14),yu(13421772,{metalness:.8,roughness:.3}),0,.065,0);break;case`apple`:r(new ta(.05,14,10),yu(11740702,{roughness:.45})),r(new qi(.004,.004,.03,5),yu(4861723),0,.055,0);break;case`ball`:{r(new ta(.12,18,14),yu(14247966,{roughness:.8}));let e=yu(2236962),t=r(new na(.121,.004,4,32),e);t.rotation.x=Math.PI/2,r(new na(.121,.004,4,32),e);break}case`mug`:{r(new qi(.045,.04,.1,14),yu(3049182,{roughness:.3}));let e=r(new na(.03,.009,6,12),yu(3049182,{roughness:.3}),.05,0,0);e.rotation.y=Math.PI/2;break}case`book`:{let e=[9323693,1482885,12597547,2899536,13849600];r(new Z(.2,.05,.15),yu(e[Math.random()*e.length|0])),r(new Z(.19,.042,.142),yu(16117985),.006,0,0);break}case`radio`:r(new Z(.3,.18,.12),yu(7162945,{roughness:.6})),r(new qi(.05,.05,.01,16),yu(2236962),-.07,0,.062).rotation.x=Math.PI/2,r(new Z(.08,.04,.01),yu(15844367,{emissive:3351040}),.08,.03,.062),r(new qi(.004,.004,.25,5),yu(11184810,{metalness:.9}),.12,.2,0).rotation.z=-.4;break;case`milk`:{r(new Z(.09,.18,.09),yu(16250871)),r(new Z(.092,.06,.092),yu(3049182),0,-.02,0);let e=r(new qi(0,.066,.05,4),yu(16250871),0,.115,0);e.rotation.y=Math.PI/4;break}case`duck`:{let e=yu(16044095,{roughness:.4});r(new ta(.06,12,10),e,0,-.01,0).scale.set(1,.8,1.2),r(new ta(.04,12,10),e,0,.05,.04),r(new Ji(.018,.04,8),yu(15105570),0,.045,.085).rotation.x=Math.PI/2;break}case`vase`:{let e=[];for(let t=0;t<=10;t++){let n=t/10;e.push(new K(.04+Math.sin(n*Math.PI)*.06,n*.26-.13))}r(new Zi(e,16),yu(1752220,{roughness:.25,side:2}));break}case`wrench`:{let e=yu(9807270,{metalness:.85,roughness:.35});r(new Z(.24,.02,.035),e),r(new na(.03,.012,6,12,Math.PI*1.5),e,.14,0,0).rotation.x=Math.PI/2;break}case`crowbar`:{let e=yu(11549230,{metalness:.6,roughness:.4});r(new qi(.014,.014,.6,8),e,0,0,0).rotation.z=Math.PI/2;let t=r(new na(.05,.014,6,12,Math.PI),e,.3,.05,0);t.rotation.z=-Math.PI/2,r(new Z(.06,.012,.03),e,-.32,-.02,0).rotation.z=.5;break}case`plate`:r(new qi(.11,.08,.02,18),yu(16052714,{roughness:.3}));break;case`shoe`:{let e=yu(4861727);r(new Z(.1,.08,.26),e),r(new Z(.1,.06,.1),e,0,.06,-.07),r(new Z(.11,.02,.27),yu(15658734),0,-.045,0);break}case`pillow`:r(new Z(.45,.12,.3),yu(15260100));break;case`bottle`:{let e=yu(3046706,{roughness:.2});r(new qi(.035,.035,.16,12),e),r(new qi(.012,.03,.08,10),e,0,.12,0);break}case`keyRed`:case`keyBlue`:case`keyGreen`:case`keyYellow`:case`keyPurple`:{let t=bu[xu[e].key],i=yu(t,{metalness:.6,roughness:.3,emissive:t,emissiveIntensity:.45}),a=r(new na(.035,.012,8,18),i,-.06,0,0);a.rotation.x=Math.PI/2,r(new Z(.11,.016,.018),i,.03,0,0),r(new Z(.015,.016,.03),i,.07,0,.018),r(new Z(.015,.016,.022),i,.045,0,.014),n.userData.glow=i;break}default:r(new Z(.2,.2,.2),yu(16711935))}let i=n.userData.glow;return vu(n),i&&(n.userData.glowMesh=n.children.find(e=>e.material===i)),n}var wu=1,Tu=class{constructor(e,t,n,r,i,a=0){let o=xu[e];this.id=wu++,this.type=e,this.name=o.name,this.radius=o.radius,this.bounce=o.bounce,this.flat=!!o.flat,this.key=o.key||null,this.important=!!(o.key||o.important),this.container=null,this.homeContainer=null,this.mesh=Cu(e,t),this.mesh.userData.item=this,this.pos=new q(n,r,i),this.vel=new q,this.spin=new q,this.home=new q(n,r,i),this.homeRotY=a,this.mesh.rotation.y=a,this.sleeping=!0,this.sleepTimer=0,this.held=!1,this.thrown=!1,this.consumed=!1,this.mesh.position.copy(this.pos)}resetHome(){this.pos.copy(this.home),this.vel.set(0,0,0),this.mesh.rotation.set(0,this.homeRotY,0),this.sleeping=!0,this.thrown=!1,this.container=this.homeContainer,this.mesh.position.copy(this.pos)}};function Eu(e,t){let n=e.attributes.position,r=e.attributes.normal,i=new Float32Array(n.count*2);for(let e=0;e<n.count;e++){let a=Math.abs(r.getX(e)),o=Math.abs(r.getY(e)),s=Math.abs(r.getZ(e)),c,l;a>=o&&a>=s?(c=n.getZ(e),l=n.getY(e)):o>=a&&o>=s?(c=n.getX(e),l=n.getZ(e)):(c=n.getX(e),l=n.getY(e)),i[e*2]=c/t,i[e*2+1]=l/t}e.setAttribute(`uv`,new lr(i,2))}var Du=class{constructor(){this.buckets=new Map}add(e,t){t.index&&(t=t.toNonIndexed()),t.attributes.normal||t.computeVertexNormals(),e.userData.worldUV!==!1&&Eu(t,e.userData.scale||1);for(let e of Object.keys(t.attributes))e!==`position`&&e!==`normal`&&e!==`uv`&&t.deleteAttribute(e);this.buckets.has(e)||this.buckets.set(e,[]),this.buckets.get(e).push(t)}box(e,t,n,r,i,a,o){let s=new Z(Math.abs(i-t),Math.abs(a-n),Math.abs(o-r));s.translate((t+i)/2,(n+a)/2,(r+o)/2),this.add(e,s)}mesh(e,t,n,r,i,a=0,o=0,s=0,c=1,l=1,u=1){let d=new Kt().compose(new q(n,r,i),new Ct().setFromEuler(new nn(a,o,s)),new q(c,l,u));t.applyMatrix4(d),this.add(e,t)}build(e){let t=[];for(let[n,r]of this.buckets){let i=new X(Wl(r,!1),n);i.castShadow=n.userData.cast!==!1,i.receiveShadow=!0,i.matrixAutoUpdate=!1,i.updateMatrix(),e.add(i),t.push(i)}return t}};function Ou(e,t,n){let[r,i,a]=n,o=(e,t)=>[e,t[1],t[0]],s=[[o(e,r),o(e,a),o(e,i)],[o(t,r),o(t,i),o(t,a)]],c=(n,r)=>{s.push([o(e,n),o(e,r),o(t,r)]),s.push([o(e,n),o(t,r),o(t,n)])};c(r,i),c(i,a),c(a,r);let l=[];for(let e of s)for(let t of e)l.push(...t);let u=new wr;u.setAttribute(`position`,new fr(l,3)),u.computeVertexNormals();let d=u.attributes.position,f=u.attributes.normal,p=(e+t)/2,m=(r[0]+i[0]+a[0])/3,h=(r[1]+i[1]+a[1])/3;for(let e=0;e<d.count;e+=3){let t=(d.getX(e)+d.getX(e+1)+d.getX(e+2))/3-p,n=(d.getY(e)+d.getY(e+1)+d.getY(e+2))/3-h,r=(d.getZ(e)+d.getZ(e+1)+d.getZ(e+2))/3-m;if(t*f.getX(e)+n*f.getY(e)+r*f.getZ(e)<0){let t=d.getX(e+1),n=d.getY(e+1),r=d.getZ(e+1);d.setXYZ(e+1,d.getX(e+2),d.getY(e+2),d.getZ(e+2)),d.setXYZ(e+2,t,n,r)}}return u.computeVertexNormals(),u}function ku(e){let t=e=>{let t=new pa({map:e.map||null,color:e.color??16777215,roughness:e.rough??.9,metalness:e.metal??0,emissive:e.emissive??0,emissiveIntensity:e.emissiveIntensity??1,transparent:!!e.transparent,opacity:e.opacity??1,side:e.side??0,depthWrite:e.depthWrite??!0});return t.userData.scale=e.scale??1,t.userData.worldUV=e.worldUV??!0,t.userData.cast=e.cast??!0,t};return{grass:t({map:e.grass,scale:4,cast:!1}),asphalt:t({map:e.asphalt,scale:4,cast:!1}),concrete:t({map:e.concrete,scale:2}),siding:t({map:e.siding,scale:2}),sidingBlue:t({map:e.sidingBlue,scale:2}),sidingWhite:t({map:e.siding,color:16053492,scale:2}),brick:t({map:e.brick,scale:2}),roof:t({map:e.roof,scale:2}),roofGrey:t({map:e.roofGrey,scale:2}),wood:t({map:e.wood,scale:2.5,rough:.7}),darkwood:t({map:e.darkwood,scale:1.2,rough:.7}),tile:t({map:e.tile,scale:1.2,rough:.4}),wallpaper:t({map:e.wallpaper,scale:1.2}),wallpaper2:t({map:e.wallpaper2,scale:1}),wallpaper3:t({map:e.wallpaper3,scale:1}),plaster:t({map:e.plaster,scale:3}),fence:t({map:e.fence,scale:1.6}),basement:t({map:e.basement,scale:3}),carpet:t({map:e.carpet,scale:2}),carpetBlue:t({map:e.carpetBlue,scale:2}),hedge:t({map:e.hedge,scale:1.5}),cardboard:t({map:e.cardboard,scale:.7}),bark:t({map:e.bark,scale:1}),leaves:t({map:e.leaves,scale:1.5}),trim:t({color:15921126,rough:.6}),white:t({color:15790320,rough:.5}),steel:t({color:12106946,rough:.35,metal:.7}),black:t({color:1776413,rough:.6}),fabricRed:t({color:10173757}),fabricGreen:t({color:5204805}),fabricBlue:t({color:3955338}),fabricBeige:t({color:14207144}),pillow:t({color:16249834}),counter:t({color:14605010,rough:.35}),cabinet:t({color:8231798,rough:.6}),darkGlass:t({color:1911347,rough:.1,metal:.3}),lampGlow:t({color:16774096,emissive:16771504,emissiveIntensity:1.5,cast:!1}),streetLine:t({color:15911244,rough:.8,cast:!1}),carRed:t({color:10365483,rough:.35,metal:.4}),tire:t({color:1381653,rough:.9}),mailbox:t({color:3104138,rough:.5,metal:.3}),toy:t({color:15158332,rough:.5}),toyYellow:t({color:15844367,rough:.5}),rust:t({color:7224095,rough:.9,metal:.3}),drawing1:t({map:e.drawing1,worldUV:!1,rough:1}),drawing2:t({map:e.drawing2,worldUV:!1,rough:1}),tv:t({map:e.tvStatic,worldUV:!1,emissive:16777215,emissiveMap:e.tvStatic,emissiveIntensity:.9}),glass:t({color:12575733,rough:.05,metal:.1,transparent:!0,opacity:.28,depthWrite:!1,cast:!1,side:2}),door:t({map:e.darkwood,scale:1.2,rough:.6,color:16777215}),doorPainted:t({color:15327954,rough:.55}),doorBasement:t({color:4869973,rough:.5,metal:.4}),brass:t({color:13936956,rough:.3,metal:.9}),porcelain:t({color:16185074,rough:.25}),plank:t({map:e.wood,color:14267530,scale:1.5,rough:.8}),lightwood:t({map:e.wood,color:15784112,scale:2,rough:.7}),plant:t({color:4160812,rough:.8}),pot:t({color:11887930,rough:.8}),tvOff:t({color:921362,rough:.2,worldUV:!1}),wallGreen:t({map:e.plaster,color:13228983,scale:3}),wallBlue:t({map:e.plaster,color:12571622,scale:3}),wallPeach:t({map:e.plaster,color:15913656,scale:3}),tileBlue:t({map:e.tile,color:13624319,scale:.8,rough:.35}),wallpaperBlue:t({map:e.wallpaper,color:13031679,scale:1.2})}}var Au=class{constructor(e){this.seed=e>>>0,this.s=this.seed||1}next(){let e=this.s=this.s+1831565813>>>0;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}range(e,t){return e+(t-e)*this.next()}int(e,t){return e+Math.floor(this.next()*(t-e+1))}chance(e){return this.next()<e}pick(e){return e[Math.floor(this.next()*e.length)]}shuffle(e){let t=e.slice();for(let e=t.length-1;e>0;e--){let n=Math.floor(this.next()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t}};function ju(){return Math.random()*9e5+1e5|0}var Mu=2147483647;function Nu(e){let t=String(e||``).trim().replace(/^#/,``);if(!t)return null;if(/^\d+$/.test(t)){let e=Number(t);if(e>=1&&e<=Mu)return e}let n=2166136261;for(let e of t.toLowerCase())n^=e.codePointAt(0),n=Math.imul(n,16777619)>>>0;return 1e5+n%9e5}function Pu(){let e=Number(new URLSearchParams(window.location.search).get(`seed`));return Number.isInteger(e)&&e>=1&&e<=Mu?e:null}var Fu=.3,Iu=3.5,Lu=-2.9,Ru={width:1.25,top:1.3,bottom:6.9,baseEnd:5.95},zu=[`dining`,`study`,`library`,`music`,`workshop`,`den`],Bu=[`bathroom`,`pantry`,`laundry`,`storage`],Vu=[`bedroom`,`playroom`,`study`,`library`,`sewing`,`attic`],Hu=[`bathroom`,`storage`,`nursery`,`closet`],Uu=[`blue`,`green`,`yellow`,`purple`];function Wu(e){let t=new Au(e),n=t.pick([4,5,5]),r=t.pick([3,4,4]),i=-(n*4)/2,a=n*4/2,o=-10-r*4,s=t.int(0,n-1),c={seed:e,nx:n,nz:r,X0:i,X1:a,Z0:o,Z1:-10,sx:s,stairX:i+s*4,rooms:[],grid:[],walls:[[],[]],doors:[],windows:[],extDoors:[],items:[],basementLocks:[]};c.cellX=e=>i+e*4,c.cellZ=e=>o+e*4,c.yard={x0:i-6,x1:a+6,z0:o-8,z1:-6};let l=c.stairX-4>=i?c.stairX-4:c.stairX;c.basement={x0:l,x1:Math.min(a,l+8),z0:o+Ru.baseEnd,z1:Math.min(-10,o+11.5)};for(let e of[0,1])Gu(c,e,t);Ku(c,t);for(let e of[0,1])qu(c,e,t);return Ju(c,t),Yu(c,t),Xu(c,t),Zu(c),c}function Gu(e,t,n){let{nx:r,nz:i,sx:a}=e,o=Array.from({length:r},()=>Array(i).fill(-1)),s=(n,r,i,a,s)=>{let c={id:e.rooms.length,floor:t,i0:n,j0:r,i1:n+i,j1:r+a,x0:e.cellX(n),x1:e.cellX(n+i),z0:e.cellZ(r),z1:e.cellZ(r+a),area:i*a,type:s,doors:[],windows:[]};c.cx=(c.x0+c.x1)/2,c.cz=(c.z0+c.z1)/2;for(let e=n;e<n+i;e++)for(let t=r;t<r+a;t++)o[e][t]=c.id;return e.rooms.push(c),c};s(a,0,1,2,`stairs`);let c=(e,t,n,a)=>{if(e<0||t<0||e+n>r||t+a>i)return!1;for(let r=e;r<e+n;r++)for(let e=t;e<t+a;e++)if(o[r][e]!==-1)return!1;return!0},l=[[2,2],[2,1],[1,2],[2,1],[1,2],[1,1],[1,1],[3,1],[1,3]],u=[];for(let e=0;e<r;e++)for(let t=0;t<i;t++)u.push([e,t]);for(let[e,t]of n.shuffle(u)){if(o[e][t]!==-1)continue;let r=!1;for(let[i,a]of n.shuffle(l)){let o=[];for(let n=0;n<i;n++)for(let r=0;r<a;r++)o.push([e-n,t-r]);for(let[e,t]of n.shuffle(o))if(c(e,t,i,a)){s(e,t,i,a,null),r=!0;break}if(r)break}}e.grid[t]=o}function Ku(e,t){let n=e=>t.shuffle(e).sort((e,t)=>t.area-e.area),r=e.rooms.filter(e=>e.floor===0&&e.type!==`stairs`),i=n(r.filter(e=>e.j0===0))[0]||n(r)[0];i.type=`kitchen`;let a=n(r.filter(t=>t.j1===e.nz&&!t.type))[0]||n(r.filter(e=>!e.type))[0];a&&(a.type=`living`);let o=t.shuffle(zu),s=t.shuffle(Bu);for(let e of r)e.type||=e.area>=2?o.shift()||t.pick(zu):s.shift()||t.pick(Bu);let c=n(e.rooms.filter(e=>e.floor===1&&e.type!==`stairs`));c[0].type=`master`,c[1]&&(c[1].type=c[1].area>=2?`kids`:`nursery`),o=t.shuffle(Vu),s=t.shuffle(Hu);for(let e of c)e.type||=e.area>=2?o.shift()||t.pick(Vu):s.shift()||t.pick(Hu)}function qu(e,t,n){let{nx:r,nz:i}=e,a=e.grid[t],o=e.rooms.find(e=>e.floor===t&&e.type===`stairs`),s=new Map,c=e.walls[t],l=e=>{if(c.push(e),e.exterior)return;let t=`${Math.min(e.lo,e.hi)}-${Math.max(e.lo,e.hi)}`;s.has(t)||s.set(t,{lo:e.lo,hi:e.hi,edges:[]}),s.get(t).edges.push(e)};for(let n=0;n<=r;n++)for(let o=0;o<i;o++){let i=n>0?a[n-1][o]:-1,s=n<r?a[n][o]:-1;if(i===s)continue;let c={floor:t,axis:`z`,c:e.cellX(n),a:e.cellZ(o),b:e.cellZ(o+1),lo:i,hi:s,exterior:i<0||s<0,door:null,windows:[]};c.side=i<0?`W`:s<0?`E`:null,l(c)}for(let n=0;n<=i;n++)for(let o=0;o<r;o++){let r=n>0?a[o][n-1]:-1,s=n<i?a[o][n]:-1;if(r===s)continue;let c={floor:t,axis:`x`,c:e.cellZ(n),a:e.cellX(o),b:e.cellX(o+1),lo:r,hi:s,exterior:r<0||s<0,door:null,windows:[]};c.side=r<0?`N`:s<0?`S`:null,l(c)}let u=e=>{let t=e.lo===o.id||e.hi===o.id;return t&&e.axis===`z`&&e.c===o.x0?null:t&&e.axis===`x`&&e.a===o.x0?[e.a+1.9,e.b-.6]:[e.a+1,e.b-1]},d=new Map,f=e=>{for(;d.get(e)!==e;)e=d.get(e);return e};for(let n of e.rooms)n.floor===t&&d.set(n.id,n.id);let p=r=>{let i=r.edges.filter(e=>u(e));if(!i.length)return!1;let a=n.pick(i),[o,s]=u(a),c={id:e.doors.length,floor:t,axis:a.axis,c:a.c,center:n.range(o,s),width:1,lo:a.lo,hi:a.hi,locks:[],swing:n.chance(.5)?1:-1};return a.door=c,e.doors.push(c),e.rooms[a.lo].doors.push(c),e.rooms[a.hi].doors.push(c),!0},m=n.shuffle([...s.values()]),h=new Set;for(let e of m)f(e.lo)!==f(e.hi)&&p(e)&&(d.set(f(e.lo),f(e.hi)),h.add(e));for(let e of m)!h.has(e)&&n.chance(.3)&&p(e)}function Ju(e,t){let n=e.rooms.filter(e=>e.floor===0),r=(t,n)=>e.walls[0].filter(e=>e.exterior&&e.side===n&&(e.lo===t.id||e.hi===t.id)),i=(n,i,a)=>{let o=t.pick(r(i,a)),s={id:e.doors.length,kind:n,floor:0,axis:`x`,c:o.c,center:t.range(o.a+1,o.b-1),width:n===`front`?1.2:1,room:i.id,locks:[],swing:n===`front`?1:-1};return o.door=s,e.doors.push(s),e.extDoors.push(s),i.doors.push(s),s},a=n.filter(t=>t.j1===e.nz&&t.type!==`stairs`);e.frontDoor=i(`front`,a.find(e=>e.type===`living`)||t.pick(a),`S`);let o=n.filter(e=>e.j0===0&&e.type!==`stairs`);e.backDoor=i(`back`,o.find(e=>e.type===`kitchen`)||t.pick(o),`N`)}function Yu(e,t){for(let n of[0,1])for(let r of e.walls[n]){if(!r.exterior||r.door)continue;let i=e.rooms[r.lo>=0?r.lo:r.hi];if(i.type===`stairs`&&r.side===`W`||!t.chance(n===0?.7:.6))continue;let a=i.type===`bathroom`||i.type===`closet`||i.type===`pantry`,o=a?.8:t.range(1.2,1.8),s=t.range(r.a+o/2+.6,r.b-o/2-.6),c=n===0?a?1.6:.9:a?4.9:4.3,l=n===0?2.6:5.7,u={a:s-o/2,b:s+o/2,bottom:c,top:l,room:i.id,edge:r};r.windows.push(u),i.windows.push(u),e.windows.push(u)}}function Xu(e,t){let n=new Map,r=(e,t,r)=>{n.has(e)||n.set(e,[]),n.has(t)||n.set(t,[]),n.get(e).push({to:t,door:r}),n.get(t).push({to:e,door:r})},i=e.doors.filter(e=>!e.kind);for(let e of i)r(e.lo,e.hi,e);let a=e.rooms.filter(e=>e.type===`stairs`);r(a[0].id,a[1].id,null),r(`out`,e.backDoor.room,null);let o=e=>{let t=new Set([`out`]),r=[`out`];for(;r.length;){let i=r.shift();for(let{to:a,door:o}of n.get(i)||[])t.has(a)||o&&e.has(o)||(t.add(a),r.push(a))}return t},s=e.rooms.length>=16?t.int(2,4):t.int(2,3),c=new Set;for(let e of t.shuffle(i)){if(c.size>=s)break;let t=o(c).size;c.add(e);let n=o(c).size;(n>=t||n-1<3)&&c.delete(e)}let l=[],u=[o(c)],d=new Set(c);for(;d.size;){let e=u[u.length-1],n=[...d].filter(t=>e.has(t.lo)||e.has(t.hi));if(!n.length)break;let r=t.pick(n);l.push(r),d.delete(r),u.push(o(d))}let f=t.shuffle(Uu),p=!1,m=n=>{let r=n>0?u[n-1]:new Set,i=[...u[n]].filter(e=>e!==`out`&&!r.has(e)),a=[...u[n]].filter(e=>e!==`out`),o=t=>t.filter(t=>e.rooms[t].type!==`stairs`),s=o(i).length?o(i):o(a).length?o(a):a;return t.pick(s)},h=(t,n)=>{t.type===`key`?e.items.push({type:`key:${t.color}`,room:m(n)}):p||=(e.items.push({type:`crowbar`,room:m(n)}),!0)};l.forEach((e,n)=>{let r=t.chance(.3)?{type:`boards`}:{type:`key`,color:f.shift()||`blue`};e.locks.push(r),h(r,n)}),e.basementLocks.push({type:`key`,color:`red`}),t.chance(.45)&&e.basementLocks.push({type:`boards`});for(let t of e.basementLocks)h(t,u.length-1);e.lockOrder=l}function Zu(e){let t=[],n=[],r=(e,n,r,i)=>(t.push({id:e,x:n,y:r,z:i}),e),i=(e,t,r=null)=>n.push({a:e,b:t,door:r}),a=e=>e===0?Fu:Iu,{stairX:o,Z0:s,Z1:c}=e,l=e=>`r${e.id}`;for(let t of e.rooms)t.type===`stairs`?r(l(t),o+2.7,a(t.floor),s+4):r(l(t),t.cx,a(t.floor),t.cz);let u=.85;for(let t of e.doors){if(t.kind)continue;let n=a(t.floor),o=t.axis===`x`?[t.center,n,t.c-u]:[t.c-u,n,t.center],s=t.axis===`x`?[t.center,n,t.c]:[t.c,n,t.center],c=t.axis===`x`?[t.center,n,t.c+u]:[t.c+u,n,t.center];r(`d${t.id}a`,...o),r(`d${t.id}`,...s),r(`d${t.id}b`,...c),i(l(e.rooms[t.lo]),`d${t.id}a`),i(`d${t.id}a`,`d${t.id}`,t),i(`d${t.id}`,`d${t.id}b`,t),i(`d${t.id}b`,l(e.rooms[t.hi]))}let d=e.rooms.find(e=>e.floor===0&&e.type===`stairs`),f=e.rooms.find(e=>e.floor===1&&e.type===`stairs`);r(`stairFoot`,o+2.7,Fu,s+7.45),r(`stairBot`,o+.65,Fu,s+7.45),r(`stairTop`,o+.65,Iu,s+.7),r(`upLanding`,o+2.7,Iu,s+.7),r(`landing`,o+2.7,Fu,s+.65),r(`baseGuard`,o+.65,Fu,s+.65),i(l(d),`stairFoot`),i(`stairFoot`,`stairBot`),i(`stairBot`,`stairTop`),i(`stairTop`,`upLanding`),i(`upLanding`,l(f)),i(l(d),`landing`),i(`landing`,`baseGuard`);let p=e.X0-3,m=e.X1+3,h=s-3,g=(s+c)/2;r(`street`,0,0,-1),r(`gate`,0,0,-6.8),r(`ySW`,p,0,-8),r(`yW`,p,0,g),r(`yNW`,p,0,h),r(`yN`,0,0,h),r(`yNE`,m,0,h),r(`yE`,m,0,g),r(`ySE`,m,0,-8),i(`street`,`gate`),i(`gate`,`ySW`),i(`gate`,`ySE`),i(`ySW`,`yW`),i(`yW`,`yNW`),i(`yNW`,`yN`),i(`yN`,`yNE`),i(`yNE`,`yE`),i(`yE`,`ySE`);let _=e.frontDoor;r(`frontIn`,_.center,Fu,c-u),r(`frontDoor`,_.center,Fu,c),r(`frontOut`,_.center,0,c+1.6),i(l(e.rooms[_.room]),`frontIn`),i(`frontIn`,`frontDoor`,_),i(`frontDoor`,`frontOut`,_),i(`frontOut`,`gate`);let v=e.backDoor;r(`backIn`,v.center,Fu,s+u),r(`backDoor`,v.center,Fu,s),r(`backOut`,v.center,0,s-1.3),i(l(e.rooms[v.room]),`backIn`),i(`backIn`,`backDoor`,v),i(`backDoor`,`backOut`,v),i(`backOut`,v.center<0?`yNW`:`yNE`),i(`backOut`,`yN`);let y=[[`baseGuard`,4]];for(let t of e.rooms)y.push([l(t),t.type===`stairs`?1:t.area>=2?3:2]);y.push([`frontOut`,1],[`yNW`,1],[`ySE`,1],[`backOut`,1]),e.nav={nodes:t,edges:n,patrol:y,home:l(d),guard:`baseGuard`}}var Qu=Math.random.bind(Math),$u=new q(0,0,9.5),ed={N:0,S:Math.PI,W:Math.PI/2,E:-Math.PI/2},td=.25,nd=.15,rd=2.2,id={stairs:[`wood`,`wallpaper3`],living:[`wood`,`wallpaper`],kitchen:[`tile`,`plaster`],dining:[`wood`,`wallPeach`],study:[`carpet`,`wallpaper3`],library:[`wood`,`wallGreen`],music:[`lightwood`,`wallpaper2`],workshop:[`basement`,`basement`],den:[`carpetBlue`,`wallpaperBlue`],bathroom:[`tileBlue`,`wallBlue`],pantry:[`tile`,`plaster`],laundry:[`tile`,`wallBlue`],storage:[`basement`,`basement`],master:[`carpetBlue`,`wallpaper`],kids:[`lightwood`,`wallpaper2`],nursery:[`carpet`,`wallPeach`],bedroom:[`carpet`,`wallpaperBlue`],playroom:[`carpetBlue`,`wallpaper2`],sewing:[`wood`,`wallPeach`],attic:[`lightwood`,`plaster`],closet:[`wood`,`plaster`]},ad={kitchen:[`plate`,`mug`,`apple`,`can`,`bottle`,`milk`,`plate`],living:[`book`,`vase`,`radio`,`pillow`,`can`],dining:[`plate`,`vase`,`mug`,`bottle`],study:[`book`,`mug`,`book`],library:[`book`,`book`,`vase`],music:[`book`,`mug`],workshop:[`wrench`,`can`,`box`,`bottle`],den:[`can`,`pillow`,`ball`],bathroom:[`duck`,`bottle`],pantry:[`can`,`milk`,`apple`,`bottle`],laundry:[`shoe`,`bottle`,`box`],storage:[`box`,`box`,`wrench`],master:[`pillow`,`shoe`,`book`],kids:[`duck`,`ball`,`box`,`book`],nursery:[`duck`,`pillow`],bedroom:[`pillow`,`shoe`,`book`],playroom:[`ball`,`duck`,`box`],sewing:[`book`,`mug`,`pillow`],attic:[`box`,`box`,`book`],closet:[`shoe`,`box`]};function od(e,t,n,r,i){let[a,o,s,c]=e,l=0,u=1,d=s-a,f=c-o;for(let[e,s,c,p]of[[a,d,t,r],[o,f,n,i]])if(Math.abs(s)<1e-9){if(e<c||e>p)return!1}else{let t=(c-e)/s,n=(p-e)/s;if(t>n&&([t,n]=[n,t]),l=Math.max(l,t),u=Math.min(u,n),l>u)return!1}return!0}function sd(e,t,n,r,i){if(!i||i.x1<=e||i.x0>=n||i.z1<=t||i.z0>=r)return[[e,t,n,r]];let a=Math.max(e,i.x0),o=Math.min(n,i.x1),s=Math.max(t,i.z0),c=Math.min(r,i.z1),l=[];return s>t&&l.push([e,t,n,s]),c<r&&l.push([e,c,n,r]),a>e&&l.push([e,s,a,c]),o<n&&l.push([o,s,n,c]),l}function cd(e,t,n){let r=Wu(n),i=new Au(n*7919^1540483477),a=au(),o=ku(a),s=new Du,c=[],l=[],u=[],d=[],f=[],p=[],m=[],h=[],g=[],_=new Map,v=(e,n,r,i,a,o,c,l=`wall`)=>(s.box(e,n,r,i,a,o,c),t.add(n,r,i,a,o,c,l)),y=(e,t,n,r,i,a,o)=>s.box(e,t,n,r,i,a,o),{X0:b,X1:x,Z0:S,Z1:C,stairX:w}=r,T=i.pick([o.siding,o.sidingBlue,o.sidingWhite,o.siding]),E=i.pick([o.roof,o.roofGrey]),D=(e,t)=>o[id[r.rooms[e].type][t]],O=e=>e===0?Fu:Iu;function k(e,n,r,i,a,s,c){let u=i-r,d=s-a,f=e===`x`?(r+i)/2:n,p=e===`x`?n:(r+i)/2,m=e===`x`?t.add(r,a,n-.03,i,s,n+.03,`glass`):t.add(n-.03,a,r,n+.03,s,i,`glass`),h={index:l.length,collider:m,broken:!1,center:new q(f,(a+s)/2,p),w:u,h:d,axis:e};m.ref=h,l.push(h);let g=c/2+.03,_=.07;return e===`x`?(y(o.trim,r-_,a,n-g,r,s+_,n+g),y(o.trim,i,a,n-g,i+_,s+_,n+g),y(o.trim,r-_,s,n-g,i+_,s+_,n+g),y(o.trim,r-_-.05,a-.06,n-g-.06,i+_+.05,a,n+g+.06)):(y(o.trim,n-g,a,r-_,n+g,s+_,r),y(o.trim,n-g,a,i,n+g,s+_,i+_),y(o.trim,n-g,s,r-_,n+g,s+_,i+_),y(o.trim,n-g-.06,a-.06,r-_-.05,n+g+.06,a,i+_+.05)),h}let A=new pa({color:13421772,metalness:.9,roughness:.3});function ee(e){let t=new xn,n=new pa({color:e,metalness:.6,roughness:.35,emissive:e,emissiveIntensity:.15}),r=new X(new Z(.13,.12,.05),n),i=new X(new na(.045,.012,6,14,Math.PI),A);return i.position.y=.06,t.add(r,i),t}function j({axis:n,c:r,a:i,b:a,y0:s,h:l,id:u,name:f,swing:p=1,locks:m=[],frontLocked:h=!1,material:g,neighborIgnore:v=!1,planId:y}){let b=a-i,x=new xn,S=n===`x`?0:-Math.PI/2;n===`x`?x.position.set(i,s,r):x.position.set(r,s,i),x.rotation.y=S;let C=new X(new Z(b-.03,l-.02,.06),g||o.doorPainted);C.position.set(b/2,l/2,0),C.castShadow=!0,C.receiveShadow=!0,x.add(C);let w=new ta(.035,10,8);for(let e of[-1,1]){let t=new X(w,o.brass);t.position.set(b-.12,1,e*.06),x.add(t)}let T=0,E=m.map(e=>{let t=[];if(e.type===`key`){for(let n of[-1,1]){let r=ee(bu[e.color]);r.position.set(b-.2,1.25+T*.2,n*.07),x.add(r),t.push(r)}T++}else for(let e of[-1,1])for(let n=0;n<3;n++){let r=new X(new Z(b+.3,.14,.035),o.plank);r.position.set(b/2,.55+n*.6,e*.08),r.rotation.z=(n%2?1:-1)*.13,r.castShadow=!0,x.add(r),t.push(r)}return{...e,meshes:t}});e.add(x);let D=n===`x`?t.add(i,s,r-.05,a,s+l,r+.05,`door`):t.add(r-.05,s,i,r+.05,s+l,a,`door`),O={id:u,name:f,pivot:x,panel:C,collider:D,center:n===`x`?new q((i+a)/2,s,r):new q(r,s,(i+a)/2),locks:E,frontLocked:h,neighborIgnore:v,open:!1,t:0,base:S,swing:p,get locked(){return this.frontLocked||this.locks.length>0},get boarded(){return this.locks.some(e=>e.type===`boards`)},setOpen(e){this.open=e},removeLock(e){for(let t of e.meshes)t.parent.remove(t);this.locks.splice(this.locks.indexOf(e),1)},update(e){let t=+!!this.open;if(this.t===t)return;let n=2.2*e;this.t=this.t<t?Math.min(t,this.t+n):Math.max(t,this.t-n);let r=this.t*this.t*(3-2*this.t);this.pivot.rotation.y=this.base+this.swing*r*Math.PI*.5*.97,this.collider.enabled=this.t<.15}};return D.ref=O,C.userData.door=O,c.push(O),d.push(C),y!==void 0&&_.set(y,O),O}function te(e,t,n,r,i,a,s){let c=s/2+.025,l=.08;e===`x`?(y(o.trim,n-l,i,t-c,n,a+l,t+c),y(o.trim,r,i,t-c,r+l,a+l,t+c),y(o.trim,n-l,a,t-c,r+l,a+l,t+c)):(y(o.trim,t-c,i,n-l,t+c,a+l,n),y(o.trim,t-c,i,r,t+c,a+l,r+l),y(o.trim,t-c,a,n-l,t+c,a+l,r+l))}function M({axis:e,c:n,from:r,to:i,y0:a,y1:o,t:c,lo:l,hi:u,openings:d=[]}){let f=d.slice().sort((e,t)=>e.a-t.a),p=[],m=r;for(let t of f)t.a>m&&p.push([m,t.a,a,o]),t.bottom>a&&p.push([t.a,t.b,a,t.bottom]),t.top<o&&p.push([t.a,t.b,t.top,o]),m=t.b,t.window?k(e,n,t.a,t.b,t.bottom,t.top,c):te(e,n,t.a,t.b,t.bottom,t.top,c),t.door&&j({axis:e,c:n,a:t.a,b:t.b,y0:t.bottom,h:t.top-t.bottom,...t.door});m<i&&p.push([m,i,a,o]);for(let[r,i,a,o]of p)i-r<.005||(e===`x`?(t.add(r,a,n-c/2,i,o,n+c/2),s.box(l,r,a,n-c/2,i,o,n),s.box(u,r,a,n,i,o,n+c/2)):(t.add(n-c/2,a,r,n+c/2,o,i),s.box(l,n-c/2,a,r,n,o,i),s.box(u,n,a,r,n+c/2,o,i)))}t.addHole(b,S,x,C);let N=w+(r.sx===0?td/2:nd/2),P=w+Ru.width,ne={x0:N,x1:P,z0:S+Ru.top,z1:S+Ru.baseEnd},re={x0:N,x1:P,z0:S+Ru.top,z1:S+Ru.bottom};for(let[e,n,r,i]of sd(b,S,x,C,ne))t.add(e,0,n,r,Fu,i,`floor`),y(o.basement,e,0,n,r,Fu-.02,i);for(let[e,n,r,i]of sd(b,S,x,C,re))t.add(e,3.3,n,r,Iu,i,`floor`),y(o.plaster,e,3.3,n,r,Iu-.02,i);v(o.plaster,b,6.3,S,x,6.5,C,`floor`);for(let e of r.rooms){let t=O(e.floor),n=e.floor===0?ne:re;for(let[r,i,a,o]of sd(e.x0,e.z0,e.x1,e.z1,n))y(D(e.id,0),r,t-.02,i,a,t,o)}let ie=(e,t,n)=>`${e}|${t.toFixed(2)}|${n.toFixed(2)}`,ae=new Map,oe=new Map;for(let e of[0,1])for(let t of r.walls[e])(t.axis===`x`?ae:oe).set(ie(e,t.c,t.a),t);let se=e=>e?e.exterior?td:nd:0,ce=(e,t,n)=>Math.max(se(ae.get(ie(e,n,t-4))),se(ae.get(ie(e,n,t)))),F=(e,t,n)=>Math.max(se(oe.get(ie(e,t,n-4))),se(oe.get(ie(e,t,n))));for(let e of[0,1])for(let t of r.walls[e]){let n=t.exterior,r=e===0?n?0:Fu:n?Iu:3.3,i=e===0?n?Iu:3.3:n?6.5:6.3,a=t.a,s=t.b;t.axis===`x`?(a-=F(e,t.a,t.c)/2,s+=F(e,t.b,t.c)/2):(a+=ce(e,t.c,t.a)/2,s-=ce(e,t.c,t.b)/2);let c=[];if(t.door){let n=t.door,r=O(e),i;i=n.kind===`front`?{id:`front`,name:`Front Door`,swing:1,frontLocked:!0,material:o.door,planId:n.id}:n.kind===`back`?{id:`back`,name:`Back Door`,swing:-1,material:o.door,planId:n.id}:{id:`d${n.id}`,name:`Door`,swing:n.swing,locks:n.locks,planId:n.id},c.push({a:n.center-n.width/2,b:n.center+n.width/2,bottom:r,top:r+rd,door:i})}for(let e of t.windows)c.push({a:e.a,b:e.b,bottom:e.bottom,top:e.top,window:!0});let l=t.lo<0?T:D(t.lo,1),u=t.hi<0?T:D(t.hi,1);M({axis:t.axis,c:t.c,from:a,to:s,y0:r,y1:i,t:se(t),lo:l,hi:u,openings:c})}let le=o[id.stairs[1]];for(let e=1;e<=16;e++){let t=S+Ru.bottom-.35*(e-1),n=S+Ru.bottom-.35*e,r=Fu+.2*e;v(o.darkwood,N,r-.2,n,P,r,t,`floor`)}let ue=P+nd/2;M({axis:`z`,c:ue,from:S+1.2,to:S+Ru.bottom,y0:Lu,y1:Fu,t:nd,lo:o.basement,hi:o.basement}),M({axis:`z`,c:ue,from:S+1.2,to:S+Ru.bottom,y0:Fu,y1:3.3,t:nd,lo:le,hi:le}),v(o.basement,N-.15,Lu,S+1.2,N,Fu,S+Ru.baseEnd),v(o.basement,N-.15,Lu,S+1.2,P+nd,Fu,S+1.3),M({axis:`x`,c:S+1.25,from:N,to:P,y0:Fu,y1:3.3,t:.1,lo:le,hi:le,openings:[{a:N+.04,b:P-.04,bottom:Fu,top:Fu+rd,door:{id:`basement`,name:`Basement Door`,swing:1,locks:r.basementLocks,material:o.doorBasement,neighborIgnore:!0}}]}),t.add(P,3.3,S+Ru.top,P+.12,4.45,S+Ru.bottom),t.add(N,3.3,S+Ru.bottom,P+.12,4.45,S+Ru.bottom+.1),y(o.darkwood,P-.01,4.35,S+Ru.top,P+.13,4.45,S+Ru.bottom+.1),y(o.darkwood,N,4.35,S+Ru.bottom-.01,P+.13,4.45,S+Ru.bottom+.1);for(let e=S+Ru.top;e<=S+Ru.bottom;e+=.5)y(o.darkwood,P+.03,Iu,e-.02,P+.09,4.35,e+.02);for(let e=N+.2;e<P;e+=.4)y(o.darkwood,e-.02,Iu,S+Ru.bottom+.02,e+.02,4.35,S+Ru.bottom+.08);for(let e=1;e<=15;e++){let t=S+Ru.top+.31*(e-1),n=S+Ru.top+.31*e;v(o.basement,N,Lu,t,P,Fu-.2*e,n,`floor`)}let I=r.basement;v(o.basement,Math.min(I.x0,N-.2),Lu-.2,S+1.1,Math.max(I.x1,P+.3),Lu,I.z1,`floor`),M({axis:`x`,c:I.z1,from:I.x0-.1,to:I.x1+.1,y0:Lu,y1:0,t:.2,lo:o.basement,hi:o.basement}),M({axis:`x`,c:I.z0,from:I.x0-.1,to:I.x1+.1,y0:Lu,y1:0,t:.2,lo:o.basement,hi:o.basement,openings:[{a:N,b:P,bottom:Lu,top:0}]}),M({axis:`z`,c:I.x0,from:I.z0,to:I.z1,y0:Lu,y1:0,t:.2,lo:o.basement,hi:o.basement}),M({axis:`z`,c:I.x1,from:I.z0,to:I.z1,y0:Lu,y1:0,t:.2,lo:o.basement,hi:o.basement});{let n=Lu,r=I.x0+.1,i=I.z1-.1;t.add(r,n,i-2.1,r+1.4,n+.6,i,`furniture`),y(o.darkwood,r,n,i-2.1,r+1.4,n+.35,i),y(o.pillow,r+.05,n+.35,i-2.05,r+1.35,n+.55,i-.05),y(o.fabricBlue,r+.02,n+.4,i-2.08,r+1.38,n+.6,i-.6),y(o.pillow,r+.15,n+.55,i-.5,r+1.25,n+.68,i-.12);let a=(I.x0+I.x1)/2+1.2;t.add(a-.6,n,i-.7,a+.6,n+.6,i,`furniture`),y(o.darkwood,a-.6,n+.55,i-.7,a+.6,n+.6,i),y(o.black,a-.4,n+.6,i-.6,a+.4,n+1.2,i-.05);let s=new X(new $i(.7,.5),o.tv);s.position.set(a,n+.9,i-.615),s.rotation.y=Math.PI,e.add(s),y(o.fabricRed,r+1.6,n,I.z0+1.2,I.x1-.6,n+.01,i-.8),y(o.toy,r+2.2,n,i-1.8,r+2.5,n+.3,i-1.5),y(o.toyYellow,I.x1-1.5,n,I.z0+1.6,I.x1-1.3,n+.2,I.z0+1.8);for(let[t,i,a]of[[r+1.2,o.drawing1,0],[I.x1-1.4,o.drawing2,.08]]){let r=new X(new $i(.8,.8),i);r.position.set(t,n+1.7,I.z0+.11),r.rotation.z=a,e.add(r)}let c=(I.x0+I.x1)/2,l=(I.z0+I.z1)/2;y(o.lampGlow,c-.1,-.25,l-.1,c+.1,-.05,l+.1),f.push({pos:new q(c,-.5,l),color:16766362,intensity:10,distance:12,decay:1.6,flicker:!0}),f.push({pos:new q((N+P)/2,-1,S+3.5),color:16761466,intensity:3,distance:6,decay:1.8,flicker:!1})}let de=6.5,fe=(C-S)/2+.6,pe=de+fe*.42,me=Math.atan2(pe-de,fe),he=Math.hypot(pe-de,fe)+.1,ge=(S+C)/2;s.mesh(E,new Z(x-b+1.2,.18,he),0,(de+pe)/2+.05,ge+fe/2,me,0,0),s.mesh(E,new Z(x-b+1.2,.18,he),0,(de+pe)/2+.05,ge-fe/2,-me,0,0);for(let e of[b-td/2,x+td/2-.2])s.add(T,Ou(e,e+.2,[[C+td/2,de],[S-td/2,de],[ge,pe-.05]]));let _e=i.range(b+2,x-3);v(o.brick,_e,7,ge-3.5,_e+1,pe+1,ge-2.5);let ve=r.frontDoor.center;v(o.concrete,ve-1.6,0,C+td/2,ve+1.6,.15,C+1.2),y(o.darkwood,ve-1.8,2.7,C+td/2,ve+1.8,2.85,C+1.4);let ye=r.backDoor.center;v(o.concrete,ye-1,0,S-1,ye+1,.15,S-td/2),y(o.concrete,-.8,0,-7.6,.8,.02,-5.2),y(o.concrete,Math.min(0,ve)-.8,0,C+1.2,Math.max(0,ve)+.8,.02,-7.6);let be=new Map(r.nav.nodes.map(e=>[e.id,e])),xe=[[],[]];for(let e of r.nav.edges){let t=be.get(e.a),n=be.get(e.b);Math.abs(t.y-n.y)>1||xe[+(t.y>2)].push([t.x,t.z,n.x,n.z])}function Se(e,t){let n=(n,r)=>{switch(t){case`N`:return[e.x0+n,e.z0+r];case`S`:return[e.x0+n,e.z1-r];case`W`:return[e.x0+r,e.z0+n];default:return[e.x1-r,e.z0+n]}};return{box:(e,t,r,i,a,o,s,c=!1)=>{let[l,u]=n(t,r),[d,f]=n(a,o),p=Math.min(l,d),m=Math.max(l,d),h=Math.min(u,f),g=Math.max(u,f);c?v(e,p,i,h,m,s,g,`furniture`):y(e,p,i,h,m,s,g)},map:n,w:t===`N`||t===`S`?e.x1-e.x0:e.z1-e.z0,d:t===`N`||t===`S`?e.z1-e.z0:e.x1-e.x0}}let Ce=(e,t,n,r,i,a,o={})=>{let[s,c]=n.map(i,a),l={type:e,room:t.room.id,stand:new q(s,t.y,c),heading:ed[r]+Math.PI,...o};return g.push(l),l},we=(e,t,n,r,i)=>{let[a,o]=t.map(n,r);e.surface(a,i,o)};class Te{constructor(e){this.room=e,this.y=O(e.floor);let t=.14;this.bx0=e.x0+t,this.bx1=e.x1-t,this.bz0=e.z0+t,this.bz1=e.z1-t,this.rects=[],this.tall=[],this.pics=[],this.spots=[],this.keepouts=e.doors.map(e=>{let t=e.width/2+.45;return e.axis===`x`?[e.center-t,e.c-1.25,e.center+t,e.c+1.25]:[e.c-1.25,e.center-t,e.c+1.25,e.center+t]}),this.windows=e.windows.map(e=>({side:e.edge.side,a:e.a,b:e.b}))}free(e,t,n,r,i,a){if(e<this.bx0-1e-6||n>this.bx1+1e-6||t<this.bz0-1e-6||r>this.bz1+1e-6)return!1;let o=.08;for(let[i,a,s,c]of[...this.rects,...this.keepouts])if(e<s+o&&n>i-o&&t<c+o&&r>a-o)return!1;let s=.5;for(let i of xe[this.room.floor])if(od(i,e-s,t-s,n+s,r+s))return!1;if(i){let i=a===`N`||a===`S`?[e,n]:[t,r];for(let e of this.windows)if(e.side===a&&i[0]<e.b+.15&&i[1]>e.a-.15)return!1}return!0}againstWall(e,t,n=!1,r=[`N`,`S`,`W`,`E`]){for(let a=0;a<30;a++){let a=i.pick(r),o=a===`N`||a===`S`,s=o?this.bx0:this.bz0,c=(o?this.bx1:this.bz1)-e;if(c<s)continue;let l=i.range(s,c),u;if(u=a===`N`?[l,this.bz0,l+e,this.bz0+t]:a===`S`?[l,this.bz1-t,l+e,this.bz1]:a===`W`?[this.bx0,l,this.bx0+t,l+e]:[this.bx1-t,l,this.bx1,l+e],this.free(...u,n,a))return this.rects.push(u),n&&this.tall.push({side:a,r:u}),{x0:u[0],z0:u[1],x1:u[2],z1:u[3],side:a}}return null}inMiddle(e,t){for(let n=0;n<30;n++){let n=i.range(this.bx0+.7,this.bx1-.7-e),r=i.range(this.bz0+.7,this.bz1-.7-t),a=[n,r,n+e,r+t];if(this.free(...a,!1))return this.rects.push(a),{x0:a[0],z0:a[1],x1:a[2],z1:a[3],side:`N`}}return null}floorSpot(){for(let e=0;e<20;e++){let e=i.range(this.bx0+.3,this.bx1-.3),t=i.range(this.bz0+.3,this.bz1-.3);if(this.rects.every(([n,r,i,a])=>e<n-.3||e>i+.3||t<r-.3||t>a+.3))return{x:e,y:this.y,z:t}}return{x:this.room.cx,y:this.y,z:this.room.cz}}surface(e,t,n){this.spots.push({x:e,y:t,z:n,used:!1})}surfaceRow(e,t,n=2){let r=e.side===`N`||e.side===`S`;for(let i=0;i<n;i++){let a=(i+.5)/n;this.surface(r?e.x0+(e.x1-e.x0)*a:(e.x0+e.x1)/2,t,r?(e.z0+e.z1)/2:e.z0+(e.z1-e.z0)*a)}}}function Ee(e,t){let n=e.againstWall(t,.62);if(!n)return;let r=Se(n,n.side);r.box(o.cabinet,0,0,e.y,r.w,.58,e.y+.85,!0),r.box(o.counter,0,0,e.y+.85,r.w,.62,e.y+.9);for(let t=.3;t<r.w-.3;t+=.6)r.box(o.brass,t,.58,e.y+.7,t+.12,.6,e.y+.73);r.w>1.4&&(r.box(o.steel,r.w/2-.35,.1,e.y+.86,r.w/2+.35,.5,e.y+.905),Ce(`dishes`,e,r,n.side,r.w/2,1.04)),e.surfaceRow(n,e.y+.9,3)}function De(e){let t=e.againstWall(.7,.62);if(!t)return;let n=Se(t,t.side);n.box(o.white,0,0,e.y,n.w,n.d,e.y+.9,!0),n.box(o.black,.05,.05,e.y+.9,n.w-.05,n.d-.05,e.y+.92),n.box(o.black,.1,n.d,e.y+.25,n.w-.1,n.d+.01,e.y+.7),Ce(`cook`,e,n,t.side,n.w/2,n.d+.42)}function Oe(n,r,i,a,s,c,l={}){let u=n.againstWall(r,i,a>.95,l.sides);if(!u)return null;let f=Se(u,u.side),m=n.y,h=.04;f.box(s,0,0,m,f.w,h,m+a),f.box(s,0,0,m,h,f.d,m+a),f.box(s,f.w-h,0,m,f.w,f.d,m+a),f.box(s,0,0,m+a-h,f.w,f.d,m+a),f.box(s,0,0,m,f.w,f.d,m+.06),a>1.2&&f.box(s,h,0,m+a*.55,f.w-h,f.d-.02,m+a*.55+.03);let g=t.add(u.x0,m,u.z0,u.x1,m+a,u.z1,`furniture`),_=new xn,v=0,y=1;u.side===`N`?(_.position.set(u.x0,m,u.z1+.02),y=-1):u.side===`S`?(_.position.set(u.x0,m,u.z0-.02),y=1):u.side===`W`?(_.position.set(u.x1+.02,m,u.z0),v=-Math.PI/2,y=1):(_.position.set(u.x0-.02,m,u.z0),v=-Math.PI/2,y=-1),_.rotation.y=v;let b=new X(new Z(f.w-.02,a-.02,.03),c);b.position.set(f.w/2,a/2,0),b.castShadow=!0;let x=new X(new ta(.025,8,6),o.brass),S=u.side===`N`||u.side===`W`?1:-1;x.position.set(f.w-.08,Math.min(a*.6,1.1),.03*S*(v?-1:1)),_.add(b,x),e.add(_);let[C,w]=f.map(f.w/2,f.d/2),T={kind:`cupboard`,name:l.name||`Cupboard`,pivot:_,panel:b,collider:g,open:!1,t:0,item:null,spot:{x:C,y:m+.06,z:w},update(e){let t=+!!this.open;if(this.t===t)return;this.t=this.t<t?Math.min(1,this.t+e*3):Math.max(0,this.t-e*3);let n=this.t*this.t*(3-2*this.t);this.pivot.rotation.y=v+y*n*Math.PI*.55}};return g.container=T,b.userData.container=T,d.push(b),p.push(T),a<=1.2&&n.surface(C,m+a,w),T}function ke(n,r=`Chest`,i=o.darkwood){let a=n.againstWall(.9,.5);if(!a)return null;let s=Se(a,a.side),c=n.y,l=.48,u=.04;s.box(i,0,0,c,s.w,u,c+l),s.box(i,0,s.d-u,c,s.w,s.d,c+l),s.box(i,0,0,c,u,s.d,c+l),s.box(i,s.w-u,0,c,s.w,s.d,c+l),s.box(i,0,0,c,s.w,s.d,c+.05);let f=t.add(a.x0,c,a.z0,a.x1,c+l,a.z1,`furniture`),m=new xn,[h,g]=s.map(s.w/2,0);m.position.set(h,c+l,g);let _=new X(a.side===`N`||a.side===`S`?new Z(s.w,.05,s.d):new Z(s.d,.05,s.w),i);_.castShadow=!0;let v={N:[0,.025,s.d/2],S:[0,.025,-s.d/2],W:[s.d/2,.025,0],E:[-s.d/2,.025,0]}[a.side];_.position.set(...v),m.add(_),e.add(m);let[y,b]=s.map(s.w/2,s.d/2),x={kind:`chest`,name:r,pivot:m,panel:_,collider:f,open:!1,t:0,item:null,spot:{x:y,y:c+.05,z:b},update(e){let t=+!!this.open;if(this.t===t)return;this.t=this.t<t?Math.min(1,this.t+e*3):Math.max(0,this.t-e*3);let n=this.t*this.t*(3-2*this.t)*1.9;a.side===`N`?m.rotation.x=-n:a.side===`S`?m.rotation.x=n:a.side===`W`?m.rotation.z=n:m.rotation.z=-n}};return f.container=x,_.userData.container=x,d.push(_),p.push(x),x}function Ae(t){let n=t.againstWall(1.2,.62,!0);if(!n)return;let r=Se(n,n.side),i=2.1;r.box(o.darkwood,0,0,t.y,r.w,r.d-.03,t.y+i,!0),r.box(o.darkwood,0,r.d-.04,t.y+i-.08,r.w,r.d,t.y+i);let[a,s]=r.map(r.w/2,r.d-.02),c=new xn;c.position.set(a,t.y,s),c.rotation.y=ed[n.side],e.add(c);let l=r.w/2-.01,u=[],f=[-1,1].map(e=>{let t=new xn;t.position.set(e*(r.w/2),.05,0);let n=new X(new Z(l,1.96,.03),o.darkwood);n.position.set(-e*(l/2),1.96/2,.015),n.castShadow=!0;let i=new X(new Z(.03,.22,.03),o.brass);return i.position.set(-e*(l-.07),1,.045),t.add(n,i),c.add(t),u.push(n,i),{pv:t,sign:e}}),[p,h]=r.map(r.w/2,r.d+.6),[g,_]=r.map(r.w/2,r.d-.25),v={panels:u,out:new q(p,t.y,h),inside:new q(g,t.y,_),yaw:ed[n.side]+Math.PI,t:0,target:0,setVisible(e){for(let t of u)t.visible=e},update(e){if(this.t===this.target)return;this.t=this.t<this.target?Math.min(1,this.t+e*5):Math.max(0,this.t-e*5);let t=this.t*this.t*(3-2*this.t);for(let e of f)e.pv.rotation.y=e.sign*t*1.75}};for(let e of u)e.userData.hide=v,d.push(e);m.push(v)}function je(e,n,r,i,a=o.darkwood,s=0,c=!1){let l=s?.55:0,u=c?e.inMiddle(n+l*2,r+l*2):e.againstWall(n+l*2,r+l);if(!u)return null;let d=c||u.side===`N`||u.side===`S`,f=(d?n:r)/2,p=(d?r:n)/2,m=(u.x0+u.x1)/2,h=(u.z0+u.z1)/2;!c&&s&&(u.side===`N`&&(h=u.z0+p),u.side===`S`&&(h=u.z1-p),u.side===`W`&&(m=u.x0+f),u.side===`E`&&(m=u.x1-f));let g=e.y;t.add(m-f,g,h-p,m+f,g+i,h+p,`furniture`),y(a,m-f,g+i-.05,h-p,m+f,g+i,h+p);let _=.06;for(let[e,t]of[[m-f,h-p],[m+f-_,h-p],[m-f,h+p-_],[m+f-_,h+p-_]])y(a,e,g,t,e+_,g+i-.05,t+_);let v=(e,n,r,i)=>{let a=.21;y(o.darkwood,e-a,g+.42,n-a,e+a,g+.47,n+a);for(let[t,r]of[[-.21,-.21],[.16999999999999998,-.21],[-.21,.16999999999999998],[.16999999999999998,.16999999999999998]])y(o.darkwood,e+t,g,n+r,e+t+.04,g+.42,n+r+.04);i?y(o.darkwood,e-a,g+.47,i>0?n+a-.04:n-a,e+a,g+.95,i>0?n+a:n-a+.04):y(o.darkwood,r>0?e+a-.04:e-a,g+.47,n-a,r>0?e+a:e-a+.04,g+.95,n+a),t.add(e-a,g,n-a,e+a,g+.47,n+a,`furniture`)};if(s&&d){let e=c||u.side===`N`,t=c||u.side===`S`;e&&(v(m-f*.45,h+p+.3,0,1),s>1&&v(m+f*.45,h+p+.3,0,1)),t&&(v(m-f*.45,h-p-.3,0,-1),s>1&&v(m+f*.45,h-p-.3,0,-1))}else if(s){let e=u.side===`W`?1:-1;v(m+e*(f+.3),h,e,0)}return e.surface(d?m-f*.4:m,g+i,d?h:h-p*.4),e.surface(d?m+f*.4:m,g+i,d?h:h+p*.4),u}function L(e,t){let n=e.againstWall(2.1,.9);if(!n)return;let r=Se(n,n.side);r.box(t,0,0,e.y,r.w,r.d,e.y+.45,!0),r.box(t,0,0,e.y,r.w,.28,e.y+1,!0),r.box(t,0,0,e.y,.2,r.d,e.y+.7),r.box(t,r.w-.2,0,e.y,r.w,r.d,e.y+.7),r.box(o.fabricBeige,.25,.3,e.y+.45,r.w/2-.02,r.d-.05,e.y+.58),r.box(o.fabricBeige,r.w/2+.02,.3,e.y+.45,r.w-.25,r.d-.05,e.y+.58),we(e,r,r.w*.3,.6,e.y+.58);let[i,a]=r.map(r.w*.65,.5),s=Ce(`tv`,e,r,n.side,r.w*.65,r.d+.5,{sit:new q(i,e.y,a)});s.heading=ed[n.side]}function Me(e,t){let n=e.againstWall(.9,.9);if(!n)return;let r=Se(n,n.side);r.box(t,0,0,e.y,r.w,r.d,e.y+.45,!0),r.box(t,0,0,e.y,r.w,.22,e.y+.95),r.box(t,0,0,e.y,.15,r.d,e.y+.65),r.box(t,r.w-.15,0,e.y,r.w,r.d,e.y+.65);let[i,a]=r.map(r.w/2,.45),o=Ce(`read`,e,r,n.side,r.w/2,r.d+.45,{sit:new q(i,e.y,a)});o.heading=ed[n.side]}function Ne(e,n=1.4){let r=e.againstWall(n,.4,!0);if(!r)return;let a=Se(r,r.side),s=2.1;a.box(o.darkwood,0,0,e.y,a.w,.04,e.y+s,!0),a.box(o.darkwood,0,0,e.y,.05,a.d,e.y+s),a.box(o.darkwood,a.w-.05,0,e.y,a.w,a.d,e.y+s),a.box(o.darkwood,0,0,e.y+s-.05,a.w,a.d,e.y+s),t.add(r.x0,e.y,r.z0,r.x1,e.y+s,r.z1,`furniture`);let c=[o.fabricRed,o.fabricGreen,o.fabricBlue,o.fabricBeige,o.toyYellow];for(let t=0;t<4;t++){let n=e.y+.05+t*.5;a.box(o.darkwood,0,0,n-.03,a.w,a.d,n);let r=.08;for(;r<a.w-.15;){let e=i.range(.04,.09);if(i.chance(.12)){r+=.2;continue}a.box(i.pick(c),r,.05,n,r+e,a.d-.03,n+i.range(.2,.34)),r+=e+.01}}}function Pe(e,t=!0){return je(e,i.range(1.1,1.5),.65,.76,o.darkwood,+!!t)}function R(e,t,n){let r=e.againstWall(n,2.1);if(!r)return null;let i=Se(r,r.side),a=e.y;i.box(o.darkwood,0,0,a,i.w,i.d,a+.35,!0),i.box(o.pillow,.05,.05,a+.35,i.w-.05,i.d-.05,a+.55,!0),i.box(t,.02,.6,a+.4,i.w-.02,i.d-.02,a+.6),i.box(o.pillow,.15,.1,a+.55,i.w-.15,.45,a+.68),i.box(o.darkwood,0,0,a,i.w,.06,a+1.1),we(e,i,i.w/2,1.3,a+.6);let[s,c]=i.map(i.w/2,2.05);return Ce(`nap`,e,i,r.side,i.w/2,i.d+.45,{lie:new q(s,a+.78,c),lieHeading:ed[r.side]}),r}function Fe(e){let t=e.againstWall(1.7,.75);if(t){let n=Se(t,t.side);n.box(o.porcelain,0,0,e.y,n.w,n.d,e.y+.55,!0),n.box(o.tileBlue,.08,.08,e.y+.54,n.w-.08,n.d-.08,e.y+.56)}let n=e.againstWall(.45,.7);if(n){let t=Se(n,n.side);t.box(o.porcelain,.05,.2,e.y,t.w-.05,t.d,e.y+.42,!0),t.box(o.porcelain,0,0,e.y+.4,t.w,.2,e.y+.85),Ce(`pee`,e,t,n.side,t.w/2,t.d+.35)}let r=e.againstWall(.6,.45);if(r){let t=Se(r,r.side);t.box(o.porcelain,0,0,e.y+.7,t.w,t.d,e.y+.85,!0),t.box(o.porcelain,.2,0,e.y,t.w-.2,.2,e.y+.7),t.box(o.darkGlass,.05,0,e.y+1.2,t.w-.05,.02,e.y+1.8),we(e,t,t.w/2,t.d/2,e.y+.85)}}function z(e){let t=e.againstWall(.65,.65);if(!t)return;let n=Se(t,t.side);n.box(o.white,0,0,e.y,n.w,n.d,e.y+.9,!0),n.box(o.darkGlass,.15,n.d,e.y+.3,n.w-.15,n.d+.01,e.y+.65),we(e,n,n.w/2,n.d/2,e.y+.9),Ce(`laundry`,e,n,t.side,n.w/2,n.d+.42)}function Ie(e){let n=e.againstWall(i.range(1.6,2.2),.7);if(!n)return;let r=Se(n,n.side);r.box(o.darkwood,0,0,e.y+.85,r.w,r.d,e.y+.92);for(let t of[.05,r.w-.12])r.box(o.darkwood,t,.05,e.y,t+.07,r.d-.05,e.y+.85);t.add(n.x0,e.y,n.z0,n.x1,e.y+.92,n.z1,`furniture`),r.box(o.plank,.1,0,e.y+1.2,r.w-.1,.03,e.y+1.9);for(let t=.3;t<r.w-.3;t+=.35)r.box(o.steel,t,.03,e.y+1.4+i.range(0,.3),t+.04,.06,e.y+1.7);e.surfaceRow(n,e.y+.92,2),Ce(`hammer`,e,r,n.side,r.w/2,r.d+.42)}function B(e){let t=i.range(.5,.8),n=e.againstWall(t,t);if(!n)return;let r=Se(n,n.side);r.box(o.cardboard,0,0,e.y,r.w,r.d,e.y+t,!0),i.chance(.5)&&r.box(o.cardboard,.08,.08,e.y+t,r.w-.08,r.d-.08,e.y+t*1.8,!0)}function Le(e){let t=e.againstWall(1.5,.62,!0);if(!t)return;let n=Se(t,t.side);n.box(o.black,0,0,e.y,n.w,.4,e.y+1.25,!0),n.box(o.black,0,.4,e.y+.65,n.w,.62,e.y+.75,!0),n.box(o.white,.05,.42,e.y+.75,n.w-.05,.6,e.y+.78);for(let t=.1;t<n.w-.1;t+=.08)n.box(o.black,t,.45,e.y+.78,t+.03,.55,e.y+.8);we(e,n,n.w/2,.2,e.y+1.25);let[r,i]=n.map(n.w/2,n.d+.3);Ce(`piano`,e,n,t.side,n.w/2,n.d+.55,{sit:new q(r,e.y,i)})}function Re(e){let n=e.againstWall(.45,.45);if(!n)return;let r=(n.x0+n.x1)/2,i=(n.z0+n.z1)/2;s.mesh(o.pot,new qi(.2,.15,.4,10),r,e.y+.2,i),s.mesh(o.plant,new Xi(.35,0),r,e.y+.75,i),t.add(n.x0,e.y,n.z0,n.x1,e.y+.4,n.z1,`furniture`)}function ze(e){let n=e.againstWall(1.3,.75);if(!n)return;let r=Se(n,n.side);r.box(o.lightwood,0,0,e.y+.3,r.w,r.d,e.y+.36),r.box(o.pillow,.04,.04,e.y+.36,r.w-.04,r.d-.04,e.y+.45);for(let t=0;t<r.w;t+=.1){let n=Math.min(t,r.w-.03);r.box(o.lightwood,n,0,e.y,n+.03,.03,e.y+1),r.box(o.lightwood,n,r.d-.03,e.y,n+.03,r.d,e.y+1)}t.add(n.x0,e.y,n.z0,n.x1,e.y+1,n.z1,`furniture`)}function Be(t){let n=t.againstWall(1.4,.5);if(!n)return;let r=Se(n,n.side);r.box(o.darkwood,0,0,t.y,r.w,r.d,t.y+.55,!0),r.box(o.black,.25,.1,t.y+.55,r.w-.25,.4,t.y+1.1);let[i,a]=r.map(r.w/2,.405),s=new X(new $i(.8,.46),o.tvOff);s.position.set(i,t.y+.83,a),s.rotation.y={N:0,S:Math.PI,W:Math.PI/2,E:-Math.PI/2}[n.side],e.add(s);let c={kind:`tv`,name:`TV`,mesh:s,on:!1,pos:new q(i,t.y+.8,a),timer:0,offMat:o.tvOff,onMat:o.tv};s.userData.appliance=c,d.push(s),h.push(c)}function Ve(t){let n=t.spots.find(e=>!e.used);if(!n)return;n.used=!0;let r=new X(new Z(.34,.2,.14),o.darkwood);r.position.set(n.x,n.y+.1,n.z),r.rotation.y=i.range(-.5,.5),r.castShadow=!0,e.add(r);let a={kind:`radio`,name:`Radio`,mesh:r,on:!1,pos:r.position.clone(),timer:0};r.userData.appliance=a,d.push(r),h.push(a)}function He(e,t){let n=(e.bx1-e.bx0)*i.range(.4,.6),r=(e.bz1-e.bz0)*i.range(.4,.6),a=(e.bx0+e.bx1)/2,o=(e.bz0+e.bz1)/2;y(t,a-n/2,e.y,o-r/2,a+n/2,e.y+.01,o+r/2)}function Ue(e,t){let n=[o.fabricBlue,o.fabricGreen,o.toyYellow,o.fabricRed,o.drawing1];for(let r=0;r<t;r++)for(let t=0;t<10;t++){let t=i.pick([`N`,`S`,`W`,`E`]),r=t===`N`||t===`S`,a=i.range(.5,1),s=(r?e.bx0:e.bz0)+.2,c=(r?e.bx1:e.bz1)-.2-a;if(c<s)continue;let l=i.range(s,c),u=([n,r,i,a])=>t===`N`?r<e.bz0+.5:t===`S`?a>e.bz1-.5:t===`W`?n<e.bx0+.5:i>e.bx1-.5,d=([e,t,n,i])=>r?l<n&&l+a>e:l<i&&l+a>t;if(e.windows.some(e=>e.side===t&&l<e.b+.2&&l+a>e.a-.2)||e.tall.some(e=>e.side===t&&d(e.r))||e.keepouts.some(e=>d(e)&&u(e))||e.pics.some(e=>e.side===t&&l<e.b+.3&&l+a>e.a-.3))continue;let f=t===`N`?{x0:l,z0:e.bz0-.08,x1:l+a,z1:e.bz0}:t===`S`?{x0:l,z0:e.bz1,x1:l+a,z1:e.bz1+.08}:t===`W`?{x0:e.bx0-.08,z0:l,x1:e.bx0,z1:l+a}:{x0:e.bx1,z0:l,x1:e.bx1+.08,z1:l+a};e.pics.push({side:t,a:l,b:l+a});let p=Se(f,t),m=a*i.range(.6,.9),h=e.y+1.9;p.box(o.darkwood,0,.02,h-m/2-.04,p.w,.05,h+m/2+.04),p.box(i.pick(n),.04,.05,h-m/2,p.w-.04,.06,h+m/2);break}}let We=new Map;for(let e of r.rooms){let t=new Te(e);We.set(e.id,t);let n=e.type===`stairs`?w+2.7:e.cx,r=e.type===`stairs`?S+4:e.cz,a=e.floor===0?3.3:6.3;if(y(o.lampGlow,n-.18,a-.12,r-.18,n+.18,a,r+.18),f.push({pos:new q(n,a-.3,r),color:16769712,intensity:e.area>=2?9:6,distance:13,decay:1.6,flicker:!1}),e.type===`stairs`)continue;let s=i.pick([o.fabricGreen,o.fabricRed,o.fabricBlue,o.fabricBeige]),c=e.area>=2;switch(e.type){case`living`:L(t,s),Me(t,s),c&&Me(t,s),Be(t),je(t,1,.6,.45,o.darkwood,0,!0),i.chance(.6)&&Ne(t),i.chance(.5)&&Oe(t,1.2,.5,.9,o.darkwood,o.darkwood,{name:`Sideboard`}),Re(t),He(t,o.fabricRed);break;case`kitchen`:Ee(t,i.range(2,3.2)),c&&Ee(t,i.range(1.4,2.4)),De(t),Oe(t,.8,.72,1.9,o.white,o.white,{name:`Fridge`}),Oe(t,1,.6,.9,o.cabinet,o.cabinet,{name:`Cabinet`}),je(t,1.3,.9,.76,o.darkwood,2,c),i.chance(.5)&&Ve(t);break;case`dining`:je(t,1.8,1,.76,o.darkwood,2,!0),Oe(t,1.4,.5,.95,o.darkwood,o.darkwood,{name:`Sideboard`}),i.chance(.5)&&Oe(t,1,.5,1.9,o.darkwood,o.darkwood,{name:`Cabinet`}),Re(t);break;case`study`:case`sewing`:Pe(t),Ne(t),c&&Ne(t),Me(t,s),Oe(t,1,.5,1,o.darkwood,o.darkwood,{name:`Filing Cabinet`}),Ve(t);break;case`library`:for(let e=0;e<4;e++)Ne(t,i.range(1.2,1.8));Me(t,s),Me(t,s),Pe(t,!1),He(t,o.fabricGreen);break;case`music`:Le(t),Ne(t),Me(t,s),ke(t,`Chest`),Ve(t);break;case`workshop`:Ie(t),c&&Ie(t),B(t),Oe(t,1,.55,1.9,o.steel,o.steel,{name:`Tool Locker`}),ke(t,`Toolbox`,o.rust),Ve(t);break;case`den`:L(t,s),Be(t),Me(t,s),ke(t,`Chest`),Ae(t);break;case`bathroom`:Fe(t),Oe(t,.6,.35,.9,o.white,o.white,{name:`Medicine Cabinet`});break;case`pantry`:Ne(t,1.2),Ne(t,1.2),B(t),Oe(t,.8,.5,.9,o.cabinet,o.cabinet,{name:`Cabinet`});break;case`laundry`:z(t),z(t),Oe(t,.9,.5,.9,o.white,o.white,{name:`Cabinet`}),B(t);break;case`storage`:case`attic`:case`closet`:B(t),B(t),c&&B(t),ke(t,`Old Trunk`),Ae(t),i.chance(.5)&&Ne(t);break;case`master`:case`bedroom`:R(t,e.type===`master`?o.fabricRed:s,e.type===`master`?1.8:1.4),Oe(t,.5,.45,.6,o.darkwood,o.darkwood,{name:`Nightstand`}),e.type===`master`&&Oe(t,.5,.45,.6,o.darkwood,o.darkwood,{name:`Nightstand`}),Ae(t),Oe(t,1.2,.5,1,o.darkwood,o.darkwood,{name:`Dresser`}),c&&Me(t,s);break;case`kids`:case`playroom`:e.type===`kids`&&R(t,o.fabricBlue,1.2),ke(t,`Toy Chest`,o.toy),Ae(t),Pe(t),Be(t),He(t,o.carpetBlue);break;case`nursery`:ze(t),Oe(t,1,.5,1,o.lightwood,o.lightwood,{name:`Dresser`}),ke(t,`Toy Chest`,o.toyYellow);break;default:B(t),ke(t,`Chest`)}Ue(t,i.int(1,3))}for(let e of i.shuffle(r.rooms.filter(e=>e.type!==`stairs`)).slice(0,3))g.push({type:`sweep`,room:e.id,stand:new q(e.cx,O(e.floor),e.cz),heading:i.range(0,6.28)});for(let e of g){if(e.type!==`tv`)continue;let t=r.rooms[e.room];e.app=h.find(e=>e.kind===`tv`&&e.pos.x>t.x0&&e.pos.x<t.x1&&e.pos.z>t.z0&&e.pos.z<t.z1&&Math.abs(e.pos.y-O(t.floor))<2)||null}let Ge=s.build(e),Ke=(t,n,r,o,s=i.range(0,Math.PI*2))=>{let c=new Tu(t,a,n,0,o,s);return c.pos.y=r+c.radius,c.home.copy(c.pos),c.mesh.position.copy(c.pos),e.add(c.mesh),u.push(c),c},qe=e=>{let t=i.shuffle(e.spots).find(e=>!e.used);return t?(t.used=!0,t):e.floorSpot()};for(let e of p){let t=e.spot,n=r.rooms.find(e=>t.x>e.x0&&t.x<e.x1&&t.z>e.z0&&t.z<e.z1&&Math.abs(O(e.floor)-t.y)<1);e.room=n?n.id:-1}let Je=e=>p.filter(t=>!t.item&&t.room===e.id),V=(e,t)=>{t.item=e,e.container=t,e.homeContainer=t};for(let e of r.items){let t=r.rooms[e.room],n=We.get(t.id),a=e.type===`crowbar`?`crowbar`:Su(e.type.split(`:`)[1]),o=Je(t);if(o.length&&i.chance(.6)){let e=i.pick(o);V(Ke(a,e.spot.x,e.spot.y,e.spot.z),e)}else{let e=qe(n);Ke(a,e.x,e.y,e.z)}}for(let e of r.rooms){if(e.type===`stairs`)continue;let t=We.get(e.id),n=ad[e.type]||[`box`,`book`],r=i.int(1,e.area>=2?4:2);for(let e=0;e<r;e++){let e=qe(t);Ke(i.pick(n),e.x,e.y,e.z)}let a=n.filter(e=>e!==`box`&&e!==`pillow`).concat([`book`]);for(let t of Je(e))i.chance(.45)&&V(Ke(i.pick(a),t.spot.x,t.spot.y,t.spot.z),t)}Ke(`box`,2,0,7.6,.3),Ke(`box`,-2.6,0,7.4,-.2),Ke(`box`,-3.4,0,8.6,.8),Ke(`can`,2.9,.8,10),Ke(`apple`,3.3,.8,9.8),Ke(`can`,3.65,.8,10.2),Ke(`ball`,-1.5,0,10.2);let H=new Du,U=(e,t,n,r,i,a,o)=>H.box(e,t,n,r,i,a,o),Ye=(e,n,r,i,a,o,s,c=`wall`)=>(H.box(e,n,r,i,a,o,s),t.add(n,r,i,a,o,s,c)),W=r.yard,Xe=1.2;Ye(o.fence,W.x0,0,W.z1-.04,-1.5,Xe,W.z1+.04),Ye(o.fence,1.5,0,W.z1-.04,W.x1,Xe,W.z1+.04),Ye(o.fence,W.x0-.04,0,W.z0,W.x0+.04,Xe,W.z1),Ye(o.fence,W.x1-.04,0,W.z0,W.x1+.04,Xe,W.z1),Ye(o.fence,W.x0,0,W.z0-.04,W.x1,Xe,W.z0+.04);for(let e of[W.x0,-1.5,1.5,W.x1])U(o.darkwood,e-.08,0,W.z1-.08,e+.08,1.3499999999999999,W.z1+.08);U(o.grass,-70,-.1,-70,70,0,S),U(o.grass,-70,-.1,C,70,0,70),U(o.grass,-70,-.1,S,b,0,C),U(o.grass,x,-.1,S,70,0,C),U(o.asphalt,-70,0,-3.5,70,.01,3.5);for(let e=-69;e<70;e+=4)U(o.streetLine,e,.01,-.07,e+2,.015,.07);Ye(o.concrete,-70,0,-5.2,70,.12,-3.5,`floor`),Ye(o.concrete,-70,0,3.5,70,.12,5.2,`floor`),U(o.concrete,-.8,0,5.2,.8,.02,12.5),Ye(o.brick,-7,0,13,7,3.4,21),H.mesh(o.roofGrey,new Z(15.2,.18,Math.hypot(2.3,4.6)+.1),0,4.55,15.2,-Math.atan2(2.3,4.6),0,0),H.mesh(o.roofGrey,new Z(15.2,.18,Math.hypot(2.3,4.6)+.1),0,4.55,18.8,Math.atan2(2.3,4.6),0,0),H.add(o.brick,Ou(-7,-6.9,[[13,3.4],[21,3.4],[17,5.65]])),H.add(o.brick,Ou(6.9,7,[[13,3.4],[21,3.4],[17,5.65]])),U(o.door,-.55,.15,12.94,.55,2.3,13);for(let e of[-4.5,4.5])U(o.trim,e-1.05,1.05,12.93,e+1.05,2.55,13),U(o.darkGlass,e-.95,1.15,12.92,e+.95,2.45,12.95);Ye(o.concrete,-1.6,0,12,1.6,.15,13),Ye(o.white,2.5,0,9.5,4,.8,10.5,`furniture`),Ye(o.hedge,-7,0,11.5,-2,1,12.3),Ye(o.hedge,2,0,11.5,7,1,12.3),Ye(o.carRed,-12,.3,1.2,-7.8,1.1,3,`furniture`),U(o.carRed,-11.2,1.1,1.3,-8.6,1.7,2.9),U(o.darkGlass,-11.1,1.15,1.28,-8.7,1.62,2.92);for(let e of[-11.2,-8.6])for(let t of[1.2,3])H.mesh(o.tire,new qi(.35,.35,.25,14),e,.35,t,Math.PI/2,0,0);U(o.darkwood,2.3,0,-5.45,2.4,1,-5.35),Ye(o.mailbox,2.15,1,-5.65,2.55,1.3,-5.15);for(let[e,n]of[[-14,4.6],[14,4.6],[-18,-4.6],[18,-4.6]])H.mesh(o.black,new qi(.07,.1,4.2,8),e,2.1,n),t.add(e-.1,0,n-.1,e+.1,4.2,n+.1),U(o.lampGlow,e-.2,4.1,n-.2,e+.2,4.35,n+.2);function Ze(e,n,r=1){H.mesh(o.bark,new qi(.18*r,.26*r,3*r,8),e,1.5*r,n),t.add(e-.25*r,0,n-.25*r,e+.25*r,3*r,n+.25*r),H.mesh(o.leaves,new Xi(1.6*r,1),e,3.6*r,n),H.mesh(o.leaves,new Xi(1.2*r,1),e+.8*r,3.1*r,n+.4*r),H.mesh(o.leaves,new Xi(1.1*r,1),e-.7*r,3.3*r,n-.5*r)}let Qe=0;for(let e=0;e<60&&Qe<4;e++){let e=i.range(W.x0+1.2,W.x1-1.2),t=i.range(W.z0+1.2,W.z1-1.5);e>b-2&&e<x+2&&t>S-2&&t<C+3||Math.abs(e)<2.5&&t>-9||xe[0].some(n=>od(n,e-1,t-1,e+1,t+1))||(Ze(e,t,i.range(.9,1.2)),Qe++)}Ze(-9,9.5),Ze(9.5,8.5,1.1);for(let e=-36;e<=36;e+=9)Ze(e+2,-37,1.3),Ze(e-1,27,1.2);for(let e=-30;e<=22;e+=9)Ze(-36,e,1.2),Ze(36,e+3,1.3);function $e(e,t,n,r,i,a,s){Ye(i,e-n/2,0,t-r/2,e+n/2,5.5,t+r/2);let c=r/2+.5,l=2.4,u=Math.atan2(l,c),d=Math.hypot(l,c)+.1;H.mesh(a,new Z(n+.8,.18,d),e,6.7,t+c/2,u,0,0),H.mesh(a,new Z(n+.8,.18,d),e,6.7,t-c/2,-u,0,0);let f=5.5+r/2*l/c;H.add(i,Ou(e-n/2,e-n/2+.1,[[t-r/2,5.5],[t+r/2,5.5],[t,f]])),H.add(i,Ou(e+n/2-.1,e+n/2,[[t-r/2,5.5],[t+r/2,5.5],[t,f]]));let p=t+(r/2+.02)*s,[m,h]=s>0?[p-.04,p+.02]:[p-.02,p+.04];U(o.door,e-.55,0,m,e+.55,2.2,h);for(let t of[-n/4,n/4])U(o.darkGlass,e+t-.9,1.2,m,e+t+.9,2.5,h),U(o.darkGlass,e+t-.9,3.4,m,e+t+.9,4.7,h)}let et=Math.max(27,W.x1+8);$e(-et,-17,12,10,o.sidingBlue,o.roofGrey,1),$e(et,-17,12,10,o.sidingWhite,o.roof,1),$e(-25,17,12,9,o.sidingWhite,o.roofGrey,-1),$e(25,17,12,9,o.sidingBlue,o.roof,-1),t.add(-40,0,-42,-38,10,32),t.add(38,0,-42,40,10,32),t.add(-40,0,-42,40,10,-40),t.add(-40,0,30,40,10,32),U(o.hedge,-38.5,0,-40.5,38.5,2,-39.5),U(o.hedge,-38.5,0,29.5,38.5,2,30.5),U(o.hedge,-38.5,0,-40.5,-37.5,2,30.5),U(o.hedge,37.5,0,-40.5,38.5,2,30.5);let tt=ve+(ve+4<x-.5?2.6:-4.1);U(o.darkwood,tt,0,C+.13,tt+1.5,.18,C+.6);for(let t=0;t<5;t++){let n=[15158332,15844367,10181046,16748465,16777215][t];H.mesh(o.plant,new qi(.015,.015,.3,4),tt+.2+t*.28,.3,C+.37);let r=new X(new Xi(.08,0),new pa({color:n,roughness:.6}));r.position.set(tt+.2+t*.28,.48,C+.37),e.add(r)}if(g.push({type:`water`,room:-1,stand:new q(tt+.75,0,C+1.35),heading:Math.PI}),g.push({type:`mailbox`,room:-1,stand:new q(2.35,0,-6.55),heading:0}),!g.some(e=>e.type===`pee`)){let e=be.get(`yNW`);g.push({type:`pee`,room:-1,stand:new q(e.x-1.8,0,e.z-1.8),heading:Math.atan2(-1,-1)})}let G=new xn,nt=new pa({color:12597547,roughness:.5,metalness:.3}),rt=new pa({color:1776411,roughness:.8}),it=new X(new Z(.55,.25,.6),nt);it.position.y=.2,G.add(it);for(let[e,t]of[[-.28,-.22],[.28,-.22],[-.28,.22],[.28,.22]]){let n=new X(new qi(.1,.1,.05,10),rt);n.rotation.z=Math.PI/2,n.position.set(e,.1,t),G.add(n)}let at=new X(new Z(.5,.04,.04),rt);at.position.set(0,.95,-.6),G.add(at);for(let e of[-.24,.24]){let t=new X(new Z(.03,.03,.95),rt);t.position.set(e,.62,-.38),t.rotation.x=.85,G.add(t)}G.traverse(e=>{e.castShadow=!0});let ot=[`ySE`,`yE`,`yNE`,`yN`,`yNW`,`yW`,`ySW`].map(e=>be.get(e)).map(e=>new q(e.x,0,e.z)),st=ot[0];G.position.set(st.x,0,st.z-.95),G.rotation.y=Math.PI,e.add(G),g.push({type:`mow`,room:-1,mower:G,stand:new q(st.x,0,st.z),heading:Math.PI,route(){let e=0;for(let t=1;t<ot.length;t++)ot[t].distanceTo(G.position)<ot[e].distanceTo(G.position)&&(e=t);let t=e+4<ot.length?1:-1,n=[];for(let r=1;r<=4;r++)n.push(ot[e+t*r]);return n}}),Ge.push(...H.build(e));let ct=new La(13625087,9077362,1.1);e.add(ct);let lt=new no(16773590,2.6);lt.position.set(22,38,14),lt.target.position.set(0,0,-12),lt.castShadow=!0,lt.shadow.mapSize.set(2048,2048);let ut=lt.shadow.camera;ut.left=-30,ut.right=30,ut.top=30,ut.bottom=-30,ut.near=5,ut.far=110,lt.shadow.bias=-4e-4,lt.shadow.normalBias=.03,e.add(lt,lt.target);let dt=new Kt,ft=new wi(new Z(1,1,.02),o.glass,l.length),pt=new wi(new Z(.04,1,.04),o.trim,l.length),mt=new wi(new Z(1,.04,.04),o.trim,l.length);ft.renderOrder=2;let ht=new Ct,gt=new q;for(let e of l)ht.setFromAxisAngle(new q(0,1,0),e.axis===`z`?Math.PI/2:0),ft.setMatrixAt(e.index,dt.compose(e.center,ht,gt.set(e.w,e.h,1))),pt.setMatrixAt(e.index,dt.compose(e.center,ht,gt.set(1,e.h,1))),mt.setMatrixAt(e.index,dt.compose(e.center,ht,gt.set(e.w,1,1))),e.hide=()=>{dt.makeScale(0,0,0);for(let t of[ft,pt,mt])t.setMatrixAt(e.index,dt),t.instanceMatrix.needsUpdate=!0};for(let t of[ft,pt,mt])t.frustumCulled=!1,e.add(t);let _t=[],vt=0;function yt(t){for(;_t.length>t;)e.remove(_t.pop());for(;_t.length<t;){let t=new $a(16777215,0,10,1.6);t.userData.lamp=null,e.add(t),_t.push(t)}vt=0}let bt=10,xt=f.slice();function St(e,t){if(vt-=e,vt<=0){vt=.2;let e=e=>(e.pos.x-t.x)**2+(e.pos.z-t.z)**2+((e.pos.y-t.y)*4)**2;xt.sort((t,n)=>e(t)-e(n)),_t.forEach((e,t)=>{let n=xt[t];e.userData.lamp=n,e.position.copy(n.pos),e.color.setHex(n.color),e.distance=n.distance,e.decay=n.decay})}let n=t.y<0||t.x>b-.3&&t.x<x+.3&&t.z>S-.3&&t.z<C+.3;for(let e of _t){let t=e.userData.lamp;e.intensity=!n||!t?0:t.flicker?bt:t.intensity}}let K={...r.nav,edges:r.nav.edges.map(e=>({...e,door:e.door?_.get(e.door.id):null}))},wt=0,Tt=0;function J(e,t){for(let t of c)t.update(e);for(let t of p)t.update(e);for(let t of m)t.update(e);wt-=e,wt<=0&&t&&(t.y<.6||h.some(e=>e.on&&e.kind===`tv`))&&(a.updateStatic(),wt=.07),Tt-=e,Tt<=0&&(bt=Qu()<.15?.6:8+Qu()*4,Tt=.05+Qu()*.12),t&&St(e,t);let n=.35+.3*Math.sin(performance.now()*.004);for(let e of u){let t=e.key&&e.mesh.userData.glowMesh;t&&(t.material.emissiveIntensity=n)}}return{plan:r,textures:a,materials:o,doors:c,windows:l,items:u,containers:p,hideSpots:m,appliances:h,stations:g,staticMeshes:Ge,dynamicMeshes:d,sun:lt,navData:K,yard:r.yard,basement:r.basement,house:{x0:b,x1:x,z0:S,z1:C},textureList:Object.values(a).filter(e=>e&&e.isTexture),setLightSlots:yt,update:J,doorById:e=>c.find(t=>t.id===e)}}var ld=e=>e.kind!==`door`&&e.kind!==`box`,ud=new q,dd=new q,fd=class{constructor(e,t){this.physics=e,this.nodes=new Map,this.edges=t.edges;for(let e of t.nodes)this.nodes.set(e.id,{id:e.id,pos:new q(e.x,e.y,e.z),links:[]});for(let e of t.edges)this.nodes.get(e.a).links.push({to:e.b,door:e.door}),this.nodes.get(e.b).links.push({to:e.a,door:e.door})}pos(e){return this.nodes.get(e).pos}has(e){return this.nodes.has(e)}clear(e,t){for(let n of[.55,1.4])if(ud.set(e.x,e.y+n,e.z),dd.set(t.x,t.y+n,t.z),this.physics.segmentBlocked(ud,dd,ld))return!1;return!0}clearWide(e,t,n=.34){if(!this.clear(e,t))return!1;let r=t.x-e.x,i=t.z-e.z,a=Math.hypot(r,i)||1,o=-i/a*n,s=r/a*n;for(let n of[-1,1])if(!this.clear({x:e.x+o*n,y:e.y,z:e.z+s*n},{x:t.x+o*n,y:t.y,z:t.z+s*n}))return!1;return!0}approachTo(e,t=9){let n=null,r=t*t;for(let t of this.nodes.values()){if(Math.abs(t.pos.y-e.y)>.8)continue;let i=t.pos.distanceToSquared(e);i<r&&this.clearWide(t.pos,e)&&(n=t.id,r=i)}return n}nearest(e,t=!0){let n=null,r=1/0;for(let i of this.nodes.values()){if(Math.abs(i.pos.y-e.y)>1.4)continue;let a=i.pos.distanceToSquared(e);a<r&&(!t||this.clear(e,i.pos))&&(n=i,r=a)}return n?n.id:t?this.nearest(e,!1)||this.nearestAny(e):null}nearestAny(e){let t=null,n=1/0;for(let r of this.nodes.values()){let i=r.pos.distanceToSquared(e);i<n&&(t=r,n=i)}return t.id}path(e,t){if(e===t)return[e];let n=new Map([[e,0]]),r=new Map,i=new Set([e]);for(;i.size;){let e=null,a=1/0;for(let t of i)n.get(t)<a&&(a=n.get(t),e=t);if(i.delete(e),e===t)break;let o=this.nodes.get(e);for(let{to:t,door:s}of o.links){if(s&&s.boarded)continue;let c=a+o.pos.distanceTo(this.nodes.get(t).pos);c<(n.get(t)??1/0)&&(n.set(t,c),r.set(t,e),i.add(t))}}if(!n.has(t))return null;let a=[t],o=t;for(;r.has(o);)o=r.get(o),a.unshift(o);return a}pathToward(e,t){let n=new Set([e]),r=[e],i=e,a=1/0;for(;r.length;){let e=r.shift(),o=this.nodes.get(e).pos,s=Math.hypot(o.x-t.x,o.z-t.z)+Math.abs(o.y-t.y)*3;s<a&&(i=e,a=s);for(let{to:t,door:i}of this.nodes.get(e).links)i&&i.boarded||n.has(t)||(n.add(t),r.push(t))}return this.path(e,i)}validate(){let e=[];for(let t of this.edges){let n=this.pos(t.a),r=this.pos(t.b);Math.abs(n.y-r.y)>1||this.clear(n,r)||e.push(`${t.a} -> ${t.b}`)}return e}},pd=1.7,md=1.05,hd=1.6,gd=.6,_d=10,vd=30,yd=1.14,bd=.95,xd=class{constructor(e,t,n){this.camera=e,this.physics=t,this.sound=n,this.ch={pos:new q,vel:new q,radius:.3,height:pd,stepHeight:.45,onGround:!0},this.keys=new Set,this.yaw=0,this.pitch=0,this.sensitivity=.0022,this.crouching=!1,this.sprinting=!1,this.eyeH=hd,this.camY=0,this.stepAcc=0,this.bob=0,this.held=null,this.hidden=null,this.camOffset=new q,this.roll=0,this.moving=!1,this.vr=null,this.body={standH:pd,standEye:hd,walk:3.7,sprint:6.2,canCrouch:!0}}setBody(e){Object.assign(this.body,e),e.radius&&(this.ch.radius=e.radius),this.ch.height=this.body.standH,this.eyeH=this.body.standEye}get vrLift(){return this.body.standEye-hd}get pos(){return this.ch.pos}eye(e=new q){return this.vr?this.vr.headWorld(e):e.set(this.ch.pos.x,this.ch.pos.y+this.eyeH,this.ch.pos.z)}facing(){return this.vr?this.vr.look():{yaw:this.yaw,pitch:this.pitch}}forward(e=new q){return this.camera.getWorldDirection(e)}spawn(e,t=0){this.ch.pos.copy(e),this.ch.vel.set(0,0,0),this.yaw=t,this.pitch=0,this.camY=e.y+this.eyeH,this.crouching=!1,this.ch.height=this.body.standH,this.eyeH=this.body.standEye,this.camOffset.set(0,0,0),this.roll=0,this.syncCamera(0)}look(e,t){this.yaw-=e*this.sensitivity,this.pitch-=t*this.sensitivity,this.pitch=St.clamp(this.pitch,-1.5,1.5)}update(e,t){let n=this.keys,r=2.2*e;n.has(`ArrowLeft`)&&(this.yaw+=r),n.has(`ArrowRight`)&&(this.yaw-=r),n.has(`ArrowUp`)&&(this.pitch=Math.min(1.5,this.pitch+r)),n.has(`ArrowDown`)&&(this.pitch=Math.max(-1.5,this.pitch-r));let i=this.vr?this.vr.input:null,a=this.body;a.canCrouch&&(i?i.crouch||this.vr.headHeight()<1.15:n.has(`KeyC`)||n.has(`ControlLeft`)||n.has(`ControlRight`))?this.crouching=!0:this.crouching&&!this.physics.blockedAbove(this.ch,a.standH)&&(this.crouching=!1),this.ch.height=this.crouching?md:a.standH;let o=this.crouching?bd:a.standEye;this.eyeH+=(o-this.eyeH)*Math.min(1,e*12);let s=i?-i.moveY:+!!n.has(`KeyW`)-!!n.has(`KeyS`),c=i?i.moveX:+!!n.has(`KeyD`)-!!n.has(`KeyA`),l=i?this.vr.headYaw():this.yaw,u=Math.sin(l),d=Math.cos(l),f=-u*s+d*c,p=-d*s-u*c,m=Math.hypot(f,p);m>1&&(f/=m,p/=m),this.sprinting=(i?i.sprint&&m>.3:(n.has(`ShiftLeft`)||n.has(`ShiftRight`))&&s>0)&&!this.crouching;let h=this.crouching?1.9:this.sprinting?a.sprint:a.walk,g=i?i.jump:n.has(`Space`),_=!i;if(g&&this.ch.onGround&&(!this.crouching||_)){i&&(i.jump=!1),this.ch.vel.y=5,this.ch.onGround=!1;let e=Math.hypot(this.ch.vel.x,this.ch.vel.z);if(_&&this.crouching&&e>1.5&&(-u*this.ch.vel.x-d*this.ch.vel.z)/e<-.35){let t=Math.min(vd,e*yd+.4)/e;this.ch.vel.x*=t,this.ch.vel.z*=t}_&&Math.hypot(this.ch.vel.x,this.ch.vel.z)>a.sprint*1.15&&t(this.ch.pos,5)}if(_&&!this.ch.onGround){if(m>.01){let t=h*Math.min(1,m),n=f/m,r=p/m,i=gd-(this.ch.vel.x*n+this.ch.vel.z*r);if(i>0){let a=Math.min(i,_d*t*e);this.ch.vel.x+=n*a,this.ch.vel.z+=r*a}}let t=Math.hypot(this.ch.vel.x,this.ch.vel.z);t>vd&&(this.ch.vel.x*=vd/t,this.ch.vel.z*=vd/t)}else{let t=this.ch.onGround?14:3,n=Math.min(1,t*e);this.ch.vel.x+=(f*h-this.ch.vel.x)*n,this.ch.vel.z+=(p*h-this.ch.vel.z)*n}this.physics.moveCharacter(this.ch,e),this.ch.landingSpeed>5&&(this.sound.land(this.ch.landingSpeed),t(this.ch.pos,Math.min(12,this.ch.landingSpeed)));let v=Math.hypot(this.ch.vel.x,this.ch.vel.z);if(this.moving=v>.5,this.ch.onGround&&this.moving){this.stepAcc+=v*e,this.bob+=v*e*2.2;let n=this.sprinting?2.1:this.crouching?1.3:1.7;if(this.stepAcc>n){this.stepAcc=0;let e=this.ch.pos.y>.2||this.ch.pos.y<-.5;this.crouching||this.sound.footstep(e,this.sprinting),this.sprinting&&t(this.ch.pos,4.5)}}this.syncCamera(e)}syncCamera(e){if(this.vr){this.vr.placeRig();return}let t=this.ch.pos.y+this.eyeH;e===0||Math.abs(t-this.camY)>.8?this.camY=t:this.camY+=(t-this.camY)*Math.min(1,e*18);let n=this.moving&&this.ch.onGround?this.sprinting?.05:.03:0,r=Math.sin(this.bob*2)*n;this.camera.position.set(this.ch.pos.x,this.camY+r,this.ch.pos.z).add(this.camOffset),this.camera.rotation.set(this.pitch,this.yaw,this.roll,`YXZ`)}},Sd=(e,t={})=>new pa({color:e,roughness:.6,...t});function Cd(e){let t=new xn,n=(e,n,r=0,i=0,a=0,o=0,s=0,c=0)=>{let l=new X(e,n);l.position.set(r,i,a),l.rotation.set(o,s,c),l.castShadow=!0,t.add(l)};switch(e){case`plate`:n(new qi(.12,.09,.02,16),Sd(16052714),0,0,.08,Math.PI/2);break;case`spatula`:n(new qi(.012,.012,.3,6),Sd(2236962),0,-.1,.08,.6),n(new Z(.08,.1,.01),Sd(10066329,{metalness:.8}),0,-.25,.18,.6);break;case`book`:n(new Z(.22,.03,.3),Sd(8072486),.18,-.02,.12,.2),n(new Z(.21,.035,.29),Sd(16117985),.18,-.005,.12,.2);break;case`hammer`:n(new qi(.015,.015,.32,6),Sd(9132587),0,-.05,.12,Math.PI/2),n(new Z(.05,.05,.14),Sd(7829367,{metalness:.8}),0,-.05,.28,0,0,0);break;case`broom`:n(new qi(.015,.015,1.3,6),Sd(11569232),0,-.45,.1),n(new Z(.28,.18,.07),Sd(14271098),0,-1.12,.1);break;case`can`:n(new qi(.09,.1,.2,12),Sd(4165455,{metalness:.4}),0,-.12,.12),n(new qi(.012,.02,.25,6),Sd(4165455,{metalness:.4}),0,-.12,.3,1.1);break;case`letters`:n(new Z(.2,.005,.12),Sd(16250866),0,-.02,.1,.4),n(new Z(.2,.005,.12),Sd(15260864),.02,-.01,.11,.35)}return vu(t),t}var wd=e=>{e.legs[0].rotation.x=-1.45,e.legs[1].rotation.x=-1.45,e.body.position.y=-.45},Td={pee:{label:`using the toilet`,dur:[6,9],sound:[`trickle`,.65],pose(e,t){e.arms[0].rotation.x=e.arms[1].rotation.x=-.35,e.arms[0].rotation.z=.25,e.arms[1].rotation.z=-.25,e.head.rotation.x=t%5<3?.3:-.25}},dishes:{label:`doing the dishes`,dur:[10,16],prop:`plate`,hand:1,sound:[`splash`,.9],pose(e,t){e.torso.rotation.x=.15,e.arms[0].rotation.x=-1+Math.sin(t*9)*.15,e.arms[1].rotation.x=-1-Math.sin(t*9)*.1,e.head.rotation.x=.35}},cook:{label:`cooking`,dur:[10,16],prop:`spatula`,sound:[`sizzle`,1],pose(e,t){e.arms[0].rotation.x=-1.1+Math.sin(t*5)*.2,e.arms[0].rotation.z=Math.cos(t*5)*.15,e.arms[1].rotation.x=-.5,e.head.rotation.x=.3}},tv:{label:`watching TV`,dur:[14,22],fixed:`sit`,pose(e,t){wd(e),e.arms[0].rotation.x=e.arms[1].rotation.x=-.9,e.head.rotation.y=Math.sin(t*.4)*.15},start(e,t,n){let r=n.station.app;r&&!r.on&&(t.setAppliance(r,!0),r.byNeighbor=!0)},end(e,t,n){let r=n.station.app;r&&r.on&&r.byNeighbor&&t.setAppliance(r,!1),r&&(r.byNeighbor=!1)}},read:{label:`reading`,dur:[12,20],fixed:`sit`,prop:`book`,sound:[`paper`,4.5],pose(e){wd(e),e.arms[0].rotation.x=e.arms[1].rotation.x=-1.15,e.arms[0].rotation.z=.3,e.arms[1].rotation.z=-.3,e.head.rotation.x=.4}},nap:{label:`napping`,dur:[18,28],fixed:`lie`,asleep:!0,sound:[`snore`,2.6],pose(e,t){e.head.rotation.z=Math.sin(t*.8)*.05}},piano:{label:`playing the piano`,dur:[10,15],fixed:`sit`,sound:[`piano`,.32],pose(e,t){wd(e),e.arms[0].rotation.x=-1.25+Math.sin(t*14)*.08,e.arms[1].rotation.x=-1.25+Math.cos(t*11)*.08,e.head.rotation.z=Math.sin(t*2)*.1}},hammer:{label:`fixing something`,dur:[8,12],prop:`hammer`,pose(e,t){e.torso.rotation.x=.12,e.arms[0].rotation.x=-1.2-Math.max(0,Math.sin(t*7))*.9,e.arms[1].rotation.x=-.8,e.head.rotation.x=.35},update(e,t,n,r){return Math.sin((r.t-t)*7)>0&&Math.sin(r.t*7)<=0&&e.sound.chore(`clang`,e.ch.pos),!1}},laundry:{label:`doing laundry`,dur:[8,12],sound:[`rumble`,1],pose(e,t){e.torso.rotation.x=.45,e.arms[0].rotation.x=-1.3+Math.sin(t*4)*.2,e.arms[1].rotation.x=-1.3-Math.sin(t*4)*.2}},sweep:{label:`sweeping`,dur:[10,15],prop:`broom`,sound:[`brush`,.8],walks:!0,pose(e,t){e.torso.rotation.x=.12,e.arms[0].rotation.x=-.6+Math.sin(t*3)*.15,e.arms[1].rotation.x=-.5,e.arms[0].rotation.z=e.arms[1].rotation.z=Math.sin(t*3)*.35},update(e,t,n,r){let i=r.t*.35,a=r.station.stand;return e.tmp.set(a.x+Math.cos(i)*.7,a.y,a.z+Math.sin(i)*.7),e.moveToward(e.tmp,.5,t),!1}},mow:{label:`mowing the lawn`,dur:[60,60],walks:!0,sound:[`engine`,.45],deaf:.5,pose(e){e.torso.rotation.x=.1,e.arms[0].rotation.x=e.arms[1].rotation.x=-.75},start(e,t,n){n.route=n.station.route(),n.leg=0},update(e,t,n,r){let i=r.station.mower,a=r.route[r.leg];if(!a)return!0;Math.hypot(a.x-e.ch.pos.x,a.z-e.ch.pos.z)<.6?r.leg++:e.moveToward(a,1.5,t);let o=Math.sin(e.heading),s=Math.cos(e.heading);return i.position.set(e.ch.pos.x+o*.95,e.ch.pos.y,e.ch.pos.z+s*.95),i.rotation.y=e.heading,r.leg>=r.route.length},end(e,t,n){let r=n.station.mower;n.station.stand.set(r.position.x-Math.sin(r.rotation.y)*.95,r.position.y,r.position.z-Math.cos(r.rotation.y)*.95),n.station.heading=r.rotation.y}},water:{label:`watering the flowers`,dur:[8,12],prop:`can`,sound:[`trickle`,.8],pose(e,t){e.arms[0].rotation.x=-.95,e.arms[0].rotation.z=Math.sin(t*.8)*.2,e.arms[1].rotation.x=-.2,e.head.rotation.x=.35}},mailbox:{label:`checking the mail`,dur:[7,9],sound:[`paper`,1.8],pose(e,t){t<1.6?e.arms[0].rotation.x=-1.5:(e.arms[0].rotation.x=-1,e.arms[1].rotation.x=-.8,e.head.rotation.x=.4)},update(e,t,n,r){return r.t>1.6&&!r.prop&&e.holdProp(r,`letters`,0),!1}}},Ed=2.3,Dd=5.05,Od=1.8,kd=22,Ad=Math.cos(St.degToRad(62)),jd=e=>e.kind!==`glass`,Md=e=>e.kind===`wall`;function Nd(e){let t=new xn,n=(e,t={})=>new pa({color:e,roughness:.75,...t}),r=n(15119247),i=n(14673902),a=n(16777215,{map:e.vest}),o=n(3817301),s=n(2759956),c=n(2826520),l=n(1118481),u=(e,t,n,r,i,a)=>{let o=new X(t,n);return o.position.set(r,i,a),o.castShadow=!0,e.add(o),o},d=new xn;t.add(d);let f=[];for(let e of[-1,1]){let t=new xn;t.position.set(.14*e,.95,0),u(t,new Z(.22,.88,.24),o,0,-.44,0),u(t,new Z(.24,.1,.36),s,0,-.9,.05),d.add(t),f.push(t)}let p=new xn;p.position.y=.95,d.add(p),u(p,new Z(.62,.26,.36),o,0,.08,0),u(p,new Z(.64,.62,.4),a,0,.45,0),u(p,new ta(.3,16,12),a,0,.36,.08).scale.set(1.05,.9,.85),u(p,new Z(.66,.16,.38),i,0,.78,0),u(p,new Z(.16,.08,.02),i,0,.74,.2);let m=[];for(let e of[-1,1]){let t=new xn;t.position.set(.4*e,.8,0),u(t,new Z(.17,.62,.19),i,0,-.3,0),u(t,new ta(.075,10,8),r,0,-.66,0),p.add(t),m.push(t)}let h=new xn;h.position.y=.88,p.add(h),u(h,new qi(.09,.1,.12,10),r,0,.02,0),u(h,new ta(.2,18,16),r,0,.24,0).scale.set(1,1.12,1.02),u(h,new ta(.045,10,8),r,0,.21,.2);let g=u(h,new Z(.26,.06,.07),c,0,.15,.18);g.rotation.x=.2;for(let e of[-1,1]){let t=u(h,new Z(.08,.05,.06),c,.14*e,.12,.16);t.rotation.z=.5*e,u(h,new ta(.022,8,6),l,.075*e,.28,.185);let n=u(h,new Z(.1,.03,.03),c,.08*e,.33,.185);n.rotation.z=-.25*e,u(h,new Z(.05,.12,.22),c,.19*e,.24,-.03),u(h,new ta(.04,8,6),r,.205*e,.23,.02)}u(h,new Z(.3,.1,.05),c,0,.22,-.19);for(let e of[...f,...m,p,h])vu(e);return{root:t,body:d,legs:f,arms:m,head:h,torso:p}}var Pd=class{constructor(e,t,n,r,i){this.physics=n,this.nav=r,this.sound=i,this.model=Nd(t),e.add(this.model.root),this.ch={pos:new q,vel:new q,radius:.33,height:1.95,stepHeight:.45,onGround:!0,ignoreBoxes:!0},this.heading=0,this.path=[],this.pathIds=[],this.pathIdx=0,this.awareness=0,this.lastSeen=new q,this.investigatePos=new q,this.phase=0,this.stepPhase=0,this.eyeV=new q,this.tmp=new q,this.tmp2=new q,this.model.root.rotation.order=`YXZ`,this.stations=[],this.task=null,this.lastChore=null,this.nobody={pos:new q(0,0,1e3),ch:{pos:null,height:1.7},hidden:null,crouching:!1,eye:(e=new q)=>e.set(0,1.6,1e3)},this.nobody.ch.pos=this.nobody.pos,this.reset()}setChores(e){this.stations=e}setRoutes(e,t,n){this.patrol=e,this.home=t,this.guard=n,this.reset()}reset(){this.task&&this.endTask(!0),this.closet=null,this.catchT=0,this.grab=null,this.focus=null,this.sawHideOf=null,this.ch.pos.copy(this.nav.pos(this.home||this.nav.nodes.keys().next().value)),this.ch.vel.set(0,0,0),this.state=`patrol`,this.wait=1.5,this.goal=this.guard,this.sawHide=!1,this.path=[],this.pathIds=[],this.pathIdx=0,this.awareness=0,this.lost=0,this.stun=0,this.repath=0,this.directTimer=0,this.direct=!1,this.lookTimer=0,this.sees=!1,this.stuckT=0,this.stuckPos=this.ch.pos.clone(),this.stuckCount=0,this.forcePath=0,this.grabbing=!1,this.speed=0,this.openedDoors=new Set}get pos(){return this.ch.pos}eye(e=new q){return e.set(this.ch.pos.x,this.ch.pos.y+Od,this.ch.pos.z)}canSee(e){if(e.hidden)return!1;let t=this.eye(this.eyeV),n=e.eye(this.tmp),r=n.x-t.x,i=n.z-t.z,a=Math.hypot(r,i,n.y-t.y);if(a>(e.crouching?kd*.6:kd))return!1;if(a>1.6){let e=Math.sin(this.heading),t=Math.cos(this.heading),n=Math.hypot(r,i)||1;if((r*e+i*t)/n<Ad)return!1}return!this.physics.segmentBlocked(t,n,jd)||(this.tmp2.set(e.pos.x,e.pos.y+e.ch.height*.45,e.pos.z),!this.physics.segmentBlocked(t,this.tmp2,jd))}planTo(e){let t=new Set([this.nav.nearest(this.ch.pos)]);if(this.pathIds&&this.pathIdx<this.pathIds.length){let e=this.pathIds[this.pathIdx],n=this.pathIdx>0?this.pathIds[this.pathIdx-1]:null;e!=null&&t.add(e),n!=null&&t.add(n)}let n=null,r=1/0;for(let i of t){if(i==null)continue;let t=this.nav.path(i,e);if(!t)continue;let a=this.ch.pos.distanceTo(this.nav.pos(i));for(let e=1;e<t.length;e++)a+=this.nav.pos(t[e-1]).distanceTo(this.nav.pos(t[e]));a<r&&(n=t,r=a)}return n}usePath(e,t=null,n=!0){let r=e.map(e=>this.nav.pos(e)),i=e.slice();if(r.length>1&&this.nav.clear(this.ch.pos,r[1])&&Math.abs(r[1].y-this.ch.pos.y)<1&&(r.shift(),i.shift()),t&&n){let e=r[r.length-1];(!e||Math.abs(e.y-t.y)<1.6&&this.nav.clear(e,t))&&(r.push(t.clone()),i.push(null))}this.path=r,this.pathIds=i,this.pathIdx=0}setPathTo(e,t=null){let n=t||this.nav.nearest(e),r=this.planTo(n);r?this.usePath(r,e):this.usePath(this.nav.pathToward(this.nav.nearest(this.ch.pos),e)||[this.nav.nearest(this.ch.pos)],e,!1)}setPathToNode(e){let t=this.planTo(e);if(!t){this.path=[],this.pathIds=[],this.pathIdx=0;return}this.usePath(t)}reached(e){let t=this.eye(this.eyeV);return Math.hypot(e.x-t.x,e.z-t.z)<1.3&&Math.abs(e.y-this.ch.pos.y)<1.8&&!this.physics.segmentBlocked(t,this.tmp2.set(e.x,e.y+.3,e.z),Md)}moveToward(e,t,n){let r=e.x-this.ch.pos.x,i=e.z-this.ch.pos.z,a=Math.hypot(r,i);if(a<.01)return;let o=r/a*t,s=i/a*t,c=Math.min(1,n*10);this.ch.vel.x+=(o-this.ch.vel.x)*c,this.ch.vel.z+=(s-this.ch.vel.z)*c,this.turnTo(Math.atan2(r,i),n,9)}turnTo(e,t,n=6){let r=e-this.heading;r=Math.atan2(Math.sin(r),Math.cos(r)),this.heading+=St.clamp(r,-n*t,n*t)}stop(e){let t=Math.min(1,e*10);this.ch.vel.x-=this.ch.vel.x*t,this.ch.vel.z-=this.ch.vel.z*t}followPath(e,t){for(;this.pathIdx<this.path.length;){let e=this.path[this.pathIdx];if(Math.hypot(e.x-this.ch.pos.x,e.z-this.ch.pos.z)<.45&&Math.abs(e.y-this.ch.pos.y)<1.2)this.pathIdx++;else break}return this.pathIdx>=this.path.length?(this.stop(t),!0):(this.moveToward(this.path[this.pathIdx],e,t),!1)}pickPatrol(){let e=this.patrol.filter(([e])=>e!==this.goal),t=e.reduce((e,[,t])=>e+t,0),n=Math.random()*t;for(let[t,r]of e)if(n-=r,n<=0)return t;return e[0][0]}startPatrol(){this.task&&this.endTask(!0),!(this.stations.length&&Math.random()<.55&&this.startTask())&&(this.state=`patrol`,this.goal=this.pickPatrol(),this.setPathToNode(this.goal),this.wait=0)}startTask(){let e=this.stations.filter(e=>e.type!==this.lastChore&&Td[e.type]);if(!e.length)return!1;let t=e[Math.floor(Math.random()*e.length)],n=Td[t.type];return this.lastChore=t.type,this.state=`task`,this.task={station:t,chore:n,phase:`goto`,t:0,soundT:0,prop:null,dur:n.dur[0]+Math.random()*(n.dur[1]-n.dur[0])},this.setPathTo(t.stand,t.via),!0}holdProp(e,t,n=0){let r=Cd(t);r.position.set(0,-.68,.02),this.model.arms[n].add(r),e.prop=r}beginTaskAction(e){let t=this.task,{station:n,chore:r}=t;t.phase=`do`,t.t=0,this.ch.vel.set(0,0,0),r.walks||(this.ch.pos.x=n.stand.x,this.ch.pos.z=n.stand.z),this.heading=n.heading,r.prop&&this.holdProp(t,r.prop,r.hand||0),r.start&&r.start(this,e,t)}endTask(e=!1){let t=this.task;t&&(this.task=null,t.prop&&t.prop.parent.remove(t.prop),t.chore.end&&this.gameRef&&t.chore.end(this,this.gameRef,t),t.phase===`do`&&t.chore.fixed&&this.ch.pos.copy(t.station.stand),t.chore.fixed&&this.ch.vel.set(0,0,0))}updateTask(e,t){let n=this.task;if(n.phase===`goto`){if(n.t+=e,n.t>35)return this.finishTask(),!1;if(this.followPath(Ed,e)){let e=n.station.stand;Math.hypot(e.x-this.ch.pos.x,e.z-this.ch.pos.z)<1.2&&Math.abs(e.y-this.ch.pos.y)<1?this.beginTaskAction(t):this.finishTask()}return!0}return n.t+=e,n.chore.walks||this.stop(e),n.chore.sound&&(n.soundT-=e,n.soundT<=0&&(n.soundT=n.chore.sound[1]*(.8+Math.random()*.4),this.sound.chore(n.chore.sound[0],this.ch.pos))),(n.chore.update&&n.chore.update(this,e,t,n)||n.t>n.dur)&&this.finishTask(),n.chore.walks}finishTask(){this.endTask(!1),this.state=`patrol`,this.wait=1+Math.random()*2}investigate(e,t=3){this.task&&this.endTask(!0),this.state=`investigate`;let n=this.gameRef?this.gameRef.clampToProperty(e):e;this.investigatePos.copy(n),this.setPathTo(n),this.lookTimer=t,this.arrived=!1}startChase(e){this.state!==`chase`&&this.state!==`openCloset`&&(this.task&&this.endTask(!0),this.state=`chase`,this.lost=0,this.repath=0,this.awareness=1,this.sound.alert(),e.onSpotted(this.focus))}noteHidden(e,t){t?(this.sawHide=!0,this.sawHideOf=e):(this.sawHideOf===e||!this.sawHideOf)&&(this.sawHide=!1,this.sawHideOf=null)}startGrab(e){this.task&&this.endTask(!0),this.grab={player:e,t:0}}pickFocus(e,t){if(!e.length)return null;if(e.length===1)return e[0];let n=e.includes(this.focus)?this.focus:null;if(n&&this.state===`openCloset`)return n;let r=e=>!t||t.onProperty(e.pos),i=null,a=1/0;for(let t of e){let e=t.pos.distanceTo(this.ch.pos)+(r(t)?0:1e3);e<a&&this.canSee(t)&&(i=t,a=e)}if(n&&this.state===`chase`&&r(n)&&(!i||this.canSee(n)))return n;if(i)return i;if(n)return n;let o=e[0];for(let t of e)t.pos.distanceTo(this.ch.pos)<o.pos.distanceTo(this.ch.pos)&&(o=t);return o}puppet(e,t){let n=Math.min(1,e*12),r=this.tmp.set(t.x,t.y,t.z);this.ch.pos.distanceTo(r)>3?this.ch.pos.copy(r):this.ch.pos.lerp(r,n);let i=t.heading-this.heading;i=Math.atan2(Math.sin(i),Math.cos(i)),this.heading+=i*n,this.speed=t.speed,this.state=t.state,this.awareness=t.awareness,this.grabbing=t.grabbing,this.catchT=t.catchT;let a=this.task;if(!t.station)a&&this.endPuppetTask();else if(!a||a.station!==t.station||a.phase===`do`!==t.doing){a&&this.endPuppetTask();let e=Td[t.station.type];this.task={station:t.station,chore:e,phase:t.doing?`do`:`goto`,t:t.taskT,prop:null},t.doing&&e.prop&&this.holdProp(this.task,e.prop,e.hand||0)}this.task&&(this.task.t=t.taskT),this.animate(e)}endPuppetTask(){let e=this.task;this.task=null,e&&e.prop&&e.prop.parent.remove(e.prop)}hit(e,t){this.state!==`stunned`&&(this.task&&this.endTask(!0),this.state=`stunned`,this.stun=2.2,this.sound.grunt(this.ch.pos),this.lastSeen.copy(t.pos),e.toastTo(t,`Bonk! That stunned him for a moment.`))}hear(e,t,n=1/0){if(this.state===`chase`||this.state===`stunned`||this.state===`openCloset`||!t.onProperty(e))return;let r=this.task&&this.task.phase===`do`?this.task.chore:null,i=r?r.asleep?.35:r.deaf||1:1;e.distanceTo(this.ch.pos)>n*i||(this.lastHeard={pos:e.clone(),radius:n,t:t.time},this.awareness=Math.max(this.awareness,.4),!(this.state===`investigate`&&this.investigatePos.distanceTo(e)<3)&&this.investigate(e,3.5))}handleDoors(e){for(let e of this.doorsRef){let t=Math.hypot(e.center.x-this.ch.pos.x,e.center.z-this.ch.pos.z),n=Math.abs(e.center.y-this.ch.pos.y)<1.2;if(!e.open&&!e.neighborIgnore&&!e.boarded&&t<1.35&&n&&this.speed>.2&&(e.setOpen(!0),this.sound.door(e.center,!0),this.openedDoors.add(e)),e.open&&this.openedDoors.has(e)&&t>2.6&&this.state!==`chase`){if(this.playersRef&&this.playersRef.some(t=>t.pos.distanceTo(e.center)<1.8))continue;e.setOpen(!1),this.sound.door(e.center,!1),this.openedDoors.delete(e)}}}checkStuck(e,t){if(this.stuckT+=e,this.stuckT<1.2)return;let n=this.stuckPos.distanceTo(this.ch.pos);if(this.stuckPos.copy(this.ch.pos),this.stuckT=0,!t||n>.3){this.stuckCount=0;return}this.stuckCount++,this.direct?this.forcePath=2:this.pathIdx<this.path.length-1&&this.pathIdx++,this.stuckCount>=4&&(this.ch.pos.copy(this.nav.pos(this.nav.nearestAny(this.ch.pos))),this.stuckCount=0,this.repath=0)}update(e,t,n){if(Array.isArray(t)||(t=[t]),this.playersRef=t,this.gameRef=n,this.doorsRef=n.world.doors,this.grab){let t=this.grab,r=t.player;t.t+=e,this.task&&this.endTask(!0);let i=r.pos.x-this.ch.pos.x,a=r.pos.z-this.ch.pos.z,o=Math.hypot(i,a);o>.95&&t.t<.35?this.moveToward(r.pos,4,e):o<.85&&o>.01?(this.ch.vel.x=-i/o*1.5,this.ch.vel.z=-a/o*1.5):this.stop(e),this.physics.moveCharacter(this.ch,e),n.keepOnProperty(this.ch),this.turnTo(Math.atan2(i,a),e,14),this.grabbing=!0,this.catchT=t.t,this.speed=0,this.animate(e),t.t>3.2&&this.reset();return}this.grabbing=!1;let r=n.debug;if(!(n.state===`playing`||n.online)||r&&r.frozen){this.animate(e);return}let i=this.pickFocus(t,n)||this.nobody;i!==this.focus&&this.sawHideOf&&this.sawHideOf!==i&&(this.sawHide=!1),this.focus=i;let a=Math.hypot(i.pos.x-this.ch.pos.x,i.pos.z-this.ch.pos.z),o=Math.abs(i.pos.y-this.ch.pos.y),s=n.onProperty(i.pos),c=this.task&&this.task.phase===`do`&&this.task.chore.asleep;if(this.sees=this.state!==`stunned`&&!c&&this.canSee(i),this.sees){if(this.lastSeenAt=n.time,this.lastSeen.copy(i.pos),s){let t=St.clamp(1.5-a/14,.3,1.5);i.crouching&&(t*=.55),(i.ch.pos.y>.2||i.ch.pos.y<-.5)&&(t*=1.6),a<3&&(t*=2.5),this.awareness=Math.min(1,this.awareness+t*e),this.awareness>=1&&this.state!==`chase`&&this.startChase(n)}else this.awareness=Math.max(0,this.awareness-e*.2)}else this.state!==`chase`&&(this.awareness=Math.max(0,this.awareness-e*.12));let l=!i.hidden||this.sawHide&&this.sawHideOf===i;a<.95&&o<1.3&&this.state!==`stunned`&&s&&l&&!i.hidden&&this.startChase(n);let u=!1;switch(this.state){case`patrol`:this.wait>0?(this.wait-=e,this.stop(e),this.sees&&!s?this.turnTo(Math.atan2(i.pos.x-this.ch.pos.x,i.pos.z-this.ch.pos.z),e,3):this.heading+=Math.sin(n.time*1.2)*e*.8,this.wait<=0&&this.startPatrol()):(u=!0,this.followPath(Ed,e)&&(this.wait=2+Math.random()*3.5));break;case`task`:u=this.updateTask(e,n)&&this.task&&this.task.phase===`goto`;break;case`openCloset`:{this.stop(e);let t=this.closet;this.turnTo(Math.atan2(t.inside.x-this.ch.pos.x,t.inside.z-this.ch.pos.z),e,10),this.closetT+=e,this.closetT>.55&&n.neighborCaught(i);break}case`investigate`:if(this.arrived)this.stop(e),this.heading+=e*1.8,this.lookTimer-=e,this.lookTimer<=0&&this.startPatrol();else if(u=!0,this.followPath(Ed*1.35,e)||this.reached(this.investigatePos)){this.arrived=!0,this.stop(e);for(let e of n.world.appliances)e.on&&e.pos.distanceTo(this.ch.pos)<3.6&&n.setAppliance(e,!1,!0)}break;case`chase`:{if(this.sees?this.lost=0:this.lost+=e,!s){n.toastTo(i,`He lost interest... for now.`),this.awareness=.3,this.task&&this.endTask(!0),this.state=`patrol`,this.path=[],this.pathIds=[],this.pathIdx=0,this.wait=3,this.stop(e);break}if(this.lost>4.5){this.investigate(this.lastSeen,4);break}let t=i.hidden&&this.sawHide&&this.sawHideOf===i?i.hidden:null,r=t?t.out:i.pos;if(t&&(this.lost=0,Math.hypot(r.x-this.ch.pos.x,r.z-this.ch.pos.z)<.7&&Math.abs(r.y-this.ch.pos.y)<1)){this.state=`openCloset`,this.closet=t,this.closetT=0,n.openCloset(t,i);break}this.directTimer-=e,this.directTimer<=0&&(this.direct=this.forcePath<=0&&Math.abs(r.y-this.ch.pos.y)<1.6&&this.nav.clear(this.ch.pos,r),this.directTimer=.2),this.forcePath-=e,u=!0,this.direct&&(this.lost<.6||t)?this.moveToward(r,Dd,e):(this.repath-=e,this.repath<=0&&(this.setPathTo(this.sees||t?r:this.lastSeen),this.repath=.6),this.followPath(Dd,e)&&!this.sees&&!t&&this.investigate(this.lastSeen,4));break}case`stunned`:this.stop(e),this.stun-=e,this.stun<=0&&(s?this.startChase(n):this.investigate(this.lastSeen,3))}this.task&&this.task.phase===`do`&&this.task.chore.fixed||(this.physics.moveCharacter(this.ch,e),n.keepOnProperty(this.ch)),this.speed=Math.hypot(this.ch.vel.x,this.ch.vel.z),this.handleDoors(e),this.checkStuck(e,u),this.ch.pos.y<-10&&this.reset(),this.state===`chase`&&a<1.05&&o<1.3&&!i.hidden&&n.neighborCaught(i),this.animate(e)}animate(e){let t=this.model;t.root.position.copy(this.ch.pos),t.root.rotation.set(0,this.heading,0),t.body.position.y=0,t.head.rotation.set(0,0,0),t.torso.rotation.set(0,0,0);for(let e of t.arms)e.rotation.set(0,0,0);let n=this.task&&this.task.phase===`do`?this.task:null;if(n&&n.chore.fixed){let e=n.station;n.chore.fixed===`lie`?(t.root.position.copy(e.lie),t.root.rotation.set(-Math.PI/2,e.lieHeading,0),t.legs[0].rotation.x=t.legs[1].rotation.x=0):t.root.position.copy(e.sit||e.stand),n.chore.pose(t,n.t);return}let r=this.speed,i=r>3.5,a=this.phase;this.phase+=e*(r>.2?2.2+r*1.3:0);let o=Math.min(1,r/3)*(i?.9:.55),s=Math.sin(this.phase);if(t.legs[0].rotation.x=s*o,t.legs[1].rotation.x=-s*o,this.grabbing){let e=this.catchT,n=St.smoothstep(e,.3,.8),r=e>.35&&e<1.4?Math.sin(e*38)*.12:0;for(let e of t.arms)e.rotation.x=-1.35-n*.45+r;t.arms[0].rotation.z=.3,t.arms[1].rotation.z=-.3,t.torso.rotation.x=.15-n*.2,t.head.rotation.x=-.15+r*.5,t.legs[0].rotation.x=t.legs[1].rotation.x=0;return}this.state===`stunned`?(t.arms[0].rotation.x=-.4+Math.sin(performance.now()*.02)*.2,t.arms[1].rotation.x=-.4-Math.sin(performance.now()*.02)*.2):(t.arms[0].rotation.x=-s*o*(i?1.3:.9),t.arms[1].rotation.x=s*o*(i?1.3:.9),t.arms[0].rotation.z=0,t.arms[1].rotation.z=0),t.torso.rotation.x=i?.18:.02,t.body.position.y=Math.abs(Math.cos(this.phase))*(i?.07:.03),t.head.rotation.z=this.state===`stunned`?Math.sin(performance.now()*.01)*.3:0,n&&n.chore.pose(t,n.t),r>.3&&Math.floor(a/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.sound.heavyStep(this.ch.pos)}},Fd=Math.random.bind(Math),Id=new q,Ld=class{constructor(){this.ctx=null,this.volume=.8,this.listenerPos=new q,this.listenerRight=new q(1,0,0),this.chasing=!1,this.musicStep=0,this.birdTimer=3}init(){if(this.ctx){this.ctx.state===`suspended`&&this.ctx.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=new e;this.ctx=t,this.master=t.createGain(),this.master.gain.value=this.volume;let n=t.createDynamicsCompressor();n.threshold.value=-12,n.ratio.value=6,this.master.connect(n).connect(t.destination),this.music=t.createGain(),this.music.gain.value=0,this.music.connect(this.master);let r=t.sampleRate*2;this.noiseBuf=t.createBuffer(1,r,t.sampleRate);let i=this.noiseBuf.getChannelData(0);for(let e=0;e<r;e++)i[e]=Fd()*2-1;this.musicTimer=setInterval(()=>this.tickMusic(),140)}setVolume(e){this.volume=e,this.master&&(this.master.gain.value=e)}setListener(e,t){this.listenerPos.copy(e),this.listenerRight.set(Math.cos(t),0,-Math.sin(t))}out(e,t=1,n=40){let r=this.ctx,i=r.createGain(),a=t,o=0;if(e){Id.subVectors(e,this.listenerPos);let t=Id.length();a*=Math.max(0,1-t/n)**2,t>.01&&(o=St.clamp(Id.dot(this.listenerRight)/t,-1,1)*.75)}if(i.gain.value=a,r.createStereoPanner){let e=r.createStereoPanner();e.pan.value=o,i.connect(e).connect(this.master)}else i.connect(this.master);return{node:i,gain:a}}noise(e,{t=0,dur:n=.1,type:r=`bandpass`,freq:i=1e3,freqEnd:a,q:o=1,gain:s=1,attack:c=.003}){let l=this.ctx,u=l.currentTime+t,d=l.createBufferSource();d.buffer=this.noiseBuf;let f=l.createBiquadFilter();f.type=r,f.frequency.setValueAtTime(i,u),a&&f.frequency.exponentialRampToValueAtTime(a,u+n),f.Q.value=o;let p=l.createGain();p.gain.setValueAtTime(0,u),p.gain.linearRampToValueAtTime(s,u+c),p.gain.exponentialRampToValueAtTime(1e-4,u+n),d.connect(f).connect(p).connect(e),d.start(u,Fd()*1.5),d.stop(u+n+.05)}tone(e,{t=0,type:n=`sine`,freq:r=440,freqEnd:i,dur:a=.2,gain:o=.5,attack:s=.005}){let c=this.ctx,l=c.currentTime+t,u=c.createOscillator();u.type=n,u.frequency.setValueAtTime(r,l),i&&u.frequency.exponentialRampToValueAtTime(i,l+a);let d=c.createGain();d.gain.setValueAtTime(0,l),d.gain.linearRampToValueAtTime(o,l+s),d.gain.exponentialRampToValueAtTime(1e-4,l+a),u.connect(d).connect(e),u.start(l),u.stop(l+a+.05)}ok(){return!!this.ctx}footstep(e=!1,t=!1){if(!this.ok())return;let{node:n}=this.out(null,t?.5:.3);this.noise(n,{dur:.09,type:`lowpass`,freq:e?1800:900,gain:1})}stepAt(e,t=!1){if(!this.ok())return;let{node:n,gain:r}=this.out(e,t?.6:.35,t?22:14);r<.001||this.noise(n,{dur:.09,type:`lowpass`,freq:1200,gain:1})}heavyStep(e){if(!this.ok())return;let{node:t,gain:n}=this.out(e,1.3,30);n<.001||(this.noise(t,{dur:.14,type:`lowpass`,freq:420,gain:1.2}),this.tone(t,{freq:75,freqEnd:45,dur:.14,gain:.8}))}land(e){if(!this.ok())return;let{node:t}=this.out(null,Math.min(1,e/8));this.noise(t,{dur:.16,type:`lowpass`,freq:500,gain:1})}glass(e){if(!this.ok())return;let{node:t}=this.out(e,1.2,60);this.noise(t,{dur:.5,type:`highpass`,freq:2500,gain:1}),this.noise(t,{dur:.25,type:`bandpass`,freq:5e3,q:2,gain:.8});for(let e=0;e<12;e++)this.tone(t,{t:Fd()*.6,freq:2500+Fd()*4500,dur:.08+Fd()*.1,gain:.15})}thud(e,t){if(!this.ok())return;let{node:n,gain:r}=this.out(e,Math.min(1,t/9),35);r<.001||(this.noise(n,{dur:.12,type:`lowpass`,freq:700,gain:1}),this.tone(n,{freq:140,freqEnd:60,dur:.12,gain:.5}))}door(e,t){if(!this.ok())return;let{node:n}=this.out(e,.7,30);t?(this.tone(n,{type:`sawtooth`,freq:190+Fd()*40,freqEnd:260+Fd()*80,dur:.45,gain:.08,attack:.08}),this.noise(n,{dur:.04,type:`highpass`,freq:2500,gain:.6})):(this.noise(n,{dur:.15,type:`lowpass`,freq:600,gain:1}),this.noise(n,{t:.02,dur:.04,type:`highpass`,freq:2500,gain:.6}))}locked(e){if(!this.ok())return;let{node:t}=this.out(e,.7);for(let e of[0,.08,.16])this.noise(t,{t:e,dur:.05,type:`bandpass`,freq:1800,q:3,gain:1})}unlock(){if(!this.ok())return;let{node:e}=this.out(null,.6);this.noise(e,{dur:.05,type:`bandpass`,freq:2200,q:4,gain:1}),this.tone(e,{t:.08,freq:880,dur:.25,gain:.25}),this.tone(e,{t:.18,freq:1320,dur:.4,gain:.25})}pickup(){if(!this.ok())return;let{node:e}=this.out(null,.3);this.tone(e,{freq:520,freqEnd:820,dur:.08,gain:.4})}keyPickup(){if(!this.ok())return;let{node:e}=this.out(null,.4);[660,880,1320].forEach((t,n)=>this.tone(e,{t:n*.08,freq:t,dur:.3,gain:.3}))}throwWhoosh(){if(!this.ok())return;let{node:e}=this.out(null,.35);this.noise(e,{dur:.22,type:`bandpass`,freq:1200,freqEnd:300,q:1.5,gain:1,attack:.03})}alert(){if(!this.ok())return;let{node:e}=this.out(null,.7);for(let t of[196,207.6,293.7,415.3])this.tone(e,{type:`sawtooth`,freq:t,dur:1,gain:.12,attack:.01});this.noise(e,{dur:.4,type:`lowpass`,freq:300,gain:1})}grunt(e){if(!this.ok())return;let{node:t}=this.out(e,.8);this.tone(t,{type:`sawtooth`,freq:140,freqEnd:90,dur:.3,gain:.2,attack:.02}),this.noise(t,{dur:.25,type:`bandpass`,freq:500,q:2,gain:.5})}click(){if(!this.ok())return;let{node:e}=this.out(null,.4);this.noise(e,{dur:.03,type:`bandpass`,freq:2500,q:3,gain:1})}pry(e){if(!this.ok())return;let{node:t}=this.out(e,.9);this.noise(t,{dur:.35,type:`bandpass`,freq:700,freqEnd:300,q:2,gain:1}),this.tone(t,{t:.1,type:`sawtooth`,freq:320,freqEnd:180,dur:.3,gain:.12}),this.noise(t,{t:.35,dur:.2,type:`lowpass`,freq:500,gain:1})}appliance(e,t){if(!this.ok())return;let{node:n,gain:r}=this.out(e,.7,30);if(!(r<.001)){if(t===`tv`){this.noise(n,{dur:1.3,type:`bandpass`,freq:1800,q:.7,gain:.35,attack:.05});for(let e=0;e<4;e++)this.tone(n,{t:e*.3,type:`square`,freq:180+Fd()*220,dur:.18,gain:.08})}else{let e=[261.6,293.7,329.6,392,440,523.3];for(let t=0;t<6;t++)this.tone(n,{t:t*.22,type:`triangle`,freq:e[Fd()*e.length|0],dur:.2,gain:.18});this.tone(n,{type:`sine`,freq:130.8,dur:1.3,gain:.12})}}}chore(e,t){if(!this.ok())return;let{node:n,gain:r}=this.out(t,.8,28);if(!(r<.001))switch(e){case`trickle`:this.noise(n,{dur:.7,type:`bandpass`,freq:2400,q:1.5,gain:.35,attack:.05});break;case`splash`:this.noise(n,{dur:.35,type:`bandpass`,freq:1200,freqEnd:600,q:1,gain:.5}),this.tone(n,{t:.1,freq:900+Fd()*400,freqEnd:500,dur:.1,gain:.08});break;case`sizzle`:this.noise(n,{dur:1.1,type:`highpass`,freq:4e3,gain:.25,attack:.1});break;case`snore`:this.noise(n,{dur:1.2,type:`lowpass`,freq:260,freqEnd:140,gain:1,attack:.5}),this.tone(n,{type:`sawtooth`,freq:70,freqEnd:55,dur:1.1,gain:.08,attack:.5});break;case`piano`:{let e=[261.6,293.7,311.1,349.2,392,415.3,466.2,523.3],t=e[Fd()*e.length|0];this.tone(n,{type:`triangle`,freq:t,dur:.6,gain:.25}),this.tone(n,{type:`sine`,freq:t*2,dur:.4,gain:.08});break}case`clang`:this.tone(n,{freq:1900+Fd()*300,dur:.25,gain:.25}),this.noise(n,{dur:.05,type:`highpass`,freq:3e3,gain:.8});break;case`rumble`:this.noise(n,{dur:1,type:`lowpass`,freq:180,gain:.8,attack:.1});break;case`brush`:this.noise(n,{dur:.3,type:`bandpass`,freq:3e3,freqEnd:1500,q:.8,gain:.3,attack:.08});break;case`engine`:this.tone(n,{type:`sawtooth`,freq:58+Fd()*4,dur:.5,gain:.14,attack:.02}),this.noise(n,{dur:.5,type:`lowpass`,freq:600,gain:.5});break;case`paper`:this.noise(n,{dur:.25,type:`highpass`,freq:2500,gain:.3,attack:.03})}}grab(){if(!this.ok())return;let{node:e}=this.out(null,1);this.noise(e,{dur:.25,type:`lowpass`,freq:900,gain:1.2}),this.tone(e,{type:`sawtooth`,freq:110,freqEnd:70,dur:.9,gain:.25,attack:.02}),this.tone(e,{type:`sawtooth`,freq:165,freqEnd:98,dur:.9,gain:.15,attack:.02})}caught(){if(!this.ok())return;let{node:e}=this.out(null,1);for(let t of[55,58.3,82.4,110,116.5])this.tone(e,{type:`sawtooth`,freq:t,dur:1.6,gain:.2,attack:.01});this.noise(e,{dur:.8,type:`lowpass`,freq:800,gain:1.2}),this.tone(e,{type:`square`,freq:880,freqEnd:220,dur:.6,gain:.08})}drone(e=6){if(!this.ok())return;let{node:t}=this.out(null,.8);for(let n of[41.2,43.6,61.7,82.4])this.tone(t,{type:`sawtooth`,freq:n,dur:e,gain:.1,attack:2.5});this.tone(t,{t:1.5,type:`sine`,freq:1244,dur:4,gain:.05,attack:1.5})}chirp(){if(!this.ok())return;let{node:e}=this.out(null,.05+Fd()*.05),t=2600+Fd()*1500,n=2+(Fd()*3|0);for(let r=0;r<n;r++)this.tone(e,{t:r*.12,freq:t,freqEnd:t*1.35,dur:.08,gain:.5})}ambience(e,t){this.ok()&&(this.birdTimer-=e,this.birdTimer<=0&&(t&&this.chirp(),this.birdTimer=2.5+Fd()*6))}setChase(e){if(!this.ok()||e===this.chasing)return;this.chasing=e;let t=this.ctx.currentTime;this.music.gain.cancelScheduledValues(t),this.music.gain.setValueAtTime(this.music.gain.value,t),this.music.gain.linearRampToValueAtTime(e?.55:0,t+(e?.3:2.5)),e&&(this.musicStep=0)}tickMusic(){if(!this.ctx||this.music.gain.value<.01)return;let e=this.musicStep++%16;this.tone(this.music,{type:`square`,freq:[82.4,82.4,87.3,82.4,82.4,82.4,98,92.5,82.4,82.4,87.3,82.4,110,103.8,98,92.5][e],dur:.12,gain:.18}),e%4==0&&this.noise(this.music,{dur:.1,type:`lowpass`,freq:200,gain:1.2}),e%4==2&&this.noise(this.music,{dur:.05,type:`highpass`,freq:5e3,gain:.4}),(e===0||e===8)&&(this.tone(this.music,{type:`sawtooth`,freq:659.3,dur:.5,gain:.05}),this.tone(this.music,{type:`sawtooth`,freq:698.5,dur:.5,gain:.05}))}},Rd={IDLE:`#4cd964`,SUSPICIOUS:`#ffcc00`,ATTACK:`#ff3b30`,STUNNED:`#b36bff`,FROZEN:`#7fb2ff`},zd=22,Bd=St.degToRad(62),Vd=e=>document.getElementById(e),Hd=new Ct().setFromAxisAngle(new q(0,1,0),Math.PI),Ud=`ui-monospace, Menlo, Consolas, monospace`,Wd=["` debug off · V neighbor's view · B free cam · N waypoints · L keys · K freeze · H hide panel"],Gd=[`Click BOTH sticks: debug off`,`Hold LEFT stick in, then (right hand):`,`  A his view · B free cam · Trigger teleport`,`  Grip freeze · Stick up waypoints · down keys`,`  Stick left/right hide this panel`],Kd=(e,t=1)=>new ki({color:e,transparent:!0,opacity:t,depthTest:!1,depthWrite:!1}),qd=class{constructor(e){this.game=e,this.view=`player`,this.frozen=!1,this.showGraph=!1,this.showLoot=!1,this.panelOn=!0,this.panelTimer=0,this.fps={acc:0,n:0,value:0},this.free={pos:new q,yaw:0,pitch:0},this.v=new q,this.q=new Ct;let t=e.scene,n=e.neighbor;this.group=new xn,t.add(this.group),this.chamMat=new ti({color:5036388,transparent:!0,opacity:.45,depthTest:!1,depthWrite:!1});let r=[];n.model.root.traverse(e=>{e.isMesh&&r.push(e)}),this.chams=r.map(e=>{let t=new X(e.geometry,this.chamMat);return t.renderOrder=999,e.add(t),t});let i=[0,0,0];for(let e=0;e<=24;e++){let t=-Bd+2*Bd*e/24;i.push(Math.sin(t)*zd,0,Math.cos(t)*zd)}let a=[];for(let e=1;e<=24;e++)a.push(0,e,e+1);let o=new wr;o.setAttribute(`position`,new fr(i,3)),o.setIndex(a),this.coneMat=new ti({color:5036388,transparent:!0,opacity:.12,side:2,depthWrite:!1}),this.cone=new X(o,this.coneMat),this.cone.renderOrder=5,this.group.add(this.cone),this.pathGeo=new wr,this.pathGeo.setAttribute(`position`,new lr(new Float32Array(240),3)),this.path=new Li(this.pathGeo,Kd(3397375)),this.path.renderOrder=998,this.path.frustumCulled=!1,this.group.add(this.path),this.losGeo=new wr,this.losGeo.setAttribute(`position`,new lr(new Float32Array(6),3)),this.losMat=Kd(16777215,.8),this.los=new Li(this.losGeo,this.losMat),this.los.renderOrder=998,this.los.frustumCulled=!1,this.group.add(this.los);let s=[];for(let e=0;e<=64;e++)s.push(Math.cos(e/64*Math.PI*2),0,Math.sin(e/64*Math.PI*2));let c=new wr;c.setAttribute(`position`,new fr(s,3)),this.rings=[];for(let e=0;e<10;e++){let e=new Li(c,Kd(16749824,0));e.renderOrder=997,e.visible=!1,this.group.add(e),this.rings.push({l:e,t:0})}let l=new ti({color:4033535,transparent:!0,opacity:.6,depthTest:!1,depthWrite:!1});this.playerMarker=new xn;let u=new X(new qi(.28,.28,1.2,12),l);u.position.y=.75;let d=new X(new ta(.2,12,8),l);d.position.y=1.55,this.playerMarker.add(u,d),this.playerMarker.traverse(e=>{e.renderOrder=996}),this.playerMarker.visible=!1,this.group.add(this.playerMarker),this.buildGraph(),this.panel=Vd(`debugPanel`),this.banner=Vd(`debugBanner`),this.canvas=Vd(`espCanvas`),this.ctx=this.canvas.getContext(`2d`),this.panel.classList.remove(`hidden`),this.canvas.classList.remove(`hidden`),this.resize(),window.addEventListener(`resize`,()=>this.resize()),this.tags=new Map}buildGraph(){let e=this.game.nav;this.graph=new xn;let t=[],n=[];for(let r of e.edges){let i=e.pos(r.a),a=e.pos(r.b);(r.door&&r.door.locked?n:t).push(i.x,i.y+.08,i.z,a.x,a.y+.08,a.z)}let r=(e,t)=>{let n=new wr;n.setAttribute(`position`,new fr(e,3));let r=new Vi(n,Kd(t,.9));return r.renderOrder=995,r};this.graph.add(r(t,8368895),r(n,16739179));let i=new Qi(.1),a=new ti({color:8368895,depthTest:!1}),o=new ti({color:16732120,depthTest:!1});for(let t of e.nodes.values()){let e=new X(i,a);e.position.copy(t.pos).y+=.08,e.renderOrder=995,this.graph.add(e)}for(let e of this.game.neighbor.stations){let t=new X(i,o);t.position.copy(e.stand).y+=.3,t.scale.setScalar(2),t.renderOrder=995,t.userData.label=e.type,this.graph.add(t)}this.graph.visible=!1,this.group.add(this.graph)}setEnabled(e){e||(this.setView(`player`),this.frozen&&=!1),this.group.visible=e;for(let t of this.chams)t.visible=e;this.wrist&&(this.wrist.visible=!1),this.panel.classList.toggle(`hidden`,!e||!this.panelOn),this.canvas.classList.toggle(`hidden`,!e),this.ctx.clearRect(0,0,this.canvas.width,this.canvas.height),this.panelTimer=0}resize(){this.canvas.width=window.innerWidth,this.canvas.height=window.innerHeight}mode(){let e=this.game.neighbor;return this.frozen?`FROZEN`:e.state===`chase`||e.state===`openCloset`||this.game.state===`caught`?`ATTACK`:e.state===`stunned`?`STUNNED`:e.state===`investigate`||e.awareness>.05?`SUSPICIOUS`:`IDLE`}onKey(e){switch(e){case`KeyV`:return this.setView(this.view===`pov`?`player`:`pov`),!0;case`KeyB`:return this.setView(this.view===`free`?`player`:`free`),!0;case`KeyT`:return this.view===`free`&&(this.teleportHere(),!0);case`KeyN`:return this.showGraph=!this.showGraph,this.graph.visible=this.showGraph,!0;case`KeyL`:return this.showLoot=!this.showLoot,!0;case`KeyK`:return this.frozen=!this.frozen,this.game.toast(this.frozen?`Debug: neighbor frozen`:`Debug: neighbor unfrozen`,1500),!0;case`KeyH`:return this.panelOn=!this.panelOn,this.panel.classList.toggle(`hidden`,!this.panelOn),!0;default:return!1}}setView(e){let t=this.game,n=t.player;if(e===this.view)return;e===`free`&&(t.camera.getWorldPosition(this.free.pos),t.camera.getWorldDirection(this.v),this.free.yaw=Math.atan2(-this.v.x,-this.v.z),this.free.pitch=Math.asin(St.clamp(this.v.y,-1,1)),this.inVR()&&(this.free.yaw=t.vr.rig.rotation.y,this.free.pitch=0)),this.view=e,n.keys.clear();let r=e!==`player`;n.held&&(n.held.mesh.visible=!r),document.body.classList.toggle(`debugView`,r);for(let t of this.chams)t.visible=e!==`pov`;this.banner.classList.toggle(`hidden`,!r),this.banner.textContent=this.bannerText(),e!==`pov`&&t.state===`playing`&&(Vd(`fade`).style.opacity=`0`),r||n.syncCamera(0)}inVR(){return!!(this.game.vr&&this.game.vr.active)}bannerText(){let e=this.inVR();if(this.view===`pov`){let t=this.game.neighbor;return`NEIGHBOR'S VIEW  ·  ${t.task&&t.task.phase===`do`&&t.task.chore.asleep?`(asleep, eyes closed)  ·  `:``}${e?`hold left stick + A to return`:`V to return`}`}return this.view===`free`?e?`FREE CAMERA  ·  left stick fly, A/B up/down, click left stick for speed  ·  hold left stick + Trigger: teleport here, + B: return`:`FREE CAMERA  ·  noclip, he ignores you  ·  WASD/Space/C to fly, Shift fast  ·  T teleport here  ·  B to return`:``}look(e,t){if(this.view!==`free`)return this.view===`pov`;let n=this.game.player.sensitivity;return this.free.yaw-=e*n,this.free.pitch=St.clamp(this.free.pitch-t*n,-1.55,1.55),!0}teleportHere(){let e=this.game,t=e.player;t.hidden&&(t.hidden.setVisible(!0),t.hidden.target=0,t.hidden=null,Vd(`hideOverlay`).classList.add(`hidden`)),e.hideAnim=null,t.ch.pos.set(this.free.pos.x,this.free.pos.y-1.6,this.free.pos.z),t.ch.vel.set(0,0,0),t.yaw=this.free.yaw,t.pitch=this.free.pitch,this.setView(`player`)}noise(e,t,n){let r=this.rings.find(e=>!e.l.visible)||this.rings[0];r.l.visible=!0,r.t=0,r.l.position.set(e.x,e.y+.1,e.z),r.l.scale.setScalar(t),r.l.material.color.set(n?16726832:16749824)}roomAt(e){let t=this.game.world;if(e.y<-.5)return`Basement`;let n=+(e.y>2.5),r=t.plan.rooms.find(t=>t.floor===n&&e.x>t.x0&&e.x<t.x1&&e.z>t.z0&&e.z<t.z1);return r?`${r.type===`stairs`?`Stairwell`:r.type[0].toUpperCase()+r.type.slice(1)} (${n?`upstairs`:`ground`})`:`Outside`}update(e){let t=this.game,n=t.neighbor,r=t.player,i=this.mode(),a=Rd[i];this.fps.acc+=e,this.fps.n++,this.fps.acc>=.5&&(this.fps.value=Math.round(this.fps.n/this.fps.acc),this.fps.acc=0,this.fps.n=0),this.chamMat.color.set(a),this.coneMat.color.set(a);let o=n.task&&n.task.phase===`do`&&n.task.chore.asleep;this.cone.visible=!o,this.cone.position.set(n.pos.x,n.pos.y+.04,n.pos.z),this.cone.rotation.y=n.heading,this.cone.scale.setScalar(r.crouching?.6:1);let s=this.pathGeo.attributes.position.array,c=0;if(s[c++]=n.pos.x,s[c++]=n.pos.y+.1,s[c++]=n.pos.z,n.state!==`task`||n.task&&n.task.phase===`goto`)for(let e=n.pathIdx;e<n.path.length&&c<s.length-3;e++)s[c++]=n.path[e].x,s[c++]=n.path[e].y+.1,s[c++]=n.path[e].z;this.pathGeo.setDrawRange(0,c/3),this.pathGeo.attributes.position.needsUpdate=!0;let l=this.losGeo.attributes.position.array,u=n.eye(this.v);l[0]=u.x,l[1]=u.y,l[2]=u.z;let d=r.eye(new q);l[3]=d.x,l[4]=d.y,l[5]=d.z,this.losGeo.attributes.position.needsUpdate=!0,this.losMat.color.set(n.sees?5036388:7829367),this.losMat.opacity=n.sees?.9:.35,this.los.visible=u.distanceTo(d)<27;for(let t of this.rings)t.l.visible&&(t.t+=e,t.l.material.opacity=Math.max(0,1-t.t/1.2),t.t>1.2&&(t.l.visible=!1));this.playerMarker.visible=this.view!==`player`,this.playerMarker.position.copy(r.pos),this.updateCamera(e);let f=this.inVR();f?(this.espCleared||this.ctx.clearRect(0,0,this.canvas.width,this.canvas.height),this.espCleared=!0):(this.espCleared=!1,this.drawEsp(i,a)),this.panelTimer-=e;let p=this.panelTimer<=0;p&&(this.panelTimer=.2),p&&this.panelOn&&this.updatePanel(i,a),this.updateTags(f,i,a,p),this.updateWrist(f)}updateCamera(e){let t=this.game,n=t.camera;if(this.view!==`player`&&this.inVR()){if(t.vr.debugCamera(this,e),this.view===`pov`){let e=t.neighbor,n=e.task&&e.task.phase===`do`&&e.task.chore.asleep;Vd(`fade`).style.opacity=n?`0.85`:`0`}return}if(this.view===`pov`){let e=t.neighbor.model.head;t.neighbor.model.root.updateMatrixWorld(!0),e.localToWorld(n.position.set(0,.28,.3)),e.getWorldQuaternion(this.q),n.quaternion.copy(this.q).multiply(Hd);let r=t.neighbor.task&&t.neighbor.task.phase===`do`&&t.neighbor.task.chore.asleep;this.banner.textContent=this.bannerText(),Vd(`fade`).style.opacity=r?`0.85`:`0`}else if(this.view===`free`){let r=this.free,i=t.player.keys,a=(i.has(`ShiftLeft`)||i.has(`ShiftRight`)?16:6)*e,o=new q(-Math.sin(r.yaw)*Math.cos(r.pitch),Math.sin(r.pitch),-Math.cos(r.yaw)*Math.cos(r.pitch)),s=new q(Math.cos(r.yaw),0,-Math.sin(r.yaw));i.has(`KeyW`)&&r.pos.addScaledVector(o,a),i.has(`KeyS`)&&r.pos.addScaledVector(o,-a),i.has(`KeyD`)&&r.pos.addScaledVector(s,a),i.has(`KeyA`)&&r.pos.addScaledVector(s,-a),i.has(`Space`)&&(r.pos.y+=a),(i.has(`KeyC`)||i.has(`ControlLeft`))&&(r.pos.y-=a),n.position.copy(r.pos),n.rotation.set(r.pitch,r.yaw,0,`YXZ`)}}project(e){let t=this.v.copy(e).project(this.game.camera),n=t.z>1;return{x:(t.x*.5+.5)*this.canvas.width,y:(-t.y*.5+.5)*this.canvas.height,behind:n}}drawEsp(e,t){let n=this.ctx,{width:r,height:i}=this.canvas;if(n.clearRect(0,0,r,i),this.game.state===`menu`)return;let a=this.game,o=a.neighbor;if(n.font=`12px ui-monospace, Menlo, Consolas, monospace`,n.textAlign=`center`,this.view!==`pov`){let s=this.project(o.pos),c=this.project(new q(o.pos.x,o.pos.y+2.05,o.pos.z)),l=o.pos.distanceTo(a.camera.position);if(!s.behind&&!c.behind){let r=Math.max(8,s.y-c.y),i=r*.45;n.strokeStyle=t,n.lineWidth=2,n.strokeRect(s.x-i/2,c.y,i,r);let a=o.task?` · ${o.task.station.type}`:``,u=`NEIGHBOR  ${l.toFixed(1)}m  ${e}${a}`,d=n.measureText(u).width+10;n.fillStyle=`rgba(0,0,0,0.6)`,n.fillRect(s.x-d/2,c.y-20,d,16),n.fillStyle=t,n.fillText(u,s.x,c.y-8),n.fillStyle=`rgba(0,0,0,0.6)`,n.fillRect(s.x-i/2,s.y+4,i,4),n.fillStyle=t,n.fillRect(s.x-i/2,s.y+4,i*(e===`ATTACK`?1:o.awareness),4)}else{a.camera.getWorldDirection(this.v);let e=Math.atan2(-this.v.x,-this.v.z),s=Math.atan2(-(o.pos.x-a.camera.position.x),-(o.pos.z-a.camera.position.z)),c=Math.atan2(Math.sin(s-e),Math.cos(s-e)),u=r/2-Math.sin(c)*(r/2-40),d=i/2+Math.cos(c)*(i/2-40)*(Math.abs(c)>Math.PI/2?1:-1);n.fillStyle=t,n.fillText(`▲ NEIGHBOR ${l.toFixed(0)}m`,Math.max(60,Math.min(r-60,u)),Math.max(20,Math.min(i-20,d)))}}if(this.showGraph){n.fillStyle=`#ff4fd8`;for(let e of this.graph.children){if(!e.userData.label)continue;let t=this.project(e.position);t.behind||n.fillText(e.userData.label,t.x,t.y-10)}}if(this.showLoot)for(let e of a.world.items){if(!e.important||e.consumed||e.held)continue;let t=this.project(e.pos);t.behind||(n.fillStyle=`#ffd166`,n.fillText(`◆ ${e.name}${e.container?` (in ${e.container.name})`:``} ${e.pos.distanceTo(a.camera.position).toFixed(0)}m`,t.x,t.y))}}panelRows(e,t){let n=this.game,r=n.neighbor,i=n.player,a=e=>`${e.x.toFixed(1)}, ${e.y.toFixed(1)}, ${e.z.toFixed(1)}`,o=e=>e===void 0?`never`:`${(n.time-e).toFixed(1)}s ago`,s=r.task,c=`—`;if(s){let e=Td[s.station.type].label;c=s.phase===`goto`?`heading off to: ${e}`:`${e} (${s.t.toFixed(1)} / ${s.dur.toFixed(1)}s)`}let l=r.lastHeard?`r=${r.lastHeard.radius.toFixed(1)}m, ${o(r.lastHeard.t)}`:`nothing yet`,u=!(r.task&&r.task.phase===`do`)&&r.pathIdx<r.path.length&&!(r.state===`patrol`&&r.wait>0)?`${r.path.length-r.pathIdx} waypoints left`:`—`,d=i.hidden?`hidden`:i.sprinting?`footsteps (running)`:i.crouching?`silent (crouched)`:i.moving?`silent (walking)`:`still`,f=n.world.doors.filter(e=>e.locks.length),p=f.map(e=>e.locks.map(e=>e.type===`key`?e.color:`boards`).join(`+`)).join(`, `)||`none`,m=n.renderer.info.render,h=e===`ATTACK`?1:r.awareness,g=e=>`█`.repeat(Math.round(e*10)).padEnd(10,`░`),_=(e,t,n)=>({t:`row`,k:e,v:t,c:n}),v=e=>({t:`sec`,text:e});return[{t:`title`,text:`DEBUG · House #${n.seed}`},v(`NEIGHBOR`),_(`Mode`,e,t),_(`State`,`${r.state}${this.frozen?` (frozen)`:``}`),_(`Chore`,c),_(`Awareness`,`${g(h)} ${Math.round(h*100)}%`),_(`Sees you`,r.sees?`YES`:`no`,r.sees?`#4cd964`:null),_(`Last saw you`,o(r.lastSeenAt)),_(`Last heard`,l),_(`Route`,u),_(`Distance`,`${r.pos.distanceTo(i.pos).toFixed(1)} m`),_(`Where`,this.roomAt(r.pos)),_(`Knows hiding spot`,i.hidden?r.sawHide?`YES`:`no`:`—`,i.hidden&&r.sawHide?`#ff3b30`:null),v(`YOU`),_(`Position`,a(i.pos)),_(`Where`,this.roomAt(i.pos)),_(`Noise`,d),_(`On his property`,n.onProperty(i.pos)?`yes`:`no`),_(`Holding`,i.held?i.held.name:`—`),v(`HOUSE`),_(`Locks left`,`${f.length} (${p})`),_(`Chores here`,[...new Set(r.stations.map(e=>e.type))].join(`, `)),v(`RENDER`),_(`FPS`,`${this.fps.value} · ${n.preset.label} · ${Math.round(n.scale*100)}% res`),_(`Draw calls`,`${m.calls} · ${(m.triangles/1e3).toFixed(0)}k tris`),{t:`keys`,lines:this.inVR()?Gd:Wd}]}updatePanel(e,t){let n=this.panelRows(e,t);if(this.inVR()){this.drawWrist(n);return}this.panel.innerHTML=n.map(e=>e.t===`title`?`<div class="dbg-title">${e.text}</div>`:e.t===`sec`?`<div class="dbg-sec">${e.text}</div>`:e.t===`keys`?`<div class="dbg-keys">${e.lines.join(` · `)}</div>`:`<div><span class="dbg-k">${e.k}</span>${e.c?`<b style="color:${e.c}">${e.v}</b>`:e.v}</div>`).join(``)}updateWrist(e){let t=this.game;if(!e){this.wrist&&(this.wrist.visible=!1);return}this.wrist||(this.wristCanvas=document.createElement(`canvas`),this.wristCanvas.width=512,this.wristCanvas.height=760,this.wristTex=new Ui(this.wristCanvas),this.wristTex.colorSpace=Ie,this.wrist=new X(new $i(.2,.296875),new ti({map:this.wristTex,transparent:!0,depthTest:!1,depthWrite:!1})),this.wrist.renderOrder=1002,this.wrist.position.set(0,.2,.03),this.wrist.rotation.x=-.35,this.panelTimer=0);let n=t.vr.hand(`left`).grip;this.wrist.parent!==n&&n.add(this.wrist),this.wrist.visible=this.panelOn}drawWrist(e){if(!this.wristCanvas)return;let t=this.wristCanvas.getContext(`2d`),n=this.wristCanvas.width,r=this.wristCanvas.height;t.clearRect(0,0,n,r),t.fillStyle=`rgba(10,12,16,0.85)`,t.beginPath(),t.roundRect(0,0,n,r,18),t.fill(),t.textBaseline=`middle`,t.textAlign=`left`;let i=(e,n,r)=>{let i=String(e);for(;i.length>1&&t.measureText(i).width>r;)i=i.slice(0,-1);t.fillText(i===String(e)?i:`${i.slice(0,-1)}…`,n,a)},a=30;for(let r of e)if(r.t===`title`)t.font=`bold 26px ${Ud}`,t.fillStyle=`#ffd166`,i(r.text,16,n-32),a+=36;else if(r.t===`sec`)a+=6,t.font=`bold 18px ${Ud}`,t.fillStyle=`#7fb2ff`,i(r.text,16,n-32),a+=26;else if(r.t===`row`)t.font=`18px ${Ud}`,t.fillStyle=`#9aa3ad`,i(r.k,16,180),t.fillStyle=r.c||`#e8e8e8`,r.c&&(t.font=`bold 18px ${Ud}`),i(r.v,200,n-216),a+=24;else if(r.t===`keys`){a+=10,t.font=`15px ${Ud}`,t.fillStyle=`#c9ced6`;for(let e of r.lines)i(e,16,n-32),a+=21}this.wristTex.needsUpdate=!0}tag(e){let t=this.tags.get(e);if(!t){let n=document.createElement(`canvas`);n.width=512,n.height=96;let r=new Ui(n);r.colorSpace=Ie,t=new Jr(new Pr({map:r,transparent:!0,depthTest:!1,depthWrite:!1})),t.renderOrder=1e3,t.userData={c:n,tex:r,text:``},this.group.add(t),this.tags.set(e,t)}return t}drawTag(e,t,n,r=-1){let i=`${t}|${n}|${r.toFixed(2)}`;if(e.userData.text===i)return;e.userData.text=i;let{c:a,tex:o}=e.userData,s=a.getContext(`2d`);s.clearRect(0,0,a.width,a.height),s.font=`bold 30px ${Ud}`,s.textAlign=`center`,s.textBaseline=`middle`;let c=Math.min(a.width,s.measureText(t).width+30);s.fillStyle=`rgba(0,0,0,0.65)`,s.fillRect((a.width-c)/2,8,c,48),s.fillStyle=n,s.fillText(t,a.width/2,33,a.width-20),r>=0&&(s.fillStyle=`rgba(0,0,0,0.65)`,s.fillRect(a.width/2-100,66,200,16),s.fillStyle=n,s.fillRect(a.width/2-98,68,196*r,12)),o.needsUpdate=!0}placeTag(e,t,n){e.position.copy(t);let r=St.clamp(t.distanceTo(n)*.05,.1,1.2);e.scale.set(512/96*r,r,1),e.visible=!0}updateTags(e,t,n,r){for(let e of this.tags.values())e.visible=!1;if(!e)return;let i=this.game,a=i.neighbor,o=i.camera.getWorldPosition(new q);if(this.view!==`pov`){let e=this.tag(`neighbor`);if(r||!e.userData.text){let r=a.task?` · ${a.task.station.type}`:``;this.drawTag(e,`NEIGHBOR ${a.pos.distanceTo(o).toFixed(1)}m ${t}${r}`,n,t===`ATTACK`?1:a.awareness)}this.placeTag(e,this.v.set(a.pos.x,a.pos.y+2.35,a.pos.z),o)}if(this.showGraph)for(let e of a.stations){let t=this.tag(e);this.drawTag(t,e.type,`#ff4fd8`),this.placeTag(t,this.v.copy(e.stand).setY(e.stand.y+.6),o)}if(this.showLoot)for(let e of i.world.items){if(!e.important||e.consumed||e.held)continue;let t=this.tag(e);this.drawTag(t,`◆ ${e.name}${e.container?` (in ${e.container.name})`:``}`,`#ffd166`),this.placeTag(t,this.v.copy(e.pos).setY(e.pos.y+.3),o)}}},Jd=class{constructor(){this.ws=null,this.id=-1,this.code=``,this.onMessage=()=>{},this.onClose=()=>{}}get open(){return!!this.ws&&this.ws.readyState===1}connect(){return new Promise((e,t)=>{let n=new URL(`mp`,window.location.href);n.protocol=n.protocol===`https:`?`wss:`:`ws:`,n.search=``,n.hash=``;let r;try{r=new WebSocket(n.href)}catch(e){t(e);return}let i=setTimeout(()=>{r.close(),t(Error(`timeout`))},8e3);r.onopen=()=>{clearTimeout(i),this.ws=r,e()},r.onerror=()=>{clearTimeout(i),t(Error(`connect failed`))},r.onclose=()=>{this.ws===r&&(this.ws=null,this.onClose())},r.onmessage=e=>{let t;try{t=JSON.parse(e.data)}catch{return}this.onMessage(t)}})}request(e,t){return new Promise((n,r)=>{let i=this.onMessage;this.onMessage=e=>{t.includes(e.t)?(this.onMessage=i,n(e)):e.t===`error`?(this.onMessage=i,r(Error(e.msg))):i(e)},this.raw(e)})}raw(e){this.open&&this.ws.send(JSON.stringify(e))}toHost(e){this.raw({t:`send`,to:`host`,d:e})}toAll(e,t){this.raw({t:`send`,to:`all`,d:e,x:t})}to(e,t){this.raw({t:`send`,to:e,d:t})}close(){if(this.ws){let e=this.ws;this.ws=null,e.close()}}},Yd=[`#e74c3c`,`#3498db`,`#2ecc71`,`#f1c40f`,`#9b59b6`,`#e67e22`,`#1abc9c`,`#ff6fb5`],Xd={crouch:1,moving:2,sprint:4,light:8,caught:16,hidden:32,hiding:64,stunned:128,vr:256,leftHand:512};function Zd(e){let t=new xn,n=e=>new pa({color:e,roughness:.8}),r=n(e),i=n(new Y(e).multiplyScalar(.6)),a=n(1578e4),o=n(3425902),s=n(15658734),c=(e,t,n,r,i,a)=>{let o=new X(t,n);return o.position.set(r,i,a),o.castShadow=!0,e.add(o),o},l=new xn;t.add(l);let u=[];for(let e of[-1,1]){let t=new xn;t.position.set(.09*e,.78,0),c(t,new Z(.15,.72,.17),o,0,-.36,0),c(t,new Z(.16,.08,.26),s,0,-.74,.04),l.add(t),u.push(t)}let d=new xn;d.position.y=.78,l.add(d),c(d,new Z(.4,.52,.24),r,0,.26,0);let f=[];for(let e of[-1,1]){let t=new xn;t.position.set(.26*e,.48,0),c(t,new Z(.12,.3,.13),r,0,-.13,0),c(t,new Z(.1,.24,.11),a,0,-.4,0),d.add(t),f.push(t)}let p=new xn;p.position.y=.56,d.add(p),c(p,new Z(.28,.3,.28),a,0,.16,0),c(p,new Z(.3,.1,.3),i,0,.33,0),c(p,new Z(.26,.03,.16),i,0,.29,.2);for(let e of[-1,1])c(p,new Z(.04,.04,.02),n(2236962),.07*e,.18,.14);for(let e of[...u,...f,d,p])vu(e);let m=f.map(e=>{let t=new xn;return t.position.set(0,-.55,.08),e.add(t),t});return{root:t,body:l,legs:u,arms:f,torso:d,head:p,hand:m[1],hands:m}}function Qd(e,t,n){let r=e.getContext(`2d`);r.clearRect(0,0,e.width,e.height),r.font=`bold 30px Trebuchet MS, sans-serif`,r.textAlign=`center`,r.textBaseline=`middle`;let i=Math.min(250,r.measureText(t).width+28);r.fillStyle=`rgba(0,0,0,0.55)`,r.beginPath(),r.roundRect(128-i/2,10,i,44,22),r.fill(),r.fillStyle=n,r.fillText(t,128,33,240)}function $d(e,t){let n=document.createElement(`canvas`);n.width=256,n.height=64,Qd(n,e,t);let r=new Ui(n);r.colorSpace=Ie;let i=new Jr(new Pr({map:r,transparent:!0,depthWrite:!1}));return i.scale.set(.8,.2,1),i.userData.setText=e=>{Qd(n,e,t),r.needsUpdate=!0},i}var ef=(e,t,n)=>e+Math.atan2(Math.sin(t-e),Math.cos(t-e))*n,tf=new q(0,1,0),nf=new q(0,-1,0),rf=new q;function af(e,t,n,r){e.root.updateMatrixWorld(!0);for(let[i,a]of[[0,e.arms[1]],[1,e.arms[0]]]){let o=rf.set(t[i*3],t[i*3+1],t[i*3+2]).applyAxisAngle(tf,n).add(r);e.torso.worldToLocal(o).sub(a.position),!(o.lengthSq()<1e-4)&&a.quaternion.setFromUnitVectors(nf,o.normalize())}}var of=class{constructor(e,t){this.game=e,this.id=t.id,this.name=t.name,this.color=t.color,this.role=t.role||`kid`,this.ch={pos:new q,vel:new q,radius:.3,height:1.7},this.target=new q,this.yaw=0,this.targetYaw=0,this.pitch=0,this.flags=0,this.spot=-1,this.hidden=null,this.held=null,this.state=null,this.speed=0,this.phase=0,this.stepAcc=0,this.seenState=!1,this.lastPos=new q,this.handsTarget=null,this.handsNow=null,this.vrTagged=!1,this.role===`kid`&&(this.model=Zd(t.color),this.tag=$d(t.name,t.color),this.tag.position.y=1.95,this.model.root.add(this.tag),this.model.root.visible=!1,e.scene.add(this.model.root))}get pos(){return this.ch.pos}get crouching(){return!!(this.flags&Xd.crouch)}get sprinting(){return!!(this.flags&Xd.sprint)}get caughtAnim(){return!!(this.flags&Xd.caught)}get stunned(){return!!(this.flags&Xd.stunned)}get inVR(){return!!(this.flags&Xd.vr)}eye(e=new q){return e.set(this.ch.pos.x,this.ch.pos.y+(this.crouching?.95:1.6),this.ch.pos.z)}setState(e){let[t,n,r,i,a,o,s]=e;this.target.set(t,n,r),this.targetYaw=i,this.pitch=a,this.flags=o,this.spot=s,this.hidden=s>=0&&o&Xd.hidden&&this.game.world.hideSpots[s]||null,this.ch.height=this.crouching?1.05:1.7,this.handsTarget=e.length>=13?e.slice(7,13).map(Number):null,this.handsTarget?this.handsNow||=[...this.handsTarget]:this.handsNow=null,(!this.seenState||this.ch.pos.distanceTo(this.target)>4)&&(this.ch.pos.copy(this.target),this.yaw=i),this.seenState=!0,this.state=e}update(e){if(!this.seenState)return;let t=Math.min(1,e*12);this.lastPos.copy(this.ch.pos),this.ch.pos.lerp(this.target,t),this.yaw=ef(this.yaw,this.targetYaw,t);let n=Math.hypot(this.ch.pos.x-this.lastPos.x,this.ch.pos.z-this.lastPos.z);if(this.speed+=((e>0?n/e:0)-this.speed)*Math.min(1,e*8),this.ch.vel.set((this.ch.pos.x-this.lastPos.x)/(e||1),0,(this.ch.pos.z-this.lastPos.z)/(e||1)),this.handsNow){let t=Math.min(1,e*15);for(let e=0;e<6;e++)this.handsNow[e]+=(this.handsTarget[e]-this.handsNow[e])*t}if(!this.model)return;let r=this.model;r.root.visible=!(this.flags&Xd.hidden),r.root.position.copy(this.ch.pos),r.root.rotation.y=this.yaw+Math.PI;let i=this.speed;this.phase+=e*(i>.3?3+i*1.6:0);let a=Math.min(1,i/3)*(this.sprinting?.9:.6),o=Math.sin(this.phase);r.legs[0].rotation.x=o*a,r.legs[1].rotation.x=-o*a,r.arms[0].rotation.set(-o*a,0,0),r.arms[1].rotation.set(this.held?-.9:o*a,0,0),r.head.rotation.x=-this.pitch*.6;let s=+!!this.crouching;r.body.position.y=-.32*s,r.torso.rotation.x=.35*s,s&&(r.legs[0].rotation.x-=.9,r.legs[1].rotation.x-=.9),this.caughtAnim&&(r.arms[0].rotation.x=-2.6+Math.sin(performance.now()*.03)*.4,r.arms[1].rotation.x=-2.6-Math.sin(performance.now()*.03)*.4),this.tag.visible=!this.caughtAnim,this.inVR!==this.vrTagged&&(this.vrTagged=this.inVR,this.tag.userData.setText(this.inVR?`${this.name} · VR`:this.name)),this.handsNow&&!this.caughtAnim&&this.reachArms(),i>.8&&!this.crouching&&Math.abs(this.ch.pos.y-this.lastPos.y)<.2&&(this.stepAcc+=i*e,this.stepAcc>(this.sprinting?2.1:1.7)&&(this.stepAcc=0,this.game.sound.stepAt(this.ch.pos,this.sprinting)))}reachArms(){let e=this.model;if(af(e,this.handsNow,this.yaw,this.ch.pos),this.held){let t=e.hands[this.flags&Xd.leftHand?1:0];this.held.mesh.parent!==t&&t.add(this.held.mesh)}}attachItem(e){if(this.held=e,!this.model){e.mesh.visible=!1;return}e.mesh.visible=!0,this.model.hands[this.inVR&&!(this.flags&Xd.leftHand)?0:1].add(e.mesh),e.mesh.position.set(0,0,.05),e.mesh.rotation.set(0,0,0),e.mesh.scale.setScalar(e.radius>.2?.6:1)}detachItem(e){this.held===e&&(this.held=null),this.game.scene.add(e.mesh),e.mesh.visible=!0,e.mesh.scale.setScalar(1)}dispose(){this.held&&this.detachItem(this.held),this.model&&this.game.scene.remove(this.model.root)}},sf=8,cf=`#ffd23f`,lf=class{constructor(e){this.game=e,this.kids=new Map,this.rings=[],this.group=new xn,e.scene.add(this.group),this.ringGeo=new ea(.7,1,40),this.ringGeo.rotateX(-Math.PI/2),this.beamGeo=new qi(.07,.07,7,8,1,!0),this.beamGeo.translate(0,3.5,0),this.canvas=document.getElementById(`heardCanvas`),this.ctx=this.canvas.getContext(`2d`),this.canvas.classList.remove(`hidden`),this.v=new q,this.drawn=!1,this.beacons=new Map}setBeacon(e,t,{color:n=`#4cd964`,label:r=``,figure:i=!1}={}){let a=this.beacons.get(e);if(!t){a&&(a.root.visible=!1);return}if(!a){let t=new xn,o=this.overlay(n,.7);if(i){let e=new X(new qi(.28,.3,1.35,12),o);e.position.y=.9;let n=new X(new ta(.22,12,10),o);n.position.y=1.8,t.add(e,n)}else{let e=new X(this.ringGeo,o);e.scale.setScalar(.8),e.position.y=.05,t.add(e)}if(t.add(new X(this.beamGeo,this.overlay(n,.35))),r){let e=$d(r,n);e.material.depthTest=!1,e.position.y=i?2.3:1.6,t.add(e)}t.traverse(e=>{e.renderOrder=991}),this.group.add(t),a={root:t,mat:o,color:n,label:r,t:0},this.beacons.set(e,a)}a.root.position.copy(t),a.root.visible=!0}overlay(e,t){return new ti({color:e,transparent:!0,opacity:t,depthTest:!1,depthWrite:!1})}kidMark(e){let t=this.kids.get(e);if(t)return t;let n=this.game.mp.roster.get(e),r=n?n.color:`#ffcc00`,i=this.overlay(r,.75),a=new xn,o=new X(new qi(.2,.22,1.1,12),i);o.position.y=.72;let s=new X(new ta(.17,12,10),i);s.position.y=1.47;let c=new X(this.beamGeo,this.overlay(r,.3));a.add(o,s,c);let l=n?n.name:`Someone`,u=$d(`${l}?`,r);return u.material.depthTest=!1,u.position.y=1.95,a.add(u),a.traverse(e=>{e.renderOrder=990}),this.group.add(a),t={id:e,root:a,mat:i,tag:u,name:l,color:r,t:0,shown:-1},this.kids.set(e,t),t}show(e){if(e.id>=0&&Array.isArray(e.at)){let t=this.kidMark(e.id);t.root.position.set(e.at[0],e.at[1],e.at[2]),t.root.visible=!0,t.t=0,t.shown=-1;return}if(!Array.isArray(e.p))return;let t=this.rings.find(e=>!e.root.visible)||this.addRing();t.root.position.set(e.p[0],e.p[1]+.05,e.p[2]),t.root.visible=!0,t.t=0}addRing(){let e=new xn,t=this.overlay(cf,1),n=new X(this.ringGeo,t),r=new X(this.ringGeo,t),i=this.overlay(cf,.45),a=new X(this.beamGeo,i);e.add(n,r,a),e.traverse(e=>{e.renderOrder=989}),this.group.add(e);let o={root:e,mesh:n,inner:r,mat:t,beamMat:i,t:0};return this.rings.push(o),o}update(e){let t=this.game.mp.peers;for(let n of this.kids.values()){if(!n.root.visible)continue;let r=t.get(n.id);if(!r||r.caughtAnim){n.root.visible=!1;continue}n.t+=e,n.mat.opacity=.75+.2*Math.sin(n.t*5);let i=Math.floor(n.t);i!==n.shown&&(n.shown=i,n.tag.userData.setText(i<1?`${n.name}?`:`${n.name}? · ${i}s`))}for(let t of this.beacons.values())t.root.visible&&(t.t+=e,t.mat.opacity=.6+.25*Math.sin(t.t*4));for(let t of this.rings){if(!t.root.visible)continue;if(t.t+=e,t.t>sf){t.root.visible=!1;continue}let n=Math.min(1,sf-t.t),r=t.t%1.2/1.2,i=(t.t+.6)%1.2/1.2;t.mesh.scale.setScalar(.3+r*1.9),t.inner.scale.setScalar(.3+i*1.9),t.mat.opacity=n*.95,t.beamMat.opacity=n*(.35+.15*Math.sin(t.t*6))}this.drawArrows()}drawArrows(){let e=this.canvas;(e.width!==window.innerWidth||e.height!==window.innerHeight)&&(e.width=window.innerWidth,e.height=window.innerHeight);let t=this.ctx,n=e.width,r=e.height;this.drawn&&t.clearRect(0,0,n,r),this.drawn=!1;let i=this.game.camera,a=[];for(let e of this.kids.values())e.root.visible&&a.push({pos:e.root.position,y:1.2,color:e.color,label:e.name});for(let e of this.rings)e.root.visible&&a.push({pos:e.root.position,y:.5,color:cf,label:``});for(let e of this.beacons.values())e.root.visible&&a.push({pos:e.root.position,y:1,color:e.color,label:e.label});if(a.length)for(let e of a){let a=this.v.set(e.pos.x,e.pos.y+e.y,e.pos.z).project(i),o=a.z>1;if(!o&&Math.abs(a.x)<.92&&Math.abs(a.y)<.9)continue;let s=o?-a.x:a.x,c=o?-a.y:a.y;o&&Math.abs(s)<.01&&Math.abs(c)<.01&&(c=-1);let l=1/Math.max(Math.abs(s)/.9,Math.abs(c)/.85,1e-6);s*=l,c*=l;let u=St.clamp((s*.5+.5)*n,36,n-36),d=St.clamp((-c*.5+.5)*r,36,r-36),f=Math.atan2(d-r/2,u-n/2);if(t.save(),t.translate(u,d),t.rotate(f),t.fillStyle=e.color,t.strokeStyle=`rgba(0,0,0,0.7)`,t.lineWidth=3,t.beginPath(),t.moveTo(16,0),t.lineTo(-10,-12),t.lineTo(-4,0),t.lineTo(-10,12),t.closePath(),t.stroke(),t.fill(),t.restore(),e.label){t.font=`bold 13px Trebuchet MS, sans-serif`,t.textAlign=`center`,t.fillStyle=e.color,t.strokeStyle=`rgba(0,0,0,0.8)`,t.lineWidth=3;let n=u-Math.cos(f)*30,r=d-Math.sin(f)*30+4;t.strokeText(e.label,n,r),t.fillText(e.label,n,r)}this.drawn=!0}}},uf=1/15,df=2,ff=[`patrol`,`task`,`investigate`,`chase`,`stunned`,`openCloset`],pf=new Set([`door`,`pry`,`thud`,`appliance`,`chore`,`grunt`,`alert`]),mf=8,hf=25,gf=3.5,_f=[10,20],vf=8,yf=15,bf=new Set([`nap`,`mow`]),xf=e=>document.getElementById(e),Sf=e=>Math.round(e*100)/100,Cf=e=>String(e||``).replace(/[^\p{L}\p{N} _.'-]/gu,``).trim().slice(0,16)||`Player`,wf=class{constructor(e){this.game=e,this.net=new Jd,this.inRoom=!1,this.started=!1,this.isHost=!1,this.myId=-1,this.mode=`coop`,this.neighborPick=-1,this.roster=new Map,this.peers=new Map,this.sendT=0,this.fullT=0,this.lastSent={},this.itemSent=[],this.catches=0,this.catchTarget=0,this.released=new Map,this.npc=null,this.vsGrab=-1,this.duty=null,this.dutyView=null,this.skipping=!1,this.tmpV=new q,this.net.onMessage=e=>this.onRelay(e),this.net.onClose=()=>this.lost(`Lost the connection to the game.`),this.bindUi(),this.autoJoin()}get name(){return Cf(xf(`mpName`).value)}bindUi(){let e=xf(`mpName`);try{e.value=localStorage.getItem(`hn-name`)||``}catch{}e.addEventListener(`change`,()=>{try{localStorage.setItem(`hn-name`,this.name)}catch{}}),xf(`mpBtn`).addEventListener(`click`,()=>this.openMenu()),xf(`mpBack`).addEventListener(`click`,()=>this.leave()),xf(`mpHostBtn`).addEventListener(`click`,()=>this.host()),xf(`mpJoinBtn`).addEventListener(`click`,()=>this.join(xf(`mpCode`).value)),xf(`mpCode`).addEventListener(`keydown`,e=>{e.key===`Enter`&&this.join(xf(`mpCode`).value)}),xf(`mpCopy`).addEventListener(`click`,()=>{let e=new URL(window.location.href);e.search=`?room=${this.net.code}`,navigator.clipboard?.writeText(e.href).then(()=>this.msg(`Invite link copied!`),()=>this.msg(e.href))});for(let e of document.querySelectorAll(`input[name="mpMode"]`))e.addEventListener(`change`,()=>{this.isHost&&(this.mode=e.value,this.broadcastLobby())});xf(`mpNeighbor`).addEventListener(`change`,e=>{this.neighborPick=Number(e.target.value),this.broadcastLobby()}),xf(`mpGo`).addEventListener(`click`,()=>this.hostStart()),xf(`mpGoneBtn`).addEventListener(`click`,()=>{this.game.allowLeave(),window.location.href=window.location.pathname})}openMenu(){xf(`menu`).classList.add(`hidden`),xf(`mpMenu`).classList.remove(`hidden`),xf(`mpStart`).classList.remove(`hidden`),xf(`mpLobby`).classList.add(`hidden`),this.msg(``);let e=new URLSearchParams(window.location.search).get(`room`);e&&(xf(`mpCode`).value=e.toUpperCase())}msg(e){xf(`mpMsg`).textContent=e}busy(e){for(let t of[`mpHostBtn`,`mpJoinBtn`])xf(t).disabled=e}async connect(){if(this.net.open)return!0;this.msg(`Connecting...`);try{return await this.net.connect(),!0}catch{return this.msg("Couldn't reach the game server. Multiplayer needs the game running from `npm run dev` or `npm run share` (it won't work on GitHub Pages)."),!1}}async host(){if(this.busy(!0),!await this.connect())return this.busy(!1);try{let e=await this.net.request({t:`host`},[`hosted`]);this.net.code=e.code,this.myId=0,this.isHost=!0,this.inRoom=!0,this.roster.set(0,{id:0,name:this.name,color:Yd[0],role:`kid`}),this.showLobby(),this.broadcastLobby(),this.msg(``)}catch(e){this.msg(e.message)}this.busy(!1)}async join(e){if(e=String(e||``).trim().toUpperCase(),e.length!==4){this.msg(`Type the 4-letter room code.`);return}if(this.busy(!0),!await this.connect())return this.busy(!1);try{let t=await this.net.request({t:`join`,code:e},[`joined`]);this.net.code=t.code,this.myId=t.id,this.inRoom=!0,this.net.toHost({k:`hello`,name:this.name,seed:this.game.seed}),this.msg(`Joining...`)}catch(e){this.msg(e.message),this.net.close()}this.busy(!1)}autoJoin(){let e=null;try{e=JSON.parse(sessionStorage.getItem(`hn-join`)||`null`),sessionStorage.removeItem(`hn-join`)}catch{}e&&(xf(`mpName`).value=e.name,this.openMenu(),xf(`mpCode`).value=e.code,this.join(e.code))}leave(){if(this.inRoom){this.net.close(),this.game.allowLeave(),window.location.href=window.location.pathname;return}xf(`mpMenu`).classList.add(`hidden`),xf(`menu`).classList.remove(`hidden`)}showLobby(){xf(`mpStart`).classList.add(`hidden`),xf(`mpLobby`).classList.remove(`hidden`),xf(`mpRoom`).textContent=this.net.code,this.renderLobby()}renderLobby(){let e=xf(`mpPlayers`);e.textContent=``;for(let t of this.roster.values()){let n=document.createElement(`li`),r=document.createElement(`span`);r.className=`dot`,r.style.background=t.color,n.append(r,document.createTextNode(`${t.name}${t.id===this.myId?` (you)`:``}${t.id===0?` · host`:``}`)),e.appendChild(n)}for(let e of document.querySelectorAll(`input[name="mpMode"]`))e.checked=e.value===this.mode,e.disabled=!this.isHost;let t=xf(`mpNeighbor`);t.disabled=!this.isHost;let n=this.neighborPick;t.textContent=``;let r=(e,n)=>{let r=document.createElement(`option`);r.value=String(e),r.textContent=n,t.appendChild(r)};r(-1,`Random`);for(let e of this.roster.values())r(e.id,e.name);t.value=this.roster.has(n)?String(n):`-1`,xf(`mpNeighborRow`).classList.toggle(`hidden`,this.mode!==`versus`);let i=this.mode===`coop`||this.roster.size>=2;xf(`mpGo`).classList.toggle(`hidden`,!this.isHost),xf(`mpGo`).disabled=!i,xf(`mpWait`).textContent=this.isHost?i?`House #${this.game.seed}. Everyone in? Press Start.`:`Playing as the neighbor needs at least 2 players.`:`Waiting for the host to start...`}broadcastLobby(){this.renderLobby(),this.net.toAll({k:`lobby`,players:[...this.roster.values()],mode:this.mode,pick:this.neighborPick})}onRelay(e){if(e.t!==`peer`){if(e.t===`left`)return this.playerLeft(e.id);if(e.t===`closed`)return this.lost(`The host left the game.`);e.t===`msg`&&e.d&&(this.isHost?this.fromPlayer(e.from,e.d):this.fromHost(e.d))}}lost(e){this.inRoom&&(this.inRoom=!1,document.pointerLockElement&&document.exitPointerLock(),this.game.vr.active&&(this.game.vr.toast(e),setTimeout(()=>this.game.vr.exit(),2500)),xf(`mpGoneText`).textContent=e,xf(`mpGone`).classList.remove(`hidden`))}fromPlayer(e,t){let n=this.game;if(t.k===`hello`){if(this.roster.has(e))return;if(t.seed!==n.seed){this.net.to(e,{k:`welcome`,seed:n.seed,started:this.started});return}let r=new Set([...this.roster.values()].map(e=>e.color)),i=Yd.find(e=>!r.has(e))||Yd[e%Yd.length],a={id:e,name:Cf(t.name),color:i,role:`kid`};this.roster.set(e,a),this.net.to(e,{k:`welcome`,seed:n.seed,started:this.started}),this.started?(this.addPeer(a),this.catchTarget+=mf,this.net.to(e,this.startMessage()),this.net.toAll({k:`roster`,players:[...this.roster.values()]},e),n.toast(`${a.name} joined.`),this.fullT=0):this.broadcastLobby();return}let r=this.peers.get(e);if(r&&this.started){if(t.k===`me`&&Array.isArray(t.s)){let e=r.hidden;r.setState(t.s.map(Number)),r.hidden&&!e&&this.game.peerHid(r)}else t.k===`act`&&n.applyAct(r,t)}}playerLeft(e){let t=this.roster.get(e);if(!t)return;this.roster.delete(e);let n=this.peers.get(e);if(n&&(n.held&&this.game.freeItem(n,n.held,n.pos.clone().setY(n.pos.y+.8),new q,!1,!1),n.dispose(),this.peers.delete(e)),!this.started){this.broadcastLobby();return}this.game.toast(`${t.name} left.`),this.net.toAll({k:`roster`,players:[...this.roster.values()]}),this.mode===`versus`&&(t.role===`neighbor`?this.finish(`kids`,null,`${t.name} (the neighbor) left the game.`):[...this.roster.values()].some(e=>e.role===`kid`)||this.finish(`neighbor`,null,`All the kids left.`))}startMessage(){return{k:`start`,mode:this.mode,players:[...this.roster.values()],target:this.catchTarget}}hostStart(){if(!this.isHost||this.started)return;if(this.mode===`versus`){if(this.roster.size<2)return;let e=[...this.roster.keys()],t=this.roster.has(this.neighborPick)?this.neighborPick:e[Math.random()*e.length|0];for(let e of this.roster.values())e.role=e.id===t?`neighbor`:`kid`}else for(let e of this.roster.values())e.role=`kid`;let e=[...this.roster.values()].filter(e=>e.role===`kid`).length;this.catchTarget=e*mf;let t=this.startMessage();this.net.toAll(t),this.begin(t)}fromHost(e){let t=this.game;switch(e.k){case`welcome`:if(e.seed!==t.seed){try{sessionStorage.setItem(`hn-join`,JSON.stringify({code:this.net.code,name:this.name}))}catch{}this.net.onClose=()=>{},this.net.close(),this.game.allowLeave(),window.location.search=`?seed=${e.seed}`;return}this.showLobby(),this.msg(e.started?`Game in progress, jumping in...`:``);break;case`lobby`:this.roster=new Map(e.players.map(e=>[e.id,e])),this.mode=e.mode,this.neighborPick=e.pick,this.renderLobby();break;case`start`:this.catchTarget=e.target,this.begin(e);break;case`roster`:this.syncRoster(e.players);break;case`s`:this.applySnapshot(e);break;case`snd`:this.playSound(e.n,e.a);break;case`win`:{let n=t.world.windows[e.i];n&&t.breakWindow(n,new q(...e.d));break}case`toast`:t.toast(String(e.text),e.ms||3200);break;case`caught`:t.caught();break;case`stun`:t.stunSelf();break;case`heard`:this.showHeard(e);break;case`duty`:this.dutyView=e,e.say&&t.toast(String(e.say),3e3);break;case`end`:t.mpEnd(e.who,e.text)}}syncRoster(e){let t=new Set(e.map(e=>e.id));for(let[e,n]of this.peers)t.has(e)||(this.started&&this.game.toast(`${n.name} left.`),n.dispose(),this.peers.delete(e));for(let t of e)!this.roster.has(t.id)&&this.started&&t.id!==this.myId&&this.game.toast(`${t.name} joined.`),t.id!==this.myId&&!this.peers.has(t.id)&&this.addPeer(t);this.roster=new Map(e.map(e=>[e.id,e]))}get me(){return this.roster.get(this.myId)}get neighborId(){for(let e of this.roster.values())if(e.role===`neighbor`)return e.id;return-1}addPeer(e){let t=new of(this.game,e);return this.peers.set(e.id,t),t}begin(e){this.started=!0,this.mode=e.mode,this.roster=new Map(e.players.map(e=>[e.id,e]));for(let t of e.players)t.id!==this.myId&&!this.peers.has(t.id)&&this.addPeer(t);xf(`mpMenu`).classList.add(`hidden`),this.game.startOnline(this.me?this.me.role:`kid`),this.startBackgroundTicker()}shareSounds(e){return new Proxy(e,{get:(e,t)=>{let n=e[t];return typeof n==`function`?pf.has(t)?(...r)=>{n.apply(e,r),this.shareSound(t,r)}:n.bind(e):n}})}shareSound(e,t,n){if(!this.started||!this.isHost)return;let r=t.map(e=>e&&e.isVector3?{v:[Sf(e.x),Sf(e.y),Sf(e.z)]}:e);this.net.toAll({k:`snd`,n:e,a:r},n)}playSound(e,t){let n=this.game.sound;n.ok()&&typeof n[e]==`function`&&Array.isArray(t)&&n[e](...t.map(e=>e&&e.v?new q(...e.v):e))}toastTo(e,t,n){!e||e===this.game.player?this.game.toast(t,n):this.isHost&&e.id!==void 0&&this.net.to(e.id,{k:`toast`,text:t,ms:n})}soundTo(e,t,...n){e===this.game.player?this.game.sound[t](...n):this.net.to(e.id,{k:`snd`,n:t,a:n})}sendAct(e){this.net.toHost({k:`act`,...e})}catchPlayer(e,t){if(this.catches++,e===this.game.player?this.game.caught():(e.flags|=Xd.caught,this.net.to(e.id,{k:`caught`})),this.mode===`versus`){this.vsGrab=0;let t=e===this.game.player?this.me.name:e.name,n=this.neighborId;this.toastTo(n===this.myId?this.game.player:this.peers.get(n),`Got ${t}! (${this.catches} / ${this.catchTarget})`,2200),this.duty&&(this.assignChore(this.duty.station||this.duty.prev),this.duty.huntT=0,this.duty.skipping=!1,this.duty.calmUntil=this.game.time+gf,this.tellDuty(`Back to your chores: ${this.choreName(this.duty.station)}.`)),this.catches>=this.catchTarget&&this.finish(`neighbor`,null,`The neighbor caught the kids ${this.catches} times.`)}else t&&this.game.toast(t,2200)}neighborHears(e){let t=this.neighborId,n=e.owner||e.by;if(t<0||n&&n.role===`neighbor`)return;let r=this.game;if(!r.onProperty(e.pos)||e.pos.distanceTo(r.neighbor.pos)>=e.radius)return;this.hunt(hf);let i=e.by&&e.by.role===`kid`?e.by:null,a={k:`heard`,p:[Sf(e.pos.x),Sf(e.pos.y),Sf(e.pos.z)],r:e.radius,id:i?i.id:-1,at:i?[Sf(i.pos.x),Sf(i.pos.y),Sf(i.pos.z)]:null};t===this.myId?this.showHeard(a):this.net.to(t,a)}showHeard(e){this.heard||=new lf(this.game),this.heard.show(e)}finish(e,t,n){if(!this.isHost||this.game.state===`ending`||this.game.state===`won`)return;let r=t?t===this.game.player?this.me.name:t.name:``,i=n||(e===`kids`?`${r} got into the basement!`:`The neighbor won.`);this.net.toAll({k:`end`,who:e,text:i}),this.game.mpEnd(e,i)}update(e){if(!this.started)return;let t=this.game;for(let t of this.peers.values())t.update(e);if(this.heard&&this.heard.update(e),this.mode===`versus`?(this.isHost&&t.state!==`ending`&&t.state!==`won`&&this.updateDuty(e),this.updateVersusNeighbor(e),this.updateVersusMarks()):this.isHost||this.puppetNeighbor(e),this.isHost||this.smoothItems(e),this.sendT-=e,this.fullT-=e,!(this.sendT>0)){if(this.sendT=uf,this.isHost){let e=this.fullT<=0;e&&(this.fullT=df),this.net.toAll(this.snapshot(e))}else t.state!==`won`&&this.net.toHost({k:`me`,s:this.myState()})}}myState(){let e=this.game,t=e.player,n=0;t.crouching&&(n|=Xd.crouch),t.moving&&(n|=Xd.moving),t.sprinting&&(n|=Xd.sprint),e.flashlightOn&&(n|=Xd.light),e.state===`caught`&&(n|=Xd.caught),t.hidden&&(n|=Xd.hidden),e.hideAnim&&(n|=Xd.hiding),e.stunned>0&&(n|=Xd.stunned);let r=t.hidden||e.hideAnim&&e.hideAnim.spot,i=t.facing(),a=[Sf(t.pos.x),Sf(t.pos.y),Sf(t.pos.z),Sf(i.yaw),Sf(i.pitch),n,r?e.world.hideSpots.indexOf(r):-1];return t.vr&&(a[5]|=Xd.vr,t.vr.heldHand&&t.vr.heldHand.handedness===`left`&&(a[5]|=Xd.leftHand),a.push(...t.vr.handsLocal(i.yaw))),a}snapshot(e){let t=this.game,n=t.world,r={k:`s`};r.p=[[this.myId,...this.myState()]];for(let e of this.peers.values())e.state&&r.p.push([e.id,...e.state.slice(0,5),e.flags,...e.state.slice(6)]);let i=t.neighbor,a=i.task,o=n.stations.find(e=>e.mower),s=o?o.mower:null;r.n=[Sf(i.pos.x),Sf(i.pos.y),Sf(i.pos.z),Sf(i.heading),Sf(i.speed),ff.indexOf(i.state),Sf(i.awareness),a?i.stations.indexOf(a.station):-1,a&&a.phase===`do`?1:0,a?Sf(a.t):0,+!!i.grabbing,Sf(i.catchT||0),s?Sf(s.position.x):0,s?Sf(s.position.z):0,s?Sf(s.rotation.y):0,i.focus&&i.focus.id!==void 0?i.focus.id:-1],r.g=[this.catches,this.catchTarget,this.duty&&this.duty.skipping?1:0];let c=(e,t)=>e.map(e=>t(e)?`1`:`0`).join(``),l={d:c(n.doors,e=>e.open),L:n.doors.map(e=>e.locks.map(e=>e.type===`key`?e.color:`boards`).join(`,`)).join(`|`),c:c(n.containers,e=>e.open),a:c(n.appliances,e=>e.on),w:c(n.windows,e=>e.broken),h:c(n.hideSpots,e=>e.target===1)};for(let[t,n]of Object.entries(l))(e||this.lastSent[t]!==n)&&(r[t]=n,this.lastSent[t]=n);let u=[];return n.items.forEach((t,r)=>{let i=t.consumed?-2:t.held?t.holder:-1,a=[r,Sf(t.pos.x),Sf(t.pos.y),Sf(t.pos.z),Sf(t.mesh.rotation.x),Sf(t.mesh.rotation.y),Sf(t.mesh.rotation.z),i,t.container?n.containers.indexOf(t.container):-1],o=a.join(`,`);(e||this.itemSent[r]!==o)&&(u.push(a),this.itemSent[r]=o)}),u.length&&(r.it=u),r}applySnapshot(e){let t=this.game,n=t.world;if(e.p)for(let t of e.p){if(t[0]===this.myId)continue;let e=this.peers.get(t[0]);e&&e.setState(t.slice(1))}if(e.n&&(this.npc=e.n),e.g&&(this.catches=e.g[0],this.catchTarget=e.g[1],this.setSkipping(!!e.g[2])),e.d&&n.doors.forEach((t,n)=>{let r=e.d[n]===`1`;t.open!==r&&t.setOpen(r)}),e.L!==void 0){let t=e.L.split(`|`);n.doors.forEach((e,n)=>{let r=(t[n]||``).split(`,`).filter(Boolean);for(let t of[...e.locks]){let n=t.type===`key`?t.color:`boards`,i=r.indexOf(n);i>=0?r.splice(i,1):e.removeLock(t)}})}if(e.c&&n.containers.forEach((t,n)=>{t.open=e.c[n]===`1`}),e.a&&n.appliances.forEach((n,r)=>{let i=e.a[r]===`1`;n.on!==i&&t.setApplianceVisual(n,i)}),e.w&&n.windows.forEach((t,n)=>{e.w[n]===`1`&&!t.broken&&(t.broken=!0,t.hide(),t.collider.enabled=!1)}),e.h){let r=t.player.hidden||t.hideAnim&&t.hideAnim.spot;n.hideSpots.forEach((t,n)=>{t!==r&&(t.target=+(e.h[n]===`1`))})}if(e.it)for(let t of e.it)this.applyItem(t)}applyItem(e){let t=this.game,n=t.world,[r,i,a,o,s,c,l,u,d]=e,f=n.items[r];if(!f)return;let p=t.player,m=this.released.get(r),h=m!==void 0&&t.time-m<1.2;if(f.holderPeer&&f.holderPeer.id!==u&&(f.holderPeer.detachItem(f),f.holderPeer=null),u===-2){p.held===f&&t.dropVisual(f),f.consumed=!0,f.held=!1,f.mesh.visible=!1;return}if(u===this.myId){p.held!==f&&!h&&t.holdVisual(f),f.held=!0,f.holder=u;return}if(p.held===f&&t.dropVisual(f),u>=0){let e=this.peers.get(u);f.held=!0,f.holder=u,e&&f.holderPeer!==e&&(e.attachItem(f),f.holderPeer=e);return}f.held=!1,f.holder=-1,f.netPos||(f.netPos=new q(i,a,o),f.pos.set(i,a,o)),f.netPos.set(i,a,o),f.mesh.rotation.set(s,c,l);let g=d>=0?n.containers[d]:null;f.container!==g&&(f.container&&f.container.item===f&&(f.container.item=null),f.container=g,g&&(g.item=f))}smoothItems(e){let t=Math.min(1,e*14);for(let e of this.game.world.items)!e.netPos||e.held||e.consumed||(e.pos.distanceToSquared(e.netPos)>16?e.pos.copy(e.netPos):e.pos.lerp(e.netPos,t),e.mesh.position.copy(e.pos))}puppetNeighbor(e){let t=this.npc;if(!t)return;let n=this.game.neighbor;n.puppet(e,{x:t[0],y:t[1],z:t[2],heading:t[3],speed:t[4],state:ff[t[5]]||`patrol`,awareness:t[6],station:t[7]>=0?n.stations[t[7]]:null,doing:t[8]===1,taskT:t[9],grabbing:t[10]===1,catchT:t[11],focus:t[15]});let r=this.game.world.stations.find(e=>e.mower);r&&t[7]>=0&&n.stations[t[7]]&&n.stations[t[7]].type===`mow`&&(r.mower.position.set(t[12],r.mower.position.y,t[13]),r.mower.rotation.y=t[14]);let i=n.state===`chase`&&t[15]===this.myId;i&&!this.wasChasingMe&&this.game.onSpotted(this.game.player),this.wasChasingMe=i,this.game.sound.setChase(n.state===`chase`)}updateVersusNeighbor(e){let t=this.game,n=t.neighbor,r=this.neighborId;this.vsGrab>=0&&(this.vsGrab+=e),this.vsGrab>1.8&&(this.vsGrab=-1);let i=this.isHost?this.duty:null,a=i&&i.huntT<=0&&i.at?i.station:null,o=i?i.dur-i.t:0;if(r===this.myId){let r=t.player.facing().yaw;if(this.isHost){let i=t.player;n.puppet(e,{x:i.pos.x,y:i.pos.y,z:i.pos.z,heading:r+Math.PI,speed:0,state:`patrol`,awareness:0,station:a,doing:!0,taskT:o,grabbing:!1,catchT:0,focus:-1})}n.model.root.visible=!1,n.ch.pos.copy(t.player.pos),n.heading=r+Math.PI,n.speed=Math.hypot(t.player.ch.vel.x,t.player.ch.vel.z),n.state=t.stunned>0?`stunned`:`patrol`,n.grabbing=this.vsGrab>=0,n.catchT=Math.max(0,this.vsGrab);return}n.model.root.visible=!0;let s=this.peers.get(r);if(this.isHost){if(!s)return;n.puppet(e,{x:s.target.x,y:s.target.y,z:s.target.z,heading:s.targetYaw+Math.PI,speed:s.speed,state:s.stunned?`stunned`:`patrol`,awareness:0,station:a,doing:!0,taskT:o,grabbing:this.vsGrab>=0,catchT:Math.max(0,this.vsGrab),focus:-1})}else this.puppetNeighbor(e);let c=n.task,l=c&&c.phase===`do`&&c.chore.fixed;s&&s.handsNow&&!n.grabbing&&!l&&af(n.model,s.handsNow,n.heading-Math.PI,n.ch.pos)}neighborPlayer(){let e=this.neighborId;return e===this.myId?this.game.player:this.peers.get(e)}choreName(e){if(!e)return`nothing`;let t=Td[e.type].label,n=e.room>=0?this.game.world.plan.rooms[e.room]:null;return`${t} (${n?`${n.type}${n.floor?`, upstairs`:``}`:`outside`})`}travelTime(e){let t=this.game,n=this.neighborPlayer();if(!n||!e.via)return 20;let r=t.nav.nearest(n.pos),i=t.nav.path(r,e.via);if(!i)return 30;let a=n.pos.distanceTo(t.nav.pos(i[0]))+t.nav.pos(i[i.length-1]).distanceTo(e.stand);for(let e=1;e<i.length;e++)a+=t.nav.pos(i[e-1]).distanceTo(t.nav.pos(i[e]));return a/3.4}assignChore(e){let t=this.game,n=t.world.navData.home,r=t.neighbor.stations.filter(r=>!bf.has(r.type)&&Td[r.type]&&r!==e&&r.via&&t.nav.path(n,r.via)),i=r.length?r[Math.random()*r.length|0]:null,a=this.duty||={huntT:0,skipping:!1,at:!1};a.station=i,a.dur=_f[0]+Math.random()*(_f[1]-_f[0]),a.t=a.dur,a.away=0,a.allow=i?this.travelTime(i)+vf:1/0,a.soundT=0,a.sent=0,a.breakT=0}hunt(e){this.mode===`versus`&&this.duty&&(this.duty.skipping||this.game.time<(this.duty.calmUntil||0)||(this.duty.huntT<=0&&this.tellDuty(`Something's up. Go and look!`),this.duty.huntT=Math.max(this.duty.huntT,e),this.duty.skipping=!1))}tellDuty(e){let t=this.duty;if(!t)return;let n=t.station,r={k:`duty`,l:this.choreName(n),p:n?[Sf(n.stand.x),Sf(n.stand.y),Sf(n.stand.z)]:null,t:Math.ceil(t.t),h:Math.ceil(Math.max(0,t.huntT)),sk:+!!t.skipping,at:+!!t.at,b:Math.ceil(Math.max(0,t.breakT||0))};e&&(r.say=e);let i=this.neighborId;i===this.myId?(this.dutyView=r,e&&this.game.toast(e,3e3)):i>=0&&this.net.to(i,r)}updateDuty(e){let t=this.game,n=this.neighborPlayer();if(!n)return;this.duty||(this.assignChore(null),this.tellDuty(`Your chore: ${this.choreName(this.duty.station)}. Follow the green marker.`));let r=this.duty,i=t.neighbor,a=[t.player,...this.peers.values()].filter(e=>e.role===`kid`);for(let e of a)if(!((e===t.player?t.state===`caught`:e.caughtAnim)||e.hidden||!t.onProperty(e.pos))&&i.canSee(e)){this.hunt(hf);break}let o=!1;if(r.breakT>0&&(r.breakT-=e,r.breakT<=0&&(this.assignChore(r.prev),this.tellDuty(`Break's over! Next chore: ${this.choreName(r.station)}.`))),r.huntT>0)r.huntT-=e,r.at=!1,r.huntT<=0&&(r.away=0,r.allow=r.station?this.travelTime(r.station)+vf:1/0,this.tellDuty(r.station?`Nothing here... back to ${this.choreName(r.station)}.`:`Nothing here.`));else if(r.station){let i=r.station.stand,a=Math.hypot(n.pos.x-i.x,n.pos.z-i.z)<1.6&&Math.abs(n.pos.y-i.y)<1.2;if(a!==r.at&&(o=!0),r.at=a,a){r.t-=e,r.away=0;let n=Td[r.station.type].sound;n&&(r.soundT-=e,r.soundT<=0&&(r.soundT=n[1]*(.8+Math.random()*.4),t.sfx.chore(n[0],i))),r.t<=0&&(r.prev=r.station,r.station=null,r.at=!1,r.breakT=yf,this.tellDuty(`Done! Take a ${yf}s break.`))}else r.away+=e}let s=r.huntT<=0&&!!r.station&&!r.at&&r.away>r.allow;s!==r.skipping&&(r.skipping=s,o=!0,s&&this.tellDuty(`You're skipping your chores! Until you get back to them the kids can see you through walls, and you can't catch anyone.`)),this.neighborId!==this.myId&&this.setSkipping(s),r.sent-=e,(o||r.sent<=0)&&(r.sent=.25,this.tellDuty())}cantCatch(e){return this.mode!==`versus`||!this.duty||!this.duty.skipping?!1:(this.toastTo(e,`You can't catch anyone while you're skipping your chores! Get back to them first.`,2500),!0)}setSkipping(e){e&&!this.skipping&&this.me&&this.me.role===`kid`&&this.game.toast(`The neighbor is skipping his chores! You can see him through the walls, and he can't catch anyone until he goes back.`,4e3),this.skipping=e}marks(){return this.heard||=new lf(this.game),this.heard}updateVersusMarks(){let e=this.me;if(e){if(e.role===`neighbor`){let e=this.dutyView,t=e&&e.p&&e.h<=0?this.tmpV.set(e.p[0],e.p[1],e.p[2]):null;(t||this.heard)&&this.marks().setBeacon(`chore`,t,{color:`#4cd964`,label:`Chore`})}else{let e=this.skipping?this.game.neighbor.pos:null;(e||this.heard)&&this.marks().setBeacon(`neighbor`,e,{color:`#ff3b30`,label:`Neighbor`,figure:!0})}}}startBackgroundTicker(){if(this.isHost&&!this.ticker)try{this.ticker=new Worker(URL.createObjectURL(new Blob([`setInterval(() => postMessage(0), 50);`],{type:`text/javascript`}))),this.ticker.onmessage=()=>{document.hidden&&!this.game.vr.active&&this.game.frame(!0)}}catch{this.ticker=null}}},Tf=Math.PI/4,Ef=2.5,Df=e=>document.getElementById(e),Of=class{constructor(e){this.game=e,this.active=!1,this.session=null,this.input={moveX:0,moveY:0,sprint:!1,jump:!1,crouch:!1,fly:0},this.debugShift=!1,this.freeTurn=0,this.rig=new xn,this.rig.name=`vr-rig`,e.scene.add(this.rig),this.tmp=new q,this.tmp2=new q,this.heartbeat=0;let t=e.renderer;t.xr.enabled=!0,t.xr.setReferenceSpaceType(`local-floor`),this.hands=[0,1].map(e=>this.makeHand(e)),this.makeHud()}static async supported(){try{return!!(navigator.xr&&await navigator.xr.isSessionSupported(`immersive-vr`))}catch{return!1}}makeHand(e){let t=this.game.renderer,n=t.xr.getController(e),r=t.xr.getControllerGrip(e);this.rig.add(n,r);let i=new pa({color:15262420,roughness:.8}),a=new pa({color:2829619,roughness:.5}),o=new xn,s=new X(new Z(.07,.035,.1),i);s.position.set(0,-.01,.03);let c=new X(new qi(.018,.02,.1,10),a);c.rotation.x=Math.PI/2-.5,c.position.set(0,-.03,.02);let l=new X(new na(.035,.008,6,20),a);l.rotation.x=Math.PI/2,l.position.set(0,.01,-.04),o.add(s,c,l),r.add(o);let u=new wr().setFromPoints([new q(0,0,0),new q(0,0,-1)]),d=new ki({color:16777215,transparent:!0,opacity:.5}),f=new Li(u,d);f.scale.z=Ef,n.add(f);let p=new X(new ta(.012,8,6),new ti({color:16765286}));p.visible=!1,n.add(p);let m={index:e,controller:n,grip:r,model:o,laser:f,laserMat:d,dot:p,source:null,handedness:e===0?`left`:`right`,target:null,pressed:{},history:[],vel:new q};return n.addEventListener(`connected`,e=>{m.source=e.data,m.handedness=e.data.handedness||m.handedness}),n.addEventListener(`disconnected`,()=>{m.source=null}),m}hand(e){return this.hands.find(t=>t.handedness===e)||this.hands[e===`left`?0:1]}pulse(e,t,n){let r=e&&e.source&&e.source.gamepad&&e.source.gamepad.hapticActuators;r&&r[0]&&r[0].pulse&&r[0].pulse(t,n)}pulseBoth(e,t){for(let n of this.hands)this.pulse(n,e,t)}makeHud(){this.hudCanvas=document.createElement(`canvas`),this.hudCanvas.width=1024,this.hudCanvas.height=512,this.hudTex=new Ui(this.hudCanvas),this.hudTex.colorSpace=Ie;let t=new ti({map:this.hudTex,transparent:!0,depthTest:!1,depthWrite:!1});this.hud=new X(new $i(.9,.45),t),this.hud.position.set(0,-.12,-1),this.hud.renderOrder=1001,this.hudKey=``,this.toasts=[],this.fade=new X(new ta(.25,16,12),new ti({color:0,transparent:!0,opacity:0,side:1,depthTest:!1,depthWrite:!1})),this.fade.renderOrder=1e3;let n=document.createElement(`canvas`);n.width=64,n.height=256;let r=n.getContext(`2d`);for(let e=0;e<256;e+=32)r.fillStyle=`rgba(12,7,3,0.96)`,r.fillRect(0,e,64,21);let i=new Ui(n);i.wrapS=i.wrapT=e,i.repeat.set(1,3),this.slats=new X(new $i(1.2,1.2),new ti({map:i,transparent:!0,depthTest:!1,depthWrite:!1})),this.slats.position.set(0,0,-.22),this.slats.renderOrder=999,this.slats.visible=!1}toast(e,t=3200){this.toasts.some(t=>t.text===e)||(this.toasts.push({text:e,t:Math.max(2,t/1e3)}),this.toasts.length>2&&this.toasts.shift())}drawHud(e){let t=this.game;for(let t of this.toasts)t.t-=e;this.toasts=this.toasts.filter(e=>e.t>0);let n=t.neighbor,r=t.online&&t.mp.mode===`versus`,i=!r&&(n.state===`chase`||n.state===`openCloset`),a=r?0:Math.round((i?1:n.awareness)*20),o=this.promptHand?this.promptText(this.promptHand.target):``,s=!Df(`caughtText`).classList.contains(`hidden`),c=t.state===`ending`,l=c&&t.endInfo?t.endInfo.who===`kids`?`TO BE CONTINUED...`:`GAME OVER`:`TO BE CONTINUED...`,u=t.player.held?t.player.held.name:``,d=t.altView()?t.debug.bannerText():``,f=this.debugShift,p=t.online&&t.state!==`menu`&&t.mpStatusText||``,m=t.online&&t.skipText||``,h=t.state===`menu`?this.lobbyText():null,g=[a,i,o,s,c,l,u,+!!t.player.hidden,d,f,p,m,h&&h.join(`/`),this.toasts.map(e=>e.text).join(`|`)].join(`#`);if(g===this.hudKey)return;this.hudKey=g;let _=this.hudCanvas.getContext(`2d`),v=1024;_.clearRect(0,0,v,512),_.textAlign=`center`,_.textBaseline=`middle`;let y=(e,t,n,r=`#fff`,i=`rgba(0,0,0,0.6)`)=>{_.font=`bold ${n}px Trebuchet MS, sans-serif`;let a=_.measureText(e).width+n;_.fillStyle=i,_.beginPath(),_.roundRect(v/2-a/2,t-n*.8,a,n*1.6,n*.8),_.fill(),_.fillStyle=r,_.fillText(e,v/2,t)};if(h)y(h[0],70,40,`#fff`,`rgba(108,75,216,0.9)`),h.slice(1).forEach((e,t)=>y(e,150+t*50,28)),this.toasts.forEach((e,t)=>y(e.text,420+t*44,24));else if(s)_.font=`bold 150px Impact, Arial Black, sans-serif`,_.fillStyle=`#fff`,_.strokeStyle=`#a5391a`,_.lineWidth=10,_.strokeText(`GOT YOU!`,v/2,256),_.fillText(`GOT YOU!`,v/2,256);else if(c)_.font=`bold 90px Impact, Arial Black, sans-serif`,_.fillStyle=`#fff`,_.fillText(l,v/2,256),this.toasts.forEach((e,t)=>y(e.text,356+t*44,24));else if(d||f){if(d){let e=d.split(`  ·  `);y(e[0],60,34,`#fff`,`rgba(30,60,140,0.85)`),e.slice(1).forEach((e,t)=>y(e,118+t*44,24))}f&&[`DEBUG (right hand)`,`A: his view   ·   B: free camera`,`Trigger: teleport here   ·   Grip: freeze him`,`Stick: up waypoints · down keys · sideways panel`].forEach((e,t)=>y(e,300+t*50,t?26:30,t?`#fff`:`#7fb2ff`)),this.toasts.forEach((e,t)=>y(e.text,225+t*36,22))}else a>0&&(_.fillStyle=`rgba(0,0,0,0.55)`,_.fillRect(v/2-110,18,220,16),_.fillStyle=i?`#ff3b30`:`#ffcc00`,_.fillRect(v/2-108,20,216*a/20,12),i&&y(`HE SEES YOU - RUN!`,70,34,`#fff`,`rgba(180,20,20,0.8)`)),m?y(`SKIPPING CHORES! Get back to ${m}`,i?120:70,26,`#fff`,`rgba(200,30,30,0.9)`):p&&y(p.length>70?`${p.slice(0,68)}…`:p,i?120:70,22,`#fff`,`rgba(20,20,30,0.7)`),o&&y(o,190,42),u&&y(`Holding: ${u}  ·  let go of grip while swinging to throw`,260,26,`#ffd166`),t.player.hidden&&y(`Hiding  ·  trigger to climb out`,260,30),this.toasts.forEach((e,t)=>y(e.text,350+t*64,30));this.hudTex.needsUpdate=!0}promptText(e){let t=this.game;if(!e)return``;let n=t.role===`neighbor`;if(e.kid)return`Grip: GRAB ${e.kid.name}!`;if(e.item)return n&&e.item.important?`${e.item.name} (you don't need that)`:`Grip: grab ${e.item.name}   ·   Trigger: pick up`;if(e.door){let n=e.door,r=t.usableLock(n);return r?r.type===`key`?`Trigger: use ${t.player.held.name}`:`Trigger: pry the boards off`:n.locked&&!n.open&&t.hasKeys(t.player,n)?`Trigger: unlock ${n.name} (your keys)`:n.locked&&!n.open?`${n.name} (${n.boarded?`boarded up`:`locked`})`:`Trigger: ${n.open?`close`:`open`} ${n.name}`}return e.container?`Trigger: ${e.container.open?`close`:`open`} ${e.container.name}`:e.hide?n?`Trigger: search the wardrobe`:`Trigger: hide inside`:e.appliance?`Trigger: turn ${e.appliance.on?`off`:`on`} ${e.appliance.name}`:``}lobbyText(){let e=this.game.mp;if(!e.inRoom)return[`Not in a game`,`Take the headset off to host or join one`];let t=[...e.roster.values()].map(e=>e.name).join(`, `),n=e.mode===`versus`?`Player neighbor`:`Co-op`,r=[`Room ${e.net.code}  ·  ${n}`,`${e.roster.size} player${e.roster.size===1?``:`s`}: ${t.length>60?`${t.slice(0,58)}…`:t}`];return e.isHost?e.mode===`versus`&&e.roster.size<2?r.push(`Playing as the neighbor needs at least 2 players`):r.push(`Pull a trigger to START`):r.push(`Waiting for the host to start...`),r}async enter(){let e=this.game.renderer,t=/OculusBrowser|Quest|Pico|Wolvic/i.test(navigator.userAgent);e.xr.setFramebufferScaleFactor(t?.8:1);let n=await navigator.xr.requestSession(`immersive-vr`,{optionalFeatures:[`local-floor`,`bounded-floor`]});await e.xr.setSession(n),this.session=n,n.addEventListener(`end`,()=>this.onEnd()),this.onStart(t)}onStart(e){let t=this.game;this.active=!0,t.player.vr=this;let n=t.renderer;n.xr.setFoveation&&n.xr.setFoveation(1),e?t.applyQuality(`low`):t.quality===`high`&&t.applyQuality(`medium`),this.rig.add(t.camera),t.camera.position.set(0,0,0),t.camera.rotation.set(0,0,0),t.camera.add(this.hud,this.fade,this.slats),this.hand(`left`).controller.add(t.flashlight,t.flashlight.target),t.flashlight.position.set(0,0,-.05),t.player.held&&this.attachHeld(t.player.held,this.hand(`right`)),t.state===`menu`&&t.player.spawn(t.spawnPoint(),0),this.placeRig()}onEnd(){let e=this.game;this.active=!1,this.session=null,e.player.vr=null,e.scene.add(e.camera),e.camera.remove(this.hud,this.fade,this.slats),e.camera.add(e.flashlight,e.flashlight.target),e.flashlight.position.set(.15,-.1,0),e.player.held&&e.attachHeldToCamera(e.player.held),e.player.syncCamera(0),e.state===`playing`&&e.pause()}exit(){this.session&&this.session.end()}headWorld(e=new q){return this.game.camera.getWorldPosition(e)}headHeight(){return this.game.camera.position.y}headYaw(){let e=this.game.camera.getWorldDirection(this.tmp2);return Math.atan2(-e.x,-e.z)}placeRig(){let e=this.game.player,t=this.game.camera,n=e.yaw,r=t.position.x,i=t.position.z,a=r*Math.cos(n)+i*Math.sin(n),o=-r*Math.sin(n)+i*Math.cos(n);this.rig.rotation.set(0,n,0),this.rig.position.set(e.ch.pos.x-a,e.ch.pos.y+e.vrLift+e.camOffset.y*.5,e.ch.pos.z-o)}look(){let e=this.game.camera.getWorldDirection(this.tmp2);return{yaw:Math.atan2(-e.x,-e.z),pitch:Math.asin(St.clamp(e.y,-1,1))}}handsLocal(e){let t=this.game.player.pos,n=Math.cos(-e),r=Math.sin(-e),i=[];for(let e of[`left`,`right`]){let a=this.hand(e),o=a.grip.getWorldPosition(this.tmp).sub(t);a.source||o.set(e===`left`?-.25:.25,.75,0),i.push(o.x*n+o.z*r,o.y,-o.x*r+o.z*n)}return i.map(e=>Math.round(e*100)/100)}update(e){if(!this.active)return;let t=this.game,n=t.player;if(t.state===`menu`){this.updateLobby(e);return}this.rig.updateMatrixWorld(!0);let r=t.altView(),i=r?t.debug.view:`player`;if(r||(this.dbgView=`player`),!r&&!n.hidden&&!t.hideAnim&&t.state===`playing`){let e=this.headWorld(this.tmp),t=e.x-n.ch.pos.x,r=e.z-n.ch.pos.z;Math.hypot(t,r)<1.5&&this.game.physics.moveBy(n.ch,t,r)}let a=this.hand(`left`),o=this.hand(`right`),s=e=>{let t=e.source&&e.source.gamepad;if(!t)return null;let n=e=>!!(t.buttons[e]&&t.buttons[e].pressed);return{x:t.axes[2]||0,y:t.axes[3]||0,trigger:n(0),grip:n(1),stick:n(3),a:n(4),b:n(5)}},c=s(a)||{},l=s(o)||{},u=(e,t,n)=>{let r=e.pressed[t];return e.pressed[t]=n,n&&!r},d=(e,t)=>({trigger:u(e,`trigger`,!!t.trigger),grip:u(e,`grip`,!!t.grip),a:u(e,`a`,!!t.a),b:u(e,`b`,!!t.b)}),f=d(a,c),p=d(o,l),m=!!c.stick,h=!!l.stick,g=m&&h;g&&!this.bothSticks&&t.state===`playing`&&(t.toggleDebug(),this.pulseBoth(.5,80)),this.bothSticks=g,m&&!this.l3&&(this.l3T=0,this.l3Used=!1),m&&(this.l3T+=e,h&&(this.l3Used=!0)),!m&&this.l3&&!this.l3Used&&this.l3T<.45&&(this.input.sprint=!this.input.sprint),this.l3=m;let _=m&&!!t.debug&&t.state===`playing`;this.debugShift=_;let v=e=>Math.abs(e)<.15?0:e;this.input.moveX=_?0:v(c.x||0),this.input.moveY=_?0:v(c.y||0),!this.input.moveX&&!this.input.moveY&&!m&&(this.input.sprint=!1),this.input.fly=i===`free`&&!_?(l.a||c.a?1:0)-(l.b||c.b?1:0):0,!_&&!r&&((p.a||f.a)&&(this.input.jump=!0),p.b&&(this.input.crouch=!this.input.crouch));let y=l.x||0,b=l.y||0;if(_){let e=e=>{t.debug&&t.debug.onKey(e)&&this.pulse(o,.3,40),this.l3Used=!0};p.a&&e(`KeyV`),p.b&&e(`KeyB`),p.trigger&&e(`KeyT`),p.grip&&e(`KeyK`);let n=Math.max(Math.abs(y),Math.abs(b));n>.7&&!this.dbgStick?(this.dbgStick=!0,e(Math.abs(b)>Math.abs(y)?b<0?`KeyN`:`KeyL`:`KeyH`)):n<.3&&(this.dbgStick=!1),Math.abs(y)>.3&&(this.turnHeld=!0)}!_&&Math.abs(y)>.7&&!this.turnHeld?(this.turnHeld=!0,i===`free`?this.freeTurn-=Math.sign(y)*Tf:r||(n.yaw-=Math.sign(y)*Tf)):Math.abs(y)<.3&&(this.turnHeld=!1);for(let e of this.hands){let n=e.grip.getWorldPosition(new q);for(e.history.push({pos:n,t:t.time});e.history.length>6;)e.history.shift();let r=e.history[0],i=t.time-r.t;i>0&&e.vel.subVectors(n,r.pos).divideScalar(i)}this.promptHand=null;let x=t.role===`neighbor`;for(let e of this.hands){if(!e.source||t.state!==`playing`||r||_){e.target=null,e.dot.visible=!1,e.laser.visible=!1;continue}e.laser.visible=!0;let i=e.controller.getWorldPosition(new q),a=new q(0,0,-1).applyQuaternion(e.controller.getWorldQuaternion(new Ct)),s=n.hidden?null:t.findTarget(i,a);if(x&&!n.held&&(!s||!s.item)){let e=t.kidInReach(i,a);e&&(s={kid:e,dist:Math.min(Ef,e.eye(this.tmp).distanceTo(i))})}e.origin=i,e.dir=a,e.target=s,e.laserMat.color.set(s?16765286:16777215),e.laserMat.opacity=s?.9:.35,e.dot.visible=!!s;let c=s&&s.dist!==void 0?Math.min(Ef,s.dist):Ef;e.laser.scale.z=c,e.dot.position.set(0,0,-c),s&&(!this.promptHand||e===o)&&(this.promptHand=e)}for(let[e,i]of[[a,f],[o,p]]){if(t.state!==`playing`||r)break;let o=e===a?c:l,s=n.held&&this.heldHand===e;i.grip&&(e.gripHold=!0,e.gripAt=t.time),s&&e.gripHold&&!o.grip?this.throwFrom(e):!s&&!o.grip&&t.time-(e.gripAt||0)>1.5&&(e.gripHold=!1),!_&&(i.trigger&&(e.target&&e.target.kid?this.grabKid(e):e===a&&!e.target&&!n.hidden?t.toggleFlashlight():x&&!e.target&&!n.held&&!n.hidden?this.grabKid(e):(t.target=e.target,this.lastHand=e,o.grip||(e.gripHold=!1),t.interact())),i.grip&&e.target&&e.target.item?(t.target=e.target,this.lastHand=e,t.interact(),this.pulse(e,.3,40)):i.grip&&x&&!n.held&&!n.hidden&&(!e.target||e.target.kid)&&this.grabKid(e))}let S=this.hunterDistance();S<1/0&&(this.heartbeat-=e,this.heartbeat<=0&&(this.pulseBoth(Math.min(1,.25+3/Math.max(1,S)),60),this.heartbeat=St.clamp(S/12,.35,.9))),this.slats.visible=!!n.hidden&&!r,this.fade.material.opacity=Number(Df(`fade`).style.opacity||0),this.drawHud(e)}setRig(e,t){let n=this.game.camera.position,r=n.x*Math.cos(t)+n.z*Math.sin(t),i=-n.x*Math.sin(t)+n.z*Math.cos(t);this.rig.rotation.set(0,t,0),this.rig.position.set(e.x-r,e.y-n.y,e.z-i)}localYaw(){let e=this.tmp2.set(0,0,-1).applyQuaternion(this.game.camera.quaternion);return Math.atan2(-e.x,-e.z)}debugCamera(e,t){let n=this.game;if(e.view!==this.dbgView&&(this.dbgView=e.view,this.povYawOffset=this.localYaw(),this.freeTurn=0),this.rig.updateMatrixWorld(!0),e.view===`pov`){let e=n.neighbor;e.model.root.updateMatrixWorld(!0);let t=e.model.head.localToWorld(this.tmp.set(0,.28,.3));this.setRig(t,e.heading+Math.PI-this.povYawOffset)}else if(e.view===`free`){let r=this.headWorld(this.tmp),i=this.rig.rotation.y;this.freeTurn&&=(i+=this.freeTurn,0);let a=n.camera.getWorldDirection(this.tmp2),o=(this.input.sprint?14:4)*t,s=this.input.moveX,c=-this.input.moveY;r.x+=(a.x*c-a.z*s)*o,r.z+=(a.z*c+a.x*s)*o,r.y+=(a.y*c+this.input.fly)*o,this.setRig(r,i),e.free.pos.copy(r),e.free.yaw=i,e.free.pitch=0}this.rig.updateMatrixWorld(!0)}hunterDistance(){let e=this.game,t=e.player,n=e.neighbor;if(e.state!==`playing`||e.role===`neighbor`)return 1/0;let r=n.pos.distanceTo(t.pos);return e.online&&e.mp.mode===`versus`?r<7&&e.onProperty(t.pos)?r:1/0:n.state!==`chase`||e.online&&!(e.mp.isHost?n.focus===t:e.mp.wasChasingMe)?1/0:r}grabKid(e){this.game.grabAt(e.origin,e.dir)?this.pulse(e,1,200):this.pulse(e,.2,30)}updateLobby(e){let t=this.game.mp;this.placeRig(),this.rig.updateMatrixWorld(!0);for(let e of this.hands){e.target=null,e.dot.visible=!1,e.laser.visible=!1;let n=e.source&&e.source.gamepad,r=!!(n&&n.buttons[0]&&n.buttons[0].pressed),i=r&&!e.pressed.trigger;e.pressed.trigger=r,i&&t.inRoom&&t.isHost&&!t.started&&(t.mode===`versus`&&t.roster.size<2?this.toast(`Playing as the neighbor needs at least 2 players.`):t.hostStart())}this.slats.visible=!1,this.fade.material.opacity=0,this.drawHud(e)}attachHeld(e,t=this.lastHand||this.hand(`right`)){this.heldHand=t,t.grip.add(e.mesh);let n=e.radius>.2;e.mesh.position.set(0,n?-.05:0,n?-.18:-.06),e.mesh.rotation.set(0,0,0),e.mesh.scale.setScalar(n?.8:1)}throwFrom(e){let t=this.game,n=t.player.held,r=e.grip.getWorldPosition(new q),i=e.vel.clone(),a=i.length();a>1.5&&i.multiplyScalar(1.35);let o=a>2;this.heldHand=null,e.gripHold=!1,t.releaseAt(n,r,i,o),o&&(t.sound.throwWhoosh(),this.pulse(e,.4,50))}},kf=1/60,Af=260,jf=160,Mf=.01,Nf=4,Pf=[.01,.02,.05,.1,.25,.5,1,2,4],Ff=new Set([`KeyW`,`KeyA`,`KeyS`,`KeyD`,`Space`,`KeyC`,`ShiftLeft`,`ShiftRight`,`ControlLeft`,`ControlRight`,`ArrowLeft`,`ArrowRight`,`ArrowUp`,`ArrowDown`]),If=[`interact`,`drop`,`primary`,`toggleFlashlight`],Lf=e=>Math.round(e*1e5)/1e5;function Rf(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,t|1);return e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var zf=class{constructor(e){this.game=e,this.on=!1,this.mode=`idle`,this.speed=.25,this.playSpeed=1,this.ticks=[],this.house=null,this.pending=[],this.acc=0,this.last=0,this.frozen=!1,this.stepOnce=!1,this.pos=0,this.realRandom=Math.random,this.orig={};for(let t of If)this.orig[t]=e[t].bind(e),e[t]=(...n)=>{if(this.mode===`recording`){let n=e.camera.position;this.pending.push([t,Lf(e.player.yaw),Lf(e.player.pitch),Lf(n.x),Lf(n.y),Lf(n.z)])}return this.orig[t](...n)};this.rear=new Ya(80,Af/jf,.05,400),this.rear.rotation.order=`YXZ`,this.buildPanel(),document.addEventListener(`keydown`,e=>this.onKey(e),!0),document.addEventListener(`wheel`,e=>this.onWheel(e),{passive:!1})}get driving(){return this.mode!==`idle`}get blocking(){return this.mode===`playing`}buildPanel(){let e=document.createElement(`div`);e.id=`tasPanel`,e.className=`hidden`,e.style.cssText=`position:fixed;top:184px;right:12px;z-index:30;min-width:260px;padding:10px 12px;border-radius:8px;background:rgba(10,10,16,0.82);color:#e8e8f0;font:12px/1.5 ui-monospace,Menlo,Consolas,monospace;pointer-events:auto;`,e.innerHTML=`<div id="tasInfo"></div><div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap"><button id="tasSave">Save</button><button id="tasLoad">Load</button><input id="tasFile" type="file" accept=".json,application/json" style="display:none" /></div>`,document.body.appendChild(e);let t=document.createElement(`div`);t.className=`hidden`,t.style.cssText=`position:fixed;top:12px;right:12px;width:${Af}px;height:${jf}px;box-sizing:border-box;border:2px solid #8ab4ff;border-radius:4px;z-index:29;pointer-events:none;color:#8ab4ff;font:11px ui-monospace,Menlo,Consolas,monospace;`,t.innerHTML=`<span style="position:absolute;left:5px;top:3px;text-shadow:0 0 3px #000">BEHIND YOU</span>`,document.body.appendChild(t),this.frame=t,this.panel=e,this.info=e.querySelector(`#tasInfo`);for(let t of e.querySelectorAll(`button`))t.style.cssText=`padding:3px 10px;border-radius:5px;border:1px solid #556;background:#223;color:#e8e8f0;cursor:pointer;font:inherit`;e.querySelector(`#tasSave`).addEventListener(`click`,()=>this.save()),e.querySelector(`#tasLoad`).addEventListener(`click`,()=>e.querySelector(`#tasFile`).click()),e.querySelector(`#tasFile`).addEventListener(`change`,e=>{let t=e.target.files[0];t&&t.text().then(e=>this.load(e)),e.target.value=``}),this.refresh()}allowed(){let e=this.game;return!e.online&&!e.vr.active&&e.state!==`menu`}onKey(e){if(e.repeat||e.ctrlKey||e.metaKey||e.altKey)return;let t=this.game;if(e.code===`KeyY`){if(!this.allowed()){t.state!==`menu`&&t.toast(`TAS mode is single player only.`,1800);return}e.stopPropagation(),this.setOn(!this.on);return}if(!this.on)return;let n={BracketLeft:()=>this.setSpeed(-1),BracketRight:()=>this.setSpeed(1),KeyU:()=>this.mode===`recording`?this.stop():this.record(),KeyI:()=>this.play(),Backslash:()=>{this.frozen=!this.frozen,this.refresh()},Period:()=>{this.frozen&&(this.stepOnce=!0)}}[e.code];n&&(e.preventDefault(),e.stopPropagation(),n())}setOn(e){this.on=e,e||this.stop(!0),this.panel.classList.toggle(`hidden`,!e),this.frame.classList.toggle(`hidden`,!e),this.game.toast(e?`TAS mode ON: U record (slow-mo), I play back, [ ] speed, Y to leave`:`TAS mode OFF`,2600),this.refresh()}setSpeed(e){let t=this.mode===`playing`,n=t?this.playSpeed:this.speed,r=t?Pf:Pf.filter(e=>e<=1),i=r.findIndex(e=>e>=n-1e-9);i<0&&(i=r.length-1);let a=Math.abs(r[i]-n)<1e-9,o=r[Math.max(0,Math.min(r.length-1,a?i+e:e<0?i-1:i))];t?this.playSpeed=o:this.speed=o,this.refresh()}onWheel(e){if(!this.on)return;e.preventDefault();let t=1.12**-Math.sign(e.deltaY),n=this.mode===`playing`,r=(n?this.playSpeed:this.speed)*t;r=Math.min(n?Nf:1,Math.max(Mf,r)),Math.abs(r-1)<.02&&(r=1),n?this.playSpeed=r:this.speed=r,this.refresh()}begin(e){let t=this.game;this.stop(!0),this.seed=t.seed>>>0,Math.random=Rf(this.seed^2654435769),this.starting=!0,t.restartWorld(),this.starting=!1,Math.random=Rf(this.seed^2654435769),t.time=0,this.pending=[],this.acc=0,this.last=performance.now(),this.pos=0,this.frozen=!1,this.mode=e,t.player.keys.clear()}record(){this.allowed()&&(this.begin(`recording`),this.ticks=[],this.house=this.game.seed,this.game.toast(`Recording at ${this.speed.toFixed(3)}x. U to stop.`,2e3),this.refresh())}play(){if(!this.ticks.length){this.game.toast(`Nothing recorded yet (U), or Load a file.`,2e3);return}if(this.house!==this.game.seed){this.game.toast(`That run is for house #${this.house}. Visit it first (this is #${this.game.seed}).`,3500);return}this.allowed()&&(this.begin(`playing`),this.game.toast(`Playing back at ${this.playSpeed}x (scroll to change).`,1800),this.refresh())}stop(e=!1){let t=this.mode;if(t!==`idle`){if(this.mode=`idle`,Math.random=this.realRandom,this.game.player.keys.clear(),!e){let e=(this.ticks.length*kf).toFixed(3);this.game.toast(t===`recording`?`Recorded ${this.ticks.length} ticks (${e} s). I plays it back.`:`Playback stopped.`,3e3)}this.refresh()}}drive(){let e=this.game,t=performance.now(),n=Math.min(.1,(t-this.last)/1e3);if(this.last=t,e.state!==`playing`){e.frame();return}let r=this.mode===`playing`?this.playSpeed:this.speed;this.acc=Math.min(kf*10,this.acc+n*r);let i=0;if(this.frozen)this.acc=0,this.stepOnce&&(this.stepOnce=!1,i=1);else for(;this.acc>=.016666666666666666&&i<10;)this.acc-=kf,i++;for(let t=0;t<i&&this.mode!==`idle`;t++){if(this.beforeTick(),e.frame(!1,kf,t<i-1),this.mode===`playing`&&this.pos>=this.ticks.length){this.stop(!0),e.toast(`Playback finished: ${(this.ticks.length*kf).toFixed(3)} s`,3500);break}if(this.mode===`recording`&&(e.state===`ending`||e.state===`won`)){this.stop();break}}i===0&&this.mode!==`idle`&&(this.mode===`recording`&&e.player.syncCamera(0),e.renderer.render(e.scene,e.camera),this.renderRear()),t-(this.lastInfo||0)>100&&(this.lastInfo=t,this.refresh())}beforeTick(){let e=this.game,t=e.player;if(this.mode===`recording`){t.yaw=Lf(t.yaw),t.pitch=Lf(t.pitch);let e=[...t.keys].filter(e=>Ff.has(e)).sort().join(`,`);this.ticks.push([e,t.yaw,t.pitch,this.pending]),this.pending=[],this.pos=this.ticks.length}else if(this.mode===`playing`){let[n,r,i,a]=this.ticks[this.pos++];for(let[n,r,i,o,s,c]of a){let a=t.camY;t.yaw=r,t.pitch=i,t.syncCamera(0),o!==void 0&&e.camera.position.set(o,s,c),e.camera.updateMatrixWorld(!0),this.orig[n](),t.camY=a}if(t.keys.clear(),n)for(let e of n.split(`,`))t.keys.add(e);t.yaw=r,t.pitch=i}}renderRear(){let e=this.game;if(!this.on||e.vr.active||e.state===`menu`)return;let t=e.renderer,n=e.player,r=t.domElement.clientWidth,i=t.domElement.clientHeight;this.rear.position.copy(e.camera.position),this.rear.rotation.set(0,n.yaw+Math.PI,0),this.rear.far=e.camera.far,this.rear.updateProjectionMatrix();let a=r-Af-12,o=i-jf-12;t.setScissorTest(!0),t.setViewport(a,o,Af,jf),t.setScissor(a,o,Af,jf),t.render(e.scene,this.rear),t.setScissorTest(!1),t.setViewport(0,0,r,i)}save(){if(!this.ticks.length){this.game.toast(`Nothing to save yet.`,1500);return}let e={v:1,game:`hello-neighbor-tas`,house:this.house,ticks:this.ticks},t=new Blob([JSON.stringify(e)],{type:`application/json`}),n=document.createElement(`a`);n.href=URL.createObjectURL(t),n.download=`tas-house-${this.house}-${(this.ticks.length*kf).toFixed(2)}s.json`,n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),2e3)}load(e){try{let t=JSON.parse(e);if(t.game!==`hello-neighbor-tas`||!Array.isArray(t.ticks))throw Error(`not a TAS file`);this.ticks=t.ticks.map(e=>[String(e[0]),Number(e[1]),Number(e[2]),Array.isArray(e[3])?e[3]:[]]),this.house=t.house,this.game.toast(`Loaded a ${(this.ticks.length*kf).toFixed(2)} s run for house #${this.house}.${this.house===this.game.seed?` I plays it.`:` Go to house #${this.house} to play it.`}`,4e3)}catch(e){this.game.toast(`Couldn't load that: ${e.message}`,3e3)}this.refresh()}refresh(){let e=e=>(e*kf).toFixed(3),t=e=>e>=.1?e.toFixed(2):e.toFixed(3),n={idle:`IDLE`,recording:`<b style="color:#ff5a5a">● RECORDING</b>`,playing:`<b style="color:#4cd964">▶ PLAYING</b>`}[this.mode];this.info.innerHTML=[`<b>TAS</b> · ${n}${this.frozen?` · <b>FROZEN</b>`:``}`,`Record speed: <b>${t(this.speed)}x</b>${this.mode===`playing`?``:` (scroll or [ ])`}`,`Playback speed: <b>${t(this.playSpeed)}x</b>${this.mode===`playing`?` (scroll or [ ])`:``}`,`Run: ${this.ticks.length} ticks · ${e(this.ticks.length)} s${this.house?` · house #${this.house}`:``}`,this.mode===`playing`?`At: ${e(this.pos)} s`:this.mode===`recording`?`Time: ${e(this.pos)} s`:``,`<span style="opacity:.7">scroll speed · U record/stop · I play · \\ freeze · . step · Y leave</span>`].filter(Boolean).join(`<br>`)}},Bf=2.5,Vf=e=>e.kind!==`door`&&e.kind!==`box`&&!(e.container&&e.container.t>.3),$=e=>document.getElementById(e),Hf={push:.55,launchChance:.17,launchSpeed:10,surf:6.2,surfEvery:.55,superBounce:.15,kick:4.5},Uf=Math.random.bind(Math),Wf=e=>new q(Number(e[0])||0,Number(e[1])||0,Number(e[2])||0);new class{constructor(){this.state=`menu`,this.time=0,this.playTime=0,this.catches=0,this.noises=[],this.pointerLockFailed=!1,this.online=!1,this.role=`kid`,this.menuOpen=!1,this.stunned=0,this.seed=Pu()||ju(),this.detected=su(),this.qualitySetting=cu(`quality`,`auto`),this.quality=this.qualitySetting===`auto`?this.detected:this.qualitySetting,ou[this.quality]||(this.quality=this.detected),this.showFps=cu(`fps`,`0`)===`1`;let e=new Ul({antialias:this.quality===`high`,powerPreference:`high-performance`});e.setPixelRatio(1),e.setSize(window.innerWidth,window.innerHeight),e.shadowMap.enabled=!0,e.shadowMap.type=1,e.shadowMap.autoUpdate=!1,e.toneMapping=4,e.toneMappingExposure=1.05,$(`app`).prepend(e.domElement),this.renderer=e,this.canvas=e.domElement;let t=new An,n=new Y(11130610);t.background=n,t.fog=new kn(n,50,130),this.scene=t,this.addSky(),this.camera=new Ya(72,window.innerWidth/window.innerHeight,.05,400),t.add(this.camera),this.flashlight=new Za(16773848,0,26,Math.PI/7,.45,1.4),this.flashlight.position.set(.15,-.1,0),this.flashlight.target.position.set(0,0,-1),this.camera.add(this.flashlight,this.flashlight.target),this.flashlightOn=!1,this.sound=new Ld,this.baseChildren=new Set(t.children),this.buildHouse();for(let e of document.querySelectorAll(`.seedLabel`))e.textContent=`House #${this.seed}`;this.player.spawn($u,0),this.vr=new Of(this),Of.supported().then(e=>{this.vrOk=e;for(let t of document.querySelectorAll(`.vrBtn`))t.classList.toggle(`hidden`,!e)}),this.raycaster=new xo,this.target=null,this.shards=[],this.shardGeo=new wr,this.shardGeo.setAttribute(`position`,new fr([0,0,0,.07,.02,0,.02,.09,0],3)),this.shardGeo.computeVertexNormals(),this.shardMat=new ma({color:14217471,transparent:!0,opacity:.7,side:2});let r=this.nav.validate();r.length&&console.warn(`[nav] blocked edges:`,r),this.frameCount=0,this.perf={acc:0,frames:0,calm:0,cooldown:0,fpsAcc:0,fpsFrames:0},this.applyQuality(this.quality),this.bindInput(),this.bindSettings(),this.mp=new wf(this),this.tas=new zf(this),window.addEventListener(`resize`,()=>this.onResize()),this.lastTime=performance.now(),this.renderer.setAnimationLoop(()=>this.tas.driving?this.tas.drive():this.frame()),window.game=this}buildHouse(){let e=this.scene;this.physics=new Ql,this.world=cd(e,this.physics,this.seed),this.nav=new fd(this.physics,this.world.navData),this.player?this.player.physics=this.physics:(this.player=new xd(this.camera,this.physics,this.sound),this.player.id=0,this.player.role=`kid`),this.neighbor=new Pd(e,this.world.textures,this.physics,this.nav,this.sound),this.sfx=this.sound,this.world.items.forEach((e,t)=>{e.idx=t,e.holder=-1}),this.world.doors.forEach((e,t)=>{e.idx=t}),this.world.containers.forEach((e,t)=>{e.idx=t}),this.world.appliances.forEach((e,t)=>{e.idx=t}),this.world.hideSpots.forEach((e,t)=>{e.idx=t}),this.boxes=this.world.items.filter(e=>e.type===`box`),this.jank=Hf;for(let e of this.boxes)e.baseBounce=e.bounce,e.collider=this.physics.add(0,-100,0,0,-100,0,`box`,e),e.collider.enabled=!1,e.stillT=0,e.lastPos=e.pos.clone();let t=this.world.navData;this.neighbor.setRoutes(t.patrol,t.home,t.guard),this.neighbor.setChores(this.world.stations.filter(e=>this.physics.circleFree(e.stand,.34)?(e.via=this.nav.approachTo(e.stand),!!e.via):!1)),this.rayTargets=this.world.dynamicMeshes}restartWorld(){if(this.online){this.toast(`Restarting isn't available in multiplayer.`,2e3);return}if(this.vr.active){this.toast(`Restarting from inside VR isn't supported yet: take the headset off first.`,2500);return}this.tas.driving&&!this.tas.starting&&this.tas.stop(!0);let e=this.player,t=!!this.debug;this.debug&&this.toggleDebug(!1),this.debugTools&&=(this.debugTools.group.parent&&this.debugTools.group.parent.remove(this.debugTools.group),null),e.held&&this.camera.remove(e.held.mesh),e.held=null,e.hidden=null;for(let e of[...this.scene.children])this.baseChildren.has(e)||(this.scene.remove(e),e.traverse(e=>{e.geometry&&e.geometry!==this.shardGeo&&e.geometry.dispose();let t=e.material?Array.isArray(e.material)?e.material:[e.material]:[];for(let e of t)e!==this.shardMat&&e.dispose()}));for(let e of this.world.textureList)e.dispose();this.world.setLightSlots(0),this.shards=[],this.noises.length=0,this.buildHouse(),this.applyQuality(this.quality),this.state=`playing`,this.playTime=0,this.catches=0,this.stunned=0,this.surfAt=0,this.grabCooldown=0,this.fenceToast=0,this.hideAnim=null,this.pulledFrom=null,this.catcher=null,this.endInfo=null,this.target=null,this.menuOpen=!1,this.hudKey=null,e.keys.clear(),e.spawn($u,0),this.sound.setChase(!1),$(`held`).innerHTML=``,$(`prompt`).innerHTML=``;for(let e of[`pause`,`end`,`caughtText`,`hideOverlay`])$(e).classList.add(`hidden`);$(`hud`).classList.remove(`hidden`),$(`fade`).style.opacity=`0`,this.fadeOut=1,t&&this.toggleDebug(!0),this.lockPointer(),this.toast(`World restarted. Back home.`,2200)}addSky(){let e=new ta(300,32,16),t=new Y(5215702),n=new Y(11130610),r=new Y(14543334),i=[],a=e.attributes.position;for(let e=0;e<a.count;e++){let o=a.getY(e)/300,s=o>0?n.clone().lerp(t,Math.min(1,o*1.6)):n.clone().lerp(r,Math.min(1,-o*4));i.push(s.r,s.g,s.b)}e.setAttribute(`color`,new fr(i,3));let o=new X(e,new ti({vertexColors:!0,side:1,fog:!1,depthWrite:!1}));this.scene.add(o),this.sky=o;let s=new ti({color:16777215,fog:!1}),c=[],l=new bn,u=new bn;for(let e=0;e<14;e++){let t=e/14*Math.PI*2+Math.random()*.3,n=160+Math.random()*60;l.position.set(Math.cos(t)*n,55+Math.random()*35,Math.sin(t)*n),l.lookAt(0,l.position.y,0),l.updateMatrix();for(let e=0;e<5;e++){u.position.set((e-2)*7+Math.random()*4,Math.random()*4,Math.random()*6),u.scale.set(9+Math.random()*6,5+Math.random()*3,7+Math.random()*4),u.updateMatrix();let t=new ta(1,10,6);t.applyMatrix4(u.matrix).applyMatrix4(l.matrix),c.push(t)}}let d=new X(Wl(c,!1),s);d.frustumCulled=!1,o.add(d)}applyQuality(e){let t=ou[e];this.quality=e,this.preset=t;let n=this.renderer,r=window.devicePixelRatio||1;this.maxScale=Math.min(r,t.maxScale),this.minScale=Math.min(this.maxScale,t.minScale),this.scale=this.maxScale,n.setPixelRatio(this.scale),n.setSize(window.innerWidth,window.innerHeight),hu(this.scene,t.standard),this.world.setLightSlots(t.lights);let i=this.world.sun,a=t.shadows;n.shadowMap.enabled!==a&&(n.shadowMap.enabled=a,this.scene.traverse(e=>{e.material&&(e.material.needsUpdate=!0)})),i.shadow.mapSize.x!==t.shadowSize&&(i.shadow.mapSize.set(t.shadowSize,t.shadowSize),i.shadow.map&&(i.shadow.map.dispose(),i.shadow.map=null)),n.shadowMap.needsUpdate=!0;for(let e of this.world.textureList)e.anisotropy!==t.aniso&&(e.anisotropy=t.aniso,e.needsUpdate=!0);this.scene.fog.far=t.fogFar,this.scene.fog.near=t.fogFar*.4,this.camera.far=t.fogFar+20,this.camera.updateProjectionMatrix(),this.sky.scale.setScalar(Math.min(1,(t.fogFar+10)/300))}bindSettings(){let e=document.querySelectorAll(`.qualitySel`),t=document.querySelectorAll(`.fpsChk`),n=`Auto (${ou[this.detected].label})`;for(let t of e)t.querySelector(`option[value="auto"]`).textContent=n,t.value=this.qualitySetting,t.addEventListener(`change`,()=>{this.qualitySetting=t.value,lu(`quality`,t.value);for(let n of e)n.value=t.value;let n=t.value===`auto`?this.detected:t.value;n===`high`!=(this.quality===`high`)&&this.toast(`Anti-aliasing changes apply after a restart.`),this.applyQuality(n)});for(let e of t)e.checked=this.showFps,e.addEventListener(`change`,()=>{this.showFps=e.checked,lu(`fps`,e.checked?`1`:`0`);for(let n of t)n.checked=e.checked;$(`fps`).classList.toggle(`hidden`,!this.showFps)});$(`fps`).classList.toggle(`hidden`,!this.showFps);let r=$(`debugChk`);r.checked=cu(`debug`,`0`)===`1`,r.addEventListener(`change`,()=>lu(`debug`,r.checked?`1`:`0`))}updatePerformance(e){let t=this.perf;if(t.fpsAcc+=e,t.fpsFrames++,t.fpsAcc>=.5&&(this.showFps&&($(`fps`).textContent=`${Math.round(t.fpsFrames/t.fpsAcc)} FPS · ${Math.round(this.scale*100)}%`),t.fpsAcc=0,t.fpsFrames=0),this.state!==`playing`&&this.state!==`menu`||(t.acc+=e,t.frames++,t.cooldown-=e,t.acc<1))return;let n=t.acc/t.frames*1e3;t.acc=0,t.frames=0;let r=this.scale;n>24&&this.scale>this.minScale?(r=Math.max(this.minScale,this.scale-.1),t.cooldown=8,t.calm=0):n<18?(t.calm++,t.calm>=3&&t.cooldown<=0&&this.scale<this.maxScale&&(r=Math.min(this.maxScale,this.scale+.05),t.calm=0)):t.calm=0,r!==this.scale&&!this.renderer.xr.isPresenting&&(this.scale=r,this.renderer.setPixelRatio(r),this.renderer.setSize(window.innerWidth,window.innerHeight))}bindInput(){let e=this.player;this.drag=null,document.addEventListener(`keydown`,t=>{if(t.code===`KeyR`&&!t.repeat&&!t.ctrlKey&&!t.metaKey&&!t.altKey&&this.state!==`menu`){this.restartWorld();return}if(t.code===`KeyM`&&!t.repeat&&(this.state===`playing`||this.state===`paused`)){this.fixMouse();return}if(!(this.state!==`playing`||this.menuOpen||this.tas.blocking)&&(e.keys.add(t.code),!t.repeat)){if(t.code===`Backquote`){t.preventDefault(),this.toggleDebug();return}if(this.debug&&this.debug.onKey(t.code)){t.preventDefault();return}t.code===`KeyE`&&this.interact(),(t.code===`KeyQ`||t.code===`KeyG`)&&this.drop(),t.code===`KeyF`&&this.toggleFlashlight(),t.code===`KeyP`&&this.pause(),[`Space`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`].includes(t.code)&&t.preventDefault()}}),document.addEventListener(`keyup`,t=>e.keys.delete(t.code)),window.addEventListener(`blur`,()=>e.keys.clear());let t=(t,n)=>{this.debug&&this.debug.look(t,n)||e.look(t,n)};document.addEventListener(`mousemove`,e=>{if(!(this.state!==`playing`||this.menuOpen||this.tas.blocking)){if(document.pointerLockElement===this.canvas){if(performance.now()-this.lockedAt<120||Math.abs(e.movementX)>400||Math.abs(e.movementY)>400)return;t(e.movementX,e.movementY)}else this.drag&&(t(e.clientX-this.drag.x,e.clientY-this.drag.y),this.drag.moved+=Math.abs(e.clientX-this.drag.x)+Math.abs(e.clientY-this.drag.y),this.drag.x=e.clientX,this.drag.y=e.clientY)}}),this.canvas.addEventListener(`mousedown`,e=>{this.state!==`playing`||this.menuOpen||this.tas.blocking||(document.pointerLockElement===this.canvas?(e.button===0&&this.primary(),e.button===2&&this.drop()):(this.drag={x:e.clientX,y:e.clientY,moved:0,button:e.button,failed:this.pointerLockFailed},this.lockPointer()))}),window.addEventListener(`mouseup`,()=>{this.drag&&this.drag.moved<6&&this.drag.failed&&document.pointerLockElement!==this.canvas&&this.state===`playing`&&(this.drag.button===0&&this.primary(),this.drag.button===2&&this.drop()),this.drag=null}),this.canvas.addEventListener(`contextmenu`,e=>e.preventDefault()),this.lockedAt=0,document.addEventListener(`pointerlockchange`,()=>{document.pointerLockElement===this.canvas&&(this.lockedAt=performance.now(),this.pointerLockFailed&&this.toast(`Mouse captured.`,1500),this.pointerLockFailed=!1,$(`lockNote`).classList.add(`hidden`)),document.pointerLockElement!==this.canvas&&this.state===`playing`&&!this.pointerLockFailed&&this.pause()}),document.addEventListener(`pointerlockerror`,()=>this.lockFailed()),$(`playBtn`).addEventListener(`click`,()=>{this.loadTypedHouse()||this.start()}),this.bindSeedInput(),$(`vrBtn`).addEventListener(`click`,()=>this.enterVR(()=>this.start(!0))),$(`mpVrBtn`).addEventListener(`click`,()=>this.enterVR()),$(`resumeBtn`).addEventListener(`click`,()=>this.resume()),$(`pauseVrBtn`).addEventListener(`click`,()=>this.enterVR(()=>this.resume()));for(let e of document.querySelectorAll(`.leaveBtn`))e.addEventListener(`click`,()=>this.mp.leave());let n=()=>{this.allowLeave(),window.location.search=`?seed=${this.seed}`},r=()=>{this.allowLeave(),window.location.href=window.location.pathname};this.guardTab(),$(`restartBtn`).addEventListener(`click`,n),$(`againBtn`).addEventListener(`click`,n);for(let e of document.querySelectorAll(`.newHouseBtn`))e.addEventListener(`click`,r);let i=(e,t,n)=>{let r=$(e),i=Number(cu(t,r.value));Number.isFinite(i)&&(r.value=St.clamp(i,Number(r.min),Number(r.max))),n(Number(r.value)),r.addEventListener(`input`,()=>{n(Number(r.value)),lu(t,r.value)})};i(`sens`,`sens`,t=>{e.sensitivity=.0022*t}),i(`vol`,`vol`,e=>this.sound.setVolume(e))}toggleDebug(e=!this.debug){if(e&&this.online&&!(this.mp.isHost&&this.mp.mode===`coop`)){this.toast(`Debug mode is only for the host of a co-op game.`,2200);return}if(e&&!this.debugTools&&(this.debugTools=new qd(this)),!this.debugTools)return;this.debugTools.setEnabled(e),this.debug=e?this.debugTools:null;let t=this.vr.active?`click both sticks`:"`";this.state===`playing`&&this.toast(e?`Debug mode ON  (${t} to turn off)`:`Debug mode OFF`,1500)}async enterVR(e){if(this.vr.active){e&&e();return}try{await this.vr.enter()}catch(e){console.error(e),this.toast(`Couldn't start VR. Is a headset connected?`);return}e&&e()}lockPointer(){if(!(document.pointerLockElement===this.canvas||this.vr.active))try{let e=this.canvas.requestPointerLock();e&&e.catch&&e.catch(()=>this.lockFailed())}catch{this.lockFailed()}}guardTab(){this.leaving=!1,window.addEventListener(`beforeunload`,e=>{let t=this.state!==`menu`&&this.state!==`won`;!this.leaving&&(t||this.mp.inRoom)&&(e.preventDefault(),e.returnValue=``)});let e=new Set([`KeyW`,`KeyA`,`KeyS`,`KeyD`,`KeyE`,`KeyF`,`KeyQ`,`KeyG`,`KeyC`,`KeyP`,`KeyM`,`Space`]);document.addEventListener(`keydown`,t=>{(t.ctrlKey||t.metaKey)&&!t.altKey&&e.has(t.code)&&this.state!==`menu`&&t.preventDefault()},!0);let t=document.querySelectorAll(`.fullChk`),n=()=>{let e=!!document.fullscreenElement;for(let n of t)n.checked=e;e&&navigator.keyboard&&navigator.keyboard.lock&&navigator.keyboard.lock([`KeyW`,`KeyA`,`KeyS`,`KeyD`,`KeyQ`,`KeyE`,`KeyF`,`KeyC`]).catch(()=>{})},r=cu(`fullscreen`,`0`)===`1`;for(let e of t)document.documentElement.requestFullscreen||e.parentElement.classList.add(`hidden`),e.checked=r||!!document.fullscreenElement,e.addEventListener(`change`,()=>{lu(`fullscreen`,e.checked?`1`:`0`);for(let n of t)n.checked=e.checked;e.checked?document.documentElement.requestFullscreen().catch(()=>{lu(`fullscreen`,`0`),n()}):document.fullscreenElement&&document.exitFullscreen().catch(()=>{})});document.addEventListener(`fullscreenchange`,n)}allowLeave(){this.leaving=!0}lockFailed(){document.pointerLockElement!==this.canvas&&(this.pointerLockFailed||this.toast(`Mouse capture was blocked. Press M (or click) to try again. Until then, drag to look.`,4500),this.pointerLockFailed=!0,$(`lockNote`).classList.remove(`hidden`))}fixMouse(){this.state===`paused`||this.menuOpen?this.resume():this.lockPointer()}start(e=!1){this.sound.init(),$(`debugChk`).checked&&this.toggleDebug(!0),$(`menu`).classList.add(`hidden`),$(`hud`).classList.remove(`hidden`),this.state=`playing`,this.player.spawn($u,0),e||this.captureForPlay(),this.toast(`There's something strange going on across the street...`)}bindSeedInput(){let e=$(`seedInput`);e.value=String(this.seed);let t=sessionStorage.getItem(`hn-seed-note`);sessionStorage.removeItem(`hn-seed-note`),t&&this.seedNote(t),e.addEventListener(`keydown`,e=>{e.stopPropagation(),e.key===`Enter`&&this.loadTypedHouse(!0)}),e.addEventListener(`input`,()=>this.seedNote(``)),$(`seedGo`).addEventListener(`click`,()=>this.loadTypedHouse(!0)),$(`seedRandom`).addEventListener(`click`,()=>this.goToHouse(ju(),`A brand-new house. Press Play!`))}seedNote(e){$(`seedNote`).textContent=e}loadTypedHouse(e=!1){let t=$(`seedInput`).value.trim(),n=Nu(t);if(n===null)return e&&this.goToHouse(ju(),`A brand-new house. Press Play!`),e;if(n===this.seed)return e&&this.seedNote(`House #${n} is ready. Press Play!`),!1;let r=String(n)===t.replace(/^#/,``).replace(/^0+(?=\d)/,``)?``:`"${t}" is house #${n}. `;return this.goToHouse(n,`${r}House #${n} is ready. Press Play!`),!0}goToHouse(e,t){try{sessionStorage.setItem(`hn-seed-note`,t)}catch{}this.allowLeave(),window.location.search=`?seed=${e}`}startOnline(e){this.sound.init(),this.online=!0,this.role=e,this.player.role=e,this.player.id=this.mp.myId,this.mp.isHost&&(this.sfx=this.mp.shareSounds(this.sound),this.neighbor.sound=this.sfx),$(`menu`).classList.add(`hidden`),$(`hud`).classList.remove(`hidden`),$(`mpStatus`).classList.remove(`hidden`);for(let e of document.querySelectorAll(`.spOnly`))e.classList.add(`hidden`);for(let e of document.querySelectorAll(`.mpOnly`))e.classList.remove(`hidden`);this.state=`playing`;let t=this.mp.mode===`versus`;$(`eye`).classList.toggle(`hidden`,t),e===`neighbor`?(this.player.setBody({standH:1.95,standEye:1.8,radius:.33,walk:3.4,sprint:6,canCrouch:!1}),this.player.spawn(this.nav.pos(this.world.navData.home),Math.PI),this.neighbor.model.root.visible=!1,this.toast(`You are the NEIGHBOR. Keep those kids out of your basement!`,4500),this.toast(`Click: grab a kid · E on a wardrobe: search it`,6e3),this.toast(`You've got every key. When you hear a kid, you'll see where they were.`,7e3)):(this.player.spawn(this.spawnPoint(),0),this.toast(t?`One of your friends is the neighbor. Get into his basement!`:`There's something strange going on across the street...`,4e3)),this.captureForPlay()}captureForPlay(){let e=document.documentElement;cu(`fullscreen`,`0`)===`1`&&!document.fullscreenElement&&e.requestFullscreen&&!this.vr.active?e.requestFullscreen().catch(()=>{}).finally(()=>this.lockPointer()):this.lockPointer()}spawnPoint(){let e=$u.clone();return this.online&&(e.x+=(this.mp.myId%5-2)*.8),e}pause(){if(this.state===`playing`){if(this.online){if(this.menuOpen)return;this.menuOpen=!0,this.player.keys.clear(),$(`pause`).classList.remove(`hidden`),document.pointerLockElement&&document.exitPointerLock();return}this.state=`paused`,this.player.keys.clear(),$(`pause`).classList.remove(`hidden`),document.pointerLockElement&&document.exitPointerLock()}}resume(){if(this.menuOpen){this.menuOpen=!1,$(`pause`).classList.add(`hidden`),this.lockPointer();return}this.state===`paused`&&($(`pause`).classList.add(`hidden`),this.state=`playing`,this.lastTime=performance.now(),this.lockPointer())}onResize(){this.stillFrame=!1,this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(window.innerWidth,window.innerHeight)}onProperty(e){if(e.y<-.5)return!0;let t=this.world.yard;return e.x>t.x0-.1&&e.x<t.x1+.1&&e.z<t.z1+.1&&e.z>t.z0-.2}keepOnProperty(e){if(e.pos.y<-.5)return!1;let t=this.world.yard,n=.35,r=St.clamp(e.pos.x,t.x0+n,t.x1-n),i=St.clamp(e.pos.z,t.z0+n,t.z1-n);return r===e.pos.x&&i===e.pos.z?!1:(r!==e.pos.x&&(e.vel.x=0),i!==e.pos.z&&(e.vel.z=0),e.pos.x=r,e.pos.z=i,!0)}clampToProperty(e){let t=e.clone();if(e.y<-.5)return t;let n=this.world.yard;return t.x=St.clamp(t.x,n.x0+.4,n.x1-.4),t.z=St.clamp(t.z,n.z0+.4,n.z1-.4),t}emitNoise(e,t,n=null,r=n){this.noises.push({pos:e.clone(),radius:t,by:n,owner:r})}toastTo(e,t,n){this.online?this.mp.toastTo(e,t,n):this.toast(t,n)}toast(e,t=3200){this.vr&&this.vr.active&&this.vr.toast(e,t);let n=$(`toasts`);for(let t of n.children)if(t.textContent===e)return;let r=document.createElement(`div`);for(r.className=`toast`,r.textContent=e,n.appendChild(r);n.children.length>3;)n.firstChild.remove();setTimeout(()=>r.classList.add(`out`),t),setTimeout(()=>r.remove(),t+600)}toggleFlashlight(){if(this.flashlightOn=!this.flashlightOn,this.flashlight.intensity=this.flashlightOn?40:0,this.sound.ok()){let{node:e}=this.sound.out(null,.3);this.sound.noise(e,{dur:.03,type:`highpass`,freq:3e3,gain:1})}}findTarget(e=null,t=null){let n=e||this.camWorld(),r=t||this.camera.getWorldDirection(new q);this.raycaster.set(n,r),this.raycaster.far=3.5;let i=this.raycaster.intersectObjects(this.rayTargets,!1).find(e=>e.object.visible),a=this.physics.raycast(n,r,3.5,Vf),o=i&&i.distance<a+.05?i.distance:1/0,s=Math.min(a,o),c=null,l=1/0,u=new q;for(let e of this.world.items){if(e.held||e.consumed||e.container&&e.container.t<.5)continue;u.subVectors(e.pos,n);let t=u.dot(r);if(t<.1||t>Bf||t>s+e.radius)continue;let i=u.addScaledVector(r,-t).length();if(i>Math.max(.2,e.radius+.12))continue;let a=t+i*4;a<l&&(l=a,c=e,c.aimT=t)}if(c)return{item:c,dist:c.aimT};if(o<=Bf){let e=i.object.userData,t=o;if(e.door)return{door:e.door,dist:t};if(e.container)return{container:e.container,dist:t};if(e.hide)return{hide:e.hide,dist:t};if(e.appliance)return{appliance:e.appliance,dist:t}}return null}updatePrompt(){let e=this.target,t=$(`prompt`),n=``;if(e&&e.item)n=`<kbd>E</kbd> ${this.player.held?`Swap for`:`Pick up`} ${e.item.name}`;else if(e&&e.door){let t=e.door,r=this.usableLock(t);n=r?r.type===`key`?`<kbd>E</kbd> Use ${this.player.held.name}`:`<kbd>E</kbd> Pry the boards off`:t.locked&&!t.open&&this.hasKeys(this.player,t)?`<kbd>E</kbd> Unlock ${t.name} <span style="color:#9be7a0">(your keys)</span>`:t.locked&&!t.open?`<kbd>E</kbd> ${t.name} <span style="color:#ff8a80">(${t.boarded?`boarded up`:`locked`})</span>`:`<kbd>E</kbd> ${t.open?`Close`:`Open`} ${t.name}`}else e&&e.container?n=`<kbd>E</kbd> ${e.container.open?`Close`:`Open`} ${e.container.name}`:e&&e.hide?n=`<kbd>E</kbd> Hide inside`:e&&e.appliance&&(n=`<kbd>E</kbd> Turn ${e.appliance.on?`off`:`on`} ${e.appliance.name}`);this.promptHtml!==n&&(this.promptHtml=n,t.innerHTML=n,$(`crosshair`).classList.toggle(`active`,!!e))}hasKeys(e,t){return e.role===`neighbor`&&!t.boarded}usableLock(e){let t=this.player.held;return!t||e.open?null:e.locks.find(e=>e.type===`key`&&t.key===e.color||e.type===`boards`&&t.type===`crowbar`)||null}describeLocks(e){if(e.frontLocked)return`Locked tight. There must be another way in.`;let t=e.locks.filter(e=>e.type===`key`).map(e=>e.color),n=[];e.boarded&&n.push(`boarded up`),t.length&&n.push(`padlocked (${t.join(`, `)})`);let r=n.join(` and `);return`${r[0].toUpperCase()}${r.slice(1)}.`}interact(){let e=this.player;if(this.hideAnim||this.altView()||this.stunned>0)return;if(e.hidden){this.leaveHiding();return}let t=this.target;if(!t)return;if(t.item){if(this.role===`neighbor`&&t.item.important){this.toast(`You don't need that. Catch those kids!`,1800);return}this.request({a:`pick`,i:t.item.idx});return}if(t.container){this.request({a:`cont`,i:t.container.idx});return}if(t.hide){this.role===`neighbor`?this.request({a:`search`,i:t.hide.idx}):this.hide(t.hide);return}if(t.appliance){this.request({a:`app`,i:t.appliance.idx});return}let n=t.door;if(n.locked&&!n.open&&!this.hasKeys(this.player,n)){this.usableLock(n)?this.request({a:`lock`,i:n.idx}):(this.sound.locked(n.center),this.toast(this.describeLocks(n)));return}this.request({a:`door`,i:n.idx})}request(e){!this.online||this.mp.isHost?this.applyAct(this.player,e):this.mp.sendAct(e)}applyAct(e,t){let n=this.world,r=Number(t.i);switch(t.a){case`pick`:{let t=n.items[r];if(!t||t.held||t.consumed||t.container&&t.container.t<.3||e.role===`neighbor`&&t.important||e!==this.player&&t.pos.distanceTo(e.pos)>5)return;this.grabItem(e,t);break}case`rel`:{let n=e.held;if(!n||n.idx!==r)return;this.freeItem(e,n,Wf(t.p),Wf(t.v),!!t.th,!!t.home);break}case`cont`:{let t=n.containers[r];if(!t)return;t.open=!t.open,this.sfx.door(t.panel.getWorldPosition(new q),t.open),this.emitNoise(e.pos,2.5,e);break}case`app`:{let t=n.appliances[r];t&&(t.switchedBy=e);let i=n.appliances[r];i&&this.setAppliance(i,!i.on);break}case`door`:{let t=n.doors[r];if(!t||t.locked&&!t.open&&!this.hasKeys(e,t))return;t.setOpen(!t.open),this.sfx.door(t.center,t.open),this.emitNoise(t.center,3.5,e),this.neighbor.openedDoors.delete(t);break}case`lock`:this.useLock(e,n.doors[r]);break;case`spot`:{let i=n.hideSpots[r],a=+!!t.v;if(!i||i.target===a)return;i.target=a,e!==this.player&&(this.sound.door(i.out,a===1),this.mp.shareSound(`door`,[i.out,a===1],e.id));break}case`noise`:Array.isArray(t.p)&&this.emitNoise(Wf(t.p),Math.min(30,Number(t.r)||0),e);break;case`search`:this.searchWardrobe(e,n.hideSpots[r]);break;case`grab`:this.grabKid(e,Number(t.id));break;case`end`:this.online&&e.role===`kid`&&this.mp.finish(`kids`,e)}}useLock(e,t){if(!t||!t.locked||t.open)return;let n=e.held,r=n&&t.locks.find(e=>e.type===`key`&&n.key===e.color||e.type===`boards`&&n.type===`crowbar`);r&&(t.removeLock(r),r.type===`key`?(this.freeItem(e,n,n.pos,new q,!1,!1),n.consumed=!0,n.mesh.visible=!1,this.online?this.mp.soundTo(e,`unlock`):this.sound.unlock()):(this.sfx.pry(t.center),this.emitNoise(t.center,8,e)),t.locked?this.toastTo(e,`Still ${this.describeLocks(t).toLowerCase()}`):(t.setOpen(!0),this.sfx.door(t.center,!0)))}searchWardrobe(e,t){if(!t||e.role!==`neighbor`||this.mp.cantCatch(e))return;t.target=1,this.sfx.door(t.out,!0),clearTimeout(t.closeTimer),t.closeTimer=setTimeout(()=>{t.target===1&&![this.player,...this.mp.peers.values()].some(e=>e.hidden===t)&&(t.target=0,this.sfx.door(t.out,!1))},1500);let n=[this.player,...this.mp.peers.values()].filter(e=>e.role===`kid`&&e.hidden===t);n.length||this.toastTo(e,`Nobody in there.`,1500);for(let e of n)this.mp.catchPlayer(e)}grabKid(e,t){if(!this.online||e.role!==`neighbor`||this.state===`ending`)return;let n=t===this.mp.myId?this.player:this.mp.peers.get(t);n&&n.role===`kid`&&!n.hidden&&(this.mp.cantCatch(e)||n===this.player&&this.state===`caught`||n.caughtAnim||this.onProperty(n.pos)&&(Math.hypot(n.pos.x-e.pos.x,n.pos.z-e.pos.z)>2.6||Math.abs(n.pos.y-e.pos.y)>1.6||this.mp.catchPlayer(n)))}primary(){if(this.player.held||this.role!==`neighbor`){this.throwHeld();return}this.grabAt()}grabAt(e=null,t=null){if(this.role!==`neighbor`||this.stunned>0||this.grabCooldown>this.time)return!1;let n=this.mp.dutyView;if(n&&n.sk&&!(n.h>0))return this.toast(`You can't catch anyone while you're skipping your chores! Get back to them first.`,2500),!1;this.grabCooldown=this.time+.8;let r=this.kidInReach(e,t);return r?this.request({a:`grab`,id:r.id}):this.sound.throwWhoosh(),!!r}kidInReach(e=null,t=null){if(!this.online)return null;let n=e||this.camWorld();t||=this.camera.getWorldDirection(new q);let r=null,i=2.1;for(let e of this.mp.peers.values()){if(e.role!==`kid`||e.hidden||e.caughtAnim||!this.onProperty(e.pos))continue;let a=e.eye(new q).sub(n);a.y*=.5;let o=a.length();o<i&&a.normalize().dot(t)>.55&&(r=e,i=o)}return r}hide(e){let t=this.player;this.hideAnim||t.hidden||(t.keys.clear(),t.ch.vel.set(0,0,0),t.crouching=!1,this.hideAnim={spot:e,dir:`in`,t:0,from:t.ch.pos.clone(),yaw0:t.yaw,pitch0:t.pitch,seen:!1},this.setSpot(e,1,e.inside))}setSpot(e,t,n){e.target=t,this.sound.door(n,t===1),this.online&&(this.mp.isHost?this.mp.shareSound(`door`,[n,t===1]):this.mp.sendAct({a:`spot`,i:e.idx,v:t}))}leaveHiding(){let e=this.player,t=e.hidden;t&&!this.hideAnim&&(e.hidden=null,(!this.online||this.mp.isHost)&&this.neighbor.noteHidden(e,!1),t.setVisible(!0),$(`hideOverlay`).classList.add(`hidden`),this.hideAnim={spot:t,dir:`out`,t:0,from:e.ch.pos.clone(),yaw0:e.yaw,pitch0:e.pitch},this.setSpot(t,1,t.out))}updateHideAnim(e){let t=this.hideAnim,n=this.player,r=this.neighbor,{spot:i}=t;t.t+=e;let a=e=>St.smoothstep(e,0,1),o=(e,t,n)=>e+Math.atan2(Math.sin(t-e),Math.cos(t-e))*n;if(t.dir===`in`){r.sees&&r.focus===n&&(t.seen=!0);let e=a((t.t-.1)/.4);n.ch.pos.lerpVectors(t.from,i.inside,e),n.vr||(n.yaw=o(t.yaw0,i.yaw,e),n.pitch=St.lerp(t.pitch0,-.05,e)),t.t>.45&&i.target!==0&&this.setSpot(i,0,i.inside),t.t>=.7&&(this.hideAnim=null,n.hidden=i,i.setVisible(!1),$(`hideOverlay`).classList.remove(`hidden`),(!this.online||this.mp.isHost)&&r.noteHidden(n,t.seen||r.focus===n&&(r.sees||r.state===`chase`&&r.lost<.8)))}else{let e=a((t.t-.08)/.3);n.ch.pos.lerpVectors(t.from,i.out,e),t.t>.35&&i.target!==0&&this.setSpot(i,0,i.out),t.t>=.5&&(this.hideAnim=null,n.ch.pos.copy(i.out))}n.ch.vel.set(0,0,0),n.syncCamera(e)}openCloset(e,t=this.player){e.target=1,t===this.player&&(e.setVisible(!0),$(`hideOverlay`).classList.add(`hidden`)),this.sfx.door(e.out,!0),this.sfx.alert()}peerHid(e){let t=this.neighbor;if(this.mp.mode!==`coop`)return;let n=t.focus===e&&(t.sees||t.state===`chase`&&t.lost<.8||this.time-(t.lastSeenAt||-9)<.8);t.noteHidden(e,n)}neighborCaught(e){this.neighbor.startGrab(e),this.online?this.mp.catchPlayer(e,e===this.player?null:`He caught ${e.name}!`):this.caught()}setAppliance(e,t,n=!1){this.setApplianceVisual(e,t),this.sound.click(),n&&this.player.pos.distanceTo(e.pos)<12&&this.toast(`He switched off the ${e.name.toLowerCase()}.`,2200)}setApplianceVisual(e,t){e.on=t,e.timer=0,e.kind===`tv`&&(e.mesh.material=pu(t?e.onMat:e.offMat))}updateAppliances(e){for(let t of this.world.appliances)t.on&&(t.timer-=e,t.timer<=0&&(t.timer=1.4,this.sfx.appliance(t.pos,t.kind),t.byNeighbor||this.emitNoise(t.pos,22,null,t.switchedBy||null)))}grabItem(e,t){let n=e.held;if(n){let t=e===this.player?this.releasePose(!0).pos:e.pos.clone().setY(e.pos.y+.9);this.freeItem(e,n,t,new q,!1,!1)}t.held=!0,t.holder=e.id,t.lastHolder=e,t.sleeping=!0,t.thrown=!1,t.vel.set(0,0,0),t.container&&=(t.container.item=null,null),e===this.player?this.holdVisual(t):(e.attachItem(t),t.holderPeer=e)}freeItem(e,t,n,r,i,a){if(e===this.player?this.dropVisual(t):(e.detachItem(t),t.holderPeer=null),e.held===t&&(e.held=null),t.held=!1,t.holder=-1,a&&t.important){t.resetHome(),t.container&&(t.container.item=t);return}t.pos.copy(n),t.mesh.position.copy(n),t.vel.copy(r),t.sleeping=!1,t.sleepTimer=0,t.thrown=i,t.thrownBy=i?e:null,i&&t.spin.set((Math.random()-.5)*14,(Math.random()-.5)*14,(Math.random()-.5)*14),t.baseBounce!==void 0&&(t.bounce=i&&Math.random()<Hf.superBounce?1.35:t.baseBounce)}holdVisual(e){let t=this.player;t.held=e,e.held=!0,e.mesh.visible=!0,t.vr?t.vr.attachHeld(e):this.attachHeldToCamera(e),e.mesh.traverse(e=>{e.castShadow=!1}),e.important?(this.sound.keyPickup(),this.toast(`Picked up: ${e.name}`,2200)):this.sound.pickup(),$(`held`).innerHTML=`Holding: <b>${e.name}</b> &nbsp;·&nbsp; <kbd>Click</kbd> throw &nbsp;<kbd>Q</kbd> drop`}attachHeldToCamera(e){this.camera.add(e.mesh);let t=e.radius>.2;e.mesh.position.set(t?.28:.3,t?-.42:-.26,t?-.75:-.55),e.mesh.rotation.set(.1,t?.4:-.6,0),e.mesh.scale.setScalar(t?.75:1)}dropVisual(e){let t=this.player;t.held===e&&(t.held=null);let n=t.vr?e.mesh.getWorldQuaternion(new Ct):null;t.vr&&(t.vr.heldHand=null),this.scene.add(e.mesh),e.mesh.scale.setScalar(1),n?e.mesh.quaternion.copy(n):e.mesh.rotation.set(0,t.yaw,0),e.mesh.traverse(e=>{e.castShadow=!0}),$(`held`).innerHTML=``}releasePose(e){let t=this.player,n=this.camera.getWorldDirection(new q),r=t.vr&&t.vr.heldHand;if(r)return{pos:r.grip.getWorldPosition(new q),dir:n,vel:new q};let i=this.camWorld().clone().addScaledVector(n,e?.45:.35);return i.y-=e?.25:.1,{pos:i,dir:n,vel:new q(t.ch.vel.x*.5,0,t.ch.vel.z*.5)}}release(e,t,n=!1){if(this.player.held!==e)return;let{pos:r,dir:i,vel:a}=this.releasePose(t);n&&(a.addScaledVector(i,e.radius>.2?10:14),a.y+=1.5,this.sound.throwWhoosh()),this.releaseAt(e,r,a,n)}releaseAt(e,t,n,r=!1){let i=this.player;if(i.held===e){if(!this.online||this.mp.isHost){this.freeItem(i,e,t,n,r,!1);return}this.mp.sendAct({a:`rel`,i:e.idx,p:t.toArray(),v:n.toArray(),th:r}),this.mp.released.set(e.idx,this.time),this.dropVisual(e),e.held=!1,e.pos.copy(t),e.mesh.position.copy(t),e.netPos&&e.netPos.copy(t)}}camWorld(){return this.camera.getWorldPosition(this.camPos||=new q)}altView(){return!!(this.debug&&this.debug.view!==`player`)}drop(){let e=this.player.held;e&&!this.altView()&&this.release(e,!0)}throwHeld(){let e=this.player.held;!e||this.player.hidden||this.hideAnim||this.altView()||this.release(e,!1,!0)}breakWindow(e,t,n=null){if(!e.broken){this.online&&this.mp.isHost&&this.mp.net.toAll({k:`win`,i:e.index,d:[t.x,t.y,t.z]}),e.broken=!0,e.hide(),e.collider.enabled=!1,this.sound.glass(e.center),(!this.online||this.mp.isHost)&&this.emitNoise(e.center,30,null,n);for(let n=0;n<22;n++){let n=new X(this.shardGeo,this.shardMat),r=(Uf()-.5)*e.w,i=(Uf()-.5)*e.h;e.axis===`x`?n.position.set(e.center.x+r,e.center.y+i,e.center.z):n.position.set(e.center.x,e.center.y+i,e.center.z+r),n.rotation.set(Uf()*6,Uf()*6,Uf()*6);let a=t.clone().normalize().multiplyScalar(1+Uf()*3);a.x+=(Uf()-.5)*2,a.z+=(Uf()-.5)*2,a.y+=Uf()*1.5,this.scene.add(n),this.shards.push({m:n,vel:a,spin:new q(Uf()*10,Uf()*10,0),resting:!1})}}}updateShards(e){for(let t of this.shards){if(t.resting)continue;t.vel.y-=20*e,t.m.position.addScaledVector(t.vel,e),t.m.rotation.x+=t.spin.x*e,t.m.rotation.y+=t.spin.y*e;let n=this.physics.groundBelow(t.m.position.x,t.m.position.y+.3,t.m.position.z);t.m.position.y<=n+.01&&(t.m.position.y=n+.01,t.m.rotation.x=-Math.PI/2,t.resting=!0)}}updateBoxes(e){let t=!this.online||this.mp.isHost;t&&this.state!==`ending`&&this.boxJank();for(let n of this.boxes){let r=n.collider,i=n.pos.distanceToSquared(n.lastPos)>4e-5;n.lastPos.copy(n.pos),n.stillT=i?0:n.stillT+e;let a=!n.held&&!n.consumed&&!n.container;if(a&&=t?n.sleeping:n.stillT>.3,!a){r.enabled=!1;continue}let o=n.mesh.rotation.y,s=Math.min(.27,.21*(Math.abs(Math.cos(o))+Math.abs(Math.sin(o)))),c=n.pos.x-s,l=n.pos.x+s,u=n.pos.z-s,d=n.pos.z+s,f=n.pos.y-n.radius,p=n.pos.y+.2;(r.min.x!==c||r.min.z!==u||r.min.y!==f||r.max.x!==l)&&this.physics.moveTo(r,c,f,u,l,p,d),(r.enabled||!this.someoneIn(r))&&(r.enabled=!0)}}boxUnder(e){let t=e.ch.radius*.85;for(let n of this.boxes){let r=n.collider;if(!(!r.enabled||Math.abs(e.pos.y-r.max.y)>.06)&&e.pos.x>r.min.x-t&&e.pos.x<r.max.x+t&&e.pos.z>r.min.z-t&&e.pos.z<r.max.z+t)return n}return null}playerJank(e,t){let n=this.player;e&&t&&!n.ch.onGround&&n.ch.vel.y>4&&Math.random()<Hf.launchChance&&(n.ch.vel.y=Hf.launchSpeed,this.sound.thud(e.pos,5));let r=n.held;Hf.surf&&!this.online&&r&&r.type===`box`&&n.pitch<-1.1&&n.keys.has(`Space`)&&!n.crouching&&this.time>(this.surfAt||0)&&(n.ch.vel.y=Math.max(n.ch.vel.y,Hf.surf),n.ch.onGround=!1,this.surfAt=this.time+Hf.surfEvery,this.sound.thud(n.pos,3))}boxJank(){let e=[this.player];this.online&&e.push(...this.mp.peers.values());let t=this.neighbor,n=this.aiActive()&&t.speed>.5&&!(t.task&&t.task.phase===`do`);for(let r of this.boxes){let i=r.collider;if(!(r.held||r.consumed||r.container||this.time-(r.pushedAt||-9)<.5)){if(i.enabled&&Hf.push)for(let t of e){let e=t.ch.vel,n=Math.hypot(e.x,e.z),a=t.pos;if(n<1||a.y>=i.max.y-.06||a.y+1<i.min.y)continue;let o=Math.max(i.min.x,Math.min(a.x,i.max.x)),s=Math.max(i.min.z,Math.min(a.z,i.max.z)),c=Math.hypot(a.x-o,a.z-s);if(c>(t.ch.radius||.3)+.06||((o-a.x)*e.x+(s-a.z)*e.z)/(c||1)<.8)continue;let l=Math.random()<.5?-1:1,u=-e.z/n*l,d=e.x/n*l,f=Hf.push*n;this.shoveBox(r,e.x*Hf.push*.45+u*f*.8,.6+Math.random()*.8,e.z*Hf.push*.45+d*f*.8,5,t);break}if(n&&Hf.kick&&r.sleeping){let e=r.pos.x-t.pos.x,n=r.pos.z-t.pos.z;if(Math.hypot(e,n)<.6&&Math.abs(r.pos.y-t.pos.y)<1){let e=Hf.kick*(.8+Math.random()*.4);this.shoveBox(r,Math.sin(t.heading)*e,2+Math.random()*1.5,Math.cos(t.heading)*e,14,t),this.sfx.thud(r.pos,6)}}}}}shoveBox(e,t,n,r,i,a){e.pushedAt=this.time,e.sleeping=!1,e.sleepTimer=0,e.vel.set(t,n,r),e.spin.set((Math.random()-.5)*i,(Math.random()-.5)*i*1.5,(Math.random()-.5)*i),e.lastHolder=a,e.collider.enabled=!1}someoneIn(e){let t=[this.player];this.online&&t.push(...this.mp.peers.values());for(let n of t){let t=n.pos,r=n.ch&&n.ch.radius||.3,i=n.ch&&n.ch.height||1.7;if(!(t.y>=e.max.y-.01||t.y+i<=e.min.y)&&t.x>e.min.x-r&&t.x<e.max.x+r&&t.z>e.min.z-r&&t.z<e.max.z+r)return!0}return!1}updateItems(e){let t=this.neighbor;for(let n of this.world.items){if(n.held||n.consumed||n.sleeping)continue;let r=this.physics.stepItem(n,e,(e,t)=>t>3.5&&e.ref&&!e.ref.broken?(this.breakWindow(e.ref,n.vel,n.lastHolder||null),n.vel.multiplyScalar(.6),!0):!1,e=>{n.baseBounce!==void 0&&(n.bounce=n.baseBounce),e>2.2&&(this.sfx.thud(n.pos,e),this.emitNoise(n.pos,Math.min(14,e*1.4),null,n.lastHolder||null))});if(n.thrown&&n.vel.lengthSq()>16&&n.thrownBy&&n.thrownBy.role!==`neighbor`){let e=n.pos.x-t.pos.x,r=n.pos.z-t.pos.z;Math.hypot(e,r)<n.radius+.4&&n.pos.y>t.pos.y&&n.pos.y<t.pos.y+2.05&&(this.online&&this.mp.mode===`versus`?this.stunNeighborPlayer(n.thrownBy):t.hit(this,n.thrownBy||this.player),n.vel.x*=-.3,n.vel.z*=-.3,n.thrown=!1)}r&&(n.spin.multiplyScalar(.85),n.vel.lengthSq()<.09?(n.sleepTimer+=e,n.sleepTimer>.25&&(n.sleeping=!0,n.thrown=!1,n.vel.set(0,0,0),n.flat&&n.mesh.rotation.set(0,n.mesh.rotation.y,0))):n.sleepTimer=0),n.mesh.rotation.x+=n.spin.x*e,n.mesh.rotation.y+=n.spin.y*e,n.mesh.rotation.z+=n.spin.z*e,n.mesh.position.copy(n.pos),n.pos.y<-20&&n.resetHome()}}onSpotted(e=this.player){e===this.player&&(this.sound.setChase(!0),this.vr.active&&this.vr.pulseBoth(.8,250),this.toast(`He spotted you! RUN!`,2e3))}stunNeighborPlayer(e){let t=this.mp.neighborId;this.sfx.grunt(this.neighbor.pos),this.toastTo(e,`Bonk! The neighbor is stunned for a moment.`,2e3),t===this.mp.myId?this.stunSelf():this.mp.net.to(t,{k:`stun`})}stunSelf(){this.stunned=2.2,this.player.keys.clear(),this.vr.active&&this.vr.pulseBoth(.9,300),this.toast(`Ouch! Stunned!`,1500)}caught(){if(this.state!==`playing`)return;this.debug&&this.debug.setView(`player`),this.state=`caught`,this.caughtT=0,this.catches++,this.player.keys.clear(),this.vr.active&&this.vr.pulseBoth(1,600),this.sound.caught(),this.sound.setChase(!1);let e=this.player;this.pulledFrom=null,this.hideAnim&&=(this.hideAnim.spot.setVisible(!0),this.hideAnim.spot.target=1,this.pulledFrom=this.hideAnim.spot,null),e.hidden&&(this.pulledFrom=e.hidden,e.hidden.setVisible(!0),e.hidden.target=1,e.hidden=null,$(`hideOverlay`).classList.add(`hidden`)),this.pullFrom=e.ch.pos.clone(),this.shakeSeed=Uf()*100;let t=this.player.held;if(t){let{pos:n}=this.releasePose(!0);!this.online||this.mp.isHost?this.freeItem(e,t,n,new q,!1,!0):(this.mp.sendAct({a:`rel`,i:t.idx,p:n.toArray(),v:[0,0,0],home:!0}),this.mp.released.set(t.idx,this.time),this.dropVisual(t),t.held=!1)}}updateCaught(e){let t=this.caughtT;this.caughtT+=e;let n=this.caughtT,r=this.player,i=this.neighbor;if(t<.3&&n>=.3&&this.sound.grab(),this.pulledFrom){let e=St.smoothstep(n,0,.4)*.4;r.ch.pos.lerpVectors(this.pullFrom,this.pulledFrom.out,e)}let a=i.eye(new q),o=r.eye(new q),s=a.x-o.x,c=a.z-o.z,l=Math.hypot(s,c)||1,u=Math.atan2(-s,-c),d=Math.atan2(a.y-o.y-r.camOffset.y,l),f=Math.min(1,e*14);r.vr||(r.yaw+=Math.atan2(Math.sin(u-r.yaw),Math.cos(u-r.yaw))*f,r.pitch+=(d-r.pitch)*f);let p=St.smoothstep(n,.3,.75)*(1-St.smoothstep(n,1.3,1.6)),m=n<.3?.02:n<1.3?.06:.02,h=e=>Math.sin(this.shakeSeed+n*(37+e*11))*m;r.camOffset.set(s/l*.12*p+h(1),.4*p+h(2),c/l*.12*p+h(3)),r.roll=n<1.3?Math.sin(n*25)*.06*p:St.lerp(0,.7,St.smoothstep(n,1.3,1.7)),n>1.3&&!r.vr&&(r.pitch-=e*1.2),r.ch.vel.set(0,0,0),this.pulledFrom||this.physics.moveCharacter(r.ch,e),r.syncCamera(e);let g=$(`fade`);if(n>1.35&&(g.style.opacity=String(Math.min(1,(n-1.35)*2.2))),n>1.45&&$(`caughtText`).classList.remove(`hidden`),n>3.2){if($(`caughtText`).classList.add(`hidden`),r.spawn(this.spawnPoint(),0),!this.online){for(let e of this.world.doors)e.id===`front`&&e.setOpen(!1);for(let e of this.world.hideSpots)e.target=0}for(let e of this.world.hideSpots)e.setVisible(!0);this.pulledFrom=null,this.state=`playing`,this.fadeOut=1,this.online?this.toast(this.mp.mode===`versus`?`Caught! The neighbor has ${this.mp.catches} / ${this.mp.catchTarget}.`:`You woke up back home. Get back in there!`):this.catches===1?this.toast(`You woke up back home. Try again, quieter this time.`):this.catches===3?this.toast(`Tip: crouching (C) is silent, and wardrobes are good hiding places.`,5e3):this.toast(`Caught again...`)}}checkEnding(){let e=this.player.pos,t=this.world.basement;if(this.role===`kid`&&e.y<-2.3&&e.z>t.z0+.3&&e.x>t.x0&&e.x<t.x1){if(this.online){this.endSent||this.request({a:`end`}),this.endSent=!0;return}this.state=`ending`,this.endT=0,this.player.keys.clear(),this.sound.setChase(!1),this.sound.drone(7)}}mpEnd(e,t){this.state!==`ending`&&this.state!==`won`&&((this.hideAnim||this.player.hidden)&&((this.player.hidden||this.hideAnim.spot).setVisible(!0),this.player.hidden=null,this.hideAnim=null,$(`hideOverlay`).classList.add(`hidden`)),$(`caughtText`).classList.add(`hidden`),this.menuOpen=!1,$(`pause`).classList.add(`hidden`),this.state=`ending`,this.endT=0,this.endInfo={who:e,text:t},this.player.keys.clear(),this.sound.setChase(!1),this.sound.drone(7),this.toast(t,5e3))}formatTime(e){let t=Math.max(0,Math.round(e*1e3)),n=String(t%1e3).padStart(3,`0`),r=Math.floor(t/1e3),i=String(r%60).padStart(2,`0`),a=Math.floor(r/60);return a<60?`${a}:${i}.${n}`:`${Math.floor(a/60)}:${String(a%60).padStart(2,`0`)}:${i}.${n}`}updateEnding(e){this.endT+=e;let t=this.player;if(t.vr||(t.yaw+=e*.25,t.pitch+=(0-t.pitch)*e),t.syncCamera(e),$(`fade`).style.opacity=String(Math.max(0,Math.min(1,(this.endT-2.5)/2.5))),this.endT>5.2&&$(`end`).classList.contains(`hidden`)){document.pointerLockElement&&document.exitPointerLock();let e=this.formatTime(this.playTime);if($(`stats`).innerHTML=`House <b>#${this.seed}</b><br />Time: <b>${e}</b><br />Times caught: <b>${this.catches}</b>`,this.endInfo){let t=this.endInfo.who===`kids`==(this.role===`neighbor`);$(`endTitle`).innerHTML=this.endInfo.who===`kids`?`TO BE<br />CONTINUED...`:`GAME<br />OVER`,$(`endBlurb`).textContent=`${this.endInfo.text} ${this.mp.mode===`versus`?t?`You lose!`:`You win!`:``}`,$(`stats`).innerHTML=`House <b>#${this.seed}</b><br />Time: <b>${e}</b><br />Kids caught: <b>${this.mp.catches}</b>`}$(`hud`).classList.add(`hidden`),$(`end`).classList.remove(`hidden`),this.vr.active&&setTimeout(()=>this.vr.exit(),2500),this.state=`won`}}updateHUD(){this.online&&this.updateMpStatus();let e=this.neighbor,t=e.state===`chase`,n=e.awareness>.05||t,r=Math.round((t?1:e.awareness)*50)*2,i=`${n}|${t}|${r}`;if(i===this.hudKey)return;this.hudKey=i;let a=$(`eye`);a.classList.toggle(`alert`,n),a.classList.toggle(`chase`,t),$(`eyeFill`).style.width=`${r}%`}updateMpStatus(){let e=this.mp,t;if(e.mode===`versus`){let n=e.dutyView;if(this.role===`neighbor`){let r=`caught ${e.catches} / ${e.catchTarget}`;t=n?n.h>0?`HUNTING · ${n.h}s · ${r} · Click: grab · E: search wardrobes`:n.sk?`Skipping: ${n.l} · ${r}`:n.b>0?`Break · ${n.b}s until your next chore · ${r} · Click: grab · E: search wardrobes`:n.at?`Doing your chore: ${n.l} · ${n.t}s left · ${r}`:`Chore: ${n.l} · follow the green marker · ${r}`:`You're the NEIGHBOR · ${r}`}else t=`Kids caught: ${e.catches} / ${e.catchTarget} · get into the basement!`,e.skipping&&(t=`The neighbor is skipping his chores: you can see him! · ${t}`);this.stunned>0&&(t=`STUNNED!`)}else t=`Co-op · ${e.roster.size} player${e.roster.size===1?``:`s`} · room ${e.net.code}`;t!==this.mpStatusText&&(this.mpStatusText=t,$(`mpStatus`).textContent=t);let n=e.dutyView,r=e.mode===`versus`&&this.role===`neighbor`&&n&&n.sk&&!(n.h>0)?n.l:``;r!==this.skipText&&(this.skipText=r,$(`skipBanner`).textContent=r?`⚠ SKIPPING CHORES: the kids can see you through walls and you can't catch anyone! Get back to ${r}.`:``,$(`skipBanner`).classList.toggle(`hidden`,!r),$(`hud`).classList.toggle(`skipping`,!!r))}aiPlayers(){let e=[],t=this.debug&&this.debug.view===`free`;if(this.state===`playing`&&!t&&this.role===`kid`&&e.push(this.player),this.online)for(let t of this.mp.peers.values())t.role===`kid`&&t.seenState&&!t.caughtAnim&&e.push(t);return e}aiActive(){return this.online?this.mp.isHost&&this.mp.mode===`coop`&&this.state!==`ending`&&this.state!==`won`:this.state===`playing`||this.state===`caught`}frame(e=!1,t=0,n=!1){let r=performance.now(),i=t||Math.min(.05,(r-this.lastTime)/1e3);this.lastTime=r,this.time+=i;let a=this.player;if(this.state===`menu`){if(this.vr.active)this.vr.update(i);else{let e=Math.sin(this.time*.12)*.5;this.camera.position.set(Math.sin(e)*9,2.4,6+Math.cos(e)*2),this.camera.lookAt(0,4,-16)}this.world.update(i,this.camWorld()),this.neighbor.update(i,a,this)}else if(this.state===`playing`||this.state===`caught`||this.state===`ending`){let e=this.state===`playing`;if(this.vr.active&&this.vr.update(i),e&&(this.playTime+=i,this.stunned=Math.max(0,this.stunned-i),!this.altView())){if(this.hideAnim)this.updateHideAnim(i);else if(a.hidden){if(!a.vr){let e=a.yaw-a.hidden.yaw;e=Math.atan2(Math.sin(e),Math.cos(e)),a.yaw=a.hidden.yaw+St.clamp(e,-1.1,1.1),a.pitch=St.clamp(a.pitch,-.6,.5)}a.syncCamera(i)}else if(this.stunned>0)a.ch.vel.set(0,a.ch.vel.y,0),this.physics.moveCharacter(a.ch,i),a.roll=Math.sin(this.time*9)*.08*Math.min(1,this.stunned),a.syncCamera(i);else{a.roll&&!a.hidden&&(a.roll=0);let e=a.ch.onGround?this.boxUnder(a):null,t=a.ch.onGround;a.update(i,(e,t)=>this.emitNoise(e,t,a)),this.playerJank(e,t),this.role===`neighbor`&&this.keepOnProperty(a.ch)&&(a.syncCamera(0),this.fenceToast>this.time||(this.fenceToast=this.time+4,this.toast(`You don't leave your property. Let them come to you.`,2200)))}}if(this.world.update(i,this.camWorld()),e||this.online){let e=!this.online||this.mp.isHost;e&&(this.updateItems(i),this.updateAppliances(i));for(let e of this.world.items)e.container&&!e.held&&(e.mesh.visible=e.container.t>.25);for(let t of this.noises){if(!e){this.role===`kid`&&this.mp.sendAct({a:`noise`,p:t.pos.toArray().map(e=>Math.round(e*100)/100),r:t.radius});continue}if(this.online&&this.mp.mode===`versus`){this.mp.neighborHears(t);continue}if(t.owner===this.neighbor)continue;let n=t.pos.distanceTo(this.neighbor.pos)<t.radius;n&&this.aiActive()&&this.neighbor.hear(t.pos,this,t.radius),this.debug&&this.debug.noise(t.pos,t.radius,n)}this.noises.length=0}this.aiActive()&&this.neighbor.update(i,this.aiPlayers(),this),this.online&&this.mp.update(i),this.updateBoxes(i),e?(!this.online&&this.neighbor.state!==`chase`&&this.sound.setChase(!1),this.online&&this.mp.isHost&&this.mp.mode===`coop`&&this.sound.setChase(this.neighbor.state===`chase`),this.vr.active||(this.target=this.altView()?null:this.findTarget()),this.updatePrompt(),this.updateHUD(),this.checkEnding(),a.pos.y<-20&&a.spawn(this.spawnPoint(),0),this.fadeOut>0&&(this.fadeOut=Math.max(0,this.fadeOut-i*1.5),$(`fade`).style.opacity=String(this.fadeOut))):this.state===`caught`?this.updateCaught(i):this.updateEnding(i)}if(this.debug&&this.state!==`menu`&&this.debug.update(i),this.camera.getWorldDirection(this.tmpDir||=new q),this.sound.setListener(this.camWorld(),Math.atan2(-this.tmpDir.x,-this.tmpDir.z)),this.state===`playing`&&this.sound.ambience(i,a.pos.y<.2&&a.pos.y>-.5),this.updateShards(i),this.sky.position.copy(this.camWorld()),e)return;if(this.state===`paused`||this.state===`won`){if(this.stillFrame)return;this.stillFrame=!0}else this.stillFrame=!1;if(n)return;this.frameCount++;let o=this.preset.shadowEvery;o>0&&this.frameCount%o===0&&(this.renderer.shadowMap.needsUpdate=!0),this.renderer.render(this.scene,this.camera),this.tas.renderRear(),this.updatePerformance(i)}};