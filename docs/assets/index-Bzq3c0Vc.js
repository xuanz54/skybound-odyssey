(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,j=1033,M=33776,N=33777,P=33778,ee=33779,F=35840,te=35841,ne=35842,re=35843,ie=36196,ae=37492,oe=37496,se=37488,ce=37489,le=37490,ue=37491,I=37808,L=37809,de=37810,fe=37811,pe=37812,me=37813,he=37814,ge=37815,_e=37816,ve=37817,ye=37818,be=37819,xe=37820,Se=37821,Ce=36492,we=36494,Te=36495,Ee=36283,et=36284,tt=36285,nt=36286,rt=2300,it=2301,R=2302,at=2303,ot=2400,st=2401,z=2402,ct=3200,lt=`srgb`,ut=`srgb-linear`,dt=`linear`,ft=`srgb`,pt=7680,mt=35044,ht=2e3;function gt(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function _t(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function vt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function yt(){let e=vt(`canvas`);return e.style.display=`block`,e}var bt={};function xt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function St(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function B(...e){e=St(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function Ct(...e){e=St(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function wt(...e){let t=e.join(` `);t in bt||(bt[t]=!0,B(...e))}function Tt(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var Et={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},en=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},tn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),nn=1234567,rn=Math.PI/180,an=180/Math.PI;function on(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(tn[e&255]+tn[e>>8&255]+tn[e>>16&255]+tn[e>>24&255]+`-`+tn[t&255]+tn[t>>8&255]+`-`+tn[t>>16&15|64]+tn[t>>24&255]+`-`+tn[n&63|128]+tn[n>>8&255]+`-`+tn[n>>16&255]+tn[n>>24&255]+tn[r&255]+tn[r>>8&255]+tn[r>>16&255]+tn[r>>24&255]).toLowerCase()}function sn(e,t,n){return Math.max(t,Math.min(n,e))}function cn(e,t){return(e%t+t)%t}function ln(e,t,n){return(1-n)*e+n*t}function un(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function dn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function fn(e,t){if(t.constructor===Float32Array)return e;let n=dn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function pn(e,t){if(t.constructor===Float32Array)return e;let n=dn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var mn={DEG2RAD:rn,RAD2DEG:an,generateUUID:on,clamp:sn,euclideanModulo:cn,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:ln,damp:function(e,t,n,r){return ln(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(cn(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(nn=e);let t=nn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*rn},radToDeg:function(e){return e*an},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log(e)/Math.LN2)},floorPowerOfTwo:un,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:B(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:pn,denormalize:fn},V=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=sn(this.x,e.x,t.x),this.y=sn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=sn(this.x,e,t),this.y=sn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(sn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(sn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},hn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:B(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(sn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_n.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_n.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=sn(this.x,e.x,t.x),this.y=sn(this.y,e.y,t.y),this.z=sn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=sn(this.x,e,t),this.y=sn(this.y,e,t),this.z=sn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(sn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return gn.copy(this).projectOnVector(e),this.sub(gn)}reflect(e){return this.sub(gn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(sn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gn=new H,_n=new hn,vn=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return wt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(yn.makeScale(e,t)),this}rotate(e){return wt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(yn.makeRotation(-e)),this}translate(e,t){return wt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(yn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},yn=new vn,bn=new vn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xn=new vn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Sn=function(){let e={enabled:!0,workingColorSpace:ut,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Cn(e.r),e.g=Cn(e.g),e.b=Cn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=wn(e.r),e.g=wn(e.g),e.b=wn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?dt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ut]:{primaries:t,whitePoint:r,transfer:dt,toXYZ:bn,fromXYZ:xn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:lt},outputColorSpaceConfig:{drawingBufferColorSpace:lt}},[lt]:{primaries:t,whitePoint:r,transfer:ft,toXYZ:bn,fromXYZ:xn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:lt}}}),e}();function Cn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function wn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Tn,En=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Tn===void 0&&(Tn=vt(`canvas`)),Tn.width=e.width,Tn.height=e.height;let t=Tn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Tn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=vt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Cn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Cn(t[e]/255)*255):t[e]=Cn(t[e]);return{data:t,width:e.width,height:e.height}}return B(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},er=0,tr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:er++}),this.uuid=on(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(nr(r[t].image)):e.push(nr(r[t]))}else e=nr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function nr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?En.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(B(`Texture: Unable to serialize Texture.`),{})}var rr=0,ir=new H,ar=class r extends en{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=w,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rr++}),this.uuid=on(),this.name=``,this.source=new tr(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new V(0,0),this.repeat=new V(1,1),this.center=new V(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new vn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ir).x}get height(){return this.source.getSize(ir).y}get depth(){return this.source.getSize(ir).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){B(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ar.DEFAULT_IMAGE=null,ar.DEFAULT_MAPPING=300,ar.DEFAULT_ANISOTROPY=1;var or=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=sn(this.x,e.x,t.x),this.y=sn(this.y,e.y,t.y),this.z=sn(this.z,e.z,t.z),this.w=sn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=sn(this.x,e,t),this.y=sn(this.y,e,t),this.z=sn(this.z,e,t),this.w=sn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(sn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sr=class extends en{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new or(0,0,e,t),this.scissorTest=!1,this.viewport=new or(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ar({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new tr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},cr=class extends sr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},lr=class extends ar{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ur=class extends ar{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},dr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/fr.setFromMatrixColumn(e,0).length(),i=1/fr.setFromMatrixColumn(e,1).length(),a=1/fr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(mr,e,hr)}lookAt(e,t,n){let r=this.elements;return vr.subVectors(e,t),vr.lengthSq()===0&&(vr.z=1),vr.normalize(),gr.crossVectors(n,vr),gr.lengthSq()===0&&(Math.abs(n.z)===1?vr.x+=1e-4:vr.z+=1e-4,vr.normalize(),gr.crossVectors(n,vr)),gr.normalize(),_r.crossVectors(vr,gr),r[0]=gr.x,r[4]=_r.x,r[8]=vr.x,r[1]=gr.y,r[5]=_r.y,r[9]=vr.y,r[2]=gr.z,r[6]=_r.z,r[10]=vr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],ee=r[11],F=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*ee,i[12]=a*w+o*O+s*M+c*F,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*ee,i[13]=l*w+u*O+d*M+f*F,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*ee,i[14]=p*w+m*O+h*M+g*F,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*ee,i[15]=_*w+v*O+y*M+b*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=fr.set(r[0],r[1],r[2]).length(),o=fr.set(r[4],r[5],r[6]).length(),s=fr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),pr.copy(this);let c=1/a,l=1/o,u=1/s;return pr.elements[0]*=c,pr.elements[1]*=c,pr.elements[2]*=c,pr.elements[4]*=l,pr.elements[5]*=l,pr.elements[6]*=l,pr.elements[8]*=u,pr.elements[9]*=u,pr.elements[10]*=u,t.setFromRotationMatrix(pr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=ht,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=ht,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},fr=new H,pr=new dr,mr=new H(0,0,0),hr=new H(1,1,1),gr=new H,_r=new H,vr=new H,yr=new dr,br=new hn,xr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(sn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-sn(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(sn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-sn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(sn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-sn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:B(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return yr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return br.setFromEuler(this),this.setFromQuaternion(br,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xr.DEFAULT_ORDER=`XYZ`;var Sr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Cr=0,wr=new H,Tr=new hn,Er=new dr,ei=new H,ti=new H,ni=new H,ri=new hn,ii=new H(1,0,0),ai=new H(0,1,0),oi=new H(0,0,1),si={type:`added`},ci={type:`removed`},li={type:`childadded`,child:null},ui={type:`childremoved`,child:null},di=class e extends en{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cr++}),this.uuid=on(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new H,n=new xr,r=new hn,i=new H(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new dr},normalMatrix:{value:new vn}}),this.matrix=new dr,this.matrixWorld=new dr,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.multiply(Tr),this}rotateOnWorldAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.premultiply(Tr),this}rotateX(e){return this.rotateOnAxis(ii,e)}rotateY(e){return this.rotateOnAxis(ai,e)}rotateZ(e){return this.rotateOnAxis(oi,e)}translateOnAxis(e,t){return wr.copy(e).applyQuaternion(this.quaternion),this.position.add(wr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ii,e)}translateY(e){return this.translateOnAxis(ai,e)}translateZ(e){return this.translateOnAxis(oi,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Er.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ei.copy(e):ei.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ti.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Er.lookAt(ti,ei,this.up):Er.lookAt(ei,ti,this.up),this.quaternion.setFromRotationMatrix(Er),r&&(Er.extractRotation(r.matrixWorld),Tr.setFromRotationMatrix(Er),this.quaternion.premultiply(Tr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(Ct(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(si),li.child=e,this.dispatchEvent(li),li.child=null):Ct(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ci),ui.child=e,this.dispatchEvent(ui),ui.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Er.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Er.multiply(e.parent.matrixWorld)),e.applyMatrix4(Er),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(si),li.child=e,this.dispatchEvent(li),li.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ti,e,ni),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ti,ri,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};di.DEFAULT_UP=new H(0,1,0),di.DEFAULT_MATRIX_AUTO_UPDATE=!0,di.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fi=class extends di{constructor(){super(),this.isGroup=!0,this.type=`Group`}},pi={type:`move`},mi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(pi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new fi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},hi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},gi={h:0,s:0,l:0},_i={h:0,s:0,l:0};function vi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var U=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Sn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Sn.workingColorSpace){return this.r=e,this.g=t,this.b=n,Sn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Sn.workingColorSpace){if(e=cn(e,1),t=sn(t,0,1),n=sn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=vi(i,r,e+1/3),this.g=vi(i,r,e),this.b=vi(i,r,e-1/3)}return Sn.colorSpaceToWorking(this,r),this}setStyle(e,t=lt){function n(t){t!==void 0&&parseFloat(t)<1&&B(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:B(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);B(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=lt){let n=hi[e.toLowerCase()];return n===void 0?B(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Cn(e.r),this.g=Cn(e.g),this.b=Cn(e.b),this}copyLinearToSRGB(e){return this.r=wn(e.r),this.g=wn(e.g),this.b=wn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=lt){return Sn.workingToColorSpace(yi.copy(this),e),Math.round(sn(yi.r*255,0,255))*65536+Math.round(sn(yi.g*255,0,255))*256+Math.round(sn(yi.b*255,0,255))}getHexString(e=lt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Sn.workingColorSpace){Sn.workingToColorSpace(yi.copy(this),t);let n=yi.r,r=yi.g,i=yi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Sn.workingColorSpace){return Sn.workingToColorSpace(yi.copy(this),t),e.r=yi.r,e.g=yi.g,e.b=yi.b,e}getStyle(e=lt){Sn.workingToColorSpace(yi.copy(this),e);let t=yi.r,n=yi.g,r=yi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(gi),this.setHSL(gi.h+e,gi.s+t,gi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(gi),e.getHSL(_i);let n=ln(gi.h,_i.h,t),r=ln(gi.s,_i.s,t),i=ln(gi.l,_i.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yi=new U;U.NAMES=hi;var bi=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new U(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},xi=class extends di{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xr,this.environmentIntensity=1,this.environmentRotation=new xr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Si=new H,Ci=new H,wi=new H,Ti=new H,Ei=new H,ea=new H,ta=new H,na=new H,ra=new H,ia=new H,aa=new or,oa=new or,sa=new or,ca=class e{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Si.subVectors(e,t),r.cross(Si);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Si.subVectors(r,t),Ci.subVectors(n,t),wi.subVectors(e,t);let a=Si.dot(Si),o=Si.dot(Ci),s=Si.dot(wi),c=Ci.dot(Ci),l=Ci.dot(wi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ti)!==null&&Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Ti)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Ti.x),s.addScaledVector(a,Ti.y),s.addScaledVector(o,Ti.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return aa.setScalar(0),oa.setScalar(0),sa.setScalar(0),aa.fromBufferAttribute(e,t),oa.fromBufferAttribute(e,n),sa.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(aa,i.x),a.addScaledVector(oa,i.y),a.addScaledVector(sa,i.z),a}static isFrontFacing(e,t,n,r){return Si.subVectors(n,t),Ci.subVectors(e,t),Si.cross(Ci).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Si.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),Si.cross(Ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Ei.subVectors(r,n),ea.subVectors(i,n),na.subVectors(e,n);let s=Ei.dot(na),c=ea.dot(na);if(s<=0&&c<=0)return t.copy(n);ra.subVectors(e,r);let l=Ei.dot(ra),u=ea.dot(ra);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Ei,a);ia.subVectors(e,i);let f=Ei.dot(ia),p=ea.dot(ia);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ea,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ta.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ta,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Ei,a).addScaledVector(ea,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},la=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(da.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(da.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=da.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,da):da.fromBufferAttribute(r,t),da.applyMatrix4(e.matrixWorld),this.expandByPoint(da);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),fa.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),fa.copy(e.boundingBox)),fa.applyMatrix4(e.matrixWorld),this.union(fa)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,da),da.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ya),ba.subVectors(this.max,ya),pa.subVectors(e.a,ya),ma.subVectors(e.b,ya),ha.subVectors(e.c,ya),ga.subVectors(ma,pa),_a.subVectors(ha,ma),va.subVectors(pa,ha);let t=[0,-ga.z,ga.y,0,-_a.z,_a.y,0,-va.z,va.y,ga.z,0,-ga.x,_a.z,0,-_a.x,va.z,0,-va.x,-ga.y,ga.x,0,-_a.y,_a.x,0,-va.y,va.x,0];return!Ca(t,pa,ma,ha,ba)||(t=[1,0,0,0,1,0,0,0,1],!Ca(t,pa,ma,ha,ba))?!1:(xa.crossVectors(ga,_a),t=[xa.x,xa.y,xa.z],Ca(t,pa,ma,ha,ba))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,da).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(da).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ua[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ua[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ua[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ua[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ua[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ua[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ua[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ua[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ua)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ua=[new H,new H,new H,new H,new H,new H,new H,new H],da=new H,fa=new la,pa=new H,ma=new H,ha=new H,ga=new H,_a=new H,va=new H,ya=new H,ba=new H,xa=new H,Sa=new H;function Ca(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Sa.fromArray(e,a);let o=i.x*Math.abs(Sa.x)+i.y*Math.abs(Sa.y)+i.z*Math.abs(Sa.z),s=t.dot(Sa),c=n.dot(Sa),l=r.dot(Sa);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var wa=new H,Ta=new V,Ea=0,eo=class extends en{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ea++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=mt,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:dn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.applyMatrix3(e),this.setXY(t,Ta.x,Ta.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.applyMatrix3(e),this.setXYZ(t,wa.x,wa.y,wa.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.applyMatrix4(e),this.setXYZ(t,wa.x,wa.y,wa.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.applyNormalMatrix(e),this.setXYZ(t,wa.x,wa.y,wa.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.transformDirection(e),this.setXYZ(t,wa.x,wa.y,wa.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?fn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?pn(e,this.array):Math.round(e*t)}},to=class extends eo{constructor(e,t,n){super(new Uint16Array(e),t,n)}},no=class extends eo{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ro=class extends eo{constructor(e,t,n){super(new Float32Array(e),t,n)}},io=new la,ao=new H,oo=new H,so=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?io.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ao.subVectors(e,this.center);let t=ao.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ao,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(oo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ao.copy(e.center).add(oo)),this.expandByPoint(ao.copy(e.center).sub(oo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},co=0,lo=new dr,uo=new di,fo=new H,po=new la,mo=new la,ho=new H,go=class e extends en{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:co++}),this.uuid=on(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(gt(e)?no:to)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new vn().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return lo.makeRotationFromQuaternion(e),this.applyMatrix4(lo),this}rotateX(e){return lo.makeRotationX(e),this.applyMatrix4(lo),this}rotateY(e){return lo.makeRotationY(e),this.applyMatrix4(lo),this}rotateZ(e){return lo.makeRotationZ(e),this.applyMatrix4(lo),this}translate(e,t,n){return lo.makeTranslation(e,t,n),this.applyMatrix4(lo),this}scale(e,t,n){return lo.makeScale(e,t,n),this.applyMatrix4(lo),this}lookAt(e){return uo.lookAt(e),uo.updateMatrix(),this.applyMatrix4(uo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fo).negate(),this.translate(fo.x,fo.y,fo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new ro(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&B(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new la);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)Ct(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];po.setFromBufferAttribute(n),this.morphTargetsRelative?(ho.addVectors(this.boundingBox.min,po.min),this.boundingBox.expandByPoint(ho),ho.addVectors(this.boundingBox.max,po.max),this.boundingBox.expandByPoint(ho)):(this.boundingBox.expandByPoint(po.min),this.boundingBox.expandByPoint(po.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ct(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new so);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)Ct(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new H,1/0);else if(e){let n=this.boundingSphere.center;if(po.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];mo.setFromBufferAttribute(n),this.morphTargetsRelative?(ho.addVectors(po.min,mo.min),po.expandByPoint(ho),ho.addVectors(po.max,mo.max),po.expandByPoint(ho)):(po.expandByPoint(mo.min),po.expandByPoint(mo.max))}po.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)ho.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(ho));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)ho.fromBufferAttribute(a,t),o&&(fo.fromBufferAttribute(e,t),ho.add(fo)),r=Math.max(r,n.distanceToSquared(ho))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ct(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ct(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new eo(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new H,s[e]=new H;let l=new H,u=new H,d=new H,f=new V,p=new V,m=new V,h=new H,g=new H;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new H,b=new H,x=new H,S=new H;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new eo(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new H,i=new H,a=new H,o=new H,s=new H,c=new H,l=new H,u=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ho.fromBufferAttribute(e,t),ho.normalize(),e.setXYZ(t,ho.x,ho.y,ho.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new eo(a,r,i)}if(this.index===null)return B(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},_o=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=mt,this.updateRanges=[],this.version=0,this.uuid=on()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=vo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=vo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function vo(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=on()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var yo=new H,bo=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:dn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)yo.fromBufferAttribute(this,t),yo.applyMatrix4(e),this.setXYZ(t,yo.x,yo.y,yo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yo.fromBufferAttribute(this,t),yo.applyNormalMatrix(e),this.setXYZ(t,yo.x,yo.y,yo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yo.fromBufferAttribute(this,t),yo.transformDirection(e),this.setXYZ(t,yo.x,yo.y,yo.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){xt(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new eo(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){xt(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?fn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?pn(e,this.data.array):Math.round(e*t)}},xo=new H,So=new H,Co=new vn,wo=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=xo.subVectors(n,t).cross(So.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(xo),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Co.getNormalMatrix(e),r=this.coplanarPoint(xo).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},To=0,Eo=class extends en{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:To++}),this.uuid=on(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new U(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pt,this.stencilZFail=pt,this.stencilZPass=pt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){B(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new U().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new wo().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new V().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new V().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},es=class extends Eo{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new U(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ts,ns=new H,rs=new H,is=new H,as=new V,os=new V,ss=new dr,cs=new H,ls=new H,us=new H,ds=new V,fs=new V,ps=new V,ms=class extends di{constructor(e=new es){if(super(),this.isSprite=!0,this.type=`Sprite`,ts===void 0){ts=new go;let e=new _o(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);ts.setIndex([0,1,2,0,2,3]),ts.setAttribute(`position`,new bo(e,3,0,!1)),ts.setAttribute(`uv`,new bo(e,2,3,!1))}this.geometry=ts,this.material=e,this.center=new V(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ct(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),rs.setFromMatrixScale(this.matrixWorld),ss.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),is.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&rs.multiplyScalar(-is.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;hs(cs.set(-.5,-.5,0),is,a,rs,r,i),hs(ls.set(.5,-.5,0),is,a,rs,r,i),hs(us.set(.5,.5,0),is,a,rs,r,i),ds.set(0,0),fs.set(1,0),ps.set(1,1);let o=e.ray.intersectTriangle(cs,ls,us,!1,ns);if(o===null&&(hs(ls.set(-.5,.5,0),is,a,rs,r,i),fs.set(0,1),(o=e.ray.intersectTriangle(cs,us,ls,!1,ns))===null))return;let s=e.ray.origin.distanceTo(ns);s<e.near||s>e.far||t.push({distance:s,point:ns.clone(),uv:ca.getInterpolation(ns,cs,ls,us,ds,fs,ps,new V),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function hs(e,t,n,r,i,a){as.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?os.copy(as):(os.x=a*as.x-i*as.y,os.y=i*as.x+a*as.y),e.copy(t),e.x+=os.x,e.y+=os.y,e.applyMatrix4(ss)}var gs=new H,_s=new H,vs=new H,ys=new H,bs=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gs.copy(this.origin).addScaledVector(this.direction,t),gs.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){_s.copy(e).add(t).multiplyScalar(.5),vs.copy(t).sub(e).normalize(),ys.copy(this.origin).sub(_s);let i=e.distanceTo(t)*.5,a=-this.direction.dot(vs),o=ys.dot(this.direction),s=-ys.dot(vs),c=ys.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(_s).addScaledVector(vs,d),f}intersectSphere(e,t){if(e.radius<0)return null;gs.subVectors(e.center,this.origin);let n=gs.dot(this.direction),r=gs.dot(gs)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,gs)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,ee=C/w,F=1/w,te=T-P*D,ne=E-ee*D,re=O-P*A,ie=k-ee*A,ae=j-P*N,oe=M-ee*N,se=ae*ie-oe*re,ce=te*oe-ne*ae,le=re*ne-ie*te;if(r){if(se<0||ce<0||le<0)return null}else if((se<0||ce<0||le<0)&&(se>0||ce>0||le>0))return null;let ue=se+ce+le;if(ue===0)return null;let I=F*(se*D+ce*A+le*N);return(ue>0?I<0:I>0)?null:this.at(I/ue,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xs=class extends Eo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new U(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ss=new dr,Cs=new bs,ws=new so,Ts=new H,Es=new H,ec=new H,tc=new H,nc=new H,rc=new H,ic=new H,ac=new H,W=class extends di{constructor(e=new go,t=new xs){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){rc.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(nc.fromBufferAttribute(s,e),a?rc.addScaledVector(nc,r):rc.addScaledVector(nc.sub(t),r))}t.add(rc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ws.copy(n.boundingSphere),ws.applyMatrix4(i),Cs.copy(e.ray).recast(e.near),ws.containsPoint(Cs.origin)===!1&&(Cs.intersectSphere(ws,Ts)===null||Cs.origin.distanceToSquared(Ts)>(e.far-e.near)**2)||(Ss.copy(i).invert(),Cs.copy(e.ray).applyMatrix4(Ss),(n.boundingBox===null||Cs.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Cs)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=sc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=sc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=sc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=sc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function oc(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;ac.copy(s),ac.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ac);return c<n.near||c>n.far?null:{distance:c,point:ac.clone(),object:e}}function sc(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Es),e.getVertexPosition(c,ec),e.getVertexPosition(l,tc);let u=oc(e,t,n,r,Es,ec,tc,ic);if(u){let e=new H;ca.getBarycoord(ic,Es,ec,tc,e),i&&(u.uv=ca.getInterpolatedAttribute(i,s,c,l,e,new V)),a&&(u.uv1=ca.getInterpolatedAttribute(a,s,c,l,e,new V)),o&&(u.normal=ca.getInterpolatedAttribute(o,s,c,l,e,new H),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new H,materialIndex:0};ca.getNormal(Es,ec,tc,t.normal),u.face=t,u.barycoord=e}return u}var cc=class extends ar{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},lc=class extends eo{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},uc=new dr,dc=new dr,fc=[],pc=new la,mc=new dr,hc=new W,gc=new so,_c=class extends W{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new lc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,mc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new la),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,uc),pc.copy(e.boundingBox).applyMatrix4(uc),this.boundingBox.union(pc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new so),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,uc),gc.copy(e.boundingSphere).applyMatrix4(uc),this.boundingSphere.union(gc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(hc.geometry=this.geometry,hc.material=this.material,hc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gc.copy(this.boundingSphere),gc.applyMatrix4(n),e.ray.intersectsSphere(gc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,uc),dc.multiplyMatrices(n,uc),hc.matrixWorld=dc,hc.raycast(e,fc);for(let e=0,n=fc.length;e<n;e++){let n=fc[e];n.instanceId=i,n.object=this,t.push(n)}fc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new lc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new cc(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},vc=new so,yc=new V(.5,.5),bc=new H,xc=class{constructor(e=new wo,t=new wo,n=new wo,r=new wo,i=new wo,a=new wo){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ht,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vc)}intersectsSprite(e){return vc.center.set(0,0,0),vc.radius=.7071067811865476+yc.distanceTo(e.center),vc.applyMatrix4(e.matrixWorld),this.intersectsSphere(vc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(bc.x=r.normal.x>0?e.max.x:e.min.x,bc.y=r.normal.y>0?e.max.y:e.min.y,bc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(bc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Sc=new dr,Cc=class e{constructor(){this.coordinateSystem=ht,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Sc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new xc),n[e].setFromProjectionMatrix(Sc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new xc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},wc=class extends Eo{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new U(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Tc=new H,Ec=new H,el=new dr,tl=new bs,nl=new so,rl=new H,il=new H,al=class extends di{constructor(e=new go,t=new wc){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Tc.fromBufferAttribute(t,e-1),Ec.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Tc.distanceTo(Ec);e.setAttribute(`lineDistance`,new ro(n,1))}else B(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),nl.copy(n.boundingSphere),nl.applyMatrix4(r),nl.radius+=i,e.ray.intersectsSphere(nl)===!1)return;el.copy(r).invert(),tl.copy(e.ray).applyMatrix4(el);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=ol(this,e,tl,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=ol(this,e,tl,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=ol(this,e,tl,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=ol(this,e,tl,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ol(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(Tc.fromBufferAttribute(s,i),Ec.fromBufferAttribute(s,a),n.distanceSqToSegment(Tc,Ec,rl,il)>r)return;rl.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(rl);if(!(c<t.near||c>t.far))return{distance:c,point:il.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var sl=new H,cl=new H,ll=class extends al{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)sl.fromBufferAttribute(t,e),cl.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+sl.distanceTo(cl);e.setAttribute(`lineDistance`,new ro(n,1))}else B(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},ul=class extends Eo{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new U(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},dl=new dr,fl=new bs,pl=new so,ml=new H,hl=class extends di{constructor(e=new go,t=new ul){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pl.copy(n.boundingSphere),pl.applyMatrix4(r),pl.radius+=i,e.ray.intersectsSphere(pl)===!1)return;dl.copy(r).invert(),fl.copy(e.ray).applyMatrix4(dl);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);ml.fromBufferAttribute(l,n),gl(ml,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)ml.fromBufferAttribute(l,a),gl(ml,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function gl(e,t,n,r,i,a,o){let s=fl.distanceSqToPoint(e);if(s<n){let n=new H;fl.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var _l=class extends ar{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},vl=class extends ar{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},yl=class extends ar{constructor(e,t,n=m,i,a,o,s=r,c=r,l,u=T,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new tr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},bl=class extends yl{constructor(e,t=m,n=301,i,a,o=r,s=r,c,l=T){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},xl=class extends ar{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},G=class e extends go{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new ro(c,3)),this.setAttribute(`normal`,new ro(l,3)),this.setAttribute(`uv`,new ro(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new H;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Sl=class e extends go{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new H,g=new H;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=.5/r:_===p&&(C=-.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new ro(o,3)),this.setAttribute(`normal`,new ro(s,3)),this.setAttribute(`uv`,new ro(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Cl=class e extends go{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new H,l=new V;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new ro(a,3)),this.setAttribute(`normal`,new ro(o,3)),this.setAttribute(`uv`,new ro(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},K=class e extends go{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new H,_=new H,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new ro(u,3)),this.setAttribute(`normal`,new ro(d,3)),this.setAttribute(`uv`,new ro(f,2));function _(n){let i=p,a=new V,m=new H,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},wl=class e extends K{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Tl=class e extends go{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new H,r=new H,i=new H;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new H;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new H;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new ro(i,3)),this.setAttribute(`normal`,new ro(i.slice(),3)),this.setAttribute(`uv`,new ro(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new H,t=new H,n=new H,r=new H,o=new V,s=new V,c=new V;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},El=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){B(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new V:new H);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,r=[],i=[],a=[],o=new H,s=new dr;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new H)}i[0]=new H,a[0]=new H;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(sn(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(sn(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},eu=class extends El{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new V){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},tu=class extends eu{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function nu(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var ru=new H,iu=new H,au=new nu,ou=new nu,su=new nu,cu=class extends El{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new H){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(iu.subVectors(r[0],r[1]).add(r[0]),c=iu);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(ru.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=ru),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),au.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),ou.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),su.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(au.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),ou.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),su.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(au.calc(s),ou.calc(s),su.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function lu(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function uu(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function du(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var fu=class extends El{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(du(e,r.x,i.x,a.x,o.x),du(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},pu=class extends El{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(du(e,r.x,i.x,a.x,o.x),du(e,r.y,i.y,a.y,o.y),du(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},mu=class extends El{constructor(e=new V,t=new V){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hu=class extends El{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gu=class extends El{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(uu(e,r.x,i.x,a.x),uu(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_u=class extends El{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(uu(e,r.x,i.x,a.x),uu(e,r.y,i.y,a.y),uu(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vu=class extends El{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new V){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(lu(o,s.x,c.x,l.x,u.x),lu(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this}},yu=Object.freeze({__proto__:null,ArcCurve:tu,CatmullRomCurve3:cu,CubicBezierCurve:fu,CubicBezierCurve3:pu,EllipseCurve:eu,LineCurve:mu,LineCurve3:hu,QuadraticBezierCurve:gu,QuadraticBezierCurve3:_u,SplineCurve:vu}),bu=class extends El{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new yu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new yu[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},xu=class extends bu{constructor(e){super(),this.type=`Path`,this.currentPoint=new V,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new mu(this.currentPoint.clone(),new V(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new gu(this.currentPoint.clone(),new V(e,t),new V(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new fu(this.currentPoint.clone(),new V(e,t),new V(n,r),new V(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new vu([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new eu(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Su=class extends xu{constructor(e){super(e),this.uuid=on(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new xu().fromJSON(n))}return this}};function Cu(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=wu(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=id(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Eu(a,o,n,s,c,l,0),o}function wu(e,t,n,r,i){let a;if(i===tf(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Td(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Td(i/r|0,e[i],e[i+1],a);return a&&_d(a,a.next)&&(Ed(a),a=a.next),a}function Tu(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(_d(n,n.next)||gd(n.prev,n,n.next)===0)){if(Ed(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Eu(e,t,n,r,i,a,o){if(!e)return;!o&&a&&ld(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?td(e,r,i,a):ed(e))t.push(c.i,e.i,l.i),Ed(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=nd(Tu(e),t),Eu(e,t,n,r,i,a,2)):o===2&&rd(e,t,n,r,i,a):Eu(Tu(e),t,n,r,i,a,1);break}}}function ed(e){let t=e.prev,n=e,r=e.next;if(gd(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&md(i,s,a,c,o,l,m.x,m.y)&&gd(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function td(e,t,n,r){let i=e.prev,a=e,o=e.next;if(gd(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=dd(p,m,t,n,r),v=dd(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&md(s,u,c,d,l,f,y.x,y.y)&&gd(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&md(s,u,c,d,l,f,b.x,b.y)&&gd(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&md(s,u,c,d,l,f,y.x,y.y)&&gd(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&md(s,u,c,d,l,f,b.x,b.y)&&gd(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function nd(e,t){let n=e;do{let r=n.prev,i=n.next.next;!_d(r,i)&&vd(r,n,n.next,i)&&Sd(r,i)&&Sd(i,r)&&(t.push(r.i,n.i,i.i),Ed(n),Ed(n.next),n=e=i),n=n.next}while(n!==e);return Tu(n)}function rd(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&hd(o,e)){let s=wd(o,e);o=Tu(o,o.next),s=Tu(s,s.next),Eu(o,t,n,r,i,a,0),Eu(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function id(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=wu(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(fd(o))}i.sort(ad);for(let e=0;e<i.length;e++)n=od(i[e],n);return n}function ad(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function od(e,t){let n=sd(e,t);if(!n)return t;let r=wd(n,e);return Tu(r,r.next),Tu(n,n.next)}function sd(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(_d(e,n))return n;do{if(_d(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&pd(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Sd(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&cd(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function cd(e,t){return gd(e.prev,e,t.prev)<0&&gd(t.next,e,e.next)<0}function ld(e,t,n,r){let i=e;do i.z===0&&(i.z=dd(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,ud(i)}function ud(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function dd(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function fd(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function pd(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function md(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&pd(e,t,n,r,i,a,o,s)}function hd(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!xd(e,t)&&(Sd(e,t)&&Sd(t,e)&&Cd(e,t)&&(gd(e.prev,e,t.prev)||gd(e,t.prev,t))||_d(e,t)&&gd(e.prev,e,e.next)>0&&gd(t.prev,t,t.next)>0)}function gd(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function _d(e,t){return e.x===t.x&&e.y===t.y}function vd(e,t,n,r){let i=bd(gd(e,t,n)),a=bd(gd(e,t,r)),o=bd(gd(n,r,e)),s=bd(gd(n,r,t));return!!(i!==a&&o!==s||i===0&&yd(e,n,t)||a===0&&yd(e,r,t)||o===0&&yd(n,e,r)||s===0&&yd(n,t,r))}function yd(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function bd(e){return e>0?1:e<0?-1:0}function xd(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&vd(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Sd(e,t){return gd(e.prev,e,e.next)<0?gd(e,t,e.next)>=0&&gd(e,e.prev,t)>=0:gd(e,t,e.prev)<0||gd(e,e.next,t)<0}function Cd(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function wd(e,t){let n=ef(e.i,e.x,e.y),r=ef(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Td(e,t,n,r){let i=ef(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function Ed(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function ef(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function tf(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var nf=class{static triangulate(e,t,n=2){return Cu(e,t,n)}},rf=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];af(e),of(n,e);let a=e.length;t.forEach(af);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,of(n,t[e]);let o=nf.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function af(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function of(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var sf=class e extends go{constructor(e=new Su([new V(.5,.5),new V(-.5,.5),new V(-.5,-.5),new V(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new ro(r,3)),this.setAttribute(`uv`,new ro(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?cf:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new H,b=new H,x=new H}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!rf.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];rf.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||Ct(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new V(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new V(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,P=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),P=P.concat(N)}let ee;if(p===0)ee=rf.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);re(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);re(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}ee=rf.triangulateShape(e,t)}let F=ee.length,te=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],P[e],te):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),re(x.x,x.y,x.z)):re(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],P[t],te):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),re(x.x,x.y,x.z)):re(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);re(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?re(i.x,i.y+g[s-1].y,g[s-1].x+n):re(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<F;e++){let n=ee[e];ie(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<F;e++){let n=ee[e];ie(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<F;e++){let t=ee[e];ie(t[2],t[1],t[0])}for(let e=0;e<F;e++){let t=ee[e];ie(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;ne(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ne(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function ne(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ae(t+r+n,t+i+n,t+i+a,t+r+a)}}}function re(e,t,n){a.push(e),a.push(t),a.push(n)}function ie(e,t,i){oe(e),oe(t),oe(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);se(o[0]),se(o[1]),se(o[2])}function ae(e,t,i,a){oe(e),oe(t),oe(a),oe(t),oe(i),oe(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);se(s[0]),se(s[1]),se(s[3]),se(s[1]),se(s[2]),se(s[3])}function oe(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function se(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return lf(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new yu[i.type]().fromJSON(i)),new e(r,t.options)}},cf={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new V(a,o),new V(s,c),new V(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new V(o,1-c),new V(l,1-d),new V(f,1-m),new V(h,1-_)]:[new V(s,1-c),new V(u,1-d),new V(p,1-m),new V(g,1-_)]}};function lf(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var uf=class e extends Tl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},df=class e extends go{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new ro(p,3)),this.setAttribute(`normal`,new ro(m,3)),this.setAttribute(`uv`,new ro(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},ff=class e extends go{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new H,d=new H,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new ro(p,3)),this.setAttribute(`normal`,new ro(m,3)),this.setAttribute(`uv`,new ro(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},pf=class e extends go{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new H,f=new H,p=new H;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new ro(c,3)),this.setAttribute(`normal`,new ro(l,3)),this.setAttribute(`uv`,new ro(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},mf=class extends Eo{constructor(e){super(),this.isShadowMaterial=!0,this.type=`ShadowMaterial`,this.color=new U(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function hf(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(_f(i))i.isRenderTargetTexture?(B(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(_f(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function gf(e){let t={};for(let n=0;n<e.length;n++){let r=hf(e[n]);for(let e in r)t[e]=r[e]}return t}function _f(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function vf(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function yf(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Sn.workingColorSpace}var bf={clone:hf,merge:gf},xf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Cf=class extends Eo{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xf,this.fragmentShader=Sf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=hf(e.uniforms),this.uniformsGroups=vf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new U().setHex(r.value);break;case`v2`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new or().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new vn().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new dr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},wf=class extends Cf{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Tf=class extends Eo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new U(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ef=class extends Tf{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new V(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return sn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new U(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new U(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new U(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return wt(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){wt(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},ep=class extends Eo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ct,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},tp=class extends Eo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function np(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function rp(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var ip=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},ap=class extends ip{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ot,endingEnd:ot}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case st:i=e,o=2*t-n;break;case z:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case st:a=e,s=2*n-t;break;case z:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},op=class extends ip{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},sp=class extends ip{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},cp=class extends ip{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=dp(n,t,g,y,r);i[p]=lp(x,o,_,b,m)}return i}};function lp(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function up(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function dp(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=lp(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=up(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var fp=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=np(t,this.TimeBufferType),this.values=np(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:np(e.times,Array),values:np(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),rp(e.settings)&&(n.settings={inTangents:np(e.settings.inTangents,Array),outTangents:np(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new sp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new op(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ap(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new cp(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case rt:t=this.InterpolantFactoryMethodDiscrete;break;case it:t=this.InterpolantFactoryMethodLinear;break;case R:t=this.InterpolantFactoryMethodSmooth;break;case at:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return B(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rt;case this.InterpolantFactoryMethodLinear:return it;case this.InterpolantFactoryMethodSmooth:return R;case this.InterpolantFactoryMethodBezier:return at}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;rp(this.settings)&&(pp(this.settings.inTangents,e),pp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;rp(this.settings)&&(mp(this.settings.inTangents,e),mp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ct(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(Ct(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){Ct(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){Ct(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&_t(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){Ct(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===R,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,rp(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function pp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function mp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}fp.prototype.ValueTypeName=``,fp.prototype.TimeBufferType=Float32Array,fp.prototype.ValueBufferType=Float32Array,fp.prototype.DefaultInterpolation=it;var hp=class extends fp{constructor(e,t,n){super(e,t,n)}};hp.prototype.ValueTypeName=`bool`,hp.prototype.ValueBufferType=Array,hp.prototype.DefaultInterpolation=rt,hp.prototype.InterpolantFactoryMethodLinear=void 0,hp.prototype.InterpolantFactoryMethodSmooth=void 0;var gp=class extends fp{constructor(e,t,n,r){super(e,t,n,r)}};gp.prototype.ValueTypeName=`color`;var _p=class extends fp{constructor(e,t,n,r){super(e,t,n,r)}};_p.prototype.ValueTypeName=`number`;var vp=class extends ip{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)hn.slerpFlat(i,0,a,c-o,a,c,s);return i}},yp=class extends fp{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new vp(this.times,this.values,this.getValueSize(),e)}};yp.prototype.ValueTypeName=`quaternion`,yp.prototype.InterpolantFactoryMethodSmooth=void 0;var bp=class extends fp{constructor(e,t,n){super(e,t,n)}};bp.prototype.ValueTypeName=`string`,bp.prototype.ValueBufferType=Array,bp.prototype.DefaultInterpolation=rt,bp.prototype.InterpolantFactoryMethodLinear=void 0,bp.prototype.InterpolantFactoryMethodSmooth=void 0;var xp=class extends fp{constructor(e,t,n,r){super(e,t,n,r)}};xp.prototype.ValueTypeName=`vector`;var Sp=class extends di{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new U(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Cp=class extends Sp{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(di.DEFAULT_UP),this.updateMatrix(),this.groundColor=new U(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},wp=new dr,Tp=new H,Ep=new H,em=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new V(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new dr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xc,this._frameExtents=new V(1,1),this._viewportCount=1,this._viewports=[new or(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Tp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Tp),Ep.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ep),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){wp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(wp,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(wp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},tm=new H,nm=new hn,rm=new H,im=class extends di{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new dr,this.projectionMatrix=new dr,this.projectionMatrixInverse=new dr,this.coordinateSystem=ht,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(tm,nm,rm),rm.x===1&&rm.y===1&&rm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tm,nm,rm.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(tm,nm,rm),rm.x===1&&rm.y===1&&rm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tm,nm,rm.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},am=new H,om=new V,sm=new V,cm=class extends im{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=an*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(rn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return an*2*Math.atan(Math.tan(rn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){am.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(am.x,am.y).multiplyScalar(-e/am.z),am.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(am.x,am.y).multiplyScalar(-e/am.z)}getViewSize(e,t){return this.getViewBounds(e,om,sm),t.subVectors(sm,om)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(rn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},lm=class extends im{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},um=class extends em{constructor(){super(new lm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},dm=class extends Sp{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(di.DEFAULT_UP),this.updateMatrix(),this.target=new di,this.shadow=new um}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},fm=class extends go{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},pm=-90,mm=1,hm=class extends di{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new cm(pm,mm,e,t);r.layers=this.layers,this.add(r);let i=new cm(pm,mm,e,t);i.layers=this.layers,this.add(i);let a=new cm(pm,mm,e,t);a.layers=this.layers,this.add(a);let o=new cm(pm,mm,e,t);o.layers=this.layers,this.add(o);let s=new cm(pm,mm,e,t);s.layers=this.layers,this.add(s);let c=new cm(pm,mm,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},gm=class extends cm{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},_m=RegExp(`[\\[\\]\\.:\\/]`,`g`),vm=`[^\\[\\]\\.:\\/]`,ym=`((?:WC+[\\/:])*)`.replace(`WC`,vm),bm=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,vm),xm=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,vm),Sm=RegExp(`^`+ym+`([^\\[\\]:\\/]+)?`+bm+xm+`$`),Cm=[`material`,`materials`,`bones`,`map`],wm=class{constructor(e,t,n){let r=n||Tm.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Tm=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(_m,``)}static parseTrackName(e){let t=Sm.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Cm.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){B(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){Ct(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){Ct(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){Ct(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){Ct(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){Ct(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){Ct(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){Ct(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){Ct(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){Ct(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){Ct(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tm.Composite=wm,Tm.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Tm.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Tm.prototype.GetterByBindingType=[Tm.prototype._getValue_direct,Tm.prototype._getValue_array,Tm.prototype._getValue_arrayElement,Tm.prototype._getValue_toArray],Tm.prototype.SetterByBindingTypeAndVersioning=[[Tm.prototype._setValue_direct,Tm.prototype._setValue_direct_setNeedsUpdate,Tm.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tm.prototype._setValue_array,Tm.prototype._setValue_array_setNeedsUpdate,Tm.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tm.prototype._setValue_arrayElement,Tm.prototype._setValue_arrayElement_setNeedsUpdate,Tm.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tm.prototype._setValue_fromArray,Tm.prototype._setValue_fromArray_setNeedsUpdate,Tm.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function Em(e,t,n,r){let i=eh(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case j:return e*t*4/i.components*i.byteLength;case M:case N:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case P:case ee:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case te:case re:return Math.max(e,16)*Math.max(t,8)/4;case F:case ne:return Math.max(e,8)*Math.max(t,8)/2;case ie:case ae:case se:case ce:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case oe:case le:case ue:case I:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case L:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case de:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case fe:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case pe:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case me:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ge:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case _e:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case xe:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Se:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ce:case we:case Te:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Ee:case et:return Math.ceil(e/4)*Math.ceil(t/4)*8;case tt:case nt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function eh(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?B(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function th(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function nh(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var rh={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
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
				#ifdef ENVMAP_TYPE_PMREM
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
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
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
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
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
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
}`},q={common:{diffuse:{value:new U(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new vn},alphaMap:{value:null},alphaMapTransform:{value:new vn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vn}},envmap:{envMap:{value:null},envMapRotation:{value:new vn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vn},normalScale:{value:new V(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new U(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new U(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vn},alphaTest:{value:0},uvTransform:{value:new vn}},sprite:{diffuse:{value:new U(0xffffff)},opacity:{value:1},center:{value:new V(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vn},alphaMap:{value:null},alphaMapTransform:{value:new vn},alphaTest:{value:0}}},ih={basic:{uniforms:gf([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.fog]),vertexShader:rh.meshbasic_vert,fragmentShader:rh.meshbasic_frag},lambert:{uniforms:gf([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new U(0)},envMapIntensity:{value:1}}]),vertexShader:rh.meshlambert_vert,fragmentShader:rh.meshlambert_frag},phong:{uniforms:gf([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new U(0)},specular:{value:new U(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rh.meshphong_vert,fragmentShader:rh.meshphong_frag},standard:{uniforms:gf([q.common,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.roughnessmap,q.metalnessmap,q.fog,q.lights,{emissive:{value:new U(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rh.meshphysical_vert,fragmentShader:rh.meshphysical_frag},toon:{uniforms:gf([q.common,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.gradientmap,q.fog,q.lights,{emissive:{value:new U(0)}}]),vertexShader:rh.meshtoon_vert,fragmentShader:rh.meshtoon_frag},matcap:{uniforms:gf([q.common,q.bumpmap,q.normalmap,q.displacementmap,q.fog,{matcap:{value:null}}]),vertexShader:rh.meshmatcap_vert,fragmentShader:rh.meshmatcap_frag},points:{uniforms:gf([q.points,q.fog]),vertexShader:rh.points_vert,fragmentShader:rh.points_frag},dashed:{uniforms:gf([q.common,q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rh.linedashed_vert,fragmentShader:rh.linedashed_frag},depth:{uniforms:gf([q.common,q.displacementmap]),vertexShader:rh.depth_vert,fragmentShader:rh.depth_frag},normal:{uniforms:gf([q.common,q.bumpmap,q.normalmap,q.displacementmap,{opacity:{value:1}}]),vertexShader:rh.meshnormal_vert,fragmentShader:rh.meshnormal_frag},sprite:{uniforms:gf([q.sprite,q.fog]),vertexShader:rh.sprite_vert,fragmentShader:rh.sprite_frag},background:{uniforms:{uvTransform:{value:new vn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rh.background_vert,fragmentShader:rh.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new vn}},vertexShader:rh.backgroundCube_vert,fragmentShader:rh.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rh.cube_vert,fragmentShader:rh.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rh.equirect_vert,fragmentShader:rh.equirect_frag},distance:{uniforms:gf([q.common,q.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rh.distance_vert,fragmentShader:rh.distance_frag},shadow:{uniforms:gf([q.lights,q.fog,{color:{value:new U(0)},opacity:{value:1}}]),vertexShader:rh.shadow_vert,fragmentShader:rh.shadow_frag}};ih.physical={uniforms:gf([ih.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vn},clearcoatNormalScale:{value:new V(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new vn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vn},sheen:{value:0},sheenColor:{value:new U(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vn},transmissionSamplerSize:{value:new V},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vn},attenuationDistance:{value:0},attenuationColor:{value:new U(0)},specularColor:{value:new U(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vn},anisotropyVector:{value:new V},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vn}}]),vertexShader:rh.meshphysical_vert,fragmentShader:rh.meshphysical_frag};var ah={r:0,b:0,g:0},oh=new dr,sh=new vn;sh.set(-1,0,0,0,1,0,0,0,1);function ch(e,t,n,r,i,a){let o=new U(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(ah,yf(e)),n.buffers.color.setClear(ah.r,ah.g,ah.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new W(new G(1,1,1),new Cf({name:`BackgroundCubeMaterial`,uniforms:hf(ih.backgroundCube.uniforms),vertexShader:ih.backgroundCube.vertexShader,fragmentShader:ih.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(oh.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(sh),l.material.toneMapped=Sn.getTransfer(i.colorSpace)!==ft,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new W(new df(2,2),new Cf({name:`BackgroundMaterial`,uniforms:hf(ih.background.uniforms),vertexShader:ih.background.vertexShader,fragmentShader:ih.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Sn.getTransfer(i.colorSpace)!==ft,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function lh(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function uh(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function dh(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(B(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&B(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&B(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function fh(e){let t=this,n=null,r=0,i=!1,a=!1,o=new wo,s=new vn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var ph=class extends cr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new _l(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new G(5,5,5),i=new Cf({name:`CubemapFromEquirect`,uniforms:hf(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new W(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new hm(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},mh=256,hh=3,gh=20,_h=256,vh=16,yh=3,bh=new H,xh=new U,Sh=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new hm(1,10,null),this._boxMesh=new W(new G(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=bh}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(xh));let h=new hm(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ng(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(mh,un(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?mh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ch(e,!1,!1),n=Math.log2(e)-hh;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ch(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=ng()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=tg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Th(),this._integrationMaterial=Eh());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/vh);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-yh)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(_h*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=eg());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Ch(e,t,n){return new ph(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:ut,depthBuffer:n})}function wh(e,t,n){return new Cf({name:e,uniforms:t,vertexShader:rh.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Th(){return wh(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_h}u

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
	`)}function Eh(){return wh(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:vh}},`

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
	`)}function eg(){return wh(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${gh}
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
	`)}function tg(){return wh(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function ng(){return wh(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function rg(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new ph(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new Sh(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new Sh(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function ig(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&wt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function ag(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?no:to)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function og(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function sg(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:Ct(`WebGLInfo: Unknown draw mode:`,r)}}}}function cg(e,t,n){let r=new WeakMap,i=new or;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new lr(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new V(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function lg(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var ug={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function dg(e,t,n,r,i,a){let o=new cr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new go;u.setAttribute(`position`,new ro([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new ro([0,2,0,0,2,0],2));let d=new wf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new W(u,d),p=new lm(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new cr(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new cr(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new yl(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,_=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Sn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=ug[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var fg=new ar,pg=new yl(1,1),mg=new bl(1),hg=new lr,gg=new ur,_g=new _l,vg=[],yg=[],bg=new Float32Array(16),xg=new Float32Array(9),Sg=new Float32Array(4);function Cg(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=vg[i];if(a===void 0&&(a=new Float32Array(i),vg[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function wg(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Tg(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Eg(e,t){let n=yg[t];n===void 0&&(n=new Int32Array(t),yg[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function e_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function t_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(wg(n,t))return;e.uniform2fv(this.addr,t),Tg(n,t)}}function n_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(wg(n,t))return;e.uniform3fv(this.addr,t),Tg(n,t)}}function r_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(wg(n,t))return;e.uniform4fv(this.addr,t),Tg(n,t)}}function i_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(wg(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Tg(n,t)}else{if(wg(n,r))return;Sg.set(r),e.uniformMatrix2fv(this.addr,!1,Sg),Tg(n,r)}}function a_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(wg(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Tg(n,t)}else{if(wg(n,r))return;xg.set(r),e.uniformMatrix3fv(this.addr,!1,xg),Tg(n,r)}}function o_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(wg(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Tg(n,t)}else{if(wg(n,r))return;bg.set(r),e.uniformMatrix4fv(this.addr,!1,bg),Tg(n,r)}}function s_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function c_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(wg(n,t))return;e.uniform2iv(this.addr,t),Tg(n,t)}}function l_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(wg(n,t))return;e.uniform3iv(this.addr,t),Tg(n,t)}}function u_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(wg(n,t))return;e.uniform4iv(this.addr,t),Tg(n,t)}}function d_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function f_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(wg(n,t))return;e.uniform2uiv(this.addr,t),Tg(n,t)}}function p_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(wg(n,t))return;e.uniform3uiv(this.addr,t),Tg(n,t)}}function m_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(wg(n,t))return;e.uniform4uiv(this.addr,t),Tg(n,t)}}function h_(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function g_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?h_(pg):fg,n.setTexture2D(t||a,i)}function __(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||gg,i)}function v_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?h_(mg):_g,n.setTextureCube(t||a,i)}function y_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||hg,i)}function b_(e){switch(e){case 5126:return e_;case 35664:return t_;case 35665:return n_;case 35666:return r_;case 35674:return i_;case 35675:return a_;case 35676:return o_;case 5124:case 35670:return s_;case 35667:case 35671:return c_;case 35668:case 35672:return l_;case 35669:case 35673:return u_;case 5125:return d_;case 36294:return f_;case 36295:return p_;case 36296:return m_;case 35678:case 36198:case 36298:case 36306:case 35682:return g_;case 35679:case 36299:case 36307:return __;case 35680:case 36300:case 36308:case 36293:return v_;case 36289:case 36303:case 36311:case 36292:return y_}}function x_(e,t){e.uniform1fv(this.addr,t)}function S_(e,t){let n=Cg(t,this.size,2);e.uniform2fv(this.addr,n)}function C_(e,t){let n=Cg(t,this.size,3);e.uniform3fv(this.addr,n)}function w_(e,t){let n=Cg(t,this.size,4);e.uniform4fv(this.addr,n)}function T_(e,t){let n=Cg(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function E_(e,t){let n=Cg(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function e1(e,t){let n=Cg(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function t1(e,t){e.uniform1iv(this.addr,t)}function n1(e,t){e.uniform2iv(this.addr,t)}function r1(e,t){e.uniform3iv(this.addr,t)}function i1(e,t){e.uniform4iv(this.addr,t)}function a1(e,t){e.uniform1uiv(this.addr,t)}function o1(e,t){e.uniform2uiv(this.addr,t)}function s1(e,t){e.uniform3uiv(this.addr,t)}function c1(e,t){e.uniform4uiv(this.addr,t)}function l1(e,t,n){let r=this.cache,i=t.length,a=Eg(n,i),o;wg(r,a)||(e.uniform1iv(this.addr,a),Tg(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?h_(pg):fg;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function u1(e,t,n){let r=this.cache,i=t.length,a=Eg(n,i);wg(r,a)||(e.uniform1iv(this.addr,a),Tg(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||gg,a[e])}function d1(e,t,n){let r=this.cache,i=t.length,a=Eg(n,i),o;wg(r,a)||(e.uniform1iv(this.addr,a),Tg(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?h_(mg):_g;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function f1(e,t,n){let r=this.cache,i=t.length,a=Eg(n,i);wg(r,a)||(e.uniform1iv(this.addr,a),Tg(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||hg,a[e])}function p1(e){switch(e){case 5126:return x_;case 35664:return S_;case 35665:return C_;case 35666:return w_;case 35674:return T_;case 35675:return E_;case 35676:return e1;case 5124:case 35670:return t1;case 35667:case 35671:return n1;case 35668:case 35672:return r1;case 35669:case 35673:return i1;case 5125:return a1;case 36294:return o1;case 36295:return s1;case 36296:return c1;case 35678:case 36198:case 36298:case 36306:case 35682:return l1;case 35679:case 36299:case 36307:return u1;case 35680:case 36300:case 36308:case 36293:return d1;case 36289:case 36303:case 36311:case 36292:return f1}}var m1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=b_(t.type)}},h1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=p1(t.type)}},g1=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},_1=/(\w+)(\])?(\[|\.)?/g;function v1(e,t){e.seq.push(t),e.map[t.id]=t}function y1(e,t,n){let r=e.name,i=r.length;for(_1.lastIndex=0;;){let a=_1.exec(r),o=_1.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){v1(n,l===void 0?new m1(s,e,t):new h1(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new g1(s),v1(n,e)),n=e}}}var b1=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);y1(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function x1(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var S1=37297,C1=0;function w1(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var T1=new vn;function E1(e){Sn._getMatrix(T1,Sn.workingColorSpace,e);let t=`mat3( ${T1.elements.map(e=>e.toFixed(4))} )`;switch(Sn.getTransfer(e)){case dt:return[t,`LinearTransferOETF`];case ft:return[t,`sRGBTransferOETF`];default:return B(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function e0(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+w1(e.getShaderSource(t),r)}return i}var t0={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},n0=new H;function r0(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function i0(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function a0(e){return e!==``}function o0(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function s0(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var c0=/^[ \t]*#include +<([\w\d./]+)>/gm;function l0(e){return e.replace(c0,u0)}function u0(e,t){let n=rh[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return l0(n)}var d0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function f0(e){return e.replace(d0,p0)}function p0(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function m0(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var h0={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},g0={302:`ENVMAP_MODE_REFRACTION`},_0={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function v0(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return h0[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:g0[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:_0[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(a0).join(`
`),p=r0(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(a0).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(a0).join(`
`)).length>0&&(g+=`
`)):(h=[m0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(a0).join(`
`),g=[m0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:rh.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=t0[t];return n===void 0?(B(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,rh.colorspace_pars_fragment,function(e,t){let n=E1(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(Sn.getLuminanceCoefficients(n0),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${n0.x.toFixed(4)}, ${n0.y.toFixed(4)}, ${n0.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(a0).join(`
`)),o=l0(o),o=o0(o,n),o=s0(o,n),s=l0(s),s=o0(s,n),s=s0(s,n),o=f0(o),s=f0(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=x1(i,i.VERTEX_SHADER,v),x=x1(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=e0(i,b,`vertex`),n=e0(i,x,`fragment`);Ct(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):B(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new b1(i,m),w=i0(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,S1)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=C1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var y0=0,b0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new x0(e),t.set(e,n)),n}},x0=class{constructor(e){this.id=y0++,this.code=e,this.usedTimes=0}};function S0(e,t,n,r,i,a){let o=new Sr,s=new b0,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&B(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=ih[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,ee=!!i.map,F=!!i.matcap,te=!!x,ne=te&&x.isPMREMTexture===!0,re=!!i.aoMap,ie=!!i.lightMap,ae=!!i.bumpMap&&i.wireframe===!1,oe=!!i.normalMap,se=!!i.displacementMap,ce=!!i.emissiveMap,le=!!i.metalnessMap,ue=!!i.roughnessMap,I=i.anisotropy>0,L=i.clearcoat>0,de=i.diffuseRoughness>0,fe=i.dispersion>0,pe=i.retroreflectivity>0,me=i.iridescence>0,he=i.sheen>0,ge=i.transmission>0,_e=I&&!!i.anisotropyMap,ve=L&&!!i.clearcoatMap,ye=L&&!!i.clearcoatNormalMap,be=L&&!!i.clearcoatRoughnessMap,xe=de&&!!i.diffuseRoughnessMap,Se=me&&!!i.iridescenceMap,Ce=me&&!!i.iridescenceThicknessMap,we=he&&!!i.sheenColorMap,Te=he&&!!i.sheenRoughnessMap,Ee=!!i.specularMap,et=!!i.specularColorMap,tt=!!i.specularIntensityMap,nt=ge&&!!i.transmissionMap,rt=ge&&!!i.thicknessMap,it=!!i.gradientMap,R=!!i.alphaMap,at=i.alphaTest>0,ot=!!i.alphaHash,st=!!i.extensions,z=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(z=e.toneMapping);let ct=ne?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,lt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Sn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ee,matcap:F,envMap:te,envMapMode:te&&x.mapping,envMapPMREM:ne,envMapMaxLod:ne?ct.length-1:null,envMapSize:ne?ct[0].width:null,aoMap:re,lightMap:ie,bumpMap:ae,normalMap:oe,displacementMap:se,emissiveMap:ce,normalMapObjectSpace:oe&&i.normalMapType===1,normalMapTangentSpace:oe&&i.normalMapType===0,packedNormalMap:oe&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:le,roughnessMap:ue,anisotropy:I,anisotropyMap:_e,clearcoat:L,clearcoatMap:ve,clearcoatNormalMap:ye,clearcoatRoughnessMap:be,diffuseRoughness:de,diffuseRoughnessMap:xe,dispersion:fe,retroreflection:pe,iridescence:me,iridescenceMap:Se,iridescenceThicknessMap:Ce,sheen:he,sheenColorMap:we,sheenRoughnessMap:Te,specularMap:Ee,specularColorMap:et,specularIntensityMap:tt,transmission:ge,transmissionMap:nt,thicknessMap:rt,gradientMap:it,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:R,alphaTest:at,alphaHash:ot,combine:i.combine,mapUv:ee&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:ie&&p(i.lightMap.channel),bumpMapUv:ae&&p(i.bumpMap.channel),normalMapUv:oe&&p(i.normalMap.channel),displacementMapUv:se&&p(i.displacementMap.channel),emissiveMapUv:ce&&p(i.emissiveMap.channel),metalnessMapUv:le&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:_e&&p(i.anisotropyMap.channel),clearcoatMapUv:ve&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ye&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Se&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:we&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Te&&p(i.sheenRoughnessMap.channel),specularMapUv:Ee&&p(i.specularMap.channel),specularColorMapUv:et&&p(i.specularColorMap.channel),specularIntensityMapUv:tt&&p(i.specularIntensityMap.channel),transmissionMapUv:nt&&p(i.transmissionMap.channel),thicknessMapUv:rt&&p(i.thicknessMap.channel),alphaMapUv:R&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(oe||I),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ee||R),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&oe===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:z,decodeVideoTexture:ee&&i.map.isVideoTexture===!0&&Sn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&Sn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:st&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(st&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return lt.vertexUv1s=c.has(1),lt.vertexUv2s=c.has(2),lt.vertexUv3s=c.has(3),c.clear(),lt},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(m(n,t),h(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=ih[t];n=bf.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new v0(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function C0(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function w0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function T0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function E0(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||w0),r.length>1&&r.sort(t||T0),i.length>1&&i.sort(t||T0)}}}function ev(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new E0,e.set(t,[i])):n>=r.length?(i=new E0,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function tv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new H,color:new U};break;case`SpotLight`:n={position:new H,direction:new H,color:new U,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new H,color:new U,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new H,skyColor:new U,groundColor:new U};break;case`RectAreaLight`:n={color:new U,position:new H,halfWidth:new H,halfHeight:new H}}return e[t.id]=n,n}}}function nv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var rv=0;function iv(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function av(e){let t=new tv,n=nv(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new H);let i=new H,a=new dr,o=new dr;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(iv);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=q.LTC_FLOAT_1,r.rectAreaLTC2=q.LTC_FLOAT_2):(r.rectAreaLTC1=q.LTC_HALF_1,r.rectAreaLTC2=q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=rv++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function ov(e){let t=new av(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function sv(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new ov(e),t.set(n,[a])):r>=i.length?(a=new ov(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var cv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lv=`uniform sampler2D shadow_pass;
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
}`,uv=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],dv=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],fv=new dr,pv=new H,mv=new H;function hv(e,t,n){let i=new xc,a=new V,s=new V,c=new or,l=new ep,u=new tp,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},_=new Cf({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new V},radius:{value:4}},vertexShader:cv,fragmentShader:lv}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new go;y.setAttribute(`position`,new eo(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new W(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(B(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){B(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),s.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/y.x),a.x=s.x*y.x,p.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/y.y),a.y=s.y*y.y,p.mapSize.y=s.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){B(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new cr(a.x,a.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new yl(a.x,a.y,h),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=T,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r}else d.isPointLight?(p.map=new ph(a.x),p.map.depthTexture=new bl(a.x,m)):(p.map=new cr(a.x,a.y),p.map.depthTexture=new yl(a.x,a.y,m)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=T,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let r=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),pv.setFromMatrixPosition(d.matrixWorld),e.position.copy(pv),mv.copy(e.position),mv.add(uv[t]),e.up.copy(dv[t]),e.lookAt(mv),e.updateMatrixWorld(),n.makeTranslation(-pv.x,-pv.y,-pv.z),fv.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(fv,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(c)}i=p.getFrustum(t),E(n,l,r,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new cr(a.x,a.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)E(l[e],r,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function gv(e,t){let n=new function(){let t=!1,n=new or,r=null,i=new or(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ae(e.DEPTH_TEST):oe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Et[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ae(e.STENCIL_TEST):oe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new U(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},ee=e.getParameter(e.SCISSOR_BOX),F=e.getParameter(e.VIEWPORT),te=new or().fromArray(ee),ne=new or().fromArray(F);function re(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ie={};ie[e.TEXTURE_2D]=re(e.TEXTURE_2D,e.TEXTURE_2D,1),ie[e.TEXTURE_CUBE_MAP]=re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[e.TEXTURE_2D_ARRAY]=re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ie[e.TEXTURE_3D]=re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ae(e.DEPTH_TEST),r.setFunc(3),ue(!1),I(1),ae(e.CULL_FACE),le(0);function ae(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function oe(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let se={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};se[103]=e.MIN,se[104]=e.MAX;let ce={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function le(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(oe(e.BLEND),p=!1);else if(p===!1&&(ae(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Ct(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:Ct(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:Ct(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:Ct(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(se[n],se[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ce[r],ce[i],ce[o],ce[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ue(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function I(t){t===0?oe(e.CULL_FACE):(ae(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function L(t,n,i){t?(ae(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):oe(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ae,disable:oe,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:le,setMaterial:function(t,a){t.side===2?oe(e.CULL_FACE):ae(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ue(o),t.blending===1&&t.transparent===!1?le(0):le(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),L(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ae(e.SAMPLE_ALPHA_TO_COVERAGE):oe(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ue,setCullFace:I,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:L,setScissorTest:function(t){t?ae(e.SCISSOR_TEST):oe(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ie[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){Ct(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){Ct(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){Ct(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){Ct(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){Ct(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){Ct(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){Ct(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){Ct(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){Ct(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){Ct(`WebGLState:`,e)}},scissor:function(t){te.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),te.copy(t))},viewport:function(t){ne.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ne.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new U(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,te.set(0,0,e.canvas.width,e.canvas.height),ne.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function _v(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new V,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function D(e,t){return T?new OffscreenCanvas(e,t):vt(`canvas`)}function O(e,t,n){let r=1,i=et(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=D(n,a));let o=t?D(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),B(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&B(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.generateMipmaps}function A(e){l.generateMipmap(e)}function j(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function M(e,t,n,r,i,a=!1){if(e!==null){if(l[e]!==void 0)return l[e];B(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&((o=u.get(`EXT_texture_norm16`))||B(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let s=t;if(t===l.RED&&(n===l.FLOAT&&(s=l.R32F),n===l.HALF_FLOAT&&(s=l.R16F),n===l.UNSIGNED_BYTE&&(s=l.R8),n===l.UNSIGNED_SHORT&&o&&(s=o.R16_EXT),n===l.SHORT&&o&&(s=o.R16_SNORM_EXT)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.R8UI),n===l.UNSIGNED_SHORT&&(s=l.R16UI),n===l.UNSIGNED_INT&&(s=l.R32UI),n===l.BYTE&&(s=l.R8I),n===l.SHORT&&(s=l.R16I),n===l.INT&&(s=l.R32I)),t===l.RG&&(n===l.FLOAT&&(s=l.RG32F),n===l.HALF_FLOAT&&(s=l.RG16F),n===l.UNSIGNED_BYTE&&(s=l.RG8),n===l.UNSIGNED_SHORT&&o&&(s=o.RG16_EXT),n===l.SHORT&&o&&(s=o.RG16_SNORM_EXT)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RG8UI),n===l.UNSIGNED_SHORT&&(s=l.RG16UI),n===l.UNSIGNED_INT&&(s=l.RG32UI),n===l.BYTE&&(s=l.RG8I),n===l.SHORT&&(s=l.RG16I),n===l.INT&&(s=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGB8UI),n===l.UNSIGNED_SHORT&&(s=l.RGB16UI),n===l.UNSIGNED_INT&&(s=l.RGB32UI),n===l.BYTE&&(s=l.RGB8I),n===l.SHORT&&(s=l.RGB16I),n===l.INT&&(s=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(s=l.RGBA16UI),n===l.UNSIGNED_INT&&(s=l.RGBA32UI),n===l.BYTE&&(s=l.RGBA8I),n===l.SHORT&&(s=l.RGBA16I),n===l.INT&&(s=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_SHORT&&o&&(s=o.RGB16_EXT),n===l.SHORT&&o&&(s=o.RGB16_SNORM_EXT),n===l.UNSIGNED_INT_5_9_9_9_REV&&(s=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(s=l.R11F_G11F_B10F)),t===l.RGBA){let e=a?dt:Sn.getTransfer(i);n===l.FLOAT&&(s=l.RGBA32F),n===l.HALF_FLOAT&&(s=l.RGBA16F),n===l.UNSIGNED_BYTE&&(s=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT&&o&&(s=o.RGBA16_EXT),n===l.SHORT&&o&&(s=o.RGBA16_SNORM_EXT),n===l.UNSIGNED_SHORT_4_4_4_4&&(s=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(s=l.RGB5_A1)}return(s===l.R16F||s===l.R32F||s===l.RG16F||s===l.RG32F||s===l.RGBA16F||s===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),s}function N(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,B(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function P(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ee(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function F(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function te(e){re(e.target)}function ne(e){ie(e.target)}function re(e){e.removeEventListener(`dispose`,te),F(e),ae(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function ie(e){e.removeEventListener(`dispose`,ne),F(e),se(e)}function ae(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&oe(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function oe(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=S.get(n);delete r[t.__cacheKey],h.memory.textures--}function se(e){let t=f.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let n=e.depthTexture;if(n&&n.renderTarget===e&&re(n),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,t=r.length;e<t;e++){let t=f.get(r[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(r[e])}f.remove(e)}let ce=0;function le(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ue(e,t){let n=f.get(e);if(e.isVideoTexture&&function(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)B(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)B(`WebGLRenderer: Texture marked for update but image is incomplete`);else{_e(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function I(e,t){let n=f.get(e);e.version>0&&n.__version!==e.version?ve(n,e,t):d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let L={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},de={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},fe={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function pe(e,t){if(t.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(t.magFilter===1006||t.magFilter===1007||t.magFilter===1005||t.magFilter===1008||t.minFilter===1006||t.minFilter===1007||t.minFilter===1005||t.minFilter===1008)&&B(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),l.texParameteri(e,l.TEXTURE_WRAP_S,L[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,L[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,L[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,de[t.magFilter]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,de[t.minFilter]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,fe[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function me(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,te),ee(t));let r=t.source,i=S.get(r);i===void 0&&(i={},S.set(r,i));let a=le(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&oe(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function he(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ge(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=he(r.start,t.width,4),c=he(n.start,t.width,4);r.start<=o+1&&s===c&&he(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=d.getParameter(l.UNPACK_ROW_LENGTH),s=d.getParameter(l.UNPACK_SKIP_PIXELS),c=d.getParameter(l.UNPACK_SKIP_ROWS);d.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;d.pixelStorei(l.UNPACK_SKIP_PIXELS,c),d.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),d.pixelStorei(l.UNPACK_ROW_LENGTH,o),d.pixelStorei(l.UNPACK_SKIP_PIXELS,s),d.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function _e(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=me(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){if(d.activeTexture(l.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=Sn.getPrimaries(Sn.workingColorSpace),n=t.colorSpace===``?null:Sn.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment);let e=O(t.image,!1,p.maxTextureSize);e=Ee(t,e);let s=m.convert(t.format,t.colorSpace),c=m.convert(t.type),u=M(t.internalFormat,s,c,t.normalized,t.colorSpace,t.isVideoTexture);pe(r,t);let f,h=t.mipmaps,g=t.isVideoTexture!==!0,_=o.__version===void 0||i===!0,v=a.dataReady,y=P(t,e);if(t.isDepthTexture)u=N(t.format===E,t.type),_&&(g?d.texStorage2D(l.TEXTURE_2D,1,u,e.width,e.height):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,null));else if(t.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data);t.generateMipmaps=!1}else g?(_&&d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height),v&&ge(t,e,s,c)):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,e.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){g&&_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,e.depth);for(let n=0,r=h.length;n<r;n++)if(f=h[n],t.format!==1023){if(s!==null){if(g){if(v){if(t.layerUpdates.size>0){let e=Em(f.width,f.height,t.format,t.type);for(let r of t.layerUpdates){let t=f.data.subarray(r*e/f.data.BYTES_PER_ELEMENT,(r+1)*e/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,r,f.width,f.height,1,s,t)}}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,f.data)}}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,f.data,0,0)}else B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,c,f.data):d.texImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,s,c,f.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,n=h.length;e<n;e++)f=h[e],t.format===1023?g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data):s===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,f.data):d.compressedTexImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,f.data)}}else if(t.isDataArrayTexture){if(g){if(_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,e.width,e.height,e.depth),v){if(t.layerUpdates.size>0){let n=Em(e.width,e.height,t.format,t.type);for(let r of t.layerUpdates){let t=e.data.subarray(r*n/e.data.BYTES_PER_ELEMENT,(r+1)*n/e.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,r,e.width,e.height,1,s,c,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)}}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,u,e.width,e.height,e.depth,0,s,c,e.data)}else if(t.isData3DTexture)g?(_&&d.texStorage3D(l.TEXTURE_3D,y,u,e.width,e.height,e.depth),v&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)):d.texImage3D(l.TEXTURE_3D,0,u,e.width,e.height,e.depth,0,s,c,e.data);else if(t.isFramebufferTexture){if(_){if(g)d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height);else{let t=e.width,n=e.height;for(let e=0;e<y;e++)d.texImage2D(l.TEXTURE_2D,e,u,t,n,0,s,c,null),t>>=1,n>>=1}}}else if(t.isHTMLTexture){if(`texElementImage2D`in l){let n=l.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),e.parentNode!==n){n.appendChild(e),b.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(l.texElementImage2D.length===3)l.texElementImage2D(l.TEXTURE_2D,l.RGBA8,e);else{let t=l.RGBA,n=l.RGBA,r=l.UNSIGNED_BYTE;l.texElementImage2D(l.TEXTURE_2D,0,t,n,r,e)}l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let e=et(h[0]);d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height)}for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,s,c,f):d.texImage2D(l.TEXTURE_2D,e,u,s,c,f);t.generateMipmaps=!1}else if(g){if(_){let t=et(e);d.texStorage2D(l.TEXTURE_2D,y,u,t.width,t.height)}v&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,s,c,e)}else d.texImage2D(l.TEXTURE_2D,0,u,s,c,e);k(t)&&t.mipmapsAutoUpdate===!0&&A(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function ve(e,t,n){if(t.image.length!==6)return;let r=me(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=Sn.getPrimaries(Sn.workingColorSpace),o=t.colorSpace===``?null:Sn.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=O(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=Ee(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=M(t.internalFormat,g,_,t.normalized,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=P(t,h),C;if(pe(l.TEXTURE_CUBE_MAP,t),t.isDepthTexture){if(v=N(t.format===E,t.type),b){if(y)d.texStorage2D(l.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let e=0;e<6;e++)d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,h.width,h.height,0,g,_,null)}}else if(c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=et(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}k(t)&&t.mipmapsAutoUpdate===!0&&A(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function ye(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=M(n.internalFormat,o,s,n.normalized,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),Te(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,we(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function be(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=N(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;Te(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,we(t),a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,we(t),a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=M(i.internalFormat,a,o,i.normalized,i.colorSpace);Te(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,we(t),s,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,we(t),s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function xe(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=f.get(t.depthTexture);i.__renderTarget=t;let a=r?t.depthTexture.image[0]:t.depthTexture.image;i.__webglTexture&&a.width===t.width&&a.height===t.height||(a.width=t.width,a.height=t.height,t.depthTexture.needsUpdate=!0),r?I(t.depthTexture,0):ue(t.depthTexture,0);let o=i.__webglTexture,s=we(t),c=r?l.TEXTURE_CUBE_MAP_POSITIVE_X+n:l.TEXTURE_2D,u=t.depthTexture.format===1027?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)Te(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else if(t.depthTexture.format===1027)Te(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Se(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)xe(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?xe(t.__webglFramebuffer[0],e,0):xe(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),be(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else if(e.texture.mipmaps.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),be(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}d.bindFramebuffer(l.FRAMEBUFFER,null)}let Ce=[];function we(e){return Math.min(p.maxSamples,e.samples)}function Te(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function Ee(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Sn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&B(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):Ct(`WebGLTextures: Unsupported texture color space:`,n)),t}function et(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=ce;return e>=p.maxTextures&&B(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),ce+=1,e},this.resetTextureUnits=function(){ce=0},this.getTextureUnits=function(){return ce},this.setTextureUnits=function(e){ce=e},this.setTexture2D=ue,this.setTexture2DArray=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?_e(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t))},this.setTexture3D=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?_e(n,e,t):d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)},this.setTextureCube=I,this.rebindTextures=function(e,t,n){let r=f.get(e);t!==void 0&&ye(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&Se(e)},this.setupRenderTarget=function(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,ne),ee(e);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&Te(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=M(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),c=we(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),be(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),pe(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)ye(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else ye(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);k(t)?A(l.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&l.texParameteri(l.TEXTURE_CUBE_MAP,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),pe(o,r),ye(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),k(r)&&A(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),pe(i,t),t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)ye(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else ye(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);k(t)?A(i):t.mipmaps.length>0&&l.texParameteri(i,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}e.depthBuffer&&Se(e)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=j(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(e.samples>0){if(Te(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(Ce.length=0,Ce.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&Ce.push(a),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,Ce))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}},this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=Te,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ie(t):re(t))}C.clear(),b.clear()}}function vv(e,t){return{convert:function(n,r=``){let i,a=Sn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var yv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bv=`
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

}`,xv=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new xl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Cf({vertexShader:yv,fragmentShader:bv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new W(new df(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sv=class extends en{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new xv,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new V,k=null,A=null,j=new cm;j.viewport=new or;let M=new cm;M.viewport=new or;let N=[j,M],P=new gm,ee=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new mi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new mi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new mi,C[e]=t),t.getHandSpace()};function te(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ne(){r.removeEventListener(`select`,te),r.removeEventListener(`selectstart`,te),r.removeEventListener(`selectend`,te),r.removeEventListener(`squeeze`,te),r.removeEventListener(`squeezestart`,te),r.removeEventListener(`squeezeend`,te),r.removeEventListener(`end`,ne),r.removeEventListener(`inputsourceschange`,re);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}ee=null,F=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,te),r.addEventListener(`selectstart`,te),r.addEventListener(`selectend`,te),r.addEventListener(`squeeze`,te),r.addEventListener(`squeezestart`,te),r.addEventListener(`squeezeend`,te),r.addEventListener(`end`,ne),r.addEventListener(`inputsourceschange`,re),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new cr(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new yl(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new cr(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),se.setContext(r),se.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function re(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ie(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),P.near=M.near=j.near=t,P.far=M.far=j.far=n,(ee!==P.near||F!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),ee=P.near,F=P.far),P.layers.mask=e.layers.mask|6,j.layers.mask=P.layers.mask&-5,M.layers.mask=P.layers.mask&-3;let i=e.parent,a=P.cameras;ie(P,i);for(let e=0;e<a.length;e++)ie(a[e],i);P.projectionMatrix.copy(j.projectionMatrix),P.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),ae(e,P,i)};function ae(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=an*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(P)},this.getCameraTexture=function(e){return v[e]};let oe=null,se=new th;se.setAnimationLoop(function(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==P.cameras.length&&(P.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=N[n];o===void 0&&(o=new cm,o.layers.enable(n),o.viewport=new or,N[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(P.matrix.copy(o.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),i===!0&&P.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new xl,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}oe&&oe(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}),this.setAnimationLoop=function(e){oe=e},this.dispose=function(){}}},Cv=new dr,wv=new vn;wv.set(-1,0,0,0,1,0,0,0,1);function Tv(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Cv.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(wv),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,yf(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function Ev(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?B(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):B(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var ey=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ty=null;function ny(){return ty===null&&(ty=new cc(ey,16,16,k,g),ty.name=`DFG_LUT`,ty.minFilter=o,ty.magFilter=o,ty.wrapS=t,ty.wrapT=t,ty.generateMipmaps=!1,ty.needsUpdate=!0),ty}var ry=class{constructor(e={}){let{canvas:t=yt(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:b=l}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=b,C=new Set([j,A,O]),w=new Set([l,m,f,y,_,v]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},k=null,M=null,N=[],P=[],ee=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,te=!1,ne=null,re=null,ie=null,ae=null;this._outputColorSpace=lt;let oe=0,se=0,ce=null,le=-1,ue=null,I=new or,L=new or,de=null,fe=new U(0),pe=0,me=t.width,he=t.height,ge=1,_e=null,ve=null,ye=new or(0,0,me,he),be=new or(0,0,me,he),xe=!1,Se=new xc,Ce=new Cc,we=!1,Te=!1,Ee=new dr,et=new H,tt=new or,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rt=!1;function it(){return ce===null?ge:1}let R=n;function at(e,n){return t.getContext(e,n)}let ot,st,z,ct,ut,dt,ft,pt,mt,gt,_t,vt,bt,St,wt,Et,en,tn,nn,rn,an,on,sn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,un,!1),t.addEventListener(`webglcontextrestored`,dn,!1),t.addEventListener(`webglcontextcreationerror`,fn,!1),R===null){let t=`webgl2`;if((R=at(t,e))===null)throw at(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}cn()}catch(e){throw t.removeEventListener(`webglcontextlost`,un,!1),t.removeEventListener(`webglcontextrestored`,dn,!1),t.removeEventListener(`webglcontextcreationerror`,fn,!1),Ct(`WebGLRenderer: `+e.message),e}function cn(){ot=new ig(R),ot.init(),an=new vv(R,ot),st=new dh(R,ot,e,an),z=new gv(R,ot),st.reversedDepthBuffer&&h&&z.buffers.depth.setReversed(!0),re=R.createFramebuffer(),ie=R.createFramebuffer(),ae=R.createFramebuffer(),ct=new sg(R),ut=new C0,dt=new _v(R,ot,z,ut,st,an,ct),ft=new rg(F),pt=new nh(R),on=new lh(R,pt),mt=new ag(R,pt,ct,on),gt=new lg(R,mt,pt,on,ct),tn=new cg(R,st,dt),wt=new fh(ut),_t=new S0(F,ft,ot,st,on,wt),vt=new Tv(F,ut),bt=new ev,St=new sv(ot),en=new ch(F,ft,z,gt,x,s),Et=new hv(F,gt,st),sn=new Ev(R,ct,st,z),nn=new uh(R,ot,ct),rn=new og(R,ot,ct),ct.programs=_t.programs,F.capabilities=st,F.extensions=ot,F.properties=ut,F.renderLists=bt,F.shadowMap=Et,F.state=z,F.info=ct}S!==1009&&(ee=new dg(S,t.width,t.height,o,r,i));let ln=new Sv(F,R);this.xr=ln,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=ot.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ot.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(e){e!==void 0&&(ge=e,this.setSize(me,he,!1))},this.getSize=function(e){return e.set(me,he)},this.setSize=function(e,n,r=!0){ln.isPresenting?B(`WebGLRenderer: Can't change size while VR device is presenting.`):(me=e,he=n,t.width=Math.floor(e*ge),t.height=Math.floor(n*ge),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ee!==null&&ee.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(me*ge,he*ge).floor()},this.setDrawingBufferSize=function(e,n,r){me=e,he=n,ge=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)Ct(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){B(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ee.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(I)},this.getViewport=function(e){return e.copy(ye)},this.setViewport=function(e,t,n,r){e.isVector4?ye.set(e.x,e.y,e.z,e.w):ye.set(e,t,n,r),z.viewport(I.copy(ye).multiplyScalar(it()).round())},this.getScissor=function(e){return e.copy(be)},this.setScissor=function(e,t,n,r){e.isVector4?be.set(e.x,e.y,e.z,e.w):be.set(e,t,n,r),z.scissor(L.copy(be).multiplyScalar(it()).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(e){z.setScissorTest(xe=e)},this.setOpaqueSort=function(e){_e=e},this.setTransparentSort=function(e){ve=e},this.getClearColor=function(e){return e.copy(en.getClearColor())},this.setClearColor=function(){en.setClearColor(...arguments)},this.getClearAlpha=function(){return en.getClearAlpha()},this.setClearAlpha=function(){en.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ce!==null){let t=ce.texture.format;e=C.has(t)}if(e){let e=ce.texture.type,t=w.has(e),n=en.getClearColor(),r=en.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,R.clearBufferuiv(R.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,R.clearBufferiv(R.COLOR,0,E))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ne=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,un,!1),t.removeEventListener(`webglcontextrestored`,dn,!1),t.removeEventListener(`webglcontextcreationerror`,fn,!1),en.dispose(),bt.dispose(),St.dispose(),dt.dispose(),ut.dispose(),ft.dispose(),gt.dispose(),mt.dispose(),on.dispose(),sn.dispose(),_t.dispose(),ln.dispose(),ln.removeEventListener(`sessionstart`,hn),ln.removeEventListener(`sessionend`,gn),_n.stop()};function un(e){e.preventDefault(),xt(`WebGLRenderer: Context Lost.`),te=!0}function dn(){xt(`WebGLRenderer: Context Restored.`),te=!1;let e=ct.autoReset,t=Et.enabled,n=Et.autoUpdate,r=Et.needsUpdate,i=Et.type;cn(),ct.autoReset=e,Et.enabled=t,Et.autoUpdate=n,Et.needsUpdate=r,Et.type=i}function fn(e){Ct(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function pn(e){let t=e.target;t.removeEventListener(`dispose`,pn),function(e){(function(e){let t=ut.get(e).programs;t!==void 0&&(t.forEach(function(e){_t.releaseProgram(e)}),e.isShaderMaterial&&_t.releaseShaderCache(e))})(e),ut.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=nt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=nr(e,t,n,r,i);z.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=mt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;on.setup(i,r,s,n,c);let h,g=nn;if(c!==null&&(h=pt.get(c),(g=rn).setIndex(h)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*it()),g.setMode(R.LINES)):g.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*it()),i.isLineSegments?g.setMode(R.LINES):i.isLineLoop?g.setMode(R.LINE_LOOP):g.setMode(R.LINE_STRIP)}else i.isPoints?g.setMode(R.POINTS):i.isSprite&&g.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(ot.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?pt.get(c).bytesPerElement:1,o=ut.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function mn(e,t,n,r){ne!==null&&e.isNodeMaterial&&ne.setObject(r,e),we===!0&&wt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Tn(e,t,r),e.side=0,e.needsUpdate=!0,Tn(e,t,r),e.side=2):Tn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),ne!==null&&ne.renderStart(e,t,n),M=St.get(n),M.init(t),P.push(M),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),M.setupLights(),ne!==null&&ne.updateLights(M.state.lightsArray),Te=this.localClippingEnabled,(we=wt.init(this.clippingPlanes,Te))===!0&&wt.setGlobalState(this.clippingPlanes,t),ne!==null&&Et.render(M.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];mn(o,n,t,e),r.add(o)}else mn(i,n,t,e),r.add(i)}}),M=P.pop(),ne!==null&&ne.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=ut.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ot.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let V=null;function hn(){_n.stop()}function gn(){_n.start()}let _n=new th;_n.setAnimationLoop(function(e){V&&V(e)}),typeof self<`u`&&_n.setContext(self),this.setAnimationLoop=function(e){V=e,ln.setAnimationLoop(e),e===null?_n.stop():_n.start()},ln.addEventListener(`sessionstart`,hn),ln.addEventListener(`sessionend`,gn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){Ct(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(te===!0)return;ne!==null&&ne.renderStart(e,t);let n=ln.enabled===!0&&ln.isPresenting===!0,r=ee!==null&&(ce===null||n)&&ee.begin(F,ce);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ln.enabled===!0&&ln.isPresenting===!0&&(ee===null||ee.isCompositing()===!1)&&(ln.cameraAutoUpdate===!0&&ln.updateCamera(t),t=ln.getCamera()),e.isScene===!0&&e.onBeforeRender(F,e,t,ce),M=St.get(e,P.length),M.init(t),M.state.textureUnits=dt.getTextureUnits(),P.push(M),Ee.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Ce.setFromArrayCamera(t):Se.setFromProjectionMatrix(Ee,ht,t.reversedDepth),Te=this.localClippingEnabled,we=wt.init(this.clippingPlanes,Te),k=bt.get(e,N.length),k.init(),N.push(k),this.info.render.frame++,ln.enabled===!0&&ln.isPresenting===!0){let e=F.xr.getDepthSensingMesh();e!==null&&vn(e,t,-1/0,F.sortObjects)}vn(e,t,0,F.sortObjects),k.finish(),ne!==null&&ne.updateLights(M.state.lightsArray),F.sortObjects===!0&&k.sort(_e,ve),(rt=ln.enabled===!1||ln.isPresenting===!1||ln.hasDepthSensing()===!1)&&en.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),we===!0&&wt.beginShadows();let i=M.state.shadowsArray;if(Et.render(i,e,t),we===!0&&wt.endShadows(),(r&&ee.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(M.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)bn(n,r,e,i[t]);rt&&en.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];yn(k,e,n,n.viewport)}}else r.length>0&&bn(n,r,e,t),rt&&en.render(e),yn(k,e,t)}ce!==null&&se===0&&(dt.updateMultisampleRenderTarget(ce),dt.updateRenderTargetMipmap(ce)),r&&ee.end(F),e.isScene===!0&&e.onAfterRender(F,e,t),on.resetDefaultState(),le=-1,ue=null,P.pop(),P.length>0?(M=P[P.length-1],dt.setTextureUnits(M.state.textureUnits),we===!0&&wt.setGlobalState(F.clippingPlanes,M.state.camera)):M=null,N.pop(),k=N.length>0?N[N.length-1]:null,ne!==null&&ne.renderEnd()};function vn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)M.pushLight(e),e.castShadow&&M.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Ce:Se;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&tt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ee);let i=gt.update(e),a=e.material;a.visible&&k.push(e,i,a,n,tt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Ce:Se;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=gt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),tt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),tt.copy(e.boundingSphere.center)),tt.applyMatrix4(e.matrixWorld).applyMatrix4(Ee)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,tt.z,s,t)}}else a.visible&&k.push(e,i,a,n,tt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)vn(i[e],t,n,r)}function yn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;M.setupLightsView(n),we===!0&&wt.setGlobalState(F.clippingPlanes,n),r&&z.viewport(I.copy(r)),i.length>0&&xn(i,t,n),a.length>0&&xn(a,t,n),o.length>0&&xn(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function bn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[r.id]===void 0){let e=ot.has(`EXT_color_buffer_half_float`)||ot.has(`EXT_color_buffer_float`);M.state.transmissionRenderTarget[r.id]=new cr(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,st.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Sn.workingColorSpace})}let a=M.state.transmissionRenderTarget[r.id],o=r.viewport||I;a.setSize(o.z*F.transmissionResolutionScale,o.w*F.transmissionResolutionScale);let s=F.getRenderTarget(),u=F.getActiveCubeFace(),d=F.getActiveMipmapLevel();F.setRenderTarget(a),F.getClearColor(fe),(pe=F.getClearAlpha())<1&&F.setClearColor(0xffffff,.5),F.clear(),rt&&en.render(n);let f=F.toneMapping;F.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),M.setupLightsView(r),we===!0&&wt.setGlobalState(F.clippingPlanes,r),xn(e,n,r),dt.updateMultisampleRenderTarget(a),dt.updateRenderTargetMipmap(a),ot.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Cn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(dt.updateMultisampleRenderTarget(a),dt.updateRenderTargetMipmap(a))}F.setRenderTarget(s,u,d),F.setClearColor(fe,pe),p!==void 0&&(r.viewport=p),F.toneMapping=f}function xn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Cn(o,t,n,s,l,c)}}function Cn(e,t,n,r,i,a){ne!==null&&i.isNodeMaterial&&ne.setObject(e,i),e.onBeforeRender(F,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(F,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=2):F.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(F,t,n,r,i,a)}function wn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Tn(e,t,n){t.isScene!==!0&&(t=nt);let r=ut.get(e),i=M.state.lights,a=M.state.shadowsArray,o=i.state.version,s=_t.getParameters(e,i.state,a,t,n,M.state.lightProbeGridArray),c=_t.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ft.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,pn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return tr(e,s),d}else s.uniforms=_t.getUniforms(e),ne!==null&&e.isNodeMaterial&&ne.build(e,n,s),e.onBeforeCompile(s,F),d=_t.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=wt.uniform),tr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=wn(M.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function En(e,t,n,r,i){let a=ut.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Tn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function er(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=b1.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function tr(e,t){let n=ut.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function nr(e,t,n,r,i){t.isScene!==!0&&(t=nt),dt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=ce===null?F.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:Sn.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ft.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(h=F.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=ut.get(r),y=M.state.lights;if(we===!0&&(Te===!0||e!==ue)){let t=e===ue&&r.id===le;wt.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==wt.numPlanes||v.numIntersection!==wt.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===wn(M.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?En(r,t,i,s,h):Tn(r,t,i),ne&&r.isNodeMaterial&&ne.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(z.useProgram(S.program)&&(T=w=C=!0),r.id!==le&&(le=r.id,w=!0),C||ue!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(R,`projectionMatrix`,e.projectionMatrix),E.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(R,et.setFromMatrixPosition(e.matrixWorld)),st.logarithmicDepthBuffer&&E.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),ue!==e&&(ue=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(R,`sunShadowMap`,y.state.sunShadowMap,dt),y.state.directionalShadowMap.length>0&&E.setValue(R,`directionalShadowMap`,y.state.directionalShadowMap,dt),y.state.spotShadowMap.length>0&&E.setValue(R,`spotShadowMap`,y.state.spotShadowMap,dt),y.state.pointShadowMap.length>0&&E.setValue(R,`pointShadowMap`,y.state.pointShadowMap,dt)),i.isSkinnedMesh){E.setOptional(R,i,`bindMatrix`),E.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(R,`boneTexture`,e.boneTexture,dt))}i.isBatchedMesh&&(E.setOptional(R,i,`batchingTexture`),E.setValue(R,`batchingTexture`,i._matricesTexture,dt),E.setOptional(R,i,`batchingIdTexture`),E.setValue(R,`batchingIdTexture`,i._indirectTexture,dt),E.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(R,`batchingColorTexture`,i._colorsTexture,dt));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&tn.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=ny()),w){if(E.setValue(R,`toneMappingExposure`,F.toneMappingExposure),v.needsLights&&rr(O,T),a&&r.fog===!0&&vt.refreshFogUniforms(O,a),vt.refreshMaterialUniforms(O,r,ge,he,M.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of M.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}b1.upload(R,er(v),O,dt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(b1.upload(R,er(v),O,dt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(R,`center`,i.center),E.setValue(R,`modelViewMatrix`,i.modelViewMatrix),E.setValue(R,`normalMatrix`,i.normalMatrix),E.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];sn.update(n,S),sn.bind(n,S)}}return S}function rr(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return se},this.getRenderTarget=function(){return ce},this.setRenderTargetTextures=function(e,t,n){let r=ut.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),ut.get(e.texture).__webglTexture=t,ut.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=ut.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ce=e,oe=t,se=n;let r=null,i=!1,a=!1;if(e){let o=ut.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),I.copy(e.viewport),L.copy(e.scissor),de=e.scissorTest,z.viewport(I),z.scissor(L),z.setScissorTest(de),le=-1;return}if(o.__webglFramebuffer===void 0)dt.setupRenderTarget(e);else if(o.__hasExternalTextures)dt.rebindTextures(e,ut.get(e.texture).__webglTexture,ut.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&ut.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);dt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=ut.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&dt.useMultisampledRTT(e)===!1?ut.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,I.copy(e.viewport),L.copy(e.scissor),de=e.scissorTest}else I.copy(ye).multiplyScalar(ge).floor(),L.copy(be).multiplyScalar(ge).floor(),de=xe;if(n!==0&&(r=re),z.bindFramebuffer(R.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(I),z.scissor(L),z.setScissorTest(de),i){let r=ut.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=ut.get(e.textures[t]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=ut.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}le=-1};function ir(e){let t=ut.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=st.textureFormatReadable(e.format),t.__typeReadable=st.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){Ct(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=ut.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){z.bindFramebuffer(R.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=ir(o);if(u.__formatReadable===!1){Ct(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){Ct(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,an.convert(c),an.convert(l),a)}finally{let e=ce===null?null:ut.get(ce).__webglFramebuffer;z.bindFramebuffer(R.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=ut.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){z.bindFramebuffer(R.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let d=ir(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,f),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,an.convert(l),an.convert(u),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null);let p=ce===null?null:ut.get(ce).__webglFramebuffer;z.bindFramebuffer(R.FRAMEBUFFER,p);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Tt(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,f),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(f),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;dt.setTexture2D(e,0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=an.convert(t.format),_=an.convert(t.type),v;t.isData3DTexture?(dt.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(dt.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(dt.setTexture2D(t,0),v=R.TEXTURE_2D),z.activeTexture(R.TEXTURE0),z.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(R.UNPACK_ROW_LENGTH),b=z.getParameter(R.UNPACK_IMAGE_HEIGHT),x=z.getParameter(R.UNPACK_SKIP_PIXELS),S=z.getParameter(R.UNPACK_SKIP_ROWS),C=z.getParameter(R.UNPACK_SKIP_IMAGES);z.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(R.UNPACK_SKIP_PIXELS,l),z.pixelStorei(R.UNPACK_SKIP_ROWS,u),z.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=ut.get(e),r=ut.get(t),h=ut.get(n.__renderTarget),g=ut.get(r.__renderTarget);z.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ut.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ut.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.DEPTH_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||ut.has(e)){let n=ut.get(e),r=ut.get(t);z.bindFramebuffer(R.READ_FRAMEBUFFER,ie),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,ae);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.COLOR_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(R.UNPACK_ROW_LENGTH,y),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(R.UNPACK_SKIP_PIXELS,x),z.pixelStorei(R.UNPACK_SKIP_ROWS,S),z.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&R.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){ut.get(e).__webglFramebuffer===void 0&&dt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?dt.setTextureCube(e,0):e.isData3DTexture?dt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?dt.setTexture2DArray(e,0):dt.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){oe=0,se=0,ce=null,z.reset(),on.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ht}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Sn._getDrawingBufferColorSpace(e),t.unpackColorSpace=Sn._getUnpackColorSpace()}},iy=12e3,ay=24e3,oy=1e3,sy={x:-2650,z:2350,elev:258,runwayHalfLen:540,runwayHalfWidth:19,startZ:2760},cy={x:-100,z:4300,rx:1600,rz:1300,baseElev:26},ly={x:7600,z:6100,radius:1850,rim:900,caldera:612},uy={ux:-6e3,uz:-1750,dx:.82,dz:.5724,dist:900},dy={snow:`霜脊雪山`,rain:`翡翠雨林`,grass:`风吟草原`,city:`新港城`,desert:`赤金沙海`,ocean:`琉璃海`},fy=[{id:`qingtian`,name:`擎天峰`,region:`霜脊雪山`,category:`雪山`,icon:`▲`,x:-1700,z:-4050,radius:1050,color:`#dbe9ff`,desc:`霜脊山脉的最高峰，海拔两千余米。峰顶终年积雪，云海时常在它的山腰翻涌，只有飞得足够高，才能看见它完整的轮廓。`},{id:`glacier`,name:`霜脊冰谷`,region:`霜脊雪山`,category:`雪山`,icon:`◆`,x:-320,z:-2980,radius:680,color:`#bfe1ff`,desc:`两道刃脊之间被远古冰川切出的宽阔 U 形谷。冰蚀湖像碎钻一样散落谷底，融水从这里一路流向南方的草原。`},{id:`aurora`,name:`极光冰原`,region:`霜脊雪山`,category:`奇观`,icon:`✦`,x:150,z:-7900,radius:1100,color:`#8affd1`,desc:`世界最北端的寂静冰原。入夜之后，绿色与紫色的极光会沿着天穹缓缓垂落，是飞行员们最爱的夜间观景地。`},{id:`waterfall`,name:`银河瀑布`,region:`翡翠雨林`,category:`奇观`,icon:`≋`,x:-5460,z:-1390,radius:690,color:`#8ff0ff`,desc:`雨林深处一座孤崖上的高位湖泊，湖水从四百余米高的绝壁倾泻而下，水雾在阳光里折出一道永不消失的彩虹。`},{id:`emerald`,name:`翡翠雨林湖`,region:`翡翠雨林`,category:`雨林`,icon:`❖`,x:-6360,z:-520,radius:620,color:`#5fe0a0`,desc:`被层层叠叠的热带树冠包围的林间大湖。清晨的薄雾会贴着水面漂浮，偶尔能听见犀鸟从机翼下方掠过。`},{id:`jingyue`,name:`镜月湖`,region:`风吟草原`,category:`草原`,icon:`◉`,x:-3500,z:4560,radius:720,color:`#a8dcff`,desc:`风吟草原上最明亮的一颗眼泪。无风的傍晚，湖面会像镜子一样映出整片雪山与晚霞，牧民称它为“倒悬的天空”。`},{id:`airfield`,name:`风语飞行场`,region:`风吟草原`,category:`地标`,icon:`✈`,x:-2650,z:2350,radius:430,color:`#ffb35c`,desc:`草原北缘的小型飞行场，也是许多漫游者旅程开始的地方。一条南北向跑道正对着远处的雪山，风向袋永远指向下一个远方。`},{id:`xinggang`,name:`新港城 · 星港塔`,region:`新港城`,category:`都市`,icon:`▣`,x:-100,z:4200,radius:860,color:`#ffd27a`,desc:`整片大陆最繁华的现代都市，河流穿城而过，四百余米的星港塔俯瞰着玻璃幕墙构成的森林。入夜后，整座城市是一块铺在大地上的电路板。`},{id:`lighthouse`,name:`星港灯塔`,region:`新港城`,category:`海岸`,icon:`✹`,x:2360,z:4590,radius:520,color:`#ffd9a0`,desc:`新港城东侧海湾的白色灯塔，为驶入河口的船只指引方向。傍晚时分，旋转的光束会扫过整片金色海面。`},{id:`desert`,name:`赤金沙海`,region:`赤金沙海`,category:`沙漠`,icon:`≈`,x:5250,z:-2150,radius:900,color:`#ffbf75`,desc:`风与时间共同雕刻出的沙丘海洋。日落时分，一道道沙脊被染成熔金与赤铜的颜色，机翼的影子会在沙丘上奔跑。`},{id:`arch`,name:`天门拱`,region:`赤金沙海`,category:`奇观`,icon:`∩`,x:3280,z:-360,radius:540,color:`#ffb27a`,desc:`一座横跨三百余米的天然砂岩拱门，像大地竖起的一只眼睛。从拱洞中穿飞而过，是每一位飞行员的心愿清单之一。`},{id:`canyon`,name:`苍穹大峡谷`,region:`苍穹大峡谷`,category:`奇观`,icon:`⋀`,x:1280,z:420,radius:780,color:`#ff9a6b`,desc:`一条蜿蜒两百余公里的巨大裂谷，将高原劈成两半。赭红色的岩壁记录着亿万年的地层，谷底的河流像一条细长的绿松石项链。`},{id:`oasis`,name:`沙海绿洲`,region:`赤金沙海`,category:`绿洲`,icon:`✿`,x:4680,z:-1320,radius:360,color:`#7fe3b0`,desc:`赤金沙海中央的一汪碧水，棕榈与芦苇围绕着泉眼生长。对于穿越沙海的旅人来说，这里是沙漠里最温柔的坐标。`},{id:`volcano`,name:`赤焰火山 · 天池`,region:`赤焰火山`,category:`奇观`,icon:`◈`,x:7600,z:6100,radius:1250,color:`#ff8b6b`,desc:`一座沉睡的环形火山岛，直径近四公里的火山口内积着一汪碧蓝的天池。环绕火山口飞行一圈，仿佛在俯瞰一只盛满天空的眼睛。`},{id:`cliffs`,name:`断潮崖`,region:`琉璃海`,category:`海岛`,icon:`▮`,x:6700,z:1300,radius:540,color:`#ffe0b0`,desc:`一座从碧海中拔地而起的白色海崖岛。近乎垂直的崖壁被海浪与季风削成层叠的断面，海鸟在崖顶盘旋筑巢。`},{id:`archipelago`,name:`琉璃群岛`,region:`琉璃海`,category:`海岛`,icon:`☼`,x:6660,z:3460,radius:1050,color:`#7ff3e0`,desc:`散落在琉璃海上的热带群岛，白色沙滩、椰林与珊瑚浅滩在阳光下泛着透明的蓝绿色。低空掠过海峡，能听见海浪拍打礁石。`},{id:`starisland`,name:`星砂岛`,region:`琉璃海`,category:`海岛`,icon:`★`,x:9050,z:5550,radius:760,color:`#ffe9a8`,desc:`远离大陆的火山灰黑沙滩小岛，夜里沙滩会泛起微弱的荧光。许多飞行员会在这里关掉引擎声，静静漂在星光之下。`},{id:`lakecloud`,name:`云梦泽`,region:`风吟草原`,category:`草原`,icon:`◌`,x:-2700,z:5050,radius:470,color:`#bfe8ff`,desc:`镜月湖东南侧的一片浅水湿地，水道在草甸之间蜿蜒成网。傍晚常有低云贴着水面漂移，飞机掠过时会惊起成群水鸟。`}],py=[{id:`lark`,name:`SKYBOUND S-1 云雀`,subtitle:`均衡 · 全景座舱`,desc:`经典单发螺旋桨旅行机。操控柔和、视野开阔，是环绕世界的最佳伙伴。`,primary:`#f1efe6`,secondary:`#173a5e`,accent:`#f2a447`,maxSpeed:84,cruiseSpeed:62,boostSpeed:112,stallSpeed:26,climbRate:1,rollRate:1.45,pitchRate:.95,yawRate:.42,accel:11.5,brake:8.5,turnG:1},{id:`zephyr`,name:`ZEPHYR GT 疾风`,subtitle:`高速 · 运动型`,desc:`调校更激进的运动型机体，加速凌厉、滚转敏捷，适合贴着峡谷与海崖飞行。`,primary:`#f6e7d3`,secondary:`#7a1f2b`,accent:`#ffd166`,maxSpeed:99,cruiseSpeed:72,boostSpeed:132,stallSpeed:31,climbRate:1.08,rollRate:1.9,pitchRate:1.12,yawRate:.46,accel:14.5,brake:7.5,turnG:1.18},{id:`atlas`,name:`ATLAS T 远航`,subtitle:`稳定 · 长航程`,desc:`为长途巡航设计的沉稳机型，低速升力充沛，在稀薄的高原空气中依然从容。`,primary:`#e3e8e6`,secondary:`#23443b`,accent:`#d8b36a`,maxSpeed:76,cruiseSpeed:56,boostSpeed:99,stallSpeed:22,climbRate:1.15,rollRate:1.2,pitchRate:.84,yawRate:.38,accel:10,brake:9,turnG:.92}];function J(e,t,n){return e<t?t:e>n?n:e}function my(e,t,n){return e+(t-e)*n}function Y(e,t,n){let r=J((n-e)/(t-e),0,1);return r*r*(3-2*r)}function hy(e,t,n,r){return my(e,t,1-Math.exp(-n*r))}function gy(e){return(e=(e+Math.PI)%(Math.PI*2))<0&&(e+=Math.PI*2),e-Math.PI}function _y(e,t,n=0){let r=Math.imul(e|0,374761393)^Math.imul(t|0,668265263)^Math.imul(n|0,0x4bf19f61);return r=Math.imul(r^r>>>13,0x4bf19f61),((r^=r>>>16)>>>0)/4294967296}function vy(e){let t=e>>>0;return()=>{t|=0,t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}function yy(e,t,n=0){let r=Math.floor(e),i=Math.floor(t),a=e-r,o=t-i,s=a*a*a*(a*(a*6-15)+10),c=o*o*o*(o*(o*6-15)+10),l=_y(r,i,n),u=_y(r+1,i,n),d=_y(r,i+1,n),f=_y(r+1,i+1,n);return l+(u-l)*s+(d-l)*c+(l-u-d+f)*s*c}function X(e,t,n=4,r=0,i=2.03,a=.5){let o=.5,s=1,c=0,l=0;for(let u=0;u<n;u++)c+=o*yy(e*s+u*17.13,t*s-u*9.71,r+u*101),l+=o,o*=a,s*=i;return c/l}function by(e,t,n=5,r=0,i=2.1,a=.52){let o=.5,s=1,c=0,l=0,u=1;for(let d=0;d<n;d++){let n=yy(e*s+d*13.7,t*s-d*7.3,r+d*131);n=1-Math.abs(n*2-1),n*=n,c+=n*o*u,l+=o,u=J(n*1.6,.25,1),o*=a,s*=i}return J(c/l,0,1)}function xy(e,t,n,r,i){let a=X(e*r+31.7,t*r-12.3,3,i)-.5,o=X(e*r-17.9,t*r+44.1,3,i+53)-.5;return[e+a*n,t+o*n]}function Sy(e){return e<=.04045?e/12.92:((e+.055)/1.055)**2.4}var Cy=(e,t,n,r)=>Math.exp(-.5*(e*e/(n*n)+t*t/(r*r)));function wy(e,t){let n=e+(X(e*16e-5+3.1,t*16e-5-1.7,3,501)-.5)*1500,r=t+(X(e*16e-5-8.4,t*16e-5+5.3,3,502)-.5)*1500,i=1.38*Cy(n+1300,r+3900,3700,3200),a=1.25*Cy(n+5900,r+750,3050,3450),o=1.22*Cy(n+3450,r-4050,3900,3150),s=3*Cy(n+100,r-4300,1800,1550),c=1.55*Cy(n-5250,r+2050,3700,3150),l=1.08*Cy(n-5200,r-3e3,3500,4500)+1.25*Cy(n-3050,r-4e3,1050,1550)+Y(9950,11450,Math.max(Math.abs(e),Math.abs(t)))*7,u=i+a+o+s+c+l;return{snow:i/u,rain:a/u,grass:o/u,city:s/u,desert:c/u,ocean:l/u,wx:n,wz:r}}var Ty=[{x:5550,z:3520,r:640,peak:195,seed:101},{x:6600,z:3420,r:790,peak:295,seed:102},{x:7550,z:2050,r:620,peak:175,seed:103},{x:8600,z:4100,r:920,peak:215,seed:104},{x:9050,z:5550,r:780,peak:165,seed:105},{x:5250,z:5200,r:700,peak:205,seed:106},{x:6700,z:1300,r:540,peak:215,seed:107,cliff:!0},{x:9600,z:3e3,r:620,peak:140,seed:108},{x:4850,z:3100,r:420,peak:120,seed:109},{x:5850,z:2100,r:330,peak:95,seed:110},{x:7350,z:4650,r:390,peak:130,seed:111},{x:8400,z:1900,r:320,peak:105,seed:112},{x:6250,z:5150,r:340,peak:110,seed:113},{x:4500,z:5650,r:500,peak:150,seed:114},{x:10350,z:4450,r:420,peak:120,seed:115},{x:7900,z:3200,r:240,peak:80,seed:116},{x:6900,z:2650,r:250,peak:88,seed:117}];function Ey(e,t){let[n,r]=xy(e,t,1250,32e-5,601),i=by(n*37e-5,r*37e-5,6,602,2.06,.52),a=X(n*135e-6+3.1,r*135e-6-1.7,4,603),o=X(e*.00105,t*.00105,4,604),s=250+2360*J(i*.74+a*.42,0,1.14)**1.32+(o-.5)*170,c=Math.hypot(e+1700,t+4050),l=Math.exp(c/820*-.5*(c/820));s+=l*(1080+440*i);let u=Math.hypot(e+560,t+5120);s+=Math.exp(u/560*-.5*(u/560))*(620+260*i);let d=-260+Math.sin(t*.0011+.4)*190,f=(1-Y(140,620,Math.abs(e-d)))*Y(-3900,-3100,t)*(1-Y(-1100,-300,t));return s-=f*270,Math.max(s,-40)}function e2(e,t){let[n,r]=xy(e,t,760,44e-5,611),i=X(n*5e-4,r*5e-4,5,612),a=by(n*58e-5+4.2,r*58e-5-2.6,4,613),o=X(e*.0018,t*.0018,3,614);return 95+430*i**1.22+215*a**2.1+55*o}function t2(e,t){let n=X(e*42e-5+4.1,t*42e-5-2.3,4,621),r=X(e*.00115,t*.00115,3,622),i=J(X(e*27e-5+7.3,t*27e-5-1.1,2,623),0,1)**2.2;return 138+185*n+42*r+84*i}function n2(e,t){let n=X(e*31e-5+4.4,t*31e-5-2.1,4,641),[r,i]=xy(e,t,560,55e-5,642),a=(r*.74+i*.67)*.0034+X(r*55e-5,i*55e-5,2,643)*5.2,o=Math.abs(Math.sin(a))**.82,s=X(e*46e-5+9.2,t*46e-5+3.7,3,644),c=by(e*8e-4,t*8e-4,3,645),l=215+255*n+118*o+62*s,u=X(e*3e-4-3.3,t*3e-4+8.1,3,646);return l+=Y(.57,.67,u)*Y(.38,.68,c)*210}function r2(e,t){let n=wy(e,t),r=1-n.ocean,i=0;r>1e-4&&(i=(n.snow*Ey(e,t)+n.rain*e2(e,t)+n.grass*t2(e,t)+n.city*function(e,t){return 24+8*X(e*9e-4,t*9e-4,2,631)}(e,t)+n.desert*n2(e,t))/r);let a=-175-55*X(e*42e-5,t*42e-5,3,651),o=(1-n.ocean)*i+n.ocean*a;for(let n=0;n<Ty.length;n++){let r=Ty[n],i=e-r.x,a=t-r.z,s=Math.hypot(i,a),c=.84+.3*X(e*.0021+r.seed*1.7,t*.0021-r.seed*.9,3,r.seed+5),l=s/(r.r*c);if(l<1){let n=1-l,i=.8+.36*X(e*.0028,t*.0028,3,r.seed+17),a;a=r.cliff?Y(0,.14,n)*(.82+.18*n):n**1.22*Y(0,.12,n);let s=(175+r.peak)*a*i;s>0&&(o+=s)}}{let n=e-ly.x,r=t-ly.z,i=Math.hypot(n,r);if(i<ly.radius){let a=Math.atan2(r,n),s=1+.1*Math.sin(a*9+1.7*Math.sin(i*.004+a*2))+.08*(X(e*.0035,t*.0035,3,661)-.5)*2,c;if(i<230)c=ly.caldera+18*(i/230)**2;else if(i<365){let e=Y(230,365,i);c=ly.caldera+18+(ly.rim-ly.caldera-18)*e}else{let e=(i-365)/(ly.radius-365);c=-175+(ly.rim+175)*(1-e)**1.38*s}o=Math.max(o,c)}}return o}var i2=Math.hypot(uy.dx,uy.dz),a2=uy.dx/i2,o2=uy.dz/i2,s2=-o2,c2=a2,l2=uy.ux+a2*uy.dist,u2=uy.uz+o2*uy.dist,d2=r2(l2,u2),f2={ux:uy.ux,uz:uy.uz,dx:a2,dz:o2,poolX:l2,poolZ:u2,top:d2+438,upperLevel:d2+422,poolLevel:d2+2,lipDist:442,lipX:uy.ux+a2*442,lipZ:uy.uz+o2*442,poolR:190,upperR:182};function p2(e,t,n){let r=t-uy.ux,i=n-uy.uz,a=Math.hypot(r,i);if(a>820)return e;let o=e,s=f2.top,c=f2.upperLevel,l=1-Y(325,530,a+(X(t*.0017,n*.0017,3,671)-.5)*150);if(l>0){let e=s+6*X(t*.0022,n*.0022,3,672);o=my(o,e,l)}let u=a/205;if(u<1.15&&l>.2){let e=(1-Y(.72,1.08,u))*Y(.25,.8,l),r=c-26*(1-J(u*u,0,1))+2*X(t*.008,n*.008,2,673);o=my(o,r,e)}if(a>110&&a<500){let e=r*a2+i*o2,a=r*s2+i*c2;if(e>90&&e<500){let r=(1-Y(17,42,Math.abs(a)))*Y(95,150,e)*(1-Y(474,500,e));if(r>0){let e=c-4.5+1.5*X(t*.01,n*.01,2,674);o=my(o,e,r*.985)}}}let d=Math.hypot(t-l2,n-u2);if(d<f2.poolR*1.72){let e=f2.poolLevel,r=d/f2.poolR,i=1.4*X(t*.012,n*.012,2,675);if(r<=1){let t=e-24*(1-r*r)**.72+i;o=my(o,Math.min(o,t),1-Y(.93,1.02,r))}else{let t=1-Y(1,1.72,r),n=e+17*Y(1,1.24,r)+10*Y(1.24,1.72,r)+i;o=my(o,Math.max(o,n),t)}}return o}function m2(e){return 1280+430*Math.sin(e*.00115+.55)+135*Math.sin(e*.0031-.8)}function h2(e){return 195+65*Math.sin(e*.0017+1.2)+35*Math.sin(e*.0043)}function g2(e,t,n){if(n<-2900||n>2550)return e;let r=Y(-2950,-2350,n)*(1-Y(1850,2550,n));if(r<=.001)return e;let i=m2(n),a=h2(n),o=Math.abs(t-i);if(o>a*2.1)return e;let s=e+380*(1-Y(a*.85,a*2.15,o+(X(t*.002,n*.002,2,681)-.5)*110))*r*(.82+.3*X(t*.0011+3,n*.0011,3,682)),c=(o+(X(t*.0032,n*.0032,3,683)-.5)*58)/a;if(c>=1.06)return s;let l=148+8*X(t*.004,n*.004,2,684),u=Y(.34,1.02,J(c,0,1));return u+=Math.sin(u*Math.PI*5)*.055*Math.sin(u*Math.PI),u=J(u,0,1),my(s,my(l,s,u),r)}function _2(e){return 4308+145*Math.sin((e+1500)*.0022)+48*Math.sin(e*.0041+.8)}function v2(e,t,n){let r=(t-cy.x)/cy.rx,i=(n-cy.z)/cy.rz,a=1-Y(.88,1.07,Math.sqrt(r*r+i*i)+(X(t*.0022,n*.0022,2,691)-.5)*.09);return a<=0?e:my(e,cy.baseElev,a)}var y2=(()=>{let e=3e3;for(let t=-1400;t<4400;t+=12)if(v2(r2(t,_2(t)),t,_2(t))<.2){e=t;break}return{start:-1680,end:e}})();function b2(e){let{end:t}=y2;return my(18.6,.6,Y(t-260,t,e))}function x2(e,t,n){let r=(t-cy.x)/cy.rx,i=(n-cy.z)/cy.rz,a=1-Y(.88,1.07,Math.sqrt(r*r+i*i)+(X(t*.0022,n*.0022,2,691)-.5)*.09),o=e;if(a>0&&(o=my(e,cy.baseElev,a)),t>y2.start-160&&t<y2.end+70){let e=_2(t),r=Math.abs(n-e),i=Y(y2.start-160,y2.start+40,t),a=1-Y(y2.end-20,y2.end+70,t),s=(1-Y(42,86,r))*i*a;if(s>0){let e=b2(t)-8+1.5*X(t*.012,n*.012,2,693);o=my(o,e,s)}}return o}function S2(e,t,n){let r=(t-sy.x)/540,i=(n-sy.z)/850,a=1-Y(.64,1.04,Math.sqrt(r*r+i*i)+(X(t*.003,n*.003,2,695)-.5)*.03);return a<=0?e:my(e,sy.elev+.8*X(t*.008,n*.008,2,696),a)}var C2=[{id:`jingyue`,name:`镜月湖`,x:-3500,z:4560,r:620,depth:46,drop:18,bank:13,color:`#1f8fa8`,seed:701},{id:`lakecloud`,name:`云梦泽`,x:-2700,z:5050,r:265,depth:16,drop:11,bank:8,color:`#2aa3a8`,seed:702},{id:`lakecloud2`,name:`云梦泽·东汊`,x:-2380,z:4900,r:150,depth:10,drop:9,bank:6,color:`#2aa3a8`,seed:703},{id:`emerald`,name:`翡翠雨林湖`,x:-6360,z:-520,r:375,depth:30,drop:20,bank:11,color:`#1b8f8a`,seed:704},{id:`emerald2`,name:`雨林小潭`,x:-5720,z:-280,r:135,depth:12,drop:8,bank:6,color:`#1b8f8a`,seed:705},{id:`oasis`,name:`沙海绿洲`,x:4680,z:-1320,r:195,depth:15,drop:26,bank:9,color:`#1e9d97`,seed:706},{id:`parkpond`,name:`星港公园湖`,x:-640,z:4780,r:86,depth:8,drop:-3,bank:8,color:`#238ea6`,seed:707}];function w2(e,t){let n=r2(e,t);return n=p2(n,e,t),n=g2(n,e,t),n=x2(n,e,t),n=S2(n,e,t)}var T2=null;function E2(){return T2||=C2.map(e=>({...e,level:w2(e.x,e.z)-e.drop}))}function e4(e,t){let n=w2(e,t),r=E2();for(let i=0;i<r.length;i++){let a=r[i],o=e-a.x,s=t-a.z,c=Math.hypot(o,s);if(c>a.r*1.72)continue;let l=(X(e*.006+a.seed,t*.006-a.seed,2,a.seed+3)-.5)*.16,u=c/a.r+l;if(u<1){let r=a.level-a.depth*(1-J(u*u,0,1))**.72+1.5*X(e*.015,t*.015,2,a.seed+9),i=Y(1,.9,u),o=my(a.level-.6,r,i);n=Math.min(n,o)}else{let r=1-Y(1,1.72,u),i=a.level+a.bank*Y(1,1.28,u)+9*Y(1.28,1.72,u)+(X(e*.007,t*.007,2,a.seed+21)-.5)*8,o=Y(.96,1.24,u),s=my(a.level-.6,Math.max(i,n),o);n=my(n,s,r)}}return n}function t4(e,t,n=4){let r=e4(e-n,t),i=e4(e+n,t),a=e4(e,t-n),o=e4(e,t+n),s=r-i,c=2*n,l=a-o,u=Math.hypot(s,c,l)||1;return s/=u,c/=u,l/=u,{x:s,y:c,z:l}}function n4(e,t){if(Math.hypot(e-ly.x,t-ly.z)<232)return ly.caldera+10;if(e>uy.ux-60&&e<uy.ux+360&&t>uy.uz-60&&t<uy.uz+320){let n=r2(e,t);if(Math.hypot(e-l2,t-u2)<f2.poolR-4&&n<f2.poolLevel)return f2.poolLevel}let n=E2();for(let r of n)if(Math.hypot(e-r.x,t-r.z)<r.r*.9&&e4(e,t)<r.level-.2)return r.level;return e4(e,t)<-.5?0:null}function r4(e){let t=parseInt(e.slice(1),16);return[(t>>16&255)/255,(t>>8&255)/255,(t&255)/255]}var Z={snowRock:r4(`#6c707c`),snowRockDark:r4(`#4c505c`),snowWhite:r4(`#f3f6fc`),snowBlueIce:r4(`#c6e0f4`),alpine:r4(`#5f7750`),alpineDark:r4(`#3e5a3f`),rain1:r4(`#2f6034`),rain2:r4(`#427a38`),rainDark:r4(`#22452b`),rainSoil:r4(`#6a5337`),grass1:r4(`#7f9a4c`),grass2:r4(`#a3ad5f`),grassDry:r4(`#b3a45d`),grassLush:r4(`#5f8a43`),cityGround:r4(`#737b72`),cityGreen:r4(`#648550`),desertSand:r4(`#d7a564`),desertLight:r4(`#eac487`),desertDark:r4(`#b7824b`),desertRock:r4(`#a45c3d`),desertRock2:r4(`#cc814d`),canyonRock:r4(`#a35333`),canyonRock2:r4(`#cf7b4c`),canyonRock3:r4(`#7a3e2e`),canyonRim:r4(`#b88658`),volcanoRock:r4(`#3d3532`),volcanoAsh:r4(`#5c5048`),volcanoRust:r4(`#7d4a32`),beach:r4(`#ead5a6`),seabed:r4(`#4e7f7c`),seabedDeep:r4(`#1c3b54`),forestFloor:r4(`#4c6236`),snowForest:r4(`#3c5547`)};function Q(e,t,n){return[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n]}function i4(e,t,n,r,i,a){let o=wy(e,t),s=Math.max(1e-4,1-o.ocean),c=1-J(i,0,1),l=X(e*.0014+2.2,t*.0014-3.1,3,801),u=X(e*.007,t*.007,2,802),d,f=1420+(l-.5)*280,p=560+(l-.5)*160;n<p?(d=Q(Z.alpine,Z.snowForest,Y(150,p,n)),d=Q(d,Z.alpineDark,l*.5)):(d=Q(Z.alpineDark,Z.snowRock,Y(p,960,n)),d=Q(d,Z.snowRockDark,J(u*.5,0,1)));let m=Y(f-160,f+150,n+(1-c)*320+(l-.5)*140);d=Q(d,Z.snowWhite,m);let h=Y(.36,.62,c);d=Q(d,Q(Z.snowRock,Z.snowRockDark,u),h*.85);let g=Y(.56,.72,X(e*.0012+9,t*.0012,3,804))*Y(650,1e3,n)*(1-Y(.12,.3,c));d=Q(d,Z.snowBlueIce,g*.65);let _=Q(Z.rainDark,Z.rain1,Y(.25,.7,l));_=Q(_,Z.rain2,J(u*.7+(n-250)/500*.35,0,1)),_=Q(_,Z.rainSoil,Y(.35,.62,c)*.55);let v=Q(Z.grass1,Z.grass2,l);v=Q(v,Z.grassDry,Y(.52,.78,X(e*9e-4+5,t*9e-4,3,805))*.45),v=Q(v,Z.grassLush,Y(220,120,n)*.55),v=Q(v,Z.forestFloor,Y(.6,.8,l)*.3);let y=Q(Z.cityGround,Z.cityGreen,Y(.38,.68,l));y=Q(y,Z.grass1,.2);let b=Q(Z.desertSand,Z.desertLight,Y(.45,.95,Math.sin((e*.74+t*.67)*.0034+l*5.2)*.5+.5));b=Q(b,Z.desertDark,Y(300,520,n)*.35),b=Q(b,Z.desertRock,Y(.2,.42,c)*.85),b=Q(b,Z.desertRock2,Y(.48,.7,c)*Y(420,640,n)*.6);let x=[(d[0]*o.snow+_[0]*o.rain+v[0]*o.grass+y[0]*o.city+b[0]*o.desert)/s,(d[1]*o.snow+_[1]*o.rain+v[1]*o.grass+y[1]*o.city+b[1]*o.desert)/s,(d[2]*o.snow+_[2]*o.rain+v[2]*o.grass+y[2]*o.city+b[2]*o.desert)/s],S=(o.rain*.9+o.grass*.8+o.city*.35+o.snow*(n<700?.45:.1))/s,C=c*1.2,w=o.desert*.75,T=d===d?o.snow*m:0;{let r=Y(-2950,-2350,t)*(1-Y(1850,2550,t));if(r>.01){let i=m2(t),a=h2(t),o=Math.abs(e-i);if(o<a*2.15){let i=J((o+(X(e*.0032,t*.0032,3,683)-.5)*58)/a,0,2.2),s=Math.sin(n*.085+X(e*.004,t*.004,2,806)*5),c=Q(Z.canyonRock,Z.canyonRock2,s*.5+.5);c=Q(c,Z.canyonRock3,Y(.2,.85,Math.sin(n*.032+1.3)*.5+.5)*.55);let l=Y(.78,1,i)*(1-Y(1,1.18,i));c=Q(c,Z.canyonRim,l*.55);let u=Y(1.2,.88,i)*r;x=Q(x,c,u*.94),C=Math.max(C,u*.9),S*=1-u*.9,T*=1-u,w*=1-u}}}{let r=Math.hypot(e-ly.x,t-ly.z),i=1-Y(ly.radius*.72,ly.radius*1.02,r);if(i>0){let e=Q(Z.volcanoRock,Z.volcanoAsh,Y(.35,.75,l));e=Q(e,Z.volcanoRust,Y(.5,.78,u)*.6);let t=(1-Y(120,360,n))*.75;e=Q(e,Q(Z.rain1,Z.grass1,.4),t),x=Q(x,e,i),C=Math.max(C,i*(.55+t*-.3)),S=Math.max(S,i*t*.7),w*=1-i,T*=1-i}}{let n=Math.hypot(e-uy.ux,t-uy.uz);if(n<600){let e=1-Y(450,560,n),t=e*Y(.4,.7,c),r=Q(Z.rain2,Z.grassLush,.3);x=Q(x,r,e*(1-t)*.75),x=Q(x,Q(Z.snowRockDark,Z.rainDark,.35),t*.8),C=Math.max(C,t*.85),S=Math.max(S,e*(1-t)*.8),T*=1-e,w*=1-e}}for(let r of Ty){let i=Math.hypot(e-r.x,t-r.z);if(i>r.r*1.25)continue;let a=.84+.3*X(e*.0021+r.seed*1.7,t*.0021-r.seed*.9,3,r.seed+5),o=i/(r.r*a);if(o>=1.08)continue;let s=1-Y(.9,1.08,o);if(r.cliff){let r=Math.sin(n*.075+X(e*.006,t*.006,2,811)*4.5)*.5+.5,i=Q(r4(`#e7dcc6`),r4(`#c9b493`),r);i=Q(i,r4(`#9c8770`),Y(.62,.86,r)*.6);let a=(1-Y(.34,.55,c))*Y(90,160,n);i=Q(i,Q(Z.grass1,Z.rain1,.45),a*.7),x=Q(x,i,s*.94),C=Math.max(C,s*(1-a*.65)*.85),S=Math.max(S,s*a*.6),w*=1-s*.7,T*=1-s}else{let e=Q(Q(Z.rain1,Z.grass1,Y(.3,.7,l)),Q(Z.rainDark,Z.desertRock,.35),Y(.32,.58,c));n<7&&(e=Q(Z.beach,e,Y(1.5,7,n))),x=Q(x,e,s*.92),C=Math.max(C,s*Y(.34,.6,c)*.7),S=Math.max(S,s*(1-Y(.34,.6,c))*.85),w=Math.max(w,s*(1-Y(1,7,n))*.9),T*=1-s}}if(n<.8){let e=Y(-1,-45,n),t=Q(Z.beach,Z.seabed,Y(1.2,-6,n));t=Q(t,Z.seabedDeep,e),x=Q(x,t,Y(1.2,-1.5,n)*.94+.06),w=Math.max(w,.85),S*=.1,T=0}else if(n<7.5){let e=(1-Y(1.2,7.5,n+c*4))*.9;x=Q(x,Z.beach,e),w=Math.max(w,e*.85),S*=1-e*.6}let E=Y(2050,2350,n+(1-c)*280)*Y(.3,.55,o.snow/s+.3);E>0&&(Math.hypot(e-ly.x,t-ly.z)<ly.radius||(x=Q(x,Z.snowWhite,E*(1-h*.7)),T=Math.max(T,E)));let D=J(S,0,1),O=J(C,0,1),k=J(w,0,1),A=J(T,0,1);return{r:Sy(J(x[0],0,1)),g:Sy(J(x[1],0,1)),b:Sy(J(x[2],0,1)),grass:D,rock:O,sand:k,snow:A}}function a4(e,t){if(Math.hypot(e-ly.x,t-ly.z)<1380)return`赤焰火山`;for(let n of Ty){let r=Math.hypot(e-n.x,t-n.z);if(r<n.r*1.04)return n.cliff?`断潮崖`:`琉璃群岛`;if(r<n.r*2)return`琉璃群岛`}if(Y(-2950,-2350,t)*(1-Y(1850,2550,t))>.2&&Math.abs(e-m2(t))<h2(t)*2.4)return`苍穹大峡谷`;{let n=(e-cy.x)/(cy.rx*1.05),r=(t-cy.z)/(cy.rz*1.05);if(n*n+r*r<1)return`新港城`}if(Math.hypot(e-uy.ux,t-uy.uz)<780)return`翡翠雨林 · 银河瀑布`;let n=wy(e,t),r=1-n.ocean;if(n.ocean>.5){for(let n of Ty)if(Math.hypot(e-n.x,t-n.z)<n.r*2.2)return`琉璃群岛`;return e>3600&&t>-300?`琉璃海`:`无垠碧海`}let i=[[`snow`,n.snow/r],[`rain`,n.rain/r],[`grass`,n.grass/r],[`city`,n.city/r],[`desert`,n.desert/r]];return i.sort((e,t)=>t[1]-e[1]),i[0][0]===`snow`?t<-6500?`极光冰原`:Math.hypot(e+1700,t+4050)<1300?`擎天峰群`:`霜脊雪山`:i[0][0]===`desert`?Math.hypot(e-3280,t+360)<800?`赤金沙海 · 天门拱`:`赤金沙海`:i[0][0]===`grass`?Math.hypot(e-3500,t-4700)<1800?`镜月湖湿地`:`风吟草原`:i[0][0]===`rain`?Math.hypot(e+6400,t+500)<700?`翡翠雨林 · 湖心`:`翡翠雨林`:{snow:`霜脊雪山`,rain:`翡翠雨林`,grass:`风吟草原`,city:`新港城`,desert:`赤金沙海`,ocean:`琉璃海`}[i[0][0]]||{snow:``,rain:``,grass:`风吟草原`,city:`新港城`,desert:`赤金沙海`,ocean:``}[i[0][0]]}function o4(e,t){let n=wy(e,t),r=1-n.ocean;if(n.ocean>.52)return`ocean`;let i=[[`snow`,n.snow/r],[`rain`,n.rain/r],[`grass`,n.grass/r],[`city`,n.city/r],[`desert`,n.desert/r]];return i.sort((e,t)=>t[1]-e[1]),i[0][0]}function s4(e,t){return Math.abs(e-sy.x)<sy.runwayHalfWidth+6&&Math.abs(t-sy.z)<sy.runwayHalfLen+12&&Math.abs(e4(e,t)-sy.elev)<3.5}function c4(e,t,n=0){let r=(e-cy.x)/(cy.rx+n),i=(t-cy.z)/(cy.rz+n);return r*r+i*i<1}function l4(e=512){let n=new Float32Array(e*e),r=new Uint8Array(e*e*4);for(let t=0;t<e;t++){let i=-iy+(t+.5)/e*ay;for(let a=0;a<e;a++){let o=e4(-iy+(a+.5)/e*ay,i);n[t*e+a]=o;let s=(t*e+a)*4;r[s]=Math.round(J(-o/255,0,1)*255),r[s+1]=Math.round(J((o+250)/3200,0,1)*255),r[s+2]=o>0?255:0,r[s+3]=255}}let i=new cc(r,e,e,w,l);return i.wrapS=i.wrapT=t,i.minFilter=o,i.magFilter=o,i.generateMipmaps=!1,i.colorSpace=``,i.needsUpdate=!0,{size:e,heights:n,texture:i}}function u4(e,t,n){return[my(e[0],t[0],n),my(e[1],t[1],n),my(e[2],t[2],n)]}function d4(e,t=1024){let n=document.createElement(`canvas`);n.width=n.height=t;let r=n.getContext(`2d`),i=r.createImageData(t,t),a=e.size,o=e.heights,s=(e,t)=>{let n=J((e+iy)/ay,0,.9999)*(a-1),r=J((t+iy)/ay,0,.9999)*(a-1),i=Math.floor(n),s=Math.floor(r),c=n-i,l=r-s,u=Math.min(a-1,i+1),d=Math.min(a-1,s+1),f=o[s*a+i]*(1-c)+o[s*a+u]*c,p=o[d*a+i]*(1-c)+o[d*a+u]*c;return f*(1-l)+p*l},c=[246,242,230],l=[160,168,170],u=[132,120,102],d=[40,88,66],f=[82,122,84],p=[152,158,102],m=[108,124,84],h=[214,172,110],g=[236,208,156],_=[146,146,136],v=[214,196,154],y=ay/t,b=[-.62,-.58,.53];for(let e=0;e<t;e++){let n=-iy+(e+.5)*y;for(let r=0;r<t;r++){let a=-iy+(r+.5)*y,o=s(a,n),x=(X(a*.012,n*.012,2,991)-.5)*9,S,C,w;if(o<.3){let e=J(-o,0,600),t=[74,142,150],r=[34,92,112],i=[11,38,60],c=J(e/60,0,1),l=J((e-60)/300,0,1),u=u4(u4(t,r,c),i,l),d=J(1- -o/6,0,1);S=u[0]+d*12+x*.6,C=u[1]+d*12+x*.6,w=u[2]+d*9+x*.6,Math.floor(e/80)!==Math.floor(J(-s(a+y*1.5,n)+.3,0,999)/80)&&e>20&&(S+=7,C+=9,w+=9);let f=X(a*.003+3,n*.003,2,411)-.5;S+=f*8,C+=f*8,w+=f*7}else{let e=wy(a,n),t=Math.max(.001,1-e.ocean),r=u4(c,u,J((o-2150)/700,0,.3)),i=u4(d,f,J(X(a*.002,n*.002,2,71),0,1)),T=u4(p,m,J(X(a*.0016+4,n*.0016,2,72),0,1)),E=u4(h,g,J(X(a*.0025+8,n*.0025,2,73),0,1)),D=J(1-o/7,0,1)*.55,O=u4([(r[0]*e.snow+i[0]*e.rain+T[0]*e.grass+E[0]*e.desert+_[0]*e.city)/t,(r[1]*e.snow+i[1]*e.rain+T[1]*e.grass+E[1]*e.desert+_[1]*e.city)/t,(r[2]*e.snow+i[2]*e.rain+T[2]*e.grass+E[2]*e.desert+_[2]*e.city)/t],v,D),k=y*1.6,A=(s(a+k,n)-s(a-k,n))/(2*k),j=(s(a,n+k)-s(a,n-k))/(2*k),M=-A,N=1,P=-j,ee=Math.hypot(M,N,P);M/=ee,N/=ee,P/=ee;let F=.88+J(M*b[0]+N*b[1]+P*b[2],0,1)*.46,te=J((1-N)*2.6,0,.72)*(1-e.snow*.88),ne=o>1200?l:u,re=my(O[0],ne[0],te*.55)*F,ie=my(O[1],ne[1],te*.55)*F,ae=my(O[2],ne[2],te*.55)*F;if(o>1350&&e.snow>.12){let t=J((o-1350)/520,0,1)*J(e.snow*1.5,0,1)*.82;re=my(re,246,t),ie=my(ie,242,t),ae=my(ae,230,t)}let oe=Math.floor(o/160),se=Math.floor(s(a+y*1.4,n)/160),ce=Math.floor(s(a,n+y*1.4)/160);if(oe!==se||oe!==ce){let e=oe%4==0,t=e?.86:.93;re*=t,ie*=t,ae*=t,re-=e?4:1.5,ie-=e?4:1.5,ae-=e?3:1}o<8&&(s(a-y*1.8,n)<.3||s(a+y*1.8,n)<.3||s(a,n-y*1.8)<.3||s(a,n+y*1.8)<.3)&&(re=my(re,32,.55),ie=my(ie,40,.55),ae=my(ae,42,.55)),S=re+x,C=ie+x,w=ae+x}let T=(e*t+r)*4;i.data[T]=J(S,0,255),i.data[T+1]=J(C,0,255),i.data[T+2]=J(w,0,255),i.data[T+3]=255}}r.putImageData(i,0,0);let x=e=>(e+iy)/ay*t,S=e=>(e+iy)/ay*t;for(let e of E2()){let n=x(e.x),i=S(e.z),a=e.r/ay*t,o=r.createRadialGradient(n,i,a*.15,n,i,a);o.addColorStop(0,`#2c5f70`),o.addColorStop(.82,`#3f7f8d`),o.addColorStop(1,`rgba(70,130,140,0)`),r.fillStyle=o,r.beginPath(),r.ellipse(n,i,a*1.02,a*.92,.3,0,Math.PI*2),r.fill()}{let e=x(ly.x),n=S(ly.z),i=232/ay*t;r.fillStyle=`#3c7787`,r.beginPath(),r.arc(e,n,i,0,Math.PI*2),r.fill(),r.strokeStyle=`rgba(212,128,98,0.7)`,r.lineWidth=1,r.stroke()}{let e=x(cy.x-cy.rx),n=x(cy.x+cy.rx),i=S(cy.z-cy.rz),a=S(cy.z+cy.rz);r.save(),r.globalAlpha=.3,r.strokeStyle=`#eee9dd`,r.lineWidth=.7;let o=200/ay*t;for(let t=e;t<=n;t+=o)r.beginPath(),r.moveTo(t,i),r.lineTo(t,a),r.stroke();for(let t=i;t<=a;t+=o)r.beginPath(),r.moveTo(e,t),r.lineTo(n,t),r.stroke();r.restore(),r.fillStyle=`#f2d9a8`,r.beginPath(),r.arc(x(cy.x+140),S(cy.z-110),2.5,0,Math.PI*2),r.fill()}{let e=x(sy.x),n=S(sy.z),i=sy.runwayHalfLen/ay*t;r.strokeStyle=`rgba(240,226,196,0.9)`,r.lineWidth=Math.max(1.2,38/ay*t),r.beginPath(),r.moveTo(e,n-i),r.lineTo(e,n+i),r.stroke()}{let e=r.getImageData(0,0,t,t);for(let n=0;n<e.data.length;n+=4){let r=n/4%t,i=Math.floor(n/4/t),a=(Math.sin(r*1.7+i*.9)*.5+Math.sin(r*.31-i*1.3)*.5)*2.2+(Math.random()-.5)*3.6;e.data[n]=J(e.data[n]+a,0,255),e.data[n+1]=J(e.data[n+1]+a,0,255),e.data[n+2]=J(e.data[n+2]+a*.9,0,255)}r.putImageData(e,0,0)}return r.strokeStyle=`rgba(201,164,106,0.35)`,r.lineWidth=2,r.strokeRect(6,6,t-12,t-12),r.strokeStyle=`rgba(238,233,221,0.12)`,r.lineWidth=1,r.strokeRect(12,12,t-24,t-24),n}function f4(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new go;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=p4(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=p4(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function p4(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new eo(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function m4(e,t,n){let r=e.index?e.toNonIndexed():e;n&&r.applyMatrix4(n);let i=new U(t),a=r.attributes.position.count,o=new Float32Array(a*3);for(let e=0;e<a;e++)o[e*3]=i.r,o[e*3+1]=i.g,o[e*3+2]=i.b;return r.setAttribute(`color`,new eo(o,3)),r.attributes.uv&&r.deleteAttribute(`uv`),r}var h4=(e,t,n,r=1,i=1,a=1,o=0,s=0,c=0)=>new dr().compose(new H(e,t,n),new hn().setFromEuler(new xr(o,s,c)),new H(r,i,a));function g4(e){let t=f4(e,!1);if(!t)throw Error(`geometry merge failed`);return t.computeBoundingSphere(),t.computeBoundingBox(),t}function _4(){let e=[];return e.push(m4(new K(.24,.42,5.4,5),`#5a4030`,h4(0,2.7,0))),e.push(m4(new wl(2.85,4.8,7),`#2f5a3c`,h4(0,5.1,0,1,1,1,0,.3,0))),e.push(m4(new wl(2.2,4,7),`#376845`,h4(0,7.2,0,1,1,1,0,.9,0))),e.push(m4(new wl(1.5,3.4,7),`#437a50`,h4(0,9.1,0,1,1,1,0,.1,0))),g4(e)}function v4(){let e=[];return e.push(m4(new K(.3,.56,5.2,6),`#5c4330`,h4(0,2.6,0))),e.push(m4(new K(.14,.24,2.8,5),`#5c4330`,h4(.9,4.8,.2,1,1,1,0,0,-.65))),e.push(m4(new K(.12,.22,2.6,5),`#5c4330`,h4(-.8,4.9,-.3,1,1,1,.2,0,.6))),e.push(m4(new uf(2.9,1),`#3b7338`,h4(0,6.6,0,1.05,.82,1.05,.2,.4,0))),e.push(m4(new uf(2.15,1),`#4b8840`,h4(1.75,5.75,.6,1,.88,1,.5,.8,.2))),e.push(m4(new uf(2.05,1),`#356a35`,h4(-1.55,6.05,-.8,1,.86,1,.1,.2,.4))),e.push(m4(new uf(1.65,1),`#5a9845`,h4(.2,8.15,.3,1,.85,1,.4,.1,.1))),e.push(m4(new uf(1.45,0),`#2f6435`,h4(-1,5.1,1.35,1,.8,1,.4,1.1,.2))),g4(e)}function y4(e,t,n,r,i,a=5){let o=t.clone().sub(e),s=new K(r,n,o.length(),a),c=new hn().setFromUnitVectors(new H(0,1,0),o.clone().normalize()),l=e.clone().add(t).multiplyScalar(.5);return m4(s,i,new dr().compose(l,c,new H(1,1,1)))}function b4(){let e=[],t=[];for(let e=0;e<=5;e++){let n=e/5;t.push(new H(1.9*n*n,n*6.8,.35*n*n))}for(let n=0;n<5;n++){let r=.34-n*.035,i=.34-(n+1)*.035;e.push(y4(t[n],t[n+1],r,i,n%2?`#8a6b48`:`#755a3d`,6))}let n=t[5];for(let t=0;t<8;t++){let r=new df(5,1.35,7,1),i=r.attributes.position;for(let e=0;e<i.count;e++){let t=i.getX(e),n=i.getY(e),r=(t+2.5)/5,a=n*(Math.sin(r**.65*Math.PI)*.62+.1)*2-2.2*r**2.1+.85*r;i.setY(e,a),i.setZ(e,Math.abs(n)*.28*(1-r))}r.computeVertexNormals();let a=m4(r,t%2==0?`#4d8f3d`:`#67a64a`),o=h4(n.x,n.y,n.z,1,1,1,0,t/8*Math.PI*2+.3,0);a.applyMatrix4(o),e.push(a)}return e.push(m4(new uf(.34,0),`#5e4a2c`,h4(n.x+.2,n.y-.35,n.z+.15))),e.push(m4(new uf(.3,0),`#6a5331`,h4(n.x-.25,n.y-.4,n.z-.1))),g4(e)}function x4(){let e=[];return e.push(m4(new K(.12,.22,1.3,5),`#6a5038`,h4(0,.65,0))),e.push(m4(new uf(1.35,1),`#7b8a4c`,h4(0,1.75,0,1.15,.8,1,.2,0,0))),e.push(m4(new uf(.95,1),`#939a56`,h4(.95,1.4,.35,1,.8,1,.4,.3,0))),e.push(m4(new uf(.8,0),`#657847`,h4(-.8,1.25,-.3,1,.8,1,0,.9,0))),g4(e)}function S4(){let e=[];return e.push(m4(new K(.36,.46,5.6,7),`#4f7a4b`,h4(0,2.8,0))),e.push(m4(new ff(.36,7,4),`#4f7a4b`,h4(0,5.6,0,1,.7,1))),e.push(m4(new K(.24,.28,1.5,6),`#4a7347`,h4(1.2,2.9,0,1,1,1,0,0,Math.PI/2))),e.push(m4(new K(.22,.26,2.6,6),`#538050`,h4(1.86,4,0))),e.push(m4(new ff(.22,6,4),`#538050`,h4(1.86,5.3,0,1,.7,1))),e.push(m4(new K(.2,.25,1.25,6),`#4a7347`,h4(-1,3.65,0,1,1,1,0,0,Math.PI/2))),e.push(m4(new K(.2,.23,2.2,6),`#578556`,h4(-1.56,4.55,0))),e.push(m4(new ff(.2,6,4),`#578556`,h4(-1.56,5.65,0,1,.7,1))),g4(e)}function C4(){return{material:new Tf({vertexColors:!0,roughness:.9,metalness:0,side:2}),geos:{pine:_4(),broadleaf:v4(),palm:b4(),shrub:x4(),cactus:S4()}}}function w4(e){let t=new Tf({vertexColors:!0,roughness:.94,metalness:0,dithering:!0});return t.onBeforeCompile=t=>{t.uniforms.uDetailTex={value:e},t.vertexShader=`attribute vec4 aMat;
varying vec3 vWPos;
varying vec4 vMat;
`+t.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
         vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
         vMat = aMat;`),t.fragmentShader=`uniform sampler2D uDetailTex;
varying vec3 vWPos;
varying vec4 vMat;
`+t.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
         vec2 wuv = vWPos.xz;
         vec4 nA = texture2D(uDetailTex, wuv * 0.0125);
         vec4 nB = texture2D(uDetailTex, wuv * 0.067);
         vec4 nC = texture2D(uDetailTex, vWPos.xy * 0.052 + vWPos.zz * 0.031 + 0.37);
         float wG = clamp(vMat.x, 0.0, 1.0);
         float wR = clamp(vMat.y, 0.0, 1.0);
         float wS = clamp(vMat.z, 0.0, 1.0);
         float wW = clamp(vMat.w, 0.0, 1.0);
         float organic = (nA.g - 0.5) * 0.38 + (nB.r - 0.5) * 0.28 + (nA.b - 0.5) * 0.16;
         vec3 tinted = diffuseColor.rgb * (1.0 + organic * wG);
         // macro land tint: sun-bleached meadows vs. deeper moors at 250-750 m scales
         vec4 nM = texture2D(uDetailTex, wuv * 0.00135 + vec2(0.17, 0.43));
         vec4 nD = texture2D(uDetailTex, wuv * 0.0041 + vec2(0.61, 0.11));
         float macro = (nM.b - 0.5) * 0.7 + (nD.g - 0.5) * 0.45;
         vec3 warmTint = vec3(1.09, 1.015, 0.83);
         vec3 coolTint = vec3(0.86, 0.985, 1.0);
         vec3 macroTint = mix(coolTint, warmTint, smoothstep(0.34, 0.68, nM.a * 0.55 + nD.b * 0.45));
         float wLand = clamp(wG + wS * 0.7, 0.0, 1.0);
         tinted *= mix(vec3(1.0), macroTint, wLand * 0.78);
         tinted *= 1.0 + macro * 0.22 * wLand;
         // fine turf grain so the near field never looks like flat vinyl
         float fine = texture2D(uDetailTex, wuv * 0.31).r - 0.5;
         tinted *= 1.0 + fine * 0.13 * wG;
         // forest floor clumps / dappled canopy shadow feel
         tinted *= mix(1.0, 0.86 + 0.28 * nB.g, wG * 0.55);
         // stratified rock on slopes
         float rockMix = (0.72 + 0.56 * nC.b) * (0.84 + 0.32 * nA.r);
         float strata = sin(vWPos.y * 0.11 + nA.b * 9.0 + nC.g * 5.5 + nB.g * 2.0) * 0.5 + 0.5;
         tinted *= mix(1.0, rockMix, wR);
         tinted *= mix(1.0, 0.8 + 0.4 * strata, wR * 0.78);
         // wind ripples in sand
         float ripple = sin((wuv.x * 0.74 + wuv.y * 0.67) * 0.21 + nA.b * 11.0 + nB.g * 5.0) * 0.5 + 0.5;
         tinted *= mix(1.0, 0.9 + 0.2 * ripple, wS * 0.75);
         tinted *= mix(1.0, 0.92 + 0.17 * nB.g, wS);
         // snow: blue crease tint + tiny glints
         float ice = (nA.r - 0.5) * 0.15 + (nC.r - 0.5) * 0.11;
         tinted += vec3(ice * 0.62, ice * 0.8, ice * 1.12) * wW;
         float glint = smoothstep(0.965, 0.995, nB.r * 0.55 + nC.a * 0.6) * wW * 0.42;
         tinted += vec3(glint);
         diffuseColor.rgb = max(tinted, vec3(0.0));
        `)},t.customProgramCacheKey=()=>`skybound-terrain-v4`,t}var T4=[{n:40,skirt:70},{n:20,skirt:110},{n:10,skirt:170}],E4=13600,e3=14300,t3=class{group=new fi;material;chunks=new Map;vegAssets;quality=2;lastLodX=1/0;lastLodZ=1/0;lastVegX=1/0;lastVegZ=1/0;buildCursor=0;frameRebuilds=3;vegRadius=5e3;shadowOn=!0;stats={loaded:0,high:0,medium:0,low:0,trees:0,pending:0,triangles:0};onStats;constructor(e,t,n){this.group.name=`terrain-chunks`,e.add(this.group),this.material=w4(t),this.material.side=2,this.vegAssets=C4(),this.quality=n,this.applyQuality(n)}applyQuality(e){this.quality=e,this.vegRadius=e>=2?5200:e===1?4e3:2600,this.shadowOn=e>=2;for(let t of this.chunks.values()){t.mesh&&(t.mesh.castShadow=this.shadowOn,t.mesh.receiveShadow=e>=1);for(let n of t.vegMeshes)n.castShadow=e>=2,n.receiveShadow=e>=1}this.lastVegX=1/0,this.lastVegZ=1/0}key(e,t){return`${e},${t}`}prime(e,t,n){let r=[];for(let n=0;n<24;n++)for(let i=0;i<24;i++){let a=-iy+(i+.5)*oy,o=-iy+(n+.5)*oy,s=Math.hypot(a-e,o-t);s<E4&&r.push({ix:i,iz:n,d:s})}r.sort((e,t)=>e.d-t.d);let i=0;for(let e of r){let t=this.lodForDistance(e.d),a=this.ensureChunk(e.ix,e.iz);this.buildChunk(a,t),i++,n&&i%24==0&&n(i/r.length)}for(let n of this.chunks.values())Math.hypot(n.cx-e,n.cz-t)<this.vegRadius+300&&this.populateVegetation(n);this.trimFar(e,t,!0),this.lastLodX=1/0,this.lastVegX=1/0,this.recount()}lodForDistance(e){return e<1750?0:e<4400?1:2}ensureChunk(e,t){let n=this.key(e,t),r=this.chunks.get(n);return r||(r={key:n,ix:e,iz:t,cx:-iy+(e+.5)*oy,cz:-iy+(t+.5)*oy,lod:-1,mesh:null,geometry:null,vegActive:!1,vegMeshes:[]},this.chunks.set(n,r)),r}update(e,t,n){let r=Math.hypot(e-this.lastLodX,t-this.lastLodZ),i=Math.hypot(e-this.lastVegX,t-this.lastVegZ);(r>45||i>90)&&(this.loadNewAround(e,t),this.trimFar(e,t,!1)),r>40&&(this.lastLodX=e,this.lastLodZ=t,this.planRebuilds(e,t));let a=this.frameRebuilds;if(a>0){let n=[];for(let r of this.chunks.values())r.desiredLod!==void 0&&r.desiredLod!==r.lod&&n.push({c:r,d:Math.abs(r.cx-e)+Math.abs(r.cz-t)});if(n.length){n.sort((e,t)=>e.d-t.d);for(let{c:e}of n){if(a--<=0)break;this.buildChunk(e,e.desiredLod),e.desiredLod=void 0}}}i>80&&(this.lastVegX=e,this.lastVegZ=t,this.updateVegetation(e,t)),this._statTimer-=n,this._statTimer<=0&&(this._statTimer=.5,this.recount())}_statTimer=.5;loadNewAround(e,t){let n=Math.ceil(E4/oy)+1,r=Math.floor((e+iy)/oy),i=Math.floor((t+iy)/oy),a=[];for(let o=-n;o<=n;o++)for(let s=-n;s<=n;s++){let n=r+s,c=i+o;if(n<0||c<0||n>=24||c>=24)continue;let l=this.key(n,c);if(this.chunks.has(l))continue;let u=-iy+(n+.5)*oy,d=-iy+(c+.5)*oy,f=Math.hypot(u-e,d-t);f<E4&&a.push({ix:n,iz:c,d:f})}if(!a.length)return;a.sort((e,t)=>e.d-t.d);let o=4;for(let e of a){let t=this.ensureChunk(e.ix,e.iz);o-->0?this.buildChunk(t,this.lodForDistance(e.d)):t.desiredLod=this.lodForDistance(e.d)}}trimFar(e,t,n){for(let[n,r]of this.chunks){let i=Math.hypot(r.cx-e,r.cz-t);i>e3?(this.disposeChunkVisuals(r),this.chunks.delete(n)):r.vegActive&&i>this.vegRadius+500&&this.clearVegetation(r)}}planRebuilds(e,t){for(let n of this.chunks.values()){let r=Math.hypot(n.cx-e,n.cz-t),i=this.lodForDistance(r);n.lod===0&&r<2050?i=0:n.lod===1&&r<4700&&r>=2050?i=1:n.lod===1&&r<1500?i=0:n.lod===2&&r<4e3&&(i=1),n.desiredLod=n.lod===-1?i:i===n.lod?void 0:i}}disposeChunkVisuals(e){this.clearVegetation(e),e.mesh&&=(this.group.remove(e.mesh),null),e.geometry&&=(e.geometry.dispose(),null),e.lod=-1}buildChunk(e,t){e.mesh&&=(this.group.remove(e.mesh),null),e.geometry&&=(e.geometry.dispose(),null);let n=n3(e.ix,e.iz,t);e.geometry=n,e.lod=t;let r=new W(n,this.material);r.name=`chunk_${e.key}`,r.matrixAutoUpdate=!1,r.frustumCulled=!0,r.castShadow=this.shadowOn,r.receiveShadow=this.quality>=1,r.renderOrder=0,this.group.add(r),e.mesh=r,e.desiredLod=void 0,e.vegActive}updateVegetation(e,t){for(let n of this.chunks.values()){let r=Math.hypot(n.cx-e,n.cz-t);!n.vegActive&&r<this.vegRadius?this.populateVegetation(n):n.vegActive&&r>this.vegRadius+500&&this.clearVegetation(n)}}clearVegetation(e){for(let t of e.vegMeshes)this.group.remove(t),t.dispose();e.vegMeshes=[],e.vegActive=!1}populateVegetation(e){if(e.vegActive)return;e.vegActive=!0;let t=-iy+e.ix*oy,n=-iy+e.iz*oy,r=vy(((e.ix+7)*73856093^(e.iz+13)*19349663)>>>0),i=o4(e.cx,e.cz);if(i===`city`||i===`ocean`&&!this.nearIsland(e.cx,e.cz,1.8))return;let a=E2(),o={pine:[],broadleaf:[],palm:[],shrub:[],cactus:[]},s=i===`rain`||i===`ocean`?8:i===`snow`?6:i===`grass`?5:i===`desert`?4:5;for(let e=0;e<s;e++)for(let c=0;c<s;c++){let l=t+(c+.15+.7*r())/s*oy,u=n+(e+.15+.7*r())/s*oy,d=r(),f=r(),p=r(),m=r()*Math.PI*2,h=r(),g=r(),_=r(),v=(l-sy.x)/620,y=(u-sy.z)/920;if(v*v+y*y<1.05)continue;let b=(l-cy.x)/(cy.rx+40),x=(u-cy.z)/(cy.rz+40);if(b*b+x*x<1||u>-2950&&u<2550&&Y(-2950,-2350,u)*(1-Y(1850,2550,u))>.15&&Math.abs(l-m2(u))<h2(u)*1.26)continue;let S=!1;for(let e of a)if(Math.hypot(l-e.x,u-e.z)<e.r*1.12){S=!0;break}if(S)continue;let C=l-f2.ux,w=u-f2.uz;if(Math.hypot(C,w)<575||Math.hypot(l-f2.poolX,u-f2.poolZ)<f2.poolR*1.22||Math.hypot(l-ly.x,u-ly.z)<440)continue;let T=e4(l,u);if(T<3)continue;let E=e4(l+5,u)-e4(l-5,u),D=e4(l,u+5)-e4(l,u-5),O=Math.hypot(E,D)/10,k=this.islandAt(l,u,1.08),A=i,j=null,M=1,N=1,P=[1,1,1];if(k){if(k.cliff){if(T<255||O>.3||d>.36)continue;j=d<.12?`pine`:`shrub`,M=.8+f*.7,N=M,P=[.85,.95,.86]}else{if(O>.5)continue;if(T<8){if(d>.34)continue;j=`palm`,M=.75+f*.55,N=M,P=[.96,1,.9]}else{if(d>.8)continue;j=d<.36?`palm`:d<.82?`broadleaf`:`shrub`,M=(j===`broadleaf`?.75:.82)+f*(j===`broadleaf`?.65:.45),N=M,P=j===`shrub`?[1.06,1.04,.85]:[.94,1.05,.92]}}}else if(A===`snow`){if(T>780+(X(l*.002,u*.002,2,911)-.5)*260||d>(A===`snow`?.52:.2)||O>.58)continue;j=`pine`,M=.75+f*.72,N=M*(.9+p*.3),P=[.8,.93,.95]}else if(A===`rain`){if(d>.84||O>.58)continue;j=g<.12&&T<420?`palm`:`broadleaf`,M=j===`broadleaf`?.95+f*.75:.82+f*.4,N=j===`broadleaf`?M*(.9+p*.35):M,P=[.85+_*.16,1+_*.05,.82+h*.14]}else if(A===`grass`){if(d>.22+Y(.42,.68,X(l*.0035+4.1,u*.0035-2.2,2,921))*.55||O>.5)continue;let e=g;(j=e<.5?`broadleaf`:e<.72?`pine`:`shrub`)==`broadleaf`&&T>300&&(j=`pine`),M=j===`shrub`?.8+f*.6:.78+f*.62,N=j===`broadleaf`?M*(.9+p*.25):M,P=j===`shrub`?[.95+_*.12,1,.82+h*.12]:[.88+h*.14,.95+_*.1,.82+_*.12]}else if(A===`desert`){if(d>.42||O>.5)continue;j=g<.4?`cactus`:`shrub`,M=j===`cactus`?.65+f*.5:.7+f*.65,N=M,P=j===`cactus`?[.86,.95,.86]:[1.08,1.02,.82]}else continue;if(!j||n4(l,u)!==null&&T<2.5)continue;let ee=T-.15;o[j].push({x:l,y:ee,z:u,s:M,sy:N/M,rot:m,tiltX:(_-.5)*.06,tiltZ:(h-.5)*.06,tint:P})}let c=new U;for(let t of Object.keys(o)){let n=o[t];if(!n.length)continue;let r=new _c(this.vegAssets.geos[t],this.vegAssets.material,n.length),i=new di;for(let e=0;e<n.length;e++){let t=n[e];i.position.set(t.x,t.y,t.z),i.rotation.set(t.tiltX,t.rot,t.tiltZ),i.scale.set(t.s,t.sy,t.s),i.updateMatrix(),r.setMatrixAt(e,i.matrix),c.setRGB(t.tint[0],t.tint[1],t.tint[2]),r.setColorAt(e,c)}r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.castShadow=this.quality>=2,r.receiveShadow=this.quality>=1,r.frustumCulled=!0,r.computeBoundingSphere(),r.name=`veg_${t}_${e.key}`,this.group.add(r),e.vegMeshes.push(r)}}islandAt(e,t,n){for(let r of Ty)if(Math.hypot(e-r.x,t-r.z)<r.r*n)return r;return null}nearIsland(e,t,n){return this.islandAt(e,t,n)!==null}recount(){let e=this.stats;e.loaded=e.high=e.medium=e.low=e.trees=e.pending=e.triangles=0;for(let t of this.chunks.values()){e.loaded++,t.lod===0?e.high++:t.lod===1?e.medium++:t.lod===2&&e.low++,t.desiredLod!==void 0&&t.desiredLod!==t.lod&&e.pending++;for(let n of t.vegMeshes)e.trees+=n.count;t.geometry&&(e.triangles+=(t.geometry.index?t.geometry.index.count:t.geometry.attributes.position.count)/3)}this.onStats?.()}};function n3(e,t,n){let r=T4[n],i=r.n,a=r.skirt,o=i+3,s=oy/i,c=-iy+e*oy,l=-iy+t*oy,u=o*o,d=new Float32Array(u),f=new Float32Array(u*3),p=new Float32Array(u*3),m=new Float32Array(u*4),h=new Float32Array(u*3);for(let e=0;e<o;e++){let t=l+J(e-1,0,i)*s;for(let n=0;n<o;n++){let r=c+J(n-1,0,i)*s,a=e*o+n;d[a]=e4(r,t)}}for(let e=0;e<o;e++){let t=l+J(e-1,0,i)*s,n=J(e,1,i+1),r=e===0||e===o-1;for(let l=0;l<o;l++){let u=c+J(l-1,0,i)*s,g=J(l,1,i+1),_=r||l===0||l===o-1,v=e*o+l,y=d[n*o+g],b=d[v],x=d[n*o+Math.max(1,g-1)],S=d[n*o+Math.min(i+1,g+1)],C=d[Math.max(1,n-1)*o+g],w=d[Math.min(i+1,n+1)*o+g],T=x-S,E=2*s,D=C-w,O=Math.hypot(T,E,D)||1;T/=O,D/=O;let k=E/O;f[v*3]=u,f[v*3+1]=_?y-a:b,f[v*3+2]=t,h[v*3]=T,h[v*3+1]=k,h[v*3+2]=D;let A=i4(u,t,y,T,k,D);p[v*3]=A.r,p[v*3+1]=A.g,p[v*3+2]=A.b,m[v*4]=A.grass,m[v*4+1]=A.rock,m[v*4+2]=A.sand,m[v*4+3]=A.snow}}let g=(o-1)*(o-1),_=new Uint32Array(g*6),v=0;for(let e=0;e<o-1;e++)for(let t=0;t<o-1;t++){let n=e*o+t,r=n+1,i=n+o,a=i+1;_[v++]=n,_[v++]=i,_[v++]=r,_[v++]=r,_[v++]=i,_[v++]=a}let y=new go;return y.setAttribute(`position`,new eo(f,3)),y.setAttribute(`normal`,new eo(h,3)),y.setAttribute(`color`,new eo(p,3)),y.setAttribute(`aMat`,new eo(m,4)),y.setIndex(new eo(_,1)),y.computeBoundingSphere(),y.computeBoundingBox(),y}function r3(e,t,n,r){let i=Math.floor(e),a=Math.floor(t),o=e-i,s=t-a,c=o*o*o*(o*(o*6-15)+10),l=s*s*s*(s*(s*6-15)+10),u=(e,t)=>(e%t+t)%t,d=_y(u(i,n),u(a,n),r),f=_y(u(i+1,n),u(a,n),r),p=_y(u(i,n),u(a+1,n),r),m=_y(u(i+1,n),u(a+1,n),r);return d+(f-d)*c+(p-d)*l+(d-f-p+m)*c*l}function i3(e,t,n,r,i){let a=.5,o=0,s=0,c=n;for(let n=0;n<r;n++)o+=a*r3(e*c,t*c,c,i+n*97),s+=a,a*=.5,c*=2;return o/s}function a3(t=256){let n=new Uint8Array(t*t*4);for(let e=0;e<t;e++)for(let r=0;r<t;r++){let i=r/t,a=e/t,o=i3(i,a,16,4,901),s=i3(i,a,6,4,902),c=i3(i,a,3,3,903),l=i3(i,a,8,3,904),u=J(1-Math.abs(l*2-1)*1.6,0,1),d=(e*t+r)*4;n[d]=Math.round(J(o*1.2-.1,0,1)*255),n[d+1]=Math.round(J(s*1.25-.12,0,1)*255),n[d+2]=Math.round(J(c*1.3-.15,0,1)*255),n[d+3]=Math.round(u*255)}let r=new cc(n,t,t,w,l);return r.wrapS=r.wrapT=e,r.minFilter=c,r.magFilter=o,r.generateMipmaps=!0,r.colorSpace=``,r.needsUpdate=!0,r}function o3(t=256){let n=new Uint8Array(t*t*4),r=[[3,5,2311],[6,4,2312],[12,3,2313],[5,4,2314]];for(let e=0;e<4;e++){let[i,a,o]=r[e],s=new Float32Array(t*t),c=1/0,l=-1/0;for(let e=0;e<t;e++){let n=e/t;for(let r=0;r<t;r++){let u=i3(r/t,n,i,a,o);s[e*t+r]=u,u<c&&(c=u),u>l&&(l=u)}}let u=1/Math.max(1e-5,l-c);for(let r=0;r<t*t;r++)n[r*4+e]=Math.round(J((s[r]-c)*u,0,1)*255)}let i=new cc(n,t,t,w,l);return i.wrapS=i.wrapT=e,i.minFilter=c,i.magFilter=o,i.generateMipmaps=!0,i.colorSpace=``,i.needsUpdate=!0,i}function s3(e=256,n=1){let r=document.createElement(`canvas`);r.width=r.height=e;let i=r.getContext(`2d`),a=i.createImageData(e,e),s=n*9301+49297,l=()=>(s=s*1664525+0x3c6ef35f>>>0)/4294967296,u=[];for(let e=0;e<7;e++){let t=e/6,n=.25+t*.5+(l()-.5)*.05,r=.57+(l()-.5)*.04-Math.sin(t*Math.PI)*.04;u.push([n,r,.125+l()*.06,.95])}for(let e=0;e<10;e++){let e=l()*Math.PI*2,t=l()**.8*.2;u.push([.5+Math.cos(e)*t,.45+Math.sin(e)*t*.6,.095+l()*.11,.88+l()*.22])}u.push([.5,.49,.3,1.18]);for(let t=0;t<e;t++)for(let r=0;r<e;r++){let i=(r+.5)/e,o=(t+.5)/e,s=0;for(let[e,t,n,r]of u){let a=Math.hypot(i-e,(o-t)*1.16)/n;s=Math.max(s,(1-Y(.22,1,a))*r)}s*=1-Y(.6,.86,o)*.9;let c=X(i*6+n*3.1,o*6-n*1.7,4,n+31),l=X(i*15-n*1.3,o*15+n*2.1,3,n+57),d=s*(.66+c*.52+l*.22)-.085;d=Y(.03,.58,d);let f=Math.hypot(i-.5,(o-.52)*1.06)*2;d*=1-Y(.8,.98,f);let p=.34+(1-o)*.56+(c-.5)*.42+(l-.5)*.16-(1-s)*.12;p=J(p,0,1);let m=(t*e+r)*4;a.data[m]=Math.round(p*255),a.data[m+1]=Math.round(J(p*.97+.02,0,1)*255),a.data[m+2]=Math.round(J(p*.92+.05,0,1)*255),a.data[m+3]=Math.round(d*255)}i.putImageData(a,0,0);let d=new vl(r);return d.colorSpace=``,d.wrapS=d.wrapT=t,d.minFilter=c,d.magFilter=o,d.needsUpdate=!0,d}function c3(e=128,t=.15){let n=document.createElement(`canvas`);n.width=n.height=e;let r=n.getContext(`2d`),i=r.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);i.addColorStop(0,`rgba(255,255,255,1)`),i.addColorStop(t,`rgba(255,255,255,0.92)`),i.addColorStop(.38,`rgba(255,255,255,0.36)`),i.addColorStop(.68,`rgba(255,255,255,0.09)`),i.addColorStop(1,`rgba(255,255,255,0)`),r.fillStyle=i,r.fillRect(0,0,e,e);let a=new vl(n);return a.colorSpace=``,a.needsUpdate=!0,a}function l3(e=128,t=4){let n=document.createElement(`canvas`);n.width=n.height=e;let r=n.getContext(`2d`),i=r.createImageData(e,e);for(let n=0;n<e;n++)for(let r=0;r<e;r++){let a=(r+.5)/e,o=(n+.5)/e,s=Math.hypot(a-.5,o-.5)*2,c=X(a*4+t,o*4-t,4,t),l=J((1-Y(.1,1,s+(.5-c)*.7))*(.55+c*.6),0,1),u=(n*e+r)*4;i.data[u]=i.data[u+1]=i.data[u+2]=255,i.data[u+3]=Math.round(l*255)}r.putImageData(i,0,0);let a=new vl(n);return a.colorSpace=``,a.needsUpdate=!0,a}function u3(e=`SKYBOUND S-1`){let t=document.createElement(`canvas`);t.width=1024,t.height=300;let n=t.getContext(`2d`),r=t=>{let r=n.createLinearGradient(0,0,0,300);r.addColorStop(0,`#161c24`),r.addColorStop(1,`#090c11`),n.fillStyle=r,n.fillRect(0,0,1024,300),n.strokeStyle=`rgba(255,255,255,0.07)`,n.lineWidth=2,n.strokeRect(4,4,1016,292);let i=(e,t,r,i,a)=>{let o=n.createRadialGradient(e-r*.3,t-r*.3,r*.1,e,t,r);o.addColorStop(0,`#1d2a39`),o.addColorStop(1,`#070a10`),n.fillStyle=o,n.beginPath(),n.arc(e,t,r,0,Math.PI*2),n.fill(),n.strokeStyle=`#7e8fa3`,n.lineWidth=5,n.beginPath(),n.arc(e,t,r,0,Math.PI*2),n.stroke(),n.strokeStyle=`rgba(220,235,255,0.55)`,n.lineWidth=2;for(let i=0;i<24;i++){let a=i/24*Math.PI*2,o=r-(i%3==0?20:12);n.beginPath(),n.moveTo(e+Math.cos(a)*o,t+Math.sin(a)*o),n.lineTo(e+Math.cos(a)*(r-8),t+Math.sin(a)*(r-8)),n.stroke()}n.fillStyle=`#e8f1ff`,n.textAlign=`center`,n.font=`600 30px "Segoe UI", sans-serif`,n.fillText(a,e,t+r*.46),n.fillStyle=`#8fa3bb`,n.font=`500 18px "Segoe UI", sans-serif`,n.fillText(i,e,t+r+26)};i(90,140,76,`AIRSPEED km/h`,Math.round(t.speed).toString().padStart(3,`0`)),i(934,140,76,`ALTITUDE m`,Math.round(t.alt).toString()),i(268,142,56,`HDG`,Math.round(t.hdg).toString().padStart(3,`0`)),i(756,142,56,`THR %`,Math.round(t.throttle*100).toString()),i(648,148,46,`V/S`,(t.vs>=0?`+`:``)+t.vs.toFixed(1)),n.save(),n.beginPath(),n.arc(512,138,100,0,Math.PI*2),n.clip(),n.translate(512,138),n.rotate(-t.roll);let a=2.5;n.translate(0,t.pitch*57.3*a),n.fillStyle=`#2c7fbe`,n.fillRect(-200,-300,400,300),n.fillStyle=`#8b5a2b`,n.fillRect(-200,0,400,300),n.strokeStyle=`rgba(255,255,255,0.9)`,n.lineWidth=3,n.beginPath(),n.moveTo(-200,0),n.lineTo(200,0),n.stroke(),n.lineWidth=2,n.strokeStyle=`rgba(255,255,255,0.65)`;for(let e=-30;e<=30;e+=10){if(e===0)continue;let t=-e*57.3*a;n.beginPath(),n.moveTo(-34,t),n.lineTo(34,t),n.stroke()}n.restore(),n.strokeStyle=`#c8d6e8`,n.lineWidth=6,n.beginPath(),n.arc(512,138,100,0,Math.PI*2),n.stroke(),n.strokeStyle=`#ffb84d`,n.lineWidth=5,n.lineCap=`round`,n.beginPath(),n.moveTo(456,138),n.lineTo(494,138),n.lineTo(504,148),n.moveTo(568,138),n.lineTo(530,138),n.lineTo(520,148),n.stroke(),n.fillStyle=`#ffb84d`,n.beginPath(),n.arc(512,138,5,0,Math.PI*2),n.fill(),n.fillStyle=`#0d1218`,n.fillRect(360,248,304,34),n.strokeStyle=`rgba(255,255,255,0.1)`,n.strokeRect(360,248,304,34),n.fillStyle=t.throttle>.85?`#ffb84d`:`#6fe3b0`,n.font=`600 18px "Segoe UI", sans-serif`,n.textAlign=`center`,n.fillText(t.throttle>.85?`${e} · 加力`:`${e} · 巡航`,512,271),n.fillStyle=`#3c4a5a`,n.fillRect(1010,26,6,196)};return r({speed:0,alt:0,hdg:0,pitch:0,roll:0,vs:0,throttle:0}),{canvas:t,redraw:r}}var d3=1.32;function f3(e,t=24,n=2.25){let r=[],i=e.length;for(let t=0;t<i-1;t++){let n=e[Math.max(0,t-1)],a=e[t],o=e[t+1],s=e[Math.min(i-1,t+2)];for(let e=0;e<4;e++){let t=e/4,i=t*t,c=i*t,l=(e,n,r,a)=>.5*(2*n+(-e+r)*t+(2*e-5*n+4*r-a)*i+(-e+3*n-3*r+a)*c);r.push({z:l(n.z,a.z,o.z,s.z),w:Math.max(.02,l(n.w,a.w,o.w,s.w)),h:Math.max(.02,l(n.h,a.h,o.h,s.h)),y:l(n.y,a.y,o.y,s.y)})}}r.push(e[i-1]);let a=r.length,o=[],s=[],c=[],l=t+1;for(let e=0;e<a;e++){let i=r[e];for(let e=0;e<=t;e++){let r=e/t*Math.PI*2,a=Math.cos(r),c=Math.sin(r),l=Math.sign(a)*Math.abs(a)**(2/n),u=Math.sign(c)*Math.abs(c)**(2/n);o.push(l*i.w,i.y+u*i.h,i.z),s.push(e/t,(i.z+5)/10)}}for(let e=0;e<a-1;e++)for(let n=0;n<t;n++){let t=e*l+n,r=t+1,i=t+l,a=i+1;c.push(t,i,r,r,i,a)}let u=new go;return u.setAttribute(`position`,new ro(o,3)),u.setAttribute(`uv`,new ro(s,2)),u.setIndex(c),u.computeVertexNormals(),u}function p3(e){let{side:t,rootX:n,halfSpan:r,rootChord:i,tipChord:a,rootLeZ:o,sweep:s,dihedral:c,thickness:l,yBase:u}=e,d=e.spanSteps??10,f=e.ring??16,p=[],m=[];for(let e=0;e<=d;e++){let m=e/d,h=n+(r-n)*m,g=i+(a-i)*m,_=o-s*m,v=u+c*h;for(let e=0;e<f;e++){let n=e/f*Math.PI*2,r=-Math.cos(n)*.5*g,i=.018*g*Math.sin(Math.PI*J(.15+.7*(1-Math.cos(n))*.5,0,1)),a=l*(1-.25*m),o=Math.sin(n)*a*g*(.5+.28*(1-Math.cos(n))*.5)+i;p.push(t*h,v+o,_+g*.5+r)}}for(let e=0;e<d;e++)for(let n=0;n<f;n++){let r=e*f+n,i=e*f+(n+1)%f,a=(e+1)*f+n,o=(e+1)*f+(n+1)%f;t>0?m.push(r,a,i,i,a,o):m.push(r,i,a,i,o,a)}for(let e of[0,d]){let l=p.length/3,h=e/d,g=n+(r-n)*h,_=i+(a-i)*h,v=o-s*h;p.push(t*g,u+c*g,v+_*.5);for(let t=0;t<f;t++){let n=e*f+t,r=e*f+(t+1)%f;e===0?m.push(l,r,n):m.push(l,n,r)}}let h=new go;return h.setAttribute(`position`,new ro(p,3)),h.setIndex(m),h.computeVertexNormals(),h}function m3(e,t,n,r,i=.014){let a=e.halfSpan-e.rootX,o=(e,t,n)=>e+(t-e)*n;return p3({side:t,rootX:e.rootX+a*n,halfSpan:e.rootX+a*r,rootChord:o(e.rootChord,e.tipChord,n),tipChord:o(e.rootChord,e.tipChord,r),rootLeZ:e.rootLeZ-e.sweep*n,sweep:e.sweep*(r-n),dihedral:e.dihedral,thickness:e.thickness*(1-.25*n)+i,yBase:e.yBase,spanSteps:3,ring:e.ring??16})}function h3(e,t,n,r=!0,i=!1){let a=new W(t,n);return a.castShadow=r,a.receiveShadow=i,e.add(a),a}function g3(e,t,n,r,i,a){let o=new H().subVectors(n,t),s=new W(new K(i,r,o.length(),8,1),a);return s.position.copy(t).addScaledVector(o,.5),s.quaternion.setFromUnitVectors(new H(0,1,0),o.normalize()),s.castShadow=!0,e.add(s),s}function _3(e,t,n=.085,r=.018){let i=new sf(t,{depth:n,bevelEnabled:!0,bevelThickness:r,bevelSize:r,bevelSegments:2,curveSegments:10});i.translate(0,0,-n/2),i.rotateY(Math.PI/2);let a=new W(i,e);return a.castShadow=!0,a}function v3(e,t=.055,n=.13){let r=new Su;r.moveTo(-t,.08),r.bezierCurveTo(-n*1.5,e*.3,-n*1.2,e*.72,-n*.58,e*.96),r.quadraticCurveTo(0,e*1.04,n*.58,e*.96),r.bezierCurveTo(n*1.2,e*.72,n*1.5,e*.3,t,.08),r.closePath();let i=new sf(r,{depth:.034,bevelEnabled:!0,bevelThickness:.012,bevelSize:.01,bevelSegments:2,curveSegments:6});return i.translate(0,0,-.017),i.rotateY(.36),i}function y3(){let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,4,64,64,64);n.addColorStop(0,`rgba(26,32,40,0)`),n.addColorStop(.22,`rgba(26,32,40,0.34)`),n.addColorStop(.78,`rgba(34,42,52,0.22)`),n.addColorStop(.94,`rgba(255,220,150,0.3)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,128,128);let r=new vl(e);return r.colorSpace=lt,r}function b3(e){return{primary:new Tf({color:e.primary,roughness:.3,metalness:.32,envMapIntensity:1.1}),secondary:new Tf({color:e.secondary,roughness:.34,metalness:.3}),accent:new Tf({color:e.accent,roughness:.3,metalness:.5}),dark:new Tf({color:`#141a22`,roughness:.55,metalness:.45}),metal:new Tf({color:`#bcc5ce`,roughness:.24,metalness:.94}),glass:new Ef({color:`#98c4e4`,roughness:.04,metalness:.08,transparent:!0,opacity:.3,clearcoat:1,clearcoatRoughness:.04,depthWrite:!1,side:0}),canopyTint:new Ef({color:`#16232f`,roughness:.04,metalness:.55,transparent:!0,opacity:.78,clearcoat:1,clearcoatRoughness:.03,depthWrite:!1,side:0}),window:new Tf({color:`#0b1621`,roughness:.1,metalness:.78,emissive:new U(`#0d1c29`),emissiveIntensity:.3}),tire:new Tf({color:`#121418`,roughness:.92,metalness:0}),blade:new Tf({color:`#1a1f26`,roughness:.42,metalness:.5}),lamp:new xs({color:`#fff0c9`,fog:!1})}}function x3(e){return{props:[],aileronL:new fi,aileronR:new fi,elevator:new fi,rudder:new fi,wheels:[],navMats:[],navGlowMats:[],beaconMat:new xs({color:`#ff4a3a`,fog:!1}),beaconGlowMat:new es({map:null,color:`#ff5c45`,transparent:!0,opacity:.5,depthWrite:!1,blending:2,fog:!1}),landingGlowMat:new es({map:null,color:`#ffe6b0`,transparent:!0,opacity:0,depthWrite:!1,blending:2,fog:!1})}}function S3(e,t,n){let{mats:r}=e,i=new fi;i.position.copy(t),e.exterior.add(i);let a=v3(n.radius,n.radius*.042,n.bladeMaxW??n.radius*.105);for(let e=0;e<n.blades;e++){let t=new W(a,r.blade);t.rotation.z=e*Math.PI*2/n.blades,t.castShadow=!0,i.add(t)}let o=new W(new K(n.spinnerRadius*.72,n.spinnerRadius*.82,.2,18),r.metal);o.rotation.x=Math.PI/2,o.position.z=.02,i.add(o);let s=new W(new wl(n.spinnerRadius,n.spinnerLength,28),n.spinnerMat??r.accent);s.rotation.x=-Math.PI/2,s.position.z=-n.spinnerLength*.5+.05,s.castShadow=!0,i.add(s);let c=new W(new wl(n.spinnerRadius*.32,n.spinnerLength*.24,20),r.primary);c.rotation.x=-Math.PI/2,c.position.z=-n.spinnerLength+.035,i.add(c);let l=new xs({map:e.propDiscTex,transparent:!0,opacity:0,depthWrite:!1,side:2,blending:1,fog:!1}),u=new W(new Cl(n.radius*1.02,44),l);u.position.copy(t),u.position.z-=.02,u.renderOrder=3,e.exterior.add(u);let d={hub:i,disc:u,discMat:l,radius:n.radius,angle:Math.random()*6,speed:0};return e.handles.props.push(d),d}function C3(e,t,n,r,i){let a=new xs({color:n,fog:!1}),o=new W(new ff(.06,10,8),a);o.position.copy(t),e.exterior.add(o);let s=new es({map:e.glowTex,color:r,transparent:!0,opacity:0,depthWrite:!1,blending:2,fog:!1}),c=new ms(s);c.position.copy(t),c.scale.set(i,i,1),e.exterior.add(c),e.handles.navMats.push(a),e.handles.navGlowMats.push(s)}function w3(e,t,n=1.25){let r=e.handles.beaconMat,i=new W(new ff(.07,10,8),r);i.position.copy(t),e.exterior.add(i);let a=e.handles.beaconGlowMat;a.map=e.glowTex;let o=new ms(a);o.position.copy(t),o.scale.set(n,n,1),e.exterior.add(o)}function T3(e,t,n=1.4){let r=new W(new ff(.08,10,8),e.mats.lamp);r.position.copy(t),e.exterior.add(r);let i=e.handles.landingGlowMat;i.map=e.glowTex;let a=new ms(i);a.position.copy(t).add(new H(0,0,-.08)),a.scale.set(n,n,1),e.exterior.add(a)}function E3(e,t,n,r,i,a,o){let{mats:s}=e;if(o){let a=new W(new ff(i*1.25,16,12),o.mat);a.scale.set(o.sx??.68,o.sy??.78,o.sz??2),a.position.set(t,n+(o.yOff??.02),r-.02),a.castShadow=!0,e.exterior.add(a)}let c=new fi;c.position.set(t,n,r);let l=new W(new K(i,i,a,20),s.tire);l.rotation.z=Math.PI/2,l.castShadow=!0;let u=new W(new K(i*.52,i*.52,a+.015,14),s.metal);u.rotation.z=Math.PI/2;let d=new W(new K(i*.2,i*.2,a+.03,10),s.dark);return d.rotation.z=Math.PI/2,c.add(l,u,d),e.exterior.add(c),e.handles.wheels.push(c),c}function e6(e,t,n,r,i,a,o,s=e.mats.secondary){let c=new W(new G(.035,o+.065,a+.065),s);c.position.set(t*n,r,i),e.exterior.add(c);let l=new W(new G(.05,o,a),e.mats.window);l.position.set(t*(n+.006),r,i),e.exterior.add(l)}function t6(e,t,n,r,i,a){let o=(r+i)/2,s=t.halfSpan-t.rootX,c=(o-t.rootX)/s,l=t.rootChord+(t.tipChord-t.rootChord)*c,u=t.rootLeZ-t.sweep*c,d=t.yBase+t.dihedral*o,f=u+l*.74,p=new fi;p.position.set(n*o,d+l*t.thickness*.18,f);let m=l*.245,h=new W(new G(i-r,.055,m),a);return h.position.set(0,0,m*.5+.01),h.castShadow=!0,p.add(h),e.exterior.add(p),n>0?e.handles.aileronR=p:e.handles.aileronL=p,p}function n6(e,t,n,r={}){let{mats:i}=e;if(r.tipMat&&r.tipStart!==void 0){let a=t.halfSpan-t.rootX,o=(e,t,n)=>e+(t-e)*n,s=r.tipStart,c=p3({...t,side:n,halfSpan:t.rootX+a*s,tipChord:o(t.rootChord,t.tipChord,s),sweep:t.sweep*s});h3(e.exterior,c,r.rootMat??i.primary);let l=m3(t,n,s,1,r.tipBoost??.014);h3(e.exterior,l,r.tipMat)}else h3(e.exterior,p3({...t,side:n}),r.rootMat??i.primary);r.tipExtra}function r6(e,t,n,r,i,a,o=.74){let s=(r+i)/2,c=t.halfSpan-t.rootX,l=(s-t.rootX)/c,u=t.rootChord+(t.tipChord-t.rootChord)*l,d=t.rootLeZ-t.sweep*l,f=t.yBase+t.dihedral*s,p=d+u*o,m=new fi;m.position.set(0,f+u*t.thickness*.15,p);let h=u*(1-o);for(let e of n){let t=new W(new G(i-r,.05,h),a);t.position.set(e*s,0,h*.5+.012),t.castShadow=!0,m.add(t)}return e.exterior.add(m),e.handles.elevator=m,m}function i6(e){let t=e.exterior,n=e.mats;h3(t,f3([{z:-3.98,w:.34,h:.36,y:.02},{z:-3.72,w:.56,h:.6,y:.05},{z:-3.2,w:.64,h:.72,y:.1},{z:-2.45,w:.68,h:.82,y:.15},{z:-1.68,w:.69,h:.88,y:.2},{z:-.86,w:.7,h:.9,y:.23},{z:-.05,w:.65,h:.82,y:.25},{z:.9,w:.47,h:.57,y:.31},{z:1.98,w:.29,h:.35,y:.37},{z:3.05,w:.14,h:.18,y:.43},{z:3.85,w:.03,h:.05,y:.47}],26,2.3),n.primary),h3(t,f3([{z:-4.03,w:.39,h:.41,y:.02},{z:-3.79,w:.59,h:.635,y:.05},{z:-3.22,w:.67,h:.75,y:.1},{z:-2.82,w:.685,h:.765,y:.13}],26,2.3),n.secondary);let r=new pf(.69,.034,8,34);r.scale(1,1.11,1);let i=new W(r,n.accent);i.position.set(0,.15,-2.84),t.add(i);for(let[e,r,i,a,o]of[[1.05,.44,.55,.32,n.secondary],[1.2,.41,.52,.33,n.accent]]){let n=new W(new K(1,1,.075,26,1,!0),o);n.rotation.x=Math.PI/2,n.scale.set(r,i,1),n.position.set(0,a,e),t.add(n)}S3(e,new H(0,.02,-4.08),{blades:2,radius:1.28,spinnerRadius:.27,spinnerLength:.56,spinnerMat:n.accent,bladeMaxW:.13});let a=new W(new ff(.2,14,10),n.dark);a.scale.set(1.15,.5,1.7),a.position.set(0,-.5,-3.42),t.add(a);for(let e of[-1,1]){let r=g3(t,new H(e*.52,-.24,-3),new H(e*.56,-.38,-2.6),.06,.07,n.dark);r.castShadow=!1,g3(t,new H(e*.56,-.38,-2.62),new H(e*.57,-.4,-2.54),.078,.078,n.metal);for(let r=0;r<3;r++){let i=new W(new G(.018,.16,.045),n.dark);i.position.set(e*.678,.14,-3.34+r*.11),i.rotation.z=e*.1,t.add(i)}}e.canopy=new fi;let o=new W(new ff(1,26,16),n.glass);o.scale.set(.6,.36,1.02),o.position.set(0,.8,-.66),o.renderOrder=2,e.canopy.add(o);for(let t of[-1.55,-.86,-.05]){let r=new W(new pf(1,.032,6,24,Math.PI),n.primary);r.scale.set(.602,.362,1),r.position.set(0,.8,t),e.canopy.add(r)}for(let t of[-1,1]){let r=new W(new G(.05,.06,2),n.primary);r.position.set(t*.6,.8,-.66),e.canopy.add(r)}t.add(e.canopy),e6(e,1,.68,.84,-1.02,.86,.42,n.primary),e6(e,-1,.68,.84,-1.02,.86,.42,n.primary),e6(e,1,.63,.82,.02,.5,.36,n.primary),e6(e,-1,.63,.82,.02,.5,.36,n.primary);let s={rootX:.56,halfSpan:5.62,rootChord:1.82,tipChord:1.02,rootLeZ:-1.56,sweep:.14,dihedral:.048,thickness:.14,yBase:1.15,spanSteps:12,ring:18};for(let r of[1,-1]){n6(e,s,r,{tipMat:n.secondary,tipStart:.865}),n6(e,{...s,rootX:s.rootX+(s.halfSpan-s.rootX)*.828},r,{rootMat:n.accent}),n6(e,s,r,{tipMat:n.secondary,tipStart:.872,tipBoost:.02});let i=new H(r*.64,.18,-.72),a=new H(r*3.18,1.15+.15264-.12,-1.28);g3(t,i,a,.055,.04,n.metal);let o=new W(new ff(.16,12,8),n.primary);o.scale.set(.8,.5,2.4),o.position.copy(a).add(new H(0,.02,-.1)),t.add(o);let c=r*5.64,l=new W(new ff(.16,12,8),n.secondary);l.scale.set(1.75,.42,2.3),l.position.set(c,1.43976,-.98),t.add(l);let u=new W(new ff(.46,16,10),n.primary);u.scale.set(1.3,.36,2.2),u.position.set(r*.68,1.08,-.62),t.add(u),C3(e,new H(r*5.72,1.46976,-1.24),r<0?`#ff3b3b`:`#47ff88`,r<0?`#ff4a4a`:`#54ff92`,1.05),t6(e,s,r,3.5,5.05,n.primary)}g3(t,new H(0,1.46,.5),new H(0,1.95,.66),.022,.012,n.dark).castShadow=!1,g3(t,new H(-3.9,1.25,-1.52),new H(-3.9,1.25,-2.1),.018,.014,n.metal).castShadow=!1;let c={rootX:.05,halfSpan:1.98,rootChord:1,tipChord:.54,rootLeZ:3.16,sweep:.2,dihedral:.025,thickness:.105,yBase:.47,spanSteps:5,ring:12};for(let r of[1,-1]){n6(e,c,r,{tipMat:n.secondary,tipStart:.82});let i=new W(new ff(.11,10,8),n.secondary);i.scale.set(1.5,.42,2.1),i.position.set(r*1.98,.5395,3.56),t.add(i)}r6(e,c,[1,-1],.24,1.92,n.secondary);let l=new Su;l.moveTo(0,0),l.lineTo(-1.38,0),l.quadraticCurveTo(-1.24,.5,-1.02,1.2),l.quadraticCurveTo(-.84,1.7,-.44,1.82),l.quadraticCurveTo(-.12,1.08,.02,.24),l.closePath();let u=_3(n.secondary,l,.09,.018);u.position.set(0,.5,3.28),t.add(u);let d=new Su;d.moveTo(-.72,1.34),d.quadraticCurveTo(-.84,1.6,-.72,1.64),d.quadraticCurveTo(-.42,1.69,-.34,1.55),d.quadraticCurveTo(-.42,1.38,-.58,1.3),d.closePath();let f=_3(n.accent,d,.12,.012);f.position.copy(u.position),t.add(f);let p=new W(new G(.065,.16,.95),n.secondary);p.position.set(0,.64,2.86),p.rotation.x=.3,t.add(p),e.handles.rudder.position.set(0,.55,4);let m=new W(new G(.07,1.32,.4),n.accent);m.position.set(0,.72,.16),m.rotation.x=.26,m.castShadow=!0,e.handles.rudder.add(m),t.add(e.handles.rudder),w3(e,new H(0,2.33,3.86),1.2);for(let r of[-1,1])g3(t,new H(r*.56,-.16,-.05),new H(r*1.08,-.86,.08),.06,.055,n.metal),E3(e,r*1.08,-1.02,.08,.3,.2,{mat:n.secondary,sx:.68,sy:.74,sz:1.95});return g3(t,new H(0,-.38,-2.86),new H(0,-.9,-2.94),.058,.052,n.metal),E3(e,0,-1.06,-2.94,.26,.16,{mat:n.secondary,sx:.64,sy:.72,sz:1.9}),T3(e,new H(0,-.6,-3.07),1.25),new H(0,1.38,-.86)}function a6(e){let t=e.exterior,n=e.mats;h3(t,f3([{z:-4.38,w:.2,h:.22,y:0},{z:-4.08,w:.4,h:.44,y:.02},{z:-3.5,w:.55,h:.62,y:.08},{z:-2.6,w:.6,h:.71,y:.13},{z:-1.5,w:.58,h:.72,y:.16},{z:-.4,w:.53,h:.66,y:.18},{z:.8,w:.38,h:.47,y:.24},{z:2.05,w:.22,h:.27,y:.32},{z:3.35,w:.1,h:.12,y:.4},{z:4.15,w:.026,h:.03,y:.44}],26,2.15),n.primary),h3(t,f3([{z:-4.42,w:.25,h:.27,y:0},{z:-4.1,w:.45,h:.5,y:.025},{z:-3.5,w:.59,h:.66,y:.08},{z:-2.95,w:.61,h:.69,y:.11}],26,2.15),n.secondary);let r=new pf(.605,.03,8,34);r.scale(1,1.14,1);let i=new W(r,n.accent);i.position.set(0,.115,-2.96),t.add(i),S3(e,new H(0,.02,-4.46),{blades:3,radius:1.46,spinnerRadius:.3,spinnerLength:.82,spinnerMat:n.accent,bladeMaxW:.145});for(let e of[-1,1]){let r=new W(new ff(.16,12,8),n.dark);r.scale.set(.6,.85,2.1),r.position.set(e*.48,-.36,-3.02),t.add(r);for(let r=0;r<4;r++){let i=g3(t,new H(e*.56,-.12,-2.95+r*.12),new H(e*.64,-.16,-2.72+r*.12),.045,.045,n.metal);i.castShadow=!1}}let a=new W(new ff(1,22,12),n.primary);a.scale.set(.36,.3,1.15),a.position.set(0,.86,.12),t.add(a),e.canopy=new fi;let o=new W(new ff(1,30,20),n.canopyTint);o.scale.set(.47,.46,1.42),o.position.set(0,.63,-.96),o.renderOrder=2,e.canopy.add(o);for(let t of[-1.86,-.72,.34]){let r=new W(new pf(1,.028,6,26,Math.PI),n.primary);r.scale.set(.475,.465,1),r.position.set(0,.63,t),e.canopy.add(r)}for(let t of[-1,1]){let r=new W(new G(.045,.05,2.72),n.primary);r.position.set(t*.475,.63,-.9),e.canopy.add(r)}let s=new W(new pf(1,.03,6,20,Math.PI*.72),n.accent);s.scale.set(.44,.44,1),s.position.set(0,.63,-1.7),s.rotation.x=-.28,e.canopy.add(s),t.add(e.canopy);let c={rootX:.4,halfSpan:4.62,rootChord:1.68,tipChord:.76,rootLeZ:-1,sweep:.44,dihedral:.085,thickness:.12,yBase:-.1,spanSteps:12,ring:16};for(let r of[1,-1]){n6(e,c,r,{tipMat:n.secondary,tipStart:.84}),n6(e,{...c,rootX:c.rootX+(c.halfSpan-c.rootX)*.812},r,{rootMat:n.accent}),n6(e,c,r,{tipMat:n.secondary,tipStart:.836,tipBoost:.02});let i=r*4.6,a=c.yBase+c.dihedral*4.6,o=new W(new G(.07,.5,.52),n.secondary);o.position.set(i+r*.08,a+.2,-.02),o.rotation.z=r*-.38,o.castShadow=!0,t.add(o);let s=new W(new G(.075,.14,.4),n.accent);s.position.set(i+r*.23,a+.47,0),s.rotation.z=r*-.38,t.add(s);let l=new W(new ff(.34,14,10),n.primary);l.scale.set(1.35,.55,2.5),l.position.set(r*.45,-.1,-.24),t.add(l),C3(e,new H(i+r*.05,a+.02,-.28),r<0?`#ff3b3b`:`#47ff88`,r<0?`#ff4a4a`:`#54ff92`,.95);let u=new W(new G(.95,.045,.24),n.primary);u.position.set(r*1.1,-.1+.085*1.1+.045,.28),t.add(u),t6(e,c,r,2.75,4.18,n.primary)}g3(t,new H(-3.95,.06,-.62),new H(-3.95,.06,-1.2),.018,.013,n.metal).castShadow=!1,g3(t,new H(0,.98,.95),new H(0,1.42,1.12),.02,.011,n.dark).castShadow=!1;let l={rootX:.05,halfSpan:1.68,rootChord:.86,tipChord:.44,rootLeZ:3.38,sweep:.26,dihedral:.02,thickness:.1,yBase:.43,spanSteps:5,ring:12};for(let t of[1,-1])n6(e,l,t,{tipMat:n.secondary,tipStart:.8});r6(e,l,[1,-1],.22,1.62,n.primary);let u=new Su;u.moveTo(0,0),u.lineTo(-1.44,0),u.quadraticCurveTo(-1.36,.62,-1.12,1.34),u.quadraticCurveTo(-.98,1.84,-.52,1.94),u.quadraticCurveTo(-.2,1.24,-.06,.48),u.quadraticCurveTo(-.08,.2,0,0),u.closePath();let d=_3(n.primary,u,.085,.018);d.position.set(0,.49,3.22),t.add(d);let f=new Su;f.moveTo(-.96,1.68),f.quadraticCurveTo(-.86,1.88,-.52,1.95),f.quadraticCurveTo(-.42,1.8,-.4,1.62),f.quadraticCurveTo(-.7,1.6,-.96,1.68),f.closePath();let p=_3(n.secondary,f,.12,.012);p.position.copy(d.position),t.add(p);let m=new W(new G(.115,.14,1.05),n.accent);m.position.set(0,1.72,4.08),m.rotation.x=-.1,t.add(m);let h=new W(new G(.06,.14,1.1),n.primary);h.position.set(0,.64,2.86),h.rotation.x=.42,t.add(h),e.handles.rudder.position.set(0,.53,4.14);let g=new W(new G(.068,1.5,.42),n.secondary);g.position.set(0,.76,.18),g.rotation.x=.26,g.castShadow=!0,e.handles.rudder.add(g);let _=new W(new G(.074,.2,.43),n.accent);_.position.set(0,-.26,.12),_.rotation.x=.26,e.handles.rudder.add(_),t.add(e.handles.rudder),w3(e,new H(0,2.45,4.02),1.15);for(let r of[-1,1])g3(t,new H(r*1.14,-.34,-.12),new H(r*1.38,-.86,.2),.055,.05,n.metal),E3(e,r*1.38,-1.04,.2,.28,.18,{mat:n.secondary,sx:.64,sy:.7,sz:1.75});return g3(t,new H(0,-.42,-3.15),new H(0,-.92,-3.2),.05,.046,n.metal),E3(e,0,-1.1,-3.2,.22,.14,{mat:n.secondary,sx:.62,sy:.7,sz:1.7}),T3(e,new H(0,-.62,-3.34),1.15),new H(0,.99,-.98)}function o6(e){let t=e.exterior,n=e.mats;h3(t,f3([{z:-4.75,w:.48,h:.5,y:.02},{z:-4.42,w:.78,h:.84,y:.05},{z:-3.65,w:.9,h:.98,y:.12},{z:-2.45,w:.96,h:1.04,y:.18},{z:-1,w:.96,h:1.05,y:.22},{z:.45,w:.87,h:.95,y:.26},{z:1.9,w:.55,h:.64,y:.34}],28,2.35),n.primary),h3(t,f3([{z:1.72,w:.6,h:.7,y:.32},{z:2.1,w:.5,h:.58,y:.36},{z:3.15,w:.26,h:.32,y:.44},{z:4.2,w:.09,h:.12,y:.5},{z:4.65,w:.025,h:.035,y:.52}],24,2.2),n.secondary);let r=new W(new pf(.61,.045,8,32),n.accent);r.geometry.scale(1,1.14,1),r.position.set(0,.32,1.78),t.add(r);let i=new W(new pf(.8,.032,8,32),n.accent);i.geometry.scale(1,1.07,1),i.geometry.rotateX(Math.PI/2),i.position.set(0,.1,-3.98),t.add(i),e.canopy=new fi;let a=new W(new ff(1,28,16),n.glass);a.scale.set(.78,.5,1.3),a.position.set(0,.62,-2.86),a.renderOrder=2,e.canopy.add(a);for(let t of[-3.62,-3.02,-2.36]){let r=new W(new pf(1,.04,6,26,Math.PI),n.primary);r.scale.set(.786,.506,1),r.position.set(0,.62,t),e.canopy.add(r)}new W(new G(.05,.06,1.55),n.primary).position.set(0,.62,-2.86),t.add(e.canopy);for(let t of[-1.82,-1.06,-.3,.46])for(let r of[1,-1])e6(e,r,t>0?.9:.96,.4,t,.56,.36,n.secondary);for(let e of[1,-1]){new W(new G(.02,.9,.9),n.secondary).scale.set(1,1,1);let r=new W(new G(.035,.03,1.08),n.secondary);r.position.set(e*.9,.84,-1.44),t.add(r);let i=new W(new G(.035,.92,.03),n.secondary);i.position.set(e*.9,.4,-1.98),t.add(i);let a=new W(new G(.035,.92,.03),n.secondary);a.position.set(e*.9,.4,-.9),t.add(a)}let o={rootX:.78,halfSpan:6.95,rootChord:2.12,tipChord:1.06,rootLeZ:-1.86,sweep:.24,dihedral:.035,thickness:.135,yBase:1.24,spanSteps:14,ring:18};for(let r of[1,-1]){n6(e,o,r,{tipMat:n.secondary,tipStart:.9});let i=new W(new ff(.56,16,10),n.primary);i.scale.set(1.3,.34,2.2),i.position.set(r*.92,1.16,-.78),t.add(i),t6(e,o,r,4.35,6.15,n.primary),h3(t,f3([{z:-1.34,w:.19,h:.2,y:.02},{z:-1.08,w:.34,h:.36,y:.03},{z:-.52,w:.42,h:.46,y:.04},{z:.1,w:.4,h:.46,y:0},{z:.85,w:.27,h:.34,y:-.03},{z:1.65,w:.1,h:.15,y:-.05},{z:2.15,w:.025,h:.035,y:-.05}],20,2.2),n.secondary).position.set(r*2.42,1.3247,0);let a=new W(new pf(.335,.035,8,26),n.accent);a.position.set(r*2.42,1.3547,-3.16),t.add(a),S3(e,new H(r*2.42,1.3547,-3.22),{blades:3,radius:1.32,spinnerRadius:.25,spinnerLength:.54,spinnerMat:n.accent,bladeMaxW:.125});for(let e=0;e<2;e++)g3(t,new H(r*2.78,1.2,-2.55+e*.32),new H(r*2.84,1.14,-2.33+e*.32),.05,.05,n.dark).castShadow=!1;let s=r*6.98,c=1.52325,l=h3(t,new Sl(.23,2,8,18),n.metal);l.rotation.x=Math.PI/2,l.position.set(s,c,.12);let u=h3(t,new K(.245,.245,.28,20),n.secondary);u.rotation.x=Math.PI/2,u.position.set(s,c,-.05);let d=h3(t,new wl(.228,.42,20),n.accent);d.rotation.x=-Math.PI/2,d.position.set(s,c,-1.21),g3(t,new H(r*6.56,1.46325,.05),new H(r*6.95,1.46325,.05),.055,.05,n.metal),C3(e,new H(s,c,-1.43),r<0?`#ff3b3b`:`#47ff88`,r<0?`#ff4a4a`:`#54ff92`,1.05),g3(t,new H(r*.36,1.34,1.05),new H(r*.36,1.85,1.26),.022,.012,n.dark).castShadow=!1}g3(t,new H(-4.6,0,-1.6),new H(-4.6,0,-2.25),.02,.015,n.metal).castShadow=!1;let s={rootX:.06,halfSpan:2.72,rootChord:1.18,tipChord:.62,rootLeZ:3.42,sweep:.32,dihedral:.025,thickness:.11,yBase:.56,spanSteps:6,ring:12};for(let t of[1,-1])n6(e,s,t,{tipMat:n.secondary,tipStart:.82});r6(e,s,[1,-1],.28,2.64,n.primary);let c=new Su;c.moveTo(0,0),c.lineTo(-1.5,0),c.quadraticCurveTo(-1.42,.94,-1.22,1.76),c.lineTo(-1.17,2.12),c.quadraticCurveTo(-.78,2.2,-.34,2.16),c.quadraticCurveTo(-.14,1.2,.02,.3),c.closePath();let l=_3(n.secondary,c,.1,.02);l.position.set(0,.52,3.22),t.add(l);let u=_3(n.accent,(()=>{let e=new Su;return e.moveTo(-1.26,1.34),e.lineTo(-1.22,1.58),e.lineTo(-.32,1.56),e.lineTo(-.27,1.32),e.closePath(),e})(),.13,.012);u.position.copy(l.position),t.add(u);let d=new W(new G(.08,.2,1.1),n.secondary);d.position.set(0,.74,2.92),d.rotation.x=.3,t.add(d),e.handles.rudder.position.set(0,.56,4.12);let f=new W(new G(.082,1.72,.46),n.secondary);f.position.set(0,.88,.2),f.rotation.x=.24,f.castShadow=!0,e.handles.rudder.add(f);let p=new W(new G(.088,.16,.47),n.accent);p.position.set(0,-.02,.12),p.rotation.x=.24,e.handles.rudder.add(p),t.add(e.handles.rudder),w3(e,new H(0,2.74,4.02),1.35);for(let r of[-1,1])g3(t,new H(r*2.42,.6,.42),new H(r*2.46,-.84,.46),.075,.065,n.metal),E3(e,r*2.46,-.98,.46,.34,.26,{mat:n.secondary,sx:.68,sy:.72,sz:1.7});return g3(t,new H(0,-.34,-3.72),new H(0,-.88,-3.8),.07,.06,n.metal),E3(e,0,-1.07,-3.8,.25,.18,{mat:n.secondary,sx:.66,sy:.72,sz:1.6}),T3(e,new H(0,-.6,-4.32),1.3),new H(0,1.12,-2.32)}function s6(e,t,n,r,i,a){let o=new Tf({color:`#1f2630`,roughness:.78,metalness:.15,emissive:new U(`#141a22`),emissiveIntensity:.45}),s=new Tf({color:`#343a43`,roughness:.92,metalness:.02,emissive:new U(`#1c2026`),emissiveIntensity:.3}),c=t.y,l=new W(new G(1.04*r,.46,.075),o);l.position.set(0,c-.27,n),l.rotation.x=-.1,e.add(l);let u=new W(new df(.98*r,.37*r),new xs({map:i,toneMapped:!1}));u.position.set(0,c-.255,n+.045),u.rotation.x=-.1,e.add(u);let d=new W(new G(1.08*r,.035,.34),o);d.position.set(0,c-.035,n-.02),d.rotation.x=.12,e.add(d);let f=new W(new G(+r,.012,.02),new xs({color:a}));f.position.set(0,c-.075,n+.15),f.rotation.x=.12,e.add(f);let p=new W(new G(1.02*r,.032,.055),o);p.position.set(0,c+.235,n+.06),e.add(p);for(let t of[-1,1]){let i=new W(new G(.04,.62,.055),o);i.position.set(t*.47*r,c+.05,n+.24),i.rotation.x=-.5,i.rotation.z=t*-.26,e.add(i);let a=new W(new G(.1,.36,1.5),s);a.position.set(t*.54*r,c-.38,n+.8),e.add(a);let l=new W(new G(.12,.05,1.55),o);l.position.set(t*.54*r,c-.18,n+.8),e.add(l)}let m=new W(new G(.1,.18,.26),o);m.position.set(-.38*r,c-.25,n+.16),e.add(m);let h=new W(new G(.022,.15,.022),new Tf({color:`#d6d8dc`,roughness:.4,metalness:.7}));h.position.set(-.38*r,c-.16,n+.22),h.rotation.x=-.35,e.add(h);let g=new W(new ff(.032,10,8),new Tf({color:`#f0b361`,roughness:.35,metalness:.25,emissive:new U(`#5a3208`),emissiveIntensity:.35}));g.position.set(-.38*r,c-.1,n+.24),e.add(g);let _=new W(new K(.02,.028,.34,8),o);_.position.set(0,c-.44,n+.58),_.rotation.x=.2,e.add(_);let v=new W(new K(.038,.034,.14,10),s);v.position.set(0,c-.28,n+.62),e.add(v);let y=new W(new G(1.06*r,.05,2.2),s);y.position.set(0,c-.62,n+.9),e.add(y);let b=new W(new G(.58,.72,.13),s);b.position.set(0,c-.3,n+1.55),b.rotation.x=-.12,e.add(b);let x=new W(new G(1.06*r,.04,1.9),o);x.position.set(0,c+.32,n+.82),e.add(x)}function c6(e){return{lark:`SKYBOUND S-1 · 云雀`,zephyr:`ZEPHYR GT · 疾风`,atlas:`ATLAS T · 远航`}[e.id]??e.name}var l6=class{group=new fi;exterior=new fi;interior=new fi;eye=new H(0,1.38,-.86);preset;mats;handles;canopy;propDiscTex;cockpit;panelTex;panelTimer=0;glowTex;withInterior;builtId=null;cockpitVisible=!1;constructor(e,t=!0){this.glowTex=e,this.withInterior=t,this.propDiscTex=y3(),this.group.name=`aircraft`,this.group.add(this.exterior,this.interior),this.interior.visible=!1,this.exterior.name=`aircraft-exterior`,this.interior.name=`aircraft-interior`}applyPreset(e){if(this.builtId===e.id){this.preset=e;return}this.disposeChildren(this.exterior),this.disposeChildren(this.interior),this.preset=e,this.builtId=e.id,this.mats=b3(e),this.handles=x3(this.mats),this.exterior.visible=!0,this.interior.visible=!1;let t={preset:e,exterior:this.exterior,mats:this.mats,glowTex:this.glowTex,propDiscTex:this.propDiscTex,handles:this.handles,canopy:new fi},n,r,i;e.id===`zephyr`?(n=a6(t),r=-1.76,i=1,this.canopy=t.canopy):e.id===`atlas`?(n=o6(t),r=-3.12,i=1.12,this.canopy=t.canopy):(n=i6(t),r=-1.76,i=1,this.canopy=t.canopy),this.eye.copy(n),this.cockpit=u3(c6(e)),this.panelTex=new vl(this.cockpit.canvas),this.panelTex.colorSpace=lt,this.panelTex.anisotropy=4,this.withInterior&&s6(this.interior,n,r,i,this.panelTex,e.accent),this.setCockpitView(this.cockpitVisible)}disposeChildren(e){let t=new Set,n=new Set;e.traverse(e=>{let r=e;r.geometry&&n.add(r.geometry),Array.isArray(r.material)?r.material.forEach(e=>t.add(e)):r.material&&t.add(r.material)}),n.forEach(e=>e.dispose()),t.forEach(e=>{e!==this.panelTex&&e.dispose()}),e.clear()}setCockpitView(e){this.cockpitVisible=e,this.interior.visible=e&&this.withInterior,this.canopy&&(this.canopy.visible=!e)}updateCockpitPanel(e){this.cockpitVisible&&this.cockpit&&(this.cockpit.redraw(e),this.panelTex&&(this.panelTex.needsUpdate=!0))}getPanelTimer(){return this.panelTimer}setPanelTimer(e){this.panelTimer=e}update(e,t){if(!this.handles)return;let n=10+14*J(t.speed/70,0,1.3)+t.throttle*38+t.boost*24,r=J((n-16)/28,0,1)*(.7+t.throttle*.3)+t.boost*.12;for(let t of this.handles.props)t.speed=hy(t.speed,n,2.5,e),t.angle-=t.speed*e,t.hub.rotation.z=t.angle,t.discMat.opacity=J(r,0,.92),t.disc.rotation.z+=(.5+t.speed*.05)*e;this.handles.aileronL.rotation.x=hy(this.handles.aileronL.rotation.x,t.rollInput*.32,12,e),this.handles.aileronR.rotation.x=hy(this.handles.aileronR.rotation.x,-t.rollInput*.32,12,e),this.handles.elevator.rotation.x=hy(this.handles.elevator.rotation.x,t.pitchInput*.34,12,e),this.handles.rudder.rotation.y=hy(this.handles.rudder.rotation.y,t.yawInput*.36,10,e);let i=t.onGround?t.speed/.3:0;for(let t of this.handles.wheels)t.rotation.x-=i*e;let a=+!!t.lightsOn,o=J((t.night-.06)/.5,0,1),s=o*a;for(let e of this.handles.navGlowMats)e.opacity=.8*s;let c=(.5+.5*Math.sin(t.time*4.2))**5;this.handles.beaconGlowMat.opacity=(.08+.92*c)*a*(.3+.7*t.night),this.handles.beaconMat.color.setRGB(1,.26+c*.5,.18+c*.35),this.handles.landingGlowMat.opacity=a*(.12+.88*o)*.95,this.panelTimer-=e}};function u6(e,t,n=720,r=420){let i={},a;try{a=new ry({antialias:!0,alpha:!0,preserveDrawingBuffer:!0})}catch{return i}a.setPixelRatio(1),a.setSize(n,r,!1),a.outputColorSpace=lt,a.toneMapping=4,a.toneMappingExposure=1.08,a.shadowMap.enabled=!0,a.shadowMap.type=1,a.setClearColor(0,0);let o=new xi,s=new Cp(`#e6efff`,`#2b2a2e`,1.45);o.add(s);let c=new dm(`#fff3e0`,3.4);c.position.set(-6,9,-7),c.castShadow=!0,c.shadow.mapSize.set(1024,1024),c.shadow.camera.left=-10,c.shadow.camera.right=10,c.shadow.camera.top=10,c.shadow.camera.bottom=-10,c.shadow.camera.near=1,c.shadow.camera.far=40,c.shadow.bias=-6e-4,o.add(c);let l=new dm(`#8fc4ff`,2.2);l.position.set(7,5,9),o.add(l);let u=new dm(`#ffd9a8`,1.15);u.position.set(-8,2,8),o.add(u);let d=new W(new df(40,40),new mf({opacity:.42}));d.rotation.x=-Math.PI/2,d.position.y=.005,d.receiveShadow=!0,o.add(d);let f=new cm(24,n/r,.1,100),p=new H(-.56,.3,-.77).normalize(),m=new H(0,1,0),h=new H().crossVectors(m,p).normalize(),g=new H().crossVectors(p,h).normalize();for(let n of t){let t=new l6(e,!1);t.applyPreset(n),t.group.position.set(0,0,0),t.group.rotation.y=.1,t.group.updateMatrixWorld(!0),t.update(.016,{throttle:.02,speed:0,boost:0,onGround:!0,night:0,time:0,rollInput:0,pitchInput:0,yawInput:0,wheelSpin:0,lightsOn:!1}),t.group.position.y=d3,t.group.updateMatrixWorld(!0),o.add(t.group);let r=new la().setFromObject(t.group),s=r.getCenter(new H),c=[];for(let e of[r.min.x,r.max.x])for(let t of[r.min.y,r.max.y])for(let n of[r.min.z,r.max.z])c.push(new H(e,t,n));let l=e=>{let t=s.clone().addScaledVector(p,e);f.position.copy(t),f.lookAt(s),f.updateMatrixWorld(!0),f.updateProjectionMatrix();let n=f.projectionMatrix.clone().multiply(f.matrixWorldInverse);for(let e of c){let t=e.clone().applyMatrix4(n);if(Math.abs(t.x)>.86||Math.abs(t.y)>.8)return!1}return!0},u=3,d=70;for(let e=0;e<22;e++){let e=(u+d)/2;l(e)?d=e:u=e}l(d),f.position.addScaledVector(g,.15),f.lookAt(s),f.updateMatrixWorld(!0),a.render(o,f);let m=``;try{m=a.domElement.toDataURL(`image/webp`,.92),m.startsWith(`data:image/webp`)||(m=a.domElement.toDataURL(`image/png`))}catch{m=a.domElement.toDataURL(`image/png`)}i[n.id]=m,o.remove(t.group),t.group.traverse(e=>{let t=e;t.geometry&&t.geometry.dispose();let n=t.material;Array.isArray(n)?n.forEach(e=>e.dispose()):n&&n.dispose()})}d.geometry.dispose(),d.material.dispose(),a.dispose();try{a.forceContextLoss()}catch{}return i}var d6=(e,t,n)=>new H(e,t,n);function $(e,t=.8,n=0,r={}){return new Tf({color:e,roughness:t,metalness:n,...r})}function f6(e,t=1,n={}){return new xs({color:e,transparent:t<1,opacity:t,...n})}function p6(e,t=!0,n=!0){e.traverse(e=>{e.isMesh&&(e.castShadow=t,e.receiveShadow=n)})}function m6(e,t=!1){let n=e.length,r=new Float32Array(n*2*3),i=new Float32Array(n*2*2),a=new Float32Array(n*2*3),o=0;for(let t=0;t<n;t++){let s=e[t],c=e[Math.max(0,t-1)],l=e[Math.min(n-1,t+1)],u=l.x-c.x,d=l.z-c.z,f=Math.hypot(u,d)||1;u/=f,d/=f;let p=-d,m=u;t>0&&(o+=Math.hypot(s.x-e[t-1].x,s.z-e[t-1].z));let h=t*2;r[h*3]=s.x-p*s.w,r[h*3+1]=s.y,r[h*3+2]=s.z-m*s.w,r[(h+1)*3]=s.x+p*s.w,r[(h+1)*3+1]=s.y,r[(h+1)*3+2]=s.z+m*s.w,a[h*3+1]=1,a[(h+1)*3+1]=1,i[h*2]=0,i[h*2+1]=o/50,i[(h+1)*2]=1,i[(h+1)*2+1]=o/50}let s=[];for(let e=0;e<n-1;e++){let n=e*2,r=n+1,i=n+2,a=n+3;t?s.push(n,r,i,r,a,i):s.push(n,i,r,r,i,a)}let c=new go;return c.setAttribute(`position`,new eo(r,3)),c.setAttribute(`normal`,new eo(a,3)),c.setAttribute(`uv`,new eo(i,2)),c.setIndex(s),c}function h6(e,t,n,r,i,a,o){let s=[],c=[],l=[],u=-r,d=n;for(let l=0;l<=34;l++){let f=l/34,p=f**1.22,m=e.y-(e.y-t.y)*f**1.62,h=e.x+(t.x-e.x)*p,g=e.z+(t.z-e.z)*p,_=my(i,a,f**.8)*.5;for(let e=0;e<=4;e++){let t=e/4,i=(t-.5)*2*_,a=n*Math.sin(t*Math.PI)*o*f**.7,l=r*Math.sin(t*Math.PI)*o*f**.7;s.push(h+u*i+a,m-Math.abs(t-.5)*3,g+d*i+l),c.push(t,f)}}for(let e=0;e<34;e++)for(let t=0;t<4;t++){let n=e*5+t,r=n+1,i=n+5,a=i+1;l.push(n,i,r,r,i,a)}let f=new go;return f.setAttribute(`position`,new ro(s,3)),f.setAttribute(`uv`,new ro(c,2)),f.setIndex(l),f.computeVertexNormals(),f}var g6=`
attribute vec3 aBldSize;
attribute float aBldSeed;
varying vec3 vWinCoord;
varying vec3 vBldNormal;
varying float vBldSeed;
`,_6=`
  #ifdef USE_INSTANCING
    vec3 bScale = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
  #else
    vec3 bScale = vec3(1.0);
  #endif
  float bFaceW = abs(normal.x) > 0.5 ? bScale.z : bScale.x;
  float bU = abs(normal.x) > 0.5 ? (position.z + 0.5) * bScale.z : (position.x + 0.5) * bScale.x;
  vWinCoord = vec3(bU, position.y * bScale.y, bFaceW);
  vBldNormal = normal;
  vBldSeed = aBldSeed;
`,v6=`
varying vec3 vWinCoord;
varying vec3 vBldNormal;
varying float vBldSeed;
uniform float uBldNight;
uniform float uBldDay;
uniform float uBldTime;
float bldHash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
`,y6=`
  float isRoof = step(0.5, abs(vBldNormal.y));
  float winOn = 0.0;
  float winLit = 0.0;
  float winTone = 0.0;
  {
    vec2 g = vec2(vWinCoord.x / 4.6 + vBldSeed * 3.71, vWinCoord.y / 3.8);
    vec2 cell = floor(g);
    vec2 f = fract(g);
    float pane = step(0.14, f.x) * step(f.x, 0.86) * step(0.22, f.y) * step(f.y, 0.84);
    float mull = smoothstep(0.0, 0.055, abs(f.x - 0.5) - 0.03);
    float floorId = floor((vWinCoord.y / 3.8) + vBldSeed * 9.0);
    float strip = step(0.1, fract(floorId * 0.173 + vBldSeed * 13.3));
    winOn = pane * mull * mix(1.0, strip, 0.8) * (1.0 - isRoof);
    float h1 = bldHash(cell + vec2(vBldSeed * 57.0, vBldSeed * 131.0));
    float hFloor = bldHash(vec2(floorId, vBldSeed * 91.0));
    winLit = step(0.37, h1) * step(0.16, hFloor) * (0.55 + 0.45 * bldHash(cell * 1.7 + 3.1));
    winTone = bldHash(cell * 2.3 + 11.7 + vBldSeed * 3.0);
    // glass façade by day, glowing windows by night
    vec3 glassCol = vec3(0.035, 0.065, 0.1) * (0.55 + 0.75 * uBldDay) + diffuseColor.rgb * 0.16;
    diffuseColor.rgb = mix(diffuseColor.rgb * (0.78 + 0.32 * f.y), glassCol, winOn * 0.86);
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.135, 0.15, 0.175) * (0.45 + 0.7 * uBldDay), isRoof);
    roughnessFactor = mix(roughnessFactor, 0.12, winOn);
    roughnessFactor = mix(roughnessFactor, 0.9, isRoof);
  }
`,b6=`
  {
    vec3 warm = mix(vec3(1.0, 0.62, 0.28), vec3(1.0, 0.88, 0.66), smoothstep(0.55, 0.9, winTone));
    warm = mix(warm, vec3(0.62, 0.82, 1.0), step(0.92, winTone) * 0.6);
    float flick = 0.94 + 0.06 * sin(uBldTime * 0.45 + vBldSeed * 50.0 + winTone * 20.0);
    totalEmissiveRadiance += warm * winLit * winOn * uBldNight * 3.1 * flick;
  }
`;function x6(){let e=document.createElement(`canvas`);e.width=512,e.height=768;let t=e.getContext(`2d`);t.fillStyle=`#5b6066`,t.fillRect(0,0,512,768);let n=t.getImageData(0,0,512,768);for(let e=0;e<n.data.length;e+=4){let t=(Math.random()-.5)*20;n.data[e]=J(n.data[e]+t,0,255),n.data[e+1]=J(n.data[e+1]+t,0,255),n.data[e+2]=J(n.data[e+2]+t,0,255)}t.putImageData(n,0,0);for(let e=0;e<14;e++){let e=Math.random()*512,n=Math.random()*768,r=50+Math.random()*90,i=t.createRadialGradient(e,n,0,e,n,r),a=Math.random()>.5;i.addColorStop(0,a?`rgba(30,34,40,0.16)`:`rgba(190,196,200,0.07)`),i.addColorStop(1,`rgba(0,0,0,0)`),t.fillStyle=i,t.fillRect(e-r,n-r,r*2,r*2)}t.lineWidth=2;for(let e=0;e<=512;e+=64)t.strokeStyle=`rgba(12,14,18,0.26)`,t.beginPath(),t.moveTo(e+.5,0),t.lineTo(e+.5,768),t.stroke(),t.strokeStyle=`rgba(255,255,255,0.05)`,t.beginPath(),t.moveTo(e+2.5,0),t.lineTo(e+2.5,768),t.stroke();for(let e=0;e<=768;e+=64)t.strokeStyle=`rgba(12,14,18,0.26)`,t.beginPath(),t.moveTo(0,e+.5),t.lineTo(512,e+.5),t.stroke(),t.strokeStyle=`rgba(255,255,255,0.05)`,t.beginPath(),t.moveTo(0,e+2.5),t.lineTo(512,e+2.5),t.stroke();let r=e=>(e+85)/170*512,i=e=>(e+125)/250*768;for(let[e,n]of[[30,-74],[30,-38],[32,58],[-18,-70],[10,20],[28,30]]){let a=r(e),o=i(n),s=26+Math.random()*20,c=t.createRadialGradient(a,o,0,a,o,s);c.addColorStop(0,`rgba(16,18,22,0.32)`),c.addColorStop(.6,`rgba(16,18,22,0.12)`),c.addColorStop(1,`rgba(0,0,0,0)`),t.fillStyle=c,t.fillRect(a-s,o-s,s*2,s*2)}let a=r(51);t.strokeStyle=`rgba(214,172,58,0.92)`,t.lineWidth=5,t.lineCap=`butt`;let o=(e,n,r,i)=>{t.beginPath(),t.moveTo(e,n),t.lineTo(r,i),t.stroke()};o(0,i(30),a,i(30)),o(0,i(-110),a,i(-110)),o(a,i(-110),a,i(30));for(let e of[-74,-38,58])o(a,i(e),r(31),i(e)),t.lineWidth=4,o(r(23),i(e)-16,r(23),i(e)+16),t.lineWidth=5;t.fillStyle=`rgba(238,233,221,0.82)`,t.font=`600 15px Bahnschrift, "Arial Narrow", Arial, sans-serif`,t.textAlign=`center`,t.fillText(`01`,r(18),i(-74)-22),t.fillText(`02`,r(18),i(-38)-22),t.fillText(`03`,r(18),i(58)-22),t.strokeStyle=`rgba(198,84,64,0.65)`,t.lineWidth=3,t.setLineDash([14,12]),o(r(55),i(-86),r(55),i(66)),t.setLineDash([]),t.strokeStyle=`rgba(236,233,224,0.55)`,t.lineWidth=4,o(8,0,8,768);let s=new vl(e);return s.colorSpace=lt,s.anisotropy=8,s}function S6(e){let t=1024,n=document.createElement(`canvas`);n.width=t,n.height=320;let r=n.getContext(`2d`),i=r.createLinearGradient(0,0,0,320);i.addColorStop(0,`#b6bec4`),i.addColorStop(.5,`#9ca6ad`),i.addColorStop(1,`#828c94`),r.fillStyle=i,r.fillRect(0,0,t,320);for(let e=0;e<t;e+=8)r.fillStyle=`rgba(18,26,34,0.17)`,r.fillRect(e,0,1,320),r.fillStyle=`rgba(255,255,255,0.12)`,r.fillRect(e+2,0,1,320);for(let e=0;e<46;e++){let e=Math.random()*t;r.fillStyle=`rgba(42,50,58,${.03+Math.random()*.05})`,r.fillRect(e,24+Math.random()*60,2+Math.random()*4,80+Math.random()*190)}r.fillStyle=`#5b6066`,r.fillRect(0,290,t,30),r.fillStyle=`rgba(10,12,15,0.4)`,r.fillRect(0,290,t,3),r.fillStyle=`#1a3149`,r.fillRect(0,24,t,22),r.fillStyle=`#c9a46a`,r.fillRect(0,46,t,3),r.fillStyle=`rgba(238,233,221,0.92)`,r.font=`600 13px Bahnschrift, "Segoe UI", Arial, sans-serif`,r.textBaseline=`middle`;let a=26;for(let e of`WINDWHISPER AERO   ·   风语机库`)r.fillText(e,a,36),a+=r.measureText(e).width+2.4;r.fillStyle=`#28323d`,r.fillRect(132,92,584,200);for(let e=92;e<292;e+=13)r.fillStyle=`rgba(255,255,255,0.065)`,r.fillRect(132,e,584,1.5),r.fillStyle=`rgba(0,0,0,0.26)`,r.fillRect(132,e+2,584,2);for(let e=0;e<6;e++){let t=158+e*94,n=r.createLinearGradient(t,108,t+68,138);n.addColorStop(0,`#8fb0c6`),n.addColorStop(1,`#3d5a70`),r.fillStyle=n,r.fillRect(t,108,68,28),r.fillStyle=`rgba(255,255,255,0.25)`,r.fillRect(t+5,112,26,5),r.strokeStyle=`rgba(8,14,20,0.85)`,r.lineWidth=2,r.strokeRect(t,108,68,28)}r.fillStyle=`rgba(5,9,13,0.85)`,r.fillRect(422,92,4,200),r.fillStyle=`rgba(201,164,106,0.8)`,r.fillRect(128,92,3,200),r.fillRect(717,92,3,200),r.fillStyle=`#3d4a56`,r.fillRect(122,83,604,9),r.fillStyle=`rgba(255,255,255,0.14)`,r.fillRect(122,83,604,2);for(let e=132,t=0;e<716;e+=24,t++)r.fillStyle=t%2==0?`#d9b34c`:`#20272e`,r.fillRect(e,282,Math.min(24,716-e),10);r.fillStyle=`#2c3945`,r.fillRect(738,150,52,142),r.fillStyle=`#d9b35a`,r.fillRect(738,150,52,4),r.fillStyle=`#e8dcc0`,r.fillRect(784,208,3,14),r.fillStyle=`rgba(22,34,46,0.84)`,r.font=`700 62px Bahnschrift, "Arial Narrow", Arial, sans-serif`,r.textAlign=`center`,r.fillText(e,900,148),r.textAlign=`left`,r.font=`600 10px Bahnschrift, Arial, sans-serif`,r.fillStyle=`rgba(30,42,54,0.62)`;let o=808;for(let e of`MAINTENANCE · HANGAR`)r.fillText(e,o,194),o+=r.measureText(e).width+2;for(let e of[114,732])r.fillStyle=`rgba(255,224,168,0.2)`,r.beginPath(),r.arc(e+6,72,18,0,Math.PI*2),r.fill(),r.fillStyle=`#ffe4b0`,r.fillRect(e,68,12,6);let s=new vl(n);return s.colorSpace=lt,s.anisotropy=8,s}function C6(){let t=document.createElement(`canvas`);t.width=256,t.height=512;let n=t.getContext(`2d`),r=n.createLinearGradient(0,0,0,512);r.addColorStop(0,`#cdc8bd`),r.addColorStop(.5,`#bcb7ab`),r.addColorStop(1,`#a29e94`),n.fillStyle=r,n.fillRect(0,0,256,512);for(let e=0;e<60;e++){let e=Math.random()*256;n.fillStyle=`rgba(70,68,62,${.03+Math.random()*.05})`,n.fillRect(e,Math.random()*80,1+Math.random()*3,100+Math.random()*280)}for(let e=64;e<512;e+=64)n.fillStyle=`rgba(60,58,54,0.34)`,n.fillRect(0,e,256,3),n.fillStyle=`rgba(255,255,255,0.22)`,n.fillRect(0,e+3,256,2);for(let e of[128,292])for(let t=0;t<8;t++){let r=10+t*32;n.fillStyle=`#223244`,n.fillRect(r,e,11,36),n.fillStyle=`rgba(140,180,210,0.35)`,n.fillRect(r+2,e+3,3,22)}n.fillStyle=`#b4553f`,n.fillRect(0,438,256,16),n.fillStyle=`rgba(238,233,221,0.85)`,n.fillRect(0,454,256,3);let i=new vl(t);return i.colorSpace=lt,i.wrapS=e,i.anisotropy=8,i}function w6(){let e=document.createElement(`canvas`);e.width=512,e.height=128;let t=e.getContext(`2d`),n=t.createLinearGradient(0,0,0,128);n.addColorStop(0,`#cfcac0`),n.addColorStop(.5,`#bcb6aa`),n.addColorStop(1,`#9b978d`),t.fillStyle=n,t.fillRect(0,0,512,128);for(let e=0;e<512;e+=64)t.fillStyle=`rgba(40,42,44,0.16)`,t.fillRect(e,0,1.5,128);t.fillStyle=`#1c3142`,t.fillRect(24,34,464,58);for(let e=24;e<488;e+=32)t.fillStyle=`rgba(150,190,215,0.28)`,t.fillRect(e+3,38,10,46),t.fillStyle=`rgba(8,14,20,0.7)`,t.fillRect(e,34,2.5,58),Math.random()>.55&&(t.fillStyle=`rgba(255,214,150,0.5)`,t.fillRect(e+14,50,16,38));t.fillStyle=`rgba(255,255,255,0.16)`,t.fillRect(24,34,464,3),t.fillStyle=`rgba(20,24,28,0.3)`,t.fillRect(0,30,512,4),t.fillStyle=`#c9a46a`,t.fillRect(0,96,512,2.5),t.fillStyle=`#26333f`,t.fillRect(232,64,48,58),t.fillStyle=`#8fb0c6`,t.fillRect(238,70,15,46),t.fillRect(259,70,15,46),t.fillStyle=`rgba(22,34,46,0.78)`,t.font=`600 11px Bahnschrift, Arial, sans-serif`;let r=30;for(let e of`WINDWHISPER  OPERATIONS  ·  航站`)t.fillText(e,r,18),r+=t.measureText(e).width+1.8;let i=new vl(e);return i.colorSpace=lt,i.anisotropy=8,i}var T6=class{group=new fi;pois=fy.map(e=>({...e}));water;detailTex;glowTex;mistTex;time=0;mistPuffs=[];mistMat;bldUniforms={uBldNight:{value:0},uBldDay:{value:1},uBldTime:{value:0}};bldShaderBound=!1;streetMat;runwayMat;carMat;carData=[];carGeom;lighthousePos=new H;beamGroup=new fi;beamMat;beaconMat;glowSpriteMats=[];towerRingMat;towerWindowMat;harborLights=null;detailNoise;quality;constructor(e,t,n,r,i,a=2){this.water=t,this.detailTex=n,this.glowTex=r,this.mistTex=i,this.detailNoise=n,this.quality=a,this.group.name=`world-features`,e.add(this.group),this.mistMat=new es({map:i,color:0xffffff,transparent:!0,opacity:.35,depthWrite:!1,fog:!0}),this.mistMat.color.set(`#ffffff`),this.buildInlandWater(),this.buildWaterfall(),this.buildCaldera(),this.buildCanyonRiver(),this.buildCityRiver(),this.buildArch(),this.buildAirport(),this.buildCity(),this.buildHarbor(),this.buildSuburbs()}setQuality(e){this.quality=e,this.buildingMesh&&(this.buildingMesh.castShadow=e>=2)}buildingMesh=null;buildInlandWater(){for(let e of E2()){let t=this.water.createInlandMaterial(`#0c4b63`,e.color,{waveScale:.85,foam:.1,opacity:.93}),n=new Cl(e.r*1.03,64);n.rotateX(-Math.PI/2);let r=new W(n,t);r.position.set(e.x,e.level,e.z),r.renderOrder=1,r.name=`lake_${e.id}`,this.group.add(r)}{let e=this.water.createInlandMaterial(`#094a70`,`#2aa6c8`,{waveScale:1,foam:.12,opacity:.95}),t=new Cl(226,72);t.rotateX(-Math.PI/2);let n=new W(t,e);n.position.set(ly.x,ly.caldera+10,ly.z),n.renderOrder=1,n.name=`caldera-lake`,this.group.add(n)}}buildWaterfall(){let e=f2,t=e.dx,n=e.dz,r=-n,i=t;{let t=this.water.createInlandMaterial(`#0c5370`,`#3bb6d6`,{waveScale:.85,foam:.12,opacity:.94}),n=new Cl(e.upperR,64);n.rotateX(-Math.PI/2);let r=new W(n,t);r.position.set(e.ux,e.upperLevel,e.uz),r.renderOrder=1,this.group.add(r)}{let t=this.water.createInlandMaterial(`#0d5b75`,`#52c4d9`,{waveScale:1.25,foam:.5,opacity:.94}),n=new Cl(e.poolR,64);n.rotateX(-Math.PI/2);let r=new W(n,t);r.position.set(e.poolX,e.poolLevel,e.poolZ),r.renderOrder=1,this.group.add(r)}{let r=[];for(let i=0;i<=22;i++){let a=my(120,e.lipDist-6,i/22),o=e.upperLevel;r.push({x:e.ux+t*a,y:o,z:e.uz+n*a,w:14.5})}let i=this.water.createInlandMaterial(`#0d5a78`,`#43b9d8`,{waveScale:1.15,flowSpeed:2.2,foam:.55,opacity:.95});i.uniforms.uFlowDir.value.set(t,n);let a=new W(m6(r),i);a.renderOrder=1,this.group.add(a)}let a=d6(e.lipX,e.upperLevel+.6,e.lipZ);f2.poolR*.9+900-171;let o=d6(e.ux+t*735,e.poolLevel+1.5,e.uz+n*735);for(let e=0;e<2;e++){let r=h6(a,o,t,n,24+e*5,42+e*8,4+e*3),i=this.water.createFallMaterial(e);i.uniforms.uTint.value.set(e===0?`#86cfe9`:`#b9e8f5`),i.uniforms.uOpacity.value=e===0?.96:.68;let s=new W(r,i);s.position.y=-e*.6,s.frustumCulled=!1,s.renderOrder=2,s.name=`waterfall-sheet-${e}`,this.group.add(s)}let s=vy(7781);for(let a=0;a<26;a++){let o=this.mistMat.clone();o.opacity=.26+s()*.24,o.color.set(`#e9f6ff`);let c=new ms(o),l=a<16,u=l?705+s()*130:E6(s,.45,.95),d=(s()*2-1)*(l?74:26),f=l?e.poolLevel+12+s()*55:my(e.upperLevel,e.poolLevel,((u-442)/293)**1.6)+6,p=d6(e.ux+t*u+r*d,f,e.uz+n*u+i*d);c.position.copy(p);let m=l?65+s()*95:34+s()*44;c.scale.set(m,m,1),c.renderOrder=5,this.group.add(c),this.mistPuffs.push({sprite:c,base:p,phase:s()*Math.PI*2,drift:(s()-.5)*14,rise:l?5+s()*8:2+s()*3,scale:m})}for(let a=0;a<5;a++){let o=this.mistMat.clone();o.opacity=.6,o.color.set(`#ffffff`);let s=new ms(o),c=(a-2)*14,l=d6(e.ux+t*745+r*c,e.poolLevel+5,e.uz+n*745+i*c);s.position.copy(l),s.scale.set(55,48,1),s.renderOrder=5,this.group.add(s),this.mistPuffs.push({sprite:s,base:l,phase:a*1.3,drift:0,rise:7,scale:55})}}buildCanyonRiver(){let e=[];for(let t=-2180;t<=2020;t+=22)e.push({x:m2(t),y:158.5,z:t,w:17+4*Math.sin(t*.006)});let t=this.water.createInlandMaterial(`#0c5868`,`#39b6b2`,{waveScale:1.15,flowSpeed:1.6,foam:.42,opacity:.95});t.uniforms.uFlowDir.value.set(1,0);let n=new W(m6(e),t);n.renderOrder=1,n.name=`canyon-river`,this.group.add(n)}buildCityRiver(){let e=[];for(let t=y2.start-20;t<=y2.end+10;t+=14)e.push({x:t,y:b2(t)+.04,z:_2(t),w:35+5*Math.sin(t*.006)});let t=this.water.createInlandMaterial(`#153f58`,`#3b90a8`,{waveScale:.95,flowSpeed:1.35,foam:.22,opacity:.94});t.uniforms.uFlowDir.value.set(1,.12);let n=new W(m6(e),t);n.renderOrder=1,n.name=`city-river`,this.group.add(n)}buildCaldera(){let e=vy(5521);for(let t=0;t<9;t++){let t=this.mistMat.clone();t.opacity=.16+e()*.14,t.color.set(`#ece7e2`);let n=new ms(t),r=e()*Math.PI*2,i=e()*150,a=d6(ly.x+Math.cos(r)*i,ly.caldera+22+e()*22,ly.z+Math.sin(r)*i);n.position.copy(a);let o=85+e()*110;n.scale.set(o,o,1),this.group.add(n),this.mistPuffs.push({sprite:n,base:a,phase:e()*6,drift:(e()-.5)*10,rise:6+e()*6,scale:o})}}buildArch(){let e=3280,t=-360,n=e4(e,t),r=new pf(206,42,16,56,Math.PI),i=r.attributes.position;for(let e=0;e<i.count;e++){let t=i.getX(e),n=i.getY(e),r=i.getZ(e),a=X(t*.024+3.1,n*.024+r*.018,3,331)-.5;Math.hypot(+n,r);let o=1+a*.16;i.setXYZ(e,t*o,+n*o,r*(1+a*.3)*1.55)}r.computeVertexNormals();let a=new Float32Array(i.count*3),o=new U(`#c48a5b`),s=new U(`#9a5a3d`),c=new U(`#e0b27b`),l=new U;for(let e=0;e<i.count;e++){let t=i.getY(e)+206,n=J(t/248/2,0,1),r=Math.sin(t*.075+X(i.getX(e)*.02,i.getZ(e)*.02,2,76)*5)*.5+.5;l.copy(s).lerp(o,r).lerp(c,Y(.45,.95,n)*.65),a[e*3]=l.r,a[e*3+1]=l.g,a[e*3+2]=l.b}r.setAttribute(`color`,new eo(a,3));let u=new Tf({vertexColors:!0,roughness:.96,metalness:0});u.onBeforeCompile=e=>{e.uniforms.uDetailTex={value:this.detailNoise},e.vertexShader=`varying vec3 vArchPos;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 vArchPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`),e.fragmentShader=`uniform sampler2D uDetailTex;
varying vec3 vArchPos;
`+e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
        vec4 an = texture2D(uDetailTex, vArchPos.xz * 0.03 + vArchPos.y * 0.012);
        vec4 an2 = texture2D(uDetailTex, vArchPos.xy * 0.07 + vArchPos.zz * 0.02);
        float st = sin(vArchPos.y * 0.16 + an.b * 8.0) * 0.5 + 0.5;
        diffuseColor.rgb *= (0.76 + 0.36 * st) * (0.82 + 0.34 * an.g) * (0.9 + 0.2 * an2.r);
      `)},u.customProgramCacheKey=()=>`skybound-arch-rock-v1`;let d=new W(r,u);d.position.set(e,n-34,t),d.name=`tianmen-arch`,d.castShadow=this.quality>=2,d.receiveShadow=!0,this.group.add(d);let f=$(`#9c6748`,.97,0),p=new uf(1,1),m=vy(9301);for(let n=-1;n<=1;n+=2)for(let r=0;r<4;r++){let r=new W(p,f),i=e+n*(206+(m()-.5)*45),a=t+(m()-.5)*150,o=e4(i,a);r.position.set(i,o+6,a),r.scale.set(40+m()*34,24+m()*28,36+m()*28),r.rotation.set(m()*.5,m()*3,m()*.4),r.castShadow=this.quality>=2,r.receiveShadow=!0,this.group.add(r)}}buildAirport(){let e=sy,t=e.elev,n=e.runwayHalfLen*2,r=document.createElement(`canvas`);r.width=256,r.height=2048;let i=r.getContext(`2d`);i.fillStyle=`#2c3038`,i.fillRect(0,0,256,2048);let a=i.getImageData(0,0,256,2048);for(let e=0;e<a.data.length;e+=4){let t=(Math.random()-.5)*22;a.data[e]=J(a.data[e]+t,0,255),a.data[e+1]=J(a.data[e+1]+t,0,255),a.data[e+2]=J(a.data[e+2]+t,0,255)}i.putImageData(a,0,0),i.fillStyle=`rgba(10,10,12,0.14)`;for(let e=0;e<30;e++)i.fillRect(70+Math.random()*50,90+Math.random()*260,10+Math.random()*12,80+Math.random()*120),i.fillRect(130+Math.random()*40,1708+Math.random()*250,10+Math.random()*12,80+Math.random()*110);i.fillStyle=`#e9e7df`,i.fillRect(18,60,8,1928),i.fillRect(230,60,8,1928);for(let e=230;e<1818;e+=86)i.fillRect(124,e,8,48);for(let e=0;e<2;e++){let t=e===0?60:1910;for(let e=0;e<6;e++)i.fillRect(52+e*26,t,14,78),i.fillRect(52+e*26,t,14,78);i.save();let n=e===0?235:1813;i.translate(128,n),e===1&&i.rotate(Math.PI),i.font=`bold 92px Arial, sans-serif`,i.textAlign=`center`,i.textBaseline=`middle`,i.fillText(`36`,0,0),i.restore()}let o=new vl(r);o.colorSpace=lt,o.anisotropy=8;let s=$(`#474b50`,.92,0),c=new W(new df(e.runwayHalfWidth*2+14,n+14),s);c.rotation.x=-Math.PI/2,c.position.set(e.x,t+.045,e.z),c.receiveShadow=!0,this.group.add(c);let l=new Tf({map:o,roughness:.88,metalness:0}),u=new W(new df(e.runwayHalfWidth*2,n),l);u.rotation.x=-Math.PI/2,u.position.set(e.x,t+.075,e.z),u.receiveShadow=!0,u.name=`runway`,this.group.add(u);let d=$(`#3a3e45`,.9,.02),f=e.x+112,p=e.z-140,m=new W(new df(170,250),new Tf({map:x6(),roughness:.9,metalness:.02}));m.rotation.x=-Math.PI/2,m.position.set(f,t+.065,p),m.receiveShadow=!0,this.group.add(m);let h=new W(new df(22,520),d);h.rotation.x=-Math.PI/2,h.position.set(e.x+42,t+.07,e.z+10),h.receiveShadow=!0,this.group.add(h);let g=new W(new df(120,22),d);g.rotation.x=-Math.PI/2,g.position.set(e.x+100,t+.072,e.z-110),g.receiveShadow=!0,this.group.add(g);let _=new W(new df(120,22),d);_.rotation.x=-Math.PI/2,_.position.set(e.x+100,t+.072,e.z-250),_.receiveShadow=!0,this.group.add(_);let v=f6(`#d2aa3e`),y=(e,n,r,i)=>{let a=new W(new df(e,n),v);a.rotation.x=-Math.PI/2,a.position.set(r,t+.088,i),this.group.add(a)};y(.45,512,e.x+42,e.z+10),y(112,.45,e.x+94,e.z-110),y(112,.45,e.x+94,e.z-250);let b=$(`#98a2aa`,.58,.35),x=new Tf({color:`#7d8b98`,roughness:.42,metalness:.5}),S=$(`#b7c0c6`,.4,.55),C=new Su;C.moveTo(29,0),C.absarc(0,0,29,0,Math.PI,!1),C.lineTo(29,0);let w=new sf(C,{depth:62,bevelEnabled:!1,curveSegments:22});w.scale(1,.5,1);let T=new G(.7,.5,62);for(let e=0;e<2;e++){let n=f+85,r=p-55+e*90,i=e===0?`H-01`:`H-02`,a=new W(new G(58,16,62),b);a.position.set(n,t+8,r);let o=new W(w,x);o.position.set(n,t+16,r-31);let s=new W(T,S);s.position.set(n,t+16+14.5,r);let c=new W(new df(58,16),new Tf({map:S6(i),roughness:.62,metalness:.25}));c.rotation.y=-Math.PI/2,c.position.set(n-29.08,t+8,r);let l=new W(new G(1.6,.55,60),S);l.position.set(n-29.2,t+16.05,r);let u=new W(new G(60,.5,64),$(`#8a8d90`,.9,.02));u.position.set(n,t+.25,r),this.group.add(a,o,s,c,l,u),p6(a,!0,!0),p6(o,!0,!0),p6(l,!0,!1),c.receiveShadow=!0}{let e=f+35,n=p+135,r=$(`#c9c5ba`,.82,.05),i=$(`#8a877f`,.8,.06),a=$(`#3b444d`,.45,.7),o=new W(new G(13,5,13),r);o.position.set(e,t+2.5,n);let s=new W(new K(4.3,5.7,30,24),new Tf({map:C6(),roughness:.82,metalness:.05}));s.position.set(e,t+20,n);let c=new W(new K(6.2,5.4,1.8,24),i);c.position.set(e,t+35.9,n);let l=new W(new K(9.8,7,1.5,28),r);l.position.set(e,t+37.55,n);let u=new Tf({color:`#14283b`,roughness:.12,metalness:.72,emissive:new U(`#ffb45e`),emissiveIntensity:0}),d=new W(new K(8.5,7.6,4.6,28,1,!0),u);d.position.set(e,t+40.6,n),u.userData.towerGlass=!0;let m=new G(.18,4.65,.18);for(let r=0;r<16;r++){let i=r/16*Math.PI*2,o=new W(m,a);o.position.set(e+Math.cos(i)*8.12,t+40.6,n+Math.sin(i)*8.12),o.rotation.y=-i,this.group.add(o)}let h=new W(new pf(8.56,.14,6,36),a);h.rotation.x=Math.PI/2,h.position.set(e,t+42.95,n);let g=new W(new pf(7.64,.14,6,36),a);g.rotation.x=Math.PI/2,g.position.set(e,t+38.3,n);let _=new W(new K(9.5,9,1,28),r);_.position.set(e,t+43.4,n);let v=new W(new K(9.7,9.7,.3,28),i);v.position.set(e,t+42.95,n);let y=new W(new K(2.6,3.1,1.5,16),i);y.position.set(e,t+44.65,n);let b=new W(new pf(9.15,.09,5,40),a);b.rotation.x=Math.PI/2,b.position.set(e,t+39.4,n);let x=new K(.06,.06,1.9,5);for(let r=0;r<14;r++){let i=r/14*Math.PI*2,o=new W(x,a);o.position.set(e+Math.cos(i)*9.15,t+38.45,n+Math.sin(i)*9.15),this.group.add(o)}let S=new W(new K(.09,.2,9,6),a);S.position.set(e,t+49.7,n);let C=new xs({color:`#ff5a4a`}),w=new W(new ff(.38,10,8),C);w.position.set(e,t+54.4,n);let T=new es({map:this.glowTex,color:`#ff6a52`,transparent:!0,opacity:0,depthWrite:!1,blending:2,fog:!0}),E=new ms(T);E.position.set(e,t+54.4,n),E.scale.set(11,11,1),this.group.add(o,s,c,l,d,h,g,_,v,y,b,S,w,E),this.glowSpriteMats.push(T),this.airportBeaconMat=C,p6(o,!0,!0),p6(s,!0,!0),p6(l,!0,!1),this.towerCabMat=u,this.towerCabX=e,this.towerCabY=t+40.6,this.towerCabZ=n;let D=f+18,O=p+110,k=new W(new G(28,6.6,12),r);k.position.set(D,t+3.3,O);let A=new W(new df(28,6.6),new Tf({map:w6(),roughness:.55,metalness:.2}));A.rotation.y=-Math.PI/2,A.position.set(D-14.06,t+3.3,O);let j=new W(new G(29,.45,13),i);j.position.set(D,t+6.82,O);let M=new W(new G(3.2,.22,7),a);M.position.set(D-15.4,t+3.5,O),this.group.add(k,A,j,M),p6(k,!0,!0),p6(j,!0,!1),A.receiveShadow=!0}{let n=e.x-52,r=e.z+220,i=new W(new K(.16,.22,10,6),$(`#e5e5e5`,.6,.3));i.position.set(n,t+5,r),this.group.add(i);for(let e=0;e<4;e++){let i=new W(new K(.75-e*.13,.95-e*.13,1.6,10,1,!0),$(e%2==0?`#ff7a2f`:`#f4f1e8`,.9,0,{side:2}));i.rotation.z=Math.PI/2-.22,i.position.set(n+1.3+e*1.45,t+9.6-e*.32,r),this.group.add(i)}}for(let e=0;e<2;e++){let n=f+62,r=p+88+e*12,i=new W(new K(4,4,8.5,18),$(`#d9dbd8`,.5,.35));i.position.set(n,t+4.8,r);let a=new W(new wl(4.15,1.2,18),$(`#b8bcba`,.45,.4));a.position.set(n,t+9.65,r);let o=new W(new K(4.05,4.05,.7,18),$(`#9b4a3a`,.6,.2));o.position.set(n,t+6.4,r),this.group.add(i,a,o),p6(i,!0,!0)}let E=[{id:`lark`,dx:30,dz:-74,yaw:Math.PI/2+.05},{id:`zephyr`,dx:30,dz:-38,yaw:Math.PI/2-.04},{id:`atlas`,dx:32,dz:58,yaw:Math.PI/2+.03}];for(let e of E){let n=py.find(t=>t.id===e.id)??py[0],r=new l6(this.glowTex,!1);r.applyPreset(n),r.group.position.set(f+e.dx,t+.1+d3,p+e.dz),r.group.rotation.y=e.yaw,r.group.updateMatrixWorld(!0),p6(r.group,!0,!1),this.group.add(r.group)}let D=[];for(let n=e.z-e.runwayHalfLen;n<=e.z+e.runwayHalfLen;n+=55)for(let r of[-1,1])D.push(e.x+r*(e.runwayHalfWidth+3.5),t+.7,n);for(let n=-4;n<=4;n++)D.push(e.x+n*4.4,t+.7,e.z-e.runwayHalfLen-8),D.push(e.x+n*4.4,t+.7,e.z+e.runwayHalfLen+8);for(let n=0;n<10;n++)D.push(e.x+42+(n%2?14:-14),t+.8,e.z-250+n*52);let O=new go;O.setAttribute(`position`,new ro(D,3)),this.runwayMat=new ul({map:this.glowTex,color:`#ffd596`,size:9,sizeAttenuation:!0,transparent:!0,opacity:0,depthWrite:!1,blending:2,fog:!0});let k=new hl(O,this.runwayMat);k.frustumCulled=!1,k.renderOrder=6,this.group.add(k);let A=new es({map:this.glowTex,color:`#ffd9a0`,transparent:!0,opacity:0,depthWrite:!1,blending:2,fog:!0}),j=$(`#5a6068`,.55,.55),M=$(`#d9c7a2`,.5,.2);for(let[e,n]of[[-64,-112],[-64,10],[24,-100],[24,10]]){let r=f+e,i=p+n,a=new W(new K(.22,.34,15,8),j);a.position.set(r,t+7.5,i);let o=new W(new G(3.4,.35,.9),j);o.position.set(r,t+15.1,i);for(let e of[-1.05,0,1.05]){let n=new W(new G(.85,.18,.7),M);n.position.set(r+e,t+14.86,i),this.group.add(n)}this.group.add(a,o),p6(a,!0,!1);let s=new ms(A);s.position.set(r,t+14.8,i),s.scale.set(30,30,1),s.renderOrder=6,this.group.add(s)}this.glowSpriteMats.push(A)}towerCabMat=null;airportBeaconMat=null;towerCabX=0;towerCabY=0;towerCabZ=0;buildCity(){let e=cy,t=e.baseElev,n=vy(20260418),r=[-1040,-800,-560,-320,-80,160,400,640,880,1040].map(t=>e.x+t),i=[-860,-640,-420,-200,20,250,470,680,880].map(t=>e.z+t),a={x:e.x+140,z:e.z-110},o=(t,n,r=0)=>{let i=(t-e.x)/e.rx,a=(n-e.z)/e.rz;return Math.sqrt(i*i+a*a)<.855-r},s=(e,t)=>e>-840&&e<-420&&t>4620&&t<5e3,c=(e,t,n)=>Math.abs(t-_2(e))<n,l=(e,t,n)=>Math.hypot(e-a.x,t-a.z)<n,u=[],d=(e,t,n,r)=>{Math.hypot(n-e,r-t)>6&&u.push({ax:e,az:t,bx:n,bz:r})};for(let t of r){let n=e.z-e.rz*.95,r=e.z+e.rz*.95,i=null;for(let e=n;e<=r;e+=10){let n=o(t,e,.01)&&!c(t,e,62)&&!l(t,e,44);if(n&&i===null&&(i=e),(!n||e+10>r)&&i!==null){let r=n?e:e-10;r-i>20&&d(t,i,t,r),i=null}}}for(let t of i){let n=e.x-e.rx*.92,r=e.x+e.rx*.92,i=null;for(let e=n;e<=r;e+=10){let n=o(e,t,.012)&&!c(e,t,62)&&!l(e,t,44);if(n&&i===null&&(i=e),(!n||e+10>r)&&i!==null){let r=n?e:e-10;r-i>20&&d(i,t,r,t),i=null}}}let f=u.length,p=new G(1,1,1),m=new _c(p,$(`#2b2f37`,.86,.04),f),h=new _c(p,$(`#8d9197`,.88,.02),f),g=new di,_=[];for(let e=0;e<f;e++){let n=u[e],r=n.bx-n.ax,i=n.bz-n.az,a=Math.hypot(r,i),o=Math.abs(r)>Math.abs(i),s=(n.ax+n.bx)/2,c=(n.az+n.bz)/2;g.position.set(s,t+.06,c),g.rotation.set(0,0,0),g.scale.set(o?a+5:25,.12,o?25:a+5),g.updateMatrix(),h.setMatrixAt(e,g.matrix),g.position.set(s,t+.17,c),g.scale.set(o?a:16,.14,o?16:a),g.updateMatrix(),m.setMatrixAt(e,g.matrix);let l=Math.floor(a/14);for(let e=0;e<=l;e++){let t=l===0?.5:e/l;_.push({x:n.ax+r*t,z:n.az+i*t,ry:o?0:Math.PI/2})}}m.instanceMatrix.needsUpdate=!0,h.instanceMatrix.needsUpdate=!0,m.receiveShadow=!0,h.receiveShadow=!0,m.frustumCulled=!1,h.frustumCulled=!1,this.group.add(h,m);let v=new _c(p,$(`#d9d4c4`,.8,0),_.length);for(let e=0;e<_.length;e++){let n=_[e];g.position.set(n.x,t+.25,n.z),g.rotation.set(0,n.ry,0),g.scale.set(n.ry===0?4.2:.34,.03,n.ry===0?.34:4.2),g.updateMatrix(),v.setMatrixAt(e,g.matrix)}v.instanceMatrix.needsUpdate=!0,v.frustumCulled=!1,this.group.add(v);let y=$(`#bfc4c9`,.72,.12),b=$(`#343942`,.84,.04),x=$(`#d6d3ca`,.55,.3),S=[];for(let e of r){let n=_2(e);if(!o(e,n,.03)||l(e,n,30))continue;let r=new fi,i=new W(new G(20,1.1,132),b);i.position.set(0,.2,0),r.add(i);for(let e of[-11,11]){let t=new W(new G(.7,1.25,132),y);t.position.set(e,1.25,0),r.add(t);let n=new W(new pf(33,.55,6,26,Math.PI),x);n.rotation.y=Math.PI/2,n.position.set(e,.9,0),n.scale.set(1,.95,1),r.add(n);for(let t=-2;t<=2;t++){if(t===0)continue;let n=Math.sqrt(Math.max(0,1089-t*14*(t*14))),i=new W(new G(.22,n,.22),x);i.position.set(e,1.2+n/2,t*14),r.add(i)}}for(let e of[-22,22]){let t=new W(new G(26,15,5),y);t.position.set(0,-7.2,e),r.add(t)}r.position.set(e,t,n),p6(r,this.quality>=2,!0),this.group.add(r),S.push({x:e,z:n})}let C=[],w=[`#72808f`,`#8b949d`,`#b4a48f`,`#cfd2d0`,`#4b687b`,`#546f8f`,`#5b636d`,`#9c7f68`,`#dfe0da`,`#667a86`,`#3f5669`];for(let e=0;e<r.length-1;e++)for(let t=0;t<i.length-1;t++){let u=r[e],d=r[e+1],f=i[t],p=i[t+1],m=(u+d)/2,h=(f+p)/2;if(!o(m,h,.015)||s(m,h)||c(m,h,118)||l(m,h,82))continue;let g=Math.hypot(m-a.x,h-a.z),_=g<360?0:g<800?1:2,v=_===0?.96:_===1?.82:.68;for(let e=-1;e<=1;e+=2)for(let t=-1;t<=1;t+=2){if(n()>v)continue;let r=m+e*97*.5,i=h+t*92*.52,a=50+n()*35,u=44+n()*38,d;if(c(r,i,88+Math.max(a,u)*.38)||s(r,i)||l(r,i,62+Math.max(a,u)*.55)||!o(r+a/2,i+u/2,.012)||!o(r-a/2,i-u/2,.012)||!o(r+a/2,i-u/2,.012)||!o(r-a/2,i+u/2,.012))continue;d=_===0?my(340,150,g/360):_===1?my(150,62,(g-360)/440):26+40*Y(1150,800,g);let f=20+n()**(_===0?.42:.72)*d;_===0&&n()>.62&&(f=Math.max(f,205+n()*130)),_===1&&n()>.86&&(f=Math.max(f,140+n()*65)),f=Math.round(f/2)*2,C.push({x:r,z:i,w:a,h:f,d:u,color:w[Math.floor(n()*w.length)],seed:n()*10,roof:n()>.25})}}let T=[[a.x-155,a.z+55,66,286,62,`#5a7388`],[a.x+150,a.z-95,60,245,58,`#7d8b96`],[a.x-72,a.z-150,56,218,54,`#4b6478`],[a.x+175,a.z+88,64,190,58,`#b4a48f`]];for(let[e,t,r,i,a,s]of T)o(e,t,.03)&&!c(e,t,100)&&!l(e,t,92)&&C.push({x:e,z:t,w:r,h:i,d:a,color:s,seed:n()*10,roof:!0});let E=new G(1,1,1);E.translate(0,.5,0);let D=new Float32Array(C.length*3),O=new Float32Array(C.length),k=new Tf({color:0xffffff,roughness:.58,metalness:.22,emissive:0}),A=this.bldUniforms;k.onBeforeCompile=e=>{e.uniforms.uBldNight=A.uBldNight,e.uniforms.uBldDay=A.uBldDay,e.uniforms.uBldTime=A.uBldTime,e.vertexShader=g6+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
`+_6),e.fragmentShader=v6+e.fragmentShader.replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
`+y6).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
`+b6),this.bldShaderBound=!0},k.customProgramCacheKey=()=>`skybound-buildings-v3`;let j=new _c(E,k,C.length),M=new U,N=[];for(let e=0;e<C.length;e++){let n=C[e];g.position.set(n.x,t,n.z),g.rotation.set(0,0,0),g.scale.set(n.w,n.h,n.d),g.updateMatrix(),j.setMatrixAt(e,g.matrix),M.set(n.color),j.setColorAt(e,M),D[e*3]=n.w,D[e*3+1]=n.h,D[e*3+2]=n.d,O[e]=n.seed,n.roof&&n.h>40&&(N.push({x:n.x,y:t+n.h,z:n.z,w:n.w*(.3+.2*_y(e,3,71)),h:4+_y(e,5,72)*9,d:n.d*(.3+.2*_y(e,7,73))}),n.h>190&&N.push({x:n.x+(_y(e,1,44)-.5)*n.w*.3,y:t+n.h+9,z:n.z+(_y(e,2,44)-.5)*n.d*.3,w:3.4,h:24+_y(e,4,44)*16,d:3.4}))}E.setAttribute(`aBldSize`,new lc(D,3)),E.setAttribute(`aBldSeed`,new lc(O,1)),j.instanceMatrix.needsUpdate=!0,j.instanceColor&&(j.instanceColor.needsUpdate=!0),j.castShadow=this.quality>=2,j.receiveShadow=!0,j.frustumCulled=!1,j.name=`city-buildings`,this.group.add(j),this.buildingMesh=j;let P=new _c(new G(1,1,1),$(`#565c64`,.75,.25),N.length);for(let e=0;e<N.length;e++){let t=N[e];g.position.set(t.x,t.y+t.h/2,t.z),g.rotation.set(0,0,0),g.scale.set(t.w,t.h,t.d),g.updateMatrix(),P.setMatrixAt(e,g.matrix)}P.instanceMatrix.needsUpdate=!0,P.frustumCulled=!1,P.castShadow=this.quality>=2,this.group.add(P),this.buildXinggangTower(a.x,t,a.z);{let e=new W(this.buildHeightHuggingPlane(-860,4590,480,420,16,14,.16),$(`#5d8a4a`,.95,0));e.receiveShadow=!0,this.group.add(e);let t=$(`#c9b99a`,.9,0);for(let e=0;e<4;e++){let n=e/4*Math.PI*2+.4,r=new W(this.buildHeightHuggingPlane(-640+Math.cos(n)*95-102.5,4780+Math.sin(n)*95-9,205,14,12,1,.28),t);r.rotation.y=0}let{geos:n,material:r}=C4(),i=new _c(n.broadleaf,r,54),a=vy(8802),o=0,s=0;for(;o<54&&s++<400;){let e=-855+a()*465,t=4610+a()*380;if(Math.hypot(e+640,t-4780)<112||t<4600)continue;let n=e4(e,t),r=a()<.25;g.position.set(e,n-.15,t),g.rotation.set(0,a()*6.28,0);let s=(r?.55:.6)+a()*.45;g.scale.set(s,s,s),g.updateMatrix(),i.setMatrixAt(o,g.matrix),M.setRGB(.85+a()*.15,1+a()*.05,.8+a()*.15),i.setColorAt(o,M),o++}i.count=o,i.instanceMatrix.needsUpdate=!0,i.instanceColor&&(i.instanceColor.needsUpdate=!0),i.computeBoundingSphere(),i.castShadow=this.quality>=2,i.receiveShadow=!0,this.group.add(i);let c=new fi,l=new W(new wl(9,5,8),$(`#9b4a3c`,.8,.05));l.position.y=8.5;for(let e=0;e<6;e++){let t=e/6*Math.PI*2,n=new W(new K(.35,.35,6,6),$(`#e4ddcc`,.8,0));n.position.set(Math.cos(t)*6.2,3,Math.sin(t)*6.2),c.add(n)}c.add(l);let u=e4(-760,4910);c.position.set(-760,u,4910),this.group.add(c)}{let n=[];for(let e=0;e<r.length;e++)for(let a=0;a<i.length;a++){let s=r[e],l=i[a];if(o(s,l,.03))for(let e of[-9.5,9.5])for(let r of[-9.5,9.5])c(s,l,12)||n.push(s+e,t+9,l+r)}for(let e of S)n.push(e.x-11,t+10,e.z-40,e.x-11,t+10,e.z+40,e.x+11,t+10,e.z-40,e.x+11,t+10,e.z+40);for(let r=e.x-1050;r<=e.x+1e3;r+=110)for(let e of[-1,1]){let i=_2(r)+e*95;o(r,i,.03)&&n.push(r,t+8.2,i)}let a=new go;a.setAttribute(`position`,new ro(n,3)),this.streetMat=new ul({map:this.glowTex,color:`#ffc26b`,size:13,sizeAttenuation:!0,transparent:!0,opacity:0,depthWrite:!1,blending:2,fog:!0});let s=new hl(a,this.streetMat);s.frustumCulled=!1,s.renderOrder=6,this.group.add(s)}{let n=new Float32Array(450),a=new Float32Array(450),s=vy(4433),c=r.filter(t=>o(t,e.z,.03)),l=i.filter(t=>o(e.x,t,.03));for(let t=0;t<150;t++)if(s()<.58){let n=c[Math.floor(s()*c.length)];_2(n);let r=s()<.5?1:-1;this.carData.push({axis:`z`,line:n,pos:e.z-900+s()*1800,speed:(14+s()*12)*r,min:e.z-980,max:e.z+980,lane:r>0?4.2:-4.2}),r>0?(a[t*3]=1,a[t*3+1]=.93,a[t*3+2]=.8):(a[t*3]=1,a[t*3+1]=.22,a[t*3+2]=.12)}else{let n=l[Math.floor(s()*l.length)],r=s()<.5?1:-1;this.carData.push({axis:`x`,line:n,pos:e.x-1050+s()*2100,speed:(14+s()*12)*r,min:e.x-1100,max:e.x+1100,lane:r>0?4.2:-4.2}),r>0?(a[t*3]=1,a[t*3+1]=.93,a[t*3+2]=.8):(a[t*3]=1,a[t*3+1]=.22,a[t*3+2]=.12)}this.carGeom=new go,this.carGeom.setAttribute(`position`,new eo(n,3)),this.carGeom.setAttribute(`color`,new eo(a,3)),this.carGeom.boundingSphere=new so(new H(e.x,t,e.z),2e3),this.carMat=new ul({map:this.glowTex,size:8,sizeAttenuation:!0,transparent:!0,opacity:0,vertexColors:!0,depthWrite:!1,blending:2,fog:!0});let u=new hl(this.carGeom,this.carMat);u.frustumCulled=!1,u.renderOrder=6,this.group.add(u),this.updateTrafficPositions(0)}}buildHeightHuggingPlane(e,t,n,r,i,a,o){let s=i+1,c=a+1,l=new Float32Array(s*c*3),u=new Float32Array(s*c*2);for(let d=0;d<c;d++)for(let c=0;c<s;c++){let f=e+c/i*n,p=t+d/a*r,m=d*s+c;l[m*3]=f,l[m*3+1]=e4(f,p)+o,l[m*3+2]=p,u[m*2]=c/i,u[m*2+1]=d/a}let d=[];for(let e=0;e<a;e++)for(let t=0;t<i;t++){let n=e*s+t,r=n+1,i=n+s,a=i+1;d.push(n,i,r,r,i,a)}let f=new go;return f.setAttribute(`position`,new eo(l,3)),f.setAttribute(`uv`,new eo(u,2)),f.setIndex(d),f.computeVertexNormals(),f}updateTrafficPositions(e){let t=this.carGeom.attributes.position,n=t.array,r=cy.baseElev+.95;for(let t=0;t<this.carData.length;t++){let i=this.carData[t];if(i.pos+=i.speed*e,i.pos>i.max&&(i.pos=i.min),i.pos<i.min&&(i.pos=i.max),i.axis===`z`)n[t*3]=i.line+i.lane,n[t*3+1]=r,n[t*3+2]=i.pos;else{let e=i.line+i.lane;Math.abs(e-_2(i.pos))<14&&(e=_2(i.pos)+Math.sign(i.lane)*14),n[t*3]=i.pos,n[t*3+1]=r,n[t*3+2]=e}}t.needsUpdate=!0}buildXinggangTower(e,t,n){let r=new fi;r.name=`xinggang-tower`;let i=$(`#c8d2dc`,.35,.75),a=$(`#3c4c5c`,.42,.6),o=$(`#1f4566`,.12,.82),s=new W(new K(40,46,24,24),$(`#5c6f80`,.35,.45));s.position.y=12,r.add(s);let c=new W(new K(40.6,40.6,3.2,24),$(`#ffcf8a`,.4,.2,{emissive:new U(`#ffb45c`),emissiveIntensity:0}));c.position.y=21,c.material.userData.towerBand=!0,this.towerBandMats.push(c.material),r.add(c);for(let[e,t,n,a]of[[24,18,48,205],[18,13,300,110],[13,8.5,410,72]]){let s=new W(new K(t,e,a,20,1,!0),o);s.position.y=n+a/2,s.castShadow=this.quality>=2,s.receiveShadow=!0,r.add(s);for(let o=0;o<8;o++){let s=o/8*Math.PI*2,c=new W(new G(1.1,a,2.2),i),l=(e+t)/2+.6;c.position.set(Math.cos(s)*l,n+a/2,Math.sin(s)*l),c.rotation.y=-s+Math.PI/2,c.castShadow=this.quality>=2,r.add(c)}}let l=[58,96,134,172,210,246,282,318,352,386,420,452];for(let e=0;e<l.length;e++){let t=l[e],n;n=t<205?my(24,18,(t-24)/181):t<300?my(18,13,(t-205)/95):my(13,8.5,(t-300)/110);let i=new W(new pf(n+.25,.52,6,32),$(`#ffd08a`,.4,.3,{emissive:new U(`#ffb45c`),emissiveIntensity:0}));i.rotation.x=Math.PI/2,i.position.y=t,this.towerBandMats.push(i.material),r.add(i)}let u=new W(new K(27,21,15,24),i);u.position.y=301,r.add(u);let d=new W(new K(27.3,21.4,6.2,24,1,!0),o);d.position.y=302,r.add(d);let f=new W(new K(27.6,21.6,2.6,24,1,!0),f6(`#ffc06a`,0,{blending:2,side:2,depthWrite:!1}));f.position.y=303.5,this.towerGlowMats.push(f.material),r.add(f);let p=new W(new K(29,28,2.2,24),a);p.position.y=309.6,r.add(p);let m=new W(new wl(9,26,16),i);m.position.y=447,r.add(m);let h=new W(new K(.35,1.8,78,8),i);h.position.y=498,r.add(h);let g=new W(new ff(1.5,10,8),f6(`#ff5a4a`,1,{fog:!1}));g.position.y=539,this.beaconMat=g.material,r.add(g);let _=new es({map:this.glowTex,color:`#ff7a5c`,transparent:!0,opacity:.8,depthWrite:!1,blending:2,fog:!1}),v=new ms(_);v.position.y=539,v.scale.set(14,14,1),this.towerBeaconGlow=_,r.add(v);let y=new W(new pf(9.5,.45,6,24),f6(`#ffe1a8`,0,{blending:2,depthWrite:!1}));y.rotation.x=Math.PI/2,y.position.y=436,this.towerGlowMats.push(y.material),r.add(y),r.position.set(e,t,n),p6(r,this.quality>=2,!0),this.group.add(r)}towerBandMats=[];towerGlowMats=[];towerBeaconGlow=null;buildHarbor(){let e=4610,t=2650;for(let n=1600;n<3600;n+=6)if(e4(n,e)<.4){t=n;break}let n=t-25,r=n-70,i=n+250,a=4.6,o=$(`#aaa9a3`,.86,.02),s=$(`#6f7276`,.9,.02),c=e4(r-30,e),l=new W(new G(110,2.2,44),s);l.position.set(r-55+30,(a+c)/2-.5,e),l.rotation.z=Math.atan2(c-a,110),l.receiveShadow=!0,this.group.add(l);let u=i-r,d=new W(new G(u,2.4,46),o);d.position.set((r+i)/2,a,e),d.receiveShadow=!0,d.castShadow=this.quality>=2,this.group.add(d);for(let e=0;e<10;e++){let t=r+40+e*(u-60)/9;if(t>r+60)for(let e of[4588.5,4631.5]){let n=new W(new K(.8,.9,18,8),s);n.position.set(t,-6.5,e),this.group.add(n)}}let f=$(`#d9d3c5`,.85,.02),p=$(`#8a4a3d`,.8,.02);for(let e=0;e<2;e++){let t=r-20+e*46,n=4542-e*8,i=e4(t,n),a=new W(new G(38,14,28),f);a.position.set(t,i+7,n);let o=new W(new K(15.5,15.5,40,3,1,!1),p);o.rotation.z=Math.PI/2,o.rotation.y=0,o.scale.set(1,1,.62),o.position.set(t,i+15.5,n),this.group.add(a,o),p6(a,!0,!0),p6(o,!0,!0)}let m=$(`#e0863a`,.6,.35);for(let e=0;e<2;e++){let t=r+125+e*82,n=new fi;for(let e of[-7,7])for(let t of[-8,8]){let r=new W(new G(1.4,34,1.4),m);r.position.set(e,17,t),n.add(r)}let i=new W(new G(17,2,19),m);i.position.y=34,n.add(i);let a=new W(new G(2,2,54),m);a.position.set(0,37,4),n.add(a);let o=new W(new G(6,5,7),$(`#dfe3e6`,.5,.3));o.position.set(0,30,0),n.add(o),n.position.set(t,5.8,4636),p6(n,!0,!0),this.group.add(n)}for(let t=0;t<4;t++){let n=this.makeBoat(t);n.position.set(r+75+t*49,.45,e+(t%2?39:-39)),n.rotation.y=(t%2?0:Math.PI)+(t-1.5)*.06,this.group.add(n)}let h=t+258,g=e;this.lighthousePos.set(h,5.8,g);let _=new W(new K(4,6.2,36,20),$(`#f1efe8`,.7,.05));_.position.set(h,23.8,g);let v=new W(new K(5.05,5.55,6,20),$(`#c94b3f`,.65,.05));v.position.set(h,16.8,g);let y=new W(new K(4.25,4.6,5,20),$(`#c94b3f`,.65,.05));y.position.set(h,31.8,g);let b=new W(new K(6.4,6.4,1.4,20),$(`#3b4650`,.5,.5));b.position.set(h,42.4,g);let x=new W(new K(3.3,3.3,5.2,16),$(`#ffe2a8`,.2,.3,{emissive:new U(`#ffc76a`),emissiveIntensity:0}));x.position.set(h,45.4,g),this.towerBandMats.push(x.material);let S=new W(new wl(4.4,4.6,16),$(`#c94b3f`,.55,.2));S.position.set(h,50.199999999999996,g),p6(_,!0,!0),p6(v,!0,!0),p6(y,!0,!0),this.group.add(_,v,y,b,x,S);let C=new es({map:this.glowTex,color:`#ffd98a`,transparent:!0,opacity:0,depthWrite:!1,blending:2,fog:!1}),w=new ms(C);w.position.set(h,45.4,g),w.scale.set(42,42,1),w.renderOrder=7,this.group.add(w),this.lighthouseGlowMat=C,this.beamGroup.position.set(h,45.4,g);let T=new wl(24,520,20,1,!0);T.translate(0,-260,0),T.rotateZ(Math.PI/2),this.beamMat=new xs({color:`#fff0c4`,transparent:!0,opacity:0,depthWrite:!1,side:2,blending:2,fog:!1});let E=new W(T,this.beamMat);E.renderOrder=7;let D=new W(T,this.beamMat);D.rotation.y=Math.PI,D.renderOrder=7,this.beamGroup.add(E,D),this.group.add(this.beamGroup);let O=[];for(let e=0;e<8;e++){let t=r+20+e*(u-40)/7;O.push(t,15.6,4588.5,t,15.6,4631.5)}for(let e=0;e<8;e++){let t=r+20+e*(u-40)/7;for(let e of[4588.5,4631.5]){let n=new W(new K(.18,.24,9.5,5),$(`#596069`,.6,.4));n.position.set(t,10.399999999999999,e),this.group.add(n)}}let k=new go;k.setAttribute(`position`,new ro(O,3));let A=new ul({map:this.glowTex,color:`#ffd08a`,size:12,sizeAttenuation:!0,transparent:!0,opacity:0,depthWrite:!1,blending:2,fog:!0}),j=new hl(k,A);j.frustumCulled=!1,j.renderOrder=6,this.group.add(j),this.glowSpriteMats.push(A),this.harborLights=j;let M=this.pois.find(e=>e.id===`lighthouse`);M&&(M.x=h,M.z=g)}lighthouseGlowMat=null;makeBoat(e){let t=new fi,n=[`#e8e3d7`,`#3d6b8a`,`#d06a3c`,`#f0eee8`],r=new W(new K(2.4,1.4,14,8,1,!1,0,Math.PI),$(n[e%n.length],.6,.05,{side:2}));r.rotation.x=Math.PI/2,r.rotation.z=Math.PI/2,r.scale.set(1,1,1.7),r.position.y=1.4;let i=new W(new G(5.5,2.8,4.4),$(`#f2f0e8`,.6,.05));i.position.set(0,4.2,-.6);let a=new W(new K(.12,.16,7,5),$(`#d8d8d8`,.5,.4));return a.position.set(0,8.2,1.2),t.add(r,i,a),t}buildSuburbs(){let e=cy,t=vy(6655),n=new G(1,1,1);n.translate(0,.5,0);let r=new wl(.708,1,4);r.rotateY(Math.PI/4),r.translate(0,.5,0);let i=$(`#ffffff`,.86,.02),a=$(`#ffffff`,.82,.02),o=[`#e9dfcc`,`#d8d5cd`,`#e5d1bd`,`#cfdbe0`,`#eadfbf`,`#d6c6b2`,`#f0ece2`],s=[`#a2523d`,`#8a4738`,`#6d5a4e`,`#4e5b66`,`#b46245`,`#7c5a4a`],c=[];for(let n=0;n<3;n++){let r=1.12+n*.17,i=n===0?110:85;for(let a=0;a<i;a++){let l=a/i*Math.PI*2+t()*.05+n*.3,u=r+(t()-.5)*.13,d=e.x+Math.cos(l)*u*e.rx,f=e.z+Math.sin(l)*u*e.rz;if(d<-3900&&f>1700&&f<3e3||d>1500&&Math.abs(f-4550)<380)continue;let p=e4(d,f);if(p<6||p>340||Math.abs(d- -5262)<260&&Math.abs(f- -1235)<260||Math.hypot(e4(d+6,f)-e4(d-6,f),e4(d,f+6)-e4(d,f-6))/12>.24||Math.abs(f-_2(d))<95&&d<y2.end+100&&d>y2.start-100)continue;let m=!1;for(let e of c)if(Math.hypot(e.x-d,e.z-f)<34){m=!0;break}if(m)continue;let h=12+t()*7,g=10+t()*5,_=5+t()*3.2,v=3.6+t()*2.2;c.push({x:d,z:f,y:p,w:h,d:g,h:_,rh:v,ry:(t()-.5)*.35+(t()<.5?0:Math.PI/2),wc:o[Math.floor(t()*o.length)],rc:s[Math.floor(t()*s.length)]})}}let l=new _c(n,i,c.length),u=new _c(r,a,c.length),d=new di,f=new U;for(let e=0;e<c.length;e++){let t=c[e];d.position.set(t.x,t.y-1.2,t.z),d.rotation.set(0,t.ry,0),d.scale.set(t.w,t.h+1.2,t.d),d.updateMatrix(),l.setMatrixAt(e,d.matrix),f.set(t.wc),l.setColorAt(e,f),d.position.set(t.x,t.y+t.h,t.z),d.scale.set((t.w+2.2)/1.414,t.rh,(t.d+2.2)/1.414),d.updateMatrix(),u.setMatrixAt(e,d.matrix),f.set(t.rc),u.setColorAt(e,f)}l.instanceMatrix.needsUpdate=!0,u.instanceMatrix.needsUpdate=!0,l.instanceColor&&(l.instanceColor.needsUpdate=!0),u.instanceColor&&(u.instanceColor.needsUpdate=!0),l.castShadow=this.quality>=2,u.castShadow=this.quality>=2,l.receiveShadow=!0,u.receiveShadow=!0,l.frustumCulled=!1,u.frustumCulled=!1,this.group.add(l,u)}update(e,t,n,r,i){this.time+=e;let a=n.cityLightFactor;this.bldUniforms.uBldNight.value=a,this.bldUniforms.uBldDay.value=n.dayFactor,this.bldUniforms.uBldTime.value=this.time,this.streetMat&&(this.streetMat.opacity=J(a*.95,0,1)),this.carMat&&(this.carMat.opacity=J(a*.9,0,1)),this.runwayMat&&(this.runwayMat.opacity=J(a*.85+n.overcast*.15,0,1)*Y(.72,.42,n.sunElevation/60));for(let e of this.glowSpriteMats)e.opacity=J(a*.8,0,1)*(e.color.getHex()===0xffd08a?.9:.55);let o=.72+.28*Math.sin(this.time*3.1);for(let e of this.towerBandMats)e.emissiveIntensity=a*3.4;for(let e of this.towerGlowMats)e.opacity=J(a*.55,0,.7),e.color.set(`#ffc06a`);this.beaconMat&&this.beaconMat.color.setScalar(.15+a*.85).multiply(new U(`#ff5a4a`)),this.towerBeaconGlow&&(this.towerBeaconGlow.opacity=(.15+a*.85)*o),this.towerCabMat&&(this.towerCabMat.emissiveIntensity=a*1.9+(n.overcast>.6?.4:0)),this.airportBeaconMat&&this.airportBeaconMat.color.setRGB(.35+a*.65,.12+a*.2,.1+a*.16),this.lighthouseGlowMat&&(this.lighthouseGlowMat.opacity=J(a*.9,0,.9)*(.85+.15*o)),this.beamMat&&(this.beamMat.opacity=J(a*.2,0,.22)),this.beamGroup.rotation.y+=e*.55;for(let t of this.mistPuffs){t.phase+=e;let r=Math.sin(t.phase*.5);t.sprite.position.x=t.base.x+Math.sin(t.phase*.23)*t.drift+r*4,t.sprite.position.y=t.base.y+Math.sin(t.phase*.31+1)*t.rise+t.rise*.6,t.sprite.position.z=t.base.z+Math.cos(t.phase*.19)*t.drift;let i=t.scale*(.92+.1*Math.sin(t.phase*.37));t.sprite.scale.set(i,i,1);let a=t.sprite.material;a.opacity=(.18+.12*Math.sin(t.phase*.42+2))*(.55+.45*n.dayFactor)}this.carMat&&this.carMat.opacity>.01&&this.updateTrafficPositions(e)}};function E6(e,t,n){return my(t,n,e())}var eb=[{e:-30,zenith:`#020510`,horizon:`#081124`,ground:`#040811`,glow:`#000000`,sunColor:`#000000`,hemiSky:`#263c70`,hemiGround:`#080c16`,fog:`#0a1428`,cloudLit:`#24324f`,cloudShadow:`#070d1a`,shallow:`#0b2d3e`,deep:`#041528`},{e:-12,zenith:`#060d24`,horizon:`#182446`,ground:`#0a0e1d`,glow:`#341830`,sunColor:`#ff8a5c`,hemiSky:`#2c3f74`,hemiGround:`#0a0d18`,fog:`#162040`,cloudLit:`#3a405e`,cloudShadow:`#10162a`,shallow:`#0d3444`,deep:`#061a30`},{e:-4,zenith:`#122453`,horizon:`#a4505f`,ground:`#2a2038`,glow:`#ff5a2e`,sunColor:`#ff8a4a`,hemiSky:`#64649a`,hemiGround:`#2c2234`,fog:`#784a62`,cloudLit:`#f0946e`,cloudShadow:`#41335c`,shallow:`#1c566a`,deep:`#0d2f4c`},{e:5,zenith:`#264b93`,horizon:`#f29a5c`,ground:`#583a42`,glow:`#ff7d2a`,sunColor:`#ffb45e`,hemiSky:`#808fc2`,hemiGround:`#4e3c3c`,fog:`#d9966e`,cloudLit:`#ffd4a2`,cloudShadow:`#6a567c`,shallow:`#32909a`,deep:`#134166`},{e:18,zenith:`#2a6bc6`,horizon:`#b4d4f0`,ground:`#6f86a2`,glow:`#ffd49a`,sunColor:`#ffe2b8`,hemiSky:`#9ec4f2`,hemiGround:`#707870`,fog:`#b8d4ec`,cloudLit:`#fff7ea`,cloudShadow:`#8b97b3`,shallow:`#31b6ba`,deep:`#0e4c7e`},{e:48,zenith:`#1c5fc8`,horizon:`#bfe2ff`,ground:`#7c97b7`,glow:`#ffe8c4`,sunColor:`#fff5e6`,hemiSky:`#abd0ff`,hemiGround:`#7c8a80`,fog:`#c5dff6`,cloudLit:`#ffffff`,cloudShadow:`#98a8c3`,shallow:`#35c5c6`,deep:`#0d518a`}].map(e=>({e:e.e,map:{zenith:new U(e.zenith),horizon:new U(e.horizon),ground:new U(e.ground),glow:new U(e.glow),sunColor:new U(e.sunColor),hemiSky:new U(e.hemiSky),hemiGround:new U(e.hemiGround),fog:new U(e.fog),cloudLit:new U(e.cloudLit),cloudShadow:new U(e.cloudShadow),shallow:new U(e.shallow),deep:new U(e.deep)}})),tb=64*Math.PI/180,nb=Math.PI/180;function rb(e){let t=(e%24+24)%24,n=(12-t)/12*Math.PI,r=Math.sin((t-6)/12*Math.PI)*tb,i=new H(Math.cos(r)*Math.sin(n),Math.sin(r),Math.cos(r)*Math.cos(n)).normalize(),a=(t+12)%24,o=(12-a)/12*Math.PI,s=Math.sin((a-6)/12*Math.PI)*(58*nb);return{sunDir:i,moonDir:new H(Math.cos(s)*Math.sin(o),Math.sin(s),Math.cos(s)*Math.cos(o)+.22).normalize()}}function ib(e){let t=eb[0],n=eb[eb.length-1],r=0;if(e<=t.e)n=t,r=0;else if(e>=n.e)t=n,r=0;else for(let i=0;i<eb.length-1;i++)if(e>=eb[i].e&&e<=eb[i+1].e){t=eb[i],n=eb[i+1],r=Y(t.e,n.e,e);break}let i={};return Object.keys(t.map).forEach(e=>{i[e]=t.map[e].clone().lerp(n.map[e],r)}),i}var ab=`
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
}
`,ob=`
precision highp float;
uniform vec3 uSunDir;
uniform vec3 uMoonDir;
uniform vec3 uZenith;
uniform vec3 uHorizon;
uniform vec3 uGround;
uniform vec3 uGlow;
uniform vec3 uSunColor;
uniform float uTime;
uniform float uStarOpacity;
uniform float uMoonOpacity;
uniform float uAurora;
uniform float uFlash;
uniform float uOvercast;
varying vec3 vDir;

float hash13(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.zyx + 31.32);
  return fract((p.x + p.y) * p.z);
}
float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float noise2(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash12(i);
  float b = hash12(i + vec2(1.0, 0.0));
  float c = hash12(i + vec2(0.0, 1.0));
  float d = hash12(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
float fbm(vec2 p) {
  float s = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    s += a * noise2(p);
    p = p * 2.03 + vec2(13.1, 7.7);
    a *= 0.5;
  }
  return s;
}

void main() {
  vec3 dir = normalize(vDir);
  float h = dir.y;
  float up = max(h, 0.0);
  float t = pow(clamp(up, 0.0, 1.0), 0.44);
  vec3 col = mix(uHorizon, uZenith, t);

  // deeper saturation near zenith and a soft horizon haze band
  col = mix(col, uHorizon * 1.04, exp(-up * 11.0) * 0.42);

  // directional scattering around the sun
  float sd = max(dot(dir, uSunDir), 0.0);
  float sunUp = smoothstep(-0.10, 0.03, uSunDir.y);
  float horizonMask = 1.0 - smoothstep(0.0, 0.5, abs(h));
  col += uGlow * pow(sd, 5.0) * horizonMask * 0.62;
  col += uGlow * pow(sd, 22.0) * 0.28;

  // warm afterglow / twilight belt opposite the sun
  float sunSide = dot(normalize(vec2(dir.x, dir.z) + 1e-5), normalize(vec2(uSunDir.x, uSunDir.z) + 1e-5)) * 0.5 + 0.5;
  float twilight = smoothstep(-0.12, 0.02, uSunDir.y) * (1.0 - smoothstep(0.03, 0.2, uSunDir.y));
  col += uGlow * twilight * (0.25 + 0.45 * (1.0 - sunSide)) * (1.0 - smoothstep(0.0, 0.34, abs(h))) * 0.55;

  // sun disc + intense halo
  float disc = smoothstep(0.99964, 0.99991, sd);
  float halo = pow(sd, 420.0) * 0.55 + pow(sd, 64.0) * 0.2;
  col += uSunColor * (disc * 34.0 + halo * 1.9) * sunUp;

  // moon disc + halo
  float md = max(dot(dir, uMoonDir), 0.0);
  float mDisc = smoothstep(0.99955, 0.99986, md);
  float mHalo = pow(md, 200.0) * 0.32 + pow(md, 14.0) * 0.045;
  float moonMask = smoothstep(-0.04, 0.08, uMoonDir.y) * uMoonOpacity;
  col += vec3(0.72, 0.82, 1.0) * (mDisc * 5.5 + mHalo) * moonMask;

  // stars: stable hashed cells on the celestial sphere
  if (uStarOpacity > 0.002 && h > -0.02) {
    vec3 sp = dir * 280.0;
    vec3 cell = floor(sp);
    vec3 f = fract(sp) - 0.5;
    float rnd = hash13(cell);
    vec3 offs = (vec3(hash13(cell + 7.1), hash13(cell + 13.7), hash13(cell + 21.3)) - 0.5) * 0.62;
    float d = length(f - offs);
    float star = smoothstep(0.07, 0.005, d) * step(0.9925, rnd);
    float bright = 0.35 + 0.65 * hash13(cell + 3.3);
    float twinkle = 0.72 + 0.28 * sin(uTime * (1.2 + rnd * 3.0) + rnd * 60.0);
    vec3 sc = mix(vec3(0.78, 0.86, 1.0), vec3(1.0, 0.92, 0.8), hash13(cell + 9.9));
    col += sc * star * bright * twinkle * uStarOpacity * 2.6 * smoothstep(-0.02, 0.18, h);
    // faint milky way band
    float band = exp(-pow((dir.x * 0.55 + dir.y * 0.72 + dir.z * 0.42) / 0.22, 2.0));
    float mw = fbm(dir.xz * 7.0 + dir.y * 3.0) * fbm(dir.zy * 6.0 - dir.x * 2.0);
    col += vec3(0.35, 0.42, 0.6) * band * mw * 0.11 * uStarOpacity * smoothstep(0.0, 0.25, h);
  }

  // aurora borealis curtains over the northern sky
  if (uAurora > 0.002) {
    float az = atan(dir.x, -dir.z);
    float elev = asin(clamp(dir.y, -1.0, 1.0));
    float north = smoothstep(0.1, 0.75, -dir.z) * smoothstep(0.0, 0.14, dir.y) * (1.0 - smoothstep(0.72, 0.98, dir.y));
    float sway = 0.42 * sin(az * 3.2 + uTime * 0.05) + 0.22 * sin(az * 8.0 - uTime * 0.08 + 1.7);
    float bandCenter = 0.3 + sway * 0.32 + 0.12 * fbm(vec2(az * 2.4, uTime * 0.04));
    float band = exp(-pow((elev - bandCenter) / 0.115, 2.0));
    float curtain = 0.55 + 0.45 * sin(az * 14.0 + 2.2 * sin(az * 5.0 + uTime * 0.11) + uTime * 0.09);
    curtain = pow(curtain * 0.5 + 0.5, 1.8);
    float rays = 0.5 + 0.5 * sin(az * 120.0 + 3.0 * sin(az * 31.0 + uTime * 0.22) + uTime * 0.33);
    float upper = smoothstep(0.0, 0.1, elev) * (1.0 - smoothstep(bandCenter + 0.08, bandCenter + 0.42, elev));
    float lower = smoothstep(0.02, 0.12, elev);
    float a = band * (0.32 + 0.68 * curtain) * (0.6 + 0.4 * rays) * upper * lower * north;
    vec3 ac = mix(vec3(0.16, 0.95, 0.52), vec3(0.35, 0.72, 1.0), smoothstep(0.08, 0.34, elev));
    ac = mix(ac, vec3(0.75, 0.35, 0.95), smoothstep(bandCenter + 0.02, bandCenter + 0.38, elev) * 0.7);
    col += ac * a * uAurora * 2.6;
    // second thinner ribbon
    float bc2 = 0.42 + sway * 0.22 + 0.08 * sin(az * 5.0 - uTime * 0.06);
    float b2 = exp(-pow((elev - bc2) / 0.045, 2.0));
    float a2 = b2 * (0.5 + 0.5 * sin(az * 19.0 + uTime * 0.13 + 2.0)) * north;
    col += vec3(0.25, 0.85, 0.72) * a2 * uAurora * 0.9;
  }

  // lightning flash tint in clouds / sky
  col += vec3(0.68, 0.78, 1.0) * uFlash * (0.35 + 0.65 * clamp(up * 2.5, 0.0, 1.0)) * 0.75;

  // below horizon: muted ground tone
  float below = smoothstep(0.0, -0.16, h);
  col = mix(col, uGround, below);

  gl_FragColor = vec4(max(col, vec3(0.0)), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,sb=class{group=new fi;sunLight;hemiLight;env;dome;mat;tmpColor=new U;grayZen=new U;grayHor=new U;whiteout=0;aurora=.2;skyTime=0;quality=2;constructor(e){this.group.name=`sky`;let t=rb(10);this.env={hour:10,sunDir:t.sunDir.clone(),moonDir:t.moonDir.clone(),sunElevation:40,dayFactor:1,nightFactor:0,cityLightFactor:0,palette:ib(40),sunLightColor:new U(`#ffffff`),sunLightIntensity:3,hemiSky:new U(`#ffffff`),hemiGround:new U(`#777777`),hemiIntensity:1,fogColor:new U(`#c5dff6`),fogDensity:55e-6,baseFogDensity:55e-6,starOpacity:0,aurora:0,flash:0,lightDir:t.sunDir.clone(),overcast:0,cloudLit:new U(`#ffffff`),cloudShadow:new U(`#98a8c3`)},this.mat=new Cf({vertexShader:ab,fragmentShader:ob,uniforms:{uSunDir:{value:new H(0,1,0)},uMoonDir:{value:new H(0,-1,0)},uZenith:{value:new U(`#1c5fc8`)},uHorizon:{value:new U(`#bfe2ff`)},uGround:{value:new U(`#7c97b7`)},uGlow:{value:new U(`#ffe8c4`)},uSunColor:{value:new U(`#fff5e6`)},uTime:{value:0},uStarOpacity:{value:0},uMoonOpacity:{value:0},uAurora:{value:0},uFlash:{value:0},uOvercast:{value:0}},side:1,depthWrite:!1,depthTest:!1,fog:!1}),this.dome=new W(new ff(1e3,48,24),this.mat),this.dome.frustumCulled=!1,this.dome.renderOrder=-1e3,this.dome.name=`sky-dome`,this.group.add(this.dome),this.sunLight=new dm(0xffffff,3),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(2048,2048);let n=this.sunLight.shadow.camera;n.left=-420,n.right=420,n.top=420,n.bottom=-420,n.near=20,n.far=1900,n.updateProjectionMatrix(),this.sunLight.shadow.bias=-25e-5,this.sunLight.shadow.normalBias=1.3,this.group.add(this.sunLight),this.group.add(this.sunLight.target),this.hemiLight=new Cp(0xffffff,4473924,1),this.group.add(this.hemiLight),e.add(this.group),e.fog=new bi(0xc5dff6,55e-6)}configureQuality(e){this.quality=e,this.sunLight.castShadow=e>=1;let t=e>=2?2048:1024;this.sunLight.shadow.mapSize.set(t,t),this.sunLight.shadow.map&&(this.sunLight.shadow.map.dispose(),this.sunLight.shadow.map=null);let n=e>=2?420:300,r=this.sunLight.shadow.camera;r.left=-n,r.right=n,r.top=n,r.bottom=-n,r.updateProjectionMatrix()}setWhiteout(e){this.whiteout=J(e,0,1)}update(e,t,n,r,i,a,o){this.skyTime+=e;let s=this.env;s.hour=t;let{sunDir:c,moonDir:l}=rb(t);s.sunDir.copy(c),s.moonDir.copy(l),s.sunElevation=Math.asin(J(c.y,-1,1))/nb;let u=ib(s.sunElevation),d=Y(-.11,.16,c.y),f=1-Y(-.17,.02,c.y);s.dayFactor=d,s.nightFactor=f,s.cityLightFactor=1-Y(-.035,.11,c.y),s.overcast=n.overcast,s.flash=r;let p=.24+.76*d;this.grayZen.setRGB(.2,.235,.28).multiplyScalar(p),this.grayHor.setRGB(.33,.36,.4).multiplyScalar(p*.94);let m=n.overcast;u.zenith.lerp(this.grayZen,m*.8),u.horizon.lerp(this.grayHor,m*.68),u.ground.lerp(this.grayHor,m*.5),u.glow.multiplyScalar(1-m*.82),u.sunColor.multiplyScalar(1-m*.45),u.fog.copy(u.horizon).lerp(this.grayHor,.35+m*.3),u.cloudLit.lerp(this.tmpColor.setRGB(.62,.66,.7).multiplyScalar(p),m*.8),u.cloudShadow.lerp(this.tmpColor.setRGB(.22,.25,.3).multiplyScalar(p),m*.72),u.shallow.lerp(this.tmpColor.setRGB(.11,.2,.24).multiplyScalar(p),m*.55),u.deep.lerp(this.tmpColor.setRGB(.04,.09,.15).multiplyScalar(p),m*.5),s.palette=u,Y(-.04,.08,c.y),c.y>-.035?(s.lightDir.copy(c),s.sunLightColor.copy(u.sunColor),s.sunLightIntensity=d*3.35*(1-m*.68)*(1-n.rain*.25)):(s.lightDir.copy(l),s.sunLightColor.setRGB(.62,.74,1),s.sunLightIntensity=f*.62*(1-m*.55)),s.sunLightIntensity*=1-n.snow*.25,s.hemiSky.copy(u.hemiSky).lerp(this.grayHor,m*.55),s.hemiGround.copy(u.hemiGround).lerp(this.grayZen,m*.35),s.hemiIntensity=my(.34,1.14,d)*(1-m*.16)+r*2.4+f*.08,s.fogColor.copy(u.fog),s.baseFogDensity=56e-6*my(1.12,.95,d),s.fogDensity=s.baseFogDensity*n.fogMul+this.whiteout*26e-5,s.starOpacity=f*(1-m*.82)*(1-n.rain*.6)*(1-n.snow*.45),s.aurora=J(f*(.015+1.25*o)*(1-m*.7)*(1-n.rain*.5),0,1.35),s.cloudLit=u.cloudLit,s.cloudShadow=u.cloudShadow,this.sunLight.color.copy(s.sunLightColor),this.sunLight.intensity=s.sunLightIntensity,this.sunLight.target.position.copy(a),this.sunLight.position.copy(a).addScaledVector(s.lightDir,900),this.sunLight.target.updateMatrixWorld(),this.hemiLight.color.copy(s.hemiSky),this.hemiLight.groundColor.copy(s.hemiGround),this.hemiLight.intensity=s.hemiIntensity;let h=this.sceneFog||=this.dome.parent?.fog;h&&(h.color.copy(s.fogColor),h.density=s.fogDensity);let g=this.mat.uniforms;return g.uSunDir.value.copy(c),g.uMoonDir.value.copy(l),g.uZenith.value.copy(u.zenith),g.uHorizon.value.copy(u.horizon),g.uGround.value.copy(u.ground),g.uGlow.value.copy(u.glow),g.uSunColor.value.copy(u.sunColor),g.uTime.value=this.skyTime,g.uStarOpacity.value=s.starOpacity,g.uMoonOpacity.value=f*(1-m*.7),g.uAurora.value=s.aurora,g.uFlash.value=r*(.4+m*.6),g.uOvercast.value=m,this.dome.position.copy(i),s}sceneFog=null},cb=2280,lb=`
varying vec3 vWorldPos;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,ub=`
precision highp float;
uniform sampler2D uNoiseTex;
uniform float uTime;
uniform float uWind;
uniform float uCoverage;
uniform float uThreshold;
uniform float uScale;
uniform float uOpacity;
uniform vec3 uCamPos;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uLitColor;
uniform vec3 uShadowColor;
uniform vec3 uFogColor;
uniform float uFogDensity;
uniform float uUnder;
uniform float uFlash;
varying vec3 vWorldPos;

float billow(vec2 p) {
  float n = texture2D(uNoiseTex, p).r * 0.56
          + texture2D(uNoiseTex, p * 2.0 + vec2(0.19, 0.63)).g * 0.29
          + texture2D(uNoiseTex, p * 4.0 + vec2(0.47, 0.21)).b * 0.15;
  return n;
}

void main() {
  float dist = length(vWorldPos - uCamPos);
  // slow wind drift measured in world metres per second
  vec2 wind = vec2(0.92, 0.38) * uTime * (0.00022 * (0.4 + uWind * 1.6));
  vec2 p = vWorldPos.xz * uScale + wind;
  // gentle domain warp keeps shapes organic without marbling
  vec2 w = texture2D(uNoiseTex, p * 0.5 + vec2(0.13, 0.41)).ab - 0.5;
  vec2 q = p + w * 0.17;
  float d = billow(q);
  float cover = clamp(uCoverage, 0.0, 1.0);
  float thr = mix(0.70, 0.31, cover) + uThreshold;
  float dens = smoothstep(thr - 0.03, thr + 0.22, d);
  // soften cloud rims so the deck breaks into wisps
  dens *= smoothstep(thr - 0.02, thr + 0.1, d);
  if (dens < 0.004) discard;

  // directional lighting from a density gradient toward the sun
  vec2 so = normalize(uSunDir.xz + vec2(1e-4)) * 0.03;
  float d2 = billow(q + so);
  float sunUp = max(uSunDir.y, 0.0);
  float lit = clamp(0.46 + (d - d2) * 7.4 + (d - thr) * 0.72 + uSunDir.y * 0.22, 0.0, 1.0);
  // thick interior body sits a touch darker than sunlit crests
  float body = smoothstep(thr + 0.03, thr + 0.36, d);
  lit = mix(lit, lit * 0.84, body * 0.55);
  float edgeGlow = smoothstep(thr, thr + 0.045, d) * (1.0 - smoothstep(thr + 0.045, thr + 0.2, d));
  vec3 litCol = uLitColor + uSunColor * (0.07 + 0.13 * sunUp);
  vec3 col = mix(uShadowColor * 0.86, litCol, lit);
  col += uSunColor * edgeGlow * 0.2 * (0.25 + sunUp);
  // cloud deck seen from below
  col = mix(col, uShadowColor * 0.8 + uFogColor * 0.2, uUnder * 0.62);

  float fogF = 1.0 - exp(-pow(uFogDensity * 0.72 * dist, 2.0));
  col = mix(col, uFogColor, fogF * 0.96);
  col += vec3(0.6, 0.72, 1.0) * uFlash * 0.5 * (0.4 + 0.6 * lit);

  float radial = length(vWorldPos.xz - uCamPos.xz);
  float edge = 1.0 - smoothstep(21000.0, 29000.0, radial);
  // soften right above/below the layer so crossing it feels like mist rather than a hard sheet
  float vertFade = smoothstep(25.0, 140.0, abs(uCamPos.y - vWorldPos.y));
  float alpha = dens * uOpacity * edge * mix(0.72, 1.0, vertFade);
  gl_FragColor = vec4(max(col, vec3(0.0)), alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,db=`
attribute vec3 aCenter;
attribute vec3 aOffset;
attribute vec2 aSize;
attribute vec4 aParams; // x seed, y lightBias, z alpha, w unused
uniform vec3 uCamPos;
uniform float uVisibleFraction;
uniform float uTime;
varying vec2 vUv;
varying float vSeed;
varying float vLight;
varying float vAlpha;
varying float vDist;
varying float vFogDepth;
void main() {
  float extent = 12500.0;
  vec3 c = aCenter;
  c.xz = mod(c.xz - uCamPos.xz + extent, 2.0 * extent) - extent + uCamPos.xz;
  c += aOffset;
  // gentle drift and bob
  c.x += sin(uTime * 0.05 + aParams.x * 40.0) * 45.0;
  c.z += cos(uTime * 0.04 + aParams.x * 23.0) * 35.0;
  float visible = step(aParams.x, uVisibleFraction);
  vec4 mv = viewMatrix * vec4(c, 1.0);
  float d = length(c - uCamPos);
  // fade puffs when the camera is too close (prevents full-screen white cards)
  float nearFade = smoothstep(180.0, 900.0, d);
  float farFade = 1.0 - smoothstep(10500.0, 12500.0, length((c - uCamPos).xz));
  mv.xy += position.xy * aSize * visible * (0.55 + 0.45 * nearFade);
  gl_Position = projectionMatrix * mv;
  vUv = uv;
  vSeed = aParams.x;
  vLight = aParams.y;
  vAlpha = aParams.z * visible * nearFade * farFade;
  vDist = d;
  vFogDepth = -mv.z;
}
`,fb=`
precision highp float;
uniform sampler2D uPuffTex;
uniform vec3 uLitColor;
uniform vec3 uShadowColor;
uniform vec3 uSunColor;
uniform vec3 uFogColor;
uniform float uFogDensity;
uniform float uOpacity;
uniform float uFlash;
varying vec2 vUv;
varying float vSeed;
varying float vLight;
varying float vAlpha;
varying float vDist;
varying float vFogDepth;
void main() {
  float flip = step(0.5, fract(vSeed * 7.13));
  vec2 uv = vec2(mix(vUv.x, 1.0 - vUv.x, flip), vUv.y);
  vec4 t = texture2D(uPuffTex, uv);
  float alpha = t.a * vAlpha * uOpacity;
  if (alpha < 0.004) discard;
  // inner self-shadowing comes from the puff's baked light channel
  float lit = clamp(0.48 + (t.r - 0.5) * 1.24 + vLight, 0.0, 1.0);
  vec3 col = mix(uShadowColor, uLitColor, lit);
  col += uSunColor * pow(lit, 3.2) * 0.12;
  col += vec3(0.62, 0.74, 1.0) * uFlash * 0.45;
  float fogF = 1.0 - exp(-uFogDensity * uFogDensity * vFogDepth * vFogDepth);
  col = mix(col, uFogColor, fogF);
  gl_FragColor = vec4(max(col, vec3(0.0)), alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;function pb(e,t){let n=new Cf({vertexShader:lb,fragmentShader:ub,uniforms:{uNoiseTex:{value:e},uTime:{value:0},uWind:{value:.3},uCoverage:{value:.3},uThreshold:{value:t.threshold},uScale:{value:t.scale},uOpacity:{value:t.opacity},uCamPos:{value:new H},uSunDir:{value:new H(0,1,0)},uSunColor:{value:new U(1,1,1)},uLitColor:{value:new U(1,1,1)},uShadowColor:{value:new U(.6,.65,.75)},uFogColor:{value:new U(.7,.8,.9)},uFogDensity:{value:5e-5},uUnder:{value:0},uFlash:{value:0}},transparent:!0,depthWrite:!1,side:2,fog:!1}),r=new df(6e4,6e4,1,1);r.rotateX(-Math.PI/2);let i=new W(r,n);return i.position.y=t.y,i.frustumCulled=!1,i.renderOrder=2,{mesh:i,mat:n,y:t.y}}var mb=class{group=new fi;layerY=cb;detailTex;sea;high;puffMat;puffMesh;time=0;baseCoverage=.3;constructor(e,t,n){this.detailTex=t,this.group.name=`clouds`,e.add(this.group),this.sea=pb(t,{y:cb,scale:8e-5,threshold:0,opacity:.94}),this.high=pb(t,{y:6400,scale:42e-6,threshold:.035,opacity:.42}),this.high.mesh.renderOrder=2,this.group.add(this.sea.mesh,this.high.mesh);let r=vy(90210),i=new Float32Array(828),a=new Float32Array(828),o=new Float32Array(552),s=new Float32Array(1104),c=0;for(let e=0;e<46;e++){let t=(r()*2-1)*12500,n=(r()*2-1)*12500,l=1550+r()*1600,u=.55+r()*.95,d=(e+1)/46;for(let e=0;e<6;e++){let f=(r()*2-1)*420*u,p=(r()*2-1)*120*u+(e===0?60:0),m=(r()*2-1)*360*u;i[c*3]=t,i[c*3+1]=l,i[c*3+2]=n,a[c*3]=f,a[c*3+1]=p,a[c*3+2]=m;let h=(520+r()*480)*u;o[c*2]=h,o[c*2+1]=h*(.56+r()*.22),s[c*4]=d,s[c*4+1]=.1+p/(160*u)*.25+(r()-.5)*.12,s[c*4+2]=.78+r()*.22,s[c*4+3]=r(),c++}}let l=new df(1,1),u=new fm;u.index=l.index,u.setAttribute(`position`,l.attributes.position),u.setAttribute(`uv`,l.attributes.uv),u.setAttribute(`aCenter`,new lc(i,3)),u.setAttribute(`aOffset`,new lc(a,3)),u.setAttribute(`aSize`,new lc(o,2)),u.setAttribute(`aParams`,new lc(s,4)),u.instanceCount=276,u.boundingSphere=new so(new H,1e7),this.puffMat=new Cf({vertexShader:db,fragmentShader:fb,uniforms:{uCamPos:{value:new H},uVisibleFraction:{value:.6},uTime:{value:0},uPuffTex:{value:n},uLitColor:{value:new U(1,1,1)},uShadowColor:{value:new U(.6,.65,.75)},uSunColor:{value:new U(1,1,1)},uFogColor:{value:new U(.7,.8,.9)},uFogDensity:{value:5e-5},uOpacity:{value:.88},uFlash:{value:0}},transparent:!0,depthWrite:!1,side:2,fog:!1}),this.puffMesh=new W(u,this.puffMat),this.puffMesh.frustumCulled=!1,this.puffMesh.renderOrder=3,this.group.add(this.puffMesh)}getHaze(e,t){let n=Math.abs(e-cb);return J(Math.exp(-((n/260)**2))*J((t-.12)/.8,0,1)+Math.exp(-(((e-6400)/240)**2))*J((t-.3)/.6,0,1)*.5,0,1)}update(e,t,n,r,i){this.time+=e,this.baseCoverage=n.coverage;let a=(e,r,a,o)=>{let s=e.uniforms;s.uTime.value=this.time,s.uWind.value=n.wind,s.uCoverage.value=o?n.coverage*.85:n.coverage,s.uThreshold.value=r.threshold+(1-n.coverage)*.01,s.uOpacity.value=r.opacity,s.uCamPos.value.copy(i),s.uSunDir.value.copy(t.lightDir),s.uSunColor.value.copy(t.sunLightColor);let c=t.cloudLit.clone().lerp(t.palette.sunColor,.18).multiplyScalar(o?1.02:1),l=t.cloudShadow.clone();s.uLitColor.value.copy(c),s.uShadowColor.value.copy(l),s.uFogColor.value.copy(t.fogColor),s.uFogDensity.value=t.fogDensity,s.uUnder.value=+(i.y<a),s.uFlash.value=t.flash};a(this.sea.mat,{scale:8e-5,threshold:0,opacity:.95},cb,!1),a(this.high.mat,{scale:42e-6,threshold:.035,opacity:.36+n.overcast*.18},6400,!0),this.sea.mesh.position.set(i.x,cb,i.z),this.high.mesh.position.set(i.x,6400,i.z);let o=this.puffMat.uniforms;o.uCamPos.value.copy(i),o.uTime.value=this.time,o.uVisibleFraction.value=J(.32+n.coverage*.68+n.overcast*.1,0,1),o.uLitColor.value.copy(t.cloudLit).lerp(t.palette.sunColor,.16),o.uShadowColor.value.copy(t.cloudShadow).multiplyScalar(.94),o.uSunColor.value.copy(t.sunLightColor),o.uFogColor.value.copy(t.fogColor),o.uFogDensity.value=t.fogDensity,o.uOpacity.value=.78+n.overcast*.14,o.uFlash.value=t.flash}},hb=`
varying vec3 vWorldPos;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,gb=`
precision highp float;
uniform float uTime;
uniform vec3 uCamPos;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uSkyZenith;
uniform vec3 uSkyHorizon;
uniform vec3 uFogColor;
uniform float uFogDensity;
uniform sampler2D uNoiseTex;
uniform sampler2D uHeightTex;
uniform vec3 uShallow;
uniform vec3 uDeep;
uniform float uAmbient;
uniform float uOvercast;
uniform float uStorm;
uniform float uRain;
uniform float uDay;
varying vec3 vWorldPos;

float waveField(vec2 w, float t) {
  vec2 uvA = w * 0.034 + vec2(t * 0.040, t * 0.024);
  vec2 uvB = w * 0.105 * vec2(1.0, -1.0) + vec2(-t * 0.062, t * 0.048);
  float a = texture2D(uNoiseTex, uvA).g * 0.64 + texture2D(uNoiseTex, uvB).a * 0.36;
  return a;
}

void main() {
  vec2 w = vWorldPos.xz;
  float dist = length(vWorldPos - uCamPos);
  vec2 huv = (w + vec2(12000.0)) / 24000.0;
  float depth = texture2D(uHeightTex, huv).r * 255.0;
  if (depth < 0.02) discard;

  float t = uTime;
  vec2 uvA = w * 0.034 + vec2(t * 0.040, t * 0.024);
  vec2 uvB = w * 0.105 * vec2(1.0, -1.0) + vec2(-t * 0.062, t * 0.048);
  vec4 sA = texture2D(uNoiseTex, uvA);
  vec4 sB = texture2D(uNoiseTex, uvB);
  vec4 sA1 = texture2D(uNoiseTex, uvA + vec2(0.007, 0.0));
  vec4 sA2 = texture2D(uNoiseTex, uvA + vec2(0.0, 0.007));
  vec4 sB1 = texture2D(uNoiseTex, uvB + vec2(0.02, 0.0));
  vec4 sB2 = texture2D(uNoiseTex, uvB + vec2(0.0, 0.02));
  float a0 = sA.g * 0.64 + sB.a * 0.36;
  float ax = sA1.g * 0.64 + sB1.a * 0.36;
  float az = sA2.g * 0.64 + sB2.a * 0.36;
  vec4 coarse = texture2D(uNoiseTex, w * 0.008 + vec2(t * 0.011, t * 0.007));
  float nearFade = clamp(1.0 - dist / 14000.0, 0.0, 1.0);
  float bump = (3.5 + 11.0 * nearFade) * (1.0 + uStorm * 1.35);
  vec3 N = normalize(vec3((a0 - ax) * bump + (coarse.b - 0.5) * 0.22, 1.0, (a0 - az) * bump + (coarse.g - 0.5) * 0.22));

  // rain dimples
  if (uRain > 0.05) {
    vec2 ruv = w * 0.42 + vec2(t * 0.6, -t * 0.4);
    float r1 = texture2D(uNoiseTex, ruv).a;
    float r2 = texture2D(uNoiseTex, ruv * 1.7 + 0.31).r;
    N.xz += (vec2(r1, r2) - 0.5) * 0.22 * uRain * smoothstep(180.0, 20.0, dist);
    N = normalize(N);
  }

  vec3 V = normalize(uCamPos - vWorldPos);
  float ndv = max(dot(N, V), 0.0);
  float fres = 0.022 + 0.978 * pow(1.0 - ndv, 5.0);
  vec3 R = reflect(-V, N);
  R.y = abs(R.y) + 0.015;
  R = normalize(R);

  vec3 skyRef = mix(uSkyHorizon, uSkyZenith, pow(clamp(R.y, 0.0, 1.0), 0.55));
  float sdot = max(dot(R, uSunDir), 0.0);
  float sunUp = smoothstep(-0.04, 0.07, uSunDir.y);
  float sunVis = sunUp * (1.0 - uOvercast * 0.78);
  // glowing sun path and sparkling glints
  float glint = texture2D(uNoiseTex, w * 0.42 + t * 0.02).a;
  skyRef += uSunColor * (pow(sdot, 360.0) * 4.2 + pow(sdot, 36.0) * 0.32 + pow(sdot, 8.0) * 0.08) * sunVis * (0.65 + 0.7 * glint);

  float depthT = smoothstep(0.0, 58.0, depth);
  vec3 waterCol = mix(uShallow, uDeep, pow(depthT, 0.7));
  // wave shading: crests lighter, troughs deeper
  float crest = smoothstep(0.48, 0.78, a0);
  waterCol *= 0.72 + 0.5 * uAmbient * 0.5 + 0.18 * crest;
  waterCol += uShallow * crest * 0.12 * uAmbient;

  // shoreline foam and storm whitecaps
  float shore = 1.0 - smoothstep(0.0, 5.2, depth);
  float foamWave = 0.5 + 0.5 * sin(depth * 1.9 - t * 1.45 + coarse.r * 8.0 + sB.g * 3.0);
  float foam = shore * (0.4 + 0.6 * foamWave) * (0.75 + 0.4 * sB.r);
  foam += smoothstep(0.69, 0.82, a0) * (uStorm * 0.62 + uRain * 0.12 + 0.03);
  foam = clamp(foam, 0.0, 1.0);
  foam *= smoothstep(0.3, 1.0, depth + 0.2);

  float alpha = mix(0.58, 0.975, smoothstep(0.0, 11.0, depth));
  alpha = clamp(max(max(alpha, fres * 0.92), foam * 0.88), 0.0, 1.0);

  vec3 col = mix(waterCol, skyRef, clamp(fres * 0.92, 0.0, 1.0));
  vec3 foamCol = mix(vec3(0.62, 0.72, 0.8), vec3(1.0, 0.99, 0.96), uDay) * (0.45 + 0.55 * uDay) + skyRef * 0.2;
  foamCol = mix(foamCol, uFogColor, uOvercast * 0.35);
  col = mix(col, foamCol, foam * 0.84);

  float fogF = 1.0 - exp(-uFogDensity * uFogDensity * dist * dist);
  col = mix(col, uFogColor, fogF);

  gl_FragColor = vec4(max(col, vec3(0.0)), alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,_b=`
precision highp float;
uniform float uTime;
uniform vec3 uCamPos;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uSkyZenith;
uniform vec3 uSkyHorizon;
uniform vec3 uFogColor;
uniform float uFogDensity;
uniform sampler2D uNoiseTex;
uniform vec3 uDeep;
uniform vec3 uShallow;
uniform float uAmbient;
uniform float uOvercast;
uniform float uWaveScale;
uniform vec2 uFlowDir;
uniform float uFlowSpeed;
uniform float uFoam;
uniform float uOpacity;
uniform float uDay;
varying vec3 vWorldPos;

void main() {
  vec2 w = vWorldPos.xz;
  float dist = length(vWorldPos - uCamPos);
  float t = uTime;
  vec2 flow = uFlowDir * uFlowSpeed * t;
  vec2 uvA = w * 0.085 - flow * 0.045 + vec2(t * 0.02, t * 0.012);
  vec2 uvB = w * 0.24 + flow * 0.11 + vec2(-t * 0.024, t * 0.03);
  vec4 sA = texture2D(uNoiseTex, uvA);
  vec4 sB = texture2D(uNoiseTex, uvB);
  float a0 = sA.g * 0.6 + sB.a * 0.4;
  float ax = texture2D(uNoiseTex, uvA + vec2(0.006, 0.0)).g * 0.6 + texture2D(uNoiseTex, uvB + vec2(0.018, 0.0)).a * 0.4;
  float az = texture2D(uNoiseTex, uvA + vec2(0.0, 0.006)).g * 0.6 + texture2D(uNoiseTex, uvB + vec2(0.0, 0.018)).a * 0.4;
  float bump = 7.5 * uWaveScale * (1.0 + uFlowSpeed * 0.35);
  vec3 N = normalize(vec3((a0 - ax) * bump, 1.0, (a0 - az) * bump));
  vec3 V = normalize(uCamPos - vWorldPos);
  float ndv = max(dot(N, V), 0.0);
  float fres = 0.04 + 0.96 * pow(1.0 - ndv, 5.0);
  vec3 R = reflect(-V, N);
  R.y = abs(R.y) + 0.02;
  vec3 skyRef = mix(uSkyHorizon, uSkyZenith, pow(clamp(R.y, 0.0, 1.0), 0.55));
  float sdot = max(dot(R, uSunDir), 0.0);
  float sunVis = smoothstep(-0.04, 0.07, uSunDir.y) * (1.0 - uOvercast * 0.78);
  skyRef += uSunColor * (pow(sdot, 300.0) * 3.6 + pow(sdot, 28.0) * 0.25) * sunVis;

  vec3 col = mix(uDeep, uShallow, smoothstep(0.3, 0.72, a0) * 0.55 + 0.25);
  col *= 0.72 + 0.42 * uAmbient;
  col = mix(col, skyRef, clamp(fres * 0.88, 0.0, 1.0));

  // flow foam / riffles
  float riffle = smoothstep(0.62, 0.82, sB.a * 0.6 + sA.g * 0.5) * uFoam;
  float rip2 = smoothstep(0.58, 0.8, texture2D(uNoiseTex, w * 0.32 + flow * 0.17).a) * uFoam * 0.6;
  vec3 foamCol = mix(vec3(0.66, 0.78, 0.86), vec3(1.0), uDay) * (0.45 + 0.55 * uDay) + skyRef * 0.25;
  col = mix(col, foamCol, clamp(riffle + rip2, 0.0, 0.8));

  float fogF = 1.0 - exp(-uFogDensity * uFogDensity * dist * dist);
  col = mix(col, uFogColor, fogF);
  gl_FragColor = vec4(max(col, vec3(0.0)), uOpacity);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,vb=`
varying vec2 vUv;
varying vec3 vWorldPos;
void main() {
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,yb=`
precision highp float;
uniform float uTime;
uniform sampler2D uNoiseTex;
uniform vec3 uTint;
uniform vec3 uSunColor;
uniform float uAmbient;
uniform float uOpacity;
uniform float uSpeed;
uniform float uLayer;
varying vec2 vUv;
varying vec3 vWorldPos;

void main() {
  // falling water: elongated streaks moving down (v increases downward)
  vec2 uv1 = vec2(vUv.x * 2.6 + uLayer * 0.37, vUv.y * 1.7 - uTime * uSpeed);
  vec2 uv2 = vec2(vUv.x * 5.2 - uLayer * 0.21, vUv.y * 3.6 - uTime * uSpeed * 1.65);
  float n1 = texture2D(uNoiseTex, uv1).g;
  float n2 = texture2D(uNoiseTex, uv2).a;
  float n3 = texture2D(uNoiseTex, vec2(vUv.x * 1.3 + uLayer, vUv.y * 1.1 - uTime * uSpeed * 0.6)).b;
  float streak = smoothstep(0.3, 0.74, n1 * 0.58 + n2 * 0.46 + n3 * 0.22);
  float body = smoothstep(0.22, 0.72, n1 * 0.55 + n2 * 0.5 + 0.2);
  float foam = smoothstep(0.56, 0.82, n2 * 0.65 + n1 * 0.55);
  // widen + fade at edges, break into spray at the bottom
  float edge = smoothstep(0.0, 0.14, vUv.x) * smoothstep(1.0, 0.86, vUv.x);
  // noise-warped edge
  edge *= smoothstep(0.22, 0.55, edge * 0.82 + n1 * 0.38);
  float top = smoothstep(0.0, 0.025, vUv.y);
  float bottom = 1.0 - smoothstep(0.9, 1.0, vUv.y + (n1 - 0.5) * 0.1);
  float baseAlpha = edge * top * bottom * (0.5 + 0.5 * body);
  vec3 waterCol = mix(uTint * 0.72, vec3(0.93, 0.98, 1.0), clamp(streak * 0.8 + foam * 0.6, 0.0, 1.0));
  waterCol *= 0.62 + 0.48 * uAmbient;
  waterCol += uSunColor * foam * 0.16;
  float alpha = clamp(baseAlpha * (0.74 + streak * 0.26) * uOpacity, 0.0, 1.0);
  if (alpha < 0.01) discard;
  gl_FragColor = vec4(waterCol, alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,bb=class{group=new fi;ocean;oceanMat;detailTex;inland=[];falls=[];constructor(e,t,n){this.detailTex=t,this.group.name=`water`,e.add(this.group),this.oceanMat=new Cf({vertexShader:hb,fragmentShader:gb,uniforms:{uTime:{value:0},uCamPos:{value:new H},uSunDir:{value:new H(0,1,0)},uSunColor:{value:new U(1,1,1)},uSkyZenith:{value:new U(`#1c5fc8`)},uSkyHorizon:{value:new U(`#bfe2ff`)},uFogColor:{value:new U(`#c5dff6`)},uFogDensity:{value:5e-5},uNoiseTex:{value:t},uHeightTex:{value:n},uShallow:{value:new U(`#35c5c6`)},uDeep:{value:new U(`#0d518a`)},uAmbient:{value:1},uOvercast:{value:0},uStorm:{value:0},uRain:{value:0},uDay:{value:1}},transparent:!0,depthWrite:!1,side:2,fog:!1});let r=new df(64e3,64e3,1,1);r.rotateX(-Math.PI/2),this.ocean=new W(r,this.oceanMat),this.ocean.name=`ocean`,this.ocean.frustumCulled=!1,this.ocean.renderOrder=1,this.group.add(this.ocean)}createInlandMaterial(e,t,n={}){let r=new Cf({vertexShader:hb,fragmentShader:_b,uniforms:{uTime:{value:0},uCamPos:{value:new H},uSunDir:{value:new H(0,1,0)},uSunColor:{value:new U(1,1,1)},uSkyZenith:{value:new U(`#1c5fc8`)},uSkyHorizon:{value:new U(`#bfe2ff`)},uFogColor:{value:new U(`#c5dff6`)},uFogDensity:{value:5e-5},uNoiseTex:{value:this.detailTex},uDeep:{value:new U(e)},uShallow:{value:new U(t)},uAmbient:{value:1},uOvercast:{value:0},uWaveScale:{value:n.waveScale??1},uFlowDir:{value:new V(1,0)},uFlowSpeed:{value:n.flowSpeed??0},uFoam:{value:n.foam??.2},uOpacity:{value:n.opacity??.9},uDay:{value:1}},transparent:!0,depthWrite:!1,side:2,fog:!1});return this.inland.push({mat:r}),r}createFallMaterial(e){let t=new Cf({vertexShader:vb,fragmentShader:yb,uniforms:{uTime:{value:0},uNoiseTex:{value:this.detailTex},uTint:{value:new U(`#9fdcf2`)},uSunColor:{value:new U(1,1,1)},uAmbient:{value:1},uOpacity:{value:e===0?.96:.78},uSpeed:{value:e===0?.88:1.35},uLayer:{value:e*1.7}},transparent:!0,depthWrite:!1,side:2,fog:!1});return this.falls.push({mat:t,layer:e}),t}update(e,t,n,r,i){let a=this.oceanMat.uniforms;a.uTime.value=n,a.uCamPos.value.copy(r),a.uSunDir.value.copy(e.lightDir),a.uSunColor.value.copy(e.sunLightColor),a.uSkyZenith.value.copy(e.palette.zenith),a.uSkyHorizon.value.copy(e.palette.horizon),a.uFogColor.value.copy(e.fogColor),a.uFogDensity.value=e.fogDensity,a.uShallow.value.copy(e.palette.shallow),a.uDeep.value.copy(e.palette.deep),a.uAmbient.value=.3+.7*e.dayFactor,a.uOvercast.value=t.overcast,a.uStorm.value=Math.max(t.wind-.3,0)+t.rain*.4+t.thunder*.3,a.uRain.value=t.rain,a.uDay.value=e.dayFactor,this.ocean.position.set(Math.round(i.x/250)*250,0,Math.round(i.z/250)*250);for(let{mat:i}of this.inland){let a=i.uniforms;a.uTime.value=n,a.uCamPos.value.copy(r),a.uSunDir.value.copy(e.lightDir),a.uSunColor.value.copy(e.sunLightColor),a.uSkyZenith.value.copy(e.palette.zenith),a.uSkyHorizon.value.copy(e.palette.horizon),a.uFogColor.value.copy(e.fogColor),a.uFogDensity.value=e.fogDensity,a.uAmbient.value=.32+.68*e.dayFactor,a.uOvercast.value=t.overcast,a.uDay.value=e.dayFactor}for(let{mat:t}of this.falls){let r=t.uniforms;r.uTime.value=n,r.uSunColor.value.copy(e.sunLightColor),r.uAmbient.value=.36+.64*e.dayFactor}}},xb=`
attribute vec3 aBase;
attribute float aEnd;
attribute float aSeed;
uniform vec3 uCamPos;
uniform float uTime;
uniform vec2 uWind;
varying float vAlpha;
varying float vSeed;
void main() {
  vec3 box = vec3(190.0, 150.0, 190.0);
  float speed = 44.0 + 20.0 * aSeed;
  vec3 vel = vec3(uWind.x * 18.0, -speed, uWind.y * 18.0);
  vec3 p = aBase * box + vel * uTime;
  p = mod(p, box) - box * 0.5 + uCamPos;
  p += vel * aEnd * 0.032;
  vec4 mv = viewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  float d = -mv.z;
  vAlpha = (1.0 - smoothstep(90.0, 150.0, d)) * smoothstep(1.2, 4.0, d);
  vSeed = aSeed;
}
`,Sb=`
precision highp float;
uniform float uOpacity;
uniform float uAmbient;
uniform float uFlash;
varying float vAlpha;
varying float vSeed;
void main() {
  vec3 col = mix(vec3(0.45, 0.55, 0.68), vec3(0.86, 0.92, 1.0), uAmbient) + vec3(0.6, 0.72, 1.0) * uFlash * 0.8;
  float a = uOpacity * vAlpha * (0.3 + 0.25 * vSeed);
  if (a < 0.01) discard;
  gl_FragColor = vec4(col, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,Cb=`
attribute vec3 aBase;
attribute float aSeed;
uniform vec3 uCamPos;
uniform float uTime;
uniform vec2 uWind;
uniform float uPixelRatio;
varying float vAlpha;
void main() {
  vec3 box = vec3(150.0, 110.0, 150.0);
  float speed = 3.2 + 4.5 * aSeed;
  vec3 p = aBase * box;
  p.y -= speed * uTime;
  p.x += uWind.x * 5.0 * uTime + sin(uTime * (0.6 + aSeed) + aSeed * 43.0) * 2.2;
  p.z += uWind.y * 5.0 * uTime + cos(uTime * (0.5 + aSeed * 0.8) + aSeed * 29.0) * 2.2;
  p = mod(p, box) - box * 0.5 + uCamPos;
  vec4 mv = viewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  float d = -mv.z;
  gl_PointSize = clamp((0.55 + aSeed * 1.35) * uPixelRatio * 420.0 / max(d, 0.5), 1.0, 26.0 * uPixelRatio);
  vAlpha = (1.0 - smoothstep(38.0, 72.0, d)) * smoothstep(0.5, 2.2, d) * (0.55 + 0.45 * aSeed);
}
`,wb=`
precision highp float;
uniform float uOpacity;
uniform float uAmbient;
varying float vAlpha;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float r = length(c);
  float a = smoothstep(0.5, 0.08, r) * vAlpha * uOpacity;
  if (a < 0.01) discard;
  vec3 col = mix(vec3(0.62, 0.7, 0.82), vec3(0.98, 0.99, 1.0), uAmbient);
  gl_FragColor = vec4(col, a * 0.9);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,Tb=class{group=new fi;rainMat;snowMat;rain;snow;time=0;constructor(e){this.group.name=`precipitation`,e.add(this.group);let t=1900,n=new Float32Array(t*2*3),r=new Float32Array(t*2),i=new Float32Array(t*2);for(let e=0;e<t;e++){let t=Math.random(),a=Math.random(),o=Math.random(),s=Math.random();for(let c=0;c<2;c++)n[(e*2+c)*3]=t,n[(e*2+c)*3+1]=a,n[(e*2+c)*3+2]=o,r[e*2+c]=c,i[e*2+c]=s}let a=new go;a.setAttribute(`position`,new eo(new Float32Array(t*2*3),3)),a.setAttribute(`aBase`,new eo(n,3)),a.setAttribute(`aEnd`,new eo(r,1)),a.setAttribute(`aSeed`,new eo(i,1)),a.boundingSphere=new so(new H,1e7),this.rainMat=new Cf({vertexShader:xb,fragmentShader:Sb,uniforms:{uCamPos:{value:new H},uTime:{value:0},uWind:{value:new V(.5,.2)},uOpacity:{value:0},uAmbient:{value:1},uFlash:{value:0}},transparent:!0,depthWrite:!1,fog:!1}),this.rain=new ll(a,this.rainMat),this.rain.frustumCulled=!1,this.rain.renderOrder=4,this.rain.visible=!1,this.group.add(this.rain);let o=2400,s=new Float32Array(o*3),c=new Float32Array(o);for(let e=0;e<o;e++)s[e*3]=Math.random(),s[e*3+1]=Math.random(),s[e*3+2]=Math.random(),c[e]=Math.random();let l=new go;l.setAttribute(`position`,new eo(new Float32Array(o*3),3)),l.setAttribute(`aBase`,new eo(s,3)),l.setAttribute(`aSeed`,new eo(c,1)),l.boundingSphere=new so(new H,1e7),this.snowMat=new Cf({vertexShader:Cb,fragmentShader:wb,uniforms:{uCamPos:{value:new H},uTime:{value:0},uWind:{value:new V(.5,.2)},uOpacity:{value:0},uAmbient:{value:1},uPixelRatio:{value:1}},transparent:!0,depthWrite:!1,fog:!1}),this.snow=new hl(l,this.snowMat),this.snow.frustumCulled=!1,this.snow.renderOrder=4,this.snow.visible=!1,this.group.add(this.snow)}update(e,t,n,r,i,a,o,s,c){this.time+=e;let l=this.rainMat.uniforms;l.uCamPos.value.copy(t),l.uTime.value=this.time,l.uWind.value.set(o,s),l.uOpacity.value=Math.min(1,n*1.15),l.uAmbient.value=i,l.uFlash.value=a,this.rain.visible=n>.03;let u=this.snowMat.uniforms;u.uCamPos.value.copy(t),u.uTime.value=this.time,u.uWind.value.set(o,s),u.uOpacity.value=Math.min(1,r*1.15),u.uAmbient.value=i,u.uPixelRatio.value=c,this.snow.visible=r>.03}},Eb={clear:{type:`clear`,name:`晴朗`,icon:`☀`,tagline:`万里无云，能见度极佳`,coverage:.2,overcast:0,fogMul:.9,rain:0,snow:0,thunder:0,wind:.25,sunDim:0,waveFoam:.05},cloudy:{type:`cloudy`,name:`多云`,icon:`⛅`,tagline:`积云成群，光影流转`,coverage:.62,overcast:.44,fogMul:1.3,rain:0,snow:0,thunder:0,wind:.42,sunDim:.32,waveFoam:.12},mist:{type:`mist`,name:`薄雾`,icon:`🌫`,tagline:`薄雾弥漫，远山如黛`,coverage:.4,overcast:.24,fogMul:2.9,rain:0,snow:0,thunder:0,wind:.12,sunDim:.26,waveFoam:.04},rain:{type:`rain`,name:`细雨`,icon:`🌧`,tagline:`雨幕低垂，云层厚重`,coverage:.86,overcast:.78,fogMul:2,rain:.78,snow:0,thunder:0,wind:.55,sunDim:.68,waveFoam:.32},storm:{type:`storm`,name:`雷雨`,icon:`⛈`,tagline:`电闪雷鸣，风雨交加`,coverage:.96,overcast:.94,fogMul:2.7,rain:1,snow:0,thunder:1,wind:.95,sunDim:.84,waveFoam:.62},snow:{type:`snow`,name:`飘雪`,icon:`❄`,tagline:`雪花纷飞，天地一色`,coverage:.8,overcast:.64,fogMul:2.2,rain:0,snow:.85,thunder:0,wind:.35,sunDim:.52,waveFoam:.1}},e8=[`clear`,`cloudy`,`mist`,`rain`,`storm`,`snow`],t8=class{type=`clear`;auto=!0;values={...Eb.clear};flash=0;timer=0;autoTimer=150;lightningTimer=5;rngState=1234567;intensity=0;rand(){return this.rngState=Math.imul(this.rngState,1664525)+0x3c6ef35f>>>0,this.rngState/4294967296}setWeather(e){this.type=e}setAuto(e){this.auto=e,e&&(this.autoTimer=110+this.rand()*90)}cycle(){let e=e8.indexOf(this.type);return this.type=e8[(e+1)%e8.length],this.autoTimer=150+this.rand()*100,this.type}pickAuto(e,t){let n=this.rand(),r;r=t<-1600&&e>-4500&&e<1200?[[`snow`,.46],[`cloudy`,.3],[`mist`,.12],[`clear`,.12]]:e<-3500&&t>-2600&&t<1800?[[`rain`,.36],[`cloudy`,.26],[`mist`,.2],[`clear`,.18]]:e>3e3&&t<400&&t>-5e3?[[`clear`,.62],[`cloudy`,.22],[`mist`,.08],[`rain`,.08]]:e>3500&&t>800?[[`clear`,.42],[`cloudy`,.34],[`rain`,.14],[`mist`,.1]]:[[`clear`,.4],[`cloudy`,.3],[`mist`,.12],[`rain`,.18]];for(let e=0;e<3;e++){let t=0;for(let[i,a]of r)if(t+=a,n<=t){if(i===this.type&&e<2)break;return i}}return r[0][0]}update(e,t,n){let r={};if(this.timer+=e,this.auto&&(this.autoTimer-=e,this.autoTimer<=0)){this.autoTimer=140+this.rand()*110;let e=this.pickAuto(t,n);e!==this.type&&(this.type=e,r.changed=e,r.autoPicked=!0)}let i=Eb[this.type],a=this.values;return a.coverage=hy(a.coverage,i.coverage,.35,e),a.overcast=hy(a.overcast,i.overcast,.35,e),a.fogMul=hy(a.fogMul,i.fogMul,.3,e),a.rain=hy(a.rain,i.rain,.55,e),a.snow=hy(a.snow,i.snow,.55,e),a.thunder=hy(a.thunder,i.thunder,.5,e),a.wind=hy(a.wind,i.wind,.3,e),a.sunDim=hy(a.sunDim,i.sunDim,.35,e),a.waveFoam=hy(a.waveFoam,i.waveFoam,.35,e),this.intensity=J(a.rain+a.snow+a.overcast*.4,0,1.4),this.flash=Math.max(0,this.flash-e*4.5),a.thunder>.45?(this.lightningTimer-=e,this.lightningTimer<=0&&(this.lightningTimer=4+this.rand()*9,this.flash=.75+this.rand()*.5,r.thunder=!0)):this.lightningTimer=Math.min(this.lightningTimer,2.5),r}},n8={throttleUp:!1,throttleDown:!1,pitchUp:!1,pitchDown:!1,rollLeft:!1,rollRight:!1,yawLeft:!1,yawRight:!1,boost:!1,brake:!1};function r8(e,t){let n=e4(e,t),r=n4(e,t);return r!==null&&r>n&&r>n?{h:r,water:!0}:n<0?{h:0,water:!0}:{h:n,water:!1}}var i8=class{pos=new H;yaw=0;pitch=0;roll=0;speed=0;throttle=0;boostEnergy=1;boostActive=!1;braking=!1;pitchVel=0;rollVel=0;yawVel=0;onGround=!0;crashed=!1;crashTimer=0;crashReason=`ground`;stall=!1;stallSeverity=0;gForce=1;vspeed=0;altitudeAGL=0;altitudeMSL=sy.elev;rpm=800;boundaryWarning=!1;events={};gearCompress=0;flightTime=0;time=0;get heading(){return(-this.yaw*180/Math.PI%360+360)%360}headingLabel(){return[`北`,`东北`,`东`,`东南`,`南`,`西南`,`西`,`西北`][Math.round(this.heading/45)%8]}forward(e=new H){let t=Math.cos(this.pitch);return e.set(-Math.sin(this.yaw)*t,Math.sin(this.pitch),-Math.cos(this.yaw)*t)}resetOnRunway(){this.pos.set(sy.x,sy.elev+d3,sy.startZ),this.yaw=0,this.pitch=0,this.roll=0,this.speed=0,this.throttle=0,this.boostEnergy=1,this.boostActive=!1,this.braking=!1,this.pitchVel=0,this.rollVel=0,this.yawVel=0,this.onGround=!0,this.crashed=!1,this.crashTimer=0,this.stall=!1,this.stallSeverity=0,this.gForce=1,this.vspeed=0,this.altitudeAGL=0,this.altitudeMSL=sy.elev,this.boundaryWarning=!1,this.gearCompress=0}resetInAir(e,t,n,r,i=62,a=.7){this.pos.set(e,t,n),this.yaw=r,this.pitch=0,this.roll=0,this.speed=i,this.throttle=a,this.boostEnergy=1,this.boostActive=!1,this.braking=!1,this.pitchVel=0,this.rollVel=0,this.yawVel=0,this.onGround=!1,this.crashed=!1,this.crashTimer=0,this.pitchVel=.04}serialize(){return{x:this.pos.x,y:this.pos.y,z:this.pos.z,yaw:this.yaw,pitch:this.pitch,roll:this.roll,speed:this.speed,throttle:this.throttle,boostEnergy:this.boostEnergy,onGround:this.onGround}}restore(e){if(typeof e.x==`number`&&typeof e.y==`number`&&typeof e.z==`number`){this.pos.set(e.x,e.y,e.z);let t=r8(e.x,e.z);this.pos.y<t.h+1.32+.2&&(this.pos.y=t.h+d3+.2)}if(typeof e.yaw==`number`&&(this.yaw=e.yaw),typeof e.pitch==`number`&&(this.pitch=J(e.pitch,-.9,.9)),typeof e.roll==`number`&&(this.roll=J(e.roll,-1,1)),typeof e.speed==`number`&&(this.speed=J(e.speed,0,160)),typeof e.throttle==`number`&&(this.throttle=J(e.throttle,0,1)),typeof e.boostEnergy==`number`&&(this.boostEnergy=J(e.boostEnergy,.05,1)),this.crashed=!1,this.crashTimer=0,this.pitchVel=0,this.rollVel=0,this.yawVel=0,e.onGround&&typeof e.y==`number`){let e=r8(this.pos.x,this.pos.z);Math.abs(this.pos.y-(e.h+1.32))<2&&!e.water?(this.onGround=!0,this.pos.y=e.h+d3,this.roll=0,this.pitch>.15&&(this.pitch=0),this.speed>70&&(this.speed=0)):this.onGround=!1}else this.onGround=!1}update(e,t,n){let r=Math.min(Math.max(e,0),.05);if(this.time+=r,r<=0)return;if(this.crashed){this.crashTimer-=r,this.speed=hy(this.speed,0,3,r),this.vspeed=hy(this.vspeed,0,3,r),this.crashTimer<=0&&this.resetOnRunway();return}this.flightTime+=r,t.throttleUp&&(this.throttle+=r*.62),t.throttleDown&&(this.throttle-=r*.72),t.brake&&this.onGround&&(this.throttle-=r*.35),this.throttle=J(this.throttle,0,1);let i=t.boost&&this.throttle>.2&&this.boostEnergy>.015&&!(t.brake&&this.onGround);this.boostActive=i,this.boostEnergy=this.boostActive?Math.max(0,this.boostEnergy-r*.235):Math.min(1,this.boostEnergy+r*(t.boost?.03:.095)),this.braking=t.brake;let a=+!!t.pitchUp-!!t.pitchDown,o=+!!t.rollRight-!!t.rollLeft,s=+!!t.yawRight-!!t.yawLeft,c=n.maxSpeed,l=n.stallSpeed,u=n.accel,d=this.boostActive?1.95:1;if(this.onGround){let e=e4(this.pos.x,this.pos.z),i=s4(this.pos.x,this.pos.z)?sy.elev:e,f=this.throttle*u*d,p=u*(this.speed/c)**2*.5,m=0;this.throttle<.04&&(m+=1.9+this.speed*.035),t.brake&&(m+=n.brake*2),s4(this.pos.x,this.pos.z)||(m+=.9+this.speed*.03);let h=f-p-m;this.speed<=0&&h<0&&(h=0),this.speed=Math.max(0,this.speed+h*r);let g=s===0?o:s,_=J(this.speed/7,0,1)*(1-.55*J(this.speed/70,0,1));this.yaw-=g*.62*_*r,this.yawVel=hy(this.yawVel,-g*.3*_,5,r);let v=J((this.speed-l*1.08)/(l*.42),0,1.25),y=a*n.pitchRate*1.25*v;this.pitchVel=hy(this.pitchVel,y,7,r),this.pitch+=this.pitchVel*r,this.pitch<0&&(this.pitch=0,this.pitchVel<0&&(this.pitchVel=0)),this.pitch>.9&&(this.pitch=.9,this.pitchVel=0),a===0&&this.pitch<.16&&(this.pitch=hy(this.pitch,0,5.5,r),this.pitch<.004&&(this.pitch=0,this.pitchVel=0)),this.roll=hy(this.roll,0,9,r),this.rollVel=hy(this.rollVel,0,9,r);let b=i+d3;this.pos.y=hy(this.pos.y,b,18,r);let x=-Math.sin(this.yaw)*Math.cos(this.pitch),S=-Math.cos(this.yaw)*Math.cos(this.pitch);this.pos.x+=x*this.speed*r,this.pos.z+=S*this.speed*r,this.vspeed=0,this.altitudeMSL=this.pos.y-d3,this.altitudeAGL=0,this.stall=!1,this.stallSeverity=0,this.gForce=1,this.gearCompress=hy(this.gearCompress,1,8,r),this.speed>l*1.23&&this.pitch>.06&&(this.onGround=!1,this.pitchVel=Math.max(this.pitchVel,.2),this.events.onTakeoff?.()),this.updateRpm(n,1),this.checkBounds();return}this.gearCompress=hy(this.gearCompress,0,6,r);let f=J((l*1.04-this.speed)/(l*.4),0,1);this.stallSeverity=f,this.stall=this.speed<l*1.05;let p=J(this.speed/n.cruiseSpeed,.1,1.35)*(1-.62*f),m;m=o===0?-this.roll*1.15-this.rollVel*.1:o*n.rollRate*p*(this.boostActive?1.1:1),this.rollVel=hy(this.rollVel,m,o===0?5.2:8.5,r),this.roll+=this.rollVel*r;let h=1.22;this.roll>h&&(this.roll=h,this.rollVel>0&&(this.rollVel=0)),this.roll<-1.22&&(this.roll=-1.22,this.rollVel<0&&(this.rollVel=0));let g=a*n.pitchRate*p;this.pitchVel=hy(this.pitchVel,g,a===0?4.6:5.8,r),this.pitch+=this.pitchVel*r;let _=1.02;this.pitch>_&&(this.pitch=_,this.pitchVel>0&&(this.pitchVel=0)),this.pitch<-1.02&&(this.pitch=-1.02,this.pitchVel<0&&(this.pitchVel=0)),f>.15&&(this.pitchVel-=f*.55*r,this.pitch-=f*.12*r);let v=-(13.6*Math.tan(J(this.roll,-1.15,1.15))/Math.max(this.speed,22))*n.turnG*(1-.55*f)+-s*n.yawRate*p*.95;this.yawVel=hy(this.yawVel,v,3.8,r),this.yaw+=this.yawVel*r;let y=Math.cos(this.pitch),b=Math.sin(this.pitch),x=this.throttle*u*d*(1+.12*(1-J(this.speed/n.cruiseSpeed,0,1))),S=u*(this.speed/c)**2*(this.boostActive?1.08:1),C=this.braking?n.brake*1.25+this.speed*.12:0,w=f*u*1.3,T=Math.max(0,this.speed-c*1.02)*1.1,E=-4.905*b,D=this.speed;this.speed+=(x-S-C-w-T+E)*r,this.speed=J(this.speed,0,n.boostSpeed*1.18);let O=-Math.sin(this.yaw)*y,k=b,A=-Math.cos(this.yaw)*y,j=-f*11.5;j-=Math.max(0,1/Math.max(.35,Math.cos(this.roll))-1)*3.2,this.braking&&(j-=.6);let M=this.speed*k+j;this.vspeed=M,this.pos.x+=O*this.speed*r,this.pos.z+=A*this.speed*r,this.pos.y+=M*r,this.pos.y>7200&&(this.pos.y=7200,this.pitch>0&&(this.pitch=hy(this.pitch,0,2.5,r),this.pitchVel=Math.min(this.pitchVel,0)));let N=1+Math.abs(this.yawVel*this.speed)/9.81*.65+(this.boostActive?.3:0)+Math.abs(D-this.speed)/Math.max(r,.001)*.02;this.gForce=hy(this.gForce,J(N,.4,4),5,r);let P=r8(this.pos.x,this.pos.z),ee=this.pos.y-d3;if(this.altitudeMSL=ee,this.altitudeAGL=ee-P.h,ee<=P.h+.02){let e=!P.water&&M>-8.5&&this.pitch>-.24&&this.pitch<.62&&Math.abs(this.roll)<.38&&this.speed<115;e&&!s4(this.pos.x,this.pos.z)&&t4(this.pos.x,this.pos.z,5).y<.935&&(e=!1),e?(this.onGround=!0,this.pos.y=P.h+d3,this.pitch<0&&(this.pitch=0),this.pitch=Math.min(this.pitch,.1),this.roll=0,this.rollVel=0,this.yawVel=0,this.pitchVel=0,this.speed=Math.min(this.speed,c*.92),this.vspeed=0,this.events.onTouchdown?.()):(this.crashed=!0,this.crashReason=P.water?`water`:`ground`,this.crashTimer=1.9,this.speed*=.25,this.events.onCrash?.(this.crashReason,this.pos.x,P.h,this.pos.z))}this.updateRpm(n,0),this.checkBounds()}updateRpm(e,t){let n=780+this.throttle*(2250+J(this.speed/e.maxSpeed,0,1.3)*620)+(this.boostActive?520:0)+t*80*this.throttle;this.rpm=hy(this.rpm,n,3.5,.0167)}checkBounds(){let e=iy-240;if(this.boundaryWarning=Math.abs(this.pos.x)>e-420||Math.abs(this.pos.z)>e-420,(Math.abs(this.pos.x)>e||Math.abs(this.pos.z)>e)&&(this.pos.x=J(this.pos.x,-e,e),this.pos.z=J(this.pos.z,-e,e),!this.onGround)){let e=-this.pos.x,t=-this.pos.z,n=Math.atan2(-e,-t);this.yaw=gy(this.yaw+gy(n-this.yaw)*.03),this.roll=hy(this.roll,0,3,.05)}this.pos.x<-11990&&(this.pos.x=-iy+10)}terrainAhead(e){let t=this.forward();return r8(this.pos.x+t.x*e,this.pos.z+t.z*e).h}},a8={chase:`追尾视角`,cockpit:`驾驶舱`,orbit:`自由观景`},o8=-.26,s8=o8+Math.PI+.55;function c8(e){return a8[e]}var l8=class{camera;mode=`chase`;autoSpin=!1;enabled=!0;canvas=null;camYaw=0;camPitch=0;chaseDist=17;orbitYaw=.6;orbitPitch=.24;orbitDist=26;lookYawOffset=0;lookPitchOffset=0;dragging=!1;lastX=0;lastY=0;targetLook=new H;desired=new H;tmp=new H;tmp2=new H;shakeAmt=0;shakeTime=0;fov=62;initialized=!1;menuSpin=0;fwd=new H;constructor(e){this.camera=e}attach(e){this.canvas&&this.detach(),this.canvas=e,e.addEventListener(`pointerdown`,this.onDown),window.addEventListener(`pointermove`,this.onMove),window.addEventListener(`pointerup`,this.onUp),e.addEventListener(`wheel`,this.onWheel,{passive:!1}),e.addEventListener(`contextmenu`,this.onContext)}detach(){this.canvas&&=(this.canvas.removeEventListener(`pointerdown`,this.onDown),window.removeEventListener(`pointermove`,this.onMove),window.removeEventListener(`pointerup`,this.onUp),this.canvas.removeEventListener(`wheel`,this.onWheel),this.canvas.removeEventListener(`contextmenu`,this.onContext),null)}onContext=e=>{e.preventDefault()};onDown=e=>{this.enabled&&e.button===0&&(this.dragging=!0,this.lastX=e.clientX,this.lastY=e.clientY)};onMove=e=>{if(!this.dragging||!this.enabled)return;let t=e.clientX-this.lastX,n=e.clientY-this.lastY;this.lastX=e.clientX,this.lastY=e.clientY;let r=.0042;this.mode===`orbit`?(this.orbitYaw-=t*r,this.orbitPitch=J(this.orbitPitch+n*r,-.45,1.2),this.autoSpin=!1):(this.lookYawOffset=J(this.lookYawOffset-t*r*.8,-.9,.9),this.lookPitchOffset=J(this.lookPitchOffset-n*r*.6,-.5,.5))};onUp=()=>{this.dragging=!1};onWheel=e=>{this.enabled&&(e.preventDefault(),this.mode===`orbit`?this.orbitDist=J(this.orbitDist+Math.sign(e.deltaY)*4.5,11,160):this.mode===`chase`&&(this.chaseDist=J(this.chaseDist+Math.sign(e.deltaY)*2.2,10,44)))};setMode(e,t){this.mode=e,e===`orbit`&&(this.orbitYaw=this.camYaw+.5,this.orbitPitch=.26,this.orbitDist=30),this.lookYawOffset=0,this.lookPitchOffset=0,this.camera.near=e===`cockpit`?.08:.45,this.camera.updateProjectionMatrix(),t?.setCockpitView(e===`cockpit`)}cycle(e){let t=[`chase`,`cockpit`,`orbit`],n=t[(t.indexOf(this.mode)+1)%t.length];return this.setMode(n,e),n}toggleCockpit(e){return this.setMode(this.mode===`cockpit`?`chase`:`cockpit`,e),this.mode}snap(e,t){this.mode=`chase`,this.initialized=!1,this.dragging=!1,this.camYaw=e.yaw,this.camPitch=e.pitch*.55,this.chaseDist=17,this.lookYawOffset=0,this.lookPitchOffset=0,this.shakeAmt=0,this.camera.near=.45,this.camera.fov=62,this.camera.updateProjectionMatrix(),t.setCockpitView(!1)}resetCinematic(){this.initialized=!1}cinematic(e,t,n=1.25){t.group.rotation.set(0,s8,0,`YXZ`),t.group.updateMatrixWorld(!0);let r=this.tmp.copy(t.group.position).add(new H(0,n,0));this.menuSpin+=e*.11;let i=o8+Math.sin(this.menuSpin)*.2,a=.06+Math.sin(this.menuSpin*.7)*.015,o=16.5+Math.sin(this.menuSpin*.5)*1.1,s=Math.cos(a),c=(this.camera.aspect<1.2?.3:.37)*(o*Math.tan(mn.degToRad(this.camera.fov*.5))*this.camera.aspect),l=Math.cos(i),u=-Math.sin(i),d=this.tmp2.set(r.x-l*c,r.y+.7,r.z-u*c);this.desired.set(r.x+Math.sin(i)*s*o,r.y+Math.sin(a)*o+1.05,r.z+Math.cos(i)*s*o);let f=r8(this.desired.x,this.desired.z).h;this.desired.y<f+1.9&&(this.desired.y=f+1.9),this.initialized||=(this.camera.position.copy(this.desired),this.targetLook.copy(d),!0),this.camera.position.lerp(this.desired,1-Math.exp(-2.2*e)),this.targetLook.lerp(d,1-Math.exp(-3.5*e)),this.camera.lookAt(this.targetLook),this.camera.fov=hy(this.camera.fov,46,2,e),this.camera.updateProjectionMatrix()}update(e,t,n,r=!1){if(!this.enabled)return;t.group.updateMatrixWorld();let i=t.group.position,a=J(n.speed/85,0,1.5),o=J((n.boostActive?.55:0)+Math.max(0,n.gForce-1.25)*.22+(n.stall?.4:0)+(n.onGround?a*.12:0),0,1.2);if(this.shakeAmt=hy(this.shakeAmt,o,3.5,e),this.shakeTime+=e*(14+a*18),this.mode===`cockpit`){let r=t.eye.clone().applyMatrix4(t.group.matrixWorld);this.camera.position.copy(r),this.camera.quaternion.copy(t.group.quaternion),this.camera.rotateY(this.lookYawOffset*.9),this.camera.rotateX(this.lookPitchOffset*.8);let i=this.shakeAmt*.004;this.camera.rotateX(Math.sin(this.shakeTime*1.7)*i),this.camera.rotateY(Math.cos(this.shakeTime*1.3)*i),this.camera.rotateZ(Math.sin(this.shakeTime*2.1)*i*.6),this.lookYawOffset=hy(this.lookYawOffset,0,this.dragging?0:2.6,e),this.lookPitchOffset=hy(this.lookPitchOffset,0,this.dragging?0:2.6,e),this.camera.fov=hy(this.camera.fov,66+a*6+(n.boostActive?3:0),3,e),this.camera.updateProjectionMatrix(),this.initialized=!0;return}if(this.mode===`orbit`){this.autoSpin&&!this.dragging&&(this.orbitYaw+=e*.11);let t=this.orbitYaw,n=this.orbitPitch,r=this.tmp.copy(i).add(new H(0,1.3,0));this.desired.set(r.x+Math.sin(t)*Math.cos(n)*this.orbitDist,r.y+Math.sin(n)*this.orbitDist,r.z+Math.cos(t)*Math.cos(n)*this.orbitDist),this.avoidTerrain(this.desired,r),this.initialized||=(this.camera.position.copy(this.desired),!0),this.camera.position.lerp(this.desired,1-Math.exp(-6.5*e)),this.targetLook.lerp(r,1-Math.exp(-8*e)),this.camera.lookAt(this.targetLook),this.camera.fov=hy(this.camera.fov,52,2.5,e),this.camera.updateProjectionMatrix();return}let s=n.yaw+this.lookYawOffset*.55,c=n.pitch*.55+this.lookPitchOffset*.4;this.initialized||(this.camYaw=s,this.camPitch=c),this.camYaw+=this.wrapDelta(s-this.camYaw)*(1-Math.exp(-3.2*e)),this.camPitch=hy(this.camPitch,c,2.4,e),this.lookYawOffset=hy(this.lookYawOffset,0,this.dragging?0:1.6,e),this.lookPitchOffset=hy(this.lookPitchOffset,0,this.dragging?0:1.6,e);let l=this.chaseDist+a*4+(n.boostActive?3.2:0),u=Math.cos(this.camPitch),d=Math.sin(this.camYaw)*u,f=Math.cos(this.camYaw)*u,p=-Math.sin(this.camPitch)*.7,m=3.2+a*.6;this.desired.set(i.x+d*l,i.y+p*l+m,i.z+f*l),n.forward(this.fwd);let h=this.tmp2.copy(i).addScaledVector(this.fwd,9+a*8);if(h.y+=1.3,this.avoidTerrain(this.desired,i),this.initialized||=(this.camera.position.copy(this.desired),this.targetLook.copy(h),!0),this.camera.position.lerp(this.desired,1-Math.exp(-5.5*e)),this.targetLook.lerp(h,1-Math.exp(-7.5*e)),this.camera.lookAt(this.targetLook),this.camera.rotateZ(n.roll*.16+Math.sin(this.shakeTime*1.4)*this.shakeAmt*.004),this.shakeAmt>.002){let e=this.shakeAmt*.055;this.camera.position.x+=Math.sin(this.shakeTime*2.3)*e,this.camera.position.y+=Math.sin(this.shakeTime*3.1+1.2)*e*.7,this.camera.position.z+=Math.cos(this.shakeTime*2.7+.4)*e}this.camera.fov=hy(this.camera.fov,60+a*9+(n.boostActive?7:0)+(n.stall?3:0),2.6,e),this.camera.updateProjectionMatrix()}avoidTerrain(e,t){let n=r8(e.x,e.z).h,r=n+3.2;e.y<r&&(e.y=r);for(let n=1;n<=4;n++){let r=n/5,i=t.x+(e.x-t.x)*r,a=t.z+(e.z-t.z)*r,o=t.y+(e.y-t.y)*r,s=r8(i,a).h+2.2;if(o<s){let t=s-o;e.y+=t*(1.15-r*.5)}}e.y<n+3.2&&(e.y=n+3.2)}wrapDelta(e){let t=e;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;return t}},u8=[293.66,329.63,369.99,440,493.88,587.33,659.25];function d8(e,t=2.5){let n=Math.floor(e.sampleRate*t),r=e.createBuffer(1,n,e.sampleRate),i=r.getChannelData(0),a=0;for(let e=0;e<n;e++){let t=Math.random()*2-1;a=a*.72+t*.28,i[e]=a*1.25}return r}var f8=class{ctx=null;master;musicBus;sfxBus;ambBus;noiseBuf;engineGain;engineFilter;engineOscA;engineOscB;engineOscC;propGain;propLfo;exhaustGain;windGain;windFilter;rainGain;oceanGain;cityGain;snowGain;padGain;padFilter;padOscs=[];started=!1;updateAcc=0;birdTimer=3;pluckTimer=4.5;warnTimer=0;musicDelay;musicFeedback;vols={master:.85,music:.62,sfx:.85};muted=!1;get ready(){return!!this.ctx&&this.started}async init(){if(this.ctx){this.ctx.state===`suspended`&&await this.ctx.resume().catch(()=>void 0);return}let e=window.AudioContext;if(!e)return;let t=new e;this.ctx=t,this.noiseBuf=d8(t),this.master=t.createGain(),this.master.gain.value=this.vols.master,this.master.connect(t.destination);let n=t.createDynamicsCompressor();n.threshold.value=-16,n.knee.value=18,n.ratio.value=5,n.attack.value=.005,n.release.value=.25,n.connect(this.master),this.musicBus=t.createGain(),this.musicBus.gain.value=this.vols.music,this.musicBus.connect(n),this.sfxBus=t.createGain(),this.sfxBus.gain.value=this.vols.sfx,this.sfxBus.connect(n),this.ambBus=t.createGain(),this.ambBus.gain.value=this.vols.sfx*.9,this.ambBus.connect(n),this.engineGain=t.createGain(),this.engineGain.gain.value=0,this.engineFilter=t.createBiquadFilter(),this.engineFilter.type=`lowpass`,this.engineFilter.frequency.value=420,this.engineFilter.Q.value=1.1,this.engineFilter.connect(this.engineGain),this.engineGain.connect(this.ambBus),this.propGain=t.createGain(),this.propGain.gain.value=.62,this.propGain.connect(this.engineGain),this.engineFilter.connect(this.propGain),this.engineOscA=t.createOscillator(),this.engineOscA.type=`sawtooth`,this.engineOscA.frequency.value=68;let r=t.createGain();r.gain.value=.16,this.engineOscA.connect(r),r.connect(this.engineFilter),this.engineOscB=t.createOscillator(),this.engineOscB.type=`square`,this.engineOscB.frequency.value=136;let i=t.createGain();i.gain.value=.055,this.engineOscB.connect(i),i.connect(this.engineFilter),this.engineOscC=t.createOscillator(),this.engineOscC.type=`triangle`,this.engineOscC.frequency.value=34;let a=t.createGain();a.gain.value=.14,this.engineOscC.connect(a),a.connect(this.engineGain),this.propLfo=t.createOscillator(),this.propLfo.type=`sine`,this.propLfo.frequency.value=38;let o=t.createGain();o.gain.value=.18,this.propLfo.connect(o),o.connect(this.propGain.gain);let s=t.createBufferSource();s.buffer=this.noiseBuf,s.loop=!0;let c=t.createBiquadFilter();c.type=`bandpass`,c.frequency.value=260,c.Q.value=.9,this.exhaustGain=t.createGain(),this.exhaustGain.gain.value=0,s.connect(c),c.connect(this.exhaustGain),this.exhaustGain.connect(this.engineGain),s.start(),this.engineOscA.start(),this.engineOscB.start(),this.engineOscC.start(),this.propLfo.start();let l=t.createBufferSource();l.buffer=this.noiseBuf,l.loop=!0,l.playbackRate.value=.85,this.windFilter=t.createBiquadFilter(),this.windFilter.type=`bandpass`,this.windFilter.frequency.value=620,this.windFilter.Q.value=.55,this.windGain=t.createGain(),this.windGain.gain.value=0,l.connect(this.windFilter),this.windFilter.connect(this.windGain),this.windGain.connect(this.ambBus),l.start();let u=t.createBufferSource();u.buffer=this.noiseBuf,u.loop=!0,u.playbackRate.value=1.3;let d=t.createBiquadFilter();d.type=`highpass`,d.frequency.value=1100;let f=t.createBiquadFilter();f.type=`lowpass`,f.frequency.value=7e3,this.rainGain=t.createGain(),this.rainGain.gain.value=0,u.connect(d),d.connect(f),f.connect(this.rainGain),this.rainGain.connect(this.ambBus),u.start();let p=t.createBufferSource();p.buffer=this.noiseBuf,p.loop=!0,p.playbackRate.value=.5;let m=t.createBiquadFilter();m.type=`lowpass`,m.frequency.value=480,this.snowGain=t.createGain(),this.snowGain.gain.value=0,p.connect(m),m.connect(this.snowGain),this.snowGain.connect(this.ambBus),p.start();let h=t.createBufferSource();h.buffer=this.noiseBuf,h.loop=!0,h.playbackRate.value=.42;let g=t.createBiquadFilter();g.type=`lowpass`,g.frequency.value=540;let _=t.createOscillator();_.type=`sine`,_.frequency.value=.14;let v=t.createGain();v.gain.value=.35;let y=t.createGain();y.gain.value=.55,_.connect(v),v.connect(y.gain),this.oceanGain=t.createGain(),this.oceanGain.gain.value=0,h.connect(g),g.connect(y),y.connect(this.oceanGain),this.oceanGain.connect(this.ambBus),h.start(),_.start();let b=t.createBufferSource();b.buffer=this.noiseBuf,b.loop=!0,b.playbackRate.value=.22;let x=t.createBiquadFilter();x.type=`lowpass`,x.frequency.value=260,this.cityGain=t.createGain(),this.cityGain.gain.value=0,b.connect(x),x.connect(this.cityGain),this.cityGain.connect(this.ambBus),b.start();for(let[e,n]of[[55,.12],[82.5,.06],[110,.035]]){let r=t.createOscillator();r.type=`sine`,r.frequency.value=e;let i=t.createGain();i.gain.value=n,r.connect(i),i.connect(this.cityGain),r.start()}this.musicDelay=t.createDelay(1),this.musicDelay.delayTime.value=.34,this.musicFeedback=t.createGain(),this.musicFeedback.gain.value=.3;let S=t.createGain();S.gain.value=.3,this.musicDelay.connect(this.musicFeedback),this.musicFeedback.connect(this.musicDelay),this.musicDelay.connect(S),S.connect(this.musicBus),this.padFilter=t.createBiquadFilter(),this.padFilter.type=`lowpass`,this.padFilter.frequency.value=780,this.padFilter.Q.value=.6,this.padGain=t.createGain(),this.padGain.gain.value=.5,this.padFilter.connect(this.padGain),this.padGain.connect(this.musicBus),this.padGain.connect(this.musicDelay);let C=[73.42,110,146.83,185,220];for(let e=0;e<C.length;e++){let n=t.createOscillator();n.type=e%2==0?`sine`:`triangle`,n.frequency.value=C[e];let r=t.createGain();r.gain.value=e<2?.16:.075;let i=t.createOscillator();i.type=`sine`,i.frequency.value=.035+e*.011;let a=t.createGain();a.gain.value=e<2?.06:.03,i.connect(a),a.connect(r.gain),i.start(),n.connect(r),r.connect(this.padFilter),n.start(),this.padOscs.push(n)}this.started=!0,t.state===`suspended`&&await t.resume().catch(()=>void 0)}setVolumes(e,t,n){if(this.vols={master:e,music:t,sfx:n},!this.ctx)return;let r=this.ctx.currentTime;this.master.gain.setTargetAtTime(this.muted?0:e,r,.08),this.musicBus.gain.setTargetAtTime(t,r,.08),this.sfxBus.gain.setTargetAtTime(n,r,.08),this.ambBus.gain.setTargetAtTime(n*.9,r,.08)}setMuted(e){this.muted=e,this.setVolumes(this.vols.master,this.vols.music,this.vols.sfx)}noiseBurst(e,t,n,r,i=1){if(!this.ctx)return;let a=this.ctx,o=a.createBufferSource();o.buffer=this.noiseBuf;let s=a.createBiquadFilter();s.type=t,s.frequency.value=n,s.Q.value=i;let c=a.createGain(),l=a.currentTime;c.gain.setValueAtTime(1e-4,l),c.gain.exponentialRampToValueAtTime(Math.max(2e-4,r),l+.015),c.gain.exponentialRampToValueAtTime(1e-4,l+e),o.connect(s),s.connect(c),c.connect(this.sfxBus),o.start(l),o.stop(l+e+.05)}thunder(e=1){if(!this.ctx)return;let t=this.ctx;this.noiseBurst(2.4+e*1.5,`lowpass`,220+e*90,.32*e);let n=t.createOscillator();n.type=`sine`,n.frequency.setValueAtTime(52,t.currentTime),n.frequency.exponentialRampToValueAtTime(28,t.currentTime+2.2);let r=t.createGain(),i=t.currentTime;r.gain.setValueAtTime(1e-4,i),r.gain.exponentialRampToValueAtTime(.22*e,i+.12),r.gain.exponentialRampToValueAtTime(1e-4,i+2.6),n.connect(r),r.connect(this.sfxBus),n.start(i),n.stop(i+2.8)}bell(e,t,n,r=1.6){if(!this.ctx)return;let i=this.ctx,a=i.currentTime+t;for(let[t,o]of[[1,1],[2.01,.32],[3.02,.12]]){let s=i.createOscillator();s.type=`sine`,s.frequency.value=e*t;let c=i.createGain();c.gain.setValueAtTime(1e-4,a),c.gain.exponentialRampToValueAtTime(n*o,a+.012),c.gain.exponentialRampToValueAtTime(1e-4,a+r*(1-(t-1)*.18)),s.connect(c),c.connect(this.sfxBus),c.connect(this.musicDelay),s.start(a),s.stop(a+r+.05)}}discover(){this.ctx&&[587.33,739.99,880,1174.66].forEach((e,t)=>this.bell(e,t*.13,.09,2.2))}click(){this.ctx&&this.bell(880,0,.035,.22)}warning(){if(!this.ctx||this.warnTimer>0)return;this.warnTimer=1.1;let e=this.ctx,t=e.createOscillator();t.type=`square`,t.frequency.value=660;let n=e.createGain(),r=e.currentTime;n.gain.setValueAtTime(1e-4,r),n.gain.exponentialRampToValueAtTime(.045,r+.01),n.gain.exponentialRampToValueAtTime(1e-4,r+.16),t.connect(n),n.connect(this.sfxBus),t.start(r),t.stop(r+.2)}crash(){this.ctx&&(this.noiseBurst(1.4,`lowpass`,900,.4,.8),this.bell(110,0,.12,1.2))}takeoffChime(){this.ctx&&(this.bell(440,0,.05,.8),this.bell(659.25,.09,.045,1.1))}bird(){if(!this.ctx)return;let e=this.ctx,t=e.currentTime,n=1+Math.floor(Math.random()*3);for(let r=0;r<n;r++){let n=e.createOscillator();n.type=`sine`;let i=1900+Math.random()*1700,a=t+r*(.07+Math.random()*.09);n.frequency.setValueAtTime(i,a),n.frequency.exponentialRampToValueAtTime(i*(1.2+Math.random()*.5),a+.06),n.frequency.exponentialRampToValueAtTime(i*.85,a+.14);let o=e.createGain();o.gain.setValueAtTime(1e-4,a),o.gain.exponentialRampToValueAtTime(.028,a+.02),o.gain.exponentialRampToValueAtTime(1e-4,a+.16),n.connect(o),o.connect(this.ambBus),n.start(a),n.stop(a+.2)}}pluck(){if(!this.ctx)return;let e=this.ctx,t=e.currentTime,n=u8[Math.floor(Math.random()*u8.length)]*(Math.random()<.25?2:1),r=e.createOscillator();r.type=`triangle`,r.frequency.value=n;let i=e.createGain();i.gain.setValueAtTime(1e-4,t),i.gain.exponentialRampToValueAtTime(.035,t+.02),i.gain.exponentialRampToValueAtTime(1e-4,t+2.6),r.connect(i),i.connect(this.musicBus),i.connect(this.musicDelay),r.start(t),r.stop(t+2.8)}update(e,t){if(!this.ctx||!this.started||(this.warnTimer=Math.max(0,this.warnTimer-e),this.updateAcc+=e,this.updateAcc<.05))return;let n=this.updateAcc;this.updateAcc=0;let r=this.ctx.currentTime,i=+!!t.active,a=J(t.speed/85,0,1.6),o=J(t.throttle,0,1),s=t.boost,c=44+t.rpm/60*1.55+o*12,l=i*(t.onGround?.05+o*.055:.028+o*.06+a*.022);this.engineGain.gain.setTargetAtTime(l,r,.09),this.engineOscA.frequency.setTargetAtTime(c,r,.08),this.engineOscB.frequency.setTargetAtTime(c*2.01,r,.08),this.engineOscC.frequency.setTargetAtTime(c*.5,r,.08),this.engineFilter.frequency.setTargetAtTime(240+o*900+s*380+a*180,r,.1),this.propLfo.frequency.setTargetAtTime(J(t.rpm/60*1.5,20,120),r,.1),this.propGain.gain.setTargetAtTime(.55+o*.22,r,.1),this.exhaustGain.gain.setTargetAtTime(i*(.02+o*.07+s*.05),r,.1);let u=i*(J(a/1.2,0,1.4)**1.6*.12+.01)*(.6+t.wind*.7);this.windGain.gain.setTargetAtTime(u,r,.12),this.windFilter.frequency.setTargetAtTime(420+a*900+t.wind*300,r,.12),this.windFilter.Q.setTargetAtTime(.5+a*.4,r,.12),this.rainGain.gain.setTargetAtTime(i*t.rain*.085,r,.2),this.snowGain.gain.setTargetAtTime(i*t.snow*.02,r,.3),this.oceanGain.gain.setTargetAtTime(i*t.ocean*(.09+(1-J(t.altitude/900,0,1))*.08),r,.25),this.cityGain.gain.setTargetAtTime(i*t.city*(.045+(1-J(t.altitude/1200,0,1))*.045),r,.25),this.padFilter.frequency.setTargetAtTime(620+t.night*220+J(t.altitude/4e3,0,1)*280,r,.5),this.musicBus.gain.setTargetAtTime(this.vols.music*+!this.muted*(i?.9:1),r,.3),i&&t.night<.5&&t.altitude<700&&t.forest>.2&&(this.birdTimer-=n,this.birdTimer<=0&&(this.birdTimer=1.6+Math.random()*4.2,Math.random()<.8&&this.bird())),this.pluckTimer-=n,this.pluckTimer<=0&&(this.pluckTimer=5+Math.random()*8,this.pluck()),t.stall&&this.warning()}suspend(){this.ctx?.suspend().catch(()=>void 0)}resume(){this.ctx?.resume().catch(()=>void 0)}dispose(){try{this.ctx?.close()}catch{}this.ctx=null,this.started=!1,this.padOscs=[]}};function p8(e){let t=(e%24+24)%24,n=Math.floor(t),r=Math.floor((t-n)*60);return`${String(n).padStart(2,`0`)}:${String(r).padStart(2,`0`)}`}function m8(e){let t=(e%24+24)%24;return t<5?`深夜`:t<6.5?`黎明`:t<9?`清晨`:t<11.5?`上午`:t<13.5?`正午`:t<16.5?`下午`:t<18.3?`黄昏`:t<19.6?`日落`:`夜晚`}function h8(e){return isFinite(e)?e>=1e3?`${(e/1e3).toFixed(e>=1e4?1:2)} km`:`${Math.round(e)} m`:`—`}function g8(e){return[`↑`,`↗`,`→`,`↘`,`↓`,`↙`,`←`,`↖`][Math.round((e%360+360)%360/45)%8]}function _8(e){let t=(e%24+24)%24;return t>=5&&t<7?`dawn`:t>=7&&t<17.5?`day`:t>=17.5&&t<19.6?`dusk`:`night`}var v8=(e,t=``)=>`<svg class="ico${t?` ${t}`:``}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`,y8={arrowRight:v8(`<path d="M4 12h15M13 6l6 6-6 6"/>`),arrowUp:v8(`<path d="M12 20V4M6 10l6-6 6 6"/>`),play:v8(`<path d="M8 4.6 19 12 8 19.4Z"/>`),history:v8(`<path d="M3.5 12a8.5 8.5 0 1 0 2.5-6"/><path d="M3.5 4.8V9H7.7"/><path d="M12 7.6V12l3 1.9"/>`),map:v8(`<path d="m3 6 6-2.5 6 2.5 6-2.5v14.5L15 20.5 9 18 3 20.5Z"/><path d="M9 3.5V18M15 6v14.5"/>`),plane:v8(`<path d="M21 12c0-.8-.7-1.4-1.6-1.4h-5.2L9.4 4h-2l2.2 6.6H5.4L4 8.4H2.6l.7 3.6-.7 3.6H4l1.4-2.2h4.2L7.4 20h2l4.8-6.6h5.2c.9 0 1.6-.6 1.6-1.4Z"/>`),sliders:v8(`<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>`),volume:v8(`<path d="M4 9.5v5h3.6l4.4 3.8V5.7L7.6 9.5Z"/><path d="M15.5 9a4.4 4.4 0 0 1 0 6M18.2 6.4a8.2 8.2 0 0 1 0 11.2"/>`),mute:v8(`<path d="M4 9.5v5h3.6l4.4 3.8V5.7L7.6 9.5Z"/><path d="m16 9.5 5 5M21 9.5l-5 5"/>`),book:v8(`<path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5Z"/><path d="M20 5.5A1.5 1.5 0 0 0 18.5 4H13v16h5.5A1.5 1.5 0 0 0 20 18.5Z"/><path d="M7 8h2M15 8h2"/>`),compass:v8(`<circle cx="12" cy="12" r="9"/><path d="m15.4 8.6-2 4.8-4.8 2 2-4.8Z"/>`),eye:v8(`<path d="M2.5 12S6 5.8 12 5.8 21.5 12 21.5 12 18 18.2 12 18.2 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="2.6"/>`),pause:v8(`<path d="M8.5 5v14M15.5 5v14"/>`),close:v8(`<path d="M5.5 5.5 18.5 18.5M18.5 5.5 5.5 18.5"/>`),target:v8(`<circle cx="12" cy="12" r="6.5"/><path d="M12 2.5v3.5M12 18v3.5M2.5 12H6M18 12h3.5"/><circle cx="12" cy="12" r="1.3" fill="currentColor" stroke="none"/>`),smallTarget:v8(`<path d="m12 4 8 8-8 8-8-8Z"/><circle cx="12" cy="12" r="2"/>`),flag:v8(`<path d="M6 21V4M6 5h11l-2.4 4L17 13H6"/>`),keyboard:v8(`<rect x="2.5" y="6" width="19" height="12" rx="1.5"/><path d="M6.5 10h.01M10 10h.01M13.5 10h.01M17 10h.01M7.5 14.5h9"/>`),pin:v8(`<path d="M12 21s6.5-6 6.5-11a6.5 6.5 0 1 0-13 0c0 5 6.5 11 6.5 11Z"/><circle cx="12" cy="10" r="2.2"/>`),sound:v8(`<path d="M4 9.5v5h3.6l4.4 3.8V5.7L7.6 9.5Z"/><path d="M15.5 9a4.4 4.4 0 0 1 0 6"/>`),clear:v8(`<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.3M12 19.2v2.3M2.5 12h2.3M19.2 12h2.3M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6"/>`),cloudy:v8(`<path d="M7.2 18.5h10a3.9 3.9 0 0 0 .6-7.75A5.6 5.6 0 0 0 7.2 9.7a4.4 4.4 0 0 0 0 8.8Z"/>`),mist:v8(`<path d="M4 8h16M6.5 12h12M4 16h16M8 20h8"/>`),rain:v8(`<path d="M7 14.5h10a3.6 3.6 0 0 0 .5-7.16A5.1 5.1 0 0 0 7.6 6.5 4.1 4.1 0 0 0 7 14.5Z"/><path d="m8.6 17.6-1 3M12.6 17.6l-1 3M16.6 17.6l-1 3"/>`),storm:v8(`<path d="M7 14h10a3.6 3.6 0 0 0 .5-7.16A5.1 5.1 0 0 0 7.6 6.2 4.1 4.1 0 0 0 7 14Z"/><path d="m12.6 13.6-2.2 3.9h3.1l-2 3.9"/>`),snow:v8(`<path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9"/><path d="m9.5 5 2.5 2 2.5-2M9.5 19l2.5-2 2.5 2"/><path d="m6.3 10.5 2.7 1M14.5 12.5l3-1M6.3 13.5l2.7-1M14.5 11.5l3 1" opacity=".6"/>`),stormCloud:v8(`<path d="M7 15.5h10a3.8 3.8 0 0 0 .6-7.55A5.4 5.4 0 0 0 7.3 7 4.3 4.3 0 0 0 7 15.5Z"/><path d="m12.6 15-2 3.5h3l-2 3.5"/>`)},b8={clear:`clear`,cloudy:`cloudy`,mist:`mist`,rain:`rain`,storm:`storm`,snow:`snow`};function x8(e){return y8[b8[e]??`clear`]}function S8(e){switch(e.id){case`qingtian`:case`glacier`:return v8(`<path d="m2.5 19.5 6.3-11.5 3.4 5.4 2.2-3.4 7.1 9.5Z"/><path d="m7 11.2 1.8 1.4 1.8-2.6"/>`);case`aurora`:return v8(`<path d="M2.5 14.5c3.8-8.5 6.6 3.6 9.5-3.8s4.7 1.8 9.5-5.4"/><path d="M2.5 19c3.8-6.4 6.6 2.8 9.5-2.8s4.7 1.5 9.5-4.2"/>`);case`waterfall`:return v8(`<path d="M8.5 3.5h7M9.5 3.5v5l-2 3.8v5.2a2 2 0 0 0 2 2h5a2 2 0 0 0 2-2v-5.2l-2-3.8v-5"/><path d="M11 8.2v1.6M13 12.6v2.6M13 8.2v1.2"/>`);case`emerald`:return v8(`<path d="M12 3.2 5.6 12h2.9L6 17.5h12L15.5 12h2.9Z"/><path d="M12 17.5v3.2"/>`);case`jingyue`:case`lakecloud`:return v8(`<path d="M3 9.5c2.4-2 4.8-2 7.2 0s4.8 2 7.2 0 2.4-2 3.6-1"/><path d="M3 14.5c2.4-2 4.8-2 7.2 0s4.8 2 7.2 0 2.4-2 3.6-1"/>`);case`airfield`:return y8.plane;case`xinggang`:return v8(`<path d="M4 20.5V10h5v10.5M9 20.5V4.5h6v16M15 20.5V13h5v7.5M2.5 20.5h19"/><path d="M11.3 7.5h1.4M11.3 11h1.4M11.3 14.5h1.4M5.8 13h1.4"/>`);case`lighthouse`:return v8(`<path d="M9 20.5 10 9h4l1 11.5M7.8 20.5h8.4M8.6 9h6.8M12 9V5.2M9.8 5.2h4.4M6.8 3.5 9.6 5M17.2 3.5 14.4 5"/>`);case`desert`:return v8(`<path d="M2.5 19c3.2-5.4 6.3-5.4 9.5 0M9.5 19c3.6-7.4 8.2-7.4 12 0M2.5 19h19"/>`);case`arch`:return v8(`<path d="M3 20V10.5a9 9 0 0 1 18 0V20h-4.6V11a4.4 4.4 0 0 0-8.8 0v9Z"/><path d="M8 20v-4M16 20v-4"/>`);case`canyon`:return v8(`<path d="M2.5 6.5h5.2l1.5 4.5h5.6l1.5-4.5h5.2M5 20l2.5-5.5M19 20l-2.5-5.5M12 20v-4.5"/>`);case`oasis`:return v8(`<path d="M12 20.5c0-5 .6-9 3-12.2"/><path d="M15 8.3c-2.2-2.2-5-2.2-7.2 0M15 8.3c.2-3 2.2-5 5.2-5M15 8.3c2.2-.8 4.2.2 5.2 2.2M15 8.3c-2.2 0-4 1-5 3"/><path d="M7 20.5h10"/>`);case`volcano`:return v8(`<path d="m2.5 20 6.2-12h6.6l6.2 12Z"/><path d="M8.7 8V5.6L12 3.5l3.3 2.1V8"/><path d="M12 10.5v1.2M10.2 13.5 12 16l1.8-2.5"/>`);case`cliffs`:return v8(`<path d="M4 20.5V9l4-2 3 3 3-5 6 3v12.5Z"/><path d="M8 9v11.5M14 9v11.5M2.5 20.5c3.2-1.6 6.4-1.6 9.5 0s6.4 1.6 9.5 0"/>`);case`archipelago`:return v8(`<circle cx="8" cy="8" r="3"/><path d="M2.5 18.5c2.4-1.6 4.8-1.6 7.2 0s4.8 1.6 7.2 0 2.4-1.6 4.1-.6M13.5 15.5c2-3.4 5-4.6 8-4.2"/>`);case`starisland`:return v8(`<path d="m12 3 2.6 5.7 6.2.7-4.6 4.2 1.3 6.1L12 16.6 6.5 19.7 7.8 13.6 3.2 9.4l6.2-.7Z"/>`);default:return y8.smallTarget}}function C8(e){return`<svg viewBox="0 0 220 100" class="plane-svg" aria-hidden="true">
    <defs><linearGradient id="g-${e.id}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${e.primary}"/><stop offset="1" stop-color="${e.primary}" stop-opacity="0.55"/>
    </linearGradient></defs>
    <ellipse cx="110" cy="88" rx="86" ry="7" fill="#000" opacity="0.25"/>
    <path d="M26 56 L84 50 L96 34 L104 34 L102 50 L142 52 L178 44 L188 47 L158 58 L126 62 L112 68 L98 66 L86 60 L40 62 Z" fill="url(#g-${e.id})" stroke="${e.secondary}" stroke-width="2"/>
    <path d="M96 34 L104 34 L102 50 L98 50 Z" fill="${e.accent}"/>
    <path d="M150 52 L178 44 L188 47 L158 58 Z" fill="${e.secondary}"/>
    <path d="M142 52 L126 62 L132 50 Z" fill="${e.accent}"/>
    <circle cx="42" cy="57" r="4.4" fill="${e.accent}" stroke="${e.secondary}" stroke-width="1"/>
    <path d="M56 60 L54 76 M52 76 L60 76" stroke="${e.secondary}" stroke-width="2.5" fill="none"/>
    <circle cx="50" cy="77" r="4" fill="#20252c"/>
    <path d="M122 62 L124 78" stroke="${e.secondary}" stroke-width="2.5"/>
    <circle cx="124" cy="79" r="3.6" fill="#20252c"/>
  </svg>`}var w8=class{root;h;pois;presets;mapImage;menuInfo=null;selectedMapPoi=null;mapState=null;guideState=null;aircraftContext=`menu`;settingsContext=`menu`;settings={quality:2,master:.85,music:.62,sfx:.85,weather:`auto`,timeFlow:!0,hour:8.5};targetId=null;activeAircraft=``;aircraftThumbs={};hudTimer=0;toastTimer;bannerTimer;helpOpen=!1;muted=!1;lastMinimap=0;lastHud=null;lastWeatherIcon=null;menuEl;hudEl;pauseEl;mapEl;aircraftEl;settingsEl;guideEl;tutorialEl;crashEl;helpEl;toastEl;bannerEl;waypointEl;mapCanvas;mapHit=[];minimap;attitude;compassStrip;mapCtx;miniCtx;attCtx;constructor(e,t,n,r,i){this.root=e,this.h=t,this.pois=n,this.presets=r,this.mapImage=i,this.build()}build(){this.root.innerHTML=`
    <div id="ui-grain" aria-hidden="true"></div>

    <!-- ================= MAIN MENU ================= -->
    <section id="menu-screen" class="screen open" data-phase="day" data-weather="clear">
      <div class="menu-scrim" aria-hidden="true"></div>
      <header class="menu-top">
        <div class="menu-brandline">
          <span class="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1"><circle cx="16" cy="16" r="13.5" opacity=".45"/><path d="M16 4.5 18.2 13.8 27.5 16 18.2 18.2 16 27.5 13.8 18.2 4.5 16 13.8 13.8Z" fill="currentColor" stroke="none"/></svg>
          </span>
          <span class="brand-text"><b>SKYBOUND</b><i>天际漫游</i></span>
        </div>
        <div class="menu-top-right">
          <span class="menu-edition">VOL. 01 — OPEN WORLD FLIGHT ATLAS</span>
          <span id="menu-date">开放世界飞行探索</span>
          <button class="icon-btn" id="menu-mute" title="静音" aria-label="静音">${y8.volume}</button>
        </div>
      </header>
      <div class="menu-hero">
        <div class="menu-kicker"><span>OPEN WORLD FLIGHT ATLAS</span><i></i><span>开放世界飞行图志</span></div>
        <h1 class="menu-title"><span class="mt-a">Sky</span><span class="mt-b">bound</span></h1>
        <div class="menu-title-cn"><span>天</span><span>际</span><span>漫</span><span>游</span></div>
        <p class="menu-tagline">驾驶一架单发螺旋桨飞机，穿越雪山、雨林、群岛、都市与沙漠。<br/>没有加载画面，没有边界，只有下一片天际线。</p>
      </div>
      <nav class="menu-actions" aria-label="主菜单">
        <button class="menu-btn primary" id="btn-start"><i class="mb-no">01</i><span class="mb-body"><b>开始飞行</b><small>从风语飞行场起飞</small></span><em class="mb-arrow">${y8.arrowRight}</em></button>
        <button class="menu-btn" id="btn-continue"><i class="mb-no">02</i><span class="mb-body"><b>继续探索</b><small id="continue-sub">读取上次的航迹</small></span><em class="mb-arrow">${y8.arrowRight}</em></button>
        <button class="menu-btn" id="btn-map"><i class="mb-no">03</i><span class="mb-body"><b>世界地图</b><small>18 处景观与奇观</small></span><em class="mb-arrow">${y8.arrowRight}</em></button>
        <button class="menu-btn" id="btn-aircraft"><i class="mb-no">04</i><span class="mb-body"><b>飞机选择</b><small id="aircraft-sub">SKYBOUND S-1 云雀</small></span><em class="mb-arrow">${y8.arrowRight}</em></button>
        <button class="menu-btn" id="btn-settings"><i class="mb-no">05</i><span class="mb-body"><b>游戏设置</b><small>画质 · 天气 · 音频</small></span><em class="mb-arrow">${y8.arrowRight}</em></button>
      </nav>
      <aside class="menu-side">
        <div class="menu-card">
          <div class="mc-head"><span class="mc-label">CURRENT AIRCRAFT</span><span class="mc-label-cn">当前机库</span></div>
          <div class="mc-value" id="menu-aircraft-name">SKYBOUND S-1 云雀</div>
          <div class="mc-row"><span>当地时间 <small>LOCAL</small></span><b id="menu-hour">08:20</b></div>
          <div class="mc-row"><span>天气 <small>WX</small></span><b id="menu-weather">晴朗</b></div>
          <div class="mc-row"><span>已发现 <small>FOUND</small></span><b id="menu-discovered">0 / 18</b></div>
          <div class="mc-progress"><i id="menu-progress"></i></div>
          <div class="mc-foot"><span>图志进度</span><span>FIELD NOTES</span></div>
        </div>
      </aside>
      <footer class="menu-footer">
        <span>WASD / 方向键 · 飞行控制</span>
        <span>C 切换视角 · M 世界地图 · ESC 暂停</span>
        <span class="menu-seed">PROCEDURAL WORLD — 24 × 24 KM</span>
      </footer>
    </section>

    <!-- ================= HUD ================= -->
    <section id="hud" aria-label="飞行仪表" data-phase="day" data-weather="clear">
      <div class="hud-top">
        <div class="hud-region">
          <div class="hr-kicker"><span>SECTOR</span><i></i><span>当前空域</span></div>
          <div class="hr-name" id="hud-region">风吟草原</div>
          <div class="hr-sub"><span id="hud-biome">GRASSLAND</span><i></i><span id="hud-phase">清晨</span></div>
        </div>
        <div class="hud-compass">
          <div class="compass-window">
            <div class="compass-strip" id="compass-strip"></div>
            <div class="compass-needle"></div>
          </div>
          <div class="compass-readout"><b id="hud-heading">000°</b><span id="hud-heading-label">北</span></div>
        </div>
        <div class="hud-env">
          <div class="he-main">
            <span class="he-icon" id="hud-weather-icon">${y8.clear}</span>
            <div class="he-time"><b id="hud-time">08:20</b><span id="hud-weather">晴朗</span></div>
            <i id="hud-fps">60 FPS</i>
          </div>
          <div class="he-tools">
            <button class="hud-tool" id="btn-hud-guide" title="探索图鉴 (G)">${y8.book}<span>图鉴</span></button>
            <button class="hud-tool" id="btn-hud-help" title="操作说明 (H)">${y8.keyboard}<span>操作</span></button>
            <button class="hud-tool" id="btn-hud-camera" title="切换视角 (C)">${y8.eye}<span>视角</span></button>
            <button class="hud-tool" id="btn-hud-pause" title="暂停 (ESC)">${y8.pause}<span>暂停</span></button>
          </div>
        </div>
      </div>

      <div class="hud-target" id="hud-target">
        <span class="ht-icon">${y8.smallTarget}</span>
        <span class="ht-label">NAV</span>
        <b id="hud-target-name">未设置</b>
        <span class="ht-dist" id="hud-target-dist">按 M 打开地图选择</span>
        <span class="ht-arrow" id="hud-target-arrow"></span>
      </div>

      <div class="hud-bottom-left">
        <div class="flight-main">
          <div class="att-wrap">
            <canvas id="attitude-canvas" width="176" height="176"></canvas>
            <span class="att-tick t"></span><span class="att-tick b"></span>
          </div>
          <div class="flight-numbers">
            <div class="fn-block">
              <div class="fn-label"><span>空速</span><small>IAS</small></div>
              <div class="fn-value"><b id="hud-speed">0</b><span>km/h</span></div>
            </div>
            <div class="fn-block">
              <div class="fn-label"><span>海拔</span><small>MSL</small></div>
              <div class="fn-value"><b id="hud-alt">258</b><span>m</span></div>
            </div>
          </div>
        </div>
        <div class="flight-sub">
          <div class="fs-item"><span>离地 <small>AGL</small></span><b id="hud-agl">0 m</b></div>
          <div class="fs-item"><span>升降 <small>V/S</small></span><b id="hud-vs">+0.0</b></div>
          <div class="fs-item"><span>过载 <small>G</small></span><b id="hud-g">1.0 G</b></div>
          <div class="fs-item"><span>姿态 <small>ATT</small></span><b id="hud-attitude">平飞</b></div>
        </div>
        <div class="power-row">
          <span class="pr-label">动力 <small>THR</small></span>
          <div class="pr-bar"><i id="hud-throttle"></i></div>
          <b id="hud-throttle-val">0%</b>
        </div>
        <div class="power-row boost">
          <span class="pr-label">加力 <small>BST</small></span>
          <div class="pr-bar"><i id="hud-boost"></i></div>
          <b id="hud-boost-val">100%</b>
        </div>
        <div class="hud-flags">
          <span class="flag" id="flag-ground">地面滑跑</span>
          <span class="flag warn" id="flag-stall">失速</span>
          <span class="flag warn" id="flag-brake">减速板</span>
          <span class="flag warn" id="flag-boundary">接近世界边界</span>
          <span class="flag boost" id="flag-boost">加力燃烧</span>
        </div>
      </div>

      <div class="hud-bottom-right">
        <div class="minimap">
          <div class="mini-frame">
            <canvas id="minimap-canvas" width="360" height="360"></canvas>
            <div class="mini-ring"></div>
            <div class="mini-label n">N</div><div class="mini-label e">E</div><div class="mini-label s">S</div><div class="mini-label w">W</div>
          </div>
          <div class="mini-foot"><span class="mf-k">AREA</span><span id="mini-region">风吟草原</span><b id="mini-target">无目标</b></div>
        </div>
        <div class="nav-card">
          <div class="nc-head"><span>NAV LOG</span><i></i><span>航行记录</span></div>
          <div class="nc-row"><span>坐标 <small>POS</small></span><b id="hud-coords">X -2650 · Z 2760</b></div>
          <div class="nc-row"><span>航向 <small>HDG</small></span><b id="hud-dir">000° 北</b></div>
          <div class="nc-row"><span>视角 <small>CAM</small></span><b id="hud-camera">追尾视角</b></div>
          <div class="nc-row"><span>发现 <small>LOG</small></span><b id="hud-discovered">0 / 18</b></div>
        </div>
      </div>

      <div id="waypoint-marker" class="waypoint-marker"><span class="wm-diamond">${y8.smallTarget}</span><div class="wm-text"><b>目标</b><small>0 m</small></div></div>

      <div class="help-panel" id="help-panel">
        <div class="hp-head"><div><span class="hp-kicker">CONTROLS</span><b>飞行操作</b></div><button id="btn-help-close" aria-label="关闭">${y8.close}</button></div>
        <div class="hp-grid">
          <div><kbd>W</kbd><span>增加动力</span></div>
          <div><kbd>S</kbd><span>减少动力</span></div>
          <div><kbd>A</kbd><kbd>D</kbd><span>滚转 / 地面转向</span></div>
          <div><kbd>↑</kbd><kbd>↓</kbd><span>抬头 / 低头</span></div>
          <div><kbd>←</kbd><kbd>→</kbd><span>辅助偏航</span></div>
          <div><kbd>Shift</kbd><span>加力冲刺</span></div>
          <div><kbd>Space</kbd><span>减速 / 刹车</span></div>
          <div><kbd>C</kbd><span>切换视角</span></div>
          <div><kbd>V</kbd><span>驾驶舱视角</span></div>
          <div><kbd>M</kbd><span>世界地图</span></div>
          <div><kbd>G</kbd><span>探索图鉴</span></div>
          <div><kbd>Esc</kbd><span>暂停菜单</span></div>
        </div>
        <div class="hp-tip">起飞：按住 W 加大动力，速度超过约 120 km/h 后按住 ↑ 抬头。</div>
      </div>

      <div class="hud-toast" id="hud-toast"></div>
      <div class="discover-banner" id="discover-banner">
        <div class="db-icon" id="db-icon">${y8.smallTarget}</div>
        <div class="db-body">
          <div class="db-kicker">NEW DISCOVERY <i></i> 新发现</div>
          <div class="db-name" id="db-name">擎天峰</div>
          <div class="db-desc" id="db-desc"></div>
        </div>
        <div class="db-stamp">已记入图鉴</div>
      </div>
    </section>

    <!-- ================= PAUSE ================= -->
    <section id="pause-screen" class="screen overlay">
      <div class="modal pause-modal">
        <div class="modal-head">
          <div>
            <div class="modal-kicker">FLIGHT LOG · 飞行日志</div>
            <h2>暂停 <em>PAUSED</em></h2>
          </div>
          <div class="modal-ornament" aria-hidden="true">
            <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width=".8">
              <circle cx="32" cy="32" r="25" opacity=".55"/><circle cx="32" cy="32" r="19" opacity=".3"/>
              <path d="M32 3v9M32 52v9M3 32h9M52 32h9"/><path d="M32 19 36.5 32 32 45 27.5 32Z" fill="currentColor" stroke="none"/>
            </svg>
          </div>
        </div>
        <div class="pause-stats">
          <div><span>已发现 <small>FOUND</small></span><b id="pause-discovered">0 / 18</b></div>
          <div><span>飞行时间 <small>TIME</small></span><b id="pause-time">00:00</b></div>
          <div><span>当前高度 <small>ALT</small></span><b id="pause-alt">258 m</b></div>
        </div>
        <div class="modal-actions">
          <button class="solid-btn" id="btn-resume"><span>继续飞行</span><small>RESUME FLIGHT</small></button>
          <button class="ghost-btn" id="btn-pause-map"><span>世界地图</span><small>ATLAS</small></button>
          <button class="ghost-btn" id="btn-pause-aircraft"><span>飞机选择</span><small>HANGAR</small></button>
          <button class="ghost-btn" id="btn-pause-settings"><span>游戏设置</span><small>SETTINGS</small></button>
          <button class="ghost-btn" id="btn-pause-guide"><span>探索图鉴</span><small>FIELD GUIDE</small></button>
          <button class="ghost-btn wide" id="btn-pause-restart"><span>重新开始</span><small>RESTART</small></button>
          <button class="ghost-btn wide" id="btn-save-menu"><span>保存并返回主菜单</span><small>SAVE &amp; MENU</small></button>
        </div>
        <div class="pause-hint"><kbd>ESC</kbd><span>继续飞行 · 进度会自动保存</span></div>
      </div>
    </section>

    <!-- ================= MAP ================= -->
    <section id="map-screen" class="screen overlay">
      <div class="map-modal">
        <div class="map-head">
          <div class="map-title">
            <div class="modal-kicker">WORLD ATLAS · 世界图志</div>
            <h2>世界地图</h2>
          </div>
          <div class="map-progress">
            <div class="mp-top"><span>探索进度 <small>DISCOVERED</small></span><b id="map-progress-text">0 / 18</b></div>
            <div class="mp-bar"><i id="map-progress-bar"></i></div>
          </div>
          <button class="close-btn" id="btn-map-close" aria-label="关闭">${y8.close}</button>
        </div>
        <div class="map-body">
          <div class="map-canvas-wrap">
            <canvas id="world-map-canvas" width="1024" height="1024"></canvas>
            <div class="map-rose" aria-hidden="true">
              <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width=".8">
                <circle cx="40" cy="40" r="30" opacity=".35"/>
                <circle cx="40" cy="40" r="22" stroke-dasharray="1 3" opacity=".45"/>
                <path d="M40 6 43.5 36.5 74 40 43.5 43.5 40 74 36.5 43.5 6 40 36.5 36.5Z"/>
                <path d="M40 16 41.8 38.2 64 40 41.8 41.8 40 64 38.2 41.8 16 40 38.2 38.2Z" fill="currentColor" stroke="none" opacity=".85"/>
                <text x="40" y="12" text-anchor="middle" font-size="7" fill="currentColor" stroke="none" font-family="Georgia,serif">N</text>
              </svg>
            </div>
            <div class="map-scale">SCALE 1 : 240 000 &nbsp;·&nbsp; 24 KM × 24 KM &nbsp;·&nbsp; 1 PX ≈ 23.4 M</div>
          </div>
          <aside class="map-side">
            <div class="map-side-title"><span>景观目录 <small>INDEX</small></span><em>18</em></div>
            <div class="poi-list" id="poi-list"></div>
            <div class="map-detail" id="map-detail">
              <div class="md-empty">点击地图上的标记或列表，查看景观详情并设为导航目标。</div>
            </div>
            <div class="map-legend">
              <span><i class="lg-dot found"></i>已发现</span>
              <span><i class="lg-dot unknown"></i>未探索</span>
              <span><i class="lg-dot target"></i>导航目标</span>
            </div>
          </aside>
        </div>
      </div>
    </section>

    <!-- ================= AIRCRAFT SELECT ================= -->
    <section id="aircraft-screen" class="screen overlay">
      <div class="aircraft-modal">
        <div class="modal-head">
          <div><div class="modal-kicker">HANGAR · 机库 / 技术规格</div><h2>选择你的座驾</h2></div>
          <button class="close-btn" id="btn-aircraft-close" aria-label="关闭">${y8.close}</button>
        </div>
        <div class="aircraft-grid" id="aircraft-grid"></div>
        <div class="aircraft-note"><span class="an-k">NOTE</span><span>三种机体拥有不同的极速、爬升与滚转特性。选择会立即应用到当前座驾。</span></div>
      </div>
    </section>

    <!-- ================= SETTINGS ================= -->
    <section id="settings-screen" class="screen overlay">
      <div class="settings-modal">
        <div class="modal-head">
          <div><div class="modal-kicker">AVIONICS · 航电面板</div><h2>游戏设置</h2></div>
          <button class="close-btn" id="btn-settings-close" aria-label="关闭">${y8.close}</button>
        </div>
        <div class="settings-grid">
          <div class="set-group">
            <div class="set-label"><i>01</i><span>画面质量 <small>RENDER QUALITY</small></span></div>
            <div class="seg" id="seg-quality">
              <button data-q="0">低 <small>LOW</small></button><button data-q="1">中 <small>MED</small></button><button data-q="2">高 <small>HIGH</small></button>
            </div>
            <div class="set-hint">低：更远的雾与更少植被 · 高：2048 阴影与完整植被</div>
          </div>
          <div class="set-group">
            <div class="set-label"><i>02</i><span>天气 <small>WEATHER</small></span></div>
            <div class="seg wrap" id="seg-weather">
              <button data-w="auto">自动</button><button data-w="clear">晴朗</button><button data-w="cloudy">多云</button>
              <button data-w="mist">薄雾</button><button data-w="rain">细雨</button><button data-w="storm">雷雨</button><button data-w="snow">飘雪</button>
            </div>
            <div class="set-hint">实时影响云量、能见度、风与光照</div>
          </div>
          <div class="set-group wide">
            <div class="set-label"><i>03</i><span>时间 <small id="time-value">08:20</small></span></div>
            <div class="time-row"><span>00</span><input type="range" id="time-range" min="0" max="24" step="0.05" value="8.5" /><span>24</span></div>
            <label class="switch-row"><input type="checkbox" id="time-flow" checked /><span class="sw-box"></span><span class="sw-text">昼夜自动流逝 <small>1 秒 ≈ 1 分钟</small></span></label>
          </div>
          <div class="set-group">
            <div class="set-label"><i>04</i><span>音频 <small>AUDIO</small></span></div>
            <div class="vol-row"><span>主音量</span><input type="range" id="vol-master" min="0" max="1" step="0.01" /><b id="vol-master-v">85%</b></div>
            <div class="vol-row"><span>音乐</span><input type="range" id="vol-music" min="0" max="1" step="0.01" /><b id="vol-music-v">62%</b></div>
            <div class="vol-row"><span>音效 / 环境</span><input type="range" id="vol-sfx" min="0" max="1" step="0.01" /><b id="vol-sfx-v">85%</b></div>
            <label class="switch-row"><input type="checkbox" id="mute-check" /><span class="sw-box"></span><span class="sw-text">全部静音</span></label>
          </div>
          <div class="set-group">
            <div class="set-label"><i>05</i><span>存档与教程 <small>DATA</small></span></div>
            <div class="settings-buttons">
              <button class="ghost-btn" id="btn-reset-tutorial"><span>重新显示操作教程</span><small>TUTORIAL</small></button>
              <button class="ghost-btn danger" id="btn-clear-save"><span>清除探索存档</span><small>RESET SAVE</small></button>
            </div>
            <div class="set-hint">存档保存在浏览器 localStorage 中，不会上传到任何服务器。</div>
          </div>
        </div>
        <div class="settings-foot">
          <span class="sf-note">SKYBOUND · 天际漫游 — 本地设置自动保存</span>
          <button class="solid-btn" id="btn-settings-done">完成 <small>DONE</small></button>
        </div>
      </div>
    </section>

    <!-- ================= FIELD GUIDE ================= -->
    <section id="guide-screen" class="screen overlay">
      <div class="guide-modal">
        <div class="modal-head">
          <div><div class="modal-kicker">FIELD GUIDE · 探索图鉴</div><h2>天际图鉴</h2></div>
          <div class="guide-progress">
            <div class="gp-top"><span>已收录 <small>COLLECTED</small></span><b id="guide-count">0 / 18</b></div>
            <div class="gp-bar"><i id="guide-bar"></i></div>
          </div>
          <button class="close-btn" id="btn-guide-close" aria-label="关闭">${y8.close}</button>
        </div>
        <div class="guide-grid" id="guide-grid"></div>
      </div>
    </section>

    <!-- ================= TUTORIAL ================= -->
    <section id="tutorial-screen" class="screen overlay">
      <div class="tutorial-modal">
        <div class="tut-head">
          <div class="tut-head-main">
            <div class="modal-kicker">BOARDING BRIEF · 登机简报</div>
            <h2>欢迎登机，<em>飞行员</em></h2>
            <p class="tutorial-lead">你正停在风语飞行场的跑道上，机头朝北，远处就是霜脊雪山。跟着下面的步骤，完成你的第一次起飞。</p>
          </div>
          <div class="tut-rwy" aria-hidden="true">
            <span>RUNWAY</span><b>36</b><small>风语飞行场 · 风吟草原</small>
          </div>
        </div>
        <div class="tutorial-grid">
          <div class="tut-card"><span class="tut-no">01</span><b>加大动力</b><p>按住 <kbd>W</kbd> 把动力推到 100%，飞机开始沿跑道加速。</p></div>
          <div class="tut-card"><span class="tut-no">02</span><b>抬头离地</b><p>速度超过 <b>120 km/h</b> 后按住 <kbd>↑</kbd>，机头抬起即可离地。</p></div>
          <div class="tut-card"><span class="tut-no">03</span><b>转弯与滚转</b><p><kbd>A</kbd>/<kbd>D</kbd> 控制滚转，压坡度后飞机会自然转弯；<kbd>←</kbd>/<kbd>→</kbd> 微调航向。</p></div>
          <div class="tut-card"><span class="tut-no">04</span><b>探索世界</b><p>接近地图上的 18 处景观会自动发现并记录。按 <kbd>M</kbd> 选择导航目标。</p></div>
        </div>
        <div class="tutorial-keys">
          <span><kbd>W</kbd>/<kbd>S</kbd> 动力</span><span><kbd>↑</kbd>/<kbd>↓</kbd> 俯仰</span><span><kbd>A</kbd>/<kbd>D</kbd> 滚转</span>
          <span><kbd>Shift</kbd> 加力</span><span><kbd>Space</kbd> 减速</span><span><kbd>C</kbd> 视角</span><span><kbd>V</kbd> 驾驶舱</span>
          <span><kbd>M</kbd> 地图</span><span><kbd>G</kbd> 图鉴</span><span><kbd>Esc</kbd> 暂停</span>
        </div>
        <div class="tutorial-foot">
          <label class="switch-row"><input type="checkbox" id="tutorial-dont" /><span class="sw-box"></span><span class="sw-text">下次不再显示</span></label>
          <button class="solid-btn" id="btn-tutorial-start"><span>开始飞行</span><small>READY FOR DEPARTURE</small></button>
        </div>
      </div>
    </section>

    <!-- ================= CRASH ================= -->
    <section id="crash-screen" class="screen overlay crash">
      <div class="crash-card">
        <div class="crash-kicker">FLIGHT TERMINATED</div>
        <h2 id="crash-title">飞机失事</h2>
        <p id="crash-desc">正在返回风语飞行场…</p>
        <div class="crash-line"><i></i></div>
      </div>
    </section>
    `;let e=e=>this.root.querySelector(`#${e}`);this.menuEl=e(`menu-screen`),this.hudEl=e(`hud`),this.pauseEl=e(`pause-screen`),this.mapEl=e(`map-screen`),this.aircraftEl=e(`aircraft-screen`),this.settingsEl=e(`settings-screen`),this.guideEl=e(`guide-screen`),this.tutorialEl=e(`tutorial-screen`),this.crashEl=e(`crash-screen`),this.helpEl=e(`help-panel`),this.toastEl=e(`hud-toast`),this.bannerEl=e(`discover-banner`),this.waypointEl=e(`waypoint-marker`),this.mapCanvas=e(`world-map-canvas`),this.minimap=e(`minimap-canvas`),this.attitude=e(`attitude-canvas`),this.compassStrip=e(`compass-strip`),this.mapCtx=this.mapCanvas.getContext(`2d`),this.miniCtx=this.minimap.getContext(`2d`),this.attCtx=this.attitude.getContext(`2d`),this.buildCompass(),this.bindEvents()}buildCompass(){let e=``;for(let t=-360;t<=720;t+=15){let n=(t+360)*2,r=(t%360+360)%360,i=r%45==0,a=``;i&&(a={0:`N`,90:`E`,180:`S`,270:`W`}[r]??String(r).padStart(3,`0`)),e+=`<span class="tick ${i?`major`:``}" style="left:${n}px">${a?`<i>${a}</i>`:``}</span>`}this.compassStrip.innerHTML=e}bindEvents(){let e=(e,t)=>{let n=this.root.querySelector(`#${e}`);n&&n.addEventListener(`click`,e=>{e.stopPropagation(),t()})};e(`btn-start`,()=>this.h.onStart()),e(`btn-continue`,()=>{this.menuInfo?.saveExists&&this.h.onContinue()}),e(`btn-map`,()=>this.h.onOpenMap(`menu`)),e(`btn-aircraft`,()=>this.h.onOpenAircraft(`menu`)),e(`btn-settings`,()=>this.h.onOpenSettings(`menu`)),e(`menu-mute`,()=>{this.muted=!this.muted,this.h.onMute(this.muted),this.syncMute()}),e(`btn-hud-pause`,()=>this.h.onPause()),e(`btn-hud-camera`,()=>this.h.onCameraToggle()),e(`btn-hud-guide`,()=>this.h.onOpenGuide()),e(`btn-hud-help`,()=>this.toggleHelp()),e(`btn-help-close`,()=>this.toggleHelp(!1)),e(`btn-resume`,()=>this.h.onResume()),e(`btn-pause-map`,()=>this.h.onOpenMap(`game`)),e(`btn-pause-aircraft`,()=>this.h.onOpenAircraft(`game`)),e(`btn-pause-settings`,()=>this.h.onOpenSettings(`game`)),e(`btn-pause-guide`,()=>this.h.onOpenGuide()),e(`btn-pause-restart`,()=>this.h.onRestart()),e(`btn-save-menu`,()=>this.h.onSaveAndMenu()),e(`btn-map-close`,()=>{this.mapState&&this.h.onCloseMap(this.mapState.context)}),e(`btn-aircraft-close`,()=>this.h.onCloseAircraft(this.aircraftContext)),e(`btn-settings-close`,()=>this.h.onCloseSettings(this.settingsContext)),e(`btn-settings-done`,()=>this.h.onCloseSettings(this.settingsContext)),e(`btn-guide-close`,()=>this.h.onCloseGuide()),e(`btn-tutorial-start`,()=>{let e=this.root.querySelector(`#tutorial-dont`)?.checked??!1;this.h.onTutorialDone(e)}),this.root.querySelectorAll(`#seg-quality button`).forEach(e=>{e.addEventListener(`click`,()=>{let t=Number(e.dataset.q);this.settings.quality=t,this.syncSegments(),this.h.onQuality(t)})}),this.root.querySelectorAll(`#seg-weather button`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.w;this.settings.weather=t,this.syncSegments(),this.h.onWeather(t)})});let t=this.root.querySelector(`#time-range`);t.addEventListener(`input`,()=>{let e=Number(t.value);this.settings.hour=e;let n=this.root.querySelector(`#time-value`);n&&(n.textContent=p8(e)),this.h.onTime(e)}),this.root.querySelector(`#time-flow`).addEventListener(`change`,e=>{this.settings.timeFlow=e.target.checked,this.h.onTimeFlow(this.settings.timeFlow)});let n=(e,t,n)=>{let r=this.root.querySelector(`#${e}`);r.addEventListener(`input`,()=>{this.settings[t]=Number(r.value);let n=this.root.querySelector(`#${e}-v`);n&&(n.textContent=`${Math.round(Number(r.value)*100)}%`),this.h.onVolumes(this.settings.master,this.settings.music,this.settings.sfx)})};n(`vol-master`,`master`,`主音量`),n(`vol-music`,`music`,`音乐`),n(`vol-sfx`,`sfx`,`音效`),this.root.querySelector(`#mute-check`).addEventListener(`change`,e=>{this.muted=e.target.checked,this.h.onMute(this.muted),this.syncMute()}),e(`btn-reset-tutorial`,()=>{this.h.onResetTutorial()}),e(`btn-clear-save`,()=>{window.confirm(`确定要清除探索存档吗？已发现的景观、导航目标与飞行进度会被清除（画质、音量等设置保留）。`)&&this.h.onResetSave()}),this.mapCanvas.addEventListener(`click`,e=>{let t=this.mapCanvas.getBoundingClientRect(),n=(e.clientX-t.left)/t.width*this.mapCanvas.width,r=(e.clientY-t.top)/t.height*this.mapCanvas.height,i=null;for(let e of this.mapHit){let t=Math.hypot(e.sx-n,e.sy-r);t<34&&(!i||t<i.d)&&(i={id:e.id,d:t})}i&&(this.selectedMapPoi=i.id,this.renderMap())})}toggleHelp(e){this.helpOpen=e??!this.helpOpen,this.helpEl.classList.toggle(`open`,this.helpOpen)}syncMute(){let e=this.root.querySelector(`#menu-mute`);e&&(e.innerHTML=this.muted?y8.mute:y8.volume,e.classList.toggle(`muted`,this.muted),e.setAttribute(`title`,this.muted?`取消静音`:`静音`));let t=this.root.querySelector(`#mute-check`);t&&(t.checked=this.muted)}syncSegments(){this.root.querySelectorAll(`#seg-quality button`).forEach(e=>{e.classList.toggle(`active`,Number(e.dataset.q)===this.settings.quality)}),this.root.querySelectorAll(`#seg-weather button`).forEach(e=>{e.classList.toggle(`active`,e.dataset.w===this.settings.weather)})}showMenu(e){this.menuInfo=e,this.menuEl.classList.add(`open`),this.hudEl.classList.remove(`open`),this.pauseEl.classList.remove(`open`),this.crashEl.classList.remove(`open`),this.aircraftEl.classList.remove(`open`),this.settingsEl.classList.remove(`open`),this.mapEl.classList.remove(`open`),this.guideEl.classList.remove(`open`),this.tutorialEl.classList.remove(`open`),this.setMenuInfo(e)}hideMenu(){this.menuEl.classList.remove(`open`)}setMenuInfo(e){this.menuInfo=e;let t=e=>this.root.querySelector(`#${e}`),n=this.root.querySelector(`#btn-continue`);n&&n.classList.toggle(`disabled`,!e.saveExists);let r=t(`continue-sub`);r&&(r.textContent=e.saveExists?`读取上次的航迹与探索记录`:`暂无存档 · 从跑道开始新旅程`);let i=t(`menu-aircraft-name`);i&&(i.textContent=e.aircraftName);let a=t(`aircraft-sub`);a&&(a.textContent=e.aircraftName);let o=t(`menu-hour`);o&&(o.textContent=e.hour);let s=t(`menu-weather`);s&&(s.textContent=e.weather);let c=t(`menu-discovered`);c&&(c.textContent=`${e.discovered} / ${e.total}`);let l=t(`menu-progress`);l&&(l.style.width=`${e.discovered/Math.max(1,e.total)*100}%`),e.phaseKey&&(this.menuEl.dataset.phase=e.phaseKey),e.weatherType&&(this.menuEl.dataset.weather=e.weatherType);let u=t(`menu-date`);u&&(u.textContent=`${e.hour} · ${e.weather}`)}showHUD(){this.menuEl.classList.remove(`open`),this.hudEl.classList.add(`open`)}hideHUD(){this.hudEl.classList.remove(`open`)}openPause(e){this.pauseEl.classList.add(`open`);let t=this.root.querySelector(`#pause-discovered`);t&&(t.textContent=`${e.discovered} / ${e.total}`);let n=this.root.querySelector(`#pause-time`);n&&(n.textContent=e.time);let r=this.root.querySelector(`#pause-alt`);r&&(r.textContent=`${Math.round(e.alt)} m`),this.toggleHelp(!1)}closePause(){this.pauseEl.classList.remove(`open`)}setCrash(e,t=`飞机失事`,n=`正在返回风语飞行场…`){if(this.crashEl.classList.toggle(`open`,e),e){let e=this.root.querySelector(`#crash-title`);e&&(e.textContent=t);let r=this.root.querySelector(`#crash-desc`);r&&(r.textContent=n)}}showTutorial(){let e=this.root.querySelector(`#tutorial-dont`);e&&(e.checked=!1),this.tutorialEl.classList.add(`open`)}hideTutorial(){this.tutorialEl.classList.remove(`open`)}updateHUD(e){this.lastHud=e;let t=e=>this.root.querySelector(`#${e}`),n=(e,n)=>{let r=t(e);r&&r.textContent!==n&&(r.textContent=n)};if(n(`hud-region`,e.region),n(`hud-biome`,e.biome.toUpperCase()),n(`hud-phase`,e.phase),n(`hud-time`,e.time),n(`hud-weather`,e.weatherName),this.hudEl.dataset.phase!==e.phaseKey&&(this.hudEl.dataset.phase=e.phaseKey),this.hudEl.dataset.weather!==e.weatherType&&(this.hudEl.dataset.weather=e.weatherType),this.lastWeatherIcon!==e.weatherType){this.lastWeatherIcon=e.weatherType;let n=t(`hud-weather-icon`);n&&(n.innerHTML=x8(e.weatherType))}n(`hud-speed`,String(Math.round(e.speed))),n(`hud-alt`,String(Math.round(e.altitudeMSL))),n(`hud-agl`,`${Math.round(Math.max(0,e.altitudeAGL))} m`),n(`hud-vs`,`${e.vspeed>=0?`+`:``}${e.vspeed.toFixed(1)} m/s`),n(`hud-g`,`${e.gForce.toFixed(1)} G`),n(`hud-attitude`,e.onGround?`地面`:e.pitch>.12?`爬升`:e.pitch<-.12?`俯冲`:Math.abs(e.roll)>.35?`盘旋`:`平飞`),n(`hud-heading`,`${String(Math.round(e.heading)%360).padStart(3,`0`)}°`),n(`hud-heading-label`,e.headingLabel),n(`hud-coords`,`X ${Math.round(e.x)} · Z ${Math.round(e.z)}`),n(`hud-dir`,`${String(Math.round(e.heading)%360).padStart(3,`0`)}° ${e.headingLabel}`),n(`hud-camera`,e.cameraLabel),n(`hud-discovered`,`${e.discovered} / ${e.total}`),n(`hud-fps`,`${Math.round(e.fps)} FPS`),n(`hud-throttle-val`,`${Math.round(e.throttle*100)}%`),n(`hud-boost-val`,`${Math.round(e.boost*100)}%`),n(`mini-region`,e.region);let r=e.targetName??`无目标`;n(`mini-target`,e.targetName?`${e.targetName} ${h8(e.targetDistance)}`:`按 M 选择目标`),n(`hud-target-name`,r),n(`hud-target-dist`,e.targetName?`${h8(e.targetDistance)} · ${g8(e.targetBearing)}`:`按 M 打开地图选择`);let i=t(`hud-target-arrow`);i&&(e.targetName?(i.dataset.ready||(i.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5" opacity=".3"/><path d="M12 5.6 16.6 17 12 14.4 7.4 17Z" fill="currentColor" stroke="none"/></svg>`,i.dataset.ready=`1`),i.style.transform=`rotate(${Math.round(e.targetBearing)}deg)`,i.classList.add(`on`)):i.classList.remove(`on`));let a=t(`hud-throttle`);a&&(a.style.width=`${e.throttle*100}%`);let o=t(`hud-boost`);o&&(o.style.width=`${e.boost*100}%`);let s=(e,n)=>{let r=t(e);r&&r.classList.toggle(`on`,n)};s(`flag-ground`,e.onGround),s(`flag-stall`,e.stall),s(`flag-brake`,e.braking),s(`flag-boundary`,e.boundaryWarning),s(`flag-boost`,e.boostActive),this.compassStrip.style.transform=`translateX(${-(e.heading+360)*2}px)`,this.drawAttitude(e.pitch,e.roll,e.onGround),this.drawMinimap(e)}drawAttitude(e,t,n){let r=this.attCtx,i=this.attitude.width,a=this.attitude.height,o=i/2,s=a/2,c=i/2-4,l=e=>`rgba(238,233,221,${e})`;r.clearRect(0,0,i,a),r.save(),r.beginPath(),r.arc(o,s,c,0,Math.PI*2),r.clip(),r.fillStyle=`#0a1118`,r.fillRect(0,0,i,a),r.save(),r.translate(o,s),r.rotate(-t),r.translate(0,e*92);let u=r.createLinearGradient(0,-a*1.1,0,0);u.addColorStop(0,`#1f3042`),u.addColorStop(.55,`#41596d`),u.addColorStop(1,`#8ba3b4`),r.fillStyle=u,r.fillRect(-i*1.7,-a*1.7,i*3.4,a*1.7);let d=r.createLinearGradient(0,0,0,a*1.1);d.addColorStop(0,`#7a6148`),d.addColorStop(.35,`#584534`),d.addColorStop(1,`#241c16`),r.fillStyle=d,r.fillRect(-i*1.7,0,i*3.4,a*1.7),r.strokeStyle=l(.9),r.lineWidth=1.7,r.beginPath(),r.moveTo(-i*1.6,0),r.lineTo(i*1.6,0),r.stroke(),r.font=`13px Bahnschrift, "DIN Alternate", Consolas, monospace`,r.lineWidth=1.4;for(let e=-60;e<=60;e+=10){if(e===0)continue;let t=-e*(Math.PI/180)*92;if(Math.abs(t)>c*1.35)continue;let n=e%20==0?17:9;r.strokeStyle=l(e%20==0?.72:.45),r.beginPath(),r.moveTo(-14-n,t),r.lineTo(-14,t),r.moveTo(14,t),r.lineTo(14+n,t),r.stroke(),e<0&&(r.beginPath(),r.moveTo(-14-n,t),r.lineTo(-14-n,t+5),r.moveTo(14+n,t),r.lineTo(14+n,t+5),r.stroke()),e%20==0&&(r.fillStyle=l(.82),r.textAlign=`right`,r.fillText(String(Math.abs(e)),-14-n-5,t+4.5),r.textAlign=`left`,r.fillText(String(Math.abs(e)),14+n+5,t+4.5))}r.restore(),r.save(),r.translate(o,s),r.strokeStyle=`rgba(201,164,106,0.55)`,r.lineWidth=1.5;for(let e of[-60,-45,-30,-20,-10,0,10,20,30,45,60]){let t=(e-90)*(Math.PI/180),n=e===0?11:e%30==0?8:5;r.beginPath(),r.moveTo(Math.cos(t)*(c-2),Math.sin(t)*(c-2)),r.lineTo(Math.cos(t)*(c-2-n),Math.sin(t)*(c-2-n)),r.stroke()}r.fillStyle=`#c9a46a`,r.beginPath(),r.moveTo(0,-c+3),r.lineTo(-5.5,-c+13),r.lineTo(5.5,-c+13),r.closePath(),r.fill(),r.restore(),r.save(),r.strokeStyle=l(.95),r.lineWidth=2.6,r.lineJoin=`round`,r.lineCap=`round`,r.beginPath(),r.moveTo(o-40,s),r.lineTo(o-14,s),r.lineTo(o-7,s+7),r.moveTo(o+40,s),r.lineTo(o+14,s),r.lineTo(o+7,s+7),r.stroke(),r.fillStyle=`#c9a46a`,r.beginPath(),r.arc(o,s,2.8,0,Math.PI*2),r.fill(),r.restore();let f=r.createRadialGradient(o,s,c*.55,o,s,c);f.addColorStop(0,`rgba(4,8,12,0)`),f.addColorStop(1,`rgba(4,8,12,0.5)`),r.fillStyle=f,r.fillRect(0,0,i,a),r.restore(),r.strokeStyle=`rgba(201,164,106,0.55)`,r.lineWidth=2,r.beginPath(),r.arc(o,s,c,0,Math.PI*2),r.stroke(),r.strokeStyle=l(.12),r.lineWidth=1,r.beginPath(),r.arc(o,s,c-5,0,Math.PI*2),r.stroke(),n&&(r.fillStyle=`#1b1409`,r.strokeStyle=`rgba(201,164,106,0.85)`,r.lineWidth=1,r.beginPath(),r.rect(o-23,s+30,46,20),r.fill(),r.stroke(),r.fillStyle=`#ecd3a3`,r.font=`600 12px Bahnschrift, Consolas, monospace`,r.textAlign=`center`,r.fillText(`GND`,o,s+44))}drawMinimap(e){let t=this.miniCtx,n=this.minimap.width,r=this.minimap.height,i=n/2,a=r/2,o=n/2-3,s=e=>`rgba(238,233,221,${e})`;t.clearRect(0,0,n,r),t.save(),t.beginPath(),t.arc(i,a,o,0,Math.PI*2),t.clip(),t.fillStyle=`#07101a`,t.fillRect(0,0,n,r);let c=3200,l=c*2/ay*this.mapImage.width,u=(e.x+iy)/ay*this.mapImage.width-l/2,d=(e.z+iy)/ay*this.mapImage.height-l/2;t.imageSmoothingEnabled=!0,t.globalAlpha=.92,t.drawImage(this.mapImage,u,d,l,l,0,0,n,r),t.globalAlpha=1,t.fillStyle=`rgba(6,12,20,0.22)`,t.fillRect(0,0,n,r);let f=t.createRadialGradient(i,a,o*.35,i,a,o);f.addColorStop(0,`rgba(4,9,15,0)`),f.addColorStop(1,`rgba(4,9,15,0.72)`),t.fillStyle=f,t.fillRect(0,0,n,r),t.save(),t.strokeStyle=s(.13),t.lineWidth=1;for(let e of[.33,.66])t.beginPath(),t.arc(i,a,o*e,0,Math.PI*2),t.stroke();t.strokeStyle=s(.16);for(let e=0;e<72;e++){let n=e/72*Math.PI*2,r=e%6==0?9:4;t.beginPath(),t.moveTo(i+Math.cos(n)*o,a+Math.sin(n)*o),t.lineTo(i+Math.cos(n)*(o-r),a+Math.sin(n)*(o-r)),t.stroke()}t.restore();let p=(t,n)=>({x:i+(t-e.x)/c*o,y:a+(n-e.z)/c*o}),m=e.targetId?this.pois.find(t=>t.id===e.targetId):null;if(m){let e=p(m.x,m.z);t.save(),t.strokeStyle=`rgba(201,164,106,0.85)`,t.setLineDash([7,7]),t.lineWidth=1.6,t.beginPath(),t.moveTo(i,a),t.lineTo(e.x,e.y),t.stroke(),t.setLineDash([]),t.restore()}for(let n of this.pois){if(Math.hypot(n.x-e.x,n.z-e.z)>c)continue;let r=p(n.x,n.z),i=!this.lastFound||this.lastFound.has(n.id),a=n.id===e.targetId;a&&(t.save(),t.strokeStyle=`#ecd3a3`,t.lineWidth=2,t.beginPath(),t.moveTo(r.x,r.y-11),t.lineTo(r.x+11,r.y),t.lineTo(r.x,r.y+11),t.lineTo(r.x-11,r.y),t.closePath(),t.stroke(),t.restore()),t.beginPath(),t.arc(r.x,r.y,i?4.6:3.8,0,Math.PI*2),i?(t.fillStyle=n.color,t.globalAlpha=a?1:.88,t.fill(),t.globalAlpha=1,t.strokeStyle=`rgba(5,9,14,0.9)`,t.lineWidth=1.6,t.stroke()):(t.strokeStyle=s(.55),t.lineWidth=1.4,t.stroke())}t.save(),t.translate(i,a),t.strokeStyle=`rgba(201,164,106,0.35)`,t.lineWidth=1.4,t.beginPath(),t.arc(0,0,17,0,Math.PI*2),t.stroke(),t.rotate(e.heading*Math.PI/180),t.fillStyle=`#f7f3e9`,t.strokeStyle=`rgba(6,10,15,0.95)`,t.lineWidth=2.4,t.beginPath(),t.moveTo(0,-15),t.lineTo(10,12),t.lineTo(0,6.5),t.lineTo(-10,12),t.closePath(),t.fill(),t.stroke(),t.restore(),t.restore()}lastFound=null;setFoundSet(e){this.lastFound=e}setWaypointMarker(e,t,n,r,i){if(this.waypointEl.classList.toggle(`on`,n),!n)return;this.waypointEl.style.left=`${e}px`,this.waypointEl.style.top=`${t}px`;let a=this.waypointEl.querySelector(`b`);a&&(a.textContent=r);let o=this.waypointEl.querySelector(`small`);o&&(o.textContent=h8(i))}toast(e,t=``,n=3200){this.toastEl.innerHTML=`<b>${e}</b>${t?`<span>${t}</span>`:``}`,this.toastEl.classList.add(`show`),this.toastTimer&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>this.toastEl.classList.remove(`show`),n)}discoverBanner(e,t=7e3){this.bannerEl.classList.add(`show`);let n=this.root.querySelector(`#db-icon`);n&&(n.innerHTML=S8(e),n.style.setProperty(`--poi-color`,e.color));let r=this.root.querySelector(`#db-name`);r&&(r.textContent=e.name);let i=this.root.querySelector(`#db-desc`);i&&(i.textContent=e.desc);let a=this.bannerEl.querySelector(`.db-stamp`);a&&(a.textContent=`${e.category} · 已记入图鉴`),this.bannerTimer&&window.clearTimeout(this.bannerTimer),this.bannerTimer=window.setTimeout(()=>this.bannerEl.classList.remove(`show`),t)}openMap(e){this.mapState=e,this.selectedMapPoi=e.targetId,this.mapEl.classList.add(`open`),this.renderMap()}closeMap(){this.mapEl.classList.remove(`open`)}renderMap(){if(!this.mapState)return;let e=this.mapCtx,t=this.mapCanvas.width,n=this.mapCanvas.height;e.clearRect(0,0,t,n),e.imageSmoothingEnabled=!0,e.drawImage(this.mapImage,0,0,t,n),e.save();let r=e.createRadialGradient(t/2,n/2,t*.28,t/2,n/2,t*.72);r.addColorStop(0,`rgba(5,9,14,0)`),r.addColorStop(1,`rgba(5,9,14,0.38)`),e.fillStyle=r,e.fillRect(0,0,t,n),e.strokeStyle=`rgba(238,233,221,0.065)`,e.lineWidth=1;for(let r=1;r<12;r++){let i=r/12*t;e.beginPath(),e.moveTo(i,0),e.lineTo(i,n),e.stroke(),e.beginPath(),e.moveTo(0,i),e.lineTo(t,i),e.stroke()}e.strokeStyle=`rgba(238,233,221,0.42)`,e.lineWidth=2,e.strokeRect(12,12,t-24,n-24),e.strokeStyle=`rgba(238,233,221,0.16)`,e.lineWidth=1,e.strokeRect(20,20,t-40,n-40),e.strokeStyle=`rgba(238,233,221,0.34)`;for(let r=0;r<=24;r++){let i=20+r/24*(t-40),a=r%4==0?9:5;e.beginPath(),e.moveTo(i,12),e.lineTo(i,12+a),e.stroke(),e.beginPath(),e.moveTo(i,n-12),e.lineTo(i,n-12-a),e.stroke(),e.beginPath(),e.moveTo(12,i),e.lineTo(12+a,i),e.stroke(),e.beginPath(),e.moveTo(t-12,i),e.lineTo(t-12-a,i),e.stroke()}e.restore();let i=(e,r)=>({x:(e+iy)/ay*t,y:(r+iy)/ay*n});this.mapHit=[];let a=i(this.mapState.x,this.mapState.z);e.save(),e.strokeStyle=`rgba(201,164,106,0.4)`,e.lineWidth=1.6,e.beginPath(),e.arc(a.x,a.y,24,0,Math.PI*2),e.stroke(),e.translate(a.x,a.y),e.rotate(this.mapState.heading*Math.PI/180),e.fillStyle=`#f7f3e9`,e.strokeStyle=`rgba(6,10,15,0.95)`,e.lineWidth=2.4,e.beginPath(),e.moveTo(0,-14),e.lineTo(9.5,11),e.lineTo(0,6),e.lineTo(-9.5,11),e.closePath(),e.fill(),e.stroke(),e.restore(),e.font=`600 15px Georgia, "Times New Roman", serif`,e.textAlign=`center`,e.fillStyle=`rgba(6,10,15,0.72)`,e.fillRect(a.x-46,a.y+28,92,24),e.fillStyle=`#ecd3a3`,e.fillText(`你在这里`,a.x,a.y+45);for(let t=0;t<this.pois.length;t++){let n=this.pois[t],r=i(n.x,n.z),a=this.mapState.discovered.has(n.id),o=n.id===this.mapState.targetId,s=n.id===this.selectedMapPoi;if(this.mapHit.push({id:n.id,sx:r.x,sy:r.y}),o&&(e.beginPath(),e.arc(r.x,r.y,26,0,Math.PI*2),e.strokeStyle=`rgba(201,164,106,0.9)`,e.lineWidth=2,e.setLineDash([5,5]),e.stroke(),e.setLineDash([])),s&&(e.beginPath(),e.arc(r.x,r.y,19,0,Math.PI*2),e.strokeStyle=`rgba(238,233,221,0.75)`,e.lineWidth=1.5,e.stroke()),(o||s)&&(e.strokeStyle=`rgba(238,233,221,0.35)`,e.lineWidth=1,e.beginPath(),e.moveTo(r.x,r.y-19),e.lineTo(r.x,r.y-40),e.stroke()),e.beginPath(),e.arc(r.x,r.y,12,0,Math.PI*2),e.fillStyle=`rgba(7,12,18,0.88)`,e.fill(),e.strokeStyle=a?n.color:`rgba(238,233,221,0.66)`,e.lineWidth=a?1.8:1.5,e.stroke(),e.font=`600 13px Bahnschrift, "DIN Alternate", Consolas, monospace`,e.textAlign=`center`,a?(e.fillStyle=n.color,e.fillText(String(t+1).padStart(2,`0`),r.x,r.y+4.5)):(e.fillStyle=`rgba(238,233,221,0.72)`,e.fillText(`?`,r.x,r.y+4.5)),o||s){e.font=`600 15px Georgia, "Songti SC", "STSong", "SimSun", serif`;let t=a?n.name:`未探索区域`,i=e.measureText(t).width+26,s=r.y-64;e.fillStyle=`rgba(6,10,15,0.9)`,e.fillRect(r.x-i/2,s,i,26),e.strokeStyle=o?`rgba(201,164,106,0.75)`:`rgba(238,233,221,0.3)`,e.lineWidth=1,e.strokeRect(r.x-i/2+.5,s+.5,i-1,25),e.fillStyle=`#f7f3e9`,e.fillText(t,r.x,s+18)}}e.save(),e.font=`italic 19px Georgia, "Songti SC", "STSong", "SimSun", serif`;try{e.letterSpacing=`5px`}catch{}e.textAlign=`left`,e.lineJoin=`round`;for(let[t,n,r]of[[`霜脊雪山`,-1700,-5200],[`翡翠雨林`,-7e3,-900],[`风吟草原`,-3e3,4700],[`新港城`,-100,4300],[`赤金沙海`,5200,-1800],[`苍穹大峡谷`,1300,900],[`赤焰火山`,7600,6100],[`琉璃海`,7600,3e3]]){let a=i(n,r);e.strokeStyle=`rgba(8,14,20,0.82)`,e.lineWidth=3.4,e.strokeText(t,a.x,a.y),e.fillStyle=`#f4eddc`,e.fillText(t,a.x,a.y)}e.restore();let o=this.root.querySelector(`#poi-list`);o.innerHTML=[...this.pois].sort((e,t)=>Math.hypot(e.x-this.mapState.x,e.z-this.mapState.z)-Math.hypot(t.x-this.mapState.x,t.z-this.mapState.z)).map(e=>{let t=this.mapState.discovered.has(e.id),n=e.id===this.mapState.targetId,r=e.id===this.selectedMapPoi,i=Math.hypot(e.x-this.mapState.x,e.z-this.mapState.z),a=String(this.pois.indexOf(e)+1).padStart(2,`0`);return`<button class="poi-row ${t?`found`:``} ${n?`target`:``} ${r?`sel`:``}" data-poi="${e.id}">
        <span class="pr-no">${a}</span>
        <span class="pr-ico" style="color:${t?e.color:`var(--faint)`}">${t?S8(e):`?`}</span>
        <span class="pr-body"><b>${t?e.name:`未探索区域`}</b><small>${e.region} · ${t?e.category:`接近以发现`} · ${h8(i)}</small></span>
        ${n?`<span class="pr-target">${y8.smallTarget}</span>`:``}
      </button>`}).join(``),o.querySelectorAll(`.poi-row`).forEach(e=>{e.addEventListener(`click`,()=>{this.selectedMapPoi=e.dataset.poi??null,this.renderMap()})});let s=this.pois.length,c=this.mapState.discovered.size,l=this.root.querySelector(`#map-progress-text`);l&&(l.textContent=`${c} / ${s}`);let u=this.root.querySelector(`#map-progress-bar`);u&&(u.style.width=`${c/s*100}%`),this.renderMapDetail()}renderMapDetail(){let e=this.root.querySelector(`#map-detail`),t=this.pois.find(e=>e.id===this.selectedMapPoi);if(!t||!this.mapState){e.innerHTML=`<div class="md-empty">点击地图上的标记或列表，查看景观详情并设为导航目标。</div>`;return}let n=this.mapState.discovered.has(t.id),r=t.id===this.mapState.targetId,i=Math.hypot(t.x-this.mapState.x,t.z-this.mapState.z),a=Math.atan2(t.x-this.mapState.x,-(t.z-this.mapState.z))*180/Math.PI,o=String(this.pois.indexOf(t)+1).padStart(2,`0`);e.innerHTML=`
      <div class="md-head">
        <span class="md-ico" style="color:${n?t.color:`var(--faint)`}">${n?S8(t):`?`}</span>
        <div class="md-headtext"><div class="md-cat">${t.region} · ${t.category}</div><h3>${n?t.name:`未探索区域`}</h3></div>
        <span class="md-no">NO. ${o}</span>
      </div>
      <p class="md-desc">${n?t.desc:`这里还藏在未知之中。驾驶飞机接近该区域即可自动发现，并解锁完整的景观介绍。`}</p>
      <div class="md-meta">
        <div><span>直线距离 <small>DIST</small></span><b>${h8(i)}</b></div>
        <div><span>方位 <small>BRG</small></span><b>${g8(a)} ${String(Math.round((a%360+360)%360)).padStart(3,`0`)}°</b></div>
      </div>
      <div class="md-actions">
        <button class="solid-btn small" id="btn-set-target">${r?`清除导航目标`:`设为导航目标`}</button>
      </div>`;let s=e.querySelector(`#btn-set-target`);s&&s.addEventListener(`click`,()=>{this.h.onSetTarget(r?null:t.id),this.mapState&&(this.mapState.targetId=r?null:t.id),this.renderMap()})}openGuide(e){this.guideState=e,this.renderGuide(),this.guideEl.classList.add(`open`)}closeGuide(){this.guideEl.classList.remove(`open`)}renderGuide(){let e=this.guideState;if(!e)return;let t=this.root.querySelector(`#guide-grid`),n=this.pois.length,r=e.discovered.size,i=this.root.querySelector(`#guide-count`);i&&(i.textContent=`${r} / ${n}`);let a=this.root.querySelector(`#guide-bar`);a&&(a.style.width=`${r/n*100}%`),t.innerHTML=this.pois.map((t,n)=>{let r=e.discovered.get(t.id),i=r!==void 0,a=Math.hypot(t.x-e.x,t.z-e.z),o=String(n+1).padStart(2,`0`),s=g8(Math.atan2(t.x-e.x,-(t.z-e.z))*180/Math.PI);if(!i)return`<div class="guide-card locked">
          <div class="gc-top"><span class="gc-no">NO. ${o}</span><span class="gc-region">${t.region}</span></div>
          <div class="gc-ico">?</div>
          <div class="gc-name">未探索区域</div>
          <div class="gc-desc">驾驶飞机接近该区域以解锁景观档案。</div>
          <div class="gc-meta"><span>${t.category}</span><span>${h8(a)} · ${s}</span></div>
        </div>`;let c=new Date(r),l=`${c.getMonth()+1}月${c.getDate()}日 ${String(c.getHours()).padStart(2,`0`)}:${String(c.getMinutes()).padStart(2,`0`)}`;return`<div class="guide-card found" style="--poi-color:${t.color}">
        <div class="gc-top"><span class="gc-no">NO. ${o}</span><span class="gc-region">${t.region} · ${t.category}</span></div>
        <div class="gc-ico" style="color:${t.color}">${S8(t)}</div>
        <div class="gc-name">${t.name}</div>
        <div class="gc-desc">${t.desc}</div>
        <div class="gc-meta"><span>发现于 ${l}</span><span>${h8(a)}</span></div>
      </div>`}).join(``)}openAircraft(e,t){this.aircraftContext=e,this.activeAircraft=t,this.renderAircraft(),this.aircraftEl.classList.add(`open`)}closeAircraft(){this.aircraftEl.classList.remove(`open`)}setActiveAircraft(e){this.activeAircraft=e,this.aircraftEl?.classList.contains(`open`)&&this.renderAircraft()}setAircraftThumbnails(e){this.aircraftThumbs={...e},this.aircraftEl?.classList.contains(`open`)&&this.renderAircraft()}renderAircraft(){let e=this.root.querySelector(`#aircraft-grid`);e.innerHTML=this.presets.map((e,t)=>{let n=e.id===this.activeAircraft,r=String(t+1).padStart(2,`0`),i=e.name.lastIndexOf(` `),a=i>0?e.name.slice(0,i):e.name,o=i>0?e.name.slice(i+1):``,s=(e,t,n,r,i)=>`
        <div class="ac-stat"><span class="as-label">${e} <small>${t}</small></span><span class="ac-bar"><i style="width:${Math.round(n/r*100)}%"></i></span><b class="as-val">${i}</b></div>`;return`<div class="ac-card ${n?`active`:``}" data-id="${e.id}">
        <div class="ac-head">
          <div class="ac-code"><span class="ac-no">A-${r}</span><span class="ac-sub">${e.subtitle}</span></div>
          <div class="ac-badge">${n?`当前座驾`:`可选机型`}</div>
        </div>
        <div class="ac-preview">
          ${this.aircraftThumbs[e.id]?`<img class="plane-shot" src="${this.aircraftThumbs[e.id]}" alt="${e.name}">`:C8(e)}
          <span class="ac-view">3/4 VIEW · 风语机库</span>
        </div>
        <div class="ac-title"><h3>${o||e.name}</h3><span>${a}</span></div>
        <p class="ac-desc">${e.desc}</p>
        <div class="ac-stats">
          ${s(`极速`,`MAX`,e.maxSpeed,105,`${Math.round(e.maxSpeed*3.6)} km/h`)}
          ${s(`巡航`,`CRZ`,e.cruiseSpeed,80,`${Math.round(e.cruiseSpeed*3.6)} km/h`)}
          ${s(`爬升`,`CLB`,e.climbRate,1.2,`${e.climbRate.toFixed(2)} m/s`)}
          ${s(`滚转`,`ROL`,e.rollRate,2,`${Math.round(e.rollRate*57.3)}°/s`)}
        </div>
        <div class="ac-specs">
          <div><span>失速速度</span><b>${Math.round(e.stallSpeed*3.6)} km/h</b></div>
          <div><span>加力极速</span><b>${Math.round(e.boostSpeed*3.6)} km/h</b></div>
          <div><span>机体编号</span><b>A-${r}</b></div>
        </div>
        <button class="ac-select ${n?`active`:``}" data-id="${e.id}">${n?`当前座驾 · 已选择`:`选择此机型`}</button>
      </div>`}).join(``),e.querySelectorAll(`.ac-select`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.id;this.activeAircraft=t,this.h.onSelectAircraft(t),this.renderAircraft()})}),e.querySelectorAll(`.ac-card`).forEach(e=>{e.addEventListener(`click`,t=>{if(t.target.tagName===`BUTTON`)return;let n=e.dataset.id;this.activeAircraft=n,this.h.onSelectAircraft(n),this.renderAircraft()})})}openSettings(e,t){this.settingsContext=e,this.settings={...t},this.syncSettings(),this.settingsEl.classList.add(`open`)}closeSettings(){this.settingsEl.classList.remove(`open`)}setSettings(e){this.settings={...e},this.syncSettings()}syncSettings(){let e=this.settings;this.syncSegments();let t=this.root.querySelector(`#time-range`);t&&(t.value=String(e.hour));let n=this.root.querySelector(`#time-value`);n&&(n.textContent=p8(e.hour));let r=this.root.querySelector(`#time-flow`);r&&(r.checked=e.timeFlow);let i=(e,t)=>{let n=this.root.querySelector(`#${e}`);n&&(n.value=String(t));let r=this.root.querySelector(`#${e}-v`);r&&(r.textContent=`${Math.round(t*100)}%`)};i(`vol-master`,e.master),i(`vol-music`,e.music),i(`vol-sfx`,e.sfx),this.syncMute()}setMutedState(e){this.muted=e,this.syncMute()}setWeatherLabel(e,t,n){let r=this.root.querySelector(`#hud-weather`);r&&(r.textContent=e);let i=this.root.querySelector(`#hud-weather-icon`);i&&n?(i.innerHTML=x8(n),this.lastWeatherIcon=n):i&&!i.querySelector(`svg`)&&(i.textContent=t)}weatherName(e){return e===`auto`?`自动`:Eb[e].name}setQuality(e){this.settings.quality=e,this.syncSegments()}setMapTarget(e){this.targetId=e,this.mapState&&(this.mapState.targetId=e,this.renderMap())}},T8=`skybound.settings.v1`,E8=`skybound.save.v1`,ex=512,tx=1024,nx={quality:2,master:.85,music:.62,sfx:.85,weather:`auto`,timeFlow:!0,hour:8.2,muted:!1,tutorialSeen:!1,aircraftId:py[0].id},rx=[.85,1.05,1.5],ix=[`低`,`中`,`高`];function ax(e){return typeof e==`string`&&e8.includes(e)}function ox(e){return typeof e==`number`&&Number.isFinite(e)}function sx(){let e={...nx};try{let t=localStorage.getItem(T8);if(!t)return e;let n=JSON.parse(t);ox(n.quality)&&(e.quality=J(Math.round(n.quality),0,2)),ox(n.master)&&(e.master=J(n.master,0,1)),ox(n.music)&&(e.music=J(n.music,0,1)),ox(n.sfx)&&(e.sfx=J(n.sfx,0,1)),(n.weather===`auto`||ax(n.weather))&&(e.weather=n.weather),typeof n.timeFlow==`boolean`&&(e.timeFlow=n.timeFlow),ox(n.hour)&&(e.hour=(n.hour%24+24)%24),typeof n.muted==`boolean`&&(e.muted=n.muted),typeof n.tutorialSeen==`boolean`&&(e.tutorialSeen=n.tutorialSeen),typeof n.aircraftId==`string`&&py.some(e=>e.id===n.aircraftId)&&(e.aircraftId=n.aircraftId)}catch{}return e}function cx(){try{let e=localStorage.getItem(E8);if(!e)return null;let t=JSON.parse(e);if(!t||typeof t!=`object`||!t.flight||typeof t.flight!=`object`)return null;let n=t.flight;if(![n.x,n.y,n.z,n.yaw].every(ox))return null;let r={};if(t.discovered&&typeof t.discovered==`object`)for(let e of fy){let n=t.discovered[e.id];ox(n)&&(r[e.id]=n)}let i=ax(t.weatherType)?t.weatherType:`clear`,a=typeof t.aircraftId==`string`&&py.some(e=>e.id===t.aircraftId)?t.aircraftId:nx.aircraftId,o=typeof t.targetId==`string`&&fy.some(e=>e.id===t.targetId)?t.targetId:null,s={flights:ox(t.stats?.flights)?Math.max(0,Math.floor(t.stats.flights)):0,totalTime:ox(t.stats?.totalTime)?Math.max(0,t.stats.totalTime):0};return{version:1,flight:{x:n.x,y:n.y,z:n.z,yaw:n.yaw,pitch:ox(n.pitch)?J(n.pitch,-1.02,1.02):0,roll:ox(n.roll)?J(n.roll,-1.22,1.22):0,speed:ox(n.speed)?J(n.speed,0,180):0,throttle:ox(n.throttle)?J(n.throttle,0,1):0,boostEnergy:ox(n.boostEnergy)?J(n.boostEnergy,.05,1):1,onGround:!!n.onGround},aircraftId:a,discovered:r,targetId:o,hour:ox(t.hour)?(t.hour%24+24)%24:8.2,weatherType:i,weatherAuto:!!t.weatherAuto,stats:s}}catch{return null}}function lx(e){let t=Math.max(0,Math.floor(e)),n=Math.floor(t/60),r=t%60;if(n>=60){let e=Math.floor(n/60);return`${String(e).padStart(2,`0`)}:${String(n%60).padStart(2,`0`)}:${String(r).padStart(2,`0`)}`}return`${String(n).padStart(2,`0`)}:${String(r).padStart(2,`0`)}`}(async function(){let e=document.getElementById(`game-canvas`),t=document.getElementById(`ui-root`),n=document.getElementById(`loading-screen`),r=document.getElementById(`loading-progress`),i=document.getElementById(`loading-status`);if(!e||!t)throw Error(`页面缺少必要的画布或 UI 容器`);let a=e=>{let t=!1,n=0,r=0,i=i=>{t||(t=!0,window.clearTimeout(n),window.cancelAnimationFrame(r),e(i))};r=window.requestAnimationFrame(i),n=window.setTimeout(()=>i(performance.now()),34)},o=()=>new Promise(e=>{a(()=>e())}),s=(e,t)=>{r&&(r.style.width=`${Math.round(J(e,0,1)*100)}%`),i&&(i.textContent=t)},c;try{c=new ry({canvas:e,antialias:!0,alpha:!1,powerPreference:`high-performance`,stencil:!1})}catch(e){throw s(1,`当前浏览器无法初始化 WebGL，请启用硬件加速或更换 Chrome / Edge / Firefox 最新版。`),e}c.outputColorSpace=lt,c.toneMapping=4,c.toneMappingExposure=1.08,c.shadowMap.enabled=!0,c.shadowMap.type=2;let l=new xi,u=new cm(62,window.innerWidth/Math.max(1,window.innerHeight),.45,36e3);u.position.set(sy.x+24,sy.elev+8,sy.startZ+18);let d=sx(),f=cx(),p=f,m=d.aircraftId;f&&!localStorage.getItem(T8)&&(m=f.aircraftId);let h=py.find(e=>e.id===m)??py[0];m=h.id,d.aircraftId=m;let g=J(f?.hour??d.hour,0,23.999),_=`menu`,v=null,y=null,b=`menu`,x=`menu`,S=`menu`,C=new Map;if(f&&_===`menu`)for(let[e,t]of Object.entries(f.discovered))C.set(e,t);let w=f?.targetId??null,T={flights:f?.stats.flights??0,totalTime:f?.stats.totalTime??0},E=!1,D=0,O=!1,k=0,A=new Set,j,M=fy.map(e=>({...e}));s(.06,`正在生成 24 × 24 公里连续地形…`),await o();let N=l4(ex);s(.34,`正在绘制世界地图与地貌阴影…`),await o();let P=d4(N,tx);s(.44,`正在调制大气、云层与海面…`),await o();let ee=a3(256),F=o3(256),te=s3(256,7),ne=c3(128,.15),re=l3(128,4),ie=new sb(l),ae=new mb(l,F,te),oe=new bb(l,ee,N.texture),se=new Tb(l),ce=new t3(l,ee,d.quality),le=new T6(l,oe,ee,ne,re,d.quality);M=le.pois;let ue=new l6(ne);l.add(ue.group),ue.applyPreset(h);let I=new t8,L=new i8;L.resetOnRunway();let de=new l8(u);de.attach(e);let fe=new f8;fe.setVolumes(d.master,d.music,d.sfx),fe.setMuted(d.muted);function pe(){let e=document.activeElement;e&&e!==document.body&&typeof e.blur==`function`&&e.blur()}function me(){fe.init().then(()=>{fe.setVolumes(d.master,d.music,d.sfx),fe.setMuted(d.muted)}).catch(()=>void 0)}function he(){return{quality:d.quality,master:d.master,music:d.music,sfx:d.sfx,weather:d.weather,timeFlow:d.timeFlow,hour:g}}function ge(){d.hour=g,d.aircraftId=m;try{localStorage.setItem(T8,JSON.stringify(d))}catch{}}function _e(){return{saveExists:!!p,aircraftName:h.name,hour:p8(g),weather:Eb[I.type].name,weatherType:I.type,phaseKey:_8(g),discovered:C.size,total:M.length,flights:T.flights}}function ve(){j&&j.setMenuInfo(_e())}function ye(e){I.setWeather(e);let t=Eb[e],n=I.values;n.coverage=t.coverage,n.overcast=t.overcast,n.fogMul=t.fogMul,n.rain=t.rain,n.snow=t.snow,n.thunder=t.thunder,n.wind=t.wind,n.sunDim=t.sunDim,n.waveFoam=t.waveFoam,I.flash=0,I.intensity=J(t.rain+t.snow+t.overcast*.4,0,1.4)}function be(){if(!E)return;let e={version:1,flight:L.serialize(),aircraftId:m,discovered:Object.fromEntries(C.entries()),targetId:w,hour:g,weatherType:I.type,weatherAuto:I.auto,stats:{flights:T.flights,totalTime:T.totalTime}};p=e;try{localStorage.setItem(E8,JSON.stringify(e))}catch{}ge()}function xe(){ue.group.position.copy(L.pos),ue.group.rotation.set(L.pitch,L.yaw,-L.roll,`YXZ`),ue.group.updateMatrixWorld(!0)}function Se(e,t=!1){let n=J(Math.round(e),0,2);d.quality=n;let r=Math.min(window.devicePixelRatio||1,rx[n]);c.setPixelRatio(r),c.setSize(window.innerWidth,window.innerHeight,!1),ie.configureQuality(n),ce.applyQuality(n),le.setQuality(n),j&&(j.setQuality(n),t&&j.toast(`画质已调整为「${ix[n]}」`,n===0?`更远雾气 · 更少植被`:n===1?`均衡画质 · 目标 60 FPS`:`2048 阴影 · 完整植被`,2e3))}function Ce(){let e=L.pos.x,t=L.pos.z,n=o4(e,t),r=w?M.find(e=>e.id===w)??null:null,i=r?Math.hypot(r.x-e,r.z-t):0,a=0;r&&(a=(Math.atan2(r.x-e,-(r.z-t))*180/Math.PI+360)%360);let o=Eb[I.type],s={region:a4(e,t),biome:dy[n],time:p8(g),phase:m8(g),weatherName:o.name,weatherIcon:o.icon,weatherType:I.type,phaseKey:_8(g),speed:L.speed*3.6,altitudeMSL:L.altitudeMSL,altitudeAGL:L.altitudeAGL,vspeed:L.vspeed,throttle:L.throttle,boost:L.boostEnergy,boostActive:L.boostActive,heading:L.heading,headingLabel:L.headingLabel(),pitch:L.pitch,roll:L.roll,gForce:L.gForce,stall:L.stall,onGround:L.onGround,braking:L.braking,x:e,z:t,cameraLabel:c8(de.mode),discovered:C.size,total:M.length,boundaryWarning:L.boundaryWarning,targetId:w,targetName:r?.name??null,targetDistance:i,targetBearing:a,targetFound:r?C.has(r.id):!1,fps:ft};j.updateHUD(s)}function we(){v=`pause`,y=null,de.enabled=!1,A.clear(),pe(),j.toggleHelp(!1),j.setWaypointMarker(0,0,!1,``,0),j.openPause({discovered:C.size,total:M.length,time:lx(D),alt:L.altitudeMSL})}function Te(){_===`playing`&&v===null&&(be(),we(),fe.click())}function Ee(){v===`pause`&&(j.closePause(),v=null,y=null,de.enabled=!0,A.clear(),pe(),fe.click())}function et(){j.closePause(),j.closeMap(),j.closeAircraft(),j.closeSettings(),j.closeGuide(),j.hideTutorial(),j.hideMenu(),j.setCrash(!1),j.setWaypointMarker(0,0,!1,``,0),j.toggleHelp(!1),j.showHUD(),document.body.classList.add(`in-flight`),j.setFoundSet(C),j.setSettings(he()),A.clear(),pe(),O=!1,k=0,y=null,_=`playing`}function tt(e){if(me(),e===`game`){if(_!==`playing`)return;if(v===`pause`)y=`pause`,j.closePause();else if(v===null)y=null;else return}else{if(_!==`menu`||v!==null)return;y=null}b=e,v=`map`,de.enabled=!1,A.clear(),pe();let t={context:e,x:L.pos.x,z:L.pos.z,heading:L.heading,discovered:new Set(C.keys()),targetId:w};j.openMap(t),fe.click()}function nt(){v===`map`?(j.closeMap(),b===`game`?y===`pause`?we():(v=null,y=null,de.enabled=!0,A.clear(),pe()):(v=null,y=null,ve()),fe.click()):j.closeMap()}function rt(){v===`aircraft`?(j.closeAircraft(),x===`game`?y===`pause`?we():(v=null,y=null,de.enabled=!0,A.clear(),pe()):(v=null,y=null,ve()),fe.click()):j.closeAircraft()}function it(){v===`settings`?(ge(),j.closeSettings(),S===`game`?y===`pause`?we():(v=null,y=null,de.enabled=!0,A.clear(),pe()):(v=null,y=null,ve()),fe.click()):j.closeSettings()}function R(){if(_===`playing`){if(v===`pause`)y=`pause`,j.closePause();else if(v===null)y=null;else return;v=`guide`,de.enabled=!1,A.clear(),pe(),j.openGuide({x:L.pos.x,z:L.pos.z,discovered:new Map(C)}),fe.click()}}function at(){v===`guide`?(j.closeGuide(),y===`pause`?we():(v=null,y=null,de.enabled=!0,A.clear(),pe()),fe.click()):j.closeGuide()}function ot(e){d.tutorialSeen=e,j.hideTutorial(),v===`tutorial`&&(v=null,de.enabled=!0,A.clear(),pe(),st(),j.toast(`准备起飞`,`按住 W 推满动力，速度超过 120 km/h 后按 ↑ 抬头`,3600)),ge(),be(),fe.click()}function st(){let e=!1;for(let t of M)C.has(t.id)||Math.hypot(t.x-L.pos.x,t.z-L.pos.z)<t.radius&&(C.set(t.id,Date.now()),e=!0,fe.discover(),j.discoverBanner(t),ve());if(e&&(j.setFoundSet(C),be()),w){let e=M.find(e=>e.id===w);if(e){let t=Math.hypot(e.x-L.pos.x,e.z-L.pos.z);t<300&&C.has(e.id)?O||(O=!0,j.toast(`已抵达导航目标`,e.name,2400)):t>700&&(O=!1)}}}function z(){if(_!==`playing`||v!==null)return;let e=de.cycle(ue);pe(),A.clear(),fe.click(),j.toast(`视角切换`,e===`orbit`?`自由观景 · 拖动旋转 / 滚轮缩放`:c8(e),1700),_===`playing`&&Ce()}function ct(){if(_!==`playing`||v!==null)return;let e=de.toggleCockpit(ue);pe(),A.clear(),fe.click(),j.toast(`视角切换`,c8(e),1500)}function ut(){return L.crashed?n8:{throttleUp:A.has(`KeyW`),throttleDown:A.has(`KeyS`),pitchUp:A.has(`ArrowUp`),pitchDown:A.has(`ArrowDown`),rollLeft:A.has(`KeyA`),rollRight:A.has(`KeyD`),yawLeft:A.has(`ArrowLeft`),yawRight:A.has(`ArrowRight`),boost:A.has(`ShiftLeft`)||A.has(`ShiftRight`),brake:A.has(`Space`)}}(j=new w8(t,{onStart:function(){me(),(_!==`playing`||v===null||_!==`playing`)&&(E=!0,L.resetOnRunway(),g=8.3,d.hour=g,D=0,T.flights+=1,d.weather===`auto`?(ye(`clear`),I.setAuto(!0)):(ye(d.weather),I.setAuto(!1)),et(),xe(),de.snap(L,ue),(v=d.tutorialSeen?null:`tutorial`)===`tutorial`&&j.showTutorial(),de.enabled=v===null,v===null&&(st(),j.toast(`准备起飞`,`按住 W 推满动力，速度超过 120 km/h 后按 ↑ 抬头`)),ge(),be(),fe.click())},onContinue:function(){if(me(),!p)return;let e=p,t=py.some(e=>e.id===d.aircraftId)?d.aircraftId:e.aircraftId;h=py.find(e=>e.id===t)??py[0],m=h.id,d.aircraftId=m,ue.applyPreset(h),C=new Map;for(let[t,n]of Object.entries(e.discovered))M.some(e=>e.id===t)&&ox(n)&&C.set(t,n);w=e.targetId&&M.some(t=>t.id===e.targetId)?e.targetId:null,T={flights:Math.max(0,Math.floor(e.stats.flights||0)),totalTime:Math.max(0,e.stats.totalTime||0)},D=0,L.restore(e.flight),g=J(e.hour??d.hour,0,23.999),ye(e.weatherType),e.weatherAuto?(I.setAuto(!0),d.weather=`auto`):(I.setAuto(!1),d.weather=e.weatherType),E=!0,Math.hypot(L.pos.x-sy.x,L.pos.z-sy.z)>3200&&ce.prime(L.pos.x,L.pos.z),et(),xe(),de.snap(L,ue),v=null,y=null,de.enabled=!0,st(),ge(),be(),fe.click(),j.toast(`欢迎回来，飞行员`,`${h.name} · 已发现 ${C.size}/${M.length} 处景观`,2800)},onOpenMap:tt,onCloseMap:nt,onOpenAircraft:function(e){if(me(),e===`game`){if(_!==`playing`)return;if(v===`pause`)y=`pause`,j.closePause();else if(v===null)y=null;else return}else{if(_!==`menu`||v!==null)return;y=null}x=e,v=`aircraft`,de.enabled=!1,A.clear(),pe(),j.openAircraft(e,m),fe.click()},onCloseAircraft:rt,onSelectAircraft:e=>{let t=py.find(t=>t.id===e);t&&(e!==m&&(h=t,m=t.id,d.aircraftId=t.id,ue.applyPreset(t),ge(),ve(),_===`playing`&&E&&be()),j.setActiveAircraft(e),fe.click())},onOpenSettings:function(e){if(me(),e===`game`){if(_!==`playing`)return;if(v===`pause`)y=`pause`,j.closePause();else if(v===null)y=null;else return}else{if(_!==`menu`||v!==null)return;y=null}S=e,v=`settings`,de.enabled=!1,A.clear(),pe(),j.openSettings(e,he()),fe.click()},onCloseSettings:it,onQuality:e=>{Se(e,!0),ge(),fe.click()},onWeather:e=>{(e===`auto`||ax(e))&&(d.weather=e,e===`auto`?I.setAuto(!0):(I.setWeather(e),I.setAuto(!1)),j.setSettings(he()),ge(),_===`menu`&&ve(),_===`playing`&&j.toast(`天气已切换`,e===`auto`?`将随所在区域自动变化`:`${Eb[e].name} · ${Eb[e].tagline}`,2600),fe.click())},onTime:e=>{Number.isFinite(e)&&(g=(e%24+24)%24,d.hour=g,ge(),_===`menu`&&ve())},onTimeFlow:e=>{d.timeFlow=!!e,ge(),fe.click()},onVolumes:(e,t,n)=>{d.master=J(e,0,1),d.music=J(t,0,1),d.sfx=J(n,0,1),fe.setVolumes(d.master,d.music,d.sfx),ge()},onMute:e=>{d.muted=!!e,fe.setMuted(d.muted),j.setMutedState(d.muted),ge()},onResetSave:function(){try{localStorage.removeItem(E8)}catch{}p=null,C=new Map,w=null,T={flights:0,totalTime:0},D=0,O=!1,g=8.3,d.hour=g,d.weather=`auto`,ye(`clear`),I.setAuto(!1),L.crashed=!1,L.resetOnRunway(),xe(),de.snap(L,ue),de.enabled=_===`playing`&&v===null,j.setFoundSet(C),j.setSettings(he()),j.setMapTarget(null),j.setCrash(!1),_===`playing`?(E=!0,v===`pause`&&we()):E=!1,ge(),ve(),j.toast(`存档已清除`,`探索图鉴与飞行进度已重置`,2600),fe.click()},onResume:Ee,onPause:Te,onRestart:function(){_===`playing`&&(L.resetOnRunway(),L.crashed=!1,g=8.3,d.hour=g,D=0,T.flights+=1,O=!1,j.setCrash(!1),j.closePause(),d.weather===`auto`?(ye(`clear`),I.setAuto(!0)):(ye(d.weather),I.setAuto(!1)),xe(),de.snap(L,ue),v=null,y=null,de.enabled=!0,A.clear(),pe(),st(),be(),j.toast(`已重新开始`,`返回风语飞行场 · 调好动力再次出发`,2600),fe.click())},onSaveAndMenu:function(){be(),j.closePause(),j.closeMap(),j.closeAircraft(),j.closeSettings(),j.closeGuide(),j.hideTutorial(),j.setCrash(!1),j.hideHUD(),j.setWaypointMarker(0,0,!1,``,0),j.toggleHelp(!1),document.body.classList.remove(`in-flight`),_=`menu`,v=null,y=null,de.enabled=!1,I.setAuto(!1),L.resetOnRunway(),L.crashed=!1,xe(),de.resetCinematic(),A.clear(),pe(),j.setFoundSet(C),ve(),j.showMenu(_e()),ge(),fe.click()},onTutorialDone:ot,onResetTutorial:()=>{d.tutorialSeen=!1,ge(),j.toast(`操作教程已重置`,`下次开始新飞行时会再次显示操作引导`,2600),fe.click()},onCameraToggle:z,onOpenGuide:R,onCloseGuide:at,onSetTarget:function(e){if(e&&!M.some(t=>t.id===e)&&(e=null),w=e,O=!1,j.setMapTarget(e),j.setFoundSet(C),_===`playing`&&E)be();else if(p){p.targetId=e;try{localStorage.setItem(E8,JSON.stringify(p))}catch{}}fe.click()},onSetQualityPreset:e=>{Se(e,!1),ge()}},M,py,P)).setMutedState(d.muted),j.setSettings(he()),j.setFoundSet(C),j.setActiveAircraft(m);try{j.setAircraftThumbnails(u6(ne,py,900,520))}catch(e){console.warn(`[SKYBOUND] hangar thumbnails unavailable`,e)}ye(d.weather===`auto`?f?.weatherType??`clear`:d.weather),I.setAuto(!1),L.events={onTakeoff:()=>{fe.takeoffChime(),_===`playing`&&j.toast(`已离地`,`保持姿态 · 继续爬升`,1900)},onTouchdown:()=>{_===`playing`&&j.toast(`平稳着陆`,L.onGround?`回到地面 · 可再次起飞`:``,2200)},onCrash:(e,t,n,r)=>{A.clear(),fe.crash(),j.setWaypointMarker(0,0,!1,``,0);let i=e===`water`?`坠入水面`:`撞击地形`,a=e===`water`?`机体正在被拖回风语飞行场…`:`机身受损 · 正在返回风语飞行场…`;j.setCrash(!0,i,a),O=!1}},Se(d.quality,!1),xe(),s(.52,`正在铺设地形网格、海岸线与植被…`),await o(),ce.prime(sy.x,sy.startZ,e=>{r&&(r.style.width=`${Math.round((.52+e*.36)*100)}%`)}),s(.9,`正在校准仪表、音频与飞行模型…`),await o();let dt=.016,ft=60,pt=0,mt=0;de.enabled=!1,de.cinematic(.016,ue,1.25);let ht=ie.update(.016,g,I.values,0,u.position,L.pos,0);ae.update(.016,ht,I.values,0,u.position),oe.update(ht,I.values,0,u.position,u.position),le.update(.016,0,ht,I.values,u.position),ue.update(.016,{throttle:.015,speed:0,boost:0,onGround:!0,night:ht.nightFactor,time:0,rollInput:0,pitchInput:0,yawInput:0,wheelSpin:0,lightsOn:!0}),c.render(l,u),ve(),j.showMenu(_e()),s(1,`天空已就绪`),await o(),n?.classList.add(`hidden`),window.setTimeout(()=>n?.remove(),1100);let gt=new Set([`Space`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`]);function _t(){switch(v){case`tutorial`:ot(!1);break;case`pause`:Ee();break;case`map`:nt();break;case`aircraft`:rt();break;case`settings`:it();break;case`guide`:at()}}window.addEventListener(`resize`,function(){let e=window.innerWidth,t=Math.max(1,window.innerHeight);u.aspect=e/t,u.updateProjectionMatrix(),c.setPixelRatio(Math.min(window.devicePixelRatio||1,rx[d.quality])),c.setSize(e,t,!1)}),window.addEventListener(`keydown`,function(e){let t=e.target,n=!!t&&(t.tagName===`INPUT`||t.tagName===`TEXTAREA`||t.tagName===`SELECT`);if(e.code===`Escape`)_===`playing`&&v===null?(e.preventDefault(),L.crashed||Te()):v!==null&&(e.preventDefault(),_t());else if(!n&&!e.repeat&&_===`playing`&&v===null){if(e.code===`KeyC`){e.preventDefault(),z();return}if(e.code===`KeyV`){e.preventDefault(),ct();return}if(e.code===`KeyM`){e.preventDefault(),tt(`game`);return}if(e.code===`KeyG`){e.preventDefault(),R();return}if(e.code===`KeyH`){e.preventDefault(),j.toggleHelp();return}gt.has(e.code)&&e.preventDefault(),A.add(e.code)}}),window.addEventListener(`keyup`,function(e){A.delete(e.code)}),window.addEventListener(`blur`,()=>A.clear()),window.addEventListener(`pointerdown`,me,{once:!0}),window.addEventListener(`keydown`,me,{once:!0}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&_===`playing`&&v===null&&!L.crashed&&Te()}),window.addEventListener(`pagehide`,()=>{E&&be(),ge()}),window.setInterval(()=>{_===`playing`&&v===null&&(be(),ge())},8e3);let vt=new H,yt=new H,bt={value:performance.now()};function xt(){if(_!==`playing`||v!==null||!w||L.crashed){j.setWaypointMarker(0,0,!1,``,0);return}let e=M.find(e=>e.id===w);if(!e){j.setWaypointMarker(0,0,!1,``,0);return}let t=r8(e.x,e.z).h;vt.set(e.x,Math.max(t,0)+70,e.z),yt.copy(vt).applyMatrix4(u.matrixWorldInverse),vt.project(u);let n=vt.x,r=vt.y;yt.z>0&&(n=-n,r=Math.abs(r)<.02?.9:-r),n=J(n,-.9,.9),r=J(r,-.7,.7);let i=window.innerWidth,a=window.innerHeight,o=Math.min(104,i*.18),s=J((n*.5+.5)*i,o,Math.max(o,i-o)),c=(-r*.5+.5)*a,l=Math.hypot(e.x-L.pos.x,e.z-L.pos.z);j.setWaypointMarker(s,c,!0,e.name,l)}function St(e){a(St);let t=Math.max(0,(e-bt.value)/1e3);bt.value=e;let n=J(t,0,.05);dt+=n,pt+=1,(mt+=t)>=.5&&(ft=pt/mt,pt=0,mt=0);let r=_===`playing`&&v===null;if(_===`menu`||r){let e=I.update(n,L.pos.x,L.pos.z);if(e.thunder&&fe.thunder(.8+Math.random()*.4),e.changed&&e.autoPicked&&r){let t=Eb[e.changed];j.toast(`天气变化`,`${t.icon} ${t.name} · ${t.tagline}`,3e3)}}if(r){d.timeFlow&&(g=(g+n/60)%24,d.hour=g),D+=n,T.totalTime+=n;let e=L.crashed,t=e?n8:ut();L.update(n,t,h),e&&!L.crashed&&(j.setCrash(!1),de.snap(L,ue),de.enabled=!0,A.clear(),O=!1,j.toast(`已返回风语飞行场`,`检查动力与姿态，再次出发`,2400)),xe(),L.crashed||st(),L.boundaryWarning&&fe.warning()}let i=r&&!L.crashed?+!!A.has(`KeyD`)-!!A.has(`KeyA`):0,o=r&&!L.crashed?+!!A.has(`ArrowUp`)-!!A.has(`ArrowDown`):0,s=r&&!L.crashed?+!!A.has(`ArrowRight`)-!!A.has(`ArrowLeft`):0,f=1-Y(-.17,.02,rb(g).sunDir.y);ue.update(n,{throttle:_===`playing`?L.throttle:.015,speed:_===`playing`?L.speed:0,boost:_===`playing`&&L.boostActive?1:0,onGround:L.onGround,night:f,time:dt,rollInput:i,pitchInput:o,yawInput:s,wheelSpin:0,lightsOn:!0}),ue.cockpitVisible&&ue.getPanelTimer()<=0&&(ue.updateCockpitPanel({speed:L.speed*3.6,alt:L.altitudeMSL,hdg:L.heading,pitch:L.pitch,roll:L.roll,vs:L.vspeed,throttle:L.throttle}),ue.setPanelTimer(.09)),de.enabled=_===`playing`&&v===null,_===`menu`?de.cinematic(n,ue,1.25):de.enabled&&de.update(n,ue,L),u.updateMatrixWorld(),u.matrixWorldInverse.copy(u.matrixWorld).invert();let p=M.find(e=>e.id===`aurora`),m=p?J(1-Y(1700,5200,Math.hypot(L.pos.x-p.x,L.pos.z-p.z)),0,1):0,y=ae.getHaze(u.position.y,I.values.coverage);ie.setWhiteout(y);let b=ie.update(n,g,I.values,I.flash,u.position,L.pos,m);ae.update(n,b,I.values,dt,u.position),oe.update(b,I.values,dt,u.position,u.position);let x=I.values.wind,S=x*3.8+Math.sin(dt*.35)*x*1.2,C=x*2.4+Math.cos(dt*.28)*x*.8;se.update(n,u.position,I.values.rain,I.values.snow,.34+.66*b.dayFactor,b.flash,S,C,c.getPixelRatio()),le.update(n,dt,b,I.values,u.position),_===`playing`&&ce.update(L.pos.x,L.pos.z,r?n:0);let w=L.pos.x,E=L.pos.z,N=o4(w,E),P=e4(w,E),ee=Math.hypot(w-cy.x,E-cy.z),F=c4(w,E,500)?1:J(1-ee/3200,0,1),te=J(-P/45,0,1),ne=N===`rain`?1:N===`grass`?.25:N===`snow`?.08:0,re={active:_===`playing`,rpm:L.rpm,throttle:_===`playing`?L.throttle:0,speed:_===`playing`?L.speed:0,boost:_===`playing`&&L.boostActive?1:0,onGround:L.onGround,stall:r&&L.stall,braking:L.braking,rain:I.values.rain,snow:I.values.snow,thunder:I.values.thunder,overcast:I.values.overcast,wind:I.values.wind,night:b.nightFactor,forest:ne,city:F,ocean:te,altitude:Math.max(0,L.pos.y)};fe.update(n,re),_===`playing`&&((k+=n)>=.06&&(k=0,Ce()),xt()),c.render(l,u)}bt.value=performance.now(),a(St)})().catch(e=>{console.error(`[SKYBOUND] 启动失败`,e);let t=document.getElementById(`loading-status`);t&&(t.textContent=`启动失败：${e instanceof Error?e.message:String(e)}。请确认浏览器支持 WebGL2 并刷新重试。`)});